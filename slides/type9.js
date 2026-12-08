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
        { ko: '한 심리학 교수가 학생들에게 스트레스 관리 원칙을 가르치면서 물 한 잔을 들어 올리고 물었다. “내가 들고 있는 이 물잔은 얼마나 무거울까요?” 학생들은 여러 가지 답을 외쳤다.' },
        { ko: '교수가 대답했다. “이 잔의 절대적인 무게는 중요하지 않아요. 그것은 내가 이것을 얼마나 오래 드느냐에 달려 있어요. 1분 동안 들면 꽤 가볍죠. 하지만 하루 종일 들고 있으면 팔에 심한 통증이 생겨서 잔을 바닥에 떨어뜨릴 수밖에 없을 거예요. 어느 경우든 잔의 무게는 같지만, 오래 들수록 더 무겁게 느껴지죠.”' },
        { ko: '학생들이 동의하며 고개를 끄덕이자, 그녀는 말을 이었다. “여러분 삶의 스트레스는 이 물잔과 같아요. 어제의 스트레스 무게가 아직도 느껴진다면, 그것은 이제 잔을 내려놓을 때라는 강력한 신호예요.”' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③ let go of the stress in your mind', t: [
          '<b>1</b>　밑줄 친 어구가 있는 문장은 ‘어제의 스트레스 무게가 여전히 느껴진다면, 그것은 물잔을 내려놓을 때라는 강력한 신호다’라는 내용이다. 앞뒤 내용에서 밑줄 친 부분의 의미를 유추할 수 있는 부연 설명을 확인한다.',
          '<b>2</b>　앞 문장에 결정적인 정답 단서가 있다! ‘스트레스가 이 물잔과 같다’는 것에서 ‘물잔을 내려놓는 것’이 ‘스트레스를 내려놓는 것’임을 유추할 수 있다.',
          '<b>3</b>　글을 앞에서부터 읽으면서 글의 주제를 파악하고, 유추한 함축적 의미가 맞는지 다시 확인한다.',
          '<b>4</b>　스트레스를 물잔에 비유해 스트레스 관리 원칙을 알려주는 내용이다. 따라서 밑줄 친 부분은 ‘마음속에 있는 스트레스를 버리는 것’을 함축한다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 밑줄 친 어구가 있는 문장을 이해한다.<br><b>2</b> 앞뒤 내용에서 의미를 유추할 수 있는 단서를 찾는다.<br><b>3</b> 앞에서부터 글을 읽으며 주제를 파악하고, 밑줄 친 어구의 의미를 재확인한다.' }] },

    /* p.102 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '밑줄 친 are in the same boat가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'When you are feeling depressed or down, it’s common to think that everyone else is happier than you are. However, this belief is not based on reality. {mark:Nobody can avoid pain all the time.} Although most people agree that happiness doesn’t last forever, it’s harder to accept that {mark:everyone also experiences pain}. Think about it: When you are upset, it feels like you are the only one feeling that bad, or feeling bad that often. Yet, as a psychologist who helps many different people, from trauma survivors to those with smaller problems, I know that all human beings, to some extent, <u>are in the same boat</u>.' }], plain: true },
        { opts: ['share a common interests and beliefs', 'travel together on vacations and trips', 'participate in the same sports and activities', 'go through difficult emotions and situations', 'live in the same neighborhood and community'], answer: 3, col: true }],
      side: [{ h: 'Q1', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 공감 능력<br>② 행복의 조건<br>③ 심리적 고통<br>${A('정답 ③')}` }, { words: WORDS.p1 }],
      trans: [
        { en: 'When you [v:are feeling] depressed or down, / it[v:’s] common [ti:to think] / that everyone else [v:is] happier than you are.', ko: '우울하거나 기분이 가라앉을 때, 다른 모든 사람이 나보다 행복하다고 생각하는 것은 흔한 일이다.' },
        { en: 'However, / this belief [v:is not based] on reality. / Nobody [v:can avoid] pain all the time.', ko: '하지만 이 믿음은 현실에 근거한 것이 아니다. 누구도 항상 고통을 피할 수는 없다.' },
        { en: 'Although most people [v:agree] / that happiness [v:doesn’t last] forever, / it[v:’s] harder [ti:to accept] / that everyone also [v:experiences] pain.', ko: '대부분의 사람들은 행복이 영원히 지속되지 않는다는 데 동의하지만, 모든 사람이 고통도 겪는다는 것은 받아들이기 더 어렵다.' },
        { en: '[v:Think] about it: / When you [v:are] upset, / it [v:feels] like you [v:are] the only one (([pt:feeling] that bad, or [pt:feeling] bad that often)).', ko: '생각해 보라. 속상할 때는 그렇게 기분이 나쁘거나 그렇게 자주 기분이 나쁜 사람이 나 하나뿐인 것 같다.' },
        { en: 'Yet, as a psychologist ((who [v:helps] many different people, from trauma survivors to those with smaller problems)), / I [v:know] / that all human beings, to some extent, [v:are] in the same boat.', ko: '하지만 트라우마 생존자부터 작은 문제를 가진 사람까지 여러 사람을 돕는 심리학자로서, 나는 모든 인간이 어느 정도는 같은 처지에 있다는 것을 안다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '④ go through difficult emotions and situations', t: [
        '우울할 때는 다른 사람들이 모두 나보다 행복하다고 생각하기 쉽지만, 그 믿음은 현실이 아니라고 한다. 글의 소재는 누구나 겪는 심리적 고통이다(Q1).',
        `${E('Nobody can avoid pain all the time.')}, ${E('everyone also experiences pain')}에서 누구도 고통을 피할 수 없고 모든 사람이 고통을 겪는다고 말한다.`,
        '따라서 모든 인간이 are in the same boat(같은 배를 타고 있다)라는 것은 누구나 ④ ‘힘든 감정과 상황을 겪는다’는 뜻이다.',
        '①③⑤ 같은 관심사, 같은 활동, 같은 동네는 고통을 겪는다는 내용과 관련이 없다. ② boat에서 떠올린 여행은 사전적 의미에 가까운 오답이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '밑줄 친 eat crow while it’s young and tender가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'Recently, I was invited to speak at an event for an organization. While I was delivering my talk, I sensed that something was off with the audience’s response, but I couldn’t quite figure out what it was. It wasn’t until I had finished that I realized that I had given essentially the same talk that I had given before. {mark:Without delay, I approached the host and apologized sincerely.} The host was very gracious, and I offered to come back the following year at no cost, to which he agreed. He even invited me for three years straight. We all make mistakes, and it’s natural to want to hide or be reluctant to admit them, but {mark:delaying our apology can actually make things worse}. As the saying goes, <u>eat crow while it’s young and tender</u>.' }], fn: '*crow 까마귀', plain: true },
        { opts: ['make it a habit to eat healthy food every day', 'see your mistakes from a different point of view', 'request an apology for the other person’s wrongdoing', 'apologize by focusing only on what you did wrong', 'admit your mistake and apologize immediately'], answer: 4, col: true }],
      side: [{ h: 'Q2', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('We all make mistakes, and it’s natural to want to hide or be reluctant to admit them, but delaying our apology can actually make things worse.') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Recently, / I [v:was invited] [ti:to speak] at an event for an organization.', ko: '최근에 나는 한 기관의 행사에서 강연해 달라는 초대를 받았다.' },
        { en: 'While I [v:was delivering] my talk, / I [v:sensed] / that something [v:was] off with the audience’s response, / but I [v:couldn’t] quite [v:figure out] what it [v:was].', ko: '강연을 하는 동안 나는 청중의 반응이 뭔가 이상하다고 느꼈지만, 그게 무엇인지 정확히 알 수 없었다.' },
        { en: 'It [v:wasn’t] until I [v:had finished] / that I [v:realized] / that I [v:had given] essentially the same talk ((that I [v:had given] before)).', ko: '강연을 마치고 나서야 나는 전에 했던 것과 본질적으로 같은 강연을 했다는 것을 깨달았다.' },
        { en: 'Without delay, / I [v:approached] the host and [v:apologized] sincerely.', ko: '나는 지체 없이 주최자에게 다가가 진심으로 사과했다.' },
        { en: 'The host [v:was] very gracious, / and I [v:offered] [ti:to come] back the following year at no cost, / to which he [v:agreed]. / He even [v:invited] me for three years straight.', ko: '주최자는 매우 너그러웠고, 나는 다음 해에 무료로 다시 오겠다고 제안했으며 그는 동의했다. 그는 심지어 3년 연속 나를 초대했다.' },
        { en: 'We all [v:make] mistakes, / and it[v:’s] natural [ti:to want] [ti:to hide] or [ti:be] reluctant [ti:to admit] them, / but [ger:delaying] our apology [v:can] actually [v:make] things worse.', ko: '우리는 모두 실수를 하고, 그것을 숨기고 싶거나 인정하기를 꺼리는 것은 자연스럽지만, 사과를 미루는 것은 실제로 상황을 더 나쁘게 만들 수 있다.' },
        { en: 'As the saying [v:goes], / [v:eat] crow / while it[v:’s] young and tender.', ko: '속담처럼, 까마귀가 어리고 연할 때 먹어라.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '⑤ admit your mistake and apologize immediately', t: [
        '글쓴이는 강연에서 전과 같은 내용을 말하는 실수를 했고, 지체 없이(Without delay) 주최자에게 진심으로 사과해서 오히려 3년 연속 초대를 받았다.',
        `${E('We all make mistakes, ~ but delaying our apology can actually make things worse.')}가 주제문이다(Q2). 실수를 숨기고 싶어도 사과를 미루면 상황이 더 나빠진다는 내용이다.`,
        'eat crow는 ‘잘못을 인정하다’라는 뜻의 표현이고, while it’s young and tender(어리고 연할 때)는 늦기 전에, 즉 바로 하라는 뜻이다. 따라서 ⑤ ‘실수를 인정하고 즉시 사과하라’가 알맞다.',
        '① 건강한 음식은 eat에서 떠올린 오답이다. ③ 다른 사람에게 사과를 요구하는 내용이 아니다. ②④ 관점을 바꾸거나 잘못한 점에만 집중하는 것은 글에 나오지 않는다.'] }] }] },

    /* p.103 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '밑줄 친 identifying your marbles and sand가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'Learning to manage your time can help you take control and promote overall satisfaction. Consider the metaphor of filling a jar with marbles and sand. You might put the marbles in first; the sand fills the spaces in between. This metaphor for planning your day helps maximize your time. {mark:Marbles are the important parts of your day}: appointments, projects, important tasks, including movement and sleep. {mark:The sand represents everything else}: checking emails, returning calls, and handling non-urgent matters. By <u>identifying your marbles and sand</u> and planning accordingly, you ensure you won’t get stuck in the sand, allowing you to effectively allocate your time and energy.' }], plain: true },
        { opts: ['finding a balance between work and leisure', 'deciding which activities are most interesting', 'sorting tasks by the time they take to complete', 'scheduling tasks based on their level of difficulty', 'distinguishing the essential tasks from minor ones'], answer: 4, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 성취도를 높이는 법<br>② 구슬과 모래<br>③ 시간 관리 방법<br>${A('정답 ③')}` }, { words: WORDS.p3 }],
      trans: [
        { en: '[ger:Learning] [ti:to manage] your time [v:can help] you take control and promote overall satisfaction.', ko: '시간 관리하는 법을 배우는 것은 스스로 통제하고 전반적인 만족감을 높이는 데 도움이 될 수 있다.' },
        { en: '[v:Consider] the metaphor of [ger:filling] a jar with marbles and sand.', ko: '병을 구슬과 모래로 채우는 비유를 생각해 보라.' },
        { en: 'You [v:might put] the marbles in first; / the sand [v:fills] the spaces in between.', ko: '구슬을 먼저 넣으면, 모래가 그 사이사이의 공간을 채운다.' },
        { en: 'This metaphor ((for [ger:planning] your day)) [v:helps] maximize your time.', ko: '하루를 계획하는 이 비유는 시간을 최대한 활용하는 데 도움이 된다.' },
        { en: 'Marbles [v:are] the important parts of your day: / appointments, projects, important tasks, including movement and sleep.', ko: '구슬은 하루의 중요한 부분으로, 약속, 프로젝트, 그리고 운동과 수면을 포함한 중요한 일들이다.' },
        { en: 'The sand [v:represents] everything else: / [ger:checking] emails, [ger:returning] calls, and [ger:handling] non-urgent matters.', ko: '모래는 그 밖의 모든 것, 즉 이메일 확인, 회신 전화, 급하지 않은 일 처리를 나타낸다.' },
        { en: 'By [ger:identifying] your marbles and sand and [ger:planning] accordingly, / you [v:ensure] / you [v:won’t get] stuck in the sand, / [pt:allowing] you [ti:to] effectively [ti:allocate] your time and energy.', ko: '자신의 구슬과 모래를 구별하고 그에 따라 계획하면, 모래에 갇히지 않게 되어 시간과 에너지를 효과적으로 배분할 수 있다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤ distinguishing the essential tasks from minor ones', t: [
        '시간 관리(Q3)를 병에 구슬과 모래를 채우는 것에 비유한 글이다.',
        `${E('Marbles are the important parts of your day')}, ${E('The sand represents everything else')}에서 구슬은 하루의 중요한 일, 모래는 급하지 않은 나머지 일을 뜻한다.`,
        '따라서 ‘자신의 구슬과 모래를 확인하는 것’은 ⑤ ‘중요한 일과 사소한 일을 구별하는 것’이다.',
        '① 일과 여가의 균형은 나오지 않는다. ③ 걸리는 시간, ④ 난이도가 아니라 중요도로 일을 나눈다. ② 가장 재미있는 활동을 고르는 것도 아니다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '밑줄 친 a gift comes in ugly wrapping이 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'When someone gives us feedback that feels like an attack, it’s natural to feel defensive. However, reacting that way can keep us from opportunities for learning. Instead, {mark:we can turn the feedback into a learning experience}. For example, Elena did this when her coach said, “Your problem is you’re not committed.” She asked calmly, “Can you explain more?” The coach then said, “You show up to practice without your uniform!” Elena replied, “Oh, I see! I’m glad I asked. I’ll make sure to bring my uniform from tomorrow.” {mark:By embracing critical feedback, Elena improved both her skills and her relationship with the coach.} Always remember that sometimes <u>a gift comes in ugly wrapping</u>.' }], plain: true },
        { opts: ['good relationships grow when people exchange the gift', 'negative feedback offers valuable learning opportunities', 'specific feedback is delivered negatively in a conversation', 'the relationship requires effort from both parties involved', 'negative feedback often ends a conversation with criticism'], answer: 1, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 인간관계 개선법<br>② 피드백을 통한 학습<br>③ 피드백을 잘하는 방법<br>${A('정답 ②')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'When someone [v:gives] us feedback ((that [v:feels] like an attack)), / it[v:’s] natural [ti:to feel] defensive.', ko: '누군가 공격처럼 느껴지는 피드백을 주면, 방어적인 기분이 드는 것은 자연스럽다.' },
        { en: 'However, / [ger:reacting] that way [v:can keep] us from opportunities for learning.', ko: '하지만 그렇게 반응하면 배울 기회를 놓칠 수 있다.' },
        { en: 'Instead, / we [v:can turn] the feedback into a learning experience.', ko: '대신, 우리는 그 피드백을 배움의 경험으로 바꿀 수 있다.' },
        { en: 'For example, / Elena [v:did] this / when her coach [v:said], “Your problem [v:is] you[v:’re not] committed.”', ko: '예를 들어, Elena는 코치가 “네 문제는 열심히 하지 않는다는 거야.”라고 말했을 때 그렇게 했다.' },
        { en: 'She [v:asked] calmly, “[v:Can] you [v:explain] more?” / The coach then [v:said], “You [v:show up] to practice without your uniform!”', ko: '그녀는 침착하게 “더 설명해 주실 수 있나요?”라고 물었다. 그러자 코치가 “너는 유니폼도 없이 연습에 오잖아!”라고 말했다.' },
        { en: 'Elena [v:replied], “Oh, I [v:see]! I[v:’m] glad I [v:asked]. I[v:’ll make] sure [ti:to bring] my uniform from tomorrow.”', ko: 'Elena는 “아, 알겠어요! 여쭤보길 잘했네요. 내일부터 꼭 유니폼을 가져올게요.”라고 대답했다.' },
        { en: 'By [ger:embracing] critical feedback, / Elena [v:improved] both her skills and her relationship with the coach.', ko: '비판적인 피드백을 받아들임으로써, Elena는 실력과 코치와의 관계를 모두 개선했다.' },
        { en: 'Always [v:remember] / that sometimes a gift [v:comes] in ugly wrapping.', ko: '때로는 선물이 못생긴 포장지에 싸여 온다는 것을 늘 기억하라.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '② negative feedback offers valuable learning opportunities', t: [
        '공격처럼 느껴지는 피드백에 방어적으로 반응하지 말고, 그 피드백을 배움의 경험으로 바꾸라는 글이다(Q4).',
        `Elena는 코치의 날카로운 말에 침착하게 더 설명해 달라고 물었고, ${E('By embracing critical feedback, Elena improved both her skills and her relationship with the coach.')}라며 좋은 결과를 얻었다.`,
        '따라서 a gift(선물)는 배울 기회, ugly wrapping(못생긴 포장지)은 기분 나쁘게 들리는 비판적인 피드백을 뜻한다. ② ‘부정적인 피드백이 귀중한 배움의 기회를 준다’가 알맞다.',
        '① gift를 그대로 쓴 오답이다. ④ 관계는 Elena의 사례에서 덤으로 좋아진 것일 뿐이다. ③⑤ 피드백이 전달되는 방식이나 대화를 끝내는 것에 관한 글이 아니다.'] }] }] }
  ]
};
