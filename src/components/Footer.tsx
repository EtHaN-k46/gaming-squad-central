import { Link } from 'react-router-dom';
import { MVP_DIVISIONS } from '@/lib/divisions';

const LOGO = '/lovable-uploads/a1fca067-d591-4c53-9625-1589f2126a59.png';
const DISCORD_URL = 'https://discord.gg/p38PeNGh';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <img src={LOGO} alt="Nitara Gaming" className="w-8 h-8 object-contain" />
              <span className="text-zinc-50 font-bold text-lg">Nitara Gaming</span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Schedules run in SAST (Africa/Johannesburg).
            </p>
          </div>

          <div>
            <h3 className="text-zinc-50 font-semibold mb-4">Navigate</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-zinc-400 hover:text-zinc-50 text-sm transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-zinc-400 hover:text-zinc-50 text-sm transition-colors">
                About
              </Link>
              <Link to="/games" className="text-zinc-400 hover:text-zinc-50 text-sm transition-colors">
                Games
              </Link>
              {MVP_DIVISIONS.map((division) => (
                <Link
                  key={division.slug}
                  to={division.path}
                  className="text-zinc-400 hover:text-zinc-50 text-sm transition-colors"
                >
                  {division.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-zinc-50 font-semibold mb-4">Community</h3>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-red-500 text-sm transition-colors"
            >
              Join our Discord
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800">
          <p className="text-zinc-600 text-xs">
            &copy; {new Date().getFullYear()} Nitara Gaming. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
