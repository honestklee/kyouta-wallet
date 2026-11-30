import { ParsedTransaction, RawNotification } from './types';

/**
 * Parser untuk notifikasi GoPay.
 * Contoh format:
 * - "Pembayaran GoPay Rp15.000 di MERCHANT berhasil"
 * - "Kamu menerima Rp100.000 dari USER"
 * - "Top Up GoPay Rp50.000 Berhasil"
 * - "Transfer GoPay Rp25.000 ke 081234567890 berhasil"
 */
export function parseGoPay(notification: RawNotification): ParsedTransaction | null {
  const text = `${notification.title} ${notification.body}`;

  // Extract amount
  const amountMatch = text.match(/Rp\.?\s*([\d.,]+)/i);
  if (!amountMatch) return null;

  const amount = parseRupiahAmount(amountMatch[1]);
  if (amount <= 0) return null;

  // Top Up GoPay (income)
  const topupMatch = text.match(/Top\s?Up.*?GoPay.*?Rp\.?\s*[\d.,]+.*?[Bb]erhasil/i);
  if (topupMatch) {
    return {
      wallet_name: 'GoPay',
      amount,
      type: 'INCOME',
      description: 'Top Up GoPay',
      category_name: 'Lainnya (Masuk)',
    };
  }

  // Menerima (income)
  const receiveMatch = text.match(/menerima.*?Rp\.?\s*[\d.,]+.*?dari\s+(.+)/i);
  if (receiveMatch) {
    return {
      wallet_name: 'GoPay',
      amount,
      type: 'INCOME',
      description: `Menerima dari ${receiveMatch[1].trim()}`,
      category_name: 'Lainnya (Masuk)',
    };
  }

  // Pembayaran di merchant
  const paymentMatch = text.match(/Pembayaran.*?GoPay.*?Rp\.?\s*[\d.,]+.*?di\s+(.+?)\s+berhasil/i);
  if (paymentMatch) {
    return {
      wallet_name: 'GoPay',
      amount,
      type: 'EXPENSE',
      description: `Pembayaran di ${paymentMatch[1].trim()}`,
      category_name: 'Belanja',
    };
  }

  // Transfer keluar
  const transferMatch = text.match(/Transfer.*?GoPay.*?Rp\.?\s*[\d.,]+.*?ke\s+(.+?)\s+berhasil/i);
  if (transferMatch) {
    return {
      wallet_name: 'GoPay',
      amount,
      type: 'EXPENSE',
      description: `Transfer ke ${transferMatch[1].trim()}`,
      category_name: 'Transfer',
    };
  }

  // GoFood / GoRide / other Gojek services
  const goServiceMatch = text.match(/(Go(?:Food|Ride|Car|Send|Mart|Bills)).*?Rp\.?\s*[\d.,]+/i);
  if (goServiceMatch) {
    return {
      wallet_name: 'GoPay',
      amount,
      type: 'EXPENSE',
      description: `${goServiceMatch[1]} payment`,
      category_name: goServiceMatch[1].toLowerCase() === 'gofood' ? 'Makanan & Minuman' : 'Transportasi',
    };
  }

  // Generic GoPay transaction
  if (/berhasil/i.test(text) && /Rp/i.test(text)) {
    const isIncome = /menerima|masuk|diterima|top.?up/i.test(text);
    return {
      wallet_name: 'GoPay',
      amount,
      type: isIncome ? 'INCOME' : 'EXPENSE',
      description: notification.body.substring(0, 100),
      category_name: isIncome ? 'Lainnya (Masuk)' : 'Lainnya (Keluar)',
    };
  }

  return null;
}

function parseRupiahAmount(raw: string): number {
  const cleaned = raw.replace(/\./g, '').replace(',', '.');
  const num = parseFloat(cleaned);
  return Math.round(isNaN(num) ? 0 : num);
}
