/* 미리 수능 영어 기초 독해 · Chapter 4 유형 06 글의 순서 배열 (p.86~89)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   given 은 주어진 글 상자, (A)(B)(C) 는 pas 의 문단 (p: true)
   지문의 {mark:} 는 정답 확인 때 형광펜 (순서를 정하는 단서), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  check: [['cycle', '순환; 주기; 자전거'], ['motion', '운동, 움직임'], ['blossom', '(나무의) 꽃'], ['in tune with', '~에 맞추어, ~와 조화되어'], ['daylight', '햇빛'], ['pace', '(움직임의) 속도'],
          ['elderly', '연세가 많은; 연세 드신 분들']],
  taste: [['try to-v', 'v하려고 노력하다'], ['influence', '영향을 주다; 영향(력)'], ['mood', '기분'], ['atmosphere', '분위기; (지구의) 대기'], ['relaxed', '편안한; 느긋한, 여유 있는'],
          ['romantic', '낭만적인, 로맨틱한'], ['willing to-v', '기꺼이 v하는'], ['apology', '사과'], ['anniversary', '기념일'], ['rescue', '구하다, 구조하다'], ['candlelit', '촛불을 밝힌'],
          ['background music', '배경 음악'], ['be aware of', '~을 알다'], ['outstanding', '뛰어난']],
  p1: [['invent', '발명하다'], ['cancer', '암'], ['sensor', '감지기, 센서'], ['testing method', '검사법'], ['come up with', '고안하다'], ['device', '장치[기구]'], ['<i>cf.</i> devise', '고안[창안]하다'],
       ['vast', '방대한'], ['medical', '의학[의료]의'], ['journal', '학술지, 저널'], ['cost', '비용이 들다; 비용'], ['cent', '센트 ((화폐 단위))'], ['complete', '끝마치다, 완료하다'], ['accurate', '정확한']],
  p2: [['fall asleep', '잠들다'], ['avoid', '피하다'], ['amount', '양'], ['high-protein', '고단백의'], ['hormone', '호르몬'], ['insomnia', '불면증'], ['digest', '소화시키다[소화하다]'],
       ['<i>cf.</i> digestion', '소화'], ['completely', '완전히'], ['certain', '어떤; 확실한'], ['negatively', '부정적으로'], ['keep A awake', 'A가 잠을 못 자게 하다'], ['allergy', '알레르기'],
       ['upset one’s stomach', '배탈이 나게 하다'], ['pause', '정지, 멈춤; 멈추다']],
  p3: [['emerald', '에메랄드'], ['if so', '만일 그렇다면'], ['correct', '교정하다; 맞는'], ['vision', '시력; 시야'], ['trend', '경향, 추세'], ['printing press', '인쇄기'], ['in order to-v', 'v하기 위해서'],
       ['for some time', '한동안; 꽤 된'], ['afterward', '그 후에'], ['the rich', '부자들'], ['symbol', '상징; 기호'], ['wealth', '부; 재산'], ['reading glasses', '독서용 안경'],
       ['reading material', '읽을거리'], ['widespread', '널리 퍼진, 광범위한']],
  p4: [['light bulb', '백열전구'], ['invention', '발명품'], ['<i>cf.</i> inventor', '발명가'], ['electric', '전기의; 전기를 이용하는'], ['decade', '십 년'], ['long-lasting', '오래 지속되는'],
       ['major', '주요한, 중대한'], ['record player', '전축'], ['reproduce', '재생하다; 복사[복제]하다'], ['record', '녹음하다; 기록하다'], ['original', '원래[본래]의']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const ORDERS = ['(A) - (C) - (B)', '(B) - (A) - (C)', '(B) - (C) - (A)', '(C) - (A) - (B)', '(C) - (B) - (A)'];

const UNIT = {
  id: 'type6',
  look: 'v2 bookpage',
  title: 'Chapter 4 유형 06 글의 순서 배열',
  slides: [
    { type: 'cover', chapter: 'Chapter 4 · 흐름 파악하기', title: ['유형 06', '{t:글의 순서 배열}'],
      book: '미리 수능 영어 기초 독해 · p.86~89' },

    /* p.86 */
    { type: 'page', sec: ['06', '글의 순서 배열'],
      blocks: [
        { list: ['주어진 글 뒤에 이어질 문장들을 순서에 맞게 배열하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['주어진 글 다음에 이어질 글의 순서로 가장 적절한 것을 고르시오.'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '가장 먼저, <b>주어진 글</b>을 읽으면서 글의 소재를 파악하고, 뒤에 어떤 내용이 이어질지 예상해봐.<br>그다음에는 나머지 글을 읽으면서 <b>연결어</b>를 통해 앞뒤 논리 관계를 파악해야 해.'],
          ['g', 'Chapter 2에서 배운 거 말씀하시는 거죠? 예시, 비교, 대조 등이요.(p.40~44)<br>그리고 문장 삽입 유형과 마찬가지로 <b>정관사 the</b>와 <b>대명사</b>도 중요한 단서가 될 테고요.'],
          ['t', '그래, 맞아. 그리고 연결어와 관사, 대명사 등 다른 단서를 다 봤는데도 정확한 순서가 헷갈린다면, 그때는 글의 <b>논리 관계</b>를 보고 어떤 내용이 먼저 와야 하는지 판단하면 돼.']] }] },

    { type: 'page',
      blocks: [
        { check: '다음 글에서 밑줄 친 This가 가리키는 것을 가장 잘 나타낸 것을 고르시오.' },
        { pas: [{ en: 'Nature follows the cycle of day and night caused by the Earth’s motion. Birds sing, and blossoms open and close in tune with this twenty-four-hour cycle. Daylight also sets the pace for the activity of our mind. {mark:Without regular intervals of dark and light, the mind can lose its way.} <u>This</u> is especially true with elderly people.' }], src: '모의 응용', fn: '*interval (둘 사이의) 간격', plain: true },
        { opts: ['정신이 방향을 잃는 것', '낮과 밤의 변화가 불규칙해지는 것'], answer: 0, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '① 정신이 방향을 잃는 것', t: [
          `This는 바로 앞 문장 ${E('Without regular intervals of dark and light, the mind can lose its way.')}의 내용을 가리킨다. 어둠과 빛이 규칙적으로 바뀌지 않으면 정신이 방향을 잃을 수 있는데, 이것이 연세 드신 분들에게 특히 그렇다는 뜻이다.`,
          '② 낮과 밤의 변화가 불규칙해지는 것은 정신이 방향을 잃게 되는 조건이다. 연세 드신 분들에게 특히 그렇다고 한 것은 그 결과인 정신이 방향을 잃는 일이다.',
          '이처럼 this, that, these 같은 지시어는 앞 내용을 가리키므로, 글의 순서를 정할 때 지시어가 가리키는 내용이 앞에 있는지 확인한다.'] }] }] },

    /* p.87 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { given: 'There are many situations where other people try to influence our mood by changing the atmosphere of the environment.' },
        { pas: [{ en: '(A) The low-level light of the candle puts her in a relaxed spirit. {mark:And finally,} romantic music does the rest to make the wife willing to accept the husband’s apology for the mistake.' },
                { en: '(B) {mark:For example,} let us imagine that a man forgot his wedding anniversary. The man tries to rescue the situation by preparing a self-cooked, candlelit dinner for his wife with romantic background music.', p: true },
                { en: '(C) Whether or not he is aware of it, a candlelit dinner is a fantastic way to influence a person’s mood. {mark:When the man’s wife enters the room,} she is surprised by the delicious smell of the outstanding dinner he has prepared.', p: true }], src: '모의 응용', plain: true },
        { opts: ORDERS, answer: 2 }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '다른 사람들이 주변 환경의 분위기를 바꿔서 우리의 기분에 영향을 주려고 하는 상황이 많다.' },
        { ko: '(B) 예를 들어, 한 남자가 결혼기념일을 잊어버렸다고 상상해 보자. 그 남자는 낭만적인 배경 음악과 함께 아내를 위해 직접 요리한 촛불 저녁 식사를 준비해서 상황을 수습하려고 한다. (C) 그가 알든 모르든, 촛불 저녁 식사는 사람의 기분에 영향을 주는 멋진 방법이다. 남자의 아내가 방에 들어오면, 그녀는 그가 준비한 훌륭한 저녁 식사의 맛있는 냄새에 놀란다.' },
        { ko: '(A) 촛불의 은은한 빛은 그녀를 편안한 기분이 들게 한다. 그리고 마지막으로, 낭만적인 음악이 나머지 역할을 해서 아내가 남편의 실수에 대한 사과를 기꺼이 받아들이게 만든다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③ (B) - (C) - (A)', t: [
          '<b>1</b>　주어진 글을 읽고 글의 소재를 파악한다. 분위기를 전환하여 사람들의 기분에 영향을 주는 것에 관한 글이며, 주어진 글 다음에는 구체적인 사례가 나올 것으로 예상된다.',
          '<b>2</b>　(B)가 For example로 시작하는 것이 보인다. 주어진 글에 대한 사례인지 확인해보니 맞는 것 같다. 결혼기념일을 잊어버린 한 남자가 이를 만회하고자 아내를 위해 저녁을 준비하는 내용이다.',
          '<b>3</b>　이제 (A)와 (C) 중 어느 글이 먼저인지 판단해야 할 차례이다. (C)에서는 아내가 방에 들어온다는 내용이 나오고, (A)에서는 아내가 남자의 사과를 받아들이는 내용이 나온다. 따라서 (C)가 먼저임을 알 수 있다.',
          '<b>4</b>　글을 순서대로 나열해보면 (B) - (C) - (A)가 된다. 나열한 순서대로 글을 읽어보니 흐름이 자연스럽다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>주어진 글</b> 글의 소재를 파악하고 이어질 내용 예상<br><b>(A)</b> 정관사 the, 대명사 등을 단서로 글의 전후 관계 파악<br><b>(B)</b> 연결어 확인: For example' }] },

    /* p.88 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { given: 'Jack Andraka invented a super-fast and super-cheap way to find cancer. His amazing sensor is 168 times faster and 26,000 times less expensive than other testing methods.' },
        { pas: [{ en: '(A) {mark:So how did a high-school student} come up with a device that has changed the way we will test for diseases in the future? The answer is something that most of us use every day: the Internet.' },
                { en: '(B) {mark:But perhaps even more amazing} is the fact that Andraka is not a doctor or a professor at a top university. Jack Andraka is only 16 years old.', p: true },
                { en: '(C) {mark:By studying the Internet’s} vast collection of medical websites and online science journals, Andraka was able to devise a method that would cost only three cents a test, take just five minutes to complete, and be over 90% accurate.', p: true }], plain: true },
        { opts: ORDERS, answer: 1 }],
      side: [{ h: 'Q1', title: '이 글의 내용을 다음과 같이 요약할 때, 빈칸에 적절한 단어를 본문에서 찾아 쓰시오.', t: `By using the ( ${A('Internet')} ), a high-school student created a better way to find cancer.` }, { words: WORDS.p1 }],
      trans: [
        { en: 'Jack Andraka [v:invented] a super-fast and super-cheap way [ti:to find] cancer.', ko: 'Jack Andraka는 암을 찾아내는 아주 빠르고 아주 저렴한 방법을 발명했다.' },
        { en: 'His amazing sensor [v:is] 168 times faster and 26,000 times less expensive / than other testing methods.', ko: '그의 놀라운 감지기는 다른 검사법보다 168배 더 빠르고 26,000배 더 저렴하다.' },
        { lb: '(A)', en: 'So how [v:did] a high-school student [v:come up with] a device ((that [v:has changed] the way ((we [v:will test] for diseases in the future)))) ?', ko: '그렇다면 고등학생이 어떻게 앞으로 우리가 질병을 검사할 방식을 바꾼 장치를 고안했을까?' },
        { lb: '', en: 'The answer [v:is] something ((that most of us [v:use] every day)): the Internet.', ko: '그 답은 우리 대부분이 매일 쓰는 것, 바로 인터넷이다.' },
        { lb: '(B)', en: 'But perhaps even more amazing [v:is] the fact / that Andraka [v:is not] a doctor or a professor at a top university. / Jack Andraka [v:is] only 16 years old.', ko: '하지만 아마 더 놀라운 것은 Andraka가 의사나 일류 대학의 교수가 아니라는 사실이다. Jack Andraka는 겨우 16살이다.' },
        { lb: '(C)', en: 'By [ger:studying] the Internet’s vast collection of medical websites and online science journals, / Andraka [v:was] able [ti:to devise] a method ((that [v:would cost] only three cents a test, [v:take] just five minutes [ti:to complete], and [v:be] over 90% accurate)).', ko: '인터넷의 방대한 의료 웹사이트와 온라인 과학 학술지를 공부해서, Andraka는 검사 한 번에 3센트밖에 들지 않고, 끝내는 데 5분이면 되며, 90% 이상 정확한 방법을 고안할 수 있었다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '② (B) - (A) - (C)', t: [
        '주어진 글은 Jack Andraka가 암을 찾는 아주 빠르고 저렴한 방법을 발명했다는 내용이다.',
        '(B)의 But perhaps even more amazing(하지만 아마 더 놀라운 것은)은 앞에 놀라운 내용이 있어야 쓸 수 있다. 주어진 글의 놀라운 감지기 이야기 뒤에 오고, Andraka가 겨우 16살이라고 알려준다.',
        '(A)의 a high-school student는 (B)에서 말한 16살 Andraka를 가리킨다. 고등학생이 어떻게 장치를 고안했는지 묻고, 답은 인터넷이라고 한다.',
        '(C)는 By studying the Internet’s ~로 인터넷을 어떻게 썼는지 구체적으로 설명하므로 (A) 뒤에 온다. 요약문의 빈칸에는 Internet이 들어간다(Q1).'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { given: 'If you have difficulty falling asleep at night, one thing to remember is what to avoid eating.' },
        { pas: [{ en: '(A) What is good, {mark:however,} is to eat a small amount of high-protein food several hours before bedtime, such as a small plate of crackers and peanut butter. This helps to produce melatonin, a hormone that controls sleep.' },
                { en: '(B) If you have caffeine in the afternoon, it may {mark:also} cause insomnia (difficulty falling asleep) because it takes a long time to be digested completely.', p: true },
                { en: '(C) {mark:Certain things} can negatively affect your digestion and keep you awake. Allergies to foods can upset your stomach, and being too full can cause pauses in breathing during sleep.', p: true }], fn: '*caffeine 카페인', plain: true },
        { opts: ORDERS, answer: 4 }],
      side: [{ h: 'Q2', title: '이 글에 쓰인 전개방식이 아닌 것을 고르시오.', t: `① 예시　② 대조　③ 요약<br>${A('정답 ③')}` }, { words: WORDS.p2 }],
      trans: [
        { en: 'If you [v:have] difficulty [ger:falling] asleep at night, / one thing ((to remember)) [v:is] what [ti:to avoid] eating.', ko: '밤에 잠드는 데 어려움이 있다면, 기억해야 할 한 가지는 무엇을 먹지 말아야 하는지이다.' },
        { lb: '(A)', en: 'What [v:is] good, however, / [v:is] [ti:to eat] a small amount of high-protein food several hours before bedtime, / such as a small plate of crackers and peanut butter.', ko: '하지만 좋은 것은 잠자리에 들기 몇 시간 전에 크래커와 땅콩버터 한 접시처럼 고단백 음식을 조금 먹는 것이다.' },
        { lb: '', en: 'This [v:helps] [ti:to produce] melatonin, / a hormone ((that [v:controls] sleep)).', ko: '이것은 잠을 조절하는 호르몬인 멜라토닌을 만드는 데 도움이 된다.' },
        { lb: '(B)', en: 'If you [v:have] caffeine in the afternoon, / it [v:may] also [v:cause] insomnia (difficulty falling asleep) / because it [v:takes] a long time [ti:to be digested] completely.', ko: '오후에 카페인을 먹으면, 완전히 소화되는 데 시간이 오래 걸리기 때문에 그것 또한 불면증(잠드는 데 어려움)을 일으킬 수 있다.' },
        { lb: '(C)', en: 'Certain things [v:can] negatively [v:affect] your digestion / and [v:keep] you awake.', ko: '어떤 것들은 소화에 나쁜 영향을 주고 잠을 못 자게 할 수 있다.' },
        { lb: '', en: 'Allergies to foods [v:can upset] your stomach, / and [ger:being] too full [v:can cause] pauses in breathing during sleep.', ko: '음식 알레르기는 배탈이 나게 할 수 있고, 너무 배부른 것은 자는 동안 호흡이 멈추게 할 수 있다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '⑤ (C) - (B) - (A)', t: [
        '주어진 글은 밤에 잠들기 어렵다면 무엇을 먹지 말아야 하는지 기억하라는 내용이다. 뒤에는 피해야 할 음식 이야기가 이어질 것으로 예상된다.',
        '(C)의 Certain things(어떤 것들)가 소화에 나쁜 영향을 주고 잠을 못 자게 한다며, 음식 알레르기와 너무 배부른 것을 예로 든다. 주어진 글 바로 뒤에 온다.',
        '(B)는 카페인 ‘또한(also)’ 불면증을 일으킬 수 있다고 하므로, 잠을 방해하는 다른 것들을 말한 (C) 뒤에 온다.',
        '(A)는 however로 시작해 반대로 잠에 좋은 음식을 말하므로 맨 마지막에 온다. 이 글에는 크래커와 땅콩버터 같은 예시와, 피할 음식과 좋은 음식의 대조는 쓰였지만 요약은 쓰이지 않았다(Q2).'] }] }] },

    /* p.89 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { given: 'It is said that the emperor Nero viewed the gladiatorial games through an emerald. If so, then Nero was the first to use a lens to correct vision.' },
        { pas: [{ en: '(A) {mark:This trend changed} when Gutenberg invented the printing press in the middle of the 15th century. Many more people started to use eyeglasses.' },
                { en: '(B) {mark:Later,} sometime between the years 1000 and 1250, people began to use glass in order to see better. For some time afterward glasses were used only by the rich and were symbols of wealth.', p: true },
                { en: '(C) {mark:The use of reading glasses grew} as reading material became more widespread. People everywhere began buying them, and they soon became a part of normal, everyday life.', p: true }], fn: '*gladiatorial game 검투 경기', plain: true },
        { opts: ORDERS, answer: 1 }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① symbols of wealth<br>② the value of emerald<br>③ the history of eyeglasses<br>${A('정답 ③')}` }, { words: WORDS.p3 }],
      trans: [
        { en: 'It [v:is said] / that the emperor Nero [v:viewed] the gladiatorial games through an emerald.', ko: '네로 황제는 에메랄드를 통해 검투 경기를 보았다고 한다.' },
        { en: 'If so, / then Nero [v:was] the first ((to use a lens [ti:to correct] vision)).', ko: '만일 그렇다면, 네로는 시력을 교정하기 위해 렌즈를 쓴 최초의 사람이었다.' },
        { lb: '(A)', en: 'This trend [v:changed] / when Gutenberg [v:invented] the printing press in the middle of the 15th century. / Many more people [v:started] [ti:to use] eyeglasses.', ko: '이 경향은 15세기 중반 구텐베르크가 인쇄기를 발명하면서 바뀌었다. 훨씬 더 많은 사람들이 안경을 쓰기 시작했다.' },
        { lb: '(B)', en: 'Later, / sometime between the years 1000 and 1250, / people [v:began] [ti:to use] glass / in order [ti:to see] better.', ko: '그 후, 1000년과 1250년 사이의 어느 때에, 사람들은 더 잘 보기 위해 유리를 쓰기 시작했다.' },
        { lb: '', en: 'For some time afterward / glasses [v:were used] only by the rich / and [v:were] symbols of wealth.', ko: '그 후 한동안 안경은 부자들만 썼고 부의 상징이었다.' },
        { lb: '(C)', en: 'The use of reading glasses [v:grew] / as reading material [v:became] more widespread.', ko: '읽을거리가 더 널리 퍼지면서 독서용 안경의 사용이 늘었다.' },
        { lb: '', en: 'People everywhere [v:began] [ger:buying] them, / and they soon [v:became] a part of normal, everyday life.', ko: '모든 곳의 사람들이 안경을 사기 시작했고, 안경은 곧 평범한 일상의 일부가 되었다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '② (B) - (A) - (C)', t: [
        '주어진 글은 네로 황제가 에메랄드를 렌즈처럼 써서 시력을 교정한 최초의 사람일 것이라는 내용이다. 이 글의 소재는 안경의 역사(the history of eyeglasses)이다(Q3).',
        '(B)는 Later(그 후)로 시작해 1000년~1250년 사이에 사람들이 유리를 쓰기 시작했고, 한동안 부자들만 안경을 썼다고 한다. 네로 이야기 다음 시기이다.',
        '(A)의 This trend(이 경향)는 (B)의 ‘부자들만 안경을 썼다’는 것을 가리킨다. 구텐베르크의 인쇄기 이후 그 경향이 바뀌어 더 많은 사람이 안경을 썼다.',
        '(C)는 읽을거리가 널리 퍼지면서 독서용 안경의 사용이 늘었다는 내용으로, 인쇄기 발명(A)의 결과이므로 마지막에 온다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { given: 'The light bulb is one of the most important inventions of the last 200 years. Many people believe that it was invented by Thomas Edison.' },
        { pas: [{ en: '(A) {mark:For example,} he did not invent the electric light bulb, which had been invented seven decades earlier. He just developed a long-lasting electric light bulb and started the first company that made and sold them.' },
                { en: '(B) {mark:The only major invention} that Edison did invent was the record player. It was the first device ever that could reproduce recorded sounds.', p: true },
                { en: '(C) {mark:However, Edison was not the inventor of many original things. Instead, he improved things so that they could be sold to the public.}', p: true }], plain: true },
        { opts: ORDERS, answer: 3 }],
      side: [{ h: 'Q4', title: '글의 주제문을 찾아 밑줄 그으시오. (2문장)', t: A('However, Edison was not the inventor of many original things. Instead, he improved things so that they could be sold to the public.') }, { words: WORDS.p4 }],
      trans: [
        { en: 'The light bulb [v:is] one of the most important inventions of the last 200 years.', ko: '백열전구는 지난 200년 동안의 가장 중요한 발명품 중 하나이다.' },
        { en: 'Many people [v:believe] / that it [v:was invented] by Thomas Edison.', ko: '많은 사람들은 그것을 토머스 에디슨이 발명했다고 믿는다.' },
        { lb: '(A)', en: 'For example, / he [v:did not invent] the electric light bulb, / which [v:had been invented] seven decades earlier.', ko: '예를 들어, 그는 전구를 발명하지 않았는데, 전구는 그보다 70년 전에 이미 발명되었다.' },
        { lb: '', en: 'He just [v:developed] a long-lasting electric light bulb / and [v:started] the first company ((that [v:made] and [v:sold] them)).', ko: '그는 오래가는 전구를 개발했고, 그것을 만들어 파는 최초의 회사를 세웠을 뿐이다.' },
        { lb: '(B)', en: 'The only major invention ((that Edison [v:did invent])) [v:was] the record player.', ko: '에디슨이 실제로 발명한 유일한 주요 발명품은 전축이었다.' },
        { lb: '', en: 'It [v:was] the first device ever ((that [v:could reproduce] recorded sounds)).', ko: '그것은 녹음된 소리를 재생할 수 있는 최초의 장치였다.' },
        { lb: '(C)', en: 'However, / Edison [v:was not] the inventor of many original things.', ko: '하지만 에디슨은 본래의 것을 많이 발명한 사람이 아니었다.' },
        { lb: '', en: 'Instead, / he [v:improved] things / so that they [v:could be sold] to the public.', ko: '대신, 그는 물건을 대중에게 팔 수 있도록 개선했다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④ (C) - (A) - (B)', t: [
        '주어진 글은 많은 사람들이 백열전구를 에디슨이 발명했다고 믿는다는 내용이다.',
        `(C)는 However로 그 믿음을 뒤집는다. ${E('However, Edison was not the inventor of many original things. Instead, he improved things so that they could be sold to the public.')}가 이 글의 주제문이다(Q4).`,
        '(A)는 For example로 시작해 에디슨이 전구를 발명하지 않고 개선만 했다는 예를 든다. (C)의 주장에 대한 예시이므로 (C) 뒤에 온다.',
        '(B)는 에디슨이 실제로 발명한 유일한 주요 발명품이 전축이었다고 덧붙이며 마무리한다.'] }] }] }
  ]
};
