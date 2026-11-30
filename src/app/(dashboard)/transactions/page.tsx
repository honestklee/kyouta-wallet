import { Suspense } from 'react';
import { connection } from 'next/server';
import { isSupabaseAdminConfigured, supabaseAdmin } from '@/lib/supabase/server';
import TransactionsClient from './transactions-client';

const FALLBACK_WALLETS = [
  { id: 'w-livin', name: 'Livin Mandiri' },
  { id: 'w-gopay', name: 'GoPay' },
  { id: 'w-dana', name: 'DANA' },
  { id: 'w-tunai', name: 'Tunai' },
];

async function TransactionsContent() {
  await connection();

  if (!isSupabaseAdminConfigured()) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#78350F] text-xs sm:text-sm font-bold">
          ⚠ Environment Variables Supabase belum diisi di Vercel.
        </div>
        <TransactionsClient initialTransactions={[]} wallets={FALLBACK_WALLETS} categories={[]} />
      </div>
    );
  }

  try {
    const { data: transactions, error } = await supabaseAdmin
      .from('transactions')
      .select('*, wallets!wallet_id(name, icon, color), categories(name, icon)')
      .order('transaction_date', { ascending: false })
      .limit(50);

    if (error) throw error;

    const { data: wallets } = await supabaseAdmin
      .from('wallets')
      .select('id, name')
      .order('name');

    const { data: categories } = await supabaseAdmin
      .from('categories')
      .select('id, name, type')
      .order('name');

    return (
      <TransactionsClient
        initialTransactions={transactions ?? []}
        wallets={wallets && wallets.length > 0 ? wallets : FALLBACK_WALLETS}
        categories={categories ?? []}
      />
    );
  } catch (err) {
    return (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-[#FEF3C7] border-2 border-[#F59E0B] text-[#78350F] text-xs sm:text-sm font-bold">
          ⚠ Gagal memuat transaksi dari Supabase: {err instanceof Error ? err.message : 'Periksa migrasi SQL'}
        </div>
        <TransactionsClient initialTransactions={[]} wallets={FALLBACK_WALLETS} categories={[]} />
      </div>
    );
  }
}

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground">Transaksi</h1>
        <p className="text-sm font-medium text-muted-foreground">Catat dan lihat riwayat transaksi</p>
      </div>
      <Suspense fallback={<div className="text-sm font-bold text-[#0284C7]">Memuat transaksi... ❄</div>}>
        <TransactionsContent />
      </Suspense>
    </div>
  );
}
