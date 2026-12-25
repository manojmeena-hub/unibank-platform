import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';

export default function AdminSettingsPage() {
  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Platform Settings</h1>
        <div className="mt-4 space-y-3 text-sm text-gray-700">
          <p><strong>Default Bank Integration Mode:</strong> DEMO MODE (Simulated Onboarding)</p>
          <p><strong>Admin MFA Policy:</strong> Enforced for all Admin Roles</p>
          <p><strong>Data Retention & Privacy:</strong> DPDP Act, 2023 / DPDP Rules, 2025 aligned</p>
        </div>
      </div>
    </AdminShell>
  );
}
