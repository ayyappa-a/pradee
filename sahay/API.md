# Sahay - Complete API Documentation

## Authentication

All protected endpoints require authentication via Clerk. Include the user's session in headers.

## Chat API

### Send Message
**POST** `/api/chat`

Send a message and receive AI response with stress analysis.

**Request Body:**
```json
{
  "message": "I've been so exhausted lately...",
  "conversationId": "optional_conversation_id",
  "userId": "clerk_user_id"
}
```

**Response:**
```json
{
  "assistantMessage": "I hear you. That sounds like a lot...",
  "newConversationId": "conv_123",
  "analysis": {
    "stressLevel": "high",
    "burnoutRisk": 0.75
  }
}
```

**Status Codes:**
- `200` - Success
- `400` - Bad request (missing message)
- `401` - Unauthorized
- `500` - Server error

---

## User API

### Get User Profile & Dashboard Data
**GET** `/api/users`

Returns user profile, recent conversations, journal entries, and insights.

**Response:**
```json
{
  "user": {
    "id": "user_123",
    "email": "caregiver@example.com",
    "firstName": "Sarah",
    "lastName": "Davis",
    "wellnessScore": 72.5,
    "stressLevel": "moderate",
    "lastCheckIn": "2024-01-15T10:30:00Z"
  },
  "conversations": [...],
  "recentJournal": [...],
  "insights": [...]
}
```

### Create/Update User
**POST** `/api/users`

Create a new user profile or update existing.

**Request Body:**
```json
{
  "email": "caregiver@example.com",
  "firstName": "Sarah",
  "lastName": "Davis"
}
```

---

## Journal API

### Get Journal Entries
**GET** `/api/journal`

Retrieve all journal entries for the authenticated user.

**Query Parameters:**
- `limit` - Number of entries (default: 20)
- `offset` - Pagination offset
- `mood` - Filter by mood (energized, calm, tired, overwhelmed, sad)
- `startDate` - ISO date string
- `endDate` - ISO date string

**Response:**
```json
[
  {
    "id": "entry_123",
    "title": "Reflection - Jan 15, 2024",
    "summary": "Had a challenging day with many demands...",
    "mood": "overwhelmed",
    "moodScore": 3.5,
    "stressLevel": "high",
    "themes": ["overwhelm", "exhaustion"],
    "date": "2024-01-15T00:00:00Z"
  }
]
```

---

## Insights API

### Get Wellness Insights
**GET** `/api/insights`

Retrieve AI-generated wellness insights.

**Query Parameters:**
- `type` - Filter by type (trend, pattern, alert, suggestion)
- `severity` - Filter by severity (info, warning, alert)

**Response:**
```json
[
  {
    "id": "insight_123",
    "type": "trend",
    "title": "Weekly Emotional Pattern",
    "description": "You've had a demanding week...",
    "severity": "warning",
    "recommendation": "Maybe it's time to prioritize rest?",
    "dataPoints": ["exhaustion", "overwhelm"]
  }
]
```

---

## Care Circle API

### Get Care Circle
**GET** `/api/care-circle`

Retrieve trusted contacts in the care circle.

**Response:**
```json
[
  {
    "id": "contact_123",
    "name": "Priya Sharma",
    "relationship": "family",
    "email": "priya@example.com",
    "phone": "+1-555-0123",
    "helpCategories": ["groceries", "childcare", "errands"],
    "lastSuggestedAt": "2024-01-10T14:00:00Z"
  }
]
```

### Add Care Contact
**POST** `/api/care-circle`

Add a new trusted contact.

**Request Body:**
```json
{
  "name": "Priya Sharma",
  "relationship": "family",
  "email": "priya@example.com",
  "phone": "+1-555-0123",
  "helpCategories": ["groceries", "childcare"]
}
```

**Response:** Created contact object with `201` status.

---

## Location & Resources API

### Find Nearby Places
**POST** `/api/location/nearby`

Find wellness resources near user's location.

**Request Body:**
```json
{
  "latitude": 37.7749,
  "longitude": -122.4194,
  "placeType": "parks"
}
```

