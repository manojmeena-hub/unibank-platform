'use client';

import React, { useState } from 'react';
import { Camera, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface FaceVerificationPanelProps {
  applicationId: string;
  onVerified: () => void;
}

export function FaceVerificationPanel({ applicationId, onVerified }: FaceVerificationPanelProps) {
  const [progress, setProgress] = useState(0);
  const [state, setState] = useState<'IDLE' | 'RUNNING' | 'SUCCESS' | 'FAILED'>('IDLE');

  const runSimulation = async (shouldPass: boolean) => {
    setState('RUNNING');
    setProgress(20);
    await new Promise((r) => setTimeout(r, 350));
    setProgress(60);
    await new Promise((r) => setTimeout(r, 350));
    setProgress(100);

    try {
      const res = await apiFetch<{ verified: boolean }>(
        `/kyc/applications/${applicationId}/face/verify`,
        {
          method: 'POST',
          body: JSON.stringify({ success: shouldPass }),
        },
      );
      if (res.verified) {
        setState('SUCCESS');
        onVerified();
      } else {
        setState('FAILED');
      }
    } catch {
      setState('FAILED');
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-blue-200 bg-navy-50 p-4 text-xs text-navy-700">
        <p className="flex items-center gap-1.5 font-bold">
          <Camera className="h-4 w-4" />
          Face Verification (DEMO MODE — Simulated Only)
        </p>
        <p className="mt-1 leading-relaxed">
          In a live bank flow, your device camera is used to check liveness. In{' '}
          <strong>DEMO MODE</strong>, no camera feed is recorded and no real face images are
          captured or stored.
        </p>
      </div>

      {/* Face Positioning Guide */}
      <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-surface p-6 text-center">
        <div className="flex h-36 w-28 items-center justify-center rounded-full border-2 border-dashed border-navy-700 bg-white">
          <UserCheck className="h-12 w-12 text-navy-700" />
        </div>
        <p className="mt-3 text-sm font-semibold text-gray-900">Face Positioning Guide</p>
        <ul className="mt-1 space-y-1 text-xs text-gray-600">
          <li>• Ensure your face is well-lit and centered inside the frame</li>
          <li>• Remove sunglasses or face coverings</li>
          <li>• Look directly at the camera during verification</li>
        </ul>

        {state === 'RUNNING' && (
          <div className="mt-4 w-full max-w-xs">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-navy-700 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs font-medium text-navy-700">
              Running simulated liveness check ({progress}%)...
            </p>
          </div>
        )}

        {state === 'SUCCESS' && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-2.5 text-xs font-bold text-green-800">
            <CheckCircle2 className="h-4 w-4 text-green-700" />
            Face Verification Completed (Demo)
          </div>
        )}

        {state === 'FAILED' && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800">
            <AlertCircle className="h-4 w-4" />
            Simulated Face Check Failed. Please retry in good lighting.
          </div>
        )}

        {state !== 'SUCCESS' && (
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              disabled={state === 'RUNNING'}
              onClick={() => runSimulation(true)}
              className="btn-primary text-sm"
            >
              Start Face Verification (Demo)
            </button>
            <button
              type="button"
              disabled={state === 'RUNNING'}
              onClick={() => runSimulation(false)}
              className="btn-secondary text-xs"
            >
              Simulate Retry Case
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
