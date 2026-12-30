/* =====================================================================
   내용. 예시 이미지, 상품 설명, 방문객 유형을 고치는 파일입니다.
   ===================================================================== */

/* 화면 예시.  name: 탭 이름 / t: 아래 안내 바의 큰 문장(없어도 됨) / images: [파일, 설명]을 보여줄 순서대로
   파일은 assets/products 폴더 안의 경로입니다. 확장자를 빼면 .jpg, .png, .webp를 차례로 찾습니다.
   파일이 없으면 임시 그림이 대신 나옵니다. 설명 뒤에 'phone'을 적으면 휴대폰 안에서 위아래로 움직입니다.
   when: config.js의 options에 있는 이름. 그 값이 false면 나오지 않습니다. */
const EXAMPLES = {
  // 앱티핏: 여섯 유형 모두 같은 내용, 같은 순서
  fitQuiz: {
    name: '예시 문항',
    images: [
      ['aptifit/question-1.jpg', '문항을 읽고 나와 가까운 정도를 7단계로 골라요'],
      ['aptifit/question-2.jpg', '답을 고르면 바로 다음 문항으로 넘어가요'],
      ['aptifit/question-3.jpg', '얼마나 진행했는지 위에서 확인할 수 있어요'],
    ],
  },
  elements: {
    name: '5가지 요소 분석',
    images: [['aptifit/five-elements.jpg', '역량, 가치, 개인특성, 흥미, 지식을 분석해요']],
  },
  rank: {
    name: '적성 학과 순위',
    images: [
      ['aptifit/phone-result.jpg', '결과를 휴대폰에서 바로 확인해요', 'phone'],
      ['aptifit/major-rank.jpg', '139개 학과 중 나와 잘 맞는 순서대로 보여줘요'],
    ],
  },
  compare: { name: '희망학과 비교', images: [['aptifit/major-compare.jpg', '희망학과와 적성학과를 나란히 살펴봐요']] },
  topMajor: { name: '1위 학과 설명', images: [['aptifit/top-major.jpg', '어떤 사람에게 어울리는 학과인지 알려줘요']] },

  // 앱티 스쿨(교사용 패키지)
  schoolVideo: {
    name: '검사 전후 영상',
    when: 'schoolVideo',
    images: [['aptifit/school-video', '검사 전과 후에 수업에서 함께 보는 영상이에요']],
  },
  sheet: {
    name: '수업 활동지',
    t: '수업 시간에 맞춰 자료를 드려요',
    images: [
      ['aptifit/worksheet.jpg', '검사 결과를 수업으로 이어가는 중·고등 활동지예요'],
      ['aptifit/worksheet-major.jpg', '적성 학과를 스스로 조사하고 정리해요'],
      ['aptifit/worksheet-roadmap.jpg', '이번 학기부터 진로 계획을 세워요'],
    ],
  },
  subjects: {
    name: '학교생활 가이드',
    images: [['aptifit/school-guide.jpg', '과목, 세부 특기사항, 동아리 활동을 추천해요']],
  },
  dashboard: {
    name: '관리 대시보드',
    images: [['aptifit/dashboard.jpg', '진단 현황을 한눈에 보고 학생의 결과지도 내려받아요']],
  },

  // 대학 커스터마이징
  uniDashboard: { name: '대학 대시보드', images: [['aptifit/dashboard.jpg', '학생들의 진단 현황을 한눈에 확인해요']] },
  report: {
    name: '전체 분석 보고서',
    images: [
      ['aptifit/full-report.jpg', '참여 학생 전체의 희망과 추천을 함께 분석해요'],
      ['aptifit/full-report-groups.jpg', '소속별로 참여 인원과 일치율을 비교해요'],
      ['aptifit/full-report-majors.jpg', '희망 학과와 추천 학과가 어떻게 다른지 보여줘요'],
    ],
  },
  uniVideo: {
    name: '검사 전후 강의 영상',
    images: [['aptifit/lecture-video', '검사 전과 후에 학생이 보는 강의 영상이에요']],
  },

  // 멘토링, 특강
  mentor: { name: '멘토링', images: [['programs/mentoring.jpg', '멘토가 전공과 대학 이야기를 들려줘요']] },
  campus: { name: '캠퍼스 방문', images: [['programs/campus-visit.jpg', '대학 캠퍼스를 걷고 멘토를 만나요']] },
  lecture: {
    name: '학부모 특강',
    images: [['programs/parent-lecture.jpg', '강의와 영상으로 자녀의 진로를 함께 살펴봐요']],
  },
  guide: { name: '상담 가이드', images: [['aptifit/counsel-guide', '결과를 상담에 쓰는 순서를 안내해요']] },

  // 앱티런: 홈페이지의 핵심 기능 6가지
  runCare: {
    name: 'CARE-8 상담',
    t: '누가 상담해도 같은 기준으로',
    images: [
      ['aptirun/questions.jpg', '학습 습관을 8가지로 살펴보고 무엇을 물을지 알려줘요'],
      ['aptirun/counseling.jpg', '답을 고르면 바로 판정하고 지난 상담과 비교해요'],
      ['aptirun/care8-guide.png', '판정 기준과 조언 예시를 함께 볼 수 있어요'],
    ],
  },
  runRecord: {
    name: '상담 녹음',
    t: '받아 적지 않아도 됩니다',
    images: [['aptirun/recording.jpg', '상담 녹음을 글로 옮겨 줘요']],
  },
  runReport: {
    name: 'AI 결과 리포트',
    t: '리포트는 확인만 하세요',
    images: [
      ['aptirun/report.jpg', '상담 내용을 AI가 리포트로 정리하고 선생님이 확인해요'],
      ['aptirun/report-summary.jpg', '상담 요약과 앞으로의 실천 계획을 담아요'],
    ],
  },
  runScore: {
    name: '성적 관리',
    t: '쓰던 엑셀 그대로 업로드',
    images: [
      ['aptirun/score-input.jpg', '성적은 표에 적거나 파일로 올려요'],
      ['aptirun/score-trend.jpg', '시험 성적의 변화를 그래프로 봐요'],
    ],
  },
  runFirst: {
    name: '먼저 챙길 학생',
    t: '먼저 챙길 학생이 보입니다',
    images: [
      ['aptirun/student-list.jpg', '먼저 챙겨야 할 학생을 목록에서 찾아요'],
      ['aptirun/student.png', '성적 추세와 학습 습관을 한 화면에서 봐요'],
    ],
  },
  runDevices: {
    name: '여러 기기',
    t: '상담은 태블릿, 리포트는 컴퓨터로',
    images: [['aptirun/devices.jpg', '컴퓨터, 태블릿, 휴대폰에서 함께 써요']],
  },

  // 앱티핏 키즈
  kidsQuiz: {
    name: '예시 문항',
    images: [
      ['kids/question-1-skill.jpg', '솜씨꿈나라에서 무엇을 잘하는지 알아봐요'],
      ['kids/question-3-personality.jpg', '알록달록꿈나라에서 평소 어떻게 행동하는지 골라요'],
      ['kids/question-5-interest.jpg', '두근꿈나라에서 무엇이 궁금한지 알아봐요'],
    ],
  },
  kidsTrip: {
    name: '꿈나라 여행',
    images: [
      ['kids/map.jpg', '다섯 꿈나라를 차례로 여행하며 답해요'],
      ['kids/fox.jpg', '여우 친구가 끝까지 함께해요'],
    ],
  },
  kidsResult: {
    name: '아이용 결과',
    images: [
      ['kids/result-1-cover.jpg', '어울리는 학과 1~3순위를 초대장으로 받아요'],
      ['kids/result-2-invitation.jpg', '어떤 학과인지 아이 눈높이로 알려줘요'],
      ['kids/result-3-skill.jpg', '역량: 무엇을 잘하는지 보여줘요'],
      ['kids/result-4-knowledge.jpg', '지식: 무엇을 배우고 싶은지 보여줘요'],
      ['kids/result-5-personality.jpg', '개인특성: 평소 어떤 모습인지 보여줘요'],
      ['kids/result-6-value.jpg', '가치: 무엇을 중요하게 생각하는지 보여줘요'],
      ['kids/result-7-interest.jpg', '흥미: 무엇에 관심이 많은지 보여줘요'],
    ],
  },
  kidsReport: {
    name: '상세 결과지',
    images: [
      ['kids/report-pages.jpg', '부모님이 보는 상세 결과지를 따로 드려요'],
      ['kids/report-ranking.jpg', '추천 학과 세 곳을 점수와 함께 비교해요'],
      ['kids/report-fit.jpg', '계열별로 얼마나 잘 맞는지 보여줘요'],
      ['kids/report-reason.jpg', '왜 추천했는지 다섯 요소로 설명해요'],
    ],
  },
  kidsParent: {
    name: '부모 가이드',
    images: [
      ['kids/parent-activities.jpg', '아이와 함께 가 볼 곳과 물어볼 말을 알려줘요'],
      ['kids/parent-steps.jpg', '체험 전, 중, 후에 건넬 말을 알려줘요'],
      ['kids/parent-guide.jpg', '결과를 이해하도록 돕는 부모용 안내가 있어요'],
    ],
  },
};

