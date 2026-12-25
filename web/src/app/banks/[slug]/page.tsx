'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Bookmark, CheckCircle2, Globe, MapPin, Scale } from 'lucide-react';
import { apiFetch, formatCategoryLabel, formatDateIN, formatINR } from '@/lib/api';
import { Bank } from '@/lib/types';
import { useCompare } from '@/lib/compare-context';
import { useAuth } from '@/lib/auth-context';

export default function BankDetailsPage() {
  const params = useParams<{ slug: string }>();
  const [bank, setBank] = useState<Bank | null>(null);
  const [loading, setLoading] = useState(true);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const { addItem, hasItem } = useCompare();
  const { user } = useAuth();

  useEffect(() => {
    apiFetch<Bank>(`/banks/${params.slug}`)
      .then(setBank)
      .catch(() => setBank(null))
      .finally(() => setLoading(false));
  }, [params.slug]);

  const handleSaveBank = async () => {
    if (!bank) return;
    if (!user) {
      setSavedMsg('Please log in to save banks to your dashboard.');
      return;
    }
    try {
      await apiFetch(`/users/saved-banks/${bank.id}`, { method: 'POST' });
      setSavedMsg('Bank saved to your dashboard!');
    } catch {
      setSavedMsg('Could not save bank.');
    }
  };

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-gray-500">Loading bank details...</div>;
  }

  if (!bank) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-navy-700">Bank Not Found</h1>
        <Link href="/explore-banks" className="btn-primary mt-4">Back to Explore Banks</Link>
      </div>
    );
  }

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link href="/explore-banks" className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Explore Banks
        </Link>

        {/* Bank Header Card */}
        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-navy-50 px-2.5 py-1 text-xs font-semibold text-navy-700">
                  {formatCategoryLabel(bank.category)}
                </span>
                <span className="rounded bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                  {bank.partnershipStatus === 'AUTHORIZED_PARTNER' ? 'Authorized Partner' : 'Catalogue Entry'}
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-bold text-navy-700 sm:text-3xl">{bank.name}</h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">{bank.description}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
                {bank.headquarters && (
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> HQ: {bank.headquarters}</span>
                )}
                {bank.websiteUrl && (
                  <a href={bank.websiteUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-navy-700 hover:underline">
                    <Globe className="h-3.5 w-3.5" /> Official Bank Website
                  </a>
                )}
                <span>Last Verified: {formatDateIN(bank.lastVerifiedAt)}</span>
              </div>
            </div>

            <button type="button" onClick={handleSaveBank} className="btn-secondary shrink-0 text-sm">
              <Bookmark className="mr-1.5 h-4 w-4" /> Save Bank
            </button>
          </div>
          {savedMsg && <p className="mt-3 text-xs font-medium text-navy-700">{savedMsg}</p>}
        </div>

        {/* Savings Account Products */}
        <h2 className="mt-8 text-xl font-bold text-navy-700">
          Savings Accounts ({bank.products?.length || 0})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          {(bank.products || []).map((product) => {
            const added = hasItem(product.id);
            return (
              <div key={product.id} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                      {product.accountType}
                    </span>
                    {product.isZeroBalance && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Zero Balance
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-gray-900">{product.name}</h3>
                  <p className="mt-1.5 text-sm text-gray-600">{product.summary}</p>

                  <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-surface p-3 text-xs">
                    <div>
                      <p className="text-gray-500">Min Opening Balance</p>
                      <p className="mt-0.5 text-sm font-bold text-gray-900">{formatINR(product.minOpeningBalance)}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Min Avg Balance ({product.averageBalancePeriod})</p>
                      <p className="mt-0.5 text-sm font-bold text-gray-900">{formatINR(product.minAverageBalance)}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Interest Rate</p>
                      <p className="mt-0.5 text-sm font-bold text-gray-900">
                        {product.interestRateMin}% – {product.interestRateMax}% p.a.
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Debit Card Annual Fee</p>
                      <p className="mt-0.5 text-sm font-bold text-gray-900">
                        {product.debitCardAnnualFee === 0 ? 'Free (₹0)' : formatINR(product.debitCardAnnualFee)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-gray-100 pt-4">
                  <Link
                    href={`/accounts/${product.slug}`}
                    className="btn-primary flex-1 py-2.5 text-center text-sm"
                  >
                    View Account Details
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({ id: product.id, name: product.name, bankName: bank.shortCode })
                    }
                    className="btn-secondary py-2.5 text-sm"
                  >
                    <Scale className="mr-1.5 h-4 w-4" />
                    {added ? 'Added' : 'Compare'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
