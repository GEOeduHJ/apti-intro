/* 배포 전 검사.  실행: node scripts/check.mjs
   오류가 있으면 배포가 멈추고, 확인할 것은 안내만 합니다. */
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const root = new URL('..', import.meta.url).pathname;
const pub = (p) => join(decodeURIComponent(root), 'public', p);
const errors = [];
const notes = [];

// 1) index.html이 부르는 파일이 모두 있는지, 문법 오류가 없는지
const html = readFileSync(pub('index.html'), 'utf8');
const files = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
for (const f of files) if (!existsSync(pub(f))) errors.push(`index.html이 부르는 파일이 없어요: ${f}`);
for (const f of readdirSync(pub('js'))) {
  try {
    new vm.Script(readFileSync(pub(`js/${f}`), 'utf8'));
  } catch (e) {
    errors.push(`js/${f} 문법 오류: ${e.message}`);
  }
}

// 2) 설정과 내용
const box = vm.createContext({});
let data;
try {
  data = vm.runInContext(
    ['config', 'flow', 'content'].map((f) => readFileSync(pub(`js/${f}.js`), 'utf8')).join('\n') +
      '\n;({ SETTINGS, FL, EXAMPLES, P, T, LEAFLETS })',
    box,
  );
} catch (e) {
  errors.push(`설정을 읽지 못했어요: ${e.message}`);
}

if (data) {
  const { SETTINGS, FL, EXAMPLES, P, T, LEAFLETS } = data;
  for (const [k, x] of Object.entries(EXAMPLES))
    for (const [file] of x.images) {
      const full = /\.\w+$/.test(file) ? [file] : ['.jpg', '.png', '.webp'].map((e) => file + e);
      const hit = full.find((f) => existsSync(pub(`assets/products/${f}`)));
      if (!hit && full.length === 1) errors.push(`이미지가 없어요: ${file} (${x.name})`);
      else if (!hit) notes.push(`아직 임시 그림: ${x.name} → public/assets/products/${file}.jpg`);
      else if (statSync(pub(`assets/products/${hit}`)).size > 1_500_000)
        notes.push(`이미지가 커요(1.5MB 초과): ${hit}`);
    }
  for (const [f] of SETTINGS.partners)
    if (!existsSync(pub(`assets/partners/${f}`))) errors.push(`협력사 로고가 없어요: ${f}`);
  for (const [k, p] of Object.entries(P))
    for (const x of p.x) if (!EXAMPLES[x]) errors.push(`상품 ${k}의 예시 '${x}'가 EXAMPLES에 없어요`);
  for (const [k, t] of Object.entries(T)) {
    if (!FL[k]?.order) errors.push(`유형 ${k}의 순서가 flow.js에 없어요`);
    for (const l of t.leaf)
      if (!LEAFLETS[l] || !existsSync(pub(`assets/leaflets/${LEAFLETS[l][0]}`)))
        errors.push(`리플렛 표지가 없어요: ${l}`);
    for (const s of t.s) if (!P[s]) errors.push(`유형 ${k}의 상품 '${s}'가 없어요`);
  }
  // 서버 코드는 깃허브에 올리지 않으므로 내 컴퓨터에서만 비교합니다
  const gs = join(decodeURIComponent(root), 'server/apps-script/Code.gs');
  if (existsSync(gs)) {
    const version = readFileSync(gs, 'utf8').match(/privacyNoticeVersion: '([^']+)'/)?.[1];
    const names = [...readFileSync(gs, 'utf8').matchAll(/^  '([a-z-]+)': \{ label: '([^']+)'/gm)];
    for (const k of Object.keys(P))
      if (names.find((m) => m[1] === k)?.[2] !== P[k].n) errors.push(`상품 '${k}'의 이름이 Code.gs와 달라요`);
    if (version !== SETTINGS.privacy.version)
      errors.push(`개인정보 안내 버전이 달라요: 화면 ${SETTINGS.privacy.version}, 서버 ${version}`);
  }
  for (const [k, on] of Object.entries(SETTINGS.options)) if (!on) notes.push(`config.js options에서 꺼 둔 상품: ${k}`);
  if (!SETTINGS.sheetUrl) notes.push('sheetUrl이 비어 있어 시험 모드예요. 신청이 저장되지 않아요.');
  if (/0000-0000/.test(SETTINGS.privacy.contact)) notes.push('개인정보 문의처가 임시 번호예요.');
  if (/^test/.test(SETTINGS.privacy.version)) notes.push('개인정보 안내가 시험용 버전이에요.');
  if (SETTINGS.reviews.some((r) => /OO/.test(r[2])))
    notes.push('첫 화면 후기에 OO 표기가 있어요. 실제로 받은 후기인지 확인해 주세요.');
}

if (notes.length) console.log('확인할 것\n' + notes.map((n) => ` - ${n}`).join('\n'));
if (errors.length) {
  console.error('\n오류\n' + errors.map((n) => ` - ${n}`).join('\n'));
  process.exit(1);
}
console.log('\n검사 통과: 배포할 수 있어요.');
