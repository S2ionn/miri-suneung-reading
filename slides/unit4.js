/* 미리 수능 영어 기초 독해 · Chapter 1 UNIT 04 (p.32~35)
   슬라이드 종류: cover · words · concept · question · analysis · tree · pair · exam · summary · html
   question 의 split: true 는 지문 화면 다음에 문제 화면(qs)을 따로 만든다, split: 5 는 지문도 다섯 문장씩 두 화면으로
   표시 문법은 engine.html 의 notation 주석 참고 */
const UNIT = {
  id: 'unit4',
  look: 'v2',
  title: 'UNIT 04 주제문이 없는 경우',
  slides: [
    { type: 'cover', chapter: 'Chapter 1 · 글의 주제 찾기', title: ['UNIT 04', '{t:주제문}이 없는 경우'],
      book: '미리 수능 영어 기초 독해 · p.32~35' },

    { type: 'words', run: ['시작', '오늘 지문 단어 미리 보기'], title: '아는 단어는 뜻 말하기, 모르는 단어는 {r:✓} 표시', hide: true,
      words: [['hydroelectric', '수력 발전의'], ['flood', '물에 잠기게 하다'], ['release', '방출하다'], ['ecosystem', '생태계'], ['physically', '육체적으로'], ['worth', '~의 가치가 있는'],
              ['customer', '고객, 손님'], ['athlete', '(운동)선수'], ['improve', '개선하다'], ['animal shelter', '동물 보호소'], ['nurse', '돌보다'], ['rescue', '구조, 구제']] },

    { type: 'tree', run: ['UNIT 04', '오늘 배울 것'], title: '{u:주제문은 없어도 핵심 내용은 반드시 있다}',
      top: '{t:주제문}이 없는 글',
      leaves: [['1 설명문', '각 문장의 공통되는<br>내용을 종합'], ['2 이야기 글, 일화', '내용을 간단하게 줄여<br>시사점 찾기']] },

    { type: 'question', run: ['공통되는 내용 종합', 'p.32'], q: '다음 글의 핵심 내용은 무엇일까?', src: '모의 응용', circled: true,
      passage: [
        { en: '[ti:To build] a hydroelectric dam, / a large area [v:must be flooded] / behind the dam.', ko: '수력 발전 댐을 건설하려면 댐 뒤의 넓은 지역이 반드시 물에 잠기게 된다.' },
        { en: 'Whole communities sometimes [v:have to be moved] / to another place.', ko: '때로는 생물 군집 전체가 다른 장소로 이동해야 한다.' },
        { en: 'The water (([pt:released] from the dam)) [v:can be] colder than usual, / and this [v:can affect] the ecosystems ((in the rivers downstream)).', ko: '댐에서 방류된 물은 평소보다 더 차서 이것이 하류 강의 생태계에 영향을 미칠 수 있다.' },
        { en: 'It [v:can] also [v:wash away] riverbanks / and [v:destroy] life ((on the river bottoms)).', ko: '그것은 또한 강둑을 유실되게 하고 강바닥의 생물을 파괴할 수도 있다.' }],
      blanks: [['핵심 내용', '수력 발전 댐의 단점', 'r']],
      vocab: [['community', '(생물의) 군집'], ['than usual', '평소보다'], ['affect', '영향을 미치다'], ['downstream', '(강) 하류의'], ['wash away', '~을 유실되게 하다'], ['riverbank', '강둑']] },

    { type: 'analysis', run: ['공통되는 내용 종합', '같이 읽어 보기'], title: '네 문장이 모두 같은 것을 말한다', circled: true,
      rows: [
        { text: '수력 발전 댐을 건설하려면 댐 뒤의 넓은 지역이 물에 잠긴다.', role: 's', note: '단점 1', nc: 'b' },
        { text: '생물 군집 전체가 이동해야 한다.', role: 's', note: '단점 2', nc: 'b' },
        { text: '방류된 물은 더 차가워서 하류 강의 생태계에 영향을 미친다.', role: 's', note: '단점 3', nc: 'b' },
        { text: '강둑을 유실되게 하고 강바닥의 생물을 파괴한다.', role: 's', note: '단점 4', nc: 'b' }],
      verdict: '공통되는 내용을 종합하면 수력 발전 댐의 {r:단점}',
      say: ['{g:주제를 직접 말하는 문장은 없지만, 네 문장이 모두 댐의 나쁜 점을 말해요.}'] },

    { type: 'concept', run: ['개념 정리 ①', 'p.32'], title: '주제문이 없으면 각 문장의 {r:공통되는 내용}을 종합한다',
      sheet: { mt: 16, size: 32, text: '각 문장에서 공통적으로 다루는 내용을 종합한다<br>종합한 핵심 내용이 바로 {r:주제}' },
      say: ['글에 주제문은 없어도 {t:핵심 내용}은 반드시 있어요.'] },

    { type: 'question', run: ['이야기 글의 시사점 도출', 'p.33'], q: '다음 이야기 글의 핵심 내용은 무엇일까?', src: '모의 응용', circled: true, small: true,
      passage: [
        { en: 'My wife and I [v:were running] an ice cream shop.', ko: '아내와 나는 아이스크림 가게를 운영하고 있었다.' },
        { en: '[ger:Closing] at 1:00 a.m. / and then [ger:coming back] / [ti:to open] the store again at 11:00 a.m. / [v:was] physically painful.', ko: '오전 1시에 문을 닫고 오전 11시에 다시 문을 열려고 가게로 오는 것은 육체적으로 고통스러웠다.' },
        { en: 'Those extra few dollars (([pt:earned] at midnight)) / just [v:weren’t] worth it.', ko: '한밤중에 추가로 버는 몇 달러는 그만한 가치가 없었다.' },
        { en: 'So / we [v:closed] our doors / at 9:00 p.m.', ko: '그래서 우리는 가게를 오후 9시에 닫았다.' },
        { en: 'We [v:spent] more time with our kids / and [v:got] a good rest.', ko: '아이들과 더 많은 시간을 보내고 휴식을 충분히 취했다.' },
        { en: 'We [v:were] also better prepared / [ti:to go] to work the next day.', ko: '우리는 또한 다음 날 일하러 갈 준비를 더 잘하게 되었다.' }],
      blanks: [['핵심 내용', '영업시간 단축의 이유와 장점', 'r']],
      vocab: [['run', '(사업체 등을) 운영하다'], ['physically', '육체적으로'], ['painful', '고통스러운'], ['extra', '추가의'], ['earn', '(돈을) 벌다'], ['worth', '~의 가치가 있는']] },

    { type: 'analysis', run: ['이야기 글의 시사점 도출', '같이 읽어 보기'], title: '이야기의 흐름을 간단하게 줄이기', circled: true,
      rows: [
        { text: '아내와 나는 아이스크림 가게를 운영하고 있었다.', role: 's', note: '상황', nc: 'b' },
        { text: '새벽 1시에 닫고 오전 11시에 다시 여는 것은 육체적으로 고통스러웠다.', role: 's', note: '이유 1', nc: 'b' },
        { text: '한밤중에 버는 몇 달러는 그만한 가치가 없었다.', role: 's', note: '이유 2', nc: 'b' },
        { text: '그래서 가게를 오후 9시에 닫았다.', role: 's', note: '영업시간 단축', nc: 'r' },
        { text: '아이들과 더 많은 시간을 보내고 휴식을 충분히 취했다.', role: 's', note: '장점 1', nc: 'b' },
        { text: '다음 날 일하러 갈 준비를 더 잘하게 되었다.', role: 's', note: '장점 2', nc: 'b' }],
      verdict: '간단하게 줄이면 영업시간 단축의 {r:이유}와 {r:장점}',
      say: ['{g:주제문이 없더라도 주제를 찾는 게 그리 어렵지 않아요.}'] },

    { type: 'concept', run: ['개념 정리 ②', 'p.33'], title: '이야기 글은 내용을 간단하게 줄여 {r:시사점}을 찾는다',
      sheet: { mt: 16, size: 32, text: '{r:이야기 글, 일화}도 수능에 종종 출제된다<br>이야기의 내용을 간단하게 줄이면 그것이 {r:주제}' },
      say: ['무슨 일이 있었고, 그래서 어떻게 됐는지 따라가며 읽어요.'] },

    { type: 'question', run: ['CHECK UP', 'p.33'], q: '다음 글의 내용을 한 문장으로 요약할 때, 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', src: '모의 응용', circled: true, small: true, qsize: 24,
      passage: [
        { en: 'Do you ever [v:have] trouble / [ger:deciding] what [ti:to order] at a restaurant?', ko: '식당에서 무엇을 주문할지 정하는 데 어려움을 겪은 적이 있는가?' },
        { en: 'Two members ((of a California family)) [v:had] this problem often.', ko: '캘리포니아의 한 가족 중 두 사람이 이런 문제를 자주 겪었다.' },
        { en: 'They [v:solved] it / by [ger:opening] a ‘bite-size’ restaurant / in Los Angeles.', ko: '그들은 로스앤젤레스에 ‘한입 크기’ 식당을 열어서 그 문제를 해결했다.' },
        { en: 'At this restaurant, / 32 small items [v:appear] on the menu.', ko: '이 식당에서는 32가지의 작은 음식이 메뉴에 나온다.' },
        { en: 'Customers [v:can order] small salads / and very-small-sized French fries, nacho chips, and tacos.', ko: '손님들은 작은 샐러드와 아주 작은 크기의 감자튀김, 나초 칩, 타코를 주문할 수 있다.' },
        { en: 'People [v:like] the restaurant / because they [v:do not need] [ti:to choose] / between one favorite food and another.', ko: '사람들은 좋아하는 음식 하나와 또 다른 음식 사이에서 고를 필요가 없어서 그 식당을 좋아한다.' }],
      qlist: [['요약', 'The idea that customers can enjoy ________ with their size reduced became a hit.<br>① various foods　② Californian foods　③ one favorite food', '①']],
      vocab: [['have trouble (in) v-ing', 'v하는 데 어려움을 겪다'], ['bite', '한입'], ['appear', '나오다'], ['various', '다양한']] },

    { type: 'analysis', run: ['CHECK UP', '같이 읽어 보기'], title: '문제와 해결이 나오는 이야기', circled: true,
      rows: [
        { text: '식당에서 무엇을 주문할지 정하기 어려운 적이 있는가?', role: 's', note: '질문', nc: 'b' },
        { text: '캘리포니아의 한 가족 중 두 사람이 이 문제를 자주 겪었다.', role: 's', note: '문제', nc: 'b' },
        { text: '그들은 ‘한입 크기’ 식당을 열어서 문제를 해결했다.', role: 's', note: '해결', nc: 'r' },
        { text: '이 식당 메뉴에는 32가지 작은 음식이 있다.', role: 's', note: '식당 설명', nc: 'b' },
        { text: '작은 샐러드, 아주 작은 감자튀김, 나초 칩, 타코를 주문할 수 있다.', role: 's', note: '식당 설명', nc: 'b' },
        { text: '음식 하나만 고르지 않아도 되어서 사람들이 좋아한다.', role: 's', note: '인기 이유', nc: 'b' }],
      verdict: '크기를 줄인 {r:다양한 음식}을 즐기는 아이디어, 정답 ①',
      say: ['{g:요약문은 이야기 전체를 한 문장으로 줄인 것이에요.}'] },

    { type: 'question', run: ['기출 지문으로 [1-2]', 'p.34'], src: '모의 응용', circled: true, small: true, split: 5, qsize: 26,
      passage: [
        { en: 'Have you [v:noticed] / that some coaches [v:get] the most out of their athletes / while others [v:don’t]?', ko: '어떤 코치들은 선수들에게서 최상의 결과를 이끌어 내는 반면 다른 코치들은 그렇지 못하다는 것을 알아차린 적이 있는가?' },
        { en: 'A poor coach [v:will tell] you / what you [v:did] wrong / and then [v:tell] you / not [ti:to do] it again: “[v:Don’t drop] the ball!”', ko: '서툰 코치는 당신이 무엇을 잘못했는지 말하고 나서 다시는 그러지 말라고 말할 것이다. “공을 떨어뜨리지 마!”' },
        { en: 'What [v:happens] next?', ko: '다음에 무슨 일이 일어나는가?' },
        { en: 'The images ((you [v:see] in your head)) [v:are] images ((of you [ger:dropping] the ball))!', ko: '머릿속에 보이는 이미지는 당신이 공을 떨어뜨리는 이미지이다!' },
        { en: 'Naturally, / your mind [v:recreates] / what it just “[v:saw]” / based on what it[v:’s been told].', ko: '당연히, 당신의 마음은 들은 것을 바탕으로 방금 ‘본’ 것을 재현한다.' },
        { en: 'Not surprisingly, / you [v:walk] on the court / and [v:drop] the ball.', ko: '놀랄 것도 없이, 당신은 코트에 나가서 공을 떨어뜨린다.' },
        { en: 'What [v:does] the good coach [v:do]?', ko: '좋은 코치는 어떻게 하는가?' },
        { en: 'He or she [v:points out] / what [v:could be improved], / but [v:will] then [v:tell] you / how you [v:could] or [v:should perform]:', ko: '그 코치는 개선될 수 있는 점을 지적하지만, 그다음에 당신이 어떻게 할 수 있는지 또는 어떻게 해야 하는지 말해 줄 것이다.' },
        { en: '“I [v:know] / you[v:’ll catch] the ball perfectly this time.”', ko: '“이번에는 네가 공을 완벽하게 잡을 거라는 걸 알아.”' },
        { en: 'Sure enough, / the next image ((in your mind)) [v:is] you [ger:catching] the ball and [ger:scoring] a point.', ko: '아니나 다를까, 당신의 마음속에 떠오르는 다음 이미지는 당신이 공을 잡고 득점하는 모습이다.' }],
      qlist: [
        ['1', '소재: ① why poor coaches point out mistakes<br>② improvements encouraged by effective coaches<br>③ difference between effective and ineffective coaches', '③'],
        ['2', 'Unlike ineffective coaches, who focus on players’ (A)______, effective coaches help players improve by encouraging them to (B)______ successful plays.<br>① scores, complete　② scores, remember　③ mistakes, picture<br>④ mistakes, ignore　⑤ strengths, achieve', '③']],
      vocab: [['notice', '알아차리다'], ['get the most out of', '~에게 최상의 결과를 이끌어 내다'], ['athlete', '(운동)선수'], ['recreate', '재현하다'], ['based on', '~을 바탕으로']],
      vocab2: [['court', '코트'], ['point out', '~을 지적하다'], ['improve', '개선하다'], ['perform', '해내다'], ['sure enough', '아니나 다를까']] },

    { type: 'pair', run: ['짝 활동', '기출 [1-2]'], title: '둘이 나눠서 읽어 보기', a: '① ③ ⑤ ⑦ ⑨ 문장', b: '② ④ ⑥ ⑧ ⑩ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 서툰 코치와 좋은 코치가 하는 말에 각각 밑줄'] },

    { type: 'analysis', run: ['기출 [1-2]', '같이 읽어 보기'], title: '서툰 코치와 좋은 코치를 비교하는 글', nonum: true,
      rows: [
        { text: '① 어떤 코치는 최상의 결과를 이끌어 내고, 어떤 코치는 그렇지 못하다.', role: 's', note: '질문', nc: 'b' },
        { text: '②~④ 서툰 코치가 “공을 떨어뜨리지 마!”라고 하면 공을 떨어뜨리는 이미지가 떠오른다.', role: 's', note: '서툰 코치', nc: 'g' },
        { text: '⑤~⑥ 마음은 들은 대로 재현하고, 실제로 공을 떨어뜨린다.', role: 's', note: '결과', nc: 'g' },
        { text: '⑦~⑧ 좋은 코치는 개선점을 지적한 뒤 어떻게 하면 되는지 말해 준다.', role: 's', note: '좋은 코치', nc: 'r' },
        { text: '⑨~⑩ “이번엔 완벽하게 잡을 거야.” 공을 잡고 득점하는 이미지가 떠오른다.', role: 's', note: '결과', nc: 'r' }],
      verdict: '1번 ③　2번 ③',
      say: ['{g:주제문은 없지만 두 코치를 비교하면 공통되는 내용이 보여요. 좋은 코치는 성공하는 모습을 상상하게 해요.}'] },

    { type: 'question', run: ['기출 지문으로 [3-5]', 'p.35'], src: '모의 응용', circled: true, small: true, split: true, qsize: 26,
      passage: [
        { en: 'Charlie, a puppy, [v:was born] / at an animal shelter.', ko: '강아지 Charlie는 동물 보호소에서 태어났다.' },
        { en: 'But his mom [v:was] too sick / [ti:to nurse] him.', ko: '하지만 그의 어미는 너무 아파서 그를 돌볼 수 없었다.' },
        { en: 'Luckily, / Satin the cat [v:came] to the rescue.', ko: '다행히도, 고양이 Satin이 구하러 왔다.' },
        { en: 'This cat [v:was nursing] her own kittens, / and the shelter workers [v:hoped] / she [v:might be] willing [ti:to add] one more to her family.', ko: '이 고양이는 자기 새끼 고양이들을 돌보고 있었는데, 보호소 직원들은 그 고양이가 기꺼이 가족을 한 명 더 늘려 주기를 바랐다.' },
        { en: 'Surprisingly, / Satin [v:loved] Charlie / when he [v:was put] together with her kittens.', ko: '놀랍게도, Charlie를 새끼 고양이들과 함께 두자 Satin은 그를 사랑해 주었다.' },
        { en: 'The cat [v:fed] the puppy / for three and a half weeks.', ko: '그 고양이는 3주 반 동안 강아지에게 젖을 먹였다.' },
        { en: 'Even when the puppy [v:grew], / the cat still [v:mothered] him.', ko: '강아지가 자랐을 때에도, 고양이는 여전히 그를 엄마처럼 보살폈다.' },
        { en: 'He [v:is] twice her size now / and she still [v:cares for] him.', ko: '이제 그는 그녀의 두 배 크기이지만 그녀는 여전히 그를 돌본다.' }],
      qlist: [
        ['3', '소재: ① a dog and a cat　② an animal shelter　③ a cat and her kittens', '①'],
        ['4', 'When a (A)______ couldn’t be nursed by his sick mom, a cat (B)______ him with love.<br>① kitten, came to　② puppy, raised　③ shelter worker, fed', '②'],
        ['5', '제목: ① Cat Adopts Dog　② Stop Abusing Pets!　③ Humans’ Life-Long Friends<br>④ Rescue Kittens from Dogs!　⑤ Cats and Dogs, Rivals Forever', '①']],
      vocab: [['nurse', '돌보다'], ['rescue', '구조'], ['be willing to-v', '기꺼이 v하다'], ['mother', '(어머니로서) 보살피다'], ['care for', '~을 돌보다']] },

    { type: 'pair', run: ['짝 활동', '기출 [3-5]'], title: '둘이 나눠서 읽어 보기', a: '① ③ ⑤ ⑦ 문장', b: '② ④ ⑥ ⑧ 문장',
      steps: ['내 문장의 <b class="v">동사</b>에 동그라미, 끊어 읽는 곳에 {r:/} 표시', '내 문장을 해석해서 짝에게 설명하기',
              '둘이 함께: 이야기를 한 문장으로 줄여 말하기'] },

    { type: 'analysis', run: ['기출 [3-5]', '같이 읽어 보기'], title: '이야기를 한 줄로 줄이기', nonum: true,
      rows: [
        { text: '①~② 강아지 Charlie는 보호소에서 태어났지만 어미가 너무 아파 돌볼 수 없었다.', role: 's', note: '문제', nc: 'b' },
        { text: '③~④ 새끼들을 돌보던 고양이 Satin이 구하러 왔다.', role: 's', note: '도움', nc: 'b' },
        { text: '⑤~⑥ Satin은 Charlie를 사랑해 주었고 3주 반 동안 젖을 먹였다.', role: 's', note: '키움', nc: 'r' },
        { text: '⑦~⑧ 강아지가 두 배로 자란 지금도 고양이는 그를 돌본다.', role: 's', note: '지금도', nc: 'r' }],
      verdict: '고양이가 강아지를 {r:엄마처럼 키웠다}.　3번 ①　4번 ②　5번 ①',
      say: ['{g:Adopt는 ‘입양하다’예요. 고양이가 강아지를 자기 가족으로 받아들였다는 뜻이에요.}'] },

    { type: 'summary', run: ['UNIT 04', '오늘의 정리'], title: '{u:주제문이 없는 경우}',
      items: ['주제문이 없는 글에도 {r:핵심 내용}은 반드시 있다',
              '{r:설명문} 각 문장에서 공통으로 다루는 내용을 종합한다',
              '{r:이야기 글, 일화} 내용을 간단하게 줄여 시사점을 찾는다',
              '종합하거나 줄인 핵심 내용이 바로 {t:주제}'] },

    { type: 'exam', run: ['시험에서는', '미리 보기'], title: '오늘 푼 문제, 시험에선 이렇게 나와요',
      rows: [['다음 글의 <b>주제</b>로 가장 적절한 것은?', '유형 02 주제 (p.68)'], ['다음 글의 <b>제목</b>으로 가장 적절한 것은?', '유형 03 제목 (p.72)'],
             ['다음 글의 내용을 <b>한 문장으로 요약</b>하고자 한다.', '유형 10 요약문 (p.104)']],
      say: ['주제문이 안 보이면 문장마다 공통되는 말을 짧게 메모해요.'] },

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 04'], title: '지문에 나온 중요 단어',
      words: [['flood', '물에 잠기게 하다'], ['release', '방출하다'], ['affect', '영향을 미치다'], ['destroy', '파괴하다'], ['earn', '(돈을) 벌다'], ['painful', '고통스러운'],
              ['customer', '고객, 손님'], ['athlete', '(운동)선수'], ['improve', '개선하다'], ['point out', '~을 지적하다'], ['rescue', '구조, 구제'], ['be willing to-v', '기꺼이 v하다']] }
  ]
};
