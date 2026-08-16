import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Target } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import ScrollWorldLayout from '@/components/marketing/ScrollWorldLayout';
import ScrollChapter from '@/components/marketing/ScrollChapter';
import Reveal from '@/components/motion/Reveal';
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
    <ScrollWorldLayout route="about">
      <ScrollChapter id="mission">
        <Reveal>
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-50 mb-6 max-w-3xl leading-[1.1]">
            A team of passionate gamers building structured esports ops in South Africa
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-[65ch]">
            Our mission is to empower teams and players with real schedules, roster discipline,
            and competitive focus on Valorant and Apex Legends.
          </p>
        </Reveal>
      </ScrollChapter>

      <ScrollChapter id="structure">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-8">How we run</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
          <Reveal delay={0.05}>
            <div
              className="p-6 rounded-xl border backdrop-blur-sm bg-zinc-950/50"
              style={{
                background: `linear-gradient(135deg, ${valorant.colorHex}18, transparent)`,
                borderColor: `${valorant.colorHex}35`,
              }}
            >
              <Users className="mb-4" size={32} style={{ color: valorant.colorHex }} />
              <h3 className="text-zinc-50 font-bold text-lg mb-2">Valorant</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Tactical FPS with {valorant.defaultRosterSize}-player roster presets and division-scoped ops.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div
              className="p-6 rounded-xl border backdrop-blur-sm bg-zinc-950/50 sm:mt-6"
              style={{
                background: `linear-gradient(135deg, ${apex.colorHex}18, transparent)`,
                borderColor: `${apex.colorHex}35`,
              }}
            >
              <Target className="mb-4" size={32} style={{ color: apex.colorHex }} />
              <h3 className="text-zinc-50 font-bold text-lg mb-2">Apex Legends</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Battle royale squads with {apex.defaultRosterSize}-player roster presets and coordinated play.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="mt-8 max-w-2xl">
          <p className="text-zinc-500 text-sm leading-relaxed">
            Schedules and attendance windows use SAST (Africa/Johannesburg). Admin approves vetting;
            division heads manage their own division rosters and attendance overrides.
          </p>
        </Reveal>
      </ScrollChapter>

      <ScrollChapter id="leadership">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-3">Division heads</h2>
          <p className="text-zinc-400 mb-8 max-w-2xl leading-relaxed">
            Leaders who run day-to-day ops for each MVP division.
          </p>
        </Reveal>

        {leadersLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-32 rounded-xl border border-zinc-800 bg-zinc-900/50 animate-pulse"
                role="status"
                aria-label="Loading division heads"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
            {leaders.map((leader, i) => {
              const color =
                leader.division === 'Valorant' ? valorant.colorHex : apex.colorHex;
              return (
                <Reveal key={leader.id} delay={i * 0.06}>
                  <div
                    className="p-6 rounded-xl border border-zinc-800/80 bg-zinc-950/60 backdrop-blur-sm"
                    style={{ borderColor: `${color}30` }}
                  >
                    <p
                      className="text-xs font-semibold uppercase tracking-wide mb-2"
                      style={{ color }}
                    >
                      {leader.division}
                    </p>
                    <h3 className="text-xl font-bold text-zinc-50 mb-1">{leader.display_name}</h3>
                    <p className="text-zinc-500 text-sm">Division head</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}

        {leadersError && (
          <p className="text-zinc-500 text-sm mt-4">
            Live profiles could not be loaded. Contact us on Discord for division contacts.
          </p>
        )}

        <Reveal delay={0.12} className="mt-8 max-w-2xl">
          <p className="text-zinc-500 text-sm leading-relaxed">
            High Council members use admin access for read-only org reports. No separate council roster on this page.
          </p>
        </Reveal>
      </ScrollChapter>

      <ScrollChapter id="join">
        <Reveal className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-50 mb-4">How to join</h2>
          <ol className="text-zinc-400 text-left space-y-3 mb-8 max-w-md mx-auto text-sm leading-relaxed">
            <li>1. Create your account and complete your player profile.</li>
            <li>2. Wait for admin vetting approval.</li>
            <li>3. Get rostered by your division head to unlock ops tools.</li>
          </ol>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/auth" className="ntg-btn-primary px-8 py-3">
              Get Started
            </Link>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-zinc-700 hover:border-zinc-500 text-zinc-50 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Join Discord
            </a>
          </div>
        </Reveal>
      </ScrollChapter>
    </ScrollWorldLayout>
  );
};

export default About;
