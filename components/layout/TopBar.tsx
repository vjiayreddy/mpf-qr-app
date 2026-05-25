'use client';

import { useRouter } from 'next/navigation';
import { ScanLine, LogOut } from 'lucide-react';
import { clearAuthenticated } from '@/lib/auth';

interface TopBarProps {
  /** Main page title shown next to the logo */
  title: string;
  /** Optional subtitle / description line */
  subtitle?: string;
  /** Extra content rendered to the left of the logout button */
  right?: React.ReactNode;
}

/**
 * Shared top app bar for all authenticated pages.
 * Shows the Field Scanner brand logo, the current page title,
 * optional right-side content, and a logout button.
 */
export function TopBar({ title, subtitle, right }: TopBarProps) {
  const router = useRouter();

  function handleLogout() {
    clearAuthenticated();
    router.replace('/login');
  }

  return (
    <div className="sticky top-0 z-20 flex items-center gap-3 px-4 py-5 bg-card/95 backdrop-blur-sm border-b border-border">
      {/* Brand logo */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <ScanLine size={16} className="text-primary" />
      </div>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-base font-bold leading-tight truncate">{title}</h1>
        {subtitle && (
          <p className="text-[11px] text-muted-foreground truncate">{subtitle}</p>
        )}
      </div>

      {/* Optional page-specific actions */}
      {right && <div className="flex items-center gap-2">{right}</div>}

      {/* Logout */}
      <button
        onClick={handleLogout}
        aria-label="Sign out"
        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
      >
        <LogOut size={16} />
      </button>
    </div>
  );
}
