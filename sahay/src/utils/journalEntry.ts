/**
 * Journey Entry Auto-Save Utility
 * Creates journal entries from conversations
 */

import { prisma } from '@/lib/prisma';
import { Mood, StressLevel } from '@/types';
import { analyzeStress, generateWellnessSuggestion } from '@/lib/openai';
import { extractEmotionKeywords } from './stressAnalysis';

export async function createJournalFromConversation(
  userId: string,
  conversationId: string,
  messages: Array<{ role: string; content: string }>,
  conversationTitle?: string
): Promise<void> {
  try {
    // Get the latest user message
    const userMessages = messages.filter((m) => m.role === 'user');
    if (userMessages.length === 0) return;

    const latestMessage = userMessages[userMessages.length - 1].content;

    // Analyze stress from all messages
    const allText = messages.map((m) => m.content).join(' ');
    const analysis = await analyzeStress(allText);

    // Extract keywords and themes
    const keywords = extractEmotionKeywords(allText);

    // Infer mood from stress level and keywords
    const mood = inferMood(analysis.stressLevel, keywords);

    // Create journal entry
    await prisma.journalEntry.create({
      data: {
        userId,
        title: conversationTitle || `Reflection - ${new Date().toLocaleDateString()}`,
        summary: latestMessage.substring(0, 200),
        fullText: allText,
        mood,
        moodScore: analysis.sentimentScore,
        tags: keywords.slice(0, 5),
        themes: analysis.detectedPatterns,
        stressLevel: analysis.stressLevel,
        burnoutRisk: analysis.burnoutRisk,
        suggestions:
          analysis.suggestedNudgeType ? [analysis.suggestedNudgeType] : [],
        date: new Date(),
      },
    });

    // Update conversation with analysis
    await prisma.conversation.update({
      where: { id: conversationId },
      data: {
        stressScore: analysis.burnoutRisk,
        sentimentAverage: analysis.sentimentScore,
      },
    });
  } catch (error) {
    console.error('Error creating journal entry:', error);
  }
}

function inferMood(stressLevel: StressLevel, keywords: string[]): Mood {
  const keywordStr = keywords.join(' ').toLowerCase();

  if (keywords.some((k) => /exhausted|drained|tired/i.test(k))) {
    return 'tired';
  }
  if (keywords.some((k) => /overwhelmed|anxious|stressed/i.test(k))) {
    return 'overwhelmed';
  }
  if (keywords.some((k) => /sad|down|unhappy/i.test(k))) {
    return 'sad';
  }
  if (stressLevel === 'low' && keywords.some((k) => /great|wonderful|happy/i.test(k))) {
    return 'energized';
  }

  return 'calm';
}

/**
 * Generate wellness insights from recent journal entries
 */
export async function generateWellnessInsights(userId: string): Promise<void> {
  try {
    // Get recent journal entries (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const entries = await prisma.journalEntry.findMany({
      where: {
        userId,
        date: { gte: sevenDaysAgo },
      },
      orderBy: { date: 'desc' },
    });

    if (entries.length === 0) return;

    // Analyze trends
    const avgStressLevel =
      entries.reduce((acc, e) => acc + e.burnoutRisk, 0) / entries.length;
    const avgMoodScore =
      entries.reduce((acc, e) => acc + e.moodScore, 0) / entries.length;

    // Find patterns
    const allThemes = entries.flatMap((e) => e.themes);
    const themeFrequency = allThemes.reduce(
      (acc, theme) => ({
        ...acc,
        [theme]: (acc[theme] || 0) + 1,
      }),
      {} as Record<string, number>
    );

    const topThemes = Object.entries(themeFrequency)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([theme]) => theme);

    // Determine trend and severity
    let trendDescription = 'Your week has been pretty balanced.';
    let severity: 'info' | 'warning' | 'alert' = 'info';

    if (avgStressLevel > 0.7) {
      trendDescription = 'You\'ve been carrying more stress this week.';
      severity = 'warning';
    }

    if (topThemes.includes('exhaustion') && topThemes.includes('overwhelm')) {
      trendDescription = 'It looks like you\'ve had a demanding week.';
      severity = 'warning';
    }

    if (avgMoodScore > 0.7) {
      trendDescription = 'You\'ve had some wonderful moments this week! 🌟';
      severity = 'info';
    }

    // Create insight
    if (topThemes.length > 0) {
      await prisma.wellnessInsight.create({
        data: {
          userId,
          type: 'trend',
          title: 'Weekly Emotional Pattern',
          description: trendDescription,
          dataPoints: topThemes,
          severity,
          recommendation:
            severity === 'warning'
              ? 'Maybe it\'s time to prioritize some rest and self-care?'
              : undefined,
        },
      });
    }
  } catch (error) {
    console.error('Error generating wellness insights:', error);
  }
}
