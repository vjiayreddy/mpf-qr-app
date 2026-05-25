'use client';

import { useEffect, useRef, useState } from 'react';
import { CameraOff, Loader2 } from 'lucide-react';

interface ScannerOverlayProps {
  isScanning: boolean;
  onCameraReady?: () => void;
}

export function ScannerOverlay({ isScanning, onCameraReady }: ScannerOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<'loading' | 'active' | 'denied' | 'unavailable'>('loading');

  useEffect(() => {
    let mounted = true;

    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus('unavailable');
        return;
      }

      try {
        // Prefer rear camera on mobile
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (!mounted) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            setStatus('active');
            onCameraReady?.();
          };
        }
      } catch (err: unknown) {
        if (!mounted) return;
        const error = err as { name?: string };
        if (error?.name === 'NotAllowedError' || error?.name === 'PermissionDeniedError') {
          setStatus('denied');
        } else {
          setStatus('unavailable');
        }
      }
    }

    startCamera();

    return () => {
      mounted = false;
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [onCameraReady]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Live camera feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Loading state */}
      {status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black">
          <Loader2 size={32} className="animate-spin text-green-400" />
          <p className="text-sm text-zinc-400">Starting camera…</p>
        </div>
      )}

      {/* Error states */}
      {(status === 'denied' || status === 'unavailable') && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black px-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800">
            <CameraOff size={28} className="text-zinc-400" />
          </div>
          <div>
            <p className="font-semibold text-white">
              {status === 'denied' ? 'Camera access denied' : 'Camera unavailable'}
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              {status === 'denied'
                ? 'Allow camera access in your browser settings and reload.'
                : 'No camera found on this device.'}
            </p>
          </div>
          {status === 'denied' && (
            <button
              onClick={() => window.location.reload()}
              className="rounded-full border border-zinc-700 px-5 py-2 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors"
            >
              Reload page
            </button>
          )}
        </div>
      )}

      {/* Dark overlay with scanning hole — only show when camera is active */}
      {status === 'active' && (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Four quadrant overlays creating a transparent center */}
          <div className="absolute top-0 left-0 right-0 h-[calc(50%-115px)] bg-black/65" />
          <div className="absolute bottom-0 left-0 right-0 h-[calc(50%-115px)] bg-black/65" />
          <div className="absolute left-0 top-[calc(50%-115px)] bottom-[calc(50%-115px)] w-[calc(50%-115px)] bg-black/65" />
          <div className="absolute right-0 top-[calc(50%-115px)] bottom-[calc(50%-115px)] w-[calc(50%-115px)] bg-black/65" />

          {/* Scanning frame */}
          <div className="relative h-[230px] w-[230px]">
            {/* Corner brackets only — no border on the frame itself */}
            <span className="absolute top-0 left-0 h-8 w-8 rounded-tl-2xl border-t-[3px] border-l-[3px] border-green-400" />
            <span className="absolute top-0 right-0 h-8 w-8 rounded-tr-2xl border-t-[3px] border-r-[3px] border-green-400" />
            <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-2xl border-b-[3px] border-l-[3px] border-green-400" />
            <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-2xl border-b-[3px] border-r-[3px] border-green-400" />

            {/* Sweeping scan line */}
            {isScanning && (
              <div className="absolute inset-x-3 top-0 h-full overflow-hidden">
                <div className="scan-line absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-green-400 to-transparent shadow-[0_0_10px_3px_rgba(74,222,128,0.5)]" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom hint */}
      {status === 'active' && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <span className="rounded-full bg-black/50 px-4 py-2 text-xs text-zinc-300 backdrop-blur-sm tracking-wide">
            Align QR code within the frame
          </span>
        </div>
      )}
    </div>
  );
}
