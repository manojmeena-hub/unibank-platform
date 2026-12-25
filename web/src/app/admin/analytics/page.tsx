'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch } from '@/lib/api';

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch('/admin/overview', { token }).then(setStats).catch(() => {});
  }, []);

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Platform Analytics</h1>
        <p className="mt-1 text-xs text-gray-600">Live PostgreSQL metrics.</p>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-surface p-4">
            <p className="text-xs text-gray-500">Registered Customers</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{stats?.totalUsers ?? '-'}</p>
          </div>
          <div className="rounded-lg bg-surface p-4">
            <p className="text-xs text-gray-500">Applications Initiated</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{stats?.totalApplications ?? '-'}</p>
          </div>
          <div className="rounded-lg bg-surface p-4">
            <p className="text-xs text-gray-500">Active Savings Products</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{stats?.availableAccounts ?? '-'}</p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
