/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample wellness suggestions
  const suggestions = await prisma.wellnessSuggestion.createMany({
    data: [
      {
        type: 'hydration',
        message: 'You\'ve been focused for a while. Time to hydrate? 💧',
        emoji: '💧',
        triggerType: 'time_based',
      },
      {
        type: 'rest',
        message: 'Maybe it\'s time for a short break? Your wellbeing matters. 🌙',
        emoji: '🌙',
        triggerType: 'stress_based',
      },
      {
        type: 'breathing',
        message: 'A quick 5-minute breathing exercise might help reset your mind. 🌬️',
        emoji: '🌬️',
        triggerType: 'stress_based',
      },
      {
        type: 'outdoor',
        message: 'Fresh air prescription: Step outside for a few minutes 🌿',
        emoji: '🌿',
        triggerType: 'inactivity_based',
      },
      {
        type: 'stretch',
        message: 'Your body might appreciate a gentle stretch. 🧘',
        emoji: '🧘',
        triggerType: 'time_based',
      },
      {
        type: 'delegate',
        message:
          'You don\'t have to do everything alone. It\'s okay to ask for help. 🤝',
        emoji: '🤝',
        triggerType: 'stress_based',
      },
    ],
  });

  console.log(`✅ Created ${suggestions.count} wellness suggestions`);
  console.log('✨ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
