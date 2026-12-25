import React from 'react';

export default function DisclaimerPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 space-y-4 text-sm leading-relaxed text-gray-700">
          <h1 className="text-3xl font-bold text-navy-700">Platform Disclaimer</h1>
          <p>
            <strong>UniBank is not a bank</strong> and does not claim RBI banking license or
            approval. Savings account details, interest rates, minimum balance rules, and charges
            are compiled from public bank schedules and include a last verified date.
          </p>
          <p>
            Banks listed in the directory are catalogue entries unless explicitly designated as an
            Authorized Partner. In DEMO MODE, onboarding flows are simulated and no actual bank
            account is opened.
          </p>
        </div>
      </div>
    </div>
  );
}
