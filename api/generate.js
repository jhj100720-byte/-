import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { prompt, imageBase64 } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    let result;

    if (imageBase64) {
      const imageParts = [
        {
          inlineData: {
            data: imageBase64.split(',')[1],
            mimeType: "image/jpeg"
          }
        }
      ];
      const imagePrompt = "이 이미지에 있는 운동기구가 무엇인지 식별해줘. 그리고 해당 운동기구에 대한 간단한 설명과 주된 운동 효과, 사용 시 주의사항을 한국어로 친절하게 작성해줘.";
      result = await model.generateContent([imagePrompt, ...imageParts]);
    } else {
      result = await model.generateContent(prompt);
    }

    const response = await result.response;
    const text = response.text();

    return res.status(200).json({ text });
  } catch (error) {
    console.error("API Error:", error);
    return res.status(500).json({ error: "Gemini API 호출 중 오류가 발생했습니다." });
  }
}