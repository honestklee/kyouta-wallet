import { supabaseAdmin } from '@/lib/supabase/server';

export interface Wallet {
  id: string;
  name: string;
  type: 'bank' | 'e-wallet' | 'cash';
  balance: number;
  icon?: string;
  color?: string;
  updated_at: string;
}

export async function getWallets(): Promise<Wallet[]> {
  const { data, error } = await supabaseAdmin
    .from('wallets')
    .select('*')
    .order('name');

  if (error) throw error;
  return data ?? [];
}

export async function getWalletByName(name: string): Promise<Wallet | null> {
  const { data, error } = await supabaseAdmin
    .from('wallets')
    .select('*')
    .ilike('name', name)
    .single();

  if (error) return null;
  return data;
}

export async function createWallet(wallet: Pick<Wallet, 'name' | 'type' | 'balance' | 'icon' | 'color'>): Promise<Wallet> {
  const { data, error } = await supabaseAdmin
    .from('wallets')
    .insert(wallet)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateWallet(id: string, updates: Partial<Wallet>): Promise<Wallet> {
  const { data, error } = await supabaseAdmin
    .from('wallets')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteWallet(id: string): Promise<void> {
  const { error } = await supabaseAdmin
    .from('wallets')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
