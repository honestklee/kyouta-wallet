import { supabaseAdmin } from '@/lib/supabase/server';

export interface Transaction {
  id: string;
  wallet_id: string;
  target_wallet_id?: string;
  category_id?: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE' | 'TRANSFER';
  description?: string;
  raw_notification?: string;
  source: 'manual' | 'auto' | 'adjustment';
  transaction_date: string;
  created_at: string;
  // Joined
  wallets?: { name: string; icon?: string; color?: string };
  categories?: { name: string; icon?: string };
}

export interface RecordTransactionParams {
  wallet_name: string;
  target_wallet_name?: string;
  category_name?: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE' | 'TRANSFER';
  description?: string;
  raw_notification?: string;
  source?: 'manual' | 'auto' | 'adjustment';
  transaction_date?: string;
}

export async function recordTransaction(params: RecordTransactionParams) {
  const { data, error } = await supabaseAdmin.rpc('record_transaction', {
    p_wallet_name: params.wallet_name,
    p_target_wallet_name: params.target_wallet_name ?? null,
    p_category_name: params.category_name ?? null,
    p_amount: params.amount,
    p_type: params.type,
    p_description: params.description ?? null,
    p_raw_notification: params.raw_notification ?? null,
    p_source: params.source ?? 'manual',
    p_transaction_date: params.transaction_date ?? new Date().toISOString(),
  });

  if (error) throw error;
  return data;
}

export async function getTransactions(options?: {
  limit?: number;
  offset?: number;
  walletId?: string;
  type?: string;
  startDate?: string;
  endDate?: string;
}): Promise<Transaction[]> {
  let query = supabaseAdmin
    .from('transactions')
    .select('*, wallets!wallet_id(name, icon, color), categories(name, icon)')
    .order('transaction_date', { ascending: false });

  if (options?.walletId) query = query.eq('wallet_id', options.walletId);
  if (options?.type) query = query.eq('type', options.type);
  if (options?.startDate) query = query.gte('transaction_date', options.startDate);
  if (options?.endDate) query = query.lte('transaction_date', options.endDate);
  if (options?.limit) query = query.limit(options.limit);
  if (options?.offset) query = query.range(options.offset, options.offset + (options.limit ?? 10) - 1);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Transaction[];
}

export async function getRecentTransactions(limit = 10): Promise<Transaction[]> {
  return getTransactions({ limit });
}
