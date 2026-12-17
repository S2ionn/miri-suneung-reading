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
  p2: [['citizen', '시민'], ['support', '지원(하다)'], ['volunteer', '자원봉사자'], ['department', '(정부·기업체 등과 같은 조직의 한) 부서'], ['organize', '조직하다'], ['provide', '제공하다'], ['general', '일반적인, 보통의'], ['nursing', '간호직'], ['including', '~을 포함하여'], ['cuddle', '껴안기, 포옹'], ['appreciate', '고마워하다'], ['currently', '현재, 지금'], ['unpaid', '무급의'], ['seek', '찾다'], ['opportunity', '기회']],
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
        { ko: '제인 왓슨 씨에게 저는 Crestville 고등학교의 과학 교사인 존 오스틴입니다. 최근에 선생님의 환경 관련 신간을 읽고 감명 받았습니다. 제 학생들도 선생님의 책을 읽고 수업 시간에 토론을 했습니다.' },
        { ko: '학생들이 선생님의 책을 아주 좋아해서, 선생님을 저희 학교로 초대해 특별 강연을 부탁드리고 싶습니다. 날짜와 시간은 선생님의 일정에 맞출 수 있습니다.' },
        { ko: '선생님께서 저희 학교에 와주신다면 학생들에게 정말 멋진 경험이 될 것입니다. 와주신다면 정말 감사하겠습니다. 감사합니다. 존 오스틴' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '③', t: [
          '배경 설명 이후 중반부에서 작가에게 특별 강연을 부탁하고 있다(so I’d like to ask you to visit our school and give a special lecture.).',
          '따라서 글의 목적으로 가장 적절한 것은 ③이다.'] }] }],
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
        { en: 'Dear Neighbor, / This fall / I [v:find] myself [pt:bothered] by a matter ((we [v:discussed] briefly last year)).', ko: '친애하는 이웃분들에게, 이번 가을 저는 우리가 작년에 잠깐 논의한 문제 때문에 불편해하는 저 자신을 발견합니다.' },
        { en: 'Perhaps you[v:’ve forgotten], / so I [v:thought] / I[v:’d put] it in writing this time.', ko: '아마도 당신이 잊어버리셨을 것 같아, 이번에는 글로 적어야겠다고 생각했습니다.' },
        { en: 'It[v:’s] about the leaves ((your sons [v:clean up] and [v:put] in piles beside the street)).', ko: '당신의 아들들이 청소한 뒤에 길가에 쌓아둔 낙엽 더미에 관한 것입니다.' },
        { en: 'As you [v:know], / our town often [v:waits] weeks / before [ger:picking up] leaves ((that [v:have been piled] beside the street)).', ko: '아시다시피 우리 마을은 길가에 쌓아둔 낙엽을 수거해가기까지 몇 주를 기다려야 합니다.' },
        { en: 'During that time, / if the piles ((in front of your house)) [v:seem] [ti:to be getting] smaller, / it[v:’s] not an illusion.', ko: '이 기간 동안 당신의 집 앞에 있던 낙엽 더미가 점점 작아지는 것 같다면 그것은 착시가 아닙니다.' },
        { en: 'Many of those leaves [v:blow] right next door / and [v:end up] on my front yard.', ko: '그 낙엽 중 상당 부분이 바로 옆집으로 날아가, 결국 저희 집 앞마당에 쌓이게 됩니다.' },
        { en: 'May I [v:suggest] / that you [v:use] lawn bags?', ko: '잔디 담는 자루를 사용하시면 어떨까요?' },
        { en: 'The cost of lawn bags [v:is] low, / and you[v:’ll notice] an improvement very quickly. / And I[v:’d be] most appreciative. / Sincerely, John Miller', ko: '잔디 담는 자루의 가격은 저렴하고 즉각적으로 개선되는 것을 볼 수 있을 것입니다. 그리고 그렇게 해주시면 저로서는 매우 감사하겠습니다. 진심을 담아, 존 밀러' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '① 이웃의 낙엽 더미 관리 개선을 제안하려고', t: [
          '옆집 아들들이 청소한 뒤 쌓아 놓는 낙엽이 바람에 날려 자신의 집 앞마당에 쌓이게 되므로, 잔디 담는 자루를 사용하는 것이 어떠냐고 제안하고 있다(May I suggest that you use lawn bags?).',
          '따라서 글의 목적으로 가장 적절한 것은 ①이다.',
          '④ 관리 소홀에 불평하는 것이 아니라 개선 방안을 제시했기 때문에 오답이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'Dear Future Citizen Support Service Volunteers,' },
                { en: 'Citizen Support Service is one of the small departments in this city that organize volunteer programs designed to help citizens living alone. We provide support to general health and nursing programs, including the Child Health Clinic Program and our Cuddle Program (support for families with new babies). Our clients greatly appreciate the efforts of all the wonderful workers in making their lives better. {mark:We currently welcome new unpaid workers who are seeking great opportunities to do volunteer work.} Feel free to call us if you are interested.', p: true }], plain: true },
        { opts: ['자원봉사자를 모집하려고', '교육 프로그램을 소개하려고', '시의회의 의정 활동을 홍보하려고', '자원봉사자들의 수고를 격려하려고', '자원봉사자들의 도움을 원하는 신청자를 받으려고'], answer: 0, col: true }],
      side: [{ h: 'Q2', title: '글에서 필자의 의도가 가장 강하게 드러나는 문장을 찾아 밑줄 그으시오.', t: A('We currently welcome new unpaid workers who are seeking great opportunities to do volunteer work.') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Dear Future Citizen Support Service Volunteers, / Citizen Support Service [v:is] one of the small departments in this city / ((that [v:organize] volunteer programs)) (([pt:designed] [ti:to help] citizens (([pt:living] alone)))).', ko: '친애하는 시민 지원 서비스 미래 자원봉사자분들에게 시민 지원 서비스는 혼자 사는 시민들을 돕기 위해 마련된 자원봉사자 프로그램을 조직하는 우리 시의 소규모 부서 중 하나입니다.' },
        { en: 'We [v:provide] support to general health and nursing programs, / including the Child Health Clinic Program and our Cuddle Program (support for families with new babies).', ko: '저희는 아동 건강 클리닉 프로그램과 (신생아 가정을 지원하는) 껴안기 프로그램을 포함한, 일반 건강 및 간호 프로그램에 대한 지원도 제공하고 있습니다.' },
        { en: 'Our clients greatly [v:appreciate] the efforts of all the wonderful workers / in [ger:making] their lives better.', ko: '저희 고객들은 그들의 삶을 향상시키기 위해 기울이는 모든 훌륭한 일꾼들의 수고에 매우 감사해하고 있습니다.' },
        { en: 'We currently [v:welcome] new unpaid workers ((who [v:are seeking] great opportunities [ti:to do] volunteer work)).', ko: '현재 저희는 자원봉사 일을 할 수 있는 멋진 기회를 찾고 있는 신규 무급 일꾼을 환영하고 있습니다.' },
        { en: '[v:Feel] free [ti:to call] us / if you [v:are] interested.', ko: '관심 있으시면 자유롭게 저희에게 전화주세요.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '① 자원봉사자를 모집하려고', t: [
          '시민 지원 서비스에 대해 설명한 후, 이곳에서 일할 자원봉사자를 모집한다(We currently welcome new unpaid workers who are seeking great opportunities to do volunteer work.)고 말하고 있으므로 글의 목적으로 가장 적절한 것은 ①이다.',
          '④ 자원봉사자들의 수고에 고마워하고 있지만, 격려하기 위해 쓰여진 글은 아니다.',
          '⑤ ‘자원봉사자의 도움을 원하는 신청자’가 아니라 ‘자원봉사자’를 모집하므로 오답이다.'] }] }] },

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
        { en: 'To whom it may concern: / I [v:have been concerned] about the increasing risk of vehicle theft, / as criminals [v:are becoming] more sophisticated every day.', ko: '관계자 분께, 저는 범죄자들이 날이 갈수록 더 노련해짐에 따라, 차량 절도의 위험이 증가하고 있다는 점을 우려하고 있습니다.' },
        { en: 'A British company [v:has] recently [v:developed] a new device ((that [v:uses] a small in-car security camera [ti:to detect] intruders)).', ko: '최근 한 영국 회사가 불법 침입자를 감지하려고 차량 내 작은 보안 카메라를 사용한 새로운 장치를 개발했습니다.' },
        { en: 'When it [v:detects] a thief, / a thick cloud of smoke [v:fills] the car.', ko: '도둑을 감지하면, 차 안에 짙은 연기가 가득 차게 됩니다.' },
        { en: 'Additionally, / the car [v:will refuse] [ti:to start], / and a loud alarm with flashing lights [v:will activate].', ko: '게다가 차량은 시동이 걸리지 않으며 큰 소리의 경고음과 함께 깜빡이는 불빛이 작동하게 됩니다.' },
        { en: 'I strongly [v:recommend] [ger:considering] the adoption of this technology / for the parking areas of our apartment complex. / Thank you, Grace Roberts', ko: '우리 아파트 단지의 주차장에 이 기술을 채택하는 것을 고려해 주시기를 강력히 권장합니다. 감사합니다. 그레이스 로버츠' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤ 아파트 주차장에 보안 기술 도입을 권장하려고', t: [
          '차 도둑을 잡는 새로운 장치의 성능에 대해 설명하며 이를 아파트 단지에 보급할 것을 요구하고 있다.',
          '따라서 글의 목적으로 가장 적절한 것은 ⑤이다.',
          '①, ③, ④ 글에서 자주 반복되는 어구를 활용한 오답 선지이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 목적으로 가장 적절한 것은?' },
        { pas: [{ en: 'Dear Jim,' },
                { en: '{mark:I know I’ll see you soon, but I wanted to tell someone about the coolest job in the world!} Aunt Betty works as a park ranger at Yosemite National Park. The job is kind of like a mix between an outdoor police officer and a scientist. Betty told me that last month she stopped some people from killing a rare species. She actually jumped out of a car and yelled, “Hands up!” How cool is that? Betty said that all you need to become a park ranger is a love for the natural world. I’m already looking up science programs at the local universities. I’m sure I will become a park ranger!', p: true },
                { en: 'Yours truly,<br>Jill', p: true }], fn: '*park ranger 공원 경비원', plain: true },
        { opts: ['희귀종의 보호를 부탁하려고', '직업 추천서 작성을 부탁하려고', '고향에 돌아가는 것을 알리려고', '자신이 희망하는 직업에 대해 알리려고', '졸업 후의 진로에 대해 조언을 얻으려고'], answer: 3, col: true }],
      side: [{ h: 'Q4', title: '글에서 필자의 의도가 가장 강하게 드러나는 문장을 찾아 밑줄 그으시오.', t: A('I know I’ll see you soon, but I wanted to tell someone about the coolest job in the world!') }, { words: WORDS.p4 }],
      trans: [
        { en: 'Dear Jim, / I [v:know] I[v:’ll see] you soon, / but I [v:wanted] [ti:to tell] someone about the coolest job in the world!', ko: '친애하는 짐에게, 곧 널 만날 거란 걸 알지만, 세상에서 가장 멋진 직업에 대해 누군가에게 이야기하고 싶었어!' },
        { en: 'Aunt Betty [v:works] as a park ranger at Yosemite National Park. / The job [v:is] kind of like a mix between an outdoor police officer and a scientist.', ko: '베티 고모는 요세미티 국립공원에서 공원 경비원으로 일하고 있어. 그 직업은 야외 경찰관과 과학자를 섞어놓은 것 같은 유형이라고 해.' },
        { en: 'Betty [v:told] me / that last month she [v:stopped] some people from [ger:killing] a rare species.', ko: '베티 고모가 나에게 들려준 이야기가 있는데, 지난달에 어떤 사람들이 희귀종을 죽이려고 하는 걸 고모가 저지했다지 뭐야.' },
        { en: 'She actually [v:jumped] out of a car and [v:yelled], “Hands up!” / How cool [v:is] that?', ko: '실제로 그때 고모는 차에서 뛰어나와 “손들어!” 하고 소리쳤대. 정말 멋지지 않니?' },
        { en: 'Betty [v:said] / that all ((you [v:need] [ti:to become] a park ranger)) [v:is] a love for the natural world.', ko: '베티 고모는 공원 경비원이 되기 위해 필요한 것은 오직 자연에 대한 사랑뿐이라고 했어.' },
        { en: 'I[v:’m] already [v:looking up] science programs at the local universities. / I[v:’m] sure / I [v:will become] a park ranger! / Yours truly, Jill', ko: '난 벌써 우리 지역 대학에서 과학 프로그램을 알아보고 있어. 난 내가 공원 경비원이 될 거라고 확신해! 너의 진정한 친구, 질' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④ 자신이 희망하는 직업에 대해 알리려고', t: [
          '첫 문장에서 질은 짐에게 ‘세상에서 가장 멋진 직업에 대해 이야기하고 싶었다’고 말하고 있으며, 마지막 문장에서도 ‘자신이 공원 경비원이 될 것이라고 확신한다’고 말하고 있다.',
          '따라서 글의 목적으로 가장 적절한 것은 ④이다.',
          '① 본문에 나온 단어 a rare species를 이용하여 만든 오답 선지이다.'] }] }] }
  ]
};
