export interface Account {
  id: string;
  name: string;
  type: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  name: string;
  category: string;
  amount: number;
  description: string;
}

export type CreateAccountBody = Omit<Account, 'id'>;
export type UpdateAccountBody = Omit<Account, 'id'>;

export type CreateTransactionBody = Omit<Transaction, 'id'>;
export type UpdateTransactionBody = Omit<Transaction, 'id'>;
