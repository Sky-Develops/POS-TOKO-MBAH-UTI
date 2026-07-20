'use client';
import React from 'react';

interface Props {
  label?: string;
  onExport: () => void;
  loading?: boolean;
}

export default function ReportExportButton({ label = 'Export Excel', onExport, loading = false }: Props) {
  return (
    <button
      onClick={onExport}
      disabled={loading}
      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition disabled:opacity-50 active:scale-95"
    >
      <span>📊</span>
      {loading ? 'Mengekspor...' : label}
    </button>
  );
}
