/* 화면 그리기: 상태(S)를 받아 각 화면의 HTML을 만듭니다 */
const fresh = (t) => ({
  v: 'wait',
  t: t || '',
  i: -1,
  sub: null,
  p: '',
  e: 0,
  im: 0,
  zoom: false,
  seen: [],
  scale: '',
  mode: '',
  pick: [],
  role: '',
  region: '',
  timing: '',
  f: {},
  ok: {},
  err: '',
  h: [],
});
let S = fresh();
const B = (a, h, c = '', v = '') => `<button class="${c}" data-a="${a}" data-x="${v}">${h}</button>`;
const isO = () => T[S.t].o,
  stu = () => S.t == 'student';
/* 진행 막대: 유형 고르기부터 마무리까지 어디쯤인지 */
const LAST = { end: 80, when: 85, form: 88, form2: 92, agree: 96, leaf: 100 };
const step = () => LAST[S.v] || (S.t ? 8 + ((S.i + 1) / (FL[S.t].order.length + 1)) * 72 : 8);
const head = (o = {}) =>
  `<div class="head"><button class="bk" data-a="back" aria-label="이전">${ic('arrow-left', 26, 2.2)}</button><button class="lg" data-a="reset" aria-label="첫 화면으로"><img src="assets/brand/logo.png" alt="앱티핏"></button>${S.t ? `<span class="me">${T[S.t].n}</span>` : ''}<span class="sp"></span>${o.no ? '' : `${S.v == 'gal' ? '' : B('gal', '전체 예시', 'hb')}${S.t && !stu() ? B('consult', '상담 신청', 'hb p') : ''}`}</div><div class="pg"><i style="width:${step()}%"></i></div>`;
/* 제목: 앞은 보통 굵기, 뒤는 굵게 */
const ttl = (a, b, sub = '') => `<h2 class="t">${a} <b>${b}</b></h2>${sub ? `<p class="sb">${sub}</p>` : ''}`;
const two = (x) => ttl(...x.split('\n'));
/* 화면 아래 떠 있는 안내 바 */
const bar = (l, r) => `<div class="ft"><div class="bar">${l}${r}</div></div>`;
const go1 = (a, h) => B(a, `${h}${ic('chevron-right', 26, 2.4)}`, 'pill');

/* 예시 이미지: 실제로 있는 파일만 골라 씁니다 */
const IMAGE_ROOT = 'assets/products/',
  READY = new Map();
const pics = (k) => EXAMPLES[k].images.filter((i) => READY.has(i[0]));
const photo = (k) =>
  ART[k] ||
  sv(`<text x="280" y="260" text-anchor="middle" font-size="30" ${F} fill="#4e5968">이미지를 준비하고 있어요</text>`);
const img = (k, n = 0) => {
  const l = pics(k);
  return l.length
    ? `<img decoding="sync" src="${READY.get(l[n % l.length][0])}" alt="${esc(l[n % l.length][1])}">`
    : photo(k);
};
const has = (k) => pics(k).length > 0;
for (const [k, x] of Object.entries(EXAMPLES))
  for (const [file] of x.images) {
    const tries = /\.\w+$/.test(file) ? [file] : ['.jpg', '.png', '.webp'].map((e) => file + e);
    const load = () => {
      const f = tries.shift();
      if (!f) return;
      const m = new Image();
      m.onload = () => {
        READY.set(file, IMAGE_ROOT + f);
        if (['svc', 'exs', 'gal'].includes(S.v) && P[S.p].x.includes(k)) draw();
      };
      m.onerror = load;
      m.src = IMAGE_ROOT + f;
    };
    load();
  }
