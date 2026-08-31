import { createBrowserRouter } from 'react-router-dom';

import { Layout } from './components/Layout';
import { AccountDetailPage } from './pages/AccountDetailPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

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
        path: 'accounts/:id',
        element: <AccountDetailPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
    ],
  },
]);
