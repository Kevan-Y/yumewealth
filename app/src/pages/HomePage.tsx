import type { Account } from '@yumewealth/sdk/types';
import { Plus } from 'lucide-react';
import { useState } from 'react';

import { AccountModal } from '../components/AccountModal';

export function HomePage() {
  // TODO: Student Exercise — Implement Home Page (Accounts List)
  // 1. Fetch accounts array from backend API using clientApi.get<Account[]>('/accounts')
  // 2. Manage state for modalOpen (boolean) and editingAccount (Account | null)
  // 3. Render title "Financial Accounts", "Add Account" button, and grid of accounts
  // 4. Each account card should have an "Edit" button (opens AccountModal) and a "Delete" button
  // 5. Clicking an account card navigates to /accounts/:id using useNavigate()

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);

  const handleOpenAdd = () => {
    setEditingAccount(null);
    setModalOpen(true);
  };

  const handleFormSubmit = async (_data: { name: string; type: string }) => {
    // TODO: Student exercise — handle POST /accounts or PUT /accounts/:id
    if (editingAccount) {
      // Edit account
    } else {
      // Create account
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Financial Accounts
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your bank accounts, savings, credit cards, and investments.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-blue-700 hover:shadow-md"
        >
          <Plus className="h-4 w-4" />
          Add Account
        </button>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-8 py-16 text-center">
        <h3 className="text-lg font-bold text-gray-900">
          Student TODO: Home Page
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
          Implement account fetching, account list rendering, and open the Radix
          UI Dialog modal to Add or Edit accounts. See{' '}
          <code className="rounded bg-gray-100 px-1 py-0.5 text-blue-600">
            app/EXERCISE.md
          </code>{' '}
          for step-by-step instructions.
        </p>
      </div>

      <AccountModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        initialData={editingAccount}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
