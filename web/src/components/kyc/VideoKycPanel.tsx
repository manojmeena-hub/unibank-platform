'use client';

import React, { useState } from 'react';
import { Video, Calendar, CheckCircle2, PhoneCall, UserCheck } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface VideoKycPanelProps {
  applicationId: string;
  bankName: string;
  onCompleted: () => void;
}

const SLOTS = [
  'Today, 4:00 PM – 4:30 PM IST',
  'Tomorrow, 11:00 AM – 11:30 AM IST',
  'Tomorrow, 3:00 PM – 3:30 PM IST',
];

export function VideoKycPanel({ applicationId, bankName, onCompleted }: VideoKycPanelProps) {
  const [slot, setSlot] = useState(SLOTS[0]);
  const [scheduledSlot, setScheduledSlot] = useState<string | null>(null);
  const [callStage, setCallStage] = useState<'IDLE' | 'CONNECTING' | 'CONNECTED' | 'DONE'>('IDLE');
  const [loading, setLoading] = useState(false);

  const handleSchedule = async () => {
    setLoading(true);
    try {
      await apiFetch(`/kyc/applications/${applicationId}/video/schedule`, {
        method: 'POST',
        body: JSON.stringify({ slot }),
      });
      setScheduledSlot(slot);
    } finally {
      setLoading(false);
    }
  };

  const handleStartDemoCall = async () => {
    setCallStage('CONNECTING');
    await new Promise((r) => setTimeout(r, 800));
    setCallStage('CONNECTED');
  };

  const handleCompleteDemoCall = async () => {
    setLoading(true);
    try {
      await apiFetch(`/kyc/applications/${applicationId}/video/complete`, {
        method: 'POST',
      });
      setCallStage('DONE');
      onCompleted();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900">
        <p className="flex items-center gap-1.5 font-bold">
          <Video className="h-4 w-4" />
          Bank Video KYC (DEMO MODE — Simulated Representative)
        </p>
        <p className="mt-1">
          Selected Bank: <strong>{bankName}</strong>. This is a simulated Video KYC demonstration
          and does <strong>not</strong> connect to a real bank representative.
        </p>
      </div>

      {/* Instructions */}
      <div className="rounded-xl border border-gray-200 bg-surface p-4 text-xs text-gray-700">
        <p className="font-bold text-navy-700">Video KYC Instructions</p>
        <ul className="mt-1.5 space-y-1">
          <li>1. Keep your original PAN Card and a blank white paper + pen ready (for live bank KYC).</li>
          <li>2. Sit in a quiet, well-lit room with stable internet.</li>
          <li>3. Choose to schedule a slot or start the instant Demo Video Call below.</li>
        </ul>
      </div>

      {callStage === 'DONE' ? (
        <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-sm text-green-900">
          <p className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="h-5 w-5 text-green-700" />
            KYC Completed (Demo)
          </p>
          <p className="mt-1 text-xs">
            Simulated Video KYC with {bankName} is complete. Proceed to review and track your
            application.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Schedule Option */}
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-navy-700">
              <Calendar className="h-4 w-4" /> Schedule Video KYC (Demo)
            </h3>
            <select
              value={slot}
              onChange={(e) => setSlot(e.target.value)}
              className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-xs"
            >
              {SLOTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <button
              type="button"
              disabled={loading}
              onClick={handleSchedule}
              className="btn-secondary mt-3 w-full py-2 text-xs"
            >
              Save Demo Slot
            </button>
            {scheduledSlot && (
              <p className="mt-2 text-xs font-medium text-green-700">
                Scheduled (Demo): {scheduledSlot}
              </p>
            )}
          </div>

          {/* Demo Video Call Interface */}
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-navy-700">
              <PhoneCall className="h-4 w-4" /> Demo Video Call Interface
            </h3>

            {callStage === 'IDLE' && (
              <div className="mt-3 space-y-3">
                <p className="text-xs text-gray-600">
                  Test the simulated bank representative Video KYC call now.
                </p>
                <button
                  type="button"
                  onClick={handleStartDemoCall}
                  className="btn-primary w-full py-2.5 text-xs"
                >
                  Start Demo Video KYC Call
                </button>
              </div>
            )}

            {callStage === 'CONNECTING' && (
              <div className="mt-4 rounded-lg bg-surface p-4 text-center text-xs text-navy-700">
                Connecting to simulated {bankName} KYC desk (DEMO)...
              </div>
            )}

            {callStage === 'CONNECTED' && (
              <div className="mt-3 space-y-3">
                <div className="rounded-lg bg-navy-700 p-4 text-center text-white">
                  <UserCheck className="mx-auto h-8 w-8 text-green-300" />
                  <p className="mt-1.5 text-xs font-bold">
                    Simulated Bank Representative Connected (DEMO)
                  </p>
                  <p className="mt-0.5 text-[11px] text-blue-100">
                    {bankName} • Demo Video KYC Session
                  </p>
                </div>
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleCompleteDemoCall}
                  className="btn-primary w-full py-2.5 text-xs"
                >
                  {loading ? 'Completing...' : 'Complete Demo Video KYC'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
