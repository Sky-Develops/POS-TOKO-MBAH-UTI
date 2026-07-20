'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SupplierReminder, supplierMockService } from '@/services/mock/supplier';
import SupplierReminderCard from '@/components/supplier/SupplierReminderCard';
import SupplierReminderTable from '@/components/supplier/SupplierReminderTable';

type FilterType = 'ALL' | 'H7' | 'H3' | 'H1' | 'OVERDUE';

export default function SupplierReminderPage() {
  const router = useRouter();
  const [reminders, setReminders] = useState<SupplierReminder[]>([]);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supplierMockService.getReminders().then((data) => {
      setReminders(data);
      setLoading(false);
    });
  }, []);

  const filtered =
    filter === 'ALL' ? reminders : reminders.filter((r) => r.reminderType === filter);

  const FILTERS: FilterType[] = ['ALL', 'H7', 'H3', 'H1', 'OVERDUE'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">🔔 Reminder Tagihan</h1>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium transition flex-shrink-0 ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {f === 'ALL' ? 'Semua' : f}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Card view for mobile */}
            <div className="md:hidden space-y-3">
              {filtered.length === 0 ? (
                <p className="text-center text-gray-400 py-10 text-sm">Tidak ada tagihan.</p>
              ) : (
                filtered.map((r) => <SupplierReminderCard key={r.id} reminder={r} />)
              )}
            </div>
            {/* Table view for desktop */}
            <div className="hidden md:block">
              <SupplierReminderTable reminders={filtered} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
