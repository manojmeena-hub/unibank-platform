'use client';

import React, { useEffect, useState } from 'react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { apiFetch } from '@/lib/api';

export default function ProfilePage() {
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [occupation, setOccupation] = useState('Salaried');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<any>('/users/profile')
      .then((data) => {
        setFullName(data.fullName || '');
        setCity(data.profile?.city || '');
        setStateName(data.profile?.state || '');
        setPincode(data.profile?.pincode || '');
        setOccupation(data.profile?.occupation || 'Salaried');
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(null);
    await apiFetch('/users/profile', {
      method: 'PATCH',
      body: JSON.stringify({ fullName, city, state: stateName, pincode, occupation }),
    });
    setSavedMsg('Profile updated successfully.');
  };

  return (
    <DashboardShell>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h1 className="text-xl font-bold text-navy-700">My Profile</h1>
        <form onSubmit={handleSave} className="mt-5 max-w-xl space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700">State</label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700">PIN Code</label>
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700">Occupation</label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                <option value="Student">Student</option>
                <option value="Salaried">Salaried</option>
                <option value="Self-Employed">Self-Employed</option>
                <option value="Homemaker">Homemaker</option>
                <option value="Senior Citizen">Senior Citizen</option>
              </select>
            </div>
          </div>
          {savedMsg && <p className="text-xs font-medium text-green-700">{savedMsg}</p>}
          <button type="submit" className="btn-primary text-sm">Save Changes</button>
        </form>
      </div>
    </DashboardShell>
  );
}
