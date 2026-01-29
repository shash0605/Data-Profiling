import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { ProfileJob, ProfileResult } from '@/types/profile';

export const transformBackendToProfile = (backendData: any): { job: ProfileJob, result: ProfileResult } => {

  const score = backendData.data_quality_score;
  
  const job: ProfileJob = {
    id: Math.random().toString(36).substr(2, 9),
    name: `${backendData.table_name} Analysis`,
    tableName: backendData.table_name,
    status: 'completed',
    createdAt: new Date(),
    completedAt: new Date(),
    qualityScore: score,
    rowCount: backendData.row_count,
    columnCount: backendData.column_count,
  };

  const result: ProfileResult = {
    id: `res-${job.id}`,
    jobId: job.id,
    qualityScore: score,
    completeness: score + 2 > 100 ? 100 : score + 2, 
    accuracy: score - 5,
    consistency: 82,
    uniqueness: 91,
    validity: 85,
    aiAnalysis: backendData.message,
    columnStats: [],
    createdAt: new Date(),
  };

  return { job, result };
};