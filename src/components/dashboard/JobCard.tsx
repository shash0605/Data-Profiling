import { Clock, CheckCircle, XCircle, Loader2, Timer } from 'lucide-react';
import { ProfileJob } from '@/types/profile';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface JobCardProps {
  job: ProfileJob;
  onSelect: (job: ProfileJob) => void;
}

export function JobCard({ job, onSelect }: JobCardProps) {
  const statusConfig = {
    pending: { icon: Timer, label: 'Pending', className: 'bg-slate-800 text-slate-400' },
    running: { icon: Loader2, label: 'Running', className: 'bg-blue-500/20 text-blue-400' },
    completed: { icon: CheckCircle, label: 'Completed', className: 'bg-emerald-500/20 text-emerald-400' },
    failed: { icon: XCircle, label: 'Failed', className: 'bg-red-500/20 text-red-400' },
  };

  const status = statusConfig[job.status];
  const StatusIcon = status.icon;

  const formatDate = (date: any) => {
    const d = date instanceof Date ? date : new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getScoreColor = (score?: number) => {
    if (!score) return 'text-slate-500';
    if (score >= 90) return 'text-emerald-500';
    if (score >= 70) return 'text-blue-500';
    if (score >= 50) return 'text-amber-500';
    return 'text-red-500';
  };

  return (
    <div className="bg-[#161b22] border border-slate-800 rounded-xl p-5 hover:border-cyan-500/30 transition-all animate-in fade-in slide-in-from-bottom-2">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-white">{job.name}</h3>
          <p className="text-xs text-slate-500 font-mono">{job.tableName}</p>
        </div>
        <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium', status.className)}>
          <StatusIcon className={cn('w-3 h-3', job.status === 'running' && 'animate-spin')} />
          {status.label}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        <div><p className="text-[10px] text-slate-500">Rows</p><p className="text-xs font-bold text-white">{job.rowCount?.toLocaleString() || '-'}</p></div>
        <div><p className="text-[10px] text-slate-500">Cols</p><p className="text-xs font-bold text-white">{job.columnCount || '-'}</p></div>
        <div><p className="text-[10px] text-slate-500">Score</p><p className={cn('text-xs font-bold', getScoreColor(job.qualityScore))}>{job.qualityScore || '-'}</p></div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
          <Clock className="w-3 h-3" /> {formatDate(job.createdAt)}
        </div>
        {job.status === 'completed' && (
          <Button variant="ghost" size="sm" className="h-7 text-[10px] hover:bg-slate-800" onClick={() => onSelect(job)}>
            View Details
          </Button>
        )}
      </div>
    </div>
  );
}