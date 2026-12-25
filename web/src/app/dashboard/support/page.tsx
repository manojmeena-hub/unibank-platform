'use client';

import React, { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { apiFetch, formatDateIN } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

export default function DashboardSupportPage() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState<any[]>([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('Application');

  const load = () => {
    apiFetch<any[]>('/support/tickets').then(setTickets).catch(() => setTickets([]));
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await apiFetch('/support/tickets', {
      method: 'POST',
      body: JSON.stringify({
        name: user.fullName,
        email: user.email,
        category,
        subject,
        message,
      }),
    });
    setSubject('');
    setMessage('');
    load();
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h1 className="text-xl font-bold text-navy-700">Help & Support</h1>
          <form onSubmit={submit} className="mt-4 max-w-xl space-y-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="Application">Application Help</option>
              <option value="Comparison">Account Information</option>
              <option value="Grievance">Grievance</option>
            </select>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe how we can help..."
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            <button type="submit" className="btn-primary py-2 text-xs">Create Support Ticket</button>
          </form>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-base font-bold text-navy-700">Your Support Tickets</h2>
          {tickets.length === 0 ? (
            <p className="mt-3 text-sm text-gray-500">No support tickets yet.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {tickets.map((t) => (
                <div key={t.id} className="rounded-lg border border-gray-200 p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-navy-700">{t.ticketCode} — {t.subject}</span>
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-xs">{t.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">{t.message}</p>
                  {t.adminReply && (
                    <div className="mt-2 rounded bg-navy-50 p-2.5 text-xs text-navy-700">
                      <strong>Support Reply:</strong> {t.adminReply}
                    </div>
                  )}
                  <p className="mt-1 text-[11px] text-gray-400">{formatDateIN(t.createdAt)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