/* 상품: n 이름, i 아이콘, q 고르기 화면의 문장, h 제목, c 특징, x 보여줄 예시
   cover: 상품 카드와 설명 화면에 쓸 이미지(없으면 첫 예시) / when: config.js의 options 이름 */
const P = {
  aptifit: {
    n: '앱티핏',
    i: 'compass',
    q: '어떤 검사인지 궁금해요',
    h: '나와 맞는 학과를\n순위로 보여드려요',
    c: ['139개 학과와 비교', '온라인으로 20분 안에', '초등부터 대학생, 성인까지'],
    x: ['fitQuiz', 'elements', 'rank', 'compare', 'topMajor'],
    cover: 'aptifit/major-rank.jpg',
  },
  'school-teacher': {
    n: '앱티 스쿨(교사용 패키지)',
    i: 'clipboard-list',
    q: '학급이 함께 하는 검사와 수업이 필요해요',
    h: '한 반이 검사하고\n수업까지 이어가요',
    c: ['검사 전후 영상', '수업 시간에 맞춘 활동지', '학교생활 가이드와 관리 대시보드'],
    x: ['schoolVideo', 'sheet', 'subjects', 'dashboard'],
    cover: 'aptifit/worksheet.jpg',
  },
  'academy-run': {
    n: '앱티런(학원용 패키지)',
    i: 'history',
    q: '학생 상담을 체계적으로 하고 싶어요',
    h: '상담부터 리포트까지\n한곳에서 이어가요',
    c: ['누가 상담해도 같은 기준으로', '녹음과 리포트 정리는 AI가', '먼저 챙길 학생이 한눈에'],
    x: ['runCare', 'runRecord', 'runReport', 'runScore', 'runFirst', 'runDevices'],
  },
  'academy-program': {
    n: '학원 멘토링',
    when: 'academyMentoring',
    i: 'map-pin',
    q: '원생을 위한 멘토링을 하고 싶어요',
    h: '캠퍼스와 학원에서\n멘토를 만나요',
    c: ['캠퍼스 방문형 멘토링', '학원 방문형 멘토링', '대상과 일정 맞춤'],
    x: ['campus', 'mentor'],
  },
  'academy-fit': {
    n: '앱티핏 대시보드·상담 가이드',
    when: 'academyDashboard',
    i: 'file-text',
    q: '원생 검사 결과를 상담에 쓰고 싶어요',
    h: '원생마다 다른 강점을\n상담에서 보여줘요',
    c: ['원생 진단 현황 확인', '학원용 상담 가이드'],
    x: ['dashboard', 'guide'],
  },
  'univ-custom': {
    n: '대학 커스터마이징',
    i: 'layout-dashboard',
    q: '우리 대학에 맞춘 검사와 분석이 필요해요',
    h: '우리 대학에 맞춰\n검사하고 분석해요',
    c: ['우리 대학 학과와 연결', '대학 대시보드와 전체 분석 보고서', '검사 전후 강의 영상'],
    x: ['uniDashboard', 'report', 'uniVideo'],
  },
  'etc-csr': {
    n: '사회공헌 진로 프로그램',
    when: 'csrProgram',
    i: 'heart-handshake',
    q: '청소년을 돕는 사회공헌 사업을 준비해요',
    h: '지역 청소년에게\n진로를 찾아 주세요',
    c: ['지역·청소년 진로 지원 사업', '검사와 멘토링 연계 구성', '사업 목적에 맞춘 협의'],
    x: ['mentor'],
  },
  'etc-gov': {
    n: '학부모 특강·지역 행사',
    i: 'presentation',
    q: '지역 행사나 학부모 특강을 준비해요',
    h: '검사와 교육을 묶어\n행사로 열어요',
    c: ['학부모 진로 특강', '지역 학생 검사와 교육', '행사 목적에 맞춘 기획'],
    x: ['lecture', 'mentor'],
  },
  kids: {
    n: '앱티핏 키즈',
    i: 'smile',
    q: '유아·어린이 검사도 있나요?',
    h: '우리 아이 첫 적성검사,\n앱티핏 키즈',
    c: ['유치원생과 초등 1~3학년', '다섯 꿈나라를 여행하는 약 20분 그림 검사', '어울리는 학과 1~3순위와 부모 가이드'],
    x: ['kidsQuiz', 'kidsTrip', 'kidsResult', 'kidsReport', 'kidsParent'],
  },
};
/* 리플렛 표지: assets/leaflets 폴더의 [파일, 이름]. 유형별로 보여줄 표지는 아래 T의 leaf에 적습니다. */
const LEAFLETS = {
  aptifit: ['aptifit.jpg', '앱티핏'],
  kids: ['kids.jpg', '앱티핏 키즈'],
  school: ['aptischool.jpg', '앱티 스쿨'],
};

