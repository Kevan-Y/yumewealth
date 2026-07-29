import { useAuth } from '@clerk/tanstack-react-start';
import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export const Route = createFileRoute('/_authenticated')({
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate({ to: '/' });
    }
  }, [isLoaded, isSignedIn, navigate]);

  if (!(isLoaded && isSignedIn)) return null;

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
