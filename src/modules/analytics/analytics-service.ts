import { supabaseAdmin } from '@/lib/supabase/server';

export interface CashflowData {
  month: string;
  income: number;
  expense: number;
}

export interface ExpenseBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
}

/**
 * Total saldo semua dompet (Net Worth)
 */
export async function getNetWorth(): Promise<number> {
  const { data, error } = await supabaseAdmin
    .from('wallets')
    .select('balance');

  if (error) throw error;
  return (data ?? []).reduce((sum, w) => sum + (w.balance ?? 0), 0);
}

/**
 * Arus kas bulanan (income vs expense) untuk bulan berjalan
 */
export async function getMonthlyCashflow(year?: number, month?: number): Promise<CashflowData> {
  const now = new Date();
  const y = year ?? now.getFullYear();
  const m = month ?? now.getMonth() + 1;

  const startDate = new Date(y, m - 1, 1).toISOString();
  const endDate = new Date(y, m, 0, 23, 59, 59).toISOString();

  const { data, error } = await supabaseAdmin
    .from('transactions')
    .select('type, amount')
    .gte('transaction_date', startDate)
    .lte('transaction_date', endDate)
    .in('type', ['INCOME', 'EXPENSE']);

  if (error) throw error;

  const result = { month: `${y}-${String(m).padStart(2, '0')}`, income: 0, expense: 0 };

  for (const tx of data ?? []) {
    if (tx.type === 'INCOME') result.income += tx.amount;
    else if (tx.type === 'EXPENSE') result.expense += tx.amount;
  }

  return result;
}

/**
 * Breakdown pengeluaran per kategori bulan berjalan
 */
export async function getExpenseBreakdown(year?: number, month?: number): Promise<ExpenseBreakdownItem[]> {
  const now = new Date();
  const y = year ?? now.getFullYear();
  const m = month ?? now.getMonth() + 1;

  const startDate = new Date(y, m - 1, 1).toISOString();
  const endDate = new Date(y, m, 0, 23, 59, 59).toISOString();

  const { data, error } = await supabaseAdmin
    .from('transactions')
    .select('amount, categories(name)')
    .eq('type', 'EXPENSE')
    .gte('transaction_date', startDate)
    .lte('transaction_date', endDate);

  if (error) throw error;

  const categoryMap = new Map<string, number>();
  let total = 0;

  for (const tx of data ?? []) {
    const catName = (tx.categories as unknown as { name: string })?.name ?? 'Tanpa Kategori';
    categoryMap.set(catName, (categoryMap.get(catName) ?? 0) + tx.amount);
    total += tx.amount;
  }

  return Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}
