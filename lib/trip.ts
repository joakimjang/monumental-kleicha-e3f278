// Mock data for one trip, ported from the "40대 부부" persona in the web
// prototype (https://claude.ai/artifact/RqnuFrhkofLfTLTHGzQxqz). This stands
// in for the real AI planning + TravelShop booking backend, which this app
// has none of yet. Replace with real API calls screen by screen.

export type ScheduleItem = {
  time: string;
  title: string;
  type: 'meal' | 'activity' | 'transfer' | 'free';
  detail: string;
  deep?: {
    mustDo?: string;
    bestDish?: string;
    fullyEnjoy?: string;
    history?: string;
    photoSpot?: string;
  };
};

export type Product = {
  category: '항공' | '현지 이동' | '호텔' | '투어/액티비티' | '입장권';
  icon: string;
  name: string;
  detail: string;
  price: number;
  selected: boolean;
};

export const trip = {
  destination: '튀르키예',
  nights: { istanbul1: 3, cappadocia: 3, antalya: 2, istanbul2: 1 },
  matchScore: 94,
  why: '역사와 음식을 좋아하시고 느긋한 여행을 원하셔서, 문화·미식 중심으로 짜고 격한 활동은 뺐어요.',
  itineraryOptions: [
    { id: 0, title: '추천 일정 1 · 균형형', blurb: 'Istanbul 3박 · Cappadocia 3박 · Antalya 2박 · Istanbul 1박. 문화와 휴식을 고루 섞었어요.', price: 1_840_000 },
    { id: 1, title: '추천 일정 2 · 휴양 강화형', blurb: 'Istanbul 2박 · Cappadocia 3박 · Antalya 4박. 리조트에서 쉬는 시간을 늘렸어요.', price: 1_960_000 },
    { id: 2, title: '추천 일정 3 · 문화 집중형', blurb: 'Istanbul 5박 · Cappadocia 3박 · Antalya 1박. 역사 유적과 박물관 위주로 짰어요.', price: 1_760_000 },
  ],
  dna: { culture: 90, food: 92, nature: 55, adventure: 30, relaxation: 85 },
  dnaMatch: [
    { icon: '📜', trait: '문화', score: 90, text: '이스탄불에 3박을 배치해 톱카프 궁전, 아야소피아, 그랜드 바자르 같은 역사 콘텐츠를 충분히 즐기실 수 있게 했어요.' },
    { icon: '🍽', trait: '음식', score: 92, text: '카파도키아에서 현지 가정식 체험을, 이스탄불에서는 로컬 미식 투어를 포함했어요.' },
    { icon: '🛋', trait: '휴식', score: 85, text: '안탈리아에 2박을 배치해 리조트에서 온전히 쉬는 날을 확보했어요.' },
  ],
  todayLoc: 'Cappadocia · 5일차',
  today: [
    { time: '09:00', title: '호텔 조식', type: 'meal', detail: '호텔 테라스에서 괴레메 계곡 전망과 함께 튀르키예식 조식 뷔페를 즐기실 수 있어요.' },
    {
      time: '10:30', title: '괴레메 야외박물관 도보 투어', type: 'activity',
      detail: '동굴 교회와 프레스코 벽화를 둘러보는 1.5시간 도보 투어예요. 한국어 오디오 가이드가 제공됩니다.',
      deep: {
        mustDo: '5번 교회(암흑교회)는 별도 입장권이 필요하지만 보존 상태가 가장 좋은 프레스코화가 있어 꼭 들어가 보세요.',
        bestDish: '박물관 입구 노점의 아이란(짠맛 요거트 음료)이 더위를 식히기 좋아요.',
        history: '10~12세기 비잔틴 수도사들이 응회암을 파서 만든 수도원 단지예요.',
        photoSpot: '박물관 입구에서 계곡 전체가 내려다보이는 오르막길 중턱이 가장 유명한 촬영 포인트예요.',
      },
    },
    { time: '13:30', title: '현지 가정식 점심', type: 'meal', detail: '현지 가정에서 직접 만든 만티와 괴즐레메를 맛보는 체험형 식사예요.' },
    { time: '15:30', title: '자유 시간 · 호텔 휴식', type: 'free', detail: '오늘 유일하게 비워둔 시간이에요.' },
    { time: '19:00', title: '동굴 레스토랑 저녁', type: 'meal', detail: '동굴을 개조한 레스토랑에서 즐기는 현지식 코스 디너예요.' },
  ] as ScheduleItem[],
  morning: {
    greeting: '좋은 아침이에요! 오늘은 카파도키아에서의 다섯째 날이에요.',
    weather: { icon: '🌤', temp: '21°C', desc: '맑음 · 낮과 밤 기온차 큼 · 건조' },
    walk: '오늘 도보 이동은 약 2.5km, 계단 구간이 있어요.',
    tips: [
      { icon: '👟', text: '야외박물관 투어에 계단이 많아요. 편한 운동화를 신어주세요.' },
      { icon: '🧥', text: '낮과 밤 기온차가 커요. 가벼운 겉옷 하나 챙기세요.' },
    ],
  },
  products: [
    { category: '항공', icon: '✈️', name: '인천 ⇄ 이스탄불 왕복', detail: '터키항공 직항 · 수하물 23kg×2 포함', price: 1_280_000, selected: true },
    { category: '현지 이동', icon: '🚐', name: '카파도키아 → 안탈리아 전용 차량', detail: '4시간 30분 · 중간 휴게소 경유', price: 62_000, selected: true },
    { category: '호텔', icon: '🏨', name: '카파도키아 케이브 호텔', detail: '3박 · 테라스 조식 · 계곡 전망', price: 276_000, selected: true },
    { category: '투어/액티비티', icon: '🎈', name: '카파도키아 열기구 투어', detail: '새벽 비행 · 스파클링 와인 세리머니 포함', price: 145_000, selected: true },
    { category: '입장권', icon: '🎟', name: '괴레메 야외박물관 입장권 + 한국어 가이드', detail: '1.5시간 도보 투어', price: 38_000, selected: true },
  ] as Product[],
  checklist: [
    { icon: '🛂', text: '여권 유효기간 6개월 이상 확인' },
    { icon: '🔌', text: '220V 지원 멀티 어댑터 (유럽형 C/F 타입)' },
    { icon: '👟', text: '계단·비포장길이 많아 편한 운동화' },
  ],
  docent: {
    routeName: '괴레메 야외박물관 → 현지 가정식 레스토랑 이동 중',
    spots: [
      { icon: '🏛', name: '우치히사르 성채', teaser: '왼쪽으로 응회암 바위산 위의 자연 요새가 보여요.', detail: '우치히사르는 카파도키아에서 가장 높은 지점으로, 비잔틴 시대에는 방어 요새로 쓰였어요.', tip: '차창 왼쪽으로 사진을 찍으면 바위산 전체가 한 프레임에 들어와요.' },
      { icon: '🍯', name: '로컬 꿀·건과일 상점', teaser: '오른쪽에 카파도키아 특산 건과일을 파는 작은 상점이 지나가요.', detail: '카파도키아는 건조한 기후 덕분에 살구와 호두가 유명해요.', tip: '잠깐 들르고 싶으면 기사님께 미리 말씀하시면 5분 정도 정차해 주실 수 있어요.' },
    ],
  },
  show: { dish: '만티 (Mantı)', explanation: '요거트 소스를 곁들인 튀르키예식 작은 만두입니다.', phraseKo: '맵지 않게 해주실 수 있나요?', phraseTr: 'Acısız yapabilir misiniz?' },
  ask: { heard: '저 사람이 뭐라고 했어?', overheard: '셔틀버스가 저녁 7시에 로비 앞에서 출발한다고 안내하고 있어요.', phraseKo: '7시 셔틀은 어디서 타나요?', phraseTr: 'Saat 7 servisi nereden kalkıyor?' },
  sos: {
    types: ['갑자기 아파요', '다쳤어요', '약이 필요해요'],
    ko: '배우자가 갑자기 몸이 좋지 않습니다. 가까운 병원으로 이동을 도와주세요.',
    tr: 'Eşim aniden kendini kötü hissetti. En yakın hastaneye gitmemize yardım eder misiniz?',
    contacts: [
      { icon: '👨‍👩‍👧', label: '배우자 긴급연락망', sub: '현재 위치·상황 요약 문자 전송' },
      { icon: '🧳', label: '여행사 고객센터', sub: 'My Trip Docent 파트너 · 전체 일정 담당자 연결' },
      { icon: '🛡', label: '여행자보험 24시간 센터', sub: '의료비 접수 · 병원 안내' },
    ],
  },
  embassy: {
    name: '주튀르키예 대한민국 대사관 · 영사콜센터',
    local: '+90-312-000-0000 (프로토타입 예시 번호)',
    hotline: '영사콜센터 +82-2-3210-0404 (해외에서 무료 연결, 실제 서비스 번호)',
  },
};

export function won(n: number) {
  return '₩' + n.toLocaleString('ko-KR');
}
