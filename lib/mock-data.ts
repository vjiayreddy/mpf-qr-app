export type ProductStatus = 'pending' | 'synced' | 'error';

export interface MockProduct {
  id: number;
  code: string;
  name: string;
  description: string;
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
    code: 'QR-10042',
    name: 'Widget Pro Max',
    description: 'Industrial grade widget for assembly line B',
    quantity: 3,
    status: 'pending',
    scannedAt: Date.now() - 2 * 60 * 1000,
  },
  {
    id: 2,
    code: 'QR-20018',
    name: 'Bolt Assembly Kit',
    description: 'M8 hex bolts with washers, pack of 50',
    quantity: 1,
    status: 'synced',
    scannedAt: Date.now() - 10 * 60 * 1000,
  },
  {
    id: 3,
    code: 'QR-30091',
    name: 'Sensor Module v2',
    description: 'Pressure sensor with I2C interface',
    quantity: 5,
    status: 'error',
    scannedAt: Date.now() - 60 * 60 * 1000,
  },
  {
    id: 4,
    code: 'QR-40055',
    name: 'Cable Harness 2M',
    description: 'Power distribution harness for panel units',
    quantity: 2,
    status: 'pending',
    scannedAt: Date.now() - 25 * 60 * 1000,
  },
  {
    id: 5,
    code: 'QR-50033',
    name: 'Filter Cartridge',
    description: 'HEPA air filter replacement unit',
    quantity: 8,
    status: 'synced',
    scannedAt: Date.now() - 3 * 60 * 60 * 1000,
  },
  {
    id: 6,
    code: 'QR-60077',
    name: 'Motor Controller Board',
    description: '24V DC motor controller with USB config',
    quantity: 1,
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
  code: 'QR-99001',
  name: 'Pump Assembly Unit',
  description: 'High-pressure hydraulic pump, 3000 PSI rated',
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
