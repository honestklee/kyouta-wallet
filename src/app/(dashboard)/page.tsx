import { Suspense } from 'react';
import Link from 'next/link';
import { connection } from 'next/server';
import { formatRupiah } from '@/lib/utils';
import DashboardClient from './dashboard-client';
import { isSupabaseAdminConfigured, supabaseAdmin } from '@/lib/supabase/server';
import {
  PixelSnowflakeIcon,
  PixelSnowPattern,
  PixelPlusIcon,
  PixelWrenchIcon,
  PixelArrowDownIcon,
  PixelArrowUpIcon,
  PixelBoltIcon,
} from '@/components/ui/pixel-icons';

const CORE_APPS = [
  { name: 'Livin Mandiri', type: 'bank', color: '#0284c7' },
  { name: 'GoPay', type: 'e-wallet', color: '#10b981' },
  { name: 'DANA', type: 'e-wallet', color: '#0ea5e9' },
  { name: 'Tunai', type: 'cash', color: '#f59e0b' },
];

async function getDashboardData() {
  await connection();

  const defaultWallets = CORE_APPS.map((core) => ({
    id: `virtual-${core.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: core.name,
    type: core.type,
    balance: 0,
    color: core.color,
  }));

  const now = new Date();
  const monthLabel = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(now);

  if (!isSupabaseAdminConfigured()) {
    return {
      wallets: defaultWallets,
      transactions: [],
      netWorth: 0,
      cashflow: { month: monthLabel, income: 0, expense: 0 },
      expenseBreakdown: [],
      setupWarning:
        'Environment Variables Supabase (NEXT_PUBLIC_SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY) belum diisi di Vercel.',
    };
  }

  try {
    const { data: rawWallets, error: walletsError } = await supabaseAdmin
      .from('wallets')
      .select('*')
      .order('name');

    if (walletsError) throw walletsError;

    const dbWallets = rawWallets ?? [];
    const mergedWallets = CORE_APPS.map((core) => {
      const found = dbWallets.find(
        (w: { name: string }) => w.name.toLowerCase() === core.name.toLowerCase()
      );
      return (
        found ?? {
          id: `virtual-${core.name.toLowerCase().replace(/\s+/g, '-')}`,
          name: core.name,
          type: core.type,
          balance: 0,
          color: core.color,
        }
      );
    });

    for (const w of dbWallets) {
      if (!CORE_APPS.some((c) => c.name.toLowerCase() === w.name.toLowerCase())) {
        mergedWallets.push(w);
      }
    }

    const { data: transactions } = await supabaseAdmin
      .from('transactions')
      .select('*, wallets!wallet_id(name, icon, color), categories(name, icon)')
      .order('transaction_date', { ascending: false })
      .limit(10);

    const netWorth = mergedWallets.reduce(
      (sum: number, w: { balance: number }) => sum + (w.balance ?? 0),
      0
    );

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).toISOString();

    const { data: monthlyTx } = await supabaseAdmin
      .from('transactions')
      .select('type, amount, categories(name)')
      .gte('transaction_date', startOfMonth)
      .lte('transaction_date', endOfMonth)
      .in('type', ['INCOME', 'EXPENSE']);

    let monthIncome = 0;
    let monthExpense = 0;
    const categoryMap = new Map<string, number>();

    for (const tx of monthlyTx ?? []) {
      if (tx.type === 'INCOME') {
        monthIncome += tx.amount;
      } else if (tx.type === 'EXPENSE') {
        monthExpense += tx.amount;
        const catName =
          (tx.categories as unknown as { name: string } | null)?.name ?? 'Lainnya';
        categoryMap.set(catName, (categoryMap.get(catName) ?? 0) + tx.amount);
      }
    }

    const expenseBreakdown = Array.from(categoryMap.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: monthExpense > 0 ? Math.round((amount / monthExpense) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);

    return {
      wallets: mergedWallets,
      transactions: transactions ?? [],
      netWorth,
      cashflow: { month: monthLabel, income: monthIncome, expense: monthExpense },
      expenseBreakdown,
      setupWarning: null,
    };
  } catch (err) {
    return {
      wallets: defaultWallets,
      transactions: [],
      netWorth: 0,
      cashflow: { month: monthLabel, income: 0, expense: 0 },
      expenseBreakdown: [],
      setupWarning:
        err instanceof Error
          ? `Gagal terhubung ke Supabase: ${err.message}`
          : 'Gagal terhubung ke Supabase. Pastikan migrasi 001_init.sql sudah dijalankan.',
    };
  }
}

async function DashboardContent() {
  const data = await getDashboardData();
  const netCashflow = data.cashflow.income - data.cashflow.expense;

  return (
    <>
      {data.setupWarning && (
        <div className="p-4 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#78350F] text-xs sm:text-sm font-bold shadow-[3px_3px_0px_0px_#FDE047]">
          <p className="font-extrabold">⚠ Supabase Belum Terhubung</p>
          <p className="mt-1 font-medium">{data.setupWarning}</p>
        </div>
      )}

      {/* Hero Net Worth & Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bright Pixel Snowflake Hero Card */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-xl pixel-snow-hero text-white p-6 sm:p-7">
          <div className="pointer-events-none absolute inset-0 text-white/25">
            <PixelSnowPattern />
          </div>
          <div className="pointer-events-none absolute right-5 bottom-4 text-white/30 animate-pixel-float">
            <PixelSnowflakeIcon className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>

          <div className="relative z-10 flex flex-col justify-between h-full gap-5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/20 border border-white/40 text-xs font-extrabold tracking-wide text-white">
                <PixelSnowflakeIcon className="w-3.5 h-3.5" />
                Total Saldo Semua Aplikasi
              </span>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 tabular-nums drop-shadow-xs">
                {formatRupiah(data.netWorth)}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-white/90 mt-1.5">
                Arus kas bersih {data.cashflow.month}:{' '}
                <span className="px-2 py-0.5 rounded-sm bg-white/20 font-extrabold">
                  {netCashflow >= 0 ? '+' : ''}
                  {formatRupiah(netCashflow)}
                </span>
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/transactions?new=1"
                className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FACC15] text-[#0F2942] text-xs sm:text-sm font-extrabold"
              >
                <PixelPlusIcon className="w-4 h-4" />
                Catat Transaksi
              </Link>
              <Link
                href="/wallets"
                className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#0284C7] text-xs sm:text-sm font-extrabold"
              >
                <PixelWrenchIcon className="w-4 h-4" />
                Atur Saldo Apps
              </Link>
            </div>
          </div>
        </div>

        {/* Monthly Income & Expense Stack */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="bg-card pixel-box rounded-xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border-2 border-[#10B981] flex items-center justify-center text-[#10B981]">
                  <PixelArrowDownIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Pemasukan (+)
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-[#10B981] border border-[#10B981]">
                <PixelBoltIcon className="w-3 h-3" /> Auto
              </span>
            </div>
            <p className="text-2xl font-extrabold text-[#10B981] mt-3 tabular-nums">
              +{formatRupiah(data.cashflow.income)}
            </p>
          </div>

          <div className="bg-card pixel-box rounded-xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-rose-50 border-2 border-[#F43F5E] flex items-center justify-center text-[#F43F5E]">
                  <PixelArrowUpIcon className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">
                  Pengeluaran (-)
                </span>
              </div>
              <Link
                href="/transactions"
                className="text-xs font-bold text-[#0284C7] hover:underline"
              >
                Detail →
              </Link>
            </div>
            <p className="text-2xl font-extrabold text-[#F43F5E] mt-3 tabular-nums">
              -{formatRupiah(data.cashflow.expense)}
            </p>
          </div>
        </div>
      </div>

      <DashboardClient
        wallets={data.wallets}
        netWorth={data.netWorth}
        transactions={data.transactions}
        cashflow={data.cashflow}
        expenseBreakdown={data.expenseBreakdown}
      />
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 h-48 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
        <div className="space-y-4">
          <div className="h-22 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
          <div className="h-22 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="h-36 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
        <div className="h-36 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
        <div className="h-36 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
        <div className="h-36 rounded-xl bg-[#BAE6FD]/60 border-2 border-[#7DD3FC]" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            Dashboard Keuangan
          </h1>
          <p className="text-sm font-medium text-muted-foreground">
            Pantau saldo Livin&apos;, GoPay, DANA &amp; Tunai secara otomatis
          </p>
        </div>
      </div>

      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
