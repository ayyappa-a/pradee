# Sahay Development Guide

## Getting Started

### Local Development Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

3. **Set up database:**
```bash
# Create PostgreSQL database
createdb sahay

# Apply schema
npm run db:push

# Optional: Seed sample data
npm run db:seed
```

4. **Start development server:**
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Using Docker

```bash
# Start services
docker-compose up

# Run migrations
docker-compose exec app npm run db:push

# View logs
docker-compose logs -f app
```

---

## Architecture Overview

### Frontend Architecture
```
src/
├── app/                    # Next.js App Router
│   ├── (app)/             # Protected routes
│   ├── api/               # API routes
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── chat/              # Chat interface
│   ├── ui/                # Reusable components
│   └── ...
├── lib/                   # External integrations
│   ├── openai.ts          # AI integration
│   └── prisma.ts          # Database client
└── utils/                 # Feature utilities
    ├── stressAnalysis.ts  # ML pipeline
    └── ...
```

### Data Flow

```
User Input (Chat)
    ↓
API Route Handler (/api/chat)
    ↓
OpenAI Analysis (Stress, Sentiment)
    ↓
Prisma Database Update
    ↓
Journal Auto-save
    ↓
Wellness Insight Generation
    ↓
Response to Frontend
```

---

## Adding New Features

### Adding a New Page

1. **Create page file:**
```bash
mkdir src/app/\(app\)/app/new-feature
touch src/app/\(app\)/app/new-feature/page.tsx
```

2. **Add navigation link** in `src/app/(app)/app/page.tsx`

3. **Implement page component:**
```tsx
'use client';
import { useAuth } from '@clerk/nextjs';

export default function NewFeaturePage() {
  const { userId } = useAuth();
  
  return (
    <div className="min-h-screen bg-background p-6">
      {/* Your component */}
    </div>
  );
}
```

### Adding an API Endpoint

1. **Create route handler:**
```bash
mkdir src/app/api/new-feature
touch src/app/api/new-feature/route.ts
```

2. **Implement endpoint:**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  const { userId } = auth();
  if (!userId) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }

  const body = await request.json();
  // Your logic here

  return NextResponse.json({ success: true });
}
```

### Adding a Database Model

1. **Update `prisma/schema.prisma`:**
```prisma
model NewFeature {
  id        String    @id @default(cuid())
  userId    String
  user      User      @relation(fields: [userId], references: [id])
  
  // Your fields
  
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  
  @@index([userId])
}
```

2. **Generate and migrate:**
```bash
npx prisma migrate dev --name add_new_feature
```

---

## Authentication Flow

### User Registration
```
1. User clicks "Sign Up"
2. Clerk handles signup UI
3. User creation webhook triggered
4. POST /api/users creates database record
5. Redirect to /app/chat
```

### Protected Routes
```
Middleware checks Clerk session
↓
If authenticated: Continue
If not: Redirect to /sign-in
```

### Session Management
```typescript
// Get current user
import { useAuth } from '@clerk/nextjs';

const { userId, isLoaded } = useAuth();
```

---

## AI Integration Details

### Stress Analysis Pipeline

1. **Message Received**
   ```typescript
   const analysis = await analyzeStress(userMessage);
   ```

2. **Analysis Returns**
   ```json
   {
     "sentiment_score": 0.72,
     "stress_level": "high",
     "burnout_risk": 0.65,
     "detected_patterns": ["overwhelm", "exhaustion"],
     "emotion_keywords": ["exhausted", "overwhelmed"]
   }
   ```

3. **Generate Response**
   ```typescript
   const response = await generateChatResponse(
     userMessage,
     conversationHistory
   );
   ```

4. **Store in Database**
   - Message with analysis
   - Update conversation metrics
   - Auto-save journal entry

### Custom Stress Model

Located in `src/utils/stressAnalysis.ts`:
- 20+ exhaustion indicators
- 12+ overwhelm indicators
- Guilt, isolation, anger patterns
- Weighted scoring system
- Burnout pattern detection

### Adding New Indicators

```typescript
const NEGATIVE_INDICATORS = [
  { 
    keyword: 'new_indicator',
    weight: 0.85,
    category: 'category_name'
  },
  // ... more
];
```

---

## Database Schema Management

### Viewing Schema
```bash
npx prisma studio
```

Opens interactive database explorer at `http://localhost:5555`

