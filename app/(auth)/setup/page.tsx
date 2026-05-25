'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ScanLine, ChevronLeft, Check } from 'lucide-react';
import { PinPad } from '@/components/auth/PinPad';
import { Button } from '@/components/ui/button';

type Step = 'create' | 'confirm' | 'phone';

const STEPS: { id: Step; label: string }[] = [
  { id: 'create', label: 'Create PIN' },
  { id: 'confirm', label: 'Confirm PIN' },
  { id: 'phone', label: 'Recovery' },
];

export default function SetupPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('create');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [phone, setPhone] = useState('');
  const [hasError, setHasError] = useState(false);

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  function handleNewPin(val: string) {
    setNewPin(val);
    if (val.length === 6) {
      setTimeout(() => setStep('confirm'), 150);
    }
  }

  function handleConfirmPin(val: string) {
    setConfirmPin(val);
    if (val.length === 6) {
      if (val === newPin) {
        setTimeout(() => setStep('phone'), 150);
      } else {
        setHasError(true);
        setConfirmPin('');
        setTimeout(() => setHasError(false), 600);
      }
    }
  }

  function handleFinish() {
    router.push('/scan');
  }

  function goBack() {
    if (step === 'confirm') {
      setStep('create');
      setConfirmPin('');
    } else if (step === 'phone') {
      setStep('confirm');
      setConfirmPin('');
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background px-6 py-12 safe-top">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        {step !== 'create' && (
          <button onClick={goBack} className="text-muted-foreground hover:text-foreground">
            <ChevronLeft size={24} />
          </button>
        )}
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
          <ScanLine size={20} className="text-primary" />
        </div>
        <div>
          <h1 className="font-bold text-lg">Set Up PIN</h1>
          <p className="text-xs text-muted-foreground">Step {stepIndex + 1} of {STEPS.length}</p>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mb-10">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            className={`h-2 rounded-full transition-all duration-300 ${
              i < stepIndex
                ? 'w-6 bg-primary'
                : i === stepIndex
                ? 'w-8 bg-primary'
                : 'w-2 bg-border'
            }`}
          />
        ))}
      </div>

      {/* Step content */}
      <div className="flex flex-1 flex-col items-center gap-8">
        {step === 'create' && (
          <>
            <div className="text-center">
              <h2 className="text-xl font-semibold">Create your PIN</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose a 6-digit PIN to secure your app
              </p>
            </div>
            <PinPad value={newPin} onChange={handleNewPin} />
          </>
        )}

        {step === 'confirm' && (
          <>
            <div className="text-center">
              <h2 className="text-xl font-semibold">Confirm your PIN</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {hasError ? (
                  <span className="text-destructive">PINs don&apos;t match. Try again.</span>
                ) : (
                  'Enter your PIN again to confirm'
                )}
              </p>
            </div>
            <PinPad
              value={confirmPin}
              onChange={handleConfirmPin}
              hasError={hasError}
            />
          </>
        )}

        {step === 'phone' && (
          <>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Check size={28} className="text-primary" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold">PIN Created!</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Add a phone number for PIN recovery (optional)
              </p>
            </div>

            <div className="w-full max-w-xs space-y-4">
              <div className="relative">
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-border bg-card px-4 py-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none text-base"
                />
              </div>
              <Button className="w-full h-12 text-base font-semibold" onClick={handleFinish}>
                {phone ? 'Save & Continue' : 'Start Scanning'}
              </Button>
              {phone && (
                <button
                  onClick={handleFinish}
                  className="w-full text-sm text-muted-foreground underline underline-offset-4"
                >
                  Skip for now
                </button>
              )}
              {!phone && (
                <button
                  onClick={handleFinish}
                  className="w-full text-sm text-muted-foreground underline underline-offset-4"
                >
                  Skip phone number
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
