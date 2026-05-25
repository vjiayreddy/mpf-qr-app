'use client';

import { useState } from 'react';
import { Layers, Zap, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ScannerOverlay } from '@/components/scanner/ScannerOverlay';
import { ScanResultCard } from '@/components/scanner/ScanResultCard';
import { mockScannedProduct } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { AuthGuard } from '@/components/layout/AuthGuard';
import { clearAuthenticated } from '@/lib/auth';

export default function ScanPage() {
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(true);
  const [batchMode, setBatchMode] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [scanCount, setScanCount] = useState(0);
  const [cameraReady, setCameraReady] = useState(false);

  function handleLogout() {
    clearAuthenticated();
    router.replace('/login');
  }

  function handleMockScan() {
    if (showResult || !cameraReady) return;
    setIsScanning(false);
    setShowResult(true);
  }

  function handleSave() {
    setScanCount((c) => c + 1);
    setShowResult(false);
    toast.success(`${mockScannedProduct.name} saved`, {
      description: `Code: ${mockScannedProduct.code}`,
    });
    setTimeout(() => setIsScanning(true), 300);
  }

  function handleDiscard() {
    setShowResult(false);
    setIsScanning(true);
    toast.info('Scan discarded');
  }

  return (
    <AuthGuard>
    <div className="flex h-[100dvh] flex-col bg-black">
      {/* Top bar — overlays on camera, always dark */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 safe-top bg-gradient-to-b from-black/70 to-transparent">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white tracking-wide">Scanner</span>
          {scanCount > 0 && (
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs font-semibold">
              {scanCount} saved
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Batch mode toggle */}
          <button
            onClick={() => setBatchMode((b) => !b)}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all
              ${batchMode
                ? 'bg-green-500 text-black shadow-[0_0_12px_rgba(74,222,128,0.4)]'
                : 'bg-white/10 text-white/80 hover:bg-white/20 backdrop-blur-sm'
              }`}
          >
            <Layers size={13} />
            Batch
          </button>

          <button className="rounded-full bg-white/10 p-2 text-white/80 hover:bg-white/20 backdrop-blur-sm transition-colors">
            <Zap size={18} />
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            aria-label="Sign out"
            className="rounded-full bg-white/10 p-2 text-white/80 hover:bg-red-500/30 hover:text-red-300 backdrop-blur-sm transition-colors"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Camera fills remaining space */}
      <div className="flex-1 relative -mt-12" onClick={handleMockScan}>
        <ScannerOverlay isScanning={isScanning} onCameraReady={() => setCameraReady(true)} />

        {/* Demo tap hint — shown after camera is ready */}
        {cameraReady && !showResult && (
          <div className="absolute top-20 left-0 right-0 flex justify-center pointer-events-none z-10">
            <span className="rounded-full bg-black/40 backdrop-blur-sm px-3 py-1.5 text-[11px] text-white/50 tracking-wide">
              Tap to simulate a scan result
            </span>
          </div>
        )}
      </div>

      {/* Slide-up result card */}
      {showResult && (
        <div className="absolute bottom-0 left-0 right-0 z-50">
          <button
            className="absolute inset-0 -top-[100vh] bg-black/50"
            onClick={handleDiscard}
          />
          <ScanResultCard
            product={mockScannedProduct}
            onSave={handleSave}
            onDiscard={handleDiscard}
          />
        </div>
      )}
    </div>
    </AuthGuard>
  );
}
