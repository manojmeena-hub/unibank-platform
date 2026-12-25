'use client';

import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { apiFetch, formatDateIN } from '@/lib/api';

export default function PrivacySettingsPage() {
  const [consents, setConsents] = useState<any[]>([]);

  useEffect(() => {
    apiFetch<any[]>('/users/consents').then(setConsents).catch(() => setConsents([]));
  }, []);

  const handleExport = async () => {
    const data = await apiFetch<any>('/users/data-export');
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'unibank-personal-data-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h1 className="text-xl font-bold text-navy-700">Privacy & DPDP Data Rights</h1>
          <p className="mt-1 text-sm text-gray-600">
            Under the Digital Personal Data Protection Act, 2023, you can review your consent
            records and export your personal data.
          </p>
          <button type="button" onClick={handleExport} className="btn-secondary mt-4 py-2 text-xs">
            <Download className="mr-1.5 h-4 w-4" /> Download My Data (JSON)
          </button>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-base font-bold text-navy-700">Consent History</h2>
          {consents.length === 0 ? (
            <p className="mt-3 text-sm text-gray-500">No consent records found.</p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {consents.map((c) => (
                <div key={c.id} className="rounded-lg border border-gray-200 p-3 text-xs">
                  <div className="flex items-center justify-between font-semibold text-gray-800">
                    <span>{c.consentType} ({c.consentVersion})</span>
                    <span className="text-green-700">{c.granted ? 'Granted' : 'Revoked'}</span>
                  </div>
                  <p className="mt-1 text-gray-600">{c.consentText}</p>
                  <p className="mt-1 text-[11px] text-gray-400">{formatDateIN(c.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
