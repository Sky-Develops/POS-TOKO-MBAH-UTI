'use client';
import React from 'react';
import { DailySales } from '@/services/mock/report';

interface Props { data: DailySales[]; }

export default function ReportChart({ data }: Props) {
  if (data.length === 0) return null;

  const maxIncome = Math.max(...data.map((d) => d.grossIncome));

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <h3 className="font-semibold text-gray-800 text-sm mb-4">Grafik Penghasilan (7 Hari)</h3>
      <div className="flex items-end gap-2 h-36">
        {data.map((d) => {
          const barHeight = maxIncome > 0 ? (d.grossIncome / maxIncome) * 100 : 0;
          return (
            <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-gray-100 rounded-t-md overflow-hidden flex flex-col justify-end" style={{ height: '112px' }}>
                <div
                  className="w-full bg-blue-500 rounded-t-md transition-all duration-700"
                  style={{ height: `${barHeight}%` }}
                  title={`Rp ${d.grossIncome.toLocaleString('id-ID')}`}
                />
              </div>
              <p className="text-[10px] text-gray-500 whitespace-nowrap">{d.date.slice(5)}</p>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-3 text-xs text-gray-500 border-t border-gray-50 pt-3">
        <span>Min: Rp {Math.min(...data.map((d) => d.grossIncome)).toLocaleString('id-ID')}</span>
        <span>Max: Rp {maxIncome.toLocaleString('id-ID')}</span>
      </div>
    </div>
  );
}
