import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { generateChatResponse, analyzeStress } from '@/lib/openai';
import { createJournalFromConversation } from '@/utils/journalEntry';

export async function POST(request: NextRequest) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { message, conversationId } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get or create conversation
    let conversation;
    if (conversationId) {
      conversation = await prisma.conversation.findUnique({
        where: { id: conversationId },
        include: { messages: { orderBy: { createdAt: 'asc' } } },
      });
    } else {
      conversation = await prisma.conversation.create({
        data: {
          userId,
          messageCount: 0,
        },
        include: { messages: { orderBy: { createdAt: 'asc' } } },
      });
    }

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation not found' },
        { status: 404 }
      );
    }

    // Save user message
    const userMessage = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'user',
        content: message,
      },
    });

    // Analyze stress from user message
    const stressAnalysis = await analyzeStress(message);

    // Update user message with analysis
    await prisma.message.update({
      where: { id: userMessage.id },
      data: {
        sentiment: stressAnalysis.stressLevel,
        sentimentScore: stressAnalysis.sentimentScore,
        stressIndicators: JSON.stringify(stressAnalysis.detectedPatterns),
        emotionTokens: JSON.stringify(stressAnalysis.emotionKeywords),
      },
    });

    // Prepare conversation history for AI
    const conversationHistory = conversation.messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    // Generate AI response
    const assistantResponse = await generateChatResponse(
      message,
      conversationHistory
    );

    // Save assistant message
    const assistantMsg = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'assistant',
        content: assistantResponse,
      },
    });

    // Update conversation stats
    const allMessages = [...conversation.messages, userMessage, assistantMsg];
    const avgSentiment =
      allMessages
        .filter((m) => m.sentiment)
        .reduce((sum, m) => sum + (m.sentimentScore || 0), 0) /
      (allMessages.filter((m) => m.sentiment).length || 1);

    await prisma.conversation.update({
      where: { id: conversation.id },
      data: {
        messageCount: allMessages.length,
        sentimentAverage: avgSentiment,
        stressScore: stressAnalysis.burnoutRisk,
        lastMessageTime: new Date(),
      },
    });

    // Auto-save journal entry every 5 messages
    if (allMessages.length % 5 === 0) {
      await createJournalFromConversation(
        userId,
        conversation.id,
        allMessages.map((m) => ({ role: m.role, content: m.content }))
      );
    }

    // Update user wellness score
    await prisma.user.update({
      where: { clerkId: userId },
      data: {
        wellnessScore: Math.max(
          40,
          100 - stressAnalysis.burnoutRisk * 50
        ),
        stressLevel: stressAnalysis.stressLevel,
        lastCheckIn: new Date(),
      },
    });

    return NextResponse.json({
      assistantMessage: assistantResponse,
      newConversationId: conversation.id,
      analysis: {
        stressLevel: stressAnalysis.stressLevel,
        burnoutRisk: stressAnalysis.burnoutRisk,
      },
    });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
