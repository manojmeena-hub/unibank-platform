'use client';

import React, { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

function VerifyOtpContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { setSession } = useAuth();

  const identifier = params.get('identifier') || '';
  const purpose = params.get('purpose') || 'REGISTER';
  const preview = params.get('preview');

  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ accessToken: string; user: any }>('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify({ identifier, otp, purpose }),
      });
      setSession(res.accessToken, res.user);
      router.push('/dashboard');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-navy-700">Verify OTP</h1>
          <p className="mt-1 text-sm text-gray-600">
            Enter the 6-digit verification code sent to <strong>{identifier}</strong>.
          </p>

          {preview && (
            <div className="mt-4 rounded-lg border border-blue-200 bg-navy-50 p-3 text-xs text-navy-700">
              Development OTP Preview: <strong>{preview}</strong>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleVerify} className="mt-5 space-y-4">
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-center text-lg tracking-widest"
            />
            <button type="submit" disabled={loading} className="btn-primary w-full text-sm">
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
