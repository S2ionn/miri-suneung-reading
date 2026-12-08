/* 미리 수능 영어 기초 독해 · 미니 모의고사 1회 (p.142~148, 14문항, 제한 시간 25분)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   문항마다 문제 슬라이드(해석 보기는 우리말만) → 해설 슬라이드, 정답은 정답 및 해설 p.42~46 정답표 기준
   {mark:} 는 정답 확인 때 형광펜 (정답의 근거) */
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const BL = (s, w) => `<span class="blank"${w ? ` style="min-width:${w}em"` : ''}>${s ? A(s) : ''}</span>`;
const TO = (a, b) => `${a} → ${b}`;
const AB = (a, b) => [a, b].join('　……　');
const AE = ['(a)', '(b)', '(c)', '(d)', '(e)'];
const SPOTS = ['', '', '', '', ''];  /* opts 가 ①~⑤ 를 붙인다 */
const SEC = ['', '미니 모의고사 1회'];

const UNIT = {
  id: 'mock1',
  look: 'v2 bookpage',
  title: '미니 모의고사 1회',
  slides: [
    { type: 'cover', chapter: 'PART 3 · 미니 모의고사', title: ['미니 모의고사', '{t:1회}'],
      book: '미리 수능 영어 기초 독해 · p.142~148 · 14문항 · 제한 시간 25분' },

    /* 1 심경 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 1, q: '다음 글에 드러난 Ashley의 심경 변화로 가장 적절한 것은?' },
        { pas: [{ en: '“Why can’t I see anything?” Ashley asked her mother. There was nothing but calm waters. “You’ll see it in a minute,” her mother responded. {mark:Ashley sighed.} There hadn’t been much to see on the cruise, and Ashley was eager for some entertainment. {mark:The endless blue felt dull.} Then, suddenly, there was a loud burst nearby. Ashley screamed, “Get the camera, Mom!” She was astonished to see that it was not just one, but a whole family of whales passing right by the ship! The largest rolled on its side and lifted an enormous fin, as if to say, “hi.” {mark:Ashley giggled with delight} and her mother snapped pictures.' }], plain: true },
        { opts: [TO('calm', 'sorry'), TO('bored', 'amused'), TO('scared', 'excited'), TO('annoyed', 'confident'), TO('depressed', 'grateful')], answer: 1, col: true }],
      transKo: true,
      trans: [
        { ko: '“왜 아무것도 안 보여요?” Ashley가 엄마에게 물었다. 잔잔한 바다밖에 없었다. “곧 보일 거야.” 엄마가 대답했다. Ashley는 한숨을 쉬었다. 유람선에서는 볼 것이 별로 없었고, Ashley는 즐길 거리를 간절히 바랐다. 끝없는 푸른색은 따분하게 느껴졌다.' },
        { ko: '그때 갑자기 가까이에서 큰 물보라가 일었다. Ashley가 소리쳤다. “엄마, 카메라 가져와요!” 그녀는 고래 한 마리가 아니라 고래 가족 전체가 배 바로 옆을 지나가는 것을 보고 깜짝 놀랐다!' },
        { ko: '가장 큰 고래가 옆으로 몸을 굴리며 거대한 지느러미를 들어 올렸는데, 마치 “안녕”이라고 말하는 것 같았다. Ashley는 즐거워서 키득거렸고 엄마는 사진을 찍었다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '② bored → amused', t: [
        '바다에 아무것도 보이지 않자 Ashley는 한숨을 쉬고(sighed), 끝없는 푸른색이 따분하다(dull)고 느낀다. 지루한(bored) 심경이다.',
        '고래 가족이 배 옆을 지나가는 것을 보고 즐거워서 키득거린다(giggled with delight). 즐거운(amused) 심경으로 바뀌었다.'] }] }] },

    /* 2 주장 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 2, q: '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'To burn calories throughout the day, take the stairs, not the elevator, and walk to meet people rather than calling them. Great advice, but when you’re in an uncomfortable pair of pants, or high heels, taking even one extra step can feel like climbing Mt. Everest. {mark:Dress less formally and you’re more likely to move.} This has been proven by a study. Fifty-three students from four major universities were given devices to track their activity. When the students dressed casually and comfortably, they took about 500 more steps and burned more calories than when dressed formally. Most of us add up to a kilogram a year thanks to the clothes we wear; {mark:casual clothes could prevent this weight gain}.' }], plain: true },
        { opts: ['일상생활에서 틈틈이 운동하라.', '성공하기 위해서 잘 차려 입어라.', '몸매 유지를 위해 편하게 입어라.', '상황에 어울리는 적절한 옷을 입어라.', '규칙적으로 운동해 살찌는 것을 피하라.'], answer: 2, col: true }],
      transKo: true,
      trans: [
        { ko: '하루 종일 칼로리를 태우려면 엘리베이터 대신 계단을 이용하고, 사람들에게 전화하기보다 걸어가서 만나라. 좋은 조언이지만, 불편한 바지나 하이힐을 신고 있으면 한 걸음 더 걷는 것도 에베레스트산을 오르는 것처럼 느껴질 수 있다.' },
        { ko: '덜 격식을 차려 입으면 더 많이 움직일 가능성이 높다. 이것은 한 연구로 입증되었다. 네 개 주요 대학의 학생 53명에게 활동을 추적하는 장치를 주었다. 학생들은 편하게 옷을 입었을 때 격식을 차려 입었을 때보다 약 500걸음을 더 걷고 칼로리를 더 많이 소모했다.' },
        { ko: '우리 대부분은 입는 옷 때문에 해마다 1킬로그램씩 살이 찐다. 편한 옷차림은 이러한 체중 증가를 막아 줄 수 있다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③ 몸매 유지를 위해 편하게 입어라.', t: [
        `${E('Dress less formally and you’re more likely to move.')}(덜 격식을 차려 입으면 더 많이 움직이게 된다)가 필자의 주장이다. 연구 결과가 이를 뒷받침하고, 마지막 문장에서 편한 옷이 체중 증가를 막을 수 있다고 정리한다.`,
        '① 계단 이용 같은 운동 방법은 도입부의 예일 뿐이다. ② ④ 격식을 갖춰 입으라는 것은 글과 반대이다. ⑤ 규칙적인 운동은 나오지 않는다.'] }] }] },

    /* 3 함의 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 3, q: '밑줄 친 how to cook a frozen pizza가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'Intensive reading is a vital method that enables you to comprehend all aspects of a text, particularly complex materials such as scientific articles, legal documents, or technical guides. To gain a thorough understanding of the material, {mark:you must carefully go through the text, examining each word or phrase} that may appear unfamiliar. This task requires great focus and mental strength, and {mark:it takes time}. It’s comparable to cooking a frozen pizza that requires baking at 400 degrees for twenty minutes. If you’re too hungry or impatient, you might think, “I’ll just set the oven to 800 degrees and cook it for ten minutes!” However, the pizza will turn to ash, and you’ll still be hungry. You now know <u>how to cook a frozen pizza</u>.' }], plain: true },
        { opts: ['focusing only on the main ideas throughout a text', 'varying your reading speed based on text difficulty', 'avoiding understanding difficult material immediately', 'reading carefully and taking the time to focus on the details', 'ignoring unfamiliar words and only reading what you know'], answer: 3, col: true }],
      transKo: true,
      trans: [
        { ko: '정독은 글의 모든 측면, 특히 과학 논문, 법률 문서, 기술 안내서 같은 복잡한 자료를 이해할 수 있게 해 주는 필수적인 방법이다. 자료를 철저히 이해하려면, 낯설어 보일 수 있는 단어나 어구 하나하나를 살피며 글을 꼼꼼히 읽어 나가야 한다.' },
        { ko: '이 일에는 큰 집중력과 정신력이 필요하고, 시간이 걸린다. 그것은 400도에서 20분 동안 구워야 하는 냉동 피자를 요리하는 것과 비슷하다. 너무 배고프거나 참을성이 없으면 “오븐을 800도로 맞춰서 10분만 구워야지!”라고 생각할지도 모른다.' },
        { ko: '하지만 피자는 재가 되고, 당신은 여전히 배가 고플 것이다. 이제 당신은 냉동 피자를 요리하는 법을 안다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④ reading carefully and taking the time to focus on the details', t: [
        '정독은 낯선 단어 하나하나를 살피며 꼼꼼히 읽어야 하고 시간이 걸린다고 한다. 냉동 피자도 정해진 온도와 시간을 지켜야 제대로 익는다.',
        '따라서 ‘냉동 피자를 요리하는 법’은 서두르지 않고 ④ ‘꼼꼼히 읽으며 세부 내용에 집중하는 데 시간을 들이는 것’을 뜻한다.',
        '① 중심 내용에만 집중하기, ⑤ 낯선 단어 무시하기는 글과 반대이다. ② 읽기 속도 조절, ③ 어려운 자료를 바로 이해하지 않기는 나오지 않는다.'] }] }] },

    /* 4 주제 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 4, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: '{mark:One factor that influences what foods we find tasty is our age.} The sense of taste in children is more sensitive than it is in adults, so children often dislike foods with strong flavors. {mark:Culture influences what we like, too.} For example, most Japanese children happily eat raw fish while most Chinese kids think it tastes bad. {mark:Also, we have a natural ability} to know whether something tastes safe to eat or tastes poisonous. Because many poisonous things taste bitter, we are more likely to survive if we avoid bitter-tasting foods. We tend to prefer sweet-tasting foods because they are generally less likely to be poisonous.' }], plain: true },
        { opts: ['factors that affect the foods we like', 'cultural influences in food preference', 'relationships between appetite and age', 'reasons why children dislike vegetables', 'distinguishing between toxic and safe plants'], answer: 0, col: true }],
      transKo: true,
      trans: [
        { ko: '우리가 어떤 음식을 맛있다고 느끼는지에 영향을 주는 한 가지 요인은 나이이다. 아이들의 미각은 어른보다 더 예민해서, 아이들은 맛이 강한 음식을 싫어하는 경우가 많다.' },
        { ko: '문화도 우리가 좋아하는 것에 영향을 준다. 예를 들어, 대부분의 일본 아이들은 날생선을 즐겨 먹지만 대부분의 중국 아이들은 그것이 맛없다고 생각한다.' },
        { ko: '또한 우리에게는 어떤 것이 먹어도 안전한 맛인지 독이 있는 맛인지 아는 타고난 능력이 있다. 독이 있는 것은 쓴맛이 나는 경우가 많아서, 쓴 음식을 피하면 살아남을 가능성이 더 높다. 우리가 단 음식을 더 좋아하는 것은 대체로 독이 있을 가능성이 더 낮기 때문이다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '① factors that affect the foods we like', t: [
        '나이(One factor ~ is our age), 문화(Culture influences ~, too), 안전한 맛을 아는 타고난 능력(Also, we have a natural ability ~)이 차례로 나온다. 모두 우리가 좋아하는 음식에 영향을 주는 요인이므로 ①이 주제이다.',
        '② 문화, ③ 나이, ⑤ 독이 있는 맛은 요인 중 하나씩만 다룬다. ④ 채소는 나오지 않는다.'] }] }] },

    /* 5 실용문 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 5, q: 'National Poetry Day Contest에 관한 다음 안내문의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: '<b>National Poetry Day Contest</b><br>Young adults (12 - 19) are invited to enter a poetry contest running from April 1 - 30 held by the Fairview Public Library.' },
                { en: 'The theme is What Gives You Wings? Poems may be on anything: a favorite hobby, music, sports, or even the library.', p: true },
                { en: 'Poems should be 15 lines or less and will be judged on quality and creativity. Submissions must be original. Printed poems need to be submitted by Wednesday, April 30, 2025. Winners will be notified by Sunday, May 11, 2025.', p: true },
                { en: 'First, second, and third place winners will receive Amazon Bookstore gift cards valued at $150, $100, and $50.', p: true },
                { en: '{mark:To participate, fill out a form at the library or online at www.fplibrary.org.}<br>Poems may also be submitted to the library’s Facebook page.', p: true }], plain: true },
        { opts: ['공공도서관이 주관하는 시 짓기 행사이다.', '시는 15행 이내로 작성되어야 한다.', '4월 30일까지 인쇄한 시를 제출해야 한다.', '1, 2, 3등은 각각 다른 값어치의 상품권을 받는다.', '참가 신청은 Facebook에서도 할 수 있다.'], answer: 4, col: true }],
      transKo: true,
      trans: [
        { ko: '전국 시의 날 대회 — 청소년(12~19세)을 Fairview 공공도서관이 4월 1일부터 30일까지 여는 시 짓기 대회에 초대합니다. 주제는 ‘무엇이 당신에게 날개를 달아 주나요?’입니다. 좋아하는 취미, 음악, 운동, 심지어 도서관까지 무엇이든 시로 쓸 수 있습니다.' },
        { ko: '시는 15행 이하여야 하며 완성도와 창의성으로 심사합니다. 제출작은 직접 쓴 것이어야 합니다. 인쇄한 시는 2025년 4월 30일 수요일까지 제출해야 합니다. 수상자는 2025년 5월 11일 일요일까지 알려 드립니다. 1, 2, 3등은 각각 150달러, 100달러, 50달러 상당의 아마존 서점 상품권을 받습니다.' },
        { ko: '참가하려면 도서관이나 온라인 www.fplibrary.org에서 신청서를 작성하세요. 시는 도서관 페이스북 페이지에도 제출할 수 있습니다.' }] },

    { type: 'page', sec: ['', '5번 해설'],
      blocks: [{ expl: [{ no: 5, ans: '⑤', t: [
        '참가 신청서는 도서관이나 온라인 웹사이트(www.fplibrary.org)에서 작성한다. 페이스북 페이지는 시를 제출할 수 있는 곳이지, 참가 신청을 하는 곳이 아니므로 ⑤가 일치하지 않는다.',
        '① Fairview 공공도서관이 연다. ② 15행 이하이다. ③ 인쇄한 시는 4월 30일까지 낸다. ④ 1, 2, 3등이 각각 150, 100, 50달러 상품권을 받는다.'] }] }] },

    /* 6 내용 일치 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 6, q: 'Tapir에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'The tapir is a strange creature. It has a nose like an elephant, a body like a pig, and toes that might remind you of a rhino. They like to play in water like hippos, but they can run like a horse. The strangest thing about a tapir is probably its nose. Tapirs’ noses are shorter than elephants’ noses, but they are still prehensile. It means that they can reach out and grab things or break them apart to eat. They are shy, but they can protect themselves with their powerful jaws. Tapirs might look scary, but {mark:they are generally gentle and not aggressive}. Their thick skin helps protect them from the larger animals like jaguars and crocodiles.' }], fn: '*rhino 코뿔소　**prehensile (동물의 몸 부위가) 물건을 잡을 수 있는', plain: true },
        { opts: ['발가락이 코뿔소와 비슷하다.', '말처럼 달릴 수 있다.', '코끼리 코보다 짧은 코를 가졌다.', '자신을 보호할 수 있는 강력한 턱이 있다.', '위협적으로 생겼으며 공격적인 성격을 가지고 있다.'], answer: 4, col: true }],
      transKo: true,
      trans: [
        { ko: '맥은 이상한 동물이다. 코끼리 같은 코, 돼지 같은 몸, 그리고 코뿔소를 떠올리게 하는 발가락을 가지고 있다. 하마처럼 물에서 놀기를 좋아하지만, 말처럼 달릴 수 있다.' },
        { ko: '맥에서 가장 이상한 것은 아마 코일 것이다. 맥의 코는 코끼리 코보다 짧지만 그래도 물건을 잡을 수 있다. 즉, 코를 뻗어 물건을 잡거나 먹으려고 부술 수 있다는 뜻이다.' },
        { ko: '맥은 수줍음이 많지만 강력한 턱으로 자신을 보호할 수 있다. 무섭게 생겼을지 몰라도 대체로 온순하고 공격적이지 않다. 두꺼운 피부는 재규어나 악어 같은 더 큰 동물로부터 맥을 보호해 준다.' }] },

    { type: 'page', sec: ['', '6번 해설'],
      blocks: [{ expl: [{ no: 6, ans: '⑤', t: [
        `${E('Tapirs might look scary, but they are generally gentle and not aggressive.')}에서 무섭게 생겼을지 몰라도 대체로 온순하고 공격적이지 않다고 했으므로 ⑤가 일치하지 않는다.`,
        '① 발가락이 코뿔소를 떠올리게 한다. ② 말처럼 달릴 수 있다. ③ 코가 코끼리 코보다 짧다. ④ 강력한 턱으로 자신을 보호한다.'] }] }] },

    /* 7 어법 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 7, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: '① <u>Imagine</u> a breast-feeding mother has to be separated from her child while working. She might want to sleep with her baby to enable constant breast-feeding ② <u>during</u> the night. Many women wonder ③ <u>if</u> they need to go that far just to breast-feed their babies. However, a comparison between children who were breast-fed and ④ <u>{mark:that}</u> who were raised on cow’s milk showed enormous differences in health and intellectual development. Breast-feeding is in fact a cheaper way to help your child ⑤ <u>to do</u> better at school than investing in private tutors and after-school study sessions.' }], fn: '*breast-feeding 모유 수유', plain: true },
        { opts: SPOTS, answer: 3 }],
      transKo: true,
      trans: [
        { ko: '모유 수유를 하는 엄마가 일하는 동안 아이와 떨어져 있어야 한다고 상상해 보라. 그녀는 밤새 계속 모유를 먹일 수 있도록 아기와 함께 자고 싶을지도 모른다. 많은 여성들은 단지 모유 수유를 하려고 그렇게까지 해야 하는지 궁금해한다.' },
        { ko: '하지만 모유를 먹고 자란 아이들과 우유를 먹고 자란 아이들을 비교해 보니 건강과 지적 발달에서 엄청난 차이가 있었다.' },
        { ko: '사실 모유 수유는 개인 교사나 방과 후 학습에 돈을 쓰는 것보다 아이가 학교 공부를 더 잘하도록 돕는 더 저렴한 방법이다.' }] },

    { type: 'page', sec: ['', '7번 해설'],
      blocks: [{ expl: [{ no: 7, ans: '④', t: [
        '④는 앞의 children을 대신하는 지시대명사이다. children이 복수이므로 that이 아니라 those를 써야 한다.',
        '① 명령문의 동사원형 Imagine이다. ② during the night(밤 동안)의 전치사이다. ③ wonder의 목적어가 되는 ‘~인지’의 if이다. ⑤ help는 목적격보어로 to부정사나 동사원형을 쓸 수 있다.'] }] }] },

    /* 8 빈칸 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 8, q: '다음 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Every society has its popular myths. One myth of our time is the space-travel myth. In films and television series, the people of Earth are continually encountering civilizations full of interesting characters from elsewhere in the universe. Kids also hear and read many stories about people from outer space. Unfortunately though, {mark:there’s no life elsewhere in our solar system}, except possibly for very primitive creatures, or even within many light-years of our solar system. The reality is that {mark:we won’t travel to other civilizations, and they won’t visit us}, at least not in the 21st century. In reality, this beautiful planet with all its life is completely ${BL('alone', 5)}.` }], fn: '*civilization 문명 (사회)　**primitive 원시적인 단계의', plain: true },
        { opts: ['small', 'alone', 'popular', 'valuable', 'dependent'], answer: 1 }],
      transKo: true,
      trans: [
        { ko: '모든 사회에는 널리 퍼진 신화가 있다. 우리 시대의 신화 하나는 우주여행 신화이다. 영화와 텔레비전 시리즈에서 지구 사람들은 우주 다른 곳에서 온 흥미로운 존재들로 가득한 문명을 계속 만난다. 아이들도 우주에서 온 사람들에 관한 이야기를 많이 듣고 읽는다.' },
        { ko: '하지만 안타깝게도 아주 원시적인 생물을 제외하면 우리 태양계의 다른 곳에도, 태양계에서 몇 광년 이내에도 생명체는 없다. 현실은 적어도 21세기에는 우리가 다른 문명으로 여행하지도, 그들이 우리를 방문하지도 않으리라는 것이다.' },
        { ko: '실제로 모든 생명을 품은 이 아름다운 행성은 완전히 홀로 있다.' }] },

    { type: 'page', sec: ['', '8번 해설'],
      blocks: [{ expl: [{ no: 8, ans: '② alone', t: [
        '태양계 다른 곳에는 생명체가 없고, 우리가 다른 문명에 가지도 그들이 우리를 찾아오지도 않는다고 한다.',
        '따라서 지구는 우주에서 완전히 ② alone(홀로 있는) 상태라는 말이 알맞다. ① 작은, ③ 인기 있는, ④ 소중한, ⑤ 의존하는은 다른 생명체가 없다는 내용과 이어지지 않는다.'] }] }] },

    /* 9 흐름 무관 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 9, q: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: 'Alzheimer’s disease turns loved ones into strangers, homes into cages, and daily life into a series of unpleasant surprises. {mark:The symptoms of Alzheimer’s are often confused with the normal aging process.} ① Difficulty forming new memories is usually the first symptom of Alzheimer’s. ② People with Alzheimer’s may remember the past clearly, but can’t remember where they parked the car, or why they drove to the mall. ③ According to a new study, drinking soft drinks can speed up the aging process. ④ Scientists are discovering that most memory problems are related to this disease, not aging. ⑤ Recognizing the relation between memory loss and this serious medical issue could help with Alzheimer’s treatment.' }], fn: '*Alzheimer’s disease 알츠하이머병 ((퇴행성 뇌질환))', plain: true },
        { ans: `정답 ${A('③')}` }],
      transKo: true,
      trans: [
        { ko: '알츠하이머병은 사랑하는 사람을 낯선 사람으로, 집을 우리로, 일상을 불쾌한 일의 연속으로 바꾼다. 알츠하이머의 증상은 흔히 정상적인 노화 과정과 혼동된다. ① 새로운 기억을 만들기 어려운 것이 보통 알츠하이머의 첫 증상이다.' },
        { ko: '② 알츠하이머 환자는 과거는 분명히 기억할지 몰라도, 차를 어디에 세웠는지, 왜 쇼핑몰에 차를 몰고 갔는지는 기억하지 못할 수 있다. (③ 한 새로운 연구에 따르면 탄산음료를 마시면 노화 과정이 빨라질 수 있다.)' },
        { ko: '④ 과학자들은 대부분의 기억 문제가 노화가 아니라 이 병과 관련이 있다는 것을 밝혀내고 있다. ⑤ 기억 상실과 이 심각한 질병의 관계를 알아차리는 것은 알츠하이머 치료에 도움이 될 수 있다.' }] },

    { type: 'page', sec: ['', '9번 해설'],
      blocks: [{ expl: [{ no: 9, ans: '③', t: [
        '알츠하이머의 증상이 정상적인 노화와 혼동되지만, 기억 문제는 노화가 아니라 이 병과 관련이 있다는 글이다.',
        '③은 탄산음료가 노화를 빠르게 할 수 있다는 내용이다. aging(노화)이라는 단어가 나오지만 알츠하이머의 증상과 관련이 없다.'] }] }] },

    /* 10 순서 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 10, q: '주어진 글 다음에 이어질 글의 순서로 가장 적절한 것은?' },
        { given: 'The Euro is the official form of money of the Eurozone. In the beginning, it was only used in 12 countries.' },
        { pas: [{ en: '(A) {mark:They say} that the big states do things that don’t benefit everyone equally. The smaller states want more freedom to help themselves. Also, after changing to the Euro, prices rose in some countries while wages didn’t.' },
                { en: '(B) {mark:However, there are critics} of the Euro and the Eurozone. Smaller states say they are being controlled by bigger states with bigger economies.', p: true },
                { en: '(C) {mark:Now, it’s used in 17 countries.} The Euro gave countries a common form of money to trade with. The introduction of the Euro has allowed easy trade across nations.', p: true }], fn: '*Eurozone 유로존 ((유로화를 통화로 사용하는 유럽 연합 국가들))', plain: true },
        { opts: ['(A) - (B) - (C)', '(A) - (C) - (B)', '(B) - (C) - (A)', '(C) - (A) - (B)', '(C) - (B) - (A)'], answer: 4 }],
      transKo: true,
      trans: [
        { ko: '유로는 유로존의 공식 화폐이다. 처음에는 12개국에서만 쓰였다.' },
        { ko: '(C) 지금은 17개국에서 쓰인다. 유로는 나라들에 거래할 때 쓰는 공통 화폐를 주었다. 유로의 도입으로 나라 사이의 거래가 쉬워졌다. (B) 하지만 유로와 유로존을 비판하는 사람들도 있다. 작은 나라들은 경제 규모가 더 큰 나라들에게 지배당하고 있다고 말한다.' },
        { ko: '(A) 그들은 큰 나라들이 모두에게 똑같이 이롭지 않은 일을 한다고 말한다. 작은 나라들은 스스로를 도울 자유를 더 원한다. 또한 유로로 바꾼 뒤 몇몇 나라에서는 물가는 올랐지만 임금은 오르지 않았다.' }] },

    { type: 'page', sec: ['', '10번 해설'],
      blocks: [{ expl: [{ no: 10, ans: '⑤ (C) - (B) - (A)', t: [
        '주어진 글은 처음에 유로를 12개국에서만 썼다는 내용이다. 이어서 Now(지금은) 17개국에서 쓰고 거래가 쉬워졌다는 장점을 말하는 (C)가 온다.',
        '그다음 However로 유로를 비판하는 사람들이 있다며 작은 나라들의 불만을 소개하는 (B)가 오고, (B)의 Smaller states를 They로 받아 불만을 자세히 설명하는 (A)가 마지막에 온다.'] }] }] },

    /* 11 문장 삽입 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 11, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: 'You can say kind words to your plants!' },
        { pas: [{ en: 'There are lots of ways to make your plants grow big and strong. You can give them fertilizer. ( ① ) You can make sure they get the right amount of water and sunlight. ( ② ) If you’ve satisfied these basic needs, {mark:there’s one more thing you could try}. ( ③ ) {mark:This idea that talking to plants helps them to grow} is not modern. ( ④ ) In 1848, a German named Gustav Fechner claimed that plants have souls and enjoy the sound of conversation. ( ⑤ ) This myth has been tested many times, and surprising results have been found: talking to plants with a kind voice can make them grow faster!' }], fn: '*fertilizer 비료', plain: true },
        { opts: SPOTS, answer: 2 }],
      transKo: true,
      trans: [
        { ko: '식물을 크고 튼튼하게 키우는 방법은 많다. 비료를 줄 수 있다. 알맞은 양의 물과 햇빛을 받게 할 수도 있다. 이런 기본적인 필요를 채워 주었다면, 시도해 볼 만한 것이 하나 더 있다.' },
        { ko: '③ 식물에게 다정한 말을 해 줄 수 있다! 식물에게 말을 걸면 잘 자란다는 이 생각은 새로운 것이 아니다. 1848년, 독일의 Gustav Fechner는 식물에게 영혼이 있고 대화 소리를 좋아한다고 주장했다.' },
        { ko: '이 속설은 여러 번 실험되었고, 놀라운 결과가 나왔다. 다정한 목소리로 식물에게 말을 걸면 식물이 더 빨리 자랄 수 있다!' }] },

    { type: 'page', sec: ['', '11번 해설'],
      blocks: [{ expl: [{ no: 11, ans: '③', t: [
        '③ 앞에서 기본적인 필요를 채웠다면 시도해 볼 것이 하나 더 있다(there’s one more thing you could try)고 한다. 그 ‘하나 더’가 바로 주어진 문장의 ‘식물에게 다정한 말 해 주기’이다.',
        '③ 뒤의 This idea that talking to plants helps them to grow(식물에게 말을 걸면 잘 자란다는 이 생각)는 주어진 문장을 가리키므로, 주어진 문장이 그 앞인 ③에 와야 한다.'] }] }] },

    /* 12 요약문 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 12, q: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'Historians have been arguing for centuries over {mark:whether a real-life King Arthur actually existed}. Many think that stories about Arthur may be based on the life of a sixth century king. The problem is that most stories of Arthur were written much later, between the ninth and fifteenth centuries, in poems, songs, histories, and romances. As a result, {mark:many different versions of the story emerged} with each writer. They introduced new characters and plot twists. Many of them even ignored Arthur completely, focusing instead on the adventures of his knight Lancelot. Now, hundreds of years later, {mark:we may never know the truth}, since the history of Arthur has become a complicated collection of various stories.' }], plain: true },
        { given: `As the tale of King Arthur (A) ${BL('exists', 5)} in various versions, we can hardly tell the difference between (B) ${BL('fact', 4)} and fiction.` },
        { opts: [AB('appears', 'plot'), AB('creates', 'book'), AB('exists', 'fact'), AB('focuses', 'truth'), AB('happens', 'adventure')], answer: 2, col: true }],
      transKo: true,
      trans: [
        { ko: '역사가들은 실존 인물인 아서왕이 정말 있었는지를 두고 수 세기 동안 논쟁해 왔다. 많은 사람들은 아서에 관한 이야기가 6세기 어느 왕의 삶에 바탕을 두었을 거라고 생각한다. 문제는 아서 이야기 대부분이 훨씬 뒤인 9세기에서 15세기 사이에 시, 노래, 역사서, 기사 이야기로 쓰였다는 것이다.' },
        { ko: '그 결과 작가마다 이야기의 여러 다른 판이 생겨났다. 그들은 새로운 인물과 줄거리의 반전을 넣었다. 그중 많은 이야기는 아서를 아예 무시하고 그의 기사 랜슬롯의 모험에 초점을 맞추기도 했다. 수백 년이 지난 지금, 아서의 역사는 여러 이야기가 복잡하게 모인 것이 되어서 우리는 진실을 결코 알 수 없을지도 모른다.' },
        { ko: '아서왕 이야기는 여러 판으로 (A) 존재하기 때문에, 우리는 (B) 사실과 허구를 거의 구별할 수 없다.' }] },

    { type: 'page', sec: ['', '12번 해설'],
      blocks: [{ expl: [{ no: 12, ans: '③ exists …… fact', t: [
        '작가마다 이야기의 여러 다른 판이 생겨났다(many different versions of the story emerged)고 했으므로, 아서왕 이야기는 여러 판으로 (A) exists(존재한다).',
        '그래서 진실을 결코 알 수 없을지도 모른다(we may never know the truth)고 했다. 허구(fiction)와 짝을 이루어 구별하기 어려운 것은 (B) fact(사실)이다. ④ truth는 (A) focuses와 짝이어서 맞지 않는다.'] }] }] },

    /* 13-14 장문 */
    { type: 'page', sec: SEC,
      blocks: [
        { inst: '[13-14] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'Picture watching your favorite soccer team score the tie-breaking goal to win the World Cup. If you were, what do you do with your body? Chances are, you’d throw your arms in the air, lift your chin, and open your chest. This pose signals triumph, victory, and pride. By displaying this success through (a) <u>nonverbal</u> cues, we communicate our power to others, even if it’s only temporary. Human behavior, however, is influenced by various (b) <u>cultural</u> factors like language, social expectations, traditions, beliefs, and formal rules, which often mask our true expressions of power.' },
                { en: 'In contrast, nonhuman primates’ social behavior is much (c) <u>{mark:more restricted}</u>. As animal expert Frans de Waal explains, {mark:they express needs and desires for power openly}. Open body language is linked to (d) <u>dominance</u> across the animal kingdom. For example, male chimpanzees signal their rank by walking upright and using objects like sticks to make their limbs appear longer. Their body hair also stands on end. In all these actions, they are (e) <u>expanding</u> their bodies to appear more powerful. Nonhuman primates further assert their power by occupying central, elevated spaces, making themselves visible and physically superior to others.', p: true }], plain: true }],
      transKo: true,
      trans: [
        { ko: '좋아하는 축구팀이 동점을 깨는 골을 넣어 월드컵에서 우승하는 것을 본다고 상상해 보라. 그러면 당신은 몸으로 무엇을 하는가? 아마 팔을 하늘로 치켜들고, 턱을 들고, 가슴을 펼 것이다. 이 자세는 승리와 자부심을 나타낸다. 이렇게 비언어적 신호로 성공을 드러내며, 우리는 잠깐일지라도 다른 사람들에게 우리의 힘을 전한다.' },
        { ko: '하지만 인간의 행동은 언어, 사회적 기대, 전통, 신념, 공식 규칙 같은 여러 문화적 요인의 영향을 받는데, 이것들은 흔히 힘의 진짜 표현을 가린다. 그에 비해 인간이 아닌 영장류의 사회적 행동은 훨씬 더 제한적이다(→ 덜 제한적이다). 동물 전문가 Frans de Waal의 설명처럼, 그들은 힘에 대한 필요와 욕구를 드러내 놓고 표현한다.' },
        { ko: '열린 몸짓은 동물의 세계 전반에서 지배와 연결되어 있다. 예를 들어 수컷 침팬지는 똑바로 서서 걷고 막대기 같은 물건으로 팔다리를 더 길어 보이게 해서 자신의 서열을 나타낸다. 털도 곤두선다. 이 모든 행동에서 그들은 더 강해 보이려고 몸을 키운다. 인간이 아닌 영장류는 또 중심의 높은 곳을 차지해서 자신을 잘 보이게 하고 다른 이들보다 신체적으로 우월하게 만들어 힘을 내세운다.' }] },

    { type: 'page', sec: SEC,
      blocks: [
        { qno: 13, q: '윗글의 제목으로 가장 적절한 것은?' },
        { opts: ['The Role and Significance of Primate Power Expression', 'Humans and Animals: No Difference in Social Behavior', 'Humans vs. Chimpanzees: Power Game of Physical Strength', 'How Humans and Nonhuman Primates Communicate Alike', 'Signals of Power: Humans and Nonhuman Primates in Comparison'], answer: 4, col: true },
        { qno: 14, q: '밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은? (고난도)' },
        { opts: AE, answer: 2 }] },

    { type: 'page', sec: ['', '13~14번 해설'],
      blocks: [{ expl: [
        { no: 13, ans: '⑤ Signals of Power: Humans and Nonhuman Primates in Comparison', t: [
          '첫 문단은 인간이 몸짓으로 힘을 드러내지만 문화적 요인이 그 표현을 가린다는 내용, 둘째 문단은 In contrast로 인간이 아닌 영장류는 힘을 드러내 놓고 표현한다는 내용이다. 두 집단의 힘의 신호를 비교하는 글이므로 ⑤가 알맞다.',
          '② ④ 둘이 다르다는 글이다. ③ 힘겨루기에 관한 글이 아니다. ① 영장류만 다룬다.'] },
        { no: 14, ans: '③ (c)', t: [
          '인간의 행동은 문화적 요인 때문에 힘의 표현이 가려지지만, In contrast(그에 비해) 영장류는 힘에 대한 욕구를 드러내 놓고(openly) 표현한다. 따라서 영장류의 사회적 행동은 훨씬 ‘더 제한적인’ 것이 아니라 ‘덜 제한적인(less restricted)’ 것이어야 한다.'] }] }] }
  ]
};
