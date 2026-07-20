'use client';
import React from 'react';
import { AppUser } from '@/services/mock/settings';

interface Props { users: AppUser[]; }

export default function UserTable({ users }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 text-left">Nama User</th>
            <th className="px-4 py-3 text-left">Role</th>
            <th className="px-4 py-3 text-left">Login</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <p className="font-medium text-gray-900">{u.name}</p>
                {u.lastLogin && <p className="text-[10px] text-gray-400">Login: {u.lastLogin}</p>}
              </td>
              <td className="px-4 py-3">
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  u.role === 'OWNER' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                }`}>{u.role}</span>
              </td>
              <td className="px-4 py-3">
                <span className={`text-xs px-2 py-0.5 rounded border font-medium ${
                  u.loginMethod === 'GOOGLE' ? 'border-red-200 text-red-600 bg-red-50' : 'border-gray-200 text-gray-600 bg-gray-50'
                }`}>{u.loginMethod}</span>
              </td>
              <td className="px-4 py-3 text-center">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  u.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>{u.isActive ? 'Aktif' : 'Nonaktif'}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
