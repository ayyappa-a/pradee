'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import axios from 'axios';
import { Calendar, Tag } from 'lucide-react';

interface JournalEntry {
  id: string;
  title: string;
  summary: string;
  mood: string;
  date: string;
  stressLevel: string;
  themes: string[];
}

export default function ReflectionsPage() {
  const { userId } = useAuth();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const fetchEntries = async () => {
      try {
        const response = await axios.get('/api/journal');
        setEntries(response.data);
      } catch (error) {
        console.error('Error fetching journal entries:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEntries();
  }, [userId]);

  const moodEmojis: Record<string, string> = {
    energized: '⚡',
    calm: '🧘',
    tired: '😴',
    overwhelmed: '😰',
    sad: '💙',
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Daily Reflections</h1>
          <p className="text-text-secondary">
            Your thoughtful moments, quietly saved and understood
          </p>
        </div>

        {/* Timeline */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-pulse">
              <div className="w-12 h-12 bg-primary-accent rounded-full"></div>
            </div>
            <p className="text-text-secondary mt-4">Loading your reflections...</p>
          </div>
        ) : entries.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <p className="text-text-secondary">
              No reflections yet. Start a conversation to begin saving your thoughts.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <div key={entry.id} className="glass-card p-6 hover:border-primary-accent hover:border-opacity-30 transition-all duration-300 cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">
                      {moodEmojis[entry.mood] || '✨'}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{entry.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-text-secondary mt-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      entry.stressLevel === 'high'
                        ? 'bg-red-500 bg-opacity-10 text-red-400'
                        : entry.stressLevel === 'moderate'
                          ? 'bg-yellow-500 bg-opacity-10 text-yellow-400'
                          : 'bg-green-500 bg-opacity-10 text-green-400'
                    }`}
                  >
                    {entry.stressLevel}
                  </span>
                </div>

                <p className="text-text-secondary mb-4">{entry.summary}</p>

                {entry.themes && entry.themes.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-text-secondary" />
                    {entry.themes.map((theme) => (
                      <span
                        key={theme}
                        className="px-2 py-1 rounded-full text-xs bg-primary-accent bg-opacity-10 text-primary-accent"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
