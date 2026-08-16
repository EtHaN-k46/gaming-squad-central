import { MVP_DIVISIONS, ORG_TIMEZONE } from '@/lib/divisions';

const StatsSection = () => {
  const rosterPresets = MVP_DIVISIONS.map((d) => d.defaultRosterSize).join(' / ');

  const stats = [
    {
      value: String(MVP_DIVISIONS.length),
      label: 'MVP divisions',
      detail: 'Valorant and Apex Legends',
    },
    {
      value: 'SAST',
      label: 'Org timezone',
      detail: ORG_TIMEZONE.replace('_', ' '),
    },
    {
      value: rosterPresets,
      label: 'Roster presets',
      detail: 'Val 5-player, Apex 3-player',
    },
  ];

  return (
    <section className="py-16 border-y border-zinc-800/80 bg-zinc-900/40">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <div className="font-mono text-4xl md:text-5xl font-bold text-zinc-50 mb-2 tabular-nums">
                {stat.value}
              </div>
              <p className="text-zinc-50 font-semibold mb-1">{stat.label}</p>
              <p className="text-zinc-500 text-sm leading-relaxed">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
