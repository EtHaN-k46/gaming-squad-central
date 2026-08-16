import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import PageShell from '@/components/layout/PageShell';
import Reveal from '@/components/motion/Reveal';
import { BRAND } from '@/lib/brand';
import { MVP_DIVISIONS } from '@/lib/divisions';

const DISCORD_URL = 'https://discord.gg/p38PeNGh';

interface DivisionHeadRow {
  id: string;
  display_name: string;
  division: string;
}

const PLACEHOLDER_LEADERS: DivisionHeadRow[] = [
  { id: 'val-placeholder', display_name: 'Valorant division lead', division: 'Valorant' },
  { id: 'apex-placeholder', display_name: 'Apex division lead', division: 'Apex Legends' },
];

const PILLARS = [
  {
    id: 'roots',
    label: 'Roots',
    title: 'The organisation',
    description:
      'Vetting, values, and ops discipline. Permanent and game-agnostic — the foundation everything grows from.',
  },
  {
    id: 'branches',
    label: 'Branches',
    title: 'Game divisions',
    description:
      'Each branch claims a heat color and designation code. Valorant and Apex are founding branches; none outrank the roots.',
  },
  {
    id: 'rings',
    label: 'Rings',
    title: 'Squads and seasons',
    description:
      'Growth recorded over time — rosters, records, and eras. Every season adds another ring to the trunk.',
  },
  {
    id: 'canopy',
    label: 'Canopy',
    title: 'What the world sees',
    description:
      'Wins, community, and reach — grown through showing up, not bought through hype.',
  },
] as const;

const About = () => {
  const valorant = MVP_DIVISIONS[0];
  const apex = MVP_DIVISIONS[1];
  const [leaders, setLeaders] = useState<DivisionHeadRow[]>([]);
  const [leadersLoading, setLeadersLoading] = useState(true);
  const [leadersError, setLeadersError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchLeaders = async () => {
      setLeadersLoading(true);
      setLeadersError(false);

      const { data, error } = await supabase
        .from('division_heads')
        .select('id, display_name, division')
        .in('division', ['Valorant', 'Apex Legends']);

      if (cancelled) return;

      if (error) {
        console.warn('Could not load division heads:', error.message);
        setLeadersError(true);
        setLeaders(PLACEHOLDER_LEADERS);
      } else if (data && data.length > 0) {
        setLeaders(data);
      } else {
        setLeaders(PLACEHOLDER_LEADERS);
      }

      setLeadersLoading(false);
    };

    void fetchLeaders();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <PageShell>
      {/* Mission */}
      <section className="mb-20 md:mb-28">
        <Reveal>
          <p className="brand-signal mb-4">Our mission</p>
          <h1 className="brand-display text-4xl md:text-5xl font-bold text-brand-ash mb-6 max-w-3xl leading-[1.1]">
            Depth is the strategy.
          </h1>
          <p className="font-body text-brand-loam text-lg leading-relaxed max-w-[65ch] mb-4">
            One root system. Many branches. Games change; the roots don&apos;t. Nitara is built around
            a culture — vetting, structure, attendance discipline — not a game title.
          </p>
          <p className="font-body text-brand-loam text-lg leading-relaxed max-w-[65ch]">
            The work happens underground. We empower teams and players with real schedules, roster
            discipline, and competitive focus on Valorant and Apex Legends.
          </p>
        </Reveal>
      </section>

      {/* Structure — four pillars */}
      <section className="mb-20 md:mb-28 border-t border-brand-line pt-20">
        <Reveal>
          <p className="brand-signal mb-3">Structure</p>
          <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-10">
            How we grow
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.id} delay={i * 0.05}>
              <div className="ntg-surface-card p-6 h-full">
                <p className="brand-signal mb-3 text-brand-ember">{pillar.label}</p>
                <h3 className="font-display text-xl font-bold text-brand-ash mb-2">
                  {pillar.title}
                </h3>
                <p className="font-body text-brand-loam text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 max-w-2xl">
          <p className="brand-signal text-brand-dust leading-relaxed">
            Founding branches: {valorant.name} ({valorant.code}) · {apex.name} ({apex.code}) ·
            schedules and attendance windows use SAST (Africa/Johannesburg)
          </p>
        </Reveal>
      </section>

      {/* Leadership */}
      <section className="mb-20 md:mb-28 border-t border-brand-line pt-20">
        <Reveal>
          <p className="brand-signal mb-3">Leadership</p>
          <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-3">
            Division heads
          </h2>
          <p className="font-body text-brand-loam mb-10 max-w-2xl leading-relaxed">
            Leaders who run day-to-day ops for each MVP division.
          </p>
        </Reveal>

        {leadersLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-32 rounded-xl border border-brand-line bg-brand-bedrock animate-pulse"
                role="status"
                aria-label="Loading division heads"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {leaders.map((leader, i) => {
              const division =
                leader.division === 'Valorant' ? valorant : apex;
              return (
                <Reveal key={leader.id} delay={i * 0.06}>
                  <div
                    className="ntg-surface-card p-6"
                    style={{ borderLeftWidth: 3, borderLeftColor: division.colorHex }}
                  >
                    <p
                      className="brand-signal mb-2 text-[11px]"
                      style={{ color: division.colorHex }}
                    >
                      {division.code}
                    </p>
                    <h3 className="font-display text-xl font-bold text-brand-ash mb-1">
                      {leader.display_name}
                    </h3>
                    <p className="brand-signal text-brand-dust">{leader.division} · Division head</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        {leadersError && (
          <p className="font-body text-brand-dust text-sm mt-4">
            Live profiles could not be loaded. Contact us on Discord for division contacts.
          </p>
        )}

        <Reveal delay={0.12} className="mt-8 max-w-2xl">
          <p className="brand-signal text-brand-dust leading-relaxed">
            High Council members use admin access for read-only org reports. No separate council
            roster on this page.
          </p>
        </Reveal>
      </section>

      {/* Join */}
      <section className="border-t border-brand-line pt-20">
        <Reveal className="text-center max-w-xl mx-auto">
          <p className="brand-signal mb-3">Join</p>
          <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-4">
            How to join
          </h2>
          <ol className="font-body text-brand-loam text-left space-y-3 mb-8 max-w-md mx-auto text-sm leading-relaxed">
            <li>1. Create your account and complete your player profile.</li>
            <li>2. Wait for admin vetting approval.</li>
            <li>3. Get rostered by your division head to unlock ops tools.</li>
          </ol>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth" className="ntg-btn-primary px-8 py-3 text-sm">
              {BRAND.voice.primaryCta}
            </Link>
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
      </section>
    </PageShell>
  );
};

export default About;
