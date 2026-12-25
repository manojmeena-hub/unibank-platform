import React from 'react';

const FAQS = [
  {
    q: 'Is UniBank a bank or NBFC?',
    a: 'No. UniBank is a fintech discovery, comparison, and onboarding-facilitation platform. UniBank does not accept deposits or independently open bank accounts. All KYC, verification, and account approvals are handled by the respective participating bank.',
  },
  {
    q: 'What is the difference between Minimum Opening Balance and Minimum Average Balance?',
    a: 'Minimum Opening Balance is the initial deposit needed when opening the account. Minimum Average Balance (Monthly or Quarterly) is the average amount you must maintain over each month or quarter to avoid non-maintenance charges.',
  },
  {
    q: 'Which banks offer zero-balance savings accounts?',
    a: 'Several banks offer Basic Savings Bank Deposit Accounts (BSBDA) or digital zero-balance accounts, including SBI, PNB, UCO Bank, Bank of Maharashtra, Kotak Mahindra Bank (811), IndusInd Bank (Delite), AU Small Finance Bank, Ujjivan, Equitas, ESAF, and Utkarsh Small Finance Bank.',
  },
  {
    q: 'What does DEMO MODE mean?',
    a: 'Until a participating bank officially authorizes live API integration with UniBank, applications run in DEMO MODE. In DEMO MODE, the onboarding flow is simulated and no real bank account is opened.',
  },
  {
    q: 'Does UniBank store my Aadhaar OTP, ATM PIN, or bank password?',
    a: 'Never. UniBank never asks for your bank password, ATM PIN, card PIN, or Aadhaar authentication OTP.',
  },
];

export default function FaqPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-navy-700">Frequently Asked Questions</h1>
        <p className="mt-2 text-base text-gray-600">
          Clear answers about savings accounts, eligibility, KYC, and how UniBank works.
        </p>

        <div className="mt-8 space-y-4">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-base font-bold text-navy-700">{f.q}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
