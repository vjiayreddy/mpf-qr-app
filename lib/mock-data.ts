export type ProductStatus = 'pending' | 'synced' | 'error';

export interface MockProduct {
  id: number;
  code: string;
  name: string;
  description: string;
  size: string;
  color: string;
  quantity: number;
  status: ProductStatus;
  scannedAt: number;
}

export interface SyncLogEntry {
  id: number;
  count: number;
  status: 'success' | 'failed';
  timestamp: number;
}

export const mockProducts: MockProduct[] = [
  {
    id: 1,
    code: 'CLT-10042',
    name: "Men's Slim Fit Chinos",
    description: 'Khaki slim fit chinos for everyday wear',
    size: '32×30',
    color: 'Khaki',
    quantity: 4,
    status: 'pending',
    scannedAt: Date.now() - 2 * 60 * 1000,
  },
  {
    id: 2,
    code: 'CLT-20018',
    name: "Women's Floral Midi Dress",
    description: 'Lightweight summer floral print midi dress',
    size: 'M',
    color: 'Sky Blue',
    quantity: 2,
    status: 'synced',
    scannedAt: Date.now() - 10 * 60 * 1000,
  },
  {
    id: 3,
    code: 'CLT-30091',
    name: 'Unisex Fleece Hoodie',
    description: 'Cozy pullover fleece hoodie for all seasons',
    size: 'L',
    color: 'Black',
    quantity: 6,
    status: 'error',
    scannedAt: Date.now() - 60 * 60 * 1000,
  },
  {
    id: 4,
    code: 'CLT-40055',
    name: 'Kids Denim Jacket',
    description: 'Classic washed denim jacket for kids',
    size: '6–8 yrs',
    color: 'Light Blue',
    quantity: 3,
    status: 'pending',
    scannedAt: Date.now() - 25 * 60 * 1000,
  },
  {
    id: 5,
    code: 'CLT-50033',
    name: "Women's Yoga Leggings",
    description: 'High-waist 4-way stretch performance leggings',
    size: 'S',
    color: 'Charcoal',
    quantity: 10,
    status: 'synced',
    scannedAt: Date.now() - 3 * 60 * 60 * 1000,
  },
  {
    id: 6,
    code: 'CLT-60077',
    name: "Men's Linen Shirt",
    description: 'Breathable relaxed-fit linen shirt',
    size: 'XL',
    color: 'Off White',
    quantity: 5,
    status: 'pending',
    scannedAt: Date.now() - 45 * 60 * 1000,
  },
];

export const mockSyncLog: SyncLogEntry[] = [
  { id: 1, count: 8, status: 'success', timestamp: Date.now() - 5 * 60 * 1000 },
  { id: 2, count: 3, status: 'failed', timestamp: Date.now() - 30 * 60 * 1000 },
  { id: 3, count: 12, status: 'success', timestamp: Date.now() - 2 * 60 * 60 * 1000 },
  { id: 4, count: 5, status: 'success', timestamp: Date.now() - 4 * 60 * 60 * 1000 },
  { id: 5, count: 2, status: 'success', timestamp: Date.now() - 6 * 60 * 60 * 1000 },
];

export const mockScannedProduct: MockProduct = {
  id: 99,
  code: 'CLT-99001',
  name: "Women's Oversized Blazer",
  description: 'Relaxed fit double-button blazer',
  size: 'S',
  color: 'Camel Brown',
  quantity: 1,
  status: 'pending',
  scannedAt: Date.now(),
};

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
