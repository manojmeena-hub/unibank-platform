import React from 'react';
import Link from 'next/link';
import { Landmark } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-surface text-gray-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-700 text-white">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-navy-700">UniBank</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              One Platform. Multiple Banks. Helping Indian residents discover, compare, and initiate
              savings account applications simply and transparently.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-700">
              Platform
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li><Link href="/explore-banks" className="hover:text-navy-700">Explore Banks</Link></li>
              <li><Link href="/accounts" className="hover:text-navy-700">Savings Accounts</Link></li>
              <li><Link href="/compare" className="hover:text-navy-700">Compare Accounts</Link></li>
              <li><Link href="/how-it-works" className="hover:text-navy-700">How It Works</Link></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-700">
              Support
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-navy-700">About UniBank</Link></li>
              <li><Link href="/faq" className="hover:text-navy-700">Frequently Asked Questions</Link></li>
              <li><Link href="/contact" className="hover:text-navy-700">Contact & Grievance</Link></li>
              <li><Link href="/admin/login" className="hover:text-navy-700">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-700">
              Legal & Trust
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-navy-700">Privacy Policy (DPDP)</Link></li>
              <li><Link href="/terms" className="hover:text-navy-700">Terms & Conditions</Link></li>
              <li><Link href="/security" className="hover:text-navy-700">Security Policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-navy-700">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        {/* Mandatory Regulatory Disclaimer */}
        <div className="mt-10 rounded-lg border border-gray-200 bg-white p-4 text-xs leading-relaxed text-gray-600">
          <strong className="text-navy-700">Important Notice:</strong> UniBank is a discovery,
          comparison, and onboarding-facilitation platform. <strong>UniBank is not a bank</strong>{' '}
          and does not independently issue bank accounts or hold customer deposits. Actual KYC,
          verification, approval, and account issuance are performed solely by the respective
          participating bank or authorized regulated entity. Bank listings marked as Catalogue
          entries are for informational comparison and do not imply an active partnership unless
          explicitly verified.
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} UniBank India. All rights reserved.</p>
          <p>Designed for clarity, accessibility, and DPDP compliance.</p>
        </div>
      </div>
    </footer>
  );
}
