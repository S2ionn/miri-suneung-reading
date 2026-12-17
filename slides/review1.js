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
              ['advertisement', '광고 (= ad)'], ['expand', '팽창하다'], ['shrink', '수축하다, 오그라들다'], ['opportunity', '기회'], ['property', '부동산; 재산, 소유물'], ['wealthy', '부유한']] },

    { type: 'question', run: ['[1-4] 1번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: '[ger:Eating] dark chocolate [v:can lower] the risk ((of [ger:suffering] a stroke)).', ko: '다크 초콜릿을 먹으면 뇌졸중에 걸릴 위험을 낮출 수 있다.' },
        { en: 'Recent studies [v:show] / that dark chocolate [v:has] {mark:a range of benefits}.', ko: '최근의 연구는 다크 초콜릿이 다양한 이점을 가지고 있다는 것을 보여준다.' },
        { en: 'Dark chocolate ((with high cacao content)) [v:can be used] / as a tool [ti:to reduce] stress.', ko: '카카오 함량이 높은 다크 초콜릿은 스트레스를 낮추는 수단으로 쓰일 수 있다.' }],
      blanks: [['주제문', '②', 'r']],
      vocab: [['lower', '낮추다'], ['risk', '위험'], ['suffer', '고통받다'], ['recent', '최근의'], ['a range of', '다양한'], ['benefit', '이점, 혜택'], ['cacao', '카카오 열매 ((초콜릿의 원료))'], ['content', '함량, 함유량'], ['*stroke', '뇌졸중']] },

    { type: 'question', run: ['[1-4] 2번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: 'Smartphones [v:are] {mark:a leading factor} ((in the lack of sleep)).', ko: '스마트폰은 수면 부족의 가장 주요한 요인이다.' },
        { en: 'The glow ((of the smartphone screen)) [v:can disturb] you / when [pt:falling] asleep.', ko: '스마트폰 화면의 불빛은 잠이 들 때 방해가 될 수 있다.' },
        { en: 'Smartphones [v:interrupt] sleep / with constant messages (([pt:coming] at all hours of the night)).', ko: '스마트폰은 밤새도록 지속적으로 오는 메시지로 잠을 방해한다.' }],
      blanks: [['주제문', '①', 'r']],
      vocab: [['leading', '주요한; 가장 중요한'], ['factor', '요인, 요소'], ['lack', '부족, 결핍'], ['glow', '불빛; 빛나다'], ['disturb', '방해하다'], ['fall asleep', '잠들다'], ['interrupt', '방해하다; 중단시키다'], ['constant', '지속적인; 끊임없는']] },

    { type: 'question', run: ['[1-4] 3번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: 'In Brazil, / {mark:family ties} [v:are] very important.', ko: '브라질에서는, 가족 간의 유대관계가 매우 중요하다.' },
        { en: 'In Brazil, / children often [v:choose] [ti:to live] with their parents / until they [v:are married].', ko: '브라질에서는 자녀들이 결혼할 때까지 부모와 함께 사는 것을 종종 선택한다.' },
        { en: 'When Brazilian children [v:grow up] / and [v:leave] home [ti:to marry], / they often [v:choose] their new home close by.', ko: '브라질의 아이들이 자라서 집을 떠나 결혼할 때, 그들은 흔히 (부모님 집) 근처에 새집을 고른다.' }],
      blanks: [['주제문', '①', 'r']],
      vocab: [['tie', '(강한) 유대관계'], ['close by', '인근에, 가까이']] },

    { type: 'question', run: ['[1-4] 4번', 'p.36'], q: '다음의 서로 연관된 세 문장 중 나머지 두 문장을 포괄하는 주제문을 고르시오.', circled: true,
      passage: [
        { en: 'Exercise [v:can be] {mark:much more than just [ger:burning] fat}.', ko: '운동은 단순히 지방을 태우는 것 그 이상이다.' },
        { en: 'If you [v:are doing] a team sport, / it [v:can be] a great way [ti:to find] new friends.', ko: '만약 당신이 팀 스포츠를 한다면 그것은 새로운 친구를 찾는 아주 좋은 방법이 될 수 있다.' },
        { en: 'Many people [v:claim] / that they [v:have] more energy available during the day / if they [v:work out].', ko: '많은 사람들이 운동을 하면 낮 동안 더 많은 에너지를 쓸 수 있다고 주장한다.' }],
      blanks: [['주제문', '①', 'r']],
      vocab: [['fat', '지방, 비계'], ['claim', '주장하다'], ['available', '이용할 수 있는'], ['work out', '운동하다']] },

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
        { en: 'In any society / there [v:will] always [v:be] differences / between the values ((of the old and the young)).', ko: '어느 사회에나 노인과 젊은이들 사이의 가치관 차이는 항상 존재할 것이다.' },
        { en: 'With today’s increasing rate ((of change)), / conflicts ((between older and younger generations)) [v:may be getting] worse.', ko: '오늘날의 점점 빨라지는 변화 속도와 함께, 나이 든 세대와 젊은 세대의 갈등도 점점 심해지고 있는지 모른다.' },
        { en: 'Younger people today [v:seem] [ti:to use] another language / on the Internet and cell phones.', ko: '요즘 젊은 사람들은 인터넷과 휴대폰에서 (기성세대와는) 다른 언어를 사용하는 것처럼 보인다.' },
        { en: 'This [v:makes] older people / feel left behind and fearful of change.', ko: '이는 나이 든 사람들에게 뒤처졌다는 느낌과 변화에 대한 두려움을 느끼게 한다.' },
        { en: '{mark:But} in order [ti:to create] harmony, / an open conversation ((between different generations)) [v:is] {mark:vital}.', ko: '그러나 조화를 이루려면 세대 간에 열린 대화를 갖는 일이 필수적이다.' },
        { en: 'It[v:’s] also necessary / for youth [ti:to question] the beliefs ((of their parents)).', ko: '그리고 젊은이들이 부모들의 신념에 의문을 던지는 일도 필요하다.' },
        { en: 'This [v:is] how they [v:can gain] the wisdom ((that [v:comes] with age)).', ko: '이것이 젊은이들이 연륜에서 오는 지혜를 얻을 수 있는 방법이다.' }],
      qlist: [['5', '① 젊은 사람들은 어른에게 순종해야 한다.<br>② 세대 간에도 같은 가치관을 공유해야 한다.<br>③ 세대 차를 극복하기 위해 서로 대화해야 한다.<br>④ 부모님의 신념에 의문을 제기할 줄 알아야 한다.<br>⑤ 인터넷에서 새로운 언어를 사용하지 말아야 한다.', '③']],
      vocab: [['value', '가치(관)'], ['rate', '속도, 비율'], ['conflict', '갈등'], ['generation', '세대'], ['leave behind', '~을 뒤처지게 하다, 뒤에 남겨 두다'], ['fearful of', '~을 두려워하는'], ['harmony', '조화, 화합'], ['conversation', '대화'], ['vital', '필수적인'], ['wisdom', '지혜']] },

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
        { en: 'When my brother and I [v:were] little, / our cat [v:gave] birth to seven kittens.', ko: '내 동생과 내가 어렸을 적에 우리 고양이가 새끼 고양이 일곱 마리를 낳았다.' },
        { en: 'Mom and Dad [v:said] / we [v:couldn’t keep] them, / so when they [v:were] old enough, / we [v:placed] an advertisement ((in the local newspaper)).', ko: '엄마와 아빠는 우리가 그들을 기를 수 없을 것이라 말씀하셔서 새끼 고양이들이 충분히 자랐을 때 우리는 지역 신문에 광고를 냈다.' },
        { en: 'It [v:read], / “Free to a good home: seven lovely kittens.”', ko: '광고에는 “훌륭한 집에 무료로 드립니다. 일곱 마리의 사랑스러운 새끼 고양이들입니다.”라고 적었다.' },
        { en: 'After three weeks, however, / we still [v:had] all of the kittens.', ko: '그러나 3주가 지나도 우리는 여전히 모든 새끼 고양이들을 데리고 있었다(아무도 데려가지 않았다).' },
        { en: 'So, / we [v:decided] [ti:to run] another ad.', ko: '그래서 우리는 또 다른 광고를 내기로 결심했다.' },
        { en: 'It [v:read], / “Free to a good home: one very ugly and shy kitten; six lovely ones.”', ko: '광고에는 “훌륭한 집에 무료로 드립니다. 한 마리는 매우 못생기고 수줍음을 타는 새끼 고양이이고 여섯 마리는 사랑스러운 고양이들입니다.”라고 적었다.' },
        { en: 'In just two days, / the “ugly and shy” kitten [v:had been chosen] seven times!', ko: '이틀 만에 그 ‘못생기고 수줍은’ 새끼 고양이는 일곱 번이나 선택받았다.' },
        { en: 'The world [v:is] full of kind people ((who [v:love] [ti:to help] those ((who [v:aren’t loved])))).', ko: '세상에는 사랑받지 못하는 자들을 도와주기 좋아하는 친절한 사람들로 가득 차 있다.' },
        { en: 'When we [v:look] for the good in others, / we usually [v:find] it.', ko: '우리가 다른 사람들에게서 선량함을 찾는다면 우리는 대개 그것을 발견하게 된다.' }],
      qlist: [['6', '① 솔직한 느낌을 주는 광고가 더 성공적이다.<br>② 사람과 반려동물은 서로 도움을 주고받는다.<br>③ 사람들은 가여운 존재를 도와주기를 좋아한다.<br>④ 반려동물을 기르면 정서 함양에 도움이 된다.<br>⑤ 사람들은 천성적으로 도움을 받고 싶어 한다.', '③']],
      vocab: [['give birth to A', 'A를 낳다'], ['advertisement', '광고 (= ad)'], ['read', '(~라고) 적혀[쓰여] 있다'], ['run', '(신문·잡지에) 싣다']],
      vocab2: [['shy', '수줍음을 타는']] },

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
        { en: 'All matter ― gases, liquids, and solids ― / [v:expands] when [pt:heated] / and [v:shrinks] when [pt:cooled].', ko: '기체, 액체, 그리고 고체 등 모든 물질은 열을 가하면 팽창하고 식으면 수축한다.' },
        { en: '{mark:This [v:explains]} some ((of the strange sounds ((that your house [v:makes] at night)))).', ko: '이것은 밤에 당신의 집에서 나는 이상한 소리들 중 일부를 설명해준다.' },
        { en: 'During the day, / the Sun [v:warms] the materials ((which [v:form] your house)) / ― like the wooden frame ((that [v:supports] its roof and walls)) ― / and they [v:expand].', ko: '낮 동안에 태양은 당신의 집을 형성하는 재료들, 즉 지붕과 벽을 지탱하는 나무 기둥 같은 재료들을 덥히며 따라서 재료는 팽창한다.' },
        { en: 'At night, / the temperature [v:drops] / and the materials [v:cool].', ko: '그러다가 밤에 기온이 떨어지면 재료는 식는다.' },
        { en: 'As they [v:cool], / they [v:move] and [v:shrink] slightly, / and this [v:causes] various sounds.', ko: '식으면서 재료들은 조금씩 움직이며 수축하게 되는데 이것이 다양한 소리를 만들어낸다.' },
        { en: 'The noises [v:seem] louder at night / because your home and neighborhood [v:are] so much quieter / than they [v:are] during the day.', ko: '이 소리는 밤에 더 크게 들리는데, 왜냐하면 당신의 집과 이웃은 낮 동안보다 밤에 훨씬 더 조용하기 때문이다.' },
        { en: 'This [v:is] the same reason / you [v:don’t notice] the sounds ((your refrigerator [v:makes])) in the daytime.', ko: '이것은 낮에 냉장고에서 나는 소리를 당신이 알아채지 못하는 이유와 같다.' },
        { en: 'But when you [v:are trying] [ti:to fall] asleep, / they[v:’re] suddenly loud and clear!', ko: '그러나 당신이 잠들려고 노력할 때 그 소리는 갑자기 크고 분명하게 들린다!' }],
      qlist: [['7', '① Nighttime Noises in Your Neighborhood<br>② The Reason Your House “Talks” at Night<br>③ Why Materials in Your House Should Not Move<br>④ Keeping Your House’s Temperature Comfortable<br>⑤ Changes in Temperature between Day and Night', '②']],
      vocab: [['gas', '기체(의)'], ['liquid', '액체(의)'], ['solid', '고체(의)'], ['expand', '팽창하다'], ['shrink', '수축하다, 오그라들다'], ['material', '재료, 물질'], ['frame', '뼈대; 골격']],
      vocab2: [['slightly', '조금, 약간'], ['various', '다양한'], ['refrigerator', '냉장고'], ['daytime', '낮 (시간)'], ['fall asleep', '잠들다'], ['[선택지]', ''], ['nighttime', '야간']] },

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
        { en: '________ [v:can] magically [v:open] doors for you, / [v:widen] your horizons, / and [v:show] you a whole new range ((of opportunities)).', ko: '크게 생각하는 것은 마법처럼 당신에게 (기회의) 문을 열어주고, 당신의 시야를 넓혀주며, 완전히 새로운 범주의 기회들을 당신에게 보여줄 수 있다.' },
        { en: 'Successful insurance salespeople [v:understand] this.', ko: '성공한 보험 판매원들은 이 점을 알고 있다.' },
        { en: 'It [v:takes] them the same amount ((of energy)) / [ti:to sell] a million-dollar policy / as it [v:does] [ti:to sell] a thousand-dollar policy.', ko: '그들이 백만 달러짜리 보험증서를 파는 데는 천 달러짜리 보험증서를 파는 데 드는 것과 동일한 에너지가 든다.' },
        { en: 'In the real estate business, / an agent’s fee [v:is] higher / for the more expensive properties.', ko: '부동산 사업에서도, 더 비싼 부동산에 대해 중개인 수수료가 더 높다.' },
        { en: 'If you[v:’re] a real estate agent, / you [v:might as well ask] the wealthy homeowners / [ti:to list] their property.', ko: '당신이 부동산 중개인이라면, 부유한 주택 소유주에게 그들의 재산을 매물로 요청하는 편이 낫다.' },
        { en: 'It[v:’s] just as easy / as [ger:asking] the poorer homeowners the same question.', ko: '그것은(부유한 주택 소유주에게 요청하는 것은) 돈 없는 주택 소유주에게 동일한 질문을 하는 것과 마찬가지로 수월하다.' },
        { en: 'What this [v:means] [v:is] simply this: / {mark:the grander your vision, / the greater your potential success}.', ko: '이것이 의미하는 바는 바로 이것이다. 즉 당신의 비전이 원대할수록, 당신의 잠재적 성공 가능성은 더욱더 커진다는 것이다.' }],
      qlist: [['8', '① Socializing　② Thinking big　③ Listening well<br>④ Creating an outline　⑤ Giving extra information', '②']],
      vocab: [['magically', '마법처럼'], ['widen[expand] one’s horizons', '시야를 넓히다'], ['whole', '완전히; 모든, 온전한'], ['range', '범주, 영역'], ['opportunity', '기회'], ['insurance', '보험(료)'], ['salesperson', '판매원'], ['policy', '보험증서; 정책'], ['real estate', '부동산; 부동산 중개업'], ['agent', '중개인, 대리인'], ['fee', '수수료; 요금, 회비'], ['property', '부동산; 재산, 소유물']],
      vocab2: [['might as well', '~하는 편이 낫다'], ['wealthy', '부유한'], ['homeowner', '주택 소유주'], ['[선택지]', ''], ['socialize', '(사람들과) 사귀다, 어울리다'], ['outline', '윤곽, 개요'], ['extra', '추가의']] },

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
      words: [['benefit', '이점, 혜택'], ['factor', '요인, 요소'], ['interrupt', '방해하다; 중단시키다'], ['claim', '주장하다'], ['generation', '세대'], ['wisdom', '지혜'],
              ['give birth to A', 'A를 낳다'], ['expand', '팽창하다'], ['shrink', '수축하다, 오그라들다'], ['slightly', '조금, 약간'], ['opportunity', '기회'], ['wealthy', '부유한']] }
  ]
};
