import { Sparkles } from 'lucide-react';
import { ProfileResult } from '@/types/profile';

interface AIAnalysisCardProps {
  profile: ProfileResult;
}

export function AIAnalysisCard({ profile }: AIAnalysisCardProps) {
  const renderContent = (content: string) => {
    if (!content) return <p className="text-slate-500">Waiting for data analysis...</p>;

    if (!content.includes('##') && !content.includes('- ')) {
      return <p className="text-slate-400 leading-relaxed text-sm italic">"{content}"</p>;
    }

    const lines = content.split('\n');
    return lines.map((line, index) => {
      if (line.startsWith('## ')) return <h2 key={index} className="text-lg font-bold text-white mt-4 mb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={index} className="text-md font-semibold text-white mt-3 mb-1">{line.replace('### ', '')}</h3>;
      if (line.startsWith('- ')) return <li key={index} className="text-slate-400 ml-4 mb-1 text-sm list-disc">{line.replace('- ', '')}</li>;
      return <p key={index} className="text-slate-400 mb-2 text-sm">{line}</p>;
    });
  };

  return (
    <div className="bg-[#161b22] border border-slate-800 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
        <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h2 className="font-semibold text-white">AI Analysis Insights</h2>
          <p className="text-[10px] text-slate-500">Automated quality patterns & recommendations</p>
        </div>
      </div>
      <div className="min-h-[200px]">
        {renderContent(profile.aiAnalysis)}
      </div>
    </div>
  );
}