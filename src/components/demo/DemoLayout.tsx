import { Link, NavLink, Outlet } from 'react-router-dom';
import { DEMO_NAV } from '@/demo/demoNav';

const DemoLayout = () => (
  <div className="min-h-screen bg-brand-soil text-brand-ash">
    <div className="sticky top-16 z-40 border-b border-brand-line bg-brand-bedrock/90 backdrop-blur-md">
      <div className="container mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2 max-w-7xl">
        <p className="brand-signal text-brand-loam text-[11px]">
          DEMO MODE · MOCK DATA ONLY · NO LOGIN REQUIRED
        </p>
        <Link
          to="/"
          className="brand-signal text-brand-dust hover:text-brand-ash transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 rounded"
        >
          Back to live site
        </Link>
      </div>
    </div>

    <div className="sticky top-[calc(4rem+2.5rem)] z-30 border-b border-brand-line bg-brand-soil/90 backdrop-blur-md">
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
                `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
                  isActive
                    ? 'bg-brand-ember text-brand-ash'
                    : 'text-brand-loam hover:text-brand-ash hover:bg-brand-bedrock'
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
