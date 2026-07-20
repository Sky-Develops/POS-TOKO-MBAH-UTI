'use client';
import React from 'react';
import { Member } from '@/services/mock/member';
import { useRouter } from 'next/navigation';

interface Props {
  member: Member;
}

export default function MemberCard({ member }: Props) {
  const router = useRouter();
  const initials = member.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 cursor-pointer hover:shadow-md active:scale-[0.98] transition-all"
      onClick={() => router.push(`/member/detail?id=${member.id}`)}
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
          <span className="text-blue-700 font-bold text-sm">{initials}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-gray-900 text-sm truncate">{member.name}</h3>
            <span
              className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 font-medium ${
                member.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
              }`}
            >
              {member.isActive ? 'Aktif' : 'Non-aktif'}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">{member.phone}</p>
        </div>
      </div>

      <div className="mt-3 flex gap-4 text-xs text-gray-500 border-t border-gray-50 pt-3">
        <div>
          <p className="text-gray-400">Total Belanja</p>
          <p className="font-semibold text-gray-800">Rp {member.totalSpend.toLocaleString('id-ID')}</p>
        </div>
        <div>
          <p className="text-gray-400">Point</p>
          <p className="font-semibold text-blue-600">{member.totalPoint.toLocaleString('id-ID')} pt</p>
        </div>
        <div>
          <p className="text-gray-400">Bergabung</p>
          <p className="font-semibold text-gray-800">{member.joinDate}</p>
        </div>
      </div>
    </div>
  );
}
