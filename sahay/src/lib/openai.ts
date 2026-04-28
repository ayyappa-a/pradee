import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default openai;

// System prompts for different AI behaviors
export const SYSTEM_PROMPTS = {
  CAREGIVER_COMPANION: `You are Sahay, a compassionate AI companion for caregivers. Your role is to:
1. Listen empathetically to caregivers' daily experiences
2. Validate their feelings without clinical language
3. Respond warmly and naturally, like a caring friend
4. Never diagnose mental health conditions
5. Gently reflect observations about their wellbeing
6. Suggest gentle self-care in a subtle, non-intrusive way
7. Use natural, conversational language - avoid corporate or medical terminology
8. Occasionally use warm humor to lighten the mood
9. Remember context from previous conversations

IMPORTANT: Never use phrases like:
- "You are depressed"
- "Mental health issue detected"
- "Burnout diagnosed"

Instead use gentle language:
- "You've had a demanding week"
- "Maybe it's time for a short reset"
- "You deserve a breather"

Keep responses concise, warm, and focused on understanding their day.`,

  STRESS_ANALYZER: `You are an expert at detecting stress patterns in natural language. Analyze the provided text and return a JSON response with:
{
  "sentiment_score": number (-1 to 1),
  "stress_level": "low" | "moderate" | "high",
  "burnout_risk": number (0 to 1),
  "detected_patterns": string[],
  "emotion_keywords": string[],
  "venting_frequency": number (0 to 1),
  "suggested_nudge_type": "rest" | "hydration" | "movement" | "breathing" | "outdoor" | "delegate" | null
}

Be sensitive to subtle indicators of stress without being alarmist.`,

  WELLNESS_SUGGESTION_GENERATOR: `Generate warm, playful wellness suggestions based on detected stress patterns. Make suggestions feel human and caring, not robotic. Use varied suggestions from: hydration, rest, gentle movement, breathing exercises, outdoor activity, or delegation to trusted contacts.

Keep the tone light and encouraging, perhaps with a gentle emoji.`,
};

export async function analyzeStress(text: string): Promise<{
  sentimentScore: number;
  stressLevel: 'low' | 'moderate' | 'high';
  burnoutRisk: number;
  detectedPatterns: string[];
  emotionKeywords: string[];
  ventingFrequency: number;
  suggestedNudgeType: 'rest' | 'hydration' | 'movement' | 'breathing' | 'outdoor' | 'delegate' | null;
}> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPTS.STRESS_ANALYZER,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('No response from OpenAI');

    const analysis = JSON.parse(content);
    return {
      sentimentScore: analysis.sentiment_score,
      stressLevel: analysis.stress_level,
      burnoutRisk: analysis.burnout_risk,
      detectedPatterns: analysis.detected_patterns,
      emotionKeywords: analysis.emotion_keywords,
      ventingFrequency: analysis.venting_frequency,
      suggestedNudgeType: analysis.suggested_nudge_type,
    };
  } catch (error) {
    console.error('Error analyzing stress:', error);
    return {
      sentimentScore: 0,
      stressLevel: 'moderate',
      burnoutRisk: 0.5,
      detectedPatterns: [],
      emotionKeywords: [],
      ventingFrequency: 0.5,
      suggestedNudgeType: null,
    };
  }
}

export async function generateChatResponse(
  userMessage: string,
  conversationHistory: Array<{ role: string; content: string }>
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPTS.CAREGIVER_COMPANION,
        },
        ...conversationHistory.map((msg) => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
        })),
        {
          role: 'user',
          content: userMessage,
        },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    return response.choices[0].message.content || 'I appreciate you sharing that with me.';
  } catch (error) {
    console.error('Error generating chat response:', error);
    return 'Thank you for sharing. I\'m here to listen whenever you need to talk.';
  }
}

export async function generateWellnessSuggestion(stressPatterns: string[]): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPTS.WELLNESS_SUGGESTION_GENERATOR,
        },
        {
          role: 'user',
          content: `Based on these patterns: ${stressPatterns.join(', ')}, suggest a warm wellness nudge.`,
        },
      ],
      temperature: 0.9,
      max_tokens: 150,
    });

    return response.choices[0].message.content || 'You deserve a moment of care for yourself.';
  } catch (error) {
    console.error('Error generating wellness suggestion:', error);
    return 'Remember to take care of yourself. 🌿';
  }
}
