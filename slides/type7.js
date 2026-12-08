/* 미리 수능 영어 기초 독해 · Chapter 4 유형 07 문장 삽입 (p.90~93)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   given 은 주어진 문장 상자, 지문의 ( ① ) 는 넣을 자리
   지문의 {mark:} 는 정답 확인 때 형광펜 (자리를 정하는 단서), side 의 Q 상자 답도 정답 확인 때 보인다
   해석의 lb '주어진 문장' 은 주어진 문장, 지문 해석은 주어진 문장을 넣은 순서로 둔다
   expl 은 해설 */
const WORDS = {
  check: [['actual', '실제의; 사실상의'], ['chance', '가능성; 기회'], ['attack', '공격하다']],
  taste: [['take in', '~을 들이마시다; (몸속으로) ~을 흡수[섭취]하다'], ['opening', '구멍'], ['automatic', '자동의'], ['temperature', '온도'], ['according to A', 'A에 따라서'],
          ['dig', '(구멍 등을) 파다'], ['mud', '진흙'], ['pond', '연못'], ['dirt', '흙; 먼지, 때'], ['breathe', '숨을 쉬다, 호흡하다'], ['bury', '(땅에) 묻다'], ['warm up', '따뜻해지다; 데우다'],
          ['normally', '평소대로; 정상적으로']],
  p1: [['popularity', '인기'], ['<i>cf.</i> popular', '유행하는, 인기 있는'], ['World War II', '제2차 세계대전'], ['last', '지속되다; 계속하다'], ['across the country', '전국의'], ['gather', '모이다'],
       ['period', '시기, 기간'], ['ban', '금지(법)'], ['establish', '수립하다; 설립하다'], ['wartime', '전시(戰時)'], ['eventually', '결국'], ['spotlight', '(세상 사람들의) 관심, 주목; 스포트라이트']],
  p2: [['bat', '박쥐'], ['sting', '쏘다'], ['cave', '동굴'], ['hang out with', '~와 어울려 다니다'], ['crop', '농작물'], ['supply', '공급(량)'], ['face', '마주하다'], ['mosquito', '모기'],
       ['harmful', '해로운'], ['deserve', '가치가 있다, 받을 만하다'], ['respect', '존중']],
  p3: [['gear', '톱니바퀴'], ['spark', '촉발시키다, 유발하다'], ['prompt', '(촉구)하다'], ['accomplished', '기량이 뛰어난'], ['condition', '질환; 상태'], ['fasten', '매다; 잠그다'], ['outdated', '구식인'],
       ['be determined to-v', 'v하기로 결심하다'], ['spare', '겪지 않아도 되게 하다, 모면하게 하다'], ['search through', '~을 철저하게 조사하다'], ['workshop', '작업장'], ['specialized', '특수화된, 전문의'],
       ['recognition', '인정, 인식'], ['persist', '끈질기게 계속하다'], ['reflect', '깊이 생각하다, 심사숙고하다']],
  p4: [['be filled with', '~으로 가득 차다'], ['stadium', '경기장'], ['risk', '위험 (요인)'], ['attend', '참석하다'], ['disease', '병, 질병'], ['ignore', '무시하다'], ['be aware of', '~을 알다'],
       ['recommend', '권유하다, 추천하다'], ['stay away from', '~에서 떨어져 있다'], ['crowd', '군중'], ['safety', '안전(성)'], ['excitement', '즐거움, 흥분']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const SPOTS = ['', '', '', '', ''];  /* opts 가 ①~⑤ 를 붙이므로 글자는 비운다 */

const UNIT = {
  id: 'type7',
  look: 'v2 bookpage',
  title: 'Chapter 4 유형 07 문장 삽입',
  slides: [
    { type: 'cover', chapter: 'Chapter 4 · 흐름 파악하기', title: ['유형 07', '{t:문장 삽입}'],
      book: '미리 수능 영어 기초 독해 · p.90~93' },

    /* p.90 */
    { type: 'page', sec: ['07', '문장 삽입'],
      blocks: [
        { list: ['주어진 문장을 적절한 곳에 넣어 글을 완성하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳을 고르시오.'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '일단 주어진 문장을 먼저 읽고, 앞과 뒤의 내용을 알려주는 단서를 찾아야 해.<br>특히 주어진 문장에 <b>연결어</b>가 있다면 그 앞의 내용을 쉽게 추론할 수 있지.'],
          ['g', '연결어가 없을 때는 어떻게 해요? 다른 단서가 있나요?'],
          ['b', '아! Chapter 2에서 배운 것 기억나요!<br>연결어가 없을 때는 <b>관사</b>나 <b>대명사</b>를 보고 글의 흐름과 전후 관계를 알 수 있어요! (p.53~56)']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '그래, 맞아. 그런데 주어진 문장의 연결어, 관사, 대명사를 통해 적절한 위치를 찾아봐도 답이 잘 보이지 않는다면, 그땐 <b>지문의 흐름이 끊기는 곳</b>이 없는지 확인해봐.<br>문장 하나가 빠져 있기 때문에 흐름이 어색하거나 논리적으로 부자연스러운 곳이 있을 거야. 바로 그곳이 주어진 문장 자리가 되겠지?']] }] },

    { type: 'page',
      blocks: [
        { check: '다음 주어진 문장 앞에 올 내용으로 가장 적절한 것을 고르시오.' },
        { given: '{mark:However,} the actual chance of being attacked by a shark is very small.' },
        { opts: ['상어는 사람을 먹이로 삼지 않는다는 보고가 있다.', '상어에게 공격당할 수도 있다는 불안감 때문에 바다 수영을 꺼리는 사람들이 많다.', '실제로 2007년에 상어의 공격으로 사망한 사람 수는 벌에 쏘여 사망한 사람 수보다 훨씬 적다.'], answer: 1, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '②', t: [
          '주어진 문장은 However(하지만)로 시작해 상어에게 공격당할 실제 가능성은 매우 작다고 말한다. 따라서 앞에는 이와 반대되는 내용, 즉 상어의 공격을 걱정하는 내용이 와야 한다.',
          '② 상어에게 공격당할까 봐 바다 수영을 꺼리는 사람이 많다는 내용 뒤에 However로 ‘하지만 실제 가능성은 작다’가 이어지면 자연스럽다.',
          '③ 상어 공격으로 사망한 사람이 벌에 쏘여 사망한 사람보다 적다는 것은 가능성이 작다는 내용을 뒷받침하는 예이므로 주어진 문장 뒤에 올 내용이다. ① 상어가 사람을 먹이로 삼지 않는다는 것도 주어진 문장과 같은 방향의 내용이라 However로 이어질 수 없다.'] }] }] },

    /* p.91 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: '{mark:Instead} {mark:it} takes in air through its skin and an opening under its tail.' },
        { pas: [{ en: 'A turtle doesn’t have automatic body temperature control like birds and mammals. ( ① ) Its temperature changes according to its environment. ( ② ) When it gets too cold, it digs a hole deep into the mud at the bottom of a pond or into the dirt of the forest. ( ③ ) {mark:How can it breathe when it’s buried?} ( ④ ) The turtle {mark:stops breathing air through its nose and mouth.} ( ⑤ ) And when spring comes and the ground warms up, the turtle digs itself out and starts breathing normally again.' }], src: '모의 응용', fn: '*mammal 포유류', plain: true },
        { opts: SPOTS, answer: 4 }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '거북은 새나 포유류처럼 자동으로 체온을 조절하지 못한다. 거북의 체온은 환경에 따라 바뀐다. 너무 추워지면, 거북은 연못 바닥의 진흙이나 숲의 흙 속으로 깊이 구멍을 판다.' },
        { ko: '땅에 묻혀 있을 때 거북은 어떻게 숨을 쉴 수 있을까? 거북은 코와 입으로 공기를 들이마시는 것을 멈춘다. ⑤ 대신 거북은 피부와 꼬리 아래에 있는 구멍을 통해 공기를 들이마신다.' },
        { ko: '그리고 봄이 와서 땅이 따뜻해지면, 거북은 땅을 파고 나와 다시 평소대로 숨을 쉬기 시작한다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '⑤', t: [
          '<b>1</b>　주어진 문장을 읽고 단서를 찾아본다. it은 지문에 여러 번 등장하고 있는 a turtle을 가리키는 것 같다. ‘피부와 꼬리 아래에 있는 구멍을 통해 공기를 들이마신다(it takes in air ~ its tail)’는 내용이 Instead(대신에)와 함께 쓰인 걸 보니 앞에 올 내용은 호흡과 관련이 있지 않을까?',
          '<b>2</b>　호흡과 관련된 표현을 찾아보니 ④ 앞에 breathe라는 단어가 보인다. 하지만, ④ 자리에 주어진 문장을 넣었을 때 자연스럽게 이어지지 않는다.',
          '<b>3</b>　⑤ 앞에도 stops breathing이라는 표현이 나온다. 또한, 주어진 문장이 How can ~ buried?에 대한 답임을 확인할 수 있다.',
          '<b>4</b>　⑤ 자리에 주어진 문장을 넣어 읽어보니 글이 자연스럽게 이어진다. 따라서 이곳이 주어진 문장이 들어갈 자리임을 알 수 있다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>주어진 문장</b> 단서 파악<br>1. it = a turtle<br>2. Instead에 주목하여 앞의 내용 추론<br><b>지문</b> 글에서 흐름이 끊기는 부분 파악' }] },

    /* p.92 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: '{mark:However,} swing music began to {mark:lose popularity} during World War II.' },
        { pas: [{ en: 'The time of swing music lasted from 1935 to 1946. It was a time when young people across the country would gather to listen to large jazz bands. ( ① ) Many people would dance to the music, and several dance steps were popular during this period. ( ② ) {mark:For one,} it was hard to keep a large jazz band going when many of its members were fighting a war. ( ③ ) There were also several recording bans established after 1942. ( ④ ) It was very difficult for bands to travel around the country because of laws against travel during wartime. ( ⑤ ) Eventually, the spotlight turned to bebop, another type of jazz that became popular through the 1950s and 1960s.' }], plain: true },
        { opts: SPOTS, answer: 1 }],
      side: [{ h: 'Q1', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① World War II<br>② recording bans<br>③ the popularity of swing music<br>${A('정답 ③')}` }, { words: WORDS.p1 }],
      trans: [
        { lb: '주어진 문장', en: 'However, / swing music [v:began] [ti:to lose] popularity during World War II.', ko: '하지만 스윙 음악은 제2차 세계대전 동안 인기를 잃기 시작했다.' },
        { en: 'The time of swing music [v:lasted] from 1935 to 1946.', ko: '스윙 음악의 시대는 1935년부터 1946년까지 이어졌다.' },
        { en: 'It [v:was] a time ((when young people across the country [v:would gather] [ti:to listen] to large jazz bands)).', ko: '그때는 전국의 젊은이들이 대규모 재즈 밴드의 연주를 들으려고 모이던 시기였다.' },
        { en: 'Many people [v:would dance] to the music, / and several dance steps [v:were] popular during this period.', ko: '많은 사람들이 그 음악에 맞춰 춤을 추었고, 이 시기에 몇 가지 춤 동작이 유행했다.' },
        { lb: '②', en: 'However, / swing music [v:began] [ti:to lose] popularity during World War II.', ko: '하지만 스윙 음악은 제2차 세계대전 동안 인기를 잃기 시작했다.' },
        { en: 'For one, / it [v:was] hard [ti:to keep] a large jazz band going / when many of its members [v:were fighting] a war.', ko: '우선, 단원 중 많은 사람들이 전쟁에 나가 싸우고 있어서 대규모 재즈 밴드를 계속 운영하기 어려웠다.' },
        { en: 'There [v:were] also several recording bans (([pt:established] after 1942)).', ko: '또한 1942년 이후에 생긴 몇 가지 음반 녹음 금지법도 있었다.' },
        { en: 'It [v:was] very difficult for bands [ti:to travel] around the country / because of laws against travel during wartime.', ko: '전시에 여행을 막는 법 때문에 밴드가 전국을 돌아다니기가 매우 어려웠다.' },
        { en: 'Eventually, / the spotlight [v:turned] to bebop, / another type of jazz ((that [v:became] popular through the 1950s and 1960s)).', ko: '결국 관심은 1950년대와 1960년대에 걸쳐 인기를 얻은 또 다른 재즈인 비밥으로 옮겨 갔다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '②', t: [
        '주어진 문장은 However로 시작해 스윙 음악이 제2차 세계대전 동안 인기를 잃기 시작했다고 한다. 앞에는 스윙 음악이 인기 있었다는 내용이, 뒤에는 인기를 잃은 이유가 와야 한다. 글의 소재는 스윙 음악의 인기(the popularity of swing music)이다(Q1).',
        '② 앞까지는 젊은이들이 재즈 밴드 연주를 들으러 모이고, 춤 동작이 유행했다는 인기 있던 시절 이야기이다.',
        '② 뒤의 For one(우선)은 이유를 하나씩 들기 시작할 때 쓰는 말이다. 단원들이 전쟁에 나가 밴드를 유지하기 어려웠고, 녹음 금지법과 여행 제한법도 있었다는 이유가 이어진다.',
        '인기 있던 내용과 인기를 잃은 이유 사이에서 흐름이 끊기므로 주어진 문장은 ②에 들어간다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: '{mark:Bats, on the other hand,} eat insects.' },
        { pas: [{ en: 'One can sting. One lives in dark caves and hangs out with Dracula. So why should we care if bats and bees are dying? ( ① ) Actually, {mark:bees} pollinate crops, so without them, crops won’t produce as much and the food supply will be smaller. ( ② ) {mark:They kill what we don’t want,} and without them, we may face a world full of mosquitos and other harmful bugs. ( ③ ) We are connected to every other living thing on Earth: bees help our crops grow; bats protect us and our food from bugs. ( ④ ) Cute animals are not the only ones that are important. ( ⑤ ) All animals deserve respect, and we create problems for ourselves when we forget that.' }], fn: '*pollinate 수분하다 ((수술의 화분이 암술머리에 옮겨 붙다))', plain: true },
        { opts: SPOTS, answer: 1 }],
      side: [{ h: 'Q2', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('All animals deserve respect, and we create problems for ourselves when we forget that.') }, { words: WORDS.p2 }],
      trans: [
        { lb: '주어진 문장', en: 'Bats, on the other hand, [v:eat] insects.', ko: '반면에 박쥐는 곤충을 먹는다.' },
        { en: 'One [v:can sting]. / One [v:lives] in dark caves / and [v:hangs out] with Dracula.', ko: '하나는 쏠 수 있다. 하나는 어두운 동굴에 살고 드라큘라와 어울려 다닌다.' },
        { en: 'So why [v:should] we [v:care] / if bats and bees [v:are dying]?', ko: '그렇다면 박쥐와 벌이 죽어 가는 것을 왜 신경 써야 할까?' },
        { en: 'Actually, / bees [v:pollinate] crops, / so without them, / crops [v:won’t produce] as much / and the food supply [v:will be] smaller.', ko: '사실 벌은 농작물을 수분시키기 때문에, 벌이 없으면 농작물이 그만큼 많이 열리지 않고 식량 공급량이 줄어들 것이다.' },
        { lb: '②', en: 'Bats, on the other hand, [v:eat] insects.', ko: '반면에 박쥐는 곤충을 먹는다.' },
        { en: 'They [v:kill] ((what we [v:don’t want])), / and without them, / we [v:may face] a world ((full of mosquitos and other harmful bugs)).', ko: '박쥐는 우리가 원하지 않는 것을 죽이고, 박쥐가 없으면 우리는 모기와 다른 해로운 벌레로 가득한 세상을 마주하게 될지도 모른다.' },
        { en: 'We [v:are connected] to every other living thing on Earth: / bees [v:help] our crops grow; / bats [v:protect] us and our food from bugs.', ko: '우리는 지구의 다른 모든 생물과 연결되어 있다. 벌은 우리의 농작물이 자라도록 돕고, 박쥐는 벌레로부터 우리와 우리의 식량을 지켜 준다.' },
        { en: 'Cute animals [v:are not] the only ones ((that [v:are] important)).', ko: '귀여운 동물만 중요한 것은 아니다.' },
        { en: 'All animals [v:deserve] respect, / and we [v:create] problems for ourselves / when we [v:forget] that.', ko: '모든 동물은 존중받을 가치가 있고, 그것을 잊을 때 우리는 스스로 문제를 만든다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '②', t: [
        '주어진 문장은 on the other hand(반면에)로 박쥐가 곤충을 먹는다고 한다. 앞에는 박쥐와 비교되는 다른 동물, 즉 벌 이야기가 와야 한다.',
        '② 앞은 벌이 농작물을 수분시켜서, 벌이 없으면 식량이 줄어든다는 내용이다.',
        '② 뒤의 They kill what we don’t want(그들은 우리가 원하지 않는 것을 죽인다)에서 They가 가리킬 대상이 앞에 없다. 주어진 문장을 넣으면 They가 곤충을 먹는 박쥐(Bats)를 가리키게 되어 흐름이 자연스럽다.',
        `글의 주제문은 마지막 문장 ${E('All animals deserve respect, and we create problems for ourselves when we forget that.')}이다(Q2). 벌과 박쥐의 예를 들어 모든 동물이 존중받아야 한다고 말한다.`] }] }] },

    /* p.93 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: '{mark:Then, the interlocking teeth of the gear} sparked an idea in his mind, prompting him to create a new invention.' },
        { pas: [{ en: 'Whitcomb Judson, an accomplished inventor in the 1880s, had a close friend who suffered from a painful back condition. ( ① ) Every time his friend bent down to fasten his shoes using a buttonhook, an outdated method from a century ago, it caused him great pain. ( ② ) Judson was determined to create a solution that would spare his friend from this suffering. ( ③ ) While searching through his workshop, he {mark:noticed a bicycle gear} he had recently repaired. ( ④ ) He thought, “What if I created a specialized gear system for fastening shoes?” and thus, the zipper was born. ( ⑤ ) Although initially the zipper struggled to gain recognition, Judson persisted by reflecting on the idea of a gear system designed for shoe fastening.' }], fn: '*interlock 서로 맞물리다　**buttonhook 단추 걸이 ((단추 있는 신발 등을 쉽게 잠그는 데 쓰이는 도구))', plain: true },
        { opts: SPOTS, answer: 3 }],
      side: [{ h: 'Q3', title: '주어진 문장의 ‘a new invention’이 가리키는 것을 고르시오.', t: `① a buttonhook<br>② the zipper<br>③ a bicycle gear<br>${A('정답 ②')}` }, { words: WORDS.p3 }],
      trans: [
        { lb: '주어진 문장', en: 'Then, / the interlocking teeth of the gear [v:sparked] an idea in his mind, / [pt:prompting] him [ti:to create] a new invention.', ko: '그때, 서로 맞물린 톱니바퀴의 톱니가 그의 머릿속에 아이디어를 떠올리게 했고, 그가 새로운 발명품을 만들도록 했다.' },
        { en: 'Whitcomb Judson, an accomplished inventor in the 1880s, / [v:had] a close friend ((who [v:suffered] from a painful back condition)).', ko: '1880년대의 뛰어난 발명가 Whitcomb Judson에게는 고통스러운 허리 질환을 앓는 친한 친구가 있었다.' },
        { en: 'Every time his friend [v:bent] down [ti:to fasten] his shoes / [pt:using] a buttonhook, an outdated method from a century ago, / it [v:caused] him great pain.', ko: '친구가 100년 전의 구식 방법인 단추 걸이로 신발을 잠그려고 몸을 숙일 때마다, 그것은 그에게 큰 고통을 주었다.' },
        { en: 'Judson [v:was determined] [ti:to create] a solution ((that [v:would spare] his friend from this suffering)).', ko: 'Judson은 친구가 이 고통을 겪지 않도록 해결책을 만들기로 결심했다.' },
        { en: 'While [pt:searching] through his workshop, / he [v:noticed] a bicycle gear ((he [v:had] recently [v:repaired])).', ko: '작업장을 뒤지던 중, 그는 최근에 고친 자전거 톱니바퀴를 발견했다.' },
        { lb: '④', en: 'Then, / the interlocking teeth of the gear [v:sparked] an idea in his mind, / [pt:prompting] him [ti:to create] a new invention.', ko: '그때, 서로 맞물린 톱니바퀴의 톱니가 그의 머릿속에 아이디어를 떠올리게 했고, 그가 새로운 발명품을 만들도록 했다.' },
        { en: 'He [v:thought], / “What if I [v:created] a specialized gear system for [ger:fastening] shoes?” / and thus, / the zipper [v:was born].', ko: '그는 “신발을 잠그는 특수한 톱니바퀴 장치를 만들면 어떨까?”라고 생각했고, 그렇게 지퍼가 탄생했다.' },
        { en: 'Although initially the zipper [v:struggled] [ti:to gain] recognition, / Judson [v:persisted] / by [ger:reflecting] on the idea of a gear system (([pt:designed] for shoe fastening)).', ko: '처음에 지퍼는 인정받는 데 어려움을 겪었지만, Judson은 신발을 잠그기 위해 고안된 톱니바퀴 장치라는 아이디어를 깊이 생각하며 끈질기게 계속했다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④', t: [
        '주어진 문장의 the gear(그 톱니바퀴)는 정관사 the가 붙어 있으므로 앞에 톱니바퀴가 이미 나와 있어야 한다. Then(그때)도 앞 장면에 바로 이어지는 일을 나타낸다.',
        '④ 앞에서 Judson이 작업장을 뒤지다 최근에 고친 자전거 톱니바퀴(a bicycle gear)를 발견한다. 이 톱니바퀴가 주어진 문장의 the gear이다.',
        '④ 뒤에서 Judson은 신발을 잠그는 톱니바퀴 장치를 떠올리고 지퍼가 탄생한다. 주어진 문장의 a new invention은 지퍼(the zipper)를 가리킨다(Q3).',
        '톱니바퀴를 발견한 일과 그것으로 아이디어를 떠올린 일 사이에 주어진 문장이 들어가야 흐름이 자연스러우므로 답은 ④이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: '{mark:However,} being in a place filled with many people, such as a concert hall or a sports stadium, does have {mark:health risks}.' },
        { pas: [{ en: 'There are thousands of people attending the concert. Do you feel safe inside the closed concert hall with all those people? ( ① ) What if the person next to you had an infectious disease? ( ② ) You probably don’t even think about that while you are out enjoying yourself. ( ③ ) Ignoring {mark:those risks} could cause you to become ill, so you should be aware of the danger. ( ④ ) We are not recommending that you stay away from crowds. ( ⑤ ) But just be sure to protect your health and safety while enjoying the excitement of life.' }], fn: '*infectious 전염성의', plain: true },
        { opts: SPOTS, answer: 2 }],
      side: [{ h: 'Q4', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('However, being in a place filled with many people, such as a concert hall or a sports stadium, does have health risks.') }, { words: WORDS.p4 }],
      trans: [
        { lb: '주어진 문장', en: 'However, / [ger:being] in a place (([pt:filled] with many people)), such as a concert hall or a sports stadium, / [v:does have] health risks.', ko: '하지만 콘서트홀이나 스포츠 경기장처럼 많은 사람들로 가득 찬 장소에 있는 것은 분명히 건강상의 위험이 있다.' },
        { en: 'There [v:are] thousands of people (([pt:attending] the concert)).', ko: '콘서트에 수천 명의 사람들이 와 있다.' },
        { en: 'Do you [v:feel] safe inside the closed concert hall with all those people?', ko: '그 모든 사람들과 함께 닫힌 콘서트홀 안에 있으면 안전하다고 느끼는가?' },
        { en: 'What if the person ((next to you)) [v:had] an infectious disease?', ko: '옆 사람이 전염병에 걸려 있다면 어떨까?' },
        { en: 'You probably [v:don’t] even [v:think] about that / while you [v:are] out [pt:enjoying] yourself.', ko: '밖에서 즐겁게 놀고 있을 때 당신은 아마 그런 생각조차 하지 않을 것이다.' },
        { lb: '③', en: 'However, / [ger:being] in a place (([pt:filled] with many people)), such as a concert hall or a sports stadium, / [v:does have] health risks.', ko: '하지만 콘서트홀이나 스포츠 경기장처럼 많은 사람들로 가득 찬 장소에 있는 것은 분명히 건강상의 위험이 있다.' },
        { en: '[ger:Ignoring] those risks [v:could cause] you [ti:to become] ill, / so you [v:should be] aware of the danger.', ko: '그런 위험을 무시하면 병에 걸릴 수 있으므로, 그 위험을 알고 있어야 한다.' },
        { en: 'We [v:are not recommending] / that you [v:stay away] from crowds.', ko: '우리는 당신에게 사람 많은 곳을 피하라고 권하는 것이 아니다.' },
        { en: 'But just [v:be] sure [ti:to protect] your health and safety / while [ger:enjoying] the excitement of life.', ko: '다만 삶의 즐거움을 누리는 동안 건강과 안전을 꼭 지키라는 것이다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '③', t: [
        '주어진 문장은 However로 시작해 사람이 많은 장소에는 분명히 건강상의 위험(health risks)이 있다고 한다. 앞에는 그런 위험을 생각하지 않는다는 내용이 와야 한다.',
        '③ 앞은 즐겁게 놀 때 옆 사람이 전염병에 걸렸을지도 모른다는 생각조차 하지 않는다는 내용이다. 여기에 However로 ‘하지만 위험이 있다’가 이어지면 자연스럽다.',
        '③ 뒤의 those risks(그런 위험)는 앞에 위험이 나와 있어야 쓸 수 있는데, 주어진 문장이 없으면 가리킬 말이 없다. 주어진 문장의 health risks를 가리키므로 답은 ③이다.',
        '주어진 문장을 ③에 넣으면, 이 문장이 글의 주제문이 된다(Q4). 사람이 많은 곳에는 분명히 건강상의 위험이 있다는 내용을 앞에서는 질문으로 끌어내고, 뒤에서는 그 위험을 알고 건강을 지키라고 덧붙인다.'] }] }] }
  ]
};
