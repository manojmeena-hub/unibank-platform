import React from 'react';

export default function SecurityPage() {
  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 space-y-4 text-sm leading-relaxed text-gray-700">
          <h1 className="text-3xl font-bold text-navy-700">Security Policy</h1>
          <ul className="list-disc space-y-2 pl-5">
            <li>All communications are encrypted in transit via HTTPS/TLS.</li>
            <li>Passwords are hashed using bcrypt; plaintext passwords are never stored.</li>
            <li>Sessions use HTTP-only secure cookies and signed JWT tokens.</li>
            <li>Bank integrations use server-side secret management and HMAC webhook verification.</li>
            <li>UniBank never requests bank passwords, ATM PINs, card PINs, or Aadhaar OTPs.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
