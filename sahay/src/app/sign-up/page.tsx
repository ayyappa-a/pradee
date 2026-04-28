'use client';

import { SignUp } from '@clerk/nextjs';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-8">
          <Heart className="w-6 h-6 text-primary-accent" />
          <span className="text-2xl font-bold gradient-text">Sahay</span>
        </Link>

        {/* Sign Up Form */}
        <SignUp
          appearance={{
            elements: {
              rootBox: 'w-full',
              card: 'bg-surface border border-white border-opacity-10 rounded-2xl',
              headerTitle: 'text-2xl font-bold text-text-primary',
              headerSubtitle: 'text-text-secondary',
              socialButtonsBlockButton:
                'border border-white border-opacity-10 bg-white bg-opacity-5 hover:bg-opacity-10',
              dividerLine: 'bg-white bg-opacity-10',
              dividerText: 'text-text-secondary',
              formFieldLabel: 'text-text-primary',
              formFieldInput:
                'bg-white bg-opacity-5 border border-white border-opacity-10 rounded-lg focus:border-primary-accent',
              formButtonPrimary:
                'bg-primary-accent hover:bg-opacity-90 rounded-lg',
              footerActionLink: 'text-primary-accent hover:text-secondary-accent',
              footerActionText: 'text-text-secondary',
            },
          }}
        />
      </div>
    </div>
  );
}
