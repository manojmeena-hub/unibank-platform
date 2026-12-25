import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 space-y-4 text-sm leading-relaxed text-gray-700">
          <h1 className="text-3xl font-bold text-navy-700">Privacy Policy (DPDP Act, 2023)</h1>
          <p className="text-xs text-gray-500">Last Updated: December 2026</p>
          <p>
            UniBank is committed to protecting your personal data in accordance with the Digital
            Personal Data Protection Act, 2023 (DPDP Act) and DPDP Rules, 2025.
          </p>
          <h2 className="text-lg font-bold text-navy-700">1. Data We Collect</h2>
          <p>
            We collect only the minimum information needed for your account discovery, comparison,
            and onboarding initiation (such as your name, mobile number, email address, city, and
            occupation). We never collect or store bank passwords, ATM PINs, card PINs, or Aadhaar
            authentication OTPs.
          </p>
          <h2 className="text-lg font-bold text-navy-700">2. Purpose & Informed Consent</h2>
          <p>
            Your data is processed only with your explicit, itemized consent—for example, when
            registering on UniBank or initiating an application handoff to a participating bank.
          </p>
          <h2 className="text-lg font-bold text-navy-700">3. Your Data Principal Rights</h2>
          <p>
            You can view your consent history, download a copy of your data, or submit a correction/erasure
            request from your Customer Dashboard under Privacy Settings, or by contacting our
            Grievance Officer at grievance@unibank.in.
          </p>
        </div>
      </div>
    </div>
  );
}
