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
        { ko: '“왜 아무것도 볼 수 없는 거죠?” 애슐리는 엄마에게 물었다. 아무것도 없고 잔잔한 바닷물만 있었다. “조금 있으면 보게 될 거란다.” 엄마가 대답했다. 애슐리는 한숨을 쉬었다. 유람선에는 볼 것이 많이 없었고 애슐리는 즐거움을 간절히 바랐다. 끝없는 푸른색은 따분하게 느껴졌다.' },
        { ko: '그때 갑자기 가까이에 큰 물보라가 생겼다. 애슐리가 소리쳤다. “엄마, 카메라 가져다주세요!” 애슐리는 고래 한 마리가 아니라 고래 가족 전체가 배 바로 옆을 지나가는 것을 보고 깜짝 놀랐다!' },
        { ko: '가장 큰 고래가 옆으로 눕더니 거대한 지느러미를 들어 올렸는데, (고래가) 마치 “안녕” 하고 말하는 것 같았다. 애슐리는 즐거워서 키득거리며 웃었고 엄마는 사진을 찍었다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '② bored → amused', t: [
        '바다 위로 아무것도 나타나지 않자 애슐리는 볼 것이 많이 없는 유람선에서 한숨을 쉬며 따분해(bored)했다.',
        '그러던 중에 고래가 배 바로 옆을 지나가고 있는 것을 발견하고 즐거워서 웃었다고 했으므로 마지막에는 즐거웠을(amused) 것으로 추측할 수 있다.',
        '따라서 애슐리의 심경 변화로 가장 적절한 것은 ②이다.'] }] }] },

    /* 2 주장 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 2, q: '다음 글에서 필자가 주장하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'To burn calories throughout the day, take the stairs, not the elevator, and walk to meet people rather than calling them. Great advice, but when you’re in an uncomfortable pair of pants, or high heels, taking even one extra step can feel like climbing Mt. Everest. {mark:Dress less formally and you’re more likely to move.} This has been proven by a study. Fifty-three students from four major universities were given devices to track their activity. When the students dressed casually and comfortably, they took about 500 more steps and burned more calories than when dressed formally. Most of us add up to a kilogram a year thanks to the clothes we wear; {mark:casual clothes could prevent this weight gain}.' }], plain: true },
        { opts: ['일상생활에서 틈틈이 운동하라.', '성공하기 위해서 잘 차려 입어라.', '몸매 유지를 위해 편하게 입어라.', '상황에 어울리는 적절한 옷을 입어라.', '규칙적으로 운동해 살찌는 것을 피하라.'], answer: 2, col: true }],
      transKo: true,
      trans: [
        { ko: '하루 동안 열량을 소비하려면, 엘리베이터가 아닌 계단을 이용하고, 전화를 하기보다는 사람들을 만나러 걸어가라. 좋은 조언이기는 하지만, 당신이 불편한 바지를 입고 있거나 하이힐을 신고 있다면 한 걸음만 더 걸어도 에베레스트 산을 오르는 것처럼 느껴질 것이다.' },
        { ko: '덜 격식을 차려 입으면 더 많이 움직일 수 있을 것이다. 한 연구가 이것을 증명했다. 네 개의 주요 대학에 다니는 학생 53명에게 활동을 추적하는 장치를 주었다. 평상복 차림으로 편하게 옷을 입었을 때 학생들은 격식을 차려 입었을 때보다 약 500걸음을 더 걸었으며 열량도 더 많이 소모했다.' },
        { ko: '우리 대부분은 입는 옷 때문에 해마다 1kg씩 살이 찐다. 간편한 옷차림은 이러한 체중 증가를 예방해 줄 수 있을 것이다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '③ 몸매 유지를 위해 편하게 입어라.', t: [
        '편한 옷이 체중 증가를 예방해 줄 수 있다는 것이 글의 핵심 내용이다.',
        '주제문 역시 ‘더 움직이려면 옷을 편하게 입으라’고 말하고 있으므로 필자의 주장으로 가장 적절한 것은 ③이다.',
        '① 첫 번째 문장에서 연상할 수 있는 오답 선지이다.',
        '②, ④ 옷차림과 관련해 연상할 수 있는 오답 선지이다.'] }] }] },

    /* 3 함의 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 3, q: '밑줄 친 how to cook a frozen pizza가 다음 글에서 의미하는 바로 가장 적절한 것은?' },
        { pas: [{ en: 'Intensive reading is a vital method that enables you to comprehend all aspects of a text, particularly complex materials such as scientific articles, legal documents, or technical guides. To gain a thorough understanding of the material, {mark:you must carefully go through the text, examining each word or phrase} that may appear unfamiliar. This task requires great focus and mental strength, and {mark:it takes time}. It’s comparable to cooking a frozen pizza that requires baking at 400 degrees for twenty minutes. If you’re too hungry or impatient, you might think, “I’ll just set the oven to 800 degrees and cook it for ten minutes!” However, the pizza will turn to ash, and you’ll still be hungry. You now know <u>how to cook a frozen pizza</u>.' }], plain: true },
        { opts: ['focusing only on the main ideas throughout a text', 'varying your reading speed based on text difficulty', 'avoiding understanding difficult material immediately', 'reading carefully and taking the time to focus on the details', 'ignoring unfamiliar words and only reading what you know'], answer: 3, col: true }],
      transKo: true,
      trans: [
        { ko: '정독(주의를 기울여 읽기)은 당신이 글의 모든 측면, 특히 과학 논문, 법률 문서나 기술 안내서와 같은 복잡한 자료를 이해할 수 있게 해주는 필수적인 방법이다. 자료를 완전히 이해하려면, 당신은 낯설게 보이는 각 단어나 어구를 검토하며 글을 주의 깊게 살펴봐야 한다.' },
        { ko: '이 작업은 엄청난 집중력과 정신력이 필요하며 시간이 걸린다. 그것은 400도에서 20분 동안 구워야 하는 냉동 피자를 조리하는 것과 비교할 만하다. 당신이 너무 배고프거나 조급하다면 “오븐을 800도로 맞추고 10분 동안만 조리할래!”라고 생각할지도 모른다.' },
        { ko: '그러나 피자는 재로 변할 것이고, 당신은 여전히 배고플 것이다. 이제 당신은 냉동 피자를 조리하는 방법을 안다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '④ reading carefully and taking the time to focus on the details', t: [
        '복잡한 글을 읽는 방법인 정독을 냉동 피자에 비유한 글이다.',
        '피자를 400도에서 20분간 천천히 조리해야 타지 않고 제대로 된 결과물을 얻을 수 있듯, 글을 읽을 때도 서두르지 않고 집중해야 온전한 이해가 가능함을 설명하므로, 밑줄 친 부분은 글의 세부 사항에 주의를 기울이며 충분한 시간을 들여야 한다는 의미임을 알 수 있다.',
        '따라서 밑줄 친 부분이 의미하는 것은 ④이다.',
        '①, ⑤ 독서할 때 주의 깊게 읽지 않으면 독서에서 얻는 것이 없을 거라 했으므로 오답이다.',
        '②, ③ 글에서 언급된 text, material로 연상할 수 있는 오답이다.'] }] }] },

    /* 4 주제 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 4, q: '다음 글의 주제로 가장 적절한 것은?' },
        { pas: [{ en: '{mark:One factor that influences what foods we find tasty is our age.} The sense of taste in children is more sensitive than it is in adults, so children often dislike foods with strong flavors. {mark:Culture influences what we like, too.} For example, most Japanese children happily eat raw fish while most Chinese kids think it tastes bad. {mark:Also, we have a natural ability} to know whether something tastes safe to eat or tastes poisonous. Because many poisonous things taste bitter, we are more likely to survive if we avoid bitter-tasting foods. We tend to prefer sweet-tasting foods because they are generally less likely to be poisonous.' }], plain: true },
        { opts: ['factors that affect the foods we like', 'cultural influences in food preference', 'relationships between appetite and age', 'reasons why children dislike vegetables', 'distinguishing between toxic and safe plants'], answer: 0, col: true }],
      transKo: true,
      trans: [
        { ko: '우리가 어떤 음식을 맛있다고 인식하는지에 영향을 주는 한 가지 요인은 우리의 나이이다. 아이들의 미각은 어른들보다 더 예민해서 아이들은 강한 맛이 나는 음식을 종종 싫어한다.' },
        { ko: '문화도 우리가 좋아하는 것에 영향을 미친다. 예를 들어, 대부분의 일본 어린이들은 생선회를 즐겨 먹지만, 대부분의 중국 어린이들은 생선회가 맛이 없다고 생각한다.' },
        { ko: '또한, 우리는 무언가가 먹어도 안전한 맛인지 아니면 독성이 있는 맛인지 아는 타고난 능력을 가지고 있다. 많은 독성 물질이 쓴맛이 나기 때문에 우리가 쓴맛이 나는 음식을 피한다면 살아남을 가능성이 커진다. 우리는 단맛이 나는 음식을 선호하는 경향이 있는데, 단맛이 나는 음식은 독이 들어 있을 가능성이 일반적으로 적기 때문이다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '① factors that affect the foods we like', t: [
        '우리가 좋아하는 음식에 영향을 미치는 요인을 설명하고 있다.',
        '‘나이, 문화, 안전한 맛인지 구별하는 능력’ 등이 그 요인이다.',
        '따라서 글의 주제로 가장 적절한 것은 ①이다.',
        '② 문화가 우리가 좋아하는 음식에 영향을 미친다고 했지만 세부사항일 뿐이다.',
        '③, ④, ⑤ 모두 본문에 나온 어구들을 활용하여 만든 오답이다.'] }] }] },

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
        { ko: '<b>전국 시의 날 경연대회</b><br>4월 1일부터 30일까지 페어뷰 공공도서관에서 주관하는 시 짓기 경연대회에 12~19세의 청소년들을 초대합니다. 주제는 ‘무엇이 당신에게 날개를 달아주는가?’입니다. 좋아하는 취미, 음악, 스포츠, 심지어 도서관 등 어떤 것에 관해서든 모두 시가 될 수 있습니다.' },
        { ko: '시는 15행 이하로 써야 하며, 시의 질과 독창성에 대해 심사 받을 것입니다. 제출한 작품은 독창적이어야 합니다. 인쇄된 시를 2025년 4월 30일 수요일까지 제출해야 합니다. 당선자는 2025년 5월 11일 일요일일까지 통지될 것입니다. 1등, 2등, 3등 당선자는 각각 150달러, 100달러, 50달러 상당의 아마존 서점 상품권을 받을 것입니다.' },
        { ko: '참가를 원한다면 도서관이나 온라인인 www.fplibrary.org.으로 (지원서) 서식을 작성하세요. 시는 도서관 페이스북 페이지에서도 제출할 수 있습니다.' }] },

    { type: 'page', sec: ['', '5번 해설'],
      blocks: [{ expl: [{ no: 5, ans: '⑤', t: [
        '참가 신청은 도서관이나 도서관 홈페이지에서 할 수 있으며, 도서관 페이스북 페이지에서는 시를 제출할 수 있다고 했으므로 일치하지 않는 것은 ⑤이다.'] }] }] },

    /* 6 내용 일치 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 6, q: 'Tapir에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'The tapir is a strange creature. It has a nose like an elephant, a body like a pig, and toes that might remind you of a rhino. They like to play in water like hippos, but they can run like a horse. The strangest thing about a tapir is probably its nose. Tapirs’ noses are shorter than elephants’ noses, but they are still prehensile. It means that they can reach out and grab things or break them apart to eat. They are shy, but they can protect themselves with their powerful jaws. Tapirs might look scary, but {mark:they are generally gentle and not aggressive}. Their thick skin helps protect them from the larger animals like jaguars and crocodiles.' }], fn: '*rhino 코뿔소　**prehensile (동물의 몸 부위가) 물건을 잡을 수 있는', plain: true },
        { opts: ['발가락이 코뿔소와 비슷하다.', '말처럼 달릴 수 있다.', '코끼리 코보다 짧은 코를 가졌다.', '자신을 보호할 수 있는 강력한 턱이 있다.', '위협적으로 생겼으며 공격적인 성격을 가지고 있다.'], answer: 4, col: true }],
      transKo: true,
      trans: [
        { ko: '맥(tapir)은 기묘한 동물이다. 그것은 코끼리 같은 코, 돼지를 닮은 몸, 코뿔소를 연상하게 하는 발가락을 가지고 있다. 그들은 하마처럼 물에서 노는 것을 좋아하지만, 말처럼 달릴 수도 있다.' },
        { ko: '맥에 관해 가장 이상한 점은 아마도 그들의 코일 것이다. 맥의 코는 코끼리의 코보다 (길이가) 짧지만 그래도 물건을 잡을 수 있다. 그것은 그들이 코를 뻗어 먹이를 잡거나 먹기 위해서 산산이 부술 수도 있다는 것을 의미한다.' },
        { ko: '맥은 수줍음이 많지만, 강력한 턱으로 자신을 보호할 수 있다. 맥은 무섭게 보일 수도 있지만, 일반적으로는 온순하고 공격적이지 않다. 맥의 두꺼운 피부는 재규어나 악어처럼 몸집이 더 큰 동물들로부터 자신을 보호하는 데 도움을 준다.' }] },

    { type: 'page', sec: ['', '6번 해설'],
      blocks: [{ expl: [{ no: 6, ans: '⑤', t: [
        '맥은 위협적으로 생겼지만, 일반적으로는 온순하며 공격적이지 않다고 했으므로 일치하지 않는 것은 ⑤이다.'] }] }] },

    /* 7 어법 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 7, q: '다음 글의 밑줄 친 부분 중, 어법상 틀린 것은?' },
        { pas: [{ en: '① <u>Imagine</u> a breast-feeding mother has to be separated from her child while working. She might want to sleep with her baby to enable constant breast-feeding ② <u>during</u> the night. Many women wonder ③ <u>if</u> they need to go that far just to breast-feed their babies. However, a comparison between children who were breast-fed and ④ <u>{mark:that}</u> who were raised on cow’s milk showed enormous differences in health and intellectual development. Breast-feeding is in fact a cheaper way to help your child ⑤ <u>to do</u> better at school than investing in private tutors and after-school study sessions.' }], fn: '*breast-feeding 모유 수유', plain: true },
        { opts: SPOTS, answer: 3 }],
      transKo: true,
      trans: [
        { ko: '모유 수유 중인 어머니가 일하는 동안 아기와 떨어져 있어야 한다고 상상해 보라. 어머니는 밤 동안에는 지속적으로 모유 수유를 할 수 있게 아기와 함께 잠을 자기를 원할 것이다. 많은 여성들이 단지 아기에게 모유 수유를 하려고 그렇게까지 해야 하는지 궁금해 한다.' },
        { ko: '하지만, 모유를 먹고 자란 아이들과 우유를 먹고 자란 아이들을 비교해 보니 건강과 지능 발달에서 엄청난 차이를 보였다.' },
        { ko: '사실 모유 수유는 개인 과외나 방과 후 수업 시간에 투자하는 것보다 당신의 아이가 학교에서 더 잘하도록 도와주는 더 저렴한 방법이다.' }] },

    { type: 'page', sec: ['', '7번 해설'],
      blocks: [{ expl: [{ no: 7, ans: '④', t: [
        '④ that과 those는 앞에 나온 명사의 반복을 피하려고 쓰이는데, 여기서는 복수형인 children을 대신해 쓰였으므로 that을 복수형 those로 바꿔야 한다.',
        '① 주어가 생략된 명령문 구조가 알맞으므로 동사원형 Imagine은 적절하게 쓰였다.',
        'Imagine 뒤는 접속사 that이 생략된 명사절로 목적어 역할을 한다.',
        '② 뒤에 명사구 the night이 있으므로 전치사 during이 적절하게 쓰였다.',
        '③ 뒤에 〈주어(they)+동사(need to go) ~〉를 갖춘 완전한 절이 이어지므로 접속사 자리이다.',
        '문맥상 ‘~인지’라는 의미로 해석되는 접속사 if가 적절하게 쓰였다.',
        '⑤ help의 목적격보어 자리이다.',
        'help는 목적격보어로 원형부정사나 to부정사를 취할 수 있으므로 to do는 적절하게 쓰였다.'] }] }] },

    /* 8 빈칸 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 8, q: '다음 빈칸에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: `Every society has its popular myths. One myth of our time is the space-travel myth. In films and television series, the people of Earth are continually encountering civilizations full of interesting characters from elsewhere in the universe. Kids also hear and read many stories about people from outer space. Unfortunately though, {mark:there’s no life elsewhere in our solar system}, except possibly for very primitive creatures, or even within many light-years of our solar system. The reality is that {mark:we won’t travel to other civilizations, and they won’t visit us}, at least not in the 21st century. In reality, this beautiful planet with all its life is completely ${BL('alone', 5)}.` }], fn: '*civilization 문명 (사회)　**primitive 원시적인 단계의', plain: true },
        { opts: ['small', 'alone', 'popular', 'valuable', 'dependent'], answer: 1 }],
      transKo: true,
      trans: [
        { ko: '모든 사회에는 나름의 대중적 신화가 있다. 우리 시대의 신화 하나는 우주여행 신화이다. 영화와 텔레비전 시리즈에서 지구의 사람들은 우주 다른 곳에서 온 흥미로운 인물로 가득한 문명과 계속해서 마주친다. 아이들도 우주에서 온 사람들에 대한 많은 이야기를 듣고 읽는다.' },
        { ko: '그러나 불행히도, 태양계 어느 곳에도, 심지어 태양계 수많은 광년 이내에서도, 아마 매우 원시적 단계의 생명체를 제외하고는 생명체는 존재하지 않는다. 현실은 적어도 21세기에서는 우리가 다른 문명을 방문하거나 그들이 우리를 방문하지는 않을 것이란 사실이다.' },
        { ko: '실제로, 이 모든 생명체를 가진 아름다운 행성(지구)은 완전히 혼자이다.' }] },

    { type: 'page', sec: ['', '8번 해설'],
      blocks: [{ expl: [{ no: 8, ans: '② alone', t: [
        '우리는 다른 행성에서 온 문명과 생명체에 관한 이야기를 흔히 볼 수 있지만, 사실 지구 밖의 어디에도 생명체는 존재하지 않는다는 것이 글의 핵심이므로 지구는 완전히 ‘혼자’라는 내용이 적절하다.',
        '따라서 빈칸에 들어갈 말로 적절한 것은 ②이다.'] }] }] },

    /* 9 흐름 무관 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 9, q: '다음 글에서 전체 흐름과 관계 없는 문장은?' },
        { pas: [{ en: 'Alzheimer’s disease turns loved ones into strangers, homes into cages, and daily life into a series of unpleasant surprises. {mark:The symptoms of Alzheimer’s are often confused with the normal aging process.} ① Difficulty forming new memories is usually the first symptom of Alzheimer’s. ② People with Alzheimer’s may remember the past clearly, but can’t remember where they parked the car, or why they drove to the mall. ③ According to a new study, drinking soft drinks can speed up the aging process. ④ Scientists are discovering that most memory problems are related to this disease, not aging. ⑤ Recognizing the relation between memory loss and this serious medical issue could help with Alzheimer’s treatment.' }], fn: '*Alzheimer’s disease 알츠하이머병 ((퇴행성 뇌질환))', plain: true },
        { ans: `정답 ${A('③')}` }],
      transKo: true,
      trans: [
        { ko: '알츠하이머병은 사랑하는 사람을 낯선 사람으로, 단란한 가정을 지옥 같은 우리로, 일상의 삶을 불쾌한 사건의 연속으로 바꾸어버린다. 알츠하이머병의 증상은 종종 일반적인 노화과정과 혼동되고는 한다. ① 새 기억을 형성하는 데 어려움을 겪는 것은 대개 알츠하이머병의 첫 번째 증상이다.' },
        { ko: '② 알츠하이머병이 있는 사람들은 과거는 또렷하게 기억할지 몰라도, 어디에 주차했는지, 왜 쇼핑몰에 차를 몰고 왔는지는 기억하지 못한다. (③ 새로운 연구에 따르면, 청량음료를 마시는 것은 노화 과정을 촉진할 수 있다고 한다.)' },
        { ko: '④ 과학자들은 대부분의 기억력 문제가 노화가 아니라 이 질병과 연관되어 있다는 사실을 발견하고 있다. ⑤ 기억력 상실과 이 심각한 의학적 문제 사이의 연관성을 인식하는 일은 알츠하이머병의 치료에 도움을 줄 수 있다.' }] },

    { type: 'page', sec: ['', '9번 해설'],
      blocks: [{ expl: [{ no: 9, ans: '③', t: [
        '알츠하이머병을 겪는 사람들이 어떤 증상을 보이는지 설명하면서 이 병이 기억력 상실과 연관된 질병임을 서술하고 있다.',
        '③은 청량음료가 노화과정을 촉진한다는 내용이므로 글의 흐름과 무관하다.'] }] }] },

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
        { ko: '유로는 유로존의 공식적인 형태의 화폐이다. 처음에 유로는 단지 12개국에서만 사용되었다.' },
        { ko: '(C) 현재 그것은 17개국에서 사용된다. 유로는 각국이 거래할 수 있는 공통된 형태의 화폐를 제공했다. 유로의 도입은 나라 간의 용이한 무역을 가능하게 했다. (B) 하지만, 유로와 유로존에 대해 비판을 하는 사람들이 있다. 더 작은 나라들은 자기들이 더 큰 경제를 가진 더 큰 나라들에 의해 지배되고 있다고 말한다.' },
        { ko: '(A) 그들은 강한 나라들이 모두에게 동등하게 득을 보도록 하지 않는 일을 한다고 말한다. 더 작은 나라들은 자립할 수 있는 더 많은 자유를 원한다. 또한, 유로로 바뀐 후 몇몇 국가들에서 물가는 오른 반면, 임금은 오르지 않았다.' }] },

    { type: 'page', sec: ['', '10번 해설'],
      blocks: [{ expl: [{ no: 10, ans: '⑤ (C) - (B) - (A)', t: [
        '유로존의 공식 화폐인 유로가 처음에는 12개국에서만 사용되었다는 주어진 글 다음에, 현재 유로를 사용하는 나라는 17개국이라는 (C)가 이어지는 것이 자연스럽다.',
        '또한, (C)에서는 유로 사용의 장점을 언급하고 있는데, 그 뒤에는 역접 연결어 However로 시작하여 유로에 대해 비판하는 사람도 있음을 언급하는 (B)가 오는 것이 적절하다.',
        '(A)의 They는 (B)에서 언급한 Smaller states를 가리키므로 마지막에 오는 것이 자연스럽다.',
        '따라서 글의 적절한 순서는 ⑤ (C) - (B) - (A)이다.'] }] }] },

    /* 11 문장 삽입 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 11, q: '글의 흐름으로 보아, 주어진 문장이 들어가기에 가장 적절한 곳은?' },
        { given: 'You can say kind words to your plants!' },
        { pas: [{ en: 'There are lots of ways to make your plants grow big and strong. You can give them fertilizer. ( ① ) You can make sure they get the right amount of water and sunlight. ( ② ) If you’ve satisfied these basic needs, {mark:there’s one more thing you could try}. ( ③ ) {mark:This idea that talking to plants helps them to grow} is not modern. ( ④ ) In 1848, a German named Gustav Fechner claimed that plants have souls and enjoy the sound of conversation. ( ⑤ ) This myth has been tested many times, and surprising results have been found: talking to plants with a kind voice can make them grow faster!' }], fn: '*fertilizer 비료', plain: true },
        { opts: SPOTS, answer: 2 }],
      transKo: true,
      trans: [
        { ko: '당신의 식물을 크고 튼튼하게 만드는 방법은 많다. 비료를 줄 수도 있다. 적당량의 물과 햇빛을 반드시 받도록 해줄 수 있다. 이런 기본적 필요를 충족시켰다면, 당신이 시도해볼 수 있는 한 가지 더 있다.' },
        { ko: '식물에게 상냥한 말을 해보는 것이다! 식물에게 말을 걸면 식물의 성장에 도움이 된다는 생각은 최근의 생각이 아니다. 1848년 구스타프 페히너라는 독일 사람은 식물이 영혼을 가지고 있으며 (사람들의) 대화 소리를 좋아한다고 주장했다.' },
        { ko: '이러한 미신은 여러 번 실험되었으며, 놀라운 결과가 밝혀졌는데, 상냥한 목소리로 식물에게 말을 걸면 식물이 더 빨리 성장하도록 만들 수 있다는 것이다!' }] },

    { type: 'page', sec: ['', '11번 해설'],
      blocks: [{ expl: [{ no: 11, ans: '③', t: [
        '주어진 문장은 ‘식물에게 상냥한 말을 하라’는 것인데, 이는 본문 맨 처음에 언급한 식물을 크고 튼튼하게 만드는 방법 중 하나가 될 수 있을 것이다.',
        '③의 앞에서 물, 햇볕 등 기본적 필요를 충족시키는 것 외에 한 가지가 더 있다고 언급하고 있으며, 그 뒤에 나오는 This idea가 가리키는 것이 주어진 문장의 ‘식물에게 상냥한 말을 하는 것’이므로 주어진 문장은 ③에 들어가는 것이 적절하다.',
        '⑤ 뒤의 문장은 앞 문장에서 주장한 것을 뒷받침하는 설명이다.'] }] }] },

    /* 12 요약문 */
    { type: 'page', sec: SEC,
      blocks: [
        { qno: 12, q: '다음 글의 내용을 한 문장으로 요약하고자 한다. 빈칸 (A)와 (B)에 들어갈 말로 가장 적절한 것은?' },
        { pas: [{ en: 'Historians have been arguing for centuries over {mark:whether a real-life King Arthur actually existed}. Many think that stories about Arthur may be based on the life of a sixth century king. The problem is that most stories of Arthur were written much later, between the ninth and fifteenth centuries, in poems, songs, histories, and romances. As a result, {mark:many different versions of the story emerged} with each writer. They introduced new characters and plot twists. Many of them even ignored Arthur completely, focusing instead on the adventures of his knight Lancelot. Now, hundreds of years later, {mark:we may never know the truth}, since the history of Arthur has become a complicated collection of various stories.' }], plain: true },
        { given: `As the tale of King Arthur (A) ${BL('exists', 5)} in various versions, we can hardly tell the difference between (B) ${BL('fact', 4)} and fiction.` },
        { opts: [AB('appears', 'plot'), AB('creates', 'book'), AB('exists', 'fact'), AB('focuses', 'truth'), AB('happens', 'adventure')], answer: 2, col: true }],
      transKo: true,
      trans: [
        { ko: '역사가들은 실제 아서 왕이 정말로 존재했는지를 두고 수 세기 동안 논쟁해 오고 있다. 많은 사람들은 아서 왕에 관한 이야기들이 6세기 왕의 삶에 근거할지도 모른다고 생각한다. 문제는 대부분의 아서 왕 이야기들이 훨씬 나중인 9세기와 15세기 사이에 시, 노래, 사서, 그리고 모험담에 쓰였다는 것이다.' },
        { ko: '그 결과, 각 저자와 함께 많은 다양한 형태의 이야기가 알려졌다. 그 이야기들은 새로운 등장인물과 반전을 소개했다. 그중 많은 이야기가 아서 왕을 완전히 무시하기까지 했는데, 대신에 그의 기사인 랜슬럿의 모험에 초점을 두었다. 수백 년 후인 지금은, 아서 왕의 역사가 다양한 이야기의 복잡한 모음집이 되었기 때문에 우리는 결코 진실을 알지 못할지도 모른다.' },
        { ko: '아서 왕의 이야기는 다양한 형태로 (A) 존재하기 때문에, 우리는 (B) 사실과 허구 사이의 차이를 거의 구분할 수 없다.' }] },

    { type: 'page', sec: ['', '12번 해설'],
      blocks: [{ expl: [{ no: 12, ans: '③ exists …… fact', t: [
        '아서 왕에 관한 이야기는 실제 왕이 살았다고 추정되는 시대보다 훨씬 나중에 쓰여, 너무나 다양한 형태로 존재한다고 말하고 있는 글이다.',
        '따라서 우리는 어느 이야기가 사실이고 허구인지 알기 어려울 것이다.',
        '이를 종합하면 (A)에는 exists가, (B)에는 fact가 적절하다.'] }] }] },

    /* 13-14 장문 */
    { type: 'page', sec: SEC,
      blocks: [
        { inst: '[13-14] 다음 글을 읽고, 물음에 답하시오.' },
        { pas: [{ en: 'Picture watching your favorite soccer team score the tie-breaking goal to win the World Cup. If you were, what do you do with your body? Chances are, you’d throw your arms in the air, lift your chin, and open your chest. This pose signals triumph, victory, and pride. By displaying this success through (a) <u>nonverbal</u> cues, we communicate our power to others, even if it’s only temporary. Human behavior, however, is influenced by various (b) <u>cultural</u> factors like language, social expectations, traditions, beliefs, and formal rules, which often mask our true expressions of power.' },
                { en: 'In contrast, nonhuman primates’ social behavior is much (c) <u>{mark:more restricted}</u>. As animal expert Frans de Waal explains, {mark:they express needs and desires for power openly}. Open body language is linked to (d) <u>dominance</u> across the animal kingdom. For example, male chimpanzees signal their rank by walking upright and using objects like sticks to make their limbs appear longer. Their body hair also stands on end. In all these actions, they are (e) <u>expanding</u> their bodies to appear more powerful. Nonhuman primates further assert their power by occupying central, elevated spaces, making themselves visible and physically superior to others.', p: true }], plain: true }],
      transKo: true,
      trans: [
        { ko: '가장 좋아하는 축구팀이 동점을 깨는 골을 넣어 월드컵에서 우승하는 장면을 지켜본다고 상상해 보라. 그렇다면 여러분은 어떻게 몸을 움직일까? 아마도 팔을 공중에 던지고, 턱을 들어 올리며, 가슴을 활짝 열 것이다. 이 자세는 성공, 승리, 자부심을 나타낸다. (a) 비언어적 신호를 통해 이러한 성공을 보여줌으로써, 우리는 단지 일시적일지라도 다른 사람들에게 자신의 힘을 전달할 수 있다.' },
        { ko: '그러나 인간의 행동은 언어, 사회적 기대, 전통, 신념, 공식적인 규칙과 같은 다양한 (b) 문화적 요소의 영향을 받기 때문에, 종종 힘에 대한 진정한 표현을 숨기기도 한다. 이와는 대조적으로 비인간 영장류의 사회적 행동은 훨씬 (c) 더(→ 덜) 제한적이다. 동물 전문가인 프란스 드 발이 설명하듯이, 비인간 영장류는 힘에 대한 필요와 욕구를 공개적으로 표현한다.' },
        { ko: '개방적인 몸짓 언어는 동물계에서 (d) 지배력과 관련이 있다. 예를 들어 수컷 침팬지는 직립 보행을 하고 막대기와 같은 물체를 사용하여 팔다리를 길어 보이게 함으로써 자신의 서열을 나타낸다. 수컷 침팬지는 또한 체모도 쭈뼛 서게 한다. 이러한 모든 행동에서 침팬지는 자신의 몸을 (e) 확장하여 더 강력해 보이려고 한다. 비인간 영장류는 더 나아가 중앙의 높은 공간을 차지하여 눈에 잘 띄고 다른 동물보다 신체적으로 우월하게 만들면서 자신의 힘을 더욱 확고히 한다.' }] },

    { type: 'page', sec: SEC,
      blocks: [
        { qno: 13, q: '윗글의 제목으로 가장 적절한 것은?' },
        { opts: ['The Role and Significance of Primate Power Expression', 'Humans and Animals: No Difference in Social Behavior', 'Humans vs. Chimpanzees: Power Game of Physical Strength', 'How Humans and Nonhuman Primates Communicate Alike', 'Signals of Power: Humans and Nonhuman Primates in Comparison'], answer: 4, col: true },
        { qno: 14, q: '밑줄 친 (a)~(e) 중에서 문맥상 낱말의 쓰임이 적절하지 않은 것은? (고난도)' },
        { opts: AE, answer: 2 }] },

    { type: 'page', sec: ['', '13~14번 해설'],
      blocks: [{ expl: [
        { no: 13, ans: '⑤ Signals of Power: Humans and Nonhuman Primates in Comparison', t: [
          '인간과 비인간 영장류가 각각 비언어적 신호를 통해 힘과 지배력을 표현하는 방식을 비교하는 글이다.',
          '인간의 경우 언어, 사회적 기대와 같은 다양한 문화적 요소에 의해 힘을 나타내는 행동이 제한되는 반면, 비인간 영장류는 힘의 필요와 욕구를 더 직접적이고 공개적으로 드러낸다고 했다.',
          '따라서 글의 제목으로 가장 적절한 것은 ⑤이다.',
          '① 이 글은 인간과 비인간 영장류의 힘 표현 방식에 대한 내용으로, 영장류의 힘 표현의 역할과 중요성은 세부사항이다.',
          '② 인간은 다양한 문화 요소에 의해 힘의 표현이 제한되지만 비인간 영장류는 더 직접적이고 공개적으로 드러낸다고 했으므로 인간과 동물이 사회적 행동에서 차이가 없다는 것은 오답이다.',
          '④ 인간과 비인간 영장류의 유사한 의사소통 방식에 대한 내용이 아니라 비언어적 신호를 통해 힘과 지배력을 표현하는 방식을 비교하는 내용이므로 오답이다.'] },
        { no: 14, ans: '③ (c)', t: [
          '인간의 힘을 보여주는 행동이 복잡한 문화적 요소의 영향을 받는 반면, 비인간 영장류는 힘에 대한 필요와 욕구를 공개적으로 표현한다는 내용으로 보아, 비인간 영장류의 사회적 행동은 인간과 비교해서 ‘덜’ 제한적이라는 문맥이 되어야 한다.',
          '따라서 ③ more(더)은 less(덜)로 고쳐야 한다.'] }] }] }
  ]
};
