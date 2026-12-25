import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { CompareProvider } from '@/lib/compare-context';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AiAssistantWidget } from '@/components/assistant/AiAssistantWidget';
import { CompareFloatingBar } from '@/components/banking/CompareFloatingBar';

export const metadata: Metadata = {
  title: 'UniBank — One Platform. Multiple Banks.',
  description:
    'Discover, compare, and initiate savings account applications across participating Indian banks from one simple platform.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans text-gray-800">
        <AuthProvider>
          <CompareProvider>
            <div className="bg-amber-50 border-b border-amber-200 px-4 py-1.5 text-center text-xs font-medium text-amber-900">
              <strong>DEMO MODE:</strong> Local demo with simulated bank data &amp; onboarding. No real bank accounts are opened and no real KYC is performed.
            </div>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CompareFloatingBar />
            <AiAssistantWidget />
          </CompareProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