/* 방문객 유형 */
/* 신청서에서 고르는 보기. 시트의 드롭다운과 같은 말입니다. */
const ROLES = ['결정권자', '담당 실무자', '교사·강사', '기타'];
const REGIONS = '서울 부산 대구 인천 광주 대전 울산 세종 경기 강원 충북 충남 전북 전남 경북 경남 제주'.split(' ');
const TIMINGS = ['이번 학기', '올해 안', '내년 이후', '미정'];

const T = {
  teacher: {
    o: 1,
    n: '학교',
    d: '교사, 관리자',
    i: 'school',
    s: ['aptifit', 'school-teacher'],
    ask: ['참여할 학생은\n어느 정도인가요?', ['한 학급', '2~5개 학급', '학년 전체', '아직 몰라요'], '참여 규모'],
    end: ['우리 학교에 맞게\n상담해 드릴까요?', 'ask'],
    leaf: ['aptifit', 'school'],
  },
  academy: {
    o: 1,
    n: '학원',
    d: '원장, 상담 선생님',
    i: 'book-open',
    s: ['aptifit', 'academy-run', 'academy-program', 'academy-fit'],
    ask: ['원생이\n몇 명인가요?', ['29명 이하', '30~99명', '100명 이상', '아직 몰라요'], '원생 수'],
    end: ['맞는 혜택을\n안내해 드릴까요?', 'ask'],
    leaf: ['aptifit', 'school'],
  },
  univ: {
    o: 1,
    n: '대학',
    d: '입학처, 진로취업처',
    i: 'graduation-cap',
    s: ['aptifit', 'univ-custom'],
    ask: ['대상 학생은\n몇 명인가요?', ['500명 미만', '500~999명', '1,000명 이상', '아직 몰라요'], '대상 학생 수'],
    end: ['담당 직원이\n바로 안내해 드릴까요?', 'ask'],
    leaf: ['aptifit'],
  },
  org: {
    o: 1,
    n: '기업·지자체',
    d: '재단, 지자체, 교육청',
    i: 'building-2',
    s: ['aptifit', 'etc-csr', 'etc-gov'],
    ask: ['언제쯤\n계획하고 계세요?', ['2027년 상반기', '2027년 하반기', '2028년 이후', '아직 미정'], '진행 시기'],
    end: ['맞춤 제안을\n받아 보실래요?', 'ask'],
    leaf: ['aptifit', 'school'],
  },
  parent: {
    n: '학부모',
    d: '자녀와 함께 보셔도 좋아요',
    i: 'users',
    s: ['aptifit', 'kids'],
    end: ['우리 아이에게 맞게\n상담해 드릴까요?', 'ask'],
    leaf: ['aptifit', 'kids'],
  },
  student: {
    n: '학생',
    d: '초·중·고, 대학생',
    i: 'backpack',
    s: ['aptifit'],
    end: ['리플렛을\n받아 가세요', 'leaf'],
    leaf: ['aptifit'],
  },
};

/* config.js의 options에서 끈 상품과 예시를 뺍니다. 여기는 고치지 않아도 됩니다. */
const shownNow = (o) => !o.when || SETTINGS.options[o.when];
for (const k of Object.keys(P))
  if (!shownNow(P[k])) delete P[k];
  else P[k].x = P[k].x.filter((x) => shownNow(EXAMPLES[x]));
for (const t of Object.values(T)) t.s = t.s.filter((k) => P[k]);
