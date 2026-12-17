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
        { ko: '인간에게 의미 있는 일, 즉 성취감과 권한을 부여하는 일이 얼마나 중요한지를 과장해서 말하는 것은 어려울 것이다. (아무리 과장해서 말해도 부족하다.) 자신의 직업에서 더 깊은 의미를 찾은 사람들은 자신의 일상이 훨씬 더 활기차고 만족스럽다고 생각하고, 자신의 직업을 기쁨과 자부심의 가장 큰 원천 중 하나로 여긴다.' },
        { ko: '캘리포니아 대학교의 심리학 교수인 소냐 류보미르스키는 사람들이 일에 더 많은 성취감을 느낄 때 더 질 높은 업무와 더 큰 성과를 만들어 낼 뿐만 아니라 일반적으로 더 높은 수입을 거둔다는 것을 보여주는 수많은 업무 현장 연구를 수행했다. 자신의 일에 가장 만족하는 사람은 전반적으로 자신의 삶에서도 더 행복해할 가능성이 훨씬 더 크다.' },
        { ko: '자신의 저서 〈직장에서의 행복〉을 위해 연구원 제시카 프라이스존스는 79개 국가의 3,000명의 근로자에 대한 연구를 수행했고, 자신의 일에서 더 큰 만족감을 갖는 사람이 전반적으로 더 행복한 삶을 살 가능성이 150퍼센트나 더 크다는 것을 알아냈다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '②', t: [
          '② 문장 구조상 주어 Those의 동사에 해당하는 동사구가 find ~ satisfying과 함께 and로 병렬 연결되어야 한다.',
          '따라서 to count가 아닌 동사의 형태인 count로 바꿔야 한다.',
          '① that 뒤에 주어가 빠진 불완전한 절이 오므로 앞의 명사 work를 선행사로 하는 주격 관계대명사 that이 알맞게 쓰였다.',
          '③ numerous workplace studies(수많은 업무 현장 연구)와 show(보여주다)는 능동 관계이므로 현재분사 showing이 알맞게 쓰였다.',
          '④ 주어가 복수형인 Those이고 most satisfied with their work는 이를 수식하는 형용사구이므로 복수동사 are가 알맞게 쓰였다.',
          '⑤ 분사구문의 의미상 주어인 researcher Jessica Pryce-Jones와 find(알아내다)가 능동 관계이므로 현재분사 finding이 알맞게 쓰였다.'] }] }],
      side: [{ h: '묻는 문법 사항', t: '① 관계대명사 that<br>② 병렬구조<br>③ 현재분사 vs. 과거분사<br>④ 동사의 수일치<br>⑤ 현재분사 vs. 과거분사' }] },

    /* p.134 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Day by day, little by little, Thailand’s capital of over 12 million people ① <u>is sinking</u> into the sea. On average, it sinks between 1.5 and 5 centimeters per year. That’s a lot for a city ② <u>{mark:where}</u> was built only 1.5 meters above sea level. Some believe that parts of Bangkok will be underwater by 2030. ③ <u>Saving</u> Bangkok will take time, money, and effort. The government of Thailand must act fast if it wants ④ <u>to avoid</u> this disaster. If the government of Thailand waits for too long, it might find that it only has one option left: leave the capital of the country and ⑤ <u>build</u> a new city somewhere else.' }], plain: true },
        { opts: SPOTS, answer: 1 }],
      side: [{ h: 'Q1', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('where → that 또는 which') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Day by day, little by little, / Thailand’s capital of over 12 million people [v:is sinking] into the sea.', ko: '1천2백만 명이 넘는 인구가 사는 태국의 수도는 매일 조금씩 바다로 가라앉고 있다.' },
        { en: 'On average, / it [v:sinks] between 1.5 and 5 centimeters per year.', ko: '매년 평균 1.5cm에서 5cm 정도 가라앉고 있다.' },
        { en: 'That[v:’s] a lot for a city ((which [v:was built] only 1.5 meters above sea level)).', ko: '이 수치는 해수면에서 고작 1.5m 위에 지어진 도시로서는 큰 수치다.' },
        { en: 'Some [v:believe] / that parts of Bangkok [v:will be] underwater by 2030.', ko: '어떤 사람은 2030년이 되면 방콕 일부가 물에 잠길 것이라 믿는다.' },
        { en: '[ger:Saving] Bangkok [v:will take] time, money, and effort.', ko: '방콕을 구하려면 시간과 돈, 노력이 들 것이다.' },
        { en: 'The government of Thailand [v:must act] fast / if it [v:wants] [ti:to avoid] this disaster.', ko: '이런 재난을 피하고자 한다면 태국 정부는 신속하게 행동을 취해야 한다.' },
        { en: 'If the government of Thailand [v:waits] for too long, / it [v:might find] / that it only [v:has] one option left: / [v:leave] the capital of the country and [v:build] a new city somewhere else.', ko: '만약 태국 정부가 너무 오래 지체한다면, 남는 선택권은 오직 하나밖에 없을지도 모른다. 바로 태국의 수도를 떠나 다른 곳에 새 도시를 짓는 일이다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '②', t: [
        '② 관계부사 where 뒤에는 완전한 구조가 와야 하는데, was built 이하는 주어가 없는 불완전한 형태이다.',
        '따라서 where를 a city를 선행사로 하는 주격 관계대명사 that 또는 which로 바꿔야 한다.',
        '① 주어가 단수형인 Thailand’s capital이므로 단수동사 is가 알맞게 쓰였다.',
        '③ 주어 자리에 동명사 Saving이 알맞게 쓰였다.',
        '④ want는 to부정사를 목적어로 취하는 동사이므로 to avoid가 알맞게 쓰였다.',
        '⑤ leave와 함께 and로 연결된 병렬 구조이므로 build가 알맞게 쓰였다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Sharing household chores ① <u>is</u> essential for a strong, caring relationship. Many couples find balance by ensuring that whoever cooks dinner doesn’t need to clean up, leaving it for the other person. Some choose a specific day for cleaning and other tasks, ② <u>creating</u> a shared routine. Including children in chores encourages responsibility and teamwork. What matters is keeping things fair for everyone. When you divide chores, ③ <u>{mark:making}</u> sure no one feels like they’re doing too much or too little. ④ <u>To keep</u> from arguing about which chores need to be done, create a family chore chart. This list helps each family member ⑤ <u>feel</u> supported and organizes household duties.' }], plain: true },
        { opts: SPOTS, answer: 2 }],
      side: [{ h: 'Q2', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('making → make') }, { words: WORDS.p2 }],
      trans: [
        { en: '[ger:Sharing] household chores [v:is] essential for a strong, caring relationship.', ko: '집안일을 함께 하는 것은 돈독하고 배려하는 관계에 필수이다.' },
        { en: 'Many couples [v:find] balance / by [ger:ensuring] / that whoever [v:cooks] dinner [v:doesn’t need] [ti:to clean] up, / [pt:leaving] it for the other person.', ko: '많은 부부들은 저녁 식사를 요리하는 사람이 누구든지 청소는 상대방에게 맡기며 그 일을 할 필요가 없음을 확실히 해서 균형을 찾는다.' },
        { en: 'Some [v:choose] a specific day for cleaning and other tasks, / [pt:creating] a shared routine.', ko: '어떤 부부들은 청소와 다른 일을 위해 특정한 하루를 선택하여 공유되는 루틴을 만든다.' },
        { en: '[ger:Including] children in chores [v:encourages] responsibility and teamwork.', ko: '집안일에 어린이를 포함하는 것은 책임감과 팀워크를 장려한다.' },
        { en: '((What [v:matters])) [v:is] [ger:keeping] things fair for everyone.', ko: '중요한 것은 일이 모두에게 공평한 상태를 유지하는 것이다.' },
        { en: 'When you [v:divide] chores, / [v:make] sure / no one [v:feels] like they[v:’re doing] too much or too little.', ko: '당신이 집안일을 분담할 때, 어느 누구도 자기가 너무 많은 혹은 너무 적은 일을 하고 있는 것처럼 느끼지 않도록 확실히 하라.' },
        { en: '[ti:To keep] from [ger:arguing] about which chores [v:need] [ti:to be done], / [v:create] a family chore chart.', ko: '어떤 일을 할 필요가 있는지에 대한 논쟁을 하지 않기 위해, 가족 일 차트를 만들어라.' },
        { en: 'This list [v:helps] each family member feel supported / and [v:organizes] household duties.', ko: '이 목록은 가족 구성원 각각이 지지를 받는다고 느끼는 데 도움을 주며 가정의 업무를 조직한다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③', t: [
        '③ When you divide chores는 부사절로, 뒤에는 주어와 동사를 갖춘 문장이 이어져야 한다.',
        'making sure로 쓰면 동사가 없는 문장이 되므로 making을 동사원형 make로 바꿔 명령문의 형태로 써야 한다.',
        '① 동명사 주어(Sharing household chores)는 단수 취급하므로 단수동사(is)가 알맞게 쓰였다.',
        '② 앞에 이미 동사(choose)가 있으므로 준동사 자리이다.',
        'Some이 의미상 주어이며 create와 능동 관계이므로 현재분사로 시작하는 분사구문(creating ~)이 알맞게 쓰였다.',
        '④ ‘~하기 위하여’라는 목적의 의미로 부사 역할을 하는 to부정사구(To keep ~ be done)가 알맞게 쓰였다.',
        '⑤ 〈help+O+C〉의 구조로, help는 목적격보어(C)로 원형부정사 또는 to부정사를 취하므로 feel이 알맞게 쓰였다.'] }] }] },

    /* p.135 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Do you feel like you need a moment of calm after a long day? If you ① <u>do</u>, a long, hot bath might be just what you need. It can be one of the fastest ways to isolate yourself from the rest of the world. Preparing for a bath doesn’t take long, and you can make it your own. Some people enjoy ② <u>reading</u> a favorite book, while others prefer dim lighting and a few candles. Adding soothing music could make the experience more relaxing. There are no set rules — simply do ③ <u>what</u> makes you feel most comfortable. Those who make time for a bath often discover ④ <u>its</u> benefits. This practice helps boost circulation, loosens tense muscles, and allows you to truly relax. Try one tonight and feel the difference. With a clear mind and relaxed body, life seems a little easier to handle. And after your bath, don’t forget ⑤ <u>{mark:drinking}</u> lots of water to stay refreshed.' }], plain: true },
        { opts: SPOTS, answer: 4 }],
      side: [{ h: 'Q3', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('drinking → to drink') }, { words: WORDS.p3 }],
      trans: [
        { en: '[v:Do] you [v:feel] like you [v:need] a moment of calm after a long day?', ko: '긴 하루를 보내고 한 순간의 평온이 필요한 것처럼 느끼는가?' },
        { en: 'If you [v:do], / a long, hot bath [v:might be] just ((what you [v:need])).', ko: '그렇다면 뜨거운 목욕을 오래 하는 것이 바로 당신에게 필요한 것일지도 모른다.' },
        { en: 'It [v:can be] one of the fastest ways ((to isolate yourself from the rest of the world)).', ko: '그것은 당신 자신을 나머지 세상으로부터 분리하는 가장 빠른 방법 중 하나가 될 수 있다.' },
        { en: '[ger:Preparing] for a bath [v:doesn’t take] long, / and you [v:can make] it your own.', ko: '목욕을 준비하는 것은 오래 걸리지 않으며, 그것을 당신 자신의 것으로 만들 수 있다.' },
        { en: 'Some people [v:enjoy] [ger:reading] a favorite book, / while others [v:prefer] dim lighting and a few candles.', ko: '어떤 사람들은 가장 좋아하는 책 읽기를 즐기는 반면, 다른 사람들은 어둑한 조명과 몇 개의 촛불을 더 선호한다.' },
        { en: '[ger:Adding] soothing music [v:could make] the experience more relaxing.', ko: '진정시켜 주는 음악을 더하면 그 경험을 더욱 편안하게 만들어 줄 수 있다.' },
        { en: 'There [v:are] no set rules — / simply [v:do] ((what [v:makes] you feel most comfortable)).', ko: '정해진 규칙은 없으며 그저 당신이 가장 편안하게 느끼게 해 줄 것을 해라.' },
        { en: 'Those ((who [v:make] time for a bath)) often [v:discover] its benefits.', ko: '목욕하려고 시간을 내는 사람들은 많은 경우 그것의 혜택을 발견한다.' },
        { en: 'This practice [v:helps] boost circulation, [v:loosens] tense muscles, / and [v:allows] you [ti:to] truly [ti:relax].', ko: '이 습관은 혈액 순환을 증진시키는 데 도움을 주고, 긴장한 근육을 풀어주며, 당신이 진정으로 긴장을 풀게 해 준다.' },
        { en: '[v:Try] one tonight and [v:feel] the difference. / With a clear mind and relaxed body, / life [v:seems] a little easier [ti:to handle].', ko: '하룻밤 시도해 보고 차이를 느껴 보라. 맑은 정신과 편안한 몸이 있으면 삶은 약간 더 다루기 쉬워 보인다.' },
        { en: 'And after your bath, / [v:don’t forget] [ti:to drink] lots of water / [ti:to stay] refreshed.', ko: '그리고 목욕을 마친 후에는 상쾌한 상태를 유지하기 위해 많은 물을 마실 것을 잊지 말라.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤', t: [
        '⑤ 문맥상 ‘물을 마실 것을 잊지 말라’는 미래의 의미가 되어야 하므로 drinking을 to drink로 바꿔야 한다.',
        '〈forget+v-ing〉는 ‘v했던 것을 잊다’라는 뜻으로 과거의 일에 대한 표현이다.',
        '① do는 앞의 feel like ~ after a long day를 가리키는 대동사이다.',
        '일반동사 feel에 대한 대동사 do가 알맞게 쓰였다.',
        '② enjoy는 동명사를 목적어로 취하는 동사이므로 reading이 알맞게 쓰였다.',
        '③ 명령문 simply do의 목적어 자리이다.',
        '뒤에 주어가 없는 불완전한 절이 이어지고 앞에 수식할 명사가 없으므로 선행사를 포함하는 관계대명사 what이 알맞게 쓰였다.',
        '④ 앞에 나온 a bath를 가리키는 소유격으로 사용되어야 하므로 its가 알맞게 쓰였다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: 'Spending time with a companion animal can be one of the most calming and rewarding experiences in life. Studies show that ① <u>living</u> with a companion animal reduces stress by promoting relaxation and provides excellent health benefits. Taking a few minutes to play with your dog or cat brightens your mood, lowers your blood pressure, helps you breathe more slowly, and keeps you ② <u>active</u>. If you have a dog, visiting your local dog park, ③ <u>{mark:which}</u> both you and your companion animal can make new friends, can be a delightful outing. If you don’t have a companion animal, consider ④ <u>adopting</u> one from a local shelter. They bring so much joy and comfort ⑤ <u>that</u> you may want to spend more time with them each day.' }], plain: true },
        { opts: SPOTS, answer: 2 }],
      side: [{ h: 'Q4', title: '밑줄 친 부분 중 어법상 틀린 부분을 찾아 바르게 고치시오.', t: A('which → where') }, { words: WORDS.p4 }],
      trans: [
        { en: '[ger:Spending] time with a companion animal [v:can be] one of the most calming and rewarding experiences in life.', ko: '반려동물과 함께 시간을 보내는 것은 인생에서 가장 안정되고 보람찬 경험 중 하나가 될 수 있다.' },
        { en: 'Studies [v:show] / that [ger:living] with a companion animal [v:reduces] stress by [ger:promoting] relaxation / and [v:provides] excellent health benefits.', ko: '연구에 따르면 반려동물과 함께 사는 것은 긴장 완화를 촉진하여 스트레스를 줄이고 우수한 건강상 이점을 제공한다.' },
        { en: '[ger:Taking] a few minutes [ti:to play] with your dog or cat / [v:brightens] your mood, [v:lowers] your blood pressure, [v:helps] you breathe more slowly, / and [v:keeps] you active.', ko: '당신의 개나 고양이와 노는 데 몇 분을 보내는 것은 당신의 기분을 밝게 하고, 혈압을 낮춰주고, 더 천천히 호흡하는 데 도움을 주며, 활동적인 상태를 유지하게 해 준다.' },
        { en: 'If you [v:have] a dog, / [ger:visiting] your local dog park, / where both you and your companion animal [v:can make] new friends, / [v:can be] a delightful outing.', ko: '개를 기른다면, 당신 지역의 강아지 공원을 방문하는 것은 즐거운 소풍이 될 수 있는데, 그곳에서 당신과 당신의 반려동물 모두 새 친구를 사귈 수 있다.' },
        { en: 'If you [v:don’t have] a companion animal, / [v:consider] [ger:adopting] one from a local shelter.', ko: '반려동물이 없다면, 지역 동물 보호소에서 한 마리를 입양하는 것을 고려해 보라.' },
        { en: 'They [v:bring] so much joy and comfort / that you [v:may want] [ti:to spend] more time with them each day.', ko: '그들은 아주 많은 기쁨과 위안을 가져다주어서 당신은 매일 그들과 함께 더 많은 시간을 보내고 싶을 수도 있다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③', t: [
        '③ 뒤에 이어지는 절이 ‘주어(both you and your companion animal)+동사(can make)+목적어(new friends)’로 완전한 구조를 이루고 있고 선행사가 your local dog park라는 장소이므로, 관계대명사 which를 장소를 나타내는 관계부사 where로 바꿔야 한다.',
        '① that절의 주어 역할을 하는 동명사구가 알맞게 쓰였다.',
        '② 〈keep+O+C〉 구조이며 목적격보어로 형용사 active가 알맞게 쓰였다.',
        '④ 동사 consider는 동명사를 목적어로 취하므로 adopting이 알맞게 쓰였다.',
        '⑤ ‘아주 …해서 ~하다’라는 뜻의 〈so ... that ~〉 구문이 알맞게 쓰였다.'] }] }] }
  ]
};
