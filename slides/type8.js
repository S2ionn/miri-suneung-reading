/* 미리 수능 영어 기초 독해 · Chapter 5 유형 08 빈칸 추론 (p.96~99)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   BL(답, 너비) 는 지문의 빈칸: 밑줄만 보이다가 정답 확인 때 답이 채워진다
   지문의 {mark:} 는 정답 확인 때 형광펜 (빈칸의 단서), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  check: [['experiment', '실험'], ['far apart', '멀리 떨어져서'], ['<i>cf.</i> farther', '더 멀리 (far의 비교급)'], ['focus on', '~에 집중하다'], ['issue', '사안, 이슈'], ['rather than', '~보다는'],
          ['care about', '마음을 쓰다'], ['work out', '해결하다'], ['complex', '복잡한'], ['deal', '거래']],
  taste: [['imagine', '상상하다'], ['go well', '(일이) 잘되다'], ['per', '~당, ~마다'], ['usual', '평상시의, 보통의'], ['output', '생산(량)'], ['decrease', '감소하다, 줄다'], ['over time', '시간이 지나면서'],
          ['break', '휴식, 휴가'], ['take time off', '휴식을 취하다, 쉬다'], ['recharge', '충전하다'], ['refresh', '생기를 되찾게 하다'], ['renew', '(힘 등을) 되찾게 하다'], ['get back', '~에 돌아가다'],
          ['[선택지]', ''], ['concentration', '집중(력)'], ['patience', '인내심'], ['cooperation', '협동']],
  p1: [['mysterious', '베일에 휩싸인, 신비한'], ['regard A as B', 'A를 B로 여기다'], ['artist', '예술가'], ['<i>cf.</i> artistic', '예술적인; 예술의'], ['raise', '(문제를) 제기하다'], ['for sure', '확실히'],
       ['except', '~을 제외하고는'], ['perhaps', '어쩌면'], ['deeply', '깊이'], ['[선택지]', ''], ['loyal', '충성스러운'], ['commercial', '상업적인'], ['talented', '재능 있는']],
  p2: [['take over', '장악하다, 넘겨받다'], ['selfish', '이기적인'], ['miss out on', '~을 놓치다'], ['just', '정당한'], ['trigger', '촉발시키다'], ['discussion', '토론, 토의'], ['deal with', '~을 다루다[처리하다]'],
       ['specific', '구체적인, 명확한'], ['concern', '관심사; 우려, 걱정'], ['[선택지]', ''], ['fairness', '공정성'], ['recreation', '오락']],
  p3: [['psychologist', '심리학자'], ['motivate', '동기를 부여하다'], ['regularly', '규칙적으로'], ['<i>cf.</i> regular', '규칙적인'], ['divide A into B', 'A를 B로 나누다'], ['instruction', '지시; 설명(서)'],
       ['routine', '일과'], ['receive', '받다; 받아들이다'], ['plain', '평범한; 있는 그대로의'], ['font', '서체'], ['researcher', '연구자'], ['be likely to-v', 'v할 것 같다'], ['apparently', '확실히; 보아 하니'],
       ['encourage', '격려하다'], ['take action', '행동을 취하다'], ['[선택지]', ''], ['oral', '구두의, 입의'], ['principle', '원리, 원칙'], ['work out', '운동하다'], ['praise', '칭찬(하다)']],
  p4: [['consider', '~로 생각하다[여기다]; 고려하다'], ['immortal', '죽지 않는'], ['fingernail', '손톱'], ['reverse', '(순서 등을) 뒤바꾸다'], ['life cycle', '생명주기'], ['force', '강제로 ~하다; 힘'],
       ['cell', '세포'], ['benefit', '이점'], ['survive', '살아남다, 생존하다'], ['condition', '환경; 상태'], ['wait out', '(끝날 때까지) 기다리다'], ['harsh', '혹독한'], ['[선택지]', ''],
       ['hide', '숨다; 숨기다'], ['depend on', '~에 의존하다']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const BL = (s, w) => `<span class="blank"${w ? ` style="min-width:${w}em"` : ''}>${s ? A(s) : ''}</span>`;

const UNIT = {
  id: 'type8',
  look: 'v2 bookpage',
  title: 'Chapter 5 유형 08 빈칸 추론',
  slides: [
    { type: 'cover', chapter: 'Chapter 5 · 추론하기', title: ['유형 08', '{t:빈칸 추론}'],
      book: '미리 수능 영어 기초 독해 · p.96~99' },

    /* p.96 */
    { type: 'page', sec: ['08', '빈칸 추론'],
      blocks: [
        { list: ['주어진 빈칸에 들어갈 적절한 단어나 어구를 추론하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '이 유형을 풀 때는 <b>빈칸이 포함된 문장</b>을 가장 먼저 읽고,<br>무엇을 파악해야 하는지 판단해서 단서를 찾아야 해.'],
          ['g', '그 단서는 어떻게 찾아요?'],
          ['t', '빈칸의 단서는 항상 글 안에 있어. 빈칸에 들어갈 내용은 보통 지문 내에 <b>말 바꿈(paraphrasing)</b> 되어 들어가 있거든. 빈칸 문장이 주제문인 경우가 많은데, 그럴 땐 세부 사항의 내용을 종합적으로 표현한 게 정답이 되겠지.<br>그럼 빈칸 문장이 주제문이 아닐 땐 어떻게 하면 될까?']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['g', '음, 반대로 주제문을 찾은 후, 그 주제문에 나온 어구를 단서로 빈칸 내용을 추론하면 되지 않을까요?'],
          ['t', '맞았어! 정말 훌륭한걸?']] }] },

    { type: 'page',
      blocks: [
        { check: '다음 문장을 읽고, 빈칸을 추론하려면 어떤 내용을 찾아야 하는지 고르시오.' },
        { pas: [{ en: `An experiment explains that when people are farther apart, they focus on the main issues rather than caring about less important points. So next time you have to {mark:work out a complex deal}, the researchers say, {mark:it may be wise to} ${BL('', 9)}.` }], src: '모의 응용', plain: true },
        { opts: ['더 중요한 일을 가려내는 방법', '복잡한 거래를 해결하는 현명한 방법'], answer: 1, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '② 복잡한 거래를 해결하는 현명한 방법', t: [
          `빈칸 문장 ${E('So next time you have to work out a complex deal, the researchers say, it may be wise to ______.')}는 복잡한 거래를 해결해야 할 때 ‘~하는 것이 현명할 것이다’라는 내용이다. 따라서 빈칸에는 복잡한 거래를 해결하는 현명한 방법이 들어가야 한다.`,
          '그 단서는 앞 문장에 있다. 사람들이 서로 멀리 떨어져 있으면 덜 중요한 점보다 주요 사안에 집중한다는 실험 결과이다.',
          '① 더 중요한 일을 가려내는 방법은 빈칸 문장이 묻는 내용이 아니다.'] }] }] },

    /* p.97 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Imagine you want to write a book. You can usually type 1,000 words in an hour working on your book. This goes well for the first 2 hours, and you type 1,000 words per hour. However, at the third hour, you feel tired and you only type 500 words. That’s 500 words less than your usual output! {mark:Output decreases over time when there are no breaks.} ${BL('Rest', 5)} is important. {mark:Taking time off} recharges your batteries so you can do more when you return to work. {mark:Refresh and renew yourself}: your body, mind, and spirit. Then get back to work.` }], src: '모의 응용', plain: true },
        { opts: ['Rest', 'Concentration', 'Practice', 'Patience', 'Cooperation'], answer: 0 }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '책을 쓰고 싶다고 상상해 보라. 책을 쓰면서 보통 한 시간에 1,000단어를 칠 수 있다. 처음 2시간은 잘 되어서, 시간당 1,000단어를 친다. 하지만 세 번째 시간에는 피곤해져서 500단어밖에 치지 못한다. 평소 생산량보다 500단어나 적다!' },
        { ko: '휴식이 없으면 시간이 지나면서 생산량이 줄어든다. 휴식이 중요하다. 쉬는 것은 배터리를 충전해 주어서 다시 일로 돌아왔을 때 더 많이 할 수 있게 해 준다.' },
        { ko: '여러분 자신, 즉 몸과 마음과 정신에 생기와 힘을 되찾게 하라. 그런 다음 다시 일로 돌아가라.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '① Rest', t: [
          '<b>1</b>　빈칸 문장을 읽고, 무엇을 찾아야 하는지 파악한다. ‘______이 중요하다’고 했으므로 지문 내에서 중요하다고 서술하는 게 무엇인지 찾는다.',
          '<b>2</b>　빈칸 문장이 주제문이므로, 앞뒤 문맥을 통해서 빈칸에 들어갈 내용에 대한 단서를 찾아본다.',
          '<b>3</b>　빈칸 문장 바로 앞 문장에서 ‘휴식이 없으면 생산량이 줄어든다’라고 했고, 바로 뒤의 문장에서는 ‘휴식을 취하면 배터리(힘)를 충전하게 되어 일을 더 많이 할 수 있다’고 했으므로 ‘휴식’의 중요성을 서술하는 글인 것 같다.',
          '<b>4</b>　빈칸에 Rest를 넣어 글을 다시 읽어보니 자연스럽게 이어진다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 빈칸 문장을 읽고 필요한 것 파악: ‘무엇’이 중요한지 찾아야 한다.<br><b>2</b> 빈칸 문장이 주제문이므로 앞뒤 내용에서 단서를 찾는다.<br><b>3</b> Taking time off, Refresh, renew 등의 단서를 통해 빈칸에 들어갈 말을 추론한다.' }] },

    /* p.98 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Banksy is a mysterious graffiti artist. He became active in Bristol, UK, in the 1990s. We can find his works on the streets of Bristol, New York, London, and New Orleans. Many people regard him as an artistic genius, and his art raises an important question: {mark:Does it really matter who the artist is?} {mark:Nobody knows for sure who Banksy really is} except his close circle of friends. Banksy has kept this secret very carefully. Perhaps Banksy wants us to think deeply about the question. If the artist is ${BL('unknown', 6)}, we can look at the art and think about its meaning {mark:without the information we have about the artist}.` }], fn: '*graffiti (공공장소에 하는) 그래피티, 낙서', plain: true },
        { opts: ['famous', 'loyal', 'commercial', 'talented', 'unknown'], answer: 4 }],
      side: [{ h: 'Q1', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('If the artist is ______, we can look at the art and think about its meaning without the information we have about the artist.') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Banksy [v:is] a mysterious graffiti artist. / He [v:became] active in Bristol, UK, in the 1990s.', ko: '뱅크시는 베일에 싸인 그래피티 예술가이다. 그는 1990년대에 영국 브리스틀에서 활동을 시작했다.' },
        { en: 'We [v:can find] his works on the streets of Bristol, New York, London, and New Orleans.', ko: '우리는 브리스틀, 뉴욕, 런던, 뉴올리언스의 거리에서 그의 작품을 볼 수 있다.' },
        { en: 'Many people [v:regard] him as an artistic genius, / and his art [v:raises] an important question: / [v:Does] it really [v:matter] / who the artist [v:is]?', ko: '많은 사람들이 그를 예술적 천재로 여기며, 그의 예술은 중요한 질문을 던진다. 예술가가 누구인지가 정말 중요한가?' },
        { en: 'Nobody [v:knows] for sure / who Banksy really [v:is] / except his close circle of friends.', ko: '가까운 친구들 외에는 뱅크시가 실제로 누구인지 확실히 아는 사람이 없다.' },
        { en: 'Banksy [v:has kept] this secret very carefully. / Perhaps Banksy [v:wants] us [ti:to think] deeply about the question.', ko: '뱅크시는 이 비밀을 매우 조심스럽게 지켜 왔다. 어쩌면 뱅크시는 우리가 그 질문에 대해 깊이 생각하기를 바라는지도 모른다.' },
        { en: 'If the artist [v:is] unknown, / we [v:can look] at the art and [v:think] about its meaning / without the information ((we [v:have] about the artist)).', ko: '예술가가 알려져 있지 않으면, 우리는 예술가에 대해 가진 정보 없이 작품을 보고 그 의미를 생각할 수 있다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤ unknown', t: [
        '빈칸 문장 ‘예술가가 ______하면, 예술가에 대한 정보 없이 작품을 보고 그 의미를 생각할 수 있다’가 이 글의 주제문이다(Q1). 빈칸에는 예술가에 대한 정보가 없는 상태를 나타내는 말이 들어가야 한다.',
        `뱅크시의 예술은 ${E('Does it really matter who the artist is?')}(예술가가 누구인지가 정말 중요한가?)라는 질문을 던진다. 그리고 가까운 친구들 외에는 그가 누구인지 아무도 모르고, 뱅크시는 이 비밀을 조심스럽게 지켜 왔다고 한다.`,
        'Nobody knows for sure who Banksy really is를 한 단어로 말 바꿈한 ⑤ unknown(알려지지 않은)이 알맞다.',
        '① famous(유명한)는 정보가 없는 상태와 반대이다. ② 충성스러운, ③ 상업적인, ④ 재능 있는은 예술가가 누구인지 모르는 것과 관련이 없다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Ian, who is only six years old, was upset because he couldn’t watch his favorite TV show. His parents’ friends brought their three children over and they took over the TV. Ian asked his dad why it was okay for three people to be selfish and not let <b>him</b> watch his show. They all talked about it and the other kids said that {mark:it wasn’t right} for Ian to miss out on his show. They talked about how important it is to respect each other and find a solution that makes everyone happy. One kid suggested that maybe it’s better to let the three visitors watch their show because then three people would be happy instead of just one. But they all agreed that {mark:it wouldn’t be just} for Ian to miss out on his show. This triggered a discussion of ${BL('fairness', 6)} that dealt with more specific concerns the children had.` }], plain: true },
        { opts: ['fairness', 'happiness', 'friendship', 'recreation', 'cooperation'], answer: 0 }],
      side: [{ h: 'Q2', title: '이 글에서 굵게 표시한 ‘him’이 가리키는 것은?', t: `① Ian’s dad<br>② Ian<br>${A('정답 ②')}` }, { words: WORDS.p2 }],
      trans: [
        { en: 'Ian, who [v:is] only six years old, [v:was] upset / because he [v:couldn’t watch] his favorite TV show.', ko: '겨우 여섯 살인 Ian은 가장 좋아하는 TV 프로그램을 볼 수 없어서 속상했다.' },
        { en: 'His parents’ friends [v:brought] their three children over / and they [v:took over] the TV.', ko: '부모님의 친구들이 세 아이를 데려왔고, 그 아이들이 TV를 차지했다.' },
        { en: 'Ian [v:asked] his dad / why it [v:was] okay for three people [ti:to be] selfish and not [v:let] him watch his show.', ko: 'Ian은 아빠에게 세 사람이 이기적으로 굴면서 자기가 프로그램을 보지 못하게 하는 것이 왜 괜찮은지 물었다.' },
        { en: 'They all [v:talked] about it / and the other kids [v:said] / that it [v:wasn’t] right for Ian [ti:to miss out] on his show.', ko: '그들은 모두 그것에 대해 이야기했고, 다른 아이들은 Ian이 프로그램을 놓치는 것은 옳지 않다고 말했다.' },
        { en: 'They [v:talked] about / how important it [v:is] [ti:to respect] each other and [ti:find] a solution ((that [v:makes] everyone happy)).', ko: '그들은 서로를 존중하고 모두를 행복하게 하는 해결책을 찾는 것이 얼마나 중요한지에 대해 이야기했다.' },
        { en: 'One kid [v:suggested] / that maybe it[v:’s] better [ti:to let] the three visitors watch their show / because then three people [v:would be] happy instead of just one.', ko: '한 아이는 그러면 한 명이 아니라 세 명이 행복할 테니, 손님 세 명이 자기들 프로그램을 보게 하는 것이 더 나을지도 모른다고 제안했다.' },
        { en: 'But they all [v:agreed] / that it [v:wouldn’t be] just for Ian [ti:to miss out] on his show.', ko: '하지만 그들은 모두 Ian이 프로그램을 놓치는 것은 정당하지 않다는 데 동의했다.' },
        { en: 'This [v:triggered] a discussion of fairness ((that [v:dealt with] more specific concerns ((the children [v:had])))).', ko: '이것은 아이들이 가진 더 구체적인 관심사를 다루는 공정성에 관한 토론으로 이어졌다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '① fairness', t: [
        '빈칸 문장은 ‘이것이 ______에 관한 토론을 불러일으켰다’는 내용이다. 빈칸에는 아이들이 나눈 이야기의 중심 주제가 들어가야 한다.',
        'Ian은 세 사람이 이기적으로 굴면서 자기(him = Ian)가 프로그램을 보지 못하게 하는 것이 왜 괜찮은지 묻는다(Q2). 아이들은 Ian이 프로그램을 놓치는 것은 옳지 않다(it wasn’t right), 정당하지 않다(it wouldn’t be just)고 말한다.',
        '옳고 그름, 정당함에 대한 이야기를 종합하면 ① fairness(공정성)가 알맞다.',
        '② 행복은 한 아이가 세 명이 행복한 쪽을 제안할 때 나오지만, 결국 모두가 정당함을 기준으로 동의한다. ③ 우정, ④ 오락, ⑤ 협동은 토론의 중심이 아니다.'] }] }] },

    /* p.99 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Two psychologists wanted to see if they could motivate college students to exercise regularly. They divided the students into two groups, A and B, giving all the students written instructions for a regular exercise routine. Group A, however, received the instructions printed in {mark:a plain font designed for easy reading}; group B got them in a “Brush” font, which is {mark:unfamiliar and much harder to read}. After a few minutes, researchers asked the students if they were likely to start exercising regularly. {mark:Those in group A were much more willing} to make exercise a part of their day. Apparently, ${BL('explaining a process in a simple way', 14)} encourages people to take action.` }], plain: true },
        { opts: ['showing people excellent examples', 'explaining a process in a simple way', 'giving written rather than oral instructions', 'understanding the principles of working out', 'motivating people by praising whatever they do'], answer: 1, col: true }],
      side: [{ h: 'Q3', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('Apparently, ______ encourages people to take action.') }, { words: WORDS.p3 }],
      trans: [
        { en: 'Two psychologists [v:wanted] [ti:to see] / if they [v:could motivate] college students [ti:to exercise] regularly.', ko: '두 심리학자는 대학생들이 규칙적으로 운동하도록 동기를 부여할 수 있는지 알아보고 싶었다.' },
        { en: 'They [v:divided] the students into two groups, A and B, / [pt:giving] all the students written instructions for a regular exercise routine.', ko: '그들은 학생들을 A와 B 두 집단으로 나누고, 모든 학생에게 규칙적인 운동 일과에 대한 글로 된 지시문을 주었다.' },
        { en: 'Group A, however, [v:received] the instructions (([pt:printed] in a plain font (([pt:designed] for easy reading)))); / group B [v:got] them in a “Brush” font, / which [v:is] unfamiliar and much harder [ti:to read].', ko: '그런데 A 집단은 읽기 쉽게 만든 평범한 서체로 인쇄된 지시문을 받았고, B 집단은 낯설고 읽기 훨씬 어려운 ‘붓’ 서체로 된 지시문을 받았다.' },
        { en: 'After a few minutes, / researchers [v:asked] the students / if they [v:were] likely [ti:to start] [ger:exercising] regularly.', ko: '몇 분 뒤, 연구자들은 학생들에게 규칙적으로 운동을 시작할 것 같은지 물었다.' },
        { en: 'Those in group A [v:were] much more willing [ti:to make] exercise a part of their day.', ko: 'A 집단의 학생들이 운동을 하루 일과의 일부로 삼으려는 마음이 훨씬 더 컸다.' },
        { en: 'Apparently, / [ger:explaining] a process in a simple way [v:encourages] people [ti:to take] action.', ko: '확실히, 과정을 간단하게 설명하는 것은 사람들이 행동하도록 격려한다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '② explaining a process in a simple way', t: [
        `빈칸 문장 ${E('Apparently, ______ encourages people to take action.')}이 실험 결과를 정리하는 주제문이다(Q3). 사람들이 행동하게 만드는 것이 무엇인지 찾아야 한다.`,
        'A 집단은 읽기 쉬운 평범한 서체, B 집단은 낯설고 읽기 어려운 서체로 같은 운동 지시문을 받았다. 그 결과 A 집단이 운동을 시작하려는 마음이 훨씬 컸다.',
        '읽기 쉬운 서체로 쓴 지시문, 즉 같은 내용을 쉽게 전달한 것이 행동을 이끌었으므로 ② ‘과정을 간단하게 설명하는 것’이 알맞다.',
        '③ 두 집단 모두 글로 된 지시문을 받았으므로 글과 말을 비교한 실험이 아니다. ① 좋은 예 보여 주기, ④ 운동 원리 이해, ⑤ 칭찬은 실험에 나오지 않는다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Have you ever wondered what it would be like to live forever? Most people consider this impossible, but for one species of jellyfish, immortality is just another part of life. The “immortal jellyfish” is only about 5 millimeters long, smaller than your fingernail. What’s special about this kind of jellyfish is that it can {mark:reverse its life cycle by forcing its cells to become younger}. One of the benefits of changing its life cycle is that the jellyfish can survive periods when food is hard to find or conditions are dangerous. By ${BL('returning to its early stage', 11)}, this jellyfish can wait out these harsh conditions and return to life again when conditions are better.` }], fn: '*jellyfish 해파리　**immortality 불멸, 영원히 없어지지 않음', plain: true },
        { opts: ['hiding in safer places', 'saving food and energy', 'returning to its early stage', 'depending on other species', 'moving as carefully as possible'], answer: 2, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 장수하는 방법<br>② 죽지 않는 해파리<br>③ 수명과 음식의 관계<br>${A('정답 ②')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'Have you ever [v:wondered] / what it [v:would be] like [ti:to live] forever?', ko: '영원히 산다는 것이 어떨지 궁금해 본 적이 있는가?' },
        { en: 'Most people [v:consider] this impossible, / but for one species of jellyfish, / immortality [v:is] just another part of life.', ko: '대부분의 사람들은 이것을 불가능하다고 여기지만, 한 해파리 종에게 불멸은 삶의 또 다른 일부일 뿐이다.' },
        { en: 'The “immortal jellyfish” [v:is] only about 5 millimeters long, / smaller than your fingernail.', ko: '‘불멸의 해파리’는 길이가 약 5밀리미터밖에 되지 않아 손톱보다 작다.' },
        { en: '((What[v:’s] special about this kind of jellyfish)) [v:is] / that it [v:can reverse] its life cycle / by [ger:forcing] its cells [ti:to become] younger.', ko: '이 해파리의 특별한 점은 세포를 강제로 더 어려지게 해서 생명주기를 거꾸로 돌릴 수 있다는 것이다.' },
        { en: 'One of the benefits of [ger:changing] its life cycle [v:is] / that the jellyfish [v:can survive] periods ((when food [v:is] hard [ti:to find] or conditions [v:are] dangerous)).', ko: '생명주기를 바꾸는 것의 이점 중 하나는 이 해파리가 먹이를 찾기 어렵거나 환경이 위험한 시기에도 살아남을 수 있다는 것이다.' },
        { en: 'By [ger:returning] to its early stage, / this jellyfish [v:can wait out] these harsh conditions / and [v:return] to life again / when conditions [v:are] better.', ko: '초기 단계로 돌아감으로써, 이 해파리는 혹독한 환경이 끝날 때까지 기다렸다가 환경이 나아지면 다시 삶으로 돌아올 수 있다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③ returning to its early stage', t: [
        '글의 소재는 영원히 사는 ‘불멸의 해파리’, 즉 죽지 않는 해파리이다(Q4).',
        '빈칸 문장은 ‘______함으로써, 이 해파리는 혹독한 환경을 견디고 환경이 나아지면 다시 삶으로 돌아온다’는 내용이다. 해파리가 혹독한 환경을 견디는 방법을 찾아야 한다.',
        `단서는 앞에 있다. ${E('it can reverse its life cycle by forcing its cells to become younger')}(세포를 더 어려지게 해서 생명주기를 거꾸로 돌릴 수 있다)를 말 바꿈한 ③ ‘초기 단계로 돌아감으로써’가 알맞다.`,
        '① 안전한 곳에 숨기, ② 먹이와 에너지 아끼기, ④ 다른 종에 의존하기, ⑤ 조심스럽게 움직이기는 생명주기를 거꾸로 돌린다는 내용과 관련이 없다.'] }] }] }
  ]
};
