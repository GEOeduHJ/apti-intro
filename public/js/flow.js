/* =====================================================================
   유형별 화면 순서
   ===================================================================== */
/* order: 유형을 고른 뒤 나오는 순서 / end: 마무리에서 크게 보일 버튼(ask 상담, leaf 리플렛)
   goods 상품 고르기, svc 상품 설명, exs 화면 예시, more 더 볼 것, ask 규모·시기 질문 */
const FL = {
  teacher: { order: ['goods', 'svc', 'exs', 'more', 'ask'], end: 'leaf' },
  academy: { order: ['goods', 'svc', 'exs', 'more', 'ask'], end: 'ask' },
  univ: { order: ['goods', 'svc', 'exs', 'more', 'ask'], end: 'ask' },
  org: { order: ['goods', 'svc', 'exs', 'more', 'ask'], end: 'ask' },
  parent: { order: ['goods', 'svc', 'exs', 'more'], end: 'leaf' },
  student: { order: ['svc', 'exs', 'more'], end: 'leaf' },
};
