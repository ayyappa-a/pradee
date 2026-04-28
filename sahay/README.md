# Sahay - AI-Powered Caregiver Support Assistant

A premium, production-ready web application designed for the healthcare & well-being hackathon. Sahay is an emotionally intelligent AI companion that passively detects caregiver stress and provides subtle, dignified support.

## 🌟 Features

### Core Features
- **AI Conversational Check-in**: ChatGPT-like interface for natural conversations
- **Passive Stress Detection**: Analyzes sentiment, tone, and burnout indicators
- **Daily Reflections**: Auto-saved journal entries with mood tracking
- **Smart Micro-Nudges**: Intelligent wellness suggestions based on patterns
- **Location-Aware Wellness**: Nearby parks, cafes, and quiet spaces
- **Care Circle**: Trusted contacts for delegation suggestions
- **Wellness Insights Dashboard**: Trends and patterns without clinical language
- **Privacy-First**: No medical diagnoses, encrypted storage

### Advanced Features
- Ambient wellness detection (inactivity, late-night usage)
- Emotion-aware AI with playful tone
- Stress analysis pipeline with custom indicators
- Google Maps integration for location services
- Multi-factor authentication with Clerk
- Responsive mobile-first design

## 🏗️ Tech Stack

### Frontend
- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** (Premium color system)
- **Framer Motion** (Smooth animations)
- **ShadCN/UI** (Accessible components)

### Backend
- **Node.js** (Next.js API Routes)
- **PostgreSQL** (Primary database)
- **Prisma ORM** (Database management)

### AI & ML
- **OpenAI API** (GPT-4 Turbo for conversation & analysis)
- **Custom stress detection model** (Keyword-based with scoring)

### Maps & Location
- **Google Maps API** (Places, nearby search)

### Authentication
- **Clerk** (Modern auth with SSO)

### Deployment
- **Vercel** (Recommended) or Railway/Render

## 📋 Setup Instructions

### 1. Prerequisites
- Node.js 18+ and npm/yarn
- PostgreSQL database
- OpenAI API key
- Google Maps API key
- Clerk account

### 2. Clone & Install

```bash
cd sahay
npm install
```

### 3. Environment Setup

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/sahay"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_key"
CLERK_SECRET_KEY="your_key"

# OpenAI
OPENAI_API_KEY="your_key"

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_key"

# App URLs
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Database Setup

```bash
# Push schema to database
npm run db:push

# Optional: Seed with sample data
npm run db:seed
```

### 5. Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
sahay/
├── src/
│   ├── app/                    # Next.js 15 app directory
│   │   ├── (app)/             # Protected routes layout
│   │   │   └── app/           # Dashboard pages
│   │   ├── api/               # API routes
│   │   ├── sign-in/           # Auth pages
│   │   └── page.tsx           # Landing page
│   ├── components/            # React components
│   │   ├── chat/              # Chat interface
│   │   └── ui/                # Reusable UI components
│   ├── lib/                   # Libraries & utilities
│   │   ├── openai.ts          # OpenAI integration
│   │   ├── prisma.ts          # Database client
│   │   └── utils.ts           # Helper utilities
│   ├── utils/                 # Feature utilities
│   │   ├── stressAnalysis.ts  # Stress detection engine
│   │   ├── locationServices.ts # Google Maps integration
│   │   └── journalEntry.ts    # Journal auto-save
│   ├── types/                 # TypeScript types
│   └── middleware.ts          # Clerk auth middleware
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.js                # Sample data
├── public/                    # Static assets
├── .env.example               # Environment template
├── next.config.js             # Next.js config
├── tailwind.config.ts         # Tailwind design system
└── tsconfig.json              # TypeScript config
```

## 🎨 Design System

### Color Palette
- **Background**: `#0B1020` (Deep Navy)
- **Surface**: `#111827` (Darker Navy)
- **Primary Accent**: `#7C3AED` (Royal Violet)
- **Secondary Accent**: `#06B6D4` (Cyan Glow)
- **Highlight**: `#F59E0B` (Warm Gold)
- **Success**: `#22C55E` (Healing Green)
- **Text Primary**: `#F9FAFB`
- **Text Secondary**: `#9CA3AF`

### Components
- Glassmorphism cards with blur effects
- Smooth animations and transitions
- Premium shadows and gradients
- Rounded 2xl corners throughout
- Mobile-first responsive design

## 🔐 Privacy & Security

- **No medical diagnoses** - Uses gentle language only
- **Private by default** - All data is user-owned
- **Encrypted storage** - Sensitive data encrypted
- **GDPR compliant** - Full data portability
- **No third-party sharing** - Your story stays yours
- **Audit logging** - Track all access for compliance

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

### Deploy to Railway

```bash
npm i -g railway
railway up
```

### Deploy to Render

1. Connect your GitHub repository
2. Create new Web Service
3. Set environment variables
4. Deploy

## 📊 Database Schema

### Core Models
- **User**: Caregiver profile and wellness metrics
- **Conversation**: Chat sessions
- **Message**: Individual messages with sentiment analysis
- **JournalEntry**: Auto-saved reflections with mood tracking
- **StressAnalysis**: Detailed analysis records
- **WellnessInsight**: AI-generated insights and trends
- **CareContact**: Trusted people in care circle
- **HealthResource**: Location-based resources
- **WellnessSuggestion**: Nudge library
- **ActivityLog**: Behavior tracking for passive detection

## 🧠 AI Features

### Stress Analysis Pipeline
1. **Sentiment Analysis**: Evaluate emotional tone
2. **Keyword Detection**: Identify stress indicators
3. **Pattern Recognition**: Detect burnout patterns
4. **Risk Scoring**: Calculate burnout risk (0-1 scale)
5. **Gentle Suggestions**: Recommend support actions

### Wellness Nudges
- Hydration reminders
- Rest suggestions
- Breathing exercises
- Movement/stretching
- Outdoor recommendations
- Delegation prompts

## 📱 Mobile Optimization

- Responsive sidebar navigation
- Touch-friendly interface
- Optimized images
- PWA ready
- Fast loading times

## 🛠️ Development

### Code Standards
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Commit hooks (Husky)

### Testing (Optional)
```bash
npm run test
npm run test:coverage
```

## 📚 API Endpoints

```
POST   /api/chat                    # Send message
GET    /api/users                   # Get user profile
POST   /api/users                   # Create/update user
GET    /api/journal                 # Get journal entries
GET    /api/insights                # Get wellness insights
GET    /api/care-circle             # Get care contacts
POST   /api/care-circle             # Add care contact
POST   /api/location/nearby          # Find nearby places
```

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Test connection
npx prisma db execute --stdin
```

### Authentication Issues
- Verify Clerk keys in `.env.local`
- Check Clerk dashboard for app configuration
- Clear cookies and try again

### API Errors
- Check OpenAI API quota and status
- Verify Google Maps API is enabled
- Review API key permissions

## 📝 License

MIT License - Built for the healthcare & well-being hackathon

## 🤝 Contributing

This is a hackathon project. For improvements:
1. Create feature branch
2. Make changes
3. Submit pull request

## 📞 Support

For issues or questions:
- Check GitHub issues
- Review documentation
- Contact support

---

**Built with ❤️ for caregivers who need support too.**
