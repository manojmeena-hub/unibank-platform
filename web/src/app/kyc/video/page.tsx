'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { VideoKycPanel } from '@/components/kyc/VideoKycPanel';

function VideoPageContent() {
  const params = useSearchParams();
  const router = useRouter();
  const applicationId = params.get('applicationId') || '';
  const [bankName, setBankName] = useState('Participating Bank');

  useEffect(() => {
    if (!applicationId) return;
    apiFetch<{ bankName?: string }>(`/kyc/applications/${applicationId}`)
      .then((res) => {
        if (res.bankName) setBankName(res.bankName);
      })
      .catch(() => {});
  }, [applicationId]);

  return (
    <div className="bg-surface py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard/applications" className="inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to My Applications
        </Link>
        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-navy-700">Bank Video KYC (Demo)</h1>
          {!applicationId ? (
            <p className="mt-3 text-sm text-gray-600">No application selected.</p>
          ) : (
            <div className="mt-4 space-y-4">
              <VideoKycPanel
                applicationId={applicationId}
                bankName={bankName}
                onCompleted={() => {}}
              />
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => router.push(`/dashboard/applications/${applicationId}`)}
                  className="btn-primary text-sm"
                >
                  View Application Tracking →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function VideoKycPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm">Loading Video KYC...</div>}>
      <VideoPageContent />
    </Suspense>
  );
}
