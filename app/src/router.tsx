import { createBrowserRouter } from 'react-router-dom';

import { Layout } from './components/Layout';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

// TODO: Student Exercise — Create the Account Detail Page
// This route is intentionally missing! Follow "Step 5" in app/EXERCISE.md to:
//   1. Create a brand new file at src/pages/AccountDetailPage.tsx from scratch.
//   2. Import it above: import { AccountDetailPage } from './pages/AccountDetailPage';
//   3. Add a child route below with path: 'accounts/:id' and element: <AccountDetailPage />

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
    ],
  },
]);
