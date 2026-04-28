'use client';

import { useAuth, useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Heart, Lock } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const { user: userData } = useUser();
  const [showPrivacyInfo, setShowPrivacyInfo] = useState(false);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-text-secondary">
            Manage your account and preferences
          </p>
        </div>

        {/* Profile Section */}
        <div className="glass-card p-8 space-y-6">
          <h2 className="text-2xl font-semibold">Your Profile</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">
                Name
              </label>
              <p className="text-lg">
                {userData?.firstName} {userData?.lastName}
              </p>
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">
                Email
              </label>
              <p className="text-lg">{user?.emailAddresses[0].emailAddress}</p>
            </div>
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="glass-card p-8 space-y-6">
          <h2 className="text-2xl font-semibold">Privacy & Security</h2>

          <div className="space-y-4">
            <div className="privacy-badge justify-start gap-3">
              <Lock className="w-5 h-5" />
              <div>
                <p className="font-medium">Your data is completely private</p>
                <p className="text-xs opacity-75">
                  No medical diagnoses. No sharing. No judgement.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowPrivacyInfo(!showPrivacyInfo)}
              className="w-full text-left px-4 py-3 rounded-lg bg-white bg-opacity-5 hover:bg-opacity-10 transition"
            >
              <p className="font-medium flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Privacy First Design
              </p>
            </button>

            {showPrivacyInfo && (
              <div className="space-y-3 p-4 bg-white bg-opacity-5 rounded-lg border border-white border-opacity-10">
                <p className="text-sm text-text-secondary">
                  <strong>How we protect you:</strong>
                </p>
                <ul className="text-sm text-text-secondary space-y-2">
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>
                      End-to-end encryption for sensitive conversations
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>
                      No medical or clinical terminology used in analysis
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>
                      Your data is not shared with third parties
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>
                      You can delete all your data anytime
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>✓</span>
                    <span>
                      GDPR and privacy-compliant
                    </span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Preferences */}
        <div className="glass-card p-8 space-y-6">
          <h2 className="text-2xl font-semibold">Preferences</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
              <div>
                <p className="font-medium">Notifications</p>
                <p className="text-sm text-text-secondary">
                  Gentle wellness reminders
                </p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
              <div>
                <p className="font-medium">Location Services</p>
                <p className="text-sm text-text-secondary">
                  For nearby wellness suggestions
                </p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between p-4 bg-white bg-opacity-5 rounded-lg">
              <div>
                <p className="font-medium">Auto-save Journal</p>
                <p className="text-sm text-text-secondary">
                  Conversations saved as reflections
                </p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="glass-card p-8 space-y-6 border-red-500 border-opacity-20">
          <h2 className="text-2xl font-semibold">Danger Zone</h2>

          <div className="space-y-3">
            <Button variant="outline">Delete All My Data</Button>
            <Button variant="destructive" onClick={() => signOut()}>
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
