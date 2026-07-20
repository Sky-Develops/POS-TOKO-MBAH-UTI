'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DebtCustomer, debtMockService, mockDebtPayments, mockDebts } from '@/services/mock/debt';
import DebtPaymentForm from '@/components/debt/DebtPaymentForm';

export default function DebtPaymentPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';

  const [debt, setDebt] = useState<DebtCustomer | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    debtMockService.getDebtById(id).then((data) => {
      setDebt(data ?? null);
      setLoading(false);
    });
  }, [id]);

  const handlePayment = async (data: { amount: number; method: 'CASH' | 'TRANSFER' | 'QRIS'; note: string }) => {
    if (!debt) return;
    
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 800));
    
    // Mock update state
    const newRemaining = debt.remainingDebt - data.amount;
    const newStatus = newRemaining === 0 ? 'LUNAS' : 'SEBAGIAN';
    
    // Update array mocks
    const idx = mockDebts.findIndex((d) => d.id === id);
    if (idx !== -1) {
      mockDebts[idx].remainingDebt = newRemaining;
      mockDebts[idx].status = newStatus;
    }
    
    mockDebtPayments.unshift({
      id: `dp-${Date.now()}`,
      debtId: id,
      amount: data.amount,
      date: new Date().toISOString().split('T')[0],
      method: data.method,
      note: data.note,
    });
    
    setProcessing(false);
    setSuccess(true);
    setTimeout(() => router.push(`/debt/detail?id=${id}`), 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Pembayaran Hutang</h1>
      </div>

      <div className="px-4 py-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : !debt ? (
          <p className="text-center text-gray-400 py-10">Data hutang tidak ditemukan.</p>
        ) : success ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center shadow-sm">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-3">✓</div>
             <p className="font-bold text-green-800 text-lg">Pembayaran Berhasil!</p>
             <p className="text-sm text-green-700 mt-1">Mengalihkan ke halaman detail...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-blue-600 rounded-2xl p-5 text-white shadow-sm">
              <p className="text-xs text-blue-200">Sisa Hutang</p>
              <p className="text-3xl font-bold mt-1">Rp {debt.remainingDebt.toLocaleString('id-ID')}</p>
              <p className="text-sm text-blue-100 mt-1">{debt.name}</p>
            </div>
            
            <DebtPaymentForm 
              remainingDebt={debt.remainingDebt} 
              onSubmit={handlePayment} 
              loading={processing}
            />
          </div>
        )}
      </div>
    </div>
  );
}
