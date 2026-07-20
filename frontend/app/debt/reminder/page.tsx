'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DebtReminder, debtMockService } from '@/services/mock/debt';
import DebtReminderCard from '@/components/debt/DebtReminderCard';
import DebtReminderTable from '@/components/debt/DebtReminderTable';

type FilterType = 'ALL' | 'H7' | 'H3' | 'H1' | 'HARI_H' | 'OVERDUE';

export default function DebtReminderPage() {
  const router = useRouter();
  const [reminders, setReminders] = useState<DebtReminder[]>([]);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    debtMockService.getReminders().then((data) => {
      setReminders(data);
      setLoading(false);
    });
  }, []);

  const filtered = filter === 'ALL' ? reminders : reminders.filter(r => r.type === filter);
  const FILTERS: FilterType[] = ['ALL', 'H7', 'H3', 'H1', 'HARI_H', 'OVERDUE'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-900">🔔 Reminder Tagihan</h1>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold transition flex-shrink-0 ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f === 'ALL' ? 'Semua' : f.replace('_', ' ')}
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
            <div className="md:hidden space-y-3">
              {filtered.length === 0 ? (
                <p className="text-center text-gray-400 py-10 text-sm">Tidak ada tagihan yang mendekati jatuh tempo.</p>
              ) : (
                filtered.map((r) => <DebtReminderCard key={r.id} reminder={r} />)
              )}
            </div>
            <div className="hidden md:block">
              <DebtReminderTable reminders={filtered} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
