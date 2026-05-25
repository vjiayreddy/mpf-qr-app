'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PinPad } from './PinPad';
import { Phone, RefreshCw } from 'lucide-react';

interface OtpStepProps {
  phone: string;
  onVerified: () => void;
  onBack: () => void;
}

export function OtpStep({ phone, onVerified, onBack }: OtpStepProps) {
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  function handleResend() {
    setCountdown(60);
    setCanResend(false);
    setOtp('');
  }

  function handleVerify() {
    // Mock: any 6-digit OTP works
    if (otp.length === 6) {
      onVerified();
    } else {
      setHasError(true);
      setTimeout(() => setHasError(false), 600);
    }
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <Phone size={28} className="text-primary" />
      </div>

      <div className="text-center">
        <p className="text-muted-foreground text-sm">
          We sent a 6-digit code to
        </p>
        <p className="font-semibold text-foreground">{phone}</p>
      </div>

      <PinPad value={otp} onChange={setOtp} hasError={hasError} />

      <Button
        className="w-full"
        onClick={handleVerify}
        disabled={otp.length < 6}
      >
        Verify Code
      </Button>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {canResend ? (
          <button
            onClick={handleResend}
            className="flex items-center gap-1 text-primary font-medium"
          >
            <RefreshCw size={14} />
            Resend code
          </button>
        ) : (
          <span>Resend in {countdown}s</span>
        )}
      </div>

      <button
        onClick={onBack}
        className="text-sm text-muted-foreground underline underline-offset-4"
      >
        Use a different number
      </button>
    </div>
  );
}
