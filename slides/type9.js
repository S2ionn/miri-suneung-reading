/* 미리 수능 영어 기초 독해 · Chapter 5 유형 09 함의 추론 (p.100~103)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   <u> 는 책의 밑줄 친 어구, {mark:} 는 정답 확인 때 형광펜 (의미를 알려주는 단서)
   정답·Q 답은 정답 및 해설(p.26~28) 기준, expl 은 해설 */
const WORDS = {
  check: [['react', '반응하다'], ['purchase', '구매(하다)'], ['post-', '~후의, ~뒤의'], ['determine', '알아내다'], ['encourage', '권장하다, 장려하다; 격려하다'], ['satisfied', '만족스러워하는'],
          ['<i>cf.</i> satisfaction', '만족(감)'], ['unpaid', '무보수의; 아직 돈을 내지 않은'], ['ambassador', '대리인; (외교) 대사']],
  taste: [['psychology', '심리학'], ['management', '관리, 경영'], ['principle', '원칙, 원리'], ['hold', '들고 있다; 유지하다'], ['shout out', '~을 큰 소리로 외치다'], ['absolute', '절대적인; 완전한'],
          ['matter', '중요하다; 문제되다'], ['depend on', '~에 달려있다, ~에 의존하다'], ['cause', '야기하다, 초래하다; 원인'], ['severe', '극심한, 심각한'], ['force', '피할 수 없게 하다; 강요하다'],
          ['nod', '(고개를) 끄덕이다'], ['agreement', '동의, 합의'], ['it is time to-v', 'v할 때이다'], ['[선택지]', ''], ['pour A into B', 'A를 B에 붓다'], ['let go of', '~을 버리다, ~을 놓다']],
  p1: [['feel down', '(기분이) 울적하다'], ['depressed', '우울한'], ['common', '흔한, 공통의'], ['be based on', '~에 근거[기초]하다'], ['pain', '고통'], ['all the time', '매번, 항상'], ['last', '지속되다'],
       ['accept', '받아들이다'], ['psychologist', '심리학자'], ['trauma', '트라우마, 정신적 외상'], ['to some extent', '어느 정도는'], ['[선택지]', ''], ['participate in', '~에 참여하다'], ['go through', '~을 겪다']],
  p2: [['organization', '기관, 조직'], ['deliver a talk', '강연을 하다'], ['sense', '느끼다, 감지하다'], ['figure out', '알아내다, 이해하다'], ['essentially', '본질적으로'], ['apologize', '사과하다'],
       ['<i>cf.</i> apology', '사과'], ['sincerely', '진심으로, 성실하게'], ['gracious', '너그러운, 관대한'], ['at no cost', '무료로'], ['be reluctant to-v', 'v하기를 꺼리다'], ['admit', '인정하다'],
       ['tender', '부드러운, 연한'], ['[선택지]', ''], ['point of view', '관점, 견해'], ['wrongdoing', '잘못된 행동'], ['immediately', '즉시']],
  p3: [['take control', '통제하다'], ['promote', '증진시키다'], ['overall', '전반적인'], ['satisfaction', '만족(감)'], ['metaphor', '비유, 은유'], ['marble', '구슬'], ['in between', '사이사이의, 중간의'],
       ['maximize', '최대한 활용하다; 극대화하다'], ['appointment', '약속, 예약'], ['non-urgent', '긴급하지 않은'], ['identify', '식별하다; 확인하다'], ['accordingly', '~에 따라서'],
       ['ensure', '반드시 ~하게 하다, 보장하다'], ['get stuck', '꼼짝 못 하게 되다'], ['allocate', '배분하다; 할당하다'], ['[선택지]', ''], ['sort', '분류하다'], ['distinguish A from B', 'A를 B와 구별하다']],
  p4: [['defensive', '방어적인'], ['committed', '열심인, 전념[헌신]하는'], ['show up', '나타나다'], ['embrace', '수용하다, 받아들이다'], ['critical', '비판적인'], ['<i>cf.</i> criticism', '비판'],
       ['improve', '개선하다'], ['wrapping', '포장지'], ['[선택지]', ''], ['exchange', '주고받다, 교환하다'], ['valuable', '귀중한'], ['party', '당사자'], ['involved', '관련된; 열심인']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;

const UNIT = {
  id: 'type9',
  look: 'v2 bookpage',
  title: 'Chapter 5 유형 09 함의 추론',
  slides: [
    { type: 'cover', chapter: 'Chapter 5 · 추론하기', title: ['유형 09', '{t:함의 추론}'],
      book: '미리 수능 영어 기초 독해 · p.100~103' },

    /* p.100 */
    { type: 'page', sec: ['09', '함의 추론'],
      blocks: [
        { list: ['밑줄 친 어구의 문맥상 의미(함축적 의미)를 추론하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['밑줄 친 ______가 다음 글에서 의미하는 바로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '함의란 ‘속에 담긴 뜻’을 의미해. 어구의 사전적 의미가 아닌<br><b>글의 문맥 안에서 새롭게 만들어진 의미</b>를 찾는 것이 핵심이야.'],
          ['g', '문맥에 맞는 의미는 어떻게 찾나요?'],
          ['t', '먼저 밑줄 친 어구 문장을 읽고, 앞뒤 문맥에서 그 의미를 유추할 수 있는지 살펴봐야 해.<br>또한 <b>지시어</b>나 <b>대명사</b>가 포함되어 있다면 그것이 무엇을 가리키는지도 반드시 확인해야겠지?']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['g', '앞뒤 문맥만으로 의미를 유추하기 어려운 경우에는 어떻게 해야 할까요?'],
          ['t', '그럴 땐 당황하지 말고 글을 처음부터 차근차근 읽어나가며 <b>글의 중심 내용</b>을 파악해야 해.<br>비유적이거나 상징적인 표현을 포함한 밑줄 친 어구는 독자의 주의를 끄는 효과가 있어서 글의 중심 내용과 깊이 연관되어 있거든.']] }] },

    { type: 'page',
      blocks: [
        { check: '다음을 읽고, 밑줄 친 어구 중에서 unpaid ambassadors가 의미하는 바로 가장 적절한 것을 고르시오.' },
        { pas: [{ en: 'Why do you care how a customer reacts to a purchase? By understanding post-purchase behavior, you’ll determine whether {mark:the buyer will encourage others to purchase the product from you}. <u>Satisfied customers can become unpaid ambassadors for your business</u>, so customer satisfaction should be on the top of your to-do list.' }], src: '모의 응용', plain: true },
        { opts: ['제품에 만족해 재구매할 가능성이 있는 소비자', '대가 없이 다른 사람들에게 제품을 홍보해주는 소비자'], answer: 1, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '② 대가 없이 다른 사람들에게 제품을 홍보해주는 소비자', t: [
          'unpaid ambassadors는 사전적으로 ‘무보수 대사’라는 뜻이지만, 이 글에서는 다른 뜻으로 쓰였다.',
          `앞 문장 ${E('you’ll determine whether the buyer will encourage others to purchase the product from you')}에서 구매자가 다른 사람들에게 제품 구매를 권하는지를 알아낸다고 한다.`,
          '만족한 고객은 돈을 받지 않고도 다른 사람들에게 제품을 권하는, 즉 회사를 홍보해 주는 사람이 된다는 뜻이다. ① 재구매는 글에 나오지 않는다.'] }] }] },

    /* p.101 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '밑줄 친 put the glass down이 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'A psychology professor raised a glass of water while teaching stress management principles to her students, and asked them, “How heavy is this glass of water I’m holding?” Students shouted out various answers. The professor replied, “The absolute weight of this glass doesn’t matter. It depends on how long I hold it. If I hold it for a minute, it’s quite light. But, if I hold it for a day straight, it will cause severe pain in my arm, forcing me to drop the glass to the floor. In each case, the weight of the glass is the same, but the longer I hold it, the heavier it feels to me.” As the class nodded their heads in agreement, she continued, “{mark:Your stresses in life are like this glass of water.} If you still feel the weight of yesterday’s stress, it’s a strong sign that it’s time to <u>put the glass down</u>.”' }], src: '모의', plain: true },
        { opts: ['pour more water into the glass', 'set a plan not to make mistakes', 'let go of the stress in your mind', 'think about the cause of your stress', 'learn to accept the opinions of others'], answer: 2, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '한 심리학 교수가 학생들에게 스트레스 관리 원칙을 가르치면서 물 한 잔을 들어 보이며 “내가 들고 있는 이 물잔은 얼마나 무거울까요?”라고 물었다. 학생들은 다양한 대답을 큰 소리로 외쳤다.' },
        { ko: '그러자 교수는 대답했다. “이 물잔의 절대적인 무게는 중요하지 않습니다. 내가 이것을 얼마나 오래 들고 있느냐에 달려있습니다. 잠깐 들고 있으면 아주 가볍지만 하루 종일 들고 있으면 팔에 극심한 통증을 야기해 물잔을 바닥에 떨어뜨릴 수밖에 없습니다. 각각의 경우, 물잔의 무게는 같지만 오래 들고 있을수록 더 무겁게 느껴집니다.”' },
        { ko: '학생들이 고개를 끄덕이며 동의하자, 그녀는 계속해서 “인생에서 여러분의 스트레스는 이 물잔과 같습니다. 어제의 스트레스 무게가 여전히 느껴진다면, 그 물잔을 내려놓을 때라는 강력한 신호입니다.”라고 말했다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③ let go of the stress in your mind', t: [
          '스트레스 관리의 중요성을 물잔에 비유하여 설명하는 글이다.',
          '심리학 교수는 물잔의 절대적인 무게는 변하지 않지만 시간이 지날수록 더 무겁게 느껴진다고 하며, 마음속에 쌓인 스트레스도 마찬가지라고 하였다.',
          '물잔을 계속 들고 있으면 무겁게 느껴지듯이, 스트레스도 계속 쥐고 있으면 점점 더 무겁게 느껴지므로, 그것을 내려놓는 것이 필요하다는 비유적 의미를 내포하고 있다.',
          '따라서 밑줄 친 어구가 의미하는 것은 ③이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 밑줄 친 어구가 있는 문장을 이해한다.<br><b>2</b> 앞뒤 내용에서 의미를 유추할 수 있는 단서를 찾는다.<br><b>3</b> 앞에서부터 글을 읽으며 주제를 파악하고, 밑줄 친 어구의 의미를 재확인한다.' }] },

    /* p.102 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '밑줄 친 are in the same boat가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'When you are feeling depressed or down, it’s common to think that everyone else is happier than you are. However, this belief is not based on reality. {mark:Nobody can avoid pain all the time.} Although most people agree that happiness doesn’t last forever, it’s harder to accept that {mark:everyone also experiences pain}. Think about it: When you are upset, it feels like you are the only one feeling that bad, or feeling bad that often. Yet, as a psychologist who helps many different people, from trauma survivors to those with smaller problems, I know that all human beings, to some extent, <u>are in the same boat</u>.' }], plain: true },
        { opts: ['share a common interests and beliefs', 'travel together on vacations and trips', 'participate in the same sports and activities', 'go through difficult emotions and situations', 'live in the same neighborhood and community'], answer: 3, col: true }],
      side: [{ h: 'Q1', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 공감 능력<br>② 행복의 조건<br>③ 심리적 고통<br>${A('정답 ③')}` }, { words: WORDS.p1 }],
      trans: [
        { en: 'When you [v:are feeling] depressed or down, / it[v:’s] common [ti:to think] / that everyone else [v:is] happier than you are.', ko: '우울하거나 울적하다고 느낄 때 다른 모든 사람들이 당신보다 더 행복하다고 생각하는 것은 흔한 일이다.' },
        { en: 'However, / this belief [v:is not based] on reality. / Nobody [v:can avoid] pain all the time.', ko: '그러나 이러한 믿음은 현실에 근거하지 않는다. 누구도 매번 고통을 피할 수는 없다.' },
        { en: 'Although most people [v:agree] / that happiness [v:doesn’t last] forever, / it[v:’s] harder [ti:to accept] / that everyone also [v:experiences] pain.', ko: '대부분의 사람들이 행복은 영원히 지속되지 않는다는 것에 동의하긴 하지만, 누구나 역시 고통을 경험한다는 것을 받아들이기는 더 어렵다.' },
        { en: '[v:Think] about it: / When you [v:are] upset, / it [v:feels] like you [v:are] the only one (([pt:feeling] that bad, or [pt:feeling] bad that often)).', ko: '이 점을 생각해 보자. 기분이 상하면 당신은 그토록 기분이 나쁘거나 그토록 자주 기분이 나쁜 유일한 사람인 것처럼 느껴진다.' },
        { en: 'Yet, as a psychologist ((who [v:helps] many different people, from trauma survivors to those with smaller problems)), / I [v:know] / that all human beings, to some extent, [v:are] in the same boat.', ko: '그러나 트라우마 생존자부터 더 작은 문제를 가진 사람들까지 많은 다양한 사람들을 돕는 심리학자로서, 나는 모든 인간이 어느 정도는 같은 배를 타고 있다는 것을 알고 있다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '④ go through difficult emotions and situations', t: [
          '우울하거나 괴로운 일이 닥칠 때는 자신이 고통을 받는 유일한 사람이라는 기분이 들기 마련이지만, 사실 모든 인간은 고통을 겪는다는 내용의 글이다.',
          '밑줄 친 문장의 in the same boat(같은 배에 있는)는 모든 사람들은 같은 처지이며 누구나 고통을 겪는다는 것을 의미함을 알 수 있다.',
          '따라서 밑줄 친 부분이 의미하는 것은 ④이다.',
          '<b>오답확인</b> ②, ⑤ 물리적 이동이나 공간을 공유한다는 의미가 아니며, 글에서 다루는 심리적 고통과는 관련이 없다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '밑줄 친 eat crow while it’s young and tender가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'Recently, I was invited to speak at an event for an organization. While I was delivering my talk, I sensed that something was off with the audience’s response, but I couldn’t quite figure out what it was. It wasn’t until I had finished that I realized that I had given essentially the same talk that I had given before. {mark:Without delay, I approached the host and apologized sincerely.} The host was very gracious, and I offered to come back the following year at no cost, to which he agreed. He even invited me for three years straight. We all make mistakes, and it’s natural to want to hide or be reluctant to admit them, but {mark:delaying our apology can actually make things worse}. As the saying goes, <u>eat crow while it’s young and tender</u>.' }], fn: '*crow 까마귀', plain: true },
        { opts: ['make it a habit to eat healthy food every day', 'see your mistakes from a different point of view', 'request an apology for the other person’s wrongdoing', 'apologize by focusing only on what you did wrong', 'admit your mistake and apologize immediately'], answer: 4, col: true }],
      side: [{ h: 'Q2', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('We all make mistakes, and it’s natural to want to hide or be reluctant to admit them, but delaying our apology can actually make things worse.') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Recently, / I [v:was invited] [ti:to speak] at an event for an organization.', ko: '최근에 나는 한 기관의 행사에서 연설을 해 달라는 초청을 받았다.' },
        { en: 'While I [v:was delivering] my talk, / I [v:sensed] / that something [v:was] off with the audience’s response, / but I [v:couldn’t] quite [v:figure out] what it [v:was].', ko: '강연을 하는 동안, 나는 청중의 반응에서 무언가가 빠져 있다는 것을 느꼈지만 그것이 무엇인지 정말 알 수 없었다.' },
        { en: 'It [v:wasn’t] until I [v:had finished] / that I [v:realized] / that I [v:had given] essentially the same talk ((that I [v:had given] before)).', ko: '강연을 다 끝내고 나서야 비로소 나는 전에 했던 것과 본질적으로 동일한 이야기를 했음을 깨달았다.' },
        { en: 'Without delay, / I [v:approached] the host and [v:apologized] sincerely.', ko: '지체 없이, 나는 주최자에게 다가가서 진심으로 사과했다.' },
        { en: 'The host [v:was] very gracious, / and I [v:offered] [ti:to come] back the following year at no cost, / to which he [v:agreed]. / He even [v:invited] me for three years straight.', ko: '주최자는 매우 너그러웠으며, 나는 다음 해에 무료로 다시 올 것을 제안했고, 그는 이에 동의했다. 그는 심지어 나를 3년 연속 초청했다.' },
        { en: 'We all [v:make] mistakes, / and it[v:’s] natural [ti:to want] [ti:to hide] or [ti:be] reluctant [ti:to admit] them, / but [ger:delaying] our apology [v:can] actually [v:make] things worse.', ko: '우리 모두는 실수를 하며 그것을 숨기길 원하거나 인정하기 꺼리는 것이 당연하지만, 사과를 미루는 것은 사실 상황을 악화시킬 수 있다.' },
        { en: 'As the saying [v:goes], / [v:eat] crow / while it[v:’s] young and tender.', ko: '속담에도 있듯이, 까마귀가 어리고 부드러운 동안 먹어라.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '⑤ admit your mistake and apologize immediately', t: [
          '자신의 실수에 대해 사과하기가 꺼려지더라도 사과를 미루면 오히려 상황을 악화시킬 수 있다는 내용의 글이다.',
          '밑줄 친 부분은 불편하거나 하기 어려운 사과와 같은 일을 신속히 처리해야 한다는 것을 비유적으로 표현한 말이다.',
          '따라서 밑줄 친 부분이 의미하는 것은 ⑤이다.',
          '<b>오답확인</b> ④ 당신이 잘못한 일에 빠르게 사과하라는 내용이지, 오직 잘못한 것에만 집중하여 사과하라는 언급은 없다.'] }] }] },

    /* p.103 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '밑줄 친 identifying your marbles and sand가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'Learning to manage your time can help you take control and promote overall satisfaction. Consider the metaphor of filling a jar with marbles and sand. You might put the marbles in first; the sand fills the spaces in between. This metaphor for planning your day helps maximize your time. {mark:Marbles are the important parts of your day}: appointments, projects, important tasks, including movement and sleep. {mark:The sand represents everything else}: checking emails, returning calls, and handling non-urgent matters. By <u>identifying your marbles and sand</u> and planning accordingly, you ensure you won’t get stuck in the sand, allowing you to effectively allocate your time and energy.' }], plain: true },
        { opts: ['finding a balance between work and leisure', 'deciding which activities are most interesting', 'sorting tasks by the time they take to complete', 'scheduling tasks based on their level of difficulty', 'distinguishing the essential tasks from minor ones'], answer: 4, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 성취도를 높이는 법<br>② 구슬과 모래<br>③ 시간 관리 방법<br>${A('정답 ③')}` }, { words: WORDS.p3 }],
      trans: [
        { en: '[ger:Learning] [ti:to manage] your time [v:can help] you take control and promote overall satisfaction.', ko: '시간을 관리하는 법을 배우는 것은 통제하고 전반적인 만족감을 증진시키는 데 도움이 될 수 있다.' },
        { en: '[v:Consider] the metaphor of [ger:filling] a jar with marbles and sand.', ko: '항아리를 구슬과 모래로 채우는 비유를 생각해 보자.' },
        { en: 'You [v:might put] the marbles in first; / the sand [v:fills] the spaces in between.', ko: '당신이 구슬을 먼저 집어넣고, 모래가 사이사이의 공간을 채운다.' },
        { en: 'This metaphor ((for [ger:planning] your day)) [v:helps] maximize your time.', ko: '하루를 계획하는 이 비유는 시간을 최대한 활용하는 데 도움을 준다.' },
        { en: 'Marbles [v:are] the important parts of your day: / appointments, projects, important tasks, including movement and sleep.', ko: '구슬은 약속, 과제, 운동과 수면을 포함한 중요한 일 등과 같은 하루의 중요한 부분이다.' },
        { en: 'The sand [v:represents] everything else: / [ger:checking] emails, [ger:returning] calls, and [ger:handling] non-urgent matters.', ko: '모래는 이메일 확인, 전화 회신, 긴급하지 않은 일 처리 등 그 외의 모든 것을 나타낸다.' },
        { en: 'By [ger:identifying] your marbles and sand and [ger:planning] accordingly, / you [v:ensure] / you [v:won’t get] stuck in the sand, / [pt:allowing] you [ti:to] effectively [ti:allocate] your time and energy.', ko: '당신의 구슬과 모래를 식별하고 그에 따라 계획을 세움으로써 모래 속에서 꼼짝 못 하게 되는 일이 없게 되고, 시간과 에너지를 효과적으로 배분할 수 있게 된다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤ distinguishing the essential tasks from minor ones', t: [
          '시간 관리를 통해 하루의 중요한 부분과 덜 중요한 부분을 구분해 계획하면 시간을 효과적으로 사용하고 만족감을 높일 수 있다는 내용의 글이다.',
          '밑줄 친 부분의 marbles(구슬)는 중요한 일을 의미하고, sand(모래)는 덜 중요한 일을 의미하므로 이를 식별하는 것(identifying)은 중요한 일과 덜 중요한 일을 구분하는 것을 의미함을 알 수 있다.',
          '따라서 밑줄 친 부분이 의미하는 것은 ⑤이다.',
          '<b>오답확인</b> ① 일의 중요도를 구분하는 것이지 일과 여가 사이의 균형은 언급하지 않았다.',
          '③, ④ 지문에 나온 단어 tasks를 활용한 오답 선지이다. 일을 하는 데 걸리는 시간, 일의 난이도는 언급하지 않았다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '밑줄 친 a gift comes in ugly wrapping이 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'When someone gives us feedback that feels like an attack, it’s natural to feel defensive. However, reacting that way can keep us from opportunities for learning. Instead, {mark:we can turn the feedback into a learning experience}. For example, Elena did this when her coach said, “Your problem is you’re not committed.” She asked calmly, “Can you explain more?” The coach then said, “You show up to practice without your uniform!” Elena replied, “Oh, I see! I’m glad I asked. I’ll make sure to bring my uniform from tomorrow.” {mark:By embracing critical feedback, Elena improved both her skills and her relationship with the coach.} Always remember that sometimes <u>a gift comes in ugly wrapping</u>.' }], plain: true },
        { opts: ['good relationships grow when people exchange the gift', 'negative feedback offers valuable learning opportunities', 'specific feedback is delivered negatively in a conversation', 'the relationship requires effort from both parties involved', 'negative feedback often ends a conversation with criticism'], answer: 1, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 인간관계 개선법<br>② 피드백을 통한 학습<br>③ 피드백을 잘하는 방법<br>${A('정답 ②')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'When someone [v:gives] us feedback ((that [v:feels] like an attack)), / it[v:’s] natural [ti:to feel] defensive.', ko: '누군가가 우리에게 공격처럼 느껴지는 피드백을 줄 때, 방어적인 느낌이 드는 것은 당연하다.' },
        { en: 'However, / [ger:reacting] that way [v:can keep] us from opportunities for learning.', ko: '그러나 그런 식으로 반응하는 것은 우리를 학습 기회에서 멀어지게 할 수 있다.' },
        { en: 'Instead, / we [v:can turn] the feedback into a learning experience.', ko: '대신에 우리는 피드백을 학습 경험으로 바꿀 수 있다.' },
        { en: 'For example, / Elena [v:did] this / when her coach [v:said], “Your problem [v:is] you[v:’re not] committed.”', ko: '예를 들어 엘레나는 자신의 코치가 “네 문제는 열심히 하지 않는다는 거야.”라고 말했을 때 이렇게 했다(공격적 피드백을 학습 경험으로 바꾸었다).' },
        { en: 'She [v:asked] calmly, “[v:Can] you [v:explain] more?” / The coach then [v:said], “You [v:show up] to practice without your uniform!”', ko: '그녀는 차분하게 질문했다. “좀 더 설명해 주실 수 있으신지요?” 감독은 그때 말했다. “유니폼을 안 입고 연습에 나왔잖니!”' },
        { en: 'Elena [v:replied], “Oh, I [v:see]! I[v:’m] glad I [v:asked]. I[v:’ll make] sure [ti:to bring] my uniform from tomorrow.”', ko: '엘레나는 대답했다. “아, 알겠습니다! 여쭤보길 잘한 것 같아요. 내일부터는 유니폼을 꼭 가져오겠습니다.”' },
        { en: 'By [ger:embracing] critical feedback, / Elena [v:improved] both her skills and her relationship with the coach.', ko: '비판적 피드백을 수용함으로써 엘레나는 자신의 실력과 코치와의 관계 모두를 개선했다.' },
        { en: 'Always [v:remember] / that sometimes a gift [v:comes] in ugly wrapping.', ko: '때로는 선물이 못생긴 포장지에 싸여서 온다는 것을 항상 명심해라.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '② negative feedback offers valuable learning opportunities', t: [
          '공격적인 피드백을 받을 때 방어적으로 피하지 말고 이를 학습 기회로 삼으라는 내용의 글이다.',
          '밑줄 친 부분의 ugly wrapping(못생긴 포장지)은 공격적인 피드백을, a gift(선물)는 학습 기회를 의미함을 알 수 있다.',
          '따라서 밑줄 친 부분이 의미하는 것은 ②이다.'] }] }] }
  ]
};
