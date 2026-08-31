import type { Transaction } from '@yumewealth/sdk/types';
import { ArrowLeft, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { TransactionModal } from '../components/TransactionModal';

export function AccountDetailPage() {
  const { id } = useParams<{ id: string }>();

  // TODO: Student Exercise — Implement Account Detail & Transactions Page
  // 1. Fetch account info from GET /accounts/:id
  // 2. Fetch account transactions from GET /accounts/:id/transactions
  // 3. Render account details, total amount, and list of transactions
  // 4. Implement "Add Transaction" button to open TransactionModal
  // 5. Implement "Edit" and "Delete" buttons for each transaction

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const handleOpenAdd = () => {
    setEditingTransaction(null);
    setModalOpen(true);
  };

  const handleFormSubmit = async (_data: {
    name: string;
    category: string;
    amount: number;
    description: string;
  }) => {
    // TODO: Student exercise — handle POST /transactions or PUT /transactions/:id
    if (editingTransaction) {
      // Edit transaction
    } else {
      // Create transaction for account ID (id)
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Accounts
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Account Details (ID: {id})
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Student exercise placeholder for account details.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-blue-700 hover:shadow-md"
        >
          <Plus className="h-4 w-4" />
          Add Transaction
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-8 py-16 text-center">
        <h3 className="text-lg font-bold text-gray-900">
          Student TODO: Account Detail Page
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          Fetch account info and transactions for account ID{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-blue-600">
            {id}
          </code>
          . Render transactions list and connect TransactionModal. See{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-blue-600">
            app/EXERCISE.md
          </code>{' '}
          for step-by-step instructions.
        </p>
      </div>

      <TransactionModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        initialData={editingTransaction}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
