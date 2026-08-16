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
      accent: '#71717a',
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
          <span className="inline-flex px-4 py-1.5 rounded-full text-sm font-medium bg-red-600/15 text-red-400 border border-red-600/30 capitalize">
            {role.replace('_', ' ')}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {visibleActions.map((action) => (
          <Link
            key={action.link}
            to={action.link}
            className="group ntg-surface-card p-6 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: `${action.accent}20` }}
            >
              <action.icon className="w-5 h-5" style={{ color: action.accent }} />
            </div>
            <h2 className="text-lg font-semibold text-zinc-50 mb-1">{action.title}</h2>
            <p className="text-zinc-500 text-sm leading-relaxed mb-3">{action.description}</p>
            <span className="text-red-500 text-sm font-medium group-hover:text-red-400 transition-colors">
              Open
            </span>
          </Link>
        ))}
      </div>

      <div className="ntg-surface-card p-6">
        <h2 className="text-xl font-bold text-zinc-50 mb-6">Org snapshot</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-mono text-3xl font-bold text-red-500 mb-1">
              {MVP_DIVISIONS.length}
            </p>
            <p className="text-zinc-500 text-sm">Active divisions</p>
          </div>
          <div>
            <p className="font-mono text-3xl font-bold text-zinc-50 mb-1">SAST</p>
            <p className="text-zinc-500 text-sm">Schedule timezone</p>
          </div>
          <div>
            <p className="font-mono text-3xl font-bold text-zinc-50 mb-1">5 / 3</p>
            <p className="text-zinc-500 text-sm">Val / Apex roster presets</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default Dashboard;
