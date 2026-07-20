'use client';
import React from 'react';
import { ConsignmentItem } from '@/services/mock/supplier';

interface Props {
  items: ConsignmentItem[];
}

export default function SupplierConsignmentTable({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Tidak ada barang konsinyasi.
      </div>
    );
  }

  const totalOwed = items.reduce((sum, i) => sum + i.amountOwed, 0);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl shadow-sm">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">Barang</th>
              <th className="px-4 py-3 text-right">Titip</th>
              <th className="px-4 py-3 text-right">Terjual</th>
              <th className="px-4 py-3 text-right">Sisa</th>
              <th className="px-4 py-3 text-right">Tagihan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((i) => (
              <tr key={i.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{i.itemName}</td>
                <td className="px-4 py-3 text-right text-gray-600">{i.totalDeposited}</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">{i.totalSold}</td>
                <td className="px-4 py-3 text-right text-gray-500">{i.remaining}</td>
                <td className="px-4 py-3 text-right font-semibold text-red-600">
                  Rp {i.amountOwed.toLocaleString('id-ID')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex justify-between items-center">
        <span className="text-sm font-medium text-red-700">Total Yang Harus Dibayar</span>
        <span className="text-lg font-bold text-red-700">Rp {totalOwed.toLocaleString('id-ID')}</span>
      </div>
    </div>
  );
}
