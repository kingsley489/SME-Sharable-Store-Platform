import type { ReactNode } from 'react';
import PublicNavbar from './PublicNavbar';

interface AuthLayoutProps {
  children: ReactNode;
  showNavbar?: boolean;
}

function AuthLayout({ children, showNavbar = true }: AuthLayoutProps) {
  return (
    <div className="bg-background-light font-display text-foreground-light min-h-screen flex flex-col">
      {showNavbar && <PublicNavbar />}
      <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}

export default AuthLayout;