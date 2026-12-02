/* ============================================================
   WAKANET CHRISTMAS 2026 OFFER
   Everything festive on the site lives in this one file:
   promo banner, countdown, snow, Santa hat on the logo,
   holiday speed upgrade on the package cards, and the
   "Gift Wakanet to family" option on the signup form.

   To switch it off: set ENABLED to false below, or delete the
   <script src="christmas.js"> line near the end of index.html.
   It also switches itself off automatically once END_DATE passes.
   ============================================================ */
(function () {
  var ENABLED = true;
  var END_DATE = new Date('2026-12-31T23:59:59+03:00'); // 31 Dec 2026, 11:59 PM Nairobi time
  var INSTALL_PRICE = 'KSH 500';
  var SNOW = true;

  if (!ENABLED || Date.now() >= END_DATE.getTime()) return;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var endLabel = END_DATE.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', timeZone: 'Africa/Nairobi' });

  // Next speed tier for the holiday upgrade (55 is the top tier).
  var UPGRADE = { 20: 25, 25: 30, 30: 35, 35: 40, 40: 50, 50: 55 };

  /* ---------- styles ---------- */
  var css = `
  :root { --xmas-red: #c62c2c; --xmas-green: #1f7a4d; --xmas-gold: #f5c451; }
  .xmas-bar { background: linear-gradient(90deg, #8f1d1d, var(--xmas-red) 50%, #8f1d1d); color: #fff; font-size: 0.86rem; position: relative; }
  .xmas-bar::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px;
    background: repeating-linear-gradient(90deg, var(--xmas-gold) 0 10px, transparent 10px 20px, #fff 20px 30px, transparent 30px 40px, var(--xmas-green) 40px 50px, transparent 50px 60px); opacity: .8; }
  .xmas-bar-inner { max-width: 1200px; margin: 0 auto; padding: 8px 44px 10px 5%; display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap; text-align: center; }
  .xmas-bar strong { font-family: 'Syne', sans-serif; letter-spacing: -0.2px; }
  .xmas-bar-time { font-variant-numeric: tabular-nums; background: rgba(0,0,0,.22); padding: 2px 10px; border-radius: 50px; font-size: 0.8rem; white-space: nowrap; }
  .xmas-bar a { color: #fff; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; white-space: nowrap; }
  .xmas-bar-close { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: 0; color: rgba(255,255,255,.75); font-size: 1.1rem; cursor: pointer; padding: 4px 8px; line-height: 1; }
  .xmas-bar-close:hover { color: #fff; }
  body.xmas-bar-on .hero { padding-top: 140px; }

  .nav-logo { position: relative; }
  .xmas-hat { position: absolute; width: 28px; height: 25px; left: 16px; top: 22px; transform: rotate(-18deg); pointer-events: none; filter: drop-shadow(0 2px 3px rgba(0,0,0,.35)); }

  #christmas { background: var(--navy); color: #fff; position: relative; overflow: hidden; padding-top: 64px; padding-bottom: 64px; }
  #christmas::before { content: ''; position: absolute; inset: 0;
    background: radial-gradient(circle at 12% 20%, rgba(198,44,44,.28), transparent 45%), radial-gradient(circle at 88% 80%, rgba(31,122,77,.28), transparent 45%); pointer-events: none; }
  .xmas-wrap { max-width: 1100px; margin: 0 auto; position: relative; text-align: center; }
  .xmas-label { display: inline-block; background: rgba(245,196,81,.15); border: 1px solid rgba(245,196,81,.4); color: var(--xmas-gold); padding: 5px 14px; border-radius: 50px; font-size: 0.78rem; font-weight: 700; letter-spacing: .5px; }
  .xmas-title { font-family: 'Syne', sans-serif; font-weight: 800; font-size: clamp(1.7rem, 4vw, 2.6rem); line-height: 1.15; margin: 14px 0 10px; letter-spacing: -0.5px; }
  .xmas-title span { color: var(--orange); }
  .xmas-sub { color: rgba(255,255,255,.7); max-width: 560px; margin: 0 auto 26px; font-size: 0.98rem; }
  .xmas-count { display: flex; justify-content: center; gap: 10px; margin-bottom: 34px; }
  .xmas-count div { background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); border-radius: 14px; min-width: 74px; padding: 12px 8px 10px; }
  .xmas-count b { display: block; font-family: 'Syne', sans-serif; font-size: 1.9rem; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
  .xmas-count small { display: block; margin-top: 6px; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(255,255,255,.55); }
  .xmas-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; text-align: left; }
  .xmas-card { background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); border-radius: 18px; padding: 22px 20px; display: flex; flex-direction: column; }
  .xmas-card .ico { font-size: 1.6rem; line-height: 1; margin-bottom: 12px; }
  .xmas-card h3 { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; margin-bottom: 6px; }
  .xmas-card p { color: rgba(255,255,255,.68); font-size: 0.88rem; line-height: 1.55; flex: 1; }
  .xmas-card .btn-card { margin-top: 16px; background: var(--orange); }
  .xmas-card .btn-card:hover { background: var(--orange-light); }

  .xmas-upgrade { margin: 8px 0 10px; font-size: 0.74rem; font-weight: 700; line-height: 1.3; color: var(--xmas-red); background: rgba(198,44,44,.08); border: 1px dashed rgba(198,44,44,.45); border-radius: 8px; padding: 5px 6px; }
  .fiber-card.featured .xmas-upgrade { color: #ffd2c4; background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.3); }

  .xmas-gift-toggle { display: flex; align-items: flex-start; gap: 10px; background: rgba(198,44,44,.06); border: 1.5px dashed rgba(198,44,44,.4); border-radius: 12px; padding: 12px 14px; margin-bottom: 16px; cursor: pointer; font-size: 0.88rem; line-height: 1.4; }
  .xmas-gift-toggle input { width: 18px; height: 18px; margin-top: 1px; accent-color: var(--xmas-red); flex-shrink: 0; }
  .xmas-gift-toggle small { display: block; color: var(--muted); font-size: 0.78rem; }
  .xmas-gift-fields { display: none; border-left: 3px solid var(--xmas-red); padding-left: 14px; margin-bottom: 6px; }
  .xmas-gift-fields.open { display: block; }
  .xmas-gift-fields h4 { font-family: 'Syne', sans-serif; font-size: 0.95rem; margin-bottom: 12px; }

  .xmas-hero .hero-overlay { background:
      radial-gradient(circle at 85% 30%, rgba(198,44,44,.35), transparent 40%),
      radial-gradient(circle at 10% 85%, rgba(31,122,77,.35), transparent 45%),
      linear-gradient(160deg, rgba(13,26,54,.95) 0%, rgba(22,36,71,.9) 50%, rgba(58,16,32,.92) 100%); }
  .xmas-hero .hero-grid { grid-template-columns: 1.15fr 1fr; }
  .xmas-hero .xh-badge { background: rgba(245,196,81,.14); border-color: rgba(245,196,81,.45); color: var(--xmas-gold); }
  .xmas-hero h1 span { color: var(--xmas-gold); white-space: nowrap; }
  .xmas-hero p { max-width: 520px; margin-bottom: 24px; }
  .xh-count { display: flex; align-items: center; gap: 8px; margin-bottom: 28px; animation: fadeUp .6s .25s ease both; }
  .xh-count-lbl { color: rgba(255,255,255,.6); font-size: .8rem; font-weight: 600; margin-right: 6px; }
  .xh-count div { background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); border-radius: 12px; min-width: 60px; padding: 8px 6px 6px; text-align: center; }
  .xh-count b { display: block; font-family: 'Syne', sans-serif; color: #fff; font-size: 1.5rem; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
  .xh-count small { display: block; margin-top: 4px; color: rgba(255,255,255,.5); font-size: .64rem; text-transform: uppercase; letter-spacing: 1px; }
  .xmas-hero .btn-primary { background: var(--xmas-red); box-shadow: 0 4px 20px rgba(198,44,44,.45); }
  .xmas-hero .btn-primary:hover { background: #d93a3a; }

  .xh-gift { position: relative; width: 100%; max-width: 380px; margin-top: 34px; border-radius: 24px; padding: 34px 28px 26px;
    background: linear-gradient(160deg, #b32626, #7d1717); box-shadow: 0 24px 80px rgba(0,0,0,.4); overflow: visible; }
  .xh-gift::before { content: ''; position: absolute; top: 0; bottom: 0; left: 50%; width: 26px; margin-left: -13px; background: linear-gradient(90deg, #d9a62f, #f5c451, #d9a62f); opacity: .9; }
  .xh-bow { position: absolute; width: 120px; height: 60px; left: 50%; top: -42px; margin-left: -60px; filter: drop-shadow(0 4px 6px rgba(0,0,0,.3)); z-index: 2; }
  .xh-gift-inner { position: relative; background: #101e3f; border-radius: 18px; padding: 24px 22px 20px; text-align: center; }
  .xh-tag { display: inline-block; font-size: .7rem; font-weight: 700; letter-spacing: 1.2px; text-transform: uppercase; color: var(--xmas-gold); border: 1px solid rgba(245,196,81,.4); border-radius: 50px; padding: 3px 12px; }
  .xh-price { font-family: 'Syne', sans-serif; font-size: 4rem; font-weight: 800; color: #fff; line-height: 1; letter-spacing: -2px; margin-top: 12px; }
  .xh-price small { font-size: 1.2rem; color: var(--orange); letter-spacing: 0; margin-right: 6px; vertical-align: super; }
  .xh-price-lbl { color: rgba(255,255,255,.55); font-size: .85rem; margin: 4px 0 18px; }
  .xh-up-title { font-weight: 700; color: #fff; font-size: .86rem; margin-bottom: 8px; text-align: left; }
  .xh-up { list-style: none; margin: 0 0 16px; padding: 0; text-align: left; }
  .xh-up li { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; font-size: .82rem; color: rgba(255,255,255,.65); padding: 7px 10px; border-radius: 8px; }
  .xh-up li:nth-child(odd) { background: rgba(255,255,255,.05); }
  .xh-up b { color: #fff; font-weight: 600; }
  .xh-arrow { color: var(--xmas-gold); }
  .xh-get { color: #7ee2a8; font-weight: 700; text-align: right; }

  .xh-ornaments { position: absolute; left: 0; right: 0; top: 0; height: 0; z-index: 1; pointer-events: none; }
  .xh-orn { position: absolute; top: 105px; width: 2px; height: var(--len); background: rgba(255,255,255,.25); transform-origin: top center; animation: xhSwing 4s ease-in-out infinite alternate; }
  .xh-orn::after { content: ''; position: absolute; left: 50%; bottom: -22px; width: 24px; height: 24px; margin-left: -12px; border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, rgba(255,255,255,.75), var(--c) 40%, rgba(0,0,0,.35) 100%); box-shadow: 0 0 18px var(--c); }
  .xh-orn::before { content: ''; position: absolute; left: 50%; bottom: -3px; width: 8px; height: 5px; margin-left: -4px; background: #d9a62f; border-radius: 2px; }
  .xh-orn-lg::after { width: 32px; height: 32px; margin-left: -16px; bottom: -30px; }
  @keyframes xhSwing { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }
  @media (prefers-reduced-motion: reduce) { .xh-orn { animation: none; } }
  @media (max-width: 1600px) { .xh-orn:nth-child(2), .xh-orn:nth-child(3), .xh-orn:nth-child(4), .xh-orn:nth-child(5) { display: none; } }
  @media (max-width: 900px) {
    .xh-count { justify-content: center; flex-wrap: wrap; }
    .xh-count-lbl { width: 100%; text-align: center; margin: 0 0 2px; }
    .xmas-hero .hero-grid { grid-template-columns: 1fr; }
    .xh-orn { top: 125px; }
  }
  @media (max-width: 640px) {
    .xh-count div { min-width: 0; flex: 1; max-width: 68px; }
    .xh-count b { font-size: 1.3rem; }
    .xh-orn { --len: 28px !important; }
  }

  #xmasSnow { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 999; }

  @media (max-width: 900px) { .xmas-cards { grid-template-columns: 1fr; } }
  @media (max-width: 640px) {
    .xmas-bar { font-size: 0.78rem; }
    .xmas-bar-inner { gap: 6px 10px; padding: 7px 36px 9px 4%; }
    .xmas-bar .xmas-hide-sm { display: none; }
    body.xmas-bar-on .hero { padding-top: 150px; }
    .xmas-count { gap: 6px; }
    .xmas-count div { min-width: 0; flex: 1; max-width: 76px; padding: 10px 4px 8px; }
    .xmas-count b { font-size: 1.5rem; }
    .xmas-upgrade { font-size: 0.68rem; }
  }`;
  var style = document.createElement('style');
  style.id = 'xmas-style';
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- helpers ---------- */
  function scrollToId(id) {
    var t = document.getElementById(id);
    if (!t) return;
    var top = t.getBoundingClientRect().top + window.pageYOffset - 110;
    window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function remaining() {
    var ms = Math.max(0, END_DATE.getTime() - Date.now());
    var s = Math.floor(ms / 1000);
    return { ms: ms, d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function speedOf(pkg) { var m = /^(\d+)\s*Mbps/.exec(pkg || ''); return m ? +m[1] : null; }

  /* ---------- 1. promo banner with compact countdown ---------- */
  var bar = el(
    '<div class="xmas-bar" role="region" aria-label="Christmas offer">' +
      '<div class="xmas-bar-inner">' +
        '<span>🎄 <strong>Christmas offer:</strong> ' + INSTALL_PRICE + ' installation<span class="xmas-hide-sm"> + a free speed upgrade</span></span>' +
        '<span class="xmas-bar-time" id="xmasBarTime"></span>' +
        '<a href="#christmas" data-xmas-go="christmas">See offer</a>' +
      '</div>' +
      '<button class="xmas-bar-close" aria-label="Hide Christmas offer banner">✕</button>' +
    '</div>'
  );
  var navWrap = document.getElementById('navWrapper');
  var barHidden = false;
  try { barHidden = sessionStorage.getItem('xmasBarHidden') === '1'; } catch (e) {}
  if (navWrap && !barHidden) {
    navWrap.appendChild(bar);
    document.body.classList.add('xmas-bar-on');
    bar.querySelector('.xmas-bar-close').addEventListener('click', function () {
      bar.remove();
      document.body.classList.remove('xmas-bar-on');
      try { sessionStorage.setItem('xmasBarHidden', '1'); } catch (e) {}
    });
  }

  /* ---------- 2. festive touches: Santa hat on the logo ---------- */
  var logo = document.querySelector('.nav-logo');
  if (logo) {
    logo.insertAdjacentHTML('beforeend',
      '<svg class="xmas-hat" viewBox="0 0 64 56" aria-hidden="true">' +
        '<path d="M8 44 C14 22 30 6 50 8 C44 16 46 28 52 40 Z" fill="#c62c2c"/>' +
        '<path d="M50 8 C56 10 60 16 58 24" stroke="#c62c2c" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="58" cy="26" r="6" fill="#fff"/>' +
        '<rect x="2" y="40" width="56" height="12" rx="6" fill="#fff"/>' +
      '</svg>');
  }

  /* ---------- 3. offer section with full countdown ---------- */
  var section = el(
    '<section id="christmas" aria-labelledby="xmasTitle">' +
      '<div class="xmas-wrap">' +
        '<span class="xmas-label">🎄 CHRISTMAS OFFER · ENDS ' + endLabel.toUpperCase() + '</span>' +
        '<h2 class="xmas-title" id="xmasTitle">Get connected for Christmas: <span>' + INSTALL_PRICE + '</span> installation</h2>' +
        '<p class="xmas-sub">Sign up before ' + endLabel + ' and get a free speed upgrade through the holidays. Sending internet home to family? You can gift it too.</p>' +
        '<div class="xmas-cards">' +
          '<div class="xmas-card"><div class="ico">🔧</div><h3>' + INSTALL_PRICE + ' installation</h3>' +
            '<p>Get your home fiber installed for just ' + INSTALL_PRICE + ' when you sign up before ' + endLabel + '.</p>' +
            '<button class="btn-card" data-xmas-go="contact">Claim the offer</button></div>' +
          '<div class="xmas-card"><div class="ico">⚡</div><h3>Free speed upgrade</h3>' +
            '<p>Pay for any package and enjoy the next speed up free through the holidays. Pay for 20 Mbps, get 25 Mbps.</p>' +
            '<button class="btn-card" data-xmas-go="packages">See packages</button></div>' +
          '<div class="xmas-card"><div class="ico">🎁</div><h3>Gift Wakanet to family</h3>' +
            '<p>Pay for a connection at home for your parents or relatives in Ngong. We install it and they enjoy fast internet this festive season.</p>' +
            '<button class="btn-card" data-xmas-gift>Gift a connection</button></div>' +
        '</div>' +
      '</div>' +
    '</section>'
  );
  var packages = document.getElementById('packages');
  if (packages) packages.parentNode.insertBefore(section, packages);

  /* ---------- 3b. Christmas landing hero (replaces the normal hero while the offer runs) ---------- */
  var hero = document.querySelector('.hero');
  var heroGrid = hero && hero.querySelector('.hero-grid');
  if (heroGrid) {
    hero.classList.add('xmas-hero');
    var rows = [[20, 1500], [30, 2500], [40, 3500], [50, 4000]].map(function (p) {
      return '<li><span>Pay for <b>' + p[0] + ' Mbps</b></span><span class="xh-arrow">→</span><span class="xh-get">Get ' + UPGRADE[p[0]] + ' Mbps</span></li>';
    }).join('');
    heroGrid.innerHTML =
      '<div class="hero-content">' +
        '<div class="hero-badge xh-badge">🎄 Christmas offer · ends ' + endLabel + '</div>' +
        '<h1>This Christmas, get connected for just <span>' + INSTALL_PRICE + '</span></h1>' +
        '<p>Fast home fiber in Ngong installed for ' + INSTALL_PRICE + ', plus the next speed up free through the holidays. Sending internet home? Gift Wakanet to your family.</p>' +
        '<div class="xh-count" role="timer" aria-label="Time left on the Christmas offer">' +
          '<span class="xh-count-lbl">Offer ends in</span>' +
          '<div><b data-u="d">0</b><small>Days</small></div>' +
          '<div><b data-u="h">00</b><small>Hrs</small></div>' +
          '<div><b data-u="m">00</b><small>Min</small></div>' +
          '<div><b data-u="s">00</b><small>Sec</small></div>' +
        '</div>' +
        '<div class="hero-btns">' +
          '<a href="#contact" class="btn-primary" data-xmas-go="contact">Claim ' + INSTALL_PRICE + ' installation</a>' +
          '<a href="#contact" class="btn-secondary" data-xmas-gift>🎁 Gift to family</a>' +
        '</div>' +
        '<div class="hero-trust">' +
          ['No contracts', '24hr installation', 'Free router'].map(function (t) {
            return '<div class="hero-trust-item"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>' + t + '</div>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="hero-visual">' +
        '<div class="xh-gift">' +
          '<svg class="xh-bow" viewBox="0 0 120 60" aria-hidden="true">' +
            '<path d="M60 44 C40 10 8 8 12 30 C15 46 42 46 60 44 Z" fill="#f5c451"/>' +
            '<path d="M60 44 C80 10 112 8 108 30 C105 46 78 46 60 44 Z" fill="#f5c451"/>' +
            '<path d="M60 44 C44 24 22 20 24 32 C26 40 44 42 60 44 Z" fill="#d9a62f"/>' +
            '<path d="M60 44 C76 24 98 20 96 32 C94 40 76 42 60 44 Z" fill="#d9a62f"/>' +
            '<circle cx="60" cy="44" r="9" fill="#e8b53e"/>' +
          '</svg>' +
          '<div class="xh-gift-inner">' +
            '<div class="xh-tag">Christmas deal</div>' +
            '<div class="xh-price">' + INSTALL_PRICE.replace('KSH ', '<small>KSH</small>') + '</div>' +
            '<div class="xh-price-lbl">Home fiber installation</div>' +
            '<div class="xh-up-title">⚡ Free holiday speed upgrade</div>' +
            '<ul class="xh-up">' + rows + '</ul>' +
            '<div class="hero-stats">' +
              '<div class="hero-stat"><div class="hero-stat-val">Ksh 1.5k</div><div class="hero-stat-lbl">From / mo</div></div>' +
              '<div class="hero-stat"><div class="hero-stat-val">24/7</div><div class="hero-stat-lbl">Support</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    // hanging baubles along the top edge
    var baubles = [
      ['3%', 60, '#c62c2c'], ['9%', 110, '#f5c451'], ['16%', 40, '#1f7a4d'],
      ['82%', 50, '#f5c451'], ['89%', 120, '#c62c2c'], ['95%', 70, '#1f7a4d']
    ];
    var orn = document.createElement('div');
    orn.className = 'xh-ornaments';
    orn.setAttribute('aria-hidden', 'true');
    orn.innerHTML = baubles.map(function (b, i) {
      return '<span class="xh-orn' + (i === 1 || i === 4 ? ' xh-orn-lg' : '') + '" style="left:' + b[0] + ';--len:' + b[1] + 'px;--c:' + b[2] + ';animation-delay:-' + (i * 0.7) + 's"></span>';
    }).join('');
    hero.appendChild(orn);
  }

  /* ---------- countdown ticker ---------- */
  var barTime = document.getElementById('xmasBarTime');
  var countEls = document.querySelectorAll('[data-u]');
  function tick() {
    var r = remaining();
    if (r.ms <= 0) { location.reload(); return; } // offer over: reload drops all festive bits
    if (barTime) barTime.textContent = 'Ends in ' + r.d + 'd ' + r.h + 'h ' + pad(r.m) + 'm';
    countEls.forEach(function (b) { var u = b.dataset.u; b.textContent = u === 'd' ? r.d : pad(r[u]); });
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 4. holiday speed upgrade on the package cards ---------- */
  document.querySelectorAll('#packages .fiber-card').forEach(function (card) {
    var btn = card.querySelector('.btn-card');
    var m = btn && /selectPackage\('([^']+)'\)/.exec(btn.getAttribute('onclick') || '');
    var speed = m && speedOf(m[1]);
    if (!speed) return;
    var text = UPGRADE[speed]
      ? '🎁 Get ' + UPGRADE[speed] + ' Mbps free till ' + endLabel
      : '🎄 Top speed + ' + INSTALL_PRICE + ' install';
    var tag = el('<div class="xmas-upgrade"></div>');
    tag.textContent = text;
    btn.parentNode.insertBefore(tag, btn);
  });
  var pkgSub = document.querySelector('#packages .section-sub');
  if (pkgSub) pkgSub.insertAdjacentHTML('beforeend', ' <strong style="color:var(--xmas-red)">Christmas: pay for one speed, get the next one up free until ' + endLabel + '.</strong>');

  /* ---------- 4b. swap "Free Installation" wording for the offer price ---------- */
  // Exact phrases from index.html -> Christmas wording. index.html itself is untouched,
  // so the originals come back automatically when this file is off.
  var WORDING = [
    ['All plans include free router, free installation, and unlimited data.', 'All plans include a free router, ' + INSTALL_PRICE + ' Christmas installation, and unlimited data.'],
    ['Free Install', INSTALL_PRICE + ' Install'],
    ['Free Installation', INSTALL_PRICE + ' Installation'],
    ['Router and professional installation included with every fiber plan — zero upfront cost.', 'Free router plus professional installation for just ' + INSTALL_PRICE + ' this Christmas.'],
    ['We provide it as part of the free installation package at no additional cost.', 'It comes free with your installation, at no additional cost.'],
    ['to schedule your free installation.', 'to schedule your installation (just ' + INSTALL_PRICE + ' this Christmas).'],
    ['We Install for Free', 'Installation for Just ' + INSTALL_PRICE],
    ['We install the router at no charge — you pay nothing upfront.', 'Installation is just ' + INSTALL_PRICE + ' this Christmas, and the router is free.']
  ];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) { return n.parentNode.closest('script, style, .xmas-hero, #christmas') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
  });
  var textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach(function (n) {
    var t = n.nodeValue, orig = t;
    for (var i = 0; i < WORDING.length; i++) {
      if (t.indexOf(WORDING[i][0]) !== -1) { t = t.split(WORDING[i][0]).join(WORDING[i][1]); break; }
    }
    if (t !== orig) n.nodeValue = t;
  });
  var refer = document.querySelector('a.btn-refer');
  if (refer) refer.href = refer.href.replace(/with%20free%20installation/, 'with%20KSH%20500%20installation%20this%20Christmas');

  /* ---------- 5. "Gift Wakanet to family" on the signup form ---------- */
  var locInput = document.getElementById('location');
  var locGroup = locInput && locInput.closest('.form-group');
  var giftBox, giftFields;
  if (locGroup) {
    giftBox = el(
      '<label class="xmas-gift-toggle" for="xmasGift">' +
        '<input type="checkbox" id="xmasGift">' +
        '<span>🎁 <strong>Gift Wakanet to family</strong><small>I\'m paying for a connection for someone else, e.g. my parents at home.</small></span>' +
      '</label>');
    giftFields = el(
      '<div class="xmas-gift-fields" id="xmasGiftFields">' +
        '<h4>Who is the gift for?</h4>' +
        '<div class="form-row">' +
          '<div class="form-group"><label for="giftName">Their Full Name *</label><input type="text" id="giftName" placeholder="Recipient\'s name"></div>' +
          '<div class="form-group"><label for="giftPhone">Their Phone Number *</label><input type="tel" id="giftPhone" placeholder="07XX XXX XXX"></div>' +
        '</div>' +
        '<div class="form-group"><label for="giftLocation">Their Location (Ngong area) *</label><input type="text" id="giftLocation" placeholder="e.g. Ngong Town, Kibiko…"></div>' +
      '</div>');
    var pkgGroup = document.getElementById('package').closest('.form-group');
    pkgGroup.parentNode.insertBefore(giftBox, locGroup);
    pkgGroup.parentNode.insertBefore(giftFields, locGroup);

    var nameLabel = document.getElementById('fname').closest('.form-group').querySelector('label');
    var phoneLabel = document.getElementById('phone').closest('.form-group').querySelector('label');
    var orig = { name: nameLabel.textContent, phone: phoneLabel.textContent };
    var giftCheck = giftBox.querySelector('input');
    giftCheck.addEventListener('change', function () {
      var on = giftCheck.checked;
      giftFields.classList.toggle('open', on);
      locGroup.style.display = on ? 'none' : '';
      nameLabel.textContent = on ? 'Your Name (paying) *' : orig.name;
      phoneLabel.textContent = on ? 'Your Phone Number *' : orig.phone;
    });
  }

  /* Wrap the existing WhatsApp form submit so it carries the offer and gift details. */
  window.submitForm = function () {
    var v = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
    var fname = v('fname'), phone = v('phone'), loc = v('location'), pkg = v('package'), msg = v('message');
    var gift = !!(giftBox && giftBox.querySelector('input').checked);
    var gName = v('giftName'), gPhone = v('giftPhone'), gLoc = v('giftLocation');
    if (!fname || !phone || !pkg || (gift ? (!gName || !gPhone || !gLoc) : !loc)) {
      alert('Please fill in all required fields.');
      return;
    }
    var speed = speedOf(pkg);
    var lines = gift
      ? ['Hello Wakanet! I would like to gift an internet connection to family this Christmas. 🎁', '',
         '*Paid by:* ' + fname, '*Payer phone:* ' + phone, '',
         '*Gift for:* ' + gName, '*Their phone:* ' + gPhone, '*Install location:* ' + gLoc]
      : ['Hello Wakanet! I would like to request internet installation.', '',
         '*Name:* ' + fname, '*Phone:* ' + phone, '*Location:* ' + loc];
    lines.push('*Package:* ' + pkg);
    lines.push('*Christmas offer:* ' + INSTALL_PRICE + ' installation' +
      (UPGRADE[speed] ? ' + free upgrade to ' + UPGRADE[speed] + ' Mbps through the holidays' : ''));
    if (msg) lines.push('*Message:* ' + msg);
    document.getElementById('formContent').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
    setTimeout(function () { window.open('https://wa.me/254799611864?text=' + encodeURIComponent(lines.join('\n')), '_blank'); }, 400);
  };

  /* buttons in the banner and offer section */
  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-xmas-go]');
    if (go) { e.preventDefault(); scrollToId(go.getAttribute('data-xmas-go')); return; }
    if (e.target.closest('[data-xmas-gift]')) {
      var c = document.getElementById('xmasGift');
      if (c && !c.checked) { c.checked = true; c.dispatchEvent(new Event('change')); }
      scrollToId('contact');
    }
  });

  /* ---------- 6. subtle snow (off for reduced motion) ---------- */
  if (SNOW && !reduceMotion) {
    var cv = document.createElement('canvas');
    cv.id = 'xmasSnow';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    var W, H, dpr, flakes = [];
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function flake(top) {
      return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1 + Math.random() * 2.2,
               vy: 0.3 + Math.random() * 0.7, sway: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.4 };
    }
    size();
    var count = W < 640 ? 22 : 45;
    for (var i = 0; i < count; i++) flakes.push(flake(false));
    window.addEventListener('resize', size);
    var running = true;
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) requestAnimationFrame(draw);
    });
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy; f.sway += 0.01; f.x += Math.sin(f.sway) * 0.35;
        if (f.y > H + 10) flakes[i] = f = flake(true);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200,214,235,' + f.a + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
})();
