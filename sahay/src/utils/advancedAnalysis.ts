/**
 * Advanced Stress Analysis with Burnout Detection
 * Detects complex patterns including burnout risk
 */

import { prisma } from '@/lib/prisma';
import { analyzeStress } from '@/lib/openai';
import { detectBurnoutPatterns, classifyStressLevel } from '@/utils/stressAnalysis';

export async function performDailyWellnessAnalysis(
  userId: string
): Promise<void> {
  try {
    // Get all conversations from the past 24 hours
    const twentyFourHoursAgo = new Date();
    twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

    const conversations = await prisma.conversation.findMany({
      where: {
        userId,
        createdAt: { gte: twentyFourHoursAgo },
      },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (conversations.length === 0) return;

    // Aggregate all messages
    const allMessages = conversations.flatMap((c) => c.messages);

    // Detect patterns
    const userMessages = allMessages.filter((m) => m.role === 'user');
    const { patterns, burnoutRisk, ventingFrequency } = detectBurnoutPatterns(
      userMessages
    );

    // Calculate metrics
    const avgSentimentScore =
      userMessages.reduce((sum, m) => sum + (m.sentimentScore || 0), 0) /
      (userMessages.length || 1);

    const stressLevel = classifyStressLevel(
      Math.max(...userMessages.map((m) => m.sentimentScore || 0))
    );

    // Create stress analysis record
    await prisma.stressAnalysis.create({
      data: {
        userId,
        overallScore: burnoutRisk,
        sentimentScore: avgSentimentScore,
        emotionVolatility:
          Math.max(...userMessages.map((m) => m.sentimentScore || 0)) -
          Math.min(...userMessages.map((m) => m.sentimentScore || 0)),
        negativeWordFrequency:
          userMessages.filter((m) => (m.sentimentScore || 0) < 0).length /
          userMessages.length,
        ventingFrequency,
        detectedPatterns: patterns,
        burnoutIndicators: patterns.filter((p) =>
          ['exhaustion', 'overwhelm', 'guilt'].includes(p)
        ),
        timeOfDay: new Date().getHours() > 12 ? 'afternoon' : 'morning',
        dayOfWeek: new Date().toLocaleDateString('en-US', {
          weekday: 'long',
        }),
        analysisWindow: '24h',
        suggestedActions:
          burnoutRisk > 0.7
            ? ['rest', 'delegate', 'outdoor', 'breathing']
            : ['hydration', 'movement'],
      },
    });

    // Update user wellness score
    const wellnessScore = Math.max(40, 100 - burnoutRisk * 60);
    await prisma.user.update({
      where: { id: userId },
      data: {
        wellnessScore,
        stressLevel,
      },
    });
  } catch (error) {
    console.error('Error performing wellness analysis:', error);
  }
}

/**
 * Weekly trend analysis
 */
export async function performWeeklyTrendAnalysis(
  userId: string
): Promise<void> {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const journalEntries = await prisma.journalEntry.findMany({
      where: {
        userId,
        date: { gte: sevenDaysAgo },
      },
    });

    if (journalEntries.length === 0) return;

    // Analyze trends
    const avgBurnoutRisk =
      journalEntries.reduce((sum, e) => sum + e.burnoutRisk, 0) /
      journalEntries.length;

    const trendingPatterns: Record<string, number> = {};
    journalEntries.forEach((entry) => {
      entry.themes.forEach((theme) => {
        trendingPatterns[theme] = (trendingPatterns[theme] || 0) + 1;
      });
    });

    const topPatterns = Object.entries(trendingPatterns)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([pattern]) => pattern);

    // Create wellness insight
    if (topPatterns.length > 0) {
      let title = 'Your Weekly Pattern';
      let description = 'Your week has been relatively balanced.';
      let severity: 'info' | 'warning' | 'alert' = 'info';

      if (avgBurnoutRisk > 0.7) {
        title = 'You\'ve Had a Demanding Week';
        description =
          'We\'ve noticed higher stress levels. Maybe it\'s time to prioritize some rest and self-care?';
        severity = 'warning';
      }

      if (topPatterns.includes('exhaustion') && topPatterns.includes('overwhelm')) {
        title = 'Notice: You Deserve a Break';
        description =
          'The patterns suggest you\'ve been carrying a lot. It\'s okay to slow down.';
        severity = 'warning';
      }

      await prisma.wellnessInsight.create({
        data: {
          userId,
          type: 'trend',
          title,
          description,
          dataPoints: topPatterns,
          severity,
          recommendation:
            severity === 'warning'
              ? 'Consider asking someone from your care circle for support.'
              : undefined,
        },
      });
    }
  } catch (error) {
    console.error('Error performing weekly analysis:', error);
  }
}
