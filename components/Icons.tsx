import React from 'react';
import { Cloud, CloudRain, Sun, CloudSnow, CloudLightning, Wind, Droplets, Thermometer, MapPin } from 'lucide-react';

export const WeatherIcon = ({ condition, className = "w-6 h-6" }: { condition?: string; className?: string }) => {
  const c = condition?.toLowerCase() || '';
  
  if (c.includes('rain') || c.includes('drizzle')) return <CloudRain className={className} />;
  if (c.includes('snow') || c.includes('ice')) return <CloudSnow className={className} />;
  if (c.includes('storm') || c.includes('thunder')) return <CloudLightning className={className} />;
  if (c.includes('cloud') || c.includes('overcast') || c.includes('mist') || c.includes('fog')) return <Cloud className={className} />;
  if (c.includes('wind')) return <Wind className={className} />;
  
  // Default to sun/clear
  return <Sun className={className} />;
};

export const Icons = {
  Thermometer,
  Droplets,
  Wind,
  MapPin,
  Search: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  ),
  Loader: ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
  ),
};