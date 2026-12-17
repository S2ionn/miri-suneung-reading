/* 미리 수능 영어 기초 독해 · Chapter 5 유형 10 요약문 (p.104~108)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   요약문은 given 상자, BL(답, 너비) 는 빈칸 (정답 확인 때 답이 채워짐)
   {mark:} 는 정답 확인 때 형광펜 (빈칸의 단서), 정답·Q 답은 정답 및 해설(p.28~30) 기준 */
const WORDS = {
  check: [['boundary', '경계(선)'], ['course', '방향, (강의) 흐름'], ['flooding', '홍수, 범람'], ['shift', '이동하다'], ['state', '주(州); 국가, 나라'], ['[선택지]', ''],
          ['fixed', '고정된; 변치 않는'], ['changeable', '바뀔 수 있는, 가변성의']],
  taste: [['psychologist', '심리학자'], ['poet', '시인'], ['novelist', '소설가'], ['relational', '관계를 나타내는'], ['<i>cf.</i> relationship', '관계'], ['prove', '입증하다'], ['connection', '연관성'],
          ['author', '작가, 저자'], ['heavily', '많이; 무겁게'], ['mention', '언급하다'], ['role', '역할'], ['on average', '평균적으로'], ['frequency', '빈도'], ['[선택지]', ''], ['length', '길이'],
          ['<i>cf.</i> length of life', '수명'], ['quality', '질; 자질; 특징'], ['personality', '성격, 인격'], ['standard', '수준, 기준']],
  p1: [['noted', '유명한'], ['genius', '천재; 천재성'], ['teach oneself', '독학[자습]하다'], ['historical', '역사적인'], ['brilliant', '훌륭한, 멋진'], ['remarkable', '놀라운, 놀랄 만한'],
       ['truly', '진정으로; 정말로'], ['involve', '포함하다'], ['naturally', '물론, 자연스럽게'], ['require', '필요로 하다, 요구하다'], ['accomplished', '기량이 뛰어난, 재주가 많은'],
       ['seriously', '진지하게; 심각하게'], ['deeply', '깊이'], ['imitate', '모방하다'], ['composer', '작곡가'], ['greatness', '위대함'], ['achieve', '성취하다, 달성하다'], ['[선택지]', ''],
       ['potential', '잠재력'], ['background', '배경'], ['struggle', '분투']],
  p2: [['crowd', '군중; 집단'], ['behave', '행동하다'], ['<i>cf.</i> behavior', '행동'], ['explore', '분석하다; 탐험하다'], ['set up', '~을 마련하다; 설치하다'], ['fake', '가짜의'], ['audience', '시청자, 청중'],
       ['stranger', '낯선 사람'], ['<i>cf.</i> strangely', '이상하게'], ['unpleasant', '불쾌한'], ['progress', '진행하다'], ['increasingly', '점점 더'], ['option', '선택(지)'],
       ['result in', '(결과적으로) ~을 낳다[야기하다]'], ['victim', '희생자, 피해자'], ['property', '재산; 부동산'], ['destroy', '소실시키다; 파괴하다'], ['unnamed', '익명의'], ['identity', '정체성'],
       ['[선택지]', ''], ['individually', '개인적으로'], ['expose', '드러내다'], ['poorly', '좋지 못하게'], ['politely', '공손하게']],
  p3: [['find out', '알아내다'], ['fiction', '허구; 소설'], ['truth', '진실, 사실'], ['remains', '유적'], ['advanced', '선진의'], ['somewhere', '어딘가에서'], ['coast', '해안 (지방)'],
       ['differ', '상이하다, 다르다'], ['exact', '정확한'], ['[선택지]', ''], ['exist', '존재하다'], ['collapse', '붕괴하다'], ['disappear', '사라지다'], ['era', '시대']],
  p4: [['when it comes to A', 'A에 관해서'], ['death sentence', '사형 선고'], ['caffeine', '카페인'], ['harmful', '해로운 (↔ beneficial 이로운)'], ['completely', '완전히'], ['break down', '(물질을) 분해하다'],
       ['symptom', '증상'], ['poisoning', '중독'], ['suffer', '고통받다, 시달리다'], ['[선택지]', ''], ['major', '주요한 (↔ minor 사소한)'], ['positive', '긍정적인 (↔ negative 부정적인)']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const BL = (s, w) => `<span class="blank"${w ? ` style="min-width:${w}em"` : ''}>${s ? A(s) : ''}</span>`;
const AB = (a, b) => [a, b].join('　……　');

const UNIT = {
  id: 'type10',
  look: 'v2 bookpage',
  title: 'Chapter 5 유형 10 요약문',
  slides: [
    { type: 'cover', chapter: 'Chapter 5 · 추론하기', title: ['유형 10', '{t:요약문}'],
      book: '미리 수능 영어 기초 독해 · p.104~108' },

    /* p.104 */
    { type: 'page', sec: ['10', '요약문'],
      blocks: [
        { list: ['글의 요지가 한 문장으로 요약되어 주어지고, 이 요약문의 빈칸에 들어갈 말을 추론하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '요약문은 글의 핵심 내용을 축약해서 담고 있기 때문에<br><b>요약문을 먼저 읽으면</b> 글의 내용을 예측하는 데 도움이 돼.'],
          ['b', '그럼 요약문을 가장 먼저 읽고, 지문의 내용을 예측하면서<br>빈칸에 들어갈 말을 추론하면 되겠네요?'],
          ['t', '그렇지.<br>특히, 요약문에서 빈칸에 들어갈 말은 글 전체에서 가장 중요한 핵심 단어인 경우가 많아. 그래서 지문에 <b>반복해서</b> 나오는 경우가 많고.<br>그러니까 반복적으로 등장하는 말을 표시해두었다가 그와 관련된 단어를 요약문의 빈칸에 넣어보는 것도 좋은 방법이 될 수 있어.']] }] },

    { type: 'page',
      blocks: [
        { check: '다음 글의 요약문에 들어갈 말로 가장 적절한 것을 고르시오.' },
        { pas: [{ en: 'River boundaries {mark:can change} as rivers change course. After flooding, a river’s course {mark:may shift and change} the boundary between states or countries.' }], plain: true },
        { given: `A river’s course is ${BL('changeable', 7)}.` },
        { opts: ['fixed', 'changeable'], answer: 1, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '② changeable', t: [
          '강의 경계는 강의 흐름이 바뀌면서 바뀔 수 있고(can change), 홍수 뒤에는 강의 흐름이 이동해서 나라 사이의 경계를 바꿀 수도 있다(may shift and change)고 한다.',
          '반복해서 나오는 change를 요약문에 맞게 말 바꿈한 ② changeable(바뀔 수 있는)이 알맞다. ① fixed(고정된)는 반대 뜻이다.'] }] }] },

    /* p.105 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'In one study, Sarah Pressman and Sheldon Cohen studied autobiographies written by psychologists, poets, and novelists. They counted the number of {mark:relational words} that people used in their autobiographies, words like father, brother, or sister, as well as pronouns like we. Pressman and Cohen then proved the connection between how often people used {mark:relational words} and {mark:how long they lived}. They found that the authors who heavily mentioned social roles in their life stories {mark:lived, on average, five years longer} than those who did not.' }], fn: '*autobiography 자서전　**pronoun 대명사', plain: true },
        { given: `One study showed that the frequency of using words about (A) ${BL('relationships', 7)} influenced the (B) ${BL('length', 5)} of people’s lives.`, },
        { opts: [AB('relationships', 'length'), AB('relationships', 'quality'), AB('manners', 'length'), AB('personalities', 'quality'), AB('personalities', 'standard')], answer: 0, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '한 연구에서 사라 프레스먼과 쉘던 코헨은 심리학자, 시인, 소설가에 의해 쓰인 자서전을 연구했다. 그들은 사람들이 자신의 자서전에 사용했던 관계를 나타내는 단어의 수를 세었는데, 그 단어는 ‘우리’와 같은 대명사뿐 아니라 ‘아버지’, ‘남자 형제’, ‘여자 형제’ 같은 것이다.' },
        { ko: '그러고 나서 프레스먼과 코헨은 사람들이 관계를 나타내는 단어를 얼마나 자주 썼는지와 그들이 얼마나 오래 살았는지 사이의 연관성을 입증했다. 그들은 자신의 전기(자서전)에서 사회적 역할을 많이 언급한 작가가 그렇지 않은 작가들보다 평균적으로 5년 더 오래 살았다는 것을 발견했다.' },
        { ko: '한 연구는 (A) 관계에 관한 단어 사용 빈도가 사람들 삶의 (B) 길이(수명)에 영향을 준다는 것을 보여주었다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '① relationships …… length', t: [
          '프레스먼과 코헨이 자서전에 쓰인 단어를 연구한 이야기로, 세 번째 문장에서 관계를 나타내는 단어 사용 빈도와 사람들 수명 사이의 연관성을 입증했다고 했다.',
          '관계(relationships)에 관한 단어 사용 빈도가 사람 삶의 길이(length)에 영향을 준다는 내용이므로 이를 요약한 것은 ①이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 요약문의 내용을 먼저 파악한다.<br><b>2</b> 요약문의 내용을 토대로 지문의 내용을 파악한다.<br><b>3</b> 반복해서 나오는 단어를 표시하고, 요약문의 빈칸에 넣어본다.' }] },

    /* p.106 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'By the time he turned six, Mozart was already a noted musical genius; Marie Curie taught herself to read French and Russian when she was four. Many other great historical people were brilliant as children, but many brilliant children never succeeded as adults. Very young children {mark:can show remarkable talent} but can never be truly creative, because true creativity involves changing a way of doing things, or a way of thinking. Naturally, doing this {mark:requires complete understanding of the old ways}. That’s impossible for very young children, no matter who they are. Mozart at 17 might have been more accomplished than any other musician, but he could not have changed musical history until he was taken seriously. For that to happen, Mozart {mark:had to spend many years deeply studying and imitating} the works of earlier composers.' }], plain: true },
        { given: `Brilliant children have the (A) ${BL('potential', 6)} to become great, but greatness can only be achieved through years of (B) ${BL('effort', 5)}.` },
        { opts: [AB('potential', 'effort'), AB('background', 'struggle'), AB('potential', 'rest'), AB('background', 'practice'), AB('opportunity', 'rest')], answer: 0, col: true }],
      side: [{ h: 'Q1', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 성공한 인물들의 공통점<br>② 노력의 중요성<br>③ 천부적 재능의 영향력<br>${A('정답 ②')}` }, { words: WORDS.p1 }],
      trans: [
        { en: 'By the time he [v:turned] six, / Mozart [v:was] already a noted musical genius; / Marie Curie [v:taught] herself [ti:to read] French and Russian / when she [v:was] four.', ko: '모차르트가 여섯 살이 되었을 때, 그는 이미 유명한 음악 천재였고, 마리 퀴리는 네 살 때, 프랑스어와 러시아어 읽는 법을 독학했다.' },
        { en: 'Many other great historical people [v:were] brilliant as children, / but many brilliant children never [v:succeeded] as adults.', ko: '(그 외) 다른 많은 위대한 역사적 인물이 어렸을 때부터 훌륭했지만, 많은 훌륭한 아이들이 어른이 되었을 때 결코 성공하지 못했다.' },
        { en: 'Very young children [v:can show] remarkable talent / but [v:can] never [v:be] truly creative, / because true creativity [v:involves] [ger:changing] a way of doing things, or a way of thinking.', ko: '아주 어린 아이는 놀라운 재능을 보일 수 있지만 진정으로 창의적일 수는 없는데, 왜냐하면 진정한 창의성은 행동 방식과 사고방식의 변화를 포함하기 때문이다.' },
        { en: 'Naturally, / [ger:doing] this [v:requires] complete understanding of the old ways. / That[v:’s] impossible for very young children, / no matter who they [v:are].', ko: '물론, 이렇게 하는 것은 과거 방식에 대한 완전한 이해가 필요하다. 그것은 그 누구라 할지라도 아주 어린 아이들에게는 불가능하다.' },
        { en: 'Mozart at 17 [v:might have been] more accomplished than any other musician, / but he [v:could not have changed] musical history / until he [v:was taken] seriously.', ko: '17세의 모차르트는 다른 어떠한 음악가들보다 더 기량이 뛰어났을지도 모르지만, 진지하게 받아들여질 때까지 모차르트는 음악 역사를 바꿀 수 없었다.' },
        { en: 'For that [ti:to happen], / Mozart [v:had to spend] many years / deeply [ger:studying] and [ger:imitating] the works of earlier composers.', ko: '그것이 일어나게끔 하기 위해 모차르트는 이전 작곡가의 작품을 깊이 연구하고 모방하는 데 오랜 세월을 보내야 했다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '① potential …… effort', t: [
          '아이들은 재능을 보일 수는 있으나, 진정한 창의성을 보여줄 수는 없다는 것이 글의 요지이다.',
          '마지막 부분에서 모차르트는 어렸을 때도 뛰어났으나, 오랜 연구를 한 후에야 음악의 역사를 바꿀 수 있었다고 했다.',
          '따라서 아이들은 위대해질 잠재력(potential)은 있지만, 많은 노력(effort)을 통해 진정으로 위대해질 수 있으므로 이를 요약한 것은 ①이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'Being a part of a huge crowd can cause people to behave in ways that they wouldn’t behave if they were by themselves. An experiment by a British illusionist recently explored {mark:the dark side of this behavior}. He began by setting up a fake TV show with a real audience. Audience members were then allowed to vote on what should happen to a stranger. They were given choices between something nice and something unpleasant. As the show progressed, the audience increasingly voted for {mark:the unpleasant option}. This resulted in the victim having his property destroyed, losing his job, and in the end being kidnapped. This experiment was done to show how strangely people can behave when they are {mark:an unnamed part of a crowd}.' }], fn: '*illusionist 마술사　**kidnap 납치하다', plain: true },
        { given: `An experiment suggests that people tend to behave (A) ${BL('poorly', 5)} when their identity is (B) ${BL('hidden', 5)}.` },
        { opts: [AB('individually', 'exposed'), AB('individually', 'formed'), AB('poorly', 'hidden'), AB('poorly', 'discovered'), AB('politely', 'created')], answer: 2, col: true }],
      side: [{ h: 'Q2', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('Being a part of a huge crowd can cause people to behave in ways that they wouldn’t behave if they were by themselves.') }, { words: WORDS.p2 }],
      trans: [
        { en: '[ger:Being] a part of a huge crowd [v:can cause] people [ti:to behave] in ways ((that they [v:wouldn’t behave] if they [v:were] by themselves)).', ko: '거대한 군중의 일부가 되는 것은 사람들이 혼자라면 하지 않을 방식으로 행동하도록 만들 수 있다.' },
        { en: 'An experiment by a British illusionist recently [v:explored] the dark side of this behavior.', ko: '최근 영국의 어느 마술사가 실시한 실험에서 이러한 행동이 지닌 어두운 면을 분석했다.' },
        { en: 'He [v:began] by [ger:setting up] a fake TV show with a real audience.', ko: '그는 실제 시청자들을 상대로 가짜 TV 쇼를 마련하는 것으로 시작했다.' },
        { en: 'Audience members [v:were] then [v:allowed] [ti:to vote] on ((what [v:should happen] to a stranger)).', ko: '그런 다음 낯선 사람에게 무슨 일이 일어나야 하는지 시청자들이 투표하도록 했다.' },
        { en: 'They [v:were given] choices between something nice and something unpleasant.', ko: '그들은 좋은 것과 불쾌한 것 중 고를 수 있는 선택권을 부여받았다.' },
        { en: 'As the show [v:progressed], / the audience increasingly [v:voted] for the unpleasant option.', ko: '쇼가 진행되면서, 시청자들은 점점 더 불쾌한 선택지 쪽으로 투표했다.' },
        { en: 'This [v:resulted] in the victim [ger:having] his property destroyed, [ger:losing] his job, / and in the end [ger:being] kidnapped.', ko: '이것은 그 희생자가 재산을 상실한다든지, 직장을 잃는다든지, 마침내 납치당하는 등의 결과를 낳았다.' },
        { en: 'This experiment [v:was done] [ti:to show] / how strangely people [v:can behave] / when they [v:are] an unnamed part of a crowd.', ko: '이 실험은 사람들이 군중 속 익명의 일부일 때 얼마나 이상하게 행동할 수 있는지 보여주고자 실시되었다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③ poorly …… hidden', t: [
          '한 실험을 통해, 개인의 모습을 드러내지 않아도 되는 군중 속에 있을 때 사람들은 혼자라면 하지 않을 행동을 한다는 것이 밝혀졌다.',
          '또한 마지막 문장에서도 사람들은 익명일 때 이상하게 행동한다고 했다.',
          '따라서 사람들이 군중 속에 자신의 정체성이 숨겨졌을(hidden) 때 좋지 못하게(poorly) 행동하는 경향이 있으므로 이를 요약한 것은 ③이다.'] }] }] },

    /* p.108 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'When Plato wrote in 360 B.C. about an amazing island society named Atlantis, he probably had no idea that it would become such a historical mystery. Even today, 2,000 years after his Dialogues were written, we are still trying to find out {mark:whether Atlantis is fact or fiction}. There are people who believe that Plato’s story of Atlantis is the truth. They think the remains of this advanced island city are {mark:somewhere} at the bottom of the sea waiting to be discovered. Finding them won’t be easy. While most people think {mark:it’s somewhere in the Mediterranean Sea}, others say that {mark:it’s in the Atlantic Ocean or the North Sea} off the coast of Sweden.' }], fn: '*Dialogue ((플라톤의 책)) 대화편　**the Mediterranean Sea 지중해　***the Atlantic Ocean 대서양', plain: true },
        { given: `There are differing opinions on whether Atlantis really (A) ${BL('existed', 5)} and, if it did, the exact (B) ${BL('location', 5)} of it.` },
        { opts: [AB('existed', 'name'), AB('existed', 'location'), AB('collapsed', 'distance'), AB('disappeared', 'era'), AB('disappeared', 'period')], answer: 1, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① Atlantis<br>② the life of Plato<br>③ the Mediterranean Sea<br>${A('정답 ①')}` }, { words: WORDS.p3 }],
      trans: [
        { en: 'When Plato [v:wrote] in 360 B.C. about an amazing island society (([pt:named] Atlantis)), / he probably [v:had] no idea / that it [v:would become] such a historical mystery.', ko: '플라톤이 기원전 360년에 아틀란티스라는 놀라운 섬 사회에 관한 글을 썼을 때, 그는 아마도 그것이 그토록 역사적인 미스터리가 될 거라고는 미처 알지 못했을 것이다.' },
        { en: 'Even today, 2,000 years after his Dialogues [v:were written], / we [v:are] still [v:trying] [ti:to find out] / whether Atlantis [v:is] fact or fiction.', ko: '심지어 그의 〈대화편〉이 쓰인 지 2천 년이 지난 오늘날에도, 우리는 여전히 아틀란티스가 사실인지 허구인지 알아내려 노력하고 있다.' },
        { en: 'There [v:are] people ((who [v:believe] / that Plato’s story of Atlantis [v:is] the truth)).', ko: '아틀란티스에 관한 플라톤의 이야기가 진실이라고 믿는 사람들이 있다.' },
        { en: 'They [v:think] / the remains of this advanced island city [v:are] somewhere at the bottom of the sea / [pt:waiting] [ti:to be discovered]. / [ger:Finding] them [v:won’t be] easy.', ko: '그들은 이 선진화된 섬 도시의 유적이 해저 어딘가에서 발견되기를 기다리고 있다고 생각한다. 그 유적을 발견하는 일은 쉽지 않을 것이다.' },
        { en: 'While most people [v:think] / it[v:’s] somewhere in the Mediterranean Sea, / others [v:say] / that it[v:’s] in the Atlantic Ocean or the North Sea off the coast of Sweden.', ko: '대부분 사람들이 그것이 지중해 어딘가에 있다고 생각하는 한편, 또 어떤 사람들은 그것이 대서양이나 스웨덴 해안에서 떨어진 북해에 있다고 말한다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '② existed …… location', t: [
          '두 번째 문장(Even today, ~ fact or fiction)에서 아틀란티스의 존재가 사실인지 허구인지 여전히 논점이 되고 있다고 말하고 있다.',
          '또한, 아틀란티스 섬이 존재했다고(existed) 믿는 사람들은 그것이 어디에 있는지 정확한 위치(location)에 대해 서로 다른 의견을 가지고 있다고 했으므로 이를 요약한 것은 ②이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'When it comes to chocolate, dogs are a lot like humans. They love the sweet and delicious taste. But did you know that chocolate can be {mark:a death sentence} for <b>man’s best friend</b>? Chocolate has caffeine and theobromine in it. Although they can make our hearts beat very fast, {mark:they are not harmful to us}. Dogs, on the other hand, are a completely different story. Their bodies cannot break down theobromine as quickly as ours can. {mark:The symptoms of chocolate poisoning are serious}, and dogs can get really sick. Dogs love eating chocolate as much as we do. That’s why it’s important to make sure that your dog never eats even the smallest amount of chocolate.' }], fn: '*theobromine 테오브로민 ((이뇨제, 혈관 확장제))', plain: true },
        { given: `While chocolate is not (A) ${BL('dangerous', 6)} to humans, dogs can suffer (B) ${BL('negative', 5)} effects from eating chocolate.` },
        { opts: [AB('helpful', 'major'), AB('helpful', 'positive'), AB('dangerous', 'negative'), AB('dangerous', 'minor'), AB('beneficial', 'harmful')], answer: 2, col: true }],
      side: [{ h: 'Q4', title: '이 글에서 굵게 표시한 ‘man’s best friend’가 가리키는 것은?', t: `① chocolate<br>② dogs<br>${A('정답 ②')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'When it [v:comes] to chocolate, / dogs [v:are] a lot like humans. / They [v:love] the sweet and delicious taste.', ko: '초콜릿에 관해서, 개는 인간과 매우 유사하다. 개는 달고 맛있는 맛을 좋아한다.' },
        { en: 'But [v:did] you [v:know] / that chocolate [v:can be] a death sentence for man’s best friend?', ko: '그러나 당신은 초콜릿이 인간의 가장 친한 친구(개)에게 사형 선고가 될 수 있다는 것을 알고 있었는가?' },
        { en: 'Chocolate [v:has] caffeine and theobromine in it.', ko: '초콜릿은 카페인과 테오브로민을 함유하고 있다.' },
        { en: 'Although they [v:can make] our hearts beat very fast, / they [v:are not] harmful to us.', ko: '그것들이 우리의 심장을 매우 빨리 뛰게 만들 수 있지만, 그것은 우리에게는 해롭지 않다.' },
        { en: 'Dogs, on the other hand, [v:are] a completely different story. / Their bodies [v:cannot break down] theobromine as quickly as ours [v:can].', ko: '반면 개에게는 이야기가 완전히 다르다. 개의 몸은 우리 몸처럼 테오브로민을 빠르게 분해하지 못한다.' },
        { en: 'The symptoms of chocolate poisoning [v:are] serious, / and dogs [v:can get] really sick.', ko: '초콜릿 중독의 증상은 심각하며 (이로 인해) 개는 크게 아플 수 있다.' },
        { en: 'Dogs [v:love] [ger:eating] chocolate as much as we [v:do]. / That[v:’s] why it[v:’s] important [ti:to make] sure / that your dog never [v:eats] even the smallest amount of chocolate.', ko: '개는 인간만큼 초콜릿 먹는 것을 좋아한다. 그래서 당신의 개가 아주 적은 양의 초콜릿이라도 절대 먹지 않도록 하는 것이 중요한 이유다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③ dangerous …… negative', t: [
          '개도 인간처럼 초콜릿의 달콤한 맛을 좋아하지만, 인간과 달리 초콜릿에 함유된 테오브로민을 빠르게 분해할 수 없어 초콜릿을 절대 먹으면 안 된다는 내용이다.',
          '따라서 이를 요약한 것은 ③이다.'] }] }] }
  ]
};
