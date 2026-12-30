/* 공통 도구와, 실제 이미지가 없을 때 대신 나오는 임시 그림 */
const $ = (i) => document.getElementById(i);
const ic = (n, s = 34, w = 2) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

/* 그림: 실제 화면이 오면 바꿀 자리 */
const F = 'font-family="Pretendard Variable,Pretendard,sans-serif" font-weight="800"';
const kid = (x, y, c, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><circle r="34" fill="#191f28"/><path d="M-58 105q0-66 58-66t58 66z" fill="${c}"/></g>`;
const sv = (b) => `<svg viewBox="0 0 560 500" aria-hidden="true">${b}</svg>`;
const ln = (x, y, w, c = '#c9d6e6') => `<rect x="${x}" y="${y}" width="${w}" height="12" rx="6" fill="${c}"/>`;
/* 검사 전후 영상의 구성 그림: [단계, 제목, 내용 두 줄] */
const film = (l) =>
  `<svg viewBox="0 0 1000 420" aria-hidden="true"><g ${F}>${l
    .map(
      ([step, title, a, b, c], i) =>
        `<g transform="translate(${i * 540} 0)"><rect width="460" height="420" rx="26" fill="#fff"/><rect x="22" y="22" width="416" height="212" rx="16" fill="${i ? '#4d63ff' : '#0073ff'}"/><text x="46" y="70" font-size="21" font-weight="600" fill="#fff">${step}</text><text x="46" y="112" font-size="29" fill="#fff">${title}</text><circle cx="230" cy="172" r="34" fill="#fff"/><path d="M220 154v36l30-18z" fill="${i ? '#4d63ff' : '#0073ff'}"/><rect x="46" y="218" width="368" height="5" rx="2.5" fill="#ffffff59"/>${[a, b, c]
          .filter(Boolean)
          .map(
            (t, n) =>
              `<circle cx="40" cy="${275 + n * 46}" r="7" fill="${i ? '#4d63ff' : '#0073ff'}"/><text x="60" y="${283 + n * 46}" font-size="23" font-weight="600" fill="#222">${t}</text>`,
          )
          .join('')}</g>`,
    )
    .join('')}<path d="M484 196l22 18-22 18" fill="none" stroke="#0073ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
const ART = {
  schoolVideo: film([
    ['검사 전', '대학과 학과 알아보기', '대학과 학과의 구조', '앱티핏 검사 소개'],
    ['검사 후', '결과지 함께 읽기', '결과지 구성 소개', '결과를 해석하는 방법'],
  ]),
  uniVideo: film([
    ['검사 전', '대학의 계열과 학과', '대학의 구조', '계열과 학과 이해하기', '앱티핏 검사 소개'],
    ['검사 후', '앱티핏 결과 해설', '결과지에서 꼭 볼 부분', '결과를 보는 방법', '결과에 맞춘 실천'],
  ]),
  mentor: sv(
    `<rect x="40" y="30" width="480" height="270" rx="22" fill="#fff"/>${ln(70, 64, 180, '#0073ff')}${ln(70, 100, 130)}${ln(70, 126, 150)}<path d="M70 236l60-44 50 24 70-62" fill="none" stroke="#fee500" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="392" cy="142" r="40" fill="#191f28"/><path d="M314 330v-68q0-68 78-68t78 68v68z" fill="#0073ff"/><path d="M330 232L262 176" stroke="#0073ff" stroke-width="28" stroke-linecap="round"/>${kid(110, 395, '#fee500')}${kid(270, 395, '#6aaeff')}${kid(430, 395, '#fff')}`,
  ),
  guide: sv(
    `<g ${F}><rect x="60" y="26" width="440" height="448" rx="26" fill="#fff"/><text x="98" y="86" font-size="30" fill="#191f28">상담 가이드</text><rect x="98" y="116" width="270" height="78" rx="22" fill="#e8f2ff"/><text x="122" y="164" font-size="21" fill="#0062d9">강점부터 이야기해요</text><rect x="192" y="214" width="270" height="78" rx="22" fill="#fee500"/><text x="216" y="262" font-size="21" fill="#191f28">희망학과와 비교해요</text><rect x="98" y="312" width="270" height="78" rx="22" fill="#e8f2ff"/><text x="122" y="360" font-size="21" fill="#0062d9">다음 할 일을 정해요</text>${ln(98, 420, 300)}</g>`,
  ),
  sheet: sv(
    `<g ${F}><rect x="96" y="40" width="360" height="430" rx="18" fill="#c9dcf5" transform="rotate(5 276 255)"/><rect x="90" y="30" width="360" height="430" rx="18" fill="#fff"/><rect x="90" y="30" width="360" height="74" rx="18" fill="#0073ff"/><text x="118" y="78" font-size="28" fill="#fff">진로 수업 활동지</text><text x="118" y="146" font-size="20" fill="#191f28">나의 강점 세 가지</text><rect x="118" y="160" width="304" height="62" rx="12" fill="#f2f4f6"/><text x="118" y="262" font-size="20" fill="#191f28">관심 가는 학과</text><rect x="118" y="276" width="146" height="62" rx="12" fill="#f2f4f6"/><rect x="276" y="276" width="146" height="62" rx="12" fill="#f2f4f6"/><text x="118" y="378" font-size="20" fill="#191f28">이번 학기에 해볼 일</text>${ln(118, 398, 290)}${ln(118, 424, 220)}<path d="M388 452l86-128 40 26-86 128-46 18z" fill="#fee500"/><path d="M382 496l6-44 40 26z" fill="#191f28"/></g>`,
  ),
  fitQuiz: sv(
    `<rect width="560" height="500" fill="#cfe3ff"/><rect x="70" y="70" width="420" height="360" rx="26" fill="#fff"/><rect x="104" y="106" width="352" height="12" rx="6" fill="#e5e8eb"/><rect x="104" y="106" width="130" height="12" rx="6" fill="#0073ff"/>${ln(150, 170, 260, '#4e5968')}${ln(190, 198, 180, '#4e5968')}${[0, 1, 2, 3, 4].map((i) => `<circle cx="${136 + i * 72}" cy="300" r="25" fill="${i == 3 ? '#0073ff' : '#e8f2ff'}"/>`).join('')}<rect x="190" y="364" width="180" height="38" rx="14" fill="#fee500"/>`,
  ),
  report: sv(
    `<g ${F}><rect x="50" y="26" width="460" height="448" rx="24" fill="#fff"/><text x="86" y="84" font-size="29" fill="#191f28">전체 결과 분석 보고서</text>${ln(86, 104, 250)}<path d="M86 330h388" stroke="#e5e8eb" stroke-width="4"/>${[90, 150, 120, 176, 64].map((h, i) => `<rect x="${98 + i * 76}" y="${328 - h}" width="50" height="${h}" rx="10" fill="${i == 3 ? '#0073ff' : '#a9ceff'}"/>`).join('')}<circle cx="136" cy="404" r="34" fill="none" stroke="#e5e8eb" stroke-width="16"/><path d="M136 370a34 34 0 1 1-33 42" fill="none" stroke="#fee500" stroke-width="16"/>${ln(200, 384, 240)}${ln(200, 412, 180)}</g>`,
  ),
  campus: sv(
    `<rect y="400" width="560" height="100" rx="20" fill="#9cc7ff"/><path d="M130 190L280 96l150 94z" fill="#0073ff"/><rect x="150" y="190" width="260" height="214" fill="#fff"/>${[176, 232, 302, 358].map((x) => `<rect x="${x}" y="220" width="26" height="128" rx="6" fill="#c9dcf5"/>`).join('')}<rect x="258" y="318" width="44" height="86" rx="8" fill="#191f28"/><circle cx="280" cy="156" r="18" fill="#fee500"/><rect x="60" y="256" width="90" height="148" fill="#e8f2ff"/><rect x="410" y="256" width="90" height="148" fill="#e8f2ff"/>${kid(90, 404, '#fee500', 0.8)}${kid(196, 412, '#0073ff', 0.8)}${kid(400, 412, '#fff', 0.8)}${kid(480, 404, '#fee500', 0.8)}`,
  ),
  lecture: sv(
    `<rect x="70" y="24" width="420" height="220" rx="20" fill="#0073ff"/><g ${F}><text x="280" y="122" font-size="34" fill="#fff" text-anchor="middle">학부모 진로 특강</text><text x="280" y="166" font-size="22" fill="#fff" text-anchor="middle">우리 아이 강점 찾기</text></g><rect x="60" y="306" width="440" height="22" rx="11" fill="#191f28"/><circle cx="438" cy="206" r="26" fill="#191f28"/><path d="M392 306q0-68 46-68t46 68z" fill="#fee500"/>${[90, 185, 280, 375, 470].map((x, i) => kid(x, 394, ['#fee500', '#fff', '#0073ff', '#fff', '#fee500'][i], 0.8)).join('')}`,
  ),
  kids: sv(
    `<rect x="30" y="50" width="500" height="380" rx="36" fill="#191f28"/><rect x="52" y="72" width="456" height="336" rx="20" fill="#fff"/><g ${F}><text x="280" y="132" font-size="30" fill="#191f28" text-anchor="middle">어떤 놀이가 더 좋아요?</text></g><rect x="82" y="162" width="186" height="210" rx="28" fill="#fee500"/><rect x="292" y="162" width="186" height="210" rx="28" fill="#6aaeff"/><rect x="122" y="286" width="52" height="52" rx="8" fill="#0073ff"/><rect x="180" y="286" width="52" height="52" rx="8" fill="#191f28"/><path d="M125 278l52-58 52 58z" fill="#fff"/><circle cx="385" cy="262" r="52" fill="#fff"/><path d="M385 210a52 52 0 0 1 0 104 26 26 0 0 1 0-52 26 26 0 0 0 0-52z" fill="#0073ff"/>`,
  ),
};
