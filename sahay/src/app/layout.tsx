import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sahay - Caregiver Support',
  description:
    'AI-powered passive caregiver support assistant. Support for the ones who support everyone.',
  keywords: 'caregiver, wellness, mental health, support, AI',
  authors: [{ name: 'Sahay Team' }],
  openGraph: {
    title: 'Sahay',
    description:
      'Support for the ones who support everyone.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const hasClerkKey = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  const content = (
    <html lang="en">
      <body className="bg-background text-text-primary antialiased">
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );

  if (!hasClerkKey) {
    return content;
  }

  return (
    <ClerkProvider>{content}</ClerkProvider>
  );
}
