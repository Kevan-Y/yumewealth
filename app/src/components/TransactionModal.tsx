import type { Transaction } from '@yumewealth/sdk/types';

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

// TODO: Student Exercise — Build the Transaction Popup Modal with Radix UI
// Follow "Step 4" in app/EXERCISE.md. Same pattern as AccountModal, but for
// transactions. At a high level you need to:
//   1. Build the Dialog.Root / Dialog.Portal / Dialog.Overlay /
//      Dialog.Content / Dialog.Title / Dialog.Close structure yourself.
//   2. Manage state for `name`, `category`, `amount`, and `description`
//      form fields.
//   3. Pre-fill the fields when `initialData` (a Transaction) is provided.
//   4. On form submit, call onSubmit({ name, category, amount, description })
//      and close the modal via onOpenChange(false).
//   5. Style everything with Tailwind CSS classes.

export function TransactionModal(_props: TransactionModalProps) {
  return null;
}
