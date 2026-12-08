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
        { ko: '일반적인 침구와 옷을 가정하면, 화씨 65도(섭씨 18.3도) 정도의 침실 온도가 대부분의 사람들의 수면에 이상적이다. 이것은 편안하기에 약간 너무 춥게 들리기 때문에 많은 사람들을 놀라게 한다. 물론 그 특정한 온도는 개인의 성별과 나이에 따라 다를 것이다. 하지만 칼로리 권장량처럼, 그것은 보통 사람에게 좋은 목표이다.' },
        { ko: '우리 대부분은 침실 온도를 이상적인 온도보다 높게 맞춰서 수면의 질과 양을 더 낮추는 데 한몫한다. 따뜻한 침구가 없으면 화씨 55도보다 낮은 온도는 해로울 수 있지만, 우리 대부분은 반대로 온도를 너무 높게, 즉 70~72도로 맞춘다. 수면 임상의들은 흔히 환자들에게 온도 조절 장치의 설정값을 3~5도 올리라고(→ 낮추라고) 조언한다.' },
        { ko: '온도가 수면에 미치는 영향을 의심하는 사람은 관련된 실험들을 살펴볼 수 있다. 한 연구는 쥐의 몸을 부드럽게 데우면 피가 피부 표면으로 올라와 열을 방출하게 되어 몸의 중심 온도가 내려간다는 것을 보여 준다. 쥐들은 평소보다 훨씬 더 빨리 잠들었다.' }] },

    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { qno: 1, q: '윗글의 제목으로 가장 적절한 것은?' },
        { opts: ['Signs of Sleep Problems', 'Stay Cool for Better Sleep', 'Turn Up the Heat in Your Room', 'How to Correct Bad Sleeping Posture', 'A Key to Quality Sleep: Clean Bedding'], answer: 1, col: true },
        { qno: 2, q: '밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은?' },
        { opts: AE, answer: 3 }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '1 ②　2 ④', t: [
          '<b>1</b>　각 문제의 지시문을 먼저 읽는다. 글의 제목 찾기와 어휘 문제이다. 먼저 글을 읽으면서 주제를 파악한 다음, 문맥과 맞지 않는 어휘를 찾는다.',
          '<b>2</b>　‘화씨 65도(섭씨 18.3도) 정도의 침실 온도가 수면에 이상적이다’라는 것이 이 글의 주제이며, 이를 가장 잘 나타낸 제목은 ‘Stay Cool for Better Sleep’임을 알 수 있다.',
          '<b>3</b>　글의 흐름상 수면 임상의가 환자들에게 온도 조절 장치의 설정값을 ‘낮추라고’ 조언한다는 맥락이 되어야 하므로 raise(올리다)는 lower(낮추다)로 고쳐야 한다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>1</b> 각 문제의 지시문을 먼저 읽는다.<br><b>2</b> 주제를 가장 잘 나타낸 제목을 찾는다. 주제: 화씨 65도(섭씨 18.3도) 정도의 침실 온도가 수면에 이상적이다.<br><b>3</b> 선택지 어휘 앞뒤 문맥 파악: 글을 읽으면서 내용을 파악하고 앞뒤 문맥에 맞지 않는 어휘를 찾는다.' }] },

    /* p.128 유형 PRACTICE [1-2] */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[1-2] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'We all know what stress feels like. When we’re stressed, our bodies get ready to take action by making our hearts beat faster, raising our blood pressure, and making us breathe faster. High stress can also (a) <u>sharpen</u> our senses; police officers often report that during dangerous situations, their vision and focus improve and they might not hear surrounding noises. {mark:For a short time, stress helps us focus completely on what we need to do}, which is (b) <u>useful</u> during unusual or important events.' },
                { en: '{mark:However, constant stress is harmful.} Animals get stressed when in danger — like a zebra being chased by a lion — but it is (c) <u>brief</u>; they return to a calm state after the threat is gone. (d) <u>Unlike</u> most animals, we can feel stressed for long periods, even without immediate danger. When our bodies stay in a stressed state, it can harm our health. Stress (e) <u>expands</u> our ability to think beyond the present, {mark:making us focus only on immediate issues}. For example, a manager facing job loss may neglect long-term decisions, leading to poor outcomes.', p: true }], plain: true }],
      side: [{ words: WORDS.p1 }],
      trans: [
        { en: 'We all [v:know] / what stress [v:feels] like.', ko: '우리는 모두 스트레스가 어떤 느낌인지 안다.' },
        { en: 'When we[v:’re] stressed, / our bodies [v:get] ready [ti:to take] action / by [ger:making] our hearts beat faster, [ger:raising] our blood pressure, and [ger:making] us breathe faster.', ko: '스트레스를 받으면 우리 몸은 심장을 더 빨리 뛰게 하고, 혈압을 높이고, 숨을 더 빨리 쉬게 해서 행동할 준비를 한다.' },
        { en: 'High stress [v:can] also [v:sharpen] our senses; / police officers often [v:report] / that during dangerous situations, their vision and focus [v:improve] / and they [v:might not hear] surrounding noises.', ko: '높은 스트레스는 감각을 예민하게 할 수도 있다. 경찰관들은 위험한 상황에서 시력과 집중력이 좋아지고 주변 소음이 들리지 않을 수도 있다고 흔히 말한다.' },
        { en: 'For a short time, / stress [v:helps] us focus completely on ((what we [v:need] [ti:to do])), / which [v:is] useful during unusual or important events.', ko: '짧은 시간 동안 스트레스는 우리가 해야 할 일에 완전히 집중하도록 돕는데, 이는 특별하거나 중요한 일이 있을 때 유용하다.' },
        { en: 'However, / constant stress [v:is] harmful.', ko: '하지만 지속적인 스트레스는 해롭다.' },
        { en: 'Animals [v:get] stressed when in danger — like a zebra [ti:being chased] by a lion — / but it [v:is] brief; / they [v:return] to a calm state / after the threat [v:is] gone.', ko: '동물들은 위험할 때, 예를 들어 얼룩말이 사자에게 쫓길 때 스트레스를 받지만, 그것은 잠깐이다. 위협이 사라지면 차분한 상태로 돌아간다.' },
        { en: 'Unlike most animals, / we [v:can feel] stressed for long periods, / even without immediate danger.', ko: '대부분의 동물과 달리, 우리는 당장의 위험이 없어도 오랫동안 스트레스를 느낄 수 있다.' },
        { en: 'When our bodies [v:stay] in a stressed state, / it [v:can harm] our health.', ko: '우리 몸이 스트레스 상태에 머물면 건강을 해칠 수 있다.' },
        { en: 'Stress [v:expands] our ability [ti:to think] beyond the present, / [pt:making] us focus only on immediate issues.', ko: '스트레스는 현재를 넘어서 생각하는 능력을 확장시켜(→ 제한하여) 당면한 문제에만 집중하게 만든다.' },
        { en: 'For example, / a manager (([pt:facing] job loss)) [v:may neglect] long-term decisions, / [pt:leading] to poor outcomes.', ko: '예를 들어, 실직에 직면한 관리자는 장기적인 결정을 소홀히 하여 좋지 못한 결과를 낳을 수 있다.' }] },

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
          '첫 문단은 짧은 시간 동안의 스트레스가 감각을 예민하게 하고 해야 할 일에 집중하게 해서 유용하다는 내용이다.',
          '둘째 문단은 However, constant stress is harmful.로 시작해 지속적인 스트레스가 건강을 해치고 생각을 좁힌다고 한다. 짧게는 도움이 되고 길게는 해롭다는 내용이므로 ④ ‘스트레스: 단기적인 조력자, 장기적인 적’이 알맞다.',
          '①② 둘째 문단의 일부 내용만 담고 있다. ③ 몸과 마음을 비교하는 글이 아니다. ⑤ 생존 본능은 나오지 않는다.'] },
        { no: 2, ans: '⑤ (e)', t: [
          '스트레스는 당면한 문제에만(only on immediate issues) 집중하게 만들고, 그 예로 관리자가 장기적인 결정을 소홀히 한다고 한다. 따라서 스트레스는 현재를 넘어서 생각하는 능력을 ‘확장시키는’ 것이 아니라 ‘제한하는’ 것이므로 (e) expands를 limits 또는 reduces로 고쳐야 한다(Q1).'] }] }] },

    /* p.129 [3-4] */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[3-4] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'When you were little, did you have a strange friend? One that had a funny color and shape or could hide in your pocket? Did you have a friend who was completely imaginary? If you did, you’re normal. People used to believe that imaginary friends (friends that exist only in the mind) were (a) <u>rare</u>, but recent research shows that about 46% of children have imaginary friends.' },
                { en: 'While parents might worry when children talk to themselves, imaginary friends don’t seem to be (b) <u>useful</u> at all. {mark:In fact, some studies show that having imaginary friends helps children develop social skills} and make (c) <u>more</u> real friends. People used to believe that imaginary friends were a sign that something was missing from a child’s life. The child must be lonely or in need of something. However, research from the past decade says the (d) <u>opposite</u>. It suggests that children with more free time tend to create imaginary friends. While this free time may come as a result of a change in routine, this doesn’t mean that imaginary friends come from pain or loss. Instead, {mark:imaginary friends seem to be (e) <u>positive</u> influences}. Perhaps parents will start hoping their children spend a few years talking to thin air.', p: true }], plain: true }],
      side: [{ words: WORDS.p2 }],
      trans: [
        { en: 'When you [v:were] little, / [v:did] you [v:have] a strange friend? / One ((that [v:had] a funny color and shape or [v:could hide] in your pocket))?', ko: '어렸을 때 이상한 친구가 있었는가? 우스운 색과 모양을 가졌거나 주머니에 숨을 수 있는 친구 말이다.' },
        { en: '[v:Did] you [v:have] a friend ((who [v:was] completely imaginary))? / If you [v:did], / you[v:’re] normal.', ko: '완전히 상상 속에만 있는 친구가 있었는가? 그렇다면 당신은 정상이다.' },
        { en: 'People [v:used to believe] / that imaginary friends (friends ((that [v:exist] only in the mind))) [v:were] rare, / but recent research [v:shows] / that about 46% of children [v:have] imaginary friends.', ko: '사람들은 상상 속 친구(마음속에만 존재하는 친구)가 드물다고 믿곤 했지만, 최근 연구는 아이들의 약 46%가 상상 속 친구를 가지고 있다는 것을 보여 준다.' },
        { en: 'While parents [v:might worry] / when children [v:talk] to themselves, / imaginary friends [v:don’t seem] [ti:to be] useful at all.', ko: '아이들이 혼잣말을 하면 부모들은 걱정할지도 모르지만, 상상 속 친구는 전혀 유용하지(→ 해롭지) 않은 것 같다.' },
        { en: 'In fact, / some studies [v:show] / that [ger:having] imaginary friends [v:helps] children develop social skills and make more real friends.', ko: '사실 몇몇 연구는 상상 속 친구를 갖는 것이 아이들이 사회성을 기르고 더 많은 진짜 친구를 사귀도록 돕는다는 것을 보여 준다.' },
        { en: 'People [v:used to believe] / that imaginary friends [v:were] a sign / that something [v:was] missing from a child’s life. / The child [v:must be] lonely or in need of something.', ko: '사람들은 상상 속 친구가 아이의 삶에 무언가가 빠져 있다는 신호라고 믿곤 했다. 그 아이는 분명 외롭거나 무언가가 필요할 거라고 말이다.' },
        { en: 'However, / research from the past decade [v:says] the opposite. / It [v:suggests] / that children with more free time [v:tend] [ti:to create] imaginary friends.', ko: '하지만 지난 10년간의 연구는 그 반대를 말한다. 연구에 따르면 자유 시간이 더 많은 아이들이 상상 속 친구를 만드는 경향이 있다.' },
        { en: 'While this free time [v:may come] as a result of a change in routine, / this [v:doesn’t mean] / that imaginary friends [v:come] from pain or loss.', ko: '이 자유 시간은 일상의 변화 때문에 생길 수도 있지만, 그렇다고 상상 속 친구가 고통이나 상실에서 생긴다는 뜻은 아니다.' },
        { en: 'Instead, / imaginary friends [v:seem] [ti:to be] positive influences. / Perhaps parents [v:will start] [ger:hoping] / their children [v:spend] a few years [ger:talking] to thin air.', ko: '오히려 상상 속 친구는 긍정적인 영향을 주는 것 같다. 어쩌면 부모들은 아이들이 몇 년 동안 허공에 대고 이야기하기를 바라기 시작할지도 모른다.' }] },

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
          '글의 소재는 상상 속 친구(imaginary friends)이다(Q2). 아이들의 약 46%가 상상 속 친구를 가지고 있고, 상상 속 친구는 사회성을 기르는 데 도움이 되며 긍정적인 영향을 준다고 한다.',
          '따라서 ⑤ ‘상상 속 친구: 아이 발달의 자연스러운 일부’가 알맞다. ③ 고통의 신호라는 것은 예전의 믿음으로, 글은 그 반대를 말한다. ① 원인은 일부만 나온다.'] },
        { no: 4, ans: '② (b)', t: [
          '부모들은 걱정할지 몰라도, 뒤 문장에서 In fact, 상상 속 친구가 사회성을 기르는 데 도움이 된다고 한다. 따라서 상상 속 친구가 전혀 ‘유용하지’ 않다는 것이 아니라 전혀 ‘해롭지’ 않은 것 같다는 흐름이 되어야 하므로 (b) useful을 harmful로 고쳐야 한다.'] }] }] },

    /* p.130~131 [5-7] */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[5-7] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: '(A) Twenty years ago, Anita Yu was sitting in a park with her fiancé when she began to feel thirsty. Her fiancé, Li Man-kwong, left her for a few minutes to get her a drink. As soon as (a) <u>he</u> had gone, an old man came up to her and asked, “Do you love the man who just left?” When she replied that she did, the old man shook his head. He said that he was able to foretell the future and that Anita shouldn’t marry him. (b) <u>He</u> said, “If you marry him, he’ll die young.”' },
                { en: '(B) {mark:Today}, Li Man-kwong still lives in Australia and is very successful. (c) <u>He</u> is married and has a family, and he is very happy there. Miss Yu is now a successful businesswoman, but she has never married. “I knew I could love only Man-kwong,” she says. Then she explains, “I had to leave him. Was I foolish to believe the fortune-teller? I don’t know, but when you love someone, you cannot take chances with his life.”', p: true }], plain: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { lb: '(A)', en: 'Twenty years ago, / Anita Yu [v:was sitting] in a park with her fiancé / when she [v:began] [ti:to feel] thirsty.', ko: '20년 전, Anita Yu는 약혼자와 공원에 앉아 있다가 목이 마르기 시작했다.' },
        { lb: '', en: 'Her fiancé, Li Man-kwong, [v:left] her for a few minutes / [ti:to get] her a drink.', ko: '그녀의 약혼자 Li Man-kwong은 마실 것을 사다 주려고 잠시 자리를 떴다.' },
        { lb: '', en: 'As soon as he [v:had gone], / an old man [v:came up] to her and [v:asked], “[v:Do] you [v:love] the man ((who just [v:left]))?”', ko: '그가 가자마자 한 노인이 그녀에게 다가와 “방금 떠난 남자를 사랑하나요?”라고 물었다.' },
        { lb: '', en: 'When she [v:replied] that she [v:did], / the old man [v:shook] his head.', ko: '그녀가 그렇다고 대답하자, 노인은 고개를 저었다.' },
        { lb: '', en: 'He [v:said] / that he [v:was] able [ti:to foretell] the future / and that Anita [v:shouldn’t marry] him. / He [v:said], “If you [v:marry] him, he[v:’ll die] young.”', ko: '그는 자신이 미래를 예언할 수 있다며 Anita가 그와 결혼해서는 안 된다고 말했다. 그는 “그와 결혼하면 그는 젊어서 죽을 거요.”라고 말했다.' },
        { lb: '(B)', en: 'Today, / Li Man-kwong still [v:lives] in Australia and [v:is] very successful.', ko: '오늘날 Li Man-kwong은 여전히 호주에 살고 있고 매우 성공했다.' },
        { lb: '', en: 'He [v:is married] and [v:has] a family, / and he [v:is] very happy there.', ko: '그는 결혼해서 가정을 꾸렸고, 그곳에서 매우 행복하다.' },
        { lb: '', en: 'Miss Yu [v:is] now a successful businesswoman, / but she [v:has] never [v:married].', ko: 'Yu 씨는 지금 성공한 사업가이지만, 결혼은 한 번도 하지 않았다.' },
        { lb: '', en: '“I [v:knew] I [v:could love] only Man-kwong,” she [v:says]. / Then she [v:explains], “I [v:had to leave] him.', ko: '“나는 Man-kwong만 사랑할 수 있다는 걸 알았어요.”라고 그녀는 말한다. 그리고 “나는 그를 떠나야 했어요.”라고 설명한다.' },
        { lb: '', en: '[v:Was] I foolish [ti:to believe] the fortune-teller? / I [v:don’t know], / but when you [v:love] someone, / you [v:cannot take] chances with his life.”', ko: '“점쟁이 말을 믿은 내가 어리석었을까요? 모르겠어요. 하지만 누군가를 사랑하면 그의 목숨을 걸고 도박을 할 수는 없어요.”' }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { inst: '[5-7] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: '(C) She then decided to {mark:invent a new man in her life}. She believed this invented boyfriend was the best way to end things with Li. Though it was heartbreaking, she told (d) <u>him</u>, “I’m in love with someone else and can never marry you.” Li was unable to argue with this. Their relationship immediately ended and {mark:Li Man-kwong emigrated to Australia}.' },
                { en: '(D) {mark:Miss Yu pretended to laugh} and treat the whole incident as a joke. But later she began to feel very anxious as she thought seriously about it. So she decided to see another Chinese fortune-teller. This fortune-teller made exactly the same prediction, so she paid a visit to two other fortune-tellers. All of them advised her to leave her fiancé if she wanted (e) <u>him</u> to live a long and happy life.', p: true }], plain: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { lb: '(C)', en: 'She then [v:decided] [ti:to invent] a new man in her life.', ko: '그러고 나서 그녀는 자기 삶에 새로운 남자를 지어내기로 했다.' },
        { lb: '', en: 'She [v:believed] / this invented boyfriend [v:was] the best way ((to end things with Li)).', ko: '그녀는 이 지어낸 남자 친구가 Li와의 관계를 끝내는 가장 좋은 방법이라고 믿었다.' },
        { lb: '', en: 'Though it [v:was] heartbreaking, / she [v:told] him, “I[v:’m] in love with someone else and [v:can] never [v:marry] you.”', ko: '가슴 아팠지만, 그녀는 그에게 “다른 사람을 사랑하게 돼서 당신과 결혼할 수 없어요.”라고 말했다.' },
        { lb: '', en: 'Li [v:was] unable [ti:to argue] with this. / Their relationship immediately [v:ended] / and Li Man-kwong [v:emigrated] to Australia.', ko: 'Li는 이 말에 반박할 수 없었다. 그들의 관계는 바로 끝났고 Li Man-kwong은 호주로 이민을 갔다.' },
        { lb: '(D)', en: 'Miss Yu [v:pretended] [ti:to laugh] and [ti:treat] the whole incident as a joke.', ko: 'Yu 씨는 웃는 척하며 그 일 전체를 농담으로 여겼다.' },
        { lb: '', en: 'But later / she [v:began] [ti:to feel] very anxious / as she [v:thought] seriously about it.', ko: '하지만 나중에 그 일을 진지하게 생각하면서 그녀는 매우 불안해지기 시작했다.' },
        { lb: '', en: 'So she [v:decided] [ti:to see] another Chinese fortune-teller.', ko: '그래서 그녀는 다른 중국인 점쟁이를 만나 보기로 했다.' },
        { lb: '', en: 'This fortune-teller [v:made] exactly the same prediction, / so she [v:paid] a visit to two other fortune-tellers.', ko: '이 점쟁이도 똑같은 예언을 해서, 그녀는 다른 점쟁이 두 명을 더 찾아갔다.' },
        { lb: '', en: 'All of them [v:advised] her [ti:to leave] her fiancé / if she [v:wanted] him [ti:to live] a long and happy life.', ko: '그들은 모두 그녀가 약혼자가 오래 행복하게 살기를 바란다면 그를 떠나라고 조언했다.' }] },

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
          '(A)에서 한 노인이 Anita에게 약혼자와 결혼하면 그가 젊어서 죽을 거라고 예언한다. 그 말을 듣고 웃는 척했다가(pretended to laugh) 불안해져 다른 점쟁이들을 찾아가는 (D)가 이어진다.',
          '모든 점쟁이가 약혼자를 떠나라고 하자, 다른 남자를 지어내 관계를 끝내는 (C)가 온다. 마지막으로 오늘날(Today) 두 사람이 어떻게 살고 있는지 말하는 (B)가 온다. 글의 소재는 점(fortune-telling)이다(Q3).'] },
        { no: 6, ans: '② (b)', t: [
          '(a) he, (c) He, (d) him, (e) him은 모두 약혼자 Li Man-kwong을 가리키지만, (b) He는 미래를 예언할 수 있다고 말한 노인(the old man)을 가리킨다.'] },
        { no: 7, ans: '⑤', t: [
          'Anita는 점쟁이의 말을 믿고 약혼자를 떠났으며, 지금도 “누군가를 사랑하면 그의 목숨을 걸고 도박을 할 수는 없다”고 말한다. 따라서 ‘끝까지 점쟁이의 말을 믿지 않았다’는 ⑤가 적절하지 않다.',
          '① 공원에서 노인이 다가왔다. ② Li는 지금 호주에 산다. ③ 다른 사람을 사랑한다고 거짓말했다. ④ 지금 성공한 사업가이다.'] }] }] }
  ]
};
