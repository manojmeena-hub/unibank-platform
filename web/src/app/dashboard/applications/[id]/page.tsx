'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, RefreshCw, XCircle, ShieldCheck } from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { DemoModeBanner } from '@/components/banking/DemoModeBanner';
import { KycStatusBadge } from '@/components/kyc/KycStatusBadge';
import { apiFetch, formatDateIN } from '@/lib/api';
import { Application } from '@/lib/types';

export default function ApplicationDetailsPage() {
  const params = useParams<{ id: string }>();
  const [app, setApp] = useState<Application | null>(null);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);

  const load = () => {
    apiFetch<Application>(`/applications/${params.id}`)
      .then(setApp)
      .catch(() => setApp(null));
  };

  useEffect(() => {
    load();
  }, [params.id]);

  const handleSync = async () => {
    if (!app) return;
    const res = await apiFetch<{ message: string; nextRequiredAction: string }>(
      `/applications/${app.id}/sync`,
      { method: 'POST' },
    );
    setSyncMsg(`${res.message} (${res.nextRequiredAction})`);
  };

  const handleCancel = async () => {
    if (!app) return;
    await apiFetch(`/applications/${app.id}/cancel`, { method: 'POST' });
    load();
  };

  const kyc = (app?.applicantData as any)?.kyc || {};

  return (
    <DashboardShell>
      <div className="space-y-5">
        <Link
          href="/dashboard/applications"
          className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to My Applications
        </Link>

        {!app ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
            Loading application details...
          </div>
        ) : (
          <>
            {app.isDemoMode && <DemoModeBanner />}

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <span className="text-xs font-bold text-navy-700">{app.referenceId}</span>
                  <h1 className="mt-1 text-xl font-bold text-gray-900">
                    {app.bank.name} — {app.product.name}
                  </h1>
                  <p className="mt-1 text-xs text-gray-600">
                    Status: <strong>{app.status.replace(/_/g, ' ')}</strong> • Last Updated:{' '}
                    {formatDateIN(app.updatedAt)}
                  </p>
                  <p className="mt-2 text-sm text-gray-700">
                    <strong>Next Required Action:</strong> {app.nextRequiredAction}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={handleSync} className="btn-secondary py-2 text-xs">
                    <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Sync Status
                  </button>
                  {app.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <XCircle className="mr-1 inline h-3.5 w-3.5" /> Cancel
                    </button>
                  )}
                </div>
              </div>
              {syncMsg && (
                <div className="mt-4 rounded-lg bg-navy-50 p-3 text-xs text-navy-700">{syncMsg}</div>
              )}
            </div>

            {/* KYC Status Section */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-base font-bold text-navy-700">
                  <ShieldCheck className="h-5 w-5" /> KYC Progress (Demo)
                </h2>
                <KycStatusBadge status={kyc.overallStatus} />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-gray-200 bg-surface p-3.5 text-xs">
                  <p className="font-bold text-gray-900">1. Aadhaar e-KYC (Demo)</p>
                  <p className="mt-1 text-gray-600">
                    {kyc.aadhaarVerifiedAt
                      ? `Completed (${kyc.aadhaarMasked || 'Masked'})`
                      : 'Not completed'}
                  </p>
                  <Link href={`/kyc/aadhaar?applicationId=${app.id}`} className="mt-2 inline-block font-semibold text-navy-700 hover:underline">
                    {kyc.aadhaarVerifiedAt ? 'View / Redo' : 'Start Aadhaar e-KYC →'}
                  </Link>
                </div>

                <div className="rounded-lg border border-gray-200 bg-surface p-3.5 text-xs">
                  <p className="font-bold text-gray-900">2. Face Verification (Demo)</p>
                  <p className="mt-1 text-gray-600">
                    {kyc.faceStatus === 'COMPLETED_DEMO' ? 'Completed (Demo)' : 'Not completed'}
                  </p>
                  <Link href={`/kyc/face?applicationId=${app.id}`} className="mt-2 inline-block font-semibold text-navy-700 hover:underline">
                    {kyc.faceStatus === 'COMPLETED_DEMO' ? 'View / Redo' : 'Start Face Check →'}
                  </Link>
                </div>

                <div className="rounded-lg border border-gray-200 bg-surface p-3.5 text-xs">
                  <p className="font-bold text-gray-900">3. Bank Video KYC (Demo)</p>
                  <p className="mt-1 text-gray-600">
                    {kyc.videoKycStatus === 'COMPLETED_DEMO'
                      ? 'Completed (Demo)'
                      : kyc.videoKycScheduledSlot
                        ? `Scheduled: ${kyc.videoKycScheduledSlot}`
                        : 'Pending'}
                  </p>
                  <Link href={`/kyc/video?applicationId=${app.id}`} className="mt-2 inline-block font-semibold text-navy-700 hover:underline">
                    {kyc.videoKycStatus === 'COMPLETED_DEMO' ? 'View Details' : 'Open Video KYC →'}
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-base font-bold text-navy-700">Application Timeline</h2>
              <div className="mt-4 space-y-3">
                {(app.events || []).map((ev) => (
                  <div key={ev.id} className="border-l-2 border-navy-700 pl-4 text-sm">
                    <p className="font-semibold text-gray-900">{ev.title}</p>
                    <p className="text-xs text-gray-600">{ev.description}</p>
                    <p className="mt-0.5 text-[11px] text-gray-400">
                      {formatDateIN(ev.createdAt)} • Actor: {ev.actor} •{' '}
                      {ev.isVerified ? 'Bank Verified' : 'Unverified'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardShell>
  );
}
