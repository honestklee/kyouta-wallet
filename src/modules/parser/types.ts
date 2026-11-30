export interface RawNotification {
  app_name: string;
  title: string;
  body: string;
}

export interface ParsedTransaction {
  wallet_name: string;
  target_wallet_name?: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE' | 'TRANSFER';
  description: string;
  category_name?: string;
}
