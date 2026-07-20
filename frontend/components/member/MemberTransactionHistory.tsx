'use client';
import React from 'react';
import { MemberTransaction } from '@/services/mock/member';

interface Props {
  transactions: MemberTransaction[];
}

export default function MemberTransactionHistory({ transactions }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Belum ada riwayat transaksi.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((trx) => (
        <div key={trx.id} className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="font-semibold text-gray-900 text-sm">{trx.invoiceNo}</p>
              <p className="text-xs text-gray-500">{trx.date}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-900 text-sm">Rp {trx.total.toLocaleString('id-ID')}</p>
              <p className="text-xs font-semibold text-blue-600">+{trx.pointEarned} pt</p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 mt-3">
            <p className="text-xs font-medium text-gray-500 mb-1">Item yang dibeli:</p>
            <ul className="list-disc list-inside text-xs text-gray-700 space-y-1">
              {trx.items.map((item, idx) => (
                <li key={idx} className="truncate">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
