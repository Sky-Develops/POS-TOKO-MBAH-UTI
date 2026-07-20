'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { DebtCustomer, debtMockService } from '@/services/mock/debt';
import DebtCard from '@/components/debt/DebtCard';
import DebtTable from '@/components/debt/DebtTable';

type ViewMode = 'card' | 'table';
type FilterStatus = 'ALL' | 'BELUM_LUNAS' | 'SEBAGIAN' | 'OVERDUE' | 'LUNAS';

export default function DebtListPage() {
  const [debts, setDebts] = useState<DebtCustomer[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('ALL');
  const [view, setView] = useState<ViewMode>('card');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    
    const fetch = async () => {
      const data = search 
        ? await debtMockService.searchDebts(search)
        : await debtMockService.getDebts();
        
      if (active) {
        setDebts(data);
        setLoading(false);
      }
    };
    
    const timer = setTimeout(fetch, search ? 300 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  const filtered = filter === 'ALL' ? debts : debts.filter(d => d.status === filter);

  const totalOutstanding = debts
    .filter(d => d.status !== 'LUNAS')
    .reduce((sum, d) => sum + d.remainingDebt, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">📖 Hutang Pelanggan</h1>
            {!loading && (
              <p className="text-xs text-red-500 font-medium mt-0.5">
                Total Piutang: Rp {totalOutstanding.toLocaleString('id-ID')}
              </p>
            )}
          </div>
          <Link
            href="/debt/create"
            className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition active:scale-95 whitespace-nowrap ml-2"
          >
            + Catat
          </Link>
        </div>
        
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau nomor HP..."
            className="w-full border border-gray-200 bg-gray-50 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto mt-4 pb-1 scrollbar-hide">
          {(['ALL', 'BELUM_LUNAS', 'SEBAGIAN', 'OVERDUE', 'LUNAS'] as FilterStatus[]).map((f) => (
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
        
        <div className="flex gap-2 mt-3">
          {(['card', 'table'] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                view === v ? 'bg-blue-100 text-blue-700' : 'bg-gray-50 text-gray-500'
              }`}
            >
              {v === 'card' ? '🃏 Card' : '📋 Table'}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium mb-1">Tidak ada data</p>
            <p className="text-sm">Belum ada catatan hutang dengan filter ini.</p>
          </div>
        ) : view === 'card' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d) => (
              <DebtCard key={d.id} debt={d} />
            ))}
          </div>
        ) : (
          <div className="hidden md:block">
             <DebtTable debts={filtered} />
          </div>
        )}
      </div>

      {/* Quick nav footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around text-xs py-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {[
          { href: '/debt', label: 'Daftar' },
          { href: '/debt/reminder', label: '🔔 Reminder' },
        ].map((nav) => (
          <Link key={nav.href} href={nav.href} className="flex flex-col items-center text-gray-500 hover:text-blue-600 px-4 py-1">
            <span className="font-medium">{nav.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
