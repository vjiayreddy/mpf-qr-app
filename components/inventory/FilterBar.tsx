'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductStatus } from '@/lib/mock-data';

interface FilterBarProps {
  counts: Record<string, number>;
  value: string;
  onChange: (val: string) => void;
}

const FILTERS: { value: string; label: string; status?: ProductStatus }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending', status: 'pending' },
  { value: 'synced', label: 'Synced', status: 'synced' },
  { value: 'error', label: 'Error', status: 'error' },
];

export function FilterBar({ counts, value, onChange }: FilterBarProps) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList className="w-full bg-card border border-border rounded-xl p-1 h-auto">
        {FILTERS.map(({ value: v, label, status }) => {
          const count = status ? counts[status] ?? 0 : counts.all ?? 0;
          return (
            <TabsTrigger
              key={v}
              value={v}
              className="flex-1 rounded-lg text-xs data-[state=active]:bg-primary data-[state=active]:text-black data-[state=active]:font-semibold py-2"
            >
              {label}
              {count > 0 && (
                <span
                  className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold
                    ${v === value
                      ? 'bg-black/20 text-current'
                      : status === 'pending'
                      ? 'bg-amber-500/20 text-amber-400'
                      : status === 'error'
                      ? 'bg-destructive/20 text-destructive'
                      : 'bg-border text-muted-foreground'
                    }`}
                >
                  {count}
                </span>
              )}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </Tabs>
  );
}
