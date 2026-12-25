'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Plus, Trash2 } from 'lucide-react';
import { apiFetch, formatINR } from '@/lib/api';
import { BankProduct } from '@/lib/types';
import { useCompare } from '@/lib/compare-context';
import { useAuth } from '@/lib/auth-context';

export default function CompareAccountsPage() {
  const { items, addItem, removeItem, clearItems } = useCompare();
  const { user } = useAuth();
  const [allProducts, setAllProducts] = useState<BankProduct[]>([]);
  const [compared, setCompared] = useState<BankProduct[]>([]);
  const [selectedAddId, setSelectedAddId] = useState('');
  const [saveTitle, setSaveTitle] = useState('');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<BankProduct[]>('/products')
      .then((data) => {
        setAllProducts(data);
        if (data.length > 0 && !selectedAddId) {
          setSelectedAddId(data[0].id);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const ids = items.map((i) => i.id).join(',');
    if (!ids) {
      setCompared([]);
      return;
    }
    apiFetch<{ accounts: BankProduct[] }>(`/compare?ids=${encodeURIComponent(ids)}`)
      .then((res) => setCompared(res.accounts || []))
      .catch(() => {});
  }, [items]);

  const handleAddAccount = () => {
    const prod = allProducts.find((p) => p.id === selectedAddId);
    if (!prod) return;
    addItem({
      id: prod.id,
      name: prod.name,
      bankName: prod.bank?.shortCode || prod.bank?.name || 'Bank',
    });
  };

  const handleSaveComparison = async () => {
    if (!user) {
      setSaveStatus('Please log in to save comparisons to your dashboard.');
      return;
    }
    if (compared.length < 2) {
      setSaveStatus('Select at least 2 accounts to save a comparison.');
      return;
    }
    try {
      await apiFetch('/compare/save', {
        method: 'POST',
        body: JSON.stringify({
          title: saveTitle.trim() || `Comparison (${compared.map((c) => c.bank?.shortCode).join(' vs ')})`,
          productIds: compared.map((c) => c.id),
        }),
      });
      setSaveStatus('Comparison saved to your dashboard!');
      setSaveTitle('');
    } catch (err) {
      setSaveStatus((err as Error).message);
    }
  };

  const rows: Array<{
    label: string;
    helper?: string;
    render: (p: BankProduct) => string;
  }> = [
    { label: 'Bank', render: (p) => p.bank?.name || '-' },
    { label: 'Account Name', render: (p) => p.name },
    {
      label: 'Minimum Balance',
      helper: 'Opening balance vs. Average balance you maintain',
      render: (p) =>
        p.isZeroBalance
          ? '₹0 (Zero-Balance)'
          : `Opening: ${formatINR(p.minOpeningBalance)} | Avg: ${formatINR(p.minAverageBalance)} (${p.averageBalancePeriod})`,
    },
    {
      label: 'Interest Rate',
      render: (p) => `${p.interestRateMin}% – ${p.interestRateMax}% p.a.`,
    },
    { label: 'Debit Card', render: (p) => p.debitCardType || 'Standard Debit Card' },
    {
      label: 'Annual Charges',
      helper: 'Yearly debit card maintenance fee',
      render: (p) => (p.debitCardAnnualFee === 0 ? 'Free (₹0)' : `${formatINR(p.debitCardAnnualFee)}/yr`),
    },
    {
      label: 'Transaction Charges',
      render: (p) => `NEFT/RTGS: Free online • IMPS: ${p.impsChargeNote || 'Standard'}`,
    },
    {
      label: 'Eligibility',
      render: (p) => p.eligibilityRules?.[0]?.ruleSummary || 'Resident Indian aged 18+',
    },
    {
      label: 'Special Benefits',
      render: (p) => p.summary,
    },
    {
      label: 'Online Application',
      render: (p) => (p.onlineApplicationEnabled ? 'Available (Bank-Controlled KYC)' : 'Branch Only'),
    },
  ];

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-navy-700">Compare Savings Accounts</h1>
        <p className="mt-2 text-base text-gray-600">
          Select up to 4 savings accounts to compare minimum balance, interest rates, and charges
          side by side in plain language.
        </p>

        {/* Add Account Selector */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
          <select
            value={selectedAddId}
            onChange={(e) => setSelectedAddId(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
          >
            {allProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {p.bank?.name} — {p.name} ({p.isZeroBalance ? 'Zero Balance' : `Avg ${formatINR(p.minAverageBalance)}`})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleAddAccount}
            disabled={items.length >= 4}
            className="btn-primary py-2.5 text-sm"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            Add to Compare ({items.length}/4)
          </button>
          {items.length > 0 && (
            <button type="button" onClick={clearItems} className="btn-secondary py-2.5 text-sm">
              Clear All
            </button>
          )}
        </div>

        {compared.length === 0 ? (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-gray-800">
              No accounts selected for comparison yet.
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Use the selector above or click &ldquo;Compare&rdquo; on any bank or account page.
            </p>
          </div>
        ) : (
          <>
            {/* Save Comparison Bar */}
            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
              <input
                type="text"
                value={saveTitle}
                onChange={(e) => setSaveTitle(e.target.value)}
                placeholder="Optional name for this comparison (e.g., Zero-Balance Options)"
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              <button type="button" onClick={handleSaveComparison} className="btn-secondary py-2 text-sm">
                <Bookmark className="mr-1.5 h-4 w-4" /> Save Comparison
              </button>
            </div>
            {saveStatus && <p className="mt-2 text-xs font-medium text-navy-700">{saveStatus}</p>}

            {/* Desktop Comparison Table */}
            <div className="mt-6 hidden overflow-x-auto rounded-xl border border-gray-200 bg-white lg:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-navy-50">
                    <th className="w-56 p-4 font-semibold text-navy-700">Comparison Field</th>
                    {compared.map((p) => (
                      <th key={p.id} className="p-4 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-blue-700">{p.bank?.name}</p>
                            <p className="text-sm font-bold text-navy-700">{p.name}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(p.id)}
                            className="rounded p-1 text-gray-400 hover:bg-white hover:text-red-600"
                            aria-label={`Remove ${p.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rows.map((row) => (
                    <tr key={row.label}>
                      <td className="bg-surface/60 p-4 align-top">
                        <p className="font-semibold text-gray-800">{row.label}</p>
                        {row.helper && <p className="mt-0.5 text-xs text-gray-500">{row.helper}</p>}
                      </td>
                      {compared.map((p) => (
                        <td key={p.id} className="p-4 align-top text-gray-700">
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="bg-surface/60 p-4 font-semibold text-gray-800">Action</td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4">
                        <Link
                          href={`/apply?bankId=${p.bankId}&productId=${p.id}`}
                          className="btn-primary w-full py-2 text-center text-xs"
                        >
                          Apply Now
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Readable Stacked Cards */}
            <div className="mt-6 space-y-5 lg:hidden">
              {compared.map((p) => (
                <div key={p.id} className="rounded-xl border border-gray-200 bg-white p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold text-blue-700">{p.bank?.name}</p>
                      <h2 className="text-lg font-bold text-navy-700">{p.name}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(p.id)}
                      className="rounded p-1.5 text-gray-500 hover:bg-gray-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <dl className="mt-4 divide-y divide-gray-100 text-xs">
                    {rows.slice(2).map((row) => (
                      <div key={row.label} className="py-2.5">
                        <dt className="font-semibold text-gray-600">{row.label}</dt>
                        <dd className="mt-0.5 text-gray-900">{row.render(p)}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href={`/apply?bankId=${p.bankId}&productId=${p.id}`}
                    className="btn-primary mt-4 w-full py-2.5 text-center text-sm"
                  >
                    Apply Now
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
