/* 미리 수능 영어 기초 독해 · Chapter 3 유형 03 제목 (p.72~75)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (주제문), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  check: [['innovation', '혁신'], ['transportation[transport]', '교통(수단)'], ['various', '다양한, 여러 가지의'], ['[선택지]', ''], ['advance', '발전, 진전'], ['link', '잇다, 연결하다'], ['local', '현지의, 지역의']],
  taste: [['forgetful', '잘 잊어버리는, 건망증이 있는'], ['<i>cf.</i> forgetfulness', '건망증'], ['perhaps', '아마도'], ['refresh', '생기를 되찾게 하다'], ['function', '기능; 기능하다'], ['It is known that', '~라고 알려져 있다'], ['brain tissue', '뇌 조직'], ['hence', '그러므로'], ['vital', '필수적인'], ['component', '(구성) 성분, 요소'], ['smooth', '원활한, 순조로운'], ['be short of', '~이 부족하다'], ['release', '내보내다, 풀어주다; 표출하다'], ['hormone', '호르몬'], ['shrink', '수축시키다, 줄어들게 하다; 줄어들다'], ['decrease', '감소시키다; 감소하다'], ['restless', '산만한'], ['slow', '둔한, 이해가 느린'], ['frequent', '빈번한, 잦은'], ['lack', '부족하다; 부족, 결핍']],
  p1: [['symbolize', '상징하다'], ['proverb', '속담'], ['particular', '특정한'], ['feature', '특징, 특성'], ['feather', '깃털'], ['flock', '모이다; 떼, 무리'], ['specific', '특정한; 구체적인, 명확한'], ['warn', '경고하다'], ['lesson', '교훈'], ['indirect', '간접적인'], ['[선택지]', ''], ['saying', '속담, 격언'], ['path', '길']],
  p2: [['means', '수단, 방법'], ['dot', '점'], ['dash', '대시 기호'], ['originally', '원래'], ['inspire', '영감을 주다'], ['rapid', '신속한, 빠른'], ['long-distance', '장거리의'], ['tragic', '비극적인'], ['rush', '급히 움직이다; 서두르다'], ['remain', '남아 있다; 여전히 ~이다']],
  p3: [['market', '(시장에 상품을) 내놓다'], ['successfully', '성공적으로'], ['question', '의문을 갖다; 질문하다'], ['whether', '~인지; ~이든'], ['ingredient', '성분; 재료'], ['contain', '함유하다'], ['mineral', '미네랄'], ['dry out', '건조하게 하다'], ['attack', '공격(하다)'], ['bacteria', '세균, 박테리아'], ['generally', '보통, 대개'], ['gentle', '부드러운; 온화한'], ['[선택지]', ''], ['enemy', '적, 장애물']],
  p4: [['reintroduce', '다시 들여오다'], ['<i>cf.</i> reintroduction', '재도입'], ['multiply', '크게 증가하다; 곱하다'], ['status', '상태; 신분; 지위'], ['wander', '돌아다니다, 헤매다'], ['livestock', '가축'], ['capture', '포획하다, 붙잡다'], ['[선택지]', ''], ['rescue', '구하다, 구조하다'], ['unfortunate', '불행한, 운 없는']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;

const UNIT = {
  id: 'type3',
  look: 'v2 bookpage',
  title: 'Chapter 3 유형 03 제목',
  slides: [
    { type: 'cover', chapter: 'Chapter 3 · 큰 그림 파악하기', title: ['유형 03', '{t:제목}'],
      book: '미리 수능 영어 기초 독해 · p.72~75' },

    /* p.72 */
    { type: 'page', sec: ['03', '제목'],
      blocks: [
        { list: ['앞서 나온 유형들과 마찬가지로 Chapter 1에서 공부한 <b>글의 주제 찾기</b>가 적용되는 유형이에요.', '글의 주제를 함축적으로 표현한 제목을 고르는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['다음 글의 제목으로 가장 적절한 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['g', '이 유형도 글의 소재를 파악하고, 글의 주제를 찾으면 되는 거죠?'],
          ['t', '맞아. 그런데 선택지가 글의 핵심 내용을 심하게 <b>말 바꿈</b>(paraphrasing)하거나 <b>의문문</b>이나 <b>속담</b>으로 나오기도 해서 앞서 나온 유형들보다 더 어렵게 느껴질 수 있어.'],
          ['g', '말 바꿈이 뭐예요? 같은 뜻을 가진 다른 단어로 바꿔 쓰는 거예요?']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '응. 문장의 의미는 그대로 유지하면서 단어나 형식을 바꾸는 걸 말해.<br>예를 들어서, Dr. John Ross was well-known for helping his patients.(존 로스 의사는 환자들을 돕는 것으로 유명했다.)라는 주제문이 있는데, 이걸 제목 유형의 선택지로 바꾸면 A Warm-Hearted Doctor(따뜻한 마음을 가진 한 의사)가 되는 거야.'],
          ['g', '아! 그러니까 helping his patients를 warm-hearted로 말 바꿈한 거군요!']] }] },

    { type: 'page',
      blocks: [
        { check: '아래의 문장을 말 바꿈한 것으로 적절한 것을 고르시오.' },
        { given: 'Innovations in transportation connected various countries of the world.' },
        { opts: ['Advances in Local Travel', 'Transport Advances: Linking the World'], answer: 1, col: true }],
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '② Transport Advances: Linking the World', t: [
          '교통수단의 혁신은 세계의 여러 나라를 연결했다.'] }] }] },

    /* p.73 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'Are you a forgetful student? Do you often experience headaches? Then perhaps you just need to drink more water to refresh your brain function. It is known that 85% of our brain tissue is water. {mark:Hence, water is a vital component for the smooth function of our brain.} And according to research, if we are short of water, our brain releases a hormone called cortisol that shrinks the brain. This decreases memory power. If our brain is short of water, we become forgetful, restless, and slow. Headaches are also more frequent when our brain lacks water. So never ever let yourself get thirsty because you are making your brain shrink and become restless and forgetful.' }], src: '모의 응용', fn: '*cortisol 코티솔 ((스트레스를 받을 때 나오는 호르몬의 일종))', plain: true },
        { opts: ['No Water Before Meals', 'Save Water, Save Yourself', 'What Makes Your Brain Bigger?', 'Does Your Brain Get Enough Water?', 'Headaches: The First Sign of Forgetfulness'], answer: 3, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '당신은 잘 잊어버리는 학생인가? 당신은 종종 두통을 경험하는가? 그렇다면 아마도 뇌기능이 생기를 되찾게 하기 위해 물을 더 많이 마실 필요가 있다. 뇌 조직의 85%가 물이라고 알려져 있다.' },
        { ko: '그러므로 물은 우리 뇌의 원활한 기능을 위한 필수 구성 성분이다. 연구에 따르면, (신체에) 물이 부족하면, 뇌는 뇌를 수축시키는 코티솔이라 불리는 호르몬을 분비한다. 이것이 기억력을 감퇴시킨다.' },
        { ko: '뇌에 물이 부족하면, 잘 잊어버리게 되고, 산만해지고, 둔해진다. 우리의 뇌에 물이 부족할 때 두통 또한 더 빈번하다. 그러므로, 절대 갈증이 나게 하지 마라. 왜냐하면 뇌를 수축시키고, 산만하게 하고, 잘 잊어버리게 하기 때문이다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '④', t: [
          '다섯 번째 문장(Hence, water is a vital component for the smooth function of our brain.)이 주제문이다.',
          '뇌에 물이 부족할 때 발생하는 문제점들이 뒤이어 예시로 제시되면서 주제문을 뒷받침해주고 있다.',
          '따라서 글의 주제를 가장 잘 표현한 제목은 ④이다.',
          '①, ② 지문의 핵심 소재 중 하나인 water를 이용한 오답이다.',
          '⑤ 지문에 반복해서 나오는 headaches와 forgetful을 이용한 오답이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>글의 소재</b> drinking water<br><b>주제문</b> 물은 뇌의 원활한 기능에 필수적인 요소이다.<br><b>예시</b> 뇌에 물이 부족할 경우 나타나는 여러 가지 문제들<br><b>맺음말</b> 뇌의 원활한 기능을 위해, 갈증이 나게 하지 마라.' }] },

    /* p.74 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: '{mark:Animals symbolize many different ideas and feelings in the Western world in proverbs.} They can be used to talk about humans as a group as well as humans with particular features. “Birds of a feather flock together,” uses birds to talk about all people. It means that people who are alike will usually gather together. Proverbs also talk about specific types of people. “Even a worm will turn,” uses the worm to talk about a weak person. The proverb says that even a weak person will fight if he or she is pushed hard enough. It warns us not to push people too hard. {mark:By using animals, proverbs can tell life lessons about people in an indirect way.}' }], plain: true },
        { opts: ['Don’t Make Somebody Angry!', 'How Have Proverbs Been Formed?', 'Several Interesting Sayings about Animals', 'Proverbs: A Path to Understanding Cultures', 'Animal Proverbs: Wise Words about Humans'], answer: 4, col: true }],
      side: [{ h: 'Q1', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① life lessons<br>② animal proverbs<br>③ ideas and feelings<br>${A('정답 ②')}` }, { words: WORDS.p1 }],
      trans: [
        { en: 'Animals [v:symbolize] many different ideas and feelings in the Western world / in proverbs.', ko: '속담에서 동물은 서구 세계의 서로 다른 여러 가지 생각과 느낌을 상징한다.' },
        { en: 'They [v:can be used] [ti:to talk] about humans as a group / as well as humans ((with particular features)).', ko: '동물은 특정한 특징을 지닌 사람뿐만 아니라 집단으로서의 인간에 관하여 말하는 데도 사용될 수 있다.' },
        { en: '“Birds of a feather flock together,” [v:uses] birds [ti:to talk] about all people. / It [v:means] / that people ((who [v:are] alike)) [v:will] usually [v:gather] together.', ko: '‘유유상종(같은 깃털을 가진 새들이 함께 모인다)’이란 속담은 모든 사람에 대해 말하기 위해 새를 사용한 것이다. 그것은 비슷한 사람들끼리 대개 함께 모인다는 의미이다.' },
        { en: 'Proverbs also [v:talk] about specific types of people. / “Even a worm will turn,” [v:uses] the worm [ti:to talk] about a weak person.', ko: '속담은 특정 유형의 사람에 대해 말하기도 한다. ‘지렁이도 밟으면 꿈틀한다’라는 속담은 약한 사람에 대해 말하기 위해 지렁이를 사용한다.' },
        { en: 'The proverb [v:says] / that even a weak person [v:will fight] / if he or she [v:is pushed] hard enough. / It [v:warns] us / not [ti:to push] people too hard.', ko: '이 속담은 약한 사람이라도 너무 몰아붙이면 반항할 수 있음을 말하고 있다. 그것은 사람을 너무 심하게 몰아붙이지 말라고 우리에게 경고한다.' },
        { en: 'By [ger:using] animals, / proverbs [v:can tell] life lessons about people / in an indirect way.', ko: '동물을 사용함으로써, 속담은 간접적으로 사람에 관한 삶의 교훈을 말해줄 수 있다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤ Animal Proverbs: Wise Words about Humans', t: [
        '속담에서 동물은 인간의 여러 생각과 모습을 상징하는 데 사용된다는 내용이다.',
        '첫 번째 문장과 마지막 문장에서 이와 같은 주제가 잘 드러나 있다.',
        '따라서 글의 제목으로 가장 적절한 것은 ⑤이다.',
        '③ 동물에 관한 흥미로운 속담들을 나열해주는 글이 아니라 속담에 동물이 사용되는 이유에 대해 말해주는 글이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'Morse code is a means of communication using dots and dashes to send a message. It was created by Samuel Morse, who was originally an artist. What made an artist decide to invent this system? {mark:Sadly, Morse was inspired to develop rapid, long-distance communication by a tragic event.} While working on a painting in Washington, Morse received a letter saying his wife was dying. He rushed to his home in New Haven but was too late. Morse knew that slow communication was the reason he never got to see his wife one last time. So, in 1836, Morse produced the first telegraph set and developed Morse code for it. Although telegraphs are no longer used, Morse code remains an important form of communication.' }], fn: '*telegraph 전신 ((전기나 전파를 이용한 통신))', plain: true },
        { opts: ['Is Morse Code Used Today?', 'The Tragic Life of Samuel Morse', 'Morse Code: The Product of Sadness', 'Let’s Learn How to Read Morse Code!', 'What Was Wrong with the Telegraph System?'], answer: 2, col: true }],
      side: [{ h: 'Q2', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('Sadly, Morse was inspired ~ by a tragic event.') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Morse code [v:is] a means of communication / [pt:using] dots and dashes / [ti:to send] a message.', ko: '모스 부호는 점과 대시 기호를 이용하여 메시지를 보내는 통신 수단이다.' },
        { en: 'It [v:was created] by Samuel Morse, / who [v:was] originally an artist. / What [v:made] an artist decide [ti:to invent] this system?', ko: '그것은 새뮤얼 모스에 의해 개발되었는데, 그는 원래 화가였다. 무엇이 화가로 하여금 이 시스템을 발명하게 했을까?' },
        { en: 'Sadly, / Morse [v:was inspired] [ti:to develop] rapid, long-distance communication / by a tragic event.', ko: '슬프게도, 모스는 비극적 사건 때문에 신속한 장거리 통신 수단을 개발해야겠다는 영감을 받았다.' },
        { en: 'While [pt:working] on a painting in Washington, / Morse [v:received] a letter (([pt:saying] his wife [v:was dying])). / He [v:rushed] to his home in New Haven / but [v:was] too late.', ko: '워싱턴에서 그림 작업을 하던 중, 모스는 아내가 죽어가고 있다는 편지를 받았다. 그는 뉴헤이븐에 있는 자신의 집으로 급히 달려갔으나, 너무 늦고 말았다.' },
        { en: 'Morse [v:knew] / that slow communication [v:was] the reason ((he never [v:got] [ti:to see] his wife one last time)). / So, in 1836, / Morse [v:produced] the first telegraph set / and [v:developed] Morse code for it.', ko: '모스는 속도가 느린 통신이 그가 아내를 마지막으로 한 번 보지 못했던 이유라는 사실을 알았다. 그래서 1836년 모스는 최초의 전신기를 제작했으며, 이를 위한 모스 부호를 개발했다.' },
        { en: 'Although telegraphs [v:are] no longer [v:used], / Morse code [v:remains] an important form of communication.', ko: '전신은 이제 더 이상 사용되지 않지만, 모스 부호는 중요한 통신 형식으로 남아 있다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③ Morse Code: The Product of Sadness', t: [
        '본래 화가였던 모스가 아내를 잃은 슬픔을 겪은 후 모스 부호를 발명하게 되었다는 이야기이다.',
        '따라서 글의 제목으로 가장 적절한 것은 ③이다.',
        '② 지문에 나온 단어 tragic을 이용하여 그럴듯하게 만든 오답선지로, 전반적인 내용을 포괄할 수 없다.'] }] }] },

    /* p.75 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'We wash our hands with soap, brush our teeth with toothpaste, and clean our hair with shampoo. That’s how it’s always been, right? Actually, shampoo is only about 100 years old. Before that, people washed their hair with soap once or twice a month. {mark:Shampoo has been marketed successfully, but many people question whether it’s good for your hair.} A few key ingredients in shampoo may be the problem. Almost all shampoos contain alcohol and mineral oil. The alcohol dries out your hair, and dry hair can be attacked by bacteria. Mineral oil is generally used to make shampoos gentler, but it can cause various skin problems.' }], plain: true },
        { opts: ['The History of Shampoo', 'Do We Really Need Shampoo?', 'Mineral Oil: Your Hair’s Enemy', 'Shampoo: A Marketing Success!', 'How Should We Wash Our Hair?'], answer: 1, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① soap<br>② shampoo<br>③ skin problems<br>${A('정답 ②')}` }, { words: WORDS.p3 }],
      trans: [
        { en: 'We [v:wash] our hands with soap, [v:brush] our teeth with toothpaste, / and [v:clean] our hair with shampoo. / That[v:’s] how it[v:’s] always [v:been], right?', ko: '우리는 비누로 손을 씻고, 치약으로 이를 닦으며, 샴푸로 머리를 감는다. 그런데 이것이 언제나 그래왔던 것일까?' },
        { en: 'Actually, / shampoo [v:is] only about 100 years old. / Before that, / people [v:washed] their hair with soap / once or twice a month.', ko: '샴푸는 사실 (그 역사가) 100년 정도밖에 되지 않았다. 그 전에는 사람들이 한 달에 한두 번 비누로 머리를 감았다.' },
        { en: 'Shampoo [v:has been marketed] successfully, / but many people [v:question] / whether it[v:’s] good for your hair.', ko: '샴푸는 성공적으로 시장에 출시되었으나, 많은 사람이 샴푸가 머리카락에 좋은지 의문을 갖고 있다.' },
        { en: 'A few key ingredients ((in shampoo)) [v:may be] the problem. / Almost all shampoos [v:contain] alcohol and mineral oil.', ko: '샴푸의 몇몇 핵심 성분이 문제가 될 수 있다. 거의 모든 샴푸가 알코올과 미네랄 오일을 함유하고 있다.' },
        { en: 'The alcohol [v:dries out] your hair, / and dry hair [v:can be attacked] by bacteria. / Mineral oil [v:is] generally [v:used] [ti:to make] shampoos gentler, / but it [v:can cause] various skin problems.', ko: '알코올은 머리카락을 건조하게 만드는데, 머리카락이 건조하면 세균의 공격을 받을 수 있다. 미네랄 오일은 보통 샴푸를 더 부드럽게 만드는 데 사용되지만, 여러 가지 피부 문제를 일으킬 수 있다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '② Do We Really Need Shampoo?', t: [
        '우리는 샴푸로 머리를 감지만, 과연 샴푸가 꼭 필요한지 의문을 제기하고 있는 글이다.',
        '마지막 부분에서 샴푸의 성분인 알코올과 미네랄 오일이 일으킬 수 있는 여러 가지 문제를 언급하며 마무리하고 있다.',
        '따라서 이것을 함축적으로 나타낸 가장 적절한 제목은 ②이다.',
        '③, ④ 지문에 나온 어구를 활용한 오답이다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'In 1995, gray wolves were reintroduced into Yellowstone National Park, where they had once lived free. The move was a great success for the listed endangered species; their numbers multiplied and their “endangered” status was dropped. {mark:But perhaps because their numbers increased so greatly, some wolves started to go outside the areas of the park.} In some cases, they wandered onto farms next to the park and killed farmers’ livestock. The Federal Animal Damage Control agency (ADC) responded by capturing wolves that were known to have killed livestock. But it wasn’t enough, and farmers were soon allowed to shoot wolves found attacking animals on their land.' }], fn: '*endangered 멸종 위기에 처한', plain: true },
        { opts: ['Gray Wolf Attacks on Humans', 'Gray Wolves: Endangered Species', 'Rescuing Gray Wolves from Danger', 'Farmers’ Old War Against Gray Wolves', 'Unfortunate Effects of Gray Wolf Reintroduction'], answer: 4, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① gray wolves<br>② national park<br>③ endangered species<br>${A('정답 ①')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'In 1995, / gray wolves [v:were reintroduced] into Yellowstone National Park, / where they [v:had] once [v:lived] free.', ko: '1995년, 옐로스톤 국립공원에 회색늑대들을 다시 들여왔는데, 이곳은 회색늑대들이 한때 자유롭게 살았던 곳이었다.' },
        { en: 'The move [v:was] a great success for the listed endangered species; / their numbers [v:multiplied] / and their “endangered” status [v:was dropped].', ko: '그 이동은 등록된 멸종 위기종인 회색늑대에게 커다란 성공이었는데, 늑대의 개체수가 크게 증가하여 ‘멸종 위기’ 상태가 낮아졌다.' },
        { en: 'But perhaps because their numbers [v:increased] so greatly, / some wolves [v:started] [ti:to go] outside the areas of the park.', ko: '그러나 개체수가 크게 증가했기 때문인지, 일부 늑대는 공원 구역 바깥으로 나가기 시작했다.' },
        { en: 'In some cases, / they [v:wandered] onto farms next to the park / and [v:killed] farmers’ livestock.', ko: '어떤 경우에는 공원 부근 농장을 돌아다니며 농부들의 가축을 죽이기도 했다.' },
        { en: 'The Federal Animal Damage Control agency (ADC) [v:responded] / by [ger:capturing] wolves ((that [v:were known] [ti:to have killed] livestock)).', ko: '연방 동물피해관리국(ADC)은 가축을 죽인 것으로 알려진 늑대들을 포획함으로써 이에 대응했다.' },
        { en: 'But it [v:wasn’t] enough, / and farmers [v:were] soon [v:allowed] [ti:to shoot] wolves (([pt:found] [ger:attacking] animals on their land)).', ko: '그러나 그것으로 충분하지 않아, 곧 자기 땅에서 동물을 공격하는 늑대들에게 농부들이 총을 쏠 수 있도록 허용되었다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '⑤ Unfortunate Effects of Gray Wolf Reintroduction', t: [
        '늑대를 국립공원에 다시 들여왔다가 오히려 개체수가 너무 많이 증가해 농부들이 피해를 입는 부작용이 발생했다는 내용이다.',
        '늑대를 다시 들여온 것이 나쁜 영향을 불러일으켰다는 내용을 담아야 하므로 글의 제목으로 가장 적절한 것은 ⑤이다.',
        '② 정답이 되기에는 너무 포괄적이다.',
        '③ 늑대를 멸종 위기에서 구하기 위한 노력이 성공했다는 글의 초반부 내용으로 유추할 수 있는 오답이나 세부사항에 불과하다.'] }] }] }
  ]
};