const now = (p) => {
  const l = P[p].x,
    k = l[S.e] || l[0],
    g = pics(k);
  return { l, k, g, n: g.length ? S.im % g.length : 0 };
};
const tabs = (p) => {
  const { l, k } = now(p);
  return `<div class="tabs">${l.map((x, i) => `<button data-a="ex" data-x="${i}" aria-pressed="${x == k}">${EXAMPLES[x].name}</button>`).join('')}</div>`;
};
const view = (p) => {
  const { k, g, n } = now(p),
    ph = g.length && g[n][2] == 'phone';
  return `<div class="pv ${g.length ? '' : 'ar'} ${S.zoom ? 'zm' : ''} ${ph ? 'fn' : ''}" ${g.length ? 'data-a="zoom"' : ''} ${g.length > 1 ? 'data-swipe' : ''}>${ph ? phone(READY.get(g[n][0]), g[n][1]) : img(k, n)}${S.zoom ? '<span class="zh">작게 보기</span>' : ''}${g.length > 1 ? `<button class="nx l" data-a="im" data-x="-1" aria-label="이전 이미지">${ic('chevron-left', 32, 2.2)}</button><button class="nx r" data-a="im" data-x="1" aria-label="다음 이미지">${ic('chevron-right', 32, 2.2)}</button>` : ''}</div>`;
};
const cap = (p) => {
  const { k, g, n } = now(p);
  return `<p class="cp"><span class="cx">${EXAMPLES[k].t ? `<b>${EXAMPLES[k].t}</b>` : ''}<span>${g.length ? g[n][1] : EXAMPLES[k].images[0][1]}</span></span><span>${g.length > 1 ? `<span class="ct">${n + 1} / ${g.length}</span>` : g.length ? '' : '이해를 돕는 그림'}${g.length ? '<button class="zb" data-a="zoom">크게 보기</button>' : ''}</span></p>`;
};
const left = () => T[S.t].s.filter((k) => !S.seen.includes(k));
/* 상품 카드: 위에는 실제 화면, 아래에는 궁금한 점과 상품 이름 */
const PHOTO = ['mentor', 'campus', 'lecture'];
const cover = (p) => P[p].cover && READY.get(P[p].cover);
const face = (p) => (cover(p) ? `<img decoding="sync" src="${cover(p)}" alt="">` : img(P[p].x[0]));
const drawn = (p) => !cover(p) && !has(P[p].x[0]);
const thumb = (p) =>
  `<span class="th ${drawn(p) ? 'dr' : !cover(p) && PHOTO.includes(P[p].x[0]) ? 'ph' : ''}"><span>${face(p)}</span></span>`;
const goods = (k, i) =>
  `<button class="gd" data-a="svc" data-x="${k}">${thumb(k)}<span class="ln">${P[k].q}</span><strong>${i ? `<i>${i}</i>` : ''}${P[k].n}</strong><span class="ds">${P[k].c[0]}</span></button>`;
const allGoods = () =>
  `<button class="gd all" data-a="gal"><span class="th mix"><span>${img('kidsTrip')}</span><span>${img('runCare')}</span><span>${face('aptifit')}</span></span><span class="ln">다른 상품도 궁금하다면</span><strong>전체 상품 예시 보기</strong><span class="ds">상품 ${Object.keys(P).length}가지의 화면을 모았어요</span></button>`;
const pick2 = (a, x, art, h, d, btn, p) =>
  `<button class="ch ${p ? 'on' : ''}" data-a="${a}" data-x="${x}"><span class="ar2">${art}</span><strong>${h}</strong><span class="ds">${d}</span>${btn ? `<span class="fb">${btn}</span>` : ''}</button>`;
/* 눌러서 고르는 보기 */
const chip = (a, x, h, on) =>
  `<button data-a="${a}" data-x="${x}" aria-pressed="${!!on}">${on ? ic('check', 20, 2.6) : ''}${h}</button>`;
const chips = (l, k, list, c = '') =>
  `<div class="w2"><label>${l}</label><div class="chips ${c}">${list.map((x) => chip('one', `${k}:${x}`, x, S[k] == x)).join('')}</div></div>`;
const gfx = (f) => `<img class="gx" src="assets/graphics/${f}" alt="">`;
const covers = () =>
  `<span class="cvs">${T[S.t].leaf.map((k) => `<img src="assets/leaflets/${LEAFLETS[k][0]}" alt="">`).join('')}</span>`;
