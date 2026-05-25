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
        <p className="font-semibold text-sm truncate">{product.name}</p>
        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
          <span className="rounded-md bg-secondary border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {product.size}
          </span>
          <span className="rounded-md bg-secondary border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            {product.color}
          </span>
          <span className="text-border text-[10px]">·</span>
          <span className="text-[10px] text-muted-foreground">{formatRelativeTime(product.scannedAt)}</span>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground/60 mt-0.5 block">{product.code}</span>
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
