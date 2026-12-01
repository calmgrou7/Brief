# (주)에프엠파트너스 홈페이지 — 메뉴별 페이지 버전

한 페이지 버전(`../fmpartners`)과 같은 디자인·내용을 기존 사이트 메뉴 구조대로 나눈 버전입니다.

| 메뉴 | 페이지 |
|---|---|
| 메인 | index.html |
| 회사소개 | greeting.html (인사말) · history.html (연혁) · location.html (오시는 길) |
| 사업소개 | business.html (사업분야) |
| 제품소개 | product.html (루센트) |
| 커뮤니티 | inquiry.html (온라인문의) · notice.html (공지사항) |

## 수정하는 법
- **페이지 본문**: `src/pages/파일명.html` 수정 → `python3 build.py` 실행
- **메뉴·하단 회사정보**: `build.py` 의 `MENU`, `FOOTER` 수정 → `python3 build.py` 실행
- **공지사항 올리기**: `assets/js/notices.js` 에 한 줄 추가 (빌드 불필요, 메인·공지 페이지에 자동 표시)
- **견적문의 자동화**: `automation/apps-script.gs` 안내대로 배포 후 `assets/js/config.js` 에 URL 입력

최상단의 *.html 은 빌드 결과물이므로 직접 고치지 말고 src 쪽을 고치세요.
