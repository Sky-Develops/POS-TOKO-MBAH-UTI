'use client';
import React from 'react';
import { Member } from '@/services/mock/member';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Props {
  member: Member;
}

const ROWS: { label: string; key: keyof Member }[] = [
  { label: 'Nama', key: 'name' },
  { label: 'Nomor HP', key: 'phone' },
  { label: 'Alamat', key: 'address' },
  { label: 'Bergabung', key: 'joinDate' },
];

export default function MemberDetail({ member }: Props) {
  const router = useRouter();

  return (
    <div className="space-y-4">
      {/* Header card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
            {member.name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold">{member.name}</h2>
            <p className="text-blue-100 text-sm">{member.phone}</p>
            <span
              className={`mt-1 inline-block text-xs px-2 py-0.5 rounded-full font-medium ${
                member.isActive ? 'bg-green-400/30 text-green-100' : 'bg-gray-400/30 text-gray-100'
              }`}
            >
              {member.isActive ? '● Aktif' : '● Non-aktif'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-xs text-blue-200">Total Belanja</p>
            <p className="text-base font-bold">Rp {member.totalSpend.toLocaleString('id-ID')}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <p className="text-xs text-blue-200">Total Point</p>
            <p className="text-base font-bold">{member.totalPoint.toLocaleString('id-ID')} pt</p>
          </div>
        </div>
      </div>

      {/* Info rows */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          {ROWS.map(({ label, key }) => (
            <React.Fragment key={key}>
              <dt className="text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-900">{String(member[key])}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { href: `/member/point?id=${member.id}`, label: '🏆 Point', color: 'bg-blue-50 text-blue-700' },
          { href: `/member/history?id=${member.id}`, label: '📋 Riwayat', color: 'bg-green-50 text-green-700' },
          { href: `/member/edit?id=${member.id}`, label: '✏️ Edit', color: 'bg-gray-50 text-gray-700' },
        ].map((btn) => (
          <Link
            key={btn.href}
            href={btn.href}
            className={`${btn.color} text-center text-xs font-semibold py-3 rounded-xl hover:opacity-80 transition`}
          >
            {btn.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
