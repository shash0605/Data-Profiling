import { ProfileComparisonView } from '@/components/compare/ProfileComparisonView';
import { mockCurrentProfile, mockPreviousProfile } from '@/data/mockData';

export function CompareView() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Profile Comparison</h2>
        <p className="text-muted-foreground">Compare current profile against previous snapshots</p>
      </div>

      <ProfileComparisonView 
        current={mockCurrentProfile} 
        previous={mockPreviousProfile} 
      />
    </div>
  );
}
