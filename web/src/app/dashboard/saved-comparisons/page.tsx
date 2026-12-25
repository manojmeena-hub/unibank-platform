'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { apiFetch, formatDateIN } from '@/lib/api';

export default function SavedComparisonsPage() {
  const [list, setList] = useState<any[]>([]);

  const load = () => {
    apiFetch<any[]>('/compare/saved').then(setList).catch(() => setList([]));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    await apiFetch(`/compare/saved/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <DashboardShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">My Saved Comparisons</h1>
        {list.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">
            No saved comparisons yet.{' '}
            <Link href="/compare" className="font-semibold text-navy-700 underline">
              Compare Accounts
            </Link>
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {list.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                <div>
                  <p className="font-bold text-navy-700">{c.title}</p>
                  <p className="text-xs text-gray-500">
                    {c.productIds.length} accounts • Saved {formatDateIN(c.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/compare?ids=${encodeURIComponent(c.productIds.join(','))}`}
                    className="rounded-lg bg-navy-700 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Open
                  </Link>
                  <button type="button" onClick={() => remove(c.id)} className="text-gray-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
