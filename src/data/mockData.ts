import { ProfileJob, ProfileResult } from '@/types/profile';

export const mockJobs: ProfileJob[] = [
  {
    id: '1',
    name: 'Customer Data Profile',
    tableName: 'customers',
    status: 'completed',
    createdAt: new Date('2024-01-15T10:00:00'),
    completedAt: new Date('2024-01-15T10:05:00'),
    qualityScore: 87,
    rowCount: 45230,
    columnCount: 18,
  },
  {
    id: '2',
    name: 'Transaction Analysis',
    tableName: 'transactions',
    status: 'completed',
    createdAt: new Date('2024-01-14T14:30:00'),
    completedAt: new Date('2024-01-14T14:45:00'),
    qualityScore: 92,
    rowCount: 128450,
    columnCount: 12,
  },
  {
    id: '3',
    name: 'Product Inventory',
    tableName: 'products',
    status: 'running',
    createdAt: new Date('2024-01-15T11:00:00'),
    rowCount: 8920,
    columnCount: 24,
  },
  {
    id: '4',
    name: 'User Sessions',
    tableName: 'sessions',
    status: 'pending',
    createdAt: new Date('2024-01-15T11:30:00'),
    rowCount: 520000,
    columnCount: 8,
  },
  {
    id: '5',
    name: 'Order History',
    tableName: 'orders',
    status: 'failed',
    createdAt: new Date('2024-01-13T09:00:00'),
    rowCount: 75000,
    columnCount: 15,
  },
];

// Inside src/data/mockData.ts
export const mockCurrentProfile: ProfileResult = {
  id: 'profile-1',
  jobId: '1',
  qualityScore: 0,
  completeness: 0,
  accuracy: 0,
  consistency: 0,
  uniqueness: 0,
  validity: 0,
  aiAnalysis: "Select a table and run analysis to generate AI insights.", // Change this line
  columnStats: [], 
  createdAt: new Date(),
};

export const mockPreviousProfile: ProfileResult = {
  id: 'profile-0',
  jobId: '0',
  qualityScore: 79,
  completeness: 88,
  accuracy: 82,
  consistency: 75,
  uniqueness: 85,
  validity: 78,
  aiAnalysis: 'Previous analysis from last month...',
  columnStats: mockCurrentProfile.columnStats.map(col => ({
    ...col,
    nullPercentage: col.nullPercentage + 3,
    issues: col.issues.length > 0 ? [...col.issues, 'Legacy issue'] : col.issues,
  })),
  createdAt: new Date('2024-01-01T10:05:00'),
};
