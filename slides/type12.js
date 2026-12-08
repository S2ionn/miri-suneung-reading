/* 미리 수능 영어 기초 독해 · Chapter 6 유형 12 내용 일치 (p.116~118)
   look 'bookpage' 와 page 슬라이드의 쓰임은 unit6.js 머리 주석 참고
   {mark:} 는 정답 확인 때 형광펜 (선택지와 어긋나는 부분), 정답은 정답 및 해설(p.33) 기준
   이 유형의 PRACTICE 에는 Q 상자가 없다 */
const WORDS = {
  check: [['a kind of', '일종의'], ['desert', '사막'], ['twisted', '구부러진, 뒤틀린'], ['horn', '뿔'], ['endangered', '멸종 위기에 처한'], ['prefer', '선호하다, 더 좋아하다'],
          ['sandy', '모래로 뒤덮인'], ['stony', '돌이 많은'], ['mostly', '주로'], ['due to A', 'A 때문에']],
  taste: [['trousers', '바지'], ['adventurous', '모험적인; 모험을 즐기는'], ['career', '경력; 직업'], ['wildlife', '야생 동물'], ['photographer', '사진작가'], ['design', '설계하다; 디자인'],
          ['in order to-v', 'v하려고, v하기 위해'], ['persuade', '설득하다'], ['slightly', '조금, 약간'], ['end up v-ing', '결국 v하게 되다'], ['car dealer', '자동차 판매원'],
          ['exciting', '흥미진진한, 신나는'], ['nonetheless', '그렇더라도, 그렇기는 하지만']],
  p1: [['consider', '여기다[생각하다]; 고려하다'], ['honor', '명예'], ['movie industry', '영화 산업'], ['celebrate', '기념하다, 축하하다'], ['moviemaking', '영화 제작'], ['hold', '열다, 개최하다; 잡다'],
       ['fake', '가짜의'], ['award ceremony', '시상식'], ['bring in', '~을 참여하게 하다'], ['show up', '나타나다'], ['accept an award', '상을 받다'], ['title role', '주인공 역']],
  p2: [['A rather than B', 'B가 아니라[보다는] A'], ['tragic', '비극적인'], ['accident', '사고, 재해'], ['self-portrait', '자화상'], ['subject', '대상, 주제'], ['politically', '정치적으로'],
       ['marry', '결혼하다'], ['<i>cf.</i> remarry', '재혼하다'], ['divorce', '이혼하다; 이혼'], ['report', '보도하다, 알리다'], ['die from', '~으로 죽다'], ['cause', '원인'], ['death', '사망, 죽음'],
       ['for certain', '확실히']],
  p3: [['comforting', '위안[위로]이 되는'], ['ripe', '익은, 숙성한'], ['appreciate', '진가를 인정하다, 알아보다'], ['cultivate', '재배하다; 경작하다'], ['ancient', '고대의'], ['civilization', '문명'],
       ['variety', '품종, 종류']],
  p4: [['most valuable player (MVP)', '최우수 선수'], ['error', '실책, 실수'], ['in a row', '연속으로, 잇달아'], ['unbroken', '끊어지지 않는; 깨어진 적이 없는'], ['run', '(성공·실패 등의) 연속'],
       ['batting average', '타율'], ['due to A', 'A 때문에'], ['injury', '부상'], ['admire', '존경하다'], ['humble', '겸손한'], ['attitude', '자세, 태도'], ['respect', '존중, 존경']]
};
const E = s => `<span class="en">${s}</span>`;
const A = s => `<span class="ans">${s}</span>`;
const OX = (ko, a) => `<br>${ko}　( ○ / × )　${A(a)}`;

