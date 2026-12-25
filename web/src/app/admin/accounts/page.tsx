'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch, formatINR } from '@/lib/api';

export default function AdminAccountsPage() {
  const [products, setProducts] = useState<any[]>([]);

  const load = () => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch<any[]>('/admin/products', { token }).then(setProducts).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const toggleArchive = async (id: string, isArchived: boolean) => {
    const token = localStorage.getItem('unibank_admin_token');
    await apiFetch(`/admin/products/${id}`, {
      method: 'PATCH',
      token,
      body: JSON.stringify({ isArchived: !isArchived }),
    });
    load();
  };

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Savings Account Management</h1>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2">Bank</th>
                <th className="py-2">Account Product</th>
                <th className="py-2">Avg Balance</th>
                <th className="py-2">Interest</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5">{p.bank?.shortCode}</td>
                  <td className="py-2.5 font-semibold text-gray-900">{p.name}</td>
                  <td className="py-2.5">{formatINR(p.minAverageBalance)}</td>
                  <td className="py-2.5">{p.interestRateMin}%–{p.interestRateMax}%</td>
                  <td className="py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleArchive(p.id, p.isArchived)}
                      className="rounded border border-gray-300 px-2.5 py-1 hover:bg-surface"
                    >
                      {p.isArchived ? 'Restore' : 'Archive'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
