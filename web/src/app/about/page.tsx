import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Landmark, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8">
          <h1 className="text-3xl font-bold text-navy-700">About UniBank</h1>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            <strong>UniBank — One Platform. Multiple Banks.</strong> We are an Indian fintech
            discovery, comparison, and onboarding-facilitation platform built to make choosing a
            savings account simple for everyone — from students and first-time internet users to
            working professionals and senior citizens.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-lg bg-surface p-4">
              <Landmark className="h-6 w-6 text-navy-700" />
              <h2 className="mt-2 font-bold text-gray-900">Not a Bank</h2>
              <p className="mt-1 text-xs text-gray-600">
                UniBank does not hold deposits or issue accounts. Participating banks perform KYC
                and account opening.
              </p>
            </div>
            <div className="rounded-lg bg-surface p-4">
              <Users className="h-6 w-6 text-navy-700" />
              <h2 className="mt-2 font-bold text-gray-900">Built for Clarity</h2>
              <p className="mt-1 text-xs text-gray-600">
                We explain minimum opening balance, average balance, and charges in plain, honest
                language.
              </p>
            </div>
            <div className="rounded-lg bg-surface p-4">
              <ShieldCheck className="h-6 w-6 text-navy-700" />
              <h2 className="mt-2 font-bold text-gray-900">Privacy & Trust</h2>
              <p className="mt-1 text-xs text-gray-600">
                Designed around India’s DPDP Act, 2023. We never ask for bank passwords or ATM PINs.
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <Link href="/explore-banks" className="btn-primary text-sm">Explore Banks</Link>
            <Link href="/contact" className="btn-secondary text-sm">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
