'use client';

import React from 'react';
import Link from 'next/link';
import { Scale, X } from 'lucide-react';
import { useCompare } from '@/lib/compare-context';

export function CompareFloatingBar() {
  const { items, removeItem, clearItems } = useCompare();

  if (items.length === 0) return null;

  const idsParam = items.map((i) => i.id).join(',');

  return (
    <div className="fixed bottom-5 left-4 z-40 max-w-xl rounded-xl border border-navy-100 bg-white p-3 shadow-xl sm:left-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700">
          <Scale className="h-4 w-4" />
          Compare ({items.length}/4):
        </span>
        {items.map((item) => (
          <span
            key={item.id}
            className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-700"
          >
            {item.bankName}
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              aria-label={`Remove ${item.name}`}
              className="rounded-full p-0.5 hover:bg-navy-100"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <Link
          href={`/compare?ids=${encodeURIComponent(idsParam)}`}
          className="ml-auto rounded-lg bg-navy-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-600"
        >
          Compare Now
        </Link>
        <button
          type="button"
          onClick={clearItems}
          className="text-xs text-gray-500 hover:text-gray-800"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
