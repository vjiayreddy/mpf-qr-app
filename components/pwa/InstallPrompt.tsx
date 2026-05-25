'use client';

import { useEffect, useState } from 'react';
import { Download, X, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DISMISSED_KEY = 'pwa-install-dismissed';

// Detect iOS Safari (no beforeinstallprompt — users must use the Share sheet)
function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isSafari = /safari/i.test(ua) && !/crios|fxios|opr\/|edgios/i.test(ua);
  return isIos && isSafari;
}

// True when running as an installed PWA (standalone mode)
function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
}

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Already installed or user previously dismissed — stay hidden
    if (isStandalone()) return;
    if (localStorage.getItem(DISMISSED_KEY) === 'true') return;

    if (isIosSafari()) {
      // Show static iOS hint after a short delay
      const t = setTimeout(() => setShowIosHint(true), 3000);
      return () => clearTimeout(t);
    }

    // Android / Desktop Chrome: listen for the native install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  function dismiss() {
    localStorage.setItem(DISMISSED_KEY, 'true');
    setVisible(false);
    setShowIosHint(false);
    setDeferredPrompt(null);
  }

  async function handleInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      localStorage.setItem(DISMISSED_KEY, 'true');
    }
    setVisible(false);
    setDeferredPrompt(null);
  }

  // ── Android / Desktop install banner ──────────────────────────
  if (visible && deferredPrompt) {
    return (
      <div className="fixed bottom-24 left-4 right-4 z-50 animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl">
          {/* App icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/icon-192.png" alt="Field Scanner" className="h-8 w-8 rounded-lg" />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">Install Field Scanner</p>
            <p className="text-xs text-muted-foreground">Add to home screen for quick access</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Button size="sm" onClick={handleInstall} className="h-8 px-3 text-xs gap-1.5">
              <Download size={12} />
              Install
            </Button>
            <button
              onClick={dismiss}
              aria-label="Dismiss"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── iOS Safari hint ───────────────────────────────────────────
  if (showIosHint) {
    return (
      <div className="fixed bottom-24 left-4 right-4 z-50 animate-in slide-in-from-bottom duration-300">
        <div className="flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl">
          <Share size={18} className="text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">Install Field Scanner</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Tap the <strong>Share</strong> button in Safari, then choose{' '}
              <strong>Add to Home Screen</strong>.
            </p>
          </div>
          <button
            onClick={dismiss}
            aria-label="Dismiss"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary transition-colors shrink-0"
          >
            <X size={13} />
          </button>
        </div>
      </div>
    );
  }

  return null;
}
