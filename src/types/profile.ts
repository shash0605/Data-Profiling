export interface ProfileJob {
  id: string;
  name: string;
  tableName: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
  qualityScore?: number;
  rowCount?: number;
  columnCount?: number;
}

export interface ProfileResult {
  id: string;
  jobId: string;
  qualityScore: number;
  completeness: number;
  accuracy: number;
  consistency: number;
  uniqueness: number;
  validity: number;
  aiAnalysis: string;
  columnStats: ColumnStat[];
  createdAt: Date;
}

export interface ColumnStat {
  name: string;
  type: string;
  nullCount: number;
  nullPercentage: number;
  uniqueCount: number;
  uniquePercentage: number;
  min?: string | number;
  max?: string | number;
  mean?: number;
  issues: string[];
}

export interface ProfileComparison {
  currentProfile: ProfileResult;
  previousProfile: ProfileResult;
  scoreDelta: number;
  improvements: string[];
  regressions: string[];
}
