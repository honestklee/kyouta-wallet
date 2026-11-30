'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { formatRupiah } from '@/lib/utils';
import { PixelChartIcon } from '@/components/ui/pixel-icons';

interface CashflowChartProps {
  data: Array<{
    month: string;
    income: number;
    expense: number;
  }>;
}

export default function CashflowChart({ data }: CashflowChartProps) {
  const hasValues = data.some((d) => d.income > 0 || d.expense > 0);

  return (
    <div className="bg-card pixel-box rounded-xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-extrabold text-foreground">Arus Kas Bulan Ini</h3>
          <p className="text-xs font-medium text-muted-foreground mt-0.5">
            Pemasukan vs Pengeluaran (otomatis &amp; manual)
          </p>
        </div>
        <div className="w-9 h-9 rounded-lg bg-[#E0F2FE] border-2 border-[#0284C7] flex items-center justify-center text-[#0284C7]">
          <PixelChartIcon className="w-5 h-5" />
        </div>
      </div>

      {!data || data.length === 0 || !hasValues ? (
        <div className="flex-1 min-h-60 flex flex-col items-center justify-center text-center rounded-lg bg-[#F0F9FF] border-2 border-dashed border-[#7DD3FC] p-6">
          <p className="text-sm font-bold text-foreground">Belum ada arus kas bulan ini ❄</p>
          <p className="text-xs text-muted-foreground mt-1">
            Atur saldo awal lalu catat transaksi atau tunggu notifikasi masuk.
          </p>
        </div>
      ) : (
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={12} barSize={44}>
              <CartesianGrid strokeDasharray="4 4" stroke="#BAE6FD" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#4B7499"
                fontSize={12}
                fontWeight={700}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#4B7499"
                fontSize={12}
                fontWeight={700}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v: number) =>
                  v >= 1000000 ? `${(v / 1000000).toFixed(1)}jt` : `${Math.round(v / 1000)}rb`
                }
              />
              <Tooltip
                cursor={{ fill: '#E0F2FE', opacity: 0.6 }}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #0284C7',
                  borderRadius: '8px',
                  boxShadow: '3px 3px 0px #7DD3FC',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
                formatter={(value) => formatRupiah(Number(value ?? 0))}
              />
              <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 700, paddingTop: '8px' }} />
              <Bar dataKey="income" name="Pemasukan (+)" fill="#10B981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" name="Pengeluaran (-)" fill="#F43F5E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
