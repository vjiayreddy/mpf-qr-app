'use client';

import { MockProduct } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { QrCode, Package, Ruler, Palette, CheckCircle2, X } from 'lucide-react';

interface ScanResultCardProps {
  product: MockProduct;
  onSave: () => void;
  onDiscard: () => void;
}

export function ScanResultCard({ product, onSave, onDiscard }: ScanResultCardProps) {
  return (
    <div className="bg-card rounded-t-3xl p-6 space-y-5 animate-in slide-in-from-bottom duration-300">
      {/* Handle bar */}
      <div className="flex justify-center">
        <div className="h-1 w-12 rounded-full bg-border" />
      </div>

      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
          <QrCode size={22} className="text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground font-mono">{product.code}</p>
          <h3 className="font-bold text-lg leading-tight truncate">{product.name}</h3>
        </div>
      </div>

      {/* Details */}
      <div className="rounded-xl bg-secondary p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Package size={14} className="text-muted-foreground shrink-0" />
          <span className="text-sm text-foreground font-medium">{product.description}</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Ruler size={14} className="shrink-0" />
            <span>Size</span>
          </div>
          <span className="font-semibold text-sm">{product.size}</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Palette size={14} className="shrink-0" />
            <span>Color</span>
          </div>
          <span className="font-semibold text-sm">{product.color}</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="text-sm text-muted-foreground">Quantity</span>
          <span className="font-bold text-primary text-lg">{product.quantity}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          className="h-12 border-border"
          onClick={onDiscard}
        >
          <X size={16} className="mr-1" />
          Discard
        </Button>
        <Button className="h-12" onClick={onSave}>
          <CheckCircle2 size={16} className="mr-1" />
          Save
        </Button>
      </div>
    </div>
  );
}
