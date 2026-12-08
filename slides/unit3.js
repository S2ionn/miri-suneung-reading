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
      words: [['essential', '필수적인'], ['attempt', '시도'], ['get rid of', '~을 없애다'], ['accomplish', '완수하다'], ['vital', '필수적인'], ['well-being', '행복, 안녕'],
              ['familiar', '익숙한'], ['actual', '실제의'], ['judge', '판단하다'], ['donate', '기부하다'], ['special effect', '특수 효과'], ['pretend', '~인 척하다']] },

    { type: 'tree', run: ['UNIT 03', '오늘 배울 것'], title: '{u:주제문을 찾는 단서 네 가지}',
      top: '{t:주제문}의 단서',
      leaves: [['1 주장', '~해야 한다, 중요하다<br>명령문'], ['2 반박', 'However, But<br>뒤의 내용'], ['3 요약, 결론', '앞 내용을 정리하는<br>Therefore, So'], ['4 질문의 답', '질문 바로 뒤에<br>나오는 답']] },

    { type: 'question', run: ['단서 ① 주장을 나타내는 표현', 'p.25'], q: '다음 문장에서 글쓴이의 주장이 드러나는 표현을 찾으시오.', src: '모의 응용', numbered: true,
      passage: [
        { en: 'We {mark:[v:have to] find} a way / [ti:to help] poor countries / stand on their own two feet.', ko: '우리는 가난한 나라들이 자립할 수 있도록 도울 방법을 찾아야 한다.' },
        { en: 'It [v:is] {mark:essential} / [ti:to control] the amount ((of food ((we [v:eat])))) / for our health.', ko: '건강을 위해서 우리가 먹는 음식의 양을 조절하는 것이 필수적이다.' },
        { en: '{mark:I [v:disagree]} with recent attempts / [ti:to get rid of] the national 55 mph speed limit.', ko: '나는 전국적인 55mph 속도 제한을 없애려는 최근의 시도들에 대해 동의하지 않는다.' }],
      vocab: [['stand on one’s own two feet', '자립하다'], ['essential', '필수적인'], ['attempt', '시도'], ['get rid of', '~을 없애다'], ['national', '전국적인']] },

    { type: 'concept', run: ['개념 정리 ①', 'p.25'], title: '주제문에는 글쓴이의 {r:주장}이나 {r:생각}이 강하게 드러난다',
      sheet: { mt: 16, size: 30, text: '{r:~해야 한다}　have to, must, should, need to<br>{r:중요하다}　important, critical(대단히 중요한), necessary, essential, vital(필수적인)<br>{r:생각이나 권유}　I feel that ~, I agree[disagree], Why don’t you ~<br>{r:명령문}　동사원형으로 시작하는 문장' },
      say: ['이런 표현이 들어간 문장은 {t:주제문}일 가능성이 높아요. 항상 그런 건 아니에요.'] },

    { type: 'question', run: ['CHECK UP ①', 'p.26'], q: '다음 각 문장에서 주제문임을 알 수 있게 해주는 단서를 찾아 동그라미 치시오.', src: '모의 응용', numbered: true,
      passage: [
        { en: '{mark:[v:Focus]} on one task / at a time, / and you[v:’ll accomplish] each task better.', ko: '한 번에 한 가지 과제에 집중하라, 그러면 각 과제를 더 잘 해낼 것이다.' },
        { en: 'Water [v:is] {mark:vital} / for the smooth function ((of our brain)).', ko: '물은 뇌가 순조롭게 기능하는 데 필수적이다.' },
        { en: '{mark:Why [v:don’t] you} [v:give] your old shoes or jacket / to the homeless?', ko: '낡은 신발이나 재킷을 노숙자에게 주는 게 어때?' }],
      blanks: [['1', 'Focus (명령문)', 'r'], ['2', 'vital', 'r'], ['3', 'Why don’t you', 'r']],
      vocab: [['task', '과제, 일'], ['accomplish', '완수하다'], ['vital', '필수적인'], ['smooth', '순조로운'], ['function', '기능'], ['the homeless', '노숙자']] },

    { type: 'question', run: ['단서 ② 앞의 내용을 반박하는 내용', 'p.26'], q: '두 문장에서 글쓴이가 강조하는 부분은 어디일까?', src: '모의 응용', numbered: true,
      passage: [
        { en: 'The foods ((we [v:eat])) [v:lead] to our well-being. / {mark:However}, / if we [v:eat] too much, / the extra calories [v:turn] into fat / and [v:are stored] in our bodies.', ko: '우리가 먹는 음식은 우리의 행복으로 이어진다. 그러나 너무 많이 먹으면 남는 열량은 지방으로 바뀌어 체내에 저장된다.' },
        { en: '{mark:Even though} Hippocrates [v:lived] / nearly 2,500 years ago, / many ((of his ideas)) [v:sound] very familiar today.', ko: '히포크라테스는 약 2,500년 전에 살았음에도 불구하고, 그의 생각 중 다수는 오늘날에도 아주 익숙하다.' }],
      vocab: [['lead to A', 'A로 이어지다'], ['well-being', '행복, 안녕'], ['extra', '여분의'], ['store', '저장하다'], ['nearly', '약, 거의'], ['familiar', '익숙한']] },

    { type: 'analysis', run: ['단서 ②', '같이 읽어 보기'], title: '반박하는 말 뒤에 핵심이 있다', nonum: true,
      rows: [
        { text: '1. 우리가 먹는 음식은 우리의 행복으로 이어진다.', note: '앞의 내용', nc: 'g' },
        { text: '{r:그러나} 너무 많이 먹으면 남는 열량은 지방으로 바뀐다.', role: 't', note: '강조', nc: 'r' },
        { text: '2. 히포크라테스는 약 2,500년 전에 살았음{r:에도 불구하고},', note: '앞의 내용', nc: 'g' },
        { text: '그의 생각 중 다수는 오늘날에도 아주 익숙하다.', role: 't', note: '강조', nc: 'r' }],
      verdict: '→ 앞의 내용을 반박하면서 하고 싶은 말을 강조해요',
      say: ['{g:2번에서 강조하는 것은 ‘오늘날까지도 익숙한 히포크라테스의 생각’이에요.}'] },

    { type: 'concept', run: ['개념 정리 ②', 'p.27'], title: '바로 앞의 내용을 {r:반박}하는 내용에 핵심이 담겨 있다',
      sheet: { mt: 16, size: 32, text: '{r:반박하는 문장에서 볼 수 있는 접속사}<br>but, however, on the other hand, nevertheless,<br>while, although, even though' },
      say: ['이 말들이 보이면 그 {t:뒤}를 주의 깊게 읽어요.'] },

    { type: 'question', run: ['CHECK UP ②', 'p.27'], q: '다음 각 문장에서 주제문임을 알 수 있게 해주는 단서를 찾아 동그라미 치시오.', src: '모의 응용', numbered: true,
      passage: [
        { en: 'Fear ((of sharks)) [v:has kept] many pool swimmers / from [ger:testing] the ocean water. / {mark:However}, / the actual chance ((of [ger:being attacked] by a shark)) [v:is] very small.', ko: '상어에 대한 두려움 때문에 많은 수영장 이용자들이 바닷물에 들어가 보지 못했다. 그러나 실제로 상어에게 공격받을 가능성은 아주 작다.' },
        { en: '{mark:Although} televisions, the internet, and computers [v:are] all over the world, / different countries [v:have] different names / for them.', ko: '텔레비전, 인터넷, 컴퓨터는 전 세계에 있지만, 나라마다 그것들을 부르는 이름이 다르다.' }],
      blanks: [['1', 'However', 'r'], ['2', 'Although', 'r']],
      vocab: [['fear', '두려움'], ['keep A from v-ing', 'A가 v하는 것을 막다'], ['actual', '실제의']] },

    { type: 'question', run: ['단서 ③ 요약과 결론', 'p.28'], q: '두 문장은 글의 어느 부분에 나올까?', src: '모의 응용', numbered: true,
      passage: [
        { en: '{mark:Therefore}, / [ger:judging] ((whether something [v:is] right or wrong)) / [v:is based] on individual societies’ beliefs.', ko: '그러므로 어떤 것이 옳고 그른지 판단하는 것은 개별 사회의 신념에 근거한다.' },
        { en: '{mark:From these facts}, / we [v:can see] / that sound [v:can be carried] to the ear / by various materials.', ko: '이러한 사실로부터, 우리는 소리가 다양한 물질을 통해 귀로 전달될 수 있다는 것을 알 수 있다.' }],
      blanks: [['위치', '글의 마지막, 결론', 'r']],
      vocab: [['judge', '판단하다'], ['whether', '~인지'], ['be based on', '~에 근거하다'], ['individual', '개별의'], ['carry', '전달하다'], ['material', '물질']] },

    { type: 'concept', run: ['개념 정리 ③', 'p.28'], title: '결론을 내리거나 {r:요약}하는 문장은 주제문일 가능성이 높다',
      sheet: { mt: 16, size: 32, text: '{r:결론을 내릴 때 쓰는 접속사}<br>therefore, so, as a result, consequently(그 결과),<br>thus(따라서), hence(이런 이유로), ultimately(결국)' },
      say: ['글의 {r:마지막}에서 앞의 내용을 정리하는 문장을 찾아요.'] },

    { type: 'question', run: ['CHECK UP ③', 'p.28'], q: '다음 글을 읽고 주제문을 찾아 번호를 쓰시오.', src: '모의 응용', circled: true, small: true,
      passage: [
        { en: 'Some people [v:need] money / more than we [v:do].', ko: '어떤 사람들은 우리보다 돈이 더 필요하다.' },
        { en: 'For example, / some people [v:have lost] their homes / due to natural disasters or war.', ko: '예를 들어, 어떤 사람들은 자연재해나 전쟁 때문에 집을 잃었다.' },
        { en: 'Now, / I [v:know] / that some kids [v:might not want] / [ti:to give up] their birthday presents, / and I [v:understand].', ko: '이제, 나는 어떤 아이들은 생일 선물을 포기하고 싶지 않을 수도 있다는 것을 알고, 이해한다.' },
        { en: 'However, / [v:remember] / that we [v:can live] / without new toys or games, / but everyone [v:needs] [ti:to eat].', ko: '하지만, 우리는 새 장난감이나 게임 없이 살 수 있어도 모든 사람은 먹어야 한다는 것을 기억하라.' },
        { en: '{mark:So}, / we {mark:[v:should tell]} our friends and family / [ti:to donate] money to a charity / instead of [ger:buying] us presents.', ko: '그러니, 우리는 친구와 가족에게 우리에게 선물을 사 주는 대신 자선단체에 돈을 기부하라고 말해야 한다.' }],
      blanks: [['주제문', '⑤', 'r']],
      vocab: [['due to A', 'A 때문에'], ['natural disaster', '자연재해'], ['give up', '포기하다'], ['donate', '기부하다'], ['charity', '자선단체']] },

    { type: 'analysis', run: ['CHECK UP ③', '같이 읽어 보기'], title: '마지막에 So로 결론을 내리는 글', circled: true,
      rows: [
        { text: '어떤 사람들은 우리보다 돈이 더 필요하다.', role: 's', note: '상황', nc: 'b' },
        { text: '예를 들어, 자연재해나 전쟁으로 집을 잃은 사람들이 있다.', role: 's', note: '예시', nc: 'b' },
        { text: '생일 선물을 포기하고 싶지 않은 마음도 이해한다.', role: 's', note: '반대 입장', nc: 'b' },
        { text: '하지만, 장난감 없이는 살아도 먹지 않고는 못 산다는 것을 기억하라.', role: 's', note: '반박', nc: 'b' },
        { text: '{r:그러니}, 선물 대신 자선단체에 기부해 달라고 말{r:해야 한다}.', role: 't', note: '주제문', nc: 'r' }],
      verdict: '→ 결론(So)과 주장(should)이 함께! 주제문 ⑤',
      say: ['{g:④도 However 뒤에 오지만, 글쓴이가 바라는 행동은 ⑤에서 결론으로 나와요.}'] },

    { type: 'question', run: ['단서 ④ 질문에 대한 답변', 'p.29'], q: '주제문을 찾고, 뒤에 이어질 내용을 예상해 보시오.', src: '모의', circled: true,
      passage: [
        { en: '{mark:Have you ever [v:wondered]} / how movies ((set in the winter)) [v:can be filmed] / in the summer?', ko: '겨울이 배경인 영화들이 어떻게 여름에 촬영될 수 있는지 궁금해 한 적이 있는가?' },
        { en: 'The answer ((to this question)) [v:is] special effects.', ko: '이 질문에 대한 대답은 특수 효과이다.' },
        { en: 'Special effects [v:help] / make the movies seem more realistic.', ko: '특수 효과는 영화를 더 현실적으로 보이게 하는 데 도움을 준다.' }],
      blanks: [['주제문', '②', 'r'], ['이어질 내용', '특수 효과를 사용한 영화의 예', 'b']],
      vocab: [['set', '(영화의) 배경을 설정하다'], ['special effect', '특수 효과'], ['realistic', '현실적인']] },

    { type: 'question', run: ['단서 ④ 질문에 대한 답변', 'p.29 이어지는 내용'], src: '모의 응용', circled: true,
      passage: [
        { en: 'As an example, / snow [v:is made] by machines / in Hollywood.', ko: '한 예로, 할리우드에서 눈은 기계로 만들어진다.' },
        { en: 'The 1946 film, It’s a Wonderful Life, / [v:shows] snow ((produced with special effects)).', ko: '1946년 영화 <멋진 인생>은 특수 효과로 만들어진 눈을 보여준다.' },
        { en: 'The movie [v:was] actually [v:filmed] / in the summer.', ko: '그 영화는 실제로는 여름에 촬영되었다.' },
        { en: 'Another example [v:is] rain.', ko: '또 다른 예는 비이다.' },
        { en: 'Rather than [ger:waiting] around / for the rain [ti:to fall], / Hollywood [v:creates] its own.', ko: '할리우드는 비가 내릴 때까지 그냥 기다리기보다는, 스스로 비를 만들어낸다.' }],
      blanks: [['예시 1', '눈', 'b'], ['예시 2', '비', 'b']],
      vocab: [['wait around', '(하는 일 없이) 그냥 기다리다'], ['rather than', '~보다는']] },

    { type: 'concept', run: ['개념 정리 ④', 'p.29'], title: '글 속 {r:질문}에 대한 {r:답}이 주제문일 가능성이 높다',
      sheet: { mt: 16, size: 32, text: '{c:질문} 겨울 영화를 어떻게 여름에 찍을까?<br>{t:답 = 주제문} 그 답은 특수 효과이다.<br>{s:보충설명} 예시 1 눈, 예시 2 비' },
      say: ['주제문만 보고도 글 전체의 내용을 예상할 수 있어요.'] },

    { type: 'question', run: ['기출 지문으로 [1-3]', 'p.30'], src: '모의 응용', circled: true, small: true, split: true, qsize: 27,
      passage: [
        { en: 'Many people [v:like] / [ti:to have] a full calendar.', ko: '많은 사람들이 일정표가 꽉 차 있는 것을 좋아한다.' },
        { en: 'How about you?', ko: '당신은 어떤가?' },
        { en: 'When you [v:find] / there [v:is] blank space on your calendar, / [v:are] you uneasy about it?', ko: '일정표에 빈칸이 있는 것을 발견하면, 그것 때문에 불안한가?' },
        { en: '[v:Get] comfortable / about [ger:having] unscheduled time / because important activities often [v:take] more time / than you [v:expected].', ko: '중요한 활동은 종종 예상보다 시간이 더 걸리기 때문에, 계획되지 않은 시간을 갖는 것을 편하게 여겨라.' },
        { en: 'Unscheduled time [v:leaves] room / for important events and other surprises.', ko: '계획되지 않은 시간은 중요한 일과 다른 뜻밖의 일을 위한 여지를 남긴다.' },
        { en: 'Unscheduled time [v:protects] you / when a project [v:takes] longer / than you [v:expected].', ko: '계획되지 않은 시간은 프로젝트가 예상보다 오래 걸릴 때 당신을 지켜 준다.' }],
      qlist: [
        ['1', '소재: ① a full calendar　② unscheduled time　③ important activities', '②'],
        ['2', '①~⑥ 중 글쓴이의 주장이 가장 강하게 드러나는 문장은?', '④'],
        ['3', '주제: ① the efficiency of a tight schedule　② the necessity of having unscheduled time　③ the importance of finishing work in time　④ difficulties in time management　⑤ efforts to reduce unscheduled time', '②']],
      vocab: [['uneasy', '불안한'], ['unscheduled', '미리 계획되지 않은'], ['leave room for', '~의 여지를 남기다'], ['efficiency', '효율성'], ['tight', '빠듯한'], ['necessity', '필요성']] },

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
        { en: 'When you [v:cross] paths / with a stranger, / how [v:do] you [v:react]?', ko: '낯선 사람과 마주칠 때, 당신은 어떻게 반응하는가?' },
        { en: 'You probably [v:look away] / or [v:pretend] / you [v:are looking] at something else.', ko: '당신은 아마 눈길을 돌리거나 다른 것을 보고 있는 척할 것이다.' },
        { en: 'Well, / why [v:don’t] you [v:give] them a big smile / instead?', ko: '자, 대신 그들에게 활짝 웃어 주는 게 어떤가?' },
        { en: 'It [v:does not cost] you anything, / and it[v:’s] a lot more fun / than [ger:pretending] you[v:’re] not there.', ko: '그것은 아무 비용도 들지 않고, 그 자리에 없는 척하는 것보다 훨씬 더 재미있다.' },
        { en: 'When you [v:smile] at people ((who [v:are not expecting] it)), / some people [v:blush], / and others [v:are] surprised and [v:smile] back.', ko: '그것을 예상하지 못한 사람들에게 미소를 지으면, 어떤 사람들은 얼굴을 붉히고, 다른 사람들은 놀라서 미소로 답한다.' },
        { en: 'And it [v:makes] you / feel all warm inside.', ko: '그리고 그것은 당신의 마음속을 따뜻하게 만든다.' }],
      qlist: [
        ['4', '소재: ① crossing paths　② smiling at strangers　③ feeling warm inside', '②'],
        ['5', '①~⑥ 중 글쓴이의 주장이 가장 강하게 드러나는 문장은?', '③'],
        ['6', '주장: ① 어려움에 처한 사람을 외면하지 마라　② 작은 선물에도 감사하는 마음을 가져라　③ 낯선 사람과 마주치면 먼저 미소를 지어라　④ 대화를 할 때는 상대방과 시선을 맞추어라　⑤ 억지웃음으로 상대방을 불편하게 하지 마라', '③']],
      vocab: [['cross paths', '(우연히) 마주치다'], ['react', '반응하다'], ['look away', '눈길을 돌리다'], ['pretend', '~인 척하다'], ['cost', '비용이 들다'], ['blush', '얼굴을 붉히다']] },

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

    { type: 'summary', run: ['UNIT 03', '오늘의 정리'], title: '{u:주제문을 찾는 단서}',
      items: ['{r:주장} have to, must, should, important, essential, vital, Why don’t you ~, 명령문',
              '{r:반박} but, however, although, even though 뒤의 내용',
              '{r:요약, 결론} therefore, so, as a result, thus 로 시작하는 문장',
              '{r:질문의 답} 글 속 질문 바로 뒤에 나오는 답',
              '단서를 찾으면 {c:동그라미}, 주제문에는 {t:빨간 물결}'] },

    { type: 'exam', run: ['시험에서는', '미리 보기'], title: '오늘 푼 문제, 시험에선 이렇게 나와요',
      rows: [['다음 글에서 <b>필자가 주장하는 바</b>로 가장 적절한 것은?', '유형 01 주장·요지 (p.64)'], ['다음 글의 <b>요지</b>로 가장 적절한 것은?', '유형 01 주장·요지 (p.64)'],
             ['다음 글의 <b>주제</b>로 가장 적절한 것은?', '유형 02 주제 (p.68)']],
      say: ['단서에 동그라미부터 치면 {t:주제문}이 빨리 보여요.'] },

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 03'], title: '지문에 나온 중요 단어',
      words: [['attempt', '시도'], ['accomplish', '완수하다'], ['function', '기능'], ['extra', '여분의'], ['actual', '실제의'], ['individual', '개별의'],
              ['various', '다양한'], ['charity', '자선단체'], ['realistic', '현실적인'], ['uneasy', '불안한'], ['react', '반응하다'], ['blush', '얼굴을 붉히다']] }
  ]
};
