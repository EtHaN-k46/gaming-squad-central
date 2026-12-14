import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Calendar, Users, ClipboardCheck } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import HeroCanvas from '@/components/marketing/HeroCanvas';
import Reveal from '@/components/motion/Reveal';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { BRAND } from '@/lib/brand';
import { MVP_DIVISIONS } from '@/lib/divisions';

const DISCORD_URL = 'https://discord.gg/p38PeNGh';

const opsItems = [
  {
    icon: Calendar,
    label: 'SCHEDULE',
    title: 'Schedule',
    description: 'Unified event calendar for training and scrims.',
    link: '/calendar',
  },
  {
    icon: Users,
    label: 'ROSTER',
    title: 'Roster',
    description: 'Division rosters and player assignments.',
    link: '/players',
  },
  {
    icon: ClipboardCheck,
    label: 'ATTENDANCE',
    title: 'Attendance',
    description: 'Check in to events with SAST-based windows.',
    link: '/attendance',
  },
];

const StatusChip = ({
  dotColor,
  label,
  isLive = false,
}: {
  dotColor: string;
  label: string;
  isLive?: boolean;
}) => (
  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-line bg-brand-bedrock/80">
    <span
      className={`w-1.5 h-1.5 rounded-full shrink-0${isLive ? ' ntg-live-dot' : ''}`}
      style={{ backgroundColor: dotColor, color: dotColor }}
    />
    <span className="brand-signal text-[11px] text-brand-loam">{label}</span>
  </span>
);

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
      return { to: '/auth', label: BRAND.voice.primaryCta };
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
    return { to: '/profile', label: 'CHECK VETTING STATUS' };
  };

  const primary = primaryCta();
  const opsUnlocked = user && isVetted;

  const statusChip = () => {
    if (isVetted) {
      return <StatusChip dotColor="var(--brand-ember)" label={BRAND.voice.vettedChip} />;
    }
    if (user && vettingStatus === 'pending') {
      return <StatusChip dotColor="var(--brand-dust)" label="VETTING PENDING · ALL BRANCHES" />;
    }
    return (
      <StatusChip dotColor="var(--brand-ember)" label="VETTING OPEN · ALL BRANCHES" isLive />
    );
  };

  return (
    <div className="bg-brand-soil">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        <HeroCanvas />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-soil/40 via-transparent to-brand-soil pointer-events-none" />

        <div ref={heroRef} className="relative z-10 container mx-auto px-4 pt-24 pb-16 max-w-7xl">
          <div className="max-w-3xl">
            <p className="home-hero-in brand-signal mb-6">
              NITARA GAMING — EST. 2026 — SOUTH AFRICA
            </p>
            <h1 className="home-hero-in brand-display text-5xl md:text-6xl lg:text-7xl font-bold text-brand-ash leading-[1.05] mb-6">
              Put down roots.
            </h1>
            <p className="home-hero-in font-body text-lg text-brand-loam leading-relaxed max-w-[65ch] mb-8">
              One root system. Many branches. Games change; the roots don&apos;t. Show up, check in,
              and grow with a South African org built on structure — not hype.
            </p>

            <div className="home-hero-in flex flex-col sm:flex-row gap-3 mb-8">
              <Link to={primary.to} className="ntg-btn-primary px-6 py-3 text-sm">
                {primary.label}
              </Link>
              {!user && (
                <Link to="/games" className="ntg-btn-ghost px-6 py-3 text-sm">
                  {BRAND.voice.secondaryCta}
                </Link>
              )}
            </div>

            <div className="home-hero-in">{statusChip()}</div>
          </div>
        </div>
      </section>

      {/* Divisions */}
      <section className="py-20 md:py-28 border-t border-brand-line">
        <div className="container mx-auto px-4 max-w-7xl">
          <Reveal>
            <p className="brand-signal mb-3">Founding branches</p>
            <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-12">
              Active divisions
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MVP_DIVISIONS.map((division, i) => (
              <Reveal key={division.slug} delay={i * 0.06}>
                <SpotlightCard asChild tint={division.colorHex}>
                  <Link
                    to={division.path}
                    className="group ntg-surface-card block h-full overflow-hidden transition-all duration-300 hover:-translate-y-px active:scale-[0.99]"
                    style={{ borderLeftWidth: 3, borderLeftColor: division.colorHex }}
                  >
                    <div className="p-6">
                      <p className="brand-signal mb-4">Founding branch — 2026</p>
                      <h3 className="brand-display text-2xl font-bold text-brand-ash mb-2">
                        {division.name}
                      </h3>
                      <p
                        className="brand-signal mb-4 text-[11px]"
                        style={{ color: division.colorHex }}
                      >
                        {division.code}
                      </p>
                      <p className="font-body text-brand-loam text-sm leading-relaxed mb-4">
                        {division.format}
                      </p>
                      <span className="brand-signal text-brand-dust group-hover:text-brand-loam transition-colors inline-flex items-center gap-1">
                        View branch{' '}
                        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </SpotlightCard>
              </Reveal>
            ))}

            <Reveal delay={0.12}>
              <div className="h-full rounded-xl border border-dashed border-brand-line bg-brand-bedrock/40 p-6 flex flex-col justify-center">
                <p className="brand-signal text-brand-dust mb-4">Next</p>
                <h3 className="brand-display text-2xl font-bold text-brand-dust mb-2">Reserved</h3>
                <p className="brand-signal text-brand-dust mb-4">NTA—???</p>
                <p className="font-body text-brand-dust text-sm leading-relaxed">
                  Future branch slot — unclaimed heat, open designation.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ops strip */}
      <section className="py-20 md:py-28 border-t border-brand-line bg-brand-bedrock/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <Reveal>
            <p className="brand-signal mb-3">Member tools</p>
            <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-3">
              Ops stack
            </h2>
            <p className="font-body text-brand-loam mb-10 max-w-2xl leading-relaxed">
              {opsUnlocked
                ? 'Open schedule, roster, and attendance from your member tools.'
                : 'Sign up, get vetted, and join a roster to unlock the full ops stack.'}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {opsItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                {opsUnlocked ? (
                  <SpotlightCard asChild>
                    <Link
                      to={item.link}
                      className="group ntg-surface-card p-6 block transition-all duration-200 hover:-translate-y-px active:scale-[0.99]"
                    >
                      <p className="brand-signal mb-4 text-brand-dust">{item.label}</p>
                      <item.icon className="w-5 h-5 text-brand-loam mb-4" />
                      <h3 className="font-display text-lg font-semibold text-brand-ash mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-brand-dust text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </Link>
                  </SpotlightCard>
                ) : (
                  <div className="ntg-surface-card p-6 opacity-80">
                    <p className="brand-signal mb-4 text-brand-dust">{item.label}</p>
                    <item.icon className="w-5 h-5 text-brand-dust mb-4" />
                    <h3 className="font-display text-lg font-semibold text-brand-ash mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-brand-dust text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                    <Link
                      to="/auth"
                      className="brand-signal text-brand-ember hover:text-brand-loam transition-colors"
                    >
                      Sign in to unlock →
                    </Link>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Preview */}
      <section className="py-20 md:py-28 border-t border-brand-line">
        <div className="container mx-auto px-4 max-w-7xl">
          <Reveal className="text-center max-w-xl mx-auto">
            <p className="brand-signal mb-3">Sandbox</p>
            <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-4">
              Preview the ops HQ
            </h2>
            <p className="font-body text-brand-loam mb-6 leading-relaxed">
              Explore schedule, rosters, attendance, and vetting with mock data. No login required.
            </p>
            <Link to="/demo" className="ntg-btn-ghost px-6 py-3 text-sm inline-flex">
              Open ops preview
            </Link>
            <p className="brand-signal text-brand-dust mt-4">
              Sample data only · not connected to live rosters
            </p>
          </Reveal>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 md:py-28 border-t border-brand-line bg-brand-bedrock/30">
        <div className="container mx-auto px-4 max-w-7xl">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="brand-signal mb-3">Community</p>
            <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-4">
              Join our Discord
            </h2>
            <p className="font-body text-brand-loam mb-6 leading-relaxed">
              Connect with the community for scrims, announcements, and division updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              {!user && (
                <Link to="/auth" className="ntg-btn-primary px-8 py-3 text-sm">
                  {BRAND.voice.primaryCta}
                </Link>
              )}
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ntg-btn-ghost px-8 py-3 text-sm"
              >
                Join Discord
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Index;
