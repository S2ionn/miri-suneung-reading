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
        { en: 'Saint-Exupéry’s <em>The Little Prince</em> [v:is] widely [v:read] as a children’s book, / but it also [v:provides] pleasure to adult readers.', ko: '생텍쥐페리의 『어린 왕자』는 어린이 책으로 널리 읽히지만, 어른 독자들에게도 즐거움을 준다.' },
        { en: '__________, / <em>Alice’s Adventures in Wonderland</em> [v:is] a great story for all ages.', ko: '마찬가지로, 『이상한 나라의 앨리스』도 모든 연령대에게 훌륭한 이야기이다.' }],
      opts: ['For example', 'Likewise', 'As a result'], answer: 1,
      vocab: [['widely', '널리, 폭넓게'], ['provide', '주다, 제공하다'], ['adult', '성인, 어른'], ['likewise', '마찬가지로']] },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 2,
      passage: [
        { en: 'No one [v:is born] [ti:to play] games for their whole life / because games [v:are meant] [ti:to help] people be relaxed and unstressed.', ko: '게임은 사람들이 긴장을 풀고 스트레스를 풀도록 돕기 위한 것이기 때문에, 평생 게임만 하려고 태어난 사람은 없다.' },
        { en: '__________, / people (([pt:addicted] to games)) usually [v:spend] most of their time on [ger:playing] games, / and they even [v:become] more stressed / by [ger:playing] games.', ko: '하지만, 게임에 중독된 사람들은 대개 대부분의 시간을 게임하는 데 쓰고, 게임을 하면서 오히려 스트레스를 더 받게 된다.' }],
      opts: ['However', 'For example', 'Similarly'], answer: 0,
      vocab: [['be born', '태어나다'], ['be meant to-v', 'v하기로 되어 있다'], ['unstressed', '스트레스가 풀린'], ['addicted', '중독된'], ['spend time on v-ing', 'v하는 데 시간을 쓰다']] },

    { type: 'page', sec: ['', "1~2번 해설"],
      blocks: [{ expl: [{"no": 1, "ans": "② Likewise", "t": ["빈칸 앞은 『어린 왕자』가 어린이 책으로 널리 읽히지만 <span class=\"en\">it also provides pleasure to adult readers</span>, 즉 어른 독자에게도 즐거움을 준다는 내용이다.", "빈칸 뒤는 『이상한 나라의 앨리스』도 모든 연령대에게 훌륭한 이야기라는 내용이다. 두 책이 아이와 어른 모두 즐길 수 있다는 같은 점을 말하므로 비교의 연결어 Likewise(마찬가지로)가 알맞다.", "① For example은 앞의 일반적인 내용에 구체적인 예를 들 때 쓰는데, 앞 문장은 『어린 왕자』 한 권에 대한 말이라 『앨리스』가 그 예가 될 수 없다. ③ As a result는 결과를 이을 때 쓴다."]}, {"no": 2, "ans": "① However", "t": ["빈칸 앞은 게임이 <span class=\"en\">meant to help people be relaxed and unstressed</span>, 즉 사람들이 긴장을 풀고 스트레스를 풀도록 돕기 위한 것이라는 내용이다.", "빈칸 뒤는 게임에 중독된 사람들이 대부분의 시간을 게임에 쓰고 오히려 스트레스를 더 받는다는 내용이다. 게임의 원래 목적과 반대되는 결과이므로 However(하지만)가 알맞다.", "② For example은 빈칸 뒤가 앞 내용의 예일 때, ③ Similarly는 앞과 같은 내용이 이어질 때 쓴다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 3,
      passage: [
        { en: 'If you [v:are] on a diet, / you [v:need] [ti:to be staying] away from cold food and drinks.', ko: '다이어트를 하고 있다면, 차가운 음식과 음료를 멀리해야 한다.' },
        { en: 'This [v:includes] sodas, cold shakes, etc.', ko: '여기에는 탄산음료, 차가운 셰이크 등이 포함된다.' },
        { en: '__________, / warm or hot water [v:helps] manage obesity.', ko: '그에 반해, 따뜻하거나 뜨거운 물은 비만을 관리하는 데 도움이 된다.' },
        { en: 'Regular intake ((of hot water)) [v:works] [ti:to reduce] fat in our body.', ko: '뜨거운 물을 규칙적으로 마시면 몸속 지방을 줄이는 효과가 있다.' }],
      fn: '*intake 섭취',
      opts: ['For instance', 'Therefore', 'In contrast'], answer: 2,
      vocab: [['be on a diet', '다이어트를 하다'], ['stay away from', '~을 멀리하다'], ['include', '포함하다'], ['etc.', '~등등'], ['obesity', '비만'], ['fat', '지방']] },

    { type: 'book', run: ['Chapter Review', 'p.59'], group: '<b>[1-4]</b> 다음 각 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', no: 4,
      passage: [
        { en: 'Research [v:has shown] / that in the wild, / there [v:is] some evidence / that animals [v:are affected] by the Moon.', ko: '연구에 따르면 야생에서 동물들이 달의 영향을 받는다는 증거가 있다.' },
        { en: '__________, / a species ((of coral)) [v:has] a light-sensitive gene / that [v:becomes] more active during full moons.', ko: '예를 들어, 산호의 한 종은 보름달이 뜰 때 더 활발해지는 빛에 민감한 유전자를 가지고 있다.' }],
      fn: '*coral 산호',
      opts: ['For example', 'On the contrary', 'In other words'], answer: 0,
      vocab: [['evidence', '증거, 흔적'], ['affect', '영향을 미치다'], ['-sensitive', '~에 민감한'], ['gene', '유전자'], ['full moon', '보름달']] },

    { type: 'page', sec: ['', "3~4번 해설"],
      blocks: [{ expl: [{"no": 3, "ans": "③ In contrast", "t": ["빈칸 앞은 다이어트 중에는 탄산음료, 차가운 셰이크 같은 차가운 음식과 음료를 멀리해야 한다는 내용이다.", "빈칸 뒤 <span class=\"en\">warm or hot water helps manage obesity</span>는 따뜻하거나 뜨거운 물이 비만 관리에 도움이 된다는 내용이다. 차가운 것과 따뜻한 것을 맞세우므로 In contrast(그에 반해)가 알맞다.", "① For instance는 예를 들 때 쓰는데, 차가운 음식의 예는 앞 문장 This includes sodas, cold shakes에 이미 나왔다. ② Therefore는 앞 내용의 결과를 이을 때 쓴다."]}, {"no": 4, "ans": "① For example", "t": ["빈칸 앞은 야생에서 <span class=\"en\">animals are affected by the Moon</span>, 즉 동물이 달의 영향을 받는다는 증거가 있다는 일반적인 내용이다.", "빈칸 뒤는 산호의 한 종이 보름달이 뜰 때 더 활발해지는 유전자를 가지고 있다는 구체적인 사례이므로 For example(예를 들어)이 알맞다.", "② On the contrary는 앞과 반대되는 내용을, ③ In other words는 앞 내용을 바꾸어 다시 말할 때 쓴다. 빈칸 뒤는 같은 말을 바꾼 것이 아니라 새로운 사례이다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.60'], no: 5, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?',
      box: { en: 'On the other hand, / primary insomnia [v:is] more complex / because it [v:isn’t caused] by drugs or pain.', ko: '반면에, 1차성 불면증은 약물이나 통증 때문에 생기는 것이 아니어서 더 복잡하다.' },
      passage: [
        { en: 'It [v:seems] like [ger:sleeping] [v:should be] easy — / it[v:’s] just [ger:doing] nothing, after all.', ko: '잠자는 것은 쉬워야 할 것 같다. 어쨌든 그저 아무것도 하지 않는 것이니까.' },
        { en: 'However, / for people (([pt:suffering] from insomnia)), / [ger:getting] precious sleep [v:can feel] impossible.', ko: '그러나 불면증을 앓는 사람들에게는 소중한 잠을 자는 것이 불가능하게 느껴질 수 있다.' },
        { en: 'There [v:are] two kinds: / primary insomnia and secondary insomnia. ( ① )', ko: '두 종류가 있는데, 1차성 불면증과 2차성 불면증이다. ( ① )' },
        { en: 'Secondary insomnia [v:is caused] by outside factors / such as pain, breathing problems, drugs, or travel to a different time zone. ( ② )', ko: '2차성 불면증은 통증, 호흡 문제, 약물, 다른 표준 시간대로의 여행 같은 외부 요인 때문에 생긴다. ( ② )' },
        { en: 'It [v:isn’t] hard [ti:to treat] / once the cause [v:is identified]. ( ③ )', ko: '그것은 원인이 확인되기만 하면 치료하기 어렵지 않다. ( ③ )' },
        { en: 'It [v:is] harder [ti:to cure] / as there[v:’s] no immediate cause [ti:to remove]. ( ④ )', ko: '그것은 제거할 직접적인 원인이 없어서 치료하기가 더 어렵다. ( ④ )' },
        { en: 'Insomnia [v:is] a very serious problem. ( ⑤ )', ko: '불면증은 매우 심각한 문제이다. ( ⑤ )' },
        { en: 'When you [v:wake up] in the morning / after a good sleep, / [v:remember] [ti:to be] grateful for it.', ko: '잠을 잘 자고 아침에 일어나면, 그것에 감사하는 것을 잊지 마라.' }],
      fn: '*insomnia 불면증',
      opts: ['', '', '', '', ''], answer: 2,
      vocab: [['primary', '제1의'], ['complex', '복잡한'], ['precious', '소중한'], ['secondary', '제2의'], ['time zone', '표준 시간대'], ['identify', '확인하다'], ['cure', '치료하다'], ['immediate', '직접적인'], ['grateful', '감사하는']] },

    { type: 'page', sec: ['', "5번 해설"],
      blocks: [{ expl: [{"no": 5, "ans": "③", "t": ["주어진 문장 <span class=\"en\">On the other hand, primary insomnia is more complex because it isn’t caused by drugs or pain.</span>은 On the other hand로 시작해 1차성 불면증을 앞에 나온 다른 불면증과 대조한다. 따라서 2차성 불면증 설명이 끝난 뒤에 와야 한다.", "② 뒤 <span class=\"en\">It isn’t hard to treat once the cause is identified.</span>의 It은 외부 요인으로 생기는 2차성 불면증이다. 원인을 찾으면 치료가 어렵지 않다는 2차성 불면증의 설명이 여기까지 이어진다.", "③ 뒤 <span class=\"en\">It is harder to cure as there’s no immediate cause to remove.</span>의 It은 1차성 불면증이다. 주어진 문장의 more complex, isn’t caused by drugs or pain이 harder to cure, no immediate cause와 이어진다.", "주어진 문장이 ③에 들어가야 뒤 문장의 It이 1차성 불면증을 가리킨다. ②에 넣으면 It isn’t hard to treat이 1차성 불면증 이야기가 되어 ‘더 복잡하다’는 내용과 어긋난다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.60'], no: 6, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?',
      box: { en: 'Global warming and limits ((to the world’s natural resources)) [v:are] the dangers ((we [v:face] from our environment)). / Many people [v:fear] / that our planet [v:is becoming] increasingly hard [ti:to live] on. / This [v:is pushing] many people [ti:to go] green.', ko: '지구 온난화와 세계 천연자원의 한계는 우리가 환경으로부터 직면하는 위험이다. 많은 사람들은 우리 행성이 점점 더 살기 힘들어지고 있다고 두려워한다. 이것은 많은 사람들이 친환경적이 되도록 밀어붙이고 있다.' },
      passage: [
        { en: '(A) Another way [v:is] [ti:to be] careful with electricity and water. / Always [v:make] sure [ti:to turn out] the lights / when you [v:aren’t using] them / and [ti:to turn] the water off / while [ger:brushing] your teeth.', ko: '(A) 또 다른 방법은 전기와 물을 조심해서 쓰는 것이다. 쓰지 않을 때는 반드시 불을 끄고, 이를 닦는 동안에는 물을 잠가라.' },
        { en: '(B) As you [v:can see], / [ger:going] green [v:is] helpful both to the environment and to your own personal finances! / It[v:’s] a win-win situation!', ko: '(B) 보다시피, 친환경적이 되는 것은 환경과 개인 재정 모두에 도움이 된다! 모두에게 유리한 상황이다!', p: true },
        { en: '(C) There [v:are] many ways ((you [v:can go] green)). / For example, / [ger:walking] or [ger:bicycling] to work [v:reduces] the pollution from automobiles. / It also [v:saves] you money on gas.', ko: '(C) 친환경적이 될 수 있는 방법은 많다. 예를 들어, 걷거나 자전거를 타고 출근하면 자동차로 인한 공해가 줄어든다. 그것은 또한 기름값도 아껴 준다.', p: true }],
      opts: ['(A) - (B) - (C)', '(A) - (C) - (B)', '(B) - (C) - (A)', '(C) - (A) - (B)', '(C) - (B) - (A)'], answer: 3,
      vocab: [['natural resource', '천연자원'], ['face', '직면하다'], ['increasingly', '점점 더'], ['go green', '친환경적이 되다'], ['turn out', '끄다'], ['finance', '재정'], ['win-win', '모두에게 유리한'], ['pollution', '공해, 오염'], ['automobile', '자동차']] },

    { type: 'page', sec: ['', "6번 해설"],
      blocks: [{ expl: [{"no": 6, "ans": "④ (C) - (A) - (B)", "t": ["주어진 글은 지구 온난화와 자원의 한계 때문에 많은 사람들이 친환경적이 되려 한다(go green)는 내용이다.", "(C) <span class=\"en\">There are many ways you can go green.</span> 친환경적이 되는 방법이 많다고 하며, For example로 걷거나 자전거를 타는 첫 번째 방법을 든다. 방법 소개가 시작되므로 주어진 글 바로 다음에 온다.", "(A) <span class=\"en\">Another way</span>(또 다른 방법)는 전기와 물을 아끼는 것이다. 앞에 첫 번째 방법이 나와야 하므로 (C) 다음에 온다.", "(B) <span class=\"en\">As you can see</span>로 앞의 내용을 정리한다. 공해를 줄이는 것은 환경에, 기름값을 아끼는 것은 개인 재정에 도움이 된다는 결론이므로 마지막에 온다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.61'], no: 7, q: '다음 글에서 전체 흐름과 관계 없는 문장은?',
      passage: [
        { en: 'Musicals [v:are] easily [v:confused] with opera.', ko: '뮤지컬은 오페라와 쉽게 혼동된다.' },
        { en: 'However, / though these two genres both [v:use] song [ti:to convey] a story, / there [v:are] some essential differences between them.', ko: '그러나 이 두 장르는 둘 다 이야기를 전달하기 위해 노래를 사용하지만, 둘 사이에는 몇 가지 본질적인 차이가 있다.' },
        { en: '① In an opera, / everything [v:is sung], / while in a musical / there [v:are] usually parts with speaking.', ko: '① 오페라에서는 모든 것을 노래로 부르는 반면, 뮤지컬에는 보통 말로 하는 부분이 있다.' },
        { en: '② There [v:is] a famous list ((of the 94 most popular Broadway musicals in history)), / [pt:including] <em>The Phantom of the Opera</em>, <em>Cats</em>, and <em>Chicago</em>.', ko: '② 역사상 가장 인기 있는 브로드웨이 뮤지컬 94편의 유명한 목록이 있는데, 거기에는 『오페라의 유령』, 『캣츠』, 『시카고』가 포함되어 있다.' },
        { en: '③ Musicals [v:use] dance / and [v:tend] [ti:to be] less serious than operas.', ko: '③ 뮤지컬은 춤을 사용하고 오페라보다 덜 진지한 경향이 있다.' },
        { en: '④ Also, / musicals [v:tend] [ti:to use] popular styles of music and everyday language.', ko: '④ 또한, 뮤지컬은 대중적인 스타일의 음악과 일상 언어를 사용하는 경향이 있다.' },
        { en: '⑤ In contrast, / operas [v:stick] to tradition, / with language ((that [v:comes] from the past)).', ko: '⑤ 그와 대조적으로, 오페라는 과거에서 온 언어로 전통을 고수한다.' }],
      opts: ['', '', '', '', ''], answer: 1,
      vocab: [['confuse', '혼동하다'], ['genre', '장르'], ['convey', '전달하다'], ['essential', '본질적인'], ['including', '~을 포함하여'], ['phantom', '유령'], ['tend to-v', 'v하는 경향이 있다'], ['stick to A', 'A를 고수하다']] },

    { type: 'page', sec: ['', "7번 해설"],
      blocks: [{ expl: [{"no": 7, "ans": "②", "t": ["글은 <span class=\"en\">there are some essential differences between them</span>, 즉 뮤지컬과 오페라의 본질적인 차이를 말한다.", "① 오페라는 모두 노래, 뮤지컬은 말하는 부분이 있다. ③ 뮤지컬은 춤을 쓰고 덜 진지하다. ④ 뮤지컬은 대중적인 음악과 일상 언어를 쓴다. ⑤ In contrast, 오페라는 과거의 언어로 전통을 고수한다. 모두 두 장르의 차이이다.", "② 역사상 가장 인기 있는 브로드웨이 뮤지컬 94편의 목록은 두 장르의 차이와 관계없으므로 흐름에서 벗어난다."]}] }] },

    { type: 'book', run: ['Chapter Review', 'p.61'], no: 8, q: '&lt;The Road&gt;에 관한 다음 글의 내용과 일치하지 <u>않는</u> 것은?',
      passage: [
        { en: 'Jack London [v:was] one ((of the most popular authors in America)) / when he [v:published] his memoir (([pt:entitled] <em>The Road</em>)) in 1907.', ko: 'Jack London은 1907년에 『The Road』라는 제목의 회고록을 출간했을 때 미국에서 가장 인기 있는 작가 중 한 명이었다.' },
        { en: 'An account ((of London’s wild journey across America / by boat and train and on foot)), / the memoir also [v:reflects] the author’s concerns with social classes and divisions.', ko: '배와 기차와 도보로 미국을 가로지른 London의 거친 여행의 기록인 이 회고록은 사회 계층과 분열에 대한 작가의 관심도 반영한다.' },
        { en: '<em>The Road</em> [v:is praised] by historians and scholars / for its discussion ((of American culture and history)).', ko: '『The Road』는 미국 문화와 역사를 논한 것으로 역사가와 학자들에게 칭송받는다.' },
        { en: 'It [v:has] a lot [ti:to say] / about America’s love ((of cars, road travel, and stories about the road)).', ko: '그것은 자동차, 길 여행, 길에 관한 이야기에 대한 미국인의 사랑에 대해 할 말이 많다.' },
        { en: 'For several generations ((of younger readers)), / it [v:has been] a major inspiration / for [ger:hitting] the road / [ti:to see] the world up close, / instead of from a first-class seat.', ko: '여러 세대의 젊은 독자들에게 그것은 일등석에서가 아니라 바로 가까이에서 세상을 보려고 여행길에 오르게 하는 큰 영감이 되어 왔다.' }],
      fn: '*memoir 회고록',
      opts: ['인기 작가였던 Jack London의 여행기이다.', '작품 속에 작가의 사회의식이 반영되었다.', '미국 문화사에 관해 남겨 칭송을 받았다.', '자동차에 대한 미국인들의 애정을 보여준다.', '최고급 여행 코스를 안내해주고 있다.'], answer: 4, optsCol: true,
      vocab: [['publish', '출간하다'], ['entitle', '제목을 붙이다'], ['account', '기록, 이야기'], ['reflect', '반영하다'], ['concern', '관심'], ['praise', '칭송하다'], ['scholar', '학자'], ['inspiration', '영감'], ['hit the road', '여행길에 오르다']] },

    { type: 'page', sec: ['', "8번 해설"],
      blocks: [{ expl: [{"no": 8, "ans": "⑤", "t": ["마지막 문장은 『The Road』가 젊은 독자들이 <span class=\"en\">instead of from a first-class seat</span>, 즉 일등석이 아니라 가까이에서 세상을 보려고 길을 나서게 한 영감이 되었다고 말한다. 최고급 여행 코스를 안내하는 책이 아니다.", "① <span class=\"en\">one of the most popular authors</span>, <span class=\"en\">An account of London’s wild journey</span> ② <span class=\"en\">reflects the author’s concerns with social classes and divisions</span> ③ <span class=\"en\">praised by historians and scholars for its discussion of American culture and history</span> ④ <span class=\"en\">America’s love of cars</span>에서 확인할 수 있다."]}] }] },

    { type: 'summary', run: ['Chapter Review', '정답'], title: '{u:정답}',
      items: ['1 ② Likewise　2 ① However　3 ③ In contrast　4 ① For example',
              '5 ③　6 ④ (C) - (A) - (B)　7 ②　8 ⑤'] }
  ]
};
