'use client';

import { formatRupiah, formatDate, cn } from '@/lib/utils';
import {
  PixelArrowDownIcon,
  PixelArrowUpIcon,
  PixelSwapIcon,
  PixelBoltIcon,
  PixelPencilIcon,
  PixelWrenchIcon,
} from '@/components/ui/pixel-icons';

interface Transaction {
  id: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE' | 'TRANSFER';
  description?: string;
  source: 'manual' | 'auto' | 'adjustment';
  transaction_date: string;
  wallets?: { name: string; color?: string };
  categories?: { name: string; icon?: string };
}

interface TransactionTableProps {
  transactions: Transaction[];
  title?: string;
  emptyMessage?: string;
}

function getTypeIcon(type: string) {
  switch (type) {
    case 'INCOME':
      return PixelArrowDownIcon;
    case 'EXPENSE':
      return PixelArrowUpIcon;
    case 'TRANSFER':
      return PixelSwapIcon;
    default:
      return PixelArrowUpIcon;
  }
}

function getSourceBadge(source: string) {
  switch (source) {
    case 'auto':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#E0F2FE] text-[#0284C7] border border-[#0284C7]">
          <PixelBoltIcon className="w-3 h-3 text-[#0EA5E9]" />
          Otomatis
        </span>
      );
    case 'adjustment':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]">
          <PixelWrenchIcon className="w-3 h-3 text-[#F59E0B]" />
          Saldo Awal / Edit
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#F1F5F9] text-[#334155] border border-[#94A3B8]">
          <PixelPencilIcon className="w-3 h-3" />
          Manual
        </span>
      );
  }
}

export default function TransactionTable({
  transactions,
  title,
  emptyMessage = 'Belum ada transaksi tercatat',
}: TransactionTableProps) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-card pixel-box rounded-xl p-6">
        {title && <h3 className="text-base font-extrabold text-foreground mb-4">{title}</h3>}
        <div className="py-10 text-center rounded-lg bg-[#F0F9FF] border-2 border-dashed border-[#7DD3FC]">
          <p className="text-sm font-bold text-foreground">{emptyMessage}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Notifikasi Livin&apos;, GoPay &amp; DANA akan otomatis tercatat di sini.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card pixel-box rounded-xl overflow-hidden">
      {title && (
        <div className="px-6 py-4 border-b-2 border-[#BAE6FD] bg-[#F0F9FF] flex items-center justify-between">
          <h3 className="text-base font-extrabold text-foreground">{title}</h3>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-white border border-[#7DD3FC] text-[#0284C7]">
            {transactions.length} item
          </span>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-[#BAE6FD] bg-[#F8FCFF]">
              <th className="text-left text-[11px] font-extrabold uppercase tracking-wider text-[#0369A1] py-3 px-6">
                Transaksi
              </th>
              <th className="text-left text-[11px] font-extrabold uppercase tracking-wider text-[#0369A1] py-3 px-4 hidden sm:table-cell">
                Aplikasi / Dompet
              </th>
              <th className="text-left text-[11px] font-extrabold uppercase tracking-wider text-[#0369A1] py-3 px-4 hidden md:table-cell">
                Sumber
              </th>
              <th className="text-left text-[11px] font-extrabold uppercase tracking-wider text-[#0369A1] py-3 px-4 hidden lg:table-cell">
                Tanggal
              </th>
              <th className="text-right text-[11px] font-extrabold uppercase tracking-wider text-[#0369A1] py-3 px-6">
                Nominal
              </th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-[#E0F2FE]">
            {transactions.map((tx) => {
              const Icon = getTypeIcon(tx.type);
              return (
                <tr key={tx.id} className="hover:bg-[#F0F9FF]/70 transition-colors">
                  <td className="py-3.5 px-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-9 h-9 rounded-lg border-2 flex items-center justify-center shrink-0',
                          tx.type === 'INCOME'
                            ? 'bg-emerald-50 border-[#10B981] text-[#10B981]'
                            : tx.type === 'EXPENSE'
                            ? 'bg-rose-50 border-[#F43F5E] text-[#F43F5E]'
                            : 'bg-sky-50 border-[#0EA5E9] text-[#0EA5E9]'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground truncate max-w-[200px] sm:max-w-xs">
                          {tx.description ?? 'Tanpa deskripsi'}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                          <span className="text-xs font-medium text-muted-foreground">
                            {tx.categories?.name ?? tx.type}
                          </span>
                          <span className="text-muted-foreground/50 sm:hidden">•</span>
                          <span className="text-xs font-bold text-[#0284C7] sm:hidden">
                            {tx.wallets?.name ?? '-'}
                          </span>
                          <span className="md:hidden ml-0.5">{getSourceBadge(tx.source)}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 hidden sm:table-cell">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-[#E0F2FE] text-[#0369A1] border border-[#7DD3FC]">
                      {tx.wallets?.name ?? '-'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 hidden md:table-cell">{getSourceBadge(tx.source)}</td>
                  <td className="py-3.5 px-4 hidden lg:table-cell">
                    <span className="text-xs font-medium text-muted-foreground tabular-nums">
                      {formatDate(tx.transaction_date)}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right whitespace-nowrap">
                    <span
                      className={cn(
                        'text-sm font-extrabold tabular-nums',
                        tx.type === 'INCOME'
                          ? 'text-[#10B981]'
                          : tx.type === 'EXPENSE'
                          ? 'text-[#F43F5E]'
                          : 'text-[#0EA5E9]'
                      )}
                    >
                      {tx.type === 'INCOME' ? '+' : tx.type === 'EXPENSE' ? '-' : ''}
                      {formatRupiah(tx.amount)}
                    </span>
                    <p className="text-[11px] text-muted-foreground lg:hidden mt-0.5">
                      {formatDate(tx.transaction_date)}
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
