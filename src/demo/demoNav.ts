import {
  Calendar,
  ClipboardCheck,
  Shield,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface DemoNavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  description: string;
  end?: boolean;
}

export const DEMO_NAV: DemoNavItem[] = [
  {
    path: '/demo',
    label: 'Overview',
    icon: Shield,
    description: 'Ops HQ summary and quick navigation',
    end: true,
  },
  {
    path: '/demo/schedule',
    label: 'Schedule',
    icon: Calendar,
    description: 'Month calendar with event detail and filters',
  },
  {
    path: '/demo/rosters',
    label: 'Rosters',
    icon: Users,
    description: 'Division teams, roles, and captain markers',
  },
  {
    path: '/demo/attendance',
    label: 'Attendance',
    icon: ClipboardCheck,
    description: 'Ledger, status filters, and event breakdown',
  },
  {
    path: '/demo/vetting',
    label: 'Vetting',
    icon: UserCheck,
    description: 'Applicant queue with approve and reject preview',
  },
];

export const DEMO_SUB_NAV = DEMO_NAV.filter((item) => item.path !== '/demo');
