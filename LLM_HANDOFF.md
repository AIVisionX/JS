# Groupware Dev - LLM Handoff Summary

Last updated: 2026-06-08

## Purpose

This file summarizes the current state, decisions, implementation history, and next likely work for the in-house groupware prototype. It is intended for another LLM or developer to quickly understand the context without reading the full chat.

## Repository

- Local workspace: `C:\Users\gwong\Downloads\Ai study\Codex\Groupware dev`
- GitHub repo: `https://github.com/Slowducks/Groupware_dev`
- Current branch: `main`
- Current status at handoff: clean, `main` is synced with `origin/main`
- Latest pushed commit: `0fde2bb feat: expand approval and project workflows`

Recent commits:

```text
0fde2bb feat: expand approval and project workflows
b079d6f feat: add equipment dashboard overview
be2346f polish navigation and page layout
bdeb281 feat: update groupware navigation and equipment management
52de0eb vercel 에러수정
```

## How To Run Locally

Backend:

```powershell
cd "C:\Users\gwong\Downloads\Ai study\Codex\Groupware dev\backend"
.\.venv\Scripts\python.exe main.py
```

Frontend:

```powershell
cd "C:\Users\gwong\Downloads\Ai study\Codex\Groupware dev\frontend"
npm.cmd run dev -- --host 127.0.0.1
```

Browser URL:

```text
http://127.0.0.1:5173/index.html
```

Backend API check:

```text
http://127.0.0.1:8000/api
```

## Current Stack

- Frontend: React + Vite
- Backend: FastAPI Python
- Icons: `lucide-react`
- Data persistence: mostly mock/local in-memory data, partial backend endpoints
- Real production DB/auth/file storage are not implemented yet

## Main Product Direction

The app is an internal company groupware prototype. Current work is focused on screen structure and workflow design, not production backend completeness.

Expected future production needs:

- DB schema
- Authentication and authorization
- Organization/department/user management
- Approval document persistence
- Approval line history
- File upload/download
- Board/project/equipment data persistence
- Backup, logs, HTTPS, server deployment
- Optional SAP integration later

## Key UX Decisions

### Navigation

The main left sidebar is kept as the primary top-level navigation.

Reason:

- Main modules are still few enough: dashboard, approval, inventory, project, equipment, board.
- Some modules, especially approval, have too many detail menus to place directly in the main sidebar.

For complex modules, use an internal detail sidebar inside the right content window.

### Approval Menu Structure

For electronic approval, the chosen structure is:

- Keep top-level `전자결재` in the main left sidebar
- Inside the approval page, show an approval-specific detail sidebar
- This avoids overcrowding the main sidebar

This was influenced by Hanbiro groupware approval concepts:

- approval document boxes
- approval line
- consensus departments
- receiving departments
- references/viewers
- security approval
- alert/warning status
- form management

Reference URL:

```text
https://www.hanbiro.com/software/groupware-workflow-approval.html
```

## External References Used

### JoinWorkGW

Cloned locally:

```text
C:\Users\gwong\Downloads\Ai study\Codex\JoinWorkGW
```

Source:

```text
https://github.com/taewonMin/JoinWorkGW
```

Notes:

- No root `LICENSE` file was found.
- `pom.xml` contains Apache License 2.0 metadata.
- Used as functional reference only, not copied directly.
- Useful modules observed: approval, duty/work board, issue board, admin, attendance, reservation.

### Hanbiro Approval

Used as UI/function reference for electronic approval feature structure.

### Organization PDF

The user provided company organization chart:

```text
C:\Users\gwong\Downloads\12.pdf
```

Extracted org chart highlights:

- 대표이사: 최동균
- 카본생산: 조현철 총괄이사
- 영업: 윤주원 총괄이사
- 회계: 권용상 부장이사
- 인사총무: 임정식 부장
- 연구소: 정은영 과장
- 품질보증: 현정환 부장
- 구매전략: team lead is currently vacant per user; UI should show department-level handling for this case
- 생산기술: 김정대 부장

## Current Implemented Screens

### Login

- Company logo image applied from `frontend/public/company-logo.png`
- Login subtitle changed to `SCT-KR Groupware`

### Sidebar

- White sidebar
- Main menu:
  - 대시보드
  - 전자결재
  - 재고관리
  - 프로젝트
  - 설비 관리
  - 게시판
- 설비 관리 and 게시판 have child menu trees
- Child menu styling uses one-level-right indentation like a Word tree
- User settings gear moved to lower-left user area
- Account settings reduced to password change and theme settings

### Dashboard

- Current dashboard is still relatively simple.
- A Flow-style work hub dashboard was briefly implemented but reverted by user request.
- User wants dashboard work hub direction later after other modules are completed.

### Project Management

Current page file:

```text
frontend/src/pages/ProjectManagement.jsx
frontend/src/pages/ProjectManagement.css
```

