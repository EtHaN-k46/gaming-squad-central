import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useUserRole } from '@/hooks/useUserRole';
import { Navigate } from 'react-router-dom';
import { Users, Calendar, Trophy, Settings, ClipboardCheck } from 'lucide-react';
import LoadingScreen from '@/components/layout/LoadingScreen';
import PageShell from '@/components/layout/PageShell';
import { MVP_DIVISIONS } from '@/lib/divisions';

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const { role, loading: roleLoading } = useUserRole();

  if (authLoading || roleLoading) {
    return <LoadingScreen label="Loading dashboard..." />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const displayName = user.email?.split('@')[0] ?? 'Player';

  const quickActions = [
    {
      title: 'Calendar',
      description: 'Practice schedules and events in SAST',
      icon: Calendar,
      link: '/calendar',
      accent: '#DC2626',
    },
    {
      title: 'Attendance',
      description: 'Check in and track event presence',
      icon: ClipboardCheck,
      link: '/attendance',
      accent: '#DC2626',
    },
    {
      title: 'Rosters',
      description: 'Division teams and player assignments',
      icon: Users,
      link: '/players',
      accent: '#F97316',
      adminOnly: true,
    },
    {
      title: 'Divisions',
      description: 'Valorant and Apex overview',
      icon: Trophy,
      link: '/games',
      accent: '#F97316',
    },
    {
      title: 'Profile',
      description: 'Account and vetting status',
      icon: Settings,
      link: '/profile',
      accent: '#52525B',
    },
  ];

  const visibleActions = quickActions.filter(
    (action) => !action.adminOnly || role === 'admin' || role === 'division_head'
  );

  return (
    <PageShell
      title={`Welcome back, ${displayName}`}
      description="Your ops command center for schedules, attendance, and rosters."
    >
      {role && role !== 'user' && (
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-line bg-brand-bedrock/80">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-ember shrink-0" aria-hidden />
            <span className="brand-signal text-[11px] text-brand-loam capitalize">
              {role.replace('_', ' ')}
            </span>
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {visibleActions.map((action) => (
          <Link
            key={action.link}
            to={action.link}
            className="group ntg-surface-card p-6 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: `${action.accent}20` }}
            >
              <action.icon className="w-5 h-5" style={{ color: action.accent }} />
            </div>
            <h2 className="text-lg font-semibold text-brand-ash mb-1">{action.title}</h2>
            <p className="text-brand-dust text-sm leading-relaxed mb-3">{action.description}</p>
            <span className="brand-signal text-brand-ember group-hover:text-brand-taproot transition-colors">
              Open →
            </span>
          </Link>
        ))}
      </div>

      <div className="ntg-surface-card p-6">
        <h2 className="brand-display text-xl font-bold text-brand-ash mb-6">Org snapshot</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="brand-signal text-3xl font-bold text-brand-ash mb-1">
              {MVP_DIVISIONS.length}
            </p>
            <p className="text-brand-dust text-sm">Active divisions</p>
          </div>
          <div>
            <p className="brand-signal text-3xl font-bold text-brand-ash mb-1">SAST</p>
            <p className="text-brand-dust text-sm">Schedule timezone</p>
          </div>
          <div>
            <p className="brand-signal text-3xl font-bold text-brand-ash mb-1">5 / 3</p>
            <p className="text-brand-dust text-sm">Val / Apex roster presets</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default Dashboard;
