import { MVP_DIVISIONS } from '@/lib/divisions';

export type AttendanceStatus = 'present' | 'late' | 'mia' | 'not_showing';
export type VettingStatus = 'pending' | 'approved' | 'rejected';

export interface DemoEvent {
  id: string;
  title: string;
  division: string;
  event_date: string;
  event_time: string;
  type: 'practice' | 'scrim' | 'tournament';
  description?: string;
  location?: string;
}

export interface DemoPlayer {
  id: string;
  username: string;
  role: string;
  isCaptain: boolean;
  discord?: string;
}

export interface DemoTeam {
  name: string;
  division: string;
  colorHex: string;
  players: DemoPlayer[];
}

export interface DemoAttendanceRow {
  id: string;
  eventTitle: string;
  division: string;
  eventDate: string;
  player: string;
  status: AttendanceStatus;
  excuse?: string;
}

export interface DemoVettingApplicant {
  id: string;
  username: string;
  divisionInterest: string;
  appliedAt: string;
  status: VettingStatus;
  note?: string;
}

export const DEMO_ORG_STATS = {
  upcomingEvents: 8,
  rosteredPlayers: 14,
  attendanceRate: 87,
  divisionsActive: MVP_DIVISIONS.length,
};

export const DEMO_EVENTS: DemoEvent[] = [
  {
    id: 'ev-1',
    title: 'Valorant team practice',
    division: 'Valorant',
    event_date: '2026-08-18',
    event_time: '19:00',
    type: 'practice',
    description: 'Ranked-style sets on main roster. VOD review after scrims.',
    location: 'Discord voice + custom lobby',
  },
  {
    id: 'ev-2',
    title: 'Apex ranked scrims',
    division: 'Apex Legends',
    event_date: '2026-08-19',
    event_time: '20:30',
    type: 'scrim',
    description: 'Trios block against external org. IGL call review at end.',
    location: 'Apex custom lobby',
  },
  {
    id: 'ev-3',
    title: 'Valorant VOD review',
    division: 'Valorant',
    event_date: '2026-08-20',
    event_time: '18:00',
    type: 'practice',
    description: 'DH-led review of last scrim. All rostered Val players required.',
    location: 'Discord stream',
  },
  {
    id: 'ev-4',
    title: 'Apex tournament prep',
    division: 'Apex Legends',
    event_date: '2026-08-22',
    event_time: '19:00',
    type: 'tournament',
    description: 'Final playbook run before weekend qualifier.',
    location: 'Team server',
  },
  {
    id: 'ev-5',
    title: 'Valorant scrim block',
    division: 'Valorant',
    event_date: '2026-08-24',
    event_time: '19:30',
    type: 'scrim',
    description: 'Two-map set vs invited team. Check-in opens T-5.',
    location: 'Valorant custom',
  },
  {
    id: 'ev-6',
    title: 'Apex team practice',
    division: 'Apex Legends',
    event_date: '2026-08-25',
    event_time: '20:00',
    type: 'practice',
    description: 'Rotation drills and endgame scenarios.',
    location: 'Discord voice',
  },
  {
    id: 'ev-7',
    title: 'Valorant aim routine',
    division: 'Valorant',
    event_date: '2026-08-16',
    event_time: '18:30',
    type: 'practice',
    description: 'Optional warmup session before weekly scrims.',
    location: 'Aim Lab + Discord',
  },
  {
    id: 'ev-8',
    title: 'Apex legend swap lab',
    division: 'Apex Legends',
    event_date: '2026-08-17',
    event_time: '19:00',
    type: 'practice',
    description: 'Testing comp swaps for upcoming meta patch.',
    location: 'Custom lobby',
  },
  {
    id: 'ev-9',
    title: 'Valorant team practice',
    division: 'Valorant',
    event_date: '2026-08-11',
    event_time: '19:00',
    type: 'practice',
    description: 'Standard Monday block. Attendance seeded for all rostered players.',
    location: 'Discord voice',
  },
  {
    id: 'ev-10',
    title: 'Apex ranked scrims',
    division: 'Apex Legends',
    event_date: '2026-08-12',
    event_time: '20:30',
    type: 'scrim',
    description: 'External trios. Late marks allowed until T-10 for players.',
    location: 'Apex custom',
  },
];

