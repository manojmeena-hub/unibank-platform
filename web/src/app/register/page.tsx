'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentAccepted) {
      setError('Please accept the Terms and Privacy Policy to continue.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ demoOtpPreview?: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          fullName,
          mobileNumber,
          email,
          password: password || undefined,
          consentAccepted,
        }),
      });
      const q = new URLSearchParams({ identifier: mobileNumber, purpose: 'REGISTER' });
      if (res.demoOtpPreview) q.set('preview', res.demoOtpPreview);
      router.push(`/verify-otp?${q.toString()}`);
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
          <h1 className="text-2xl font-bold text-navy-700">Create Your UniBank Account</h1>
          <p className="mt-1 text-sm text-gray-600">
            Simple registration to save comparisons and track your savings account applications.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aarav Patel"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">
                10-Digit Mobile Number
              </label>
              <input
                type="tel"
                pattern="[6-9][0-9]{9}"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="9876543210"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@example.in"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">
                Password (minimum 8 characters)
              </label>
              <input
                type="password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>

            <label className="flex items-start gap-2 text-xs text-gray-700">
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4"
              />
              <span>
                I agree to the{' '}
                <Link href="/terms" className="font-semibold text-navy-700 underline">
                  Terms & Conditions
                </Link>{' '}
                and{' '}
                <Link href="/privacy-policy" className="font-semibold text-navy-700 underline">
                  DPDP Privacy Policy
                </Link>
                .
              </span>
            </label>

            <button type="submit" disabled={loading} className="btn-primary w-full text-sm">
              {loading ? 'Creating Account...' : 'Register & Verify OTP'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-navy-700 hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
