# Message Assistant

네이버 메일을 읽고 AI로 요약해주는 메시지 어시스턴트 애플리케이션입니다.

## 주요 기능

- 📧 네이버 메일 자동 읽기 (IMAP)
- 🤖 Google Gemini AI를 활용한 메일 요약
- 💬 채팅방 형식의 직관적인 UI
- 🔔 새 메일 알림 기능
- ⚙️ 메일 가져오기 개수 설정

## 기술 스택

- **Frontend**: React + Vite
- **Backend**: Express.js
- **AI**: Google Gemini API
- **Email**: IMAP (Naver Mail)
- **Styling**: Tailwind CSS

## 설치 방법

### 1. 저장소 클론

```bash
git clone <repository-url>
cd message-assistant
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

`.env.example` 파일을 `.env`로 복사하고 필요한 값을 입력하세요:

```bash
cp .env.example .env
```

`.env` 파일에 다음 정보를 입력하세요:

```env
# Gemini API Key
# https://makersuite.google.com/app/apikey 에서 발급받으세요
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# 네이버 메일 계정
NAVER_ID=your_naver_id

# 네이버 앱 비밀번호 (2단계 인증 사용 시)
NAVER_PASSWORD=your_naver_app_password
```

#### 네이버 앱 비밀번호 발급 방법 (2단계 인증 사용 시)

1. 네이버 로그인 후 [내정보] 페이지로 이동
2. [보안설정] 탭 클릭
3. [2단계 인증] → [관리하기] 클릭
4. [애플리케이션 비밀번호 관리] 찾기
5. '직접입력' 선택 후 "메일연동" 등으로 이름 지정
6. 생성된 12자리 비밀번호를 `.env` 파일에 입력 (띄어쓰기 없이)

## 실행 방법

### 개발 모드

두 개의 터미널을 열어서 각각 실행하세요:

**터미널 1 - 백엔드 서버:**
```bash
node server.js
```

**터미널 2 - 프론트엔드 개발 서버:**
```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열면 애플리케이션을 사용할 수 있습니다.

### 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 프로젝트 구조

```
message-assistant/
├── src/
│   ├── components/        # React 컴포넌트
│   ├── App.jsx           # 메인 앱 컴포넌트
│   └── index.css         # 스타일
├── server.js             # Express 백엔드 서버
├── .env                  # 환경 변수 (git에 포함되지 않음)
├── .env.example          # 환경 변수 템플릿
└── package.json          # 프로젝트 설정
```

## 보안 주의사항

⚠️ **중요**: `.env` 파일은 절대 git에 커밋하지 마세요!

- API 키와 비밀번호는 `.env` 파일에만 저장됩니다
- `.gitignore`에 `.env`가 포함되어 있어 자동으로 제외됩니다
- 다른 사람과 공유할 때는 `.env.example`을 참고하도록 안내하세요

## 라이선스

MIT
