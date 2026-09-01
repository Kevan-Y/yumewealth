# Beginner Guide & Hands-on Exercise: Building a React Single-Page Application

Welcome to Web Development with **React 19**, **React Router v7**, **TanStack
Query (React Query)**, **Radix UI Primitives**, and **Tailwind CSS 4**!

In this exercise, you will build **Yumewealth** — a financial account and
transaction management tool that communicates with a Node.js REST API
backend, **and then make it your own** with a custom look and feel.

> 🖼️ **Visual reference**: [`UI-WIREFRAME.svg`](./UI-WIREFRAME.svg) is a rough
> sketch of how the Home Page, Account Detail page, popup modals, and
> Contact Us page could look. It's a directional guide only — spacing,
> colors, copy, and layout details are yours to decide. Open it in your
> browser or editor before starting Step 1.

> 📖 **This guide will NOT give you copy-paste solution code.** You'll learn
> best by reading official documentation and writing the code yourself. Each
> step links to the docs you need and describes _what_ to build, not the
> exact code to type. If you get stuck, re-read the linked docs before asking
> for help — that's how real developers learn new tools.

---

## Table of Contents

1. [Key Concepts for Beginners](#key-concepts-for-beginners)
2. [What is TanStack Query & Why Do We Use It?](#what-is-tanstack-query--why-do-we-use-it)
3. [Prerequisites & Running the Apps](#prerequisites--running-the-apps)
4. [API Endpoints Reference](#api-endpoints-reference)
5. [Starter Code Overview](#starter-code-overview)
6. [UI Wireframe Reference](#ui-wireframe-reference)
7. [Step-by-Step Instructions](#step-by-step-instructions)
8. [Bonus Step: Make It Your Own (Personalize the UI)](#bonus-step-make-it-your-own-personalize-the-ui)
9. [Code Quality Verification](#code-quality-verification)
10. [Completion Checklist](#completion-checklist)

---

## Key Concepts for Beginners

Before writing code, read up on these building blocks. Don't skip this —
understanding these words will make the rest of the exercise much easier.

- **Component**: A reusable chunk of UI written as a JavaScript/TypeScript
  function that returns JSX (HTML-like syntax inside JS).
  📖 Read: [Your First Component](https://react.dev/learn/your-first-component)
- **Props**: Inputs passed into a component from its parent (like arguments
  passed to a function).
  📖 Read: [Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- **State (`useState`)**: Data kept inside a component that changes over time
  (e.g. form input values, modal open/close toggles). When state changes,
  React re-renders the component.
  📖 Read: [State: A Component's Memory](https://react.dev/learn/state-a-components-memory)
- **Client Side Routing (React Router)**: Navigating between pages in a
  browser without reloading the entire HTML page.
  📖 Read: [React Router — Overview](https://reactrouter.com/start/framework/routing)

---

## What is TanStack Query & Why Do We Use It?

### The Problem with Traditional `useEffect` + `fetch`

When beginners fetch data from an API, they often write code like this:

```tsx
// ❌ Traditional approach — Boilerplate heavy!
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  fetch('http://localhost:3001/accounts')
    .then((res) => res.json())
    .then((data) => {
      setData(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err);
      setLoading(false);
    });
}, []);
```

**Why is this problematic?**

1. You have to manually write state for `data`, `loading`, and `error` in
   every single component.
2. No caching — navigating away and back causes unnecessary re-fetching.
3. Out-of-sync state — when you add or update an item, you have to manually
   update your local state or write complex refetch logic.

### The Solution: TanStack Query (React Query)

**TanStack Query** manages **server state** (data stored on a remote server)
for you automatically — fetching, caching, loading/error states, and
refetching after changes.

There are two hooks you'll use constantly:

- **`useQuery`** — for reading/fetching data (`GET` requests).
  📖 Read: [TanStack Query — Queries](https://tanstack.com/query/latest/docs/framework/react/guides/queries)
- **`useMutation`** — for creating, updating, or deleting data (`POST`,
  `PUT`, `DELETE` requests).
  📖 Read: [TanStack Query — Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations)

After a mutation succeeds, you tell TanStack Query "the data changed, please
refetch" by calling `queryClient.invalidateQueries(...)`. Read about it here:
📖 [Query Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation)

Skim through the [Important Defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults)
page too — it explains why data sometimes refetches automatically when you
switch browser tabs.

---

## Prerequisites & Running the Apps

1. Start the backend API server (`@yumewealth/core` on port `3001`):

```bash
pnpm --filter @yumewealth/core dev
```

Confirm it works: `curl http://localhost:3001/ping` -> `{"message":"pong"}`

2. In a second terminal, start the frontend dev server (`@yumewealth/app` on
   port `3000`):

```bash
pnpm --filter @yumewealth/app dev
```

Open your browser at `http://localhost:3000`.

---

## API Endpoints Reference

Use the provided `clientApi` utility imported from `../client/clientApi`. It
already knows the backend's base URL, so you only need to pass the path.

### Accounts API

| Action           | Method   | Path            | Request Body                     | Response        |
| ---------------- | -------- | --------------- | -------------------------------- | --------------- |
| Get All Accounts | `GET`    | `/accounts`     | —                                | `Account[]`     |
| Get One Account  | `GET`    | `/accounts/:id` | —                                | `Account`       |
| Create Account   | `POST`   | `/accounts`     | `{ name: string, type: string }` | `Account` (201) |
| Update Account   | `PUT`    | `/accounts/:id` | `{ name: string, type: string }` | `Account` (200) |
| Delete Account   | `DELETE` | `/accounts/:id` | —                                | 204 No Content  |

### Transactions API

| Action                   | Method   | Path                         | Request Body                                                                                 | Response            |
| ------------------------ | -------- | ---------------------------- | -------------------------------------------------------------------------------------------- | ------------------- |
| Get Account Transactions | `GET`    | `/accounts/:id/transactions` | —                                                                                            | `Transaction[]`     |
| Create Transaction       | `POST`   | `/transactions`              | `{ accountId: string, name: string, category: string, amount: number, description: string }` | `Transaction` (201) |
| Update Transaction       | `PUT`    | `/transactions/:id`          | `{ accountId: string, name: string, category: string, amount: number, description: string }` | `Transaction` (200) |
| Delete Transaction       | `DELETE` | `/transactions/:id`          | —                                                                                            | 204 No Content      |

The shared `Account` and `Transaction` TypeScript types live in
`@yumewealth/sdk/types` — import them instead of redefining your own.

---

## Starter Code Overview

The project comes with dummy placeholder files in `app/src/` to get you
started. Each file has `// TODO: Student Exercise` comments describing what
to build:

```text
app/src/
├── client/clientApi.ts         # Pre-configured REST client (get, post, put, delete)
├── components/
│   ├── Layout.tsx              # Unstyled nav bar JSX — style it with Tailwind (Step 0)
│   ├── AccountModal.tsx        # Placeholder Radix UI Dialog for Adding/Editing Accounts
│   └── TransactionModal.tsx    # Placeholder Radix UI Dialog for Adding/Editing Transactions
├── pages/
│   ├── HomePage.tsx            # Placeholder Home Page (Accounts List)
│   └── ContactPage.tsx         # Unstyled contact form JSX — style it with Tailwind (Step 6)
├── main.tsx                    # React entry point with RouterProvider
└── router.tsx                  # React Router configuration (createBrowserRouter)
```

> Notice `AccountDetailPage.tsx` is missing! You'll create that file
> yourself in Step 5.

---

## UI Wireframe Reference

Before diving into the steps, open [`UI-WIREFRAME.svg`](./UI-WIREFRAME.svg)
in your browser or editor. It's a rough sketch showing:

- The **Home Page** nav bar, header, and account cards grid.
- The **Add/Edit Account** popup modal.
- The **Account Detail Page** header and transactions list.
- The **Add/Edit Transaction** popup modal.
- The **Contact Us Page** layout with its sidebar, form, and confirmation
  modal.

Treat it as a directional reference for what elements exist and roughly
where they go — not a pixel-perfect spec. Your spacing, colors, fonts, and
exact wording are up to you (especially once you get to the
[Bonus Step](#bonus-step-make-it-your-own-personalize-the-ui)).

---

## Step-by-Step Instructions

Work through these in order. Each step names the docs to read and the
outcome you need — figure out the code yourself.

### Step 0: Style the Nav Bar with Tailwind CSS (`src/components/Layout.tsx`)

This is your first taste of **Tailwind CSS** — a utility-first CSS framework
where you style elements by adding pre-made class names directly in your
JSX, instead of writing separate `.css` files.

📖 Read first:
[Tailwind CSS — Styling with Utility Classes](https://tailwindcss.com/docs/styling-with-utility-classes)
(read this fully — it explains the core idea behind every class you'll add
below). Then skim [Flexbox & Grid](https://tailwindcss.com/docs/flex) since
the nav bar is a horizontal flex layout.

Open `src/components/Layout.tsx`. The JSX is already there but completely
unstyled — every element renders as plain, stacked black text. Your job is
to add `className="..."` props until it looks like a real app header. Work
outside-in:

1. **The outer `<div>`**: make it a full-height flex column
   (`flex min-h-screen flex-col`) so the footer sticks to the bottom.
2. **The `<header>`**: give it a white background, a bottom border, and make
   it `sticky top-0` so it stays visible while scrolling. Look up
   [`bg-*`](https://tailwindcss.com/docs/background-color),
   [`border-*`](https://tailwindcss.com/docs/border-width), and
   [`position`](https://tailwindcss.com/docs/position) utilities.
3. **The inner content wrapper**: use `flex items-center justify-between`
   to push the logo to the left and the nav links to the right, and
   `mx-auto max-w-6xl` to center and cap the width on large screens.
4. **The logo**: style the small square `<div>` with `Y` in it as a colored
   badge (rounded corners, background color, centered text) using
   [`rounded-*`](https://tailwindcss.com/docs/border-radius) and
   [flexbox centering](https://tailwindcss.com/docs/justify-content).
5. **The nav links**: give each `<NavLink>` padding and rounded corners so
   they look like buttons. Then make the **active** link visually different
   (e.g. a light blue background and blue text) using `NavLink`'s render-prop
   pattern — read
   [React Router — NavLink `isActive`](https://reactrouter.com/api/components/NavLink#classname).
6. **The footer**: add a top border, padding, and centered gray text.

There is no single "correct" set of classes — as long as it visually reads
as a clean top nav bar with a highlighted active link, you've done it right.
Use your browser's DevTools to experiment with classes live before writing
them in the file.

### Step 1: Configure Code-Based Routing (`src/router.tsx`)

📖 Read first:
[Declaring Routes](https://reactrouter.com/start/framework/routing) and the
[`createBrowserRouter`](https://reactrouter.com/api/data-routers/createBrowserRouter)
API reference.

1. Declare two routes nested under a shared `<Layout />` element:
   - `/` (index route) → `HomePage`
   - `/contact` → `ContactPage`
2. `Layout.tsx` renders an `<Outlet />` where the matched child route
   appears — read about [`Outlet`](https://reactrouter.com/api/components/Outlet)
   to understand why.
3. Test navigating between the links in the top header (`/` and `/contact`).

> You'll add the `/accounts/:id` route yourself in Step 5, once you've
> created the `AccountDetailPage` file from scratch.

### Step 2: Build the Account Popup Modal (`src/components/AccountModal.tsx`)

📖 Read first: [Radix UI — Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)
(read the "Anatomy" and "Usage" sections carefully).

1. Accept props: `open`, `onOpenChange`, `initialData` (optional `Account`
   for editing), and `onSubmit`.
2. Build a form inside `<Dialog.Content>` with state for `name` and `type`
   (e.g. `checking`, `savings`, `credit`, `investment`).
3. When `initialData` is passed, pre-fill the form for editing; when `null`,
   reset the fields to blank. Look up React's
   [`useEffect`](https://react.dev/reference/react/useEffect) for how to run
   code when a prop changes.
4. On submit, call `onSubmit({ name, type })` and close the modal via
   `onOpenChange(false)`.

### Step 3: Build the Home Page (`src/pages/HomePage.tsx`)

📖 Read first: [`useQuery`](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)
and [`useMutation`](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation)
API references.

1. Fetch the account list with `useQuery` (`GET /accounts`).
2. Title & Header:
   - Heading: **"Financial Accounts"**
   - Button: **"Add Account"** — opens the modal with no `initialData`.
3. Render the list of accounts:
   - Map over the fetched accounts and render each in a card showing
     `account.name` and `account.type`.
   - Add an **"Edit"** button on each card that opens the modal pre-filled
     with that account (remember to stop the click from also triggering
     navigation — look up `event.stopPropagation()`).
   - Add a **"Delete"** button that calls a `useMutation` targeting
     `DELETE /accounts/:id`.
   - Clicking the card itself navigates to `/accounts/${account.id}` — use
     [`useNavigate`](https://reactrouter.com/api/hooks/useNavigate).
4. Render `<AccountModal>` with an `onSubmit` handler that calls `POST
/accounts` (create) or `PUT /accounts/:id` (edit) depending on whether you're
   editing, then invalidates the `['accounts']` query so the list refreshes.

### Step 4: Build the Transaction Popup Modal (`src/components/TransactionModal.tsx`)

Same pattern as Step 2, but for transactions.

1. Form fields: `name` (text), `category` (select: `food`, `rent`, `salary`,
   `shopping`, `utilities`, `other`), `amount` (number), `description`
   (textarea).
2. Pre-fill values when `initialData` (a `Transaction`) is provided.
3. On submit, call `onSubmit({ name, category, amount, description })` and
   close the modal.

### Step 5: Create the Account Detail Page from Scratch (`src/pages/AccountDetailPage.tsx`)

Unlike the previous steps, **this file doesn't exist yet** — you're creating
a brand new page component and wiring it into the router yourself. This
mirrors what happens in a real project when a new page is needed.

📖 Read first: [`useParams`](https://reactrouter.com/api/hooks/useParams) and
re-read [Declaring Routes](https://reactrouter.com/start/framework/routing)
from Step 1.

1. Create a new file `src/pages/AccountDetailPage.tsx` and export a
   `AccountDetailPage` component function (look at `HomePage.tsx` for the
   general shape of a page component if you need a reminder).
2. Read the account ID from the URL with `useParams`.
3. Fetch the account (`GET /accounts/:id`) and its transactions
   (`GET /accounts/:id/transactions`) with two separate `useQuery` calls.
   Use the `enabled` option so the queries only run once the ID is known —
   see the [Dependent Queries guide](https://tanstack.com/query/latest/docs/framework/react/guides/dependent-queries).
4. Account Header:
   - Display the account `name` and `type`.
   - Show a total calculated from `transactions.reduce(...)`.
   - Add a **"Back to Accounts"** link back to `/`.
   - Add an **"Add Transaction"** button that opens the transaction modal.
5. Render the transactions list with **"Edit"** and **"Delete"** buttons per
   row, following the same pattern as accounts on the Home Page.
6. Render `<TransactionModal>` with a submit handler that calls `POST
/transactions` or `PUT /transactions/:id`, then invalidates the transactions
   query.
7. **Wire it into the router**: open `src/router.tsx`, import your new
   `AccountDetailPage`, and add a child route with `path: 'accounts/:id'` and
   `element: <AccountDetailPage />` (see the TODO comment left there for
   you).
8. Go back to `src/pages/HomePage.tsx` and confirm clicking an account card
   navigates to `/accounts/:id` and renders your new page.

### Step 6: Build & Style the Contact Us Page (`src/pages/ContactPage.tsx`)

This step combines **behavior** (finishing the form logic) with more
**Tailwind CSS practice** (the JSX is already there, unstyled).

📖 Read first: skim [Tailwind — Spacing](https://tailwindcss.com/docs/padding)
and [Tailwind — Responsive Design](https://tailwindcss.com/docs/responsive-design)
(the finished layout uses a 3-column grid on desktop that collapses to one
column on mobile).

1. **Style the page** using Tailwind utility classes, working top to bottom:
   - Center the page title and give it larger, bold typography.
   - Turn the two-column area into a responsive grid (`grid grid-cols-1
md:grid-cols-3`) so the info sidebar and form sit side by side on desktop.
   - Style the blue "Get in Touch" sidebar: background color, rounded
     corners, padding, and spacing between the icon rows (`flex items-center
gap-*`).
   - Style the form: labeled inputs with rounded borders, consistent
     spacing between fields (`space-y-*`), a focus ring on inputs
     ([`focus:ring-*`](https://tailwindcss.com/docs/hover-focus-and-other-states)),
     and a colored, rounded submit button.
2. **Finish the behavior**:
   - Manage state for `modalOpen` (boolean).
   - On form submit, set `modalOpen(true)` instead of using `alert(...)`.
   - Render a Radix UI `Dialog` modal confirming the message was sent
     (reuse what you learned about `Dialog` in Step 2).

---

## Bonus Step: Make It Your Own (Personalize the UI)

Once the core functionality works end-to-end, it's time to make the app feel
like _yours_. This is where you practice reading Tailwind's docs and
experimenting instead of following instructions step-by-step.

📖 Read first: [Tailwind CSS — Styling with Utility Classes](https://tailwindcss.com/docs/styling-with-utility-classes)
and skim the [Colors](https://tailwindcss.com/docs/colors) page.

Pick at least **three** of the following to customize (or come up with your
own ideas!):

- **Color theme**: Swap the `blue-*` accent colors used throughout the app
  for a different Tailwind color palette (e.g. `emerald`, `violet`,
  `rose`). Keep it consistent across buttons, badges, and links.
- **Typography**: Change heading sizes/weights, or load a different Google
  Font and apply it via Tailwind's `font-*` utilities.
- **Layout**: Adjust spacing, card corner radius (`rounded-*`), or switch the
  account grid from cards to a different layout (e.g. a table).
- **Icons**: Swap the [lucide-react](https://lucide.dev/icons/) icons used
  for accounts/transactions for ones that better fit your theme.
- **Dark mode**: Add a toggle button and use Tailwind's `dark:` variant to
  support a dark color scheme. Read
  [Tailwind — Dark Mode](https://tailwindcss.com/docs/dark-mode).
- **Empty & loading states**: Design a friendlier "no accounts yet" message
  or a loading skeleton instead of plain text.
- **Micro-interactions**: Add hover/transition effects using Tailwind's
  `transition`, `hover:`, and `active:` utilities.

There's no single right answer here — the goal is to get comfortable
tweaking utility classes and seeing the result live in the browser.

---

## Code Quality Verification

When finished, run the type checker and linter inside `app/` to ensure your
code is clean and error-free:

```bash
pnpm --filter @yumewealth/app tsc
pnpm --filter @yumewealth/app lint
pnpm --filter @yumewealth/app build
```

---

## Completion Checklist

- [ ] Nav bar in `Layout.tsx` is styled with Tailwind CSS (sticky header,
      logo badge, highlighted active link, styled footer).
- [ ] Routes declared in code (`/`, `/contact`) in `src/router.tsx`.
- [ ] Top navigation header switches pages cleanly.
- [ ] Home page lists all accounts fetched from backend API.
- [ ] "Add Account" button opens Radix UI `Dialog` modal and saves new
      account via `POST /accounts`.
- [ ] "Edit Account" button opens pre-filled Radix UI `Dialog` modal and
      updates via `PUT /accounts/:id`.
- [ ] `src/pages/AccountDetailPage.tsx` created from scratch and wired into
      `src/router.tsx` at `/accounts/:id`.
- [ ] Account Detail page displays account header and transactions list.
- [ ] "Add Transaction" button opens Radix UI `Dialog` modal and saves via
      `POST /transactions`.
- [ ] "Edit Transaction" button opens pre-filled Radix UI `Dialog` modal and
      updates via `PUT /transactions/:id`.
- [ ] Contact Us page is styled with Tailwind CSS (responsive grid, styled
      sidebar, styled form).
- [ ] Contact Us page submits form and triggers a Radix UI `Dialog`
      confirmation modal.
- [ ] Personalized at least three UI aspects in the Bonus Step.
- [ ] `tsc`, `lint`, and `build` succeed with zero errors!
