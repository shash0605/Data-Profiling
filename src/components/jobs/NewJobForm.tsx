import { useState } from 'react';
import { Database, Play, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface NewJobFormProps {
  onJobCreated: () => void;
}

export function NewJobForm({ onJobCreated }: NewJobFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    tableName: '',
    connectionString: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.tableName) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate job creation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success('Profile job created successfully!', {
      description: `Started profiling ${formData.tableName}`,
    });
    
    setIsSubmitting(false);
    setFormData({ name: '', tableName: '', connectionString: '', description: '' });
    onJobCreated();
  };

  return (
    <div className="glass-card rounded-xl p-6 max-w-2xl animate-slide-up">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Database className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold text-foreground">Create New Profile Job</h2>
          <p className="text-xs text-muted-foreground">Connect to a database table for AI analysis</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Job Name *</Label>
            <Input
              id="name"
              placeholder="e.g., Customer Data Profile"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-input border-border"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="tableName">Table Name *</Label>
            <Input
              id="tableName"
              placeholder="e.g., customers"
              value={formData.tableName}
              onChange={(e) => setFormData({ ...formData, tableName: e.target.value })}
              className="bg-input border-border font-mono"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="connectionString">Connection String (Optional)</Label>
          <Input
            id="connectionString"
            type="password"
            placeholder="postgresql://user:password@host:5432/database"
            value={formData.connectionString}
            onChange={(e) => setFormData({ ...formData, connectionString: e.target.value })}
            className="bg-input border-border font-mono"
          />
          <p className="text-xs text-muted-foreground">
            Leave empty to use the default connection
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description (Optional)</Label>
          <Textarea
            id="description"
            placeholder="Add notes about what you're looking to analyze..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="bg-input border-border min-h-[100px]"
          />
        </div>

        <div className="pt-4 border-t border-border">
          <Button 
            type="submit" 
            variant="glow" 
            size="lg" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating Job...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start Profiling
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
