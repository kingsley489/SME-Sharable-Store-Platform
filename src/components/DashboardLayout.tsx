import type { ReactNode } from 'react';
import DashboardNavbar from './DashboardNavbar';

interface DashboardLayoutProps {
  children: ReactNode;
  showActions?: boolean;
  variant?: 'default' | 'settings';
}

function DashboardLayout({ children, showActions = false, variant = 'default' }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background-light font-display text-foreground-light flex flex-col">
      <DashboardNavbar showActions={showActions} variant={variant} />
      <main className="flex-grow">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;