/* 미리 수능 영어 기초 독해 · Chapter 6 유형 16 어휘 (p.136~139)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   BOX(a, b, 정답) 는 네모 어휘, 정답 쪽에 정답 확인 때 형광펜. 밑줄 어휘는 <u>
   정답·Q 답은 정답 및 해설(p.39~40) 기준, 이 유형은 책에 CHECK UP 이 없다 */
const WORDS = {
  taste: [['script', '대본, 원고'], ['rush', '(급히) 서두르다'], ['freeze up', '(컴퓨터가 고장으로 작동이) 멈추다, 동결되다'], ['speed up', '속도를 올리다'], ['cursor', '(컴퓨터의) 커서'],
          ['in a panic', '허둥지둥, 공황상태에서'], ['consultant', '전문가, 상담가'], ['turn out', '~이 밝혀지다[드러나다]'], ['heal', '고치다, 치료하다'], ['breakdown', '고장'], ['appear', '나타나다'],
          ['remove', '제거하다'], ['mechanic', '정비사'], ['regular', '정기적인'], ['checkup', '점검'], ['expect', '기대하다, 예상하다'], ['normally', '정상적으로 (↔ abnormally 비정상적으로)']],
  p1: [['smoking', '흡연, 담배 피우기'], ['<i>cf.</i> smoker', '흡연자'], ['addiction to A', 'A에 대한 중독'], ['<i>cf.</i> addicted', '중독된'], ['tobacco', '담배'], ['factor', '요인'],
       ['attract A to B', 'A를 B로 유인하다'], ['teens', '십대들'], ['imitate', '흉내 내다; 모방하다'], ['include', '포함하다'], ['be likely to-v', 'v할 가능성이 있다'], ['sickness', '질병'],
       ['nevertheless', '그럼에도 불구하고'], ['unfortunately', '불행하게도, 유감스럽게도'], ['hopeless', '절망적인'], ['quit', '끊다; 그만두다'], ['worth', '~할 가치가 있는']],
  p2: [['trend', '유행, 동향'], ['strongly', '강경하게'], ['oppose', '반대하다'], ['argue', '주장하다; 언쟁을 하다'], ['retire', '퇴직[은퇴]하다'], ['dress casually', '격식을 차리지 않은 차림을 하다'],
       ['<i>cf.</i> casual', '격식을 차리지 않은; 평상시의'], ['damage', '훼손하다'], ['employer', '고용주'], ['professional', '전문적인; 전문가의'], ['client', '고객'], ['present', '보여주다; 제시하다'],
       ['critic', '비판하는 사람; 비평가'], ['standard', '수준, 기준']],
  p3: [['dependent', '의존하는'], ['automatically', '자동으로'], ['informed', '많이[잘] 아는, 소식통의'], ['exposure', '노출'], ['conflict', '갈등, 충돌'], ['rarely', '거의[좀처럼] ~ 않다'],
       ['consume', '소비하다'], ['<i>cf.</i> consumption', '소비'], ['violence', '폭력(성)'], ['distressing', '괴로움을 주는, 고통스러운'], ['guilty', '죄책감이 드는'], ['helplessness', '무력감'],
       ['selective', '까다로운, 선별하는']],
  p4: [['copy', '베끼다'], ['by hand', '손으로'], ['have access to A', 'A에 접근할 수 있다'], ['exist', '존재하다'], ['carve', '(글씨를) 새기다; 조각하다'], ['metal', '금속의'], ['cheaply', '저렴하게'],
       ['efficiently', '효율적으로'], ['remarkable', '주목할 만한, 놀라운'], ['progress', '발전; 진전'], ['owe to A', 'A 덕분이다']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const BOX = (a, b, ok) => `<span style="border:1.5px solid currentColor;padding:0 6px;white-space:nowrap">${ok === 0 ? `{mark:${a}}` : a} / ${ok === 1 ? `{mark:${b}}` : b}</span>`;
const ABC = (a, b, c) => [a, b, c].join('　……　');
const SPOTS = ['', '', '', '', ''];  /* opts 가 ①~⑤ 를 붙인다 */

const UNIT = {
  id: 'type16',
  look: 'v2 bookpage',
  title: 'Chapter 6 유형 16 어휘',
  slides: [
    { type: 'cover', chapter: 'Chapter 6 · 세부 내용 이해 및 기타', title: ['유형 16', '{t:어휘}'],
      book: '미리 수능 영어 기초 독해 · p.136~139' },

    /* p.136 */
    { type: 'page', sec: ['16', '어휘'],
      blocks: [
        { list: ['글에서 어휘가 문맥에 맞게 적절히 쓰였는지를 묻는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['(A), (B), (C)의 각 네모 안에서 문맥에 맞는 낱말로 가장 적절한 것은?', '다음 글의 밑줄 친 부분 중, 문맥상 낱말의 쓰임이 적절하지 않은 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '이 유형은 네모 어휘와 밑줄 어휘 두 가지 유형으로 출제가 돼.<br>먼저, <b>네모 어휘</b>는 글에 총 세 개의 네모가 주어지는데, 각 네모 안에 제시된 두 낱말 중 문맥상 적절한 하나를 고르는 유형이야.'],
          ['g', '그럼 네모 어휘의 선지는 주로 어떤 단어들로 구성되나요?'],
          ['t', '<b>반대 뜻</b>을 가진 단어들이 하나의 네모에 같이 나오는 경우가 많아. 간혹 <b>철자나 발음이 비슷한</b> 단어끼리 같이 나오기도 하고.<br>그러니까 평소에 반의어와 유사 어휘를 잘 알아두는 게 중요해.']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['g', '아, 그렇군요! 그리고 <b>밑줄 어휘</b>는 밑줄 그어진 다섯 개 단어 중에 쓰임이 적절하지 않은 하나를 고르는 거겠네요? 어법 유형처럼요.<br>그런데 밑줄 어휘는 어떤 선지가 주로 정답이 되나요?'],
          ['t', '밑줄 어휘 문제도 원래 쓰여야 하는 단어와 <b>반대되는 뜻</b>을 가진 단어가 정답인 경우가 많아. 예를 들어, increase(증가하다)가 쓰여야 하는데 decrease(감소하다)가 쓰인 경우처럼 말이지.'],
          ['g', '그럼 밑줄 어휘도 반의어를 많이 알아두는 게 도움이 되겠네요.'],
          ['t', '그렇지. 또, 글의 전체 내용을 잘 파악해서 제시된 어휘가 문맥상 적절한지 판단할 수 있어야 해.']] }] },

    /* p.137 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '(A), (B), (C)의 각 네모 안에서 문맥에 맞는 낱말로 가장 적절한 것은?' },
        { pas: [{ en: `I had just finished writing a TV script and was rushing to print it. Then, suddenly my computer (A) ${BOX('froze', 'sped up', 0)}. No cursor. No script. No nothing. In a panic, I called my friend Neil, a computer consultant. It turned out that I had bad spyware, and that’s what was (B) ${BOX('healing', 'causing', 1)} my computer’s breakdown. He asked if my machine was slow, and if a new toolbar had suddenly appeared. I’m not exactly sure how I got it, but Neil removed it. We take our cars to the mechanic for regular checkups. Why do we expect our computers to run (C) ${BOX('normally', 'abnormally', 0)} without the same care?` }], src: '모의 응용', fn: '*spyware 스파이웨어 ((컴퓨터 내부에 잠입하여 개인정보를 빼내는 소프트웨어))　**toolbar (컴퓨터의) 툴바', plain: true },
        { opts: [ABC('froze', 'healing', 'normally'), ABC('froze', 'causing', 'abnormally'), ABC('froze', 'causing', 'normally'), ABC('sped', 'healing', 'normally'), ABC('sped', 'healing', 'abnormally')], answer: 2, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '나는 막 TV 대본 쓰기를 마치고 서둘러 인쇄하려던 참이었다. 그때 갑자기 컴퓨터가 멈췄다. 커서도 없고, 대본도 없고, 아무것도 없었다. 허둥지둥 나는 컴퓨터 전문가인 친구 Neil에게 전화했다.' },
        { ko: '알고 보니 내 컴퓨터에 악성 스파이웨어가 있었고, 그것이 컴퓨터 고장을 일으키고 있었다. 그는 내 컴퓨터가 느렸는지, 새 툴바가 갑자기 나타났는지 물었다. 내가 어떻게 그것에 감염되었는지 정확히 모르겠지만, Neil이 그것을 없애 주었다.' },
        { ko: '우리는 정기 점검을 위해 차를 정비사에게 맡긴다. 왜 우리는 같은 관리도 하지 않으면서 컴퓨터가 정상적으로 작동하기를 기대하는가?' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③ froze …… causing …… normally', t: [
          '<b>1</b>　글을 읽으면서 내용을 파악한다. (A)에서는 TV 대본을 인쇄하려고 했을 때 컴퓨터가 작동을 멈추었는지 속도가 빨라졌는지 골라야 한다. 바로 뒤에서 커서도, 대본도, 아무것도 없다(No cursor. No script. No nothing.)고 했으므로 작동을 ‘멈추었다(froze up)’는 것이 적절하다.',
          '<b>2</b>　(B)에서는 악성 스파이웨어가 컴퓨터 고장을 고쳤는지, 고장을 일으켰는지 골라야 한다. 악성 스파이웨어이므로 고장을 ‘일으켰다(causing)’는 말이 와야 자연스럽다.',
          '<b>3</b>　(C)에서는 ‘정기적으로 점검하지도 않으면서 왜 컴퓨터가 ‘어떠하게’ 작동하길 기대하는가?’라고 했으므로 여기에는 ‘정상적으로(normally)’라는 말이 적절하다.',
          '<b>4</b>　따라서 (A)에 froze, (B)에 causing, (C)에 normally를 쓰는 게 자연스럽다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 글을 읽으면서 내용을 파악한다.<br><b>2</b> (A), (B), (C) 각각 서로 반대 의미를 갖는 단어가 짝지어져 있다.<br><b>3</b> 문맥에 맞는 단어를 고른다.' }] },

    /* p.138 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 밑줄 친 부분 중, 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { pas: [{ en: 'Smoking in movies and on TV has led many people into addiction to tobacco. That it can look “cool” on screen is one of the main factors that ① <u>attracts</u> young people to smoking. Teens want to ② <u>imitate</u> their favorite stars, and that includes smoking if the star is a smoker. Also, kids who see their parents smoking are ③ <u>more</u> likely to become smokers themselves. Children need to be taught that smoking may look cool but is actually a kind of sickness. Nevertheless, those who have ④ <u>unfortunately</u> become addicted {mark:need not feel hopeless}. Though not easy, quitting smoking is very much ⑤ <u>{mark:impossible}</u> and worth the effort.' }], plain: true },
        { opts: SPOTS, answer: 4 }],
      side: [{ h: 'Q1', title: '밑줄 친 부분 중 문맥상 적절하지 않은 말을 바르게 고치시오.', t: A('impossible → possible') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Smoking in movies and on TV [v:has led] many people into addiction to tobacco.', ko: '영화와 TV 속 흡연은 많은 사람들을 담배 중독으로 이끌어 왔다.' },
        { en: 'That it [v:can look] “cool” on screen [v:is] one of the main factors ((that [v:attracts] young people to smoking)).', ko: '흡연이 화면에서 ‘멋있어’ 보일 수 있다는 것은 젊은이들을 흡연으로 끌어들이는 주요 요인 중 하나이다.' },
        { en: 'Teens [v:want] [ti:to imitate] their favorite stars, / and that [v:includes] smoking / if the star [v:is] a smoker.', ko: '십대들은 좋아하는 스타를 따라 하고 싶어 하고, 그 스타가 흡연자라면 흡연도 따라 하게 된다.' },
        { en: 'Also, / kids ((who [v:see] their parents [pt:smoking])) [v:are] more likely [ti:to become] smokers themselves.', ko: '또한 부모가 담배 피우는 것을 보는 아이들은 자신도 흡연자가 될 가능성이 더 높다.' },
        { en: 'Children [v:need] [ti:to be taught] / that smoking [v:may look] cool / but [v:is] actually a kind of sickness.', ko: '아이들은 흡연이 멋있어 보일지 몰라도 사실은 일종의 병이라는 것을 배워야 한다.' },
        { en: 'Nevertheless, / those ((who [v:have] unfortunately [v:become] addicted)) [v:need not feel] hopeless.', ko: '그럼에도 불구하고, 불행히도 중독된 사람들이 절망할 필요는 없다.' },
        { en: 'Though not easy, / [ger:quitting] smoking [v:is] very much possible and worth the effort.', ko: '쉽지는 않지만, 담배를 끊는 것은 충분히 가능하고 노력할 가치가 있다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤', t: [
        '앞 문장에서 중독된 사람들이 절망할 필요는 없다(need not feel hopeless)고 했고, 뒤에서 노력할 가치가 있다(worth the effort)고 했다. 따라서 담배를 끊는 것은 ‘불가능한’ 것이 아니라 ‘가능한’ 것이어야 하므로 ⑤ impossible을 possible로 고쳐야 한다(Q1).',
        '① 멋있어 보이는 것이 젊은이들을 흡연으로 끌어들인다. ② 십대들은 좋아하는 스타를 따라 한다. ③ 부모가 담배 피우는 것을 본 아이들은 흡연자가 될 가능성이 더 높다. ④ 불행히도 중독된 사람들이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 밑줄 친 부분 중, 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { pas: [{ en: 'Even though dressing down is popular, many people don’t like this trend. Some workers who are strongly ① <u>opposed</u> argue that “they can dress down when they retire.” Others say that dressing casually ― even for one day ― ② <u>damages</u> an employer’s professional image. “We had some important clients come in on a Friday,” says another worker. “These people dressed in navy suits. Our people dressed way down. I thought it sent the ③ <u>wrong</u> message about our company.” If your company wants to present a positive professional image, suits, ties, and dresses are ④ <u>{mark:worse}</u> than casual clothes. According to these critics, dressing down at work is one of the signs that society’s standards are getting ⑤ <u>lower</u>.' }], fn: '*dress down 간편한 옷을 입다', plain: true },
        { opts: SPOTS, answer: 3 }],
      side: [{ h: 'Q2', title: '밑줄 친 부분 중 문맥상 적절하지 않은 말을 바르게 고치시오.', t: A('worse → better') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Even though [ger:dressing] down [v:is] popular, / many people [v:don’t like] this trend.', ko: '간편한 옷차림이 유행이지만, 많은 사람들은 이 유행을 좋아하지 않는다.' },
        { en: 'Some workers ((who [v:are] strongly opposed)) [v:argue] / that “they [v:can dress] down when they [v:retire].”', ko: '강하게 반대하는 몇몇 직원들은 “간편한 옷은 은퇴하고 나서 입으면 된다”고 주장한다.' },
        { en: 'Others [v:say] / that [ger:dressing] casually ― even for one day ― [v:damages] an employer’s professional image.', ko: '다른 사람들은 단 하루라도 격식 없이 옷을 입는 것이 고용주의 전문적인 이미지를 훼손한다고 말한다.' },
        { en: '“We [v:had] some important clients come in on a Friday,” / [v:says] another worker.', ko: '“금요일에 중요한 고객 몇 분이 오셨어요.”라고 또 다른 직원이 말한다.' },
        { en: '“These people [v:dressed] in navy suits. / Our people [v:dressed] way down. / I [v:thought] / it [v:sent] the wrong message about our company.”', ko: '“그분들은 남색 정장을 입었어요. 우리 직원들은 아주 편하게 입었고요. 그게 우리 회사에 대해 잘못된 메시지를 준다고 생각했어요.”' },
        { en: 'If your company [v:wants] [ti:to present] a positive professional image, / suits, ties, and dresses [v:are] better than casual clothes.', ko: '회사가 긍정적이고 전문적인 이미지를 보여 주고 싶다면, 정장, 넥타이, 원피스가 편한 옷보다 낫다.' },
        { en: 'According to these critics, / [ger:dressing] down at work [v:is] one of the signs / that society’s standards [v:are getting] lower.', ko: '이렇게 비판하는 사람들에 따르면, 직장에서 간편하게 입는 것은 사회의 기준이 낮아지고 있다는 징후 중 하나이다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '④', t: [
        '이 글은 직장에서 간편한 옷을 입는 유행을 반대하는 사람들의 의견이다. 긍정적이고 전문적인 이미지를 보여 주려면 정장, 넥타이, 원피스가 편한 옷보다 ‘더 나쁜’ 것이 아니라 ‘더 나은’ 것이어야 하므로 ④ worse를 better로 고쳐야 한다(Q2).',
        '① 유행에 강하게 반대한다. ② 격식 없는 옷차림이 이미지를 훼손한다. ③ 잘못된 메시지를 준다. ⑤ 사회의 기준이 낮아지고 있다.'] }] }] },

    /* p.139 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 밑줄 친 부분 중, 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { pas: [{ en: 'How often do you watch or listen to the news? If you find yourself feeling ① <u>dependent</u> on it, checking it almost automatically, it might be time to question whether you’re addicted to the news. While staying informed seems important, constant news exposure has ② <u>negative</u> effects. News often focuses on conflicts, rarely on ③ <u>good</u> events. So, if you consume too much news, you might start to believe that there’s more violence than love in the world, which can be harmful to your mental health. Distressing news can make you feel worried, sad, and guilty for not being able to do something about it, leading to a sense of ④ <u>helplessness</u>. If you find yourself in this situation, try to ⑤ <u>{mark:increase}</u> your news consumption. Be selective about what you watch or listen to, and {mark:consider getting your news just once a day}.' }], plain: true },
        { opts: SPOTS, answer: 4 }],
      side: [{ h: 'Q3', title: '밑줄 친 부분 중 문맥상 적절하지 않은 말을 바르게 고치시오.', t: A('increase → decrease 또는 limit') }, { words: WORDS.p3 }],
      trans: [
        { en: 'How often [v:do] you [v:watch] or [v:listen] to the news?', ko: '뉴스를 얼마나 자주 보거나 듣는가?' },
        { en: 'If you [v:find] yourself [pt:feeling] dependent on it, [pt:checking] it almost automatically, / it [v:might be] time [ti:to question] / whether you[v:’re] addicted to the news.', ko: '뉴스에 의존하고 있고 거의 자동으로 확인하고 있다면, 뉴스에 중독된 것은 아닌지 의문을 가져 볼 때일지도 모른다.' },
        { en: 'While [ger:staying] informed [v:seems] important, / constant news exposure [v:has] negative effects.', ko: '소식을 잘 아는 것은 중요해 보이지만, 계속 뉴스에 노출되는 것은 부정적인 영향을 준다.' },
        { en: 'News often [v:focuses] on conflicts, / rarely on good events.', ko: '뉴스는 흔히 갈등에 초점을 맞추고, 좋은 일에는 좀처럼 초점을 맞추지 않는다.' },
        { en: 'So, / if you [v:consume] too much news, / you [v:might start] [ti:to believe] / that there[v:’s] more violence than love in the world, / which [v:can be] harmful to your mental health.', ko: '그래서 뉴스를 너무 많이 보면, 세상에 사랑보다 폭력이 더 많다고 믿기 시작할 수 있고, 이는 정신 건강에 해로울 수 있다.' },
        { en: 'Distressing news [v:can make] you feel worried, sad, and guilty / for not [ger:being] able [ti:to do] something about it, / [pt:leading] to a sense of helplessness.', ko: '괴로운 뉴스는 걱정스럽고 슬프게 하며, 그에 대해 아무것도 할 수 없다는 것에 죄책감을 느끼게 해서 무력감으로 이어질 수 있다.' },
        { en: 'If you [v:find] yourself in this situation, / [v:try] [ti:to decrease] your news consumption.', ko: '이런 상황에 있다면, 뉴스 소비를 줄이도록 노력하라.' },
        { en: '[v:Be] selective about ((what you [v:watch] or [v:listen] to)), / and [v:consider] [ger:getting] your news just once a day.', ko: '무엇을 보고 들을지 가려서 고르고, 뉴스를 하루에 한 번만 접하는 것을 생각해 보라.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤', t: [
        '뉴스에 계속 노출되면 부정적인 영향이 있고 정신 건강에 해로울 수 있다는 글이다. 뒤 문장에서 무엇을 볼지 가려서 고르고 뉴스를 하루에 한 번만 접하라고 하므로, 뉴스 소비를 ‘늘리는’ 것이 아니라 ‘줄이도록’ 노력해야 한다. ⑤ increase를 decrease 또는 limit으로 고쳐야 한다(Q3).',
        '① 뉴스에 의존한다. ② 부정적인 영향이 있다. ③ 뉴스는 좋은 일에는 좀처럼 초점을 맞추지 않는다. ④ 아무것도 할 수 없다는 죄책감은 무력감으로 이어진다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '(A), (B), (C)의 각 네모 안에서 문맥에 맞는 낱말로 가장 적절한 것은?' },
        { pas: [{ en: `Before the printing press was invented, books were copied by hand. But copying a book was so expensive that (A) ${BOX('few', 'many', 0)} copies of each book were made. As a result, only rich people had access to books and learned to read. While the printing press was invented in 1450 by Johannes Gutenberg from Germany, printing had already (B) ${BOX('disappeared', 'existed', 1)}. In China, wooden blocks carved with text were used to print. Instead of using wood, however, Gutenberg used small, metal blocks. Compared to wooden blocks, metal blocks were much (C) ${BOX('stronger', 'weaker', 0)}, so books could be produced cheaply and efficiently. The impact of his machine is sometimes compared to the impact of the Internet. Society’s remarkable progress owes much to Gutenberg’s printing press.` }], fn: '*printing press 인쇄기', plain: true },
        { opts: [ABC('few', 'disappeared', 'weaker'), ABC('many', 'existed', 'stronger'), ABC('few', 'existed', 'stronger'), ABC('many', 'disappeared', 'weaker'), ABC('few', 'existed', 'weaker')], answer: 2, col: true }],
      side: [{ words: WORDS.p4 }],
      trans: [
        { en: 'Before the printing press [v:was invented], / books [v:were copied] by hand.', ko: '인쇄기가 발명되기 전에는 책을 손으로 베껴 썼다.' },
        { en: 'But [ger:copying] a book [v:was] so expensive / that few copies of each book [v:were made].', ko: '하지만 책을 베끼는 일은 너무 비싸서 책마다 몇 부밖에 만들어지지 않았다.' },
        { en: 'As a result, / only rich people [v:had] access to books and [v:learned] [ti:to read].', ko: '그 결과 부자들만 책을 접할 수 있었고 글 읽기를 배웠다.' },
        { en: 'While the printing press [v:was invented] in 1450 by Johannes Gutenberg from Germany, / printing [v:had] already [v:existed].', ko: '인쇄기는 1450년 독일의 요하네스 구텐베르크가 발명했지만, 인쇄는 그전에 이미 있었다.' },
        { en: 'In China, / wooden blocks (([pt:carved] with text)) [v:were used] [ti:to print].', ko: '중국에서는 글자를 새긴 나무 판을 인쇄에 썼다.' },
        { en: 'Instead of [ger:using] wood, however, / Gutenberg [v:used] small, metal blocks.', ko: '하지만 구텐베르크는 나무 대신 작은 금속 활자를 썼다.' },
        { en: 'Compared to wooden blocks, / metal blocks [v:were] much stronger, / so books [v:could be produced] cheaply and efficiently.', ko: '나무 판에 비해 금속 활자는 훨씬 더 튼튼해서 책을 싸고 효율적으로 만들 수 있었다.' },
        { en: 'The impact of his machine [v:is] sometimes [v:compared] to the impact of the Internet.', ko: '그의 기계가 미친 영향은 때때로 인터넷의 영향에 비유된다.' },
        { en: 'Society’s remarkable progress [v:owes] much to Gutenberg’s printing press.', ko: '사회의 놀라운 발전은 구텐베르크의 인쇄기 덕분인 부분이 크다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③ few …… existed …… stronger', t: [
        '(A) 책을 베끼는 일이 너무 비싸서 그 결과 부자들만 책을 접할 수 있었다고 했으므로, 책은 ‘몇 부밖에(few)’ 만들어지지 않았다.',
        '(B) 뒤 문장에서 중국에서는 글자를 새긴 나무 판으로 인쇄했다고 하므로, 구텐베르크 이전에도 인쇄는 이미 ‘있었다(existed)’.',
        '(C) 금속 활자 덕분에 책을 싸고 효율적으로 만들 수 있었다고 했으므로, 금속 활자는 나무 판보다 훨씬 ‘더 튼튼했다(stronger)’.'] }] }] }
  ]
};
