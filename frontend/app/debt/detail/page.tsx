'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DebtCustomer, debtMockService } from '@/services/mock/debt';
import DebtDetail from '@/components/debt/DebtDetail';
import Link from 'next/link';

export default function DebtDetailPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';

  const [debt, setDebt] = useState<DebtCustomer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    debtMockService.getDebtById(id).then((data) => {
      setDebt(data ?? null);
      setLoading(false);
    });
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Detail Hutang</h1>
      </div>

      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : debt ? (
          <DebtDetail debt={debt} />
        ) : (
          <div className="text-center py-20 text-gray-400 text-sm">
            Catatan hutang tidak ditemukan.
          </div>
        )}
      </div>

      {debt && debt.status !== 'LUNAS' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] flex gap-3">
          <Link
            href={`/debt/history?id=${debt.id}`}
            className="flex-1 text-center bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition"
          >
            Riwayat
          </Link>
          <Link
            href={`/debt/payment?id=${debt.id}`}
            className="flex-[2] text-center bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Bayar Hutang
          </Link>
        </div>
      )}
      
      {debt && debt.status === 'LUNAS' && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
           <Link
            href={`/debt/history?id=${debt.id}`}
            className="block w-full text-center bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition"
          >
            Lihat Riwayat Pembayaran
          </Link>
        </div>
      )}
    </div>
  );
}
