/* 미리 수능 영어 기초 독해 · Chapter 1 UNIT 02 (p.20~24)
   슬라이드 종류: cover · words · concept · question · analysis · tree · pair · exam · summary · html
   표시 문법은 engine.html 의 notation 주석 참고 */
const UNIT = {
  id: 'unit2',
  look: 'v2',
  title: 'UNIT 02 주제문의 특징',
  slides: [
    { type: 'cover', chapter: 'Chapter 1 · 글의 주제 찾기', title: ['UNIT 02', '{t:주제문}의 특징'],
      book: '미리 수능 영어 기초 독해 · p.20~24' },

    { type: 'words', run: ['시작', '오늘 지문 단어 미리 보기'], title: '아는 단어는 뜻 말하기, 모르는 단어는 {r:✓} 표시', hide: true,
      words: [['opportunity', '기회'], ['reject', '거부하다'], ['attitude', '태도'], ['identical twins', '일란성 쌍둥이'], ['individual', '개인'], ['laboratory', '실험실'],
              ['conduct', '(어떤 활동을) 하다'], ['advertise', '광고하다'], ['repeatedly', '반복해서'], ['accessibility', '접근성'], ['anxiety', '불안(감)'], ['confidence', '자신감']] },

    { type: 'tree', run: ['UNIT 02', '오늘 배울 것'], title: '{u:주제문에 대한 질문 세 가지}',
      top: '{t:주제문}',
      leaves: [['위치', '글의 어디에<br>올 수 있을까?'], ['개수', '꼭 한 문장<br>뿐일까?'], ['없을 때', '주제문이 없으면<br>주제도 없을까?']] },

    { type: 'question', run: ['주제문의 위치 ①', 'p.20'], q: '다음 글을 읽고, 주제문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true,
      passage: [
        { en: 'Some people [v:want] / [ti:to stay] / in a limited comfort zone.', ko: '어떤 사람은 제한된 안전지대에 머물고 싶어 한다.' },
        { en: 'They [v:avoid] the opportunity / [ti:to make] a public presentation / because it [v:makes] them nervous.', ko: '그들은 사람들 앞에서 발표할 기회를 피하는데, 그것이 그들을 긴장되게 하기 때문이다.' },
        { en: 'Or they [v:reject] a chance / [ti:to study] abroad / because they [v:don’t consider] themselves adventurous.', ko: '또는 외국에서 공부할 기회를 거부하는데, 스스로 모험심이 강하다고 생각하지 않기 때문이다.' },
        { en: 'However, / this attitude ((toward life)) [v:is] a huge mistake.', ko: '하지만, 삶에 대한 이러한 태도는 큰 실수이다.' },
        { en: '[v:Welcome] new challenges / at every turn.', ko: '언제나 새로운 도전을 받아들여라.' }],
      blanks: [['주제문', '⑤', 'r']],
      vocab: [['comfort zone', '안전지대'], ['opportunity', '기회'], ['make a presentation', '발표하다'], ['reject', '거부하다'], ['adventurous', '모험심이 강한'], ['at every turn', '언제나']] },

    { type: 'analysis', run: ['주제문의 위치 ①', '같이 읽어 보기'], title: '글쓴이가 하고 싶은 말은 어디에?', circled: true,
      rows: [
        { text: '어떤 사람은 제한된 안전지대에 머물고 싶어 한다.', role: 's', note: '어떤 사람들', nc: 'b' },
        { text: '긴장된다는 이유로 사람들 앞에서 발표할 기회를 피한다.', role: 's', note: '예시 1: 발표', nc: 'b' },
        { text: '모험심이 없다며 외국에서 공부할 기회를 거부한다.', role: 's', note: '예시 2: 유학', nc: 'b' },
        { text: '하지만, 삶에 대한 이러한 태도는 큰 실수이다.', role: 's', note: 'However 반전', nc: 'b' },
        { text: '언제나 새로운 도전을 받아들여라.', role: 't', note: '주제문', nc: 'r' }],
      verdict: '→ 글쓴이의 주장은 맨 마지막 문장! 주제문 ⑤',
      say: ['주제문이 늘 맨 앞에 오는 건 {r:아니에요}.'] },

    { type: 'question', run: ['주제문의 위치 ②', 'p.20'], q: '다음 글을 읽고, 주제문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true,
      passage: [
        { en: 'People [v:think] / identical twins [v:are] exactly alike / in every way.', ko: '사람들은 일란성 쌍둥이가 모든 면에서 꼭 닮았다고 생각한다.' },
        { en: 'Parents ((of identical twins)), / however, / [v:know] differently.', ko: '하지만 일란성 쌍둥이 부모는 다르게 생각한다.' },
        { en: 'In fact, / identical twins [v:are] unique individuals.', ko: '사실, 일란성 쌍둥이는 고유한 개인이다.' },
        { en: 'For example, / my own children [v:don’t act] alike.', ko: '예를 들어, 내 아이들은 똑같이 행동하지 않는다.' },
        { en: 'One [v:likes] [ti:to dance] / and the other [v:likes] [ti:to play] basketball.', ko: '한 아이는 춤추는 것을 좋아하고, 다른 아이는 농구하는 것을 좋아한다.' }],
      blanks: [['주제문', '③', 'r']],
      vocab: [['identical twins', '일란성 쌍둥이'], ['alike', '꼭 닮은; 똑같이'], ['individual', '개인, 사람']] },

    { type: 'analysis', run: ['주제문의 위치 ②', '같이 읽어 보기'], title: '이번엔 주제문이 어디에?', circled: true,
      rows: [
        { text: '사람들은 일란성 쌍둥이가 모든 면에서 꼭 닮았다고 생각한다.', role: 's', note: '사람들의 생각', nc: 'b' },
        { text: '하지만 일란성 쌍둥이 부모는 다르게 생각한다.', role: 's', note: 'however 반전', nc: 'b' },
        { text: '사실, 일란성 쌍둥이는 고유한 개인이다.', role: 't', note: '주제문', nc: 'r' },
        { text: '예를 들어, 내 아이들은 똑같이 행동하지 않는다.', role: 's', note: '예시', nc: 'b' },
        { text: '한 아이는 춤을, 다른 아이는 농구를 좋아한다.', role: 's', note: '예시', nc: 'b' }],
      verdict: '→ 주제문이 글의 중간에! 주제문 ③' },

    { type: 'tree', run: ['정리 ①', '주제문의 위치'], title: '주제문은 글의 {r:어디에든} 올 수 있다',
      top: '{t:주제문}의 위치',
      leaves: [['맨 앞', 'UNIT 01 지문들'], ['중간', '일란성 쌍둥이 지문 ③'], ['맨 끝', '안전지대 지문 ⑤']],
      say: ['앞, 중간, 뒤 상관없이 주제문은 {r:어디에든} 올 수 있어요.'], sayBig: true },

    { type: 'question', run: ['주제문의 개수', 'p.21'], q: '다음 글을 읽고, 주제문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true,
      passage: [
        { en: 'When you[v:’re] in the school laboratory, / you [v:must follow] safety rules.', ko: '학교 실험실에 있을 때는 안전 규칙을 따라야 한다.' },
        { en: '[v:Think] of a person / [pt:taking] a trip / in a car.', ko: '차를 타고 여행하는 사람을 생각해보라.' },
        { en: '[ti:To be] safe, / drivers and passengers [v:should] always [v:fasten] / their safety belts.', ko: '안전을 위해, 운전자와 탑승자는 항상 안전벨트를 매야 한다.' },
        { en: 'Likewise, / you [v:should] always [v:wear] and [v:use] safety gear / in the laboratory.', ko: '마찬가지로, 실험실에서는 항상 안전 장비를 착용하고 사용해야 한다.' },
        { en: 'The most important part ((of any experiment)) [v:is] / [ti:to conduct] it safely.', ko: '어떤 실험이든 가장 중요한 부분은 실험을 안전하게 하는 것이다.' }],
      blanks: [['주제문', '①, ⑤', 'r']],
      vocab: [['laboratory', '실험실'], ['take a trip', '여행하다'], ['passenger', '탑승객'], ['fasten', '매다'], ['gear', '장비'], ['conduct', '(어떤 활동을) 하다']] },

    { type: 'analysis', run: ['주제문의 개수', '같이 읽어 보기'], title: '첫 문장과 마지막 문장을 비교해 보면?', circled: true,
      rows: [
        { text: '학교 실험실에 있을 때는 안전 규칙을 따라야 한다.', role: 't', note: '주제문', nc: 'r' },
        { text: '차를 타고 여행하는 사람을 생각해보라.', role: 's', note: '자동차 이야기', nc: 'b' },
        { text: '안전을 위해, 운전자와 탑승자는 항상 안전벨트를 매야 한다.', role: 's', note: '자동차의 안전', nc: 'b' },
        { text: '마찬가지로, 실험실에서는 항상 안전 장비를 착용하고 사용해야 한다.', role: 's', note: '실험실의 안전', nc: 'b' },
        { text: '어떤 실험이든 가장 중요한 부분은 실험을 안전하게 하는 것이다.', role: 't', note: '주제문', nc: 'r' }],
      verdict: '→ ①과 ⑤가 거의 같은 말! 주제문이 두 개',
      say: ['주제문은 꼭 {r:하나}일 필요는 없어요.'] },

    { type: 'question', run: ['주제문이 없다면?', 'p.22'], q: '다음 글에서 주제문을 찾을 수 있나요?', src: '모의 응용', circled: true,
      passage: [
        { en: 'You [v:may not like] some people / at first, / but after a while / you [v:grow] [ti:to like] them, / and sometimes you even [v:become] their friend.', ko: '당신은 누군가를 처음엔 좋아하지 않을 수 있다. 하지만 얼마 후에는 그들을 좋아하게 되고, 때로는 그들의 친구가 되기도 한다.' },
        { en: 'Companies sometimes [v:advertise] / a picture ((of a product)), / or its name / repeatedly.', ko: '기업은 때때로 어떤 제품의 사진 혹은 이름을 반복해서 광고한다.' },
        { en: 'Then you [v:see] the advertisement / over and over again.', ko: '그러면 당신은 그 광고를 몇 번이고 본다.' },
        { en: 'One day, / you [v:find] yourself / [pt:coming] out of a shop / with the product in your hand.', ko: '어느 날, 당신은 그 물건을 손에 들고 상점에서 나오는 자신을 발견한다.' }],
      blanks: [['주제문', '없음', 'r']],
      vocab: [['after a while', '얼마 후에'], ['grow to-v', '(차츰) v하게 되다'], ['advertise', '광고하다'], ['product', '제품'], ['repeatedly', '반복해서']] },

    { type: 'analysis', run: ['주제문이 없다면?', '같이 읽어 보기'], title: '두 이야기가 공통으로 하는 말은?', circled: true,
      rows: [
        { text: '처음엔 싫던 사람도 얼마 후에는 좋아하게 되고, 친구가 되기도 한다.', note: '사람', nc: 'b' },
        { text: '기업은 제품의 사진이나 이름을 반복해서 광고한다.', note: '물건', nc: 'b' },
        { text: '그러면 그 광고를 몇 번이고 본다.', note: '반복해서 봄', nc: 'b' },
        { text: '어느 날, 그 물건을 손에 들고 상점에서 나온다.', note: '좋아하게 됨', nc: 'b' }],
      verdict: '→ 주제: 사람이나 물건을 반복해서 보다 보면 {m:좋아하게 된다}',
      say: ['어느 문장도 일반적이고 포괄적이지 않아요. 그래서 {r:주제문은 없어요}.', '{g:주제문이 없어도 주제는 있어요. 내용을 종합해서 찾는 법은 UNIT 04에서!}'] },

    { type: 'question', run: ['CHECK UP', 'p.22'], q: '다음 글을 읽고, 주제로 가장 적절한 것을 고르시오.', src: '모의 응용',
      passage: [
        { en: 'By [ger:improving] accessibility / for workers ((that [v:are] typically at a disadvantage)), / AI [v:can improve] inclusiveness / in the workplace.', ko: '일반적으로 불리한 상황에 처한 근로자들의 접근성을 높임으로써, AI는 직장 내 포용성을 높일 수 있다.' },
        { en: 'AI-powered assistive devices / ((to aid workers / with visual, speech, or hearing difficulties)) / [v:are becoming] more widespread, / [pt:improving] the access to, and the quality of work / for people with disabilities.', ko: '시각, 언어, 청각에 어려움이 있는 근로자를 돕는 AI 보조 장치가 더 널리 보급되면서, 장애가 있는 사람들의 일에 대한 접근성과 일의 질을 높이고 있다.' },
        { en: 'For example, / speech recognition solutions ((for people with dysarthric voices)) / [v:can facilitate] communication / with colleagues.', ko: '예를 들어, 구음 장애가 있는 사람들을 위한 음성 인식 기술은 동료와의 의사소통을 쉽게 해 줄 수 있다.' }],
      opts: ['직장 내 불평등의 증가', 'AI로 인한 직장 내 포용성 향상', '장애인을 위한 언어 치료 기법의 발전'], answer: 1,
      vocab: [['accessibility', '접근성'], ['inclusiveness', '포용성'], ['assistive', '보조의'], ['facilitate', '용이하게 하다']] },

    { type: 'analysis', run: ['CHECK UP', '같이 읽어 보기'], title: '넓은 문장 하나, 자세한 설명 둘',
      rows: [
        { text: 'AI는 불리한 처지의 근로자들의 접근성을 높여 {m:직장 내 포용성}을 높일 수 있다.', role: 't', note: '주제문', nc: 'r' },
        { text: '시각, 언어, 청각 장애 근로자를 돕는 AI 보조 장치가 널리 퍼지고 있다.', role: 's', note: '부연설명', nc: 'b' },
        { text: '예를 들어, 음성 인식 기술은 구음 장애가 있는 사람의 의사소통을 돕는다.', role: 's', note: '예시', nc: 'b' }],
      verdict: '→ 주제문이 맨 앞! 정답 ② AI로 인한 직장 내 포용성 향상',
      say: ['{g:③ 언어 치료는 예시 하나에서 나온 좁은 말이고, ① 불평등 증가는 글과 반대예요.}'] },

    { type: 'question', run: ['기출 지문으로 [1-3]', 'p.23'], src: '모의 응용', circled: true, small: true, split: true, qsize: 27,
      passage: [
        { en: 'One ((of the ways / [ti:to get] support for your dream)) / [v:is] / [ti:to support] somebody else’s first.', ko: '당신의 꿈을 지지받는 방법 중 하나는 다른 사람의 꿈을 먼저 지지하는 것이다.' },
        { en: 'When your friends and family members [v:don’t like] your dream, / [v:stop] [ger:asking], / “How [v:can] I [v:get] them / [ti:to be] a fan of my dream?”', ko: '친구나 가족이 당신의 꿈을 좋아하지 않을 때, “어떻게 하면 그들이 내 꿈의 팬이 되게 할 수 있을까?”라고 묻는 것을 멈춰라.' },
        { en: 'Instead, / [v:ask], / “How [v:can] I [v:be] a fan of their dream?”', ko: '대신, “어떻게 하면 내가 그들의 꿈의 팬이 될 수 있을까?”라고 물어라.' },
        { en: '[v:Tell] your friends, / “I[v:’ve explained] my dream / a few times, / but never [v:asked] you, / what[v:’s] yours?”', ko: '친구들에게 말하라. “내 꿈은 몇 번 설명했는데, 너에게는 한 번도 묻지 않았네. 네 꿈은 뭐야?”' },
        { en: 'If you [v:want] support for your hope, / [v:start] by [ger:giving] support / to someone else’s hope.', ko: '당신의 희망을 지지받고 싶다면, 다른 사람의 희망을 지지해 주는 것으로 시작하라.' }],
      qlist: [
        ['1', '소재: ① how to explain your dreams　② how to get support for your dream　③ differences between hopes and dreams', '②'],
        ['2', '①~⑤ 중 주제문 두 개는?', '①, ⑤'],
        ['3', '요지: ① 타인의 기대에 따라 꿈을 결정하는 것은 옳지 않다　② 끊임없는 노력과 구체적인 계획으로 꿈을 실현할 수 있다　③ 적성을 찾아 진로를 설계하는 것이 중요하다　④ 다른 사람을 돕는 것으로 진정한 행복을 찾을 수 있다　⑤ 자신의 꿈을 지지 받으려면 남의 꿈을 먼저 지지해 주는 것이 좋다', '⑤']],
      vocab: [['support', '지지; 지지하다'], ['start by v-ing', 'v함으로써 시작하다']] },

    { type: 'pair', run: ['짝 활동', '기출 [1-3]'], title: '둘이 나눠서 읽어 보기', a: '① · ③ · ⑤ 문장', b: '② · ④ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 주제문 {r:두 개}에 {t:빨간 물결}, 나머지에 {s:파란 밑줄}'] },

    { type: 'analysis', run: ['기출 [1-3]', '같이 읽어 보기'], title: '같은 말을 두 번 하는 글', circled: true,
      rows: [
        { text: '꿈을 지지받는 방법 중 하나는 다른 사람의 꿈을 먼저 지지하는 것이다.', role: 't', note: '주제문', nc: 'r' },
        { text: '친구나 가족이 내 꿈을 좋아하지 않을 때, 그들을 내 팬으로 만들 방법을 묻지 마라.', role: 's', note: '하지 말 것', nc: 'b' },
        { text: '대신, 내가 어떻게 그들의 꿈의 팬이 될지 물어라.', role: 's', note: '할 것', nc: 'b' },
        { text: '친구들에게 “네 꿈은 뭐야?”라고 물어라.', role: 's', note: '예시', nc: 'b' },
        { text: '희망을 지지받고 싶다면, 남의 희망을 지지하는 것으로 시작하라.', role: 't', note: '주제문', nc: 'r' }],
      verdict: '→ 1번 ②　2번 ①, ⑤　3번 ⑤',
      say: ['{g:①의 dream이 ⑤에서 hope로 바뀌었을 뿐, 같은 말이에요.}'] },

    { type: 'question', run: ['기출 지문으로 [4-6]', 'p.24'], src: '모의 응용', circled: true, small: true, split: true, qsize: 27,
      passage: [
        { en: 'Strong negative feelings [v:are] part of [ger:being] human.', ko: '강한 부정적인 감정은 인간이라면 겪는 일부이다.' },
        { en: 'Problems [v:occur] / when we [v:try] too hard / [ti:to control] or [ti:avoid] these feelings.', ko: '문제는 우리가 이러한 감정을 통제하거나 피하려고 너무 애쓸 때 생긴다.' },
        { en: 'A helpful way ((of [ger:managing] strong negative feelings)) [v:is] / [ti:to take] them / for what they [v:are].', ko: '강한 부정적인 감정을 다루는 유용한 방법은 그것을 있는 그대로 받아들이는 것이다.' },
        { en: 'For instance, / if you [v:are] afraid of a work presentation, / [ger:trying] [ti:to avoid] your anxiety / [v:will reduce] your confidence / and [v:increase] your fear.', ko: '예를 들어, 직장에서 하는 발표가 두렵다면, 불안을 피하려고 하는 것은 자신감을 떨어뜨리고 두려움을 키울 것이다.' },
        { en: 'Instead, / [v:try] [ti:to accept] your anxiety / as a signal / that you [v:are] probably nervous / about public speaking.', ko: '대신, 불안을 사람들 앞에서 말하는 것이 아마 두렵다는 신호로 받아들이려고 해 보라.' },
        { en: 'This [v:helps] you / lower the level of your anxiety and stress, / [pt:increasing] your confidence / and [pt:making] the presentation much easier.', ko: '이것은 불안과 스트레스의 정도를 낮추도록 도와서, 자신감을 높이고 발표를 훨씬 쉽게 만든다.' }],
      qlist: [
        ['4', '소재: ① negative feelings　② making public presentations　③ ways to increase confidence', '①'],
        ['5', '①~⑥ 중 주제문은?', '③'],
        ['6', '주장: ① 자신의 생각을 정확하게 전달하라　② 타인에 대한 공감능력을 향상시켜라　③ 익숙한 상황을 비판적 관점으로 보라　④ 정서적 안정을 위해서 자신감을 키워라　⑤ 부정적인 감정을 있는 그대로 받아들여라', '⑤']],
      vocab: [['occur', '발생하다'], ['anxiety', '불안(감)'], ['confidence', '자신감'], ['nervous', '두려워하는'], ['lower', '낮추다']] },

    { type: 'pair', run: ['짝 활동', '기출 [4-6]'], title: '둘이 나눠서 읽어 보기', a: '① · ③ · ⑤ 문장', b: '② · ④ · ⑥ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 주제문에 {t:빨간 물결}, 나머지에 {s:파란 밑줄}'] },

    { type: 'analysis', run: ['기출 [4-6]', '같이 읽어 보기'], title: '문제를 말하고, 해결 방법을 말하는 글', circled: true,
      rows: [
        { text: '강한 부정적인 감정은 인간이라면 겪는 일부이다.', role: 's', note: '소재', nc: 'b' },
        { text: '그 감정을 통제하거나 피하려고 너무 애쓸 때 문제가 생긴다.', role: 's', note: '문제', nc: 'b' },
        { text: '부정적인 감정을 다루는 유용한 방법은 {m:있는 그대로 받아들이는 것}이다.', role: 't', note: '주제문', nc: 'r' },
        { text: '예를 들어, 발표가 두려울 때 불안을 피하면 자신감이 줄고 두려움이 커진다.', role: 's', note: '예시: 피하면', nc: 'b' },
        { text: '대신, 불안을 발표가 두렵다는 신호로 받아들여 보라.', role: 's', note: '예시: 받아들이면', nc: 'b' },
        { text: '그러면 불안과 스트레스가 줄어 자신감이 생기고 발표가 쉬워진다.', role: 's', note: '결과', nc: 'b' }],
      verdict: '→ 4번 ①　5번 ③　6번 ⑤',
      say: ['{g:take them for what they are(있는 그대로 받아들이다)를 6번 ⑤가 그대로 옮겼어요.}'] },

    { type: 'summary', run: ['UNIT 02', '오늘의 정리'], title: '{u:주제문의 특징}',
      items: ['주제문은 글의 <b>앞, 중간, 뒤</b> 어디에든 올 수 있다 → 끝까지 읽고 찾기',
              '주제문은 <b>여러 개</b>일 수 있다 → 처음과 끝에서 같은 말을 되풀이하는 글',
              '주제문이 <b>없는</b> 글도 있다 → 그래도 주제는 있으니 내용을 {m:종합}해서 찾기',
              '주제문에는 {t:빨간 물결}, 나머지 문장에는 {s:파란 밑줄}'] },

    { type: 'exam', run: ['시험에서는', '미리 보기'], title: '오늘 푼 문제, 시험에선 이렇게 나와요',
      rows: [['다음 글의 <b>요지</b>로 가장 적절한 것은?', '유형 01 주장·요지 (p.64)'], ['다음 글에서 <b>필자가 주장하는 바</b>로 가장 적절한 것은?', '유형 01 주장·요지 (p.64)'],
             ['다음 글의 <b>주제</b>로 가장 적절한 것은?', '유형 02 주제 (p.68)']],
      say: ['주제문이 어디에 있든, 몇 개든 {t:주제문}부터 찾기!'] },

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 02'], title: '지문에 나온 중요 단어',
      words: [['adventurous', '모험심이 강한'], ['alike', '꼭 닮은; 똑같이'], ['passenger', '탑승객'], ['fasten', '매다'], ['gear', '장비'], ['product', '제품'],
              ['inclusiveness', '포용성'], ['disability', '장애'], ['facilitate', '용이하게 하다'], ['occur', '발생하다'], ['nervous', '두려워하는'], ['lower', '낮추다']] }
  ]
};
