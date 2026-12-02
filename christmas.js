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
        '<div class="xmas-count" id="xmasCount" role="timer" aria-label="Time left on the Christmas offer">' +
          '<div><b data-u="d">0</b><small>Days</small></div>' +
          '<div><b data-u="h">00</b><small>Hours</small></div>' +
          '<div><b data-u="m">00</b><small>Mins</small></div>' +
          '<div><b data-u="s">00</b><small>Secs</small></div>' +
        '</div>' +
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

  /* ---------- countdown ticker ---------- */
  var barTime = document.getElementById('xmasBarTime');
  var countEls = {};
  section.querySelectorAll('[data-u]').forEach(function (b) { countEls[b.dataset.u] = b; });
  function tick() {
    var r = remaining();
    if (r.ms <= 0) { location.reload(); return; } // offer over: reload drops all festive bits
    if (barTime) barTime.textContent = 'Ends in ' + r.d + 'd ' + r.h + 'h ' + pad(r.m) + 'm';
    countEls.d.textContent = r.d;
    countEls.h.textContent = pad(r.h);
    countEls.m.textContent = pad(r.m);
    countEls.s.textContent = pad(r.s);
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
