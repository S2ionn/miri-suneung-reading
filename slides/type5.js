/* 미리 수능 영어 기초 독해 · Chapter 4 유형 05 흐름 무관 문장 (p.82~85)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (주제문), side 의 Q 상자 답도 정답 확인 때 보인다
   흐름 무관 문제는 선택지가 지문 안에 있어서 ans 블록으로 정답 번호를 보인다
   expl 은 해설 */
const WORDS = {
  check: [['enrich', '질을 높이다, 풍요롭게 하다'], ['[선택지]', ''], ['have a difficult time v-ing', 'v하는 데 어려움을 겪다'], ['material', '자료; 재료; 직물'], ['self-control', '자제력'],
          ['self-confidence', '자신감'], ['day-to-day', '매일 하는'], ['along with', '~와 더불어, ~와 함께'], ['patience', '인내심'], ['responsibility', '책임(감)']],
  taste: [['hide', '숨다; 감추다'], ['barrier', '장벽'], ['normal', '정상적인, 보통의'], ['response', '반응; 답장'], ['solid', '단단한; 고체의'], ['object', '물건, 물체'], ['furniture', '가구'],
          ['threatening', '위협적인'], ['<i>cf.</i> threat', '위협, 협박'], ['situation', '상황, 처지'], ['advanced', '발달한, 선진의'], ['a variety of', '다양한, 여러 가지의'], ['strategy', '전략, 계획'],
          ['fold', '접다'], ['in an attempt to-v', 'v하려는 시도로'], ['block out', '차단하다, 가리다'], ['noticeable', '눈에 띄는, 분명한'], ['grasp', '꽉 잡다, 움켜쥐다'], ['purse', '(여성용의 작은) 지갑']],
  p1: [['advantage', '이점'], ['A rather than B', 'B보다는 A'], ['to begin with', '우선'], ['cost', '(비용이) 들다; 비용'], ['admission', '입장(료)'], ['transportation', '교통'],
       ['stadium', '경기장'], ['handle', '처리하다, 다루다'], ['traffic jam', '교통 체증'], ['aggressive', '난폭한; 공격의'], ['crowd', '관중; 집단']],
  p2: [['interview', '면접'], ['<i>cf.</i> interviewer', '면접관'], ['majority', '대부분, 대다수'], ['focus on', '~에 집중하다, 초점을 맞추다'], ['account for', '차지하다'], ['impression', '인상'],
       ['offer', '제공하다'], ['a firm handshake', '굳은 악수'], ['cross', '교차하다'], ['perceive', '인식하다'], ['closed-minded', '편협한'], ['sink into', '가라앉다'],
       ['view A as B', 'A를 B로 여기다'], ['lean in', '(몸을) 기울이다, 기대다'], ['nod', '(고개를) 끄덕이다'], ['engaged', '집중[몰두]하고 있는; 약혼한']],
  p3: [['owl', '올빼미'], ['praise', '칭찬하다'], ['intelligence', '지능'], ['particularly', '특별히, 특히'], ['compared to A', 'A에 비해, A와 비교하여'], ['consider', '여기다; 고려하다'],
       ['educated', '많이 배운, 학식[교양] 있는'], ['excellent', '뛰어난'], ['vision', '시력'], ['hunting', '사냥'], ['ancient', '고대의'], ['goddess', '여신'], ['nighttime', '야간'],
       ['truly', '정말로'], ['be associated with', '~와 연관[관련]되다']],
  p4: [['female', '여성; 여성의'], ['organize', '조직하다'], ['pass on', '~을 물려주다[넘겨주다]'], ['valuable', '소중한, 귀중한'], ['significant', '중요한'], ['sign', '징표'],
       ['basis', '토대; 근거, 이유'], ['wealth', '부, (많은) 재산'], ['symbolize', '상징하다']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;

const UNIT = {
  id: 'type5',
  look: 'v2 bookpage',
  title: 'Chapter 4 유형 05 흐름 무관 문장',
  slides: [
    { type: 'cover', chapter: 'Chapter 4 · 흐름 파악하기', title: ['유형 05', '{t:흐름 무관 문장}'],
      book: '미리 수능 영어 기초 독해 · p.82~85' },

    /* p.82 */
    { type: 'page', sec: ['05', '흐름 무관 문장'],
      blocks: [
        { list: ['하나의 글에서 주제를 뒷받침하지 않고 흐름에서 벗어난 문장을 찾는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글에서 전체 흐름과 관계 없는 문장은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '가장 먼저, 지문에서 선택지 번호가 등장하기 전 <b>처음 한두 문장</b>을 잘 읽어봐야 해.<br>글이 어떤 소재와 주제에 대해 말하고 있는지 빠르게 파악할 수 있거든.'],
          ['g', '그럼 일단 주제를 파악한 다음에,<br>그 주제에서 벗어나는 문장을 찾으면 되는 건가요?'],
          ['t', '응. 이때 주의할 점이 있는데,<br>주제와 관련된 단어를 포함한 문장이라도 글의 주제와 관련이 없을 수 있다는 거야.<br>그러니까 각 문장이 글 전체의 내용과 통일성이 있는지 반드시 확인하고,<br>주제에서 벗어나지 않았는지 유심히 살펴봐야 해.']] }] },

    { type: 'page',
      blocks: [
        { check: '다음 주제문을 읽고, 흐름과 무관한 문장을 고르시오.' },
        { pas: [{ en: 'Music study enriches all the learning — in reading, math, and other subjects — that children do at school. It also helps to develop language and communication skills.' }], src: '모의 응용', plain: true },
        { opts: ['Studying while listening to music causes students to have a difficult time learning the material.',
                 'As children grow, musical training continues to help them develop self-control and self-confidence.',
                 'The day-to-day practice in music, along with setting goals and reaching them, develops self-control, patience, and responsibility.'], answer: 0, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '①', t: [
          '주제문은 음악 공부가 아이들이 학교에서 하는 모든 학습의 질을 높이고, 언어와 의사소통 능력을 기르는 데도 도움이 된다는 내용이다.',
          '② 음악 훈련이 자제력과 자신감을 기르는 데 도움이 된다, ③ 매일의 음악 연습이 자제력, 인내심, 책임감을 기른다는 음악 공부의 좋은 점을 말하므로 주제와 이어진다.',
          `① ${E('Studying while listening to music causes students to have a difficult time learning the material.')}은 음악을 들으면서 공부하면 학습에 어려움을 겪는다는 내용이다. music이라는 단어가 들어 있지만, 음악 공부의 좋은 점이라는 주제와 관련이 없다.`] }] }] },

    /* p.83 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: '{mark:Hiding behind a barrier is a normal response we learn at an early age to protect ourselves.} ① As children, we hid behind solid objects such as furniture or our mother’s skirt whenever we found ourselves in a threatening situation. ② As we grew older, this hiding behavior became more advanced. ③ Adults were found to use a wide variety of strategies to protect their children. ④ As adults, we fold one or both arms across the chest in an attempt to block out what we see as a threat. ⑤ Women’s use of arm barriers is less noticeable than men’s because women can grasp on to things like handbags or purses.' }], src: '모의 응용', plain: true },
        { ans: `정답 ${A('③')}` }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '장벽 뒤에 숨는 것은 우리가 자신을 보호하기 위해 어릴 때 배우는 정상적인 반응이다. 어린 시절, 우리는 위협적인 상황에 처할 때마다 가구나 엄마의 치마 같은 단단한 물체 뒤에 숨었다.' },
        { ko: '나이가 들면서 이 숨는 행동은 더 발달했다. (어른들은 자녀를 보호하기 위해 매우 다양한 전략을 쓰는 것으로 밝혀졌다.)' },
        { ko: '어른이 되면 우리는 위협으로 여기는 것을 차단하려고 한쪽 또는 양쪽 팔을 가슴 앞에 접는다. 여성은 핸드백이나 지갑 같은 물건을 꽉 잡을 수 있어서 팔 장벽을 쓰는 것이 남성보다 덜 눈에 띈다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③', t: [
          '<b>1</b>　지문의 첫 문장을 통해 주제를 먼저 파악한다. ‘장벽 뒤에 숨는 것은 우리가 어릴 때 배우는 정상적인 반응이다’가 주제이다.',
          '<b>2</b>　주제문에 뒤이어 구체적인 사례가 제시되고 있다. 각 문장이 글의 주제에 맞는 내용인지 확인하면서 읽는다.',
          '<b>3</b>　네 번째 문장이 주제와 맞지 않아 보인다. Adults, protect, children 등 주제와 관련되어 보이는 단어가 쓰이긴 했지만, 이 문장은 자신을 지키는 것과 관련 없는 내용이다.',
          '<b>4</b>　무관해 보이는 문장을 빼고 글을 읽었을 때 글의 흐름이 자연스러운지 확인해본다. 네 번째 문장을 빼고 읽었을 때 글이 훨씬 더 자연스럽고 매끄럽게 읽힌다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>글의 주제</b> 장벽 뒤에 숨는 것은 정상적인 반응이다<br><b>①~⑤</b> 주제를 뒷받침하는 구체적인 예 (주제에서 벗어난 문장 제외)' }] },

    /* p.84 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: '{mark:There are many advantages to watching a sports event on television rather than going to the game itself.} ① To begin with, it’s much cheaper to stay at home. ② The last time I went to a baseball game it cost me almost $80 including the cost of admission, transportation, and the expensive stadium snacks and drinks. ③ Stadiums have a lot of difficulty handling the amount of garbage produced by so many people. ④ Furthermore, at home there are no traffic jams or aggressive crowds of people. ⑤ I can always get a comfortable seat, and it doesn’t matter if it rains or snows.' }], plain: true },
        { ans: `정답 ${A('③')}` }],
      side: [{ h: 'Q1', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('There are many advantages to watching a sports event on television rather than going to the game itself.') }, { words: WORDS.p1 }],
      trans: [
        { en: 'There [v:are] many advantages to [ger:watching] a sports event on television / rather than [ger:going] to the game itself.', ko: '경기장에 직접 가는 것보다 텔레비전으로 스포츠 경기를 보는 것에는 많은 이점이 있다.' },
        { en: '① To begin with, / it[v:’s] much cheaper [ti:to stay] at home.', ko: '우선, 집에 있는 것이 훨씬 더 저렴하다.' },
        { en: '② The last time ((I [v:went] to a baseball game)) / it [v:cost] me almost $80 / including the cost of admission, transportation, and the expensive stadium snacks and drinks.', ko: '지난번에 야구 경기를 보러 갔을 때, 입장료와 교통비, 비싼 경기장 간식과 음료까지 포함해 거의 80달러가 들었다.' },
        { en: '③ Stadiums [v:have] a lot of difficulty [ger:handling] the amount of garbage (([pt:produced] by so many people)).', ko: '경기장은 그토록 많은 사람들이 만들어 내는 쓰레기의 양을 처리하는 데 큰 어려움을 겪는다.' },
        { en: '④ Furthermore, / at home / there [v:are] no traffic jams or aggressive crowds of people.', ko: '게다가 집에서는 교통 체증도, 난폭한 관중도 없다.' },
        { en: '⑤ I [v:can] always [v:get] a comfortable seat, / and it [v:doesn’t matter] / if it [v:rains] or [v:snows].', ko: '나는 언제나 편안한 자리에 앉을 수 있고, 비나 눈이 와도 상관없다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '③', t: [
        `첫 문장 ${E('There are many advantages to watching a sports event on television rather than going to the game itself.')}가 주제문이다(Q1). 경기장에 가는 것보다 텔레비전으로 보는 것의 이점을 말하는 글이다.`,
        '①② 집에 있으면 돈이 덜 든다, ④ 교통 체증과 난폭한 관중이 없다, ⑤ 늘 편한 자리에 앉고 날씨도 상관없다는 텔레비전 시청의 이점이 차례로 나온다.',
        '③ 경기장이 많은 사람이 만드는 쓰레기를 처리하는 데 어려움을 겪는다는 내용이다. stadium이라는 단어가 나오지만, 텔레비전으로 경기를 볼 때의 이점과 관련이 없다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: '{mark:Actions speak louder than words.} When preparing for interviews, most people spend the majority of their time focused on what they will say. Yet when people meet you, what you say accounts for only seven percent of the impression they form. ① When you greet your interviewer, hold your head up, smile, make eye contact, and offer a firm handshake. ② Even if you don’t make eye contact, you can still make a good impression if you give clear answers and show you know a lot about the job. ③ If you are sitting with your arms crossed, you may be perceived as angry or closed-minded. ④ If you sink into your chair, you may be viewed as lazy or bored. ⑤ Leaning in, nodding, and smiling will make you look more engaged.' }], plain: true },
        { ans: `정답 ${A('②')}` }],
      side: [{ h: 'Q2', title: '글의 내용을 다음과 같이 요약할 때, 빈칸에 들어갈 말을 본문에서 찾아 그대로 쓰시오.', t: `Nonverbal signals are important for making a positive impression in interviews, more than the ( ${A('words')} ) spoken.` }, { words: WORDS.p2 }],
      trans: [
        { en: 'Actions [v:speak] louder than words.', ko: '행동이 말보다 더 많은 것을 말해 준다.' },
        { en: 'When [pt:preparing] for interviews, / most people [v:spend] the majority of their time / [pt:focused] on ((what they [v:will say])).', ko: '면접을 준비할 때, 대부분의 사람들은 자신이 무슨 말을 할지에 집중하면서 대부분의 시간을 보낸다.' },
        { en: 'Yet when people [v:meet] you, / ((what you [v:say])) [v:accounts for] only seven percent of the impression ((they [v:form])).', ko: '그러나 사람들이 당신을 만날 때, 당신이 하는 말은 그들이 받는 인상의 7퍼센트만 차지한다.' },
        { en: '① When you [v:greet] your interviewer, / [v:hold] your head up, [v:smile], [v:make] eye contact, / and [v:offer] a firm handshake.', ko: '면접관에게 인사할 때는 고개를 들고, 미소 짓고, 눈을 맞추고, 굳게 악수하라.' },
        { en: '② Even if you [v:don’t make] eye contact, / you [v:can] still [v:make] a good impression / if you [v:give] clear answers / and [v:show] you [v:know] a lot about the job.', ko: '눈을 맞추지 않더라도, 분명하게 대답하고 그 일에 대해 많이 안다는 것을 보여 주면 여전히 좋은 인상을 줄 수 있다.' },
        { en: '③ If you [v:are sitting] with your arms crossed, / you [v:may be perceived] as angry or closed-minded.', ko: '팔짱을 낀 채 앉아 있으면, 화가 났거나 편협한 사람으로 보일 수 있다.' },
        { en: '④ If you [v:sink] into your chair, / you [v:may be viewed] as lazy or bored.', ko: '의자에 푹 파묻혀 앉으면, 게으르거나 지루해하는 사람으로 보일 수 있다.' },
        { en: '⑤ [ger:Leaning] in, [ger:nodding], and [ger:smiling] [v:will make] you look more engaged.', ko: '몸을 앞으로 기울이고, 고개를 끄덕이고, 미소 짓는 것은 당신을 더 집중하는 사람으로 보이게 할 것이다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '②', t: [
        `첫 문장 ${E('Actions speak louder than words.')}가 주제이다. 이어서 면접에서 하는 말은 인상의 7퍼센트만 차지한다고 하며, 말보다 행동(몸짓)이 인상을 좌우한다는 것을 보여 준다. 요약문의 빈칸에는 words가 들어간다(Q2).`,
        '① 고개를 들고 눈을 맞추고 악수하기, ③ 팔짱 낀 자세, ④ 의자에 파묻힌 자세, ⑤ 몸을 기울이고 고개를 끄덕이는 행동은 모두 몸짓이 주는 인상에 관한 예이다.',
        '② 눈을 맞추지 않아도 분명한 대답과 일에 대한 지식으로 좋은 인상을 줄 수 있다는 내용이다. 말이 더 중요하다는 쪽이어서 행동이 말보다 중요하다는 주제와 맞지 않는다.'] }] }] },

    /* p.85 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: 'To say someone is “as wise as an owl” is a great way to praise their intelligence, but owls are not particularly smart compared to other birds. {mark:Why then are owls so often considered wise?} ① First of all, their large and sharp eyes make them look educated. ② Also, excellent night vision and sharp hunting skills may be part of the reason. ③ It’s also an old idea; Athena, the ancient Greek goddess of wisdom, was often shown holding an owl. ④ In some cultures, because of their nighttime activity, owls are considered bad luck. ⑤ Whether they are truly wise or not, it seems they will be forever associated with intelligence in our culture.' }], plain: true },
        { ans: `정답 ${A('④')}` }],
      side: [{ h: 'Q3', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('Why then are owls so often considered wise?') }, { words: WORDS.p3 }],
      trans: [
        { en: '[ti:To say] someone [v:is] “as wise as an owl” [v:is] a great way [ti:to praise] their intelligence, / but owls [v:are not] particularly smart / compared to other birds.', ko: '누군가를 “올빼미만큼 지혜롭다”고 말하는 것은 그 사람의 지능을 칭찬하는 좋은 방법이지만, 올빼미는 다른 새들에 비해 특별히 똑똑하지 않다.' },
        { en: 'Why then [v:are] owls so often [v:considered] wise?', ko: '그렇다면 왜 올빼미는 그토록 자주 지혜롭다고 여겨질까?' },
        { en: '① First of all, / their large and sharp eyes [v:make] them look educated.', ko: '우선, 크고 날카로운 눈이 올빼미를 많이 배운 것처럼 보이게 한다.' },
        { en: '② Also, / excellent night vision and sharp hunting skills [v:may be] part of the reason.', ko: '또한, 뛰어난 야간 시력과 날카로운 사냥 기술도 이유의 일부일 것이다.' },
        { en: '③ It[v:’s] also an old idea; / Athena, the ancient Greek goddess of wisdom, [v:was] often [v:shown] [ger:holding] an owl.', ko: '그것은 오래된 생각이기도 하다. 고대 그리스의 지혜의 여신 아테나는 흔히 올빼미를 들고 있는 모습으로 그려졌다.' },
        { en: '④ In some cultures, / because of their nighttime activity, / owls [v:are considered] bad luck.', ko: '어떤 문화에서는 야간 활동 때문에 올빼미가 불운으로 여겨진다.' },
        { en: '⑤ Whether they [v:are] truly wise or not, / it [v:seems] / they [v:will] forever [v:be associated] with intelligence in our culture.', ko: '올빼미가 정말 지혜롭든 아니든, 우리 문화에서 올빼미는 영원히 지능과 연관될 것 같다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④', t: [
        '첫 문장에서 올빼미는 다른 새들에 비해 특별히 똑똑하지 않다고 한 뒤, 질문을 던진다.',
        `${E('Why then are owls so often considered wise?')}가 이 글의 중심 질문이다(Q3). 뒤에 이어지는 문장들은 이 질문에 대한 답, 즉 올빼미가 지혜롭다고 여겨지는 이유이다.`,
        '① 크고 날카로운 눈, ② 뛰어난 야간 시력과 사냥 기술, ③ 지혜의 여신 아테나가 올빼미를 들고 있었다는 오래된 생각이 이유로 나오고, ⑤에서 올빼미는 앞으로도 지능과 연관될 것이라고 마무리한다.',
        '④ 어떤 문화에서는 올빼미가 불운으로 여겨진다는 내용이다. 올빼미가 지혜롭다고 여겨지는 이유와 관련이 없다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: 'In most of the world, power has almost always been held by men for centuries. {mark:However, there are a few female-controlled societies around the world.} ① One such example is the Nagovisi of Papua New Guinea, where women organize the society and mothers pass on valuable items and land to their daughters, not sons. ② When a man and woman marry, the man usually goes to live in his wife’s home, reflecting the structure of their society. ③ However, the most significant sign of female power in Nagovisi society is their control of the gardens. ④ Nagovisi people do gardening every day because gardening is good for their health. ⑤ Producing food is the basis of wealth for the Nagovisi, so gardens symbolize all the wealth of the society.' }], plain: true },
        { ans: `정답 ${A('④')}` }],
      side: [{ h: 'Q4', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('However, there are a few female-controlled societies around the world.') }, { words: WORDS.p4 }],
      trans: [
        { en: 'In most of the world, / power [v:has] almost always [v:been held] by men for centuries.', ko: '세계 대부분의 지역에서 권력은 수 세기 동안 거의 언제나 남성이 쥐고 있었다.' },
        { en: 'However, / there [v:are] a few female-controlled societies around the world.', ko: '하지만 세계에는 여성이 이끄는 사회가 몇 군데 있다.' },
        { en: '① One such example [v:is] the Nagovisi of Papua New Guinea, / where women [v:organize] the society / and mothers [v:pass on] valuable items and land to their daughters, not sons.', ko: '그 한 예가 파푸아뉴기니의 나고비시족인데, 그곳에서는 여성이 사회를 조직하고, 어머니가 귀중한 물건과 땅을 아들이 아닌 딸에게 물려준다.' },
        { en: '② When a man and woman [v:marry], / the man usually [v:goes] [ti:to live] in his wife’s home, / [pt:reflecting] the structure of their society.', ko: '남자와 여자가 결혼하면, 보통 남자가 아내의 집에 들어가 사는데, 이는 그들 사회의 구조를 반영한다.' },
        { en: '③ However, / the most significant sign of female power in Nagovisi society [v:is] their control of the gardens.', ko: '하지만 나고비시 사회에서 여성 권력의 가장 중요한 징표는 여성이 밭을 관리한다는 것이다.' },
        { en: '④ Nagovisi people [v:do] gardening every day / because gardening [v:is] good for their health.', ko: '나고비시 사람들은 밭일이 건강에 좋기 때문에 매일 밭일을 한다.' },
        { en: '⑤ [ger:Producing] food [v:is] the basis of wealth for the Nagovisi, / so gardens [v:symbolize] all the wealth of the society.', ko: '나고비시족에게는 식량을 생산하는 것이 부의 토대여서, 밭은 그 사회의 모든 부를 상징한다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④', t: [
        `세계 대부분에서 권력은 남성이 쥐어 왔다고 한 뒤, However로 흐름을 바꿔 ${E('However, there are a few female-controlled societies around the world.')}라고 말한다. 이 문장이 주제문이다(Q4).`,
        '① 그 예로 나고비시족을 들고, 여성이 사회를 조직하고 딸에게 재산을 물려준다고 한다. ② 결혼하면 남자가 아내의 집에 가서 산다. ③⑤ 여성 권력의 가장 중요한 징표는 밭을 관리하는 것이고, 밭은 사회의 모든 부를 상징한다.',
        '④ 나고비시 사람들이 건강에 좋아서 매일 밭일을 한다는 내용이다. gardening이라는 단어가 나오지만, 여성이 이끄는 사회라는 주제와 관련이 없다.'] }] }] }
  ]
};
