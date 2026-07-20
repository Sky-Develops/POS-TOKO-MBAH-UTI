'use client';
import React from 'react';
import { DebtPayment } from '@/services/mock/debt';

interface Props {
  payments: DebtPayment[];
}

export default function DebtPaymentHistory({ payments }: Props) {
  if (payments.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Belum ada riwayat pembayaran.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <h3 className="font-semibold text-gray-900 mb-4 text-sm px-1">Riwayat Pembayaran</h3>
      <div className="space-y-3">
        {payments.map((p) => (
          <div key={p.id} className="flex items-center justify-between border-b border-gray-50 pb-3 last:border-0 last:pb-0 px-1">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                ✓
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Rp {p.amount.toLocaleString('id-ID')}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-500">{p.date}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">
                    {p.method}
                  </span>
                </div>
                {p.note && <p className="text-xs text-gray-400 mt-1">{p.note}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
