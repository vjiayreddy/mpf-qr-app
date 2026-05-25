'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ScanLine, AlertCircle } from 'lucide-react';
import { PinPad } from '@/components/auth/PinPad';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { setAuthenticated } from '@/lib/auth';

const LOCK_AFTER = 5;
const LOCK_DURATION_MS = 30 * 1000;

export default function LoginPage() {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [hasError, setHasError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const isLocked = lockedUntil !== null && Date.now() < lockedUntil;
  const lockSecondsLeft = isLocked
    ? Math.ceil((lockedUntil! - Date.now()) / 1000)
    : 0;

  function handlePinChange(val: string) {
    if (isLocked) return;
    setPin(val);
    setHasError(false);
    setErrorMsg('');

    if (val.length === 6) {
      // Mock: any 6-digit PIN succeeds — Phase 2 will verify against hashed PIN
      setAuthenticated();
      setTimeout(() => {
        router.push('/scan');
      }, 150);
    }
  }

  function triggerError(msg: string) {
    setHasError(true);
    setErrorMsg(msg);
    setPin('');
    setTimeout(() => setHasError(false), 600);
  }

  // For demo: simulate a wrong PIN attempt button
  function simulateWrongPin() {
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    if (newAttempts >= LOCK_AFTER) {
      setLockedUntil(Date.now() + LOCK_DURATION_MS);
      triggerError(`Too many attempts. Locked for 30 seconds.`);
    } else {
      triggerError(`Incorrect PIN. ${LOCK_AFTER - newAttempts} attempts left.`);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-background px-6 py-12 safe-top">
      {/* Top: Logo */}
      <div className="flex flex-col items-center gap-3 pt-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 ring-2 ring-primary/20">
          <ScanLine size={40} className="text-primary" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight">Field Scanner</h1>
          <p className="mt-1 text-sm text-muted-foreground">Sign in to continue</p>
        </div>
      </div>

      {/* Middle: PIN input */}
      <div className="w-full max-w-xs space-y-6">
        {isLocked ? (
          <Alert className="border-destructive/40 bg-destructive/10">
            <AlertCircle size={16} className="text-destructive" />
            <AlertDescription className="text-destructive text-sm">
              Account locked. Try again in {lockSecondsLeft}s
            </AlertDescription>
          </Alert>
        ) : errorMsg ? (
          <Alert className="border-destructive/40 bg-destructive/10">
            <AlertCircle size={16} className="text-destructive" />
            <AlertDescription className="text-destructive text-sm">
              {errorMsg}
            </AlertDescription>
          </Alert>
        ) : (
          <p className="text-center text-sm text-muted-foreground">
            Enter your 6-digit PIN
          </p>
        )}

        <PinPad
          value={pin}
          onChange={handlePinChange}
          hasError={hasError}
          disabled={isLocked}
        />

        {/* Demo button to simulate wrong PIN */}
        <button
          onClick={simulateWrongPin}
          className="w-full rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
        >
          [Demo] Simulate wrong PIN
        </button>
      </div>

      {/* Bottom: Forgot PIN */}
      <div className="text-center text-sm text-muted-foreground">
        Forgot your PIN?{' '}
        <Link href="/reset" className="font-medium text-primary underline-offset-4 hover:underline">
          Reset via OTP
        </Link>
        <p className="mt-3 text-xs text-muted-foreground/60">
          New device?{' '}
          <Link href="/setup" className="text-muted-foreground hover:text-primary">
            Set up PIN
          </Link>
        </p>
      </div>
    </div>
  );
}
