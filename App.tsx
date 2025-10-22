
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { ResultsDisplay } from './components/ResultsDisplay';
import { fetchTrends } from './services/geminiService';
import type { TrendData, SearchType } from './types';
import { COUNTRIES, TIME_RANGES } from './constants';

export default function App(): React.ReactElement {
  const [country, setCountry] = useState<string>(COUNTRIES[0].code);
  const [topic, setTopic] = useState<string>('');
  const [timeRange, setTimeRange] = useState<string>(TIME_RANGES[0]);
  const [searchType, setSearchType] = useState<SearchType>('web');
  const [trends, setTrends] = useState<TrendData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [initialLoad, setInitialLoad] = useState<boolean>(true);

  const handleSearch = useCallback(async () => {
    if (!topic || !country) {
      setError("Vui lòng chọn quốc gia và nhập chủ đề.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setTrends(null);
    setInitialLoad(false);

    try {
      const selectedCountryName = COUNTRIES.find(c => c.code === country)?.name || country;
      const result = await fetchTrends(selectedCountryName, topic, timeRange, searchType);
      setTrends(result);
    } catch (err) {
      console.error(err);
      setError("Đã xảy ra lỗi khi tìm kiếm xu hướng. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  }, [country, topic, timeRange, searchType]);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <ControlPanel
            country={country}
            setCountry={setCountry}
            topic={topic}
            setTopic={setTopic}
            timeRange={timeRange}
            setTimeRange={setTimeRange}
            searchType={searchType}
            setSearchType={setSearchType}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
          <ResultsDisplay
            trends={trends}
            isLoading={isLoading}
            error={error}
            isInitialLoad={initialLoad}
          />
        </main>
      </div>
    </div>
  );
}
