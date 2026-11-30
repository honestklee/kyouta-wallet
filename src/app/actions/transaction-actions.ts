'use server';

import { recordTransaction, getTransactions, getRecentTransactions } from '@/modules/transactions/transaction-service';
import type { RecordTransactionParams } from '@/modules/transactions/transaction-service';
import { revalidatePath } from 'next/cache';

export async function fetchRecentTransactions(limit = 10) {
  return await getRecentTransactions(limit);
}

export async function fetchTransactions(options?: {
  limit?: number;
  offset?: number;
  walletId?: string;
  type?: string;
  startDate?: string;
  endDate?: string;
}) {
  return await getTransactions(options);
}

export async function createTransaction(params: RecordTransactionParams) {
  const result = await recordTransaction(params);
  revalidatePath('/');
  revalidatePath('/transactions');
  revalidatePath('/wallets');
  return result;
}
