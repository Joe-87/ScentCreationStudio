/* สถิติผู้เข้าชม (Google Analytics 4) + แถบขอความยินยอมคุกกี้
   - โหลด Google Analytics เฉพาะเมื่อผู้เข้าชมกด "ยอมรับ"
   - นับการกดปุ่ม Messenger เป็น event ชื่อ messenger_click */
(function () {
  'use strict';
  var GA_ID = 'G-JCXEZMC04E';
  var KEY = 'scsCookieConsent';
  var choice = null;
  var loaded = false;
  try { choice = localStorage.getItem(KEY); } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function loadGA() {
    if (loaded) return;
    loaded = true;
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function clearGACookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      ['', ';domain=' + host, ';domain=.' + host].forEach(function (d) {
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }

  function save(value) {
    choice = value;
    try { localStorage.setItem(KEY, value); } catch (e) {}
    bar.hidden = true;
    if (value === 'granted') {
      loadGA();
    } else {
      clearGACookies();
      if (loaded) location.reload();
    }
  }

  var css = document.createElement('style');
  css.textContent =
    '.cc-bar{position:fixed;left:16px;right:16px;bottom:16px;z-index:250;max-width:720px;margin:0 auto;display:flex;align-items:center;gap:20px;padding:16px 20px;background:#fff;color:#1A1A1A;border:1px solid rgba(184,151,58,.45);border-radius:10px;box-shadow:0 8px 32px rgba(24,62,114,.2);font:14px/1.6 Jost,system-ui,sans-serif}' +
    '.cc-bar[hidden]{display:none}.cc-bar p{margin:0;flex:1}.cc-btns{display:flex;gap:10px;flex-shrink:0}' +
    '.cc-bar button{font:600 14px/1 Jost,system-ui,sans-serif;padding:13px 20px;border-radius:999px;border:1.5px solid #183E72;background:#fff;color:#183E72;cursor:pointer;white-space:nowrap}' +
    '.cc-bar button.cc-yes{background:#183E72;color:#fff}.cc-bar button:focus-visible,.cc-link:focus-visible{outline:3px solid #D4AF5A;outline-offset:2px}' +
    '.cc-link{font:inherit;font-size:12px;color:rgba(255,255,255,.9);background:none;border:0;padding:6px 0;text-decoration:underline;cursor:pointer}' +
    '@media(max-width:640px){.cc-bar{flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px}.cc-btns button{flex:1}}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.className = 'cc-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'การใช้คุกกี้');
  bar.hidden = true;
  bar.innerHTML =
    '<p>เราใช้คุกกี้ของ Google Analytics เพื่อเก็บสถิติการเข้าชมและนำไปปรับปรุงเว็บไซต์</p>' +
    '<div class="cc-btns"><button type="button" class="cc-no">ไม่ยอมรับ</button><button type="button" class="cc-yes">ยอมรับ</button></div>';
  document.body.appendChild(bar);
  bar.querySelector('.cc-yes').addEventListener('click', function () { save('granted'); });
  bar.querySelector('.cc-no').addEventListener('click', function () { save('denied'); });

  /* ลิงก์ท้ายเว็บสำหรับเปลี่ยนใจภายหลัง */
  var foot = document.querySelector('.footer-btm');
  if (foot) {
    var link = document.createElement('button');
    link.type = 'button';
    link.className = 'cc-link';
    link.textContent = 'ตั้งค่าคุกกี้';
    link.addEventListener('click', function () { bar.hidden = false; bar.querySelector('.cc-no').focus(); });
    foot.appendChild(link);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="m.me/"]');
    if (!a || !loaded) return;
    gtag('event', 'messenger_click', {
      button_text: a.textContent.trim().replace(/\s+/g, ' ').slice(0, 100),
      page_path: location.pathname
    });
  });

  if (choice === 'granted') loadGA();
  else if (choice !== 'denied') bar.hidden = false;
})();
