
import { GoogleGenAI, Type } from "@google/genai";
import type { TrendData, SearchType } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const trendSchema = {
  type: Type.OBJECT,
  properties: {
    keywords: {
      type: Type.ARRAY,
      description: "A list of the top 10 trending search keywords. Each keyword should be concise and popular.",
      items: {
        type: Type.STRING,
      },
    },
    topics: {
      type: Type.ARRAY,
      description: "A list of the top 10 related trending topics. These should be broader concepts or themes.",
      items: {
        type: Type.STRING,
      },
    },
  },
  required: ['keywords', 'topics'],
};

export const fetchTrends = async (country: string, topic: string, timeRange: string, searchType: SearchType): Promise<TrendData> => {
  try {
    const searchPlatform = searchType === 'youtube' ? 'trên YouTube' : 'trên Google Search';
    const prompt = `Phân tích và cung cấp 10 từ khóa tìm kiếm hàng đầu và 10 chủ đề liên quan hàng đầu cho '${topic}' tại '${country}' trong khoảng thời gian '${timeRange}' ${searchPlatform}. Cung cấp kết quả dưới dạng JSON theo schema đã cho.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: trendSchema,
        temperature: 0.2,
      },
    });

    const text = response.text.trim();
    const parsedData: TrendData = JSON.parse(text);
    
    if (!parsedData.keywords || !parsedData.topics) {
        throw new Error("Invalid data structure received from API");
    }

    return parsedData;

  } catch (error) {
    console.error("Error fetching trends from Gemini API:", error);
    throw new Error("Failed to fetch or parse trend data.");
  }
};
