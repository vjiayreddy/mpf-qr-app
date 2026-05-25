'use client';

import { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import { mockProducts, mockSyncLog, formatRelativeTime } from '@/lib/mock-data';
import { SyncPanel } from '@/components/sync/SyncPanel';
import { Separator } from '@/components/ui/separator';
import { TopBar } from '@/components/layout/TopBar';
import { AuthGuard } from '@/components/layout/AuthGuard';

export default function SyncPage() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const pendingCount = mockProducts.filter((p) => p.status === 'pending').length;
  const errorCount = mockProducts.filter((p) => p.status === 'error').length;

  return (
    <AuthGuard>
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top app bar */}
      <TopBar
        title="Sync"
        subtitle="Upload scanned items to the server"
        right={
          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
              isOnline
                ? 'bg-primary/10 text-primary'
                : 'bg-destructive/10 text-destructive'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isOnline ? 'bg-primary animate-pulse' : 'bg-destructive'
              }`}
            />
            {isOnline ? 'Online' : 'Offline'}
          </span>
        }
      />

      <div className="flex-1 px-4 py-4 space-y-6">
        {/* Main sync panel */}
        <SyncPanel pendingCount={pendingCount} isOnline={isOnline} />

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Total Scanned', value: mockProducts.length, color: 'text-foreground' },
            { label: 'Pending', value: pendingCount, color: 'text-amber-400' },
            { label: 'Errors', value: errorCount, color: 'text-destructive' },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="flex flex-col items-center rounded-xl border border-border bg-card py-4 gap-1"
            >
              <span className={`text-2xl font-bold ${color}`}>{value}</span>
              <span className="text-[11px] text-muted-foreground text-center leading-tight">{label}</span>
            </div>
          ))}
        </div>

        <Separator className="bg-border" />

        {/* Sync history */}
        <div className="space-y-3">
          <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
            Recent Sync History
          </h2>
          <div className="space-y-2">
            {mockSyncLog.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
              >
                {entry.status === 'success' ? (
                  <CheckCircle2 size={18} className="text-primary shrink-0" />
                ) : (
                  <XCircle size={18} className="text-destructive shrink-0" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {entry.status === 'success'
                      ? `${entry.count} items uploaded`
                      : `Failed — ${entry.count} items`}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock size={11} />
                  {formatRelativeTime(entry.timestamp)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Toggle online demo */}
        <button
          onClick={() => setIsOnline((o) => !o)}
          className="w-full rounded-xl border border-dashed border-border py-3 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
        >
          [Demo] Toggle offline mode — currently {isOnline ? 'Online' : 'Offline'}
        </button>
      </div>
    </div>
    </AuthGuard>
  );
}
