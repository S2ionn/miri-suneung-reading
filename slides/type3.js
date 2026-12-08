/* 미리 수능 영어 기초 독해 · Chapter 3 유형 03 제목 (p.72~75)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   지문의 {mark:} 는 정답 확인 때 형광펜 (주제문), side 의 Q 상자 답도 정답 확인 때 보인다
   expl 은 해설 */
const WORDS = {
  check: [['innovation', '혁신'], ['transportation[transport]', '교통(수단)'], ['various', '다양한, 여러 가지의'], ['[선택지]', ''], ['advance', '발전, 진전'], ['link', '잇다, 연결하다'], ['local', '현지의, 지역의']],
  taste: [['forgetful', '잘 잊어버리는'], ['<i>cf.</i> forgetfulness', '건망증'], ['perhaps', '아마도'], ['refresh', '생기를 되찾게 하다'], ['function', '기능; 기능하다'], ['It is known that', '~라고 알려져 있다'],
          ['brain tissue', '뇌 조직'], ['hence', '그러므로'], ['vital', '필수적인'], ['component', '(구성) 성분, 요소'], ['smooth', '원활한, 순조로운'], ['be short of', '~이 부족하다'],
          ['release', '내보내다'], ['shrink', '수축시키다'], ['decrease', '감소시키다'], ['restless', '산만한'], ['slow', '둔한, 이해가 느린'], ['frequent', '빈번한, 잦은'], ['lack', '부족하다; 부족']],
  p1: [['symbolize', '상징하다'], ['proverb', '속담'], ['particular', '특정한'], ['feature', '특징, 특성'], ['feather', '깃털'], ['flock', '모이다; 떼, 무리'], ['specific', '특정한; 구체적인'],
       ['warn', '경고하다'], ['lesson', '교훈'], ['indirect', '간접적인'], ['[선택지]', ''], ['saying', '속담, 격언'], ['path', '길']],
  p2: [['means', '수단, 방법'], ['dot', '점'], ['dash', '대시 기호'], ['originally', '원래'], ['inspire', '영감을 주다'], ['rapid', '신속한, 빠른'], ['long-distance', '장거리의'],
       ['tragic', '비극적인'], ['rush', '급히 움직이다'], ['remain', '남아 있다; 여전히 ~이다']],
  p3: [['market', '(시장에 상품을) 내놓다'], ['successfully', '성공적으로'], ['question', '의문을 갖다'], ['whether', '~인지'], ['ingredient', '성분; 재료'], ['contain', '함유하다'], ['mineral', '미네랄'],
       ['dry out', '건조하게 하다'], ['attack', '공격(하다)'], ['bacteria', '세균, 박테리아'], ['generally', '보통, 대개'], ['gentle', '부드러운'], ['[선택지]', ''], ['enemy', '적, 장애물']],
  p4: [['reintroduce', '다시 들여오다'], ['<i>cf.</i> reintroduction', '재도입'], ['multiply', '크게 증가하다'], ['status', '상태; 신분'], ['wander', '돌아다니다, 헤매다'], ['livestock', '가축'],
       ['capture', '포획하다, 붙잡다'], ['[선택지]', ''], ['rescue', '구하다, 구조하다'], ['unfortunate', '불행한, 운 없는']]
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
          'Innovations in transportation(교통의 혁신)은 Transport Advances(교통의 발전)로, connected various countries of the world(세계 여러 나라를 연결했다)는 Linking the World(세계를 잇다)로 말 바꿈했다.',
          '① Local Travel(지역 여행)은 세계 여러 나라를 연결했다는 내용과 맞지 않는다.'] }] }] },

    /* p.73 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'Are you a forgetful student? Do you often experience headaches? Then perhaps you just need to drink more water to refresh your brain function. It is known that 85% of our brain tissue is water. {mark:Hence, water is a vital component for the smooth function of our brain.} And according to research, if we are short of water, our brain releases a hormone called cortisol that shrinks the brain. This decreases memory power. If our brain is short of water, we become forgetful, restless, and slow. Headaches are also more frequent when our brain lacks water. So never ever let yourself get thirsty because you are making your brain shrink and become restless and forgetful.' }], src: '모의 응용', fn: '*cortisol 코티솔 ((스트레스를 받을 때 나오는 호르몬의 일종))', plain: true },
        { opts: ['No Water Before Meals', 'Save Water, Save Yourself', 'What Makes Your Brain Bigger?', 'Does Your Brain Get Enough Water?', 'Headaches: The First Sign of Forgetfulness'], answer: 3, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '여러분은 잘 잊어버리는 학생인가? 자주 두통을 겪는가? 그렇다면 아마 뇌 기능에 생기를 되찾게 하기 위해 물을 더 마시기만 하면 될 것이다. 우리 뇌 조직의 85%는 물이라고 알려져 있다.' },
        { ko: '그러므로 물은 뇌의 원활한 기능에 필수적인 요소이다. 그리고 연구에 따르면, 물이 부족하면 우리 뇌는 뇌를 수축시키는 코티솔이라는 호르몬을 내보낸다. 이것은 기억력을 감소시킨다.' },
        { ko: '뇌에 물이 부족하면 우리는 잘 잊어버리고, 산만해지고, 둔해진다. 뇌에 물이 부족할 때는 두통도 더 잦아진다. 그러니 절대로 목마르게 두지 마라. 뇌를 수축시키고 산만하고 잘 잊어버리게 만드는 것이기 때문이다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '④', t: [
          '<b>1</b>　지문의 앞부분을 통해, 이 지문이 물을 마시는 것에 관한 내용임을 알 수 있다.',
          '<b>2</b>　조금 더 읽어보니 주제문의 단서에 해당하는 Hence(그러므로)와 vital(필수적인)이 같이 쓰인 문장이 보인다. 아무래도 주제문일 가능성이 높아 보인다. 이 문장이 주제문이라면 이제 이것을 구체적으로 설명하는 내용이 나오겠지?',
          '<b>3</b>　뇌에 물이 부족하면 뇌가 수축해서 기억력이 감소하는 것을 비롯하여, 산만해지고, 두통이 생기는 등 여러 문제점이 발생한다고 말하고 있다.',
          '<b>4</b>　주제문과 뒤이어 나온 예시를 통해 우리는 이 지문의 주제가 ‘물을 충분히 마셔야 뇌가 원활하게 기능한다’라는 것임을 알 수 있다. 이를 함축적으로 가장 잘 표현한 제목은 ‘Does Your Brain Get Enough Water?’이다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>글의 소재</b> drinking water<br><b>주제문</b> 물은 뇌의 원활한 기능에 필수적인 요소이다.<br><b>예시</b> 뇌에 물이 부족할 경우 나타나는 여러 가지 문제들<br><b>맺음말</b> 뇌의 원활한 기능을 위해, 갈증이 나게 하지 마라.' }] },

    /* p.74 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: '{mark:Animals symbolize many different ideas and feelings in the Western world in proverbs.} They can be used to talk about humans as a group as well as humans with particular features. “Birds of a feather flock together,” uses birds to talk about all people. It means that people who are alike will usually gather together. Proverbs also talk about specific types of people. “Even a worm will turn,” uses the worm to talk about a weak person. The proverb says that even a weak person will fight if he or she is pushed hard enough. It warns us not to push people too hard. {mark:By using animals, proverbs can tell life lessons about people in an indirect way.}' }], plain: true },
        { opts: ['Don’t Make Somebody Angry!', 'How Have Proverbs Been Formed?', 'Several Interesting Sayings about Animals', 'Proverbs: A Path to Understanding Cultures', 'Animal Proverbs: Wise Words about Humans'], answer: 4, col: true }],
      side: [{ h: 'Q1', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① life lessons<br>② animal proverbs<br>③ ideas and feelings<br>${A('정답 ②')}` }, { words: WORDS.p1 }],
      trans: [
        { en: 'Animals [v:symbolize] many different ideas and feelings in the Western world / in proverbs.', ko: '서양에서 동물은 속담 속에서 여러 다양한 생각과 감정을 상징한다.' },
        { en: 'They [v:can be used] [ti:to talk] about humans as a group / as well as humans ((with particular features)).', ko: '동물은 특정한 특징을 가진 인간뿐만 아니라 집단으로서의 인간에 대해 이야기하는 데에도 쓰일 수 있다.' },
        { en: '“Birds of a feather flock together,” [v:uses] birds [ti:to talk] about all people. / It [v:means] / that people ((who [v:are] alike)) [v:will] usually [v:gather] together.', ko: '“같은 깃털의 새들끼리 모인다”는 모든 사람들에 대해 말하기 위해 새를 쓴다. 그것은 비슷한 사람들끼리 보통 함께 모인다는 뜻이다.' },
        { en: 'Proverbs also [v:talk] about specific types of people. / “Even a worm will turn,” [v:uses] the worm [ti:to talk] about a weak person.', ko: '속담은 특정한 유형의 사람들에 대해서도 이야기한다. “지렁이도 밟으면 꿈틀한다”는 약한 사람에 대해 말하기 위해 지렁이를 쓴다.' },
        { en: 'The proverb [v:says] / that even a weak person [v:will fight] / if he or she [v:is pushed] hard enough. / It [v:warns] us / not [ti:to push] people too hard.', ko: '그 속담은 약한 사람도 충분히 세게 밀어붙이면 맞서 싸울 것이라고 말한다. 그것은 사람들을 너무 세게 밀어붙이지 말라고 경고한다.' },
        { en: 'By [ger:using] animals, / proverbs [v:can tell] life lessons about people / in an indirect way.', ko: '동물을 이용함으로써, 속담은 사람에 관한 삶의 교훈을 간접적인 방식으로 전할 수 있다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '⑤ Animal Proverbs: Wise Words about Humans', t: [
        `첫 문장 ${E('Animals symbolize many different ideas and feelings in the Western world in proverbs.')}에서 글의 소재가 동물이 나오는 속담(animal proverbs)임을 알 수 있다(Q1).`,
        '이어서 “Birds of a feather flock together”는 사람 전체를, “Even a worm will turn”은 약한 사람을 동물에 빗대어 말하는 예로 나온다.',
        `마지막 문장 ${E('By using animals, proverbs can tell life lessons about people in an indirect way.')}가 주제를 정리한다. 동물 속담은 사람에 관한 삶의 교훈을 간접적으로 전한다.`,
        '⑤ ‘동물 속담: 인간에 관한 지혜로운 말’에서 life lessons about people을 Wise Words about Humans로 말 바꿈했다.',
        '① 누군가를 화나게 하지 마라는 지렁이 속담 하나의 교훈일 뿐이다. ② 속담이 만들어진 과정, ④ 문화 이해는 글에 나오지 않는다. ③ 동물에 관한 재미있는 속담은 속담이 사람에 관한 교훈을 준다는 핵심을 담지 못한다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'Morse code is a means of communication using dots and dashes to send a message. It was created by Samuel Morse, who was originally an artist. What made an artist decide to invent this system? {mark:Sadly, Morse was inspired to develop rapid, long-distance communication by a tragic event.} While working on a painting in Washington, Morse received a letter saying his wife was dying. He rushed to his home in New Haven but was too late. Morse knew that slow communication was the reason he never got to see his wife one last time. So, in 1836, Morse produced the first telegraph set and developed Morse code for it. Although telegraphs are no longer used, Morse code remains an important form of communication.' }], fn: '*telegraph 전신 ((전기나 전파를 이용한 통신))', plain: true },
        { opts: ['Is Morse Code Used Today?', 'The Tragic Life of Samuel Morse', 'Morse Code: The Product of Sadness', 'Let’s Learn How to Read Morse Code!', 'What Was Wrong with the Telegraph System?'], answer: 2, col: true }],
      side: [{ h: 'Q2', title: '글의 주제문을 찾아 밑줄 그으시오.', t: A('Sadly, Morse was inspired ~ by a tragic event.') }, { words: WORDS.p2 }],
      trans: [
        { en: 'Morse code [v:is] a means of communication / [pt:using] dots and dashes / [ti:to send] a message.', ko: '모스 부호는 메시지를 보내기 위해 점과 대시 기호를 사용하는 통신 수단이다.' },
        { en: 'It [v:was created] by Samuel Morse, / who [v:was] originally an artist. / What [v:made] an artist decide [ti:to invent] this system?', ko: '그것은 원래 화가였던 새뮤얼 모스가 만들었다. 무엇이 화가로 하여금 이 체계를 발명하기로 결심하게 했을까?' },
        { en: 'Sadly, / Morse [v:was inspired] [ti:to develop] rapid, long-distance communication / by a tragic event.', ko: '슬프게도, 모스는 한 비극적인 사건에서 영감을 받아 빠른 장거리 통신을 개발하게 되었다.' },
        { en: 'While [pt:working] on a painting in Washington, / Morse [v:received] a letter (([pt:saying] his wife [v:was dying])). / He [v:rushed] to his home in New Haven / but [v:was] too late.', ko: '워싱턴에서 그림을 그리던 중, 모스는 아내가 죽어 가고 있다는 편지를 받았다. 그는 뉴헤이븐의 집으로 급히 갔지만 너무 늦었다.' },
        { en: 'Morse [v:knew] / that slow communication [v:was] the reason ((he never [v:got] [ti:to see] his wife one last time)). / So, in 1836, / Morse [v:produced] the first telegraph set / and [v:developed] Morse code for it.', ko: '모스는 느린 통신 때문에 아내를 마지막으로 한 번 보지 못했다는 것을 알았다. 그래서 1836년, 모스는 최초의 전신 장치를 만들고 그것을 위한 모스 부호를 개발했다.' },
        { en: 'Although telegraphs [v:are] no longer [v:used], / Morse code [v:remains] an important form of communication.', ko: '전신은 더 이상 쓰이지 않지만, 모스 부호는 여전히 중요한 통신 형태이다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③ Morse Code: The Product of Sadness', t: [
        '모스 부호가 무엇인지, 원래 화가였던 새뮤얼 모스가 만들었다는 것을 소개한 뒤 What made an artist decide to invent this system?이라고 질문한다.',
        `그 질문에 대한 답 ${E('Sadly, Morse was inspired to develop rapid, long-distance communication by a tragic event.')}가 주제문이다(Q2). 질문 바로 뒤의 답은 주제문일 가능성이 높다.`,
        '이어서 아내가 죽어 갈 때 느린 통신 때문에 마지막 모습을 보지 못한 사건과, 그 일로 전신 장치와 모스 부호를 개발했다는 내용이 나온다.',
        '③ ‘모스 부호: 슬픔의 산물’은 a tragic event에서 영감을 받아 만들었다는 주제문을 The Product of Sadness로 말 바꿈했다.',
        '① 오늘날 쓰이는지는 마지막 문장에만 나온다. ② 모스의 비극적인 삶 전체가 아니라 모스 부호를 만든 계기를 다룬다. ④ 모스 부호 읽는 법, ⑤ 전신 체계의 문제점은 글에 나오지 않는다.'] }] }] },

    /* p.75 */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'We wash our hands with soap, brush our teeth with toothpaste, and clean our hair with shampoo. That’s how it’s always been, right? Actually, shampoo is only about 100 years old. Before that, people washed their hair with soap once or twice a month. {mark:Shampoo has been marketed successfully, but many people question whether it’s good for your hair.} A few key ingredients in shampoo may be the problem. Almost all shampoos contain alcohol and mineral oil. The alcohol dries out your hair, and dry hair can be attacked by bacteria. Mineral oil is generally used to make shampoos gentler, but it can cause various skin problems.' }], plain: true },
        { opts: ['The History of Shampoo', 'Do We Really Need Shampoo?', 'Mineral Oil: Your Hair’s Enemy', 'Shampoo: A Marketing Success!', 'How Should We Wash Our Hair?'], answer: 1, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① soap<br>② shampoo<br>③ skin problems<br>${A('정답 ②')}` }, { words: WORDS.p3 }],
      trans: [
        { en: 'We [v:wash] our hands with soap, [v:brush] our teeth with toothpaste, / and [v:clean] our hair with shampoo. / That[v:’s] how it[v:’s] always [v:been], right?', ko: '우리는 비누로 손을 씻고, 치약으로 이를 닦고, 샴푸로 머리를 감는다. 늘 그래 왔다, 그렇지 않은가?' },
        { en: 'Actually, / shampoo [v:is] only about 100 years old. / Before that, / people [v:washed] their hair with soap / once or twice a month.', ko: '사실 샴푸는 겨우 100년 정도밖에 되지 않았다. 그 전에는 사람들이 한 달에 한두 번 비누로 머리를 감았다.' },
        { en: 'Shampoo [v:has been marketed] successfully, / but many people [v:question] / whether it[v:’s] good for your hair.', ko: '샴푸는 성공적으로 시장에 나왔지만, 많은 사람들은 그것이 머리카락에 좋은지 의문을 갖는다.' },
        { en: 'A few key ingredients ((in shampoo)) [v:may be] the problem. / Almost all shampoos [v:contain] alcohol and mineral oil.', ko: '샴푸 속 몇 가지 주요 성분이 문제일 수 있다. 거의 모든 샴푸에는 알코올과 미네랄 오일이 들어 있다.' },
        { en: 'The alcohol [v:dries out] your hair, / and dry hair [v:can be attacked] by bacteria. / Mineral oil [v:is] generally [v:used] [ti:to make] shampoos gentler, / but it [v:can cause] various skin problems.', ko: '알코올은 머리카락을 건조하게 하고, 건조한 머리카락은 세균의 공격을 받을 수 있다. 미네랄 오일은 보통 샴푸를 더 부드럽게 하려고 쓰이지만, 여러 가지 피부 문제를 일으킬 수 있다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '② Do We Really Need Shampoo?', t: [
        '비누, 치약, 샴푸를 늘 써 왔다고 생각하지만 사실 샴푸는 100년 정도밖에 되지 않았다며, 글의 소재가 샴푸(shampoo)임을 알려준다(Q3).',
        `${E('Shampoo has been marketed successfully, but many people question whether it’s good for your hair.')}가 주제문이다. but 뒤에서 샴푸가 머리카락에 좋은지 의문을 제기한다.`,
        '뒷부분은 그 이유로 알코올이 머리카락을 건조하게 해 세균의 공격을 받게 하고, 미네랄 오일이 피부 문제를 일으킬 수 있다고 설명한다.',
        '② ‘우리에게 정말 샴푸가 필요할까?’는 샴푸가 좋은지 의문을 갖는다는 주제문을 의문문으로 말 바꿈했다.',
        '① 샴푸의 역사는 도입부에만 나온다. ③ 미네랄 오일은 샴푸의 문제 성분 중 하나일 뿐이다. ④ 마케팅 성공은 but 앞의 내용으로, 글이 말하려는 것은 그 뒤의 의문이다. ⑤ 머리 감는 방법은 다루지 않는다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: '다음 글의 제목으로 가장 적절한 것은?' },
        { pas: [{ en: 'In 1995, gray wolves were reintroduced into Yellowstone National Park, where they had once lived free. The move was a great success for the listed endangered species; their numbers multiplied and their “endangered” status was dropped. {mark:But perhaps because their numbers increased so greatly, some wolves started to go outside the areas of the park.} In some cases, they wandered onto farms next to the park and killed farmers’ livestock. The Federal Animal Damage Control agency (ADC) responded by capturing wolves that were known to have killed livestock. But it wasn’t enough, and farmers were soon allowed to shoot wolves found attacking animals on their land.' }], fn: '*endangered 멸종 위기에 처한', plain: true },
        { opts: ['Gray Wolf Attacks on Humans', 'Gray Wolves: Endangered Species', 'Rescuing Gray Wolves from Danger', 'Farmers’ Old War Against Gray Wolves', 'Unfortunate Effects of Gray Wolf Reintroduction'], answer: 4, col: true }],
      side: [{ h: 'Q4', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① gray wolves<br>② national park<br>③ endangered species<br>${A('정답 ①')}` }, { words: WORDS.p4 }],
      trans: [
        { en: 'In 1995, / gray wolves [v:were reintroduced] into Yellowstone National Park, / where they [v:had] once [v:lived] free.', ko: '1995년, 회색늑대가 한때 자유롭게 살았던 옐로스톤 국립공원에 다시 들여와졌다.' },
        { en: 'The move [v:was] a great success for the listed endangered species; / their numbers [v:multiplied] / and their “endangered” status [v:was dropped].', ko: '그 조치는 멸종 위기종으로 지정된 그 동물에게 큰 성공이었다. 개체 수가 크게 늘었고 ‘멸종 위기’ 상태에서 벗어났다.' },
        { en: 'But perhaps because their numbers [v:increased] so greatly, / some wolves [v:started] [ti:to go] outside the areas of the park.', ko: '하지만 아마도 개체 수가 너무 많이 늘어났기 때문에, 일부 늑대들이 공원 구역 밖으로 나가기 시작했다.' },
        { en: 'In some cases, / they [v:wandered] onto farms next to the park / and [v:killed] farmers’ livestock.', ko: '어떤 경우에는 공원 옆 농장으로 돌아다니며 농부들의 가축을 죽였다.' },
        { en: 'The Federal Animal Damage Control agency (ADC) [v:responded] / by [ger:capturing] wolves ((that [v:were known] [ti:to have killed] livestock)).', ko: '연방 동물 피해 관리국(ADC)은 가축을 죽인 것으로 알려진 늑대들을 포획하는 것으로 대응했다.' },
        { en: 'But it [v:wasn’t] enough, / and farmers [v:were] soon [v:allowed] [ti:to shoot] wolves (([pt:found] [ger:attacking] animals on their land)).', ko: '하지만 그것으로는 충분하지 않았고, 곧 농부들은 자기 땅에서 동물을 공격하는 늑대를 쏘는 것이 허용되었다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '⑤ Unfortunate Effects of Gray Wolf Reintroduction', t: [
        '1995년 회색늑대(gray wolves)를 옐로스톤 국립공원에 다시 들여왔고, 개체 수가 늘어 멸종 위기 상태에서 벗어났다는 성공으로 시작한다(Q4).',
        `${E('But perhaps because their numbers increased so greatly, some wolves started to go outside the areas of the park.')}에서 But으로 흐름이 바뀐다. 이 문장이 글의 중심이다.`,
        '그 뒤로 늑대가 농장의 가축을 죽이고, 당국이 늑대를 포획하고, 결국 농부들이 늑대를 쏘는 것이 허용되었다는 좋지 않은 결과가 이어진다.',
        '⑤ ‘회색늑대 재도입의 불행한 결과’는 재도입(reintroduced) 이후 벌어진 문제들을 Unfortunate Effects로 말 바꿈했다.',
        '① 늑대는 사람이 아니라 가축을 공격했다. ② 멸종 위기종이었다는 것은 도입부에만 나온다. ③ 늑대를 위험에서 구하는 내용이 아니다. ④ 농부와 늑대의 싸움은 재도입 이후의 일이지 오래된 싸움이 아니다.'] }] }] }
  ]
};
