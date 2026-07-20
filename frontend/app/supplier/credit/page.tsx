'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  SupplierCredit,
  PaymentHistory,
  supplierMockService,
} from '@/services/mock/supplier';
import SupplierCreditTable from '@/components/supplier/SupplierCreditTable';
import SupplierCreditDetail from '@/components/supplier/SupplierCreditDetail';

export default function SupplierCreditPage() {
  const router = useRouter();
  const [credits, setCredits] = useState<SupplierCredit[]>([]);
  const [selected, setSelected] = useState<SupplierCredit | null>(null);
  const [history, setHistory] = useState<PaymentHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [histLoading, setHistLoading] = useState(false);

  useEffect(() => {
    supplierMockService.getSupplierCredits().then((data) => {
      setCredits(data);
      setLoading(false);
    });
  }, []);

  const handleSelect = async (credit: SupplierCredit) => {
    setSelected(credit);
    setHistLoading(true);
    const h = await supplierMockService.getPaymentHistory(credit.id);
    setHistory(h);
    setHistLoading(false);
  };

  const totalRemaining = credits
    .filter((c) => c.status !== 'LUNAS')
    .reduce((sum, c) => sum + c.remainingDebt, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">💰 Kredit Supplier</h1>
          {!loading && totalRemaining > 0 && (
            <p className="text-xs text-red-500 mt-0.5">
              Total belum lunas: <span className="font-bold">Rp {totalRemaining.toLocaleString('id-ID')}</span>
            </p>
          )}
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : selected ? (
          <>
            <button
              onClick={() => setSelected(null)}
              className="text-sm text-blue-600 hover:underline"
            >
              ← Kembali ke daftar
            </button>
            {histLoading ? (
              <div className="flex justify-center py-10">
                <div className="w-6 h-6 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <SupplierCreditDetail credit={selected} history={history} />
            )}
          </>
        ) : (
          <div>
            {/* Mobile card-style rows */}
            <div className="md:hidden space-y-3">
              {credits.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSelect(c)}
                  className="w-full text-left bg-white rounded-2xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-900">{c.supplierName}</p>
                      <p className="text-sm text-gray-500 mt-0.5">Jatuh tempo: {c.dueDate}</p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium mt-0.5 ${
                        c.status === 'LUNAS'
                          ? 'bg-green-100 text-green-700'
                          : c.status === 'OVERDUE'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {c.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-base font-bold text-red-600 mt-2">
                    Sisa: Rp {c.remainingDebt.toLocaleString('id-ID')}
                  </p>
                </button>
              ))}
            </div>
            {/* Desktop table */}
            <div className="hidden md:block">
              <SupplierCreditTable credits={credits} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
