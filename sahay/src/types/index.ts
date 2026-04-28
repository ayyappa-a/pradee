export type SentimentType = 'positive' | 'neutral' | 'negative';
export type StressLevel = 'low' | 'moderate' | 'high';
export type Mood = 'energized' | 'calm' | 'tired' | 'overwhelmed' | 'sad';
export type CareContactRelationship = 'family' | 'friend' | 'professional' | 'volunteer';
export type HealthResourceType = 'clinic' | 'therapy' | 'support_group' | 'park' | 'cafe' | 'quiet_space';
export type WellnessSuggestionType = 'hydration' | 'rest' | 'breathing' | 'stretch' | 'outdoor' | 'delegate';
export type InsightType = 'trend' | 'pattern' | 'alert' | 'suggestion';
export type SeverityLevel = 'info' | 'warning' | 'alert';

export interface StressAnalysisResult {
  sentimentScore: number;
  stressLevel: StressLevel;
  burnoutRisk: number;
  detectedPatterns: string[];
  emotionKeywords: string[];
  ventingFrequency: number;
  suggestedNudgeType: WellnessSuggestionType | null;
}

export interface JournalEntryData {
  title: string;
  summary: string;
  fullText: string;
  mood: Mood;
  moodScore: number;
  tags: string[];
  themes: string[];
  stressLevel: StressLevel;
  burnoutRisk: number;
  suggestions: string[];
}

export interface WellnessInsightData {
  type: InsightType;
  title: string;
  description: string;
  dataPoints: string[];
  severity: SeverityLevel;
  recommendation?: string;
  resources: string[];
}

export interface CareCircleContact {
  name: string;
  relationship: CareContactRelationship;
  email?: string;
  phone?: string;
  helpCategories: string[];
}

export interface HealthResourceData {
  type: HealthResourceType;
  name: string;
  description?: string;
  latitude: number;
  longitude: number;
  address: string;
  phone?: string;
  website?: string;
  email?: string;
  placeId?: string;
  distance?: number;
  tags: string[];
}
