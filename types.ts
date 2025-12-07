export interface HourlyForecast {
  time: string;
  temp: number;
}

export interface StructuredWeatherData {
  location: string;
  temperature: number;
  unit: string;
  condition: string;
  humidity: string;
  wind: string;
  description: string;
  hourly_forecast: HourlyForecast[];
}

export interface GroundingSource {
  web?: {
    uri: string;
    title: string;
  };
}

export interface WeatherApiResponse {
  text: string;
  structured?: StructuredWeatherData;
  groundingChunks?: { web?: { uri: string; title: string } }[];
}

export enum WeatherCondition {
  Sunny = 'Sunny',
  Cloudy = 'Cloudy',
  Rainy = 'Rainy',
  Snowy = 'Snowy',
  Stormy = 'Stormy',
  Unknown = 'Unknown'
}