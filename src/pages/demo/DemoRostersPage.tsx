import { useMemo, useState } from 'react';
import { Crown, Search } from 'lucide-react';
import DemoPageHeader from '@/components/demo/DemoPageHeader';
import Reveal from '@/components/demo/Reveal';
import { DEMO_TEAMS, type DemoPlayer, type DemoTeam } from '@/demo/mockData';
import { divisionColor } from '@/demo/demoUtils';

type DivisionFilter = 'all' | 'Valorant' | 'Apex Legends';

const DemoRostersPage = () => {
  const [divisionFilter, setDivisionFilter] = useState<DivisionFilter>('all');
  const [search, setSearch] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<{
    player: DemoPlayer;
    team: DemoTeam;
  } | null>(null);

  const teams = useMemo(() => {
    return DEMO_TEAMS.filter((team) => {
      if (divisionFilter !== 'all' && team.division !== divisionFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        team.name.toLowerCase().includes(q) ||
        team.players.some((p) => p.username.toLowerCase().includes(q))
      );
    });
  }, [divisionFilter, search]);

  const filterButtons: { value: DivisionFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'Valorant', label: 'Valorant' },
    { value: 'Apex Legends', label: 'Apex' },
  ];

  return (
    <div>
      <DemoPageHeader
        title="Division rosters"
        description="Team cards with role labels and captain markers. Val preset 5, Apex preset 3. Click a player for detail."
      />

      <Reveal className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="roster-search" className="sr-only">Search players</label>
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
            aria-hidden
          />
          <input
            id="roster-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search team or player"
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-50 placeholder:text-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-600/50"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filterButtons.map((btn) => (
            <button
              key={btn.value}
              type="button"
              onClick={() => setDivisionFilter(btn.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
                divisionFilter === btn.value
                  ? 'bg-red-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </Reveal>

      {teams.length === 0 ? (
        <Reveal>
          <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl">
            <p className="text-zinc-400 mb-2">No teams match your search.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setDivisionFilter('all');
              }}
              className="text-sm text-red-400 hover:text-red-300 transition-colors"
            >
              Clear filters
            </button>
          </div>
        </Reveal>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {teams.map((team, i) => (
            <Reveal key={team.name} delay={i * 0.05}>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
                <div
                  className="px-5 py-4 border-b border-zinc-800"
                  style={{
                    background: `linear-gradient(135deg, ${team.colorHex}18, transparent)`,
                  }}
                >
                  <h3 className="font-bold text-lg" style={{ color: team.colorHex }}>
                    {team.name}
                  </h3>
                  <p className="text-zinc-500 text-sm">
                    {team.division} · {team.players.length} players
                  </p>
                </div>
                <ul className="divide-y divide-zinc-800/80">
                  {team.players.map((player) => (
                    <li key={player.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedPlayer({ player, team })}
                        className={`w-full flex items-center justify-between px-5 py-3 hover:bg-zinc-800/30 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-500/50 ${
                          selectedPlayer?.player.id === player.id ? 'bg-zinc-800/40' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                            style={{
                              backgroundColor: `${team.colorHex}20`,
                              color: team.colorHex,
                            }}
                          >
                            {player.username.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-sm flex items-center gap-1.5">
                              {player.username}
                              {player.isCaptain && (
                                <Crown className="w-3.5 h-3.5 text-amber-400" aria-label="Captain" />
                              )}
                            </p>
                            <p className="text-xs text-zinc-500">{player.role}</p>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {selectedPlayer && (
        <Reveal className="mt-8">
          <div
            className="rounded-2xl border p-6"
            style={{
              borderColor: `${selectedPlayer.team.colorHex}40`,
              background: `linear-gradient(135deg, ${selectedPlayer.team.colorHex}10, transparent)`,
            }}
          >
            <h3 className="text-xl font-bold text-zinc-50 mb-1">
              {selectedPlayer.player.username}
            </h3>
            <p className="text-sm text-zinc-500 mb-4">
              {selectedPlayer.team.name} · {selectedPlayer.player.role}
              {selectedPlayer.player.isCaptain && ' · Captain'}
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-zinc-500 text-xs mb-1">Division</dt>
                <dd style={{ color: divisionColor(selectedPlayer.team.division) }}>
                  {selectedPlayer.team.division}
                </dd>
              </div>
              {selectedPlayer.player.discord && (
                <div>
                  <dt className="text-zinc-500 text-xs mb-1">Discord</dt>
                  <dd className="font-mono text-zinc-300">{selectedPlayer.player.discord}</dd>
                </div>
              )}
            </dl>
          </div>
        </Reveal>
      )}
    </div>
  );
};

export default DemoRostersPage;
