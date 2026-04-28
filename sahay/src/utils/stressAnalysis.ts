/**
 * Stress Detection Engine
 * Analyzes user interactions for stress indicators
 */

import { StressAnalysisResult } from '@/types';

export interface StressIndicator {
  keyword: string;
  weight: number;
  category: string;
}

// Stress indicators database
const NEGATIVE_INDICATORS: StressIndicator[] = [
  // Exhaustion
  { keyword: 'exhausted', weight: 0.9, category: 'exhaustion' },
  { keyword: 'tired', weight: 0.7, category: 'exhaustion' },
  { keyword: 'drained', weight: 0.9, category: 'exhaustion' },
  { keyword: 'burned out', weight: 1.0, category: 'exhaustion' },
  
  // Overwhelm
  { keyword: 'overwhelmed', weight: 1.0, category: 'overwhelm' },
  { keyword: 'can\'t handle', weight: 0.95, category: 'overwhelm' },
  { keyword: 'too much', weight: 0.85, category: 'overwhelm' },
  { keyword: 'drowning', weight: 0.95, category: 'overwhelm' },
  
  // Guilt/Blame
  { keyword: 'guilty', weight: 0.8, category: 'guilt' },
  { keyword: 'failure', weight: 0.9, category: 'guilt' },
  { keyword: 'not good enough', weight: 0.95, category: 'guilt' },
  
  // Helplessness
  { keyword: 'hopeless', weight: 0.95, category: 'helplessness' },
  { keyword: 'can\'t do anything', weight: 0.9, category: 'helplessness' },
  { keyword: 'stuck', weight: 0.8, category: 'helplessness' },
  
  // Isolation
  { keyword: 'alone', weight: 0.75, category: 'isolation' },
  { keyword: 'isolated', weight: 0.85, category: 'isolation' },
  { keyword: 'nobody understands', weight: 0.9, category: 'isolation' },
  
  // Anger/Frustration
  { keyword: 'frustrated', weight: 0.7, category: 'anger' },
  { keyword: 'angry', weight: 0.75, category: 'anger' },
  { keyword: 'irritated', weight: 0.65, category: 'anger' },
];

const POSITIVE_INDICATORS: StressIndicator[] = [
  { keyword: 'great', weight: 0.9, category: 'positive' },
  { keyword: 'wonderful', weight: 0.95, category: 'positive' },
  { keyword: 'happy', weight: 0.9, category: 'positive' },
  { keyword: 'grateful', weight: 0.85, category: 'positive' },
  { keyword: 'managed', weight: 0.7, category: 'positive' },
  { keyword: 'better', weight: 0.8, category: 'positive' },
];

export function calculateStressScore(text: string): number {
  const lowerText = text.toLowerCase();
  let positiveScore = 0;
  let negativeScore = 0;

  // Count negative indicators
  NEGATIVE_INDICATORS.forEach((indicator) => {
    const regex = new RegExp(`\\b${indicator.keyword}\\b`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) {
      negativeScore += matches.length * indicator.weight;
    }
  });

  // Count positive indicators
  POSITIVE_INDICATORS.forEach((indicator) => {
    const regex = new RegExp(`\\b${indicator.keyword}\\b`, 'gi');
    const matches = lowerText.match(regex);
    if (matches) {
      positiveScore += matches.length * indicator.weight;
    }
  });

  // Normalize to 0-1 scale
  const totalScore = positiveScore + negativeScore;
  if (totalScore === 0) return 0.5; // neutral

  const stressScore = negativeScore / totalScore;
  return Math.min(Math.max(stressScore, 0), 1);
}

export function classifyStressLevel(score: number): 'low' | 'moderate' | 'high' {
  if (score < 0.33) return 'low';
  if (score < 0.67) return 'moderate';
  return 'high';
}

export function extractEmotionKeywords(text: string): string[] {
  const keywords: string[] = [];
  const lowerText = text.toLowerCase();

  NEGATIVE_INDICATORS.forEach((indicator) => {
    const regex = new RegExp(`\\b${indicator.keyword}\\b`, 'gi');
    if (regex.test(lowerText)) {
      keywords.push(indicator.keyword);
    }
  });

  POSITIVE_INDICATORS.forEach((indicator) => {
    const regex = new RegExp(`\\b${indicator.keyword}\\b`, 'gi');
    if (regex.test(lowerText)) {
      keywords.push(indicator.keyword);
    }
  });

  return [...new Set(keywords)]; // Remove duplicates
}

export function detectBurnoutPatterns(
  messages: Array<{ content: string; createdAt: Date }>
): {
  patterns: string[];
  burnoutRisk: number;
  ventingFrequency: number;
} {
  const patterns: string[] = [];
  let ventingCount = 0;
  let burnoutIndicatorCount = 0;

  messages.forEach((msg) => {
    const stressScore = calculateStressScore(msg.content);
    if (stressScore > 0.7) {
      ventingCount++;
    }

    const hasExhaustion = /exhausted|drained|burned out|tired/i.test(msg.content);
    const hasOverwhelm = /overwhelmed|can't|too much/i.test(msg.content);
    const hasGuilt = /guilty|failure|not good enough/i.test(msg.content);

    if (hasExhaustion) patterns.push('exhaustion');
    if (hasOverwhelm) patterns.push('overwhelm');
    if (hasGuilt) patterns.push('guilt');

    if (hasExhaustion && hasOverwhelm) burnoutIndicatorCount++;
  });

  const ventingFrequency = messages.length > 0 ? ventingCount / messages.length : 0;
  const burnoutRisk = Math.min(ventingFrequency + (burnoutIndicatorCount * 0.2), 1);

  return {
    patterns: [...new Set(patterns)],
    burnoutRisk,
    ventingFrequency,
  };
}

export function suggestWellnessAction(
  stressLevel: string,
  patterns: string[]
): 'hydration' | 'rest' | 'breathing' | 'stretch' | 'outdoor' | 'delegate' | null {
  if (patterns.includes('exhaustion') && stressLevel === 'high') {
    return 'rest';
  }
  if (patterns.includes('overwhelm')) {
    return 'breathing';
  }
  if (patterns.includes('isolation')) {
    return 'outdoor';
  }
  if (patterns.includes('guilt')) {
    return 'delegate';
  }

  // Default suggestions based on stress level
  const randomSuggestions = ['hydration', 'stretch', 'outdoor', 'breathing'];
  return randomSuggestions[Math.floor(Math.random() * randomSuggestions.length)] as any;
}
