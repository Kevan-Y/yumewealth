// TODO: Student Exercise — Build the Home Page (Accounts List)
// Follow "Step 3" in app/EXERCISE.md for the full outcome and doc links.
// This file is intentionally close to empty — you decide the imports,
// state, JSX, and styling. At a high level you need to:
//   1. Fetch the accounts array from the backend with useQuery.
//   2. Manage state for whether the Add/Edit modal is open, and which
//      account (if any) is being edited.
//   3. Render a title, an "Add Account" button, and a styled grid/list of
//      account cards (each with "Edit" and "Delete" actions).
//   4. Clicking an account card should navigate to /accounts/:id.
//   5. Render <AccountModal> and wire up its onSubmit to create/update
//      accounts via useMutation, then invalidate the accounts query.

export function HomePage() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 py-16 text-center">
      <h3 className="text-lg font-bold text-gray-900">
        Student TODO: Home Page
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        Build the accounts list, "Add Account" button, and Radix UI Dialog modal
        here. See{' '}
        <code className="rounded bg-gray-100 px-1 py-0.5 text-blue-600">
          app/EXERCISE.md
        </code>{' '}
        for step-by-step instructions.
      </p>
    </div>
  );
}
