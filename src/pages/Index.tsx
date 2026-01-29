import { useState } from "react";
import { toast } from "sonner";
import { LayoutDashboard, Database, Search, Plus, Settings, TrendingUp } from "lucide-react";

import { JobCard } from "@/components/dashboard/JobCard";
import { AIAnalysisCard } from "@/components/dashboard/AIAnalysisCard";

import { mockJobs, mockCurrentProfile } from "@/data/mockData";
import { ProfileJob, ProfileResult } from "@/types/profile";

const Index = () => {
  const [jobs, setJobs] = useState<ProfileJob[]>(mockJobs);
  const [currentProfile, setCurrentProfile] = useState<ProfileResult>(mockCurrentProfile);
  const [tableName, setTableName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRunAnalysis = async () => {
    if (!tableName) {
      toast.error("Please enter a table name (e.g., 'users')");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("http://localhost:8000/profiling/job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ table_name: tableName }),
      });

      if (!response.ok) throw new Error("Table not found in database");

      const backendData = await response.json();

      const newJob: ProfileJob = {
        id: Date.now().toString(),
        name: `${backendData.table_name} Live Analysis`,
        tableName: backendData.table_name,
        status: "completed",
        createdAt: new Date(),
        completedAt: new Date(),
        qualityScore: backendData.data_quality_score,
        rowCount: backendData.row_count,
        columnCount: backendData.column_count,
      };

      // Bridge backend data to your ProfileResult interface
      const newResult: ProfileResult = {
        ...mockCurrentProfile, // Preserve UI structure
        jobId: newJob.id,
        qualityScore: backendData.data_quality_score,
        aiAnalysis: backendData.message, // Your Python logic message
        createdAt: new Date(),
      };

      setJobs([newJob, ...jobs]);
      setCurrentProfile(newResult);
      toast.success(`Analysis for ${tableName} completed!`);
      
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0a0e14] text-slate-300">
      <aside className="w-64 border-r border-slate-800 bg-[#0d1117] p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2 px-2">
          <TrendingUp className="text-cyan-500" />
          <h1 className="text-lg font-bold text-white">DataProfiler</h1>
        </div>
        <nav className="flex-1 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 bg-cyan-500/10 text-cyan-400 rounded-xl cursor-pointer">
            <LayoutDashboard size={18} /> <span className="text-sm font-medium">Dashboard</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl cursor-pointer"><Database size={18} /><span className="text-sm">Profile Jobs</span></div>
        </nav>
      </aside>

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
            <p className="text-sm text-slate-500">Real-time database health metrics</p>
          </div>
          <div className="flex gap-3">
            <input 
              className="bg-[#161b22] border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-cyan-500"
              placeholder="Table name..."
              value={tableName}
              onChange={(e) => setTableName(e.target.value)}
            />
            <button onClick={handleRunAnalysis} disabled={isLoading} className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-xl text-sm font-medium flex items-center gap-2">
              <Plus size={16} /> {isLoading ? "Analyzing..." : "New Job"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-8">
            <AIAnalysisCard profile={currentProfile} />
          </div>
          <div className="col-span-4 space-y-4">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recent Jobs</h3>
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} onSelect={(j) => setCurrentProfile({...currentProfile, qualityScore: j.qualityScore || 0, aiAnalysis: `Viewing analysis for ${j.tableName}`})} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;