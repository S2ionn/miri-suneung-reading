/* 미리 수능 영어 기초 독해 · Chapter 2 UNIT 02 (p.47~52)
   look 'bookpage': 교재 쪽처럼 흰 바탕, 분홍 지문 상자, 옆 여백의 해석 & 어휘와 개념 정리
   page 슬라이드: blocks 를 교재 순서대로 위에서 아래로, side 는 오른쪽 여백
     talk [사람, 말, 정답 확인 때 보이기], pas 지문(p: 새 문단, plain: 상자 없이), boxlist 한국어 보기 상자,
     inst 지시문, check CHECK UP 지시문, qno+q 문제 번호, opts 보기(answer, col), list, ans
   side 의 ko 는 해석 보기를 눌러야 보인다. trans 는 해석 보기 때 덮는 문장별 해석
   표시 문법은 engine.html 의 notation 주석 참고 */
const WORDS = {
  p47: [['attentive', '주의를 기울이는'], ['<i>cf.</i> attention', '주의(력)'], ['peak', '절정의, 최상의'], ['muse', '영감, 뮤즈'], ['creativity', '창의성'], ['awaken', '깨어나다'],
        ['wander', '거닐다, 돌아다니다'], ['freely', '자유롭게'], ['relaxed', '느긋한, 여유 있는'], ['stand at attention', '차렷 자세를 취하다']],
  p48: [['comfortable', '편안한'], ['separate', '분리된'], ['along', '~을 따라'], ['face', '마주 보다, ~을 향하다'], ['backwards', '뒤로'], ['sew', '꿰매다'],
        ['inside out', '뒤집어'], ['cotton', '솜, 면직물'], ['made out of', '~로 만든']],
  p49: [['earn', '얻다, 받다; (돈을) 벌다'], ['bachelor', '학사'], ['degree', '학위; 정도'], ['serve', '복무[근무]하다; 제공하다'], ['composition', '작곡; 구성']],
  p50: [['inventor', '발명가'], ['<i>cf.</i> invent', '발명하다'], ['nearby', '인근의, 가까운 곳의'], ['textile', '직물, 옷감'], ['witness', '목격하다; 목격자'], ['fellow', '동료'],
        ['injure', '부상을 입다[입히다]'], ['faulty', '결함이 있는'], ['equipment', '장비'], ['fold', '접다'], ['award', '수여하다; 상'], ['patent', '특허'], ['lifetime', '일생, 평생'], ['enter', '입성하다; 들어가다']],
  p51: [['explore', '탐구하다; 탐험하다'], ['professionally', '직업적으로'], ['physical', '신체의'], ['mental', '정신의, 마음의'], ['expressive writing', '표현적 글쓰기'],
        ['immune system', '면역 체계'], ['enhance', '증진시키다'], ['aid', '지원하다, 돕다'], ['empathy', '공감, 감정이입'], ['boost', '신장시키다, 북돋우다'],
        ['productivity', '생산성'], ['fall into', '~에 빠지다'], ['frustration', '좌절감, 불만'], ['complexity', '복잡성'], ['opportunity', '기회']],
  p52: [['former', '이전의'], ['prime minister', '국무총리, 수상'], ['amateur', '아마추어의'], ['publisher', '출판업자'], ['landscape', '풍경'], ['return', '돌아오다; 돌려보내다'],
        ['slightly', '약간, 조금'], ['graze', '(소·양이) 풀을 뜯다'], ['peacefully', '평화롭게'], ['secretary', '비서']]
};
const BLANK = l => `<span class="blank">(${l})</span>`;

