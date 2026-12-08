/* 미리 수능 영어 기초 독해 · Chapter 2 UNIT 01 (p.40~46), 수업 순서로 5과
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   given 은 주어진 문장 상자 */
const WORDS = {
  p40: [['operate', '운영되다, 돌아가다'], ['monsoon', '몬순'], ['crop', '작물'], ['harvest', '수확']],
  p41a: [['various', '다양한'], ['belief', '믿음, 신념; 생각'], ['remove', '벗다; 없애다'], ['unacceptable', '용인되지 않는']],
  p41b: [['in order to-v', 'v하기 위해서'], ['detect', '감지하다, 알아내다'], ['distant', '멀리 떨어진, 먼'], ['footstep', '발소리; 발자국'], ['tap', '(가볍게) 톡톡 두드리다'],
         ['opposite', '맞은편의, 건너편의'], ['press', '바짝 대다, 누르다']],
  p42: [['tend to-v', 'v하는 경향이 있다'], ['willingness', '기꺼이 하는 마음'], ['disclose', '(정보를) 공개하다'], ['stranger', '낯선 사람'], ['except', '~을 제외하고']],
  check1: [['individual', '개인'], ['task', '일, 과제'], ['ability', '능력'], ['motivation', '동기, 자극'], ['due to A', 'A 때문에'], ['lack of', '~의 부족'], ['require', '필요로 하다, 요구하다'], ['degree', '수준, 정도']],
  p43a: [['glamorous', '화려한'], ['limit', '제한하다, 한정하다'], ['intake', '섭취(량)'], ['pass by', '지나가다'], ['essential', '필수적인; 본질적인']],
  p43b: [['graduate', '졸업생; 졸업하다'], ['plantation', '(대규모) 농장'], ['slavery', '노예 (제도)'], ['backbreaking', '매우 힘든'], ['demand', '(힘든) 일; 요구'],
         ['relieve', '덜어주다'], ['fiber', '섬유'], ['process', '처리하다'], ['labor', '노동']],
  check2: [['view A as B', 'A를 B로 보다[여기다]'], ['arousing', '자극적인'], ['aspect', '측면'], ['episode', '에피소드, 사건'], ['recall', '기억해 내다'], ['highlight', '가장 흥미로운 부분'],
           ['fade away', '희미해지다'], ['estimate', '추정하다'], ['<i>cf.</i> overestimate', '과대평가하다']],
  p45: [['imitate', '흉내 내다, 모방하다'], ['untrained', '훈련되어 있지 않은'], ['aquarium', '수족관'], ['go through', '~을 거치다; 겪다'], ['perfectly', '완벽하게'], ['limit', '국한하다; 제한하다'],
        ['unlike', '~와는 달리'], ['lie(-lay-lain)', '눕다'], ['position', '자세; 위치'], ['belly', '(신체 부위) 배'], ['surface', '표면'], ['from time to time', '가끔, 이따금'],
        ['[선택지]', ''], ['fur seal', '물개'], ['tank', '수조']],
  p46: [['initial', '초기의, 처음의'], ['relationship', '관계'], ['relatively', '비교적으로'], ['conflict', '갈등, 충돌'], ['absence', '없음, 부재'], ['consider', '여기다, 생각하다'],
        ['standard', '기준, 수준'], ['strive for', '~을 추구하다'], ['crucial', '중요한, 결정적인'], ['long-term', '장기적인'], ['vaccine', '(예방) 백신'], ['minor', '사소한'],
        ['handle', '다루다, 처리하다'], ['strengthen', '강화하다'], ['flexible', '융통성 있는; 유연한']]
};
const BLANK = l => `<span class="blank">${l ? '(' + l + ')' : ''}</span>`;

