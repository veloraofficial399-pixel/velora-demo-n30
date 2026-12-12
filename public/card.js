/* Puts the invitation details on the page, opens the ivory curtain with the names,
   lets the curtain's last frame become the first screen, then reveals each part on scroll. */
(function () {
  var D = window.__SK, T = D.t || {};
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lines(e, v) { e.textContent = v || ''; if (String(v || '').indexOf('\n') >= 0) e.style.whiteSpace = 'pre-line'; }
  function has(v) { return String(v || '').trim() !== ''; }
  function maps(q) { q = String(q || '').trim(); return /^https?:\/\//.test(q) ? q : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q); }
  function hide(e) { if (e) e.style.display = 'none'; }

  /* whose name comes first: the groom's side usually prints the groom first, the bride's side the bride */
  var gFirst = D.order !== 'bride';
  var A = gFirst ? D.groom : D.bride, B = gFirst ? D.bride : D.groom;
  var F = { parA: gFirst ? T.pG : T.pB, parB: gFirst ? T.pB : T.pG, child: gFirst ? T.son : T.daughter, ofB: gFirst ? T.daughterOf : T.sonOf };

  /* the names font has no q, x or z: those letters are drawn in the body font so every name still shows */
  function rk(e, v) {
    e.textContent = ''; String(v || '').split(/([qxzQXZ])/).forEach(function (p, i) { if (!p) return; e.appendChild(i % 2 ? el('span', /[qxz]/.test(p) ? 'fb sm' : 'fb', p) : document.createTextNode(p)); });
  }
  $$('[data-t]').forEach(function (e) { var v = T[e.getAttribute('data-t')]; if (typeof v === 'string') lines(e, v); });
  $$('[data-ph]').forEach(function (e) { e.placeholder = T[e.getAttribute('data-ph')] || ''; });
  $$('[data-n]').forEach(function (e) { var v = (e.getAttribute('data-n') === '1' ? A : B) || ''; if (e.closest('.names,.endnames')) rk(e, v); else e.textContent = v; });
  $$('[data-w]').forEach(function (e) { rk(e, has(T.weds) ? T.weds : '&'); });
  $$('[data-f]').forEach(function (e) { lines(e, F[e.getAttribute('data-f')]); });
  $('#request').textContent = [T.request, F.child].filter(has).join(' ');
  if (String(T.request || '').indexOf('\n') >= 0) $('#request').style.whiteSpace = 'pre-line';
  [['blessLine', '#blessLine'], ['ayah', '.ayah'], ['ayahRef', '.ayah-ref'], ['cdLine', '#sCount > .body'], ['rsvpLine', '#sRsvp > .body'], ['place', '.hx-place'], ['tapNote', '.tapnote'], ['endFam', '[data-t=endFam]'], ['jzk', '.jzk']].forEach(function (k) { if (!has(T[k[0]])) hide($(k[1])); });

  var when = new Date(D.iso || '2027-03-14T19:00:00+05:30'); if (isNaN(when)) when = new Date('2027-03-14T19:00:00+05:30');
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var pad = function (n) { return ('0' + n).slice(-2); };
  $('#heroDate').textContent = has(T.heroDate) ? T.heroDate : DAY[when.getDay()] + ' · ' + when.getDate() + ' ' + MON[when.getMonth()] + ' ' + when.getFullYear();
  document.title = (A || '') + ' & ' + (B || '') + ' · Nikah';

  /* our story: the painted couple, or the couple's own photo (storyPhoto) */
  if (D.storyPhoto) $('#storyImg').src = D.storyPhoto;

  /* the celebrations: one arch card each, with its own golden picture */
  var PIC = { mehndi: 'lantern.webp', nikah: 'ev-nikah.webp', walima: 'ev-walima.webp', reception: 'chandelier.webp', flower: 'gold-flower.webp' };
  function pick(x) {
    if (x.pic && PIC[x.pic]) return x.pic; var n = String(x.name || '').toLowerCase();
    if (/meh?e?n?di|mehandi|henna|haldi|manjha|maiyun|ubtan|sanchaq/.test(n)) return 'mehndi';
    if (/nikah|nikkah|nikaah|aqd|wedding|shaadi|shadi/.test(n)) return 'nikah';
    if (/walima|valima|dawat|dinner|feast/.test(n)) return 'walima';
    if (/reception|sangeet|party|baraat|barat|rukhsati|night/.test(n)) return 'reception';
    return 'flower';
  }
  var evs = [];
  (D.events || []).filter(function (x) { return x && has(x.name); }).forEach(function (x) {
    var a = el('article', 'card rv'), im = el('img'); im.src = 'assets/' + PIC[pick(x)]; im.alt = ''; a.appendChild(im);
    a.appendChild(el('h3', '', x.name));
    if (has(x.when)) a.appendChild(el('p', 'when', x.when));
    if (has(x.where)) a.appendChild(el('p', 'where', x.where));
    if (has(x.note)) { var nt = el('p', 'note'); lines(nt, x.note); a.appendChild(nt); }
    if (has(x.map) || has(x.where)) { var m = el('a', '', T.mapLink || 'View map'); m.target = '_blank'; m.rel = 'noopener'; m.href = maps(x.map || [x.where, T.vName, String(T.vAddr || '').split('\n').pop()].filter(has).join(', ')); a.appendChild(m); }
    $('#cards').appendChild(a); evs.push(a);
  });
  if (!evs.length) hide($('#sEvents'));

  /* the venue: the golden palace at night, or the couple's own venue photo (vPhoto) */
  if (D.vPhoto) { $('#vPic').src = D.vPhoto; $('#vPic').classList.add('photo'); }
  $('#vMap').href = maps(D.vMap || [T.vName, T.vAddr].filter(has).join(', '));
  if (!has(T.vName) && !has(T.vAddr)) hide($('#sVenue'));

  /* our moments: only when there are photos */
  var g = (D.gallery || []).filter(Boolean).slice(0, 12);
  g.forEach(function (src) { var f = el('div', 'ph rv'), im = el('img'); im.src = src; im.alt = ''; im.loading = 'lazy'; f.appendChild(im); $('#gal').appendChild(f); });
  if (!g.length) hide($('#sGallery'));

  /* ---------- names on the curtain and on the first screen (a 720x1280 clip, cover) ---------- */
  var intro = $('#intro'), vid = $('#curtain'), poster = $('#poster'), hint = $('#hint'), hero = $('#hero');
  function fit(box) {
    var L = box.querySelector('.names'); if (!L) return;
    var a = Math.max(box.clientWidth / 720, box.clientHeight / 1280);
    L.style.width = 720 * a + 'px'; L.style.height = 1280 * a + 'px'; box.style.setProperty('--a', a + 'px');
    /* the space above the names, where the blessing at the top sits (the clip is cropped on short or wide screens) */
    if (box === hero) { var H = box.clientHeight, bh = 1280 * a, off = (H - bh) / 2, tt = Math.max(H * .02, off + .05 * bh); box.style.setProperty('--tt', tt + 'px'); box.style.setProperty('--th', Math.max(60, off + .385 * bh - tt - H * .025) + 'px'); }
    [].slice.call(L.querySelectorAll('.nm')).forEach(function (n, i) {
      var f = (i === 1 ? 75 : 86) * a, max = 540 * a; n.style.fontSize = f + 'px';
      if (n.scrollWidth > max) n.style.fontSize = f * max / n.scrollWidth + 'px';
    });
  }
  function refit() { if (intro && intro.isConnected) fit(intro); fit(hero); layout(); onScroll(); }
  window.addEventListener('resize', refit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);

  /* ---------- the song ---------- */
  var song = $('#song'), music = $('#music'), fx = $('#fx');
  if (D.song) { song.preload = 'auto'; song.src = D.song; song.load(); music.hidden = false; }
  function play() { if (D.song && song.paused) { var p = song.play(); if (p && p.then) p.then(function () { music.classList.add('on'); }).catch(function () {}); else music.classList.add('on'); } }
  music.addEventListener('click', function () { if (song.paused) play(); else { song.pause(); music.classList.remove('on'); } });

  /* ---------- the curtain ---------- */
  var inNames = [].slice.call(intro.querySelectorAll('.nm')), T0 = [2.65, 3, 3.12], started = false, finished = false, drift = 0;
  function tick() {
    var t = vid.currentTime;
    inNames.forEach(function (n, i) { var k = Math.max(0, Math.min(1, (t - T0[i]) / .48)); n.style.opacity = k; n.style.filter = 'blur(' + (1 - k) * 5 + 'px)'; });
    if (!finished && !vid.ended) requestAnimationFrame(tick);
  }
  function noVideo() {
    if (finished || intro.classList.contains('novideo')) return;
    intro.classList.add('novideo');
    inNames.forEach(function (n, i) { setTimeout(function () { n.style.opacity = 1; n.style.filter = 'none'; }, 700 + i * 350); });
    setTimeout(finish, 2900);
  }
  function opened() {
    document.body.classList.remove('locked'); document.body.classList.add('open');
    shower(24, 12); if (!drift) drift = setInterval(function () { if (!document.hidden) shower(1, 3); }, 7000);
    reveal();
  }
  function start() {
    if (started) return; started = true;
    intro.classList.add('playing'); hint.classList.remove('on'); play();
    if ('requestVideoFrameCallback' in vid) vid.requestVideoFrameCallback(function () { poster.hidden = true; });
    else vid.addEventListener('playing', function () { setTimeout(function () { poster.hidden = true; }, 80); });
    var p = vid.play(); if (p && p.catch) p.catch(noVideo);
    requestAnimationFrame(tick);
    setTimeout(function () { if (vid.currentTime < .05) noVideo(); }, 2500);
    setTimeout(finish, 7000);
  }
  function finish() {
    if (finished) return; finished = true;
    inNames.forEach(function (n) { n.style.opacity = 1; n.style.filter = 'none'; });
    setTimeout(function () { window.scrollTo(0, 0); intro.classList.add('done'); opened(); setTimeout(function () { intro.remove(); }, 1400); }, 350);
  }
  vid.addEventListener('ended', finish);
  intro.addEventListener('pointerdown', play);
  intro.addEventListener('click', start);
  intro.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(); } });
  setTimeout(function () { hint.classList.add('on'); }, 700);

  /* ---------- petals and gold sparkles ---------- */
  function petal(x, delay) {
    var e = el('i', 'petal');
    e.style.cssText = 'left:' + x + '%;--w:' + (10 + Math.random() * 9) + 'px;--d:' + (7 + Math.random() * 5) + 's;--x1:' + Math.round(Math.random() * 60 - 30) + 'px;--x2:' + Math.round(Math.random() * 60 - 30) + 'px;animation-delay:' + delay + 's';
    fx.appendChild(e); setTimeout(function () { e.remove(); }, (13 + delay) * 1000);
  }
  function spark(delay) {
    var e = el('i', 'spark');
    e.style.cssText = 'left:' + Math.random() * 96 + '%;top:' + (8 + Math.random() * 70) + '%;--d:' + (1.6 + Math.random() * 1.4) + 's;animation-delay:' + delay + 's';
    fx.appendChild(e); setTimeout(function () { e.remove(); }, (4 + delay) * 1000);
  }
  function shower(p, s) { var i; for (i = 0; i < p; i++) petal(Math.random() * 98, p > 1 ? Math.random() * 2.4 : 0); for (i = 0; i < s; i++) spark(Math.random() * 2); }
  var couple = $('#couple');
  couple.addEventListener('click', function () {
    couple.classList.remove('pop'); void couple.offsetWidth; couple.classList.add('pop');
    for (var i = 0; i < 16; i++) petal(18 + Math.random() * 64, Math.random() * .8);
    for (i = 0; i < 6; i++) spark(Math.random() * .6);
  });

  /* ---------- each part comes in as it scrolls up (a position check: a fully clipped title never counts as visible to IntersectionObserver) ---------- */
  var pending = $$('.rv'), rq = 0;
  function reveal() { rq = 0; var line = innerHeight * .9; pending = pending.filter(function (e) { if (e.getBoundingClientRect().top < line && e.offsetParent !== null) { e.classList.add('in'); return false; } return true; }); }

  /* ---------- each section rises over the one before in an arch; the first one shown after the hero sits flat ---------- */
  var secs = $$('main > .sec'), raf = 0;
  function layout() { var f = false; secs.forEach(function (s) { var on = !f && getComputedStyle(s).display !== 'none'; s.classList.toggle('first', on); if (on) f = true; }); }
  function onScroll() { raf = 0; reveal(); }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
  window.addEventListener('load', refit);

  /* ---------- the countdown ---------- */
  var cells = $$('.clock b');
  function count() { var s = Math.max(0, Math.floor((when - Date.now()) / 1000)); [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) { cells[i].textContent = i || v < 100 ? pad(v) : String(v); }); }
  count(); setInterval(count, 1000);

  /* ---------- the reply card ---------- */
  $('#rsvp').addEventListener('submit', function (e) {
    e.preventDefault(); var n = $('#rName');
    if (!n.value.trim()) { n.focus(); n.placeholder = 'Please write your name'; return; }
    var f = new FormData(this);
    var yes = f.get('attend') === 'Yes', msg = String(f.get('message') || '').trim();
    window.open('https://wa.me/917025423395?text=' + encodeURIComponent('RSVP — Junaid & Hafsa\'s wedding (Sunday, 11 April 2027)\nName: ' + n.value.trim() + '\nAttending: ' + (yes ? 'Joyfully attending' : 'Sending duas (not attending)') + '\nGuests: ' + (yes ? f.get('guests') : '0') + (msg ? '\nNote: ' + msg : '')), '_blank');
    this.style.display = 'none'; $('#thanks').style.display = 'block';
  });

  refit();
})();