Implemented:

- Project landing page appears when clicking `프로젝트`
- Favorite projects appear first as cards
- Company-wide project list appears below
- Clicking a project opens detail/workspace view
- Detail view includes:
  - Project workspace header
  - Project summary metrics
  - Flow-style work board: 요청 / 진행 / 검토 / 완료
  - AI task draft panel
  - Collaboration feed
  - Existing Gantt chart
  - Task/output table
  - Issue Kanban board
- Detail view includes `프로젝트 목록` button to return to landing page

### Inventory

Current page file:

```text
frontend/src/pages/Inventory.jsx
frontend/src/pages/Inventory.css
```

Implemented:

- Existing inventory screen with backend stats/items
- Styling adjusted to card-like page container

### Board

Current page file:

```text
frontend/src/pages/BoardPage.jsx
frontend/src/pages/BoardPage.css
```

Implemented:

- Board tree in sidebar:
  - 공지사항
  - 부서게시판
  - 자료실
  - 자유게시판
- Board page has sample rows/content
- Styling adjusted to card-like page container

### Equipment Management

Current page file:

```text
frontend/src/pages/EquipmentManagement.jsx
frontend/src/pages/EquipmentManagement.css
```

Implemented:

- Equipment management dashboard first page
- Dashboard cards:
  - 관리 문서
  - 입력 데이터
  - 결재 진행
  - 완료 문서
- Monthly progress status list
- Warning items panel
- Work document cards below dashboard
- Work document cards were reduced in size
- Lower duplicate pending approval panel removed
- Equipment child menu in sidebar:
  - 교육 기록서
  - 계획보전/개조 현황
  - 특수공정 점검
  - 월간 유틸리티 점검
  - 설비 점검표
  - 스페어 파트 현황

### Approval

Current page files:

```text
frontend/src/pages/ApprovalForm.jsx
frontend/src/pages/ApprovalForm.css
```

Implemented:

- Rebuilt from old single draft document into an approval module
- Approval page uses internal detailed sidebar:
  - 새 결재 작성
  - 결재 대기함
  - 진행 문서함
  - 완료 문서함
  - 반려/회수 문서
  - 임시보관함
  - 참조/열람 문서
  - 문서 보관함
  - 결재선 관리
  - 양식 관리
  - 알림/경고 현황
- Draft page supports:
  - Template selection
  - Internal approval line
  - Consensus departments
  - Receiving departments
  - Reference/viewer departments
  - Security approval toggle
- Organization selector is based on the provided PDF
- 구매전략 team lead vacancy is reflected in UI

#### Approval Form Management

Implemented in `양식 관리`:

- Departments arranged horizontally as columns
- Each department contains sample approval forms vertically
- 5 sample forms per department
- Each department column has internal vertical scroll when forms exceed card height
- Form item edit text was replaced with edit icon
- Drag and drop supported:
  - Drag a form from one department column to another
  - Moves the form between department groups in local UI state
- Top-right action:
  - Only `양식 업로드` button remains
  - Clicking it opens upload panel
  - Upload panel lets admin select target department and choose file

## Styling Direction

The user has been experimenting with whether pages should use full-window surfaces or card-like containers.

Current user preference:

- Inventory, project, and board should be card-style again
- They should still feel broad and not too cramped
- Approval can remain a full module with an internal detail sidebar

Current layout:

- `MainLayout` right content padding: `24px`
- Inventory/project/board use white card containers with border/radius/shadow
- Approval uses internal module layout

## GitHub CLI

GitHub CLI was installed at:

```text
C:\Program Files\GitHub CLI\gh.exe
```

Authenticated account:

```text
Slowducks
```

Known issue:

- Codex UI may still display `GitHub CLI를 사용할 수 없음`
- CLI itself works when PATH is patched:

```powershell
$env:Path = "C:\Program Files\GitHub CLI;" + $env:Path
gh auth status
```

## Important Notes

- The current app is still a prototype.
- Most data is mock/static or in-memory.
- Production deployment will require serious backend/database/auth work.
- Avoid copying code directly from external groupware projects; use feature structure and UX ideas only.
- User prefers direct, pragmatic Korean communication.

## Recommended Next Work

1. Approval backend data model
   - documents
   - approval lines
   - consensus
   - receive departments
   - references/viewers
   - history
   - attachments

2. User/org DB model
   - departments
   - users
   - positions
   - vacancies
   - roles/permissions

3. Form management backend
   - upload form templates
   - assign forms to departments
   - reorder/move forms between departments

4. Project backend
   - project list
   - favorites
   - tasks
   - issues
   - comments/feed

5. File storage
   - upload/download for approval, board, project, equipment

6. Authentication
   - login IDs
   - password hashing
   - session/token
   - admin/user roles

7. Deployment
   - production DB
   - HTTPS
   - reverse proxy
   - backup
   - logs/monitoring

