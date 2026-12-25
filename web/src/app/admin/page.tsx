'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch, formatDateIN } from '@/lib/api';

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch('/admin/overview', { token }).then(setStats).catch(() => {});
  }, []);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Users', value: stats?.totalUsers ?? '-' },
            { label: 'Total Applications', value: stats?.totalApplications ?? '-' },
            { label: 'Participating Banks', value: stats?.participatingBanks ?? '-' },
            { label: 'Available Accounts', value: stats?.availableAccounts ?? '-' },
            { label: 'Pending Applications', value: stats?.pendingApplications ?? '-' },
            { label: 'Open Support Tickets', value: stats?.supportTickets ?? '-' },
          ].map((card) => (
            <div key={card.label} className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-xs text-gray-500">{card.label}</p>
              <p className="mt-1 text-2xl font-bold text-navy-700">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h1 className="text-lg font-bold text-navy-700">Recent Admin Activity</h1>
          <div className="mt-4 space-y-2.5 text-xs">
            {(stats?.recentActivity || []).map((log: any) => (
              <div key={log.id} className="flex items-center justify-between border-b border-gray-100 pb-2">
                <span>
                  <strong>{log.action}</strong> by {log.actorEmail} ({log.targetType})
                </span>
                <span className="text-gray-400">{formatDateIN(log.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
