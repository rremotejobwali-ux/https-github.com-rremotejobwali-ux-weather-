import { GoogleGenAI } from "@google/genai";
import { WeatherApiResponse, StructuredWeatherData } from "../types";

const apiKey = process.env.API_KEY;
// Note: In a real production app, ensure the API key is handled securely. 
// For this demo, we assume it's available in the environment.

const ai = new GoogleGenAI({ apiKey: apiKey });

export const fetchWeatherForCity = async (city: string): Promise<WeatherApiResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const modelId = "gemini-2.5-flash"; // Efficient for search & extraction
  
  const prompt = `
    I need the current weather for ${city}.
    
    1. Use Google Search to find the latest current weather conditions for ${city}, including temperature, condition (sunny, cloudy, etc), humidity, wind speed, and a forecast for the next few hours.
    2. Provide a helpful, natural language summary of the weather.
    3. CRITICAL: At the end of your response, strictly output a JSON block wrapped in \`\`\`json ... \`\`\` that represents the data found.
    
    The JSON structure must be exactly:
    {
      "location": "City Name, Country",
      "temperature": number (in Celsius),
      "unit": "C",
      "condition": "Short string like 'Sunny', 'Rain', 'Cloudy'",
      "humidity": "percentage string",
      "wind": "speed string",
      "description": "A very short one-sentence summary",
      "hourly_forecast": [
        { "time": "12 PM", "temp": 20 },
        { "time": "1 PM", "temp": 21 },
        ... (next 5 hours)
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // We cannot use responseMimeType: 'application/json' with googleSearch,
        // so we ask the model to generate a code block in the text prompt above.
      },
    });

    const fullText = response.text || "No response text available.";
    
    // Extract JSON block
    const jsonMatch = fullText.match(/```json\n([\s\S]*?)\n```/);
    let structured: StructuredWeatherData | undefined;
    
    if (jsonMatch && jsonMatch[1]) {
      try {
        structured = JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.error("Failed to parse extracted JSON", e);
      }
    }

    // Clean up text to remove the JSON block for display
    const displayText = fullText.replace(/```json\n[\s\S]*?\n```/, '').trim();
    
    // Extract grounding metadata
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      text: displayText,
      structured,
      groundingChunks: groundingChunks as any,
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to fetch weather data. Please try again.");
  }
};