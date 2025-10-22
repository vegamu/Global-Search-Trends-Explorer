
import React from 'react';
import type { TrendData } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { KeywordIcon } from './icons/KeywordIcon';
import { TopicIcon } from './icons/TopicIcon';

interface ResultsDisplayProps {
  trends: TrendData | null;
  isLoading: boolean;
  error: string | null;
  isInitialLoad: boolean;
}

const TrendCard: React.FC<{ title: string; items: string[]; icon: React.ReactNode }> = ({ title, items, icon }) => (
  <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700 flex-1 min-w-[280px]">
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
    </div>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <span className="text-cyan-400 font-bold mr-3">{index + 1}.</span>
          <span className="text-slate-300">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ trends, isLoading, error, isInitialLoad }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center gap-4 text-slate-400 h-64">
          <LoadingSpinner size="lg" />
          <p>Đang phân tích dữ liệu xu hướng...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center text-red-400 bg-red-900/20 border border-red-500/30 rounded-lg p-4 h-64">
          <p>{error}</p>
        </div>
      );
    }
    
    if (isInitialLoad) {
        return (
            <div className="text-center text-slate-500 h-64 flex flex-col items-center justify-center">
                <h3 className="text-2xl font-medium mb-2">Sẵn sàng khám phá</h3>
                <p>Chọn quốc gia, nhập chủ đề và bắt đầu tìm kiếm.</p>
            </div>
        )
    }

    if (!trends || (trends.keywords.length === 0 && trends.topics.length === 0)) {
      return (
        <div className="text-center text-slate-400 h-64 flex flex-col items-center justify-center">
             <h3 className="text-2xl font-medium mb-2">Không tìm thấy kết quả</h3>
             <p>Hãy thử một chủ đề hoặc khung thời gian khác.</p>
        </div>
      );
    }

    return (
      <div className="flex flex-col md:flex-row gap-6 animate-fade-in">
        <TrendCard title="Từ khóa hot" items={trends.keywords} icon={<KeywordIcon className="w-6 h-6 text-cyan-400"/>} />
        <TrendCard title="Chủ đề liên quan" items={trends.topics} icon={<TopicIcon className="w-6 h-6 text-blue-400"/>} />
      </div>
    );
  };
  
  return (
    <div className="mt-8">
      {renderContent()}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
