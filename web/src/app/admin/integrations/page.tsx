'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch } from '@/lib/api';

export default function AdminIntegrationsPage() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch<any[]>('/admin/integrations', { token }).then(setList).catch(() => {});
  }, []);

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Bank Integration Health</h1>
        <p className="mt-1 text-xs text-gray-600">
          All integrations remain in DEMO MODE until officially authorized by the respective bank.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2">Bank</th>
                <th className="py-2">Adapter Key</th>
                <th className="py-2">Mode</th>
                <th className="py-2">Health</th>
                <th className="py-2">Authorized</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {list.map((i) => (
                <tr key={i.id}>
                  <td className="py-2.5 font-semibold">{i.bank?.name}</td>
                  <td className="py-2.5 font-mono">{i.adapterKey}</td>
                  <td className="py-2.5">{i.mode}</td>
                  <td className="py-2.5 text-green-700">{i.health}</td>
                  <td className="py-2.5">{i.isAuthorized ? 'Yes' : 'No (Demo Only)'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
