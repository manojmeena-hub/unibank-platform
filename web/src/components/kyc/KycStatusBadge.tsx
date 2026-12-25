import React from 'react';

export function getKycStatusLabel(status?: string): { label: string; colorClass: string } {
  switch (status) {
    case 'KYC_COMPLETED_DEMO':
      return { label: 'KYC Completed (Demo)', colorClass: 'bg-green-100 text-green-800' };
    case 'VIDEO_KYC_PENDING':
      return { label: 'Video KYC Pending', colorClass: 'bg-amber-100 text-amber-900' };
    case 'FACE_VERIFIED_DEMO':
      return { label: 'Face Verification Completed (Demo)', colorClass: 'bg-blue-100 text-navy-700' };
    case 'AADHAAR_VERIFIED_DEMO':
      return { label: 'Aadhaar Verification Completed (Demo)', colorClass: 'bg-blue-100 text-navy-700' };
    case 'PENDING':
      return { label: 'Pending', colorClass: 'bg-amber-100 text-amber-900' };
    default:
      return { label: 'Not Started', colorClass: 'bg-gray-100 text-gray-700' };
  }
}

export function KycStatusBadge({ status }: { status?: string }) {
  const { label, colorClass } = getKycStatusLabel(status);
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${colorClass}`}>
      {label}
    </span>
  );
}
