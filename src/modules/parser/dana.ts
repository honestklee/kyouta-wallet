import { ParsedTransaction, RawNotification } from './types';

/**
 * Parser untuk notifikasi DANA.
 * Contoh format:
 * - "Kamu menerima Rp50.000 dari JOHN DOE"
 * - "Pembayaran Rp25.000 ke MERCHANT berhasil"
 * - "Transfer Rp100.000 ke 081234567890 berhasil"
 * - "Top Up DANA Rp200.000 Berhasil"
 */
export function parseDANA(notification: RawNotification): ParsedTransaction | null {
  const text = `${notification.title} ${notification.body}`;

  // Extract amount
  const amountMatch = text.match(/Rp\.?\s*([\d.,]+)/i);
  if (!amountMatch) return null;

  const amount = parseRupiahAmount(amountMatch[1]);
  if (amount <= 0) return null;

  // Menerima (income)
  const receiveMatch = text.match(/menerima.*?Rp\.?\s*[\d.,]+.*?dari\s+(.+)/i);
  if (receiveMatch) {
    return {
      wallet_name: 'DANA',
      amount,
      type: 'INCOME',
      description: `Menerima dari ${receiveMatch[1].trim()}`,
      category_name: 'Lainnya (Masuk)',
    };
  }

  // Top Up (income from DANA perspective)
  const topupMatch = text.match(/Top\s?Up.*?DANA.*?Rp\.?\s*[\d.,]+.*?[Bb]erhasil/i);
  if (topupMatch) {
    return {
      wallet_name: 'DANA',
      amount,
      type: 'INCOME',
      description: 'Top Up DANA',
      category_name: 'Lainnya (Masuk)',
    };
  }

  // Transfer keluar
  const transferMatch = text.match(/Transfer.*?Rp\.?\s*[\d.,]+.*?ke\s+(.+?)\s+berhasil/i);
  if (transferMatch) {
    return {
      wallet_name: 'DANA',
      amount,
      type: 'EXPENSE',
      description: `Transfer ke ${transferMatch[1].trim()}`,
      category_name: 'Transfer',
    };
  }

  // Pembayaran (expense)
  const paymentMatch = text.match(/Pembayaran.*?Rp\.?\s*[\d.,]+.*?ke\s+(.+?)\s+berhasil/i);
  if (paymentMatch) {
    return {
      wallet_name: 'DANA',
      amount,
      type: 'EXPENSE',
      description: `Pembayaran ke ${paymentMatch[1].trim()}`,
      category_name: 'Belanja',
    };
  }

  // Generic payment
  if (/berhasil/i.test(text) && /Rp/i.test(text)) {
    // Determine direction
    const isIncome = /menerima|masuk|diterima|top.?up/i.test(text);
    return {
      wallet_name: 'DANA',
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
