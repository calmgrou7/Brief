(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header / quick buttons on scroll ---------- */
  var hd = $(".hd"), quick = $(".quick");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    hd.classList.toggle("is-solid", y > 60);
    if (quick) quick.classList.toggle("is-on", y > window.innerHeight * 0.5);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = $(".menu-btn"), mNav = $(".m-nav");
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    mNav.setAttribute("aria-hidden", !open);
  }
  if (menuBtn && mNav) {
    menuBtn.addEventListener("click", function () { setNav(!document.body.classList.contains("nav-open")); });
    $$("a", mNav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  }

  /* ---------- Hero slider (메인만) ---------- */
  var slides = $$(".hero-slides .slide"), dots = $$(".hero-dots button"), cur = 0, timer;
  if (slides.length > 1) {
    var go = function (i) {
      slides[cur].classList.remove("is-on"); dots[cur].classList.remove("is-on");
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add("is-on"); dots[cur].classList.add("is-on");
    };
    var play = function () { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 6000); };
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); play(); }); });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
  }

  /* ---------- Notices ---------- */
  var notices = window.FM_NOTICES || [];
  $$("[data-notice-count]").forEach(function (el) { el.textContent = notices.length; });
  $$("[data-notice-list]").forEach(function (list) {
    var limit = parseInt(list.getAttribute("data-limit"), 10) || notices.length;
    if (!notices.length) { list.innerHTML = '<li class="empty">등록된 게시글이 없습니다.</li>'; return; }
    notices.slice(0, limit).forEach(function (n, i) {
      var li = document.createElement("li");
      var full = !list.hasAttribute("data-limit");
      var btn = document.createElement(full ? "button" : "a");
      if (!full) btn.href = "notice.html#n" + i;
      btn.className = "nt-row";
      btn.innerHTML = '<span class="nt-no"></span><span class="nt-title"></span><span class="nt-date"></span>';
      btn.querySelector(".nt-no").textContent = notices.length - i;
      btn.querySelector(".nt-title").textContent = n.title;
      btn.querySelector(".nt-date").textContent = n.date;
      li.id = "n" + i;
      li.appendChild(btn);
      if (full) {
        var body = document.createElement("div");
        body.className = "nt-body"; body.textContent = n.body || "";
        li.appendChild(body);
        btn.setAttribute("aria-expanded", "false");
        btn.addEventListener("click", function () {
          var open = li.classList.toggle("open"); btn.setAttribute("aria-expanded", open);
        });
        if (location.hash === "#n" + i) { li.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
      }
      list.appendChild(li);
    });
  });

  /* ---------- Reveal on scroll + counters ---------- */
  function countUp(el) {
    var end = parseInt(el.getAttribute("data-count"), 10), start = end > 1000 ? end - 30 : 0, t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (end - start) * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        $$("[data-count]", en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Quote form ---------- */
  var form = $("#quoteForm");
  if (!form) return;
  var msg = $(".form-msg", form), cfg = window.FM_CONFIG || {};
  var phoneRe = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;
  function show(text, type) { msg.textContent = text; msg.className = "form-msg " + (type || ""); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.website.value) return; // 스팸 봇 차단(허니팟)

    var bad = [];
    ["name", "phone", "service"].forEach(function (n) {
      var f = form[n], ok = f.value.trim() !== "" && (n !== "phone" || phoneRe.test(f.value.replace(/\s/g, "")));
      f.classList.toggle("invalid", !ok);
      if (!ok) bad.push(f);
    });
    if (bad.length) { show("필수 항목을 확인해주세요. (연락처는 010-0000-0000 형식)", "err"); bad[0].focus(); return; }
    if (!form.agree.checked) { show("개인정보 수집·이용에 동의해주세요.", "err"); return; }

    var data = {
      name: form.name.value.trim(), phone: form.phone.value.trim(), service: form.service.value,
      location: form.location.value.trim(), area: form.area.value.trim(), date: form.date.value,
      message: form.message.value.trim(), page: location.href, submittedAt: new Date().toISOString()
    };

    if (!cfg.FORM_ENDPOINT) { // 엔드포인트 미설정 시 메일 앱으로 전송
      var body = [
        "성함/업체명: " + data.name, "연락처: " + data.phone, "서비스: " + data.service,
        "현장 위치: " + data.location, "면적(평): " + data.area, "희망 일정: " + data.date, "", data.message
      ].join("\n");
      location.href = "mailto:" + cfg.FALLBACK_EMAIL + "?subject=" + encodeURIComponent("[홈페이지 견적문의] " + data.service + " - " + data.name) + "&body=" + encodeURIComponent(body);
      show("메일 앱에서 전송 버튼을 눌러 문의를 완료해주세요.", "ok");
      return;
    }

    var btn = $("button[type=submit]", form);
    btn.disabled = true; btn.textContent = "전송 중…";
    fetch(cfg.FORM_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) })
      .then(function () { form.reset(); show("문의가 접수되었습니다. 담당자가 확인 후 빠르게 연락드리겠습니다.", "ok"); })
      .catch(function () { show("전송에 실패했습니다. 010-8287-5468로 전화 주시면 바로 상담해드립니다.", "err"); })
      .then(function () { btn.disabled = false; btn.textContent = "견적 문의 보내기"; });
  });
})();
