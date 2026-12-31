// Shared mutable store for the Trip Interview wizard (steps 1-3): trip
// basics, travel style ("Traveller DNA"), and special considerations. Each
// wizard screen reads/writes this directly via updateIntake and navigates
// forward — there is no backend yet, so nothing here is persisted.

export type Companion = '부부/연인' | '친구' | '동료' | '가족';
export type TripLeg = { from: string; to: string; date: string; ampm: 'AM' | 'PM' };

export const TRAVEL_STYLES = [
  '액티비티', '관광', '명소 방문', '맛집 투어', '순례', '트래킹', '휴양', '출장', '견학',
] as const;

export const DIETARY_OPTIONS = ['비건', '베지테리안', '해산물 기피', '특정 알레르기'] as const;

export const MOBILITY_OPTIONS = [
  '오래 걷기 불편', '아이 동반', '노년 부모 동반', '반려동물 동반',
  '장거리 버스 이동 불편', '시력이 좋지 않음', '청력이 좋지 않음', '시각장애인 동반',
] as const;

export type Intake = {
  travelers: number;
  rooms: number;
  companion: Companion;
  outbound: TripLeg;
  inbound: TripLeg;
  styles: string[];
  dietary: string[];
  mobility: string[];
  notes: string;
  chosenItineraryId: number;
};

export const intake: Intake = {
  travelers: 2,
  rooms: 1,
  companion: '부부/연인',
  outbound: { from: '인천', to: '이스탄불', date: '2026-10-05', ampm: 'AM' },
  inbound: { from: '이스탄불', to: '인천', date: '2026-10-14', ampm: 'PM' },
  styles: [],
  dietary: [],
  mobility: [],
  notes: '',
  chosenItineraryId: 0,
};

export function updateIntake(patch: Partial<Intake>) {
  Object.assign(intake, patch);
}

type Traits = { culture: number; food: number; nature: number; adventure: number; relaxation: number };

// TODO: a real AI planner derives this from the full interview; here it's a
// fixed style -> trait weighting just so the DNA screen reflects what was
// actually picked in step 2.
const STYLE_TRAITS: Record<string, Partial<Traits>> = {
  '액티비티': { adventure: 2, nature: 1 },
  '관광': { culture: 2 },
  '명소 방문': { culture: 2 },
  '맛집 투어': { food: 2 },
  '순례': { culture: 1, relaxation: 1 },
  '트래킹': { nature: 2, adventure: 1 },
  '휴양': { relaxation: 2 },
  '출장': { culture: 1 },
  '견학': { culture: 2 },
};

export function deriveDna(styles: string[]): Traits {
  const totals: Traits = { culture: 0, food: 0, nature: 0, adventure: 0, relaxation: 0 };
  styles.forEach((s) => {
    const w = STYLE_TRAITS[s];
    if (!w) return;
    (Object.keys(w) as (keyof Traits)[]).forEach((k) => {
      totals[k] += w[k] ?? 0;
    });
  });
  const max = Math.max(1, ...Object.values(totals));
  const scores = {} as Traits;
  (Object.keys(totals) as (keyof Traits)[]).forEach((k) => {
    scores[k] = totals[k] > 0 ? Math.round((totals[k] / max) * 80) + 20 : 15;
  });
  return scores;
}
