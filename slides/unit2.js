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
      words: [['opportunity', '기회'], ['reject', '거부하다, 거절하다'], ['attitude', '태도'], ['identical twins', '일란성 쌍둥이'], ['individual', '개인, 사람'], ['laboratory', '실험실'],
              ['conduct', '(어떤 활동을) 하다'], ['advertise', '광고하다'], ['repeatedly', '반복해서, 몇 번이고'], ['accessibility', '접근성'], ['anxiety', '불안(감); 염려'], ['confidence', '자신감']] },

    { type: 'page', sec: ['1', '주제문의 위치'],
      blocks: [
        { talk: [['t', '앞에서 배운 ‘주제문’에 대해서 두 가지 질문을 해볼게. 한번 생각해 봐!<br>첫 번째 질문, 주제문은 어디에 올 수 있을까? 글의 앞? 중간? 뒤?'], ['g', '위에서 살펴본 것처럼 맨 처음에 나오지 않을까요? 주제문이 맨 먼저 나오고, 뒤이어 보충설명문이 나올 거라고 생각해요.<br>어? 그런데 다음 글은 조금 다른 것 같네요? 주제문을 찾아보니까….']] }] },

    { type: 'page', sec: ['1', '주제문의 위치'],
      blocks: [
        { pas: [{ en: 'Some people want to stay in a limited comfort zone. They avoid the opportunity to make a public presentation because it makes them nervous. Or they reject a chance to study abroad because they don’t consider themselves adventurous. However, this attitude toward life is a huge mistake. Welcome new challenges at every turn.' }], src: '모의 응용' },
        { talk: [['t', '위의 글을 보니까 주제문이 늘 맨 앞에 오는 건 아니라는 걸 알 수 있지?<br>마지막 문장, “Welcome new challenges at every turn.(언제나 새로운 도전을 받아들여라.)”에 글쓴이의 주장이 가장 잘 나타나 있어.<br>이처럼 주제문은 꼭 첫 번째 문장일 필요가 없이, 이렇게 맨 마지막에 오기도 해. 그럼 또 다른 글을 살펴볼까?', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '어떤 사람은 제한된 안전지대에 머물고 싶어 한다. 그들은 사람들 앞에서 발표할 기회를 피하는데, 그것이 그들을 긴장되게 하기 때문이다. 또는 외국에서 공부할 기회를 거부하는데, 스스로 모험심이 강하다고 생각하지 않기 때문이다. 하지만, 삶에 대한 이러한 태도는 큰 실수이다. 언제나 새로운 도전을 받아들여라.', words: [['comfort', '안락; 위안'], ['zone', '지대, 지역'], ['opportunity', '기회'], ['make a presentation', '발표하다'], ['reject', '거부하다, 거절하다'], ['study abroad', '외국에서 공부하다, 유학하다'], ['adventurous', '모험심이 강한'], ['attitude', '태도'], ['at every turn', '언제나']] }] },

    { type: 'page', sec: ['1', '주제문의 위치'],
      blocks: [
        { pas: [{ en: 'People think identical twins are exactly alike in every way. Parents of identical twins, however, know differently. In fact, identical twins are unique individuals. For example, my own children don’t act alike. One likes to dance and the other likes to play basketball.' }], src: '모의 응용' },
        { talk: [['b', '여기서는 또 다르네요. 중간의 “In fact, identical twins are unique individuals.(사실, 일란성 쌍둥이는 고유한 개인이다.)”라는 문장이 주제문 같아요.', 1], ['t', '맞아! 첫 번째 질문에 대한 답을 이제 알겠지?<br>주제문은 글의 앞, 중간, 뒤 상관없이 ‘어디에든’ 올 수 있어!', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '사람들은 일란성 쌍둥이가 모든 면에서 꼭 닮았다고 생각한다. 하지만 일란성 쌍둥이 부모는 다르게 생각한다. 사실, 일란성 쌍둥이는 고유한 개인이다. 예를 들어, 내 아이들은 똑같이 행동하지 않는다. 한 아이는 춤추는 것을 좋아하고, 다른 아이는 농구하는 것을 좋아한다.', words: [['identical twins', '일란성 쌍둥이'], ['alike', '꼭 닮은, 비슷한; 똑같이'], ['individual', '개인, 사람']] }] },

    { type: 'page', sec: ['2', '주제문의 개수'],
      blocks: [
        { talk: [['t', '자, 그럼 두 번째 질문이야. 주제문은 딱 ‘한 문장’일까?<br>아래의 글에서 주제문을 찾아봐.']] },
        { pas: [{ en: 'When you’re in the school laboratory, you must follow safety rules. Think of a person taking a trip in a car. To be safe, drivers and passengers should always fasten their safety belts. Likewise, you should always wear and use safety gear in the laboratory. The most important part of any experiment is to conduct it safely.' }], src: '모의 응용' },
        { talk: [['g', '보니까 ‘실험실에서는 안전이 가장 중요하다’는 게 이 글의 주제 같아요.<br>그런데 첫 문장과 마지막 문장의 내용이 거의 똑같은데요?<br>아, 정답을 알겠어요. 주제문은 글에서 꼭 하나일 필요는 없이, 여러 개일 수 있는 거죠?!', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '학교 실험실에 있을 때는 안전 규칙을 따라야 한다. 차를 타고 여행하는 사람을 생각해보라. 안전을 위해, 운전자와 탑승자는 항상 안전 벨트를 매야 한다. 마찬가지로, 실험실에서는 항상 안전 장비를 착용하고 사용해야 한다. 어떤 실험이든 가장 중요한 부분은 실험을 안전하게 하는 것이다.', words: [['laboratory', '실험실'], ['safety', '안전; 안전성'], ['take a trip', '여행하다'], ['passenger', '탑승객; 승객'], ['fasten', '매다, 채우다'], ['gear', '장비; 기어'], ['conduct', '(어떤 활동을) 하다']] }] },

    { type: 'page', sec: ['2', '주제문의 개수'],
      blocks: [
        { talk: [['t', '그렇지! 그럼 다음 글은 어때? 주제문을 찾을 수 있겠니?']] },
        { pas: [{ en: 'You may not like some people at first, but after a while you grow to like them, and sometimes you even become their friend. Companies sometimes advertise a picture of a product, or its name repeatedly. Then you see the advertisement over and over again. One day, you find yourself coming out of a shop with the product in your hand.' }], src: '모의 응용' },
        { talk: [['g', '음… 모르겠어요. 아무리 봐도 주제문이 안 보여요.', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '당신은 누군가를 처음엔 좋아하지 않을 수 있다. 하지만 얼마 후에는 그들을 좋아하게 되고, 때로는 그들의 친구가 되기도 한다. 기업은 때때로 어떤 제품의 사진 혹은 이름을 반복해서 광고한다. 그러면 당신은 그 광고를 몇 번이고 본다. 어느 날, 당신은 그 물건을 손에 들고 상점에서 나오는 자신을 발견한다.', words: [['after a while', '얼마 후에'], ['grow to-v', '(차츰) v하게 되다'], ['advertise', '광고하다'], ['product', '제품, 생산물'], ['repeatedly', '반복해서, 몇 번이고']] }] },

    { type: 'page', sec: ['2', '주제문의 개수'],
      blocks: [
        { talk: [['t', '사실 윗글에는 주제문이 없어. 위의 글은 ‘사람이나 물건을 반복해서 보다 보면 좋아하게 된다’는 내용인데, 어느 문장도 일반적이고 포괄적이지 않아.<br>하지만 주제문이 없다고 해서 ‘주제’가 없는 것은 아니야. 모든 글에는 말하고자 하는 핵심, 즉 주제가 있지만, 위의 글처럼 그 주제가 명확한 문장으로 드러나지 않을 수 있지. 이런 경우에는 글의 내용을 종합해서 주제를 찾아내면 돼. 그 방법은 뒤에서 더 알아보도록 하자.']] }] },
    { type: 'question', run: ['CHECK UP', 'p.22'], q: '다음 글을 읽고, 주제로 가장 적절한 것을 고르시오.', src: '모의 응용',
      passage: [
        { en: 'By [ger:improving] accessibility / for workers ((that [v:are] typically at a disadvantage)), / AI [v:can improve] inclusiveness / in the workplace.', ko: '일반적으로 불리한 상황에 처한 근로자의 접근성을 개선함으로써 AI는 직장에서의 포용성을 향상시킬 수 있다.' },
        { en: 'AI-powered assistive devices / ((to aid workers / with visual, speech, or hearing difficulties)) / [v:are becoming] more widespread, / [pt:improving] the access to, and the quality of work / for people with disabilities.', ko: '시각, 언어 또는 청각 장애가 있는 근로자들을 돕기 위한 AI 기반 보조 장치가 점점 더 널리 보급되면서 장애인의 업무 접근성과 업무의 질이 향상되고 있다.' },
        { en: 'For example, / speech recognition solutions ((for people with dysarthric voices)) / [v:can facilitate] communication / with colleagues.', ko: '예를 들어, 구음 장애가 있는 사람들을 위한 음성 인식 솔루션은 동료와의 의사소통을 용이하게 해준다.' }],
      opts: ['직장 내 불평등의 증가', 'AI로 인한 직장 내 포용성 향상', '장애인을 위한 언어 치료 기법의 발전'], answer: 1,
      vocab: [['accessibility', '접근성'], ['typically', '일반적으로'], ['at a disadvantage', '불리한 상황에 처한'], ['inclusiveness', '포용성; 포괄성'], ['assistive', '보조의, 돕는'], ['device', '장치, 기구'], ['visual', '시각의'], ['widespread', '널리 보급된, 광범위한'], ['disability', '장애'], ['recognition', '인식; 인정'], ['facilitate', '용이하게[가능하게] 하다']] },

    { type: 'analysis', run: ['CHECK UP', '같이 읽어 보기'], title: '넓은 문장 하나, 자세한 설명 둘',
      rows: [
        { text: 'AI는 불리한 처지의 근로자들의 접근성을 높여 {m:직장 내 포용성}을 높일 수 있다.', role: 't', note: '주제문', nc: 'r' },
        { text: '시각, 언어, 청각 장애 근로자를 돕는 AI 보조 장치가 널리 퍼지고 있다.', role: 's', note: '부연설명', nc: 'b' },
        { text: '예를 들어, 음성 인식 기술은 구음 장애가 있는 사람의 의사소통을 돕는다.', role: 's', note: '예시', nc: 'b' }],
      verdict: '→ 주제문이 맨 앞! 정답 ② AI로 인한 직장 내 포용성 향상',
      say: ['{g:③ 언어 치료는 예시 하나에서 나온 좁은 말이고, ① 불평등 증가는 글과 반대예요.}'] },

    { type: 'question', run: ['기출 지문으로 [1-3]', 'p.23'], src: '모의 응용', circled: true, small: true, split: true, qsize: 27,
      passage: [
        { en: 'One ((of the ways / [ti:to get] support for your dream)) / [v:is] / [ti:to support] somebody else’s first.', ko: '당신의 꿈에 대한 지지를 얻는 방법 중 하나는 다른 누군가의 꿈을 먼저 지지하는 것이다.' },
        { en: 'When your friends and family members [v:don’t like] your dream, / [v:stop] [ger:asking], / “How [v:can] I [v:get] them / [ti:to be] a fan of my dream?”', ko: '친구들이나 가족들이 당신의 꿈을 좋아하지 않을 때, “어떻게 그들이 내 꿈의 팬이 되도록 만들지?”라고 묻는 걸 멈추라.' },
        { en: 'Instead, / [v:ask], / “How [v:can] I [v:be] a fan of their dream?”', ko: '그 대신, “어떻게 내가 그들의 꿈의 팬이 될 수 있을까?”라고 물어라.' },
        { en: '[v:Tell] your friends, / “I[v:’ve explained] my dream / a few times, / but never [v:asked] you, / what[v:’s] yours?”', ko: '친구들에게 “내 꿈은 여러 번 설명했는데 너에게는 한 번도 묻지 않았네. 네 꿈은 뭐니?”라고 말하라.' },
        { en: 'If you [v:want] support for your hope, / [v:start] by [ger:giving] support / to someone else’s hope.', ko: '만약 당신의 희망에 대한 지지를 얻고 싶다면, 다른 누군가의 희망을 지지함으로써 시작하라.' }],
      qlist: [
        ['1', '소재: ① how to explain your dreams　② how to get support for your dream　③ differences between hopes and dreams', '②'],
        ['2', '①~⑤ 중 주제문 두 개는?', '①, ⑤'],
        ['3', '요지: ① 타인의 기대에 따라 자신의 꿈을 결정하는 것은 옳지 않다　② 끊임없는 노력과 구체적인 계획을 통해 꿈을 실현할 수 있다　③ 자신의 적성을 찾아 그에 맞게 진로를 설계하는 것이 중요하다　④ 다른 사람을 돕는 것을 통해 인생의 진정한 행복을 찾을 수 있다　⑤ 자신의 꿈을 지지 받으려면 남의 꿈을 먼저 지지해 주는 것이 좋다', '⑤']],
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
        { en: 'Strong negative feelings [v:are] part of [ger:being] human.', ko: '강한 부정적 감정은 인간의 일부이다.' },
        { en: 'Problems [v:occur] / when we [v:try] too hard / [ti:to control] or [ti:avoid] these feelings.', ko: '이러한 감정을 제어하거나 피하려고 너무 열심히 노력할 때 문제가 발생한다.' },
        { en: 'A helpful way ((of [ger:managing] strong negative feelings)) [v:is] / [ti:to take] them / for what they [v:are].', ko: '강한 부정적 감정을 다스리는 데 도움이 되는 방법은 그것들을 있는 그대로 받아들이는 것이다.' },
        { en: 'For instance, / if you [v:are] afraid of a work presentation, / [ger:trying] [ti:to avoid] your anxiety / [v:will reduce] your confidence / and [v:increase] your fear.', ko: '예를 들어, 업무 발표가 두려운 경우 불안을 피하려고 애쓰면 자신감이 떨어지고 두려움이 커진다.' },
        { en: 'Instead, / [v:try] [ti:to accept] your anxiety / as a signal / that you [v:are] probably nervous / about public speaking.', ko: '대신, 사람들 앞에서 말하는 것을 아마도 두려워하고 있다는 신호로서 그 불안을 받아들이려고 노력하라.' },
        { en: 'This [v:helps] you / lower the level of your anxiety and stress, / [pt:increasing] your confidence / and [pt:making] the presentation much easier.', ko: '이는 불안과 스트레스의 수준을 낮추는 데 도움이 되어, 자신감을 높여주고 발표하는 것을 훨씬 더 쉽게 해줄 것이다.' }],
      qlist: [
        ['4', '소재: ① negative feelings　② making public presentations　③ ways to increase confidence', '①'],
        ['5', '①~⑥ 중 주제문은?', '③'],
        ['6', '주장: ① 자신의 생각을 정확하게 전달하라　② 타인에 대한 공감능력을 향상시켜라　③ 익숙한 상황을 비판적 관점으로 보라　④ 정서적 안정을 위해서 자신감을 키워라　⑤ 부정적인 감정을 있는 그대로 받아들여라', '⑤']],
      vocab: [['occur', '발생하다, 일어나다'], ['anxiety', '불안(감); 염려'], ['confidence', '자신감'], ['nervous', '두려워하는'], ['lower', '낮추다, 내리다']] },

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

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 02'], title: '지문에 나온 중요 단어',
      words: [['adventurous', '모험심이 강한'], ['alike', '꼭 닮은, 비슷한; 똑같이'], ['passenger', '탑승객; 승객'], ['fasten', '매다, 채우다'], ['gear', '장비; 기어'], ['product', '제품, 생산물'],
              ['inclusiveness', '포용성; 포괄성'], ['disability', '장애'], ['facilitate', '용이하게[가능하게] 하다'], ['occur', '발생하다, 일어나다'], ['nervous', '두려워하는'], ['lower', '낮추다, 내리다']] }
  ]
};
