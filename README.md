# AI 피트니스 코치 (Vercel + Gemini API + React)

이 프로젝트는 Gemini API를 활용하여 신체 정보 기반 운동 추천 및 운동기구 카메라 인식 기능을 제공하는 웹 애플리케이션입니다.

## 주요 기능
1. **신체 맞춤 운동 추천**: 연령, 키, 체중을 입력하면 AI가 적절한 운동 루틴과 횟수/세트를 안내합니다.
2. **운동기구 이미지 분석**: 운동기구 사진을 촬영하거나 업로드하면 해당 기구의 설명, 운동 효과, 주의사항을 알려줍니다.
3. **서버리스 API 보안**: Gemini API 키는 Vercel Serverless Function (`/api/generate.js`)을 통해 안전하게 보호됩니다.

## 실행 방법

### 로컬 개발
1. 패키지 설치:
   ```bash
   npm install
   ```
2. `.env.local` 파일 생성 후 Gemini API 키 설정:
   ```env
   GEMINI_API_KEY=your_actual_api_key
   ```
3. 개발 서버 실행:
   ```bash
   npm run dev
   ```

## Vercel 배포
1. GitHub 리포지토리에 코드를 푸시합니다.
2. Vercel에 프로젝트를 연결합니다.
3. Vercel 프로젝트 설정의 **Environment Variables**에 `GEMINI_API_KEY`를 등록합니다.
4. 배포를 진행합니다.
