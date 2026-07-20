'use client';
import React from 'react';
import { Member } from '@/services/mock/member';

interface Props {
  member: Member;
}

const TIER_CONFIG = [
  { label: 'Silver', min: 0, max: 500, color: 'bg-gray-200', textColor: 'text-gray-600' },
  { label: 'Gold', min: 500, max: 2000, color: 'bg-yellow-300', textColor: 'text-yellow-700' },
  { label: 'Platinum', min: 2000, max: Infinity, color: 'bg-blue-400', textColor: 'text-blue-700' },
];

export default function MemberPointCard({ member }: Props) {
  const tier = TIER_CONFIG.find((t) => member.totalPoint >= t.min && member.totalPoint < t.max) ?? TIER_CONFIG[0];
  const nextTier = TIER_CONFIG[TIER_CONFIG.indexOf(tier) + 1];
  const progress = nextTier
    ? Math.round(((member.totalPoint - tier.min) / (nextTier.min - tier.min)) * 100)
    : 100;

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-blue-200 uppercase tracking-wide">Total Point</p>
          <p className="text-4xl font-bold mt-1">{member.totalPoint.toLocaleString('id-ID')}</p>
          <p className="text-xs text-blue-200 mt-0.5">poin</p>
        </div>
        <div className={`${tier.color} ${tier.textColor} px-3 py-1 rounded-full text-xs font-bold`}>
          🏅 {tier.label}
        </div>
      </div>

      {nextTier && (
        <div>
          <div className="flex justify-between text-xs text-blue-200 mb-1">
            <span>{tier.label}</span>
            <span>{nextTier.label} ({nextTier.min} pt)</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-blue-200 mt-1 text-right">
            Butuh {nextTier.min - member.totalPoint} pt lagi untuk naik tier
          </p>
        </div>
      )}

      <div className="bg-white/10 rounded-xl px-4 py-3 text-sm">
        <p className="text-blue-200 text-xs">Total Belanja</p>
        <p className="font-bold text-base">Rp {member.totalSpend.toLocaleString('id-ID')}</p>
      </div>
    </div>
  );
}