const UNIT = {
  id: 'unit6',
  look: 'v2 bookpage',
  title: 'Chapter 2 UNIT 02 연결어를 통해 글의 흐름 파악하기 (2)',
  slides: [
    { type: 'cover', chapter: 'Chapter 2 · 글의 흐름 파악하기', title: ['UNIT 02', '{t:연결어}를 통해', '글의 흐름 파악하기 (2)'],
      book: '미리 수능 영어 기초 독해 · p.47~52' },

    /* p.47 1 환언 */
    { type: 'page', sec: ['1', '환언'],
      blocks: [
        { talk: [['t', '아래의 글을 보고 연결어 앞과 뒤의 내용이 어떤 관계가 있는지 알아보자.']] },
        { pas: [
          { en: 'When your mind and body are less attentive than at your “peak” hours, the muse of creativity awakens and wanders more freely.' },
          { en: '<b>In other words</b>, when your mind is relaxed rather than standing at attention, the creativity flows.' }], src: '모의 응용' },
        { talk: [['b', '앞에 나온 내용을 뒤에서 한 번 더 서술하고 있는 것 같아요.', 1]] }],
      side: [{ h: '해석 & 어휘', ko: '여러분의 정신과 신체가 ‘절정인’ 시간보다 주의를 덜 기울일 때, 창의성에 대한 영감이 깨어나 더 자유롭게 거닌다. <b>다시 말해서</b>, 여러분의 정신이 긴장할[차렷 자세를 취할] 때보다 느긋할 때 창의성이 샘솟는다.', words: WORDS.p47 }] },

    { type: 'page', sec: ['1', '환언'],
      blocks: [
        { talk: [
          ['t', '맞아. 이렇게 앞에서 한 번 언급된 내용을 다시 서술하는 것을 <b>‘환언’</b>이라고 해. 말을 바꾸어 같은 내용을 다시 이야기한다는 의미지.'],
          ['g', '같은 내용인데 왜 굳이 다시 서술하는 거예요?<br>그 내용을 강조하려고 그러는 걸까요?'],
          ['t', '맞았어! 강조를 한다는 건 글에서 그 내용이 그만큼 중요하다는 뜻이야.<br>따라서 <b>in other words, in short</b> 같은 연결어나 <b>콜론(:), 세미콜론(;)</b> 다음에 나오는 말은 <b>주제와 연관</b>될 가능성이 아주 높아.']] }],
      side: [{ h: '개념 정리', title: '‘환언’을 나타내는 연결어', t: 'in other words, in short, that is, :(콜론), ;(세미콜론)' }] },

    /* p.48 2 절차순 */
    { type: 'page', sec: ['2', '절차순'],
      blocks: [
        { talk: [['t', '이번에는 일의 절차나 과정을 따라 진행되는 글에 대해 알아볼 거야.']] },
        { pas: [
          { en: '1. Cushions make the sofa more comfortable. Creating a cushion from your old T-shirts or sweaters is a fun project.' },
          { en: `2. ${BLANK('A')}, pick your fabric. Sweaters are soft and comfortable. T-shirts are a fun idea as well, because you can draw pictures on them.`, p: true },
          { en: `3. ${BLANK('B')}, on the fabric of your choice, draw a shape of the cushion you want to make. Cut out two separate pieces along the line.`, p: true },
          { en: `4. ${BLANK('C')}, face them backwards to each other. Sew three sides together. Turn it inside out, and fill it with cotton. Finish sewing the open side. Now, you have a cushion made out of your clothes.`, p: true }],
          src: '모의 응용', fn: '*fabric 천, 직물' }],
      side: [{ h: '해석 & 어휘', ko: '1. 쿠션은 소파를 더 편안하게 만들어 준다. 오래된 티셔츠나 스웨터를 가지고 쿠션을 만드는 일은 재미있는 작업이다. 2. 먼저, 천을 고르라. 스웨터는 부드럽고 편안하다. 티셔츠는 그 위에 그림을 그릴 수 있으므로 재미있는 아이디어이기도 하다. 3. 다음으로, 선택한 천 위에 만들고자 하는 쿠션의 모양을 그려라. 선을 따라 두 개의 분리된 조각을 잘라내라. 4. 마지막으로, 그 천들을 뒤집어 서로 마주 보게 하라. 세 면을 모두 꿰매라. 안쪽이 밖이 되도록 뒤집고 안을 솜으로 채워라. 트여 있는 면을 꿰매어 마무리해라. 이제, 자신의 옷으로 만든 쿠션이 생겼다.', words: WORDS.p48 }] },

    { type: 'page', sec: ['2', '절차순'],
      blocks: [
        { talk: [
          ['g', '쿠션을 만드는 과정을 순서대로 설명하는 글이네요.'],
          ['t', '그렇지. 위의 (A), (B), (C)에다가 각각 <b>Next, Finally, First</b>를 하나씩 넣는다면 어디에 뭘 넣어야 할 것 같니?'],
          ['b', '음, 만드는 순서를 생각해 보면 2 → 3 → 4번 순이 되니까 (A)가 First, (B)가 Next, (C)가 Finally요.', 1],
          ['t', '응, 맞았어.<br>절차순으로 진행되는 글도 이렇게 <b>연결어를 통해서 그 순서를 짐작</b>할 수 있어.', 1]] }],
      side: [{ h: '개념 정리', title: '‘절차순’으로 전개되는 글의 연결어', t: 'first, second, at this stage, then, next, after that, finally, in the end 등' }] },

    /* p.49 3 시간순 */
    { type: 'page', sec: ['3', '시간순'],
      blocks: [
        { talk: [['t', '이제 역사적 사건이나 인물의 생애를 서술할 때 글이 어떻게 전개되는지 알아보자.']] },
        { pas: [
          { en: 'American jazz pianist Bill Evans was born in New Jersey <b>in 1929</b>. He earned bachelor’s degrees in piano and music education from Southeastern Louisiana College <b>in 1950</b>. After serving in the military, he studied composition at the Mannes School of Music in New York. Evans became famous for recordings made from the <b>late-1950s</b> through the <b>1960s</b>. He won his first Grammy Award <b>in 1964</b> for his album <em>Conversations with Myself</em>.' }],
          src: '모의 응용' }],
      side: [{ h: '해석 & 어휘', ko: '미국인 재즈 피아니스트 빌 에번스는 뉴저지에서 <b>1929년에</b> 태어났다. 그는 <b>1950년에</b> 미국 남동부의 루이지애나 대학에서 피아노와 음악 교육 학사 학위를 취득했다. 군 복무 이후 그는 뉴욕에 있는 맨스 음악학교에서 작곡을 공부했다. 에번스는 <b>1950년대 후반</b>부터 <b>1960년대</b> 동안에 만들어진 음반으로 유명해졌다. 그는 자신의 앨범 &lt;나 자신과의 대화&gt;로 <b>1964년에</b> 자신의 첫 번째 그래미상을 수상했다.', words: WORDS.p49 }] },

    { type: 'page', sec: ['3', '시간순'],
      blocks: [
        { talk: [
          ['g', '음… 이 글에서는 그럼 어떤 부분이 중요한 거예요?<br>아무리 봐도 주제문은 안 보이고, 그냥 빌 에번스라는 사람의 삶에 대해 서술한 것 같은데요.'],
          ['t', '그렇지. 위 글은 주제문이 있는 게 아니라 <b>시간 순서대로</b> 인물이 어떤 일을 겪었는지 서술하고 있어.<br>이렇게 시간 순서대로 진행되는 글은 보통 <u>글의 내용과 선택지 내용의 일치 여부를 묻는 문제</u>에 많이 쓰여. (Chapter 6 유형 12)<br>그러니까 핵심 내용이 뭔지 파악하기보다는 세부적인 내용 파악이 더 중요하지.<br>위의 글에 나온 내용이랑 일치하는 걸 골라봐.']] }],
      side: [{ h: '개념 정리', title: '시간순으로 전개되는 글', t: '역사적 사건, 인물의 생애 등을 소개하는 경우가 많으며, 특정한 연도, 날짜 등이 표시된다.' }] },

    { type: 'page', sec: ['3', '시간순'],
      blocks: [
        { boxlist: ['① 피아노와 음악 교육 학사 학위를 취득했다.', '② 군 복무 이전에 작곡을 공부했다.', '③ 음반이 유명해졌으나 그래미상을 수상하지 못했다.'] },
        { talk: [['b', '①번이요! 그는 군 복무 이후에 작곡을 공부했고, 1964년에 자신의 첫 번째 그래미상을 수상했다고 했으니까 ②, ③번은 일치하지 않아요.', 1]] }] },

    /* p.50 */
    { type: 'page',
      blocks: [
        { talk: [
          ['t', '잘 맞혔어. 이제 연결어를 보면 글이 어떻게 전개되는지 알 수 있겠지?'],
          ['g', '그런데 어떤 글에서는 연결어가 생략되기도 하던데<br>그럴 때는 글의 흐름이나 전후 관계를 어떻게 파악할 수 있어요?'],
          ['t', '네 말대로 연결어가 생략되는 경우도 종종 있어. 그럴 때는 글의 논리적 흐름이나 관사를 통해서 알 수 있어.<br>그건 다음 유닛에서 더 자세히 알아보도록 하자.']] }] },

    { type: 'page',
      blocks: [
        { check: 'Margaret Knight에 관한 다음 글을 읽고, (A)~(D)를 일이 일어난 순서대로 나열하시오.' },
        { pas: [
          { en: 'Margaret Knight was an inventor in the late 19th century. Knight left school in 1850, at age 12, to earn money for her family at a nearby textile factory, where she witnessed a fellow worker injured by faulty equipment. That led her to create her first invention, a safety device for textile equipment. After that, she also invented a machine that cut, folded, and glued flat-bottomed paper bags and was awarded her first patent in 1871 for it. Knight received 27 patents in her lifetime and entered the National Inventors Hall of Fame in 2006.' }],
          src: '모의 응용', plain: true },
        { list: ['(A) 직물 공장 일을 시작했다.', '(B) 국립 발명가 명예의 전당에 입성했다.', '(C) 직물 장비에 쓰이는 안전장치를 만들었다.', '(D) 밑이 평평한 종이 가방을 자르고, 접고, 붙이는 기계를 발명했다.'] },
        { ans: '( <span class="ans">A</span> ) → ( <span class="ans">C</span> ) → ( <span class="ans">D</span> ) → ( <span class="ans">B</span> )' }],
      side: [{ words: WORDS.p50 }],
      trans: [
        { en: 'Margaret Knight [v:was] an inventor in the late 19th century.', ko: 'Margaret Knight는 19세기 후반의 발명가였다.' },
        { en: 'Knight [v:left] school in 1850, at age 12, / [ti:to earn] money for her family / at a nearby textile factory, / where she [v:witnessed] a fellow worker [pt:injured] by faulty equipment.', ko: 'Knight는 1850년, 12살에 가족을 위해 인근 직물 공장에서 돈을 벌려고 학교를 그만두었는데, 그곳에서 동료 직원이 결함이 있는 장비 때문에 다치는 것을 목격했다.' },
        { en: 'That [v:led] her [ti:to create] her first invention, / a safety device for textile equipment.', ko: '그 일로 그녀는 첫 번째 발명품인 직물 장비용 안전장치를 만들게 되었다.' },
        { en: 'After that, / she also [v:invented] a machine ((that [v:cut], [v:folded], and [v:glued] flat-bottomed paper bags)) / and [v:was awarded] her first patent in 1871 for it.', ko: '그 후, 그녀는 밑이 평평한 종이 가방을 자르고, 접고, 붙이는 기계도 발명해 1871년에 그것으로 첫 특허를 받았다.' },
        { en: 'Knight [v:received] 27 patents in her lifetime / and [v:entered] the National Inventors Hall of Fame in 2006.', ko: 'Knight는 일생 동안 27개의 특허를 받았고 2006년에 국립 발명가 명예의 전당에 입성했다.' }] },

    { type: 'page', sec: ['', "CHECK UP 해설"],
      blocks: [{ expl: [{"ans": "(A) → (C) → (D) → (B)", "t": ["(A) Knight는 1850년, 12살에 학교를 그만두고 인근 직물 공장에서 일했다.", "(C) 그곳에서 동료가 결함 있는 장비에 다치는 것을 보았고, <span class=\"en\">That led her to create her first invention</span>, 즉 그 일로 첫 발명품인 직물 장비용 안전장치를 만들었다.", "(D) <span class=\"en\">After that</span>, 종이 가방을 자르고 접고 붙이는 기계를 발명해 1871년에 첫 특허를 받았다.", "(B) 2006년에 국립 발명가 명예의 전당에 입성했다.", "연도(1850, 1871, 2006)와 That led her to, After that 같은 순서 표현이 단서이다. 시간순으로 전개되는 글은 연도와 순서 표현을 따라가며 읽는다."]}] }] },

    /* p.51 기출 지문으로 [1-3] */
    { type: 'page', sec: ['', '기출 지문으로'],
      blocks: [
        { inst: '<b>[1-3]</b> 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [
          { en: 'Exploring poetry brings many benefits to you, both personally and professionally. ① Writing poetry has been shown to have physical and mental benefits, with expressive writing found to improve the immune system and enhance relationships. ② Poetry has long been used to aid different mental health needs, and develop empathy. ③ <span class="blank"></span>, poetry is an effective way of boosting the cognitive development period, improving your productivity and creativity. ④ Poetry is considered to be an easy way to express emotions, but you fall into frustration when you realize its complexity. ⑤ In short, poetry has a lot to offer, if you give it the opportunity to do so.' }],
          src: '모의 응용', fn: '*cognitive 인지적인', plain: true }],
      side: [{ words: WORDS.p51 }],
      trans: [
        { en: '[ger:Exploring] poetry [v:brings] many benefits to you, / both personally and professionally.', ko: '시를 탐구하는 것은 개인적으로나 직업적으로나 당신에게 많은 이점을 가져다준다.' },
        { lb: '①', en: '[ger:Writing] poetry [v:has been shown] [ti:to have] physical and mental benefits, / with expressive writing [pt:found] [ti:to improve] the immune system and enhance relationships.', ko: '시를 쓰는 것은 신체적, 정신적 이점이 있는 것으로 나타났는데, 표현적 글쓰기는 면역 체계를 개선하고 관계를 증진시키는 것으로 밝혀졌다.' },
        { lb: '②', en: 'Poetry [v:has] long [v:been used] [ti:to aid] different mental health needs, / and develop empathy.', ko: '시는 오랫동안 여러 정신 건강상의 필요를 돕고 공감 능력을 기르는 데 쓰여 왔다.' },
        { lb: '③', en: '________, / poetry [v:is] an effective way ((of [ger:boosting] the cognitive development period)), / [pt:improving] your productivity and creativity.', ko: '게다가, 시는 인지 발달 시기를 북돋우는 효과적인 방법이어서 생산성과 창의성을 높여 준다.' },
        { lb: '④', en: 'Poetry [v:is considered] [ti:to be] an easy way [ti:to express] emotions, / but you [v:fall] into frustration / when you [v:realize] its complexity.', ko: '시는 감정을 표현하는 쉬운 방법으로 여겨지지만, 그 복잡성을 깨달으면 좌절감에 빠진다.' },
        { lb: '⑤', en: 'In short, / poetry [v:has] a lot [ti:to offer], / if you [v:give] it the opportunity [ti:to do] so.', ko: '요컨대, 시에 그럴 기회를 준다면 시는 줄 것이 많다.' }] },

    { type: 'page', sec: ['', '기출 지문으로 [1-3]'],
      blocks: [
        { qno: 1, q: '윗글의 빈칸에 들어갈 말로 가장 적절한 것을 고르시오.' },
        { opts: ['However', 'As a result', 'In addition', 'In contrast', 'For example'], answer: 2 },
        { qno: 2, q: '윗글에서 전체 흐름과 관계 없는 문장은?' },
        { opts: ['', '', '', '', ''], answer: 3 },
        { qno: 3, q: '윗글에 사용되지 않은 글의 전개 방식을 고르시오.' },
        { opts: ['열거', '환언', '대조'], answer: 2 }] },

    { type: 'page', sec: ['', "기출 [1-3] 해설"],
      blocks: [{ expl: [{"no": 1, "ans": "③ In addition", "t": ["첫 문장은 시를 탐구하면 개인적으로나 직업적으로나 많은 이점이 있다는 주제문이다.", "① 신체적, 정신적 이점이 있다. ② 정신 건강을 돕고 공감 능력을 기른다. ③ 빈칸 뒤는 생산성과 창의성을 높여 준다는 또 다른 이점이다.", "이점을 하나씩 늘어놓는 열거 구조이므로 하나를 더 덧붙이는 In addition(게다가)이 알맞다.", "However, In contrast는 반대 내용, As a result는 결과, For example은 앞 내용의 예를 이을 때 쓴다. 빈칸 뒤는 앞 문장의 결과나 예가 아니라 새로운 이점이다."]}] }] },

    { type: 'page', sec: ['', "기출 [1-3] 해설"],
      blocks: [{ expl: [{"no": 2, "ans": "④", "t": ["글 전체는 시가 주는 이점을 말한다. ④는 시가 감정을 표현하는 쉬운 방법처럼 보이지만 복잡해서 좌절하게 된다는, 시의 어려움을 말하므로 흐름과 관계없다.", "⑤ In short는 앞의 이점들을 바꾸어 다시 정리하는 문장으로 주제와 이어진다."]}, {"no": 3, "ans": "③ 대조", "t": ["열거는 ①, ②, ③에서 이점을 하나씩 나열하고 In addition을 쓴 데서, 환언은 ⑤에서 In short로 앞 내용을 다시 말한 데서 확인할 수 있다.", "두 대상의 차이를 견주는 부분은 없다. ④의 but은 흐름과 관계없는 문장 안에 있어 글의 전개 방식으로 보지 않는다."]}] }] },

    /* p.52 [4-5] */
    { type: 'page', sec: ['', '기출 지문으로'],
      blocks: [
        { inst: '<b>[4-5]</b> 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [
          { en: '(A) Winston Churchill, a former British prime minister, was an amateur artist. Henry Luce, an American publisher, kept one of Churchill’s landscape paintings in his office in New York.' },
          { en: '(B) A few days later, however, the painting was returned, but slightly changed: a single sheep now grazed peacefully in the picture.', p: true },
          { en: '(C) The next day, Churchill’s secretary called and asked him to send the painting to England. Luce did so, worried that he had perhaps upset the prime minister.', p: true },
          { en: '(D) On a tour through the United States, Churchill visited Luce in his office and the two men looked at the painting together. Luce said, “It’s a good picture, but I think it needs something more in the grass ― a sheep, perhaps.”', p: true }],
          plain: true }],
      side: [{ words: WORDS.p52 }],
      trans: [
        { lb: '(A)', en: 'Winston Churchill, a former British prime minister, [v:was] an amateur artist. / Henry Luce, an American publisher, [v:kept] one ((of Churchill’s landscape paintings)) / in his office in New York.', ko: '전 영국 총리 윈스턴 처칠은 아마추어 화가였다. 미국의 출판업자 헨리 루스는 뉴욕에 있는 자신의 사무실에 처칠의 풍경화 한 점을 두고 있었다.' },
        { lb: '(B)', en: 'A few days later, however, / the painting [v:was returned], / but slightly [pt:changed]: / a single sheep now [v:grazed] peacefully in the picture.', ko: '그러나 며칠 뒤, 그림은 약간 바뀐 채로 돌아왔다. 이제 그림 속에서 양 한 마리가 평화롭게 풀을 뜯고 있었다.' },
        { lb: '(C)', en: 'The next day, / Churchill’s secretary [v:called] / and [v:asked] him [ti:to send] the painting to England. / Luce [v:did] so, / [pt:worried] that he [v:had] perhaps [v:upset] the prime minister.', ko: '다음 날, 처칠의 비서가 전화해서 그림을 영국으로 보내 달라고 부탁했다. 루스는 어쩌면 총리의 기분을 상하게 했을까 봐 걱정하며 그렇게 했다.' },
        { lb: '(D)', en: 'On a tour through the United States, / Churchill [v:visited] Luce in his office / and the two men [v:looked] at the painting together. / Luce [v:said], “It[v:’s] a good picture, / but I [v:think] / it [v:needs] something more in the grass ― a sheep, perhaps.”', ko: '미국을 순방하던 중에 처칠은 루스의 사무실을 방문했고, 두 사람은 함께 그 그림을 보았다. 루스가 말했다. “좋은 그림이지만, 풀밭에 뭔가가 더 필요한 것 같아요. 아마 양 한 마리쯤이요.”' }] },

    { type: 'page', sec: ['', '기출 지문으로 [4-5]'],
      blocks: [
        { qno: 4, q: '윗글을 일이 일어난 순서대로 배열한다고 할 때, (A) 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { opts: ['(B) - (D) - (C)', '(C) - (B) - (D)', '(C) - (D) - (B)', '(D) - (B) - (C)', '(D) - (C) - (B)'], answer: 4 },
        { qno: 5, q: '윗글의 내용과 일치하지 않는 것을 고르시오.' },
        { opts: ['Luce의 사무실에는 Churchill의 그림이 있었다.', 'Luce가 그림을 되돌려 받았을 때, 그림에 달라진 점이 있었다.', 'Churchill은 Luce에게 직접 전화를 걸었다.', 'Churchill은 Luce의 사무실을 방문했다.', 'Luce는 Churchill의 그림에 무언가 추가하면 좋겠다고 말했다.'], answer: 2, col: true }] },

    { type: 'page', sec: ['', "기출 [4-5] 해설"],
      blocks: [{ expl: [{"no": 4, "ans": "⑤ (D) - (C) - (B)", "t": ["(A) Luce의 사무실에 Churchill의 풍경화가 걸려 있었다.", "(D) Churchill이 미국을 방문해 Luce의 사무실에서 그림을 함께 보았고, Luce는 풀밭에 양 한 마리가 있으면 좋겠다고 말했다.", "(C) <span class=\"en\">The next day</span>, Churchill의 비서가 전화해 그림을 영국으로 보내 달라고 했다.", "(B) <span class=\"en\">A few days later, however</span>, 그림이 양 한 마리가 그려진 채로 돌아왔다.", "(C)의 The next day는 (D)의 방문 다음 날이고, (B)의 A few days later는 그림을 보낸 뒤 며칠이 지난 때이다. (B)의 sheep은 (D)에서 Luce가 말한 a sheep을 받는다."]}, {"no": 5, "ans": "③", "t": ["(C)에서 전화를 건 사람은 <span class=\"en\">Churchill’s secretary</span>(처칠의 비서)이다. Churchill이 직접 전화를 건 것이 아니다.", "① (A) <span class=\"en\">kept one of Churchill’s landscape paintings in his office</span> ② (B) <span class=\"en\">slightly changed: a single sheep ...</span> ④ (D) <span class=\"en\">Churchill visited Luce in his office</span> ⑤ (D) <span class=\"en\">it needs something more in the grass</span>에서 확인할 수 있다."]}] }] }
  ]
};
