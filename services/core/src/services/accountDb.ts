import { appendFile, readFile, access, writeFile } from 'node:fs/promises';

import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

const CSV_PATH = 'accounts.csv';

export interface Account {
  id: string;
  name: string;
  type: string;
}

export class AccountDb {
  public async getAccounts(): Promise<Account[]> {
    let csvContent: string;
    try {
      csvContent = await readFile(CSV_PATH, 'utf8');
    } catch {
      return [];
    }

    return parse<Account>(csvContent, {
      columns: true,
    });
  }

  public async getIndexAccountByID(id: string) {
    return (await this.getAccounts()).findIndex((x) => x.id === id);
  }

  public async getAccountByID(id: string) {
    return (await this.getAccounts()).find((x) => x.id === id);
  }

  public async addAccount(account: Account) {
    let fileExists = true;

    try {
      await access(CSV_PATH);
    } catch {
      fileExists = false;
    }

    const csvLine = stringify([account], {
      header: !fileExists,
      columns: ['id', 'name', 'type'],
    });

    return appendFile(CSV_PATH, csvLine, 'utf8');
  }

  private async writeAll(accounts: Account[]) {
    const csv = stringify(accounts, {
      header: true,
      columns: ['id', 'name', 'type'],
    });

    return writeFile(CSV_PATH, csv, 'utf8');
  }

  public async updateAccount(
    id: string,
    data: Omit<Account, 'id'>,
  ): Promise<Account | null> {
    const accounts = await this.getAccounts();
    const account = await this.getAccountByID(id);
    if (!account) return null;

    account.name = data.name;
    account.type = data.type;

    await this.writeAll(accounts);

    return account;
  }

  public async deleteAccount(id: string): Promise<boolean> {
    const accounts = await this.getAccounts();
    const index = await this.getIndexAccountByID(id);

    if (index === -1) return false;

    accounts.splice(index, 1);
    await this.writeAll(accounts);

    return true;
  }
}
