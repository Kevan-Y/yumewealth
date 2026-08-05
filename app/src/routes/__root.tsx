import { ClerkProvider } from '@clerk/tanstack-react-start';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ErrorComponentProps } from '@tanstack/react-router';
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import type * as React from 'react';

import appCss from '../styles/app.css?url';

const SITE_TITLE = 'Yumewealth';
const SITE_DESCRIPTION = 'Your app description here.';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000,
    },
  },
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <RootDocument>
      <ClerkProvider>
        <QueryClientProvider client={queryClient}>
          <Outlet />
        </QueryClientProvider>
      </ClerkProvider>
    </RootDocument>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ({ error, reset }: ErrorComponentProps) => (
    <RootDocument>
      <div>
        <h1>Something went wrong</h1>
        <pre>{String(error)}</pre>
        <button onClick={reset} type="button">
          Try again
        </button>
      </div>
    </RootDocument>
  ),
  head: () => ({
    links: [{ href: appCss, rel: 'stylesheet' }],
    meta: [
      { charSet: 'utf-8' },
      { content: 'width=device-width, initial-scale=1', name: 'viewport' },
      { title: SITE_TITLE },
      { content: SITE_DESCRIPTION, name: 'description' },
    ],
  }),
  notFoundComponent: () => (
    <RootDocument>
      <div>
        <h1>404 — Page not found</h1>
      </div>
    </RootDocument>
  ),
});
