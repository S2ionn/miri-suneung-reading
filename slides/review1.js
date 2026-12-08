/* 미리 수능 영어 기초 독해 · Chapter 1 Review (p.36~38)
   슬라이드 종류: cover · words · question · qs · analysis · summary
   표시 문법은 engine.html 의 notation 주석 참고 */
const UNIT = {
  id: 'review1',
  look: 'v2',
  title: 'Chapter 1 Review 글의 주제 찾기',
  slides: [
    { type: 'cover', chapter: 'Chapter 1 · 글의 주제 찾기', title: ['Chapter Review', '{t:주제문} 찾기 총정리'],
      book: '미리 수능 영어 기초 독해 · p.36~38 · 8문제' },

    { type: 'words', run: ['시작', '오늘 문제 단어 미리 보기'], title: '아는 단어는 뜻 말하기, 모르는 단어는 {r:✓} 표시', hide: true,
      words: [['benefit', '이점, 혜택'], ['disturb', '방해하다'], ['tie', '(강한) 유대관계'], ['claim', '주장하다'], ['conflict', '갈등'], ['vital', '필수적인'],
              ['advertisement', '광고'], ['expand', '팽창하다'], ['shrink', '수축하다'], ['opportunity', '기회'], ['property', '부동산'], ['wealthy', '부유한']] },

    { type: 'question', run: ['[1-4] 1번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: '[ger:Eating] dark chocolate [v:can lower] the risk ((of [ger:suffering] a stroke)).', ko: '다크 초콜릿을 먹으면 뇌졸중을 겪을 위험을 낮출 수 있다.' },
        { en: 'Recent studies [v:show] / that dark chocolate [v:has] {mark:a range of benefits}.', ko: '최근 연구들은 다크 초콜릿에 다양한 이점이 있다는 것을 보여준다.' },
        { en: 'Dark chocolate ((with high cacao content)) [v:can be used] / as a tool [ti:to reduce] stress.', ko: '카카오 함량이 높은 다크 초콜릿은 스트레스를 줄이는 도구로 쓰일 수 있다.' }],
      blanks: [['주제문', '②', 'r']],
      vocab: [['lower', '낮추다'], ['risk', '위험'], ['stroke', '뇌졸중'], ['a range of', '다양한'], ['benefit', '이점'], ['content', '함량']] },

    { type: 'question', run: ['[1-4] 2번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: 'Smartphones [v:are] {mark:a leading factor} ((in the lack of sleep)).', ko: '스마트폰은 수면 부족의 주요한 요인이다.' },
        { en: 'The glow ((of the smartphone screen)) [v:can disturb] you / when [pt:falling] asleep.', ko: '스마트폰 화면의 불빛은 잠들 때 당신을 방해할 수 있다.' },
        { en: 'Smartphones [v:interrupt] sleep / with constant messages (([pt:coming] at all hours of the night)).', ko: '스마트폰은 밤새 끊임없이 오는 메시지로 잠을 방해한다.' }],
      blanks: [['주제문', '①', 'r']],
      vocab: [['leading', '주요한'], ['factor', '요인'], ['lack', '부족'], ['glow', '불빛'], ['disturb', '방해하다'], ['constant', '끊임없는']] },

    { type: 'question', run: ['[1-4] 3번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: 'In Brazil, / {mark:family ties} [v:are] very important.', ko: '브라질에서는 가족 간의 유대가 매우 중요하다.' },
        { en: 'In Brazil, / children often [v:choose] [ti:to live] with their parents / until they [v:are married].', ko: '브라질에서 아이들은 결혼할 때까지 부모와 함께 사는 것을 자주 택한다.' },
        { en: 'When Brazilian children [v:grow up] / and [v:leave] home [ti:to marry], / they often [v:choose] their new home close by.', ko: '브라질 아이들은 자라서 결혼하려고 집을 떠날 때, 새집을 가까운 곳으로 자주 고른다.' }],
      blanks: [['주제문', '①', 'r']],
      vocab: [['tie', '(강한) 유대관계'], ['be married', '결혼하다'], ['close by', '인근에, 가까이']] },

    { type: 'question', run: ['[1-4] 4번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: 'Exercise [v:can be] {mark:much more than just [ger:burning] fat}.', ko: '운동은 그저 지방을 태우는 것 이상일 수 있다.' },
        { en: 'If you [v:are doing] a team sport, / it [v:can be] a great way [ti:to find] new friends.', ko: '팀 스포츠를 한다면, 그것은 새 친구를 사귀는 아주 좋은 방법이 될 수 있다.' },
        { en: 'Many people [v:claim] / that they [v:have] more energy available during the day / if they [v:work out].', ko: '많은 사람들은 운동을 하면 낮 동안 쓸 수 있는 에너지가 더 많다고 주장한다.' }],
      blanks: [['주제문', '①', 'r']],
      vocab: [['fat', '지방'], ['claim', '주장하다'], ['available', '이용할 수 있는'], ['work out', '운동하다']] },

    { type: 'analysis', run: ['[1-4]', '같이 읽어 보기'], title: '포괄하는 문장 하나, 구체적인 예 둘', nonum: true,
      rows: [
        { text: '1 다크 초콜릿에는 {r:다양한 이점}이 있다.', role: 't', note: '② 뇌졸중, 스트레스', nc: 'r' },
        { text: '2 스마트폰은 {r:수면 부족}의 주요한 요인이다.', role: 't', note: '① 불빛, 메시지', nc: 'r' },
        { text: '3 브라질에서는 {r:가족 간의 유대}가 매우 중요하다.', role: 't', note: '① 함께 살기, 가까이 살기', nc: 'r' },
        { text: '4 운동은 {r:지방을 태우는 것 이상}일 수 있다.', role: 't', note: '① 친구, 에너지', nc: 'r' }],
      verdict: '1번 ②　2번 ①　3번 ①　4번 ①',
      say: ['{g:나머지 두 문장이 모두 이 문장의 예가 되는지 확인해요.}'] },

    { type: 'question', run: ['5번', 'p.37'], q: '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?', circled: true, small: true, split: true, qsize: 30,
      passage: [
        { en: 'In any society / there [v:will] always [v:be] differences / between the values ((of the old and the young)).', ko: '어느 사회에서나 노인과 젊은이의 가치관 사이에는 늘 차이가 있을 것이다.' },
        { en: 'With today’s increasing rate ((of change)), / conflicts ((between older and younger generations)) [v:may be getting] worse.', ko: '오늘날 변화의 속도가 빨라지면서, 나이 든 세대와 젊은 세대 사이의 갈등은 더 심해지고 있을지도 모른다.' },
        { en: 'Younger people today [v:seem] [ti:to use] another language / on the Internet and cell phones.', ko: '오늘날 젊은 사람들은 인터넷과 휴대전화에서 다른 언어를 쓰는 것 같다.' },
        { en: 'This [v:makes] older people / feel left behind and fearful of change.', ko: '이것은 나이 든 사람들이 뒤처졌다고 느끼고 변화를 두려워하게 만든다.' },
        { en: '{mark:But} in order [ti:to create] harmony, / an open conversation ((between different generations)) [v:is] {mark:vital}.', ko: '하지만 화합을 이루려면 서로 다른 세대 간의 열린 대화가 필수적이다.' },
        { en: 'It[v:’s] also necessary / for youth [ti:to question] the beliefs ((of their parents)).', ko: '젊은이들이 부모의 신념에 의문을 제기하는 것도 필요하다.' },
        { en: 'This [v:is] how they [v:can gain] the wisdom ((that [v:comes] with age)).', ko: '이것이 그들이 나이와 함께 오는 지혜를 얻을 수 있는 방법이다.' }],
      qlist: [['5', '① 젊은 사람들은 어른에게 순종해야 한다.<br>② 세대 간에도 같은 가치관을 공유해야 한다.<br>③ 세대 차를 극복하기 위해 서로 대화해야 한다.<br>④ 부모님의 신념에 의문을 제기할 줄 알아야 한다.<br>⑤ 인터넷에서 새로운 언어를 사용하지 말아야 한다.', '③']],
      vocab: [['value', '가치(관)'], ['rate', '속도'], ['conflict', '갈등'], ['generation', '세대'], ['harmony', '화합'], ['vital', '필수적인']] },

    { type: 'analysis', run: ['5번', '같이 읽어 보기'], title: 'But 뒤에 나오는 주장', nonum: true,
      rows: [
        { text: '①~② 세대 간 가치관 차이가 있고, 갈등이 더 심해지고 있다.', role: 's', note: '문제', nc: 'b' },
        { text: '③~④ 젊은이는 다른 언어를 쓰고, 나이 든 사람은 뒤처졌다고 느낀다.', role: 's', note: '예', nc: 'b' },
        { text: '⑤ {r:하지만} 화합하려면 세대 간 열린 대화가 {r:필수적이다}.', role: 't', note: '주제문', nc: 'r' },
        { text: '⑥~⑦ 부모의 신념에 의문을 제기하며 지혜를 얻는다.', role: 's', note: '보충', nc: 'b' }],
      verdict: '정답 ③',
      say: ['{g:④는 ⑥의 보충 설명이에요. 반박(But)과 주장(vital)이 함께 있는 ⑤가 주제문이에요.}'] },

    { type: 'question', run: ['6번', 'p.37'], q: '다음 글의 요지로 가장 적절한 것은?', circled: true, small: true, split: 5, qsize: 30,
      passage: [
        { en: 'When my brother and I [v:were] little, / our cat [v:gave] birth to seven kittens.', ko: '남자 형제와 내가 어렸을 때, 우리 고양이가 새끼 일곱 마리를 낳았다.' },
        { en: 'Mom and Dad [v:said] / we [v:couldn’t keep] them, / so when they [v:were] old enough, / we [v:placed] an advertisement ((in the local newspaper)).', ko: '엄마와 아빠는 우리가 그 고양이들을 키울 수 없다고 하셔서, 새끼들이 충분히 자랐을 때 우리는 지역 신문에 광고를 냈다.' },
        { en: 'It [v:read], / “Free to a good home: seven lovely kittens.”', ko: '광고에는 “좋은 가정에 무료로 드립니다. 사랑스러운 새끼 고양이 일곱 마리.”라고 쓰여 있었다.' },
        { en: 'After three weeks, however, / we still [v:had] all of the kittens.', ko: '그러나 3주가 지나도 새끼 고양이들은 모두 그대로 있었다.' },
        { en: 'So, / we [v:decided] [ti:to run] another ad.', ko: '그래서 우리는 광고를 하나 더 싣기로 했다.' },
        { en: 'It [v:read], / “Free to a good home: one very ugly and shy kitten; six lovely ones.”', ko: '광고에는 “좋은 가정에 무료로 드립니다. 아주 못생기고 수줍음 많은 새끼 고양이 한 마리, 사랑스러운 새끼 고양이 여섯 마리.”라고 쓰여 있었다.' },
        { en: 'In just two days, / the “ugly and shy” kitten [v:had been chosen] seven times!', ko: '단 이틀 만에 그 ‘못생기고 수줍음 많은’ 새끼 고양이는 일곱 번이나 선택되었다!' },
        { en: 'The world [v:is] full of kind people ((who [v:love] [ti:to help] those ((who [v:aren’t loved])))).', ko: '세상은 사랑받지 못하는 이들을 돕기를 좋아하는 친절한 사람들로 가득하다.' },
        { en: 'When we [v:look] for the good in others, / we usually [v:find] it.', ko: '우리가 다른 사람들에게서 선함을 찾으면, 대개 그것을 찾게 된다.' }],
      qlist: [['6', '① 솔직한 느낌을 주는 광고가 더 성공적이다.<br>② 사람과 반려동물은 서로 도움을 주고받는다.<br>③ 사람들은 가여운 존재를 도와주기를 좋아한다.<br>④ 반려동물을 기르면 정서 함양에 도움이 된다.<br>⑤ 사람들은 천성적으로 도움을 받고 싶어 한다.', '③']],
      vocab: [['give birth to A', 'A를 낳다'], ['advertisement', '광고'], ['local', '지역의']],
      vocab2: [['run', '(신문에) 싣다'], ['ad', '광고'], ['shy', '수줍음을 타는']] },

    { type: 'analysis', run: ['6번', '같이 읽어 보기'], title: '이야기 끝에 나오는 깨달음', nonum: true,
      rows: [
        { text: '①~② 고양이가 새끼 일곱 마리를 낳아 신문에 광고를 냈다.', role: 's', note: '상황', nc: 'b' },
        { text: '③~④ “사랑스러운 새끼 고양이 일곱 마리” 광고는 3주 동안 반응이 없었다.', role: 's', note: '첫 광고', nc: 'b' },
        { text: '⑤~⑦ “못생기고 수줍은 한 마리” 광고를 내자 그 고양이가 이틀 만에 일곱 번 선택되었다.', role: 's', note: '두 번째 광고', nc: 'b' },
        { text: '⑧ 세상은 {r:사랑받지 못하는 이들을 돕기를 좋아하는} 친절한 사람들로 가득하다.', role: 't', note: '주제문', nc: 'r' },
        { text: '⑨ 다른 사람들에게서 선함을 찾으면 대개 찾게 된다.', role: 's', note: '보충', nc: 'b' }],
      verdict: '정답 ③',
      say: ['{g:①은 광고 이야기에 끌린 오답이에요. 이야기 글은 끝에서 무엇을 깨달았는지 봐요.}'] },

    { type: 'question', run: ['7번', 'p.38'], q: '다음 글의 제목으로 가장 적절한 것은?', circled: true, small: true, split: 4, qsize: 30,
      passage: [
        { en: 'All matter ― gases, liquids, and solids ― / [v:expands] when [pt:heated] / and [v:shrinks] when [pt:cooled].', ko: '기체, 액체, 고체, 모든 물질은 가열되면 팽창하고 냉각되면 수축한다.' },
        { en: '{mark:This [v:explains]} some ((of the strange sounds ((that your house [v:makes] at night)))).', ko: '이것은 밤에 당신의 집이 내는 이상한 소리 중 일부를 설명해 준다.' },
        { en: 'During the day, / the Sun [v:warms] the materials ((which [v:form] your house)) / ― like the wooden frame ((that [v:supports] its roof and walls)) ― / and they [v:expand].', ko: '낮 동안 태양은 지붕과 벽을 받치는 나무 뼈대처럼 집을 이루는 재료들을 데우고, 재료들은 팽창한다.' },
        { en: 'At night, / the temperature [v:drops] / and the materials [v:cool].', ko: '밤에는 기온이 떨어지고 재료들이 식는다.' },
        { en: 'As they [v:cool], / they [v:move] and [v:shrink] slightly, / and this [v:causes] various sounds.', ko: '식으면서 재료들은 조금씩 움직이고 수축하는데, 이것이 여러 가지 소리를 낸다.' },
        { en: 'The noises [v:seem] louder at night / because your home and neighborhood [v:are] so much quieter / than they [v:are] during the day.', ko: '밤에는 집과 동네가 낮보다 훨씬 더 조용해서 그 소리가 더 크게 들린다.' },
        { en: 'This [v:is] the same reason / you [v:don’t notice] the sounds ((your refrigerator [v:makes])) in the daytime.', ko: '이것은 낮에 냉장고가 내는 소리를 알아차리지 못하는 것과 같은 이유이다.' },
        { en: 'But when you [v:are trying] [ti:to fall] asleep, / they[v:’re] suddenly loud and clear!', ko: '하지만 잠들려고 할 때면 그 소리가 갑자기 크고 또렷하게 들린다!' }],
      qlist: [['7', '① Nighttime Noises in Your Neighborhood<br>② The Reason Your House “Talks” at Night<br>③ Why Materials in Your House Should Not Move<br>④ Keeping Your House’s Temperature Comfortable<br>⑤ Changes in Temperature between Day and Night', '②']],
      vocab: [['matter', '물질'], ['expand', '팽창하다'], ['shrink', '수축하다'], ['material', '재료'], ['frame', '뼈대']],
      vocab2: [['slightly', '조금'], ['various', '다양한'], ['refrigerator', '냉장고'], ['fall asleep', '잠들다']] },

    { type: 'analysis', run: ['7번', '같이 읽어 보기'], title: '밤에 집이 소리를 내는 이유', nonum: true,
      rows: [
        { text: '① 모든 물질은 가열되면 팽창하고 냉각되면 수축한다.', role: 's', note: '원리', nc: 'b' },
        { text: '② {r:이것이 밤에 집이 내는 이상한 소리를 설명해 준다}.', role: 't', note: '주제문', nc: 'r' },
        { text: '③~⑤ 낮에 데워져 팽창한 재료가 밤에 식으며 수축해서 소리가 난다.', role: 's', note: '이유 1', nc: 'b' },
        { text: '⑥~⑧ 밤에는 주변이 조용해서 소리가 더 크게 들린다.', role: 's', note: '이유 2', nc: 'b' }],
      verdict: '정답 ② The Reason Your House “Talks” at Night',
      say: ['{g:“Talks”는 집이 소리를 내는 것을 말하듯이 표현한 거예요. ①은 동네 소음, ⑤는 온도 변화만 다뤄요.}'] },

    { type: 'question', run: ['8번', 'p.38'], q: '다음 빈칸에 들어갈 말로 가장 적절한 것은?', circled: true, small: true, split: 4, qsize: 30,
      passage: [
        { en: '________ [v:can] magically [v:open] doors for you, / [v:widen] your horizons, / and [v:show] you a whole new range ((of opportunities)).', ko: '크게 생각하는 것은 마법처럼 당신에게 문을 열어 주고, 시야를 넓혀 주고, 완전히 새로운 기회의 영역을 보여줄 수 있다.' },
        { en: 'Successful insurance salespeople [v:understand] this.', ko: '성공한 보험 판매원들은 이것을 이해한다.' },
        { en: 'It [v:takes] them the same amount ((of energy)) / [ti:to sell] a million-dollar policy / as it [v:does] [ti:to sell] a thousand-dollar policy.', ko: '그들이 백만 달러짜리 보험을 파는 데에는 천 달러짜리 보험을 팔 때와 같은 양의 에너지가 든다.' },
        { en: 'In the real estate business, / an agent’s fee [v:is] higher / for the more expensive properties.', ko: '부동산업에서 중개인의 수수료는 더 비싼 부동산일수록 더 높다.' },
        { en: 'If you[v:’re] a real estate agent, / you [v:might as well ask] the wealthy homeowners / [ti:to list] their property.', ko: '당신이 부동산 중개인이라면, 부유한 주택 소유주들에게 부동산을 내놓으라고 부탁하는 편이 낫다.' },
        { en: 'It[v:’s] just as easy / as [ger:asking] the poorer homeowners the same question.', ko: '그것은 덜 부유한 주택 소유주들에게 같은 질문을 하는 것만큼이나 쉽다.' },
        { en: 'What this [v:means] [v:is] simply this: / {mark:the grander your vision, / the greater your potential success}.', ko: '이것이 의미하는 바는 간단히 이것이다. 당신의 비전이 클수록 당신이 거둘 수 있는 성공도 더 커진다.' }],
      qlist: [['8', '① Socializing　② Thinking big　③ Listening well<br>④ Creating an outline　⑤ Giving extra information', '②']],
      vocab: [['widen one’s horizons', '시야를 넓히다'], ['opportunity', '기회'], ['insurance', '보험'], ['policy', '보험증서']],
      vocab2: [['real estate', '부동산'], ['fee', '수수료'], ['property', '부동산'], ['might as well', '~하는 편이 낫다'], ['wealthy', '부유한']] },

    { type: 'analysis', run: ['8번', '같이 읽어 보기'], title: '마지막 문장이 빈칸의 답', nonum: true,
      rows: [
        { text: '① {r:________}은 문을 열어 주고, 시야를 넓히고, 새 기회를 보여준다.', role: 't', note: '주제문 (빈칸)', nc: 'r' },
        { text: '②~③ 보험 판매원: 큰 보험이나 작은 보험이나 드는 에너지는 같다.', role: 's', note: '예 1', nc: 'b' },
        { text: '④~⑥ 부동산 중개인: 부유한 집주인에게 부탁하는 것도 똑같이 쉽다.', role: 's', note: '예 2', nc: 'b' },
        { text: '⑦ 비전이 {r:클수록} 성공도 더 커진다.', role: 's', note: '결론', nc: 'r' }],
      verdict: '정답 ② Thinking big',
      say: ['{g:예시 두 개와 결론이 모두 ‘크게 생각하기’를 말해요.}'] },

    { type: 'summary', run: ['Chapter Review', '정답'], title: '{u:정답}',
      items: ['1 ②　2 ①　3 ①　4 ①',
              '5 ③ 세대 차를 극복하기 위해 서로 대화해야 한다.',
              '6 ③ 사람들은 가여운 존재를 도와주기를 좋아한다.',
              '7 ② The Reason Your House “Talks” at Night',
              '8 ② Thinking big'] },

    { type: 'words', run: ['다음 시간 단어 체크', 'Chapter Review'], title: '문제에 나온 중요 단어',
      words: [['benefit', '이점, 혜택'], ['factor', '요인'], ['interrupt', '방해하다'], ['claim', '주장하다'], ['generation', '세대'], ['wisdom', '지혜'],
              ['give birth to A', 'A를 낳다'], ['expand', '팽창하다'], ['shrink', '수축하다'], ['slightly', '조금'], ['opportunity', '기회'], ['wealthy', '부유한']] }
  ]
};
