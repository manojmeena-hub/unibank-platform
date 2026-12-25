'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';

const ADMIN_NAV = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/banks', label: 'Banks' },
  { href: '/admin/accounts', label: 'Accounts' },
  { href: '/admin/applications', label: 'Applications' },
  { href: '/admin/integrations', label: 'Integrations' },
  { href: '/admin/analytics', label: 'Analytics' },
  { href: '/admin/support', label: 'Support' },
  { href: '/admin/settings', label: 'Settings' },
  { href: '/admin/audit-logs', label: 'Audit Logs' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [adminUser, setAdminUser] = useState<{ fullName: string; role: string } | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('unibank_admin_token');
    const info = localStorage.getItem('unibank_admin_user');
    if (!token || !info) {
      router.push('/admin/login');
    } else {
      setAdminUser(JSON.parse(info));
    }
    setChecked(true);
  }, [router]);

  const logout = () => {
    localStorage.removeItem('unibank_admin_token');
    localStorage.removeItem('unibank_admin_user');
    router.push('/admin/login');
  };

  if (!checked || !adminUser) {
    return <div className="p-10 text-center text-sm text-gray-500">Checking admin session...</div>;
  }

  return (
    <div className="bg-surface py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-navy-100 bg-navy-700 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-blue-200" />
            <div>
              <p className="text-sm font-bold">UniBank Admin Portal</p>
              <p className="text-xs text-blue-100">
                {adminUser.fullName} • Role: {adminUser.role}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg bg-white/10 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/20"
          >
            Admin Logout
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav className="flex flex-row gap-1 overflow-x-auto rounded-xl border border-gray-200 bg-white p-3 lg:flex-col">
              {ADMIN_NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`shrink-0 rounded-lg px-3 py-2 text-sm font-medium ${
                    pathname === n.href
                      ? 'bg-navy-700 text-white'
                      : 'text-gray-700 hover:bg-surface'
                  }`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </aside>
          <div className="lg:col-span-9">{children}</div>
        </div>
      </div>
    </div>
  );
}
