'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState<'REQUEST' | 'RESET' | 'DONE'>('REQUEST');
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await apiFetch<{ demoOtpPreview?: string }>('/auth/password/forgot', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      if (res.demoOtpPreview) setPreview(res.demoOtpPreview);
      setStep('RESET');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await apiFetch('/auth/password/reset', {
        method: 'POST',
        body: JSON.stringify({ email, otp, newPassword }),
      });
      setStep('DONE');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-md px-4">
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-navy-700">Account Recovery</h1>
          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          {step === 'REQUEST' && (
            <form onSubmit={handleRequest} className="mt-5 space-y-4">
              <p className="text-sm text-gray-600">
                Enter your registered email address to receive a recovery OTP.
              </p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.in"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <button type="submit" className="btn-primary w-full text-sm">
                Send Recovery OTP
              </button>
            </form>
          )}

          {step === 'RESET' && (
            <form onSubmit={handleReset} className="mt-5 space-y-4">
              {preview && (
                <div className="rounded-lg border border-blue-200 bg-navy-50 p-3 text-xs text-navy-700">
                  Development OTP Preview: <strong>{preview}</strong>
                </div>
              )}
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="6-digit OTP"
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <input
                type="password"
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (min 8 chars)"
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <button type="submit" className="btn-primary w-full text-sm">
                Reset Password
              </button>
            </form>
          )}

          {step === 'DONE' && (
            <div className="mt-5 space-y-4">
              <p className="text-sm text-green-800">Password updated successfully.</p>
              <Link href="/login" className="btn-primary block text-center text-sm">
                Return to Login
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
