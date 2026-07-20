'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ConsignmentItem, supplierMockService } from '@/services/mock/supplier';
import SupplierConsignmentTable from '@/components/supplier/SupplierConsignmentTable';
import SupplierConsignmentDetail from '@/components/supplier/SupplierConsignmentDetail';

export default function SupplierConsignmentPage() {
  const router = useRouter();
  const [items, setItems] = useState<ConsignmentItem[]>([]);
  const [selected, setSelected] = useState<ConsignmentItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supplierMockService.getConsignmentItems().then((data) => {
      setItems(data);
      setLoading(false);
    });
  }, []);

  const totalOwed = items.reduce((s, i) => s + i.amountOwed, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">📦 Konsinyasi</h1>
          {!loading && (
            <p className="text-xs text-gray-500 mt-0.5">
              Total tagihan: <span className="font-semibold text-red-600">Rp {totalOwed.toLocaleString('id-ID')}</span>
            </p>
          )}
        </div>
      </div>

      <div className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {selected ? (
              <>
                <button
                  onClick={() => setSelected(null)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  ← Kembali ke daftar
                </button>
                <SupplierConsignmentDetail item={selected} />
              </>
            ) : (
              <div onClick={(e) => {
                const row = (e.target as HTMLElement).closest('[data-id]');
                if (row) {
                  const id = row.getAttribute('data-id');
                  const found = items.find((i) => i.id === id);
                  if (found) setSelected(found);
                }
              }}>
                <SupplierConsignmentTable items={items} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
