'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { KycStatusBadge } from '@/components/kyc/KycStatusBadge';
import { apiFetch, formatDateIN } from '@/lib/api';
import { Application } from '@/lib/types';

export default function MyApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<Application[]>('/applications')
      .then(setApps)
      .catch(() => setApps([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-navy-700">My Applications &amp; KYC Status</h1>
            <p className="text-xs text-gray-600">
              Track your savings account applications and simulated Demo KYC progress.
            </p>
          </div>
          <Link href="/apply" className="btn-primary py-2 text-xs">
            Start Application
          </Link>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-gray-500">Loading applications...</p>
        ) : apps.length === 0 ? (
          <p className="mt-6 text-sm text-gray-600">No applications found.</p>
        ) : (
          <div className="mt-5 space-y-3">
            {apps.map((app) => {
              const kyc = (app.applicantData as any)?.kyc;
              return (
                <div
                  key={app.id}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-navy-700">{app.referenceId}</span>
                      {app.isDemoMode && (
                        <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                          DEMO MODE
                        </span>
                      )}
                      <KycStatusBadge status={kyc?.overallStatus} />
                    </div>
                    <p className="mt-1 text-sm font-bold text-gray-900">
                      {app.bank.name} — {app.product.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-600">
                      Applied: {formatDateIN(app.createdAt)} • Next: {app.nextRequiredAction}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">
                      {app.status.replace(/_/g, ' ')}
                    </span>
                    <Link
                      href={`/dashboard/applications/${app.id}`}
                      className="rounded-lg border border-navy-700 px-3 py-1.5 text-xs font-semibold text-navy-700 hover:bg-navy-50"
                    >
                      Details / KYC
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
