# 🚀 BizOffice Next (비즈오피스 대체 차세대 그룹웨어)

**BizOffice Next**는 기존 KT 비즈오피스를 대체하고, 현장 중심의 업무 효율을 극대화하기 위해 개발된 현대적인 그룹웨어 시스템입니다.  
시크한 블랙 & 화이트 테마와 직관적인 UI를 통해 전자결재, 재고 관리, 프로젝트 일정을 한눈에 관리할 수 있습니다.

---

## ✨ 주요 기능 (Key Features)

### 📊 통합 대시보드 (Smart Dashboard)
*   실시간 업무 현황 및 공지사항 위젯 제공
*   재고 부족 품목 및 긴급 결재 건 알림

### 📦 실시간 재고 관리 (Inventory Management)
*   Python/FastAPI 백엔드 기반의 빠른 데이터 처리
*   가공 부서 부품 및 소모품 수량 실시간 모니터링
*   위험 수량 도달 시 시각적 강조 (Danger Badge)

### 📅 프로젝트 및 일정 관리 (Project Management)
*   **간트차트(Gantt Chart)** 기반의 직관적인 일정 시각화
*   담당자별 업무 배정 및 진행률(Progress) 트래킹
*   업무별 산출물(I/O) 파일 통합 관리로 데이터 파편화 방지

### 📝 전자결재 시스템 (Electronic Approval)
*   현장 업무에 최적화된 간결한 기안서 작성 프로세스
*   ID/PW 기반의 개인별 인증 체계 구축

---

## 🛠 기술 스택 (Tech Stack)

### Frontend
*   **React (Vite)**
*   **Vanilla CSS** (Black & White Premium UI)
*   **Lucide React Icons**

### Backend
*   **Python (FastAPI)**
*   **Uvicorn** (ASGI Server)
*   **Pydantic** (Data Validation)

---

## 🚀 실행 방법 (Getting Started)

### 1. Backend 실행
```bash
cd backend
python main.py
```
*   서버 주소: `http://localhost:8000`

### 2. Frontend 실행
```bash
cd frontend
npm install
npm run dev
```
*   접속 주소: `http://localhost:5173`

---

## 📅 로드맵 (Roadmap)
- [x] 블랙 & 화이트 테마 및 로그인 페이지 구축
- [x] 파이썬 백엔드(FastAPI) 전환
- [x] 재고 관리 상세 페이지 및 API 연동
- [x] 간트차트 기반 프로젝트 관리 모듈 추가
- [ ] 실제 데이터베이스(SQLite/PostgreSQL) 연동
- [ ] 파일 업로드 및 다운로드 실제 구현
- [ ] 전자결재 승인 프로세스 고도화

---

© 2026 BizOffice Next Project. Developed by Slowducks.