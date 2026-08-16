import GameCard from '../components/GameCard';
import LoadingScreen from '@/components/layout/LoadingScreen';
import PageShell from '@/components/layout/PageShell';
import { supabase } from '@/integrations/supabase/client';
import { MVP_DIVISIONS, MVP_DIVISION_NAMES } from '@/lib/divisions';
import { useEffect, useState } from 'react';

interface TeamMember {
  id: string;
  division: string;
  team_name: string;
  username: string;
  team_number: number;
  is_captain: boolean;
  discord?: string;
  twitch?: string;
  twitter?: string;
  youtube?: string;
  instagram?: string;
}

interface TeamSettings {
  division: string;
  team1_max_players: number;
  team2_max_players: number;
  team1_name: string;
  team2_name: string;
}

const Games = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [teamSettings, setTeamSettings] = useState<TeamSettings[]>([]);
  const [loading, setLoading] = useState(true);

  const games = MVP_DIVISIONS.map((division) => ({
    id: division.slug,
    name: division.name,
    image: division.image,
    description: division.description,
  }));

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: membersData, error: membersError } = await supabase
        .from('team_members')
        .select('*')
        .order('division')
        .order('username');

      if (membersError) throw membersError;

      const membersWithDefaults = (membersData || []).map((member) => ({
        ...member,
        team_number: member.team_number ?? 1,
        is_captain: member.is_captain ?? false,
      }));

      setTeamMembers(membersWithDefaults);

      const { data: settingsData, error: settingsError } = await supabase
        .from('team_settings')
        .select('*');

      if (settingsError && settingsError.code !== 'PGRST116') {
        console.error('Error fetching team settings:', settingsError);
      }

      const settings = settingsData || [];
      const defaultSettings = MVP_DIVISION_NAMES.map((division) => {
        const existingSetting = settings.find((s) => s.division === division);
        const mvpDivision = MVP_DIVISIONS.find((d) => d.name === division);
        const defaultSize = mvpDivision?.defaultRosterSize ?? 5;
        return existingSetting || {
          division,
          team1_max_players: defaultSize,
          team2_max_players: defaultSize,
          team1_name: 'Team 1',
          team2_name: 'Team 2',
        };
      });

      setTeamSettings(defaultSettings);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPlayerCountForDivision = (divisionName: string) =>
    teamMembers.filter((member) => member.division === divisionName).length;

  const getTeamSettingsForDivision = (divisionName: string) => {
    const mvpDivision = MVP_DIVISIONS.find((d) => d.name === divisionName);
    const defaultSize = mvpDivision?.defaultRosterSize ?? 5;
    return teamSettings.find((setting) => setting.division === divisionName) || {
      division: divisionName,
      team1_max_players: defaultSize,
      team2_max_players: defaultSize,
      team1_name: 'Team 1',
      team2_name: 'Team 2',
    };
  };

  const gamesWithPlayerData = games.map((game) => ({
    ...game,
    playerCount: getPlayerCountForDivision(game.name),
    teamMembers,
    teamSettings: getTeamSettingsForDivision(game.name),
  }));

  if (loading) {
    return <LoadingScreen label="Loading divisions..." />;
  }

  return (
    <PageShell
      title="Game divisions"
      description="Valorant and Apex Legends are active for the current MVP season."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {gamesWithPlayerData.map((game) => (
          <GameCard key={game.id} {...game} />
        ))}
      </div>
    </PageShell>
  );
};

export default Games;
