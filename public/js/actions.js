/* 화면 이동과 버튼 동작 */
const seq = () => FL[S.t].order;
const peek = () => (S.sub ? S.sub.l[S.sub.i + 1] || S.sub.b : seq()[S.i + 1] || 'end');
function enter(v) {
  if (v == 'svc' || v == 'exs') {
    if (!S.p || !T[S.t].s.includes(S.p)) S.p = T[S.t].s[0];
    if (!S.seen.includes(S.p)) S.seen.push(S.p);
  }
  go(v, { e: 0 });
}
function next() {
  const v = peek(),
    h = [S.v, S.p, S.e, S.i, S.sub && { ...S.sub }];
  if (S.sub) {
    S.sub = { ...S.sub, i: S.sub.i + 1 };
    if (S.sub.i >= S.sub.l.length) S.sub = S.sub.up;
  } else S.i++;
  enter(v);
  S.h[S.h.length - 1] = h;
}
function detour(l) {
  const h = [S.v, S.p, S.e, S.i, S.sub && { ...S.sub }];
  S.sub = { l, i: 0, b: S.v, up: S.sub };
  enter(l[0]);
  S.h[S.h.length - 1] = h;
}
function go(v, o = {}) {
  S.h.push([S.v, S.p, S.e, S.i, S.sub && { ...S.sub }]);
  if (S.h.length > 60) S.h.shift();
  Object.assign(S, { v, err: '', im: 0, zoom: false }, o);
  draw();
}
let rv;
let shown = '';
function draw() {
  clearInterval(rv);
  // 같은 화면 안에서 고르거나 넘길 때는 등장 효과를 다시 틀지 않습니다.
  $('cv').classList.toggle('still', S.v == shown && !['wait', 'sending'].includes(S.v));
  shown = S.v;
  $('cv').innerHTML = V[S.v]();
  phoneStart();
  if (S.v == 'wait' && REVIEWS.length) {
    let i = 0;
    rv = setInterval(() => {
      i = (i + 1) % REVIEWS.length;
      for (const q of ['.review-card', '.rdot'])
        $('cv')
          .querySelectorAll(q)
          .forEach((e, n) => e.classList.toggle('active', n == i));
    }, 3500);
  }
}
const ACT = {
  to: (v) => go(v),
  back() {
    const h = S.h.pop();
    if (!h) return ACT.reset();
    [S.v, S.p, S.e, S.i, S.sub] = h;
    S.err = '';
    draw();
  },
  reset() {
    S = fresh();
    draw();
  },
  type(k) {
    S = Object.assign(fresh(k), { h: S.h, v: 'who' });
    next();
  },
  next: () => next(),
  svc(k) {
    S.p = k;
    if (S.v == 'goods') next();
    else {
      detour(['svc', 'exs']);
    }
  },
  ex(i) {
    S.e = +i;
    S.im = 0;
    draw();
  },
  // 휴대폰 화면을 만질 때는 크게 보기가 눌리지 않게 합니다.
  hold() {},
  zoom() {
    S.zoom = !S.zoom;
    draw();
  },
  im(d) {
    const n = pics(P[S.p].x[S.e] || P[S.p].x[0]).length;
    S.im = ((S.im % n) + +d + n) % n;
    draw();
  },
  gal: () => go('gal', { p: S.p || (S.t ? T[S.t].s[0] : 'aptifit'), e: 0 }),
  gp(k) {
    S.p = k;
    S.e = 0;
    S.im = 0;
    draw();
  },
  scale(x) {
    S.scale = x;
    next();
  },
  leaf: () => go('leaf'),
  consult: () => go('when'),
  mode: (m) => go('form', { mode: m }),
  pick(k) {
    const l = [...picks()],
      i = l.indexOf(k);
    i < 0 ? l.push(k) : l.splice(i, 1);
    S.pick = l;
    S.err = '';
    draw();
  },
  tomore() {
    const f = S.f,
      b = (k) => !(f[k] || '').trim();
    S.err =
      isO() && b('org')
        ? '기관명을 입력해 주세요.'
        : b('name')
          ? '성함을 입력해 주세요.'
          : S.mode == 'material' && b('mail')
            ? '자료를 받을 이메일을 입력해 주세요.'
            : b('phone') && b('mail')
              ? '연락처나 이메일 중 하나를 입력해 주세요.'
              : !b('phone') && (!/^[0-9+().\-\s]+$/.test(f.phone.trim()) || f.phone.replace(/\D/g, '').length < 7)
                ? '연락처를 확인해 주세요.'
                : !b('mail') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.mail.trim())
                  ? '이메일 주소를 확인해 주세요.'
                  : '';
    S.err ? draw() : go('form2');
  },
  toagree() {
    S.err = picks().length ? '' : '관심 있는 상품을 골라 주세요.';
    S.err ? draw() : go('agree');
  },
  ok(k) {
    S.ok[k] = !S.ok[k];
    // 홍보용 이용에 동의하지 않으면 광고도 보낼 수 없으므로 함께 끕니다. 대신 켜 주지는 않습니다.
    if (k == 'promo' && !S.ok.promo) for (const c in CH) S.ok[c] = false;
    S.err = '';
    draw();
  },
  send() {
    const ch = Object.keys(CH).filter((k) => S.ok[k]),
      no = ch.find((k) => !(S.f[CH[k][1]] || '').trim());
    S.err = !S.ok.must
      ? '상담을 위한 개인정보 수집·이용 동의가 필요해요.'
      : !S.ok.adult
        ? '성인만 상담을 신청할 수 있어요.'
        : ch.length && !S.ok.promo
          ? '광고성 정보를 받으시려면 상품·행사 안내를 위한 개인정보 이용에도 동의해 주세요.'
          : no
            ? `${CH[no][0]}${no == 'kakao' ? '으' : ''}로 받으시려면 앞으로 돌아가 ${CH[no][1] == 'mail' ? '이메일 주소를' : '연락처를'} 입력해 주세요.`
            : '';
    S.err ? draw() : submit();
  },
  // 하나만 고르는 보기. 다시 누르면 취소됩니다.
  one(x) {
    const i = x.indexOf(':'),
      k = x.slice(0, i),
      v = x.slice(i + 1);
    S[k] = S[k] == v ? '' : v;
    draw();
  },
};
let swiped = false;
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (swiped) return void (swiped = false);
  if (b) ACT[b.dataset.a](b.dataset.x);
});
// 예시 이미지를 손가락으로 밀어 넘기기
let sx = null;
document.addEventListener('pointerdown', (e) => {
  swiped = false;
  sx = e.target.closest('[data-swipe]') && !e.target.closest('button') ? e.clientX : null;
});
document.addEventListener('pointerup', (e) => {
  if (sx != null && Math.abs(e.clientX - sx) > 50) {
    swiped = true;
    ACT.im(e.clientX < sx ? 1 : -1);
  }
  sx = null;
});
document.addEventListener('input', (e) => {
  if (e.target.dataset.f) {
    S.f[e.target.dataset.f] = e.target.value;
    const r = $('er');
    if (r) r.textContent = '';
  }
});
