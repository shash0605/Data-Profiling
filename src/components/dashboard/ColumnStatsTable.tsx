import { AlertTriangle } from 'lucide-react';
import { ColumnStat } from '@/types/profile';
import { cn } from '@/lib/utils';

interface ColumnStatsTableProps {
  columns: ColumnStat[];
}

export function ColumnStatsTable({ columns }: ColumnStatsTableProps) {
  return (
    <div className="glass-card rounded-xl overflow-hidden animate-slide-up">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Column Statistics</h3>
        <p className="text-xs text-muted-foreground mt-1">Detailed breakdown by column</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Column</th>
              <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Type</th>
              <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">Null %</th>
              <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">Unique %</th>
              <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Issues</th>
            </tr>
          </thead>
          <tbody>
            {columns.map((col, index) => (
              <tr 
                key={col.name} 
                className={cn(
                  'border-b border-border/50 hover:bg-muted/20 transition-colors',
                  index % 2 === 0 ? 'bg-transparent' : 'bg-muted/10'
                )}
              >
                <td className="px-4 py-3">
                  <span className="font-mono text-sm text-foreground">{col.name}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground font-mono">
                    {col.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={cn(
                    'text-sm font-medium',
                    col.nullPercentage > 10 ? 'text-warning' : 'text-muted-foreground'
                  )}>
                    {col.nullPercentage}%
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-sm font-medium text-muted-foreground">
                    {col.uniquePercentage}%
                  </span>
                </td>
                <td className="px-4 py-3">
                  {col.issues.length > 0 ? (
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
                      <span className="text-xs text-warning">{col.issues[0]}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-success">No issues</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
