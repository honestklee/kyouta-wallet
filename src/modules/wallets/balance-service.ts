import { supabaseAdmin } from '@/lib/supabase/server';

export interface AdjustBalanceResult {
  success: boolean;
  transaction_id?: string;
  old_balance?: number;
  new_balance?: number;
  difference?: number;
  type?: string;
  error?: string;
  message?: string;
}

export async function adjustBalance(
  walletName: string,
  newBalance: number,
  description = 'Penyesuaian saldo manual'
): Promise<AdjustBalanceResult> {
  const { data, error } = await supabaseAdmin.rpc('adjust_balance', {
    p_wallet_name: walletName,
    p_new_balance: newBalance,
    p_description: description,
  });

  if (error) throw error;
  return data as AdjustBalanceResult;
}
