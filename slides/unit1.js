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
      words: [['anchor', '닻'], ['entire', '전체의'], ['wisdom', '지혜'], ['improve', '나아지다'], ['transport', '교통수단'], ['species', '(생물의) 종'],
              ['survive', '살아남다'], ['surface', '수면'], ['function', '기능'], ['development', '발달, 성장'], ['tribe', '부족'], ['container', '그릇, 용기']] },

    { type: 'html', run: ['UNIT 01', '오늘 배울 것'], title: '{u:글을 읽을 때 찾아야 할 것}', html: `
      <div class="flow">
        <svg viewBox="0 0 1140 430" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M215 92 C 300 86, 360 98, 438 90 M424 78 L440 90 L423 101" stroke="#2b2720" stroke-width="3"/>
          <path d="M640 96 C 700 120, 760 150, 820 168 M802 160 L823 170 L806 182" stroke="#2b2720" stroke-width="3"/>
          <path d="M640 110 C 690 190, 730 260, 800 300 M781 296 L803 303 L795 283" stroke="#2b2720" stroke-width="3"/>
        </svg>
        <span class="w" style="left:20px;top:56px">{m:소재}</span>
        <span class="d" style="left:20px;top:140px">글이 <b>무엇</b>에 대해<br>말하고 있나?</span>
        <span class="w" style="left:470px;top:56px">주제</span>
        <span class="d" style="left:470px;top:140px">모든 문장이<br><b>공통으로</b> 하는 말</span>
        <span class="w red" style="left:840px;top:136px">주제문</span>
        <span class="d" style="left:840px;top:206px">주제를 담은 <b>넓은</b> 문장</span>
        <span class="w blue" style="left:840px;top:286px">보충설명문</span>
        <span class="d" style="left:840px;top:356px">주제문을 <b>자세히</b> 설명</span>
      </div>` },

    { type: 'concept', run: ['개념 ①', 'p.14'], title: '{m:소재} = 글에서 가장 핵심적으로 다루는 대상',
      sheet: { width: 880, text: '{c:코알라}에게는 몇 가지 흥미로운 특징이 있다. {c:코알라}는 하루에 약 1kg의 유칼립투스잎을 먹는데, 영양소가 더 많은 잎을 현명하게 골라 먹는다. {c:코알라}는 하루에 평균 18~22시간 잠을 자는데, 이는 에너지를 절약하기 위한 전략이다. {c:코알라}는 성대주름이 다른 동물보다 많아 깊고 우렁찬 소리를 낸다.' },
      note: { text: '계속 <b>반복되는 말</b>이<br>소재일 때가 많아!<br>{r:→ 코알라}', style: 'right:64px;top:230px;transform:rotate(3deg)' } },

    { type: 'question', run: ['CHECK UP ①', 'p.14'], q: '다음 글을 읽고, 중심 소재로 가장 적절한 것을 고르시오.', src: '모의 응용',
      passage: [
        { en: 'The dish / ((you [v:start] with)) / [v:serves] as an anchor / for your entire meal.', ko: '처음 먹는 음식은 식사 전체의 닻(기준) 역할을 한다.' },
        { en: '[v:Eat] the healthiest {mark:food} / ((on your plate)) / first.', ko: '접시에 있는 음식 중 가장 건강한 음식을 먼저 먹어라.' },
        { en: 'As age-old wisdom [v:suggests], / this usually [v:means] / [ger:starting] with your vegetables or salad.', ko: '예로부터 전해 내려오는 지혜가 말해 주듯, 이것은 보통 채소나 샐러드부터 먹는다는 뜻이다.' },
        { en: 'If you [v:are going to eat] something unhealthy, / at least [v:save] it / for last.', ko: '만약 건강하지 않은 것을 먹을 거라면, 적어도 그것은 마지막으로 남겨 두어라.' }],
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

    { type: 'tree', run: ['개념 ②', 'p.15'], title: '{u:주제} = 모든 문장이 공통으로 말하는 내용',
      top: '{m:코알라}의 {o:흥미로운 특징}',
      leaves: [['먹는 것', '영양 많은 잎을 골라 먹음'], ['잠', '하루 18~22시간 잠'], ['소리', '깊고 우렁찬 소리']],
      say: ['주제 = {m:소재} + 그중 {o:무엇에 초점}을 맞추는지'], sayBig: true },

    { type: 'question', run: ['CHECK UP ②', 'p.15'], q: '다음 글을 읽고, 주제로 가장 적절한 것을 고르시오.', src: '모의 응용',
      passage: [
        { en: 'As the social and economic situation ((of countries)) [v:got] better, / wage levels and [ger:working] conditions [v:improved].', ko: '나라들의 사회적·경제적 상황이 좋아지면서, 임금 수준과 근무 환경이 나아졌다.' },
        { en: 'At the same time, / forms ((of transport)) [v:improved] / and it [v:became] faster and cheaper / [ti:to get] to places.', ko: '동시에 교통수단도 발달해서, 여러 곳에 가는 것이 더 빠르고 저렴해졌다.' },
        { en: 'Railways, / [[in the nineteenth century]], / [v:opened up] now famous seaside resorts / ((such as Blackpool and Brighton)).', ko: '19세기에 철도는 블랙풀과 브라이턴처럼 지금은 유명한 해변 휴양지들을 열어 주었다.' },
        { en: 'With the railways / [v:came] many large hotels.', ko: '철도와 함께 많은 대형 호텔들이 생겨났다.' }],
      opts: ['교통수단의 개선', '근무 환경의 발전', '사회·경제 발전으로 인한 변화'], answer: 2,
      vocab: [['wage', '임금'], ['condition', '환경'], ['improve', '나아지다'], ['transport', '교통수단'], ['railway', '철도'], ['resort', '휴양지']] },

    { type: 'analysis', run: ['CHECK UP ②', '같이 읽어 보기'], title: '무엇 때문에, 무엇이 바뀌었나?',
      rows: [
        { text: '{t:나라들의 사회·경제 상황이 좋아지면서} 임금과 근무 환경이 나아졌다.', note: '← 원인', nc: 'r' },
        { text: '동시에 교통수단도 발달해서 더 빠르고 싸게 이동하게 되었다.', note: '변화 1', nc: 'b' },
        { text: '19세기에 철도는 블랙풀, 브라이턴 같은 해변 휴양지를 열었다.', note: '변화 2', nc: 'b' },
        { text: '철도와 함께 큰 호텔들이 많이 생겨났다.', note: '변화 3', nc: 'b' }],
      verdict: '→ 정답 ③ 사회·경제 발전으로 인한 변화',
      say: ['{g:① 교통, ② 근무 환경은 글의 한 부분만 말해요. 주제는 모든 문장을 다 품어야 해요.}'] },

    { type: 'html', run: ['개념 PLUS', 'p.16'], title: '‘포괄적(general)’이라는 게 뭐예요?', html: `
      <div class="fruit">
        <svg viewBox="0 0 1140 360" aria-hidden="true" fill="none" stroke="#d2432c" stroke-width="3" stroke-linecap="round">
          <ellipse cx="570" cy="52" rx="150" ry="58" transform="rotate(-3 570 52)"/>
          <path d="M470 100 C 380 150, 260 190, 170 222"/><path d="M520 110 C 470 160, 420 190, 370 222"/>
          <path d="M570 112 C 572 150, 568 190, 570 222"/><path d="M620 110 C 670 160, 720 190, 770 222"/>
          <path d="M670 100 C 760 150, 880 190, 970 222"/>
        </svg>
        <span class="big">fruit</span>
        <span class="sm" style="left:170px;top:240px">apple</span><span class="sm" style="left:370px;top:240px">strawberry</span>
        <span class="sm" style="left:570px;top:240px">pear</span><span class="sm" style="left:770px;top:240px">grape</span>
        <span class="sm" style="left:970px;top:240px">orange</span>
      </div>
      <p class="say" style="font-size:32px">fruit 하나가 나머지를 모두 {r:포함}해요. 이렇게 넓은 말이 {r:포괄적}인 말!</p>` },

    { type: 'concept', run: ['개념 ③', 'p.16'], title: '{r:주제문} = 글의 주제를 담고 있는 문장',
      sheet: { one: true, size: 34, mt: 26, text: '{t:인도 사람들의 가장 큰 소원 중 하나는 갠지스 강에서 목욕하는 것이다.}' },
      say: ['주제는 보이지만… <b>왜</b> 목욕하고 싶은지는 말해 주지 않아요.', '주제문은 보통 이렇게 {r:넓고 일반적}이에요.'],
      note: { color: 'pink', text: '그럼 이유를 설명해 줄<br>문장이 더 필요하겠지?', style: 'right:80px;bottom:70px;transform:rotate(-3deg)' } },

    { type: 'concept', run: ['개념 ④', 'p.17'], title: '{b:보충설명문} = 주제문을 구체적으로 설명하는 문장',
      sheet: { mt: 20, text: '{t:인도 사람들의 가장 큰 소원 중 하나는 갠지스 강에서 목욕하는 것이다.} {s:인도 사람들은 갠지스 강의 물에 특별한 힘이 있다고 믿는다.} {s:그 물이 삶의 나쁜 것들을 깨끗이 해 주고, 그 물에서 씻으면 죽은 후에 더 나은 삶을 살 수 있다고 믿는다.}' },
      say: ['보충설명문이 하는 일 → {b:이유} · {b:근거} · {b:부연설명} · {b:예시} · {b:강조}', '{g:빨간 물결 = 주제문, 파란 밑줄 = 보충설명문으로 표시해요.}'] },

    { type: 'question', run: ['CHECK UP ③', 'p.17'], q: '다음 글을 읽고, 주제문과 보충설명문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true,
      passage: [
        { en: 'Several animal species / [v:help] other [pt:hurt] animals / [ti:survive].', ko: '몇몇 동물 종은 다친 다른 동물들이 살아남도록 돕는다.' },
        { en: 'If a dolphin [v:is wounded] badly / and [v:cannot swim], / other dolphins [v:gather] / under it.', ko: '돌고래 한 마리가 심하게 다쳐서 헤엄칠 수 없으면, 다른 돌고래들이 그 아래로 모인다.' },
        { en: 'They then [v:lift] it / to the surface / so it [v:can breathe] fresh air.', ko: '그런 다음 그 돌고래가 신선한 공기를 마실 수 있도록 수면 위로 들어 올린다.' },
        { en: 'Many elephant experts [v:have reported] / that [[when an elephant [v:falls down]]], / other members ((of the group)) [v:try] / [ti:to raise] it to its feet.', ko: '많은 코끼리 전문가들은 코끼리 한 마리가 쓰러지면 무리의 다른 구성원들이 그 코끼리를 일으켜 세우려 한다고 보고했다.' }],
      blanks: [['주제문', '①', 'r'], ['보충설명문', '② ③ ④', 'b']],
      vocab: [['species', '(생물의) 종'], ['hurt / wounded', '다친'], ['surface', '수면'], ['breathe', '숨 쉬다'], ['expert', '전문가'], ['raise', '일으켜 세우다']] },

    { type: 'tree', run: ['CHECK UP ③', '구조 그려 보기'], title: '넓은 말 하나, 구체적인 예 셋', height: 300,
      top: '{r:①} {t:몇몇 동물 종은 다친 다른 동물이 살아남도록 돕는다.}',
      leaves: [['② 돌고래', '다쳐서 헤엄 못 치면<br>다른 돌고래들이 아래로 모인다'], ['③ 돌고래', '숨 쉴 수 있게<br>수면 위로 들어 올린다'], ['④ 코끼리', '쓰러지면 무리가<br>일으켜 세우려 한다']],
      say: ['<b>several animal species</b>(여러 동물) → 넓은 말 = {r:주제문}', '<b>dolphin, elephant</b>(특정 동물) → 구체적인 예 = {b:보충설명문}'] },

    { type: 'question', run: ['기출 지문으로 [1-3]', 'p.18'], src: '모의 응용', circled: true, small: true,
      passage: [
        { en: 'In children, / play [v:has] important functions / during development.', ko: '아이들에게 놀이는 성장하는 동안 중요한 기능을 한다.' },
        { en: 'From its earliest beginnings ((in infancy)), / play [v:is] a way / ((in which children [v:learn] about the world / and their place in it)).', ko: '유아기의 가장 이른 시작부터, 놀이는 아이들이 세상과 그 속에서 자신의 자리에 대해 배우는 방법이다.' },
        { en: 'Children’s play [v:serves] as a training ground / for [ger:developing] physical abilities / ― [[skills ((like [ger:walking], [ger:running], and [ger:jumping])) / ((that [v:are] necessary / for everyday [ger:living]))]].', ko: '아이들의 놀이는 걷기, 달리기, 뛰기처럼 일상생활에 필요한 신체 능력을 기르는 훈련장 역할을 한다.' },
        { en: 'Play also [v:allows] children / [ti:to try out] and [ti:learn] social behaviors / and [ti:to acquire] values and personality traits / ((that [v:will be] important / in adulthood)).', ko: '놀이는 또한 아이들이 사회적 행동을 시험해 보고 배우며, 어른이 되었을 때 중요할 가치관과 성격 특성을 얻게 해 준다.' }],
      qlist: [
        ['1', '소재: ① developing physical abilities　② importance of play in children　③ learning social behaviors', '②'],
        ['2', '①~④ 중 주제문은?', '①'],
        ['3', '주제: ① 창의적 생각 시도의 필요성　② 아이들 발달에서 놀이의 역할　③ 사람과 동물 놀이의 차이　④ 신체 능력이 놀이에 주는 영향　⑤ 발달 단계별 아이들의 필요', '②']] },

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
        { en: 'Early Native Americans / [v:had to make] everything / ((they [v:needed])).', ko: '초기 아메리카 원주민들은 필요한 모든 것을 직접 만들어야 했다.' },
        { en: 'What each tribe [v:used] / [ti:to make] tools and other things / [v:depended upon] / what they [v:found] around them.', ko: '각 부족이 도구와 다른 물건을 만드는 데 사용한 것은 주변에서 찾은 것에 따라 달랐다.' },
        { en: 'Also, / the things ((they [v:made])) / [v:fit] their lifestyle.', ko: '또한, 그들이 만든 물건들은 그들의 생활 방식에 맞았다.' },
        { en: 'Most tribes [v:spoke] their own language, / but [v:could communicate] / with other tribes.', ko: '대부분의 부족은 자신들만의 언어를 썼지만, 다른 부족과 의사소통할 수 있었다.' },
        { en: 'For example, / the people ((of the plains)), / [[who [v:traveled] a lot]], / [v:didn’t make] clay pots.', ko: '예를 들어, 이동을 많이 했던 평원 지역 사람들은 점토 항아리를 만들지 않았다.' },
        { en: 'Pots [v:were] too heavy / and [v:broke] too easily, / so they [v:made] containers / from animal skins.', ko: '항아리는 너무 무겁고 너무 쉽게 깨졌기 때문에, 그들은 동물 가죽으로 그릇을 만들었다.' }],
      qlist: [
        ['4', '소재: ① clay pots　② communication　③ Native American items', '③'],
        ['5', '①~⑥ 중 주제문은?', '①'],
        ['6', '①~⑥ 중 글의 전체 흐름과 관계없는 문장은?', '④']],
      vocab: [['tribe', '부족'], ['depend upon', '~에 달려 있다'], ['fit', '~에 맞다'], ['plain', '평원'], ['clay', '점토'], ['container', '그릇']] },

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

    { type: 'summary', run: ['UNIT 01', '오늘의 정리'], title: '{u:주제 찾는 순서}',
      items: ['반복되는 말에 {m:형광펜} → <b>소재</b>', '모든 문장이 공통으로 하는 말 생각하기 → <b>주제</b>',
              '그 말을 담은 가장 넓은 문장에 {t:빨간 물결} → <b class="red">주제문</b>',
              '나머지 문장에 {s:파란 밑줄} → <b class="blue">보충설명문</b> (이유·근거·예시)', '주제와 상관없는 문장은 {x:줄 긋기}'] },

    { type: 'exam', run: ['시험에서는', '미리 보기'], title: '오늘 배운 것, 시험에선 이렇게 나와요',
      rows: [['다음 글의 <b>주제</b>로 가장 적절한 것은?', '유형 02 주제 (p.68)'], ['다음 글의 <b>요지</b>로 가장 적절한 것은?', '유형 01 주장·요지 (p.64)'],
             ['다음 글에서 <b>전체 흐름과 관계 없는</b> 문장은?', '유형 05 흐름 무관 (p.82)']],
      say: ['세 유형 모두 출발은 같아요. {t:주제문}부터 찾기!'] },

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
      words: [['entire', '전체의'], ['improve', '나아지다'], ['species', '(생물의) 종'], ['survive', '살아남다'], ['function', '기능'], ['development', '발달, 성장'],
              ['physical', '신체의'], ['acquire', '얻다, 습득하다'], ['tribe', '부족'], ['depend upon', '~에 달려 있다'], ['lifestyle', '생활 방식'], ['container', '그릇, 용기']],
      note: { color: 'pink', text: '숙제<br>오늘 지문 MP3<br>따라 읽기 2번!', style: 'right:80px;bottom:56px;transform:rotate(2deg)' } }
  ]
};
