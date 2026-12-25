import React from 'react';
import Link from 'next/link';
import {
  Landmark,
  Scale,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
} from 'lucide-react';

const POPULAR_BANKS = [
  {
    name: 'State Bank of India',
    slug: 'state-bank-of-india',
    category: 'Public Sector Bank',
    highlight: 'Zero-Balance BSBDA Available',
    minBalance: '₹0 (BSBDA)',
  },
  {
    name: 'HDFC Bank',
    slug: 'hdfc-bank',
    category: 'Private Sector Bank',
    highlight: 'DigiSave Youth & Regular Savings',
    minBalance: '₹5,000 – ₹10,000',
  },
  {
    name: 'ICICI Bank',
    slug: 'icici-bank',
    category: 'Private Sector Bank',
    highlight: 'Digital InstaSave Onboarding',
    minBalance: '₹10,000 (Metro/Urban)',
  },
  {
    name: 'Kotak Mahindra Bank',
    slug: 'kotak-mahindra-bank',
    category: 'Private Sector Bank',
    highlight: 'Kotak 811 Zero-Balance Digital',
    minBalance: '₹0 (811 Digital)',
  },
  {
    name: 'IDFC FIRST Bank',
    slug: 'idfc-first-bank',
    category: 'Private Sector Bank',
    highlight: 'Monthly Interest Credit',
    minBalance: '₹10,000 AMB',
  },
  {
    name: 'AU Small Finance Bank',
    slug: 'au-small-finance-bank',
    category: 'Small Finance Bank',
    highlight: 'Zero-Balance AU Digital Savings',
    minBalance: '₹0 (Digital)',
  },
];

const HOME_FAQS = [
  {
    q: 'Is UniBank a bank?',
    a: 'No. UniBank is a discovery, comparison, and onboarding platform. Actual KYC, verification, and account opening are performed directly by the participating bank.',
  },
  {
    q: 'What is the difference between Minimum Opening Balance and Minimum Average Balance?',
    a: 'Minimum Opening Balance is the amount needed when opening the account. Minimum Average Balance (MAB/QAB) is the average balance you maintain over a month or quarter.',
  },
  {
    q: 'Does UniBank charge any fee to compare accounts?',
    a: 'No. Exploring banks, comparing savings accounts, and checking indicative eligibility on UniBank is completely free.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">
              <ShieldCheck className="h-4 w-4" />
              One Platform. Multiple Banks.
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy-700 sm:text-4xl lg:text-5xl">
              Find the Right Savings Account for You.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Discover and compare savings accounts from participating banks. Everything you need to
              make a better banking choice, in one place.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/explore-banks" className="btn-primary">
                Explore Banks
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/compare" className="btn-secondary">
                Compare Accounts
              </Link>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Simple, transparent information for students, working professionals, families, and
              senior citizens across India.
            </p>
          </div>

          {/* Simple Professional Banking Illustration */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-surface p-6">
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-navy-700 text-white">
                      <Landmark className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-navy-700">
                      Side-by-Side Clarity
                    </span>
                  </div>
                  <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                    Verified Info
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-lg bg-surface p-3">
                    <div>
                      <p className="text-xs text-gray-500">Zero-Balance Options</p>
                      <p className="text-sm font-semibold text-gray-900">BSBDA & Digital Accounts</p>
                    </div>
                    <span className="text-sm font-bold text-green-700">₹0 Min</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-surface p-3">
                    <div>
                      <p className="text-xs text-gray-500">Clear Charge Breakdown</p>
                      <p className="text-sm font-semibold text-gray-900">
                        Opening vs. Average Balance
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-green-700" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-surface p-3">
                    <div>
                      <p className="text-xs text-gray-500">Bank-Controlled KYC</p>
                      <p className="text-sm font-semibold text-gray-900">
                        Authorized Onboarding Flow
                      </p>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-navy-700" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: EXPLORE POPULAR BANKS */}
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-navy-700">Explore Popular Banks</h2>
              <p className="mt-1 text-sm text-gray-600">
                Browse Public Sector, Private Sector, and Small Finance Banks in our catalogue.
              </p>
            </div>
            <Link
              href="/explore-banks"
              className="inline-flex items-center text-sm font-semibold text-navy-700 hover:underline"
            >
              View all 26 banks <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_BANKS.map((bank) => (
              <Link
                key={bank.slug}
                href={`/banks/${bank.slug}`}
                className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700">
                      {bank.category}
                    </span>
                    <span className="text-xs text-gray-500">Catalogue</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-gray-900">{bank.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{bank.highlight}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
                  <span className="text-gray-500">Min Balance: <strong className="text-gray-800">{bank.minBalance}</strong></span>
                  <span className="font-semibold text-navy-700">View Details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPARE SAVINGS ACCOUNTS */}
      <section className="border-y border-gray-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-navy-100 bg-navy-50 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700">
                <Scale className="h-5 w-5" />
                Compare Up to 4 Accounts
              </div>
              <h2 className="mt-2 text-2xl font-bold text-navy-700">
                Compare Minimum Balance, Interest Rates & Charges
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                No confusing bank jargon. See opening balance, monthly/quarterly average balance,
                debit card fees, ATM rules, and eligibility side-by-side.
              </p>
            </div>
            <Link href="/compare" className="btn-primary shrink-0">
              Compare Accounts Now
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW UNIBANK WORKS */}
      <section className="bg-surface py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-navy-700">How UniBank Works</h2>
            <p className="mt-2 text-sm text-gray-600">
              Three simple steps to find and apply for a savings account.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                STEP 1 — Explore Banks
              </span>
              <h3 className="mt-2 text-lg font-bold text-gray-900">
                Discover available savings account options.
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Search across Public Sector, Private Sector, and Small Finance Banks in India.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                STEP 2 — Compare Accounts
              </span>
              <h3 className="mt-2 text-lg font-bold text-gray-900">
                Compare minimum balance, charges, features and eligibility.
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Check plain-language explanations before you choose an account.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                STEP 3 — Apply Online
              </span>
              <h3 className="mt-2 text-lg font-bold text-gray-900">
                Start your application through an authorized bank onboarding process.
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                Complete KYC directly with the participating bank and track status in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE UNIBANK? */}
      <section className="border-t border-gray-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy-700">Why Choose UniBank?</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Simple Language',
                desc: 'Clear explanations of minimum balance, debit card fees, and transaction rules.',
              },
              {
                title: 'Verified Information',
                desc: 'Every account page displays its last verified date and official bank terms.',
              },
              {
                title: 'Privacy First',
                desc: 'We never ask for bank passwords, ATM PINs, or Aadhaar authentication OTPs.',
              },
              {
                title: 'Built for Everyone',
                desc: 'Designed for students, first-time users, professionals, and senior citizens.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-200 bg-surface p-5">
                <CheckCircle2 className="h-6 w-6 text-green-700" />
                <h3 className="mt-3 text-base font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
      <section className="border-t border-gray-200 bg-surface py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-navy-700">Frequently Asked Questions</h2>
            <Link href="/faq" className="text-sm font-semibold text-navy-700 hover:underline">
              All FAQs →
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {HOME_FAQS.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="flex items-start gap-2 text-base font-semibold text-gray-900">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" />
                  {faq.q}
                </h3>
                <p className="mt-2 pl-7 text-sm leading-relaxed text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
