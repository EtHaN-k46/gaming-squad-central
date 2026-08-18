import { Link } from 'react-router-dom';
import { MVP_DIVISIONS } from '@/lib/divisions';
import SeasonSwitcher from '@/components/SeasonSwitcher';

const LOGO = '/lovable-uploads/a1fca067-d591-4c53-9625-1589f2126a59.png';
const DISCORD_URL = 'https://discord.gg/p38PeNGh';

const Footer = () => {
  return (
    <footer className="border-t border-brand-line bg-brand-bedrock">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-3">
              <img src={LOGO} alt="Nitara Gaming" className="w-8 h-8 object-contain" />
              <span className="flex items-center gap-2 font-display font-bold text-lg tracking-wide uppercase text-brand-ash">
                <span className="w-[2px] h-5 bg-brand-ember shrink-0" aria-hidden="true" />
                NITARA
              </span>
            </Link>
            <p className="font-mono text-xs tracking-wide text-brand-dust uppercase">
              ONE ROOT SYSTEM. MANY BRANCHES.
            </p>
            <p className="brand-signal mt-4">
              OPS TIMEZONE — SAST (UTC+2)
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-brand-ash uppercase tracking-wide text-sm mb-4">
              Navigate
            </h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-brand-loam hover:text-brand-ash text-sm transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-brand-loam hover:text-brand-ash text-sm transition-colors">
                About
              </Link>
              <Link to="/games" className="text-brand-loam hover:text-brand-ash text-sm transition-colors">
                Games
              </Link>
              {MVP_DIVISIONS.map((division) => (
                <Link
                  key={division.slug}
                  to={division.path}
                  className="text-brand-loam hover:text-brand-ash text-sm transition-colors"
                >
                  {division.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-display font-semibold text-brand-ash uppercase tracking-wide text-sm mb-4">
              Community
            </h3>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-loam hover:text-brand-ash text-sm transition-colors"
            >
              Join our Discord
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-brand-line flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="brand-signal">
            &copy; {new Date().getFullYear()} Nitara Gaming. All rights reserved.
          </p>
          <SeasonSwitcher />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
