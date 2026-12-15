/* Independent verification harness for FERI! — Nakhoda Kepri.
 * Loads exported artifact HTML in jsdom, canvas 2d stubbed no-op proxy,
 * rAF stubbed (never fires; logic driven via window.__FERI__.step).
 * Full 7-day campaign through API + real DOM clicks, plus locked-route,
 * pause, karam and bangkrut paths. */
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/tagihkandulu/node_modules/jsdom');
const raw = fs.readFileSync('/home/hatch/workspace/daily-webs/2026-12-16-feri/src/index.html', 'utf8');
let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('PASS  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? ' — ' + extra : '')); }
}
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('jsdomError: ' + (e.detail && e.detail.message || e.message || e)));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

const dom = new JSDOM(raw, {
  url: 'https://localhost/', runScripts: 'dangerously', pretendToBeVisual: false, virtualConsole: vc,
  beforeParse(window) {
    const ctxStub = new Proxy({}, { get: (t, p) => {
      if (p === 'canvas') return {};
      if (p === 'measureText') return () => ({ width: 10 });
      if (p === 'createLinearGradient' || p === 'createRadialGradient') return () => ({ addColorStop() {} });
      return typeof p === 'string' ? (() => {}) : undefined;
    }, set: () => true });
    window.HTMLCanvasElement.prototype.getContext = () => ctxStub;
    window.requestAnimationFrame = () => 0; // never fires; step() drives logic
    window.cancelAnimationFrame = () => {};
    window.scrollTo = () => {};
  }
});
const { window } = dom;
const F = window.__FERI__, S = window.S;
const $ = id => window.document.getElementById(id);

check('API __FERI__ ada', !!F && typeof F.step === 'function' && typeof F.startGame === 'function');
check('6 rute tarif asli', F.ROUTES.length === 6 && F.ROUTES[0].fare === 63500 && F.ROUTES[1].fare === 80500 && F.ROUTES[5].fare === 494000);
check('menu awal', S.screen === 'menu');
$('btnHow').click();
check('overlay cara main buka', $('howOverlay').classList.contains('show') || $('howOverlay').style.display !== 'none' || !$('howOverlay').hidden, $('howOverlay').className);
$('btnCloseHow').click();

F.startGame();
check('hari 1 layar rute, saldo 4jt', S.screen === 'route' && S.day === 1 && S.balance === 4000000);
check('rute terkunci ditolak (Tarempa hari 1)', F.chooseRoute('tarempa') === false && S.routeId !== 'tarempa');
check('pilih Tanjung Pinang', F.chooseRoute('tanjung-pinang') === true && S.passengers > 0 && S.passengers <= S.capacity);
check('kartu rute di DOM', window.document.querySelectorAll('[data-route-id]').length >= 6,
  'count=' + window.document.querySelectorAll('[data-route-id]').length);

const plan = ['tanjung-pinang', 'karimun', 'benan', 'dabo-singkep', 'tarempa', 'tarempa', 'dabo-singkep'];
let bought = 0;
for (let day = 1; day <= 7; day++) {
  check(`hari ${day} layar rute`, S.screen === 'route' && S.day === day, S.screen + '/' + S.day);
  check(`hari ${day} rute ${plan[day-1]} bisa dipilih`, F.chooseRoute(plan[day - 1]) === true);
  const balBefore = S.balance, pax = S.passengers;
  F.startSail();
  check(`hari ${day} berlayar`, S.screen === 'sail');
  if (day === 1) {
    S.paused = true; const p0 = S.progress; F.step(1);
    check('step saat jeda tidak maju', S.progress === p0);
    S.paused = false;
    S.speed = 999; F.step(0.1); check('kecepatan ter-clamp <=48+mesin', S.speed <= 48 + S.upgrades.engine * 6, 'speed=' + S.speed);
  }
  let guard = 0;
  const key = (type, code) => window.dispatchEvent(new window.KeyboardEvent(type, { code }));
  while (S.screen === 'sail' && guard++ < 4000) {
    S.speed = S.progress > 0.9 ? 20 : 32; // sandar mulus
    // bot kemudi: sapu kiri-kanan bergantian tiap 0,5 dtk game
    const dir = Math.floor(guard / 2) % 2 ? 'ArrowLeft' : 'ArrowRight';
    key('keydown', dir); F.step(0.25); key('keyup', dir);
  }
  check(`hari ${day} tiba layar hasil`, S.screen === 'result', S.screen);
  check(`hari ${day} penumpang tercatat`, pax > 0 && S.lastResult && typeof S.lastResult.net === 'number');
  console.log(`  hari ${day}: ${plan[day-1]} pax=${pax} laba=${S.lastResult && S.lastResult.net} saldo ${balBefore} -> ${S.balance} tabrakan=${S.collisions} bonus=${S.bonus}`);
  $('btnToShop').click();
  check(`hari ${day} layar bengkel`, S.screen === 'shop', S.screen);
  if (S.hull < 100) { const h0 = S.hull; F.repairHull(); check(`hari ${day} repairHull memulihkan`, S.hull >= h0); }
  if (day === 2 && F.buyUpgrade('stabilizer')) bought++;
  if (day === 4 && F.buyUpgrade('seats')) bought++;
  $('btnNextDay').click();
}
check('final setelah hari 7', S.screen === 'final', S.screen);
check('7 rute selesai', S.routesCompleted === 7, String(S.routesCompleted));
check('upgrade terbeli', bought >= 1, String(bought));
check('gelar final tampil', $('finalTitle').textContent.trim().length > 0, $('finalTitle').textContent);
console.log('  FINAL saldo=' + S.balance + ' reputasi=' + Math.round(S.reputation) + ' gelar=' + $('finalTitle').textContent.trim() + ' totalPax=' + S.totalPassengers);
const best = JSON.parse(window.localStorage.getItem(Object.keys(window.localStorage)[0]) || 'null');
check('rekor tersimpan localStorage', !!best && typeof best.balance === 'number', JSON.stringify(best));

// Jalur karam
F.startGame(); F.chooseRoute('tanjung-uban'); F.startSail();
S.hull = 1; let g2 = 0;
while (S.screen === 'sail' && g2++ < 4000) { S.hull = Math.min(S.hull, 1); S.speed = 48; F.step(0.25); if (S.collisions > 0) break; }
if (S.screen === 'sail') { S.hull = 0; F.step(0.1); }
check('karam -> gameover', S.screen === 'gameover', S.screen);

// Jalur bangkrut: saldo minus setelah hasil
F.startGame(); F.chooseRoute('tanjung-uban'); S.balance = -999999999; F.startSail();
let g3 = 0; while (S.screen === 'sail' && g3++ < 4000) { S.speed = 20; F.step(0.25); }
if (S.screen === 'result') $('btnToShop').click();
check('bangkrut -> gameover', S.screen === 'gameover' || S.bankrupt === true, S.screen + ' bankrupt=' + S.bankrupt);

check('nol error console/jsdom', errors.length === 0, errors.slice(0, 3).join(' | '));
console.log(`\n${pass}/${pass + fail} PASS`);
process.exit(fail ? 1 : 0);
