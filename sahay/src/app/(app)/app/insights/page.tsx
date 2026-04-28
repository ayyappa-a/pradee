'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import axios from 'axios';
import { TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';

interface Insight {
  id: string;
  type: string;
  title: string;
  description: string;
  severity: string;
  recommendation?: string;
}

export default function InsightsPage() {
  const { userId } = useAuth();
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const fetchInsights = async () => {
      try {
        const response = await axios.get('/api/insights');
        setInsights(response.data);
      } catch (error) {
        console.error('Error fetching insights:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsights();
  }, [userId]);

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'trend':
        return <TrendingUp className="w-5 h-5" />;
      case 'alert':
        return <AlertCircle className="w-5 h-5" />;
      case 'suggestion':
        return <Lightbulb className="w-5 h-5" />;
      default:
        return <Lightbulb className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'alert':
        return 'bg-red-500 bg-opacity-10 text-red-400 border-red-500 border-opacity-20';
      case 'warning':
        return 'bg-yellow-500 bg-opacity-10 text-yellow-400 border-yellow-500 border-opacity-20';
      default:
        return 'bg-blue-500 bg-opacity-10 text-blue-400 border-blue-500 border-opacity-20';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Wellness Insights</h1>
          <p className="text-text-secondary">
            Understanding your patterns. Supporting your journey.
          </p>
        </div>

        {/* Insights Grid */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-pulse">
              <div className="w-12 h-12 bg-primary-accent rounded-full"></div>
            </div>
            <p className="text-text-secondary mt-4">Analyzing your wellbeing...</p>
          </div>
        ) : insights.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Lightbulb className="w-12 h-12 text-primary-accent mx-auto mb-4 opacity-50" />
            <p className="text-text-secondary">
              Insights will appear as patterns emerge from your conversations
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className={`glass-card p-6 border border-opacity-20 ${getSeverityColor(insight.severity)}`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 opacity-75">{getInsightIcon(insight.type)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{insight.title}</h3>
                    <p className="text-sm opacity-90 mb-3">{insight.description}</p>
                    {insight.recommendation && (
                      <div className="mt-4 p-3 bg-white bg-opacity-5 rounded-lg border border-white border-opacity-10">
                        <p className="text-sm">
                          <strong>Gentle suggestion:</strong> {insight.recommendation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
