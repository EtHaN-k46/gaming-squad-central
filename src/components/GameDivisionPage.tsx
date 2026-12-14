import React, { useState, useEffect } from 'react';
import { Crown, Users, Save, X, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { MVP_DIVISION_BY_NAME } from '@/lib/divisions';
import { canShowRoster, rosterGateState } from '@/lib/access';

interface TeamMember {
  id: string;
  username: string;
  team_number: number;
  is_captain: boolean;
}

interface DivisionHead {
  id: string;
  display_name: string;
  user_id: string;
}

interface TeamSettings {
  team1_name: string;
  team2_name: string;
  team1_max_players: number;
  team2_max_players: number;
}

interface GameDivisionPageProps {
  gameName: string;
  gameImage: string;
  gameDescription: string;
}

const GameDivisionPage: React.FC<GameDivisionPageProps> = ({
  gameName,
  gameImage,
  gameDescription,
}) => {
  const division = MVP_DIVISION_BY_NAME[gameName];
  const accentColor = division?.colorHex ?? '#DC2626';
  const designationCode = division?.code ?? 'NTA—???';
  const formatLabel = division?.format ?? '';

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [divisionHead, setDivisionHead] = useState<DivisionHead | null>(null);
  const [teamSettings, setTeamSettings] = useState<TeamSettings>({
    team1_name: 'Team 1',
    team2_name: 'Team 2',
    team1_max_players: 5,
    team2_max_players: 5,
  });
  const [editingTeam, setEditingTeam] = useState<number | null>(null);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const { user } = useAuth();
  const { isVetted, loading: vettingLoading } = useVettingStatus();
  const { toast } = useToast();
  const rosterState = rosterGateState(user, isVetted, vettingLoading);

  const fetchData = async (isCancelled?: () => boolean) => {
    try {
      const { data: membersData } = await supabase
        .from('team_members')
        .select('*')
        .eq('division', gameName);

      if (isCancelled?.()) return;

      if (membersData) {
        setTeamMembers(membersData);
      }

      const { data: headData } = await supabase
        .from('division_heads')
        .select('*')
        .eq('division', gameName)
        .single();

      if (isCancelled?.()) return;

      if (headData) {
        setDivisionHead(headData);
      }

      const { data: settingsData } = await supabase
        .from('team_settings')
        .select('*')
        .eq('division', gameName)
        .single();

      if (isCancelled?.()) return;

      if (settingsData) {
        setTeamSettings({
          team1_name: settingsData.team1_name || 'Team 1',
          team2_name: settingsData.team2_name || 'Team 2',
          team1_max_players: settingsData.team1_max_players || 5,
          team2_max_players: settingsData.team2_max_players || 5,
        });
      }
    } catch (error) {
      if (!isCancelled?.()) {
        console.error('Error fetching data:', error);
      }
    }
  };

  useEffect(() => {
    const gate = rosterGateState(user, isVetted, vettingLoading);

    if (gate === 'loading') {
      return;
    }

    if (gate !== 'ready') {
      setTeamMembers([]);
      setDivisionHead(null);
      setIsAdmin(false);
      return;
    }

    let cancelled = false;

    void fetchData(() => cancelled);
    void checkUserRole();

    return () => {
      cancelled = true;
    };
  }, [user, isVetted, vettingLoading, gameName]);

  const checkUserRole = async () => {
    if (!user) {
      setIsAdmin(false);
      return;
    }

    try {
      const { data } = await supabase
        .from('user_roles')
        .select('role, division')
        .eq('user_id', user.id);

      const hasAdminRole = data?.some((role) => role.role === 'admin');
      const hasDivisionHeadRole = data?.some(
        (role) => role.role === 'division_head' && role.division === gameName
      );

      setIsAdmin(isVetted && (hasAdminRole || hasDivisionHeadRole));
    } catch (error) {
      console.error('Error checking user role:', error);
      setIsAdmin(false);
    }
  };

  const addPlayer = async (teamNumber: number) => {
    if (!newPlayerName.trim() || !user) return;

    try {
      const { error } = await supabase.from('team_members').insert({
        username: newPlayerName.trim(),
        division: gameName,
        team_name: teamNumber === 1 ? teamSettings.team1_name : teamSettings.team2_name,
        team_number: teamNumber,
        created_by: user.id,
      });

      if (error) throw error;

      setNewPlayerName('');
      setEditingTeam(null);
      fetchData();

      toast({
        title: 'Player added successfully',
        description: `${newPlayerName} has been added to the team.`,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      toast({
        title: 'Error adding player',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const removePlayer = async (playerId: string) => {
    try {
      const { error } = await supabase.from('team_members').delete().eq('id', playerId);

      if (error) throw error;

      fetchData();

      toast({
        title: 'Player removed successfully',
        description: 'The player has been removed from the team.',
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      toast({
        title: 'Error removing player',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const team1Members = teamMembers.filter((member) => member.team_number === 1);
  const team2Members = teamMembers.filter((member) => member.team_number === 2);

  const renderTeamCard = (teamNumber: 1 | 2) => {
    const members = teamNumber === 1 ? team1Members : team2Members;
    const teamName = teamNumber === 1 ? teamSettings.team1_name : teamSettings.team2_name;
    const maxPlayers =
      teamNumber === 1 ? teamSettings.team1_max_players : teamSettings.team2_max_players;

    return (
      <SpotlightCard
        className="ntg-surface-card p-6 h-full"
        tint={accentColor}
        style={{ borderLeftWidth: 3, borderLeftColor: accentColor }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="text-brand-loam" size={20} />
            <h3 className="font-display text-xl font-bold text-brand-ash">{teamName}</h3>
          </div>
          <span className="brand-signal text-brand-dust">
            {members.length}/{maxPlayers}
          </span>
        </div>

        <div className="w-full h-1 bg-brand-stratum rounded-full mb-6 overflow-hidden">
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${(members.length / maxPlayers) * 100}%`,
              backgroundColor: accentColor,
            }}
          />
        </div>

        <div className="space-y-3 mb-6">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between rounded-lg bg-brand-stratum/50 border border-brand-line p-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                {member.is_captain && (
                  <Crown className="text-brand-clay shrink-0" size={16} aria-label="Captain" />
                )}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-brand-ash text-sm font-semibold shrink-0"
                  style={{ backgroundColor: `${accentColor}30` }}
                >
                  {member.username.charAt(0).toUpperCase()}
                </div>
                <span className="font-body text-brand-ash truncate">{member.username}</span>
                {member.is_captain && (
                  <span className="brand-signal text-brand-dust hidden sm:inline">Captain</span>
                )}
              </div>
              {isAdmin && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removePlayer(member.id)}
                  className="text-brand-dust hover:text-brand-ember opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                >
                  <X size={16} />
                </Button>
              )}
            </div>
          ))}

          {members.length === 0 && (
            <div className="text-center py-10 text-brand-dust">
              <Users size={40} className="mx-auto mb-3 opacity-30" />
              <p className="font-body text-sm">No players assigned yet</p>
            </div>
          )}
        </div>

        {isAdmin && (
          <div className="border-t border-brand-line pt-4">
            {editingTeam === teamNumber ? (
              <div className="flex gap-2">
                <Input
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  placeholder="Enter player name"
                  className="ntg-input text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && addPlayer(teamNumber)}
                />
                <Button
                  onClick={() => addPlayer(teamNumber)}
                  size="sm"
                  className="bg-brand-ember hover:bg-brand-taproot text-brand-ash"
                >
                  <Save size={16} />
                </Button>
                <Button
                  onClick={() => {
                    setEditingTeam(null);
                    setNewPlayerName('');
                  }}
                  variant="ghost"
                  size="sm"
                  className="text-brand-dust"
                >
                  <X size={16} />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => setEditingTeam(teamNumber)}
                variant="outline"
                size="sm"
                className="w-full border-brand-line text-brand-loam hover:bg-brand-stratum hover:text-brand-ash"
              >
                <Plus size={16} className="mr-2" />
                Add player
              </Button>
            )}
          </div>
        )}
      </SpotlightCard>
    );
  };

  return (
    <div className="min-h-screen bg-brand-soil pt-20">
      {/* Hero */}
      <div className="relative h-80 md:h-96 overflow-hidden border-b border-brand-line">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${gameImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-soil/95 via-brand-soil/75 to-brand-soil/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-soil to-transparent" />

        <div className="relative container mx-auto px-4 h-full flex items-end pb-10 z-10">
          <div className="max-w-3xl">
            <p className="brand-signal mb-2" style={{ color: accentColor }}>
              Founding branch — {designationCode}
            </p>
            <h1 className="brand-display text-5xl md:text-6xl font-bold text-brand-ash mb-4">
              {gameName}
            </h1>
            {formatLabel && (
              <p className="brand-signal text-brand-dust mb-4">{formatLabel}</p>
            )}
            <p className="font-body text-brand-loam text-lg leading-relaxed max-w-2xl">
              {gameDescription}
            </p>
          </div>
        </div>

        <div
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ backgroundColor: accentColor }}
          aria-hidden
        />
      </div>

      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {canShowRoster(user, isVetted, vettingLoading) && divisionHead && (
          <div className="mb-16 max-w-lg mx-auto">
            <div
              className="ntg-surface-card p-8 text-center"
              style={{ borderLeftWidth: 3, borderLeftColor: accentColor }}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Crown style={{ color: accentColor }} size={22} />
                <h3 className="font-display text-xl font-bold text-brand-ash">Division head</h3>
              </div>
              <h4 className="font-display text-lg font-semibold text-brand-ash mb-1">
                {divisionHead.display_name}
              </h4>
              <p className="brand-signal text-brand-dust">Leading {gameName}</p>
            </div>
          </div>
        )}

        <div className="space-y-8">
          <div className="text-center mb-12">
            <p className="brand-signal mb-3 text-brand-dust">Roster</p>
            <h2 className="brand-display text-3xl md:text-4xl font-bold text-brand-ash mb-4">
              Team roster
            </h2>
            {(() => {
              switch (rosterState) {
                case 'loading':
                  return null;
                case 'signed-out':
                  return (
                    <p className="font-body text-brand-loam max-w-lg mx-auto">
                      Sign in to view the team roster after your account is approved.
                    </p>
                  );
                case 'unvetted':
                  return (
                    <p className="font-body text-brand-loam max-w-lg mx-auto">
                      Roster details are available to vetted members only. Complete your profile and
                      wait for admin approval.
                    </p>
                  );
                case 'ready':
                  return null;
                default: {
                  const _exhaustive: never = rosterState;
                  return _exhaustive;
                }
              }
            })()}
          </div>

          {canShowRoster(user, isVetted, vettingLoading) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
              {renderTeamCard(1)}
              {renderTeamCard(2)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameDivisionPage;
