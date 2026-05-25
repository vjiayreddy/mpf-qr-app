'use client';

import { MockProduct, formatRelativeTime } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { QrCode, ChevronRight } from 'lucide-react';

interface ProductCardProps {
  product: MockProduct;
}

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    classes: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  },
  synced: {
    label: 'Synced',
    classes: 'bg-primary/15 text-primary border-primary/20',
  },
  error: {
    label: 'Error',
    classes: 'bg-destructive/15 text-destructive border-destructive/20',
  },
};

export function ProductCard({ product }: ProductCardProps) {
  const { label, classes } = STATUS_CONFIG[product.status];

  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 active:bg-secondary transition-colors">
      {/* Icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
        <QrCode size={18} className="text-muted-foreground" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-semibold text-sm truncate">{product.name}</p>
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="font-mono text-xs text-muted-foreground">{product.code}</span>
          <span className="text-border">·</span>
          <span className="text-xs text-muted-foreground">{formatRelativeTime(product.scannedAt)}</span>
        </div>
      </div>

      {/* Status + arrow */}
      <div className="flex items-center gap-2 shrink-0">
        <Badge className={`text-[10px] px-2 py-0.5 border font-semibold ${classes}`}>
          {label}
        </Badge>
        <ChevronRight size={14} className="text-muted-foreground" />
      </div>
    </div>
  );
}
