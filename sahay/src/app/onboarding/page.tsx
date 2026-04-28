'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Heart, Users, Shield, ArrowRight } from 'lucide-react';
import axios from 'axios';

export default function OnboardingPage() {
  const { userId } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const handleContinue = async () => {
    if (step === 3) {
      // Complete onboarding
      setIsLoading(true);
      try {
        // Save privacy consent
        // Redirect to app
        router.push('/app');
      } finally {
        setIsLoading(false);
      }
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">
        {/* Progress Bar */}
        <div className="flex gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full transition-all ${
                i <= step ? 'bg-primary-accent' : 'bg-white bg-opacity-10'
              }`}
            />
          ))}
        </div>

        {/* Logo */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-primary-accent" />
            <span className="text-2xl font-bold gradient-text">Sahay</span>
          </div>
        </div>

        {/* Step 1: Welcome */}
        {step === 1 && (
          <div className="space-y-6 glass-card p-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold">Welcome to Sahay</h2>
              <p className="text-text-secondary text-lg max-w-md mx-auto">
                We're here to support you with care, without judgment. Let's get you set up.
              </p>
            </div>

            <div className="space-y-4 bg-white bg-opacity-5 p-6 rounded-2xl">
              <div className="flex gap-4">
                <Heart className="w-6 h-6 text-primary-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Passive Support</h3>
                  <p className="text-sm text-text-secondary">
                    Chat naturally. We quietly understand your stress patterns.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Shield className="w-6 h-6 text-secondary-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Privacy First</h3>
                  <p className="text-sm text-text-secondary">
                    No medical diagnoses. No data sharing. Just support.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Users className="w-6 h-6 text-highlight flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Your Circle</h3>
                  <p className="text-sm text-text-secondary">
                    Add trusted people. We'll suggest when to ask for help.
                  </p>
                </div>
              </div>
            </div>

            <Button onClick={handleContinue} className="btn-premium w-full gap-2">
              Let's Get Started <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Step 2: Privacy */}
        {step === 2 && (
          <div className="space-y-6 glass-card p-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Your Privacy Matters</h2>
              <p className="text-text-secondary">
                How we keep your data safe
              </p>
            </div>

            <div className="space-y-4 bg-white bg-opacity-5 p-6 rounded-2xl">
              {[
                'No clinical language or medical diagnoses',
                'Conversations encrypted and never shared',
                'Full control over your data - delete anytime',
                'GDPR compliant with data export available',
                'No medical practitioners involved unless you choose',
                'AI analysis is for your eyes only',
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-green-400 text-xl">✓</span>
                  <span className="text-text-secondary">{item}</span>
                </div>
              ))}
            </div>

            <label className="flex items-start gap-3 p-4 bg-white bg-opacity-5 rounded-lg cursor-pointer hover:bg-opacity-10 transition">
              <input
                type="checkbox"
                checked={privacyConsent}
                onChange={(e) => setPrivacyConsent(e.target.checked)}
                className="w-5 h-5 mt-1"
              />
              <span className="text-sm text-text-secondary">
                I understand Sahay's privacy-first approach and consent to gentle wellness support
              </span>
            </label>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleContinue}
                disabled={!privacyConsent}
                className="btn-premium flex-1 gap-2"
              >
                I Consent <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Care Circle Setup */}
        {step === 3 && (
          <div className="space-y-6 glass-card p-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Build Your Care Circle</h2>
              <p className="text-text-secondary">
                Add trusted people who can support you (optional)
              </p>
            </div>

            <div className="bg-white bg-opacity-5 p-6 rounded-2xl">
              <p className="text-sm text-text-secondary mb-4">
                These are people you trust to help when you need support. Sahay will suggest reaching out to them when it might help.
              </p>

              <div className="space-y-3">
                {['family', 'friend', 'professional'].map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-3 p-3 border border-white border-opacity-10 rounded-lg hover:bg-white hover:bg-opacity-5 cursor-pointer transition"
                  >
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="capitalize font-medium">{type}</span>
                  </label>
                ))}
              </div>

              <p className="text-xs text-text-secondary mt-4">
                You can add contacts after setup - no need to do it now.
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleContinue}
                disabled={isLoading}
                className="btn-premium flex-1 gap-2"
              >
                {isLoading ? 'Setting up...' : 'Start Chatting'} {!isLoading && <ArrowRight className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
