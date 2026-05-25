'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, KeyRound } from 'lucide-react';
import { OtpStep } from '@/components/auth/OtpStep';
import { PinPad } from '@/components/auth/PinPad';
import { Button } from '@/components/ui/button';

type Step = 'phone' | 'otp' | 'pin' | 'done';

export default function ResetPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [hasError, setHasError] = useState(false);

  function goBack() {
    if (step === 'otp') setStep('phone');
    else if (step === 'pin') setStep('otp');
  }

  function handlePhoneSubmit() {
    if (phone.trim().length >= 7) setStep('otp');
  }

  function handleOtpVerified() {
    setStep('pin');
  }

  function handleNewPin(val: string) {
    setNewPin(val);
    if (val.length === 6) setTimeout(() => setStep('done'), 150);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background px-6 py-12 safe-top">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        {step !== 'phone' && step !== 'done' ? (
          <button onClick={goBack} className="text-muted-foreground hover:text-foreground">
            <ChevronLeft size={24} />
          </button>
        ) : (
          <Link href="/login" className="text-muted-foreground hover:text-foreground">
            <ChevronLeft size={24} />
          </Link>
        )}
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <KeyRound size={20} className="text-primary" />
        </div>
        <div>
          <h1 className="font-bold text-lg">Reset PIN</h1>
          <p className="text-xs text-muted-foreground">
            {step === 'phone' && 'Step 1 of 3 — Verify phone'}
            {step === 'otp' && 'Step 2 of 3 — Enter code'}
            {step === 'pin' && 'Step 3 of 3 — New PIN'}
            {step === 'done' && 'Complete'}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center gap-8">
        {/* Step 1: Phone number */}
        {step === 'phone' && (
          <>
            <div className="text-center w-full">
              <h2 className="text-xl font-semibold">Enter your phone number</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We&apos;ll send a verification code
              </p>
            </div>
            <div className="w-full max-w-xs space-y-4">
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-border bg-card px-4 py-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none text-base"
                autoFocus
              />
              <Button
                className="w-full h-12"
                onClick={handlePhoneSubmit}
                disabled={phone.trim().length < 7}
              >
                Send Code
              </Button>
            </div>
          </>
        )}

        {/* Step 2: OTP */}
        {step === 'otp' && (
          <div className="w-full max-w-xs">
            <OtpStep
              phone={phone}
              onVerified={handleOtpVerified}
              onBack={() => setStep('phone')}
            />
          </div>
        )}

        {/* Step 3: New PIN */}
        {step === 'pin' && (
          <>
            <div className="text-center">
              <h2 className="text-xl font-semibold">Set new PIN</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose a 6-digit PIN
              </p>
            </div>
            <PinPad value={newPin} onChange={handleNewPin} hasError={hasError} />
          </>
        )}

        {/* Done */}
        {step === 'done' && (
          <div className="flex flex-col items-center gap-6 pt-10">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 ring-2 ring-primary/30">
              <KeyRound size={36} className="text-primary" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold">PIN Reset!</h2>
              <p className="mt-2 text-muted-foreground text-sm">
                Your PIN has been updated successfully.
              </p>
            </div>
            <Button className="w-full max-w-xs h-12" onClick={() => router.push('/login')}>
              Back to Login
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
