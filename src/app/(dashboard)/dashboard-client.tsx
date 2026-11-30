'use client';

import WalletCard from '@/components/dashboard/wallet-card';
import CashflowChart from '@/components/dashboard/cashflow-chart';
import TransactionTable from '@/components/dashboard/transaction-table';
import Link from 'next/link';
import { formatRupiah } from '@/lib/utils';
import { PixelCoinIcon, PixelSnowflakeIcon } from '@/components/ui/pixel-icons';

interface Wallet {
  id: string;
  name: string;
  type: string;
  balance: number;
  icon?: string;
  color?: string;
}

interface ExpenseBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
}

interface DashboardClientProps {
  wallets: Wallet[];
  netWorth: number;
  transactions: Array<{
    id: string;
    amount: number;
    type: 'INCOME' | 'EXPENSE' | 'TRANSFER';
    description?: string;
    source: 'manual' | 'auto' | 'adjustment';
    transaction_date: string;
    wallets?: { name: string; color?: string };
    categories?: { name: string; icon?: string };
  }>;
  cashflow: {
    month: string;
    income: number;
    expense: number;
  };
  expenseBreakdown: ExpenseBreakdownItem[];
}

export default function DashboardClient({
  wallets,
  netWorth,
  transactions,
  cashflow,
  expenseBreakdown,
}: DashboardClientProps) {
  return (
    <>
      {/* Per-App Wallet Cards (Livin Mandiri, GoPay, DANA, Tunai) */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-base font-extrabold text-foreground flex items-center gap-2">
              <PixelSnowflakeIcon className="w-4 h-4 text-[#0EA5E9]" />
              Saldo Aplikasi Saya (Livin&apos;, GoPay, DANA &amp; Tunai)
            </h2>
            <p className="text-xs font-medium text-muted-foreground">
              Atur saldo awal manual per aplikasi; setelah itu notif otomatis menambah/mengurangi saldo
            </p>
          </div>
          <Link
            href="/wallets"
            className="text-xs font-extrabold text-[#0284C7] hover:underline shrink-0"
          >
            Kelola Semua Dompet →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {wallets.map((w) => (
            <WalletCard
              key={w.id}
              name={w.name}
              type={w.type}
              balance={w.balance}
              totalBalance={netWorth}
              color={w.color ?? undefined}
            />
          ))}
        </div>
      </div>

      {/* Analytics Row: Cashflow Chart + Top Expense Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3">
          <CashflowChart data={[cashflow]} />
        </div>

        <div className="lg:col-span-2 bg-card pixel-box rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-extrabold text-foreground">Pengeluaran Teratas</h3>
              <p className="text-xs font-medium text-muted-foreground mt-0.5">
                Kategori bulan ini
              </p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-[#FEF3C7] border-2 border-[#F59E0B] flex items-center justify-center text-[#F59E0B]">
              <PixelCoinIcon className="w-5 h-5" />
            </div>
          </div>

          {expenseBreakdown.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center rounded-lg bg-[#F0F9FF] border-2 border-dashed border-[#7DD3FC] p-6">
              <p className="text-sm font-bold text-foreground">Belum ada pengeluaran ❄</p>
              <p className="text-xs text-muted-foreground mt-1">
                Ringkasan kategori tampil saat ada pengeluaran tercatat.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5 flex-1">
              {expenseBreakdown.slice(0, 5).map((item, idx) => {
                const barColor =
                  idx === 0 ? '#0EA5E9' : idx === 1 ? '#10B981' : idx === 2 ? '#F59E0B' : '#F43F5E';
                return (
                  <div key={item.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-foreground truncate pr-2">
                        {item.category}
                      </span>
                      <span className="text-xs font-bold text-[#0369A1] tabular-nums shrink-0">
                        {formatRupiah(item.amount)} ({item.percentage}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-sm bg-[#E0F2FE] border border-[#7DD3FC] overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-[1px] transition-all duration-500"
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: barColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base font-extrabold text-foreground">10 Transaksi Terakhir</h2>
            <p className="text-xs font-medium text-muted-foreground">
              Riwayat otomatis (webhook) &amp; manual terbaru
            </p>
          </div>
          <Link
            href="/transactions"
            className="text-xs font-extrabold text-[#0284C7] hover:underline"
          >
            Lihat Semua →
          </Link>
        </div>
        <TransactionTable transactions={transactions} />
      </div>
    </>
  );
}
