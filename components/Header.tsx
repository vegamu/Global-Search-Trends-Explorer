
import React from 'react';
import { GlobeIcon } from './icons/GlobeIcon';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4 mb-2">
        <GlobeIcon className="w-10 h-10 text-cyan-400" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          Global Trends
        </h1>
      </div>
      <p className="text-slate-400 text-lg">
        Khám phá xu hướng tìm kiếm nóng nhất trên toàn cầu
      </p>
    </header>
  );
};
