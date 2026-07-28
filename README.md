# AI Fitness App (React + Vercel Serverless + Gemini API)

이 프로젝트는 사용자 신체정보(체중, 키, 나이)에 따른 맞춤 운동 추천 기능 및 카메라를 통한 운동기구 인식/설명 기능을 제공합니다.

## 🚀 사용법 및 Vercel 배포 방법

1. **파일 압축 해제** 후 해당 폴더로 이동합니다.
2. **GitHub에 업로드**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
3. **Vercel 연동**:
   - Vercel 대시보드(https://vercel.com)에서 **New Project** 클릭 후 GitHub 리포지토리를 연결합니다.
   - **Environment Variables** 메뉴에서 다음 환경변수를 설정합니다:
     - **Key**: `GEMINI_API_KEY`
     - **Value**: Gemini API 키
   - **Deploy** 버튼을 클릭하여 배포를 완료합니다.

## 💻 로컬 개발 환경 실행

```bash
npm install
npm run dev
```
