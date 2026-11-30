import { Suspense } from 'react';
import { connection } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import TransactionsClient from './transactions-client';

async function TransactionsContent() {
  await connection();
  const { data: transactions } = await supabaseAdmin
    .from('transactions')
    .select('*, wallets!wallet_id(name, icon, color), categories(name, icon)')
    .order('transaction_date', { ascending: false })
    .limit(50);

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
      wallets={wallets ?? []}
      categories={categories ?? []}
    />
  );
}

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Transaksi</h1>
        <p className="text-muted-foreground">Catat dan lihat riwayat transaksi</p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Memuat transaksi...</div>}>
        <TransactionsContent />
      </Suspense>
    </div>
  );
}
