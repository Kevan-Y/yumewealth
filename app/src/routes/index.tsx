import { SignInButton, useAuth } from '@clerk/tanstack-react-start';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export const Route = createFileRoute('/')({
  component: LandingPage,
});

function LandingPage() {
  const { isSignedIn, isLoaded } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      navigate({ to: '/dashboard' });
    }
  }, [isLoaded, isSignedIn, navigate]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="max-w-lg space-y-8 text-center">
        <h1 className="text-6xl font-bold tracking-tight text-gray-900">
          Yumewealth
        </h1>
        <p className="text-xl text-gray-500">Your tagline here.</p>
        <SignInButton forceRedirectUrl="/dashboard" mode="modal">
          <button
            className="inline-flex items-center gap-2 rounded-2xl bg-gray-900 px-8 py-4 text-lg font-semibold text-white shadow-sm transition hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
            type="button"
          >
            Get started
          </button>
        </SignInButton>
      </div>
    </main>
  );
}
