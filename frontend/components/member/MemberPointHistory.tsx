'use client';
import React from 'react';
import { PointHistory } from '@/services/mock/member';

interface Props {
  history: PointHistory[];
}

export default function MemberPointHistory({ history }: Props) {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Belum ada riwayat poin.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h3 className="font-semibold text-gray-900 mb-4 text-sm px-1">Riwayat Poin</h3>
      <div className="space-y-3">
        {history.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0 px-1">
            <div className="flex items-start gap-3">
              <div className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                item.type === 'EARNED' ? 'bg-green-100 text-green-600' : 
                item.type === 'USED' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
              }`}>
                {item.type === 'EARNED' ? '+' : item.type === 'USED' ? '-' : '!'}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{item.description}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            </div>
            <div className={`font-bold text-sm whitespace-nowrap ${
              item.points > 0 ? 'text-green-600' : 'text-gray-900'
            }`}>
              {item.points > 0 ? '+' : ''}{item.points} pt
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
