import React from 'react';
import { WeatherApiResponse } from '../types';
import { WeatherIcon, Icons } from './Icons';
import WeatherChart from './WeatherChart';

interface WeatherDashboardProps {
  data: WeatherApiResponse;
}

const WeatherDashboard: React.FC<WeatherDashboardProps> = ({ data }) => {
  const { structured, text, groundingChunks } = data;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in-up">
      
      {/* Main Info Card */}
      {structured ? (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-8 text-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
            
            <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start space-x-2 opacity-90 mb-1">
                  <Icons.MapPin className="w-5 h-5" />
                  <span className="text-lg font-medium">{structured.location}</span>
                </div>
                <h2 className="text-6xl font-bold tracking-tighter my-2">
                  {structured.temperature}°{structured.unit}
                </h2>
                <p className="text-xl font-light capitalize opacity-90">{structured.condition}</p>
              </div>
              
              <div className="mt-6 md:mt-0 p-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-lg">
                <WeatherIcon condition={structured.condition} className="w-24 h-24 text-white drop-shadow-md" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/20">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-full">
                  <Icons.Droplets className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs opacity-75 uppercase">Humidity</p>
                  <p className="font-semibold">{structured.humidity}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-full">
                  <Icons.Wind className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs opacity-75 uppercase">Wind</p>
                  <p className="font-semibold">{structured.wind}</p>
                </div>
              </div>
              <div className="col-span-2 md:col-span-1 flex items-center space-x-3">
                 <div className="p-2 bg-white/20 rounded-full">
                  <Icons.Thermometer className="w-5 h-5" />
                </div>
                <div>
                   <p className="text-xs opacity-75 uppercase">Summary</p>
                   <p className="font-semibold text-sm truncate">{structured.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="p-8">
            <WeatherChart data={structured.hourly_forecast} />
          </div>
        </div>
      ) : null}

      {/* AI Summary Card */}
      <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <span className="bg-blue-100 text-blue-600 p-1.5 rounded-lg mr-2">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </span>
          AI Weather Insights
        </h3>
        <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
          {text}
        </div>
      </div>

      {/* Sources */}
      {groundingChunks && groundingChunks.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center text-sm text-slate-500">
          <span>Sources:</span>
          {groundingChunks.map((chunk, idx) => 
            chunk.web?.uri ? (
              <a 
                key={idx}
                href={chunk.web.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline bg-blue-50 px-2 py-0.5 rounded-md transition-colors"
              >
                {chunk.web.title || new URL(chunk.web.uri).hostname}
              </a>
            ) : null
          )}
        </div>
      )}
    </div>
  );
};

export default WeatherDashboard;