'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, List, CloudUpload } from 'lucide-react';
import { mockProducts } from '@/lib/mock-data';

const pendingCount = mockProducts.filter((p) => p.status === 'pending').length;

const tabs = [
  { href: '/scan', label: 'Scan', icon: Camera },
  { href: '/inventory', label: 'Inventory', icon: List },
  { href: '/sync', label: 'Sync', icon: CloudUpload, badge: pendingCount },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md shadow-[0_-1px_12px_rgba(0,0,0,0.06)] safe-bottom">
      <div className="flex">
        {tabs.map(({ href, label, icon: Icon, badge }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`relative flex flex-1 flex-col items-center justify-center gap-1 py-3 text-xs font-semibold transition-colors
                ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <span className="relative">
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  className={isActive ? 'text-primary' : ''}
                />
                {badge !== undefined && badge > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
                    {badge > 9 ? '9+' : badge}
                  </span>
                )}
              </span>
              <span>{label}</span>
              {isActive && (
                <span className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
