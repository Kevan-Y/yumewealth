//import pour generer ID random
import { randomUUID } from 'crypto';

import { Hono } from 'hono';
import { pinoLogger } from 'hono-pino';

import { AccountDb, type Account } from './services/accountDb.js';
import { CsvDb, type Transaction } from './services/csvDb.js';

export const app = new Hono().use(
  pinoLogger({
    pino: {
      level: 'debug',
      transport: {
        target: 'pino-pretty',
      },
    },
  }),
);

const csvDb = new CsvDb();
const accountDb = new AccountDb();

app.get('/transactions', async (c) => {
  const { logger } = c.var;
  logger.info('Get All transactions');
  return c.json(await csvDb.getTransactions());
});

app.post('/transactions', async (c) => {
  const body = await c.req.json();

  if (
    typeof body.accountId !== 'string' ||
    typeof body.name !== 'string' ||
    typeof body.category !== 'string' ||
    typeof body.amount !== 'number' ||
    typeof body.description !== 'string'
  ) {
    return c.json({ error: 'Invalid transaction data' }, 400);
  }

  const account = await accountDb.getAccountByID(body.accountId);

  if (!account) {
    return c.json({ error: 'Account not found' }, 400);
  }

  const newTransaction: Transaction = {
    id: randomUUID(),
    accountId: body.accountId,
    name: body.name,
    category: body.category,
    amount: body.amount,
    description: body.description,
  };

  await csvDb.addTransaction(newTransaction);

  return c.json(newTransaction, 201);
});

app.get('/transactions/:id', async (c) => {
  const id = c.req.param('id');

  const transaction = (await csvDb.getTransactions()).find((x) => x.id === id);

  if (!transaction) {
    return c.json({ error: 'Transaction not found' }, 404);
  }

  return c.json(transaction, 200);
});

app.put('/transactions/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();

  if (
    typeof body.name !== 'string' ||
    typeof body.category !== 'string' ||
    typeof body.amount !== 'number' ||
    typeof body.description !== 'string'
  ) {
    return c.json({ error: 'Invalid transaction data' }, 400);
  }

  const updated = await csvDb.upgradeTransaction(id, body);

  if (!updated) {
    return c.json({ error: "'Transaction not found'" }, 404);
  }

  return c.json(updated, 200);
});

app.delete('/transactions/:id', async (c) => {
  const id = c.req.param('id');

  const deleted = await csvDb.deleteTransaction(id);

  if (!deleted) {
    return c.json({ error: 'Transaction not found' }, 404);
  }

  return c.body(null, 204);
});

app.get('/accounts', async (c) => {
  return c.json(await accountDb.getAccounts());
});

app.post('/accounts', async (c) => {
  const body = await c.req.json();

  if (typeof body.type !== 'string' || typeof body.name !== 'string') {
    return c.json({ error: 'Invalid account data' }, 400);
  }

  const newAccount: Account = {
    id: randomUUID(),
    type: body.type,
    name: body.name,
  };

  await accountDb.addAccount(newAccount);

  return c.json(newAccount, 201);
});

app.get('/accounts/:id', async (c) => {
  const id = c.req.param('id');

  const account = await accountDb.getAccountByID(id);

  if (!account) {
    return c.json({ error: 'Account not found' }, 404);
  }

  return c.json(account, 200);
});

app.put('/accounts/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();

  if (typeof body.type !== 'string' || typeof body.name !== 'string') {
    return c.json({ error: 'Invalid account data' }, 400);
  }

  const updated = await accountDb.updateAccount(id, body);

  if (!updated) {
    return c.json({ error: 'Account not found' }, 404);
  }

  return c.json(updated, 200);
});

app.delete('/accounts/:id', async (c) => {
  const id = c.req.param('id');

  const deleted = await accountDb.deleteAccount(id);

  if (!deleted) {
    return c.json({ error: 'Account not found' }, 404);
  }

  return c.body(null, 204);
});

app.get('/accounts/:id/transactions', async (c) => {
  const accountId = c.req.param('id');

  const account = await accountDb.getAccountByID(accountId);
  if (!account) {
    return c.json({ error: 'Account not found' }, 404);
  }

  const allTransactions = await csvDb.getTransactions();
  const accountTransactions = allTransactions.filter(
    (t) => t.accountId === accountId,
  );

  return c.json(accountTransactions);
});
