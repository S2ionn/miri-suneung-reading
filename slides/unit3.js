/* 미리 수능 영어 기초 독해 · Chapter 1 UNIT 03 (p.25~31)
   슬라이드 종류: cover · words · concept · question · analysis · tree · pair · exam · summary · html
   question 의 numbered: true 는 문장 앞에 1. 2. 3. / analysis 의 nonum: true 는 번호 없이
   표시 문법은 engine.html 의 notation 주석 참고 */
const UNIT = {
  id: 'unit3',
  look: 'v2',
  title: 'UNIT 03 주제문을 찾는 단서',
  slides: [
    { type: 'cover', chapter: 'Chapter 1 · 글의 주제 찾기', title: ['UNIT 03', '{t:주제문}을 찾는 단서'],
      book: '미리 수능 영어 기초 독해 · p.25~31' },

    { type: 'words', run: ['시작', '오늘 지문 단어 미리 보기'], title: '아는 단어는 뜻 말하기, 모르는 단어는 {r:✓} 표시', hide: true,
      words: [['essential', '필수적인'], ['attempt', '시도; 시도하다'], ['get rid of', '~을 없애다'], ['accomplish', '완수하다, 해내다'], ['vital', '필수적인'], ['well-being', '행복, 안녕, 복지'],
              ['familiar', '익숙한, 친숙한'], ['actual', '실제의, 사실상의'], ['judge', '판단하다; 추정하다'], ['donate', '기부하다'], ['special effect', '특수 효과'], ['pretend', '~인 척하다']] },

    { type: 'page', sec: ['1', '주장을 나타내는 표현'],
      blocks: [
        { talk: [['t', '앞에 나온 문제들을 풀어보니까 어때?<br>주제문이 왜 중요한지 알겠어?'], ['g', '네! 주제문을 찾으면 문제의 답도 금방 찾을 수 있더라고요.'], ['t', '그걸 벌써 알아내다니 제법인걸!<br>그럼, 주제문을 더 쉽고 빠르게 찾을 수 있는 방법이 있다는 걸 아니?<br>먼저, 주제문은 보통 글쓴이의 견해를 강하게 드러내기 때문에 주장을 나타내는 표현이 포함되거나 명령문인 경우가 많아.']] }],
      side: [{ h: '개념 정리', t: '주제문에는 글쓴이의 주장이나 생각이 강하게 드러나는 경우가 많다.<br>• ~해야 한다: have to, must, should, need to 등<br>• 중요하다: important, critical(대단히 중요한), necessary, essential, vital(필수적인) 등<br>• 생각이나 권유를 드러내는 표현: I feel that ~, I agree[disagree], Why don’t you ~ 등' }] },

    { type: 'page', sec: ['1', '주장을 나타내는 표현'],
      blocks: [
        { talk: [['g', '명령문은 어떤 건지 알겠는데, 주장을 나타내는 표현은 어떤 거예요?'], ['t', '‘~해야 한다, 중요하다, 필요하다’라는 의미를 갖는 표현들이야.<br>‘~라고 생각한다’라는 표현이나 권유를 나타내는 표현도 있어.<br>아래 문장들을 한번 볼까?']] },
        { pas: [{ en: '1. We have to find a way to help poor countries stand on their own two feet. <span class="src">모의 응용</span>' }, { p: 1, en: '2. It is essential to control the amount of food we eat for our health. <span class="src">모의 응용</span>' }, { p: 1, en: '3. I disagree with recent attempts to get rid of the national 55 mph speed limit.' }], src: '모의' }],
      side: [{ h: '해석 & 어휘', ko: '1. 우리는 가난한 나라들이 자립할 수 있도록 도울 방법을 찾아야 한다.<br>2. 건강을 위해서 우리가 먹는 음식의 양을 조절하는 것이 필수적이다.<br>3. 나는 전국적인 55mph 속도 제한을 없애려는 최근의 시도들에 대해 동의하지 않는다.', words: [['stand on one’s own two feet', '자립하다'], ['essential', '필수적인'], ['recent', '최근의'], ['attempt', '시도; 시도하다'], ['get rid of', '~을 없애다'], ['national', '전국적인; 국립의']] }] },

    { type: 'page', sec: ['1', '주장을 나타내는 표현'],
      blocks: [
        { talk: [['b', '아, 그러니까 필자의 주장이나 생각이 드러나는 표현이 들어간 문장을 찾으면 그게 주제문이라는 거군요?'], ['t', '항상 그런 건 아니지만 주제문일 가능성이 높지.<br>그럼 아래 문제를 풀어보면서 더 확인해보자.']] }] },
    { type: 'question', run: ['CHECK UP ①', 'p.26'], q: '다음 각 문장에서 주제문임을 알 수 있게 해주는 단서를 찾아 동그라미 치시오.', src: '모의 응용', numbered: true,
      passage: [
        { en: '{mark:[v:Focus]} on one task / at a time, / and you[v:’ll accomplish] each task better.', ko: '한 번에 하나의 과제에 집중하라. 그러면 각 과제를 더 잘 완수할 것이다.' },
        { en: 'Water [v:is] {mark:vital} / for the smooth function ((of our brain)).', ko: '물은 우리 뇌의 순조로운 기능을 위해 필수적이다.' },
        { en: '{mark:Why [v:don’t] you} [v:give] your old shoes or jacket / to the homeless?', ko: '낡은 신발과 재킷을 노숙자들에게 주는 게 어떤가요?' }],
      blanks: [['1', 'Focus (명령문)', 'r'], ['2', 'vital', 'r'], ['3', 'Why don’t you', 'r']],
      vocab: [['task', '과제, 일'], ['accomplish', '완수하다, 해내다'], ['vital', '필수적인'], ['smooth', '순조로운'], ['function', '기능'], ['the homeless', '노숙자']] },

    { type: 'page', sec: ['2', '앞의 내용을 반박하는 내용'],
      blocks: [
        { talk: [['t', '앞에서 살펴본 표현 말고도 주제문을 찾을 수 있는 단서가 더 있는데,<br>아래 문장들을 보면서 한번 찾아봐.']] },
        { pas: [{ en: '1. The foods we eat lead to our well-being. However, if we eat too much, the extra calories turn into fat and are stored in our bodies. <span class="src">모의 응용</span>' }, { p: 1, en: '2. Even though Hippocrates lived nearly 2,500 years ago, many of his ideas sound very familiar today.' }], src: '모의' }],
      side: [{ h: '해석 & 어휘', ko: '1. 우리가 먹는 음식은 우리의 행복으로 이어진다. 그러나 너무 많이 먹으면 남는 열량은 지방으로 바뀌어 체내에 저장된다.<br>2. 히포크라테스는 약 2,500년 전에 살았음에도 불구하고, 그의 생각 중 다수는 오늘날에도 아주 익숙하다.', words: [['lead to A', 'A로 이어지다'], ['well-being', '행복, 안녕, 복지'], ['extra', '여분의, 추가의'], ['store', '저장하다, 보관하다'], ['nearly', '약, 거의'], ['familiar', '익숙한, 친숙한']] }] },

    { type: 'page', sec: ['2', '앞의 내용을 반박하는 내용'],
      blocks: [
        { talk: [['g', '음 … 앞에 나온 내용을 반박하는 내용이 나온다는 게 공통점이네요!', 1], ['t', '와, 제법인데?<br>1번은 우리가 먹는 음식이 우리의 행복으로 이어진다고 하지만 However 다음에 ‘음식을 너무 많이 먹으면 지방으로 바뀐다’라는 내용이 나오지. 바로 이 부분이 주제에 해당한다고 볼 수 있어.', 1], ['g', '그렇다면 2번에서 글쓴이가 강조하려고 하는 건 ‘오늘날까지도 우리에게 익숙한 히포크라테스의 생각’인가요?', 1], ['t', '맞아. 이렇게 앞에 나온 내용을 반박함으로써 글쓴이는 말하고자 하는 내용을 강조하는 거야.', 1]] }],
      side: [{ h: '개념 정리', t: '바로 앞에 나온 내용을 반박하는 내용에 글쓴이가 말하고자 하는 핵심이 담겨 있다.<br>• 반박하는 문장에서 볼 수 있는 접속사: but, however, on the other hand, nevertheless, while, although, even though 등' }] },
    { type: 'question', run: ['CHECK UP ②', 'p.27'], q: '다음 각 문장에서 주제문임을 알 수 있게 해주는 단서를 찾아 동그라미 치시오.', src: '모의 응용', numbered: true,
      passage: [
        { en: 'Fear ((of sharks)) [v:has kept] many pool swimmers / from [ger:testing] the ocean water. / {mark:However}, / the actual chance ((of [ger:being attacked] by a shark)) [v:is] very small.', ko: '상어에 대한 두려움은 수영장에서 수영하는 사람들 다수가 바닷물을 시험해보는 것을 막아왔다. (바다에서 수영해보지 못하게 했다.) 하지만, 상어에게 공격당할 실제 가능성은 아주 적다.' },
        { en: '{mark:Although} televisions, the internet, and computers [v:are] all over the world, / different countries [v:have] different names / for them.', ko: '텔레비전, 인터넷, 컴퓨터가 세계 도처에 있지만, 나라마다 그것들에 각기 다른 이름을 쓴다.' }],
      blanks: [['1', 'However', 'r'], ['2', 'Although', 'r']],
      vocab: [['fear', '두려움'], ['keep A from v-ing', 'A가 v하는 것을 막다'], ['actual', '실제의, 사실상의']] },

    { type: 'page', sec: ['3', '요약과 결론'],
      blocks: [
        { talk: [['t', '이젠 주제문을 찾을 수 있는 세 번째 단서를 알아볼 차례야.<br>아래 문장들을 읽어보자.']] },
        { pas: [{ en: '1. Therefore, judging whether something is right or wrong is based on individual societies’ beliefs. <span class="src">모의</span>' }, { p: 1, en: '2. From these facts, we can see that sound can be carried to the ear by various materials.' }], src: '모의 응용' },
        { talk: [['b', '두 문장 모두 글의 결론 부분에 해당하는 것 같아요.<br>앞의 내용을 토대로 결론을 내리고 있는 거죠?', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '1. 그러므로 어떤 것이 옳고 그른지 판단하는 것은 개별 사회의 신념에 근거한다.<br>2. 이러한 사실로부터, 우리는 소리가 다양한 물질을 통해 귀로 전달될 수 있다는 것을 알 수 있다.', words: [['judge', '판단하다; 추정하다'], ['whether', '~인지'], ['be based on', '~에 근거하다'], ['individual', '개별의; 개인의'], ['fact', '사실'], ['carry', '전달하다; 나르다'], ['various', '다양한'], ['material', '물질; 원료; 재료']] }] },

    { type: 'page', sec: ['3', '요약과 결론'],
      blocks: [
        { talk: [['t', '맞았어! 이렇게 글의 마지막 부분에 와서 지문의 내용에 대해 결론을 내리거나 내용 전체를 요약하는 문장은 주제문일 가능성이 아주 높아.']] }],
      side: [{ h: '개념 정리', t: '앞의 내용을 요약하는 문장이 주제문일 가능성이 높다.<br>• 결론을 내릴 때 쓰는 접속사: therefore, so, as a result, consequently(그 결과), thus(따라서), hence(이런 이유로), ultimately(결국) 등' }] },
    { type: 'question', run: ['CHECK UP ③', 'p.28'], q: '다음 글을 읽고 주제문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true, small: true,
      passage: [
        { en: 'Some people [v:need] money / more than we [v:do].', ko: '어떤 사람들은 우리가 필요로 하는 것보다 돈을 더 많이 필요로 한다.' },
        { en: 'For example, / some people [v:have lost] their homes / due to natural disasters or war.', ko: '예를 들어, 어떤 이들은 자연재해나 전쟁 때문에 집을 잃었다.' },
        { en: 'Now, / I [v:know] / that some kids [v:might not want] / [ti:to give up] their birthday presents, / and I [v:understand].', ko: '자, 나는 몇몇 아이들이 자신의 생일 선물을 포기하길 원하지 않을 수도 있다는 것을 알고, 이해한다.' },
        { en: 'However, / [v:remember] / that we [v:can live] / without new toys or games, / but everyone [v:needs] [ti:to eat].', ko: '하지만, 우리는 새로운 장난감이나 게임 없이도 살 수 있지만 모두가 먹어야 한다는 것을 기억하라.' },
        { en: '{mark:So}, / we {mark:[v:should tell]} our friends and family / [ti:to donate] money to a charity / instead of [ger:buying] us presents.', ko: '따라서, 우리는 친구들과 가족들에게 우리의 선물을 사주는 대신 돈을 자선단체에 기부하라고 말해야 한다.' }],
      blanks: [['주제문', '⑤', 'r']],
      vocab: [['due to A', 'A 때문에'], ['natural disaster', '자연재해'], ['give up', '포기하다, 단념하다'], ['present', '선물'], ['donate', '기부하다'], ['charity', '자선단체']] },

    { type: 'analysis', run: ['CHECK UP ③', '같이 읽어 보기'], title: '마지막에 So로 결론을 내리는 글', circled: true,
      rows: [
        { text: '어떤 사람들은 우리보다 돈이 더 필요하다.', role: 's', note: '상황', nc: 'b' },
        { text: '예를 들어, 자연재해나 전쟁으로 집을 잃은 사람들이 있다.', role: 's', note: '예시', nc: 'b' },
        { text: '생일 선물을 포기하고 싶지 않은 마음도 이해한다.', role: 's', note: '반대 입장', nc: 'b' },
        { text: '하지만, 장난감 없이는 살아도 먹지 않고는 못 산다는 것을 기억하라.', role: 's', note: '반박', nc: 'b' },
        { text: '{r:그러니}, 선물 대신 자선단체에 기부해 달라고 말{r:해야 한다}.', role: 't', note: '주제문', nc: 'r' }],
      verdict: '→ 결론(So)과 주장(should)이 함께! 주제문 ⑤',
      say: ['{g:④도 However 뒤에 오지만, 글쓴이가 바라는 행동은 ⑤에서 결론으로 나와요.}'] },

    { type: 'page', sec: ['4', '질문에 대한 답변'],
      blocks: [
        { talk: [['t', '마지막 네 번째 단서를 알아볼까?<br>글을 읽다 보면 무언가에 대한 질문을 하는 걸 볼 수 있는데, 지문 내에서 그 질문에 대한 답이 주어진다면 그게 바로 주제문에 해당할 가능성이 높아.<br>아래 예를 살펴보자.']] },
        { pas: [{ en: 'Have you ever wondered how movies set in the winter can be filmed in the summer? The answer to this question is special effects. Special effects help make the movies seem more realistic.' }], src: '모의' },
        { talk: [['t', '혹시 이 뒤에 이어질 내용이 뭔지 예상할 수 있겠니?']] }],
      side: [{ h: '해석 & 어휘', ko: '겨울이 배경인 영화들이 어떻게 여름에 촬영될 수 있는지 궁금해 한 적이 있는가? 이 질문에 대한 대답은 특수 효과이다. 특수 효과는 영화를 더 현실적으로 보이게 하는 데 도움을 준다.', words: [['set', '(영화·연극의) 배경[무대]을 설정하다'], ['special effect', '특수 효과'], ['realistic', '현실적인']] }] },

    { type: 'page', sec: ['4', '질문에 대한 답변'],
      blocks: [
        { talk: [['g', '음, 주제문은 두 번째 문장이고, 주제문을 구체적으로 설명하는 내용이 이어져야 하니 ‘특수 효과를 사용한 영화의 예’가 나올 것 같아요.']] },
        { pas: [{ en: 'As an example, snow is made by machines in Hollywood. The 1946 film, <i>It’s a Wonderful Life</i>, shows snow produced with special effects. The movie was actually filmed in the summer. Another example is rain. Rather than waiting around for the rain to fall, Hollywood creates its own.' }], src: '모의 응용' },
        { talk: [['t', '네 말이 맞았어! 주제문만 보고도 글 전체의 내용을 예상할 수 있다니,<br>왜 주제문을 찾는 게 중요한지 확실히 알 수 있겠지?']] }],
      side: [{ h: '해석 & 어휘', ko: '한 예로, 할리우드에서 눈은 기계로 만들어진다. 1946년 영화 &lt;멋진 인생&gt;은 특수 효과로 만들어진 눈을 보여준다. 그 영화는 실제로는 여름에 촬영되었다. 또 다른 예는 비이다. 할리우드는 비가 내릴 때까지 그냥 기다리기보다는, 스스로 비를 만들어낸다.', words: [['wait around', '(특별히 하는 일 없이) 그냥 기다리다']] }] },
    { type: 'question', run: ['기출 지문으로 [1-3]', 'p.30'], src: '모의 응용', circled: true, small: true, split: true, qsize: 27,
      passage: [
        { en: 'Many people [v:like] / [ti:to have] a full calendar.', ko: '많은 사람들은 꽉 찬 일정표를 갖고 싶어 한다.' },
        { en: 'How about you?', ko: '당신은 어떤가?' },
        { en: 'When you [v:find] / there [v:is] blank space on your calendar, / [v:are] you uneasy about it?', ko: '일정표에 공백이 있는 걸 발견했을 때, 그것에 대해 불안해하는가?' },
        { en: '[v:Get] comfortable / about [ger:having] unscheduled time / because important activities often [v:take] more time / than you [v:expected].', ko: '중요한 활동은 종종 예상했던 것보다 더 많은 시간이 걸리므로 미리 계획되지 않은 시간을 갖는 것에 대해 편하게 생각하라.' },
        { en: 'Unscheduled time [v:leaves] room / for important events and other surprises.', ko: '미리 계획되지 않은 시간은 중요한 일이나 다른 놀라운 상황을 위한 여지를 남겨둔다.' },
        { en: 'Unscheduled time [v:protects] you / when a project [v:takes] longer / than you [v:expected].', ko: '계획되지 않은 시간은 프로젝트가 예상했던 것보다 더 오래 걸릴 때 당신을 보호해준다.' }],
      qlist: [
        ['1', '소재: ① a full calendar　② unscheduled time　③ important activities', '②'],
        ['2', '①~⑥ 중 글쓴이의 주장이 가장 강하게 드러나는 문장은?', '④'],
        ['3', '주제: ① the efficiency of a tight schedule　② the necessity of having unscheduled time　③ the importance of finishing work in time　④ difficulties in time management　⑤ efforts to reduce unscheduled time', '②']],
      vocab: [['calendar', '일정표; 달력'], ['uneasy', '불안한'], ['unscheduled', '미리 계획되지 않은'], ['expect', '예상하다, 기대하다'], ['leave room for', '~의 여지를 남기다'], ['[선택지]', ''], ['efficiency', '효율성, 능률'], ['tight', '빠듯한; 꽉 조이는'], ['necessity', '필요성'], ['management', '관리']] },

    { type: 'pair', run: ['짝 활동', '기출 [1-3]'], title: '둘이 나눠서 읽어 보기', a: '① · ③ · ⑤ 문장', b: '② · ④ · ⑥ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 주제문의 {r:단서}에 동그라미, 주제문에 {t:빨간 물결}'] },

    { type: 'analysis', run: ['기출 [1-3]', '같이 읽어 보기'], title: '질문 두 번, 그다음 명령문', circled: true,
      rows: [
        { text: '많은 사람들이 일정표가 꽉 차 있는 것을 좋아한다.', role: 's', note: '많은 사람들', nc: 'b' },
        { text: '당신은 어떤가?', role: 's', note: '질문', nc: 'b' },
        { text: '일정표에 빈칸이 있으면 불안한가?', role: 's', note: '질문', nc: 'b' },
        { text: '계획되지 않은 시간을 갖는 것을 {r:편하게 여겨라}.', role: 't', note: '주제문 (명령문)', nc: 'r' },
        { text: '계획되지 않은 시간은 중요한 일과 뜻밖의 일을 위한 여지를 남긴다.', role: 's', note: '이유 1', nc: 'b' },
        { text: '계획되지 않은 시간은 일이 길어질 때 당신을 지켜 준다.', role: 's', note: '이유 2', nc: 'b' }],
      verdict: '→ 1번 ②　2번 ④　3번 ②',
      say: ['{g:②, ③의 질문에 대한 글쓴이의 답이 ④예요.}'] },

    { type: 'question', run: ['기출 지문으로 [4-6]', 'p.31'], src: '모의 응용', circled: true, small: true, split: true, qsize: 27,
      passage: [
        { en: 'When you [v:cross] paths / with a stranger, / how [v:do] you [v:react]?', ko: '낯선 사람과 우연히 마주칠 때 당신은 어떻게 반응하는가?' },
        { en: 'You probably [v:look away] / or [v:pretend] / you [v:are looking] at something else.', ko: '아마도 눈길을 돌리거나 다른 무언가를 보고 있는 척할 것이다.' },
        { en: 'Well, / why [v:don’t] you [v:give] them a big smile / instead?', ko: '자, 그 대신 그들에게 크게 미소를 보내는 것은 어떤가?' },
        { en: 'It [v:does not cost] you anything, / and it[v:’s] a lot more fun / than [ger:pretending] you[v:’re] not there.', ko: '그것은 비용이 전혀 들지 않고, 거기 없는 척하는 것보다 훨씬 더 재미있다.' },
        { en: 'When you [v:smile] at people ((who [v:are not expecting] it)), / some people [v:blush], / and others [v:are] surprised and [v:smile] back.', ko: '예상하지 못하고 있는 사람에게 미소를 지을 때, 어떤 이들은 얼굴이 붉어지고 다른 이들은 놀라며 미소를 지어준다.' },
        { en: 'And it [v:makes] you / feel all warm inside.', ko: '그리고 그것은 당신의 마음속을 온통 따뜻하게 느끼게 해준다.' }],
      qlist: [
        ['4', '소재: ① crossing paths　② smiling at strangers　③ feeling warm inside', '②'],
        ['5', '①~⑥ 중 글쓴이의 주장이 가장 강하게 드러나는 문장은?', '③'],
        ['6', '주장: ① 어려움에 처한 사람을 외면하지 마라　② 작은 선물에도 감사하는 마음을 가져라　③ 낯선 사람과 마주치면 먼저 미소를 지어라　④ 대화를 할 때는 상대방과 시선을 맞추어라　⑤ 억지웃음으로 상대방을 불편하게 하지 마라', '③']],
      vocab: [['cross paths', '(우연히) 마주치다'], ['react', '반응하다'], ['look away', '눈길을 돌리다'], ['pretend', '~인 척하다'], ['cost', '비용이 들다; 값, 비용'], ['blush', '얼굴을 붉히다']] },

    { type: 'pair', run: ['짝 활동', '기출 [4-6]'], title: '둘이 나눠서 읽어 보기', a: '① · ③ · ⑤ 문장', b: '② · ④ · ⑥ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 주제문의 {r:단서}에 동그라미, 주제문에 {t:빨간 물결}'] },

    { type: 'analysis', run: ['기출 [4-6]', '같이 읽어 보기'], title: '질문하고, 권유하고, 이유를 대는 글', circled: true,
      rows: [
        { text: '낯선 사람과 마주칠 때, 당신은 어떻게 반응하는가?', role: 's', note: '질문', nc: 'b' },
        { text: '아마 눈길을 돌리거나 다른 것을 보는 척할 것이다.', role: 's', note: '보통의 반응', nc: 'b' },
        { text: '자, 대신 활짝 웃어 주는 {r:게 어떤가}?', role: 't', note: '주제문 (권유)', nc: 'r' },
        { text: '돈도 안 들고, 없는 척하는 것보다 훨씬 재미있다.', role: 's', note: '이유 1', nc: 'b' },
        { text: '어떤 사람은 얼굴을 붉히고, 어떤 사람은 놀라서 미소로 답한다.', role: 's', note: '이유 2', nc: 'b' },
        { text: '그리고 당신의 마음속이 따뜻해진다.', role: 's', note: '이유 3', nc: 'b' }],
      verdict: '→ 4번 ②　5번 ③　6번 ③',
      say: ['{g:Why don’t you ~?는 권유하는 표현, 단서 ①이에요.}'] },

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 03'], title: '지문에 나온 중요 단어',
      words: [['attempt', '시도; 시도하다'], ['accomplish', '완수하다, 해내다'], ['function', '기능'], ['extra', '여분의, 추가의'], ['actual', '실제의, 사실상의'], ['individual', '개별의; 개인의'],
              ['various', '다양한'], ['charity', '자선단체'], ['realistic', '현실적인'], ['uneasy', '불안한'], ['react', '반응하다'], ['blush', '얼굴을 붉히다']] }
  ]
};
