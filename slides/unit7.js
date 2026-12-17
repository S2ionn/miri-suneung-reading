/* 미리 수능 영어 기초 독해 · Chapter 2 UNIT 03 (p.53~58)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   given 은 주어진 문장 상자 */
const WORDS = {
  p54: [['comfortable', '편안한'], ['separate', '분리된'], ['along', '~을 따라'], ['face', '마주 보다, ~을 향하다'], ['backwards', '뒤로'], ['sew', '꿰매다'],
        ['inside out', '뒤집어'], ['cotton', '솜, 면직물'], ['made out of', '~로 만든']],
  check1: [['board', '승차[탑승]하다'], ['conductor', '(기차의) 차장; 지휘자'], ['reach into', '~안에 손을 넣다'], ['briefcase', '서류 가방'], ['missing', '사라진, 없어진'], ['hurry', '서두르다, 급히 가다'], ['reply', '대답하다']],
  p55: [['particular', '특정한'], ['aspect', '측면'], ['identity', '정체성'], ['<i>cf.</i> identify', '동일시하다; 확인하다'], ['be likely to-v', 'v할 가능성이 있다'], ['claim', '주장하다'], ['convince O to-v', 'O에게 v하도록 설득하다']],
  check2: [['information', '정보'], ['link up', '~와 연결하다'], ['huge', '거대한'], ['government', '정부'], ['connect', '연결하다, 잇다'], ['figure out', '~을 알아내다, 이해하다']],
  p57: [['tell', '구별하다; 말하다'], ['hardboiled', '(달걀이) 완전히 익은'], ['raw', '익히지 않은, 날것의'], ['spin', '돌다; 돌리다'], ['fluid', '유동체 (기체와 액체를 합쳐 부르는 용어로, 변형이 쉽고 흐르는 성질이 있음)'], ['instantly', '즉시, 즉각'], ['whereas', '~인 반면'], ['solid', '고체(의)'], ['notice', '알아차리다'], ['[선택지]', ''], ['feature', '특성, 특징'], ['unusual', '특이한, 흔치 않은'], ['trick', '속임수, 농담'], ['impress', '깊은 인상을 주다']],
  p58: [['potential', '잠재력; 잠재적인'], ['productivity', '생산성'], ['<i>cf.</i> productive', '생산적인'], ['<i>cf.</i> production', '생산'], ['impact', '영향(을 주다)'],
        ['have access to A', 'A에 접속[접근]하다'], ['stop A from v-ing', 'A가 v하는 것을 방해하다[막다]'], ['introduce', '도입하다; 소개하다'], ['enable A to-v', 'A가 v하게 하다'], ['factor', '요소, 요인'], ['time consuming', '시간이 걸리는']]
};
const BLANK = l => `<span class="blank">${l ? '(' + l + ')' : ''}</span>`;

