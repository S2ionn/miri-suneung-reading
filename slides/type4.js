/* 미리 수능 영어 기초 독해 · Chapter 3 유형 04 목적 (p.76~79)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (글쓴이의 의도가 드러나는 문장), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  check: [['have trouble (in) v-ing', 'v하는 데 어려움을 겪다'], ['billions of', '수십억의'], ['struggle', '어려움을 겪다; 싸우다'], ['sleep disorder', '수면 장애'],
          ['suffer from', '~로 고통받다'], ['register', '등록하다'], ['seminar', '세미나']],
  taste: [['impress', '감명[감동]을 주다'], ['environment', '환경'], ['discussion', '토론, 토의'], ['lecture', '강연, 강의'], ['set a date', '날짜를 정하다'],
          ['suit', '~에게 맞다[괜찮다]; ~에게 어울리다'], ['grateful', '감사하는'], ['regards', '(편지에서의) 안부 인사']],
  p1: [['bother', '불편하게 하다, 신경 쓰이게 하다'], ['discuss', '논의하다, 상의하다'], ['briefly', '잠깐, 잠시'], ['pile', '더미; 쌓다'], ['illusion', '착시, 착각'], ['end up', '결국 ~하게 되다'],
       ['suggest', '제안하다'], ['lawn', '잔디'], ['cost', '가격, 비용'], ['notice', '(보거나 듣고) 알다; 주목하다'], ['improvement', '개선'], ['appreciative', '감사하는, 고마워하는']],
  p2: [['citizen', '시민'], ['support', '지원(하다)'], ['volunteer', '자원봉사자'], ['department', '(조직의 한) 부서'], ['organize', '조직하다'], ['provide', '제공하다'], ['general', '일반적인, 보통의'],
       ['nursing', '간호직'], ['including', '~을 포함하여'], ['cuddle', '껴안기, 포옹'], ['appreciate', '고마워하다'], ['currently', '현재, 지금'], ['unpaid', '무급의'], ['seek', '찾다'], ['opportunity', '기회']],
  p3: [['concern', '관련되다; ~를 우려하게 만들다'], ['vehicle', '차량, 탈것'], ['theft', '절도'], ['<i>cf.</i> thief', '도둑, 절도범'], ['criminal', '범죄자'], ['sophisticated', '노련한; 세련된'],
       ['security', '보안, 경비'], ['detect', '감지하다'], ['activate', '작동하다'], ['adoption', '채택; 입양'], ['apartment complex', '아파트 단지']],
  p4: [['kind', '유형, 종류'], ['police officer', '경찰관'], ['rare', '희귀한'], ['jump out of', '~에서 뛰어나오다'], ['yell', '소리치다'], ['look up', '알아보다, 찾아보다'], ['local', '지역의, 현지의']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;

const UNIT = {
  id: 'type4',
  look: 'v2 bookpage',
  title: 'Chapter 3 유형 04 목적',
  slides: [
    { type: 'cover', chapter: 'Chapter 3 · 큰 그림 파악하기', title: ['유형 04', '{t:목적}'],
      book: '미리 수능 영어 기초 독해 · p.76~79' },

    /* p.76 */
    { type: 'page', sec: ['04', '목적'],
      blocks: [
        { list: ['글쓴이가 글을 쓴 의도를 파악하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글의 목적으로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '이 유형은 주로 <b>편지</b>나 <b>광고문</b>이 많이 나오는데, 그 중에서도 편지의 비중이 높아.<br>자, 그럼 편지나 광고문을 쓰는 목적이 뭘까?'],
          ['g', '편지는 단순히 소식을 알릴 때도 쓰고, 요청하거나 감사하거나 항의하는 등 정말 다양한 이유로 쓰는 것 같아요.<br>광고문은 무언가를 알리거나 사람들을 모집하려고 쓰는 경우가 많겠죠.'],
          ['t', '그래. 우린 정말 다양한 목적으로 글을 쓰지.<br>그런 편지나 광고문을 읽으면서 <b>글쓴이의 의도가 가장 분명하게 드러나는 문장</b>을 찾아야 해.']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['g', '그러니까 주제문을 찾으라는 말씀이시군요?'],
          ['t', '맞아. 주제문에 글을 쓴 목적이 그대로 드러나는 경우가 많거든. 하지만 그렇지 않은 경우도 있어.<br>한걸음 더 나아가서 글쓴이의 의도를 <b>추론</b>해야 할 때도 있는데, 예를 들어 ‘네가 대학에 합격했다는 소식을 듣고 무척 자랑스러웠다.’라는 내용의 글이라면 ‘대학 합격을 축하하려고’라는 목적을 추론할 수 있어야 해.']] }] },

    { type: 'page',
      blocks: [
        { check: '다음 글에서 글쓴이의 의도가 가장 분명하게 드러나는 문장을 고르시오.' },
        { pas: [{ en: '① Do you have trouble sleeping? ② In fact, billions of people around the world struggle with sleep disorders. ③ For many of them, getting a good night’s rest is almost impossible, and it is mainly caused by stress. {mark:④ If you suffer from a sleep disorder, register for this free seminar on sleep health.}' }], src: '모의 응용', plain: true },
        { ans: `정답 ${A('④')}` }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '④', t: [
          '①~③은 잠을 잘 못 자는 사람이 많고, 그 원인이 주로 스트레스라는 배경 설명이다.',
          `④ ${E('If you suffer from a sleep disorder, register for this free seminar on sleep health.')}에서 수면 장애가 있으면 무료 세미나에 등록하라고 권한다. 수면 건강 세미나 참가자를 모으려는 글쓴이의 의도가 이 문장에 가장 분명하게 드러난다.`] }] }] },

    /* p.77 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'Dear Ms. Jane Watson,' },
                { en: 'I am John Austin, a science teacher at Crestville High School. Recently I was impressed by the latest book you wrote about the environment. Also my students read your book and had a class discussion about it. They are big fans of your book, {mark:so I’d like to ask you to visit our school and give a special lecture.} We can set the date and time to suit your schedule. Having you at our school would be a fantastic experience for the students. We would be very grateful if you could come.', p: true },
                { en: 'Best regards,<br>John Austin', p: true }], src: '모의', plain: true },
        { opts: ['환경 보호의 중요성을 강조하려고', '글쓰기에서 주의할 점을 알려 주려고', '특강 강사로 작가의 방문을 요청하려고', '작가의 팬 사인회 일정 변경을 공지하려고', '작가가 쓴 책의 내용에 관하여 문의하려고'], answer: 2, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: 'Jane Watson 씨께, 저는 Crestville 고등학교의 과학 교사 John Austin입니다. 최근 저는 당신이 환경에 관해 쓴 최신 책에 감명을 받았습니다. 또 제 학생들도 당신의 책을 읽고 그 책에 대해 수업 시간에 토론을 했습니다.' },
        { ko: '학생들은 당신 책의 열렬한 팬이어서, 저희 학교를 방문해 특별 강연을 해 주시기를 부탁드리고 싶습니다. 날짜와 시간은 당신의 일정에 맞춰 정할 수 있습니다.' },
        { ko: '당신을 저희 학교에 모신다면 학생들에게 멋진 경험이 될 것입니다. 와 주신다면 정말 감사하겠습니다. John Austin 드림' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③', t: [
          '<b>1</b>　글쓴이의 의도가 가장 잘 드러나는 문장을 찾는다. 네 번째 문장(~, so I’d like to ask you to visit our school and give a special lecture.)에서 가장 분명하게 드러난다.',
          '<b>2</b>　이후에도 작가의 일정에 맞춰 날짜와 시간을 정할 수 있다고 하고, 작가의 방문이 학생들에게 좋은 경험이 될 것이라고 다시 한번 방문을 요청하며 글을 마무리하고 있다.',
          '<b>3</b>　이 편지글은 간단한 인사말과 배경 상황 설명 이후, 중반부에 편지를 쓴 진짜 의도를 밝힌다. 그 요청을 구체화하고 부연 설명하며 편지를 마무리하고 있으므로 ‘특강 강사로 작가의 방문을 요청하려는 것’이 이 글의 목적이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>주제문</b> 글쓴이의 의도가 가장 분명하게 드러나는 문장 (~, so I’d like to ask you to visit our school and give a special lecture.)<br><b>후반부</b> 글의 목적을 재언급' }] },

    /* p.78 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'Dear Neighbor,' },
                { en: 'This fall I find myself bothered by a matter we discussed briefly last year. Perhaps you’ve forgotten, so I thought I’d put it in writing this time. It’s about the leaves your sons clean up and put in piles beside the street. As you know, our town often waits weeks before picking up leaves that have been piled beside the street. During that time, if the piles in front of your house seem to be getting smaller, it’s not an illusion. Many of those leaves blow right next door and end up on my front yard. {mark:May I suggest that you use lawn bags?} The cost of lawn bags is low, and you’ll notice an improvement very quickly. And I’d be most appreciative.', p: true },
                { en: 'Sincerely,<br>John Miller', p: true }], plain: true },
        { opts: ['이웃의 낙엽 더미 관리 개선을 제안하려고', '마을의 낙엽 관리 방법 변경을 안내하려고', '새로 개발한 잔디 깎는 기계를 홍보하려고', '이웃의 쓰레기 관리 소홀에 대해 불평하려고', '마을의 낙엽을 쓸어주는 이웃에게 감사하려고'], answer: 0, col: true }],
      side: [{ h: 'Q1', title: '글에서 필자의 의도가 가장 강하게 드러나는 문장을 찾아 밑줄 그으시오.', t: A('May I suggest that you use lawn bags?') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Dear Neighbor, / This fall / I [v:find] myself [pt:bothered] by a matter ((we [v:discussed] briefly last year)).', ko: '이웃분께, 이번 가을 저는 작년에 잠깐 이야기 나누었던 문제로 신경이 쓰이고 있습니다.' },
        { en: 'Perhaps you[v:’ve forgotten], / so I [v:thought] / I[v:’d put] it in writing this time.', ko: '아마 잊으셨을 것 같아서, 이번에는 글로 적어야겠다고 생각했습니다.' },
        { en: 'It[v:’s] about the leaves ((your sons [v:clean up] and [v:put] in piles beside the street)).', ko: '댁의 아드님들이 쓸어 모아 길가에 더미로 쌓아 두는 낙엽에 관한 것입니다.' },
        { en: 'As you [v:know], / our town often [v:waits] weeks / before [ger:picking up] leaves ((that [v:have been piled] beside the street)).', ko: '아시다시피, 우리 마을은 길가에 쌓인 낙엽을 수거하기까지 종종 몇 주를 기다립니다.' },
        { en: 'During that time, / if the piles ((in front of your house)) [v:seem] [ti:to be getting] smaller, / it[v:’s] not an illusion.', ko: '그동안 댁 앞의 낙엽 더미가 작아지는 것처럼 보인다면, 그것은 착각이 아닙니다.' },
        { en: 'Many of those leaves [v:blow] right next door / and [v:end up] on my front yard.', ko: '그 낙엽 중 많은 양이 바로 옆집으로 날아와 결국 저희 앞마당에 떨어집니다.' },
        { en: 'May I [v:suggest] / that you [v:use] lawn bags?', ko: '잔디용 봉투를 쓰시기를 제안해도 될까요?' },
        { en: 'The cost of lawn bags [v:is] low, / and you[v:’ll notice] an improvement very quickly. / And I[v:’d be] most appreciative. / Sincerely, John Miller', ko: '잔디용 봉투는 값이 싸고, 아주 금방 나아지는 것을 아시게 될 겁니다. 그리고 그렇게 해 주시면 정말 감사하겠습니다. John Miller 드림' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '① 이웃의 낙엽 더미 관리 개선을 제안하려고', t: [
        '작년에 잠깐 이야기했던 문제가 다시 신경 쓰여 이번에는 글로 적는다며, 이웃의 아들들이 길가에 쌓아 두는 낙엽에 관한 이야기라고 밝힌다.',
        '마을이 낙엽을 몇 주 동안 수거하지 않는 사이, 그 낙엽이 옆집인 글쓴이의 앞마당으로 날아온다는 상황을 설명한다.',
        `${E('May I suggest that you use lawn bags?')}에서 잔디용 봉투를 쓰라고 제안한다. 글쓴이의 의도가 가장 강하게 드러나는 문장이다(Q1). 뒤에서 봉투가 싸고 금방 나아질 것이라며 제안을 덧붙인다.`,
        '② 마을의 낙엽 관리 방법은 바뀌지 않았다. ③ 잔디 깎는 기계는 나오지 않는다. ④ 낙엽 때문에 불편하다는 것은 제안의 배경일 뿐, 글은 해결 방법을 제안하며 끝난다. ⑤ 감사하려고 쓴 글이 아니다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'Dear Future Citizen Support Service Volunteers,' },
                { en: 'Citizen Support Service is one of the small departments in this city that organize volunteer programs designed to help citizens living alone. We provide support to general health and nursing programs, including the Child Health Clinic Program and our Cuddle Program (support for families with new babies). Our clients greatly appreciate the efforts of all the wonderful workers in making their lives better. {mark:We currently welcome new unpaid workers who are seeking great opportunities to do volunteer work.} Feel free to call us if you are interested.', p: true }], plain: true },
        { opts: ['자원봉사자를 모집하려고', '교육 프로그램을 소개하려고', '시의회의 의정 활동을 홍보하려고', '자원봉사자들의 수고를 격려하려고', '자원봉사자들의 도움을 원하는 신청자를 받으려고'], answer: 0, col: true }],
      side: [{ h: 'Q2', title: '글에서 필자의 의도가 가장 강하게 드러나는 문장을 찾아 밑줄 그으시오.', t: A('We currently welcome new unpaid workers who are seeking great opportunities to do volunteer work.') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Dear Future Citizen Support Service Volunteers, / Citizen Support Service [v:is] one of the small departments in this city / ((that [v:organize] volunteer programs)) (([pt:designed] [ti:to help] citizens (([pt:living] alone)))).', ko: '미래의 시민 지원 서비스 자원봉사자 여러분께, 시민 지원 서비스는 혼자 사는 시민들을 돕도록 만들어진 자원봉사 프로그램을 조직하는, 이 도시의 작은 부서 중 하나입니다.' },
        { en: 'We [v:provide] support to general health and nursing programs, / including the Child Health Clinic Program and our Cuddle Program (support for families with new babies).', ko: '저희는 아동 건강 클리닉 프로그램과 커들 프로그램(신생아가 있는 가정 지원)을 포함한 일반 건강 및 간호 프로그램을 지원합니다.' },
        { en: 'Our clients greatly [v:appreciate] the efforts of all the wonderful workers / in [ger:making] their lives better.', ko: '저희 고객들은 자신들의 삶을 더 낫게 만들어 주는 모든 훌륭한 봉사자들의 노력에 크게 고마워합니다.' },
        { en: 'We currently [v:welcome] new unpaid workers ((who [v:are seeking] great opportunities [ti:to do] volunteer work)).', ko: '저희는 현재 자원봉사를 할 좋은 기회를 찾고 있는 새로운 무급 봉사자를 환영합니다.' },
        { en: '[v:Feel] free [ti:to call] us / if you [v:are] interested.', ko: '관심이 있으시면 편하게 전화 주세요.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '① 자원봉사자를 모집하려고', t: [
        '받는 사람이 Future Citizen Support Service Volunteers(미래의 시민 지원 서비스 자원봉사자 여러분)이다. 앞으로 봉사자가 될 사람들에게 쓴 글임을 알 수 있다.',
        '앞부분은 시민 지원 서비스가 혼자 사는 시민을 돕는 부서이고, 어떤 프로그램을 지원하는지 소개한다.',
        `${E('We currently welcome new unpaid workers who are seeking great opportunities to do volunteer work.')}에서 새로운 무급 봉사자를 환영한다고 밝힌다. 글쓴이의 의도가 가장 강하게 드러나는 문장이다(Q2). 마지막 문장도 관심이 있으면 전화하라며 지원을 권한다.`,
        '② 프로그램 소개는 부서를 설명하는 배경이다. ③ 시의회는 나오지 않는다. ④ 지금 봉사자들의 수고를 격려하는 것이 아니라 새 봉사자를 찾는 글이다. ⑤ 도움을 받을 사람이 아니라 도움을 줄 사람을 찾는다.'] }] }] },

    /* p.79 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'To whom it may concern:' },
                { en: 'I have been concerned about the increasing risk of vehicle theft, as criminals are becoming more sophisticated every day. A British company has recently developed a new device that uses a small in-car security camera to detect intruders. When it detects a thief, a thick cloud of smoke fills the car. Additionally, the car will refuse to start, and a loud alarm with flashing lights will activate. {mark:I strongly recommend considering the adoption of this technology for the parking areas of our apartment complex.}', p: true },
                { en: 'Thank you,<br>Grace Roberts', p: true }], fn: '*intruder 불법 침입자', plain: true },
        { opts: ['차 도둑에 대해 경고하려고', '차 보험에 가입할 것을 권유하려고', '범죄를 당했을 때 지침을 설명하려고', '새로운 자동차에 대한 정보를 제공하려고', '아파트 주차장에 보안 기술 도입을 권장하려고'], answer: 4, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① a new car<br>② a new camera<br>③ a new security device<br>${A('정답 ③')}` }, { words: WORDS.p3 }],
      trans: [
        { en: 'To whom it may concern: / I [v:have been concerned] about the increasing risk of vehicle theft, / as criminals [v:are becoming] more sophisticated every day.', ko: '관계자분께, 범죄자들이 날마다 더 노련해지고 있어서, 저는 늘어나는 차량 절도 위험을 걱정해 왔습니다.' },
        { en: 'A British company [v:has] recently [v:developed] a new device ((that [v:uses] a small in-car security camera [ti:to detect] intruders)).', ko: '한 영국 회사가 최근 불법 침입자를 감지하기 위해 차 안의 작은 보안 카메라를 쓰는 새로운 장치를 개발했습니다.' },
        { en: 'When it [v:detects] a thief, / a thick cloud of smoke [v:fills] the car.', ko: '그것이 도둑을 감지하면, 짙은 연기가 차 안을 가득 채웁니다.' },
        { en: 'Additionally, / the car [v:will refuse] [ti:to start], / and a loud alarm with flashing lights [v:will activate].', ko: '게다가 차는 시동이 걸리지 않고, 번쩍이는 불빛과 함께 큰 경보음이 울립니다.' },
        { en: 'I strongly [v:recommend] [ger:considering] the adoption of this technology / for the parking areas of our apartment complex. / Thank you, Grace Roberts', ko: '저는 우리 아파트 단지 주차장에 이 기술을 도입하는 것을 고려해 보시기를 강력히 권합니다. 감사합니다. Grace Roberts 드림' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤ 아파트 주차장에 보안 기술 도입을 권장하려고', t: [
        '범죄자들이 노련해지면서 차량 절도 위험이 커지고 있어 걱정이라는 배경으로 시작한다.',
        '이어서 차 안의 보안 카메라로 침입자를 감지하면 연기가 차고, 시동이 걸리지 않고, 경보가 울리는 새로운 보안 장치(a new security device)를 소개한다(Q3).',
        `마지막 문장 ${E('I strongly recommend considering the adoption of this technology for the parking areas of our apartment complex.')}에서 아파트 단지 주차장에 이 기술을 도입하자고 권한다. 글쓴이의 의도가 가장 분명하게 드러나는 문장이다.`,
        '① 차량 절도 위험은 글을 쓴 배경일 뿐이다. ② 차 보험, ③ 범죄를 당했을 때의 지침은 나오지 않는다. ④ 새로운 자동차가 아니라 차에 다는 보안 장치를 소개한다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'Dear Jim,' },
                { en: '{mark:I know I’ll see you soon, but I wanted to tell someone about the coolest job in the world!} Aunt Betty works as a park ranger at Yosemite National Park. The job is kind of like a mix between an outdoor police officer and a scientist. Betty told me that last month she stopped some people from killing a rare species. She actually jumped out of a car and yelled, “Hands up!” How cool is that? Betty said that all you need to become a park ranger is a love for the natural world. I’m already looking up science programs at the local universities. I’m sure I will become a park ranger!', p: true },
                { en: 'Yours truly,<br>Jill', p: true }], fn: '*park ranger 공원 경비원', plain: true },
        { opts: ['희귀종의 보호를 부탁하려고', '직업 추천서 작성을 부탁하려고', '고향에 돌아가는 것을 알리려고', '자신이 희망하는 직업에 대해 알리려고', '졸업 후의 진로에 대해 조언을 얻으려고'], answer: 3, col: true }],
      side: [{ h: 'Q4', title: '글에서 필자의 의도가 가장 강하게 드러나는 문장을 찾아 밑줄 그으시오.', t: A('I know I’ll see you soon, but I wanted to tell someone about the coolest job in the world!') }, { words: WORDS.p4 }],
      trans: [
        { en: 'Dear Jim, / I [v:know] I[v:’ll see] you soon, / but I [v:wanted] [ti:to tell] someone about the coolest job in the world!', ko: 'Jim에게, 곧 만나겠지만, 세상에서 가장 멋진 직업에 대해 누군가에게 말하고 싶었어!' },
        { en: 'Aunt Betty [v:works] as a park ranger at Yosemite National Park. / The job [v:is] kind of like a mix between an outdoor police officer and a scientist.', ko: 'Betty 이모는 요세미티 국립공원에서 공원 경비원으로 일하셔. 그 직업은 야외 경찰관과 과학자를 섞어 놓은 것 같아.' },
        { en: 'Betty [v:told] me / that last month she [v:stopped] some people from [ger:killing] a rare species.', ko: 'Betty 이모는 지난달에 몇몇 사람들이 희귀종을 죽이는 것을 막았다고 말씀하셨어.' },
        { en: 'She actually [v:jumped] out of a car and [v:yelled], “Hands up!” / How cool [v:is] that?', ko: '이모는 정말로 차에서 뛰어나와 “손 들어!”라고 소리치셨대. 정말 멋지지 않아?' },
        { en: 'Betty [v:said] / that all ((you [v:need] [ti:to become] a park ranger)) [v:is] a love for the natural world.', ko: 'Betty 이모는 공원 경비원이 되는 데 필요한 것은 자연에 대한 사랑뿐이라고 말씀하셨어.' },
        { en: 'I[v:’m] already [v:looking up] science programs at the local universities. / I[v:’m] sure / I [v:will become] a park ranger! / Yours truly, Jill', ko: '나는 벌써 지역 대학들의 과학 프로그램을 찾아보고 있어. 나는 분명 공원 경비원이 될 거야! Jill이' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④ 자신이 희망하는 직업에 대해 알리려고', t: [
        `첫 문장 ${E('I know I’ll see you soon, but I wanted to tell someone about the coolest job in the world!')}에서 세상에서 가장 멋진 직업에 대해 누군가에게 말하고 싶었다며 편지를 쓴 이유를 밝힌다. 이 문장에서 필자의 의도가 가장 강하게 드러난다(Q4).`,
        '이어서 Betty 이모가 하는 공원 경비원(park ranger)이라는 직업이 어떤 일인지, 희귀종을 죽이려는 사람들을 막은 일을 소개한다.',
        '마지막에 지역 대학의 과학 프로그램을 벌써 찾아보고 있다며, 자신도 공원 경비원이 될 거라고 확신한다고 말한다. 따라서 자신이 희망하는 직업에 대해 알리려는 글이다.',
        '① 희귀종 이야기는 이모의 일을 보여 주는 예시이다. ② 추천서, ③ 고향에 돌아가는 일은 나오지 않는다. ⑤ 조언을 구하지 않고, 이미 공원 경비원이 되겠다고 마음먹었다.'] }] }] }
  ]
};
