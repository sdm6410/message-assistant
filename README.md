# 📧 Message Assistant

<div align="center">

**네이버 메일을 읽고 AI로 요약해주는 스마트 메시지 어시스턴트**

[![GitHub](https://img.shields.io/badge/GitHub-sdm6410/message--assistant-blue?logo=github)](https://github.com/sdm6410/message-assistant)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)](https://nodejs.org/)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?logo=google)](https://ai.google.dev/)

</div>

---

## 🎯 프로젝트 배경

사내 업무를 하다 보면 **하루에도 수십 통의 자동 메일**이 쏟아집니다. 시스템 알림, 보고서, 공지사항... 중요한 메일을 놓치지 않으려면 매번 확인해야 하지만, 모든 메일을 일일이 읽기엔 시간이 너무 아깝습니다.

> **"메일을 자동으로 읽고 핵심만 요약해주는 AI 어시스턴트가 있다면?"**

이런 고민에서 시작한 프로젝트가 바로 **Message Assistant**입니다. 업무 메일을 자동화하고 개선하여 **진짜 중요한 일에 집중**할 수 있도록 돕습니다.

---

## ✨ 주요 기능

### 📧 네이버 메일 자동 연동
- IMAP 프로토콜을 사용하여 네이버 메일 서버와 직접 연결
- 실시간으로 메일을 가져와서 표시
- 2단계 인증을 지원하여 보안성 확보

### 🤖 AI 기반 메일 요약
- **Google Gemini 1.5 Flash** 모델 사용
- 각 메일의 핵심 내용을 **3-4줄로 간결하게 요약**
- 발신자, 제목, 본문을 모두 분석하여 중요 정보 추출

### 💬 채팅방 형식의 직관적인 UI
- 발신자별로 자동으로 채팅방 생성
- 메신저처럼 편하게 메일 확인
- 다크 모드 기반의 세련된 디자인

### 🔔 새 메일 알림
- 새로운 메일이 도착하면 알림음 재생
- 알림 on/off 토글 기능
- 시각적 알림 표시 (벨 아이콘 색상 변경)

### ⚙️ 사용자 설정
- 가져올 메일 개수 설정 (10/20/50/100개)
- 필요한 만큼만 메일을 로드하여 성능 최적화

---

## 🛠️ 기술 스택

### Frontend
- **React** + **Vite** - 빠른 개발 환경과 Hot Module Replacement
- **Tailwind CSS** - 유틸리티 기반의 효율적인 스타일링
- **Lucide React** - 아름다운 아이콘 라이브러리

### Backend
- **Express.js** - 간단하고 강력한 Node.js 웹 프레임워크
- **imap-simple** - IMAP 프로토콜로 메일 서버 연결
- **mailparser** - 메일 파싱 및 본문 추출

### AI
- **Google Gemini API** - 최신 생성형 AI 모델
- **@google/generative-ai** - 공식 Node.js SDK

---

## 🚀 빠른 시작

### 1️⃣ 저장소 클론

```bash
git clone https://github.com/sdm6410/message-assistant.git
cd message-assistant
```

### 2️⃣ 의존성 설치

```bash
npm install
```

### 3️⃣ 환경 변수 설정

`.env.example` 파일을 `.env`로 복사하고 필요한 값을 입력하세요:

```bash
cp .env.example .env
```

`.env` 파일을 열어서 다음 정보를 입력하세요:

```env
# Gemini API Key
# https://makersuite.google.com/app/apikey 에서 발급받으세요
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# 네이버 메일 계정
NAVER_ID=your_naver_id

# 네이버 앱 비밀번호 (2단계 인증 사용 시)
NAVER_PASSWORD=your_naver_app_password
```

#### 📝 네이버 앱 비밀번호 발급 방법 (2단계 인증 사용 시)

1. 네이버 로그인 후 **[내정보]** 페이지로 이동
2. **[보안설정]** 탭 클릭
3. **[2단계 인증]** → **[관리하기]** 클릭
4. 페이지 아래쪽의 **[애플리케이션 비밀번호 관리]** 찾기
5. '직접입력' 선택 후 "메일연동" 등으로 이름 지정하고 **[생성하기]** 클릭
6. 생성된 12자리 비밀번호를 `.env` 파일에 입력 (띄어쓰기 없이)

### 4️⃣ 애플리케이션 실행

두 개의 터미널을 열어서 각각 실행하세요:

**터미널 1 - 백엔드 서버:**
```bash
node server.js
```

**터미널 2 - 프론트엔드 개발 서버:**
```bash
npm run dev
```

브라우저에서 `http://localhost:5173`을 열면 애플리케이션을 사용할 수 있습니다! 🎉

---

## 📁 프로젝트 구조

```
message-assistant/
├── src/
│   ├── components/
│   │   ├── ChatArea.jsx       # 메일 표시 영역
│   │   ├── Sidebar.jsx         # 채팅방 목록
│   │   ├── SettingsModal.jsx   # 설정 모달
│   │   └── Layout.jsx          # 전체 레이아웃
│   ├── services/
│   │   └── gemini.js           # Gemini API 연동
│   ├── lib/
│   │   └── utils.js            # 유틸리티 함수
│   ├── App.jsx                 # 메인 앱 컴포넌트
│   ├── main.jsx                # 앱 엔트리 포인트
│   └── index.css               # 글로벌 스타일
├── server.js                   # Express 백엔드 서버
├── .env                        # 환경 변수 (git 제외)
├── .env.example                # 환경 변수 템플릿
├── .gitignore                  # Git 제외 파일 목록
├── package.json                # 프로젝트 설정
├── vite.config.js              # Vite 설정
└── tailwind.config.js          # Tailwind CSS 설정
```

---

## 💡 향후 추가 예정 기능

프로젝트를 더욱 발전시키기 위한 아이디어들입니다. 기여와 제안은 언제나 환영합니다! 🙌

### 🏷️ 메일 자동 분류 및 라벨링
- AI가 메일 내용을 분석하여 자동으로 카테고리 분류
- "긴급", "업무", "공지", "스팸" 등의 라벨 자동 부여
- 중요도에 따른 우선순위 표시

### 📊 메일 통계 대시보드
- 일별/주별 메일 수신 통계
- 발신자별 메일 빈도 차트
- 가장 많이 받는 메일 유형 분석

### 🔍 스마트 검색 기능
- 키워드 검색뿐만 아니라 자연어 질의 지원
- "지난주 김과장님이 보낸 예산 관련 메일" 같은 질문으로 검색
- AI가 문맥을 이해하여 관련 메일 찾기

### 📝 자동 응답 제안
- AI가 메일 내용을 분석하여 적절한 답장 초안 작성
- 여러 가지 톤(공식적/친근한/간결한)으로 응답 생성
- 원클릭으로 답장 전송

### 🔗 다른 메일 서비스 지원
- Gmail, Outlook, Daum 등 다양한 메일 서비스 연동
- 여러 계정을 하나의 인터페이스에서 관리
- 통합 받은편지함 기능

### 📱 모바일 앱 버전
- React Native로 iOS/Android 앱 개발
- 푸시 알림으로 실시간 메일 확인
- 오프라인에서도 이전 메일 열람 가능

---

## 🔐 보안 주의사항

> ⚠️ **중요**: `.env` 파일은 절대 git에 커밋하지 마세요!

- API 키와 비밀번호는 `.env` 파일에만 저장됩니다
- `.gitignore`에 `.env`가 포함되어 있어 자동으로 제외됩니다
- 다른 사람과 공유할 때는 `.env.example`을 참고하도록 안내하세요
- 환경 변수는 절대 코드에 하드코딩하지 마세요

---

## 🤝 기여하기

기여는 언제나 환영합니다! 다음과 같은 방법으로 참여하실 수 있습니다:

1. 이 저장소를 Fork 합니다
2. 새로운 기능 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push 합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성합니다

---

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

---

## 📧 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 언제든지 연락주세요!

- **GitHub Issues**: [이슈 등록하기](https://github.com/sdm6410/message-assistant/issues)
- **Email**: sdm6410@naver.com

---

<div align="center">

**Made with ❤️ by [sdm6410](https://github.com/sdm6410)**

⭐ 이 프로젝트가 도움이 되셨다면 Star를 눌러주세요!

</div>

