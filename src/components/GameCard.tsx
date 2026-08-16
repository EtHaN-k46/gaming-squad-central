import { Link } from 'react-router-dom';
import { Users, Crown } from 'lucide-react';
import { MVP_DIVISION_BY_SLUG } from '@/lib/divisions';

interface TeamMember {
  id: string;
  division: string;
  team_name: string;
  username: string;
  team_number: number;
  is_captain: boolean;
}

interface TeamSettings {
  division: string;
  team1_max_players: number;
  team2_max_players: number;
  team1_name: string;
  team2_name: string;
}

interface GameCardProps {
  id: string;
  name: string;
  playerCount: number;
  image: string;
  description: string;
  teamMembers: TeamMember[];
  teamSettings: TeamSettings;
}

const GameCard = ({
  id,
  name,
  playerCount,
  image,
  description,
  teamMembers,
  teamSettings,
}: GameCardProps) => {
  const division =
    id === 'valorant' ? MVP_DIVISION_BY_SLUG.valorant : MVP_DIVISION_BY_SLUG['apex-legends'];
  const accent = division?.colorHex ?? '#DC2626';

  const divisionMembers = teamMembers.filter((member) => member.division === name);
  const team1 = divisionMembers.filter((member) => member.team_number === 1);
  const team2 = divisionMembers.filter((member) => member.team_number === 2);

  const getGameRoute = (gameId: string) => {
    const routeMap: Record<string, string> = {
      'apex-legends': '/apex-legends',
      valorant: '/valorant',
      'call-of-duty': '/call-of-duty',
      'call-of-duty-mobile': '/call-of-duty-mobile',
      'siege-x': '/siege-x',
    };
    return routeMap[gameId] ?? '/games';
  };

  return (
    <Link
      to={getGameRoute(id)}
      className="group block rounded-2xl border border-brand-line bg-brand-bedrock/40 overflow-hidden hover:border-brand-loam/30 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50"
    >
      <div className="aspect-video relative overflow-hidden bg-brand-bedrock">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-soil/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4">
          <h3 className="brand-display text-2xl font-bold text-brand-ash">{name}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-brand-loam text-sm mb-4 line-clamp-2 leading-relaxed">{description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-brand-loam text-sm">
            <Users size={16} className="mr-2" aria-hidden />
            <span className="brand-signal text-brand-dust">{playerCount} rostered</span>
          </div>
          <span className="brand-signal text-brand-ember group-hover:text-brand-taproot">
            View division →
          </span>
        </div>

        {playerCount > 0 ? (
          <div
            className="rounded-xl border p-4"
            style={{ borderColor: `${accent}30`, backgroundColor: `${accent}08` }}
          >
            <p className="brand-signal text-brand-dust mb-3">Team overview</p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[team1, team2].map((team, idx) => (
                <div key={idx} className="rounded-lg bg-brand-soil/50 p-3 border border-brand-line">
                  <div className="flex justify-between mb-2 text-brand-loam">
                    <span className="font-medium text-brand-ash">
                      {idx === 0 ? teamSettings.team1_name : teamSettings.team2_name}
                    </span>
                    <span className="brand-signal text-brand-dust">
                      {team.length}/
                      {idx === 0 ? teamSettings.team1_max_players : teamSettings.team2_max_players}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {team.slice(0, 3).map((member) => (
                      <div key={member.id} className="flex items-center text-brand-loam truncate">
                        {member.is_captain && (
                          <Crown className="text-amber-400 mr-1 shrink-0" size={10} aria-label="Captain" />
                        )}
                        <span className="truncate">{member.username}</span>
                      </div>
                    ))}
                    {team.length > 3 && (
                      <p className="brand-signal text-brand-dust">+{team.length - 3} more</p>
                    )}
                    {team.length === 0 && <p className="brand-signal text-brand-dust">No players</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-brand-dust text-sm py-2">No players assigned yet</p>
        )}
      </div>
    </Link>
  );
};

export default GameCard;