const UNIT = {
  id: 'type12',
  look: 'v2 bookpage',
  title: 'Chapter 6 유형 12 내용 일치',
  slides: [
    { type: 'cover', chapter: 'Chapter 6 · 세부 내용 이해 및 기타', title: ['유형 12', '{t:내용 일치}'],
      book: '미리 수능 영어 기초 독해 · p.116~118' },

    /* p.116 */
    { type: 'page', sec: ['12', '내용 일치'],
      blocks: [
        { list: ['글의 내용이 선택지의 내용과 일치하는지 아닌지를 판단하는 유형이에요.'] },
        { inst: '지시문은 이렇게 나와요.' },
        { boxlist: ['______에 관한 다음 글의 내용과 일치하지 않는 것은?'] }] },

    { type: 'page', sec: ['', '유형 풀이　이 유형은 이렇게 접근해야 해!'],
      blocks: [
        { talk: [
          ['t', '이 유형은 글의 내용과 일치하지 않는 것을 찾는 문제야.<br>선택지를 <b>순서대로</b> 읽으면서 본문에서 해당 내용을 찾아 일치하는지 확인하면 돼.'],
          ['g', '본문의 순서와 선택지의 순서가 같은가요?<br>순서가 다르면 선택지의 내용이 본문 어디쯤에 나오는지 찾기 어려울 것 같은데요.'],
          ['t', '보통 선택지도 본문에서 서술된 순서대로 나오니까 내용 찾는 게 어렵지 않아.<br>선택지와 본문의 내용이 일치하면 <b>○</b>, 일치하지 않으면 <b>×</b>를 선택지 옆에 표시하면서 읽으면 답을 쉽게 찾을 수 있어.']] }] },

    { type: 'page',
      blocks: [
        { check: 'addax에 관한 다음 글의 내용이 우리말 설명과 일치하면 ○, 아니면 ×를 고르시오.' },
        { pas: [{ en: `1. The addax is a kind of antelope found in some areas in the Sahara Desert. It has twisted horns and {mark:short, thick legs}.${OX('다리가 짧고 굵다.', '○')}` },
                { en: `2. It is {mark:an endangered animal}, and there are only about 500 left in the wild.${OX('멸종 위기에 처해 있다.', '○')}`, p: true },
                { en: `3. The addax prefers sandy desert areas and stony deserts. The addax is mostly {mark:active at night} due to the heat of the desert.${OX('주로 낮에 활동적이다.', '×')}`, p: true }], src: '모의 응용', fn: '*addax ((동물)) 나사뿔영양　**antelope ((동물)) 영양', plain: true },
        { ans: ' ' }],  /* 정답 확인 버튼을 띄우려는 빈 줄 */
      side: [{ words: WORDS.check }] },

    { type: 'page', sec: ['', 'CHECK UP 해설'],
      blocks: [
        { expl: [{ ans: '1 ○　2 ○　3 ×', t: [
          '1　short, thick legs(짧고 굵은 다리)를 가지고 있다고 했으므로 일치한다.',
          '2　an endangered animal(멸종 위기에 처한 동물)이고 야생에 500마리 정도밖에 남지 않았다고 했으므로 일치한다.',
          '3　사막의 더위 때문에 주로 밤에 활동적(mostly active at night)이라고 했으므로 ‘주로 낮에 활동적이다’는 일치하지 않는다.'] }] }] },

    /* p.117 기출 맛보기 */
    { type: 'page', sec: ['', '기출 맛보기　이제 기출 문제를 함께 풀어보자!'],
      blocks: [
        { inst: 'Lilian Bland에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'Lilian Bland was born in Kent, England in 1878. Unlike most other girls at the time she wore trousers and spent her time enjoying adventurous activities like horse riding and hunting. Lilian began her career as a sports and wildlife photographer for British newspapers. In 1910 she became the first woman to design, build, and fly her own airplane. In order to persuade her to try a slightly safer activity, Lilian’s dad bought her a car. Soon Lilian was a master driver and ended up working as a car dealer. She never went back to flying but lived a long and exciting life nonetheless. She married, moved to Canada, and had a kid. Eventually, {mark:she moved back to England, and lived there for the rest of her life}.' }], src: '모의', plain: true },
        { opts: ['승마와 사냥 같은 모험적인 활동을 즐겼다.', '스포츠와 야생 동물 사진작가로 경력을 시작했다.', '자신의 비행기를 설계하고 제작했다.', '자동차 판매원으로 일하기도 했다.', '캐나다에서 생의 마지막 기간을 보냈다.'], answer: 4, col: true }],
      side: [{ words: WORDS.taste }],
      transKo: true,
      trans: [
        { ko: 'Lilian Bland는 1878년 영국 켄트에서 태어났다. 당시 대부분의 다른 소녀들과 달리 그녀는 바지를 입었고 승마와 사냥 같은 모험적인 활동을 즐기며 시간을 보냈다. Lilian은 영국 신문사의 스포츠 및 야생 동물 사진작가로 경력을 시작했다. 1910년에 그녀는 자신의 비행기를 설계하고, 만들고, 조종한 최초의 여성이 되었다.' },
        { ko: '그녀가 조금 더 안전한 활동을 해 보도록 설득하려고, Lilian의 아버지는 그녀에게 차를 사 주었다. 곧 Lilian은 운전의 달인이 되었고 결국 자동차 판매원으로 일하게 되었다. 그녀는 다시는 비행을 하지 않았지만, 그렇더라도 길고 흥미진진한 삶을 살았다.' },
        { ko: '그녀는 결혼하고, 캐나다로 이주해서 아이를 낳았다. 결국 그녀는 영국으로 돌아와서 남은 생을 그곳에서 살았다.' }] },

    { type: 'page', sec: ['', '기출 맛보기 풀이'],
      blocks: [
        { expl: [{ ans: '⑤', t: [
          '<b>1</b>　지시문을 보니 글의 내용과 일치하지 않는 것을 고르는 문제이다. 선택지를 ①부터 순서대로 읽으며 본문의 내용과 대조해본다.',
          '<b>2</b>　①번 선택지의 내용은 두 번째 문장에, ②번 선택지의 내용은 세 번째 문장에, ③번 선택지의 내용은 네 번째 문장에, ④번 선택지 내용은 여섯 번째 문장에 나오며, 모두 선택지와 본문의 내용이 일치한다. 각각의 선택지 옆에 ○ 표시를 해둔다.',
          '<b>3</b>　⑤번 선택지의 내용은 마지막 문장에 나오는데, 캐나다가 아니라 영국에서 생의 마지막 기간을 보냈다고 했으므로 일치하지 않는다. 바로 앞 문장에 캐나다가 나오긴 하지만, 그건 캐나다로 이주했다는 내용이다. 본문의 내용과 일치하지 않으므로 선택지 옆에 × 표시를 해둔다.'] }] }],
      side: [{ h: '글의 구조', t: '<b>지시문</b> 일치하지 않는 것 고르기<br><b>1</b> 선택지를 읽고, 순서대로 본문에서 해당 내용을 찾는다.<br><b>2</b> 선택지와 본문의 내용이 일치하면 ○, 아니면 ×를 표시하면서 답을 고른다.' }] },

    /* p.118 유형 PRACTICE */
    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 1, q: 'The Golden Raspberry Awards에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'Winning an Oscar is considered the highest honor in the movie industry. The Golden Raspberry Awards or the “Razzies” celebrate, instead, the worst in moviemaking. It began in 1981 at the house of John Wilson, a Hollywood-based writer. Every year he would hold a dinner party on the night of the Oscars. One year, he decided it would be fun to hold a fake award ceremony and celebrate the year’s movie failures. {mark:In the fourth year}, it moved from Wilson’s house into a school gym and even brought in reporters. The best moment of the Razzies happened in 2005, when actress Halle Berry actually showed up. She accepted her award for Worst Actress for her title role in the terrible movie Catwoman.' }], fn: '*Oscar 오스카상 ((아카데미상 수상자에게 주는 상))', plain: true },
        { opts: ['최악의 영화를 만든 사람들에게 주는 상이다.', '1981년에 Wilson의 집에서 처음 열렸다.', 'Oscar 시상식이 열리는 밤에 시작되었다.', '5년째에 학교 강당으로 시상식 장소를 옮겼다.', '2005년 Halle Berry가 최악의 여배우로 선정됐다.'], answer: 3, col: true }],
      side: [{ words: WORDS.p1 }],
      trans: [
        { en: '[ger:Winning] an Oscar [v:is considered] the highest honor in the movie industry.', ko: '오스카상을 받는 것은 영화 산업에서 최고의 명예로 여겨진다.' },
        { en: 'The Golden Raspberry Awards or the “Razzies” [v:celebrate], instead, / the worst in moviemaking.', ko: '골든 라즈베리상, 즉 ‘래지상’은 그 대신 영화 제작에서 최악인 것을 기념한다.' },
        { en: 'It [v:began] in 1981 at the house of John Wilson, a Hollywood-based writer.', ko: '그것은 1981년 할리우드에서 활동하는 작가 John Wilson의 집에서 시작되었다.' },
        { en: 'Every year / he [v:would hold] a dinner party on the night of the Oscars.', ko: '매년 그는 오스카 시상식 날 밤에 저녁 파티를 열곤 했다.' },
        { en: 'One year, / he [v:decided] / it [v:would be] fun [ti:to hold] a fake award ceremony and [ti:celebrate] the year’s movie failures.', ko: '어느 해, 그는 가짜 시상식을 열어 그해의 실패한 영화들을 기념하면 재미있겠다고 생각했다.' },
        { en: 'In the fourth year, / it [v:moved] from Wilson’s house into a school gym / and even [v:brought in] reporters.', ko: '4년째에 시상식은 Wilson의 집에서 학교 체육관으로 옮겨졌고, 기자들까지 불러들였다.' },
        { en: 'The best moment of the Razzies [v:happened] in 2005, / when actress Halle Berry actually [v:showed up].', ko: '래지상의 최고의 순간은 2005년에 있었는데, 그때 여배우 Halle Berry가 실제로 나타났다.' },
        { en: 'She [v:accepted] her award for Worst Actress / for her title role in the terrible movie Catwoman.', ko: '그녀는 형편없는 영화 「캣우먼」의 주인공 역으로 최악의 여배우상을 받았다.' }] },

    { type: 'page', sec: ['', '1번 해설'],
      blocks: [{ expl: [{ no: 1, ans: '④', t: [
        `${E('In the fourth year, it moved from Wilson’s house into a school gym')}에서 4년째에 학교 체육관으로 장소를 옮겼다고 했으므로 ‘5년째’라고 한 ④가 일치하지 않는다.`,
        '① 영화 제작에서 최악인 것을 기념하는 상이다. ② 1981년 Wilson의 집에서 시작되었다. ③ 오스카 시상식 날 밤에 연 저녁 파티에서 시작되었다. ⑤ 2005년 Halle Berry가 최악의 여배우상을 받았다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 2, q: 'Frida Kahlo에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'Frida Kahlo is one of the most famous painters of Mexico. She actually considered becoming a doctor rather than a painter. However, after she had a tragic accident at age 18, she started painting. Most of her paintings are self-portraits. Kahlo once said, “I paint myself because I am the subject I know best.” She was very proud of being Mexican and was politically active. She used Mexican images in her paintings, such as monkeys and parrots. She married Mexican artist Diego Rivera in 1929. Kahlo and Rivera divorced, but {mark:they remarried the following year}. On July 13, 1954, she died at the age of 47. Newspapers reported that she died from a disease, but the true cause of her death isn’t known for certain.' }], plain: true },
        { opts: ['사고를 당하기 전까지 의사가 되는 것이 꿈이었다.', '자기 자신을 그리는 것을 즐겼다.', '멕시코를 상징하는 원숭이, 앵무새 이미지를 그림에 사용했다.', '멕시코 예술가와 결혼했으나 이혼한 후 독신으로 살았다.', '정확한 죽음의 원인에 대해서는 알 수 없다.'], answer: 3, col: true }],
      side: [{ words: WORDS.p2 }],
      trans: [
        { en: 'Frida Kahlo [v:is] one of the most famous painters of Mexico.', ko: '프리다 칼로는 멕시코에서 가장 유명한 화가 중 한 명이다.' },
        { en: 'She actually [v:considered] [ger:becoming] a doctor rather than a painter.', ko: '사실 그녀는 화가보다는 의사가 되려고 생각했었다.' },
        { en: 'However, / after she [v:had] a tragic accident at age 18, / she [v:started] [ger:painting].', ko: '하지만 18살에 비극적인 사고를 당한 뒤, 그녀는 그림을 그리기 시작했다.' },
        { en: 'Most of her paintings [v:are] self-portraits. / Kahlo once [v:said], / “I [v:paint] myself / because I [v:am] the subject ((I [v:know] best)).”', ko: '그녀의 그림 대부분은 자화상이다. 칼로는 “나는 내가 가장 잘 아는 대상이기 때문에 나 자신을 그린다.”라고 말한 적이 있다.' },
        { en: 'She [v:was] very proud of [ger:being] Mexican / and [v:was] politically active.', ko: '그녀는 멕시코인이라는 것을 매우 자랑스러워했고 정치적으로 활발하게 활동했다.' },
        { en: 'She [v:used] Mexican images in her paintings, / such as monkeys and parrots.', ko: '그녀는 원숭이와 앵무새 같은 멕시코의 이미지를 그림에 사용했다.' },
        { en: 'She [v:married] Mexican artist Diego Rivera in 1929. / Kahlo and Rivera [v:divorced], / but they [v:remarried] the following year.', ko: '그녀는 1929년에 멕시코 예술가 디에고 리베라와 결혼했다. 칼로와 리베라는 이혼했지만, 이듬해에 재혼했다.' },
        { en: 'On July 13, 1954, / she [v:died] at the age of 47.', ko: '1954년 7월 13일, 그녀는 47세의 나이로 세상을 떠났다.' },
        { en: 'Newspapers [v:reported] / that she [v:died] from a disease, / but the true cause of her death [v:isn’t known] for certain.', ko: '신문들은 그녀가 병으로 죽었다고 보도했지만, 진짜 사망 원인은 확실히 알려져 있지 않다.' }] },

    { type: 'page', sec: ['', '2번 해설'],
      blocks: [{ expl: [{ no: 2, ans: '④', t: [
        `칼로와 리베라는 이혼했지만 ${E('they remarried the following year')}(이듬해에 재혼했다)라고 했으므로 ‘이혼한 후 독신으로 살았다’는 ④가 일치하지 않는다.`,
        '① 18살에 사고를 당하기 전에는 의사가 되려고 했다. ② 그림 대부분이 자화상이다. ③ 원숭이와 앵무새 같은 멕시코 이미지를 그림에 썼다. ⑤ 진짜 사망 원인은 확실히 알려져 있지 않다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 3, q: 'Criollo Cocoa Beans에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'Today, cocoa is best known as a popular part of warm, comforting drinks enjoyed worldwide. But not all cocoa is the same. For example, Criollo cocoa beans are one of the oldest types, easily recognized by their special look and taste. When fully ripe, these beans turn a rich red color and have a unique flavor that chocolate makers really appreciate. This type of cocoa plant started growing more than 3,500 years ago, first cultivated by ancient civilizations in Central America. The ancient Aztecs used the fruit as money. While {mark:most cocoa beans today are not Criollo}, this special variety is still important for making high-quality chocolate products.' }], plain: true },
        { opts: ['가장 오래된 코코아 품종 중 하나이다.', '익었을 때 붉고 독특한 맛이 난다.', '중앙아메리카에서 최초로 재배되기 시작했다.', '열매는 고대 아즈텍인들에게 화폐로 사용되었다.', '오늘날 코코아 품종 중 대부분을 차지한다.'], answer: 4, col: true }],
      side: [{ words: WORDS.p3 }],
      trans: [
        { en: 'Today, / cocoa [v:is] best [v:known] as a popular part of warm, comforting drinks (([pt:enjoyed] worldwide)).', ko: '오늘날 코코아는 전 세계에서 즐기는 따뜻하고 위안이 되는 음료의 인기 있는 재료로 가장 잘 알려져 있다.' },
        { en: 'But not all cocoa [v:is] the same.', ko: '하지만 모든 코코아가 똑같은 것은 아니다.' },
        { en: 'For example, / Criollo cocoa beans [v:are] one of the oldest types, / easily [pt:recognized] by their special look and taste.', ko: '예를 들어, 크리오요 코코아 콩은 가장 오래된 품종 중 하나로, 특별한 모양과 맛으로 쉽게 알아볼 수 있다.' },
        { en: 'When fully ripe, / these beans [v:turn] a rich red color / and [v:have] a unique flavor ((that chocolate makers really [v:appreciate])).', ko: '완전히 익으면 이 콩은 짙은 붉은색으로 변하고, 초콜릿 제조업자들이 정말 높이 평가하는 독특한 맛이 난다.' },
        { en: 'This type of cocoa plant [v:started] [ger:growing] more than 3,500 years ago, / first [pt:cultivated] by ancient civilizations in Central America.', ko: '이 품종의 코코아나무는 3,500여 년 전에 자라기 시작했는데, 중앙아메리카의 고대 문명이 처음 재배했다.' },
        { en: 'The ancient Aztecs [v:used] the fruit as money.', ko: '고대 아즈텍인들은 그 열매를 화폐로 사용했다.' },
        { en: 'While most cocoa beans today [v:are not] Criollo, / this special variety [v:is] still important for [ger:making] high-quality chocolate products.', ko: '오늘날 대부분의 코코아 콩은 크리오요가 아니지만, 이 특별한 품종은 여전히 고급 초콜릿 제품을 만드는 데 중요하다.' }] },

    { type: 'page', sec: ['', '3번 해설'],
      blocks: [{ expl: [{ no: 3, ans: '⑤', t: [
        `마지막 문장 ${E('While most cocoa beans today are not Criollo')}에서 오늘날 대부분의 코코아 콩은 크리오요가 아니라고 했으므로 ‘오늘날 코코아 품종 중 대부분을 차지한다’는 ⑤가 일치하지 않는다.`,
        '① 가장 오래된 품종 중 하나이다. ② 완전히 익으면 짙은 붉은색이 되고 독특한 맛이 난다. ③ 중앙아메리카의 고대 문명이 처음 재배했다. ④ 고대 아즈텍인들은 그 열매를 화폐로 썼다.'] }] }] },

    { type: 'page', sec: ['', '유형 PRACTICE'],
      blocks: [
        { qno: 4, q: 'Cal Ripken Jr.에 관한 다음 글의 내용과 일치하지 않는 것은?' },
        { pas: [{ en: 'Cal Ripken Jr. began his 21-year career with the Baltimore Orioles in 1981. Two years later, he won the American League’s Most Valuable Player Award, and he won it again eight years later in 1991. In 1990, he had a record for shortstops of 0.996, committing only three errors. In 1995, he passed Lou Gehrig’s record of 2,130 games played in a row. This unbroken run of games played one after the other didn’t end until 1998, when he played in his 2,632nd game in a row. In 1999, he hit his 400th home run, and had the highest batting average of his career, but his 1999 season ended early due to injury. {mark:On October 6, 2001, Ripken ended his career as a player}, but is still admired for his love of his family, his humble attitude, and his respect for his fans.' }], fn: '*shortstop ((야구)) 유격수　**commit 저지르다, 범하다', plain: true },
        { opts: ['Baltimore Orioles에서 선수 생활을 시작했다.', '아메리칸 리그의 MVP로 두 번 선정되었다.', '1990년에는 실책을 세 번밖에 하지 않았다.', '1998년에 2,632 경기에 연속으로 참가했다.', '1999년에 부상 때문에 은퇴했다.'], answer: 4, col: true }],
      side: [{ words: WORDS.p4 }],
      trans: [
        { en: 'Cal Ripken Jr. [v:began] his 21-year career with the Baltimore Orioles in 1981.', ko: '칼 립켄 주니어는 1981년 볼티모어 오리올스에서 21년의 선수 경력을 시작했다.' },
        { en: 'Two years later, / he [v:won] the American League’s Most Valuable Player Award, / and he [v:won] it again eight years later in 1991.', ko: '2년 뒤 그는 아메리칸 리그 최우수 선수상을 받았고, 8년 뒤인 1991년에 다시 받았다.' },
        { en: 'In 1990, / he [v:had] a record for shortstops of 0.996, / [pt:committing] only three errors.', ko: '1990년에 그는 실책을 세 번밖에 하지 않으며 유격수로서 0.996이라는 기록을 세웠다.' },
        { en: 'In 1995, / he [v:passed] Lou Gehrig’s record of 2,130 games (([pt:played] in a row)).', ko: '1995년에 그는 루 게릭의 2,130경기 연속 출전 기록을 넘어섰다.' },
        { en: 'This unbroken run of games (([pt:played] one after the other)) [v:didn’t end] until 1998, / when he [v:played] in his 2,632nd game in a row.', ko: '이렇게 끊이지 않고 이어진 연속 출전은 1998년이 되어서야 끝났는데, 그때 그는 2,632경기 연속으로 출전했다.' },
        { en: 'In 1999, / he [v:hit] his 400th home run, / and [v:had] the highest batting average of his career, / but his 1999 season [v:ended] early due to injury.', ko: '1999년에 그는 400번째 홈런을 쳤고 선수 경력에서 가장 높은 타율을 기록했지만, 그의 1999년 시즌은 부상 때문에 일찍 끝났다.' },
        { en: 'On October 6, 2001, / Ripken [v:ended] his career as a player, / but [v:is] still [v:admired] for his love of his family, his humble attitude, and his respect for his fans.', ko: '2001년 10월 6일, 립켄은 선수 생활을 마쳤지만, 가족에 대한 사랑, 겸손한 태도, 팬에 대한 존중으로 여전히 존경받고 있다.' }] },

    { type: 'page', sec: ['', '4번 해설'],
      blocks: [{ expl: [{ no: 4, ans: '⑤', t: [
        '1999년에는 부상 때문에 시즌이 일찍 끝났을 뿐이고, 선수 생활을 마친 것은 2001년 10월 6일이다. 따라서 ‘1999년에 부상 때문에 은퇴했다’는 ⑤가 일치하지 않는다.',
        '① 1981년 볼티모어 오리올스에서 시작했다. ② 1983년과 1991년 두 번 MVP를 받았다. ③ 1990년에 실책을 세 번만 했다. ④ 1998년에 2,632경기 연속 출전을 기록했다.'] }] }] }
  ]
};
