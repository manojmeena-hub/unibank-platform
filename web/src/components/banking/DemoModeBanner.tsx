import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function DemoModeBanner({ className = '' }: { className?: string }) {
  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 ${className}`}
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
      <div>
        <p className="font-semibold">
          DEMO MODE — This is a simulated application. No actual bank account will be opened.
        </p>
        <p className="mt-0.5 text-xs text-amber-800">
          Until a participating bank officially authorizes live API integration, KYC handoff and
          status updates are simulated for demonstration only.
        </p>
      </div>
    </div>
  );
}
