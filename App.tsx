import React, { useState, useEffect } from 'react';
import SearchInput from './components/SearchInput';
import WeatherDashboard from './components/WeatherDashboard';
import { fetchWeatherForCity } from './services/geminiService';
import { WeatherApiResponse } from './types';
import { Cloud, Sun, ArrowRight } from 'lucide-react';

// Use a placeholder image that looks like a sky/landscape
const BG_IMAGE = "https://picsum.photos/1920/1080?grayscale&blur=2";

const App: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setWeatherData(null);
    
    try {
      const data = await fetchWeatherForCity(city);
      setWeatherData(data);
    } catch (err) {
      setError("Unable to retrieve weather data. Please try another city or check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden flex flex-col">
       {/* Ambient Background Elements */}
       <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
       <div className="absolute top-0 -right-20 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
       <div className="absolute -bottom-40 left-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <header className="relative w-full py-6 px-4 md:px-8 flex justify-between items-center z-10">
        <div className="flex items-center space-x-2 text-slate-800 font-bold text-xl">
          <div className="bg-gradient-to-tr from-blue-500 to-cyan-400 p-2 rounded-lg text-white">
            <Cloud className="w-6 h-6" />
          </div>
          <span className="tracking-tight">SkyCast AI</span>
        </div>
        <div className="text-xs font-semibold text-slate-400 bg-white/50 px-3 py-1 rounded-full border border-slate-200">
          Powered by Gemini 2.5
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start pt-10 pb-10 px-4 relative z-10 w-full max-w-6xl mx-auto">
        
        {/* Hero Section */}
        <div className={`transition-all duration-700 ease-out flex flex-col items-center text-center mb-10 ${hasSearched ? 'translate-y-0 scale-100' : 'translate-y-[10vh] scale-110'}`}>
          {!hasSearched && (
            <div className="mb-8 space-y-4 max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight">
                Weather, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Reimagined.</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-500 leading-relaxed">
                Experience real-time weather updates powered by Google's Grounding technology. 
                Just type a city to get started.
              </p>
            </div>
          )}
          
          <SearchInput onSearch={handleSearch} isLoading={loading} />

          {!hasSearched && (
             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-70">
                <div className="flex flex-col items-center space-y-2 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <Sun className="w-8 h-8 text-orange-400" />
                    <span className="font-semibold text-slate-700">Real-Time Data</span>
                </div>
                 <div className="flex flex-col items-center space-y-2 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <Cloud className="w-8 h-8 text-blue-400" />
                    <span className="font-semibold text-slate-700">AI Summary</span>
                </div>
                 <div className="flex flex-col items-center space-y-2 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <ArrowRight className="w-8 h-8 text-cyan-400" />
                    <span className="font-semibold text-slate-700">Instant Forecast</span>
                </div>
             </div>
          )}
        </div>

        {/* Content Area */}
        <div className="w-full">
          {error && (
            <div className="max-w-md mx-auto p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-center shadow-sm animate-fade-in">
              {error}
            </div>
          )}

          {weatherData && !loading && (
            <WeatherDashboard data={weatherData} />
          )}
        </div>
      </main>

      <footer className="w-full py-6 text-center text-slate-400 text-sm relative z-10">
        &copy; {new Date().getFullYear()} SkyCast AI. Built with React, Tailwind & Gemini.
      </footer>
    </div>
  );
};

export default App;