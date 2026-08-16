import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Calendar, Users, ClipboardCheck } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import ScrollWorldLayout from '@/components/marketing/ScrollWorldLayout';
import ScrollChapter from '@/components/marketing/ScrollChapter';
import Reveal from '@/components/motion/Reveal';
import CountUp from '@/components/motion/CountUp';
import { MVP_DIVISIONS, ORG_TIMEZONE } from '@/lib/divisions';

const WOLF_LOGO = '/lovable-uploads/898091c3-03df-496f-a7ac-074c3d409d84.png';
const DISCORD_URL = 'https://discord.gg/p38PeNGh';

const opsItems = [
  {
    icon: Calendar,
    title: 'Schedule',
    description: 'Unified event calendar for training and scrims.',
    link: '/calendar',
  },
  {
    icon: Users,
    title: 'Roster',
    description: 'Division rosters and player assignments.',
    link: '/players',
  },
  {
    icon: ClipboardCheck,
    title: 'Attendance',
    description: 'Check in to events with SAST-based windows.',
    link: '/attendance',
  },
];

const Index = () => {
  const { user } = useAuth();
  const { isVetted, vettingStatus, loading: vettingLoading } = useVettingStatus();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.home-hero-in',
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const primaryCta = () => {
    if (!user) {
      return { to: '/auth', label: 'Get Started' };
    }
    if (vettingLoading) {
      return { to: '/profile', label: 'Profile' };
    }
    if (isVetted) {
      return { to: '/dashboard', label: 'Dashboard' };
    }
    if (vettingStatus === 'rejected') {
      return { to: '/profile', label: 'View profile' };
    }
    return { to: '/profile', label: 'Profile' };
  };

  const primary = primaryCta();
  const opsUnlocked = user && isVetted;

  return (
    <ScrollWorldLayout route="home">
      <ScrollChapter id="arrival">
        <div ref={heroRef} className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <h1 className="home-hero-in text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-50 leading-[1.1] mb-5">
              {user ? 'Welcome back to Nitara Gaming' : 'Competitive gaming, built for South Africa'}
            </h1>
            <p className="home-hero-in text-lg text-zinc-400 leading-relaxed max-w-[65ch] mb-6">
              {user
                ? 'Your ops hub for schedules, rosters, and attendance across Valorant and Apex.'
                : 'Join a South African esports org focused on Valorant and Apex. Train, compete, and grow with a real team.'}
            </p>
            <div className="home-hero-in flex flex-col sm:flex-row gap-3 mb-10">
              <Link to={primary.to} className="ntg-btn-primary px-6 py-3 text-base">
                {primary.label}
              </Link>
              {!user && (
                <Link
                  to="/about"
                  className="ntg-btn-ghost px-6 py-3 text-base border border-zinc-700 rounded-lg"
                >
                  About us
                </Link>
              )}
            </div>
            <div className="home-hero-in grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6">
              <div>
                <div className="font-mono text-2xl font-bold text-zinc-50 tabular-nums">
                  <CountUp value={MVP_DIVISIONS.length} />
                </div>
                <p className="text-zinc-500 text-xs mt-1">MVP divisions</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-zinc-50">SAST</p>
                <p className="text-zinc-500 text-xs mt-1">{ORG_TIMEZONE.replace('_', ' ')}</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-zinc-50">5 / 3</p>
                <p className="text-zinc-500 text-xs mt-1">Val / Apex rosters</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center lg:justify-end ntg-hero-glow">
            <img
              src={WOLF_LOGO}
              alt="Nitara Gaming wolf logo"
              className="home-hero-in relative z-10 w-full max-w-md lg:max-w-lg h-auto object-contain"
              width={480}
              height={480}
            />
          </div>
        </div>
      </ScrollChapter>

      <ScrollChapter id="divisions">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-10">Active divisions</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MVP_DIVISIONS.map((division, i) => (
            <Reveal key={division.slug} delay={i * 0.06}>
              <Link
                to={division.path}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/60 backdrop-blur-sm transition-all duration-300 hover:border-zinc-600 hover:-translate-y-px active:scale-[0.99]"
              >
                <div
                  className="absolute inset-0 opacity-25 transition-opacity group-hover:opacity-35"
                  style={{
                    background: `linear-gradient(135deg, ${division.colorHex}50, transparent 65%)`,
                  }}
                />
                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
                  <div className="flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-2" style={{ color: division.colorHex }}>
                      {division.name}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-3">{division.description}</p>
                    <span className="text-zinc-500 text-xs font-mono">
                      Roster preset: {division.defaultRosterSize}
                    </span>
                  </div>
                  <div className="flex items-center justify-center">
                    <img
                      src={division.image}
                      alt={`${division.name} division`}
                      className="w-full max-h-44 object-contain rounded-lg"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </ScrollChapter>

      <ScrollChapter id="ops">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-3">Ops tools for members</h2>
          <p className="text-zinc-400 mb-8 max-w-2xl leading-relaxed">
            {opsUnlocked
              ? 'Open schedule, roster, and attendance from your member tools.'
              : 'Sign up, get vetted, and join a roster to unlock the full ops stack.'}
          </p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {opsItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              {opsUnlocked ? (
                <Link
                  to={item.link}
                  className="group p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/50 backdrop-blur-sm hover:border-red-600/40 transition-all duration-200 hover:-translate-y-px active:scale-[0.99] block"
                >
                  <item.icon className="w-6 h-6 text-red-600 mb-4" />
                  <h3 className="text-lg font-semibold text-zinc-50 mb-2">{item.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{item.description}</p>
                </Link>
              ) : (
                <div className="p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/40 backdrop-blur-sm">
                  <item.icon className="w-6 h-6 text-zinc-600 mb-4" />
                  <h3 className="text-lg font-semibold text-zinc-50 mb-2">{item.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-4">{item.description}</p>
                  <Link to="/auth" className="text-red-500 text-sm font-medium hover:text-red-400">
                    Sign in to unlock
                  </Link>
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </ScrollChapter>

      <ScrollChapter id="preview">
        <Reveal className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-4">Preview the ops HQ</h2>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            Explore schedule, rosters, attendance, and vetting with mock data. No login required.
          </p>
          <Link
            to="/demo"
            className="inline-flex items-center justify-center border border-red-600/50 hover:border-red-500 text-red-400 hover:text-red-300 px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
          >
            Open ops preview
          </Link>
          <p className="text-zinc-600 text-xs mt-4">Sample data only. Not connected to live rosters.</p>
        </Reveal>
      </ScrollChapter>

      <ScrollChapter id="community">
        <Reveal className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-4">Join our Discord</h2>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            Connect with the community for scrims, announcements, and division updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            {!user && (
              <Link to="/auth" className="ntg-btn-primary px-8 py-3">
                Get Started
              </Link>
            )}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-zinc-700 hover:border-zinc-500 text-zinc-50 px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-px active:scale-[0.98]"
            >
              Join Discord
            </a>
          </div>
        </Reveal>
      </ScrollChapter>
    </ScrollWorldLayout>
  );
};

export default Index;
