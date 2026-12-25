'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch, formatDateIN } from '@/lib/api';

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch<any[]>('/admin/audit-logs', { token }).then(setLogs).catch(() => {});
  }, []);

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Admin Audit Logs</h1>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2">Action</th>
                <th className="py-2">Actor</th>
                <th className="py-2">Target</th>
                <th className="py-2">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logs.map((l) => (
                <tr key={l.id}>
                  <td className="py-2 font-semibold text-navy-700">{l.action}</td>
                  <td className="py-2">{l.actorEmail}</td>
                  <td className="py-2">{l.targetType}</td>
                  <td className="py-2">{formatDateIN(l.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
