import type { Metadata } from 'next';
import { AssessmentProvider } from '@/contexts/AssessmentContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Schema Therapy Tool - What\'s Running in Your Background?',
  description: 'An educational tool based on Schema Therapy research to help identify background psychological patterns and schema modes.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-white flex flex-col">
        <AssessmentProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </AssessmentProvider>
      </body>
    </html>
  );
}