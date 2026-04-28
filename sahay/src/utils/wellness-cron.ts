/**
 * Wellness Notification Hook
 * Handles sending wellness nudges to users
 */

import { prisma } from '@/lib/prisma';
import { generateWellnessSuggestion } from '@/lib/openai';

export async function checkAndTriggerWellnessNudges(): Promise<void> {
  try {
    // Get all active users
    const users = await prisma.user.findMany({
      where: {
        notificationsEnabled: true,
      },
      include: {
        conversations: {
          orderBy: { lastMessageTime: 'desc' },
          take: 1,
        },
        journalEntries: {
          orderBy: { date: 'desc' },
          take: 7,
        },
      },
    });

    for (const user of users) {
      // Check inactivity
      const lastActivityTime =
        user.conversations[0]?.lastMessageTime || user.lastCheckIn;
      if (!lastActivityTime) continue;

      const now = new Date();
      const inactiveMinutes = Math.floor(
        (now.getTime() - lastActivityTime.getTime()) / (1000 * 60)
      );

      // If inactive for 2+ hours, suggest outdoor activity
      if (inactiveMinutes >= 120 && user.latitude && user.longitude) {
        const suggestion = await generateWellnessSuggestion(['inactivity']);

        // Would create notification here
        // await sendNotification(user.id, suggestion);
      }

      // Check stress levels from recent journal
      const recentEntries = user.journalEntries;
      const avgBurnoutRisk =
        recentEntries.reduce((sum, e) => sum + e.burnoutRisk, 0) /
        recentEntries.length;

      if (avgBurnoutRisk > 0.7) {
        const suggestion = await generateWellnessSuggestion(['high_stress']);

        // Would create notification here
        // await sendNotification(user.id, suggestion);
      }
    }
  } catch (error) {
    console.error('Error checking wellness nudges:', error);
  }
}

/**
 * Cron job handler (use with external service like Vercel Cron)
 */
export async function wellnessCheckHandler(req: any, res: any) {
  // Verify the request is from Vercel
  const authHeader = req.headers.authorization;
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).end('Unauthorized');
  }

  try {
    await checkAndTriggerWellnessNudges();
    res.status(200).end('OK');
  } catch (error) {
    console.error('Cron error:', error);
    res.status(500).end('Internal Server Error');
  }
}
