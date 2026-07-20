'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Supplier, supplierMockService } from '@/services/mock/supplier';
import SupplierCard from '@/components/supplier/SupplierCard';
import SupplierTable from '@/components/supplier/SupplierTable';

type ViewMode = 'card' | 'table';

function LoadingState() {
  return (
    <div className="flex justify-center items-center py-20">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-20 text-gray-400">
      <p className="text-lg mb-1">Belum ada supplier</p>
      <p className="text-sm">Tambahkan supplier pertama Anda.</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
      {message}
    </div>
  );
}

export default function SupplierListPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [filtered, setFiltered] = useState<Supplier[]>([]);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<ViewMode>('card');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supplierMockService
      .getSuppliers()
      .then((data) => {
        setSuppliers(data);
        setFiltered(data);
      })
      .catch(() => setError('Gagal memuat data supplier.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      suppliers.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.company.toLowerCase().includes(q) ||
          s.phone.includes(q),
      ),
    );
  }, [search, suppliers]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-gray-900">Supplier</h1>
          <Link
            href="/supplier/create"
            className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition"
          >
            + Tambah
          </Link>
        </div>
        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama, perusahaan, atau telepon..."
          className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {/* View toggle */}
        <div className="flex gap-2 mt-3">
          {(['card', 'table'] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                view === v ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {v === 'card' ? '🃏 Kartu' : '📋 Tabel'}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-4">
        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} />
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : view === 'card' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <SupplierCard key={s.id} supplier={s} />
            ))}
          </div>
        ) : (
          <SupplierTable suppliers={filtered} />
        )}
      </div>

      {/* Quick nav footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around text-xs py-2">
        {[
          { href: '/supplier/reminder', label: '🔔 Tagihan' },
          { href: '/supplier/consignment', label: '📦 Konsinyasi' },
          { href: '/supplier/credit', label: '💰 Kredit' },
        ].map((nav) => (
          <Link key={nav.href} href={nav.href} className="flex flex-col items-center text-gray-500 hover:text-blue-600">
            <span>{nav.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
