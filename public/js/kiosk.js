/* 부스용 동작: 자동 복귀, 화면 채우기, 화면 꺼짐 방지, 오프라인 준비, 시작 */
/* ---------- 아무도 없으면 처음 화면으로 ---------- */
let last = Date.now();
const seen = () => {
  last = Date.now();
  $('stay').hidden = true;
};
for (const ev of ['pointerdown', 'keydown', 'input']) document.addEventListener(ev, seen, true);
setInterval(() => {
  if (S.v == 'wait' || S.v == 'sending') {
    last = Date.now();
    $('stay').hidden = true;
    return;
  }
  const d = S.v == 'done',
    lim = d ? SETTINGS.doneSeconds : ['form', 'form2', 'agree'].includes(S.v) ? SETTINGS.formIdleSeconds : SETTINGS.idleSeconds,
    n = Math.ceil(lim - (Date.now() - last) / 1000);
  if (n <= 0) {
    $('stay').hidden = true;
    if (document.activeElement) document.activeElement.blur();
    return ACT.reset();
  }
  $('stay').hidden = d || n > SETTINGS.warnSeconds;
  $('sec').textContent = n;
}, 500);

/* ---------- 화면을 꽉 채우기: 비율이 다른 아이패드에서도 여백 없이 늘어납니다 ---------- */
let lw = 0;
function fit() {
  const w = $('fit').clientWidth,
    h = $('fit').clientHeight,
    a = document.activeElement;
  if (!w || !h || (w == lw && a && a.tagName == 'INPUT')) return;
  lw = w;
  const k = Math.min(w / 1180, h / 820),
    c = $('cv').style;
  c.width = w / k + 'px';
  c.height = h / k + 'px';
  c.transform = `scale(${k})`;
}
new ResizeObserver(fit).observe($('fit'));
document.addEventListener('focusout', () =>
  setTimeout(() => {
    const a = document.activeElement;
    if (!a || a.tagName != 'INPUT') {
      scrollTo(0, 0);
      fit();
    }
  }, 120),
);
document.addEventListener('gesturestart', (e) => e.preventDefault());
const awake = () => {
  try {
    navigator.wakeLock && navigator.wakeLock.request('screen').catch(() => {});
  } catch (e) {}
};
document.addEventListener('pointerdown', awake, { once: true });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    awake();
    flush();
  }
});
fit();
draw();
check();
flush();

/* ---------- 오프라인 준비: 한 번 열어 두면 인터넷이 끊겨도 화면이 열립니다 ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http'))
  addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('sw.js');
      const r = await navigator.serviceWorker.ready;
      setTimeout(
        () =>
          r.active.postMessage(
            [...document.querySelectorAll('link[href],script[src]')]
              .map((e) => e.href || e.src)
              .concat(
                [...READY.values()],
                IMAGE_ROOT + PHONE_HEADER,
                SETTINGS.partners.map((p) => 'assets/partners/' + p[0]),
                Object.values(LEAFLETS).map((l) => 'assets/leaflets/' + l[0]),
                ['talk.svg', 'note.svg', 'mail.svg'].map((f) => 'assets/graphics/' + f),
                'assets/brand/logo.png',
                'assets/fonts/pretendard-subset.woff2',
                './',
              ),
          ),
        4000,
      );
    } catch (e) {}
  });
