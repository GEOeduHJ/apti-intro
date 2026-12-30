/* 신청 보내기: 연결이 끊기면 태블릿에 보관했다가 다시 보냅니다 */
const QK = 'aptifit-intro-queue-v1',
  URL_ = SETTINGS.sheetUrl.trim(),
  DEV = (new URLSearchParams(location.search).get('device') || '').slice(0, 20);
let Q = [],
  busy = 0,
  link = '';
try {
  const q = JSON.parse(localStorage.getItem(QK));
  if (Array.isArray(q)) Q = q;
} catch (e) {}
const keep = () => {
  try {
    Q.length ? localStorage.setItem(QK, JSON.stringify(Q)) : localStorage.removeItem(QK);
  } catch (e) {}
};
function note() {
  const m = !URL_
    ? '시험 모드 · 신청이 저장되지 않아요'
    : S.v != 'wait'
      ? ''
      : Q.length
        ? `전송 대기 ${Q.length}건 · 인터넷 연결을 확인해 주세요`
        : link;
  return m ? `<div class="note">${m}</div>` : '';
}
const newId = () =>
  'k9_' +
  Date.now().toString(36) +
  '_' +
  [...crypto.getRandomValues(new Uint8Array(9))].map((x) => x.toString(16).padStart(2, '0')).join('');
async function call(body) {
  const c = new AbortController(),
    t = setTimeout(() => c.abort(), 15000);
  try {
    const r = await fetch(
      body ? URL_ : URL_ + '?check=1',
      body ? { method: 'POST', body: new URLSearchParams(body), signal: c.signal } : { signal: c.signal },
    );
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}
async function submit() {
  const f = S.f,
    o = isO(),
    g = (k) => (f[k] || '').trim(),
    me = S;
  const p = {
    submission_id: me.id || (me.id = newId()),
    audience: S.t,
    services: picks().join(','),
    organization: o ? g('org') : '개인',
    contact_name: g('name'),
    phone: g('phone'),
    email: g('mail'),
    message: !o && g('org') ? '자녀 학년: ' + g('org') : '',
    consult_mode: S.mode,
    scale: S.scale,
    // 기업·지자체는 규모 대신 시기를 물으므로 그 답을 도입 시기에도 적습니다.
    timing: S.t == 'org' ? S.scale.replace('아직 미정', '미정') : S.timing,
    role: S.role,
    region: S.region,
    viewed: S.seen.join(','),
    event: SETTINGS.event,
    promo_consent: S.ok.promo ? 'yes' : 'no',
    ad_channels: Object.keys(CH)
      .filter((k) => S.ok[k])
      .join(','),
    consent: 'yes',
    privacy_version: SETTINGS.privacy.version,
    device_id: DEV,
    website: '',
  };
  const end = () => {
    if (S != me) return;
    S.v = 'done';
    S.h = [];
    S.f = {};
    draw();
  };
  if (!URL_) return end();
  S.v = 'sending';
  S.err = '';
  draw();
  let r;
  try {
    r = await call(p);
  } catch (e) {}
  if (r && !r.ok && r.canEdit && S == me && !/몰리고|설정/.test(r.message)) {
    S.v = 'agree';
    S.err = r.message;
    return draw();
  }
  if (!(r && r.ok)) {
    Q.push(p);
    keep();
  }
  end();
}
async function flush() {
  if (!URL_ || busy || !Q.length) return;
  busy = 1;
  const p = Q[0];
  try {
    const r = await call(p);
    if (r && r.ok) Q = Q.filter((x) => x.submission_id != p.submission_id);
    else Q.push(Q.shift());
  } catch (e) {}
  busy = 0;
  keep();
  if (S.v == 'wait') draw();
}
setInterval(flush, 20000);
addEventListener('online', flush);
async function check() {
  if (!URL_) return;
  try {
    const r = await call();
    link = !r.ready
      ? '신청 시트 준비가 필요해요 (setupApplicationSheet 실행)'
      : r.privacy_version != SETTINGS.privacy.version
        ? '개인정보 안내 버전이 Code.gs와 달라요'
        : '';
  } catch (e) {
    link = '신청 시트에 연결되지 않아요';
  }
  if (S.v == 'wait') draw();
  if (link) setTimeout(check, 30000);
}
