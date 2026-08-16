import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import Reveal from '@/components/demo/Reveal';
import CountUp from '@/components/demo/CountUp';
import { DEMO_ORG_STATS } from '@/demo/mockData';
import { DEMO_SUB_NAV } from '@/demo/demoNav';

const DemoOverview = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.demo-hero-line',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
      gsap.fromTo(
        '.demo-hero-stat',
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.35,
          ease: 'back.out(1.4)',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      <section
        ref={heroRef}
        className="relative overflow-hidden rounded-2xl border border-brand-line mb-12 bg-brand-bedrock"
      >
        <div
          className="absolute inset-0 opacity-30 pointer-events-none rounded-2xl"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 70% 20%, hsl(0 72% 51% / 0.25), transparent 60%), radial-gradient(ellipse 50% 40% at 10% 80%, hsl(25 95% 53% / 0.12), transparent 50%)',
          }}
        />
        <div className="relative p-8 md:p-12">
          <div className="demo-hero-line mb-3">
            <span className="brand-signal text-brand-ember text-sm tracking-wide uppercase">
              NTG Ops HQ Preview
            </span>
          </div>
          <h1 className="demo-hero-line brand-display text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] max-w-3xl mb-5 text-brand-ash">
            Everything your squad runs on, in one view
          </h1>
          <p className="demo-hero-line text-brand-loam text-lg max-w-2xl mb-8 leading-relaxed">
            Open each ops surface in its own detailed preview. Schedule, rosters,
            attendance, and vetting for Valorant and Apex in SAST.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Upcoming events', value: DEMO_ORG_STATS.upcomingEvents },
              { label: 'Rostered players', value: DEMO_ORG_STATS.rosteredPlayers },
              { label: 'Attendance rate', value: DEMO_ORG_STATS.attendanceRate, suffix: '%' },
              { label: 'Active divisions', value: DEMO_ORG_STATS.divisionsActive },
            ].map((stat) => (
              <div
                key={stat.label}
                className="demo-hero-stat ntg-surface-card p-4"
              >
                <p className="brand-signal text-brand-dust mb-1">{stat.label}</p>
                <p className="brand-signal text-3xl font-bold text-brand-ash">
                  <CountUp value={stat.value} suffix={stat.suffix ?? ''} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <h2 className="brand-display text-2xl font-bold mb-2 text-brand-ash">Explore each surface</h2>
        <p className="text-brand-loam mb-8 max-w-2xl">
          Each section is a full page with interactive filters and detail panels.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DEMO_SUB_NAV.map((section, i) => (
          <Reveal key={section.path} delay={i * 0.06}>
            <Link
              to={section.path}
              className="group block p-6 rounded-2xl border border-brand-line bg-brand-bedrock/40 hover:border-brand-ember/40 hover:bg-brand-bedrock/80 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-ember/15 flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-brand-ember" aria-hidden />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{section.label}</h3>
                    <p className="text-brand-dust text-sm">{section.description}</p>
                  </div>
                </div>
                <ChevronRight
                  className="w-5 h-5 text-brand-dust group-hover:text-brand-ember group-hover:translate-x-0.5 transition-all"
                  aria-hidden
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default DemoOverview;
