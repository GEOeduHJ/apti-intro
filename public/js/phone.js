/* 휴대폰 화면: 긴 결과지 이미지를 휴대폰 안에 넣고 손가락으로 올리듯 움직입니다.
   화면을 만지면 멈추고 직접 넘길 수 있으며, 5초 동안 만지지 않으면 다시 움직입니다. */
const PHONE_HEADER = 'aptifit/phone-result-header.jpg';
/* 왼쪽 설명: [제목, 설명, 이 위치부터 표시]. 위치는 가로 390 기준 결과지의 높이입니다. */
const PHONE_STEPS = [
  ['순위로 한눈에', '139개 학과 중 나와 맞는 순서대로', 0],
  ['PDF로 간직해요', '버튼을 누르면 요약본을 내려받아요', 150],
  ['1위 학과도 바로', '어떤 학과인지 쉽게 읽어요', 700],
];
const phone = (src, alt) =>
  `<div class="fs"><h3>검사가 끝나면\n<b>휴대폰에서 바로</b></h3><ol>${PHONE_STEPS.map((s) => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol></div><div class="phone" data-a="hold"><div class="sc2"><div class="sb">10:10</div><div class="ur"><span>aptifit.co.kr</span></div><div class="vw" tabindex="0" role="region" aria-label="${alt}. 위아래로 넘길 수 있어요"><div class="in"><img src="${src}" alt="${alt}"><i class="tp"></i></div></div><img class="hd" src="${IMAGE_ROOT + PHONE_HEADER}" alt=""><i class="hm"></i><i class="fg"></i></div></div>`;

let phoneFrame = 0;
function phoneStart() {
  cancelAnimationFrame(phoneFrame);
  const v = document.querySelector('#cv .vw');
  if (!v) return;
  const finger = document.querySelector('#cv .fg'),
    tap = document.querySelector('#cv .tp'),
    items = [...document.querySelectorAll('#cv .fs li')],
    unit = v.clientWidth / 390,
    seenH = v.clientHeight / unit, // 휴대폰 안에서 한 번에 보이는 높이
    end = 2797 - seenH,
    small = seenH < 600,
    pdf = Math.max(160, 822 - seenH);
  /* [멈출 위치, 움직이는 시간, 머무는 시간]. 'tap'은 PDF 버튼을 누르는 모습입니다. */
  const S1 = small
    ? [[110, 0, 2000], [pdf, 1000, 600], ['tap', 700, 900], [885, 1200, 1500], [1195, 1000, 2300], [1600, 1100, 1900], [1960, 1000, 2300], [end, 1100, 2300], [110, 1300, 600]]
    : [[0, 0, 2000], [pdf, 900, 700], ['tap', 700, 900], [840, 1200, 1900], [1180, 1000, 2200], [1590, 1200, 2200], [end, 1300, 2600], [0, 1300, 600]];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    ease = (x) => 1 - Math.pow(1 - x, 4),
    hide = () => {
      finger.style.opacity = 0;
      tap.style.opacity = 0;
    },
    mark = () => {
      const y = v.scrollTop / unit,
        at = Math.max(...PHONE_STEPS.map((s, i) => (y >= s[2] ? i : 0)));
      items.forEach((e, i) => e.classList.toggle('on', i == at));
    };
  let n = 0,
    t0 = 0,
    from = 0,
    wait = 0,
    drag = null;
  v.scrollTop = S1[0][0] * unit;
  mark();
  v.addEventListener('scroll', mark, { passive: true });
  const hand = (e) => {
    if (e.type == 'pointermove' && !e.buttons) return;
    wait = performance.now() + 5000;
    hide();
  };
  for (const ev of ['pointerdown', 'pointermove', 'touchmove', 'wheel']) v.addEventListener(ev, hand, { passive: true });
  // 마우스로 볼 때도 끌어서 넘길 수 있게 합니다.
  const k = v.getBoundingClientRect().width / v.clientWidth || 1;
  v.addEventListener('pointerdown', (e) => {
    if (e.pointerType == 'mouse') drag = [e.clientY, v.scrollTop];
  });
  v.addEventListener('pointermove', (e) => {
    if (drag && e.buttons) v.scrollTop = drag[1] - (e.clientY - drag[0]) / k;
    else drag = null;
  });
  if (still) return;
  const tick = (t) => {
    if (!v.isConnected) return;
    phoneFrame = requestAnimationFrame(tick);
    if (t < wait) return void (t0 = 0);
    if (wait) {
      // 손으로 넘긴 자리의 다음부터 이어 갑니다.
      const y = v.scrollTop / unit;
      n = S1.findIndex((s) => s[0] != 'tap' && s[0] > y + 20);
      if (n < 0) n = S1.length - 1;
      wait = 0;
    }
    if (!t0) {
      t0 = t;
      from = v.scrollTop;
    }
    const [to, d, h] = S1[n],
      e = t - t0,
      p = d ? Math.min(e / d, 1) : 1,
      H = v.clientHeight;
    if (to == 'tap') {
      const a = Math.sin(Math.PI * p);
      finger.style.opacity = a;
      finger.style.transform = `translateY(${(752 + 94) * unit - v.scrollTop}px) scale(${1.25 - 0.35 * a})`;
      tap.style.opacity = 0.28 * a;
    } else {
      const g = to * unit,
        m = Math.min(e / (d * 0.42 || 1), 1),
        up = g > from;
      v.scrollTop = from + (g - from) * ease(p);
      finger.style.opacity = d && g != from ? Math.sin(Math.PI * m) : 0;
      finger.style.transform = `translateY(${94 * unit + H * (up ? 0.78 - 0.4 * m : 0.38 + 0.4 * m)}px)`;
    }
    if (e > d + h) {
      hide();
      n = (n + 1) % S1.length;
      t0 = 0;
    }
  };
  phoneFrame = requestAnimationFrame(tick);
}
