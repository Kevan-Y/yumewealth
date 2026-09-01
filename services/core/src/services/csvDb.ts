import { appendFile, readFile, access, writeFile } from 'node:fs/promises';

import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

const CSV_PATH = 'transactions.csv';

export interface Transaction {
  id: string;
  accountId: string;
  name: string;
  category: string;
  amount: number;
  description: string;
}

export class CsvDb {
  public async getTransactions(): Promise<Transaction[]> {
    let csvContent: string;

    try {
      csvContent = await readFile(CSV_PATH, 'utf-8');
    } catch {
      return [];
    }

    const records = parse<Transaction>(csvContent, {
      columns: true,
      cast: (value, context) => {
        if (context.column === 'amount') return Number(value);
        return value;
      },
    });

    return records;
  }

  public async getIndexTransactionByID(id: string) {
    return (await this.getTransactions()).findIndex((x) => x.id === id);
  }

  public async getTransactionByID(id: string) {
    return (await this.getTransactions()).find((x) => x.id === id);
  }

  public async addTransaction(transaction: Transaction) {
    let fileExists = true;

    try {
      await access(CSV_PATH);
    } catch {
      fileExists = false;
    }

    const csvLine = stringify([transaction], {
      header: !fileExists,
      columns: ['id', 'accountId', 'name', 'category', 'amount', 'description'],
    });

    await appendFile(CSV_PATH, csvLine, 'utf-8');
  }

  private async writeAll(transactions: Transaction[]) {
    const csv = stringify(transactions, {
      header: true,
      columns: ['id', 'accountId', 'name', 'category', 'amount', 'description'],
    });
    await writeFile(CSV_PATH, csv, 'utf8');
  }

  public async upgradeTransaction(
    id: string,
    data: Omit<Transaction, 'id'>,
  ): Promise<Transaction | null> {
    const transactions = await this.getTransactions();
    const transaction = await this.getTransactionByID(id);

    if (!transaction) return null;

    transaction.accountId = data.accountId;
    transaction.name = data.name;
    transaction.category = data.category;
    transaction.amount = data.amount;
    transaction.description = data.description;

    await this.writeAll(transactions);

    return transaction;
  }

  public async deleteTransaction(id: string): Promise<boolean> {
    const transactions = await this.getTransactions();

    const index = await this.getIndexTransactionByID(id);

    if (index === -1) return false;

    transactions.splice(index, 1);
    await this.writeAll(transactions);

    return true;
  }
}
