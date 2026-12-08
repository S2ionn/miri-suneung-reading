/* 미리 수능 영어 기초 독해 · Chapter 3 유형 02 주제 (p.68~71)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (주제문), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  taste: [['challenge', '도전, 어려움'], ['strength', '힘'], ['mastery', '통달, 숙달'], ['prosperity', '성공, 번영'], ['equipment', '장비'], ['<i>cf.</i> well-equipped', '준비가 잘 된'],
          ['face', '마주하다, 직면하다'], ['hardship', '고난'], ['preparation', '준비'], ['mindset', '마음가짐, 사고방식'], ['strategy', '전략'], ['struggle', '맞서 싸우다, 투쟁하다'],
          ['path', '길'], ['least', '가장 적은'], ['resistance', '저항'], ['[선택지]', ''], ['characteristic', '특징'], ['overcome', '극복하다'], ['competence', '능력, 능숙함'], ['endure', '견디다, 참다'], ['confront', '(문제 등에) 맞서다']],
  p1: [['author', '작가, 저자'], ['examine', '검토하다'], ['whether', '~인지'], ['appropriate', '적절한'], ['comfort', '위안[위로]하다'], ['inspire', '영감을 주다'], ['entertain', '즐겁게 하다'],
       ['benefit', '유익하다; 득을 보다'], ['disappointed', '낙담한, 실망한'], ['conclusion', '결론'], ['confused', '혼란스러워 하는'], ['upset', '마음이 상한, 속상한'], ['confidence', '확신; 자신(감)'], ['[선택지]', ''], ['literature', '문학']],
  p2: [['negative', '부정적인'], ['every once in a while', '간혹, 가끔'], ['get rid of', '제거하다'], ['content', '내용물'], ['frustration', '좌절감, 불만'], ['regret', '후회; 후회하다'], ['stuff', '(꼭꼭) 담다, 채우다'],
       ['willingness', '기꺼이 하는 마음'], ['keep A from v-ing', 'A가 v하는 것을 억제하다'], ['[선택지]', ''], ['deal with', '다루다, 처리하다'], ['eliminate', '없애다, 제거하다'], ['burden', '부담, 짐'], ['anxiety', '불안']],
  p3: [['seaside', '바닷가, 해변'], ['sink', '파묻다, 박다'], ['smooth', '부드러운'], ['crash', '부딪치다'], ['shore', '해안'], ['beneath', '아래에'], ['sharp', '날카로운, 뾰족한'], ['shell', '조개껍데기'],
       ['tide', '조수, 밀물과 썰물'], ['back and forth', '왔다 갔다'], ['grind', '(잘게) 부수다, 갈다'], ['bit', '작은 조각'], ['rough', '거친'], ['grain', '알갱이']],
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
        { ko: '우리는 종종 어려움을 줄이고 쉬운 길을 택하려 한다. 빠른 출구를 택할 때, 우리는 경쟁할 힘을 얻지 못한다. 우리는 기술을 향상시키는 데에도 종종 쉬운 길을 택한다. 우리 중 많은 사람들은 삶의 핵심 영역에서 통달하기 위해 진정으로 노력하지 않는다. 이런 기술은 우리의 직업, 건강, 성공에 유용할 수 있는 핵심 도구이다.' },
        { ko: '매우 성공한 운동선수들은 더 좋은 장비 때문에 이기는 것이 아니다. 그들은 고난에 맞서 힘과 기술을 얻음으로써 이긴다. 그들은 준비를 통해 이긴다. 그들을 돋보이게 하는 것은 정신적인 준비, 이기는 마음가짐, 전략, 그리고 기술이다.' },
        { ko: '힘은 맞서 싸우는 데서 나오지, 저항이 가장 적은 길을 택하는 데서 나오지 않는다. 고난은 우리 앞에 놓인 다음번을 위한 교훈에 그치지 않는다. 고난은 우리가 삶에서 만날 가장 위대한 스승일 것이다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '⑤', t: [
          '<b>1</b>　도입부에서 많은 사람들이 쉬운 길을 택하고자 하며, 이 때문에 경쟁할 수 있는 힘을 얻지 못하고, 인생에서 핵심이 되는 영역을 통달하기 위해 노력하지 않는다는 일반적인 상황을 제시했다.',
          '<b>2</b>　여섯 번째 문장(Highly successful ~ skill.)부터 성공적인 운동선수는 더 좋은 장비를 갖춰서가 아닌, 고난을 마주함으로써 힘과 기술을 얻게 되었다는 구체적인 예시가 나타났다.',
          '<b>3</b>　마지막에서 세 번째 문장(Strength comes ~ least resistance.)이 주제문으로 보인다. 마지막 두 문장에서 이를 강조하며 글을 마무리하고 있다.',
          '<b>4</b>　종합해 보면, 삶에서 쉬운 길을 택하기보다 고난과 어려움을 마주하는 것이 중요하다는 내용이 이 글의 주제임을 알 수 있다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>도입</b> 사람들은 어려움을 회피하고 쉬운 길을 선택하려는 경향이 있음<br><b>글의 소재</b> challenges(struggle, hardships), strength<br><b>예</b> 운동선수의 사례 제시<br><b>주제문</b> 힘은 저항이 가장 적은 길을 선택하는 것이 아닌 맞서 싸우는 데서 나온다.<br><b>끝</b> 주제를 강조하며 마무리' }] },

    /* p.70 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'Children believe stories they hear and read are real. {mark:Therefore, authors must carefully examine whether a sad ending is truly appropriate.} Good children’s stories may teach, comfort, inspire, or entertain us. However, the reader would not fully benefit if he or she feels disappointed after finishing the story. To a child, unhappiness creates a problem. It is as if the story failed to reach a conclusion: The child may be confused or even upset because of a sad story. {mark:A children’s story should leave children with confidence that the characters will continue successfully in their lives after the story finishes.}' }], plain: true },
        { opts: ['the difficulties of writing children’s books', 'appropriate topics for children’s literature', 'the lessons to be learned from children’s stories', 'how children understand the characters in books', 'why children’s stories should have happy endings'], answer: 4, col: true }],
      side: [{ h: 'Q1', title: '이 글의 주제문은 두 문장이다. 각 문장의 처음 두 단어를 쓰시오.', t: A('Therefore, authors<br>A children’s') }, { words: WORDS.p1 }],
      trans: [
        { en: 'Children [v:believe] / stories ((they [v:hear] and [v:read])) [v:are] real.', ko: '아이들은 자신이 듣고 읽는 이야기가 진짜라고 믿는다.' },
        { en: 'Therefore, / authors [v:must] carefully [v:examine] / whether a sad ending [v:is] truly appropriate.', ko: '그러므로 작가들은 슬픈 결말이 정말 적절한지 신중하게 검토해야 한다.' },
        { en: 'Good children’s stories [v:may teach], [v:comfort], [v:inspire], or [v:entertain] us.', ko: '좋은 아동 이야기는 우리를 가르치고, 위로하고, 영감을 주거나 즐겁게 해 줄 수 있다.' },
        { en: 'However, / the reader [v:would not] fully [v:benefit] / if he or she [v:feels] disappointed after [ger:finishing] the story.', ko: '하지만 독자가 이야기를 다 읽은 뒤 실망한다면 충분히 득을 보지 못할 것이다.' },
        { en: 'To a child, / unhappiness [v:creates] a problem. / It [v:is] as if the story [v:failed] [ti:to reach] a conclusion: / The child [v:may be] confused or even upset / because of a sad story.', ko: '아이에게 불행은 문제를 만든다. 그것은 마치 이야기가 결론에 이르지 못한 것과 같다. 아이는 슬픈 이야기 때문에 혼란스러워하거나 심지어 속상해할 수 있다.' },
        { en: 'A children’s story [v:should leave] children with confidence / that the characters [v:will continue] successfully in their lives / after the story [v:finishes].', ko: '아동 이야기는 이야기가 끝난 뒤에도 등장인물들이 삶을 성공적으로 이어 갈 것이라는 확신을 아이들에게 남겨야 한다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤ why children’s stories should have happy endings', t: [
        '첫 문장에서 아이들은 듣고 읽는 이야기를 진짜라고 믿는다고 하며 글의 소재가 아동 이야기임을 알려준다.',
        `${E('Therefore, authors must carefully examine whether a sad ending is truly appropriate.')}는 결론의 Therefore와 주장의 must가 함께 있는 첫 번째 주제문이다.`,
        'However 뒤에서는 이야기를 읽고 실망하면 아이가 득을 보지 못하고, 슬픈 이야기는 아이를 혼란스럽고 속상하게 만든다고 이유를 설명한다.',
        `마지막 문장 ${E('A children’s story should leave children with confidence ...')}가 두 번째 주제문이다. 등장인물이 잘 살아갈 것이라는 확신을 남겨야 한다, 즉 행복한 결말이어야 한다는 뜻이다(Q1).`,
        '두 주제문을 종합하면 주제는 ‘아동 이야기가 행복한 결말이어야 하는 이유’이다.',
        '① 책 쓰기의 어려움, ③ 이야기에서 얻는 교훈은 글의 일부 표현(authors, teach)만 빌려 왔다. ② 적절한 주제는 결말이 아니라 소재 전체를 말하는 것이라 범위가 다르다. ④ 아이들이 등장인물을 이해하는 방식은 다루지 않는다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'I sometimes think of my negative thoughts as being inside a backpack that I wear everywhere I go. Every once in a while, one of them comes out to visit me. What I’ve discovered is that there is no way to get rid of the contents of that backpack. {mark:However, I have learned to relate to the things that are inside very differently.} I used to try to keep the fear, anger, frustration, and regret stuffed in the bag. Now, I allow it to come out whenever it wants to. In fact, I sometimes choose to open the pack myself. {mark:What’s really interesting is that the willingness to “let the thoughts out” is the very thing that keeps them from wanting to come out.}' }], plain: true },
        { opts: ['what fear is warning us about', 'how to deal with negative feelings', 'ways to eliminate negative thoughts', 'the burden of carrying anxiety and regret', 'the necessity of sharing emotions with others'], answer: 1, col: true }],
      side: [{ h: 'Q2', title: '글의 소재를 찾아 동그라미 치시오. (2단어)', t: A('negative thoughts') }, { words: WORDS.p2 }],
      trans: [
        { en: 'I sometimes [v:think] of my negative thoughts / as [ger:being] inside a backpack ((that I [v:wear] everywhere I [v:go])).', ko: '나는 가끔 나의 부정적인 생각들이 내가 어디를 가든 메고 다니는 배낭 안에 있다고 생각한다.' },
        { en: 'Every once in a while, / one of them [v:comes out] [ti:to visit] me.', ko: '가끔 그중 하나가 나를 찾아오려고 밖으로 나온다.' },
        { en: 'What I[v:’ve discovered] [v:is] / that there [v:is] no way [ti:to get rid of] the contents ((of that backpack)).', ko: '내가 알게 된 것은 그 배낭의 내용물을 없앨 방법은 없다는 것이다.' },
        { en: 'However, / I [v:have learned] [ti:to relate] to the things ((that [v:are] inside)) very differently.', ko: '하지만 나는 그 안에 있는 것들을 아주 다르게 대하는 법을 배웠다.' },
        { en: 'I [v:used to try] [ti:to keep] the fear, anger, frustration, and regret [pt:stuffed] in the bag. / Now, / I [v:allow] it [ti:to come out] / whenever it [v:wants] to. / In fact, / I sometimes [v:choose] [ti:to open] the pack myself.', ko: '나는 예전에는 두려움, 분노, 좌절감, 후회를 가방 속에 꽉 채워 두려고 했다. 이제는 그것이 원할 때마다 나오도록 허락한다. 사실, 가끔은 내가 직접 배낭을 열기도 한다.' },
        { en: 'What[v:’s] really interesting [v:is] / that the willingness [ti:to “let] the thoughts out” [v:is] the very thing ((that [v:keeps] them from [ger:wanting] [ti:to come out])).', ko: '정말 흥미로운 것은 ‘생각들을 내보내려는’ 마음이 바로 그것들이 나오고 싶어 하지 않게 만든다는 것이다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '② how to deal with negative feelings', t: [
        '첫 문장에서 부정적인 생각(negative thoughts)을 늘 메고 다니는 배낭 속에 있는 것으로 비유하며 소재를 제시한다(Q2).',
        `필자는 배낭의 내용물을 없앨 방법은 없다고 한 뒤, ${E('However, I have learned to relate to the things that are inside very differently.')}라고 반박하며 부정적인 생각을 대하는 방식을 바꾸었다고 말한다.`,
        '예전에는 두려움, 분노, 좌절감, 후회를 가방에 꽉 눌러 두려 했지만, 이제는 원할 때 나오게 하고 직접 꺼내기도 한다.',
        `마지막 문장은 생각을 기꺼이 내보내려는 마음이 오히려 그것들이 나오지 않게 한다고 정리한다. 따라서 주제는 ‘부정적인 감정을 다루는 방법’이다.`,
        '③ 부정적인 생각을 없애는 방법은 there is no way to get rid of와 반대이다. ① 두려움이 경고하는 것, ⑤ 다른 사람과 감정을 나누는 것은 글에 나오지 않는다. ④ 불안과 후회를 짊어지는 부담은 배낭 비유에서 빌려 온 표현일 뿐이다.'] }] }] },

    /* p.71 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'Have you ever visited the seaside? It feels great to sink your feet into the smooth sand, doesn’t it? Day and night, the ocean’s waves crash against the shore, and this has a slow but wonderful result. {mark:The smooth sand beneath your feet was once a collection of sharp rocks, bones, and shells.} The waves and the tide carried them back and forth, back and forth. Slowly the waves ground the large pieces of hard materials into smaller and smaller bits. The waves have worked for ages to make the long, lovely, sandy beaches. Someday, every big, rough rock will become a smooth and tiny grain of sand.' }], plain: true },
        { opts: ['various uses of sand', 'several types of seaside areas', 'safety tips for swimming in the sea', 'how the sand on the beach is made', 'the reason why waves come and go'], answer: 3, col: true }],
      side: [{ h: 'Q3', title: '글의 소재를 찾아 동그라미 치시오. (1단어)', t: A('sand') }, { words: WORDS.p3 }],
      trans: [
        { en: 'Have you ever [v:visited] the seaside? / It [v:feels] great [ti:to sink] your feet into the smooth sand, / [v:doesn’t] it?', ko: '바닷가에 가 본 적이 있는가? 부드러운 모래 속에 발을 파묻으면 기분이 아주 좋지 않은가?' },
        { en: 'Day and night, / the ocean’s waves [v:crash] against the shore, / and this [v:has] a slow but wonderful result.', ko: '밤낮으로 바다의 파도가 해안에 부딪치는데, 이것은 느리지만 놀라운 결과를 낳는다.' },
        { en: 'The smooth sand ((beneath your feet)) [v:was] once a collection ((of sharp rocks, bones, and shells)).', ko: '여러분의 발밑에 있는 부드러운 모래는 한때 날카로운 바위, 뼈, 조개껍데기의 모음이었다.' },
        { en: 'The waves and the tide [v:carried] them back and forth, back and forth. / Slowly the waves [v:ground] the large pieces ((of hard materials)) / into smaller and smaller bits.', ko: '파도와 조수가 그것들을 왔다 갔다, 왔다 갔다 옮겼다. 파도는 단단한 물질의 큰 조각들을 천천히 점점 더 작은 조각으로 갈았다.' },
        { en: 'The waves [v:have worked] for ages / [ti:to make] the long, lovely, sandy beaches. / Someday, / every big, rough rock [v:will become] a smooth and tiny grain of sand.', ko: '파도는 길고 아름다운 모래사장을 만들기 위해 오랜 세월 동안 일해 왔다. 언젠가는 모든 크고 거친 바위가 부드럽고 작은 모래알이 될 것이다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④ how the sand on the beach is made', t: [
        '바닷가의 부드러운 모래에 발을 파묻는 경험을 묻는 질문으로 시작하며, 글의 소재가 모래(sand)임을 알려준다(Q3).',
        `파도가 해안에 부딪치는 것이 느리지만 놀라운 결과를 낳는다고 한 뒤, ${E('The smooth sand beneath your feet was once a collection of sharp rocks, bones, and shells.')}라고 그 결과를 밝힌다. 이 질문과 답의 흐름이 주제문을 이끈다.`,
        '이어서 파도와 조수가 바위, 뼈, 조개껍데기를 오가며 옮기고 점점 더 작은 조각으로 갈아서 모래사장을 만든다는 과정을 설명한다.',
        '따라서 주제는 ‘해변의 모래가 만들어지는 과정’이다.',
        '① 모래의 쓰임, ② 바닷가의 종류, ③ 수영 안전 수칙은 글에 나오지 않는다. ⑤ 파도가 오가는 이유가 아니라 파도가 오가며 만드는 결과를 다룬다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: 'Many people enjoy winter. {mark:Children, especially, love it when it snows.} For children, snow is like a brand-new amusement park to play in. They can spend hours building a snowman, sledding down hills, and having snowball fights. And they enjoy coming indoors to get warm by the fire after being out in the snow. {mark:But many other people, mostly adults, hate the snow.} When it snows, driving becomes dangerous and more accidents happen. Also, heating bills go up, and it’s hard work to clear the snow from roads and sidewalks.' }], plain: true },
        { opts: ['advantages of snow', 'why adults hate snow', 'snow activities for kids', 'safety rules in the snow', 'mixed emotions on snow'], answer: 4, col: true }],
      side: [{ h: 'Q4', title: '글의 내용을 다음과 같이 요약할 때, 빈칸에 적절한 말을 쓰시오.', t: `While most children like ${A('snow')}, many adults hate it.` }, { words: WORDS.p4 }],
      trans: [
        { en: 'Many people [v:enjoy] winter. / Children, especially, [v:love] it / when it [v:snows].', ko: '많은 사람들이 겨울을 즐긴다. 특히 아이들은 눈이 오면 아주 좋아한다.' },
        { en: 'For children, / snow [v:is] like a brand-new amusement park [ti:to play] in.', ko: '아이들에게 눈은 놀 수 있는 새 놀이공원과 같다.' },
        { en: 'They [v:can spend] hours / [ger:building] a snowman, [ger:sledding] down hills, and [ger:having] snowball fights.', ko: '그들은 눈사람을 만들고, 언덕을 썰매로 내려오고, 눈싸움을 하며 몇 시간을 보낼 수 있다.' },
        { en: 'And they [v:enjoy] [ger:coming] indoors / [ti:to get] warm by the fire / after [ger:being] out in the snow.', ko: '그리고 그들은 눈 속에 있다가 실내로 들어와 불 옆에서 몸을 녹이는 것을 즐긴다.' },
        { en: 'But many other people, mostly adults, [v:hate] the snow.', ko: '하지만 다른 많은 사람들, 특히 어른들은 눈을 싫어한다.' },
        { en: 'When it [v:snows], / driving [v:becomes] dangerous / and more accidents [v:happen]. / Also, / heating bills [v:go up], / and it[v:’s] hard work [ti:to clear] the snow from roads and sidewalks.', ko: '눈이 오면 운전이 위험해지고 사고가 더 많이 난다. 또한, 난방비가 오르고, 도로와 인도의 눈을 치우는 것은 힘든 일이다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '⑤ mixed emotions on snow', t: [
        '이 글에는 주제를 한 문장으로 말하는 주제문이 없다. 이럴 때는 글의 내용을 종합해서 주제를 찾는다.',
        `앞부분은 ${E('Children, especially, love it when it snows.')}로 시작해 아이들이 눈사람, 썰매, 눈싸움을 즐기며 눈을 좋아한다고 말한다.`,
        `${E('But many other people, mostly adults, hate the snow.')}부터는 반대로 어른들이 운전 위험, 사고, 난방비, 눈 치우기 때문에 눈을 싫어한다고 말한다.`,
        '두 부분을 종합하면 아이들은 눈을 좋아하지만 어른들은 싫어한다(Q4), 즉 ‘눈에 대한 엇갈리는 감정’이 주제이다.',
        '① 눈의 이점, ③ 아이들의 눈 놀이는 앞부분만, ② 어른들이 눈을 싫어하는 이유는 뒷부분만 다룬다. ④ 눈길 안전 수칙은 글에 나오지 않는다.'] }] }] }
  ]
};
