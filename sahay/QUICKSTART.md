/**
 * Quick Start Guide for Sahay
 * Everything you need to launch
 */

# Sahay Quick Start

## 5-Minute Setup

### 1. Clone & Install
```bash
cd sahay
npm install
```

### 2. Database Setup
```bash
# PostgreSQL must be running
createdb sahay
npm run db:push
```

### 3. Environment Variables
```bash
# Create .env.local with:
DATABASE_URL="postgresql://user:password@localhost:5432/sahay"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_key"
CLERK_SECRET_KEY="your_key"
OPENAI_API_KEY="your_key"
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Run
```bash
npm run dev
```

Visit: http://localhost:3000

---

## Quick Customization

### Change Brand Color
Edit `tailwind.config.ts`:
```typescript
colors: {
  'primary-accent': '#7C3AED', // Change this
}
```

### Modify Stress Indicators
Edit `src/utils/stressAnalysis.ts`:
```typescript
const NEGATIVE_INDICATORS = [
  { keyword: 'exhausted', weight: 0.9, category: 'exhaustion' },
  // Add more...
];
```

### Update Welcome Messages
Edit `src/components/chat/ChatInterface.tsx`:
```typescript
placeholder: "How are you feeling today?" // Change this
```

---

## Feature Roadmap

### MVP (Current)
- ✅ Chat interface
- ✅ Stress detection
- ✅ Journal entries
- ✅ Care circle
- ✅ Location features

### Phase 2
- Voice input
- Mood tracking chart
- Weekly reports
- Email notifications
- Mobile app

### Phase 3
- Group support features
- Caregiver resources library
- Integration with wellness apps
- Advanced analytics

---

## Hackathon Submission

### Key Metrics to Highlight
- **Unique stress detection algorithm**: No clinical language
- **Privacy-first architecture**: Local storage option
- **Seamless UX**: Glassmorphism design, Framer Motion animations
- **Production-ready**: Vercel-deployable, scalable database
- **AI intelligence**: GPT-4 powered with custom prompt engineering
- **Location services**: Real-world wellness recommendations

### Demo Flow
1. Landing page → Sign up
2. Onboarding (privacy consent)
3. Chat a few messages about stress
4. View journal auto-saves
5. Check insights generated
6. Show care circle feature
7. Demo location-based suggestions

### Talking Points
- "Non-intrusive caregiver support"
- "Passive stress detection via conversation"
- "Dignified, no medicalization"
- "Built for the actual problem"
- "Production-grade technology"

---

## Common Issues & Fixes

### OpenAI API Error
```
Error: "Incorrect API key"
Solution: Check OPENAI_API_KEY in .env.local
```

### Database Connection
```
Error: "Can't reach database server"
Solution: Start PostgreSQL service
  macOS: brew services start postgresql
  Windows: pg_ctl -D "path" start
  Linux: sudo systemctl start postgresql
```

### Clerk Auth Loop
```
Error: Infinite redirect loop
Solution: Update redirect URLs in Clerk Dashboard
  Sign in: http://localhost:3000/sign-in
  Sign up: http://localhost:3000/sign-up
```

---

## Performance Tips

- Lighthouse score: Target 90+
- First Contentful Paint: < 2s
- Time to Interactive: < 3s
- Optimize images in public/

---

## Deployment Checklist

- [ ] All environment variables set
- [ ] Database migrations applied
- [ ] Clerk domain configured
- [ ] OpenAI model selected (gpt-4-turbo recommended)
- [ ] Google Maps API enabled
- [ ] CORS policies set
- [ ] Rate limiting configured
- [ ] Error tracking (Sentry) optional

---

**Ready to launch? You've got this! 🚀**
