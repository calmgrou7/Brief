#!/usr/bin/env python3
"""
멀티 페이지 빌드 스크립트
------------------------------------------------------------
src/pages/*.html 의 본문에 공통 머리말(header)·꼬리말(footer)을 붙여
폴더 최상단에 완성된 페이지를 만듭니다.

    python3 build.py

· 메뉴/연락처를 바꾸려면 → 이 파일의 MENU, FOOTER 를 수정
· 각 페이지 본문을 바꾸려면 → src/pages/파일명.html 수정
수정 후 위 명령을 한 번 실행하면 모든 페이지에 반영됩니다.

각 src/pages 파일 첫 줄은 메타데이터 주석입니다:
<!-- title: 인사말 | group: about | sub: 회사소개 | desc: ... | visual: subvisual1.jpg | tagline: ... -->
group 이 비어 있으면(메인) 서브 비주얼과 탭을 붙이지 않습니다.
"""
import html
import pathlib
import re

ROOT = pathlib.Path(__file__).parent
SITE = "(주)에프엠파트너스"
ON = ' class="on"'
ON_CUR = ' class="on" aria-current="page"'

# (그룹 키, 대메뉴, 영문, 대표 링크, [(하위메뉴, 링크)])
MENU = [
    ("about", "회사소개", "ABOUT US", "greeting.html",
     [("인사말", "greeting.html"), ("연혁", "history.html"), ("오시는 길", "location.html")]),
    ("business", "사업소개", "BUSINESS", "business.html",
     [("사업분야", "business.html")]),
    ("product", "제품소개", "PRODUCT", "product.html",
     [("제품소개", "product.html")]),
    ("community", "커뮤니티", "COMMUNITY", "inquiry.html",
     [("온라인문의", "inquiry.html"), ("공지사항", "notice.html")]),
]


def header(group, page):
    items = []
    for key, ko, en, href, subs in MENU:
        sub = "".join(
            f'<li><a href="{h}"{ON if h == page else ""}>{t}</a></li>' for t, h in subs)
        on = " is-on" if key == group else ""
        items.append(
            f'<li class="has-sub{on}"><a href="{href}">{en}<span>{ko}</span></a><ul class="sub">{sub}</ul></li>')
    mobile = []
    for key, ko, en, href, subs in MENU:
        links = "".join(f'<a href="{h}">{t}</a>' for t, h in subs)
        mobile.append(f'<li><b>{ko}</b><div>{links}</div></li>')
    return f'''<header class="hd" id="top">
  <div class="hd-in">
    <a href="index.html" class="logo" aria-label="에프엠파트너스 홈">
      <img src="assets/img/logo_bottom.png" alt="{SITE}" class="logo-light">
      <img src="assets/img/logo.png" alt="" class="logo-dark" aria-hidden="true">
    </a>
    <nav class="gnb" aria-label="주 메뉴"><ul>{"".join(items)}</ul></nav>
    <div class="hd-btns">
      <a href="location.html" class="btn-line sm">오시는길</a>
      <a href="inquiry.html" class="btn-fill sm">견적 요청</a>
    </div>
    <button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="m-nav m-nav-grp" aria-hidden="true">
  <ul>{"".join(mobile)}</ul>
  <a href="tel:01082875468" class="btn-fill">010-8287-5468 전화상담</a>
</div>'''


FOOTER = '''<footer class="ft">
  <div class="wrap ft-in">
    <img src="assets/img/logo_bottom.png" alt="(주)에프엠파트너스" class="ft-logo">
    <div class="ft-addr">
      <p><span>상호 : 주식회사 에프엠파트너스</span><span>대표 : 김선근</span><span>사업자등록번호 : 711-81-02882</span></p>
      <p><span>주소 : 부산 동래구 명안로93, 1층</span><span>Tel : 051-522-5468</span><span>Fax : 0508-951-1561</span><span>E-mail : fms5468@naver.com</span></p>
      <p class="copy">Copyright © FM PARTNERS. All Rights Reserved.</p>
    </div>
  </div>
</footer>
<div class="quick">
  <a href="tel:01082875468" class="q-call" aria-label="전화 상담"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg></a>
  <a href="#top" class="q-top" aria-label="맨 위로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z"/></svg></a>
</div>
<script src="assets/js/config.js"></script>
<script src="assets/js/notices.js"></script>
<script src="assets/js/main.js"></script>'''


def sub_visual(meta, page):
    group = meta["group"]
    entry = next(m for m in MENU if m[0] == group)
    tabs = "".join(
        f'<li><a href="{h}"{ON_CUR if h == page else ""}>{t}</a></li>'
        for t, h in entry[4])
    crumbs = f'<a href="index.html">HOME</a><i></i><span>{entry[1]}</span>'
    if meta["title"] != entry[1]:
        crumbs += f'<i></i><span>{meta["title"]}</span>'
    return f'''<section class="sv" style="background-image:url(assets/img/{meta.get("visual") or "subvisual1.jpg"})">
  <div class="sv-dim"></div>
  <div class="sv-txt">
    <p class="sv-en">{entry[2]}</p>
    <h1>{entry[1]}</h1>
    <p class="sv-tag">{html.escape(meta.get("tagline", ""))}</p>
  </div>
</section>
<nav class="sub-tabs" aria-label="{entry[1]} 하위 메뉴">
  <div class="wrap"><div class="crumb">{crumbs}</div><ul>{tabs}</ul></div>
</nav>'''


def parse_meta(text):
    m = re.match(r"\s*<!--(.*?)-->", text, re.S)
    meta = {}
    for part in m.group(1).split("|"):
        if ":" in part:
            k, v = part.split(":", 1)
            meta[k.strip()] = v.strip()
    return meta, text[m.end():].lstrip("\n")


def build():
    count = 0
    for src in sorted((ROOT / "src/pages").glob("*.html")):
        meta, body = parse_meta(src.read_text(encoding="utf-8"))
        page = src.name
        group = meta.get("group", "")
        title = f'{meta["title"]} | {SITE}' if group else f'{SITE} | {meta["title"]}'
        desc = html.escape(meta.get("desc", ""))
        top = sub_visual(meta, page) if group else ""
        body_cls = "sub" if group else "main"
        out = f'''<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="assets/img/mainslide1.jpg">
<link rel="icon" href="assets/img/cropped-logo_favi-192x192.png">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/sub.css">
</head>
<body class="{body_cls}">
<!-- 이 파일은 build.py 로 생성됩니다. 수정은 src/pages/{page} 에서 하세요. -->
{header(group, page)}
{top}
<main>
{body}
</main>
{FOOTER}
</body>
</html>
'''
        (ROOT / page).write_text(out, encoding="utf-8")
        count += 1
    print(f"built {count} pages")


if __name__ == "__main__":
    build()
