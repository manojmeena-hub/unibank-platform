'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaPreview, setMfaPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await apiFetch<{ mfaRequired: boolean; demoMfaPreview?: string }>(
        '/admin/login',
        {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        },
      );
      if (res.demoMfaPreview) setMfaPreview(res.demoMfaPreview);
      setMfaStep(true);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await apiFetch<{ accessToken: string; admin: any }>('/admin/mfa/verify', {
        method: 'POST',
        body: JSON.stringify({ email, otp }),
      });
      localStorage.setItem('unibank_admin_token', res.accessToken);
      localStorage.setItem('unibank_admin_user', JSON.stringify(res.admin));
      router.push('/admin');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="bg-surface py-14">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-xl border border-gray-200 bg-white p-8">
          <h1 className="text-2xl font-bold text-navy-700">Protected Admin Portal</h1>
          <p className="mt-1 text-xs text-gray-600">
            Role-based access control with mandatory MFA verification.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          {!mfaStep ? (
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700">Admin Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
              <button type="submit" className="btn-primary w-full text-sm">
                Continue to MFA
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyMfa} className="mt-5 space-y-4">
              {mfaPreview && (
                <div className="rounded-lg border border-blue-200 bg-navy-50 p-3 text-xs text-navy-700">
                  Development MFA Preview: <strong>{mfaPreview}</strong>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-gray-700">6-Digit MFA Code</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-center text-base tracking-widest"
                />
              </div>
              <button type="submit" className="btn-primary w-full text-sm">
                Verify & Enter Admin Portal
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
