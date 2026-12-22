import type { StudentClubLeaderItem } from './site-settings';

export type LeaderTier = 1 | 2 | 3 | 4;

export interface LeaderTierGroup {
  tier: LeaderTier;
  labelTh: string;
  labelEn: string;
  leaders: StudentClubLeaderItem[];
}

export const LEADER_TIER_META: Record<
  LeaderTier,
  { labelTh: string; labelEn: string }
> = {
  1: {
    labelTh: 'ระดับที่ 1 • นายกสโมสรนักศึกษา',
    labelEn: 'President',
  },
  2: {
    labelTh: 'ระดับที่ 2 • รองนายก / อุปนายกสโมสรนักศึกษา',
    labelEn: 'Vice Presidents',
  },
  3: {
    labelTh: 'ระดับที่ 3 • คณะกรรมการบริหารกลางและอำนวยการ',
    labelEn: 'Executive Secretariat & Treasury',
  },
  4: {
    labelTh: 'ระดับที่ 4 • หัวหน้าฝ่ายและคณะกรรมการฝ่ายปฏิบัติการ',
    labelEn: 'Department Directors & Committee',
  },
};

/**
 * Resolve a student club leader's hierarchy tier (1 = President, 2 = Vice President,
 * 3 = Central Executive/Secretariat/Treasury, 4 = Department Head / Committee).
 */
export function resolveLeaderTier(leader: StudentClubLeaderItem): LeaderTier {
  if (
    leader.tier === 1 ||
    leader.tier === 2 ||
    leader.tier === 3 ||
    leader.tier === 4
  ) {
    return leader.tier;
  }

  const pos = (leader.position || '').trim();
  if (!pos) return 4;

  if (pos.includes('รองนายก') || pos.includes('อุปนายก')) {
    return 2;
  }
  if (pos.includes('นายก')) {
    return 1;
  }
  if (
    pos.includes('เลขานุการ') ||
    pos.includes('เหรัญญิก') ||
    pos.includes('นายทะเบียน') ||
    pos.includes('ปฏิคม') ||
    pos.includes('ประชาสัมพันธ์')
  ) {
    return 3;
  }
  return 4;
}

export function sortLeaders(
  leaders: StudentClubLeaderItem[],
): StudentClubLeaderItem[] {
  return [...leaders].sort((a, b) => {
    const tierDiff = resolveLeaderTier(a) - resolveLeaderTier(b);
    if (tierDiff !== 0) return tierDiff;
    return (a.order ?? 999) - (b.order ?? 999);
  });
}

export function groupLeadersByTier(
  leaders: StudentClubLeaderItem[],
): LeaderTierGroup[] {
  const sorted = sortLeaders(leaders);
  const buckets: Record<LeaderTier, StudentClubLeaderItem[]> = {
    1: [],
    2: [],
    3: [],
    4: [],
  };

  for (const leader of sorted) {
    buckets[resolveLeaderTier(leader)].push(leader);
  }

  return ([1, 2, 3, 4] as LeaderTier[])
    .filter((tier) => buckets[tier].length > 0)
    .map((tier) => ({
      tier,
      ...LEADER_TIER_META[tier],
      leaders: buckets[tier],
    }));
}

/**
 * Returns only President (tier 1) and Vice Presidents (tier 2) for the main page.
 */
export function getTopExecutiveLeaders(
  leaders: StudentClubLeaderItem[],
): { presidents: StudentClubLeaderItem[]; vicePresidents: StudentClubLeaderItem[] } {
  const sorted = sortLeaders(leaders);
  const presidents = sorted.filter((l) => resolveLeaderTier(l) === 1);
  const vicePresidents = sorted.filter((l) => resolveLeaderTier(l) === 2);
  return { presidents, vicePresidents };
}