const UNIT = {
  id: 'unit7',
  look: 'v2 bookpage',
  title: 'Chapter 2 UNIT 03 연결어 없이 글의 흐름 파악하기',
  slides: [
    { type: 'cover', chapter: 'Chapter 2 · 글의 흐름 파악하기', title: ['UNIT 03', '{t:연결어} 없이', '글의 흐름 파악하기'],
      book: '미리 수능 영어 기초 독해 · p.53~58' },

    /* p.53 1 관사와 대명사 */
    { type: 'page', sec: ['1', '관사와 대명사'],
      blocks: [
        { talk: [
          ['g', '앞에서 연결어가 없어도 글의 흐름이나 전후 관계를 파악할 수 있다고 하셨는데요, 어떻게 알 수 있는 거예요?'],
          ['t', '글에 쓰인 관사가 첫 번째 힌트가 될 수 있어.<br>관사가 뭔지는 알지?'],
          ['g', '명사 앞에 쓰는 a, an, the 같은 거 말씀하시는 거죠?'],
          ['t', '응. 하나의 사물이나 사람이 <b>처음 언급될 때는 앞에 a나 an</b>을 붙이지만, <b>앞에서 이미 나온 걸 다시 말할 때는 the</b>를 쓴다는 것도 알고 있지?']] }],
      side: [{ h: '개념 정리', t: '관사를 보면 글의 전후 관계를 파악하는 데 도움이 된다. 명사 앞에 a나 an이 쓰인 문장이 앞에, the가 쓰인 문장이 뒤에 온다.' }] },

    { type: 'page', sec: ['1', '관사와 대명사'],
      blocks: [
        { talk: [
          ['b', '아! 그러니까 명사 앞에 the가 있다면 그건 이미 앞에서 나온 것일 가능성이 높은 거군요?'],
          ['t', '그렇지! 두 번째 힌트는 대명사야.<br>사람이나 사물을 <b>처음 언급할 때는 그 이름</b>을 쓰지만, <b>앞에 나온 걸 다시 말할 때는 보통 대명사</b>를 쓰곤 하지?<br>그러니까 대명사가 보인다면 그 대명사가 지칭하는 대상이 앞에 이미 나왔다는 의미지.<br>앞에서 봤던 쿠션 만드는 과정에 관한 글을 다시 볼까?']] }],
      side: [{ h: '개념 정리', t: '앞에서 이미 언급된 사물이나 사람을 다시 언급할 때는 대명사를 쓰는 것이 일반적이다. 따라서 대명사가 쓰인 문장 앞에는 다른 문장이 있을 가능성이 크다.' }] },

    /* p.54 */
    { type: 'page', sec: ['1', '관사와 대명사'],
      blocks: [
        { pas: [
          { en: '1. Cushions make the sofa more comfortable. Creating a cushion from your old T-shirts or sweaters is a fun project.' },
          { en: '2. First, pick <b>your fabric</b>. Sweaters are soft and comfortable. T-shirts are a fun idea as well, because you can draw pictures on them.', p: true },
          { en: '3. Next, on <b>the fabric</b> of your choice, draw a shape of the cushion you want to make. Cut out <b>two separate pieces</b> along the line.', p: true },
          { en: '4. Finally, face <b>them</b> backwards to each other. Sew three sides together. Turn it inside out, and fill it with cotton. Finish sewing the open side. Now, you have a cushion made out of your clothes.', p: true }],
          src: '모의 응용' },
        { talk: [['g', '처음에 your fabric이라고 했던 걸 그다음에는 the fabric이라고 했네요.<br>two separate pieces도 그다음 문장에서 them이라고 했고요.']] }],
      side: [{ h: '해석 & 어휘', ko: '1. 쿠션은 소파를 더 편안하게 만들어 준다. 오래된 티셔츠나 스웨터를 가지고 쿠션을 만드는 것은 재미있는 작업이다. 2. 먼저, 천을 고르라. 스웨터는 부드럽고 편안하다. 티셔츠는 그 위에 그림을 그릴 수 있으므로 재미있는 아이디어이기도 하다. 3. 다음으로, 선택한 천 위에 만들고자 하는 쿠션의 모양을 그려라. 선을 따라 두 개의 분리된 조각을 잘라내라. 4. 마지막으로, 그 천들을 뒤집어 서로 마주 보게 하라. 세 면을 모두 꿰매라. 안쪽이 밖이 되도록 뒤집고 안을 솜으로 채워라. 트여 있는 면을 꿰매어 마무리해라. 이제, 자신의 옷으로 만든 쿠션이 생겼다.', words: WORDS.p54 }] },

    { type: 'page',
      blocks: [
        { talk: [['t', '그렇지! 이렇게 대명사나 관사는 큰 힌트가 될 수 있어!<br>이제 위에서 배운 내용을 토대로 아래 문제를 풀어보자.']] },
        { check: '다음 글을 읽고, 밑줄 친 ⓐ~ⓗ를 같은 대상끼리 묶으시오.' },
        { pas: [
          { en: 'ⓐ <u>Albert Einstein</u> once boarded a train from Philadelphia. ⓑ <u>The conductor</u> said, “ⓒ <u>Ticket</u>, please.” Einstein reached into his vest pocket for the ticket. No ticket. ⓓ <u>He</u> checked his jacket pocket and his briefcase, he couldn’t find ⓔ <u>it</u>. Seeing this, ⓕ <u>he</u> kindly said, “I know who you are, Dr. Einstein. No need to worry.” Yet, several minutes later ⓖ <u>he</u> saw Einstein continuing to search for the missing ticket. He hurried back to ⓗ <u>the gray-haired gentleman</u> and repeated, “Dr. Einstein, I know who you are! Please don’t worry about your ticket.” Einstein replied, “Son, you don’t understand. I, too, know who I am. What I don’t know is where I’m going.”' }],
          src: '모의 응용', plain: true },
        { ans: 'ⓐ, <span class="ans">ⓓ</span>, <span class="ans">ⓗ</span>　　　ⓑ, <span class="ans">ⓕ</span>, <span class="ans">ⓖ</span>　　　ⓒ, <span class="ans">ⓔ</span>' }],
      side: [{ words: WORDS.check1 }],
      trans: [
        { en: 'ⓐ Albert Einstein once [v:boarded] a train from Philadelphia. / ⓑ The conductor [v:said], “ⓒ Ticket, please.”', ko: 'ⓐ 알베르트 아인슈타인은 일전에 필라델피아에서 기차를 탔다. ⓑ 차장이 “ⓒ 표를 보여 주세요.”라고 말했다.' },
        { en: 'Einstein [v:reached] into his vest pocket / for the ticket. / No ticket. / ⓓ He [v:checked] his jacket pocket and his briefcase, / he [v:couldn’t find] ⓔ it.', ko: '아인슈타인이 표를 꺼내려고 자신의 조끼 주머니에 손을 넣었지만, 표는 없었다. ⓓ 그(아인슈타인)는 자신의 재킷 주머니와 서류 가방을 확인했으나, ⓔ 그것(표)을 찾을 수 없었다.' },
        { en: '[pt:Seeing] this, / ⓕ he kindly [v:said], / “I [v:know] who you [v:are], Dr. Einstein. / No need [ti:to worry].”', ko: '이를 보고 ⓕ 그(차장)는 “저는 당신이 누구인지 알아요, 아인슈타인 박사님. 걱정 마세요.”라고 친절하게 말했다.' },
        { en: 'Yet, several minutes later / ⓖ he [v:saw] Einstein [pt:continuing] / [ti:to search] for the missing ticket.', ko: '하지만 몇 분 후 ⓖ 그(차장)는 아인슈타인이 계속해서 사라진 표를 찾고 있는 것을 보았다.' },
        { en: 'He [v:hurried] back to ⓗ the gray-haired gentleman / and [v:repeated], / “Dr. Einstein, I [v:know] who you [v:are]! / Please [v:don’t worry] about your ticket.”', ko: '그는 서둘러 ⓗ 그 백발의 신사(아인슈타인)에게 돌아가 거듭 말했다. “아인슈타인 박사님, 제가 당신이 누구인지 안다니까요! 표는 걱정하지 마세요.”' },
        { en: 'Einstein [v:replied], / “Son, you [v:don’t understand]. / I, too, [v:know] who I [v:am]. / What I [v:don’t know] [v:is] where I[v:’m going].”', ko: '아인슈타인은 대답했다. “젊은이, 자네는 이해하지 못하네. 나 또한 내가 누구인지 안다네. 내가 모르는 것은 내가 어디로 가는가 하는 것이라네.”' }] },

    { type: 'page', sec: ['', "CHECK UP 해설"],
      blocks: [{ expl: [{"ans": "ⓐ, ⓓ, ⓗ　ⓑ, ⓕ, ⓖ　ⓒ, ⓔ", "t": ["ⓐ Albert Einstein이 이름으로 처음 등장한다. ⓓ He는 재킷 주머니와 서류 가방을 뒤지는 사람이므로 표를 찾는 Einstein이다. ⓗ the gray-haired gentleman은 차장이 급히 다시 찾아간 사람, 즉 Einstein이다. the가 붙어 이미 나온 사람을 다시 가리킨다.", "ⓑ The conductor(차장)가 표를 달라고 했다. ⓕ he는 <span class=\"en\">“I know who you are, Dr. Einstein.”</span>이라고 말하는 사람이므로 차장이다. ⓖ he는 Einstein이 계속 표를 찾는 모습을 본 사람이므로 역시 차장이다.", "ⓒ Ticket과 ⓔ it은 표이다. it은 Einstein이 찾던 the ticket을 가리킨다.", "같은 사람이나 물건을 이름, 대명사, the + 명사로 바꿔 부르는 것을 따라가면 글의 흐름이 보인다."]}] }] },

    /* p.55 2 연결어 생략 */
    { type: 'page', sec: ['2', '연결어 생략'],
      blocks: [
        { talk: [
          ['t', '앞의 Unit 01(p.40~44)에서 본 것처럼, 연결어는 글의 핵심 내용을 파악하거나 글의 흐름, 전후 관계를 알려주는 좋은 단서가 되지만, 실제 수능이나 모의고사에서는 연결어가 생략된 글이 나오기도 해.'],
          ['g', '음… 연결어가 없으면 내용 이해하는 데 지장이 있지 않나요?'],
          ['t', '그렇게 생각하기 쉽지만, 모든 연결어가 다 생략될 수 있는 건 아니야.<br>그리고 연결어가 생략되었더라도 <b>앞뒤 문장 관계를 파악</b>하고 적당한 연결어를 넣어서 글을 이해하면 돼.']] }] },

    { type: 'page', sec: ['2', '연결어 생략'],
      blocks: [
        { talk: [
          ['g', '모든 연결어가 다 생략될 수 있는 건 아니라고 하셨는데, 그럼 주로 어떤 경우에 연결어가 생략되나요?'],
          ['t', '그건 아래의 글을 보면서 함께 찾아볼까?<br>빈칸 (A)와 (B)에 어떤 연결어가 들어가면 적절할 것 같니?']] },
        { pas: [
          { en: `Research has shown that once a person believes in a particular aspect of their identity, they are more likely to act according to that belief. ${BLANK('A')}, people who identified as “being a voter” were more likely to vote than those who simply claimed “voting” was an action they wanted to perform. ${BLANK('B')}, the person who accepts exercise as the part of their identity doesn’t have to convince themselves to train.` }],
          src: '모의 응용' }],
      side: [{ h: '해석 & 어휘', ko: '연구에 따르면 한 사람이 자기 정체성의 특정 측면을 믿으면 그 믿음에 따라 행동할 가능성이 더 높다. (A) 예를 들어, ‘유권자’라고 동일시한 사람들은 단순히 ‘투표’가 자신이 하고 싶은 행동이라고 주장한 사람들보다 투표에 참여할 가능성이 더 높았다. (B) 비슷하게, 운동을 자기 정체성의 일부로 받아들이는 사람은 훈련하도록 스스로를 설득할 필요가 없다.', words: WORDS.p55 }] },

    /* p.56 */
    { type: 'page', sec: ['2', '연결어 생략'],
      blocks: [
        { talk: [
          ['g', '한 사람이 자기 정체성의 특정 측면을 믿으면 그 믿음에 따라 행동할 가능성이 더 높다고 한 후에 (A) 뒤에서 구체적인 사례를 얘기하고 있으니까 (A)에는 예시를 나타내는 For example이나 For instance 같은 연결어가 적절할 것 같아요.', 1],
          ['b', '(B) 다음에는 앞에 나온 사례 말고 또 다른 사례를 얘기하고 있으니까 비슷한 내용을 제시할 때 사용하는 Similarly가 적절할 것 같고요.', 1],
          ['t', '둘 다 아주 잘 맞혔어.<br>이렇게 <b>구체적인 예를 들어 설명</b>할 때나, <b>앞에 나온 것과 대등한 성격의 문장을 나열</b>할 때 연결어가 종종 생략되곤 해.<br>그 외에도 <b>글의 흐름이 시간순으로 자연스럽게 이어질 때, 인과관계가 쉽게 이해될 때</b>도 생략될 수 있어.<br>그럼 아래 문제를 통해서 연결어가 생략된 글의 순서를 맞춰볼까?', 1]] }],
      side: [{ h: '개념 정리', title: '글에서 연결어가 주로 생략되는 경우', t: '1. 구체적인 사례를 들어 설명할 때<br>2. 대등한 내용의 문장을 나열할 때<br>3. 글이 시간순으로 자연스럽게 흐를 때<br>4. 인과관계가 쉽게 이해될 때' }] },

    { type: 'page',
      blocks: [
        { check: '다음 글을 일이 일어난 순서대로 배열한다고 할 때, (A) 다음에 이어질 글의 순서로 가장 적절한 것을 고르시오.' },
        { pas: [
          { en: '(A) Isn’t the Internet amazing? People can use it to find information. They can even play games.' },
          { en: '(B) Soon, more computers were added. Other groups wanted to join the Internet. Later, people at home linked up their computers, and the Internet became huge.', p: true },
          { en: '(C) The Internet began in the 1960s. The United States government wanted to connect computers in different places to share information.', p: true },
          { en: '(D) It was a new idea; the government had to figure out how to make it work. Finally, four computers in different cities were linked, and the Internet was born.', p: true }],
          src: '모의 응용', plain: true },
        { opts: ['(B) - (C) - (D)', '(B) - (D) - (C)', '(C) - (B) - (D)', '(C) - (D) - (B)', '(D) - (C) - (B)'], answer: 3 }],
      side: [{ words: WORDS.check2 }],
      trans: [
        { lb: '(A)', en: '[v:Isn’t] the Internet amazing? / People [v:can use] it [ti:to find] information. / They [v:can] even [v:play] games.', ko: '인터넷은 놀랍지 않은가? 사람들은 정보를 찾기 위해 인터넷을 사용할 수 있다. 그들은 게임도 할 수 있다.' },
        { lb: '(B)', en: 'Soon, / more computers [v:were added]. / Other groups [v:wanted] [ti:to join] the Internet. / Later, / people at home [v:linked up] their computers, / and the Internet [v:became] huge.', ko: '곧, 더 많은 컴퓨터가 추가되었다. 다른 단체들이 인터넷에 연결되길 원했다. 그 후 가정에 있는 사람들이 자신들의 컴퓨터를 연결했고, 인터넷은 거대해졌다.' },
        { lb: '(C)', en: 'The Internet [v:began] in the 1960s. / The United States government [v:wanted] [ti:to connect] computers ((in different places)) / [ti:to share] information.', ko: '인터넷은 1960년대에 시작되었다. 미국 정부는 서로 다른 장소에 있는 컴퓨터들을 연결하여 정보를 공유하기를 원했다.' },
        { lb: '(D)', en: 'It [v:was] a new idea; / the government [v:had to figure out] / how [ti:to make] it work. / Finally, / four computers ((in different cities)) [v:were linked], / and the Internet [v:was born].', ko: '그것은 새로운 아이디어였다. 정부는 그것을 작동시키는 방법을 알아내야 했다. 마침내, 다른 도시에 있는 네 대의 컴퓨터가 연결되었고, 인터넷이 탄생했다.' }] },

    { type: 'page', sec: ['', "CHECK UP 해설"],
      blocks: [{ expl: [{"ans": "④ (C) - (D) - (B)", "t": ["(A) 인터넷은 정보도 찾고 게임도 할 수 있는 놀라운 것이라는 도입이다.", "(C) <span class=\"en\">The Internet began in the 1960s.</span> 미국 정부가 서로 다른 장소의 컴퓨터를 연결하고 싶어 했다. 인터넷의 시작이므로 (A) 바로 다음에 온다.", "(D) <span class=\"en\">It was a new idea</span>의 It은 (C)의 ‘컴퓨터를 연결하려는 생각’을 가리킨다. <span class=\"en\">Finally</span>, 컴퓨터 네 대가 연결되어 인터넷이 탄생했다.", "(B) <span class=\"en\">Soon</span>, 더 많은 컴퓨터가 추가되었고 <span class=\"en\">Later</span>, 인터넷은 거대해졌다. 인터넷이 탄생한 뒤의 일이므로 마지막에 온다.", "연결어가 없어도 시간 표현(in the 1960s, Finally, Soon, Later)과 대명사 It으로 순서를 정할 수 있다."]}] }] },

    /* p.57 기출 지문으로 [1-2] */
    { type: 'page', sec: ['', '기출 지문으로'],
      blocks: [
        { inst: '<b>[1-2]</b> 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [
          { en: '(A) How can you tell the difference between a hardboiled egg and a raw egg without breaking them?' },
          { en: '(B) When you take your finger away, the raw egg will continue to spin for a few more seconds, as the fluid inside is still moving. The hardboiled egg will stop instantly.', p: true },
          { en: '(C) This is because the raw egg is fluid inside, whereas the hardboiled egg is solid. When you spin the raw egg, the fluid inside moves around and causes the shaking. But the hardboiled egg has no fluid like the raw egg, so it doesn’t shake. Then put your finger on the eggs to stop them spinning.', p: true },
          { en: '(D) Spin both the eggs! You will find the hardboiled egg spins so easily while the raw one doesn’t. Also, you will notice the raw egg will spin more slowly and shake!', p: true }],
          src: '모의 응용', plain: true }],
      side: [{ words: WORDS.p57 }],
      trans: [
        { lb: '(A)', en: 'How [v:can] you [v:tell] the difference / between a hardboiled egg and a raw egg / without [ger:breaking] them?', ko: '어떻게 하면 달걀을 깨지 않고 완숙으로 삶은 달걀과 날달걀의 차이를 구별할 수 있을까?' },
        { lb: '(B)', en: 'When you [v:take] your finger away, / the raw egg [v:will continue] [ti:to spin] for a few more seconds, / as the fluid inside [v:is] still [v:moving]. / The hardboiled egg [v:will stop] instantly.', ko: '손가락을 떼었을 때, 날달걀은 내부에 있는 그 유동체가 여전히 움직이고 있기 때문에 계속해서 몇 초간 더 돌 것이다. 완숙으로 삶은 달걀은 즉시 멈출 것이다.' },
        { lb: '(C)', en: 'This [v:is] because the raw egg [v:is] fluid inside, / whereas the hardboiled egg [v:is] solid. / When you [v:spin] the raw egg, / the fluid inside [v:moves] around / and [v:causes] the shaking. / But the hardboiled egg [v:has] no fluid like the raw egg, / so it [v:doesn’t shake]. / Then [v:put] your finger on the eggs / [ti:to stop] them [ger:spinning].', ko: '이는 날달걀 내부가 유동체인 반면, 완숙으로 삶은 달걀은 고체이기 때문이다. 날달걀을 돌릴 때, 내부의 유동체는 이리저리 움직여서 흔들림을 야기한다. 그러나 완숙으로 삶은 달걀은 날달걀과 같은 유동체가 없어서 흔들리지 않는다. 그런 다음, 손가락을 달걀에 대어서 도는 것을 멈추게 하라.' },
        { lb: '(D)', en: '[v:Spin] both the eggs! / You [v:will find] / the hardboiled egg [v:spins] so easily / while the raw one [v:doesn’t]. / Also, / you [v:will notice] / the raw egg [v:will spin] more slowly and [v:shake]!', ko: '두 달걀을 모두 돌려라! 완숙으로 삶은 달걀은 쉽게 도는 반면에 날달걀은 쉽게 돌지 않는 것을 발견할 것이다. 또한, 날달걀이 더 천천히 돌고 흔들리는 것을 알아차릴 것이다.' }] },

    { type: 'page', sec: ['', '기출 지문으로 [1-2]'],
      blocks: [
        { qno: 1, q: '(A) 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { opts: ['(B) - (D) - (C)', '(C) - (B) - (D)', '(C) - (D) - (B)', '(D) - (B) - (C)', '(D) - (C) - (B)'], answer: 4 },
        { qno: 2, q: '윗글의 주제로 가장 적절한 것을 고르시오.' },
        { opts: ['the features of spinning eggs', 'an unusual way to cook an egg', 'how boiling an egg changes the inside', 'how to tell a raw egg from a boiled egg', 'a trick with eggs to impress your friends'], answer: 3, col: true }] },

    { type: 'page', sec: ['', "기출 [1-2] 해설"],
      blocks: [{ expl: [{"no": 1, "ans": "⑤ (D) - (C) - (B)", "t": ["(D)의 both the eggs는 (A)의 a hardboiled egg와 a raw egg를 가리킨다.", "또한 (A)의 질문에 대한 답변을 (D)에서 하고 있으므로 (A) 다음에는 (D)가 오는 것이 자연스럽다.", "두 달걀이 돌 때의 차이점을 (D)에서 설명하고, 그 이유를 (C)에서 설명하고 있으므로 (D) 다음에는 (C)가 오는 것이 적절하다.", "또한 (C)에서 손가락을 대어 도는 것을 멈추라고 했던 것에 대한 설명이 (B)에서 계속 이어지고 있으므로 마지막에 (B)가 오는 것이 자연스럽다.", "따라서 글의 순서로 가장 적절한 것은 ⑤ (D) - (C) - (B)이다."]}, {"no": 2, "ans": "④ how to tell a raw egg from a boiled egg", "t": ["완숙으로 삶은 달걀과 날달걀을 회전시킴으로써 구분할 수 있다는 내용의 글이다.", "따라서 글의 주제로 가장 적절한 것은 ④이다.", "①, ③은 지문에 사용된 어구를 이용한 오답이다."]}] }] },

    /* p.58 [3-4] */
    { type: 'page', sec: ['', '기출 지문으로'],
      blocks: [
        { inst: '<b>[3-4]</b> 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [
          { en: `Although technology has the potential to increase productivity, it can also have a negative impact on productivity. ${BLANK('A')}, in many office environments, workers sit at desks with computers and have access to the internet. ① They are able to check their personal emails and use social media whenever they want to. ② This can stop them from doing their work and make them less productive. ③ ${BLANK('B')}, introducing new technology can have a negative impact on production when it causes a change to the production process or requires workers to learn a new system. ④ Using technology can enable businesses to produce more goods and to get more out of the other factors of production. ⑤ Learning to use new technology can be time consuming and stressful for workers and this can cause a decline in productivity.` }],
          src: '모의 응용', plain: true }],
      side: [{ words: WORDS.p58 }], transKo: true,
      trans: [
        { en: 'Although technology [v:has] the potential [ti:to increase] productivity, / it [v:can] also [v:have] a negative impact on productivity.', ko: '기술은 생산성을 높일 수 있는 잠재력을 가지고 있지만, 생산성에 부정적인 영향을 미칠 수도 있다.' },
        { lb: '(A)', en: '________, / in many office environments, / workers [v:sit] at desks with computers / and [v:have] access to the internet.', ko: '예를 들어, 많은 사무실 환경에서 직원들은 컴퓨터가 있는 책상에 앉아 인터넷에 접속한다.' },
        { lb: '①②', en: 'They [v:are] able [ti:to check] their personal emails / and [v:use] social media / whenever they [v:want] to. / This [v:can stop] them / from [ger:doing] their work / and [v:make] them less productive.', ko: '그들은 원할 때마다 개인 이메일을 확인하고 소셜 미디어를 사용할 수 있다. 이것은 그들이 일을 하는 것을 방해하고 생산성을 떨어뜨리게 만들 수 있다.' },
        { lb: '③', en: '(B) ________, / [ger:introducing] new technology [v:can have] a negative impact on production / when it [v:causes] a change to the production process / or [v:requires] workers [ti:to learn] a new system.', ko: '(B) 게다가, 새로운 기술을 도입하는 것은 생산 공정에 변화를 일으키거나 직원들에게 새로운 시스템을 배우도록 요구할 때 생산에 부정적인 영향을 미칠 수 있다.' },
        { lb: '④⑤', en: '[ger:Using] technology [v:can enable] businesses / [ti:to produce] more goods / and [ti:to get] more out of the other factors ((of production)). / [ger:Learning] [ti:to use] new technology [v:can be] time consuming and stressful for workers / and this [v:can cause] a decline in productivity.', ko: '기술을 사용하는 것은 기업이 더 많은 제품을 생산하고 다른 생산 요소들로부터 더 많은 것을 얻게 할 수 있다. 새로운 기술 사용법을 배우면 시간이 많이 걸리고 직원들에게 스트레스를 줄 수 있으며 이것은 생산성 저하를 야기할 수 있다.' }] },

    { type: 'page', sec: ['', '기출 지문으로 [3-4]'],
      blocks: [
        { qno: 3, q: '윗글의 빈칸 (A), (B)에 들어갈 말로 가장 적절한 것은?' },
        { opts: ['For example …… Moreover', 'For example …… As a result', 'Otherwise …… However', 'In contrast …… Therefore', 'In contrast …… Furthermore'], answer: 0, col: true },
        { qno: 4, q: '윗글에서 전체 흐름과 관계 없는 문장은?' },
        { opts: ['', '', '', '', ''], answer: 3 }] },

    { type: 'page', sec: ['', "기출 [3-4] 해설"],
      blocks: [{ expl: [{"no": 3, "ans": "① For example …… Moreover", "t": ["(A) 앞에서 기술이 생산성에 부정적인 영향을 미칠 수 있다고 말하고 있고, (A) 뒤에 이에 대한 구체적인 예시(업무 방해, 생산성 저하)가 제시되고 있다.", "따라서 (A)에는 For example이 적절하다.", "기술이 생산성에 부정적인 영향을 미치는 사례에 이어 (B) 뒤에서는 새로운 기술 도입으로 인한 부정적인 영향, 즉 기술의 또 다른 부정적 영향을 서술한다.", "따라서 (B)에는 Moreover가 적절하므로 정답은 ①이다."]}, {"no": 4, "ans": "④", "t": ["주제문인 첫 문장에서 ‘기술은 생산성에 부정적인 영향을 미칠 수 있다’는 내용이 나온다.", "이어지는 다른 문장들은 기술이 생산성에 부정적인 영향을 주는 사례를 설명하고 있지만, ④는 기술을 사용하면 기업이 얻을 수 있는 장점에 관한 내용이므로 글의 흐름과 무관하다.", "따라서 정답은 ④이다."]}] }] }
  ]
};
