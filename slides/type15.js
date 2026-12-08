/* 미리 수능 영어 기초 독해 · Chapter 6 유형 15 어법 (p.132~135)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   ①~⑤ 밑줄은 <u>, 정답 확인 때 틀린 부분에 형광펜({mark:}), 정답·Q 답은 정답 및 해설(p.37~38) 기준
   이 유형은 책에 CHECK UP 이 없다 */
const WORDS = {
  taste: [['overstate', '과장하다'], ['fulfillment', '성취'], ['<i>cf.</i> fulfilled', '성취감을 느끼는'], ['empowerment', '권한'], ['count A as B', 'A를 B로 여기다'], ['employment', '직업, 고용'],
          ['source', '원천; 출처'], ['conduct', '수행하다'], ['workplace', '업무 현장, 직장'], ['output', '성과; 생산량'], ['income', '수입, 소득'], ['overall', '전반[종합]적으로; 전체의']],
  p1: [['day by day', '매일'], ['Thailand', '태국'], ['capital', '수도'], ['sink into', '~으로 가라앉다'], ['average', '평균'], ['sea level', '해수면'], ['disaster', '재난'], ['option', '선택권'],
       ['somewhere', '어느 곳; 어딘가에']],
  p2: [['household', '가정(의)'], ['chore', '일'], ['caring', '배려하는'], ['ensure', '확실하게 하다(= make sure)'], ['responsibility', '책임(감)'], ['matter', '중요하다'], ['keep from v-ing', 'v하지 않다'],
       ['organize', '조직하다, 정리하다'], ['duty', '업무; 의무']],
  p3: [['calm', '평온; 안정[진정]시키다'], ['isolate', '분리하다, 따로 떼어내다; 격리하다'], ['dim', '어둑한'], ['lighting', '조명'], ['soothe', '진정시키다, 달래다'], ['boost', '증진[신장]시키다'],
       ['circulation', '(혈액) 순환'], ['loosen', '풀다, 느슨하게 하다'], ['tense', '긴장한'], ['handle', '다루다'], ['refreshed', '상쾌한']],
  p4: [['companion animal', '반려동물'], ['rewarding', '보람 있는'], ['relaxation', '긴장 완화; 휴식'], ['brighten', '밝히다; 밝아지다'], ['delightful', '즐거운, 매우 기쁜'], ['outing', '소풍'],
       ['adopt', '입양하다'], ['shelter', '(동물) 보호소'], ['comfort', '위안, 위로']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const SPOTS = ['', '', '', '', ''];  /* opts 가 ①~⑤ 를 붙인다 */

const UNIT = {
  id: 'type15',
  look: 'v2 bookpage',
  title: 'Chapter 6 유형 15 어법',
  slides: [
    { type: 'cover', chapter: 'Chapter 6 · 세부 내용 이해 및 기타', title: ['유형 15', '{t:어법}'],
      book: '미리 수능 영어 기초 독해 · p.132~135' },

    /* p.132 */
    { type: 'page', sec: ['15', '어법'],
      blocks: [
        { list: ['기본적인 문법 사항을 이해하고 있는지 묻는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '어법 유형은 기본적인 문법 사항을 이해하고 있는지 묻는 유형인데,<br><b>밑줄 어법</b> 유형으로 출제가 돼.'],
          ['g', '밑줄 어법? 그게 뭐예요?'],
          ['t', '밑줄 어법은 총 다섯 개의 선택지가 주어지는데, 그 중 어법상 틀린 하나를 고르는 유형이야. 문법 지식을 확인하는 문제지.'],
          ['g', '벌써부터 머리가 지끈거려요. 너무 어려울 것 같아요.']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '걱정하지 마. 그래도 글 전체 내용을 다 읽지 않고 <b>해당 문장만 보고</b> 풀 수 있는 경우가 대부분이야. 물론 여러 가지 문법 사항을 알고 있어야 하지만, 시험에는 <b>같은 사항이 반복해서</b> 출제되고 있으니까 어떤 사항이 많이 나오는지 숙지하면 그리 어렵지 않게 풀 수 있어.<br>조급해하지 말고 꾸준히 많은 문제를 풀어본다면 어법 문제도 자신 있게 풀 수 있게 될 거야.']] }] },

    /* p.133 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'It would be hard to overstate how important meaningful work is to human beings — work ① <u>that</u> provides a sense of fulfillment and empowerment. Those who have found deeper meaning in their careers find their days much more energizing and satisfying, and ② <u>{mark:to count}</u> their employment as one of their greatest sources of joy and pride. Sonya Lyubomirsky, professor of psychology at the University of California, has conducted numerous workplace studies ③ <u>showing</u> that when people are more fulfilled on the job, they not only produce higher quality work and a greater output, but also generally earn higher incomes. Those most satisfied with their work ④ <u>are</u> also much more likely to be happier with their lives overall. For her book Happiness at Work, researcher Jessica Pryce-Jones conducted a study of 3,000 workers in seventy-nine countries, ⑤ <u>finding</u> that those who took greater satisfaction from their work were 150 percent more likely to have a happier life overall.' }], src: '모의', fn: '*numerous 수많은', plain: true },
        { opts: SPOTS, answer: 1 }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '의미 있는 일, 즉 성취감과 권한을 주는 일이 인간에게 얼마나 중요한지는 아무리 강조해도 지나치지 않다. 자신의 직업에서 더 깊은 의미를 찾은 사람들은 하루하루를 훨씬 더 활기차고 만족스럽게 느끼며, 자신의 일을 기쁨과 자부심의 가장 큰 원천 중 하나로 여긴다.' },
        { ko: '캘리포니아 대학의 심리학 교수 Sonya Lyubomirsky는 사람들이 일에서 더 성취감을 느낄 때 더 질 높은 일을 하고 더 많은 성과를 낼 뿐 아니라 대체로 더 높은 수입을 얻는다는 것을 보여 주는 수많은 직장 연구를 수행했다. 자기 일에 가장 만족하는 사람들은 전반적으로 삶에도 훨씬 더 행복할 가능성이 높다.' },
        { ko: '연구자 Jessica Pryce-Jones는 자신의 책 「Happiness at Work」를 위해 79개국 3,000명의 노동자를 조사했는데, 자기 일에서 더 큰 만족을 얻는 사람들이 전반적으로 더 행복한 삶을 살 가능성이 150% 더 높다는 것을 발견했다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '②', t: [
          '<b>1</b>　①~⑤ 각각의 밑줄에서 어떤 문법 사항을 묻고 있는지 파악한다. ①에서는 that이 관계대명사 역할로 적절하게 쓰였는지 판단해야 한다. 뒤에 주어가 빠진 불완전한 절(provides ~ empowerment)이 와서 선행사 work를 수식하므로 주격 관계대명사 역할을 하는 that이 알맞다.',
          '<b>2</b>　②에서는 등위접속사 and가 무엇을 병렬로 연결하고 있는지 파악해야 한다. 문장 구조상 주어 Those의 동사에 해당하는 동사구가 find ~ satisfying과 함께 and로 병렬 연결되어야 하므로 to count는 동사의 형태인 count로 바꿔야 한다.',
          '<b>3</b>　③에서는 현재분사 형태가 알맞게 쓰였는지 파악한다. showing이 numerous workplace studies를 수식하는데, 둘은 능동 관계이므로 현재분사 showing이 알맞다.',
          '<b>4</b>　④에서는 동사의 복수형이 적절한지 확인한다. 이 문장의 주어는 복수형인 Those이며, 뒤의 most satisfied with their work는 이를 수식하는 형용사구이므로 복수동사 are가 알맞다.',
          '<b>5</b>　⑤에서는 분사구문에서 현재분사 형태가 적절한지 확인한다. 분사구문의 의미상 주어인 researcher Jessica Pryce-Jones와 find는 서로 능동 관계이다. 따라서 현재분사 finding이 적절하다.'] }] }],
      side: [{ h: '묻는 문법 사항', t: '① 관계대명사 that<br>② 병렬구조<br>③ 현재분사 vs. 과거분사<br>④ 동사의 수일치<br>⑤ 현재분사 vs. 과거분사' }] },

    /* p.134 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Day by day, little by little, Thailand’s capital of over 12 million people ① <u>is sinking</u> into the sea. On average, it sinks between 1.5 and 5 centimeters per year. That’s a lot for a city ② <u>{mark:where}</u> was built only 1.5 meters above sea level. Some believe that parts of Bangkok will be underwater by 2030. ③ <u>Saving</u> Bangkok will take time, money, and effort. The government of Thailand must act fast if it wants ④ <u>to avoid</u> this disaster. If the government of Thailand waits for too long, it might find that it only has one option left: leave the capital of the country and ⑤ <u>build</u> a new city somewhere else.' }], plain: true },
        { opts: SPOTS, answer: 1 }],
      side: [{ h: 'Q1', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('where → which 또는 that') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Day by day, little by little, / Thailand’s capital of over 12 million people [v:is sinking] into the sea.', ko: '날마다 조금씩, 1,200만 명이 넘는 인구가 사는 태국의 수도가 바다로 가라앉고 있다.' },
        { en: 'On average, / it [v:sinks] between 1.5 and 5 centimeters per year.', ko: '그곳은 평균적으로 1년에 1.5~5센티미터씩 가라앉는다.' },
        { en: 'That[v:’s] a lot for a city ((which [v:was built] only 1.5 meters above sea level)).', ko: '해발 1.5미터밖에 안 되는 곳에 지어진 도시로서는 많이 가라앉는 것이다.' },
        { en: 'Some [v:believe] / that parts of Bangkok [v:will be] underwater by 2030.', ko: '어떤 사람들은 2030년이면 방콕의 일부가 물에 잠길 것이라고 생각한다.' },
        { en: '[ger:Saving] Bangkok [v:will take] time, money, and effort.', ko: '방콕을 구하려면 시간, 돈, 노력이 들 것이다.' },
        { en: 'The government of Thailand [v:must act] fast / if it [v:wants] [ti:to avoid] this disaster.', ko: '태국 정부가 이 재난을 피하고 싶다면 빨리 행동해야 한다.' },
        { en: 'If the government of Thailand [v:waits] for too long, / it [v:might find] / that it only [v:has] one option left: / [v:leave] the capital of the country and [v:build] a new city somewhere else.', ko: '태국 정부가 너무 오래 기다리면, 남은 선택지가 하나뿐이라는 것을 알게 될지도 모른다. 바로 나라의 수도를 떠나 다른 어딘가에 새 도시를 짓는 것이다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '②', t: [
        '② 뒤에 주어가 빠진 불완전한 절(was built ~ sea level)이 오므로, 관계부사 where가 아니라 주격 관계대명사 which 또는 that을 써야 한다(Q1). 관계부사 뒤에는 완전한 절이 온다.',
        '① 주어가 단수(Thailand’s capital)이므로 is sinking이 맞다. ③ 동명사 Saving이 주어로 쓰였다. ④ want는 to부정사를 목적어로 쓴다. ⑤ leave와 build가 and로 병렬 연결되어 있다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Sharing household chores ① <u>is</u> essential for a strong, caring relationship. Many couples find balance by ensuring that whoever cooks dinner doesn’t need to clean up, leaving it for the other person. Some choose a specific day for cleaning and other tasks, ② <u>creating</u> a shared routine. Including children in chores encourages responsibility and teamwork. What matters is keeping things fair for everyone. When you divide chores, ③ <u>{mark:making}</u> sure no one feels like they’re doing too much or too little. ④ <u>To keep</u> from arguing about which chores need to be done, create a family chore chart. This list helps each family member ⑤ <u>feel</u> supported and organizes household duties.' }], plain: true },
        { opts: SPOTS, answer: 2 }],
      side: [{ h: 'Q2', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('making → make') }, { words: WORDS.p2 }],
      trans: [
        { en: '[ger:Sharing] household chores [v:is] essential for a strong, caring relationship.', ko: '집안일을 나누는 것은 튼튼하고 서로 배려하는 관계에 꼭 필요하다.' },
        { en: 'Many couples [v:find] balance / by [ger:ensuring] / that whoever [v:cooks] dinner [v:doesn’t need] [ti:to clean] up, / [pt:leaving] it for the other person.', ko: '많은 부부는 저녁을 요리한 사람은 누구든 치울 필요가 없게 하고 치우는 일은 다른 사람에게 맡기는 식으로 균형을 찾는다.' },
        { en: 'Some [v:choose] a specific day for cleaning and other tasks, / [pt:creating] a shared routine.', ko: '어떤 사람들은 청소와 다른 일을 하는 날을 정해서 함께하는 일과를 만든다.' },
        { en: '[ger:Including] children in chores [v:encourages] responsibility and teamwork.', ko: '아이들을 집안일에 참여시키면 책임감과 협동심이 길러진다.' },
        { en: '((What [v:matters])) [v:is] [ger:keeping] things fair for everyone.', ko: '중요한 것은 모두에게 공평하게 하는 것이다.' },
        { en: 'When you [v:divide] chores, / [v:make] sure / no one [v:feels] like they[v:’re doing] too much or too little.', ko: '집안일을 나눌 때는 누구도 너무 많이 또는 너무 적게 한다고 느끼지 않도록 하라.' },
        { en: '[ti:To keep] from [ger:arguing] about which chores [v:need] [ti:to be done], / [v:create] a family chore chart.', ko: '어떤 일을 해야 하는지를 두고 다투지 않으려면, 가족 집안일 표를 만들어라.' },
        { en: 'This list [v:helps] each family member feel supported / and [v:organizes] household duties.', ko: '이 목록은 가족 한 사람 한 사람이 도움받는다고 느끼게 하고 집안일을 정리해 준다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③', t: [
        'When you divide chores는 부사절이고, 그 뒤에 주절이 와야 한다. 주절에 주어가 없으므로 명령문이 되어야 하고, 동사원형 make를 써야 한다(Q2). making을 쓰면 문장에 동사가 없게 된다.',
        '① 동명사 주어 Sharing household chores는 단수 취급하므로 is가 맞다. ② 앞 문장과 능동 관계인 분사구문 creating이 맞다. ④ ‘~하지 않으려면’이라는 목적을 나타내는 to부정사이다. ⑤ help는 목적격보어로 동사원형을 쓸 수 있다.'] }] }] },

    /* p.135 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Do you feel like you need a moment of calm after a long day? If you ① <u>do</u>, a long, hot bath might be just what you need. It can be one of the fastest ways to isolate yourself from the rest of the world. Preparing for a bath doesn’t take long, and you can make it your own. Some people enjoy ② <u>reading</u> a favorite book, while others prefer dim lighting and a few candles. Adding soothing music could make the experience more relaxing. There are no set rules — simply do ③ <u>what</u> makes you feel most comfortable. Those who make time for a bath often discover ④ <u>its</u> benefits. This practice helps boost circulation, loosens tense muscles, and allows you to truly relax. Try one tonight and feel the difference. With a clear mind and relaxed body, life seems a little easier to handle. And after your bath, don’t forget ⑤ <u>{mark:drinking}</u> lots of water to stay refreshed.' }], plain: true },
        { opts: SPOTS, answer: 4 }],
      side: [{ h: 'Q3', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('drinking → to drink') }, { words: WORDS.p3 }],
      trans: [
        { en: '[v:Do] you [v:feel] like you [v:need] a moment of calm after a long day?', ko: '긴 하루를 보낸 뒤 잠깐의 평온이 필요하다고 느끼는가?' },
        { en: 'If you [v:do], / a long, hot bath [v:might be] just ((what you [v:need])).', ko: '그렇다면 오래 하는 뜨거운 목욕이 바로 당신에게 필요한 것일지도 모른다.' },
        { en: 'It [v:can be] one of the fastest ways ((to isolate yourself from the rest of the world)).', ko: '그것은 세상의 나머지로부터 자신을 떼어 놓는 가장 빠른 방법 중 하나일 수 있다.' },
        { en: '[ger:Preparing] for a bath [v:doesn’t take] long, / and you [v:can make] it your own.', ko: '목욕을 준비하는 데는 시간이 오래 걸리지 않고, 자기만의 방식으로 할 수 있다.' },
        { en: 'Some people [v:enjoy] [ger:reading] a favorite book, / while others [v:prefer] dim lighting and a few candles.', ko: '어떤 사람들은 좋아하는 책 읽기를 즐기고, 다른 사람들은 어둑한 조명과 초 몇 개를 더 좋아한다.' },
        { en: '[ger:Adding] soothing music [v:could make] the experience more relaxing.', ko: '마음을 달래 주는 음악을 더하면 더 편안해질 수 있다.' },
        { en: 'There [v:are] no set rules — / simply [v:do] ((what [v:makes] you feel most comfortable)).', ko: '정해진 규칙은 없다. 그저 가장 편안하게 느끼게 해 주는 것을 하면 된다.' },
        { en: 'Those ((who [v:make] time for a bath)) often [v:discover] its benefits.', ko: '목욕할 시간을 내는 사람들은 흔히 그 이점을 알게 된다.' },
        { en: 'This practice [v:helps] boost circulation, [v:loosens] tense muscles, / and [v:allows] you [ti:to] truly [ti:relax].', ko: '이 습관은 혈액 순환을 높이고, 긴장한 근육을 풀어 주며, 정말로 쉴 수 있게 해 준다.' },
        { en: '[v:Try] one tonight and [v:feel] the difference. / With a clear mind and relaxed body, / life [v:seems] a little easier [ti:to handle].', ko: '오늘 밤 한번 해 보고 차이를 느껴 보라. 맑은 정신과 편안한 몸이면 삶이 조금 더 다루기 쉬워 보인다.' },
        { en: 'And after your bath, / [v:don’t forget] [ti:to drink] lots of water / [ti:to stay] refreshed.', ko: '그리고 목욕 후에는 상쾌함을 유지하기 위해 물을 많이 마시는 것을 잊지 마라.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤', t: [
        '‘(앞으로) ~할 것을 잊다’는 forget to-v, ‘(과거에) ~했던 것을 잊다’는 forget v-ing이다. 목욕 후에 물을 마시는 것은 앞으로 할 일이므로 drinking을 to drink로 고쳐야 한다(Q3).',
        '① 앞 문장의 feel like ~을 대신하는 대동사 do이다. ② enjoy는 동명사를 목적어로 쓴다. ③ 선행사가 없고 뒤에 주어가 빠진 절이 오므로 관계대명사 what이 맞다. ④ its는 a bath를 가리킨다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Spending time with a companion animal can be one of the most calming and rewarding experiences in life. Studies show that ① <u>living</u> with a companion animal reduces stress by promoting relaxation and provides excellent health benefits. Taking a few minutes to play with your dog or cat brightens your mood, lowers your blood pressure, helps you breathe more slowly, and keeps you ② <u>active</u>. If you have a dog, visiting your local dog park, ③ <u>{mark:which}</u> both you and your companion animal can make new friends, can be a delightful outing. If you don’t have a companion animal, consider ④ <u>adopting</u> one from a local shelter. They bring so much joy and comfort ⑤ <u>that</u> you may want to spend more time with them each day.' }], plain: true },
        { opts: SPOTS, answer: 2 }],
      side: [{ h: 'Q4', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('which → where') }, { words: WORDS.p4 }],
      trans: [
        { en: '[ger:Spending] time with a companion animal [v:can be] one of the most calming and rewarding experiences in life.', ko: '반려동물과 시간을 보내는 것은 삶에서 가장 마음이 편해지고 보람 있는 경험 중 하나일 수 있다.' },
        { en: 'Studies [v:show] / that [ger:living] with a companion animal [v:reduces] stress by [ger:promoting] relaxation / and [v:provides] excellent health benefits.', ko: '연구에 따르면 반려동물과 함께 사는 것은 긴장을 풀어 주어 스트레스를 줄이고 건강에 아주 좋은 이점을 준다.' },
        { en: '[ger:Taking] a few minutes [ti:to play] with your dog or cat / [v:brightens] your mood, [v:lowers] your blood pressure, [v:helps] you breathe more slowly, / and [v:keeps] you active.', ko: '몇 분 동안 개나 고양이와 노는 것은 기분을 밝게 하고, 혈압을 낮추고, 숨을 더 천천히 쉬게 돕고, 활동적으로 지내게 한다.' },
        { en: 'If you [v:have] a dog, / [ger:visiting] your local dog park, / where both you and your companion animal [v:can make] new friends, / [v:can be] a delightful outing.', ko: '개를 키운다면, 당신과 반려동물 모두 새 친구를 사귈 수 있는 동네 반려견 공원에 가는 것은 즐거운 나들이가 될 수 있다.' },
        { en: 'If you [v:don’t have] a companion animal, / [v:consider] [ger:adopting] one from a local shelter.', ko: '반려동물이 없다면, 지역 보호소에서 한 마리를 입양하는 것을 생각해 보라.' },
        { en: 'They [v:bring] so much joy and comfort / that you [v:may want] [ti:to spend] more time with them each day.', ko: '반려동물은 아주 큰 기쁨과 위안을 주어서 매일 그들과 더 많은 시간을 보내고 싶어질 것이다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③', t: [
        '③ 뒤에 주어(both you and your companion animal), 동사(can make), 목적어(new friends)를 모두 갖춘 완전한 절이 온다. 선행사 your local dog park가 장소이므로 관계대명사 which가 아니라 관계부사 where를 써야 한다(Q4).',
        '① 동명사 living이 that절의 주어로 쓰였다. ② keep의 목적격보어로 형용사 active가 맞다. ④ consider는 동명사를 목적어로 쓴다. ⑤ so ~ that 구문이다.'] }] }] }
  ]
};
