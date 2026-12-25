'use client';

import React, { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { apiFetch, formatDateIN } from '@/lib/api';

export default function NotificationsPage() {
  const [items, setItems] = useState<any[]>([]);

  const load = () => {
    apiFetch<any[]>('/notifications').then(setItems).catch(() => setItems([]));
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id: string) => {
    await apiFetch(`/notifications/${id}/read`, { method: 'PATCH' });
    load();
  };

  return (
    <DashboardShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Notifications</h1>
        {items.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">No notifications yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {items.map((n) => (
              <div
                key={n.id}
                className={`flex items-start justify-between gap-3 rounded-lg border p-4 ${
                  n.isRead ? 'border-gray-200 bg-white' : 'border-navy-100 bg-navy-50/40'
                }`}
              >
                <div>
                  <p className="text-sm font-bold text-gray-900">{n.title}</p>
                  <p className="mt-0.5 text-xs text-gray-600">{n.message}</p>
                  <p className="mt-1 text-[11px] text-gray-400">{formatDateIN(n.createdAt)}</p>
                </div>
                {!n.isRead && (
                  <button
                    type="button"
                    onClick={() => markRead(n.id)}
                    className="shrink-0 text-xs font-semibold text-navy-700 hover:underline"
                  >
                    Mark read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
