/* 미리 수능 영어 기초 독해 · Chapter 1 UNIT 01 (p.14~19)
   슬라이드 종류: cover · words · concept · question · analysis · tree · pair · exam · summary · html
   표시 문법은 engine.html 의 notation 주석 참고 */
const UNIT = {
  id: 'unit1',
  title: 'UNIT 01 주제문과 보충설명문',
  slides: [
    { type: 'cover', chapter: 'Chapter 1 · 글의 주제 찾기', title: ['UNIT 01', '{o:주제문}과 {sb:보충설명문}'],
      book: '미리 수능 영어 기초 독해 · p.14~19', note: { text: '오늘은 글의<br><b>중심 문장</b> 찾는 법!' } },

    { type: 'words', run: ['시작', '오늘 지문 단어 미리 보기'], title: '아는 단어는 뜻 말하기, 모르는 단어는 {r:✓} 표시', hide: true,
      words: [['anchor', '닻'], ['entire', '전체의'], ['wisdom', '지혜'], ['improve', '개선되다, 나아지다'], ['transport', '교통수단'], ['species', '(생물의) 종(種)'],
              ['survive', '살아남다'], ['surface', '수면, 지면'], ['function', '기능'], ['development', '발달, 성장; 개발'], ['tribe', '부족, 종족'], ['container', '용기, 그릇']] },

    { type: 'page', sec: ['1', '글의 소재'],
      blocks: [
        { talk: [['t', '주제문을 알기에 앞서, ‘글의 소재’가 무엇인지 아는 것이 필요해.<br>주제문은 글의 소재를 중심으로 이루어지거든.<br>글의 소재란 ‘글이 무엇에 관해 서술하고 있는가’를 말해.<br>아래의 글에서 소재를 찾아볼까?']] },
        { boxlist: ['코알라에게는 몇 가지 흥미로운 특징이 있다. 코알라는 하루에 약 1kg의 유칼립투스잎을 먹는데, 영양소가 더 많은 잎을 현명하게 골라 먹는다. 코알라는 하루에 평균적으로 18시간에서 22시간까지 잠을 자는데, 이는 에너지를 절약하기 위한 전략이다. 코알라는 성대주름이 다른 동물보다 많아 깊고 우렁찬 소리를 낸다.'] },
        { talk: [['g', '이 글의 소재는 ‘코알라’ 같아요.<br>글에서 ‘코알라’가 여러 번 반복해서 나오고 있는 걸 보면 말이에요.', 1], ['t', '맞아! 윗글은 ‘코알라’에 대해 서술하고 있어.<br>글의 주제를 알기 위해서는 이렇게 소재를 먼저 파악해야 해.', 1]] }],
      side: [{ h: '개념 정리', title: '글의 소재', t: '글에서 가장 핵심적으로 다루는 대상' }] },
    { type: 'question', run: ['CHECK UP ①', 'p.14'], q: '다음 글을 읽고, 중심 소재로 가장 적절한 것을 고르시오.', src: '모의 응용',
      passage: [
        { en: 'The dish / ((you [v:start] with)) / [v:serves] as an anchor / for your entire meal.', ko: '가장 먼저 (먹기) 시작하는 요리가 전체 식사의 닻 역할을 한다.' },
        { en: '[v:Eat] the healthiest {mark:food} / ((on your plate)) / first.', ko: '접시에서 가장 건강에 좋은 음식을 먼저 먹어라.' },
        { en: 'As age-old wisdom [v:suggests], / this usually [v:means] / [ger:starting] with your vegetables or salad.', ko: '예로부터 전해 내려오는 지혜에서 알 수 있듯이, 이는 일반적으로 채소나 샐러드부터 시작하는 것을 의미한다.' },
        { en: 'If you [v:are going to eat] something unhealthy, / at least [v:save] it / for last.', ko: '건강에 좋지 않은 음식을 먹으려면 최소한 마지막에 먹도록 하라.' }],
      opts: ['anchor', 'food', 'wisdom'], answer: 1,
      vocab: [['serve as', '~의 역할을 하다'], ['anchor', '닻'], ['entire', '전체의'], ['age-old', '예로부터 전해 내려오는']] },

    { type: 'analysis', run: ['CHECK UP ①', '같이 읽어 보기'], title: '네 문장이 모두 무슨 이야기?',
      rows: [
        { text: '처음 먹는 {m:음식}이 식사 전체의 닻(기준) 역할을 한다.', note: '어떤 음식부터?' },
        { text: '접시에서 가장 건강한 {m:음식}을 먼저 먹어라.', note: '건강한 음식 먼저' },
        { text: '옛 지혜가 말해 주듯, 보통 채소나 샐러드부터 먹으라는 뜻이다.', note: '채소·샐러드' },
        { text: '건강하지 않은 것을 먹을 거라면 적어도 마지막에 먹어라.', note: '나쁜 음식은 나중에' }],
      verdict: '→ 전부 먹는 순서, 즉 음식 이야기! 정답 ② food',
      say: ['{g:anchor(닻)는 비유로 한 번, wisdom(지혜)도 한 번 스쳐 가는 말이에요.}'] },

    { type: 'page', sec: ['2', '주제'],
      blocks: [
        { talk: [['t', '이제는 ‘주제’가 무엇인지 알기 위해 아까 읽은 코알라와 관련된 글을 다시 살펴보자.<br>이 글의 초점은 바로 ‘코알라의 흥미로운 특징’이라는 걸 알 수 있을 거야.<br>코알라에 관한 다양한 이야기가 나올 수 있지만, 이 글은 특히 ‘특징’에 초점을 맞추고 있어.'], ['b', '그러니까, 글이 중점적으로 다루고 있는 것을 간단하게 표현한 걸 ‘주제’라고 하는 거군요?'], ['t', '맞아! 그러면서 글 전체의 내용을 모두 포함해야 하지.<br>위의 글을 보면 코알라가 하루에 1kg의 유칼립투스잎을 현명하게 골라 먹는다는 것, 하루 대부분을 잔다는 것, 아주 깊고 우렁찬 소리를 낸다는 것 모두 ‘코알라의 흥미로운 특징’이라는 주제에 포함되는 걸 알 수 있어.']] }],
      side: [{ h: '개념 정리', title: '주제', t: '글을 구성하는 모든 문장들이 공통적으로 이야기하는 내용을 간단하게 표현한 것' }] },
    { type: 'question', run: ['CHECK UP ②', 'p.15'], q: '다음 글을 읽고, 주제로 가장 적절한 것을 고르시오.', src: '모의 응용',
      passage: [
        { en: 'As the social and economic situation ((of countries)) [v:got] better, / wage levels and [ger:working] conditions [v:improved].', ko: '국가의 사회적, 경제적 상황이 나아지면서 임금 수준과 근무 환경이 개선되었다.' },
        { en: 'At the same time, / forms ((of transport)) [v:improved] / and it [v:became] faster and cheaper / [ti:to get] to places.', ko: '동시에 교통수단도 개선되어 더 빠르고 저렴하게 목적지에 도착할 수 있게 되었다.' },
        { en: 'Railways, / [[in the nineteenth century]], / [v:opened up] now famous seaside resorts / ((such as Blackpool and Brighton)).', ko: '19세기에 철도가 개통되면서 블랙풀과 브라이튼과 같은 유명한 해변 휴양지가 생겨났다.' },
        { en: 'With the railways / [v:came] many large hotels.', ko: '철도와 함께 많은 대형 호텔이 생겨났다.' }],
      opts: ['교통수단의 개선', '근무 환경의 발전', '사회·경제 발전으로 인한 변화'], answer: 2,
      vocab: [['social', '사회적인, 사회의'], ['economic', '경제적인, 경제의'], ['wage', '임금, 급료'], ['condition', '환경; 상태'], ['improve', '개선되다, 나아지다'], ['at the same time', '동시에'], ['transport', '교통수단'], ['railway', '철도, 철길'], ['seaside', '해변'], ['resort', '휴양지, 리조트']] },

    { type: 'analysis', run: ['CHECK UP ②', '같이 읽어 보기'], title: '무엇 때문에, 무엇이 바뀌었나?',
      rows: [
        { text: '{t:나라들의 사회·경제 상황이 좋아지면서} 임금과 근무 환경이 나아졌다.', note: '← 원인', nc: 'r' },
        { text: '동시에 교통수단도 발달해서 더 빠르고 싸게 이동하게 되었다.', note: '변화 1', nc: 'b' },
        { text: '19세기에 철도는 블랙풀, 브라이턴 같은 해변 휴양지를 열었다.', note: '변화 2', nc: 'b' },
        { text: '철도와 함께 큰 호텔들이 많이 생겨났다.', note: '변화 3', nc: 'b' }],
      verdict: '→ 정답 ③ 사회·경제 발전으로 인한 변화',
      say: ['{g:① 교통, ② 근무 환경은 글의 한 부분만 말해요. 주제는 모든 문장을 다 품어야 해요.}'] },

    { type: 'page', sec: ['3', '주제문·보충설명문'],
      blocks: [
        { talk: [['t', '그럼 이제 ‘주제문’에 대해서 알아볼까?<br>‘주제’를 담고 있는 문장을 ‘주제문’이라고 해. 아래의 글을 다시 한번 읽어보면서 주제문을 찾아봐.']] },
        { boxlist: ['코알라에게는 몇 가지 흥미로운 특징이 있다. 코알라는 하루에 약 1kg의 유칼립투스잎을 먹는데, 영양소가 더 많은 잎을 현명하게 골라 먹는다. 코알라는 하루에 평균적으로 18시간에서 22시간까지 잠을 자는데, 이는 에너지를 절약하기 위한 전략이다. 코알라는 성대주름이 다른 동물보다 많아 깊고 우렁찬 소리를 낸다.'] },
        { talk: [['b', '주제를 담고 있는 문장이라면 ‘코알라에게는 몇 가지 흥미로운 특징이 있다’겠네요!', 1], ['t', '그렇지! 그럼 주제문의 특징을 더 자세히 알아보자.<br>먼저 다음 문장을 읽어봐.', 1]] }],
      side: [{ h: '개념 정리', title: '주제문', t: '글에 나타난 주제를 담고 있는 문장' }] },

    { type: 'page', sec: ['3', '주제문·보충설명문'],
      blocks: [
        { boxlist: ['인도 사람들의 가장 큰 소원 중 하나는 갠지스 강에서 목욕하는 것이다.'] },
        { talk: [['g', '왜 그렇죠? 갠지스 강에서 보는 풍경이 아름다워서 그런 건가요?'], ['t', '‘인도 사람들의 가장 큰 소원’이라는 주제를 말하고 있다는 건 알겠지만, 도대체 왜 인도 사람들이 갠지스 강에서 목욕하고 싶어 하는 건지는 말해주지 않고 있어. 이렇게 주제문은 보통 주제만 드러낼 뿐, 자세하게 설명해주지는 않아. 이런 걸 일반적, 혹은 포괄적이라고 하지.<br>그렇다면 이유를 설명해주는 문장이 필요하겠지? 그럼 계속 읽어보자고.']] }],
      side: [{ h: '개념 PLUS', title: 'Q 잠깐! 포괄적(general)이라는 게 어떤 뜻일까요?', t: 'A apple, strawberry, pear, grape, orange는 모두 fruit(과일)에 포함되죠? 이럴 때 fruit이 나머지를 ‘포괄한다’라고 합니다. 즉, 나머지 다른 것들을 포함하는 일반적이고 넓은 개념을 포괄적이라고 하는 것이죠.' }] },

    { type: 'page', sec: ['3', '주제문·보충설명문'],
      blocks: [
        { boxlist: ['인도 사람들의 가장 큰 소원 중 하나는 갠지스 강에서 목욕하는 것이다. 인도 사람들은 갠지스 강의 물에 특별한 힘이 있다고 믿는다. 그 물이 삶의 나쁜 것들을 정화해주며, 그 물에서 씻고 나면 죽은 후에 더 나은 삶을 살 수 있다고 믿는다.'] },
        { talk: [['g', '위의 글을 읽으니까 왜 인도 사람들이 갠지스 강에서 목욕하고 싶어 하는지 알겠어요! 주제문만으로는 글의 내용을 완전히 이해할 수 없는 거군요.'], ['t', '맞아. 주제문을 더 자세히 보충해주고 설명해주는 문장이 있어야 글의 내용이 분명해지지.<br>이런 문장을 보충설명문이라고 하는데, 보충설명문은 주제문과 달리 구체적이고 세부적이라는 특징이 있어.']] }],
      side: [{ h: '개념 정리', title: '보충설명문', t: '보충설명문은 주제문의 내용을 구체적으로 설명하여 내용을 보충하는 역할을 한다.' }] },

    { type: 'page', sec: ['3', '주제문·보충설명문'],
      blocks: [
        { talk: [['g', '그럼 보충설명문은 주로 주제문에 대한 이유를 설명해주는 거예요?'], ['t', '항상 그렇지는 않아. 윗글처럼 이유를 설명해주기도 하지만, 그 외에도 근거, 부연설명, 예시, 강조 등 다양한 역할을 하지.<br>자세한 건 뒤에서 더 살펴보자.']] }] },
    { type: 'question', run: ['CHECK UP ③', 'p.17'], q: '다음 글을 읽고, 주제문과 보충설명문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true,
      passage: [
        { en: 'Several animal species / [v:help] other [pt:hurt] animals / [ti:survive].', ko: '여러 동물 종들은 상처 입은 다른 동물들이 살아남도록 도와준다.' },
        { en: 'If a dolphin [v:is wounded] badly / and [v:cannot swim], / other dolphins [v:gather] / under it.', ko: '만약 돌고래 한 마리가 심하게 상처를 입어서 헤엄칠 수 없으면, 다른 돌고래들이 그 돌고래 밑으로 모인다.' },
        { en: 'They then [v:lift] it / to the surface / so it [v:can breathe] fresh air.', ko: '그런 다음 돌고래들은 그 (다친) 돌고래가 신선한 공기를 마실 수 있도록 수면으로 밀어 올린다.' },
        { en: 'Many elephant experts [v:have reported] / that [[when an elephant [v:falls down]]], / other members ((of the group)) [v:try] / [ti:to raise] it to its feet.', ko: '많은 코끼리 전문가들이 기록하기를, 코끼리 한 마리가 넘어지면 무리의 다른 코끼리들이 그 코끼리가 설 수 있도록 일으켜 세워준다고 한다.' }],
      blanks: [['주제문', '①', 'r'], ['보충설명문', '② ③ ④', 'b']],
      vocab: [['species', '(생물의) 종(種)'], ['hurt', '상처를 입은, 다친'], ['wounded', '상처[부상]을 입은'], ['badly', '심하게, 몹시'], ['surface', '수면, 지면'], ['breathe', '숨 쉬다, 호흡하다'], ['expert', '전문가; 전문가의'], ['fall down', '넘어지다'], ['raise', '일으켜 세우다; 들어 올리다']] },

    { type: 'tree', run: ['CHECK UP ③', '구조 그려 보기'], title: '넓은 말 하나, 구체적인 예 셋', height: 300,
      top: '{r:①} {t:몇몇 동물 종은 다친 다른 동물이 살아남도록 돕는다.}',
      leaves: [['② 돌고래', '다쳐서 헤엄 못 치면<br>다른 돌고래들이 아래로 모인다'], ['③ 돌고래', '숨 쉴 수 있게<br>수면 위로 들어 올린다'], ['④ 코끼리', '쓰러지면 무리가<br>일으켜 세우려 한다']],
      say: ['<b>several animal species</b>(여러 동물) → 넓은 말 = {r:주제문}', '<b>dolphin, elephant</b>(특정 동물) → 구체적인 예 = {b:보충설명문}'] },

    { type: 'question', run: ['기출 지문으로 [1-3]', 'p.18'], src: '모의 응용', circled: true, small: true,
      passage: [
        { en: 'In children, / play [v:has] important functions / during development.', ko: '어린이에게, 놀이는 발달 과정에서 중요한 기능을 한다.' },
        { en: 'From its earliest beginnings ((in infancy)), / play [v:is] a way / ((in which children [v:learn] about the world / and their place in it)).', ko: '유아기의 가장 초기부터 시작되는 놀이는 아이들이 세상과 그 안에서 자신의 위치에 대해 배우는 방식이다.' },
        { en: 'Children’s play [v:serves] as a training ground / for [ger:developing] physical abilities / ― [[skills ((like [ger:walking], [ger:running], and [ger:jumping])) / ((that [v:are] necessary / for everyday [ger:living]))]].', ko: '어린이의 놀이는 일상생활에 필요한 걷기, 달리기, 뛰기와 같은 신체 능력을 발달하는 훈련의 장이 된다.' },
        { en: 'Play also [v:allows] children / [ti:to try out] and [ti:learn] social behaviors / and [ti:to acquire] values and personality traits / ((that [v:will be] important / in adulthood)).', ko: '또한 놀이를 통해 아이들은 사회적 행동을 시도하고 배우며 성인이 되었을 때 중요한 가치관과 성격 특성을 습득할 수 있다.' }],
      qlist: [
        ['1', '소재: ① developing physical abilities　② importance of play in children　③ learning social behaviors', '②'],
        ['2', '①~④ 중 주제문은?', '①'],
        ['3', '주제: ① necessity of trying out creative ideas　② roles of play in children’s development　③ contrasts between human and animal play<br>④ effects of children’s physical abilities on play　⑤ children’s needs at various developmental stages', '②']] },

    { type: 'pair', run: ['짝 활동', '기출 [1-3]'], title: '둘이 나눠서 읽어 보기', a: '① · ③ 문장', b: '② · ④ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 주제문에 {t:빨간 물결}, 나머지에 {s:파란 밑줄}'] },

    { type: 'analysis', run: ['기출 [1-3]', '같이 읽어 보기'], title: '놀이가 하는 ‘중요한 기능’ 세 가지', circled: true,
      rows: [
        { text: '아이들에게 놀이는 성장하는 동안 중요한 기능을 한다.', role: 't', note: '주제문', nc: 'r' },
        { text: '아기 때부터 놀이는 아이들이 세상과 그 속의 자기 자리를 배우는 방법이다.', role: 's', note: '기능 1 · 세상 배우기', nc: 'b' },
        { text: '놀이는 걷기, 달리기, 뛰기 같은 신체 능력을 기르는 훈련장이다.', role: 's', note: '기능 2 · 몸', nc: 'b' },
        { text: '놀이는 사회적 행동을 배우고, 어른이 되어 중요할 가치관과 성격을 얻게 한다.', role: 's', note: '기능 3 · 사회성', nc: 'b' }],
      verdict: '→ 1번 ②　2번 ①　3번 ②',
      say: ['{g:소재 선택지 ①, ③은 보충설명문 하나에만 해당하는 좁은 말이에요.}'] },

    { type: 'question', run: ['기출 지문으로 [4-6]', 'p.19'], src: '모의 응용', circled: true, small: true,
      passage: [
        { en: 'Early Native Americans / [v:had to make] everything / ((they [v:needed])).', ko: '초기 아메리카 원주민들은 자신들이 필요로 하는 모든 것을 만들어야 했다.' },
        { en: 'What each tribe [v:used] / [ti:to make] tools and other things / [v:depended upon] / what they [v:found] around them.', ko: '각 부족이 도구와 다른 물건을 만들기 위해 사용했던 것은 그들이 주변에서 찾은 것에 달려 있었다.' },
        { en: 'Also, / the things ((they [v:made])) / [v:fit] their lifestyle.', ko: '또한, 그들이 만든 것은 그들의 생활 방식에 잘 맞았다.' },
        { en: 'Most tribes [v:spoke] their own language, / but [v:could communicate] / with other tribes.', ko: '(대부분의 부족은 그들 자신의 언어로 말했지만, 다른 부족과 의사소통할 수 있었다.)' },
        { en: 'For example, / the people ((of the plains)), / [[who [v:traveled] a lot]], / [v:didn’t make] clay pots.', ko: '예를 들어, 평지에서 사는 사람들은 이동을 많이 했는데, 점토 그릇을 만들지 않았다.' },
        { en: 'Pots [v:were] too heavy / and [v:broke] too easily, / so they [v:made] containers / from animal skins.', ko: '(점토) 그릇은 너무 무겁고 너무 쉽게 깨져서, 그들은 동물의 가죽으로 용기를 만들었다.' }],
      qlist: [
        ['4', '소재: ① clay pots　② communication　③ Native American items', '③'],
        ['5', '①~⑥ 중 주제문은?', '①'],
        ['6', '①~⑥ 중 글의 전체 흐름과 관계없는 문장은?', '④']],
      vocab: [['Native American', '아메리카 원주민'], ['tribe', '부족, 종족'], ['fit', '들어맞다, 적절하다; (모양·크기가) 맞다'], ['lifestyle', '생활 방식'], ['plain', '평지, 평원; 분명한; 있는 그대로의; 소박한'], ['clay', '점토, 찰흙'], ['container', '용기, 그릇']] },

    { type: 'pair', run: ['짝 활동', '기출 [4-6]'], title: '둘이 나눠서 읽어 보기', a: '① · ③ · ⑤ 문장', b: '② · ④ · ⑥ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 주제와 상관없는 문장 하나에 {x:줄 긋기}'] },

    { type: 'analysis', run: ['기출 [4-6]', '같이 읽어 보기'], title: '혼자 다른 이야기를 하는 문장은?', circled: true,
      rows: [
        { text: '초기 아메리카 원주민들은 필요한 모든 것을 직접 만들어야 했다.', role: 't', note: '주제문', nc: 'r' },
        { text: '부족마다 쓰는 재료는 주변에서 찾은 것에 따라 달랐다.', role: 's', note: '재료', nc: 'b' },
        { text: '또 그들이 만든 물건은 생활 방식에 맞았다.', role: 's', note: '생활 방식', nc: 'b' },
        { text: '대부분의 부족은 자기 언어를 썼지만 다른 부족과 대화할 수 있었다.', role: 'x', note: '✗ 언어 이야기', nc: 'r' },
        { text: '예를 들어, 많이 이동한 평원 사람들은 점토 항아리를 만들지 않았다.', role: 's', note: '③의 예', nc: 'b' },
        { text: '항아리는 무겁고 잘 깨져서 동물 가죽으로 그릇을 만들었다.', role: 's', note: '③의 예', nc: 'b' }],
      verdict: '→ 4번 ③　5번 ①　6번 ④' },

    { type: 'question', run: ['마지막 확인', '선생님이 만든 문제'], circled: true, qsize: 29,
      passage: [
        { en: '[ger:Reading] books / [v:has] many good points / for children.', ko: '책 읽기는 아이들에게 좋은 점이 많다.' },
        { en: 'When you [v:read], / you [v:learn] many new words.', ko: '책을 읽으면 새로운 단어를 많이 배운다.' },
        { en: 'Books also [v:take] you / to new places and times.', ko: '책은 또한 우리를 새로운 장소와 시대로 데려가 준다.' },
        { en: 'Some books [v:are] very expensive.', ko: '어떤 책들은 아주 비싸다.' },
        { en: '[ger:Reading] every day / [v:can] even [v:make] you / a better writer.', ko: '매일 책을 읽으면 글을 더 잘 쓰는 사람이 될 수도 있다.' }],
      qlist: [
        ['1', '소재: ① prices of books　② reading books　③ new words', '②'],
        ['2', '①~⑤ 중 주제문은?', '①'],
        ['3', '①~⑤ 중 전체 흐름과 관계없는 문장은?', '④ 책 값 이야기']] },

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 01'], title: '지문에 나온 중요 단어',
      words: [['entire', '전체의'], ['improve', '개선되다, 나아지다'], ['species', '(생물의) 종(種)'], ['survive', '살아남다'], ['function', '기능'], ['development', '발달, 성장; 개발'],
              ['physical', '신체[육체]의'], ['acquire', '습득하다, 얻다; 획득하다'], ['tribe', '부족, 종족'], ['depend upon', '~에 달려 있다'], ['lifestyle', '생활 방식'], ['container', '용기, 그릇']] }
  ]
};
