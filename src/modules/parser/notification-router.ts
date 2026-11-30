import { ParsedTransaction, RawNotification } from './types';
import { parseLivinMandiri } from './livin-mandiri';
import { parseDANA } from './dana';
import { parseGoPay } from './gopay';

/**
 * Route notifikasi ke parser yang sesuai berdasarkan app_name.
 */
export function parseNotification(notification: RawNotification): ParsedTransaction | null {
  const appName = notification.app_name.trim().toLowerCase();

  // Livin' by Mandiri
  if (appName.includes('livin') || appName.includes('mandiri')) {
    return parseLivinMandiri(notification);
  }

  // DANA
  if (appName.includes('dana')) {
    return parseDANA(notification);
  }

  // GoPay / Gojek
  if (appName.includes('gopay') || appName.includes('gojek')) {
    return parseGoPay(notification);
  }

  return null;
}
