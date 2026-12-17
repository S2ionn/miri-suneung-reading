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
        { ko: '당신이 책을 쓴다고 상상해 보라. 당신은 책을 쓰는 데 보통 시간당 1,000단어를 입력할 수 있다. 이것은 처음 두 시간 동안은 잘 되어서 당신은 시간당 1,000단어를 입력한다. 하지만, 3시간째에는 당신은 피곤해져서 500단어만을 입력한다. 그것은 평상시 당신의 생산량보다 500단어가 더 적다!' },
        { ko: '휴식을 취하지 않으면 생산량은 시간이 지날수록 감소한다. 휴식은 중요하다. 휴식을 취하면 당신의 배터리(힘)를 충전하게 되어, 다시 일하러 돌아갔을 때 일을 더 많이 할 수 있다.' },
        { ko: '당신 자신, 즉 당신의 몸, 마음, 그리고 정신이 생기와 힘을 되찾게 하라. 그러고 나서 일하러 돌아가라.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '① Rest', t: [
          '빈칸 문장으로 보아, ‘무엇’이 중요한지 찾아야 한다.',
          '빈칸 앞 문장에서 휴식을 취하지 않으면 일의 생산량이 줄어든다고 했고, 빈칸 뒤에서는 휴식을 취하면 힘을 얻어 더 많은 일을 할 수 있다고 하며 휴식의 중요성을 강조하고 있다.',
          '따라서 빈칸에 들어갈 말로 가장 적절한 것은 ①이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 빈칸 문장을 읽고 필요한 것 파악: ‘무엇’이 중요한지 찾아야 한다.<br><b>2</b> 빈칸 문장이 주제문이므로 앞뒤 내용에서 단서를 찾는다.<br><b>3</b> Taking time off, Refresh, renew 등의 단서를 통해 빈칸에 들어갈 말을 추론한다.' }] },

    /* p.98 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Banksy is a mysterious graffiti artist. He became active in Bristol, UK, in the 1990s. We can find his works on the streets of Bristol, New York, London, and New Orleans. Many people regard him as an artistic genius, and his art raises an important question: {mark:Does it really matter who the artist is?} {mark:Nobody knows for sure who Banksy really is} except his close circle of friends. Banksy has kept this secret very carefully. Perhaps Banksy wants us to think deeply about the question. If the artist is ${BL('unknown', 6)}, we can look at the art and think about its meaning {mark:without the information we have about the artist}.` }], fn: '*graffiti (공공장소에 하는) 그래피티, 낙서', plain: true },
        { opts: ['famous', 'loyal', 'commercial', 'talented', 'unknown'], answer: 4 }],
      side: [{ h: 'Q1', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('If the artist is ______, we can look at the art and think about its meaning without the information we have about the artist.') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Banksy [v:is] a mysterious graffiti artist. / He [v:became] active in Bristol, UK, in the 1990s.', ko: '뱅크시는 베일에 휩싸인 그래피티 예술가다. 그는 1990년대에 영국 브리스틀에서 활발하게 활동했다.' },
        { en: 'We [v:can find] his works on the streets of Bristol, New York, London, and New Orleans.', ko: '우리는 브리스틀, 뉴욕, 런던, 뉴올리언스의 거리에서 그의 작품을 발견할 수 있다.' },
        { en: 'Many people [v:regard] him as an artistic genius, / and his art [v:raises] an important question: / [v:Does] it really [v:matter] / who the artist [v:is]?', ko: '많은 사람들이 그를 예술적 천재로 여기고 있으며, 그의 예술은 ‘(작품을 그린) 예술가가 누구인지가 정말로 중요한가?’라는 중요한 질문을 제기한다.' },
        { en: 'Nobody [v:knows] for sure / who Banksy really [v:is] / except his close circle of friends.', ko: '주변의 친한 친구들을 제외하고는 뱅크시가 실제로 누구인지 확실히 알지 못한다.' },
        { en: 'Banksy [v:has kept] this secret very carefully. / Perhaps Banksy [v:wants] us [ti:to think] deeply about the question.', ko: '뱅크시는 매우 조심스럽게 이 비밀을 지켜왔다. 어쩌면 뱅크시는 우리가 그 질문에 대해 깊이 생각해보기를 원하는지 모른다.' },
        { en: 'If the artist [v:is] unknown, / we [v:can look] at the art and [v:think] about its meaning / without the information ((we [v:have] about the artist)).', ko: '만약 예술가가 알려져 있지 않다면, 우리는 작가에 대한 정보가 없어도 그 작품을 들여다보고 그것의 의미에 관해 생각할 수 있을 것이다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤ unknown', t: [
          '빈칸 문장으로 보아, 예술가가 ‘어떠하면’ 우리가 예술 자체에 집중할 수 있는지를 찾아야 한다.',
          '뱅크시는 자신의 작품을 통해 작가가 누구인지가 중요한 것은 아니라는 메시지를 준다고 했고, 천재 예술가로 알려졌음에도 그를 아는 사람은 거의 없다고 했다.',
          '이러한 내용을 종합했을 때 빈칸에 들어갈 말로 가장 적절한 것은 ⑤이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Ian, who is only six years old, was upset because he couldn’t watch his favorite TV show. His parents’ friends brought their three children over and they took over the TV. Ian asked his dad why it was okay for three people to be selfish and not let <b>him</b> watch his show. They all talked about it and the other kids said that {mark:it wasn’t right} for Ian to miss out on his show. They talked about how important it is to respect each other and find a solution that makes everyone happy. One kid suggested that maybe it’s better to let the three visitors watch their show because then three people would be happy instead of just one. But they all agreed that {mark:it wouldn’t be just} for Ian to miss out on his show. This triggered a discussion of ${BL('fairness', 6)} that dealt with more specific concerns the children had.` }], plain: true },
        { opts: ['fairness', 'happiness', 'friendship', 'recreation', 'cooperation'], answer: 0 }],
      side: [{ h: 'Q2', title: '이 글에서 굵게 표시한 ‘him’이 가리키는 것은?', t: `① Ian’s dad<br>② Ian<br>${A('정답 ②')}` }, { words: WORDS.p2 }],
      trans: [
        { en: 'Ian, who [v:is] only six years old, [v:was] upset / because he [v:couldn’t watch] his favorite TV show.', ko: '겨우 여섯 살인 이안은 자신이 가장 좋아하는 TV 쇼를 볼 수 없어서 속상했다.' },
        { en: 'His parents’ friends [v:brought] their three children over / and they [v:took over] the TV.', ko: '그의 부모님의 친구들이 세 자녀를 데려왔고 그들이 TV를 장악했다.' },
        { en: 'Ian [v:asked] his dad / why it [v:was] okay for three people [ti:to be] selfish and not [v:let] him watch his show.', ko: '이안은 아빠에게 세 사람이 이기적이어서 자신에게 쇼를 보게 해주지 않는 것이 왜 괜찮은지 물었다.' },
        { en: 'They all [v:talked] about it / and the other kids [v:said] / that it [v:wasn’t] right for Ian [ti:to miss out] on his show.', ko: '그들 모두는 이 문제에 대해 얘기했고 다른 아이들은 이안이 그의 쇼를 놓치는 것은 옳지 않다고 말했다.' },
        { en: 'They [v:talked] about / how important it [v:is] [ti:to respect] each other and [ti:find] a solution ((that [v:makes] everyone happy)).', ko: '그들은 서로를 존중하고 모두를 행복하게 해주는 해결책을 찾는 것이 얼마나 중요한지에 대해 얘기했다.' },
        { en: 'One kid [v:suggested] / that maybe it[v:’s] better [ti:to let] the three visitors watch their show / because then three people [v:would be] happy instead of just one.', ko: '한 아이는 아마 세 손님에게 자신들의 쇼를 보게 해주는 것이 더 나을지도 모른다고 말했는데, 그러면 단 한 사람 대신에 세 사람이 행복할 것이기 때문이었다.' },
        { en: 'But they all [v:agreed] / that it [v:wouldn’t be] just for Ian [ti:to miss out] on his show.', ko: '그러나 그들은 이안이 자신의 쇼를 못 보는 것은 정당하지 않으리라는 점에 모두 동의했다.' },
        { en: 'This [v:triggered] a discussion of fairness ((that [v:dealt with] more specific concerns ((the children [v:had])))).', ko: '이것은 그 어린이들이 가지고 있던 더 구체적인 관심사를 다루는 공정성에 대한 토론을 촉발시켰다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '① fairness', t: [
          '빈칸 문장으로 보아, ‘무엇’에 대한 토론이 촉발되었는지 찾아야 한다.',
          '본문의 어린이들은 세 사람을 위하여 한 사람이 무조건 희생하는 게 정당한지, 모두가 존중받고 행복해질 수 있는 해법은 없는지에 대해 논했으므로, 이러한 토론 주제를 담은 개념인 ①이 빈칸에 들어갈 말로 가장 적절하다.',
          '<b>오답확인</b> ②, ④ 글에서 언급된 TV show, happy로 연상할 수 있는 오답 선지이다.'] }] }] },

    /* p.99 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Two psychologists wanted to see if they could motivate college students to exercise regularly. They divided the students into two groups, A and B, giving all the students written instructions for a regular exercise routine. Group A, however, received the instructions printed in {mark:a plain font designed for easy reading}; group B got them in a “Brush” font, which is {mark:unfamiliar and much harder to read}. After a few minutes, researchers asked the students if they were likely to start exercising regularly. {mark:Those in group A were much more willing} to make exercise a part of their day. Apparently, ${BL('explaining a process in a simple way', 14)} encourages people to take action.` }], plain: true },
        { opts: ['showing people excellent examples', 'explaining a process in a simple way', 'giving written rather than oral instructions', 'understanding the principles of working out', 'motivating people by praising whatever they do'], answer: 1, col: true }],
      side: [{ h: 'Q3', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('Apparently, ______ encourages people to take action.') }, { words: WORDS.p3 }],
      trans: [
        { en: 'Two psychologists [v:wanted] [ti:to see] / if they [v:could motivate] college students [ti:to exercise] regularly.', ko: '두 심리학자는 자신들이 대학생들에게 규칙적으로 운동하도록 동기를 부여할 수 있는지 알아보고자 했다.' },
        { en: 'They [v:divided] the students into two groups, A and B, / [pt:giving] all the students written instructions for a regular exercise routine.', ko: '그들은 대학생들을 A와 B, 두 그룹으로 나눈 뒤, 모든 학생들에게 글로 적힌 규칙적인 운동 일과 지시문을 주었다.' },
        { en: 'Group A, however, [v:received] the instructions (([pt:printed] in a plain font (([pt:designed] for easy reading)))); / group B [v:got] them in a “Brush” font, / which [v:is] unfamiliar and much harder [ti:to read].', ko: '그런데 A그룹은 쉽게 읽을 수 있도록 디자인된 평범한 서체로 인쇄한 지시문을 받았으며, B그룹은 익숙하지 않고 읽기도 훨씬 어려운 ‘붓글씨’체로 된 지시문을 받았다.' },
        { en: 'After a few minutes, / researchers [v:asked] the students / if they [v:were] likely [ti:to start] [ger:exercising] regularly.', ko: '몇 분 뒤에 연구자들은 학생들에게 이제부터 운동을 규칙적으로 할 것 같은지 물었다.' },
        { en: 'Those in group A [v:were] much more willing [ti:to make] exercise a part of their day.', ko: 'A그룹 학생들은 운동을 자신들의 하루 일과의 일부로 삼으려는 의지가 (B그룹보다) 훨씬 강했다.' },
        { en: 'Apparently, / [ger:explaining] a process in a simple way [v:encourages] people [ti:to take] action.', ko: '확실히, 쉬운 방식으로 과정을 설명하는 것이 사람들에게 행동을 취하도록 격려한다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '② explaining a process in a simple way', t: [
          '빈칸 문장으로 보아, 사람들이 행동을 취하도록 격려하는 것이 ‘무엇’인지를 찾아야 한다.',
          '실험의 과정과 결과가 뚜렷이 드러난 글로, 읽기 쉬운 글씨체로 지시문을 받은 A그룹 학생들이 읽기 어려운 글씨체로 된 지시문을 받은 B그룹 학생들보다 운동하고자 하는 의지를 강하게 보였다는 내용이다.',
          '따라서 빈칸에 들어갈 말로 가장 적절한 것은 ②이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Have you ever wondered what it would be like to live forever? Most people consider this impossible, but for one species of jellyfish, immortality is just another part of life. The “immortal jellyfish” is only about 5 millimeters long, smaller than your fingernail. What’s special about this kind of jellyfish is that it can {mark:reverse its life cycle by forcing its cells to become younger}. One of the benefits of changing its life cycle is that the jellyfish can survive periods when food is hard to find or conditions are dangerous. By ${BL('returning to its early stage', 11)}, this jellyfish can wait out these harsh conditions and return to life again when conditions are better.` }], fn: '*jellyfish 해파리　**immortality 불멸, 영원히 없어지지 않음', plain: true },
        { opts: ['hiding in safer places', 'saving food and energy', 'returning to its early stage', 'depending on other species', 'moving as carefully as possible'], answer: 2, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① 장수하는 방법<br>② 죽지 않는 해파리<br>③ 수명과 음식의 관계<br>${A('정답 ②')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'Have you ever [v:wondered] / what it [v:would be] like [ti:to live] forever?', ko: '당신은 영원히 사는 것이 어떤 것일지 생각해본 적이 있는가?' },
        { en: 'Most people [v:consider] this impossible, / but for one species of jellyfish, / immortality [v:is] just another part of life.', ko: '대부분의 사람은 이것이 불가능하다고 생각하지만, 해파리의 한 종에게 있어 불멸은 삶의 또 다른 일부일 뿐이다.' },
        { en: 'The “immortal jellyfish” [v:is] only about 5 millimeters long, / smaller than your fingernail.', ko: '‘죽지 않는 해파리’는 길이가 당신의 손톱보다 작은 약 5밀리미터 정도에 불과하다.' },
        { en: '((What[v:’s] special about this kind of jellyfish)) [v:is] / that it [v:can reverse] its life cycle / by [ger:forcing] its cells [ti:to become] younger.', ko: '이러한 종류의 해파리에 대한 특이한 점은 세포를 강제로 더 젊게 만들어 생명주기를 뒤바꿀 수 있다는 점이다.' },
        { en: 'One of the benefits of [ger:changing] its life cycle [v:is] / that the jellyfish [v:can survive] periods ((when food [v:is] hard [ti:to find] or conditions [v:are] dangerous)).', ko: '생명주기를 변화시키는 것의 이점 중 한 가지는, 먹이를 구하기 어렵거나 주변 환경이 위험한 시기에 해파리가 살아남을 수 있다는 점이다.' },
        { en: 'By [ger:returning] to its early stage, / this jellyfish [v:can wait out] these harsh conditions / and [v:return] to life again / when conditions [v:are] better.', ko: '해파리는 자신의 초기 단계로 되돌아감으로써 이런 혹독한 환경을 견뎌내고, 주변 환경이 좋아질 때 되살아날 수 있다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③ returning to its early stage', t: [
          '빈칸 문장으로 보아, 죽지 않는 해파리가 ‘어떻게’ 어려운 환경에서 살아남는지 찾아야 한다.',
          '네 번째 문장부터 이에 대해 설명하는데, 이 해파리는 세포를 강제로 젊게 만들어 생명주기를 되돌려서 불멸의 삶을 살 수 있다고 했다.',
          '따라서 빈칸에 들어갈 말로 가장 적절한 것은 ③이다.'] }] }] }
  ]
};
