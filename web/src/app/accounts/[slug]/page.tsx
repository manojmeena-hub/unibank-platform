'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  Scale,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { apiFetch, formatDateIN, formatINR } from '@/lib/api';
import { BankProduct } from '@/lib/types';
import { useCompare } from '@/lib/compare-context';

export default function AccountDetailsPage() {
  const params = useParams<{ slug: string }>();
  const [product, setProduct] = useState<BankProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const { addItem, hasItem } = useCompare();

  // Eligibility checker state
  const [age, setAge] = useState('25');
  const [occupation, setOccupation] = useState('Salaried');
  const [isResidentIndian, setIsResidentIndian] = useState(true);
  const [hasDocs, setHasDocs] = useState(true);
  const [eligResult, setEligResult] = useState<{
    eligible: boolean;
    reasons: string[];
    disclaimer: string;
  } | null>(null);

  useEffect(() => {
    apiFetch<BankProduct>(`/products/${params.slug}`)
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [params.slug]);

  const handleEligibilityCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product) return;
    try {
      const res = await apiFetch<{
        eligible: boolean;
        reasons: string[];
        disclaimer: string;
      }>(`/products/${product.id}/eligibility-check`, {
        method: 'POST',
        body: JSON.stringify({
          age: Number(age) || 18,
          occupation,
          isResidentIndian,
          hasAadhaarAndPan: hasDocs,
        }),
      });
      setEligResult(res);
    } catch {
      // ignore
    }
  };

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-gray-500">Loading account details...</div>;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-navy-700">Account Product Not Found</h1>
        <Link href="/accounts" className="btn-primary mt-4">Browse Savings Accounts</Link>
      </div>
    );
  }

  const added = hasItem(product.id);

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href={product.bank ? `/banks/${product.bank.slug}` : '/accounts'}
          className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to {product.bank?.name || 'Savings Accounts'}
        </Link>

        {/* Top Summary Card */}
        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-navy-50 px-2.5 py-1 text-xs font-semibold text-navy-700">
                  {product.bank?.name}
                </span>
                <span className="rounded bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                  {product.accountType}
                </span>
                {product.isZeroBalance && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-800">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Zero-Balance Account
                  </span>
                )}
              </div>
              <h1 className="mt-3 text-2xl font-bold text-navy-700 sm:text-3xl">{product.name}</h1>
              <p className="mt-2 max-w-3xl text-sm text-gray-600">{product.summary}</p>
              <p className="mt-3 text-xs text-gray-500">
                <strong>Last Verified:</strong> {formatDateIN(product.lastVerifiedAt)} •{' '}
                <strong>Source:</strong> {product.verificationSource || 'Bank Schedule of Charges'}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <Link
                href={`/apply?bankId=${product.bankId}&productId=${product.id}`}
                className="btn-primary text-center text-sm"
              >
                Apply Now
              </Link>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    id: product.id,
                    name: product.name,
                    bankName: product.bank?.shortCode || 'Bank',
                  })
                }
                className="btn-secondary text-sm"
              >
                <Scale className="mr-1.5 h-4 w-4" />
                {added ? 'Added to Compare' : 'Compare Account'}
              </button>
            </div>
          </div>
        </div>

        {/* Key Numbers: Clearly Differentiating Opening vs Average Balance */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-xs font-medium text-gray-500">Minimum Opening Balance</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">
              {formatINR(product.minOpeningBalance)}
            </p>
            <p className="mt-1 text-xs text-gray-500">Amount needed when first opening the account.</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-xs font-medium text-gray-500">
              Minimum Average Balance ({product.averageBalancePeriod})
            </p>
            <p className="mt-1 text-2xl font-bold text-navy-700">
              {formatINR(product.minAverageBalance)}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Average balance maintained over each {product.averageBalancePeriod.toLowerCase()} period.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-xs font-medium text-gray-500">Savings Interest Rate</p>
            <p className="mt-1 text-2xl font-bold text-green-700">
              {product.interestRateMin}% – {product.interestRateMax}%
            </p>
            <p className="mt-1 text-xs text-gray-500">{product.interestRateNote || 'Per annum'}</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-xs font-medium text-gray-500">Debit Card Annual Fee</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">
              {product.debitCardAnnualFee === 0 ? 'Free (₹0)' : formatINR(product.debitCardAnnualFee)}
            </p>
            <p className="mt-1 text-xs text-gray-500">{product.debitCardType || 'Standard Debit Card'}</p>
          </div>
        </div>

        {/* Detailed Breakdown + Interactive Eligibility Checker */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Charges & Transaction Conditions */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-bold text-navy-700">Charges & Transaction Conditions</h2>
              <dl className="mt-4 divide-y divide-gray-100 text-sm">
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="font-medium text-gray-600">ATM Conditions</dt>
                  <dd className="font-medium text-gray-900 sm:text-right">{product.atmFreeLimitNote || 'As per RBI ATM limits'}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="font-medium text-gray-600">NEFT Online Charges</dt>
                  <dd className="font-medium text-gray-900 sm:text-right">{product.neftChargeNote}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="font-medium text-gray-600">RTGS Online Charges</dt>
                  <dd className="font-medium text-gray-900 sm:text-right">{product.rtgsChargeNote}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                  <dt className="font-medium text-gray-600">IMPS Charges</dt>
                  <dd className="font-medium text-gray-900 sm:text-right">{product.impsChargeNote || 'Standard bank slab'}</dd>
                </div>
              </dl>
            </div>

            {/* Required Documents & Features */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-bold text-navy-700">Required Documents & Features</h2>
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-800">Documents Required for Bank KYC</h3>
                <ul className="mt-2 space-y-1.5">
                  {product.requiredDocuments.map((doc) => (
                    <li key={doc} className="flex items-center gap-2 text-sm text-gray-700">
                      <FileText className="h-4 w-4 text-navy-700" />
                      {doc}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-gray-500">
                  Note: UniBank does not store your Aadhaar secrets. KYC is completed directly with the bank.
                </p>
              </div>

              {product.features && product.features.length > 0 && (
                <div className="mt-6 border-t border-gray-100 pt-4">
                  <h3 className="text-sm font-semibold text-gray-800">Key Account Features</h3>
                  <div className="mt-2 space-y-2">
                    {product.features.map((f) => (
                      <div key={f.id} className="rounded-lg bg-surface p-3 text-sm">
                        <p className="font-semibold text-gray-900">{f.title}</p>
                        <p className="text-xs text-gray-600">{f.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {product.officialTermsUrl && (
                <div className="mt-5 border-t border-gray-100 pt-4">
                  <a
                    href={product.officialTermsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:underline"
                  >
                    Read Official Bank Terms & Schedule of Charges
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Eligibility Checker */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-navy-700" />
              <h2 className="text-lg font-bold text-navy-700">Check Account Eligibility</h2>
            </div>
            <p className="mt-1 text-xs text-gray-600">
              {product.eligibilityRules?.[0]?.ruleSummary ||
                'Check if you meet the general eligibility criteria.'}
            </p>

            <form onSubmit={handleEligibilityCheck} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700">Your Age (Years)</label>
                <input
                  type="number"
                  min={1}
                  max={110}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700">Occupation</label>
                <select
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option value="Student">Student</option>
                  <option value="Salaried">Salaried</option>
                  <option value="Self-Employed">Self-Employed</option>
                  <option value="Homemaker">Homemaker</option>
                  <option value="Senior Citizen">Senior Citizen</option>
                  <option value="Farmer">Farmer</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={isResidentIndian}
                  onChange={(e) => setIsResidentIndian(e.target.checked)}
                />
                I am a Resident Indian
              </label>

              <label className="flex items-center gap-2 text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={hasDocs}
                  onChange={(e) => setHasDocs(e.target.checked)}
                />
                I have Aadhaar / PAN (or Form 60) for bank KYC
              </label>

              <button type="submit" className="btn-primary w-full py-2.5 text-sm">
                Check Eligibility
              </button>
            </form>

            {eligResult && (
              <div
                className={`mt-4 rounded-lg border p-3.5 text-xs ${
                  eligResult.eligible
                    ? 'border-green-200 bg-green-50 text-green-900'
                    : 'border-amber-200 bg-amber-50 text-amber-900'
                }`}
              >
                <p className="flex items-center gap-1.5 font-bold">
                  {eligResult.eligible ? (
                    <CheckCircle2 className="h-4 w-4 text-green-700" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-amber-700" />
                  )}
                  {eligResult.eligible
                    ? 'You appear eligible for this account!'
                    : 'Some eligibility criteria may not match:'}
                </p>
                {eligResult.reasons.length > 0 && (
                  <ul className="mt-1.5 list-disc pl-5">
                    {eligResult.reasons.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-[11px] opacity-80">{eligResult.disclaimer}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
