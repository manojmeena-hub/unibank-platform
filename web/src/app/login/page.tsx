'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function LoginPage() {
  const router = useRouter();
  const { setSession } = useAuth();
  const [mode, setMode] = useState<'OTP' | 'EMAIL'>('OTP');

  // Mobile OTP state
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [demoOtp, setDemoOtp] = useState<string | null>(null);

  // Email login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ sent: boolean; demoOtpPreview?: string }>('/auth/otp/send', {
        method: 'POST',
        body: JSON.stringify({ identifier: mobile, purpose: 'LOGIN' }),
      });
      setOtpSent(true);
      if (res.demoOtpPreview) setDemoOtp(res.demoOtpPreview);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ accessToken: string; user: any }>('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify({ identifier: mobile, otp, purpose: 'LOGIN' }),
      });
      setSession(res.accessToken, res.user);
      router.push('/dashboard');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ accessToken: string; user: any }>('/auth/login/email', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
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
          <h1 className="text-2xl font-bold text-navy-700">Login to UniBank</h1>
          <p className="mt-1 text-sm text-gray-600">
            Access your saved banks, comparisons, and application status.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 rounded-lg bg-surface p-1">
            <button
              type="button"
              onClick={() => {
                setMode('OTP');
                setError(null);
              }}
              className={`rounded-md py-2 text-xs font-semibold ${
                mode === 'OTP' ? 'bg-white text-navy-700 shadow-sm' : 'text-gray-600'
              }`}
            >
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('EMAIL');
                setError(null);
              }}
              className={`rounded-md py-2 text-xs font-semibold ${
                mode === 'EMAIL' ? 'bg-white text-navy-700 shadow-sm' : 'text-gray-600'
              }`}
            >
              Email & Password
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          {mode === 'OTP' ? (
            !otpSent ? (
              <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700">
                    Registered 10-Digit Mobile Number
                  </label>
                  <input
                    type="tel"
                    pattern="[6-9][0-9]{9}"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="9876543210"
                    required
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full text-sm">
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
                {demoOtp && (
                  <div className="rounded-lg border border-blue-200 bg-navy-50 p-3 text-xs text-navy-700">
                    Development OTP Preview: <strong>{demoOtp}</strong>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-gray-700">
                    Enter 6-Digit OTP sent to {mobile}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    required
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm tracking-widest"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full text-sm">
                  {loading ? 'Verifying...' : 'Verify & Login'}
                </button>
              </form>
            )
          ) : (
            <form onSubmit={handleEmailLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul.sharma@example.in"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-gray-700">Password</label>
                  <Link href="/forgot-password" className="text-xs text-navy-700 hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full text-sm">
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-xs text-gray-600">
            New to UniBank?{' '}
            <Link href="/register" className="font-semibold text-navy-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
