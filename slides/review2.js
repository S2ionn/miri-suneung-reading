/* 미리 수능 영어 기초 독해 · Chapter 2 Review (p.59~61)
   book 슬라이드: 교재 쪽처럼 번호, 지시문, 주어진 문장(box), 지문, 보기, 옆 단어를 한 화면에
   passage 의 p: true 는 새 문단 ((A) (B) (C) 등). 해석은 문장 단위
   표시 문법은 engine.html 의 notation 주석 참고 */
const UNIT = {
  id: 'review2',
  look: 'v2',
  title: 'Chapter 2 Review 글의 흐름 파악하기',
  slides: [
    { type: 'cover', chapter: 'Chapter 2 · 글의 흐름 파악하기', title: ['Chapter Review'],
      book: '미리 수능 영어 기초 독해 · p.59~61 · 8문제' },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 1,
      passage: [
        { en: 'Saint-Exupéry’s <em>The Little Prince</em> [v:is] widely [v:read] as a children’s book, / but it also [v:provides] pleasure to adult readers.', ko: '생텍쥐페리의 〈어린 왕자〉는 아동 도서로 널리 읽히지만, 성인 독자에게도 즐거움을 준다.' },
        { en: '__________, / <em>Alice’s Adventures in Wonderland</em> [v:is] a great story for all ages.', ko: '마찬가지로, 〈이상한 나라의 앨리스〉는 모든 연령대에 훌륭한 이야기이다.' }],
      opts: ['For example', 'Likewise', 'As a result'], answer: 1,
      vocab: [['widely', '널리, 폭넓게'], ['provide', '주다, 제공하다'], ['adult', '성인, 어른'], ['[선택지]', ''], ['likewise', '마찬가지로']] },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 2,
      passage: [
        { en: 'No one [v:is born] [ti:to play] games for their whole life / because games [v:are meant] [ti:to help] people be relaxed and unstressed.', ko: '누구도 평생 게임을 하려고 태어나지 않는데, 왜냐하면 게임은 사람들이 긴장을 풀고 스트레스를 해소하도록 돕기 위해 있기 때문이다.' },
        { en: '__________, / people (([pt:addicted] to games)) usually [v:spend] most of their time on [ger:playing] games, / and they even [v:become] more stressed / by [ger:playing] games.', ko: '하지만, 게임에 중독된 사람들은 보통 게임을 하는 데 자기 시간의 대부분을 쓰고, 게임을 함으로써 더 스트레스를 받기도 한다.' }],
      opts: ['However', 'For example', 'Similarly'], answer: 0,
      vocab: [['be born', '태어나다'], ['be meant to-v', 'v하기로 되어 있다'], ['unstressed', '스트레스가 풀린 (↔ stressed 스트레스 받는)'], ['addicted', '중독된'], ['spend time[money] on v-ing', 'v하는 데 시간[돈]을 쓰다']] },

    { type: 'page', sec: ['', "1~2번 해설"],
      blocks: [{ expl: [{"no": 1, "ans": "② Likewise", "t": ["빈칸 앞뒤로 〈어린 왕자〉와 〈이상한 나라의 앨리스〉 모두 연령을 가리지 않는다는 공통점을 서술하고 있으므로 Likewise가 적절하다.", "따라서 정답은 ②이다."]}, {"no": 2, "ans": "① However", "t": ["빈칸 앞에는 게임이 긴장과 스트레스를 풀기 위한 것이라고 말했지만, 빈칸 뒤에서는 게임에 중독된 사람들이 게임에 너무 많은 시간을 쓰며 스트레스를 더 받기도 한다는 내용이 나오고 있다.", "따라서 역접 관계를 나타내는 However가 적절하므로 정답은 ①이다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 3,
      passage: [
        { en: 'If you [v:are] on a diet, / you [v:need] [ti:to be staying] away from cold food and drinks.', ko: '당신이 만약 다이어트 중이라면, 차가운 음식과 음료를 멀리하고 있어야 한다.' },
        { en: 'This [v:includes] sodas, cold shakes, etc.', ko: '이는 탄산음료, 차가운 셰이크 등을 포함한다.' },
        { en: '__________, / warm or hot water [v:helps] manage obesity.', ko: '반대로, 따뜻하거나 뜨거운 물은 비만을 관리하는 것을 돕는다.' },
        { en: 'Regular intake ((of hot water)) [v:works] [ti:to reduce] fat in our body.', ko: '뜨거운 물을 규칙적으로 섭취하는 것은 우리 몸의 지방을 감소시키는 일을 한다.' }],
      fn: '*intake 섭취',
      opts: ['For instance', 'Therefore', 'In contrast'], answer: 2,
      vocab: [['be on a diet', '다이어트를 하다'], ['stay away from', '~을 멀리하다, ~에서 떨어져 있다'], ['include', '포함하다'], ['etc.', '~등등'], ['obesity', '비만'], ['fat', '지방']] },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 4,
      passage: [
        { en: 'Research [v:has shown] / that in the wild, / there [v:is] some evidence / that animals [v:are affected] by the Moon.', ko: '연구에 의하면, 야생에서 동물들은 달의 영향을 받는다는 몇 가지 증거가 있다고 한다.' },
        { en: '__________, / a species ((of coral)) [v:has] a light-sensitive gene / that [v:becomes] more active during full moons.', ko: '예를 들어, 산호의 한 종은 보름달이 뜬 동안에 더 활발해지는 빛에 민감한 유전자를 가지고 있다.' }],
      fn: '*coral 산호',
      opts: ['For example', 'On the contrary', 'In other words'], answer: 0,
      vocab: [['evidence', '증거, 흔적'], ['affect', '영향을 미치다'], ['-sensitive', '~에 민감한'], ['gene', '유전자'], ['full moon', '보름달']] },

    { type: 'page', sec: ['', "3~4번 해설"],
      blocks: [{ expl: [{"no": 3, "ans": "③ In contrast", "t": ["빈칸 앞에서는 다이어트 중에 차가운 음식과 음료를 멀리해야 한다는 내용이, 빈칸 뒤에서는 따뜻하거나 뜨거운 물이 몸의 지방 감소에 작용한다는 내용이 나오고 있으므로 대조를 나타내는 In contrast가 적절하다.", "따라서 정답은 ③이다."]}, {"no": 4, "ans": "① For example", "t": ["빈칸 앞에서는 야생 동물들이 달의 영향을 받는다는 내용이 나오고 있고, 빈칸 뒤에서 구체적인 사례를 제시하고 있으므로 For example이 적절하다.", "따라서 정답은 ①이다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.60'], no: 5, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?',
      box: { en: 'On the other hand, / primary insomnia [v:is] more complex / because it [v:isn’t caused] by drugs or pain.', ko: '반면에, 일차성 불면증은 약이나 고통으로 생기지 않기 때문에 더 복잡하다.' },
      passage: [
        { en: 'It [v:seems] like [ger:sleeping] [v:should be] easy — / it[v:’s] just [ger:doing] nothing, after all.', ko: '잠자기는 쉬워야 할 것처럼 보인다. 어쨌든 그것은 그저 아무것도 하지 않는 것이기 때문이다.' },
        { en: 'However, / for people (([pt:suffering] from insomnia)), / [ger:getting] precious sleep [v:can feel] impossible.', ko: '하지만, 불면증으로 고통받는 사람들은 소중한 잠을 자는 것이 불가능하다고 느낄 수 있다.' },
        { en: 'There [v:are] two kinds: / primary insomnia and secondary insomnia. ( ① )', ko: '두 가지 종류가 있는데, 일차성 불면증과 이차성 불면증이다. ( ① )' },
        { en: 'Secondary insomnia [v:is caused] by outside factors / such as pain, breathing problems, drugs, or travel to a different time zone. ( ② )', ko: '이차성 불면증은 고통, 호흡 장애, 약, 또는 다른 표준 시간대로의 이동 같은 외부 요인에 의해 생긴다. ( ② )' },
        { en: 'It [v:isn’t] hard [ti:to treat] / once the cause [v:is identified]. ( ③ )', ko: '그것은 원인이 확인된다면 치료하기 어렵지 않다. ( ③ )' },
        { en: 'It [v:is] harder [ti:to cure] / as there[v:’s] no immediate cause [ti:to remove]. ( ④ )', ko: '제거할 직접적인 원인이 없으므로 치료하기가 더 어렵다. ( ④ )' },
        { en: 'Insomnia [v:is] a very serious problem. ( ⑤ )', ko: '불면증은 매우 심각한 문제이다. ( ⑤ )' },
        { en: 'When you [v:wake up] in the morning / after a good sleep, / [v:remember] [ti:to be] grateful for it.', ko: '여러분이 숙면 후에 아침에 잠이 깨면, 그것에 감사할 것을 기억하라.' }],
      fn: '*insomnia 불면증',
      opts: ['', '', '', '', ''], answer: 2,
      vocab: [['primary', '제1의'], ['complex', '복잡한'], ['drug', '약, 약물'], ['after all', '어쨌든'], ['precious', '소중한'], ['secondary', '제2의'], ['time zone', '표준 시간대'], ['treat', '치료하다'], ['identify', '확인하다'], ['cure', '치료하다'], ['immediate', '직접적인'], ['remove', '제거하다'], ['grateful', '감사하는']] },

    { type: 'page', sec: ['', "5번 해설"],
      blocks: [{ expl: [{"no": 5, "ans": "③", "t": ["주어진 문장은 역접 연결어 On the other hand로 시작하고 있으므로 앞에는 일차성 불면증보다 치료하기 복잡하지 않은 이차성 불면증에 관한 이야기가 나올 것을 유추할 수 있다.", "①, ②에서 이차성 불면증은 원인을 파악할 수 있어 치료하기 어렵지 않다는 내용이 나오는데, 주어진 문장을 ③에 넣어보면 일차성 불면증은 이차성 불면증과는 달리 직접적인 원인이 분명하지 않아 치료하기 어렵다는 자연스러운 흐름이 된다.", "따라서 정답은 ③이다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.60'], no: 6, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?',
      box: { en: 'Global warming and limits ((to the world’s natural resources)) [v:are] the dangers ((we [v:face] from our environment)). / Many people [v:fear] / that our planet [v:is becoming] increasingly hard [ti:to live] on. / This [v:is pushing] many people [ti:to go] green.', ko: '지구 온난화와 전 세계 천연자원의 한계는 우리가 우리의 환경으로부터 직면하고 있는 위험이다. 많은 사람이 우리 행성이(지구가) 점점 더 살기 힘든 곳이 되어 가고 있음을 두려워한다. 이것은 많은 사람이 친환경적이 되도록 밀어붙이고 있다.' },
      passage: [
        { en: '(A) Another way [v:is] [ti:to be] careful with electricity and water. / Always [v:make] sure [ti:to turn out] the lights / when you [v:aren’t using] them / and [ti:to turn] the water off / while [ger:brushing] your teeth.', ko: '(A) 또 다른 방법은 전기와 물을 아끼는 것이다. 항상 전등을 사용하지 않을 때는 반드시 (불을) 끄고 이를 닦는 동안에는 반드시 물을 잠가라.' },
        { en: '(B) As you [v:can see], / [ger:going] green [v:is] helpful both to the environment and to your own personal finances! / It[v:’s] a win-win situation!', ko: '(B) (당신이) 보다시피 친환경적으로 되는 것은 환경과 당신의 개인적인 재정 상황에 모두 도움이 된다! 그것은 모두에게 유리한 상황이다!', p: true },
        { en: '(C) There [v:are] many ways ((you [v:can go] green)). / For example, / [ger:walking] or [ger:bicycling] to work [v:reduces] the pollution from automobiles. / It also [v:saves] you money on gas.', ko: '(C) 당신이 친환경적이 될 수 있는 많은 방법이 있다. 예를 들어, 직장까지 걸어가거나 자전거를 타고 가는 것은 자동차의 공해를 줄인다. 그것은 또한 당신이 가스에 쓸 돈을 아끼게 해 준다.', p: true }],
      opts: ['(A) - (B) - (C)', '(A) - (C) - (B)', '(B) - (C) - (A)', '(C) - (A) - (B)', '(C) - (B) - (A)'], answer: 3,
      vocab: [['global warming', '지구 온난화'], ['natural resource', '천연자원'], ['face', '직면하다; 얼굴'], ['fear', '두려워하다; 두려움'], ['planet', '행성'], ['increasingly', '점점 더'], ['push A to-v', 'A가 v하도록 밀어붙이다'], ['go green', '친환경적이 되다'], ['electricity', '전기'], ['make sure', '반드시 ~ 하다'], ['turn out', '끄다; 모습을 드러내다'], ['personal', '개인적인[개인의]'], ['finance', '재정[자금]'], ['win-win', '모두에게 유리한[모두가 득을 보는], 윈윈의'], ['situation', '상황'], ['pollution', '공해, 오염'], ['automobile', '자동차']] },

    { type: 'page', sec: ['', "6번 해설"],
      blocks: [{ expl: [{"no": 6, "ans": "④ (C) - (A) - (B)", "t": ["주어진 문장은 지구가 점점 더 살기 어려운 환경이 되고 있으며, 이로 인해 사람들이 친환경적이 된다는 내용이다.", "이어서 친환경적이 될 수 있는 몇 가지 방법을 제시하는 (C)가 바로 뒤에 오고, 또 다른 방법에 관해서 이야기하는 (A)가 그 다음에 오는 것이 자연스럽다.", "앞 내용을 마무리하며 As you can see(보다시피)로 시작하여, 친환경적으로 되는 것은 환경과 개인적인 재정 상황에 모두 도움이 된다는 내용의 (B)가 마지막에 오는 것이 자연스러우므로 글의 순서로 가장 적절한 것은 ④ (C) - (A) - (B)이다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.61'], no: 7, q: '다음 글에서 전체 흐름과 관계 없는 문장은?',
      passage: [
        { en: 'Musicals [v:are] easily [v:confused] with opera.', ko: '뮤지컬은 오페라와 혼동하기 쉽다.' },
        { en: 'However, / though these two genres both [v:use] song [ti:to convey] a story, / there [v:are] some essential differences between them.', ko: '그러나, 이 두 장르 모두 이야기 전달을 위해 노래를 사용하지만 이들 사이에는 몇 가지 본질적인 차이가 있다.' },
        { en: '① In an opera, / everything [v:is sung], / while in a musical / there [v:are] usually parts with speaking.', ko: '① 오페라에서는 모든 것을 노래로 부르는 반면, 뮤지컬에서는 대개 말을 하는 부분이 존재한다.' },
        { en: '② There [v:is] a famous list ((of the 94 most popular Broadway musicals in history)), / [pt:including] <em>The Phantom of the Opera</em>, <em>Cats</em>, and <em>Chicago</em>.', ko: '② (〈오페라의 유령〉, 〈캣츠〉, 〈시카고〉를 포함하는 역사상 가장 인기 있는 브로드웨이 뮤지컬 94편의 유명한 목록이 존재한다.)' },
        { en: '③ Musicals [v:use] dance / and [v:tend] [ti:to be] less serious than operas.', ko: '③ 뮤지컬은 춤을 이용하며 오페라보다 덜 진지한 경향이 있다.' },
        { en: '④ Also, / musicals [v:tend] [ti:to use] popular styles of music and everyday language.', ko: '④ 또한 뮤지컬은 대중음악과 일상적인 언어를 사용하는 경향이 있다.' },
        { en: '⑤ In contrast, / operas [v:stick] to tradition, / with language ((that [v:comes] from the past)).', ko: '⑤ 이와 대조적으로, 오페라는 전통을 고수하며 과거에서 온 언어를 사용한다.' }],
      opts: ['', '', '', '', ''], answer: 1,
      vocab: [['confuse', '혼동하다'], ['genre', '장르, 형식, 양식'], ['convey', '전달하다'], ['essential', '본질적인'], ['including', '~을 포함하여'], ['phantom', '유령'], ['tend to-v', 'v하는 경향이 있다'], ['in contrast', '그와 대조적으로'], ['stick to A', 'A를 고수하다, 계속하다'], ['come from', '~에서 오다, 비롯되다']] },

    { type: 'page', sec: ['', "7번 해설"],
      blocks: [{ expl: [{"no": 7, "ans": "②", "t": ["뮤지컬과 오페라의 차이점을 설명하는 글이다.", "②는 역사상 가장 인기 있는 뮤지컬 목록이 존재한다는 내용이므로 이 글의 전반적인 흐름과 무관하다.", "①, ③, ④, ⑤ 모두 뮤지컬과 오페라의 차이점에 대해 설명한다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.61'], no: 8, q: '&lt;The Road&gt;에 관한 다음 글의 내용과 일치하지 <u>않는</u> 것은?',
      passage: [
        { en: 'Jack London [v:was] one ((of the most popular authors in America)) / when he [v:published] his memoir (([pt:entitled] <em>The Road</em>)) in 1907.', ko: '잭 런던은 1907년에 〈길〉이라는 제목의 회고록을 출간했을 때 미국에서 가장 인기 있는 작가 중 한 명이었다.' },
        { en: 'An account ((of London’s wild journey across America / by boat and train and on foot)), / the memoir also [v:reflects] the author’s concerns with social classes and divisions.', ko: '미국 전체를 배와 열차, 도보로 무모하게 여행한 기록인 그 회고록은 또한 사회 계층과 분열에 대한 작가의 관심도 반영한다.' },
        { en: '<em>The Road</em> [v:is praised] by historians and scholars / for its discussion ((of American culture and history)).', ko: '〈길〉은 미국 문화와 역사에 관해 논한 것으로 역사가와 학자들의 칭송을 받는다.' },
        { en: 'It [v:has] a lot [ti:to say] / about America’s love ((of cars, road travel, and stories about the road)).', ko: '그 회고록은 미국인들의 자동차 사랑, 도로 여행, 그리고 길에 관한 이야기에 대해 많은 것을 말해주고 있다.' },
        { en: 'For several generations ((of younger readers)), / it [v:has been] a major inspiration / for [ger:hitting] the road / [ti:to see] the world up close, / instead of from a first-class seat.', ko: '이 작품은 여러 세대의 젊은 독자들에게, 세계를 일등석이 아니라 바로 가까이에서 보기 위해 여행길에 오르는 데 커다란 영감이 되어왔다.' }],
      fn: '*memoir 회고록',
      opts: ['인기 작가였던 Jack London의 여행기이다.', '작품 속에 작가의 사회의식이 반영되었다.', '미국 문화사에 관해 남겨 칭송을 받았다.', '자동차에 대한 미국인들의 애정을 보여준다.', '최고급 여행 코스를 안내해주고 있다.'], answer: 4, optsCol: true,
      vocab: [['author', '작가, 저자'], ['publish', '출간하다; 출판[발행]하다'], ['entitle', '제목을 붙이다'], ['account', '기록, 이야기; 계좌'], ['journey', '여행'], ['on foot', '도보로, 걸어서'], ['reflect', '반영하다[나타내다]; 비추다'], ['concern', '관심; 걱정[우려]'], ['social class', '사회 계층'], ['division', '분열; 분할'], ['praise', '칭송[칭찬]하다; 칭찬'], ['historian', '역사가'], ['scholar', '학자'], ['discussion', '논한 것; 논의, 상의'], ['generation', '세대'], ['major', '큰; 주요한, 중대한'], ['inspiration', '영감'], ['hit the road', '여행길에 오르다; (먼) 길을 나서다'], ['up close', '바로 가까이에(서)'], ['first-class seat', '일등석']] },

    { type: 'page', sec: ['', "8번 해설"],
      blocks: [{ expl: [{"no": 8, "ans": "⑤", "t": ["일등석이 아니라 바로 가까이에서 세계를 보기 위해 여행길에 오르는 데 큰 영감이 되어왔다고 했으므로 일치하지 않는 것은 ⑤이다."]}] }] },

    { type: 'summary', run: ['Chapter Review', '정답'], title: '{u:정답}',
      items: ['1 ② Likewise　2 ① However　3 ③ In contrast　4 ① For example',
              '5 ③　6 ④ (C) - (A) - (B)　7 ②　8 ⑤'] }
  ]
};
