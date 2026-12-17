/* 미리 수능 영어 기초 독해 · Chapter 5 유형 11 심경 (p.110~113)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   이 유형은 책에 CHECK UP 이 없다
   {mark:} 는 정답 확인 때 형광펜 (심경을 알려주는 표현), 정답·Q 답은 정답 및 해설(p.30~32) 기준 */
const WORDS = {
  taste: [['mailbox', '우체통, 우편함'], ['beat', '(심장이) 뛰다; 때리다, 두드리다'], ['rapidly', '빠르게, 급속히'], ['apply', '지원하다, 신청하다'], ['<i>cf.</i> application', '지원[신청](서); 적용'],
          ['sleep a wink', '한숨 자다'], ['tear into', '찢다'], ['envelope', '봉투'], ['emerge', '모습을 드러내다, 나오다; 드러나다, 알려지다'], ['phrase', '문구; 구절'], ['pleasure', '기쁨; 기쁜 일'],
          ['fantasy', '상상'], ['faraway', '멀리 떨어진, 먼'], ['[선택지]', ''], ['relaxed', '느긋한, 여유 있는; 편안한'], ['upset', '속상한, 마음이 상한'], ['anxious', '불안해하는'], ['delighted', '기쁜'],
          ['guilty', '죄책감이 드는'], ['confident', '자신감 있는'], ['grateful', '감사하는'], ['hopeful', '기대하는, 희망에 찬'], ['disappointed', '실망한']],
  p1: [['cabin', '오두막집'], ['incredible', '엄청난; 믿을 수 없는'], ['sense', '-감; 감각'], ['freedom', '해방; 자유'], ['grab', '붙잡다[움켜잡다]'], ['as soon as', '~ 하자마자'],
       ['chill', '오싹한 느낌; 오싹하게 만들다'], ['spine', '척추, 등뼈'], ['upstairs', '위층에서'], ['for a fact', '확실히'], ['stuff', '짐, 물건'], ['[선택지]', ''], ['relieved', '안도하는'],
       ['frightened', '겁먹은'], ['curious', '궁금한, 호기심 있는'], ['ashamed', '창피한, 부끄러운'], ['calm', '차분한, 침착한']],
  p2: [['pace', '서성거리다'], ['back and forth', '왔다 갔다'], ['announce', '발표하다'], ['<i>cf.</i> announcement', '발표, 공고'], ['hire', '채용[고용]하다'], ['insist', '(자신 있게) 단언하다; 고집하다'],
       ['mutter', '중얼거리다'], ['scan', '(대충) 훑어보다'], ['disbelief', '믿기지 않음'], ['[선택지]', ''], ['desperate', '절망적인'], ['irritated', '짜증 난'], ['doubtful', '의심하는']],
  p3: [['shortcut', '지름길'], ['cast', '(빛을) 드리우다[발하다]'], ['faint', '희미한'], ['glow', '(은은한) 불빛'], ['rustle', '바스락거리다'], ['glance', '휙 보다'], ['deserted', '사람이 없는'],
       ['pound', '쿵쿵 뛰다'], ['echo', '(소리가) 울리다'], ['exhale', '(숨을) 내쉬다'], ['[선택지]', ''], ['horrified', '섬뜩한']],
  p4: [['impress', '(좋은) 인상을 남기다'], ['hardly', '거의 ~ 않다'], ['vision', '시력'], ['injury', '부상'], ['struggle', '분투하다, 노력하다'], ['expression', '표정'], ['mean', '못된'],
       ['[선택지]', ''], ['furious', '몹시 화가 난'], ['jealous', '질투하는'], ['indifferent', '무관심한']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const TO = (a, b) => `${a} → ${b}`;

const UNIT = {
  id: 'type11',
  look: 'v2 bookpage',
  title: 'Chapter 5 유형 11 심경',
  slides: [
    { type: 'cover', chapter: 'Chapter 5 · 추론하기', title: ['유형 11', '{t:심경}'],
      book: '미리 수능 영어 기초 독해 · p.110~113' },

    /* p.110 */
    { type: 'page', sec: ['11', '심경'],
      blocks: [
        { list: ['글을 읽고 주인공의 심경을 파악하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글에 드러난 ______의 심경으로[심경 변화로] 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '이 유형에는 문학 작품이나 일화로 이루어진 지문이 나와. 글 속 주인공이 처한 상황에서 어떤 감정을 느낄지 추론하는 유형인데, <b>심경의 변화</b>를 묻는 경우가 많으니까 어느 한 부분만 읽고 섣불리 답을 고르는 건 위험해.'],
          ['g', '그럼 먼저 전체적인 상황과 흐름을 파악해야겠네요.<br>그런데 주인공의 심경은 어떻게 추론해요? 직접적으로 나오기도 하나요?']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '지문 속 <b>형용사</b>나 <b>부사</b>에 직접적으로 드러날 때도 있어. 하지만 심경이 직접적으로 나오지 않더라도 <b>상황</b>을 통해 충분히 추론할 수 있으니까 어렵게 생각하지 않아도 돼.<br>예를 들어서, ‘버스를 타려는데 지갑이 보이지 않는다.’라고 서술되고 있다면 이때 주인공의 심경은?'],
          ['g', '잃어버린 건 아닌지 불안할 것 같아요.']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '그렇지. 그래서 불안해하면서 집으로 되돌아갔는데, 식탁 위에 지갑이 있다면?'],
          ['g', '지갑을 잃어버리지 않아서 다행이라고 생각하고, 안도감도 느낄 거예요.'],
          ['t', '자, 어때? 상황을 통해 심경을 추론하는 것, 어렵지 않지?<br>심경과 관련된 형용사와 부사 표현을 알아두면 문제 푸는 데 도움이 될 거야.']] }] },

    /* p.111 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글에 드러난 ‘I’의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'As I walked from the mailbox, {mark:my heart was beating rapidly}. In my hands, I held the letter from the university I had applied to. I thought my grades were good enough to cross the line and my application letter was well written, but {mark:was it enough?} {mark:I hadn’t slept a wink for days.} As I carefully tore into the paper of the envelope, the letter slowly emerged with the opening phrase, “It is our great pleasure...” {mark:I shouted with joy}, “I am in!” As I held the letter, I began to make a fantasy about my college life in a faraway city.' }], src: '모의 응용', plain: true },
        { opts: [TO('relaxed', 'upset'), TO('anxious', 'delighted'), TO('guilty', 'confident'), TO('angry', 'grateful'), TO('hopeful', 'disappointed')], answer: 1, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '우체통에서 걸어올 때 내 심장은 빠르게 뛰고 있었다. 내 손에는 내가 지원했던 대학에서 보낸 편지가 들려 있었다. 내 성적은 합격할 만큼 좋았고 지원서도 잘 썼다고 생각했지만, 그것으로 충분했을까? 며칠 동안 한숨도 자지 못했다.' },
        { ko: '봉투의 종이를 조심스럽게 찢자 ‘매우 기쁘게도…’라는 첫 문구와 함께 편지가 천천히 모습을 드러냈다. 나는 기뻐서 소리를 질렀다. “합격이야!”' },
        { ko: '나는 편지를 손에 쥐고 멀리 떨어진 도시에서의 대학 생활에 대해 상상하기 시작했다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '② anxious → delighted', t: [
          '‘I’가 며칠 동안 한숨도 못 잘 정도로 불안해하는(anxious) 상태로 대학 합격 통지서를 기다리다가, 편지의 첫 문구가 ‘매우 기쁘게도…’로 시작되는 것을 보고 합격을 확신하게 되었고, 기뻐서(delighted) 소리치며 대학 생활을 상상하기 시작했으므로 정답은 ②이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 글을 읽으면서 주인공이 처한 상황을 파악한다.<br><b>2</b> 주인공이 처한 상황에서 느낄 심경을 추론한다.<br><b>3</b> 상황이 변함에 따라 주인공의 심경이 어떻게 변하는지도 추론한다.' }] },

    /* p.112 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글에 드러난 ‘I’의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'When I was 17, I asked my parents if I could stay in our family’s lake cabin alone for a few days. The cabin was always locked and it was in a safe area, so my parents agreed. They even let me borrow the car for the trip. Driving up there alone for the first time {mark:gave me an incredible sense of freedom}. {mark:I was finally a real adult.} After parking the car, I grabbed my bag and walked around to the back door. As soon as I stepped inside, I heard something that {mark:sent a chill through my spine}. Someone was in the shower upstairs! I knew for a fact that it wasn’t anyone in my family, so {mark:I dropped my stuff and ran}.' }], plain: true },
        { opts: [TO('worried', 'relieved'), TO('excited', 'frightened'), TO('curious', 'ashamed'), TO('bored', 'delighted'), TO('angry', 'calm')], answer: 1, col: true }],
      side: [{ h: 'Q1', title: '글의 마지막 부분에서 필자의 심경이 가장 잘 드러나는 행동을 찾아 밑줄 그으시오.', t: A('I dropped my stuff and ran.') }, { words: WORDS.p1 }],
      trans: [
        { en: 'When I [v:was] 17, / I [v:asked] my parents / if I [v:could stay] in our family’s lake cabin alone for a few days.', ko: '내가 열일곱 살이었을 때 나는 부모님께 우리 가족의 호숫가 오두막집에서 며칠 동안 혼자 머물러도 되는지 여쭈었다.' },
        { en: 'The cabin [v:was] always locked / and it [v:was] in a safe area, / so my parents [v:agreed]. / They even [v:let] me borrow the car for the trip.', ko: '그 오두막집은 항상 잠겨 있었고 안전한 지역에 있어서 부모님은 승낙하셨다. 부모님은 심지어 여행을 위해 차도 빌려주셨다.' },
        { en: '[ger:Driving] up there alone for the first time [v:gave] me an incredible sense of freedom. / I [v:was] finally a real adult.', ko: '처음으로 혼자서 그곳으로 운전해 가는 것은 나에게 엄청난 해방감을 주었다. 나는 마침내 진정한 어른이 되었다.' },
        { en: 'After [ger:parking] the car, / I [v:grabbed] my bag and [v:walked] around to the back door.', ko: '차를 주차한 후 나는 가방을 들고 뒷문을 향해 걸어갔다.' },
        { en: 'As soon as I [v:stepped] inside, / I [v:heard] something ((that [v:sent] a chill through my spine)). / Someone [v:was] in the shower upstairs!', ko: '집 안으로 들어서자마자 나는 내 등골을 오싹하게 하는 어떤 소리를 들었다. 누군가 위층에서 샤워를 하고 있었다!' },
        { en: 'I [v:knew] for a fact / that it [v:wasn’t] anyone in my family, / so I [v:dropped] my stuff and [v:ran].', ko: '나는 확실히 우리 가족 중 누군가는 아니라는 사실을 알고 있어서, 내 짐을 떨어뜨리고 도망쳤다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '② excited → frightened', t: [
          '‘I’가 혼자 가족 소유의 호숫가 오두막집으로 여행을 갔다가 겪은 일에 대한 글이다.',
          '운전해서 갈 때는 해방감을 느껴 들떴을(excited) 것이고, 오두막집에 들어섰을 때는 가족이 아닌 다른 누군가가 위층에서 샤워하는 소리를 듣고 짐을 떨어뜨리고 도망친 것으로 보아 겁먹었을(frightened) 것이다.',
          '따라서 정답은 ②이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글에 드러난 Tim의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: '{mark:Tim paced back and forth in the room.} Rachel noticed and asked, “Tim, isn’t Powercom announcing who got hired today?” Tim stopped, took a deep breath, and said, “Yes, but {mark:I don’t think I did well in the interview}. I felt like I gave all the wrong answers.” “I know you did well,” Rachel insisted. Just then, Rachel’s eyes opened wide. “Here’s the announcement. Let’s check the results.” {mark:Tim’s heart raced} as he approached the computer. “Alright,” he muttered. He scanned the list but didn’t see his name. “I didn’t get it,” he said. “Hold on,” Rachel said, scrolling further. “Here you are! Tim Landers, ID number 11035. You got the job! Congratulations!” “Are you sure?” Tim asked, his jaw dropping in disbelief. “{mark:It seems like a dream!}”' }], plain: true },
        { opts: [TO('sad', 'calm'), TO('nervous', 'pleased'), TO('angry', 'excited'), TO('hopeful', 'desperate'), TO('irritated', 'doubtful')], answer: 1, col: true }],
      side: [{ h: 'Q2', title: '글의 내용과 일치하지 않는 것을 고르시오.', t: `① 오늘은 Powercom 합격 발표가 나오는 날이다.<br>② Tim은 면접을 잘 봤다고 생각했다.<br>③ Tim은 합격 명단에서 자신의 이름을 바로 발견하지 못했다.<br>${A('정답 ②')}` }, { words: WORDS.p2 }],
      trans: [
        { en: 'Tim [v:paced] back and forth in the room.', ko: '팀은 방을 왔다 갔다 서성거렸다.' },
        { en: 'Rachel [v:noticed] and [v:asked], / “Tim, [v:isn’t] Powercom [v:announcing] ((who [v:got hired])) today?”', ko: '레이첼이 알아차리고 물었다. “팀, 파워콤에서 누가 채용됐는지 오늘 발표하지 않니?”' },
        { en: 'Tim [v:stopped], [v:took] a deep breath, and [v:said], / “Yes, but I [v:don’t think] I [v:did] well in the interview. / I [v:felt] like I [v:gave] all the wrong answers.”', ko: '팀은 멈춰서 심호흡을 하고 말했다. “맞아, 하지만 내가 면접에서 잘 한 것 같지 않아. 전부 오답만 말한 것 같은 기분이야.”' },
        { en: '“I [v:know] you [v:did] well,” / Rachel [v:insisted]. / Just then, / Rachel’s eyes [v:opened] wide.', ko: '“난 네가 잘 했다는 거 알아.” 레이첼이 단언했다. 바로 그때 레이첼의 눈이 커졌다.' },
        { en: '“Here[v:’s] the announcement. / [v:Let’s check] the results.” / Tim’s heart [v:raced] / as he [v:approached] the computer.', ko: '“여기 발표가 떴어. 결과를 확인해보자.” 팀이 컴퓨터로 다가갈 때 심장이 빠르게 뛰었다.' },
        { en: '“Alright,” he [v:muttered]. / He [v:scanned] the list but [v:didn’t see] his name. / “I [v:didn’t get] it,” he [v:said].', ko: '“그래.” 그는 중얼거렸다. 그는 명단을 훑어봤지만 자신의 이름을 보지 못했다. “안 됐어.” 그가 말했다.' },
        { en: '“[v:Hold on],” Rachel [v:said], [pt:scrolling] further. / “Here you [v:are]! Tim Landers, ID number 11035. / You [v:got] the job! Congratulations!”', ko: '“잠깐 기다려 봐.” 레이첼이 스크롤을 더 내리면서 말했다. “너 여기 있다! 팀 랜더스, 아이디 번호 11035. 너 취업했구나! 축하해!”' },
        { en: '“[v:Are] you sure?” Tim [v:asked], / his jaw [pt:dropping] in disbelief. / “It [v:seems] like a dream!”', ko: '“정말이야?” 믿기지 않는 마음에 입이 떡 벌어진 팀이 물었다. “꿈만 같아!”' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '② nervous → pleased', t: [
          '팀은 입사 합격자 명단이 나오기를 기다리는 동안 방을 계속 왔다 갔다 하며 면접을 잘 못 봤다고 걱정했으므로 긴장한(nervous) 상태였을 것이다.',
          '그러나 나중에 결국 합격한 것을 알게 되어 꿈만 같다고 말했으므로 마지막에는 기뻤을(pleased) 것으로 추측할 수 있다.',
          '따라서 팀의 심경 변화로 가장 적절한 것은 ②이다.'] }] }] },

    /* p.113 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글에 드러난 Sophia의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'As she left the library late at night, Sophia noticed that the streets were empty and quiet. She decided to take a shortcut through the park to get home. The autumn full moon was casting a faint glow over the surroundings. When she reached the halfway point, she heard {mark:the sound of leaves rustling behind her}. She quickly glanced back, but the street was deserted. Sophia started to walk faster {mark:with her heart pounding in her chest}. The sound of her footsteps echoed in the empty park as she ran. Finally, when she saw the familiar street directly ahead, {mark:she exhaled deeply}. “{mark:I’m glad that’s over},” she thought to herself.' }], plain: true },
        { opts: [TO('scared', 'relieved'), TO('delighted', 'frightened'), TO('nervous', 'ashamed'), TO('horrified', 'proud'), TO('disappointed', 'excited')], answer: 0, col: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { en: 'As she [v:left] the library late at night, / Sophia [v:noticed] / that the streets [v:were] empty and quiet.', ko: '소피아는 밤늦게 도서관을 나갈 때 거리가 텅 비고 조용한 것을 알아차렸다.' },
        { en: 'She [v:decided] [ti:to take] a shortcut through the park / [ti:to get] home.', ko: '그녀는 집에 가기 위해 공원을 통과하는 지름길로 가기로 결심했다.' },
        { en: 'The autumn full moon [v:was casting] a faint glow over the surroundings.', ko: '가을의 보름달이 주위에 희미한 불빛을 드리우고 있었다.' },
        { en: 'When she [v:reached] the halfway point, / she [v:heard] the sound of leaves [pt:rustling] behind her.', ko: '중간 지점에 도달했을 때 그녀는 자기 뒤에서 바스락거리는 나뭇잎 소리를 들었다.' },
        { en: 'She quickly [v:glanced] back, / but the street [v:was] deserted.', ko: '그녀는 재빨리 휙 뒤돌아보았지만, 거리에는 사람이 없었다.' },
        { en: 'Sophia [v:started] [ti:to walk] faster / with her heart [pt:pounding] in her chest.', ko: '소피아는 심장이 가슴에서 쿵쿵 뛰는 채로 더 빨리 걷기 시작했다.' },
        { en: 'The sound of her footsteps [v:echoed] in the empty park / as she [v:ran].', ko: '그녀가 달릴 때 그녀의 발걸음 소리가 텅 빈 공원에 울려 퍼졌다.' },
        { en: 'Finally, / when she [v:saw] the familiar street directly ahead, / she [v:exhaled] deeply. / “I[v:’m] glad that[v:’s] over,” she [v:thought] to herself.', ko: '마침내 바로 앞에 있는 친숙한 거리를 보았을 때 그녀는 깊은 숨을 내쉬었다. “끝나서 다행이야.”라고 그녀는 마음속으로 생각했다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '① scared → relieved', t: [
          '소피아는 한밤중 공원을 통과하다가 자기 뒤에서 나뭇잎이 바스락거리는 소리를 듣고 심장이 뛰며 무서웠을(scared) 것이고, 마침내 공원을 무사히 빠져나와 친숙한 거리를 보았을 때 깊은 숨을 내쉰 것으로 보아 안도했을(relieved) 것이다.',
          '따라서 소피아의 심경 변화로 가장 적절한 것은 ①이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글에 드러난 Olivia의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'Olivia is really good at math and other things. Today in math class, her teacher gave her a very hard problem. Olivia was able to solve it, but Samantha, who always sits at the front, got praised for it. {mark:Olivia’s face turned red.} {mark:She felt like Samantha had taken her chance.} After class, Olivia told Emma that Samantha always tries to impress the teacher, and hardly ever says hello to her. Emma then said that Samantha has weak vision due to an eye injury, and that’s why she struggles to see unless things are close. {mark:Olivia’s expression changed, and she looked down.} She understood Samantha’s situation and {mark:felt really bad} for saying mean things about her.' }], plain: true },
        { opts: [TO('furious', 'excited'), TO('relieved', 'anxious'), TO('annoyed', 'desperate'), TO('jealous', 'ashamed'), TO('indifferent', 'amazed')], answer: 3, col: true }],
      side: [{ h: 'Q3', title: '마지막 부분에서 Olivia의 심경이 가장 잘 드러나는 단어(형용사)를 찾아 밑줄 그으시오.', t: A('bad') }, { words: WORDS.p4 }],
      trans: [
        { en: 'Olivia [v:is] really good at math and other things.', ko: '올리비아는 수학과 다른 일들을 정말 잘한다.' },
        { en: 'Today in math class, / her teacher [v:gave] her a very hard problem.', ko: '오늘 수학 시간에 선생님이 그녀에게 매우 어려운 문제를 내주셨다.' },
        { en: 'Olivia [v:was] able [ti:to solve] it, / but Samantha, who always [v:sits] at the front, / [v:got praised] for it.', ko: '올리비아는 그것을 풀 수 있었지만, 항상 앞줄에 앉는 사만다가 그 일로 칭찬을 받았다.' },
        { en: 'Olivia’s face [v:turned] red. / She [v:felt] like Samantha [v:had taken] her chance.', ko: '올리비아의 얼굴은 빨개졌다. 그녀는 사만다가 자신의 기회를 가져간 것처럼 느꼈다.' },
        { en: 'After class, / Olivia [v:told] Emma / that Samantha always [v:tries] [ti:to impress] the teacher, / and hardly ever [v:says] hello to her.', ko: '수업이 끝난 후에, 올리비아는 엠마에게 사만다가 늘 선생님께 좋은 인상을 남기려고 애쓰며 자기에게 인사를 건넨 적은 거의 없었다고 말했다.' },
        { en: 'Emma then [v:said] / that Samantha [v:has] weak vision due to an eye injury, / and that[v:’s] why she [v:struggles] [ti:to see] unless things [v:are] close.', ko: '엠마는 그때 사만다가 눈 부상으로 인해 시력이 매우 나쁘며, 그래서 사물이 가까이 있지 않는 한 보기 위해 고군분투하는 거라고 말해주었다.' },
        { en: 'Olivia’s expression [v:changed], / and she [v:looked] down.', ko: '올리비아의 표정이 바뀌었고 그녀는 아래를 내려다보았다.' },
        { en: 'She [v:understood] Samantha’s situation / and [v:felt] really bad / for [ger:saying] mean things about her.', ko: '그녀는 사만다의 상황을 이해하고 그녀에 대해 못된 말을 한 것에 대해 정말로 마음이 좋지 않았다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④ jealous → ashamed', t: [
          '올리비아는 사만다가 선생님의 관심을 가로채고 칭찬을 받아서 그녀에 대해 험담을 하는 등 질투심(jealous)을 느꼈을 것이다.',
          '그러나 나중에는 자신이 그녀의 사정을 모르고 험담했음을 깨닫고 아래를 내려다보며 마음이 좋지 않았던 것으로 보아 부끄러웠을(ashamed) 것으로 추측할 수 있다.',
          '따라서 올리비아의 심경 변화로 가장 적절한 것은 ④이다.'] }] }] }
  ]
};
