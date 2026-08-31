import * as Dialog from '@radix-ui/react-dialog';
import type { Account } from '@yumewealth/sdk/types';
import { X } from 'lucide-react';

interface AccountModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Account | null;
  onSubmit: (data: { name: string; type: string }) => Promise<void>;
}

export function AccountModal({
  open,
  onOpenChange,
  initialData: _initialData,
  onSubmit: _onSubmit,
}: AccountModalProps) {
  // TODO: Student Exercise — Implement Radix UI Account Popup Modal
  // 1. Manage state for name and type
  // 2. Pre-fill inputs if initialData is provided
  // 3. On form submission, call onSubmit({ name, type }) and close modal

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-in bg-black/50 backdrop-blur-xs transition-opacity fade-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl focus:outline-hidden">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <Dialog.Title className="text-xl font-bold text-gray-900">
              Account Modal Placeholder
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
            accounts.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