const V = {
  wait: () =>
    `<div class="sc attract" data-a="to" data-x="who">${note()}<img class="attract-logo" src="assets/brand/logo.png" alt="앱티핏"><div class="attract-tagline"><span class="tagline-line1">AI로 정확하고 빠르게<span class="tap-indicator"><span class="tap-icon-wrap"><span class="tap-ripple"></span><span class="tap-ripple d2"></span><span class="tap-icon-circle"></span></span><span class="tap-label">터치해보세요</span></span></span><br><strong><em>나만의 전공적성</em>을 찾아봐요</strong></div>${REVIEWS.length ? `<div class="review-carousel">${REVIEWS.map((r, i) => `<div class="review-card ${i ? '' : 'active'}"><div class="review-role">${r[0]}</div><div class="review-quote">"${r[1]}"</div><div class="review-source">${r[2]}</div></div>`).join('')}</div><div class="review-dots">${REVIEWS.map((_, i) => `<div class="rdot ${i ? '' : 'active'}"></div>`).join('')}</div>` : ''}<div class="uni-marquee-wrap"><div class="uni-marquee-label">앱티핏과 함께하는<br>협력사·대학</div><div class="uni-marquee-track-wrap"><div class="uni-marquee-track">${UNI + UNI}</div></div></div></div>`,
  who: () =>
    `<div class="sc glow">${head({ no: 1 })}${ttl('어디에서', '오셨어요?')}<div class="whos">${[1, 0]
      .map(
        (o) =>
          `<section><p>${o ? '기관' : '개인'}</p><div>${Object.keys(T)
            .filter((k) => !!T[k].o == !!o)
            .map((k) => B('type', `<span>${T[k].d}</span><strong>${T[k].n}</strong>${ic('chevron-right', 26, 2)}`, 'wb', k))
            .join('')}</div></section>`,
      )
      .join('')}</div></div>`,
  goods: () =>
    `<div class="sc glow">${head()}${isO() ? ttl('무엇이', '필요하세요?') : ttl('무엇이', '궁금하세요?')}<div class="gds">${T[S.t].s.map((k, i) => goods(k, i + 1)).join('')}</div></div>`,
  svc: () => {
    const p = P[S.p],
      [a, b] = p.h.split('\n');
    return `<div class="sc glow">${head()}<div class="st"><div><span class="tag">${p.n}</span><h2>${a}\n<em>${b}</em></h2><ul>${p.c.map((x) => `<li>${ic('check', 24, 2.6)}${x}</li>`).join('')}</ul></div><div class="vis"><div class="shot ${drawn(S.p) ? 'dr' : ''}">${face(S.p)}</div></div></div>${bar(`<p><b>${p.x.length}가지 예시</b>로 자세히 보여드려요</p>`, go1('next', peek() == 'exs' ? '화면 예시 보기' : '다음'))}</div>`;
  },
  exs: () =>
    `<div class="sc pale">${head()}${ttl(P[S.p].n, '예시')}<div class="ex">${tabs(S.p)}${view(S.p)}</div>${bar(cap(S.p), go1('next', '다음'))}</div>`,
  gal: () =>
    `<div class="sc pale">${head()}<div class="gal"><div class="rail">${[
      ['공통 상품', (k) => k == 'aptifit'],
      ['기관 상품', (k) => !['aptifit', 'kids'].includes(k)],
      ['개인 상품', (k) => k == 'kids'],
    ]
      .map(
        (g) =>
          `<p>${g[0]}</p>${Object.keys(P)
            .filter(g[1])
            .map((k) => `<button data-a="gp" data-x="${k}" aria-pressed="${k == S.p}">${P[k].n}</button>`)
            .join('')}`,
      )
      .join('')}</div><div class="ex">${tabs(S.p)}${view(S.p)}${cap(S.p)}</div></div></div>`,
  more: () =>
    `<div class="sc glow">${head()}${ttl('더 궁금한 게', '있으세요?')}<div class="gds">${left()
      .map((k) => goods(k))
      .join('')}${allGoods()}</div>${bar('<p>다 보셨다면</p>', go1('next', ['end', 'ask'].includes(peek()) ? '마무리할게요' : '다음'))}</div>`,
  ask: () =>
    `<div class="sc glow">${head()}<div class="qa">${gfx('note.svg')}${two(T[S.t].ask[0])}<p class="sb">고르신 내용은 상담 신청서에 자동으로 담겨요.</p><div class="opt">${T[S.t].ask[1].map((x) => `<button data-a="scale" data-x="${x}" aria-pressed="${x == S.scale}"><i></i>${x}</button>`).join('')}</div></div></div>`,
  end: () => {
    const e = [FL[S.t].end == T[S.t].end[1] ? T[S.t].end[0] : '이제 어떻게\n도와드릴까요?', FL[S.t].end],
      ask = e[1] == 'ask' && !stu(),
      l = pick2(
        'leaf',
        '',
        covers(),
        '리플렛 받기',
        stu() ? '이름이나 연락처는 적지 않아도 돼요' : '연락처 없이 바로 받아 가세요',
        '리플렛 받기',
        !ask,
      ),
      c = pick2('consult', '', gfx('talk.svg'), '상담 신청', '가격과 조건도 직원이 안내해 드려요', '상담 신청하기', ask);
    return `<div class="sc glow">${head({ no: 1 })}${two(e[0])}<div class="chs">${stu() ? l : ask ? c + l : l + c}</div></div>`;
  },
  when: () =>
    `<div class="sc glow">${head({ no: 1 })}${ttl('어떻게', '도와드릴까요?')}<div class="chs">${pick2('mode', 'now', gfx('talk.svg'), '지금 상담', '옆에 있는 직원이 바로 안내해요', '', 1)}${pick2('mode', 'later', gfx('note.svg'), '나중에 연락', '편한 때에 연락드려요')}${pick2('mode', 'material', gfx('mail.svg'), '자료만 받기', '이메일로 보내드려요')}</div></div>`,
  form: () => {
    const o = isO(),
      f = (k, l, ph, t = 'text') =>
        `<label for="f_${k}">${l}<input id="f_${k}" data-f="${k}" type="${t}" placeholder="${ph}" maxlength="${{ org: 100, name: 60, phone: 30, mail: 160 }[k]}" value="${esc(S.f[k] || '')}" autocomplete="off"></label>`;
    return `<div class="sc w">${head({ no: 1 })}${ttl('연락처를', '남겨 주세요')}<div class="fm">${o ? f('org', '기관명', '예: 한빛고등학교') : f('org', '자녀 학년 (선택)', '예: 고1')}${f('name', '성함', '이름')}${f('phone', '연락처', '010-0000-0000', 'tel')}${f('mail', S.mode == 'material' ? '이메일' : '이메일 (선택)', 'name@example.com', 'email')}${o ? chips('직책 (선택)', 'role', ROLES) : ''}</div><p class="er" role="alert" id="er">${S.err}</p>${bar('<p>다음 화면은 눌러서 고르기만 하면 돼요</p>', go1('tomore', '다음'))}</div>`;
  },
  form2: () => {
    const q = T[S.t].ask;
    return `<div class="sc w">${head({ no: 1 })}${ttl('딱 맞게 준비하도록', '알려 주세요')}<div class="fm">${`<div class="w2"><label>관심 있는 상품</label><div class="chips">${[...new Set([...T[S.t].s, 'kids'])].map((k) => chip('pick', k, P[k].n, picks().includes(k))).join('')}</div></div>`}${chips('지역 (선택)', 'region', REGIONS, 'sq')}${q ? chips(S.scale ? `${q[2]} <em>고르신 답을 담아 두었어요</em>` : `${q[2]} (선택)`, 'scale', q[1]) : ''}${isO() && S.t != 'org' ? chips('도입 시기 (선택)', 'timing', TIMINGS) : ''}</div><p class="er" role="alert" id="er">${S.err}</p>${bar('<p>다음 화면에서 동의 내용을 확인해요</p>', go1('toagree', '다음'))}</div>`;
  },
  agree: () => {
    const PV = SETTINGS.privacy,
      who = isO() ? 'org' : 'person',
      c = (k, h, d) =>
        `<button data-a="ok" data-x="${k}" role="checkbox" aria-checked="${!!S.ok[k]}"><i>${ic('check', 24, 2.8)}</i><span>${h}<span>${d}</span></span></button>`,
      dl = (x) => `목적: ${x.purpose}<br>항목: ${x[who]}<br><b>보관: ${x.retention}</b>`;
    return `<div class="sc w">${head({ no: 1 })}${ttl('마지막으로', '확인해 주세요')}<p class="sum">${[MD[S.mode], picks().map((k) => P[k].n).join(', '), ...(S.scale ? [`${T[S.t].ask[2]} ${S.scale}`] : [])].map((x) => `<span>${x}</span>`).join('')}</p><div class="ag"><section><h3>꼭 필요한 동의</h3>${c('must', '[필수] 상담을 위한 개인정보 수집·이용', `${dl(PV.consult)}<br>동의하지 않을 수 있지만, 그 경우 상담을 신청할 수 없어요.`)}${c('adult', '[필수] 성인이에요', '학생에게는 연락처를 받지 않아요.')}</section><section><h3>선택 동의 <span>동의하지 않아도 상담을 신청할 수 있어요</span></h3>${c('promo', '[선택] 상품·행사 안내를 위한 개인정보 수집·이용', dl(PV.promo))}<div class="ads"><strong>[선택] 광고성 정보 수신</strong><p>받아 보실 방법을 골라 주세요. 언제든 철회할 수 있어요.</p><div class="chips">${Object.entries(CH).map(([k, x]) => chip('ok', k, x[0], S.ok[k])).join('')}</div></div></section></div><p class="ask1">개인정보 문의·동의 철회: ${PV.contact}</p><p class="er" role="alert">${S.err}</p>${bar('<p>직원이 확인하고 안내해 드려요</p>', go1('send', '신청하기'))}</div>`;
  },
  sending: () =>
    `<div class="sc b"><div class="mid"><div class="spin"></div><h2>신청을 <b>보내고 있어요</b></h2></div></div>`,
  done: () =>
    `<div class="sc b">${note()}<div class="mid"><h2>${S.mode == 'now' ? '직원이 바로\n<b>안내해 드릴게요</b>' : '신청이 <b>접수됐어요</b>'}</h2><div class="slip"><small>직원이 확인하는 내용</small>${isO() ? '기관' : '개인'} · ${T[S.t].n} · ${MD[S.mode]}<br>${
      picks()
        .map((k) => P[k].n)
        .join(', ') || '관심 상품 미선택'
    }${S.scale ? `<br>${T[S.t].ask[2]}: ${S.scale}` : ''}</div>${B('reset', '처음으로', 'pill q')}</div></div>`,
  leaf: () =>
    `<div class="sc pale">${head({ no: 1 })}<div class="mid lf"><div class="lr"><div class="lvs">${T[S.t].leaf.map((k) => `<img src="assets/leaflets/${LEAFLETS[k][0]}" alt="${LEAFLETS[k][1]} 리플렛 표지">`).join('')}</div><div><h2>직원에게 이 화면을\n<mark>보여주세요</mark></h2><p>${T[S.t].n}용 리플렛을 드릴게요.${S.scale ? `<br>${T[S.t].ask[2]}: ${S.scale}` : ''}</p>${B('reset', '처음으로', 'pill')}</div></div></div></div>`,
};
/* 광고를 받을 방법: [이름, 필요한 연락처] */
const CH = { sms: ['문자', 'phone'], kakao: ['카카오톡', 'phone'], email: ['이메일', 'mail'] };
const MD = { now: '지금 상담', later: '나중에 연락', material: '자료만 받기' };
const UNI = SETTINGS.partners.map(([f, n]) => `<img src="assets/partners/${f}" alt="${esc(n)}">`).join('');
const REVIEWS = SETTINGS.reviews;
const picks = () => S.pick;
