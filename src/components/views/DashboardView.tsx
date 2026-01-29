import { Database, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { QualityGauge } from '@/components/dashboard/QualityGauge';
import { JobCard } from '@/components/dashboard/JobCard';
import { AIAnalysisCard } from '@/components/dashboard/AIAnalysisCard';
import { ColumnStatsTable } from '@/components/dashboard/ColumnStatsTable';
import { mockJobs, mockCurrentProfile } from '@/data/mockData';
import { ProfileJob } from '@/types/profile';

interface DashboardViewProps {
  onJobSelect: (job: ProfileJob) => void;
}

export function DashboardView({ onJobSelect }: DashboardViewProps) {
  const completedJobs = mockJobs.filter(j => j.status === 'completed');
  const avgScore = Math.round(
    completedJobs.reduce((acc, j) => acc + (j.qualityScore || 0), 0) / completedJobs.length
  );

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <StatsCard
          title="Total Profiles"
          value={mockJobs.length}
          icon={Database}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Completed"
          value={completedJobs.length}
          icon={CheckCircle}
          variant="success"
        />
        <StatsCard
          title="Issues Found"
          value="24"
          subtitle="Across all profiles"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatsCard
          title="Avg Quality Score"
          value={avgScore}
          icon={Activity}
          variant="primary"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-6">
        {/* Quality Overview */}
        <div className="glass-card rounded-xl p-6 animate-slide-up">
          <h3 className="font-semibold mb-6">Quality Overview</h3>
          <div className="flex justify-center mb-6">
            <QualityGauge score={avgScore} label="Average Score" size="lg" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <QualityGauge score={mockCurrentProfile.completeness} label="Completeness" size="sm" />
            <QualityGauge score={mockCurrentProfile.accuracy} label="Accuracy" size="sm" />
            <QualityGauge score={mockCurrentProfile.consistency} label="Consistency" size="sm" />
            <QualityGauge score={mockCurrentProfile.validity} label="Validity" size="sm" />
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="col-span-2 space-y-4">
          <h3 className="font-semibold">Recent Profile Jobs</h3>
          <div className="grid grid-cols-2 gap-4">
            {mockJobs.slice(0, 4).map((job) => (
              <JobCard key={job.id} job={job} onSelect={onJobSelect} />
            ))}
          </div>
        </div>
      </div>

      {/* AI Analysis Section */}
      <div className="grid grid-cols-2 gap-6">
        <AIAnalysisCard profile={mockCurrentProfile} />
        <ColumnStatsTable columns={mockCurrentProfile.columnStats} />
      </div>
    </div>
  );
}

