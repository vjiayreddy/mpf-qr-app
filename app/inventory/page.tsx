'use client';

import { useState } from 'react';
import { Search, PackageOpen } from 'lucide-react';
import { mockProducts, MockProduct, ProductStatus } from '@/lib/mock-data';
import { FilterBar } from '@/components/inventory/FilterBar';
import { ProductCard } from '@/components/inventory/ProductCard';
import { TopBar } from '@/components/layout/TopBar';
import { AuthGuard } from '@/components/layout/AuthGuard';

type FilterValue = 'all' | ProductStatus;

export default function InventoryPage() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [search, setSearch] = useState('');

  const counts = {
    all: mockProducts.length,
    pending: mockProducts.filter((p) => p.status === 'pending').length,
    synced: mockProducts.filter((p) => p.status === 'synced').length,
    error: mockProducts.filter((p) => p.status === 'error').length,
  };

  const filtered: MockProduct[] = mockProducts.filter((p) => {
    const matchesFilter = filter === 'all' || p.status === filter;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <AuthGuard>
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top app bar */}
      <TopBar
        title="Inventory"
        subtitle="Scanned items"
        right={
          <span className="text-xs font-semibold text-muted-foreground tabular-nums">
            {filtered.length} items
          </span>
        }
      />

      {/* Sticky search + filter — sits below the sticky TopBar (~72px tall) */}
      <div className="sticky top-[72px] z-10 bg-background/95 backdrop-blur-sm px-4 pt-3 pb-3 border-b border-border space-y-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            placeholder="Search by name or code…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-card pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <FilterBar
          counts={counts}
          value={filter}
          onChange={(v) => setFilter(v as FilterValue)}
        />
      </div>

      {/* List */}
      <div className="flex-1 px-4 py-4 space-y-2">
        {filtered.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-card border border-border">
              <PackageOpen size={32} className="text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">No items found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {search
                  ? 'Try a different search term'
                  : filter !== 'all'
                  ? `No ${filter} items yet`
                  : 'Start scanning to add items'}
              </p>
            </div>
          </div>
        ) : (
          filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </div>
    </AuthGuard>
  );
}