**PlaceType Options:**
- `parks` - Parks and nature areas
- `cafes` - Quiet cafes
- `quiet_spaces` - Libraries and quiet locations
- `clinics` - Medical clinics
- `therapy` - Therapy and counseling
- `support_groups` - Community groups

**Response:**
```json
{
  "places": [
    {
      "name": "Golden Gate Park",
      "address": "Golden Gate Park, San Francisco, CA",
      "distance": 1.2,
      "latitude": 37.7694,
      "longitude": -122.4862,
      "rating": 4.7,
      "openNow": true
    }
  ],
  "suggestions": [
    {
      "place": {...},
      "message": "Fresh air prescription: Golden Gate Park 1200m away misses you 🌿"
    }
  ]
}
```

---

## Wellness Analysis Engine

### Stress Indicators Detected

The system analyzes messages for:

**Exhaustion Indicators:**
- "exhausted", "drained", "burned out", "tired"

**Overwhelm Indicators:**
- "overwhelmed", "can't handle", "too much", "drowning"

**Isolation Indicators:**
- "alone", "isolated", "nobody understands"

**Guilt/Self-blame:**
- "guilty", "failure", "not good enough"

**Anger/Frustration:**
- "frustrated", "angry", "irritated"

### Stress Score Calculation

```
Stress Score = Negative Indicators / (Negative + Positive Indicators)
Range: 0 (positive) to 1 (stressed)

Classification:
- 0.0 - 0.33: Low stress
- 0.33 - 0.67: Moderate stress  
- 0.67 - 1.0: High stress
```

### Burnout Risk Calculation

```
Burnout Risk = Venting Frequency + (Burnout Pattern Count * 0.2)
Range: 0 (no risk) to 1 (high risk)

Patterns:
- Exhaustion + Overwhelm = High burnout risk
- Repeated venting = High burnout risk
- Guilt + Overwhelm = Moderate burnout risk
```

---

## Wellness Suggestion Types

### Hydration
- Triggered by: Time-based (hours of activity)
- Message example: "You've been focused for a while. Time to hydrate? 💧"

### Rest
- Triggered by: High stress levels
- Message example: "Maybe it's time for a short break? 🌙"

### Breathing
- Triggered by: Overwhelm patterns
- Message example: "A quick 5-minute breathing exercise might help. 🌬️"

### Outdoor
- Triggered by: Inactivity (2+ hours)
- Message example: "Fresh air prescription: The park nearby misses you 🌿"

### Stretch/Movement
- Triggered by: Time-based or stress-based
- Message example: "Your body might appreciate a gentle stretch. 🧘"

### Delegate
- Triggered by: High workload, guilt patterns
- Message example: "You don't have to do everything alone. 🤝"

---

## Error Handling

All endpoints return errors in this format:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": "Additional context if available"
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | User not authenticated |
| `FORBIDDEN` | 403 | User lacks permission |
| `NOT_FOUND` | 404 | Resource not found |
| `BAD_REQUEST` | 400 | Invalid request |
| `RATE_LIMIT` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

---

## Rate Limiting

- Chat API: 60 requests/minute per user
- Other endpoints: 120 requests/minute per user
- Location API: 30 requests/minute per user

---

## WebSocket (Optional Future Feature)

For real-time stress level updates and live notifications.

```
Connection: wss://api.sahay.app/ws
Auth: Bearer <clerk_token>

Events:
- stress_level_updated
- insight_generated
- suggestion_nudge
- care_contact_suggested
```

---

## Data Retention & Privacy

- Chat messages: Retained indefinitely
- Journal entries: User-controlled retention
- Analysis records: 90-day retention
- Activity logs: 30-day retention
- GDPR: Full data export available

---

## Rate Limit Headers

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1705334400
```

---

## Pagination

List endpoints support pagination:

```
GET /api/journal?limit=20&offset=40
```

Response includes:
```json
{
  "data": [...],
  "total": 127,
  "limit": 20,
  "offset": 40,
  "hasMore": true
}
```
