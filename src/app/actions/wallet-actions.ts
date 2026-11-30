'use server';

import { getWallets, getWalletByName, createWallet } from '@/modules/wallets/wallet-service';
import { adjustBalance } from '@/modules/wallets/balance-service';
import { revalidatePath } from 'next/cache';

const DEFAULT_WALLETS = [
  { name: 'Livin Mandiri', type: 'bank' as const, balance: 0, icon: 'landmark', color: '#0284c7' },
  { name: 'GoPay', type: 'e-wallet' as const, balance: 0, icon: 'smartphone', color: '#10b981' },
  { name: 'DANA', type: 'e-wallet' as const, balance: 0, icon: 'smartphone', color: '#0ea5e9' },
  { name: 'Tunai', type: 'cash' as const, balance: 0, icon: 'wallet', color: '#f59e0b' },
];

export async function fetchWallets() {
  return await getWallets();
}

export async function ensureDefaultWallets() {
  const existing = await getWallets();
  const existingNames = new Set(existing.map((w) => w.name.toLowerCase()));

  for (const def of DEFAULT_WALLETS) {
    if (!existingNames.has(def.name.toLowerCase())) {
      await createWallet(def);
    }
  }

  return await getWallets();
}

export async function adjustWalletBalance(
  walletName: string,
  newBalance: number,
  description = 'Atur saldo awal / penyesuaian manual'
) {
  const existing = await getWalletByName(walletName);
  if (!existing) {
    const def = DEFAULT_WALLETS.find((w) => w.name.toLowerCase() === walletName.toLowerCase());
    await createWallet(
      def ?? { name: walletName, type: 'e-wallet', balance: 0, icon: 'smartphone', color: '#0ea5e9' }
    );
  }

  const result = await adjustBalance(walletName, newBalance, description);
  revalidatePath('/');
  revalidatePath('/wallets');
  revalidatePath('/transactions');
  return result;
}
