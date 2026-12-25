'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch } from '@/lib/api';

export default function AdminBanksPage() {
  const [banks, setBanks] = useState<any[]>([]);

  const load = () => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch<any[]>('/admin/banks', { token }).then(setBanks).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const toggleEnabled = async (id: string, isEnabled: boolean) => {
    const token = localStorage.getItem('unibank_admin_token');
    await apiFetch(`/admin/banks/${id}`, {
      method: 'PATCH',
      token,
      body: JSON.stringify({ isEnabled: !isEnabled }),
    });
    load();
  };

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Bank Management</h1>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2">Bank</th>
                <th className="py-2">Category</th>
                <th className="py-2">Products</th>
                <th className="py-2">Status</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {banks.map((b) => (
                <tr key={b.id}>
                  <td className="py-2.5 font-semibold text-gray-900">{b.name}</td>
                  <td className="py-2.5">{b.category}</td>
                  <td className="py-2.5">{b._count?.products || 0}</td>
                  <td className="py-2.5">{b.isEnabled ? 'Enabled' : 'Disabled'}</td>
                  <td className="py-2.5">
                    <button
                      type="button"
                      onClick={() => toggleEnabled(b.id, b.isEnabled)}
                      className="rounded border border-gray-300 px-2.5 py-1 hover:bg-surface"
                    >
                      {b.isEnabled ? 'Disable' : 'Enable'}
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
