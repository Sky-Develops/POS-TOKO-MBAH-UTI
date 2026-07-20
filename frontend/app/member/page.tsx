'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Member, memberMockService } from '@/services/mock/member';
import MemberCard from '@/components/member/MemberCard';
import MemberTable from '@/components/member/MemberTable';
import MemberSearchBar from '@/components/member/MemberSearchBar';

type ViewMode = 'card' | 'table';

export default function MemberListPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [search, setSearch] = useState('');
  const [view, setView] = useState<ViewMode>('card');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    
    const fetch = async () => {
      const data = search 
        ? await memberMockService.searchMembers(search)
        : await memberMockService.getMembers();
        
      if (active) {
        setMembers(data);
        setLoading(false);
      }
    };
    
    // Add a small debounce for search
    const timer = setTimeout(fetch, search ? 300 : 0);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">👥 Member</h1>
          <Link
            href="/member/create"
            className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition active:scale-95"
          >
            + Tambah
          </Link>
        </div>
        
        <MemberSearchBar value={search} onChange={setSearch} />
        
        <div className="flex gap-2 mt-4">
          {(['card', 'table'] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                view === v ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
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
        ) : members.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg font-medium mb-1">Pencarian tidak ditemukan</p>
            <p className="text-sm">Coba kata kunci lain atau tambah member baru.</p>
          </div>
        ) : view === 'card' ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        ) : (
          <div className="hidden md:block">
             <MemberTable members={members} />
          </div>
        )}
        {view === 'table' && members.length > 0 && (
           <div className="md:hidden text-center text-sm text-gray-500 mt-10">
             Tampilan tabel kurang optimal di mobile. Gunakan tampilan Card.
           </div>
        )}
      </div>
    </div>
  );
}
