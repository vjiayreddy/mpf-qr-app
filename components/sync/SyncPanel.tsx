'use client';

import { useState } from 'react';
import { CloudUpload, CheckCircle2, XCircle, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { mockSyncLog, formatRelativeTime } from '@/lib/mock-data';

interface SyncPanelProps {
  pendingCount: number;
  isOnline: boolean;
}

export function SyncPanel({ pendingCount, isOnline }: SyncPanelProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [syncDone, setSyncDone] = useState(false);

  function handleSync() {
    if (!isOnline || isSyncing || pendingCount === 0) return;
    setIsSyncing(true);
    setSyncDone(false);
    setProgress(0);

    // Animate progress mock
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 25 + 10;
      if (p >= 100) {
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          setIsSyncing(false);
          setSyncDone(true);
        }, 400);
      } else {
        setProgress(p);
      }
    }, 350);
  }

  return (
    <div className="space-y-4">
      {/* Summary card */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl
            ${pendingCount > 0 ? 'bg-amber-500/10' : 'bg-primary/10'}`}>
            <CloudUpload
              size={22}
              className={pendingCount > 0 ? 'text-amber-400' : 'text-primary'}
            />
          </div>
          <div>
            <p className="font-bold text-lg leading-tight">
              {syncDone
                ? 'All synced!'
                : pendingCount === 0
                ? 'Up to date'
                : `${pendingCount} pending`}
            </p>
            <p className="text-xs text-muted-foreground">
              Last synced {formatRelativeTime(mockSyncLog[0].timestamp)}
            </p>
          </div>
        </div>

        {/* Progress bar (visible during sync) */}
        {isSyncing && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Uploading {pendingCount} items…</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Sync button */}
        <Button
          className="w-full h-12 text-base font-semibold gap-2"
          onClick={handleSync}
          disabled={!isOnline || isSyncing || pendingCount === 0}
        >
          {isSyncing ? (
            <>
              <RefreshCw size={18} className="animate-spin" />
              Syncing…
            </>
          ) : syncDone ? (
            <>
              <CheckCircle2 size={18} />
              Sync Complete
            </>
          ) : (
            <>
              <CloudUpload size={18} />
              {pendingCount === 0 ? 'Nothing to Sync' : `Sync ${pendingCount} Items`}
            </>
          )}
        </Button>
      </div>

      {/* Network status */}
      <div
        className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium
          ${isOnline
            ? 'bg-primary/10 text-primary border border-primary/20'
            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}
      >
        {isOnline ? <Wifi size={16} /> : <WifiOff size={16} />}
        {isOnline ? 'Connected — ready to sync' : 'Offline — sync will resume when connected'}
      </div>
    </div>
  );
}
