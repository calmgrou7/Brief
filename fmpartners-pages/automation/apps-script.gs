/**
 * (주)에프엠파트너스 홈페이지 견적문의 자동화
 * ------------------------------------------------------------
 * 홈페이지 문의 → ① 구글 시트에 한 줄 자동 기록 ② 대표 메일로 즉시 알림
 *
 * [설치 방법 — 5분]
 * 1. 구글 시트를 새로 만들고, 메뉴 [확장 프로그램] → [Apps Script] 를 엽니다.
 * 2. 기본 코드를 모두 지우고 이 파일 내용을 붙여넣고 저장합니다.
 * 3. 오른쪽 위 [배포] → [새 배포] → 유형: 웹 앱
 *      - 실행 사용자: 나
 *      - 액세스 권한: 모든 사용자
 *    → [배포] 후 권한 승인, 표시되는 "웹 앱 URL"을 복사합니다.
 * 4. 홈페이지 assets/js/config.js 의 FORM_ENDPOINT 에 그 URL을 붙여넣습니다.
 *
 * 코드를 수정했다면 [배포] → [배포 관리] → 연필 아이콘 → 버전 "새 버전" 으로 다시 배포해야 반영됩니다.
 */

var NOTIFY_EMAIL = "fms5468@naver.com"; // 알림 받을 메일(여러 개는 쉼표로 구분)
var SHEET_NAME = "견적문의";
var HEADERS = ["접수일시", "상태", "성함/업체명", "연락처", "서비스", "현장 위치", "면적(평)", "희망 일정", "문의 내용", "유입 페이지"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var d = JSON.parse(e.postData.contents || "{}");
    if (!d.name || !d.phone) return out({ ok: false, error: "missing fields" });

    var sheet = getSheet();
    sheet.appendRow([
      new Date(), "신규", clean(d.name), clean(d.phone), clean(d.service), clean(d.location),
      clean(d.area), clean(d.date), clean(d.message), clean(d.page)
    ]);

    var subject = "[홈페이지 견적문의] " + clean(d.service) + " · " + clean(d.name);
    var body =
      "새 견적문의가 접수되었습니다.\n\n" +
      "성함/업체명 : " + clean(d.name) + "\n" +
      "연락처     : " + clean(d.phone) + "\n" +
      "서비스     : " + clean(d.service) + "\n" +
      "현장 위치   : " + clean(d.location) + "\n" +
      "면적(평)    : " + clean(d.area) + "\n" +
      "희망 일정   : " + clean(d.date) + "\n\n" +
      "문의 내용\n" + clean(d.message) + "\n\n" +
      "전체 문의 목록: " + SpreadsheetApp.getActiveSpreadsheet().getUrl();
    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);

    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#1b2a55").setFontColor("#ffffff");
    // 상태 열 드롭다운: 신규 → 연락완료 → 실사예정 → 견적발송 → 계약 / 보류
    var rule = SpreadsheetApp.newDataValidation().requireValueInList(["신규", "연락완료", "실사예정", "견적발송", "계약", "보류"]).build();
    sh.getRange("B2:B").setDataValidation(rule);
  }
  return sh;
}

// 시트 수식 주입 방지 + 길이 제한
function clean(v) {
  v = String(v == null ? "" : v).slice(0, 2000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Apps Script 편집기에서 직접 실행해 동작을 확인하는 테스트 함수
function testDoPost() {
  doPost({ postData: { contents: JSON.stringify({ name: "테스트", phone: "010-0000-0000", service: "정기청소·위생관리", message: "테스트 문의" }) } });
}
