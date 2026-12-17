/* 미리 수능 영어 기초 독해 · Chapter 6 유형 14 장문 (p.126~131)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   장문은 지문 슬라이드(해석 포함) → 문제 슬라이드(두세 문항) → 해설 슬라이드 순서
   (a)~(e) 의 밑줄은 <u>, {mark:} 는 정답 확인 때 형광펜, 정답·Q 답은 정답 및 해설(p.35~37) 기준
   이 유형은 책에 CHECK UP 이 없다 */
const WORDS = {
  taste: [['ideal', '이상적인; 이상(적인 것)'], ['assume', '가정하다; 추정하다'], ['standard', '표준의, 일반적인'], ['specific', '특정한; 구체적인'], ['vary', '다르다, 달라지다'], ['gender', '성별, 성'],
          ['recommendation', '권장; 추천'], ['contribute to A', 'A에 기여하다'], ['quality', '질'], ['quantity', '양'], ['sleep clinician', '수면 임상의'], ['set-point', '설정값'], ['impact', '영향'],
          ['explore', '살피다; 탐구하다'], ['release', '방출하다; 풀어 주다'], ['core', '중심부'], ['[선택지]', ''], ['posture', '자세']],
  p1: [['take action', '행동을 취하다, 행동에 옮기다'], ['blood pressure', '혈압'], ['breathe', '호흡하다'], ['sharpen', '예민하게[날카롭게] 하다'], ['constant', '지속적인'], ['brief', '잠깐의; 짧은'],
       ['state', '상태'], ['threat', '위협'], ['immediate', '즉각적인; 당면한'], ['expand', '확장시키다'], ['neglect', '소홀히 하다; 방치하다'], ['long-term', '장기적인 (↔ short-term 단기적인)'],
       ['outcome', '결과, 성과'], ['[선택지]', ''], ['narrow', '좁히다'], ['enemy', '적, 장애물'], ['instinct', '본능']],
  p2: [['completely', '완전히'], ['imaginary', '상상에만 존재하는'], ['normal', '정상적인'], ['used to-v', 'v하곤 했다'], ['rare', '드문'], ['research', '연구, 조사 (= study)'], ['in fact', '사실은, 실은'],
       ['missing', '없어진, 빠진'], ['in need of', '~을 필요로 하는'], ['decade', '10년'], ['opposite', '반대; 다른 편의'], ['tend to-v', 'v하는 경향이 있다'], ['routine', '일상; 틀'], ['loss', '상실, 분실'],
       ['influence', '영향'], ['perhaps', '아마, 어쩌면'], ['thin air', '허공'], ['[선택지]', ''], ['pretend', '상상[가짜]의; ~인 척하다'], ['suffering', '고통']],
  p3: [['fiancé', '약혼자'], ['as soon as', '~하자마자'], ['come up to A', 'A에게 다가가다'], ['reply', '대답하다'], ['foretell', '예언하다'], ['businesswoman', '여성 사업가'], ['foolish', '어리석은'],
       ['fortune-teller', '점쟁이'], ['take chances', '도박을 하다'], ['invent', '지어내다; 발명하다'], ['though', '~이지만'], ['heartbreaking', '가슴 아픈'], ['be unable to-v', 'v할 수 없다'],
       ['argue', '언쟁을 하다, 다투다'], ['relationship', '관계'], ['immediately', '즉시, 즉각'], ['emigrate', '이민을 가다'], ['pretend to-v', 'v인 척하다'], ['treat A as B', 'A를 B로 여기다'],
       ['whole', '모든, 전부의'], ['incident', '일, 사건'], ['anxious', '불안해하는'], ['seriously', '진지하게; 심각하게'], ['prediction', '예견, 예측'], ['pay a visit', '찾아가다, 방문하다'],
       ['advise', '조언하다, 충고하다']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const AE = ['(a)', '(b)', '(c)', '(d)', '(e)'];

const UNIT = {
  id: 'type14',
  look: 'v2 bookpage',
  title: 'Chapter 6 유형 14 장문',
  slides: [
    { type: 'cover', chapter: 'Chapter 6 · 세부 내용 이해 및 기타', title: ['유형 14', '{t:장문}'],
      book: '미리 수능 영어 기초 독해 · p.126~131' },

    /* p.126 */
    { type: 'page', sec: ['14', '장문'],
      blocks: [
        { list: ['긴 지문을 읽고 두세 문항의 답을 찾는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['<b>제목</b>　윗글의 제목으로 가장 적절한 것은?', '<b>어휘</b>　밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은?', '<b>글의 순서</b>　주어진 글 (A)에 이어질 내용을 순서에 맞게 배열한 것으로 가장 적절한 것은?',
                    '<b>지칭 추론</b>　밑줄 친 (a)~(e) 중에서 가리키는 대상이 나머지 넷과 다른 것은?', '<b>내용 일치</b>　윗글에 관한 내용으로 적절하지 않은 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '위의 지시문을 보면 알겠지만, 장문 유형에 출제되는 문제는 우리가 이미 앞에서 다 살펴본 유형이 많아. 지문 하나에 두세 문제가 한꺼번에 출제된다는 게 다를 뿐이지.<br>각 문제를 어떻게 풀어야 할지 앞에서 배운 걸 떠올리면서 한번 말해볼래?'],
          ['g', '<b>제목</b>을 묻는 문제는 글의 주제를 파악해서 그걸 함축적으로 표현한 걸 고르면 되고, <b>순서 배열</b> 문제는 각 문단에 쓰인 연결어, 대명사, 관사 등을 단서로, 앞뒤 관계를 파악하면서 자연스럽게 이어지도록 배열하면 돼요.'],
          ['g', '<b>내용 일치</b> 문제는 선택지를 먼저 보고 글의 내용과 일치하는지 ○, ×로 표시하면서 읽으면 되죠?']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '와, 그걸 다 기억하고 있다니 뿌듯한걸? 그런데 어휘 문제와 지칭 파악 문제는 아직 다루지 않았지. <b>어휘</b> 문제는 제시된 어휘가 문맥에 적절한지 판단할 수 있어야 해. 원래 쓰여야 하는 단어와 반대되는 뜻을 가진 단어가 정답인 경우가 많으니 <b>반의어</b>를 많이 알아두는 것도 도움이 되겠지? 뒤에서 좀 더 자세히 다루게 될 거야. (유형 16)'],
          ['g', '그럼 지칭 파악 문제는 어떻게 푸는 거예요?']] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '<b>지칭 파악</b> 문제가 출제되는 글에서는 대명사가 대신할 수 있는 대상이 둘 이상이니까 명사를 대입해서 해석했을 때 문맥이 자연스러운지를 판단하면 돼.<br>대명사는 주로 앞에 나온 명사를 대신하는데, 간혹 뒤에 나오는 명사를 대신하기도 해.'],
          ['g', '오, 길이가 길다는 걸 빼면 그다지 생소하지는 않네요!']] }] },

    /* p.127 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: '[1-2] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: '{mark:A bedroom temperature of around 65 degrees Fahrenheit (18.3°C) is ideal for the sleep of most people}, assuming standard bedding and clothing. This (a) <u>surprises</u> many, as it sounds slightly too cold for comfort. Of course, that specific temperature will vary by gender and age of individual. But like calorie recommendations, it’s a good target for the average person. Most of us set bedroom temperatures higher than ideal, contributing to (b) <u>lower</u> sleep quality and quantity. Lower than 55 degrees Fahrenheit can be harmful without warm bedding, but most of us do the (c) <u>opposite</u>, {mark:setting temperatures too high}: 70 to 72 degrees. Sleep clinicians often advise patients to (d) <u>raise</u> their thermostat set-point by 3 to 5 degrees. Anyone doubting temperature’s impact on sleep can explore some related experiments. A study show that gently warming the body of rats encourages blood to rise to the surface of the skin and release heat, decreasing core body temperature. The rats fell asleep far (e) <u>faster</u> than usual.' }], src: '모의 응용', fn: '*thermostat 온도 조절 장치', plain: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: '표준적인 침구와 복장을 가정할 때, 대략 화씨 65도(섭씨 18.3도)의 침실 온도가 대부분 사람들의 수면에 이상적이다. 이것은 안락함을 느끼기에는 다소 너무 추운 것처럼 들리기 때문에 많은 사람을 (a) <u>놀라게</u> 한다. 물론, 그 특정 온도는 개인의 성별 그리고 나이에 따라 다를 것이다. 하지만 권장 칼로리처럼, 그것은 평균적인 사람에게 좋은 목표이다.' },
        { ko: '우리 대부분은 침실 온도를 이상적인 온도보다 높게 설정하는데, 이는 수면의 질과 양을 (b) <u>낮추는</u> 데 기여할 것이다. 따뜻한 침구가 없다면 화씨 55도보다 더 낮은 온도는 해로울 수 있지만, 우리 대부분은 70도에서 72도로 너무 높은 침실 온도를 설정하는 (c) <u>정반대의</u> 행동을 한다. 수면 임상의는 종종 환자들에게 온도 조절 장치의 설정값을 3도에서 5도 가량 (d) <u>올리라고 (→ 낮추라고)</u> 조언한다.' },
        { ko: '온도가 수면에 미치는 영향을 의심하는 사람은 누구든지 관련 실험들을 살펴볼 수 있다. 한 연구는 쥐의 몸을 서서히 따뜻하게 하면 혈액이 피부의 표면으로 올라가 열을 방출하고, 심부 체온이 낮아지는 것을 보여준다. 그 쥐들은 평상시보다 훨씬 (e) <u>더 빨리</u> 잠들었다.' }] },

    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { qno: 1, q: '윗글의 제목으로 가장 적절한 것은?' },
        { opts: ['Signs of Sleep Problems', 'Stay Cool for Better Sleep', 'Turn Up the Heat in Your Room', 'How to Correct Bad Sleeping Posture', 'A Key to Quality Sleep: Clean Bedding'], answer: 1, col: true },
        { qno: 2, q: '밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { opts: AE, answer: 3 }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '1 ②　2 ④', t: [
          '1　첫 문장이 주제문으로, 다소 추운 것 같지만 대략 섭씨 18.3도의 침실 온도가 수면에 이상적이라는 내용의 글이다.',
          '따라서 이 글의 제목으로 가장 적절한 것은 ②이다.',
          '①, ④, ⑤ 지문의 핵심 소재인 sleep을 이용한 오답이다.',
          '2　앞 문장에서 우리 대부분은 침실 온도를 이상적인 온도보다 높게 설정한다고 했으므로, 수면 임상의가 환자들에게 온도 조절 장치의 설정값을 ‘낮추라고’ 조언한다는 맥락이 되어야 한다.',
          '따라서 ④ raise(올리다)는 lower(낮추다)로 고쳐야 한다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 각 문제의 지시문을 먼저 읽는다.<br><b>2</b> 주제를 가장 잘 나타낸 제목을 찾는다. 주제: 화씨 65도(섭씨 18.3도) 정도의 침실 온도가 수면에 이상적이다.<br><b>3</b> 선택지 어휘 앞뒤 문맥 파악: 글을 읽으면서 내용을 파악하고 앞뒤 문맥에 맞지 않는 어휘를 찾는다.' }] },

    /* p.128 유형 PRACTICE [1-2] */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[1-2] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'We all know what stress feels like. When we’re stressed, our bodies get ready to take action by making our hearts beat faster, raising our blood pressure, and making us breathe faster. High stress can also (a) <u>sharpen</u> our senses; police officers often report that during dangerous situations, their vision and focus improve and they might not hear surrounding noises. {mark:For a short time, stress helps us focus completely on what we need to do}, which is (b) <u>useful</u> during unusual or important events.' },
                { en: '{mark:However, constant stress is harmful.} Animals get stressed when in danger — like a zebra being chased by a lion — but it is (c) <u>brief</u>; they return to a calm state after the threat is gone. (d) <u>Unlike</u> most animals, we can feel stressed for long periods, even without immediate danger. When our bodies stay in a stressed state, it can harm our health. Stress (e) <u>expands</u> our ability to think beyond the present, {mark:making us focus only on immediate issues}. For example, a manager facing job loss may neglect long-term decisions, leading to poor outcomes.', p: true }], plain: true }],
      side: [{ words: WORDS.p1 }],
      trans: [
        { en: 'We all [v:know] / what stress [v:feels] like.', ko: '우리 모두 스트레스가 어떤 느낌인지 알고 있다.' },
        { en: 'When we[v:’re] stressed, / our bodies [v:get] ready [ti:to take] action / by [ger:making] our hearts beat faster, [ger:raising] our blood pressure, and [ger:making] us breathe faster.', ko: '스트레스를 받으면 우리 몸은 심장을 더 빨리 뛰게 하고, 혈압을 올리고, 우리가 더 빨리 호흡하게 하면서 행동을 취할 준비를 한다.' },
        { en: 'High stress [v:can] also [v:sharpen] our senses; / police officers often [v:report] / that during dangerous situations, their vision and focus [v:improve] / and they [v:might not hear] surrounding noises.', ko: '높은 스트레스는 또한 우리의 감각을 (a) <u>예민하게</u> 할 수 있다. 경찰관들은 위험한 상황에서 시야와 집중력이 향상되고 주변의 소리가 들리지 않을 수 있다고 종종 보고한다.' },
        { en: 'For a short time, / stress [v:helps] us focus completely on ((what we [v:need] [ti:to do])), / which [v:is] useful during unusual or important events.', ko: '짧은 시간 동안 스트레스는 우리가 해야 할 일에 온전히 집중하는 데 도움이 되며, 이는 이례적이거나 중요한 사건에 (b) <u>유용하다</u>.' },
        { en: 'However, / constant stress [v:is] harmful.', ko: '하지만 지속적인 스트레스는 해롭다.' },
        { en: 'Animals [v:get] stressed when in danger — like a zebra [ti:being chased] by a lion — / but it [v:is] brief; / they [v:return] to a calm state / after the threat [v:is] gone.', ko: '동물은 사자에게 쫓기는 얼룩말처럼 위험에 처했을 때 스트레스를 받지만, 그것은 (c) <u>잠깐</u>이고, 위협이 사라지면 다시 평온한 상태로 돌아간다.' },
        { en: 'Unlike most animals, / we [v:can feel] stressed for long periods, / even without immediate danger.', ko: '대부분의 동물과 (d) <u>달리</u>, 우리는 즉각적인 위험이 없어도 장기간 스트레스를 느낄 수 있다.' },
        { en: 'When our bodies [v:stay] in a stressed state, / it [v:can harm] our health.', ko: '우리 몸이 스트레스 상태에 머무르면, 건강에 해를 끼칠 수 있다.' },
        { en: 'Stress [v:expands] our ability [ti:to think] beyond the present, / [pt:making] us focus only on immediate issues.', ko: '스트레스는 현재 너머를 생각하는 우리의 능력을 (e) <u>확장시켜(→ 제한하여)</u> 우리를 당면한 문제에만 집중하게 만든다.' },
        { en: 'For example, / a manager (([pt:facing] job loss)) [v:may neglect] long-term decisions, / [pt:leading] to poor outcomes.', ko: '예를 들어, 실직에 직면한 관리자는 장기적인 결정을 소홀히 하여 좋지 않은 결과로 이어질 수 있다.' }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: '윗글의 제목으로 가장 적절한 것은?' },
        { opts: ['How Stress Narrows Our Thinking', 'Why Stress Keeps Us in the Present Moment', 'Where Does Stress Hit Harder: Body or Mind?', 'Stress: Short-Term Helper, Long-Term Enemy', 'Face Stress to Strengthen Your Survival Instincts'], answer: 3, col: true },
        { qno: 2, q: '밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { opts: AE, answer: 4 }],
      side: [{ h: 'Q1', title: '밑줄 친 부분 중 문맥상 적절하지 않은 말을 바르게 고치시오.', t: A('(e) expands → limits 또는 reduces') }] },

    { type: 'page', sec: ['', '1~2번 해설'],
      blocks: [{ expl: [
        { no: 1, ans: '④ Stress: Short-Term Helper, Long-Term Enemy', t: [
          '스트레스는 단기적으로는 감각을 예민하게 하고 집중력을 높여 생존 상황이나 중요한 사건에서는 유용하다는 이점이 있지만, 장기적으로는 건강에 해로우며 사고 능력을 저하시킨다는 내용의 글이다.',
          '따라서 이 글의 제목으로 가장 적절한 것은 ④이다.',
          '① 스트레스가 사고를 좁게 만든다는 내용은 글의 일부에 불과하며, 단기적 이점과 장기적 단점을 모두 포함하지 못하므로 오답이다.'] },
        { no: 2, ans: '⑤ (e)', t: [
          '실직에 직면한 관리자가 장기적인 결정을 소홀히 하는 것처럼 스트레스는 당면한 문제에만 집중하게 만든다고 했으므로, 스트레스는 현재를 넘어 생각하는 능력을 제한한다고 추론할 수 있다.',
          '따라서 ⑤ expands(확장시키다)는 limits(제한하다) 또는 reduces(감소시키다)로 바꿔야 한다.'] }] }] },

    /* p.129 [3-4] */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[3-4] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'When you were little, did you have a strange friend? One that had a funny color and shape or could hide in your pocket? Did you have a friend who was completely imaginary? If you did, you’re normal. People used to believe that imaginary friends (friends that exist only in the mind) were (a) <u>rare</u>, but recent research shows that about 46% of children have imaginary friends.' },
                { en: 'While parents might worry when children talk to themselves, imaginary friends don’t seem to be (b) <u>useful</u> at all. {mark:In fact, some studies show that having imaginary friends helps children develop social skills} and make (c) <u>more</u> real friends. People used to believe that imaginary friends were a sign that something was missing from a child’s life. The child must be lonely or in need of something. However, research from the past decade says the (d) <u>opposite</u>. It suggests that children with more free time tend to create imaginary friends. While this free time may come as a result of a change in routine, this doesn’t mean that imaginary friends come from pain or loss. Instead, {mark:imaginary friends seem to be (e) <u>positive</u> influences}. Perhaps parents will start hoping their children spend a few years talking to thin air.', p: true }], plain: true }],
      side: [{ words: WORDS.p2 }],
      trans: [
        { en: 'When you [v:were] little, / [v:did] you [v:have] a strange friend? / One ((that [v:had] a funny color and shape or [v:could hide] in your pocket))?', ko: '당신이 어렸을 때, 이상한 친구를 가진 적 있는가? 이상한 색이나 모양을 가졌거나, 당신의 주머니에 숨을 수 있는 친구(를 가진 적 있었는가)?' },
        { en: '[v:Did] you [v:have] a friend ((who [v:was] completely imaginary))? / If you [v:did], / you[v:’re] normal.', ko: '완전히 상상에만 존재했던 친구를 가진 적 있었는가? 만약 그랬다면, 당신은 정상이다.' },
        { en: 'People [v:used to believe] / that imaginary friends (friends ((that [v:exist] only in the mind))) [v:were] rare, / but recent research [v:shows] / that about 46% of children [v:have] imaginary friends.', ko: '사람들은 상상 속 친구(마음속에만 존재하는 친구)는 (a) <u>드문</u> 일이라고 믿곤 했었지만, 최근 연구는 아이들의 46%가 상상 속 친구를 가지고 있다는 것을 보여준다.' },
        { en: 'While parents [v:might worry] / when children [v:talk] to themselves, / imaginary friends [v:don’t seem] [ti:to be] useful at all.', ko: '부모는 아이가 혼잣말한다고 걱정할지도 모르지만, 상상 속 친구는 전혀 (b) <u>유용하지(→ 해롭지)</u> 않은 듯 보인다.' },
        { en: 'In fact, / some studies [v:show] / that [ger:having] imaginary friends [v:helps] children develop social skills and make more real friends.', ko: '사실, 몇몇 연구는 상상 속 친구를 가지는 것이 아이들이 사교술을 발달시키고 (c) <u>더 많은</u> 실제 친구를 사귀는 데 도움이 되는 것을 보여준다.' },
        { en: 'People [v:used to believe] / that imaginary friends [v:were] a sign / that something [v:was] missing from a child’s life. / The child [v:must be] lonely or in need of something.', ko: '사람들은 상상 속 친구를 아이의 삶에서 무언가가 빠졌다는 징후라고 믿곤 했다. 그 아이는 외롭거나 무언가를 필요로 하는 것이 틀림없다(고 믿곤 했다).' },
        { en: 'However, / research from the past decade [v:says] the opposite. / It [v:suggests] / that children with more free time [v:tend] [ti:to create] imaginary friends.', ko: '그러나 지난 10년간의 연구에서는 (d) <u>정반대</u>라고 말한다. 그 연구는 더 많은 자유 시간을 가진 아이들이 상상 속 친구를 만드는 경향이 있다고 말한다.' },
        { en: 'While this free time [v:may come] as a result of a change in routine, / this [v:doesn’t mean] / that imaginary friends [v:come] from pain or loss.', ko: '이 자유 시간은 일상에서 생긴 변화로 인한 결과일지도 모르지만, 이것이 상상 속 친구가 고통이나 상실로 인해서 오는 것을 의미하는 건 아니다.' },
        { en: 'Instead, / imaginary friends [v:seem] [ti:to be] positive influences. / Perhaps parents [v:will start] [ger:hoping] / their children [v:spend] a few years [ger:talking] to thin air.', ko: '대신, 상상 속 친구는 (e) <u>긍정적인</u> 영향을 주는 것처럼 보인다. 아마 부모님들은 아이들이 몇 년간 허공에 대고 이야기하는 데 시간을 보내길 바라기 시작할 것이다.' }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: '윗글의 제목으로 가장 적절한 것은?' },
        { opts: ['What Causes Imaginary Friendships?', 'How Can Children Make New Friends?', 'The Pretend Friend: A Sign of Suffering', 'Understanding Your Child’s Special Friendships', 'Imaginary Friends: A Natural Part of a Child’s development'], answer: 4, col: true },
        { qno: 4, q: '밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { opts: AE, answer: 1 }],
      side: [{ h: 'Q2', title: '글의 소재를 찾아 동그라미 치시오. (2단어)', t: A('imaginary friends') }] },

    { type: 'page', sec: ['', '3~4번 해설'],
      blocks: [{ expl: [
        { no: 3, ans: '⑤ Imaginary Friends: A Natural Part of a Child’s development', t: [
          '과거 사람들의 생각과는 달리 상상 속 친구를 가지는 것은 정상이며, 오히려 긍정적인 역할을 한다는 글이므로 이 글의 제목으로 적절한 것은 ⑤이다.',
          '③ 예전에는 사람들이 아이가 상상 속의 친구를 가지면 문제가 있다는 징후로 여겼으나, 이와 정반대되는 최신 연구 결과가 있다고 하였으므로 이 글의 제목으로 적절하지 않다.'] },
        { no: 4, ans: '② (b)', t: [
          '부모는 아이가 혼잣말한다고 걱정할지 모르지만, 상상 속 친구는 전혀 ‘해롭지’ 않다는 문맥이 자연스럽다.',
          '따라서 ② useful(유용한)은 harmful(해로운) 등으로 바꿔야 한다.'] }] }] },

    /* p.130~131 [5-7] */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[5-7] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: '(A) Twenty years ago, Anita Yu was sitting in a park with her fiancé when she began to feel thirsty. Her fiancé, Li Man-kwong, left her for a few minutes to get her a drink. As soon as (a) <u>he</u> had gone, an old man came up to her and asked, “Do you love the man who just left?” When she replied that she did, the old man shook his head. He said that he was able to foretell the future and that Anita shouldn’t marry him. (b) <u>He</u> said, “If you marry him, he’ll die young.”' },
                { en: '(B) {mark:Today}, Li Man-kwong still lives in Australia and is very successful. (c) <u>He</u> is married and has a family, and he is very happy there. Miss Yu is now a successful businesswoman, but she has never married. “I knew I could love only Man-kwong,” she says. Then she explains, “I had to leave him. Was I foolish to believe the fortune-teller? I don’t know, but when you love someone, you cannot take chances with his life.”', p: true }], plain: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { lb: '(A)', en: 'Twenty years ago, / Anita Yu [v:was sitting] in a park with her fiancé / when she [v:began] [ti:to feel] thirsty.', ko: '20년 전에, 아니타 유는 그녀의 약혼자와 함께 공원에 앉아 있었는데 그때 목이 마르기 시작했다.' },
        { lb: '', en: 'Her fiancé, Li Man-kwong, [v:left] her for a few minutes / [ti:to get] her a drink.', ko: '약혼자인 리만퀑은 그녀에게 마실 것을 가져다주기 위해 잠깐 자리를 비웠다.' },
        { lb: '', en: 'As soon as he [v:had gone], / an old man [v:came up] to her and [v:asked], “[v:Do] you [v:love] the man ((who just [v:left]))?”', ko: '(a) <u>그(리만퀑)</u>가 가자마자 한 노인이 그녀에게 다가와 물었다. “방금 떠난 저 남자를 사랑하오?”' },
        { lb: '', en: 'When she [v:replied] that she [v:did], / the old man [v:shook] his head.', ko: '그녀가 그렇다고 대답하자 그 노인은 머리를 가로저었다.' },
        { lb: '', en: 'He [v:said] / that he [v:was] able [ti:to foretell] the future / and that Anita [v:shouldn’t marry] him. / He [v:said], “If you [v:marry] him, he[v:’ll die] young.”', ko: '그는 자신이 미래를 예언할 수 있다고 하며 아니타가 그와 결혼해서는 안 된다고 말했다. (b) <u>그(노인)</u>가 말했다. “당신이 그와 결혼한다면, 그는 젊어서 죽을 것이오.”' },
        { lb: '(B)', en: 'Today, / Li Man-kwong still [v:lives] in Australia and [v:is] very successful.', ko: '오늘날, 리만퀑은 여전히 호주에서 살고 있으며 매우 성공했다.' },
        { lb: '', en: 'He [v:is married] and [v:has] a family, / and he [v:is] very happy there.', ko: '(c) <u>그(리만퀑)</u>는 결혼했으며 가족을 꾸렸고, 거기서 매우 행복하다.' },
        { lb: '', en: 'Miss Yu [v:is] now a successful businesswoman, / but she [v:has] never [v:married].', ko: '유는 현재 성공한 여성 사업가이지만, 그녀는 아직 결혼하지 못했다.' },
        { lb: '', en: '“I [v:knew] I [v:could love] only Man-kwong,” she [v:says]. / Then she [v:explains], “I [v:had to leave] him.', ko: '“저는 제가 오직 만퀑만을 사랑할 수 있었다는 걸 알았어요.”라고 그녀는 말한다. 그리고 그녀는 “저는 그를 떠나야만 했어요.' },
        { lb: '', en: '[v:Was] I foolish [ti:to believe] the fortune-teller? / I [v:don’t know], / but when you [v:love] someone, / you [v:cannot take] chances with his life.”', ko: '그 점쟁이를 믿다니 제가 어리석었나요? 저도 모르겠지만, 누군가를 사랑할 때, 그의 삶을 가지고 도박을 할 수 없을 거예요.”라고 설명한다.' }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[5-7] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: '(C) She then decided to {mark:invent a new man in her life}. She believed this invented boyfriend was the best way to end things with Li. Though it was heartbreaking, she told (d) <u>him</u>, “I’m in love with someone else and can never marry you.” Li was unable to argue with this. Their relationship immediately ended and {mark:Li Man-kwong emigrated to Australia}.' },
                { en: '(D) {mark:Miss Yu pretended to laugh} and treat the whole incident as a joke. But later she began to feel very anxious as she thought seriously about it. So she decided to see another Chinese fortune-teller. This fortune-teller made exactly the same prediction, so she paid a visit to two other fortune-tellers. All of them advised her to leave her fiancé if she wanted (e) <u>him</u> to live a long and happy life.', p: true }], plain: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { lb: '(C)', en: 'She then [v:decided] [ti:to invent] a new man in her life.', ko: '그래서 그녀는 자신의 삶에 새로운 남자를 (가짜로) 지어내기로 결심했다.' },
        { lb: '', en: 'She [v:believed] / this invented boyfriend [v:was] the best way ((to end things with Li)).', ko: '그녀는 이 지어낸 남자친구가 리와 끝내는 최고의 방법이라고 믿었다.' },
        { lb: '', en: 'Though it [v:was] heartbreaking, / she [v:told] him, “I[v:’m] in love with someone else and [v:can] never [v:marry] you.”', ko: '가슴 아픈 일이었지만, 그녀는 (d) <u>그(리만퀑)</u>에게 말했다. “다른 사람과 사랑에 빠져서 당신과 결혼할 수 없어요.”' },
        { lb: '', en: 'Li [v:was] unable [ti:to argue] with this. / Their relationship immediately [v:ended] / and Li Man-kwong [v:emigrated] to Australia.', ko: '리는 이 사실에 대해 뭐라고 할 수 없었다. 그들의 관계는 그 즉시 끝났고 리만퀑은 호주로 이민 갔다.' },
        { lb: '(D)', en: 'Miss Yu [v:pretended] [ti:to laugh] and [ti:treat] the whole incident as a joke.', ko: '유는 웃으면서 그 모든 일을 장난으로 여기는 척했다.' },
        { lb: '', en: 'But later / she [v:began] [ti:to feel] very anxious / as she [v:thought] seriously about it.', ko: '하지만 후에 그것에 관해 진지하게 생각해보면서 그녀는 매우 불안해지기 시작했다.' },
        { lb: '', en: 'So she [v:decided] [ti:to see] another Chinese fortune-teller.', ko: '그래서 그녀는 또 다른 중국 점쟁이를 찾아가기로 결심했다.' },
        { lb: '', en: 'This fortune-teller [v:made] exactly the same prediction, / so she [v:paid] a visit to two other fortune-tellers.', ko: '이 점쟁이도 정확하게 똑같은 예견을 해서 그녀는 두 명의 다른 점쟁이를 더 찾아갔다.' },
        { lb: '', en: 'All of them [v:advised] her [ti:to leave] her fiancé / if she [v:wanted] him [ti:to live] a long and happy life.', ko: '그들 모두 그녀에게 만약 (e) <u>그(리만퀑)</u>가 오래 행복한 삶을 살길 바란다면 그를 떠나라고 조언했다.' }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 5, q: '주어진 글 (A)에 이어질 내용을 순서에 맞게 배열한 것으로 가장 적절한 것은?' },
        { opts: ['(B) - (C) - (D)', '(B) - (D) - (C)', '(C) - (B) - (D)', '(D) - (B) - (C)', '(D) - (C) - (B)'], answer: 4 },
        { qno: 6, q: '밑줄 친 (a)~(e) 중에서 가리키는 대상이 나머지 넷과 다른 것은?' },
        { opts: AE, answer: 1 },
        { qno: 7, q: '윗글에 관한 내용으로 적절하지 않은 것은?' },
        { opts: ['Anita Yu는 공원에서 우연히 점쟁이를 만났다.', 'Li Man-kwong은 현재 호주에 살고 있다.', 'Anita Yu는 약혼자에게 거짓말했다.', 'Anita Yu는 현재 성공적인 사업가이다.', 'Anita Yu는 끝까지 점쟁이의 말을 믿지 않았다.'], answer: 4, col: true }],
      side: [{ h: 'Q3', title: '글의 소재로 가장 적절한 것을 고르시오.', t: `① invention<br>② fortune-telling<br>③ a successful businessperson<br>${A('정답 ②')}` }] },

    { type: 'page', sec: ['', '5~7번 해설'],
      blocks: [{ expl: [
        { no: 5, ans: '⑤ (D) - (C) - (B)', t: [
          '20년 전, 아니타 유가 점쟁이에게서 리만퀑과 헤어지지 않으면 그가 일찍 죽을 것이라는 예언을 들었던 내용인 (A)에 이어서 처음에는 믿지 않다가 다른 점쟁이에게 찾아가 똑같은 예언을 듣는다는 (D)가 오는 것이 자연스럽다.',
          '그다음으로 그를 위해 이별을 하는 내용의 (C)로 이어지고, 마지막으로 Today로 시작하며 현재의 이야기를 하는 (B)로 이어지는 것이 자연스럽다.',
          '따라서 글의 적절한 순서는 ⑤ (D) - (C) - (B)이다.'] },
        { no: 6, ans: '② (b)', t: [
          '(a), (c), (d), (e)는 모두 약혼자 리만퀑을 가리키고, (b)는 공원에서 만난 노인을 가리키므로 가리키는 대상이 다른 하나는 ②이다.'] },
        { no: 7, ans: '⑤', t: [
          '아니타 유는 처음에는 점쟁이인 노인의 말을 장난처럼 여겼으나, 점차 불안해져 다른 점쟁이들을 찾아가 똑같은 말을 들은 후 리만퀑에게 헤어지자고 했으므로 점쟁이의 말을 믿었다고 할 수 있다.',
          '따라서 글의 내용과 일치하지 않는 것은 ⑤이다.',
          '③ 아니타 유는 약혼자와 끝내기 위해 다른 남자친구가 있다고 거짓말을 하였으므로 글의 내용과 일치한다.'] }] }] }
  ]
};
