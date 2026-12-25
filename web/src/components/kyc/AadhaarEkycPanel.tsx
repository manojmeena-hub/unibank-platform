'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, ShieldCheck, RefreshCw } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface AadhaarEkycPanelProps {
  applicationId: string;
  onOtpSent?: () => void;
  onVerified: () => void;
}

export function AadhaarEkycPanel({ applicationId, onOtpSent, onVerified }: AadhaarEkycPanelProps) {
  const [aadhaarInput, setAadhaarInput] = useState('');
  const [consent, setConsent] = useState(false);
  const [masked, setMasked] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [demoOtp, setDemoOtp] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(0);
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'FAILED'>('IDLE');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  const cleanDigits = aadhaarInput.replace(/\D/g, '');
  const displayMasked =
    masked || (cleanDigits.length === 12 ? `XXXX-XXXX-${cleanDigits.slice(-4)}` : null);

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!consent) {
      setError('Please tick the consent checkbox before proceeding.');
      return;
    }
    if (cleanDigits.length !== 12) {
      setError('Please enter a 12-digit dummy demo Aadhaar number.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{
        aadhaarMasked: string;
        demoOtpPreview?: string;
      }>(`/kyc/applications/${applicationId}/aadhaar/send-otp`, {
        method: 'POST',
        body: JSON.stringify({ aadhaarNumber: cleanDigits, consentGranted: consent }),
      });
      setMasked(res.aadhaarMasked);
      setDemoOtp(res.demoOtpPreview || null);
      setOtpSent(true);
      setResendTimer(30);
      setStatus('IDLE');
      onOtpSent?.();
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
      await apiFetch(`/kyc/applications/${applicationId}/aadhaar/verify-otp`, {
        method: 'POST',
        body: JSON.stringify({ otp: otpInput }),
      });
      setStatus('SUCCESS');
      onVerified();
    } catch (err) {
      setStatus('FAILED');
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-blue-200 bg-navy-50 p-4 text-xs text-navy-700">
        <p className="flex items-center gap-1.5 font-bold">
          <ShieldCheck className="h-4 w-4" />
          Aadhaar e-KYC (DEMO MODE — Simulated Only)
        </p>
        <p className="mt-1 leading-relaxed">
          This step demonstrates how Aadhaar e-KYC works. <strong>Do not enter your real Aadhaar
          number or real OTP.</strong> UniBank never collects, transmits, or stores real Aadhaar
          numbers, OTPs, or biometric data.
        </p>
      </div>

      {status === 'SUCCESS' ? (
        <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-sm text-green-900">
          <p className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-green-700" />
            Aadhaar Verification Completed (Demo)
          </p>
          <p className="mt-1 text-xs">
            Masked Demo Reference: <strong>{displayMasked}</strong>
          </p>
        </div>
      ) : !otpSent ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold text-gray-700">
                Dummy 12-Digit Aadhaar Number (Demo Only)
              </label>
              <button
                type="button"
                onClick={() => setAadhaarInput('999988887777')}
                className="text-xs font-semibold text-navy-700 hover:underline"
              >
                Use Dummy Demo Aadhaar
              </button>
            </div>
            <input
              type="text"
              maxLength={14}
              value={aadhaarInput}
              onChange={(e) => setAadhaarInput(e.target.value)}
              placeholder="9999 8888 7777"
              required
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm tracking-wider"
            />
            {displayMasked && (
              <p className="mt-1 text-xs text-gray-600">
                Masked Display: <strong className="text-navy-700">{displayMasked}</strong>
              </p>
            )}
          </div>

          <label className="flex items-start gap-2.5 rounded-lg border border-gray-200 bg-surface p-3 text-xs text-gray-700">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4"
            />
            <span>
              I understand this is a <strong>simulated DEMO</strong> Aadhaar e-KYC step and no
              real UIDAI verification is performed.
            </span>
          </label>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary text-sm">
            {loading ? 'Generating Demo OTP...' : 'Send Demo OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <p className="text-sm text-gray-700">
            Simulated OTP sent for masked reference <strong>{displayMasked}</strong>.
          </p>

          {demoOtp && (
            <div className="rounded-lg border border-blue-200 bg-navy-50 p-3 text-xs text-navy-700">
              Demo OTP Preview: <strong className="text-sm tracking-widest">{demoOtp}</strong>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-gray-700">
              Enter 6-Digit Demo OTP
            </label>
            <input
              type="text"
              maxLength={6}
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              placeholder="123456"
              required
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-center text-base tracking-widest"
            />
          </div>

          {status === 'FAILED' && error && (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={loading} className="btn-primary text-sm">
              {loading ? 'Verifying...' : 'Verify Demo OTP'}
            </button>
            <button
              type="button"
              disabled={resendTimer > 0 || loading}
              onClick={() => handleSendOtp()}
              className="btn-secondary py-2.5 text-xs"
            >
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
              {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend Demo OTP'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
