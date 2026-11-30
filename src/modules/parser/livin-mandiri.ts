import { ParsedTransaction, RawNotification } from './types';

/**
 * Parser untuk notifikasi Livin' by Mandiri.
 * Contoh format:
 * - "Transaksi BERHASIL. Transfer Ke 1234567890 Rp100.000,00 dari rek 0987654321"
 * - "Transaksi BERHASIL. Pembayaran PLN Rp250.000,00"
 * - "Transaksi BERHASIL. Terima Transfer Rp500.000,00 dari 1234567890"
 */
export function parseLivinMandiri(notification: RawNotification): ParsedTransaction | null {
  const text = `${notification.title} ${notification.body}`;

  // Extract amount: Rp100.000,00 or Rp 100.000 or Rp1.000.000
  const amountMatch = text.match(/Rp\.?\s*([\d.,]+)/i);
  if (!amountMatch) return null;

  const amount = parseRupiahAmount(amountMatch[1]);
  if (amount <= 0) return null;

  // Transfer keluar
  const transferOutMatch = text.match(/Transfer\s+Ke\s+([\w\s]+?)\s+Rp/i);
  if (transferOutMatch) {
    return {
      wallet_name: 'Livin Mandiri',
      amount,
      type: 'EXPENSE',
      description: `Transfer ke ${transferOutMatch[1].trim()}`,
      category_name: 'Transfer',
    };
  }

  // Transfer masuk
  const transferInMatch = text.match(
    /(?:Terima\s+Transfer|menerima\s+transfer).*?Rp\.?\s*[\d.,]+.*?dari\s+(.+)/i
  );
  if (transferInMatch) {
    return {
      wallet_name: 'Livin Mandiri',
      amount,
      type: 'INCOME',
      description: `Terima transfer dari ${transferInMatch[1].trim()}`,
      category_name: 'Lainnya (Masuk)',
    };
  }

  // Pembayaran (expense)
  const paymentMatch = text.match(/Pembayaran\s+(.+?)\s+Rp/i);
  if (paymentMatch) {
    return {
      wallet_name: 'Livin Mandiri',
      amount,
      type: 'EXPENSE',
      description: `Pembayaran ${paymentMatch[1].trim()}`,
      category_name: 'Tagihan & Utilitas',
    };
  }

  // Pembelian (expense)
  const purchaseMatch = text.match(/Pembelian\s+(.+?)\s+Rp/i);
  if (purchaseMatch) {
    return {
      wallet_name: 'Livin Mandiri',
      amount,
      type: 'EXPENSE',
      description: `Pembelian ${purchaseMatch[1].trim()}`,
      category_name: 'Belanja',
    };
  }

  // Top-up e-wallet (expense from bank perspective)
  const topupMatch = text.match(/(?:Top\s?Up|Topup)\s+(.+?)\s+Rp/i);
  if (topupMatch) {
    return {
      wallet_name: 'Livin Mandiri',
      amount,
      type: 'EXPENSE',
      description: `Top Up ${topupMatch[1].trim()}`,
      category_name: 'Transfer',
    };
  }

  // Generic: if contains "berhasil" but no specific pattern matched
  if (/berhasil/i.test(text)) {
    return {
      wallet_name: 'Livin Mandiri',
      amount,
      type: 'EXPENSE',
      description: notification.body.substring(0, 100),
      category_name: 'Lainnya (Keluar)',
    };
  }

  return null;
}

function parseRupiahAmount(raw: string): number {
  // "100.000,00" -> 100000, "1.000.000" -> 1000000
  const cleaned = raw.replace(/\./g, '').replace(',', '.');
  const num = parseFloat(cleaned);
  return Math.round(isNaN(num) ? 0 : num);
}