const UNIT = {
  id: 'unit5',
  look: 'v2 bookpage',
  title: 'Chapter 2 UNIT 01 연결어를 통해 글의 흐름 파악하기 (1)',
  slides: [
    { type: 'cover', chapter: 'Chapter 2 · 글의 흐름 파악하기', title: ['UNIT 01', '{t:연결어}를 통해', '글의 흐름 파악하기 (1)'],
      book: '미리 수능 영어 기초 독해 · p.40~46' },

    /* p.40 1 예시와 열거 */
    { type: 'page', sec: ['1', '예시와 열거'],
      blocks: [
        { talk: [
          ['t', '이제부터는 연결어를 통해서 글의 흐름을 파악하는 법을 알아볼 거야.'],
          ['g', '글의 흐름이요? 그걸 알면 문제 푸는 데 도움이 되나요?'],
          ['t', '물론이지. 글이 어떻게 전개되는지를 알면 그 글에서 중요한 부분과 상대적으로 덜 중요한 부분을 구분해서 핵심 내용을 더 빠르고 정확하게 알 수 있거든.<br>아래의 글에는 연결어 For example이 쓰였는데, 그 앞과 뒤 문장 중 어느 것이 더 중요한 것 같니?']] }] },

    { type: 'page', sec: ['1', '예시와 열거'],
      blocks: [
        { pas: [{ en: 'Many human societies operate on knowing the future weather. <b>For example</b>, farmers in India know when the monsoon rains will come next year and so they know when to plant the crops. Farmers in Indonesia know there are two monsoon rains each year, so next year they can have two harvests.' }], src: '모의 응용' },
        { talk: [
          ['b', '바로 앞에 나온 더 일반적이고 포괄적인 문장을 <b>For example</b> 다음에 나오는 내용이 구체적으로 예를 들어 설명하는 거니까 앞에 나온 문장이 더 중요하겠죠.', 1],
          ['t', '어때? For example만 보고도 바로 앞 문장이 주제문이라는 거, 그리고 뒤이어 나오는 내용이 예시라는 걸 알 수 있지?<br>다음 글도 읽어봐. 어떤 것 같니?', 1]] }],
      side: [
        { h: '해석 & 어휘', ko: '여러 인간 사회는 미래 날씨를 아는 것을 기반으로 운영된다. <b>예를 들어</b>, 인도의 농부들은 내년에 몬순 장마가 올 시기를 알아서 작물을 심을 시기를 안다. 인도네시아의 농부들은 매년 몬순 장마가 두 번 있다는 것을 알아서 이듬해에 수확을 두 번 할 수 있다.', words: WORDS.p40 },
        { h: '개념 정리', title: '‘예시’를 나타내는 연결어', t: 'for example, for instance, as an example(예시로서)' }] },

    /* p.41 */
    { type: 'page', sec: ['1', '예시와 열거'],
      blocks: [
        { pas: [{ en: 'Africans have various beliefs about feet and shoes. <b>For example</b>, it is traditional in many parts of Africa to remove one’s shoes before entering a home. <b>In addition</b>, showing the soles of one’s feet to other people is unacceptable.' }], src: '모의 응용', fn: '*sole 발바닥' },
        { talk: [
          ['g', '앞 글과 마찬가지로 주제문과 For example로 시작하는 예시로 이루어져 있어요.', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '아프리카 사람들은 발과 신발에 관해 다양한 믿음을 지니고 있다. <b>예를 들면</b>, 아프리카의 많은 지역에서는 집에 들어가기 전에 신발을 벗는 것이 전통이다. <b>게다가</b>, 다른 사람들에게 발바닥을 보여주는 일은 용인되지 않는다.', words: WORDS.p41a }] },

    { type: 'page', sec: ['1', '예시와 열거'],
      blocks: [
        { talk: [
          ['t', '맞아. 그리고 주제문의 <b>various beliefs</b>(여러 가지 믿음)라는 말에서 두 가지 이상의 사례가 이어질 거라는 걸 알 수 있어.<br>세 번째 문장이 시작될 때 나오는 연결어 <b>In addition</b>(게다가)도 사례가 열거되고 있다는 증거지.'],
          ['g', '아~! 그러고 보니 앞서 나온 미래의 날씨를 기반으로 운영되는 인간 사회에 관한 글에서도 <b>Many human societies</b>(많은 인간 사회)라는 단서가 있었네요.']] }],
      side: [{ h: '개념 정리', title: '‘열거’를 알려주는 단서', t: '1. 주제문에 several, some, many, different 등 여러 사례가 있음을 나타내는 어구가 있다.<br>2. first, secondly, and, also, in addition 등의 연결어가 쓰인다.' }] },

    /* p.41~42 2 비교와 대조 */
    { type: 'page', sec: ['2', '비교와 대조'],
      blocks: [
        { talk: [['t', '연결어를 보고 예시가 나온다는 걸 알 수 있었던 것처럼, 서로 다른 대상의 유사점이나 차이점을 서술할 때도 연결어를 보면 다음 내용을 쉽게 알 수 있어.<br>아래의 글은 유사점과 차이점 중 뭘 말하고 있는 것 같니?']] },
        { pas: [{ en: 'An Indian puts his ear to the ground in order to detect distant footsteps. Such sounds are clearer when they are carried through the earth. <b>Similarly</b>, a gentle tapping at one end of a long table can be clearly heard at the opposite end if the ear is pressed against the table.' }], src: '모의 응용' },
        { talk: [['b', '서로 <b>비슷한 점</b>을 말하고 있는 것 같아요. 땅에 귀를 대고 있을 때 소리가 더 잘 전달되는 것처럼, 탁자에 귀를 대고 있을 때도 소리가 더 잘 전달된다는 거니까요.', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '한 인디언이 멀리 떨어진 곳의 발소리를 감지하기 위해서 땅에 귀를 댄다. 그런 소리들은 땅을 통해 전달될 때 더 또렷하다. <b>마찬가지로</b>, 긴 탁자의 한쪽 끝에서 가볍게 두드리는 소리는 귀를 탁자에 대고 있다면 맞은편 끝에서 또렷하게 들릴 수 있다.', words: WORDS.p41b }] },

    { type: 'page', sec: ['2', '비교와 대조'],
      blocks: [
        { talk: [['t', '맞아. 이렇게 <b>similarly, likewise, in the same way</b> 같은 연결어가 쓰이면 그건 앞뒤에 나오는 대상 간에 <b>유사점</b>이 있다는 걸 의미해.<br>다시 말해서, <b>비교</b>하고 있다는 거지. 그럼 다음 글은 어떤 것 같니?']] },
        { pas: [{ en: 'Those born in the United States tend to be high disclosers, even showing a willingness to disclose information about themselves to strangers. <b>In contrast</b>, the Japanese tend to do little disclosing about themselves to others except to the few people with whom they are very close.' }], src: '모의 응용' },
        { talk: [['g', '차이점이요! <b>In contrast</b>의 앞과 뒤에 상반되는 내용이 나오고 있어요.', 1]] }],
      side: [
        { h: '개념 정리', title: '‘비교’를 알려주는 연결어', t: 'in comparison, similarly, likewise, in the same way(같은 방법으로) 등' },
        { h: '해석 & 어휘', ko: '미국에서 태어난 사람들은 정보를 잘 공개하려는 경향이 있고, 자기 자신에 관한 정보를 낯선 이에게 기꺼이 공개하려는 의향을 보이기까지 한다. <b>반면에</b>, 일본인들은 자신과 매우 친한 소수의 사람들을 제외하고는 타인에게 자신에 관한 정보를 거의 공개하지 않는 경향이 있다.', words: WORDS.p42 }] },

    { type: 'page', sec: ['2', '비교와 대조'],
      blocks: [
        { talk: [['t', '맞아. <b>in contrast</b>나 <b>on the contrary, on the other hand</b> 같은 연결어가 쓰인다면 <b>대조</b>되는 내용이 앞뒤로 나온다는 걸 의미해.']] },
        { check: '다음 글을 읽고 빈칸에 적절한 연결어를 고르시오.' },
        { pas: [{ en: `In order to understand why an individual fails or succeeds at some task, we must know two things: how much ability he has for the task and how strong his motivation is. Failure may be due to lack of ability or motivation. ${BLANK()}, success requires a high degree of motivation and ability.` }], src: '모의 응용', plain: true },
        { opts: ['Moreover', 'For example', 'On the other hand'], answer: 2, col: true }],
      side: [
        { h: '개념 정리', title: '‘대조’를 알려주는 연결어', t: 'in contrast, on the contrary, on the other hand, however, whereas(반면에), but, yet(하지만) 등' },
        { words: WORDS.check1 }],
      trans: [
        { en: 'In order [ti:to understand] / why an individual [v:fails] or [v:succeeds] at some task, / we [v:must know] two things: / how much ability he [v:has] for the task / and how strong his motivation [v:is].', ko: '한 개인이 어떤 일에 실패하거나 성공하는 이유를 이해하려면 우리는 두 가지를 알아야 한다. 그가 그 일에 대해 얼마나 많은 능력을 지니고 있는지와 그의 동기가 얼마나 강한지이다.' },
        { en: 'Failure [v:may be] due to lack ((of ability or motivation)).', ko: '실패는 능력이나 동기의 부족 때문일 수 있다.' },
        { en: '________, / success [v:requires] a high degree ((of motivation and ability)).', ko: '반면에, 성공은 높은 수준의 동기와 능력을 필요로 한다.' }] },

    { type: 'page', sec: ['', "CHECK UP 해설"],
      blocks: [{ expl: [{"ans": "③ On the other hand", "t": ["첫 문장은 개인이 어떤 일에 성공하거나 실패하는 이유를 알려면 능력과 동기, 두 가지를 알아야 한다고 말한다.", "빈칸 앞 <span class=\"en\">Failure may be due to lack of ability or motivation.</span>은 실패가 능력이나 동기의 부족 때문일 수 있다는 내용이다.", "빈칸 뒤 <span class=\"en\">success requires a high degree of motivation and ability</span>는 성공에는 높은 수준의 동기와 능력이 필요하다는 내용이다.", "실패와 성공, 부족과 높은 수준이 서로 반대되므로 대조의 연결어 On the other hand(반면에)가 알맞다.", "① Moreover(게다가)는 앞 내용과 같은 방향의 내용을 덧붙일 때, ② For example(예를 들어)은 앞 내용의 구체적인 예를 들 때 쓴다. 빈칸 뒤는 실패의 예도, 실패에 덧붙이는 말도 아니다."]}] }] },

    /* p.43 3 인과 관계 */
    { type: 'page', sec: ['3', '인과 관계'],
      blocks: [
        { talk: [['t', '이번에는 원인 혹은 이유와 결과 혹은 결론이 제시되는 경우를 살펴보자.<br>아래의 글에서 무엇이 이유이고 무엇이 결론인지 알 수 있겠니?']] },
        { pas: [{ en: 'We should have the most glamorous meal for breakfast and limit food intake as the day passes by. This is <b>because</b> breakfast provides essential energy to both your body and brain throughout the day.' }], src: '모의 응용' },
        { talk: [['b', 'because 뒤에 나오는 내용이 이유에 해당하고, 그 앞 내용이 결론에 해당해요. 그러니까, 아침 식사가 몸과 뇌에 필수 에너지를 공급하는 게 이유이고, 그 결론으로 아침 식사를 가장 화려하게 해야 한다는 거죠.', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '아침 식사로 가장 화려한 식사를 하고 하루가 지날수록 음식 섭취를 제한해야 한다. 아침 식사는 하루 종일 몸과 뇌에 필수적인 에너지를 공급하기 <b>때문이다</b>.', words: WORDS.p43a }] },

    { type: 'page', sec: ['3', '인과 관계'],
      blocks: [
        { talk: [
          ['t', '맞아, 이렇게 <b>because, the reason for this, thanks to</b> 같은 표현들이 나오면 <b>바로 뒤에 원인 혹은 이유</b>가 나온다는 걸 알 수 있어.'],
          ['g', '음… 그럼 원인이나 이유를 나타내주는 표현 말고, 반대로 결과나 결론을 알게 해주는 표현들도 있나요?'],
          ['t', '물론이지. 다음의 글을 보고 직접 찾아볼래?']] }],
      side: [{ h: '개념 정리', title: '‘이유’를 알려주는 연결어', t: 'because, the reason for this(이 이유는), thanks to A(A 덕분에)' }] },

    { type: 'page', sec: ['3', '인과 관계'],
      blocks: [
        { pas: [{ en: 'In 1793, young Yale graduate Eli Whitney was invited to a plantation near Savannah. He saw slavery and the backbreaking demands of cotton plantation life. He wanted to relieve some of the tiring work. <b>Therefore</b>, he built a simple machine that quickly removed the seed from the cotton fiber. In one hour, his machine processed the same amount that required ten hours of slave labor.' }], src: '모의 응용' },
        { talk: [['g', '아, 알겠어요! 노예들이 목화 농장에서 힘들게 일하는 걸 보고 일을 덜어주고 싶었던 게 원인이고, 그래서 씨앗 제거하는 기계를 만든 거니까 여기서는 <b>Therefore</b> 다음에 결과가 나오고 있어요.', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '1793년, 젊은 예일대 졸업생인 엘리 휘트니는 사바나 근처에 있는 농장으로 초대되었다. 그는 노예들과 목화 농장 생활의 매우 힘든 일을 목격했다. 그는 그 힘든 일을 조금 덜어주고 싶었다. <b>그래서</b> 목화 섬유에서 씨앗을 빨리 제거해주는 간단한 기계를 만들었다. 한 시간 안에, 그의 기계는 노예 노동 10시간과 맞먹는 분량을 처리했다.', words: WORDS.p43b }] },

    /* p.44 */
    { type: 'page', sec: ['3', '인과 관계'],
      blocks: [
        { talk: [
          ['b', 'therefore 말고도 결과나 결론을 나타내는 연결어가 더 있나요?'],
          ['t', 'therefore 외에도 <b>as a result, hence, for this reason, thus</b> 같은 표현이 쓰이곤 해.']] }],
      side: [{ h: '개념 정리', title: '‘결과’를 알려주는 연결어', t: 'therefore, as a result, hence(이런 이유로), for this reason, thus 등' }] },

    { type: 'page',
      blocks: [
        { check: '다음 글을 읽고 빈칸에 적절한 말을 고르시오.' },
        { pas: [{ en: `We tend to view the past as a collection of exciting events. We remember the arousing aspects of an episode and forget the boring ones. A summer vacation will be recalled for its highlights, and the less exciting parts will fade away with time, eventually to be forgotten forever. ${BLANK()}, when we estimate how our next summer vacation will make us feel, we overestimate the positive.` }], src: '모의 응용', plain: true },
        { opts: ['As a result', 'For example', 'In contrast'], answer: 0, col: true }],
      side: [{ words: WORDS.check2 }],
      trans: [
        { en: 'We [v:tend] [ti:to view] the past / as a collection ((of exciting events)).', ko: '우리는 과거를 흥미진진한 사건들의 모음으로 여기는 경향이 있다.' },
        { en: 'We [v:remember] the arousing aspects ((of an episode)) / and [v:forget] the boring ones.', ko: '우리는 어떤 사건의 자극적인 측면은 기억하고 지루한 측면은 잊는다.' },
        { en: 'A summer vacation [v:will be recalled] for its highlights, / and the less exciting parts [v:will fade away] with time, / eventually [ti:to be forgotten] forever.', ko: '여름휴가는 가장 흥미로운 부분으로 기억되고, 덜 흥미로운 부분은 시간이 지나며 희미해져 결국 영원히 잊힌다.' },
        { en: '________, / when we [v:estimate] / how our next summer vacation [v:will make] us feel, / we [v:overestimate] the positive.', ko: '그 결과, 다음 여름휴가가 어떤 기분이 들게 할지 추정할 때 우리는 좋은 점을 과대평가한다.' }] },

    { type: 'page', sec: ['', "CHECK UP 해설"],
      blocks: [{ expl: [{"ans": "① As a result", "t": ["빈칸 앞은 우리가 과거를 흥미로운 사건들의 모음으로 여겨서 자극적인 부분은 기억하고 지루한 부분은 잊는다고 말한다. 여름휴가도 가장 흥미로운 부분만 기억에 남고 나머지는 결국 잊힌다.", "빈칸 뒤 <span class=\"en\">we overestimate the positive</span>는 다음 여름휴가가 어떨지 추정할 때 좋은 점을 과대평가한다는 내용이다.", "좋은 기억만 남는 것이 원인이고, 다음 휴가를 지나치게 좋게 예상하는 것이 그 결과이므로 As a result(그 결과)가 알맞다.", "② For example은 앞 내용의 예를 들 때 쓰는데, 빈칸 뒤는 예시가 아니라 앞 내용 때문에 생기는 일이다. ③ In contrast는 앞과 반대되는 내용이 이어질 때 쓴다."]}] }] },

    /* p.45 기출 지문으로 [1-3] */
    { type: 'page', sec: ['', '기출 지문으로'],
      blocks: [
        { inst: '<b>[1-3]</b> 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'Dolphins love to imitate. ( ① ) Often an untrained dolphin in an aquarium watches another dolphin go through its act and then does the act perfectly without training. ( ② ) But dolphins don’t limit themselves to imitating each other. ( ③ ) Unlike a dolphin, she lay on her side, imitating Tommy’s sleeping position. ( ④ ) As Tommy did, she also lay belly-up on the surface of the water. ( ⑤ ) This put her blowhole underwater, so from time to time she had to turn over to breathe.' }], src: '모의 응용', fn: '*blowhole (고래의) 숨구멍', plain: true }],
      side: [{ words: WORDS.p45 }],
      trans: [
        { en: 'Dolphins [v:love] [ti:to imitate]. ( ① )', ko: '돌고래는 흉내 내는 것을 좋아한다.' },
        { en: 'Often an untrained dolphin ((in an aquarium)) [v:watches] another dolphin go through its act / and then [v:does] the act perfectly / without [ger:training]. ( ② )', ko: '종종 수족관에서 훈련받지 않은 돌고래가 다른 돌고래가 묘기를 하는 것을 보고 나서 훈련 없이 그 묘기를 완벽하게 해낸다.' },
        { en: 'But dolphins [v:don’t limit] themselves / to [ger:imitating] each other. ( ③ )', ko: '하지만 돌고래는 서로를 흉내 내는 데만 그치지 않는다.' },
        { en: 'Unlike a dolphin, / she [v:lay] on her side, / [pt:imitating] Tommy’s sleeping position. ( ④ )', ko: '돌고래와는 달리, 그녀는 Tommy의 자는 자세를 흉내 내며 옆으로 누웠다.' },
        { en: 'As Tommy [v:did], / she also [v:lay] belly-up / on the surface ((of the water)). ( ⑤ ) / This [v:put] her blowhole underwater, / so from time to time / she [v:had to turn over] / [ti:to breathe].', ko: 'Tommy가 그랬던 것처럼, 그녀도 물 표면에서 배를 위로 하고 누웠다. 이것 때문에 숨구멍이 물속에 잠겨서, 그녀는 숨을 쉬려고 이따금 몸을 뒤집어야 했다.' }] },

    { type: 'page', sec: ['', '기출 지문으로 [1-3]'],
      blocks: [
        { qno: 1, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: 'For example, Anika, an Indian Ocean bottlenose dolphin, started to imitate Tommy, a fur seal in the same tank. <span class="pg-fn" style="display:inline">*bottlenose dolphin 병코돌고래</span>' },
        { opts: ['', '', '', '', ''], answer: 2 },
        { qno: 2, q: '윗글의 제목으로 가장 적절한 것을 고르시오.' },
        { opts: ['Dolphins: Excellent Imitators', 'Why We Train Marine Animals', 'Let’s Challenge Ourselves like Dolphins!', 'How Dolphins Learn to Breathe Underwater', 'Seals and Dolphins: More Alike Than Different'], answer: 0, col: true },
        { qno: 3, q: '윗글에 사용된 글의 전개 방식을 고르시오.' },
        { opts: ['예시', '열거', '비교'], answer: 0 }] },

    { type: 'page', sec: ['', "기출 [1-3] 해설"],
      blocks: [{ expl: [{"no": 1, "ans": "③", "t": ["주어진 문장 <span class=\"en\">For example, Anika ... started to imitate Tommy, a fur seal in the same tank.</span>는 돌고래 Anika가 같은 수조의 물개 Tommy를 흉내 냈다는 예시이다.", "③ 앞 문장 <span class=\"en\">But dolphins don’t limit themselves to imitating each other.</span>는 돌고래가 서로만 흉내 내는 것은 아니라는 내용이다. 주어진 문장은 돌고래가 다른 동물인 물개를 흉내 낸 예이므로 바로 이 문장 뒤에 와야 한다.", "③ 뒤 문장의 <span class=\"en\">she</span>와 <span class=\"en\">Tommy’s sleeping position</span>은 주어진 문장에서 Anika와 Tommy가 먼저 소개되어야 무엇을 가리키는지 알 수 있다."]}] }] },

    { type: 'page', sec: ['', "기출 [1-3] 해설"],
      blocks: [{ expl: [{"no": 2, "ans": "① Dolphins: Excellent Imitators", "t": ["첫 문장 <span class=\"en\">Dolphins love to imitate.</span>가 주제문이고, 수족관 돌고래와 Anika의 사례가 이를 뒷받침한다. 따라서 ‘돌고래: 뛰어난 모방자’가 제목으로 알맞다.", "② 해양 동물을 훈련하는 이유, ③ 돌고래처럼 도전하자, ⑤ 물개와 돌고래의 공통점은 글에 나오지 않는다. ④ 물속 호흡은 마지막 문장의 숨구멍 이야기만 다룬다."]}, {"no": 3, "ans": "① 예시", "t": ["주제문(돌고래는 흉내 내기를 좋아한다) 다음에 구체적인 사례가 이어지고, 두 번째 사례는 For example로 시작한다. 주제문을 사례로 설명하는 예시 구조이다."]}] }] },

    /* p.46 [4-5] */
    { type: 'page', sec: ['', '기출 지문으로'],
      blocks: [
        { inst: '<b>[4-5]</b> 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: `The initial stages of a relationship ― courtship, marriage, honeymoon ― are usually relatively conflict-free. But then, while the couple is together, there is conflict. To many, conflict within a relationship means that the relationship itself is in trouble; perfect harmony ― the absence of conflict ― is considered the standard we should all strive for. ${BLANK('A')}, conflict is not only impossible to avoid, but actually crucial for the long-term success of the relationship. Think of conflicts as a form of vaccine. Vaccines actually work by putting a little bit of a disease into the body. The body then responds by fighting against the disease. Later, the body is prepared for the real thing. ${BLANK('B')}, minor conflicts in a relationship teach us how to handle serious problems. They strengthen the relationship and encourage flexible thinking.` }], src: '모의 응용', fn: '*courtship (결혼 전의) 교제 기간', plain: true }],
      side: [{ words: WORDS.p46 }],
      trans: [
        { en: 'The initial stages ((of a relationship)) ― courtship, marriage, honeymoon ― / [v:are] usually relatively conflict-free. / But then, / while the couple [v:is] together, / there [v:is] conflict.', ko: '관계의 초기 단계인 교제, 결혼, 신혼여행은 대개 비교적 갈등이 없다. 하지만 그다음, 커플이 함께 지내는 동안 갈등이 생긴다.' },
        { en: 'To many, / conflict ((within a relationship)) [v:means] / that the relationship itself [v:is] in trouble; / perfect harmony ― the absence of conflict ― [v:is considered] the standard ((we [v:should] all [v:strive for])).', ko: '많은 사람들에게 관계 속의 갈등은 관계 자체에 문제가 있다는 뜻이고, 완벽한 조화, 즉 갈등이 없는 것이 우리 모두가 추구해야 할 기준으로 여겨진다.' },
        { lb: '(A)', en: '________, / conflict [v:is] not only impossible [ti:to avoid], / but actually crucial / for the long-term success ((of the relationship)). / [v:Think] of conflicts / as a form of vaccine.', ko: '하지만, 갈등은 피할 수 없을 뿐 아니라 실제로 관계의 장기적인 성공에 매우 중요하다. 갈등을 일종의 백신으로 생각하라.' },
        { en: 'Vaccines actually [v:work] / by [ger:putting] a little bit of a disease / into the body. / The body then [v:responds] / by [ger:fighting] against the disease. / Later, / the body [v:is prepared] for the real thing.', ko: '백신은 실제로 몸속에 질병을 조금 넣는 방식으로 작용한다. 그러면 몸은 그 질병에 맞서 싸우는 것으로 반응한다. 나중에 몸은 진짜 질병에 대비가 된다.' },
        { lb: '(B)', en: '________, / minor conflicts ((in a relationship)) [v:teach] us / how [ti:to handle] serious problems. / They [v:strengthen] the relationship / and [v:encourage] flexible thinking.', ko: '마찬가지로, 관계 속의 사소한 갈등은 우리에게 심각한 문제를 다루는 법을 가르쳐 준다. 그것은 관계를 강화하고 유연한 사고를 북돋운다.' }] },

    { type: 'page', sec: ['', '기출 지문으로 [4-5]'],
      blocks: [
        { qno: 4, q: '윗글의 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것을 고르시오.' },
        { opts: ['For example …… On the contrary', 'For example …… As a result', 'However …… Likewise', 'However …… In contrast', 'In addition …… Similarly'], answer: 2, col: true },
        { qno: 5, q: '윗글의 요지로 가장 적절한 것은?' },
        { opts: ['심리적인 안정이 질병에 대한 면역력을 강화시킨다.', '분쟁 조정을 위해 제삼자의 객관적 조언이 필요하다.', '장기적인 관점에서 갈등은 관계 유지에 도움이 된다.', '성공적인 관계를 규정하는 기준은 사람마다 다르다.', '학습 시 단기적 목표와 장기적 목표를 각각 수립해야 한다.'], answer: 2, col: true }] },

    { type: 'page', sec: ['', "기출 [4-5] 해설"],
      blocks: [{ expl: [{"no": 4, "ans": "③ However …… Likewise", "t": ["(A) 앞은 많은 사람들이 갈등을 관계에 문제가 있다는 뜻으로 여기고, 갈등 없는 조화를 기준으로 삼는다는 내용이다. (A) 뒤는 갈등이 피할 수 없을 뿐 아니라 관계의 장기적인 성공에 매우 중요하다는 내용이다. 일반적인 생각을 뒤집으므로 However(하지만)가 알맞다.", "(B) 앞은 백신이 몸에 질병을 조금 넣어 진짜 질병에 대비하게 한다는 내용이다. (B) 뒤는 사소한 갈등이 심각한 문제를 다루는 법을 가르쳐 준다는 내용이다. 백신과 갈등이 같은 원리이므로 비슷한 내용을 이을 때 쓰는 Likewise(마찬가지로)가 알맞다.", "(A)에 For example이나 In addition을 넣으면 앞의 생각을 뒷받침하는 말이 되어 흐름이 맞지 않는다. (B)의 On the contrary, In contrast는 반대 내용을, As a result는 결과를 이을 때 쓴다."]}, {"no": 5, "ans": "③", "t": ["(A) 뒤 문장 <span class=\"en\">conflict is ... actually crucial for the long-term success of the relationship</span>가 주제문이고, 마지막 문장 <span class=\"en\">They strengthen the relationship</span>도 같은 내용을 말한다.", "③ ‘장기적인 관점에서 갈등은 관계 유지에 도움이 된다’가 이 내용을 그대로 옮긴 것이다.", "① 면역력은 백신 비유에서 나온 말일 뿐이고, ② 제삼자의 조언, ④ 사람마다 다른 기준, ⑤ 학습 목표는 글에 나오지 않는다."]}] }] }
  ]
};
