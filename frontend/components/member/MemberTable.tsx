'use client';
import React from 'react';
import { Member } from '@/services/mock/member';
import { useRouter } from 'next/navigation';

interface Props {
  members: Member[];
}

export default function MemberTable({ members }: Props) {
  const router = useRouter();

  if (members.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Tidak ada member ditemukan.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 text-left">Nama</th>
            <th className="px-4 py-3 text-left">Telepon</th>
            <th className="px-4 py-3 text-right">Total Belanja</th>
            <th className="px-4 py-3 text-right">Point</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {members.map((m) => (
            <tr
              key={m.id}
              className="hover:bg-blue-50 cursor-pointer transition-colors"
              onClick={() => router.push(`/member/detail?id=${m.id}`)}
            >
              <td className="px-4 py-3 font-medium text-gray-900">{m.name}</td>
              <td className="px-4 py-3 text-blue-600">{m.phone}</td>
              <td className="px-4 py-3 text-right">Rp {m.totalSpend.toLocaleString('id-ID')}</td>
              <td className="px-4 py-3 text-right font-semibold text-blue-600">
                {m.totalPoint.toLocaleString('id-ID')} pt
              </td>
              <td className="px-4 py-3 text-center">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    m.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {m.isActive ? 'Aktif' : 'Non-aktif'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
