
import { GoogleGenAI } from "@google/genai";
import { HighValueAsset } from "../types";

export const getAiValuation = async (asset: HighValueAsset): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Bạn là một chuyên gia thẩm định tài sản cao cấp. 
  Hãy thẩm định tài sản sau: ${asset.name} (${asset.assetCategory}).
  Lịch sử: ${asset.content.en.story}.
  Giá niêm yết: ${asset.price} ${asset.currency}.
  Hãy cung cấp một báo cáo ngắn gọn (khoảng 100 từ) về giá trị tiềm năng, độ hiếm và lời khuyên đầu tư cho nhà sưu tập.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Đang phân tích dữ liệu thị trường...";
  } catch (error) {
    return "Hệ thống AI đang bảo trì, vui lòng liên hệ chuyên gia con người.";
  }
};

export const verifyOwnership = async (assetId: string) => {
  // Giả lập gọi tới Blockchain Explorer
  await new Promise(r => setTimeout(r, 1500));
  return {
    status: 'VERIFIED',
    timestamp: new Date().toISOString(),
    network: 'Ethereum Mainnet',
    confirmations: 12
  };
};
