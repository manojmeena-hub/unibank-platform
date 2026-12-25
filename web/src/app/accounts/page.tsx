'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Scale, Search } from 'lucide-react';
import { apiFetch, formatINR } from '@/lib/api';
import { BankProduct } from '@/lib/types';
import { useCompare } from '@/lib/compare-context';

export default function SavingsAccountsPage() {
  const [products, setProducts] = useState<BankProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [zeroOnly, setZeroOnly] = useState(false);
  const { addItem, hasItem } = useCompare();

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (zeroOnly) params.set('zeroBalance', 'true');
    setLoading(true);
    apiFetch<BankProduct[]>(`/products?${params.toString()}`)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [search, zeroOnly]);

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-navy-700">Savings Accounts Catalogue</h1>
        <p className="mt-2 text-base text-gray-600">
          Compare verified savings account products across participating Indian banks.
        </p>

        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search savings account or bank..."
              className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-navy-700 focus:outline-none"
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              checked={zeroOnly}
              onChange={(e) => setZeroOnly(e.target.checked)}
              className="h-4 w-4 rounded"
            />
            Zero-Balance Only
          </label>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-gray-500">Loading savings accounts...</p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div key={p.id} className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-navy-700">{p.bank?.name}</span>
                    {p.isZeroBalance && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-800">
                        <CheckCircle2 className="h-3 w-3" /> Zero Balance
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-base font-bold text-gray-900">{p.name}</h2>
                  <p className="mt-1 text-xs text-gray-600">{p.summary}</p>
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-surface p-3 text-xs">
                    <div>
                      <span className="text-gray-500">Opening Bal.</span>
                      <p className="font-bold text-gray-900">{formatINR(p.minOpeningBalance)}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Avg Bal. ({p.averageBalancePeriod})</span>
                      <p className="font-bold text-gray-900">{formatINR(p.minAverageBalance)}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2 border-t border-gray-100 pt-3">
                  <Link href={`/accounts/${p.slug}`} className="btn-primary flex-1 py-2 text-center text-xs">
                    View Details
                  </Link>
                  <button
                    type="button"
                    onClick={() => addItem({ id: p.id, name: p.name, bankName: p.bank?.shortCode || 'Bank' })}
                    className="btn-secondary py-2 text-xs"
                  >
                    <Scale className="mr-1 h-3.5 w-3.5" />
                    {hasItem(p.id) ? 'Added' : 'Compare'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
