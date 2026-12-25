'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, Landmark, CheckCircle2, Info } from 'lucide-react';
import { apiFetch, formatCategoryLabel, formatINR } from '@/lib/api';
import { Bank, BankCategory } from '@/lib/types';

export default function ExploreBanksPage() {
  const [banks, setBanks] = useState<Bank[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('ALL');
  const [zeroBalanceOnly, setZeroBalanceOnly] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (search.trim()) params.set('search', search.trim());
        if (category !== 'ALL') params.set('category', category);
        if (zeroBalanceOnly) params.set('zeroBalance', 'true');
        const data = await apiFetch<Bank[]>(`/banks?${params.toString()}`);
        setBanks(data);
      } catch (err) {
        setError((err as Error).message || 'Could not load banks from API.');
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(load, 200);
    return () => clearTimeout(t);
  }, [search, category, zeroBalanceOnly]);

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-navy-700">Explore Indian Banks</h1>
          <p className="mt-2 text-base text-gray-600">
            Browse Public Sector, Private Sector, and Small Finance Banks. Compare minimum balance
            rules and savings account features in simple language.
          </p>
        </div>

        {/* Catalogue Disclaimer */}
        <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-navy-50 p-3.5 text-xs text-navy-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Catalogue Notice:</strong> Banks listed below are initial catalogue entries for
            discovery and comparison. They are not claimed as confirmed UniBank partners unless
            explicitly marked as Authorized Partner.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bank name (e.g., SBI, HDFC, Kotak, AU)..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm focus:border-navy-700 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'ALL', label: 'All Banks' },
              { id: 'PUBLIC_SECTOR', label: 'Public Sector' },
              { id: 'PRIVATE_SECTOR', label: 'Private Sector' },
              { id: 'SMALL_FINANCE', label: 'Small Finance' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  category === tab.id
                    ? 'bg-navy-700 text-white'
                    : 'border border-gray-200 bg-surface text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <label className="ml-1 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700">
              <input
                type="checkbox"
                checked={zeroBalanceOnly}
                onChange={(e) => setZeroBalanceOnly(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-navy-700"
              />
              Zero-Balance Only
            </label>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-52 animate-pulse rounded-xl border border-gray-200 bg-white p-5" />
            ))}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
            <p className="font-semibold">Unable to fetch banks</p>
            <p className="mt-1">{error}</p>
          </div>
        ) : banks.length === 0 ? (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-gray-800">No banks match your filters.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('ALL');
                setZeroBalanceOnly(false);
              }}
              className="mt-3 text-sm font-semibold text-navy-700 hover:underline"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {banks.map((bank) => {
              const products = bank.products || [];
              const hasZeroBalance = products.some((p) => p.isZeroBalance);
              const lowestAvg = products.length
                ? Math.min(...products.map((p) => p.minAverageBalance))
                : null;

              return (
                <div
                  key={bank.id}
                  className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-sm font-bold text-navy-700">
                          {bank.shortCode.slice(0, 4)}
                        </div>
                        <div>
                          <h2 className="text-base font-bold text-gray-900">{bank.name}</h2>
                          <p className="text-xs text-gray-500">
                            {formatCategoryLabel(bank.category as BankCategory)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm text-gray-600">{bank.description}</p>

                    <div className="mt-4 space-y-1.5 text-xs text-gray-700">
                      <p>
                        <strong>Available Accounts:</strong> {products.length}{' '}
                        {products.length === 1 ? 'product' : 'products'}
                      </p>
                      <p>
                        <strong>Minimum Balance:</strong>{' '}
                        {lowestAvg === null
                          ? 'See details'
                          : lowestAvg === 0
                            ? '₹0 (Zero-Balance Option)'
                            : `From ${formatINR(lowestAvg)}`}
                      </p>
                    </div>

                    {hasZeroBalance && (
                      <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Zero-Balance Account Verified
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
                      <Landmark className="h-3.5 w-3.5" />
                      {bank.partnershipStatus === 'AUTHORIZED_PARTNER'
                        ? 'Authorized Partner'
                        : 'Catalogue Listing'}
                    </span>
                    <Link
                      href={`/banks/${bank.slug}`}
                      className="rounded-lg bg-navy-700 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-600"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
