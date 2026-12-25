'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface CompareItem {
  id: string;
  name: string;
  bankName: string;
}

interface CompareContextType {
  items: CompareItem[];
  addItem: (item: CompareItem) => { ok: boolean; message?: string };
  removeItem: (id: string) => void;
  clearItems: () => void;
  hasItem: (id: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CompareItem[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('unibank_compare_items');
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: CompareItem[]) => {
    setItems(next);
    try {
      localStorage.setItem('unibank_compare_items', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = (item: CompareItem) => {
    if (items.some((i) => i.id === item.id)) {
      return { ok: true };
    }
    if (items.length >= 4) {
      return { ok: false, message: 'You can compare up to 4 savings accounts at a time.' };
    }
    persist([...items, item]);
    return { ok: true };
  };

  const removeItem = (id: string) => {
    persist(items.filter((i) => i.id !== id));
  };

  const clearItems = () => persist([]);

  const hasItem = (id: string) => items.some((i) => i.id === id);

  return (
    <CompareContext.Provider value={{ items, addItem, removeItem, clearItems, hasItem }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used inside CompareProvider');
  return ctx;
}
