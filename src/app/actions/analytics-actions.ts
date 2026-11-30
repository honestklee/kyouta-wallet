'use server';

import { getNetWorth, getMonthlyCashflow, getExpenseBreakdown } from '@/modules/analytics/analytics-service';

export async function fetchNetWorth() {
  return await getNetWorth();
}

export async function fetchMonthlyCashflow(year?: number, month?: number) {
  return await getMonthlyCashflow(year, month);
}

export async function fetchExpenseBreakdown(year?: number, month?: number) {
  return await getExpenseBreakdown(year, month);
}
