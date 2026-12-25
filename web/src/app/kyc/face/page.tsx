'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { FaceVerificationPanel } from '@/components/kyc/FaceVerificationPanel';

function FacePageContent() {
  const params = useSearchParams();
  const router = useRouter();
  const applicationId = params.get('applicationId') || '';

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard/applications" className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to My Applications
        </Link>
        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-navy-700">Face Verification (Demo)</h1>
          {!applicationId ? (
            <p className="mt-3 text-sm text-gray-600">No application selected.</p>
          ) : (
            <div className="mt-4 space-y-4">
              <FaceVerificationPanel
                applicationId={applicationId}
                onVerified={() => {}}
              />
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => router.push(`/kyc/video?applicationId=${applicationId}`)}
                  className="btn-secondary text-sm"
                >
                  Continue to Bank Video KYC (Demo) →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FaceKycPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading Face Verification...</div>}>
      <FacePageContent />
    </Suspense>
  );
}
