//import pour generer ID random
import { randomUUID } from 'crypto';

import { Hono } from 'hono';

import { CsvDb, type Transaction } from './services/csvDb.js';

export const app = new Hono();

const csvDb = new CsvDb();

app.get('/transactions', async (c) => {
  return c.json(await csvDb.getTransactions());
});

app.post('/transactions', async (c) => {
  const body = await c.req.json();

  if (
    typeof body.name !== 'string' ||
    typeof body.category !== 'string' ||
    typeof body.amount !== 'number' ||
    typeof body.description !== 'string'
  ) {
    return c.json({ error: 'Invalid transaction data' }, 400);
  }

  const newTransaction: Transaction = {
    id: randomUUID(),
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
