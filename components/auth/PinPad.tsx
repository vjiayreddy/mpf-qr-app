'use client';

import { useRef, useEffect } from 'react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

interface PinPadProps {
  value: string;
  onChange: (val: string) => void;
  maxLength?: number;
  hasError?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
}

export function PinPad({
  value,
  onChange,
  maxLength = 6,
  hasError = false,
  disabled = false,
  autoFocus = true,
}: PinPadProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasError && containerRef.current) {
      containerRef.current.classList.add('shake');
      const timer = setTimeout(() => {
        containerRef.current?.classList.remove('shake');
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [hasError]);

  return (
    <div ref={containerRef} className="flex justify-center">
      <InputOTP
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        disabled={disabled}
        autoFocus={autoFocus}
      >
        <InputOTPGroup className="gap-3">
          {Array.from({ length: maxLength }).map((_, i) => (
            <InputOTPSlot
              key={i}
              index={i}
              className={`h-14 w-11 rounded-xl border-2 bg-card text-xl font-bold transition-colors
                ${hasError ? 'border-destructive text-destructive' : 'border-border focus-within:border-primary'}`}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}
