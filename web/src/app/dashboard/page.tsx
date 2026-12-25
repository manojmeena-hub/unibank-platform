'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { DemoModeBanner } from '@/components/banking/DemoModeBanner';
import { apiFetch, formatDateIN } from '@/lib/api';
import { Application } from '@/lib/types';

export default function DashboardOverviewPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [savedBanksCount, setSavedBanksCount] = useState(0);
  const [savedComparisonsCount, setSavedComparisonsCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    Promise.all([
      apiFetch<Application[]>('/applications').catch(() => []),
      apiFetch<any[]>('/users/saved-banks').catch(() => []),
      apiFetch<any[]>('/compare/saved').catch(() => []),
      apiFetch<any[]>('/notifications').catch(() => []),
    ]).then(([a, b, c, n]) => {
      setApps(a);
      setSavedBanksCount(b.length);
      setSavedComparisonsCount(c.length);
      setUnreadCount(n.filter((item) => !item.isRead).length);
    });
  }, []);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <DemoModeBanner />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">My Applications</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{apps.length}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">Saved Banks</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{savedBanksCount}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">Saved Comparisons</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{savedComparisonsCount}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">Unread Alerts</p>
            <p className="mt-1 text-2xl font-bold text-navy-700">{unreadCount}</p>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-navy-700">Recent Applications</h1>
            <Link href="/apply" className="btn-primary py-2 text-xs">
              + New Application
            </Link>
          </div>

          {apps.length === 0 ? (
            <div className="mt-6 rounded-lg bg-surface p-6 text-center text-sm text-gray-600">
              You have not started any savings account applications yet.{' '}
              <Link href="/explore-banks" className="font-semibold text-navy-700 underline">
                Explore Banks
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {apps.slice(0, 5).map((app) => (
                <Link
                  key={app.id}
                  href={`/dashboard/applications/${app.id}`}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-gray-200 p-4 hover:bg-surface sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-semibold text-gray-500">
                      {app.referenceId} • {app.bank.name}
                    </p>
                    <p className="text-sm font-bold text-navy-700">{app.product.name}</p>
                    <p className="mt-0.5 text-xs text-gray-600">{app.nextRequiredAction}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="inline-block rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">
                      {app.status.replace(/_/g, ' ')}
                    </span>
                    <p className="mt-1 text-[11px] text-gray-500">
                      Updated {formatDateIN(app.updatedAt)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