export const DEMO_TEAMS: DemoTeam[] = [
  {
    name: 'NTG Val Alpha',
    division: 'Valorant',
    colorHex: '#DC2626',
    players: [
      { id: 'p1', username: 'SiphoVault', role: 'Duelist', isCaptain: true, discord: 'sipho_v' },
      { id: 'p2', username: 'LeratoSmoke', role: 'Controller', isCaptain: false },
      { id: 'p3', username: 'ThaboFlash', role: 'Initiator', isCaptain: false },
      { id: 'p4', username: 'NomsaAnchor', role: 'Sentinel', isCaptain: false },
      { id: 'p5', username: 'KagisoFlex', role: 'Flex', isCaptain: false },
    ],
  },
  {
    name: 'NTG Val Bravo',
    division: 'Valorant',
    colorHex: '#DC2626',
    players: [
      { id: 'p6', username: 'ZaneRush', role: 'Duelist', isCaptain: true },
      { id: 'p7', username: 'AmahleWard', role: 'Sentinel', isCaptain: false },
      { id: 'p8', username: 'NeoPulse', role: 'Initiator', isCaptain: false },
      { id: 'p9', username: 'TshepoCover', role: 'Controller', isCaptain: false },
      { id: 'p10', username: 'LindiweAim', role: 'Flex', isCaptain: false },
    ],
  },
  {
    name: 'NTG Apex Core',
    division: 'Apex Legends',
    colorHex: '#F97316',
    players: [
      { id: 'p11', username: 'MandlaFrag', role: 'Fragger', isCaptain: true },
      { id: 'p12', username: 'ZinhleSupport', role: 'Support', isCaptain: false },
      { id: 'p13', username: 'JabuRotate', role: 'IGL', isCaptain: false },
    ],
  },
  {
    name: 'NTG Apex Strike',
    division: 'Apex Legends',
    colorHex: '#F97316',
    players: [
      { id: 'p14', username: 'AyandaEntry', role: 'Entry', isCaptain: true },
      { id: 'p15', username: 'PalesaScan', role: 'Flex', isCaptain: false },
      { id: 'p16', username: 'SelloClutch', role: 'Closer', isCaptain: false },
    ],
  },
];

export const DEMO_ATTENDANCE: DemoAttendanceRow[] = [
  {
    id: 'a1',
    eventTitle: 'Valorant team practice',
    division: 'Valorant',
    eventDate: '2026-08-11',
    player: 'SiphoVault',
    status: 'present',
  },
  {
    id: 'a2',
    eventTitle: 'Valorant team practice',
    division: 'Valorant',
    eventDate: '2026-08-11',
    player: 'LeratoSmoke',
    status: 'late',
  },
  {
    id: 'a3',
    eventTitle: 'Valorant team practice',
    division: 'Valorant',
    eventDate: '2026-08-11',
    player: 'ThaboFlash',
    status: 'present',
  },
  {
    id: 'a4',
    eventTitle: 'Valorant team practice',
    division: 'Valorant',
    eventDate: '2026-08-11',
    player: 'KagisoFlex',
    status: 'mia',
  },
  {
    id: 'a5',
    eventTitle: 'Apex ranked scrims',
    division: 'Apex Legends',
    eventDate: '2026-08-12',
    player: 'MandlaFrag',
    status: 'present',
  },
  {
    id: 'a6',
    eventTitle: 'Apex ranked scrims',
    division: 'Apex Legends',
    eventDate: '2026-08-12',
    player: 'ZinhleSupport',
    status: 'present',
  },
  {
    id: 'a7',
    eventTitle: 'Apex ranked scrims',
    division: 'Apex Legends',
    eventDate: '2026-08-12',
    player: 'JabuRotate',
    status: 'not_showing',
    excuse: 'Work travel, notified DH',
  },
  {
    id: 'a8',
    eventTitle: 'Valorant scrim block',
    division: 'Valorant',
    eventDate: '2026-08-14',
    player: 'NomsaAnchor',
    status: 'present',
  },
];

export const DEMO_VETTING_QUEUE: DemoVettingApplicant[] = [
  {
    id: 'v1',
    username: 'KeletsoApex',
    divisionInterest: 'Apex Legends',
    appliedAt: '2026-08-14',
    status: 'pending',
    note: 'Former ranked Pred player, Cape Town',
  },
  {
    id: 'v2',
    username: 'RethabileVal',
    divisionInterest: 'Valorant',
    appliedAt: '2026-08-13',
    status: 'pending',
    note: 'Immortal 2, looking for structured team',
  },
  {
    id: 'v3',
    username: 'AndileNova',
    divisionInterest: 'Valorant',
    appliedAt: '2026-08-10',
    status: 'approved',
  },
  {
    id: 'v4',
    username: 'BusiQuick',
    divisionInterest: 'Apex Legends',
    appliedAt: '2026-08-09',
    status: 'rejected',
    note: 'Schedule conflict with practice windows',
  },
];

export const ATTENDANCE_STATUS_LABEL: Record<AttendanceStatus, string> = {
  present: 'Present',
  late: 'Present (late)',
  mia: 'MIA',
  not_showing: 'Not showing',
};

export const ATTENDANCE_STATUS_CLASS: Record<AttendanceStatus, string> = {
  present: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  late: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  mia: 'bg-red-500/15 text-red-400 border-red-500/30',
  not_showing: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
};

export const EVENT_TYPE_LABEL: Record<DemoEvent['type'], string> = {
  practice: 'Practice',
  scrim: 'Scrim',
  tournament: 'Tournament',
};
