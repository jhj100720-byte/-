import { GoogleGenerativeAI } from "@google/generative-ai";

// GEMINI_API_KEY 환경 변수 참조
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { mode, payload } = req.body;
    // gemini-3.1-flash-lite 모델 사용
    const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite" });

    // 1. 신체 정보 입력 모드 (운동 추천)
    if (mode === 'recommend') {
      const { weight, height, age } = payload;
      const prompt = `
        사용자 정보: 체중 ${weight}kg, 키 ${height}cm, 연령 ${age}세.
        이 사용자의 신체 조건에 적합한 운동 종류와 권장 세트/횟수를 추천해 주세요.
        답변은 사용자가 읽기 편하도록 깔끔한 포맷(운동 이름, 추천 이유, 권장 횟수/세트)으로 작성해 주세요.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return res.status(200).json({ text: response.text() });
    } 
    // 2. 운동기구 카메라 인식 모드
    else if (mode === 'vision') {
      const { imageBase64 } = payload;

      const base64Data = imageBase64.split(',')[1] || imageBase64;
      const imagePart = {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      };

      const prompt = `
        이 사진에 찍힌 운동기구가 무엇인지 식별해 주세요.
        1. 기구 이름
        2. 올바른 사용법 및 주요 운동 효과
        3. 운동 시 주의할 점
        위 내용을 한국어로 명확하게 설명해 주세요.
      `;

      const result = await model.generateContent([prompt, imagePart]);
      const response = await result.response;
      return res.status(200).json({ text: response.text() });
    } 
    else {
      return res.status(400).json({ error: 'Invalid mode' });
    }

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Gemini API 호출 중 오류가 발생했습니다.' });
  }
}
