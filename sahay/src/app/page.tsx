import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="ambient-gradient min-h-screen overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white border-opacity-5 bg-background bg-opacity-80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary-accent" />
            <span className="text-xl font-bold gradient-text">Sahay</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button className="btn-premium">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center px-6 py-20">
        {/* Ambient blobs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Support for the
              <br />
              <span className="gradient-text">ones who support everyone</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-xl mx-auto">
              Sahay is an AI-powered companion designed specifically for caregivers. We quietly detect stress and offer gentle, dignified support without labels or judgment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link href="/sign-up">
              <Button size="lg" className="btn-premium gap-2 w-full sm:w-auto">
                Start Your Journey <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Privacy badge */}
          <div className="flex justify-center pt-4">
            <div className="privacy-badge">
              <Shield className="w-4 h-4" />
              <span>Your reflections stay private</span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Thoughtfully Designed for You</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Every feature is built with the caregiver's wellbeing in mind
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <Sparkles className="w-6 h-6" />,
              title: 'Intelligent Detection',
              description:
                'Sahay subtly understands your stress patterns without requiring you to label them.',
            },
            {
              icon: <Heart className="w-6 h-6" />,
              title: 'Gentle Support',
              description:
                'Receive warm suggestions and insights that feel human and caring.',
            },
            {
              icon: <Shield className="w-6 h-6" />,
              title: 'Privacy First',
              description:
                'No medical diagnoses, no data sharing. Your story stays yours.',
            },
          ].map((feature, i) => (
            <div key={i} className="wellness-card">
              <div className="text-primary-accent mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-text-secondary text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-2xl mx-auto text-center space-y-6 glass-card p-12">
          <h2 className="text-3xl font-bold">Ready to take the first step?</h2>
          <p className="text-text-secondary">
            Join caregivers who are discovering balance and support through Sahay.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="btn-premium">
              Start Free Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white border-opacity-5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-text-secondary text-sm">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-primary-accent" />
            <span>&copy; 2024 Sahay. Built with care.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text-primary transition">Privacy</a>
            <a href="#" className="hover:text-text-primary transition">Terms</a>
            <a href="#" className="hover:text-text-primary transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
