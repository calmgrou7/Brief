/*
 * 사이트 설정 — 이 파일만 고치면 됩니다.
 *
 * FORM_ENDPOINT : 견적문의 폼을 받을 주소
 *   - automation/apps-script.gs 를 구글 Apps Script에 배포한 뒤 받은 웹앱 URL을 넣으세요.
 *     → 문의가 들어오면 구글 시트에 자동 저장 + 대표 메일로 알림이 갑니다.
 *   - 비워두면("") 방문자의 메일 앱이 열리면서 아래 FALLBACK_EMAIL로 보내도록 동작합니다.
 */
window.FM_CONFIG = {
  FORM_ENDPOINT: "",
  FALLBACK_EMAIL: "fms5468@naver.com"
};
