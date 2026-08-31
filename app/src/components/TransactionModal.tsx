import * as Dialog from '@radix-ui/react-dialog';
import type { Transaction } from '@yumewealth/sdk/types';
import { X } from 'lucide-react';

interface TransactionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Transaction | null;
  onSubmit: (data: {
    name: string;
    category: string;
    amount: number;
    description: string;
  }) => Promise<void>;
}

export function TransactionModal({
  open,
  onOpenChange,
  initialData: _initialData,
  onSubmit: _onSubmit,
}: TransactionModalProps) {
  // TODO: Student Exercise — Implement Radix UI Transaction Popup Modal
  // 1. Manage state for name, category, amount, description
  // 2. Pre-fill inputs if initialData is provided
  // 3. On form submission, call onSubmit(...) and close modal

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-in bg-black/50 backdrop-blur-xs transition-opacity fade-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl focus:outline-hidden">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <Dialog.Title className="text-xl font-bold text-gray-900">
              Transaction Modal Placeholder
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-2 text-sm text-gray-500">
            Student TODO: Implement Radix UI Dialog form for creating/editing
            transactions.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
