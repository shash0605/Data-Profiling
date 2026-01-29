import { NewJobForm } from '@/components/jobs/NewJobForm';

interface NewJobViewProps {
  onJobCreated: () => void;
}

export function NewJobView({ onJobCreated }: NewJobViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Create New Profile Job</h2>
        <p className="text-muted-foreground">Set up a new data profiling and analysis job</p>
      </div>

      <NewJobForm onJobCreated={onJobCreated} />
    </div>
  );
}
