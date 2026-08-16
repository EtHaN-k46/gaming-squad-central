import { Link, NavLink, Outlet } from 'react-router-dom';
import { DEMO_NAV } from '@/demo/demoNav';

const DemoLayout = () => (
  <div className="min-h-screen bg-zinc-950 text-zinc-50">
    <div className="sticky top-16 z-40 border-b border-amber-500/20 bg-amber-950/40 backdrop-blur-md">
      <div className="container mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2 max-w-7xl">
        <p className="text-amber-200/90 text-sm font-medium">
          Demo mode: mock data only. No login or Supabase required.
        </p>
        <Link
          to="/"
          className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 rounded"
        >
          Back to live site
        </Link>
      </div>
    </div>

    <div className="sticky top-[calc(4rem+2.5rem)] z-30 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md">
      <div className="container mx-auto px-4 max-w-7xl">
        <nav
          className="flex gap-1 overflow-x-auto py-2 scrollbar-none"
          aria-label="Demo sections"
        >
          {DEMO_NAV.map(({ path, label, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
                  isActive
                    ? 'bg-red-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-50 hover:bg-zinc-900'
                }`
              }
            >
              <Icon className="w-4 h-4" aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>

    <div className="container mx-auto px-4 py-10 md:py-14 max-w-7xl">
      <Outlet />
    </div>
  </div>
);

export default DemoLayout;
