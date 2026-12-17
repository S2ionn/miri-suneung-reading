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
      words: [['hydroelectric', '수력 발전의'], ['flood', '물에 잠기게 하다, 침수시키다'], ['release', '방출하다'], ['ecosystem', '생태계'], ['physically', '육체적으로'], ['worth', '~의 가치가 있는'],
              ['customer', '고객, 손님'], ['athlete', '(운동)선수'], ['improve', '개선하다'], ['animal shelter', '동물 보호소'], ['nurse', '돌보다; 간호하다; 간호사'], ['rescue', '구조, 구제; 구조하다']] },

    { type: 'page', sec: ['1', '공통되는 내용 종합'],
      blocks: [
        { talk: [['t', '앞에서 주제문이 없는 글도 있다고 했던 것 기억하지?<br>글에 주제문은 없어도 핵심 내용은 반드시 있다고 했었지.<br>아래 글의 핵심 내용이 뭔지 찾아볼까?']] },
        { pas: [{ en: 'To build a hydroelectric dam, a large area must be flooded behind the dam. Whole communities sometimes have to be moved to another place. The water released from the dam can be colder than usual, and this can affect the ecosystems in the rivers downstream. It can also wash away riverbanks and destroy life on the river bottoms.' }], src: '모의 응용' }],
      side: [{ h: '해석 & 어휘', ko: '수력 발전 댐을 건설하려면 댐 뒤의 넓은 지역이 반드시 물에 잠기게 된다. 때로는 생물 군집 전체가 다른 장소로 이동해야 한다. 댐에서 방류된 물은 평소보다 더 차서 이것이 하류 강의 생태계에 영향을 미칠 수 있다. 그것은 또한 강둑을 유실되게 하고 강바닥의 생물을 파괴할 수도 있다.', words: [['hydroelectric', '수력 발전의'], ['flood', '물에 잠기게 하다, 침수시키다'], ['community', '(생물의) 군집; 지역 사회'], ['release', '방출하다'], ['than usual', '평소보다'], ['affect', '영향을 미치다'], ['ecosystem', '생태계'], ['downstream', '(강) 하류의'], ['wash away', '~을 유실되게 하다[쓸어 가다]'], ['riverbank', '강둑, 강기슭'], ['destroy', '파괴하다']] }] },

    { type: 'page', sec: ['1', '공통되는 내용 종합'],
      blocks: [
        { talk: [['g', '위의 내용을 종합해보면,<br>1. 수력 발전 댐을 건설하려면 댐 뒤의 넓은 지역이 물에 잠긴다.<br>2. 생물 군집 전체가 이동해야 한다.<br>3. 댐에서 방류된 물은 더 차가워서 하류 강의 생태계에 영향을 미칠 수 있다.<br>4. 댐에서 방류된 물이 강둑을 유실되게 하고 강바닥의 생물을 파괴할 수 있다.<br>이렇게 정리할 수 있으니까 핵심 내용은 ‘수력 발전 댐의 단점’ 아닐까요?', 1], ['t', '아주 훌륭해! 이렇게 각 문장에서 공통적으로 다루는 내용을 종합하면 그 핵심 내용을 찾을 수 있어. 그게 바로 주제가 되는 거지.<br>이런 설명문 외에 이야기 글이나 일화도 수능에 종종 출제되곤 하는데, 그런 경우도 한번 볼까?', 1]] }] },

    { type: 'page', sec: ['2', '이야기 글의 시사점 도출'],
      blocks: [
        { pas: [{ en: 'My wife and I were running an ice cream shop. Closing at 1:00 a.m. and then coming back to open the store again at 11:00 a.m. was physically painful. Those extra few dollars earned at midnight just weren’t worth it. So we closed our doors at 9:00 p.m. We spent more time with our kids and got a good rest. We were also better prepared to go to work the next day.' }], src: '모의 응용' },
        { talk: [['g', '새벽 1시까지 아이스크림 가게에서 장사를 하는 게 육체적으로 힘들었는데, 밤 9시에 문을 닫으면서 아이들과 시간도 더 많이 보내고 휴식도 충분히 취하게 됐다는 내용이네요.', 1], ['t', '응, 그걸 간단하게 줄이면 ‘영업시간 단축의 이유와 장점’이 되겠지.<br>어때? 주제문이 없더라도 주제를 찾는 게 그리 어렵지는 않지?', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '아내와 나는 아이스크림 가게를 운영하고 있었다. 오전 1시에 문을 닫고 오전 11시에 다시 문을 열려고 가게로 오는 것은 육체적으로 고통스러웠다. 한밤중에 추가로 버는 몇 달러는 그만한 가치가 없었다. 그래서 우리는 가게를 오후 9시에 닫았다. 아이들과 더 많은 시간을 보내고 휴식을 충분히 취했다. 우리는 또한 다음 날 일하러 갈 준비를 더 잘하게 되었다.', words: [['run', '(사업체 등을) 운영하다'], ['physically', '육체적으로'], ['painful', '고통스러운, 아픈'], ['extra', '추가의'], ['earn', '(돈을) 벌다'], ['worth', '~의 가치가 있는']] }] },
    { type: 'question', run: ['CHECK UP', 'p.33'], q: '다음 글의 내용을 한 문장으로 요약할 때, 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.', src: '모의 응용', circled: true, small: true, qsize: 24,
      passage: [
        { en: 'Do you ever [v:have] trouble / [ger:deciding] what [ti:to order] at a restaurant?', ko: '식당에서 무엇을 주문할지 결정하는 데 어려움을 겪어본 적 있는가?' },
        { en: 'Two members ((of a California family)) [v:had] this problem often.', ko: '한 캘리포니아 가정에서 두 사람이 이 문제를 자주 겪었다.' },
        { en: 'They [v:solved] it / by [ger:opening] a ‘bite-size’ restaurant / in Los Angeles.', ko: '그들은 로스앤젤레스에 ‘한입 크기’ 식당을 개업함으로써 그 문제를 해결했다.' },
        { en: 'At this restaurant, / 32 small items [v:appear] on the menu.', ko: '이 식당에서는 32개의 양이 적은 품목이 메뉴에 나온다.' },
        { en: 'Customers [v:can order] small salads / and very-small-sized French fries, nacho chips, and tacos.', ko: '고객들은 양이 적은 샐러드와 아주 적은 양의 감자튀김, 나초 칩, 그리고 타코를 주문할 수 있다.' },
        { en: 'People [v:like] the restaurant / because they [v:do not need] [ti:to choose] / between one favorite food and another.', ko: '사람들은 자신이 가장 좋아하는 음식들 중 하나를 선택해야 할 필요가 없기 때문에 이 식당을 좋아한다.' }],
      qlist: [['요약', 'The idea that customers can enjoy ________ with their size reduced became a hit.<br>① various foods　② Californian foods　③ one favorite food', '①']],
      vocab: [['have trouble (in) v-ing', 'v하는 데 어려움을 겪다'], ['order', '주문하다; 주문'], ['bite', '한입; 물다'], ['appear', '나오다, 등장하다; ~인 것 같다'], ['customer', '고객, 손님'], ['[선택지]', ''], ['various', '다양한']] },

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
        { en: 'Have you [v:noticed] / that some coaches [v:get] the most out of their athletes / while others [v:don’t]?', ko: '어떤 코치들은 선수들에게서 최상의 결과를 이끌어 내는 반면 다른 코치들은 그렇지 않다는 것을 알아챘는가?' },
        { en: 'A poor coach [v:will tell] you / what you [v:did] wrong / and then [v:tell] you / not [ti:to do] it again: “[v:Don’t drop] the ball!”', ko: '서투른 코치는 당신이 무엇을 잘못했는지 알려주고 나서 다시는 그러지 말라고 말할 것이다. “공을 떨어뜨리지 마라!”' },
        { en: 'What [v:happens] next?', ko: '그다음엔 무슨 일이 일어날까?' },
        { en: 'The images ((you [v:see] in your head)) [v:are] images ((of you [ger:dropping] the ball))!', ko: '당신이 머릿속에서 보게 되는 이미지는 당신이 공을 떨어뜨리는 이미지이다!' },
        { en: 'Naturally, / your mind [v:recreates] / what it just “[v:saw]” / based on what it[v:’s been told].', ko: '당연히, 당신의 마음은 그것이 들은 것을 바탕으로 방금 ‘본’ 것을 재현한다.' },
        { en: 'Not surprisingly, / you [v:walk] on the court / and [v:drop] the ball.', ko: '놀랄 것도 없이, 당신은 코트에 걸어가서 공을 떨어뜨린다.' },
        { en: 'What [v:does] the good coach [v:do]?', ko: '훌륭한 코치는 무엇을 하는가?' },
        { en: 'He or she [v:points out] / what [v:could be improved], / but [v:will] then [v:tell] you / how you [v:could] or [v:should perform]:', ko: '그 사람은 개선될 수 있는 것을 지적하지만, 그 후에 어떻게 할 수 있는지 또는 어떻게 해야 하는지에 대해 말할 것이다.' },
        { en: '“I [v:know] / you[v:’ll catch] the ball perfectly this time.”', ko: '“이번에는 네가 공을 완벽하게 잡을 거라는 걸 알아.”' },
        { en: 'Sure enough, / the next image ((in your mind)) [v:is] you [ger:catching] the ball and [ger:scoring] a point.', ko: '아니나 다를까, 다음으로 당신의 마음속에 떠오르는 이미지는 당신이 공을 ‘잡고’ ‘득점하는’ 것이다.' }],
      qlist: [
        ['1', '소재: ① why poor coaches point out mistakes<br>② improvements encouraged by effective coaches<br>③ difference between effective and ineffective coaches', '③'],
        ['2', 'Unlike ineffective coaches, who focus on players’ (A)______, effective coaches help players improve by encouraging them to (B)______ successful plays.<br>① scores, complete　② scores, remember　③ mistakes, picture<br>④ mistakes, ignore　⑤ strengths, achieve', '③']],
      vocab: [['notice', '알아차리다'], ['get the most out of', '~에게 최상의 결과를 이끌어 내다; ~을 최대한 활용하다'], ['athlete', '(운동)선수'], ['naturally', '당연히'], ['mind', '마음, 정신'], ['recreate', '재현하다, 되살리다'], ['based on', '~을 바탕으로']],
      vocab2: [['surprisingly', '놀랍게도'], ['court', '(테니스 등을 하는) 코트; 법정'], ['point out', '~을 지적하다'], ['improve', '개선하다'], ['<i>cf.</i> improvement', '개선(사항)'], ['sure enough', '아니나 다를까'], ['[선택지]', ''], ['effective', '유능한; 효과적인 (↔ ineffective 유능하지 않은; 효과 없는)'], ['focus on', '~에 초점을 맞추다'], ['strength', '장점'], ['picture', '상상하다'], ['ignore', '무시하다'], ['achieve', '달성하다']] },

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
        { en: 'Charlie, a puppy, [v:was born] / at an animal shelter.', ko: '강아지 찰리는 동물 보호소에서 태어났다.' },
        { en: 'But his mom [v:was] too sick / [ti:to nurse] him.', ko: '그러나 그의 어미는 너무 아파서 그를 돌봐줄 수 없었다.' },
        { en: 'Luckily, / Satin the cat [v:came] to the rescue.', ko: '운 좋게도, 고양이 새틴이 구해주러 왔다.' },
        { en: 'This cat [v:was nursing] her own kittens, / and the shelter workers [v:hoped] / she [v:might be] willing [ti:to add] one more to her family.', ko: '이 고양이는 자신의 새끼 고양이들을 돌보고 있었고, 동물 보호소 직원들은 이 고양이가 기꺼이 자신의(고양이) 가족에 한 마리를 더 더하기를 바랐다.' },
        { en: 'Surprisingly, / Satin [v:loved] Charlie / when he [v:was put] together with her kittens.', ko: '놀랍게도, 새틴은 찰리가 새끼 고양이들과 함께 놓였을 때 찰리를 아주 좋아했다.' },
        { en: 'The cat [v:fed] the puppy / for three and a half weeks.', ko: '고양이는 강아지에게 3주 반 동안 젖을 먹였다.' },
        { en: 'Even when the puppy [v:grew], / the cat still [v:mothered] him.', ko: '강아지가 다 자랐을 때도 그 고양이는 여전히 그를 보살폈다.' },
        { en: 'He [v:is] twice her size now / and she still [v:cares for] him.', ko: '지금 찰리는 몸집이 새틴의 두 배이고, 새틴은 찰리를 여전히 돌보고 있다.' }],
      qlist: [
        ['3', '소재: ① a dog and a cat　② an animal shelter　③ a cat and her kittens', '①'],
        ['4', 'When a (A)______ couldn’t be nursed by his sick mom, a cat (B)______ him with love.<br>① kitten, came to　② puppy, raised　③ shelter worker, fed', '②'],
        ['5', '제목: ① Cat Adopts Dog　② Stop Abusing Pets!　③ Humans’ Life-Long Friends<br>④ Rescue Kittens from Dogs!　⑤ Cats and Dogs, Rivals Forever', '①']],
      vocab: [['animal shelter', '동물 보호소'], ['nurse', '돌보다; 간호하다; 간호사'], ['rescue', '구조, 구제; 구조하다'], ['kitten', '새끼고양이'], ['be willing to-v', '기꺼이 v하다'], ['surprisingly', '놀랍게도'], ['mother', '(어머니로서) 보살피다'], ['care for', '~을 돌보다, 보살피다'], ['[선택지]', ''], ['adopt', '입양하다'], ['abuse', '학대하다'], ['life-long', '평생의, 일생의'], ['rival', '라이벌, 경쟁자']] },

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

    { type: 'words', run: ['다음 시간 단어 체크', 'UNIT 04'], title: '지문에 나온 중요 단어',
      words: [['flood', '물에 잠기게 하다, 침수시키다'], ['release', '방출하다'], ['affect', '영향을 미치다'], ['destroy', '파괴하다'], ['earn', '(돈을) 벌다'], ['painful', '고통스러운, 아픈'],
              ['customer', '고객, 손님'], ['athlete', '(운동)선수'], ['improve', '개선하다'], ['point out', '~을 지적하다'], ['rescue', '구조, 구제; 구조하다'], ['be willing to-v', '기꺼이 v하다']] }
  ]
};