### Creating Migrations
```bash
# Create and apply migration
npx prisma migrate dev --name feature_name

# Deploy migration to production
npx prisma migrate deploy
```

### Resetting Database (Development)
```bash
npx prisma migrate reset
```

⚠️ **Warning:** This deletes all data!

---

## Performance Optimization

### Database Queries
```typescript
// ✅ Good: Include only needed relations
const user = await prisma.user.findUnique({
  where: { id: userId },
  include: {
    conversations: { take: 5 },
  },
});

// ❌ Bad: Loading everything
const user = await prisma.user.findUnique({
  where: { id: userId },
  include: { _all: true },
});
```

### Component Optimization
```typescript
// Use React.memo for expensive components
const ChatMessage = React.memo(({ message }) => {
  return <div>{message.content}</div>;
});

// Use useCallback for event handlers
const handleSend = useCallback((msg) => {
  sendMessage(msg);
}, [userId]);
```

### Caching Strategy
- OpenAI responses: Cached locally
- Map data: 1-hour TTL
- User profile: Real-time from database
- Journal entries: Cached with revalidation

---

## Testing

### Unit Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

### E2E Tests (Optional)
```bash
npm run test:e2e
```

---

## Debugging

### Enable Debug Logs
```bash
# Terminal
DEBUG=sahay:* npm run dev

# .env.local
DEBUG=*
```

### Common Issues

**Database Connection**
```bash
# Test connection
psql postgresql://user:password@localhost:5432/sahay

# Check Prisma status
npx prisma db execute --stdin
```

**OpenAI API Errors**
```typescript
// Check API key and rate limits
const testMsg = await openai.chat.completions.create({...});
```

**Clerk Authentication**
- Verify keys in Dashboard
- Check CORS settings
- Confirm redirect URLs

---

## Deployment Checklist

- [ ] Environment variables set
- [ ] Database migrations applied
- [ ] Clerk keys configured
- [ ] OpenAI API key valid
- [ ] Google Maps API enabled
- [ ] Vercel/Railway settings configured
- [ ] Custom domain set up
- [ ] SSL certificate valid
- [ ] CORS policies configured
- [ ] Rate limiting enabled
- [ ] Error monitoring (Sentry optional)
- [ ] Analytics configured (optional)

---

## Code Style Guide

### File Structure
```typescript
// 1. Imports
import { useAuth } from '@clerk/nextjs';

// 2. Type definitions
interface Props {
  message: string;
}

// 3. Component
export default function Component(props: Props) {
  // Implementation
}
```

### Naming Conventions
- Components: PascalCase
- Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case.ts or PascalCase.tsx

### Comments
```typescript
// Use for complex logic
const result = calculateBurnoutRisk(data); // Returns 0-1 scale

/**
 * Use for function documentation
 * @param data - User data
 * @returns Burnout risk score
 */
function calculateBurnoutRisk(data: Data): number {}
```

---

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Commit with message
git commit -m "feat: add new stress detection pattern"

# Push and create PR
git push origin feature/new-feature
```

### Commit Types
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Formatting
- `refactor:` Code restructure
- `test:` Tests
- `chore:` Maintenance

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Auth Docs](https://clerk.com/docs)
- [Prisma Guide](https://www.prisma.io/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## Getting Help

1. Check documentation
2. Search GitHub issues
3. Review error logs
4. Ask in development Discord
5. Contact team lead

---

**Happy coding! 💜**
