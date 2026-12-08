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
        { ko: '우편함에서 걸어오는 동안 내 심장은 빠르게 뛰고 있었다. 내 손에는 내가 지원했던 대학에서 온 편지가 들려 있었다. 나는 내 성적이 합격선을 넘을 만큼 좋고 지원서도 잘 썼다고 생각했지만, 그것으로 충분했을까? 나는 며칠 동안 한숨도 자지 못했다.' },
        { ko: '조심스럽게 봉투를 찢자, 편지가 “저희는 매우 기쁘게도...”라는 첫 문구와 함께 천천히 모습을 드러냈다. 나는 기뻐서 “나 합격이야!”라고 소리쳤다.' },
        { ko: '편지를 든 채, 나는 멀리 떨어진 도시에서의 대학 생활을 상상하기 시작했다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '② anxious → delighted', t: [
          '<b>1</b>　심경의 변화를 묻고 있으므로 상황이 변하면서 주인공의 심경도 변할 것임을 알 수 있다. 글을 읽으면서 상황을 파악한다.',
          '<b>2</b>　대학 합격 통지서를 기다리던 주인공이 드디어 편지를 손에 쥐고 읽기 시작한 상황이다. ‘심장이 빠르게 뛰고 있었다(my heart was beating rapidly)’라고 했으므로 주인공이 불안해하고 있음을 알 수 있다.',
          '<b>3</b>　편지의 첫 문장이 “It is our great pleasure...”로 시작되는 것을 보며 합격을 확신한 상황이다. ‘I shouted with joy(나는 기뻐서 소리를 질렀다)’를 통해 주인공의 심경이 변했음을 짐작할 수 있다.',
          '<b>4</b>　대학 합격 여부를 알기 전 불안해하던(anxious) 주인공이 합격을 확인한 후에는 기뻐하고(delighted) 있음을 알 수 있다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 글을 읽으면서 주인공이 처한 상황을 파악한다.<br><b>2</b> 주인공이 처한 상황에서 느낄 심경을 추론한다.<br><b>3</b> 상황이 변함에 따라 주인공의 심경이 어떻게 변하는지도 추론한다.' }] },

    /* p.112 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글에 드러난 ‘I’의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'When I was 17, I asked my parents if I could stay in our family’s lake cabin alone for a few days. The cabin was always locked and it was in a safe area, so my parents agreed. They even let me borrow the car for the trip. Driving up there alone for the first time {mark:gave me an incredible sense of freedom}. {mark:I was finally a real adult.} After parking the car, I grabbed my bag and walked around to the back door. As soon as I stepped inside, I heard something that {mark:sent a chill through my spine}. Someone was in the shower upstairs! I knew for a fact that it wasn’t anyone in my family, so {mark:I dropped my stuff and ran}.' }], plain: true },
        { opts: [TO('worried', 'relieved'), TO('excited', 'frightened'), TO('curious', 'ashamed'), TO('bored', 'delighted'), TO('angry', 'calm')], answer: 1, col: true }],
      side: [{ h: 'Q1', title: '글의 마지막 부분에서 필자의 심경이 가장 잘 드러나는 행동을 찾아 밑줄 그으시오.', t: A('I dropped my stuff and ran.') }, { words: WORDS.p1 }],
      trans: [
        { en: 'When I [v:was] 17, / I [v:asked] my parents / if I [v:could stay] in our family’s lake cabin alone for a few days.', ko: '17살 때, 나는 부모님께 가족 소유의 호숫가 오두막에서 며칠 동안 혼자 지내도 되는지 여쭤보았다.' },
        { en: 'The cabin [v:was] always locked / and it [v:was] in a safe area, / so my parents [v:agreed]. / They even [v:let] me borrow the car for the trip.', ko: '오두막은 항상 잠겨 있었고 안전한 지역에 있어서 부모님은 허락하셨다. 심지어 여행을 위해 차도 빌려주셨다.' },
        { en: '[ger:Driving] up there alone for the first time [v:gave] me an incredible sense of freedom. / I [v:was] finally a real adult.', ko: '처음으로 혼자 그곳까지 운전해 가는 것은 엄청난 해방감을 주었다. 나는 마침내 진짜 어른이 된 것이었다.' },
        { en: 'After [ger:parking] the car, / I [v:grabbed] my bag and [v:walked] around to the back door.', ko: '차를 세운 뒤, 나는 가방을 들고 뒷문으로 돌아갔다.' },
        { en: 'As soon as I [v:stepped] inside, / I [v:heard] something ((that [v:sent] a chill through my spine)). / Someone [v:was] in the shower upstairs!', ko: '안으로 들어서자마자, 나는 등골이 오싹해지는 소리를 들었다. 누군가 위층에서 샤워를 하고 있었다!' },
        { en: 'I [v:knew] for a fact / that it [v:wasn’t] anyone in my family, / so I [v:dropped] my stuff and [v:ran].', ko: '나는 그게 우리 가족 중 누구도 아니라는 것을 확실히 알았기 때문에, 짐을 떨어뜨리고 달아났다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '② excited → frightened', t: [
        '17살에 처음으로 혼자 차를 몰고 가족의 호숫가 오두막에 가는 상황이다. gave me an incredible sense of freedom(엄청난 해방감을 주었다), I was finally a real adult(마침내 진짜 어른이 되었다)에서 들뜬(excited) 기분을 알 수 있다.',
        '그런데 오두막에 들어서자마자 sent a chill through my spine(등골이 오싹했다)이라고 하고, 가족이 아닌 누군가가 위층에서 샤워하는 소리를 듣는다.',
        `마지막 문장의 ${E('I dropped my stuff and ran.')}(짐을 떨어뜨리고 달아났다)이라는 행동에서 겁먹은(frightened) 심경이 가장 잘 드러난다(Q1).`,
        '① 처음에 걱정하지 않았고, 마지막에 안도하지도 않았다. ③ 창피한, ④ 기쁜, ⑤ 차분한 심경은 나오지 않는다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글에 드러난 Tim의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: '{mark:Tim paced back and forth in the room.} Rachel noticed and asked, “Tim, isn’t Powercom announcing who got hired today?” Tim stopped, took a deep breath, and said, “Yes, but {mark:I don’t think I did well in the interview}. I felt like I gave all the wrong answers.” “I know you did well,” Rachel insisted. Just then, Rachel’s eyes opened wide. “Here’s the announcement. Let’s check the results.” {mark:Tim’s heart raced} as he approached the computer. “Alright,” he muttered. He scanned the list but didn’t see his name. “I didn’t get it,” he said. “Hold on,” Rachel said, scrolling further. “Here you are! Tim Landers, ID number 11035. You got the job! Congratulations!” “Are you sure?” Tim asked, his jaw dropping in disbelief. “{mark:It seems like a dream!}”' }], plain: true },
        { opts: [TO('sad', 'calm'), TO('nervous', 'pleased'), TO('angry', 'excited'), TO('hopeful', 'desperate'), TO('irritated', 'doubtful')], answer: 1, col: true }],
      side: [{ h: 'Q2', title: '글의 내용과 일치하지 않는 것을 고르시오.', t: `① 오늘은 Powercom 합격 발표가 나오는 날이다.<br>② Tim은 면접을 잘 봤다고 생각했다.<br>③ Tim은 합격 명단에서 자신의 이름을 바로 발견하지 못했다.<br>${A('정답 ②')}` }, { words: WORDS.p2 }],
      trans: [
        { en: 'Tim [v:paced] back and forth in the room.', ko: 'Tim은 방 안을 왔다 갔다 서성거렸다.' },
        { en: 'Rachel [v:noticed] and [v:asked], / “Tim, [v:isn’t] Powercom [v:announcing] ((who [v:got hired])) today?”', ko: 'Rachel이 그것을 알아차리고 물었다. “Tim, 오늘 Powercom에서 합격자를 발표하지 않아?”' },
        { en: 'Tim [v:stopped], [v:took] a deep breath, and [v:said], / “Yes, but I [v:don’t think] I [v:did] well in the interview. / I [v:felt] like I [v:gave] all the wrong answers.”', ko: 'Tim은 멈춰 서서 숨을 깊이 들이쉬고 말했다. “응, 그런데 면접을 잘 본 것 같지 않아. 대답을 전부 틀리게 한 것 같아.”' },
        { en: '“I [v:know] you [v:did] well,” / Rachel [v:insisted]. / Just then, / Rachel’s eyes [v:opened] wide.', ko: '“너는 잘했을 거야.” Rachel이 단언했다. 바로 그때, Rachel의 눈이 휘둥그레졌다.' },
        { en: '“Here[v:’s] the announcement. / [v:Let’s check] the results.” / Tim’s heart [v:raced] / as he [v:approached] the computer.', ko: '“발표가 나왔어. 결과를 확인해 보자.” 컴퓨터로 다가가면서 Tim의 심장이 빠르게 뛰었다.' },
        { en: '“Alright,” he [v:muttered]. / He [v:scanned] the list but [v:didn’t see] his name. / “I [v:didn’t get] it,” he [v:said].', ko: '“좋아.” 그가 중얼거렸다. 그는 명단을 훑어보았지만 자기 이름을 보지 못했다. “떨어졌어.” 그가 말했다.' },
        { en: '“[v:Hold on],” Rachel [v:said], [pt:scrolling] further. / “Here you [v:are]! Tim Landers, ID number 11035. / You [v:got] the job! Congratulations!”', ko: '“잠깐만.” Rachel이 화면을 더 내리며 말했다. “여기 있다! Tim Landers, 수험 번호 11035. 너 합격했어! 축하해!”' },
        { en: '“[v:Are] you sure?” Tim [v:asked], / his jaw [pt:dropping] in disbelief. / “It [v:seems] like a dream!”', ko: '“정말이야?” Tim은 믿기지 않아 입을 떡 벌린 채 물었다. “꿈만 같아!”' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '② nervous → pleased', t: [
        '합격 발표를 기다리며 Tim은 방 안을 서성거리고(paced back and forth), 면접을 잘 본 것 같지 않다고 말한다. 컴퓨터로 다가갈 때는 심장이 빠르게 뛰었다(heart raced). 긴장하고 초조한(nervous) 상태이다.',
        'Rachel이 명단에서 Tim의 이름을 찾아 합격을 알리자, Tim은 믿기지 않아 입을 벌리고 It seems like a dream!(꿈만 같아!)이라고 말한다. 기뻐하는(pleased) 심경으로 바뀌었다.',
        'Tim은 면접을 잘 보지 못했다고 생각했으므로 ②가 글의 내용과 일치하지 않는다(Q2). 오늘이 Powercom 발표일이고(①), Tim은 처음에 명단에서 이름을 보지 못했다(③).',
        '④ 희망에서 절망으로 바뀌는 것은 결과와 반대이다. ③ 화가 난, ⑤ 짜증 난 심경은 나오지 않는다.'] }] }] },

    /* p.113 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글에 드러난 Sophia의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'As she left the library late at night, Sophia noticed that the streets were empty and quiet. She decided to take a shortcut through the park to get home. The autumn full moon was casting a faint glow over the surroundings. When she reached the halfway point, she heard {mark:the sound of leaves rustling behind her}. She quickly glanced back, but the street was deserted. Sophia started to walk faster {mark:with her heart pounding in her chest}. The sound of her footsteps echoed in the empty park as she ran. Finally, when she saw the familiar street directly ahead, {mark:she exhaled deeply}. “{mark:I’m glad that’s over},” she thought to herself.' }], plain: true },
        { opts: [TO('scared', 'relieved'), TO('delighted', 'frightened'), TO('nervous', 'ashamed'), TO('horrified', 'proud'), TO('disappointed', 'excited')], answer: 0, col: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { en: 'As she [v:left] the library late at night, / Sophia [v:noticed] / that the streets [v:were] empty and quiet.', ko: '밤늦게 도서관을 나서면서, Sophia는 거리가 텅 비고 조용하다는 것을 알아차렸다.' },
        { en: 'She [v:decided] [ti:to take] a shortcut through the park / [ti:to get] home.', ko: '그녀는 집에 가려고 공원을 가로지르는 지름길로 가기로 했다.' },
        { en: 'The autumn full moon [v:was casting] a faint glow over the surroundings.', ko: '가을 보름달이 주변에 희미한 빛을 드리우고 있었다.' },
        { en: 'When she [v:reached] the halfway point, / she [v:heard] the sound of leaves [pt:rustling] behind her.', ko: '중간쯤 왔을 때, 그녀는 뒤에서 나뭇잎이 바스락거리는 소리를 들었다.' },
        { en: 'She quickly [v:glanced] back, / but the street [v:was] deserted.', ko: '그녀는 재빨리 뒤를 돌아보았지만, 길에는 아무도 없었다.' },
        { en: 'Sophia [v:started] [ti:to walk] faster / with her heart [pt:pounding] in her chest.', ko: 'Sophia는 가슴이 쿵쿵 뛰는 채로 더 빨리 걷기 시작했다.' },
        { en: 'The sound of her footsteps [v:echoed] in the empty park / as she [v:ran].', ko: '그녀가 달리자 텅 빈 공원에 발소리가 울렸다.' },
        { en: 'Finally, / when she [v:saw] the familiar street directly ahead, / she [v:exhaled] deeply. / “I[v:’m] glad that[v:’s] over,” she [v:thought] to herself.', ko: '마침내 바로 앞에 익숙한 거리가 보이자, 그녀는 숨을 깊이 내쉬었다. “끝나서 다행이야.” 그녀는 속으로 생각했다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '① scared → relieved', t: [
        '밤늦게 아무도 없는 공원을 지나가던 Sophia가 뒤에서 나뭇잎이 바스락거리는 소리를 듣는다. 돌아봐도 아무도 없자 가슴이 쿵쿵 뛰는(heart pounding) 채로 빨리 걷다가 달리기 시작한다. 겁먹은(scared) 심경이다.',
        '익숙한 거리가 보이자 숨을 깊이 내쉬고(exhaled deeply) “I’m glad that’s over(끝나서 다행이야)”라고 생각한다. 안도하는(relieved) 심경으로 바뀌었다.',
        '② 처음에 기쁜 심경이 아니다. ③ 창피한, ④ 자랑스러운, ⑤ 실망한 심경은 나오지 않는다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글에 드러난 Olivia의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: 'Olivia is really good at math and other things. Today in math class, her teacher gave her a very hard problem. Olivia was able to solve it, but Samantha, who always sits at the front, got praised for it. {mark:Olivia’s face turned red.} {mark:She felt like Samantha had taken her chance.} After class, Olivia told Emma that Samantha always tries to impress the teacher, and hardly ever says hello to her. Emma then said that Samantha has weak vision due to an eye injury, and that’s why she struggles to see unless things are close. {mark:Olivia’s expression changed, and she looked down.} She understood Samantha’s situation and {mark:felt really bad} for saying mean things about her.' }], plain: true },
        { opts: [TO('furious', 'excited'), TO('relieved', 'anxious'), TO('annoyed', 'desperate'), TO('jealous', 'ashamed'), TO('indifferent', 'amazed')], answer: 3, col: true }],
      side: [{ h: 'Q3', title: '마지막 부분에서 Olivia의 심경이 가장 잘 드러나는 단어(형용사)를 찾아 밑줄 그으시오.', t: A('bad') }, { words: WORDS.p4 }],
      trans: [
        { en: 'Olivia [v:is] really good at math and other things.', ko: 'Olivia는 수학과 다른 것들을 정말 잘한다.' },
        { en: 'Today in math class, / her teacher [v:gave] her a very hard problem.', ko: '오늘 수학 시간에 선생님이 그녀에게 아주 어려운 문제를 내 주셨다.' },
        { en: 'Olivia [v:was] able [ti:to solve] it, / but Samantha, who always [v:sits] at the front, / [v:got praised] for it.', ko: 'Olivia는 그 문제를 풀 수 있었지만, 늘 앞자리에 앉는 Samantha가 그 문제로 칭찬을 받았다.' },
        { en: 'Olivia’s face [v:turned] red. / She [v:felt] like Samantha [v:had taken] her chance.', ko: 'Olivia의 얼굴이 빨개졌다. 그녀는 Samantha가 자기 기회를 빼앗은 것 같다고 느꼈다.' },
        { en: 'After class, / Olivia [v:told] Emma / that Samantha always [v:tries] [ti:to impress] the teacher, / and hardly ever [v:says] hello to her.', ko: '수업이 끝나고, Olivia는 Emma에게 Samantha가 늘 선생님께 잘 보이려 하고 자기한테는 인사도 거의 안 한다고 말했다.' },
        { en: 'Emma then [v:said] / that Samantha [v:has] weak vision due to an eye injury, / and that[v:’s] why she [v:struggles] [ti:to see] unless things [v:are] close.', ko: '그러자 Emma는 Samantha가 눈을 다쳐서 시력이 약하고, 그래서 가까이 있지 않으면 잘 보지 못한다고 말했다.' },
        { en: 'Olivia’s expression [v:changed], / and she [v:looked] down.', ko: 'Olivia의 표정이 바뀌었고, 그녀는 고개를 숙였다.' },
        { en: 'She [v:understood] Samantha’s situation / and [v:felt] really bad / for [ger:saying] mean things about her.', ko: '그녀는 Samantha의 상황을 이해했고, 그녀에 대해 못된 말을 한 것에 대해 정말 미안한 마음이 들었다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '④ jealous → ashamed', t: [
        'Olivia가 푼 문제로 Samantha가 칭찬을 받자 Olivia의 얼굴이 빨개지고(face turned red), Samantha가 자기 기회를 빼앗았다고 느낀다. 그리고 Samantha가 늘 선생님께 잘 보이려 한다고 험담한다. 질투하는(jealous) 심경이다.',
        'Samantha가 눈을 다쳐 앞자리에 앉는다는 사정을 듣고, Olivia는 표정이 바뀌어 고개를 숙이고(looked down) 못된 말을 한 것을 미안해한다(felt really bad). 부끄러운(ashamed) 심경으로 바뀌었다. 마지막 부분의 형용사 bad에서 그 심경이 가장 잘 드러난다(Q3).',
        '① 몹시 화가 났다가 신나는, ③ 짜증 났다가 절망하는, ⑤ 무관심했다가 놀라는 심경은 글의 흐름과 맞지 않는다. ② 처음에 안도하지 않았다.'] }] }] }
  ]
};
