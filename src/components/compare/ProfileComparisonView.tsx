import { ArrowUp, ArrowDown, Minus, TrendingUp, TrendingDown } from 'lucide-react';
import { ProfileResult } from '@/types/profile';
import { QualityGauge } from '@/components/dashboard/QualityGauge';
import { cn } from '@/lib/utils';

interface ProfileComparisonViewProps {
  current: ProfileResult;
  previous: ProfileResult;
}

export function ProfileComparisonView({ current, previous }: ProfileComparisonViewProps) {
  const scoreDelta = current.qualityScore - previous.qualityScore;
  
  const metrics = [
    { label: 'Completeness', current: current.completeness, previous: previous.completeness },
    { label: 'Accuracy', current: current.accuracy, previous: previous.accuracy },
    { label: 'Consistency', current: current.consistency, previous: previous.consistency },
    { label: 'Uniqueness', current: current.uniqueness, previous: previous.uniqueness },
    { label: 'Validity', current: current.validity, previous: previous.validity },
  ];

  const getDeltaIcon = (delta: number) => {
    if (delta > 0) return <ArrowUp className="w-4 h-4 text-success" />;
    if (delta < 0) return <ArrowDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getDeltaClass = (delta: number) => {
    if (delta > 0) return 'text-success';
    if (delta < 0) return 'text-destructive';
    return 'text-muted-foreground';
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-6">Overall Quality Score Comparison</h3>
        
        <div className="flex items-center justify-around">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Previous Profile</p>
            <QualityGauge score={previous.qualityScore} label="Previous" size="md" />
            <p className="text-xs text-muted-foreground mt-2">
              {previous.createdAt.toLocaleDateString()}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2">
            {scoreDelta >= 0 ? (
              <TrendingUp className="w-8 h-8 text-success" />
            ) : (
              <TrendingDown className="w-8 h-8 text-destructive" />
            )}
            <span className={cn(
              'text-2xl font-bold',
              scoreDelta >= 0 ? 'text-success' : 'text-destructive'
            )}>
              {scoreDelta >= 0 ? '+' : ''}{scoreDelta}
            </span>
            <span className="text-xs text-muted-foreground">Point Change</span>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Current Profile</p>
            <QualityGauge score={current.qualityScore} label="Current" size="md" />
            <p className="text-xs text-muted-foreground mt-2">
              {current.createdAt.toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>


      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-6">Detailed Metrics Comparison</h3>
        
        <div className="space-y-4">
          {metrics.map((metric) => {
            const delta = metric.current - metric.previous;
            
            return (
              <div key={metric.label} className="flex items-center gap-4">
                <div className="w-32 text-sm text-muted-foreground">{metric.label}</div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-muted-foreground/50 rounded-full transition-all duration-500"
                        style={{ width: `${metric.previous}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {metric.previous}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          'h-full rounded-full transition-all duration-500',
                          metric.current >= 90 ? 'bg-success' :
                          metric.current >= 70 ? 'bg-primary' :
                          metric.current >= 50 ? 'bg-warning' : 'bg-destructive'
                        )}
                        style={{ width: `${metric.current}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-12 text-right">
                      {metric.current}%
                    </span>
                  </div>
                </div>

                <div className={cn('flex items-center gap-1 w-20', getDeltaClass(delta))}>
                  {getDeltaIcon(delta)}
                  <span className="text-sm font-medium">
                    {delta >= 0 ? '+' : ''}{delta}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card rounded-xl p-5 border-success/20">
          <h4 className="font-medium text-success mb-3 flex items-center gap-2">
            <ArrowUp className="w-4 h-4" />
            Improvements
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {metrics.filter(m => m.current > m.previous).map(m => (
              <li key={m.label}>• {m.label}: +{m.current - m.previous}%</li>
            ))}
            {metrics.filter(m => m.current > m.previous).length === 0 && (
              <li>No improvements detected</li>
            )}
          </ul>
        </div>

        <div className="glass-card rounded-xl p-5 border-destructive/20">
          <h4 className="font-medium text-destructive mb-3 flex items-center gap-2">
            <ArrowDown className="w-4 h-4" />
            Regressions
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {metrics.filter(m => m.current < m.previous).map(m => (
              <li key={m.label}>• {m.label}: {m.current - m.previous}%</li>
            ))}
            {metrics.filter(m => m.current < m.previous).length === 0 && (
              <li>No regressions detected</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
