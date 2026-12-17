/* 미리 수능 영어 기초 독해 · Chapter 3 유형 02 주제 (p.68~71)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (주제문), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  taste: [['challenge', '도전, 어려움'], ['strength', '힘'], ['mastery', '통달, 숙달'], ['prosperity', '성공, 번영'], ['equipment', '장비'], ['<i>cf.</i> well-equipped', '준비가 잘 된'], ['face', '마주하다, 직면하다; 얼굴'], ['hardship', '고난'], ['preparation', '준비'], ['mindset', '마음가짐, 사고방식'], ['strategy', '전략'], ['struggle', '맞서 싸우다, 투쟁하다'], ['path', '길'], ['least', '가장 적은'], ['resistance', '저항'], ['[선택지]', ''], ['characteristic', '특징'], ['overcome', '극복하다'], ['competence', '능력, 능숙함; 권한'], ['endure', '견디다, 참다'], ['confront', '(문제 등에) 맞서다']],
  p1: [['author', '작가, 저자'], ['examine', '검토하다'], ['whether', '~인지'], ['appropriate', '적절한'], ['comfort', '위안[위로]하다'], ['inspire', '영감을 주다'], ['entertain', '즐겁게 하다'], ['fully', '완전히, 충분히'], ['benefit', '유익하다; 득을 보다'], ['disappointed', '낙담한, 실망한'], ['unhappiness', '불행'], ['conclusion', '결론'], ['confused', '혼란스러워 하는'], ['upset', '마음이 상한, 속상한'], ['leave', '남기다; 떠나다'], ['confidence', '확신; 자신(감)'], ['successfully', '성공적으로'], ['[선택지]', ''], ['literature', '문학']],
  p2: [['negative', '부정적인'], ['every once in a while', '간혹, 가끔'], ['get rid of', '제거하다'], ['content', '내용물'], ['anger', '분노, 화'], ['frustration', '좌절감, 불만'], ['regret', '후회; 후회하다'], ['stuff', '(꼭꼭) 담다, 채우다'], ['allow', '허용하다, 허락하다'], ['willingness', '기꺼이 하는 마음'], ['keep A from v-ing', 'A가 v하는 것을 억제하다'], ['[선택지]', ''], ['warn', '경고하다'], ['deal with', '다루다, 처리하다'], ['eliminate', '없애다, 제거하다'], ['burden', '부담, 짐'], ['anxiety', '불안'], ['necessity', '필요(성)'], ['emotion', '감정']],
  p3: [['seaside', '바닷가, 해변'], ['sink', '파묻다, 박다'], ['smooth', '부드러운'], ['crash', '부딪치다'], ['shore', '해안'], ['beneath', '아래에'], ['once', '한때, 한 번'], ['sharp', '날카로운, 뾰족한'], ['shell', '조개껍데기'], ['tide', '조수, 밀물과 썰물'], ['back and forth', '왔다 갔다'], ['grind', '(잘게) 부수다, 갈다'], ['material', '물질'], ['bit', '작은 조각'], ['sandy', '모래로 뒤덮인'], ['rough', '거친, (표면이) 고르지 않은'], ['grain', '알갱이'], ['[선택지]', ''], ['safety', '안전']],
  p4: [['brand-new', '새로운'], ['amusement park', '놀이공원'], ['sled', '썰매를 타다'], ['snowball fight', '눈싸움'], ['indoors', '실내로, 실내에서'], ['mostly', '특히, 주로'], ['heating bill', '난방비'],
       ['sidewalks', '길가, 인도'], ['[선택지]', ''], ['advantage', '이점'], ['mixed', '엇갈리는']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;

const UNIT = {
  id: 'type2',
  look: 'v2 bookpage',
  title: 'Chapter 3 유형 02 주제',
  slides: [
    { type: 'cover', chapter: 'Chapter 3 · 큰 그림 파악하기', title: ['유형 02', '{t:주제}'],
      book: '미리 수능 영어 기초 독해 · p.68~71' },

    /* p.68 */
    { type: 'page', sec: ['02', '주제'],
      blocks: [
        { list: ['유형 01과 마찬가지로 Chapter 1에서 공부한 <b>글의 주제 찾기</b>가 적용되는 유형이에요.', '글에서 핵심적으로 다루고 있는 내용이 무엇인지 찾는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글의 주제로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '주제 유형도 앞에서 배운 주장·요지 유형과 크게 다르지 않아.'],
          ['g', '그럼 일단 글의 소재를 찾고, 주제문을 파악한 다음 이것을 잘 표현한 선택지를 고르면 되는 건가요?', 1],
          ['t', '응, 이 유형의 주제문은 주장·요지 유형에서 봤던 <b>주장을 나타내는 표현</b>뿐만 아니라, <b>앞의 내용을 반박</b>하거나 <b>글의 내용을 종합해서 결론</b>을 내리거나, <b>질문에 대한 답변</b>을 하는 등 다양한 형태일 수 있어.', 1]] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['b', '그러면 앞에서 배운 반박하는 문장에서 볼 수 있는 접속사(p.26~27)와, 결론을 내릴 때 쓰는 접속사(p.28) 부분을 더 유의해서 보면 되겠네요!'],
          ['t', '그렇지!<br><b>주제문이 없을 때는 글의 내용을 종합해서 주제를 찾아내야 한다</b>는 것도 명심해야 해.']] }] },

    { type: 'page',
      blocks: [
        { check: '‘주제문을 찾는 단서’(p.25~29)의 내용을 참고하여 아래 표현을 정리하시오.' },
        { ans: `<b>1</b>　반박하는 문장에서 볼 수 있는 접속사 : ${A('but, however, on the other hand, nevertheless, while, although, even though')}` },
        { ans: `<b>2</b>　결론을 내릴 때 쓰는 접속사 : ${A('therefore, so, as a result, consequently, thus, hence, ultimately')}` }] },

    /* p.69 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'We often try to make cuts in our challenges and take the easy route. When taking the quick exit, we fail to acquire the strength to compete. We often take the easy route to improve our skills. Many of us never really work to achieve mastery in the key areas of life. These skills are key tools that can be useful to our career, health, and prosperity. Highly successful athletes don’t win because of better equipment; they win by facing hardship to gain strength and skill. They win through preparation. It’s the mental preparation, winning mindset, strategy, and skill that set them apart. {mark:Strength comes from struggle, not from taking the path of least resistance.} Hardship is not just a lesson for the next time in front of us. Hardship will be the greatest teacher we will ever have in life.' }], src: '모의', plain: true },
        { opts: ['characteristics of well-equipped athletes', 'difficulties in overcoming life’s sudden challenges', 'relationship between personal habit and competence', 'risks of enduring hardship without any preparation', 'importance of confronting hardship in one’s life'], answer: 4, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '우리는 종종 우리의 도전을 그만두고, 쉬운 길을 택하려고 한다. 쉬운 길을 택하면 경쟁할 수 있는 힘을 얻지 못한다. 우리는 종종 실력을 향상하려고 쉬운 길을 택한다. 우리 중 다수는 인생의 핵심이 되는 영역에서 통달하기 위한 노력을 하지 않는다. 이러한 기술은 우리의 경력, 건강, 성공에 도움이 될 수 있는 핵심 도구이다.' },
        { ko: '크게 성공한 운동선수들은 더 좋은 장비 때문에 승리하는 것이 아니다. 그들은 힘과 실력을 얻기 위해 고난에 맞섬으로써 승리한다. 그들은 준비를 통해 승리한다. 그들을 돋보이게 하는 것은 바로 정신적 준비, 승리하는 마음가짐, 전략, 그리고 기술이다.' },
        { ko: '힘은 저항이 가장 적은 길을 택하는 것이 아닌 맞서 싸우는 데서 나온다. 고난이 단지 우리 앞에 놓인 다음을 위한 교훈만은 아니다. 고난은 우리 인생에서 만나는 가장 위대한 스승이 될 것이다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '⑤', t: [
          '고난과 어려움을 마주함으로써 삶에 유용한 힘과 기술을 얻게 될 수 있는 것이 글의 핵심 내용이다.',
          '따라서 정답은 ⑤이다.',
          '① athletes는 주제를 뒷받침하는 예시이므로 오답이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>도입</b> 사람들은 어려움을 회피하고 쉬운 길을 선택하려는 경향이 있음<br><b>글의 소재</b> challenges(struggle, hardships), strength<br><b>예</b> 운동선수의 사례 제시<br><b>주제문</b> 힘은 저항이 가장 적은 길을 선택하는 것이 아닌 맞서 싸우는 데서 나온다.<br><b>끝</b> 주제를 강조하며 마무리' }] },

    /* p.70 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'Children believe stories they hear and read are real. {mark:Therefore, authors must carefully examine whether a sad ending is truly appropriate.} Good children’s stories may teach, comfort, inspire, or entertain us. However, the reader would not fully benefit if he or she feels disappointed after finishing the story. To a child, unhappiness creates a problem. It is as if the story failed to reach a conclusion: The child may be confused or even upset because of a sad story. {mark:A children’s story should leave children with confidence that the characters will continue successfully in their lives after the story finishes.}' }], plain: true },
        { opts: ['the difficulties of writing children’s books', 'appropriate topics for children’s literature', 'the lessons to be learned from children’s stories', 'how children understand the characters in books', 'why children’s stories should have happy endings'], answer: 4, col: true }],
      side: [{ h: 'Q1', title: '이 글의 주제문은 두 문장이다. 각 문장의 처음 두 단어를 쓰시오.', t: A('Therefore, authors<br>A children’s') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Children [v:believe] / stories ((they [v:hear] and [v:read])) [v:are] real.', ko: '아이들은 자기가 듣고 읽는 이야기가 실제라고 믿는다.' },
        { en: 'Therefore, / authors [v:must] carefully [v:examine] / whether a sad ending [v:is] truly appropriate.', ko: '그러므로 작가는 슬픈 결말이 정말로 적절한지 신중하게 검토해야 한다.' },
        { en: 'Good children’s stories [v:may teach], [v:comfort], [v:inspire], or [v:entertain] us.', ko: '훌륭한 동화는 우리에게 가르침과 위안, 영감과 즐거움을 준다.' },
        { en: 'However, / the reader [v:would not] fully [v:benefit] / if he or she [v:feels] disappointed after [ger:finishing] the story.', ko: '그런데, 만약 독자가 이야기를 다 읽은 뒤 낙담한다면 그들에게 완전히 유익한 것은 아니다.' },
        { en: 'To a child, / unhappiness [v:creates] a problem. / It [v:is] as if the story [v:failed] [ti:to reach] a conclusion: / The child [v:may be] confused or even upset / because of a sad story.', ko: '아이에게 있어, 불행은 문제를 일으킨다. 그것은 그 이야기가 결론에 이르지 못한 것과 마찬가지다. 아이는 슬픈 이야기 때문에 혼란스러워 하거나 심지어 마음이 상할 수도 있다.' },
        { en: 'A children’s story [v:should leave] children with confidence / that the characters [v:will continue] successfully in their lives / after the story [v:finishes].', ko: '동화는 그 이야기가 끝난 뒤에도 등장인물들이 계속해서 성공적으로 살 것이라는 확신을 아이들에게 남겨야 한다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤ why children’s stories should have happy endings', t: [
        '두 번째와 마지막 문장이 주제문으로, 아이들은 자신들이 듣고 읽는 이야기가 실제라고 생각하기 때문에 작가는 슬픈 결말을 낼 때 신중해야 한다고 주장하고 있다.',
        '슬픈 결말은 아이들을 낙담시키고 문제를 일으킬 수 있다는 내용이 이를 뒷받침하고 있다.',
        '따라서 글의 주제로 가장 적절한 것은 ⑤이다.',
        '① 동화의 결말에 관한 글이지, 집필의 어려움을 말하고 있지는 않으므로 오답이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'I sometimes think of my negative thoughts as being inside a backpack that I wear everywhere I go. Every once in a while, one of them comes out to visit me. What I’ve discovered is that there is no way to get rid of the contents of that backpack. {mark:However, I have learned to relate to the things that are inside very differently.} I used to try to keep the fear, anger, frustration, and regret stuffed in the bag. Now, I allow it to come out whenever it wants to. In fact, I sometimes choose to open the pack myself. {mark:What’s really interesting is that the willingness to “let the thoughts out” is the very thing that keeps them from wanting to come out.}' }], plain: true },
        { opts: ['what fear is warning us about', 'how to deal with negative feelings', 'ways to eliminate negative thoughts', 'the burden of carrying anxiety and regret', 'the necessity of sharing emotions with others'], answer: 1, col: true }],
      side: [{ h: 'Q2', title: '글의 소재를 찾아 동그라미 치시오. (2단어)', t: A('negative thoughts') }, { words: WORDS.p2 }],
      trans: [
        { en: 'I sometimes [v:think] of my negative thoughts / as [ger:being] inside a backpack ((that I [v:wear] everywhere I [v:go])).', ko: '때때로 나는 내가 가진 부정적 생각들이 내가 어디든 메고 다니는 백팩 속에 들어 있다는 생각을 한다.' },
        { en: 'Every once in a while, / one of them [v:comes out] [ti:to visit] me.', ko: '간혹 그것들 중 하나가 백팩에서 나와서 나를 찾는다.' },
        { en: 'What I[v:’ve discovered] [v:is] / that there [v:is] no way [ti:to get rid of] the contents ((of that backpack)).', ko: '내가 알게 된 것은, 그 백팩의 내용물을 제거할 방법이 전혀 없다는 점이다.' },
        { en: 'However, / I [v:have learned] [ti:to relate] to the things ((that [v:are] inside)) very differently.', ko: '그러나 나는 백팩 속에 있는 것들과 매우 다르게 이해하는 법을 배웠다.' },
        { en: 'I [v:used to try] [ti:to keep] the fear, anger, frustration, and regret [pt:stuffed] in the bag. / Now, / I [v:allow] it [ti:to come out] / whenever it [v:wants] to. / In fact, / I sometimes [v:choose] [ti:to open] the pack myself.', ko: '예전에 나는 두려움, 분노, 좌절감, 후회를 가방 속에 꼭꼭 담아 두려고 노력하곤 했다. 그런데 이제는 그것이 나오고 싶을 때 언제든 나오도록 허용한다. 사실, 가끔은 나 스스로 백팩을 열어보기로 선택하기도 한다.' },
        { en: 'What[v:’s] really interesting [v:is] / that the willingness [ti:to “let] the thoughts out” [v:is] the very thing ((that [v:keeps] them from [ger:wanting] [ti:to come out])).', ko: '정말로 흥미로운 점은, 기꺼이 ‘생각이 밖으로 나오게 허용’하겠다는 마음이야말로 생각이 밖으로 나오고 싶은 마음을 억제하는 바로 그것이란 사실이다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '② how to deal with negative feelings', t: [
        '이전에는 부정적인 감정들을 감추려고 했지만, 방법을 바꿔 편히 드러내려고 하자 오히려 부정적인 감정들을 드러내지 않을 수 있게 되었다는 내용이다.',
        '따라서 글의 주제로 가장 적절한 것은 ②이다.',
        '③ 글의 소재인 negative thoughts를 활용하여 만든 오답이다.'] }] }] },

    /* p.71 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'Have you ever visited the seaside? It feels great to sink your feet into the smooth sand, doesn’t it? Day and night, the ocean’s waves crash against the shore, and this has a slow but wonderful result. {mark:The smooth sand beneath your feet was once a collection of sharp rocks, bones, and shells.} The waves and the tide carried them back and forth, back and forth. Slowly the waves ground the large pieces of hard materials into smaller and smaller bits. The waves have worked for ages to make the long, lovely, sandy beaches. Someday, every big, rough rock will become a smooth and tiny grain of sand.' }], plain: true },
        { opts: ['various uses of sand', 'several types of seaside areas', 'safety tips for swimming in the sea', 'how the sand on the beach is made', 'the reason why waves come and go'], answer: 3, col: true }],
      side: [{ h: 'Q3', title: '글의 소재를 찾아 동그라미 치시오. (1단어)', t: A('sand') }, { words: WORDS.p3 }],
      trans: [
        { en: 'Have you ever [v:visited] the seaside? / It [v:feels] great [ti:to sink] your feet into the smooth sand, / [v:doesn’t] it?', ko: '바닷가를 찾아가 본 적이 있는가? 부드러운 모래에 발을 묻으면 정말 좋은 느낌이 든다, 그렇지 않은가?' },
        { en: 'Day and night, / the ocean’s waves [v:crash] against the shore, / and this [v:has] a slow but wonderful result.', ko: '대양의 파도는 밤낮으로 해안에 부딪치는데, 이것은 느리지만 멋진 결과를 만들어낸다.' },
        { en: 'The smooth sand ((beneath your feet)) [v:was] once a collection ((of sharp rocks, bones, and shells)).', ko: '발아래 있는 부드러운 모래도 한때 날카로운 바위와 뼈, 조개껍데기의 더미였다.' },
        { en: 'The waves and the tide [v:carried] them back and forth, back and forth. / Slowly the waves [v:ground] the large pieces ((of hard materials)) / into smaller and smaller bits.', ko: '파도와 조수가 그것들을 앞뒤로 왔다 갔다 몰고 다녔다. 파도는 서서히 단단한 물질의 커다란 조각을 점점 더 작은 조각으로 부수었다.' },
        { en: 'The waves [v:have worked] for ages / [ti:to make] the long, lovely, sandy beaches. / Someday, / every big, rough rock [v:will become] a smooth and tiny grain of sand.', ko: '파도는 오랜 세월 작용하여, 길고 멋진 모래로 뒤덮인 해변을 만들어 냈다. 언젠가 모든 커다랗고 거친 바위는 부드럽고 조그만 모래 알갱이가 될 것이다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④ how the sand on the beach is made', t: [
        '주제문이 따로 없는 글로, 글 전체의 내용을 종합해 주제를 찾아내야 한다.',
        '이 글은 바위나 뼈, 조개껍데기들이 파도에 의해 침식되어 해변의 모래가 되는 과정을 설명하고 있다.',
        '따라서 글의 주제로 가장 적절한 것은 ④이다.',
        '① 글의 소재인 sand를 활용한 오답이다.',
        '②, ③, ⑤ 모두 글에서 언급하지 않은 오답이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'Many people enjoy winter. {mark:Children, especially, love it when it snows.} For children, snow is like a brand-new amusement park to play in. They can spend hours building a snowman, sledding down hills, and having snowball fights. And they enjoy coming indoors to get warm by the fire after being out in the snow. {mark:But many other people, mostly adults, hate the snow.} When it snows, driving becomes dangerous and more accidents happen. Also, heating bills go up, and it’s hard work to clear the snow from roads and sidewalks.' }], plain: true },
        { opts: ['advantages of snow', 'why adults hate snow', 'snow activities for kids', 'safety rules in the snow', 'mixed emotions on snow'], answer: 4, col: true }],
      side: [{ h: 'Q4', title: '글의 내용을 다음과 같이 요약할 때, 빈칸에 적절한 말을 쓰시오.', t: `While most children like ${A('snow')}, many adults hate it.` }, { words: WORDS.p4 }],
      trans: [
        { en: 'Many people [v:enjoy] winter. / Children, especially, [v:love] it / when it [v:snows].', ko: '많은 사람들이 겨울을 좋아한다. 아이들은 특히 눈이 올 때 겨울을 좋아한다.' },
        { en: 'For children, / snow [v:is] like a brand-new amusement park [ti:to play] in.', ko: '아이들에게 눈은 그 안에서 놀 수 있는 새로운 놀이공원이나 마찬가지다.' },
        { en: 'They [v:can spend] hours / [ger:building] a snowman, [ger:sledding] down hills, and [ger:having] snowball fights.', ko: '아이들은 눈사람을 만들고, 눈썰매를 타고 언덕을 내려가고, 눈싸움을 하면서 몇 시간을 보낼 수 있다.' },
        { en: 'And they [v:enjoy] [ger:coming] indoors / [ti:to get] warm by the fire / after [ger:being] out in the snow.', ko: '그리고 아이들은 눈 속에서 놀다가 실내로 들어와 불 곁에서 몸을 녹이는 것도 좋아한다.' },
        { en: 'But many other people, mostly adults, [v:hate] the snow.', ko: '그러나 다른 많은 사람들, 특히 어른들은 눈을 싫어한다.' },
        { en: 'When it [v:snows], / driving [v:becomes] dangerous / and more accidents [v:happen]. / Also, / heating bills [v:go up], / and it[v:’s] hard work [ti:to clear] the snow from roads and sidewalks.', ko: '눈이 오면 운전이 위험해지고 더 많은 사고가 일어난다. 또한, 난방비가 올라가며, 도로와 길가의 눈을 치우는 것도 고된 일이다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '⑤ mixed emotions on snow', t: [
        '주제문이 따로 없는 글로, 전체 내용을 종합해 주제를 추론해야 한다.',
        '앞부분에는 아이들이 눈에 대해 좋은 감정을 가지는 이유가 나오지만, But 이하에서는 어른들이 눈을 좋아하지 않는 이유에 대해 말하고 있다.',
        '따라서 글의 주제로 가장 적절한 것은 ⑤이다.',
        '② 어른의 입장만 나타내고 있으므로 오답이다.',
        '④ 글에 언급되지 않은 사항이므로 오답이다.'] }] }] }
  ]
};
