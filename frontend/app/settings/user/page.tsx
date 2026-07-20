'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { settingsMockService, AppUser } from '@/services/mock/settings';
import UserTable from '@/components/settings/UserTable';

export default function UserManagementPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { settingsMockService.getUsers().then((d) => { setUsers(d); setLoading(false); }); }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">Manajemen User</h1>
        </div>
        <button className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-blue-700 transition">
          + User Baru
        </button>
      </div>
      <div className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <UserTable users={users} />
        )}
      </div>
    </div>
  );
}
