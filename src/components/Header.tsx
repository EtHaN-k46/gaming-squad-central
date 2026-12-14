import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import { useToast } from '@/hooks/use-toast';
import { MVP_DIVISIONS } from '@/lib/divisions';
import { canShowOpsNav } from '@/lib/access';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const LOGO = '/lovable-uploads/a1fca067-d591-4c53-9625-1589f2126a59.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { isVetted } = useVettingStatus();
  const { toast } = useToast();

  const isActive = (path: string) => location.pathname === path;

  const gameRoutes = MVP_DIVISIONS.map((d) => ({ name: d.name, path: d.path }));

  const navItems = [
    { name: 'Home', path: '/' },
    ...(canShowOpsNav(user, isVetted)
      ? [
          { name: 'Dashboard', path: '/dashboard' },
          { name: 'Calendar', path: '/calendar' },
          { name: 'Attendance', path: '/attendance' },
          { name: 'Players', path: '/players' },
        ]
      : []),
    { name: 'About Us', path: '/about' },
    { name: 'Ops Preview', path: '/demo' },
    ...(user ? [{ name: 'Profile', path: '/profile' }] : []),
  ];

  const handleSignOut = async () => {
    try {
      await signOut();
      toast({
        title: 'Signed out successfully',
        description: 'You have been logged out of your account.',
      });
      navigate('/');
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Something went wrong';
      toast({
        title: 'Error signing out',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const linkClass = (path: string) =>
    `transition-colors duration-200 ${
      isActive(path) ? 'text-brand-ember' : 'text-brand-loam hover:text-brand-ash'
    }`;

  return (
    <header className="ntg-glass-nav sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src={LOGO}
              alt="Nitara Gaming"
              className="w-8 h-8 object-contain"
            />
            <span
              className="flex items-center gap-2 font-display font-bold text-lg tracking-wide uppercase text-brand-ash"
              aria-label="Nitara"
            >
              <span className="w-[2px] h-5 bg-brand-ember shrink-0" aria-hidden="true" />
              NITARA
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} className={linkClass(item.path)}>
                {item.name}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-brand-loam hover:text-brand-ash transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember rounded-sm">
                <span>Games</span>
                <ChevronDown size={16} />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-brand-bedrock border-brand-line">
                {gameRoutes.map((game) => (
                  <DropdownMenuItem key={game.path} asChild>
                    <Link
                      to={game.path}
                      className="text-brand-loam hover:text-brand-ash hover:bg-brand-stratum focus:bg-brand-stratum focus:text-brand-ash"
                    >
                      {game.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  to="/profile"
                  className="flex items-center space-x-2 text-brand-loam hover:text-brand-ash transition-colors"
                >
                  <User size={20} />
                  <span>Profile</span>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-2 bg-brand-stratum hover:bg-brand-line text-brand-ash px-4 py-2 rounded-lg transition-all duration-200 active:scale-[0.98]"
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link to="/auth" className="ntg-btn-primary px-4 py-2">
                Sign In
              </Link>
            )}
          </div>

          <button
            className="md:hidden text-brand-loam hover:text-brand-ash"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-brand-line">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={linkClass(item.path)}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="border-t border-brand-line pt-4">
                <span className="brand-signal mb-2 block">Games</span>
                {gameRoutes.map((game) => (
                  <Link
                    key={game.path}
                    to={game.path}
                    className="text-brand-loam hover:text-brand-ash transition-colors duration-200 block py-1 pl-4"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {game.name}
                  </Link>
                ))}
              </div>

              {user ? (
                <button
                  onClick={() => {
                    handleSignOut();
                    setIsMenuOpen(false);
                  }}
                  className="bg-brand-stratum hover:bg-brand-line text-brand-ash px-4 py-2 rounded-lg transition-colors duration-200 w-fit flex items-center space-x-2"
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              ) : (
                <Link
                  to="/auth"
                  className="ntg-btn-primary px-4 py-2 w-fit"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
