'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  Scale,
  User,
  Bell,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/applications', label: 'My Applications', icon: FileText },
  { href: '/dashboard/saved-banks', label: 'Saved Banks', icon: Bookmark },
  { href: '/dashboard/saved-comparisons', label: 'My Comparisons', icon: Scale },
  { href: '/dashboard/profile', label: 'My Profile', icon: User },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/support', label: 'Help & Support', icon: HelpCircle },
  { href: '/dashboard/privacy', label: 'Privacy Settings', icon: ShieldCheck },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="p-12 text-center text-sm text-gray-500">Loading your dashboard...</div>;
  }

  if (!user) {
    return (
      <div className="bg-surface py-16">
        <div className="mx-auto max-w-md rounded-xl border border-gray-200 bg-white p-8 text-center">
          <h1 className="text-xl font-bold text-navy-700">Customer Login Required</h1>
          <p className="mt-2 text-sm text-gray-600">
            Please log in to view your applications, saved banks, and profile.
          </p>
          <Link href="/login" className="btn-primary mt-5 inline-flex text-sm">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="border-b border-gray-100 pb-3">
              <p className="text-xs text-gray-500">Welcome back,</p>
              <p className="text-base font-bold text-navy-700">{user.fullName}</p>
            </div>
            <nav className="mt-3 flex flex-row gap-1 overflow-x-auto lg:flex-col">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-navy-700 text-white'
                        : 'text-gray-700 hover:bg-surface hover:text-navy-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">{children}</div>
      </div>
    </div>
  );
}
