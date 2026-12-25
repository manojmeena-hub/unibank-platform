'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { apiFetch, formatDateIN } from '@/lib/api';

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const load = () => {
    const token = localStorage.getItem('unibank_admin_token');
    apiFetch<any[]>('/admin/support', { token }).then(setTickets).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const sendReply = async (id: string) => {
    const token = localStorage.getItem('unibank_admin_token');
    await apiFetch(`/admin/support/${id}`, {
      method: 'PATCH',
      token,
      body: JSON.stringify({ reply: replyText[id] || '', status: 'RESOLVED' }),
    });
    load();
  };

  return (
    <AdminShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Support Tickets</h1>
        <div className="mt-4 space-y-4">
          {tickets.map((t) => (
            <div key={t.id} className="rounded-lg border border-gray-200 p-4 text-xs">
              <div className="flex justify-between font-bold text-navy-700">
                <span>{t.ticketCode} — {t.subject} ({t.category})</span>
                <span>{t.status}</span>
              </div>
              <p className="mt-1 text-gray-600">From: {t.name} ({t.email}) • {formatDateIN(t.createdAt)}</p>
              <p className="mt-2 text-gray-800">{t.message}</p>
              {t.adminReply ? (
                <p className="mt-2 rounded bg-navy-50 p-2 text-navy-700">Reply: {t.adminReply}</p>
              ) : (
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    value={replyText[t.id] || ''}
                    onChange={(e) => setReplyText({ ...replyText, [t.id]: e.target.value })}
                    placeholder="Type support reply..."
                    className="flex-1 rounded border border-gray-300 px-2.5 py-1.5"
                  />
                  <button
                    type="button"
                    onClick={() => sendReply(t.id)}
                    className="rounded bg-navy-700 px-3 py-1.5 font-semibold text-white"
                  >
                    Resolve
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
