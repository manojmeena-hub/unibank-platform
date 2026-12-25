'use client';

import React, { useState } from 'react';
import { apiFetch } from '@/lib/api';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('General');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [ticketCode, setTicketCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ ticketCode: string }>('/support/public', {
        method: 'POST',
        body: JSON.stringify({ name, email, category, subject, message }),
      });
      setTicketCode(res.ticketCode);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError((err as Error).message || 'Could not submit your message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-navy-700">Contact & Grievance Redressal</h1>
          <p className="mt-2 text-sm text-gray-600">
            Have a question, feedback, or DPDP privacy request? Send us a message below.
          </p>

          <div className="mt-4 rounded-lg bg-surface p-4 text-xs text-gray-700">
            <strong>Grievance Officer (DPDP Act, 2023):</strong> grievance@unibank.in • Response
            SLA: Within 48 business hours.
          </div>

          {ticketCode && (
            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-900">
              Thank you! Your support ticket <strong>{ticketCode}</strong> has been created.
            </div>
          )}
          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-gray-700">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              >
                <option value="General">General Enquiry</option>
                <option value="Application">Application Tracking Help</option>
                <option value="Comparison">Account Information Correction</option>
                <option value="Grievance">Grievance</option>
                <option value="Privacy_DPDP">Privacy / DPDP Data Rights Request</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">Message</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary text-sm">
              {loading ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
