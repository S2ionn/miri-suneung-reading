/* 미리 수능 영어 기초 독해 · Chapter 3 유형 01 주장·요지 (p.64~67)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (주제문), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  taste: [['appear to be', '~처럼 보이다'], ['social animal', '사회적 동물'], ['discuss', '의논하다, 상의하다'], ['by v-ing', 'v함으로써'], ['solution', '해결책, 해법'],
          ['experiment', '(과학적인) 실험'], ['conduct', '(특정한 행동, 활동을) 하다'], ['satisfaction', '만족(도)'], ['similar', '비슷한, 유사한'], ['on one’s own', '혼자, 단독으로'], ['over time', '시간이 지나면서']],
  p1: [['stand in line', '줄을 서다 (= line up)'], ['sooner or later', '조만간'], ['checkout', '계산대'], ['survey', '조사, 연구'], ['average', '보통의, 평균의'], ['lifetime', '평생, 일생'], ['make good use of', '~을 잘 활용하다']],
  p2: [['advice', '조언, 충고'], ['frustrating', '좌절감을 주는'], ['saying', '속담'], ['illustrate', '분명히 보여주다'], ['remind', '상기시키다, 생각나게 하다'], ['guidance', '지도, 안내'], ['along the way', '그 과정에서']],
  p3: [['energetic', '활기찬, 활동적인'], ['relieve', '해소시키다, 풀다'], ['positive', '긍정적인'], ['outlook', '관점; 전망'], ['membership', '회원'], ['immediate', '즉각적인; 당면한'],
       ['give up', '포기하다, 단념하다'], ['proper', '적절한'], ['diet', '식사, 음식'], ['benefit', '이점, 혜택']],
  p4: [['renowned', '명성 있는, 유명한'], ['circulate', '유포하다, 순환시키다'], ['overwhelmed', '압도된'], ['attractive', '매력적인 (= appealing)'], ['given', '~을 고려하면'], ['tempting', '유혹적인, 솔깃한'],
       ['dietary', '식단의'], ['bear in mind', '~을 명심하다'], ['browse', '둘러보다, 훑어보다'], ['influence', '영향을 주다']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;

const UNIT = {
  id: 'type1',
  look: 'v2 bookpage',
  title: 'Chapter 3 유형 01 주장·요지',
  slides: [
    { type: 'cover', chapter: 'Chapter 3 · 큰 그림 파악하기', title: ['유형 01', '{t:주장·요지}'],
      book: '미리 수능 영어 기초 독해 · p.64~67' },

    /* p.64 */
    { type: 'page', sec: ['01', '주장·요지'],
      blocks: [
        { list: ['Chapter 1에서 공부한 <b>글의 주제 찾기</b>가 적용되는 유형이에요.', '글에서 글쓴이가 주장하는 게 무엇인지, 또는 전달하고자 하는 요지가 무엇인지 찾아야 해요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['<b>주장</b>　다음 글에서 필자가 주장하는 바로 가장 적절한 것은?', '<b>요지</b>　다음 글의 요지로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '가장 먼저, 지문의 첫 부분을 보면서 <b>글의 중심 소재를 파악</b>해야 해.<br>그 다음엔 뭘 해야 할 것 같니?'],
          ['g', '<b>주제문 찾기</b> 아닌가요? Chapter 1(p.14~38)에서 배운 내용을 떠올려 보면 그리 어렵지 않게 찾을 수 있을 것 같아요.', 1],
          ['t', '맞았어. 특히 ‘주제문을 찾는 단서’(p.25~29)에서 배운 내용을 잘 떠올려 보렴.<br>두 유형은 <b>‘~해야 한다, ~이 중요하다, ~해라’ 같은 표현이 쓰인 문장이 주제문</b>인 경우가 많아서 주제문을 어렵지 않게 찾을 수 있어.', 1]] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['g', '그럼 주장 유형과 요지 유형에는 어떤 차이가 있나요?'],
          ['t', '<b>주장</b> 유형은 논설문인 경우가 많아서 ‘~해야 한다’는 표현이 직접 드러나는 반면, <b>요지</b> 유형은 설명문도 종종 나오기 때문에 완곡하게 표현한 핵심 내용을 찾아야 하는 경우가 있다는 게 차이점이야.<br>하지만 두 유형 모두 주제문만 찾는다면 답은 쉽게 보일 거야.']] }] },

    { type: 'page',
      blocks: [
        { check: '‘주제문을 찾는 단서’(p.25~29)의 내용을 참고하여 주장을 나타내는 표현을 정리하시오.' },
        { ans: `<b>1</b>　~해야 한다 : ${A('have to, must, should, need to')}` },
        { ans: `<b>2</b>　중요하다 : ${A('important, critical, necessary, essential, vital')}` },
        { ans: `<b>3</b>　생각이나 권유를 드러내는 표현 : ${A('I feel that ~, I agree[disagree], Why don’t you ~')}` }] },

    /* p.65 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 요지로 가장 적절한 것은?' },
        { pas: [{ en: 'Problems can appear to be impossible. We are social animals who need to discuss our problems with others. {mark:When we are alone, problems become more serious. By sharing, we can get opinions and find solutions.} An experiment was conducted with a group of women who had low satisfaction in life. Some of the women were introduced to others who were in similar situations, and some of the women were left on their own. Those who were with others reduced their worries by 55 percent over time, but those who were left on their own felt no better.' }], src: '모의 응용', plain: true },
        { opts: ['상대방의 의견을 존중하는 자세가 필요하다.', '대부분의 걱정거리는 시간이 지나면 해결된다.', '사람들과 함께 있어도 외로움을 느낄 수 있다.', '해결할 수 없는 문제는 빨리 단념하는 것이 좋다.', '다른 사람들과 문제를 공유하면 해결에 도움이 된다.'], answer: 4, col: true }],
      side: [{ words: WORDS.taste }],
      trans: [
        { en: 'Problems [v:can appear] [ti:to be] impossible.', ko: '문제는 불가능해 보일 수 있다.' },
        { en: 'We [v:are] social animals ((who [v:need] [ti:to discuss] our problems with others)).', ko: '우리는 다른 사람들과 문제를 의논할 필요가 있는 사회적 동물이다.' },
        { en: 'When we [v:are] alone, / problems [v:become] more serious. / By [ger:sharing], / we [v:can get] opinions and [v:find] solutions.', ko: '우리가 혼자 있을 때 문제는 더 심각해진다. 공유함으로써 우리는 의견을 얻고 해결책을 찾을 수 있다.' },
        { en: 'An experiment [v:was conducted] / with a group of women ((who [v:had] low satisfaction in life)).', ko: '삶의 만족도가 낮은 한 무리의 여성들을 대상으로 실험이 진행되었다.' },
        { en: 'Some ((of the women)) [v:were introduced] to others ((who [v:were] in similar situations)), / and some ((of the women)) [v:were left] on their own.', ko: '여성들 중 일부는 비슷한 상황에 있는 다른 사람들에게 소개되었고, 일부는 혼자 남겨졌다.' },
        { en: 'Those ((who [v:were] with others)) [v:reduced] their worries by 55 percent over time, / but those ((who [v:were left] on their own)) [v:felt] no better.', ko: '다른 사람들과 함께한 사람들은 시간이 지나면서 걱정이 55퍼센트 줄었지만, 혼자 남겨진 사람들은 전혀 나아지지 않았다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '⑤', t: [
          '<b>1</b>　지문의 처음 두 문장을 통해, 이 지문이 ‘문제 해결(problem solving)’에 관한 내용임을 알 수 있다. 또한, 사람이 사회적 동물(social animal)이라는 말도 나왔으니 ‘사람들과 문제를 공유하는 것’에 관한 내용이 나오지 않을까?',
          '<b>2</b>　우리의 예상이 맞았다! <u>우리가 혼자 있을 때는 문제가 더 심각해 보이지만, 다른 사람들과 문제를 공유하면 해결책을 찾을 수 있다</u>는 주제문이 나오고 있다. 이젠 이 주제를 뒷받침하는 구체적인 예가 나올 차례이다!',
          '<b>3</b>　한 가지 실험이 그 예로 제시되고 있다. 다른 사람들과 함께한 집단에서는 걱정이 55퍼센트 낮아진 반면 혼자 남겨진 집단은 아무런 변화가 없었다.',
          '<b>4</b>　주제문과 뒤이어 나온 예를 통해 우리는 이 문제의 요지가 ‘다른 사람들과 문제를 공유하면 해결에 도움이 된다.’임을 알 수 있다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>글의 소재</b> problem solving<br><b>주제문</b> 문제를 공유함으로써 해결책을 찾을 수 있다.<br><b>나머지</b> 주제를 뒷받침하는 구체적인 예' }] },

    /* p.66 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 요지로 가장 적절한 것은?' },
        { pas: [{ en: 'Do you think you could stand in line for two to four years? Sooner or later, you probably will! We line up when we ride the subway, buy tickets to a movie, wait at the supermarket checkout, and get money from the bank. According to one survey, the average person in Europe stands in line for 68 minutes every day. Over a lifetime, that’s about four years, and a lot of time wasted. {mark:But if we make good use of the time, we can learn a lot of things. So it’s a good idea to always carry a book or something to study.}' }], plain: true },
        { opts: ['줄 서는 시간을 잘 활용해야 한다.', '중요도에 따라 일을 처리해야 한다.', '줄을 서면 기다리는 시간이 단축된다.', '공공질서 확립을 위해 줄을 서야 한다.', '한가한 시간에는 책을 많이 읽어야 한다.'], answer: 0, col: true }],
      side: [{ h: 'Q1', title: '글의 주제문을 찾아 밑줄 그으시오. (2문장)', t: A('But if we make good use of the time, ~<br>So it’s a good idea to ~') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Do you [v:think] / you [v:could stand] in line for two to four years? / Sooner or later, / you probably [v:will]!', ko: '2년에서 4년 동안 줄을 설 수 있다고 생각하는가? 조만간 아마 그렇게 될 것이다!' },
        { en: 'We [v:line up] / when we [v:ride] the subway, [v:buy] tickets to a movie, [v:wait] at the supermarket checkout, / and [v:get] money from the bank.', ko: '우리는 지하철을 탈 때, 영화표를 살 때, 슈퍼마켓 계산대에서 기다릴 때, 은행에서 돈을 찾을 때 줄을 선다.' },
        { en: 'According to one survey, / the average person ((in Europe)) [v:stands] in line for 68 minutes every day.', ko: '한 조사에 따르면, 유럽의 보통 사람은 매일 68분 동안 줄을 선다.' },
        { en: 'Over a lifetime, / that[v:’s] about four years, / and a lot of time [pt:wasted].', ko: '평생으로 치면 약 4년이고, 많은 시간이 낭비되는 것이다.' },
        { en: 'But if we [v:make] good use of the time, / we [v:can learn] a lot of things.', ko: '하지만 그 시간을 잘 활용한다면, 우리는 많은 것을 배울 수 있다.' },
        { en: 'So it[v:’s] a good idea / [ti:to] always [ti:carry] a book or something [ti:to study].', ko: '그러니 항상 책이나 공부할 것을 가지고 다니는 것은 좋은 생각이다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '① 줄 서는 시간을 잘 활용해야 한다.', t: [
        '앞부분은 우리가 지하철, 영화표, 계산대, 은행에서 줄을 서며, 유럽 사람은 평균 하루 68분, 평생 약 4년을 줄 서는 데 쓴다는 내용이다. 많은 시간이 낭비된다는 문제 제기이다.',
        `${E('But if we make good use of the time, we can learn a lot of things.')}는 But으로 앞 내용을 반박하며 그 시간을 잘 활용하면 많은 것을 배울 수 있다고 말한다.`,
        `${E('So it’s a good idea to always carry a book or something to study.')}는 So로 결론을 내리며 책이나 공부할 것을 가지고 다니라고 권한다. 이 두 문장이 주제문이다(Q1).`,
        '따라서 요지는 ‘줄 서는 시간을 잘 활용해야 한다’이다.',
        '⑤ 책은 줄 서는 시간을 활용하는 방법의 예일 뿐이고, 글의 중심은 한가한 시간이 아니라 줄 서는 시간이다. ② 일의 중요도, ③ 기다리는 시간 단축, ④ 공공질서는 글에 나오지 않는다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'When giving advice, it’s frustrating when people don’t listen. But it’s important to remember that everyone has their own unique journey and what works for one person may not work for another. Even if you know what to say, if someone isn’t ready to hear it, they won’t listen. There’s an old saying that illustrates this: “You can lead a horse to water, but you can’t make it drink.” It reminds us that we can’t force someone to do something they’re not ready for. {mark:Instead of pushing our ideas on others, we need to wait until they’re ready to ask for help.} Then, we can listen, offer guidance, and encourage them along the way.' }], plain: true },
        { opts: ['상대방에게 공감하는 태도를 보여주고 조언을 해야 한다.', '조언할 때 상대방이 무력감을 느끼지 않도록 배려해야 한다.', '같은 내용이라도 상대방에 맞게 다른 방법으로 조언해야 한다.', '조언을 할 때는 상대방이 도움을 요청할 때까지 기다려야 한다.', '상대방이 받아들이지 않을 가능성을 생각하며 조언을 해야 한다.'], answer: 3, col: true }],
      side: [{ h: 'Q2', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① giving advice<br>② unique journey<br>③ direction in life<br>${A('정답 ①')}` }, { words: WORDS.p2 }],
      trans: [
        { en: 'When [pt:giving] advice, / it[v:’s] frustrating / when people [v:don’t listen].', ko: '조언을 할 때 사람들이 듣지 않으면 좌절감이 든다.' },
        { en: 'But it[v:’s] important [ti:to remember] / that everyone [v:has] their own unique journey / and what [v:works] for one person [v:may not work] for another.', ko: '하지만 모든 사람은 각자 고유한 여정이 있고, 한 사람에게 효과가 있는 것이 다른 사람에게는 효과가 없을 수도 있다는 것을 기억하는 것이 중요하다.' },
        { en: 'Even if you [v:know] what [ti:to say], / if someone [v:isn’t] ready [ti:to hear] it, / they [v:won’t listen].', ko: '무슨 말을 해야 할지 안다고 해도, 상대가 그것을 들을 준비가 되어 있지 않으면 듣지 않을 것이다.' },
        { en: 'There[v:’s] an old saying ((that [v:illustrates] this)): / “You [v:can lead] a horse to water, / but you [v:can’t make] it drink.”', ko: '이것을 분명히 보여주는 옛 속담이 있다. “말을 물가로 데려갈 수는 있어도 억지로 물을 마시게 할 수는 없다.”' },
        { en: 'It [v:reminds] us / that we [v:can’t force] someone [ti:to do] something ((they[v:’re] not ready for)).', ko: '그것은 우리가 누군가에게 준비되지 않은 일을 억지로 하게 할 수 없다는 것을 상기시킨다.' },
        { en: 'Instead of [ger:pushing] our ideas on others, / we [v:need] [ti:to wait] / until they[v:’re] ready [ti:to ask] for help. / Then, / we [v:can listen], [v:offer] guidance, / and [v:encourage] them along the way.', ko: '우리의 생각을 다른 사람에게 강요하는 대신, 그들이 도움을 청할 준비가 될 때까지 기다려야 한다. 그러면 우리는 그들의 말을 듣고, 지도를 해 주고, 그 과정에서 그들을 격려할 수 있다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '④ 조언을 할 때는 상대방이 도움을 요청할 때까지 기다려야 한다.', t: [
        '첫 문장에서 조언을 해도 사람들이 듣지 않으면 좌절감이 든다고 하며, 글의 소재가 조언(giving advice)임을 알려준다(Q2).',
        `${E('But it’s important to remember ...')}는 반박의 But과 ‘중요하다’는 표현으로, 사람마다 상황이 다르고 들을 준비가 되지 않으면 듣지 않는다고 말한다. 말과 물의 속담도 같은 내용이다.`,
        `${E('Instead of pushing our ideas on others, we need to wait until they’re ready to ask for help.')}의 need to가 필자의 주장을 드러낸다. 상대가 도움을 청할 준비가 될 때까지 기다려야 한다는 것이 주제문이다.`,
        '① 공감, ② 무력감에 대한 배려는 글에 나오지 않는다. ③ what works for one person may not work for another에서 빌려 온 표현이지만 필자가 하라고 하는 것은 다른 방법을 쓰는 것이 아니라 기다리는 것이다. ⑤ 받아들이지 않을 가능성을 생각하며 조언하라는 말은 없다.'] }] }] },

    /* p.67 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 요지로 가장 적절한 것은?' },
        { pas: [{ en: 'A good way to change your body is through exercise; exercising not only changes the shape of your body but also makes you feel more energetic by relieving stress. Changing your body image can give you a more positive outlook on your life. But too many people get a health club membership and then stop going after a few days. They feel pain in their muscles and they do not see immediate results, which makes them give up their plan. Exercising, like eating a proper diet, takes a long time to have an effect. {mark:So, only people who continue their efforts can experience the benefits of exercising.}' }], plain: true },
        { opts: ['운동은 좋은 스트레스 해소법이다.', '운동은 자신감 향상에 도움이 된다.', '무리한 운동은 오히려 몸에 해롭다.', '운동은 꾸준히 해야 효과를 볼 수 있다.', '소식과 운동을 병행하는 것이 중요하다.'], answer: 3, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① exercising<br>② muscle pain<br>③ a health club<br>${A('정답 ①')}` }, { words: WORDS.p3 }],
      trans: [
        { en: 'A good way [ti:to change] your body [v:is] through exercise; / [ger:exercising] not only [v:changes] the shape of your body / but also [v:makes] you feel more energetic / by [ger:relieving] stress.', ko: '몸을 바꾸는 좋은 방법은 운동이다. 운동은 몸의 모양을 바꿀 뿐만 아니라 스트레스를 풀어 주어 더 활기차게 느끼게 해 준다.' },
        { en: '[ger:Changing] your body image [v:can give] you a more positive outlook on your life.', ko: '몸의 이미지를 바꾸면 삶에 대해 더 긍정적인 관점을 가질 수 있다.' },
        { en: 'But too many people [v:get] a health club membership / and then [v:stop] [ger:going] after a few days.', ko: '하지만 너무 많은 사람들이 헬스클럽 회원권을 끊고는 며칠 뒤에 가지 않는다.' },
        { en: 'They [v:feel] pain in their muscles / and they [v:do not see] immediate results, / which [v:makes] them give up their plan.', ko: '그들은 근육에 통증을 느끼고 즉각적인 결과를 보지 못하는데, 이것이 그들이 계획을 포기하게 만든다.' },
        { en: '[ger:Exercising], like [ger:eating] a proper diet, / [v:takes] a long time [ti:to have] an effect.', ko: '운동은 적절한 식사를 하는 것처럼 효과가 나타나기까지 오랜 시간이 걸린다.' },
        { en: 'So, / only people ((who [v:continue] their efforts)) [v:can experience] the benefits of exercising.', ko: '그러므로 노력을 계속하는 사람들만이 운동의 이점을 경험할 수 있다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④ 운동은 꾸준히 해야 효과를 볼 수 있다.', t: [
        '앞부분은 운동이 몸의 모양을 바꾸고 스트레스를 풀어 주며 삶을 긍정적으로 보게 한다는 운동의 이점이다. 글의 소재는 운동(exercising)이다(Q3).',
        'But 다음에는 많은 사람들이 근육통과 즉각적인 결과가 없다는 이유로 며칠 만에 운동을 그만둔다는 문제가 나온다. 이어서 운동은 효과가 나타나기까지 오래 걸린다고 설명한다.',
        `${E('So, only people who continue their efforts can experience the benefits of exercising.')}는 So로 결론을 내리는 주제문이다. 노력을 계속하는 사람만 운동의 이점을 경험할 수 있다.`,
        '① 스트레스 해소, ② 자신감은 앞부분에 나온 운동의 이점 중 일부일 뿐이다. ③ 무리한 운동은 글에 나오지 않는다. ⑤ proper diet는 운동의 효과가 늦게 나타난다는 것을 설명하려는 비유이고, 소식과 운동을 함께 하라는 말은 없다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'In the first century, the renowned Roman writer Apicius famously said, “The first taste is always with the eyes.” Today, his words are widely circulated in the media, and we’re overwhelmed with attractive and colorful images of food wherever we look. Given the variety of tempting images of unhealthy food, it’s easy to make poor dietary choices. {mark:However, it’s important to bear in mind that the most visually appealing foods may not be the healthiest.} While I enjoy browsing food images online, I try to make my own healthy dietary choices without being influenced by the way food looks in pictures.' }], plain: true },
        { opts: ['색깔이나 모양보다는 맛과 영양을 살펴서 요리하라.', '같은 값이면 시각적으로 보기 좋은 음식을 선택하라.', '미디어에 나오는 음식 정보를 통해 건강에 좋은 음식을 선택하라.', '미디어 속의 음식 모습에 현혹되지 말고 건강에 좋은 음식을 골라라.', '미디어에서 인기 있는 음식보다는 개인의 취향에 맞는 음식을 골라라.'], answer: 3, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① taking pictures<br>② healthy dietary choices<br>③ Internet surfing<br>${A('정답 ②')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'In the first century, / the renowned Roman writer Apicius famously [v:said], / “The first taste [v:is] always with the eyes.”', ko: '1세기에 유명한 로마 작가 아피키우스는 “첫 번째 맛은 언제나 눈으로 본다.”라는 유명한 말을 했다.' },
        { en: 'Today, / his words [v:are] widely [v:circulated] in the media, / and we[v:’re overwhelmed] with attractive and colorful images ((of food)) / wherever we [v:look].', ko: '오늘날 그의 말은 미디어에 널리 퍼져 있고, 우리는 어디를 보든 매력적이고 화려한 음식 이미지에 압도된다.' },
        { en: 'Given the variety ((of tempting images of unhealthy food)), / it[v:’s] easy [ti:to make] poor dietary choices.', ko: '건강에 좋지 않은 음식의 유혹적인 이미지가 다양하다는 것을 고려하면, 잘못된 식단을 선택하기 쉽다.' },
        { en: 'However, / it[v:’s] important [ti:to bear] in mind / that the most visually appealing foods [v:may not be] the healthiest.', ko: '하지만 시각적으로 가장 매력적인 음식이 가장 건강에 좋은 음식은 아닐 수도 있다는 것을 명심하는 것이 중요하다.' },
        { en: 'While I [v:enjoy] [ger:browsing] food images online, / I [v:try] [ti:to make] my own healthy dietary choices / without [ger:being influenced] by the way ((food [v:looks] in pictures)).', ko: '나는 온라인에서 음식 이미지를 둘러보는 것을 즐기지만, 사진 속 음식의 모습에 영향받지 않고 나만의 건강한 식단을 선택하려고 노력한다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④ 미디어 속의 음식 모습에 현혹되지 말고 건강에 좋은 음식을 골라라.', t: [
        '앞부분은 “첫 번째 맛은 눈으로 본다”는 말처럼 미디어에 매력적인 음식 이미지가 넘쳐서, 건강에 좋지 않은 음식의 이미지 때문에 잘못된 식단을 고르기 쉽다는 내용이다.',
        `${E('However, it’s important to bear in mind that the most visually appealing foods may not be the healthiest.')}는 반박의 However와 ‘중요하다’는 표현이 함께 있는 주제문이다. 보기에 가장 좋은 음식이 가장 건강한 음식은 아닐 수 있다.`,
        '마지막 문장에서 필자는 사진 속 음식의 모습에 영향받지 않고 건강한 식단을 고르려 한다고 말한다. 글의 소재는 건강한 식단 선택(healthy dietary choices)이다(Q4).',
        '① 요리하는 방법은 글에 나오지 않는다. ② 보기 좋은 음식을 고르라는 것은 필자의 주장과 반대이다. ③ 미디어 정보를 따르라는 것도 주장과 반대이다. ⑤ 개인의 취향은 글에 나오지 않는다.'] }] }] }
  ]
};
