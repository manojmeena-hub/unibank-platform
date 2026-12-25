'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { KycStatusBadge } from '@/components/kyc/KycStatusBadge';
import { apiFetch, formatDateIN } from '@/lib/api';

const DEMO_STATUS_OPTIONS = [
  'KYC_PENDING',
  'VERIFICATION_IN_PROGRESS',
  'ADDITIONAL_INFO_REQUIRED',
  'APPROVED_BY_BANK',
  'REJECTED_BY_BANK',
];

export default function AdminApplicationsPage() {
  const [apps, setApps] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  const load = () => {
    const token = localStorage.getItem('unibank_admin_token');
    const q = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
    apiFetch<any[]>(`/admin/applications${q}`, { token }).then(setApps).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [search]);

  const updateDemoStatus = async (id: string, status: string) => {
    const token = localStorage.getItem('unibank_admin_token');
    await apiFetch(`/admin/applications/${id}/demo-status`, {
      method: 'PATCH',
      token,
      body: JSON.stringify({ status }),
    });
    load();
  };

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-xl font-bold text-navy-700">Application &amp; Demo KYC Management</h1>
            <p className="text-xs text-gray-500">
              View KYC progress &amp; verification timestamps. Aadhaar numbers and OTPs are never exposed.
            </p>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Ref ID or user..."
            className="rounded-lg border border-gray-300 px-3 py-2 text-xs"
          />
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th className="py-2">Reference ID</th>
                <th className="py-2">Applicant</th>
                <th className="py-2">Bank / Product</th>
                <th className="py-2">KYC Progress</th>
                <th className="py-2">Verification Timestamps</th>
                <th className="py-2">Demo Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {apps.map((a) => (
                <tr key={a.id}>
                  <td className="py-2.5 font-semibold text-navy-700">{a.referenceId}</td>
                  <td className="py-2.5">{a.user?.fullName}</td>
                  <td className="py-2.5">{a.bank?.shortCode} — {a.product?.name}</td>
                  <td className="py-2.5">
                    <KycStatusBadge status={a.kycProgress?.overallStatus} />
                  </td>
                  <td className="py-2.5 text-[11px] text-gray-600">
                    <div>Aadhaar: {a.kycProgress?.aadhaarVerifiedAt ? formatDateIN(a.kycProgress.aadhaarVerifiedAt) : '-'}</div>
                    <div>Face: {a.kycProgress?.faceVerifiedAt ? formatDateIN(a.kycProgress.faceVerifiedAt) : '-'}</div>
                    <div>Video: {a.kycProgress?.videoKycCompletedAt ? formatDateIN(a.kycProgress.videoKycCompletedAt) : '-'}</div>
                  </td>
                  <td className="py-2.5">
                    {a.isDemoMode ? (
                      <select
                        value={a.status}
                        onChange={(e) => updateDemoStatus(a.id, e.target.value)}
                        className="rounded border border-gray-300 px-2 py-1 text-[11px]"
                      >
                        {DEMO_STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <span>{a.status}</span>
                    )}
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
