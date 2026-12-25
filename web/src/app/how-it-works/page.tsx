import React from 'react';
import Link from 'next/link';

const STEPS = [
  {
    step: 'STEP 1 — Explore Banks',
    title: 'Discover available savings account options',
    desc: 'Browse Public Sector, Private Sector, and Small Finance Banks in India. Filter by zero-balance availability or search by bank name.',
  },
  {
    step: 'STEP 2 — Compare Accounts',
    title: 'Compare minimum balance, charges, features and eligibility',
    desc: 'Compare up to 4 savings accounts side by side. See minimum opening balance, monthly/quarterly average balance, debit card fees, and required documents clearly.',
  },
  {
    step: 'STEP 3 — Apply Online',
    title: 'Start your application through an authorized bank onboarding process',
    desc: 'Provide basic applicant details and informed consent on UniBank, then continue to the participating bank’s controlled KYC and verification process. Track every status update in your UniBank dashboard.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-navy-700">How UniBank Works</h1>
        <p className="mt-2 text-base text-gray-600">
          Simple, transparent steps from discovering a bank to tracking your application.
        </p>

        <div className="mt-8 space-y-5">
          {STEPS.map((s) => (
            <div key={s.step} className="rounded-xl border border-gray-200 bg-white p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {s.step}
              </span>
              <h2 className="mt-1.5 text-xl font-bold text-gray-900">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-3">
          <Link href="/explore-banks" className="btn-primary text-sm">Explore Banks</Link>
          <Link href="/compare" className="btn-secondary text-sm">Compare Accounts</Link>
        </div>
      </div>
    </div>
  );
}
