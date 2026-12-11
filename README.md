# 강한솔 · Database Engineer 포트폴리오

데이터베이스 엔지니어를 지망하는 강한솔의 포트폴리오 사이트입니다.

## 프로젝트
- **Azure 3-tier 인프라 구축** — WAS + DB 담당. MySQL Flexible Server Zone-redundant HA, 강제 장애 조치 실측 RTO 38.3초, PITR 삭제 데이터 10/10건 복원
- **ArkBlock** — AI 채팅·문서 관리 서비스. 웹 클라이언트 개발 및 FastAPI 서버 연동
- **알아서(AI-Raseo)** — AI 자동 분리수거·실시간 모니터링. React 대시보드, WebSocket 실시간 통신

## 구성
- `index.html` — 홈과 프로젝트 상세 화면 (주소 뒤 `#azure-3tier`, `#arkblock`, `#ai-raseo`)
- `assets/` — 스타일, 프로젝트 데이터(`data.js`), 화면 전환 스크립트
- `img/` — 프로젝트 이미지

빌드 과정 없이 정적 파일만으로 동작합니다.
