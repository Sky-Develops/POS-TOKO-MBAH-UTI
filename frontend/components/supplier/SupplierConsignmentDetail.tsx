'use client';
import React from 'react';
import { ConsignmentItem } from '@/services/mock/supplier';

interface Props {
  item: ConsignmentItem;
}

export default function SupplierConsignmentDetail({ item }: Props) {
  const soldPercent = Math.round((item.totalSold / item.totalDeposited) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
      <h3 className="text-base font-bold text-gray-900">{item.itemName}</h3>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Terjual</span>
          <span>{soldPercent}%</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-500 rounded-full transition-all"
            style={{ width: `${soldPercent}%` }}
          />
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <dt className="text-gray-500">Total Titipan</dt>
        <dd className="font-semibold text-gray-900">{item.totalDeposited} pcs</dd>

        <dt className="text-gray-500">Terjual</dt>
        <dd className="font-semibold text-green-600">{item.totalSold} pcs</dd>

        <dt className="text-gray-500">Sisa</dt>
        <dd className="font-semibold text-gray-900">{item.remaining} pcs</dd>

        <dt className="text-gray-500">Harga / Unit</dt>
        <dd className="font-semibold">Rp {item.pricePerUnit.toLocaleString('id-ID')}</dd>

        <dt className="text-gray-500">Total Tagihan</dt>
        <dd className="font-bold text-red-600 text-base">
          Rp {item.amountOwed.toLocaleString('id-ID')}
        </dd>
      </dl>
    </div>
  );
}
