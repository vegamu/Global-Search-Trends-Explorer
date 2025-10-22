
import React from 'react';
import { COUNTRIES, TIME_RANGES } from '../constants';
import { SearchIcon } from './icons/SearchIcon';
import { LoadingSpinner } from './LoadingSpinner';
import type { SearchType } from '../types';

interface ControlPanelProps {
  country: string;
  setCountry: (country: string) => void;
  topic: string;
  setTopic: (topic: string) => void;
  timeRange: string;
  setTimeRange: (timeRange: string) => void;
  searchType: SearchType;
  setSearchType: (type: SearchType) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  country,
  setCountry,
  topic,
  setTopic,
  timeRange,
  setTimeRange,
  searchType,
  setSearchType,
  onSearch,
  isLoading,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      onSearch();
    }
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Country Select */}
        <div>
          <label htmlFor="country-select" className="block text-sm font-medium text-slate-300 mb-2">Quốc gia</label>
          <select
            id="country-select"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
        </div>
        {/* Topic Input */}
        <div>
          <label htmlFor="topic-input" className="block text-sm font-medium text-slate-300 mb-2">Chủ đề</label>
          <input
            id="topic-input"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ví dụ: công nghệ, thể thao..."
            className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
          />
        </div>
      </div>

      {/* Search Type */}
      <div className="mt-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Nền tảng</label>
          <div className="flex bg-slate-700 rounded-lg p-1">
              <button
                  onClick={() => setSearchType('web')}
                  className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${searchType === 'web' ? 'bg-cyan-500 text-white shadow' : 'text-slate-300 hover:bg-slate-600'}`}
                  aria-pressed={searchType === 'web'}
              >
                  Web
              </button>
              <button
                  onClick={() => setSearchType('youtube')}
                  className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors duration-200 ${searchType === 'youtube' ? 'bg-cyan-500 text-white shadow' : 'text-slate-300 hover:bg-slate-600'}`}
                  aria-pressed={searchType === 'youtube'}
              >
                  YouTube
              </button>
          </div>
      </div>

      {/* Time Range */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-slate-300 mb-3">Khung thời gian</label>
        <div className="flex flex-wrap gap-2">
          {TIME_RANGES.map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                timeRange === range
                  ? 'bg-cyan-500 text-white shadow-md'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={onSearch}
          disabled={isLoading || !topic.trim()}
          className="flex items-center justify-center gap-2 w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
          {isLoading ? <LoadingSpinner /> : <SearchIcon className="w-5 h-5" />}
          <span>{isLoading ? 'Đang tìm...' : 'Tìm kiếm xu hướng'}</span>
        </button>
      </div>
    </div>
  );
};
