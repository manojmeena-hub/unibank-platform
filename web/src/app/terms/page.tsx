import React from 'react';

export default function TermsPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 space-y-4 text-sm leading-relaxed text-gray-700">
          <h1 className="text-3xl font-bold text-navy-700">Terms & Conditions</h1>
          <p>
            By using UniBank, you acknowledge that UniBank is an informational discovery and
            application-facilitation platform, not a bank.
          </p>
          <p>
            Final KYC verification, eligibility assessment, and savings account approval are
            performed exclusively by the participating bank under RBI regulations and the bank’s
            official terms.
          </p>
        </div>
      </div>
    </div>
  );
}
