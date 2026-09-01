import type { Account } from '@yumewealth/sdk/types';

interface AccountModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: Account | null;
  onSubmit: (data: { name: string; type: string }) => Promise<void>;
}

// TODO: Student Exercise — Build the Account Popup Modal with Radix UI
// Follow "Step 2" in app/EXERCISE.md for the full outcome and doc links.
// At a high level you need to:
//   1. Import * as Dialog from '@radix-ui/react-dialog' and build the
//      Dialog.Root / Dialog.Portal / Dialog.Overlay / Dialog.Content /
//      Dialog.Title / Dialog.Close structure yourself.
//   2. Manage state for `name` and `type` form fields.
//   3. Pre-fill the fields when `initialData` is provided (editing);
//      reset them to blank when it's null (adding).
//   4. On form submit, call onSubmit({ name, type }) and close the modal
//      via onOpenChange(false).
//   5. Style everything with Tailwind CSS classes.

export function AccountModal(_props: AccountModalProps) {
  return null;
}
