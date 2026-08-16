export type MvpDivisionSlug = 'valorant' | 'apex-legends';

export interface MvpDivision {
  slug: MvpDivisionSlug;
  name: string;
  path: string;
  code: string;
  format: string;
  colorHex: string;
  tailwindColorClass: string;
  defaultRosterSize: number;
  image: string;
  description: string;
}

/** MVP-active divisions only (DEC-007). */
export const MVP_DIVISIONS: readonly MvpDivision[] = [
  {
    slug: 'valorant',
    name: 'Valorant',
    path: '/valorant',
    code: 'NTA—VAL',
    format: 'Tactical 5-stack · founding roster',
    colorHex: '#DC2626',
    tailwindColorClass: 'bg-red-600',
    defaultRosterSize: 5,
    image: '/lovable-uploads/b12a3836-2b91-4fc0-8005-d8887098ab08.png',
    description:
      'Precision gunplay meets unique agent abilities. Tactical 5-stack discipline for coordinated team play.',
  },
  {
    slug: 'apex-legends',
    name: 'Apex Legends',
    path: '/apex-legends',
    code: 'NTA—APX',
    format: '3-squad rotation · battle royale',
    colorHex: '#F97316',
    tailwindColorClass: 'bg-orange-500',
    defaultRosterSize: 3,
    image: '/lovable-uploads/fb650a8f-2343-42cf-9d23-e8eb1e20780f.png',
    description:
      'Battle royale at its finest. Three-squad rotation with strategic gameplay and coordinated team play.',
  },
] as const;

export const MVP_DIVISION_NAMES = MVP_DIVISIONS.map((d) => d.name);

export const MVP_DIVISION_BY_NAME = Object.fromEntries(
  MVP_DIVISIONS.map((d) => [d.name, d])
) as Record<string, MvpDivision>;

export const MVP_DIVISION_BY_SLUG = Object.fromEntries(
  MVP_DIVISIONS.map((d) => [d.slug, d])
) as Record<MvpDivisionSlug, MvpDivision>;

/** Routes for divisions removed from MVP nav — still resolve to Coming Soon. */
export const DEPRECATED_DIVISION_ROUTES = [
  { name: 'Call of Duty', path: '/call-of-duty' },
  { name: 'Call of Duty Mobile', path: '/call-of-duty-mobile' },
  { name: 'Siege X', path: '/siege-x' },
] as const;

export const ORG_TIMEZONE = 'Africa/Johannesburg';
