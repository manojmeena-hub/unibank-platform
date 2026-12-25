'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { apiFetch } from '@/lib/api';

export default function SavedBanksPage() {
  const [saved, setSaved] = useState<any[]>([]);

  const load = () => {
    apiFetch<any[]>('/users/saved-banks').then(setSaved).catch(() => setSaved([]));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (bankId: string) => {
    await apiFetch(`/users/saved-banks/${bankId}`, { method: 'DELETE' });
    load();
  };

  return (
    <DashboardShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">Saved Banks</h1>
        {saved.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">
            No saved banks yet.{' '}
            <Link href="/explore-banks" className="font-semibold text-navy-700 underline">
              Explore Banks
            </Link>
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {saved.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                <div>
                  <Link href={`/banks/${item.bank.slug}`} className="font-bold text-navy-700 hover:underline">
                    {item.bank.name}
                  </Link>
                  <p className="text-xs text-gray-500">
                    {item.bank.products?.length || 0} savings products
                  </p>
                </div>
                <button type="button" onClick={() => remove(item.bankId)} className="text-gray-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
