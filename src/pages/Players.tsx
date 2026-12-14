import React, { useState, useEffect } from 'react';
import { Users, Crown, Shield, Edit, Plus, Save, X, Trash2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useUserRole } from '@/hooks/useUserRole';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import TeamNameEditor from '@/components/TeamNameEditor';
import DivisionHeadManager from '@/components/DivisionHeadManager';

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

const Players = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [teamSettings, setTeamSettings] = useState<TeamSettings[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [editingPlayer, setEditingPlayer] = useState<TeamMember | null>(null);
  const [isAddingPlayer, setIsAddingPlayer] = useState<{division: string, team: number} | null>(null);
  const [newPlayerData, setNewPlayerData] = useState({
    username: '',
    discord: '',
    twitch: '',
    twitter: '',
    youtube: '',
    instagram: '',
    is_captain: false,
  });
  
  const { user } = useAuth();
  const { role, userDivision, canManageEvents } = useUserRole();
  const { toast } = useToast();

  const divisions = ['Apex Legends', 'Valorant', 'Call of Duty', 'Siege X', 'Call of Duty Mobile'];
  
  const gameColors = {
    'Apex Legends': 'from-brand-clay to-brand-taproot',
    'Valorant': 'from-brand-ember to-brand-taproot',
    'Call of Duty': 'from-green-600 to-green-800',
    'Siege X': 'from-blue-600 to-blue-800',
    'Call of Duty Mobile': 'from-purple-600 to-purple-800'
  };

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

      const membersWithDefaults = (membersData || []).map(member => ({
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
      const defaultSettings = divisions.map(division => {
        const existingSetting = settings.find(s => s.division === division);
        return existingSetting || {
          division,
          team1_max_players: 5,
          team2_max_players: 5,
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

  const getFilteredMembers = () => {
    if (selectedDivision === 'all') return teamMembers;
    return teamMembers.filter(member => member.division === selectedDivision);
  };

  const getTeamsByDivision = (division: string) => {
    const divisionMembers = teamMembers.filter(member => member.division === division);
    const team1 = divisionMembers.filter(member => member.team_number === 1);
    const team2 = divisionMembers.filter(member => member.team_number === 2);
    return { team1, team2 };
  };

  const getTeamSettings = (division: string) => {
    return teamSettings.find(setting => setting.division === division) || {
      division,
      team1_max_players: 5,
      team2_max_players: 5,
      team1_name: 'Team 1',
      team2_name: 'Team 2'
    };
  };

  const canEditDivision = (division: string) => {
    if (role === 'admin') return true;
    if (role === 'division_head') {
      return userDivision?.toLowerCase() === division.toLowerCase();
    }
    return false;
  };

  const addPlayer = async (division: string, teamNumber: number) => {
    if (!newPlayerData.username.trim() || !user) return;

    try {
      const teamSettings = getTeamSettings(division);
      const teamName = teamNumber === 1 ? teamSettings.team1_name : teamSettings.team2_name;

      const { error } = await supabase
        .from('team_members')
        .insert({
          username: newPlayerData.username.trim(),
          division: division,
          team_name: teamName,
          team_number: teamNumber,
          discord: newPlayerData.discord || null,
          twitch: newPlayerData.twitch || null,
          twitter: newPlayerData.twitter || null,
          youtube: newPlayerData.youtube || null,
          instagram: newPlayerData.instagram || null,
          is_captain: newPlayerData.is_captain,
          created_by: user.id
        });

      if (error) throw error;

      setNewPlayerData({
        username: '',
        discord: '',
        twitch: '',
        twitter: '',
        youtube: '',
        instagram: '',
        is_captain: false,
      });
      setIsAddingPlayer(null);
      fetchData();
      
      toast({
        title: "Player added successfully",
        description: `${newPlayerData.username} has been added to ${teamName}.`,
      });
    } catch (error: any) {
      toast({
        title: "Error adding player",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const updatePlayer = async () => {
    if (!editingPlayer || !user) return;

    try {
      const { error } = await supabase
        .from('team_members')
        .update({
          username: editingPlayer.username,
          discord: editingPlayer.discord || null,
          twitch: editingPlayer.twitch || null,
          twitter: editingPlayer.twitter || null,
          youtube: editingPlayer.youtube || null,
          instagram: editingPlayer.instagram || null,
          is_captain: editingPlayer.is_captain,
        })
        .eq('id', editingPlayer.id);

      if (error) throw error;

      setEditingPlayer(null);
      fetchData();
      
      toast({
        title: "Player updated successfully",
        description: `${editingPlayer.username} has been updated.`,
      });
    } catch (error: any) {
      toast({
        title: "Error updating player",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const removePlayer = async (playerId: string, playerName: string) => {
    try {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', playerId);

      if (error) throw error;

      fetchData();
      
      toast({
        title: "Player removed successfully",
        description: `${playerName} has been removed from the team.`,
      });
    } catch (error: any) {
      toast({
        title: "Error removing player",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-soil pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-ember border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="brand-display text-brand-ash text-xl">Loading rosters</p>
          <p className="brand-signal text-brand-dust text-sm mt-2">Fetching team data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-soil pt-20">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <header className="text-center mb-12">
          <p className="brand-signal text-brand-dust mb-3">ROSTERS · NTA—VAL · NTA—APX</p>
          <h1 className="brand-display text-4xl md:text-5xl font-bold text-brand-ash mb-4">
            Division rosters
          </h1>
          <p className="text-brand-loam text-lg max-w-3xl mx-auto leading-relaxed">
            Players across active divisions and competitive teams.
          </p>
        </header>

        {/* Division filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedDivision('all')}
            className={`px-6 py-3 rounded-lg font-display text-sm uppercase tracking-wide transition-all duration-200 ${
              selectedDivision === 'all'
                ? 'ntg-btn-primary'
                : 'ntg-btn-ghost'
            }`}
          >
            All divisions
          </button>
          {divisions.map((division) => {
            const isActive = selectedDivision === division;
            const gameColor = gameColors[division as keyof typeof gameColors];

            return (
              <button
                key={division}
                onClick={() => setSelectedDivision(division)}
                className={`px-6 py-3 rounded-lg font-display text-sm uppercase tracking-wide transition-all duration-200 ${
                  isActive
                    ? `bg-gradient-to-r ${gameColor} text-brand-ash`
                    : 'ntg-btn-ghost'
                }`}
              >
                {division}
              </button>
            );
          })}
        </div>

        {/* Admin/Division Head Management */}
        {user && canManageEvents && (
          <DivisionHeadManager isAdmin={role === 'admin'} />
        )}

        {/* Teams Display */}
        <div className="space-y-12">
          {(selectedDivision === 'all' ? divisions : [selectedDivision]).map((division, divisionIndex) => {
            const { team1, team2 } = getTeamsByDivision(division);
            const settings = getTeamSettings(division);
            
            if (team1.length === 0 && team2.length === 0) return null;

            return (
              <div
                key={division}
                className="animate-fade-in"
                style={{ animationDelay: `${divisionIndex * 0.1}s` }}
              >
                <div className={`bg-gradient-to-r ${gameColors[division as keyof typeof gameColors]} rounded-2xl p-1 mb-8 shadow-2xl transition-all duration-500 hover:shadow-3xl`}>
                  <div className="bg-brand-bedrock rounded-xl p-8 relative overflow-hidden border border-brand-line">
                    {/* Background Glow */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${gameColors[division as keyof typeof gameColors]} opacity-5 blur-2xl`} />
                    
                    <div className="relative z-10">
                      <h2 className="brand-display text-3xl font-bold text-brand-ash mb-8 text-center flex items-center justify-center group">
                        <Shield size={32} className="text-brand-ash mr-3 transition-transform duration-300 group-hover:scale-110" />
                        <span>{division}</span>
                      </h2>

                      {/* Team Name Editor for Division Heads and Admins */}
                      {user && canManageEvents && (
                        <TeamNameEditor 
                          division={division} 
                          canEdit={true}
                        />
                      )}

                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Team 1 */}
                        <div className="group bg-gradient-to-br from-zinc-900/60 to-zinc-800/40 rounded-2xl p-6 border border-brand-line/30 hover:border-gray-500/50 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden">
                          {/* Team Background Glow */}
                          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full blur-3xl" />
                          
                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                              <h3 className="text-2xl font-bold text-white flex items-center group-hover:text-blue-300 transition-colors duration-300">
                                <div className="relative mr-3">
                                  <Users size={24} className="transition-transform duration-300 group-hover:scale-110" />
                                  <div className="absolute inset-0 bg-blue-400 blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                                </div>
                                {settings.team1_name}
                              </h3>
                              <div className="flex flex-col items-end">
                                <span className="text-brand-loam text-sm font-medium mb-1">
                                  {team1.length}/{settings.team1_max_players} players
                                </span>
                                <div className="w-20 h-3 bg-zinc-800 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full bg-gradient-to-r ${gameColors[division as keyof typeof gameColors]} transition-all duration-500`}
                                    style={{ width: `${(team1.length / settings.team1_max_players) * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              {team1.map((member, index) => (
                                <div
                                  key={member.id}
                                  className="bg-gradient-to-r from-gray-700/60 to-zinc-700/40 rounded-xl p-5 hover:from-gray-600/60 hover:to-gray-500/40 transition-all duration-300 hover:scale-105 group/member border border-brand-line/30"
                                  style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center">
                                      {member.is_captain && (
                                        <div className="relative mr-3">
                                          <Crown className="text-yellow-400 animate-pulse" size={18} />
                                          <div className="absolute inset-0 bg-yellow-400 blur-md opacity-30" />
                                        </div>
                                      )}
                                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 group-hover/member:scale-110 transition-transform duration-300">
                                        {member.username.charAt(0).toUpperCase()}
                                      </div>
                                      <div>
                                        <span className="text-white font-semibold text-lg group-hover/member:text-blue-300 transition-colors duration-300">
                                          {member.username}
                                        </span>
                                        {member.is_captain && (
                                          <span className="block text-yellow-400 text-xs font-medium">Team Captain</span>
                                        )}
                                      </div>
                                    </div>
                                    {canEditDivision(division) && (
                                      <div className="flex gap-2">
                                        <Dialog>
                                          <DialogTrigger asChild>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              onClick={() => setEditingPlayer(member)}
                                              className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/30 opacity-0 group-hover/member:opacity-100 transition-all duration-300"
                                            >
                                              <Edit size={14} />
                                            </Button>
                                          </DialogTrigger>
                                          <DialogContent className="bg-brand-bedrock border-brand-line">
                                            <DialogHeader>
                                              <DialogTitle className="text-brand-ash brand-display">Edit Player</DialogTitle>
                                            </DialogHeader>
                                            <div className="space-y-4">
                                              <div>
                                                <Label htmlFor="edit-username" className="text-brand-loam">Username</Label>
                                                <Input
                                                  id="edit-username"
                                                  value={editingPlayer?.username || ''}
                                                  onChange={(e) => setEditingPlayer(prev => prev ? {...prev, username: e.target.value} : null)}
                                                  className="bg-zinc-900 border-brand-line text-brand-ash"
                                                />
                                              </div>
                                              <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                  <Label htmlFor="edit-discord" className="text-brand-loam">Discord</Label>
                                                  <Input
                                                    id="edit-discord"
                                                    value={editingPlayer?.discord || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, discord: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Discord username"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-twitch" className="text-brand-loam">Twitch</Label>
                                                  <Input
                                                    id="edit-twitch"
                                                    value={editingPlayer?.twitch || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, twitch: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Twitch username"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-twitter" className="text-brand-loam">Twitter</Label>
                                                  <Input
                                                    id="edit-twitter"
                                                    value={editingPlayer?.twitter || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, twitter: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Twitter handle"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-youtube" className="text-brand-loam">YouTube</Label>
                                                  <Input
                                                    id="edit-youtube"
                                                    value={editingPlayer?.youtube || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, youtube: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="YouTube channel"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-instagram" className="text-brand-loam">Instagram</Label>
                                                  <Input
                                                    id="edit-instagram"
                                                    value={editingPlayer?.instagram || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, instagram: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Instagram handle"
                                                  />
                                                </div>
                                              </div>
                                              <div className="flex items-center space-x-2">
                                                <Switch
                                                  id="edit-captain"
                                                  checked={editingPlayer?.is_captain || false}
                                                  onCheckedChange={(checked) => setEditingPlayer(prev => prev ? {...prev, is_captain: checked} : null)}
                                                />
                                                <Label htmlFor="edit-captain" className="text-brand-loam">Team Captain</Label>
                                              </div>
                                              <div className="flex gap-2">
                                                <Button onClick={updatePlayer} className="bg-green-600 hover:bg-green-700">
                                                  <Save size={16} className="mr-2" />
                                                  Save Changes
                                                </Button>
                                                <Button
                                                  variant="outline"
                                                  onClick={() => setEditingPlayer(null)}
                                                  className="border-brand-line text-brand-loam"
                                                >
                                                  Cancel
                                                </Button>
                                              </div>
                                            </div>
                                          </DialogContent>
                                        </Dialog>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => removePlayer(member.id, member.username)}
                                          className="text-brand-ember hover:text-brand-taproot hover:bg-red-900/30 opacity-0 group-hover/member:opacity-100 transition-all duration-300"
                                        >
                                          <Trash2 size={14} />
                                        </Button>
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-2 text-xs">
                                    {member.discord && (
                                      <span className="bg-indigo-600/30 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30 hover:bg-indigo-600/40 transition-colors duration-200">
                                        Discord
                                      </span>
                                    )}
                                    {member.twitch && (
                                      <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30 hover:bg-purple-600/40 transition-colors duration-200">
                                        Twitch
                                      </span>
                                    )}
                                    {member.twitter && (
                                      <span className="bg-blue-600/30 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 hover:bg-blue-600/40 transition-colors duration-200">
                                        Twitter
                                      </span>
                                    )}
                                    {member.youtube && (
                                      <span className="bg-red-600/30 text-red-300 px-3 py-1 rounded-full border border-red-500/30 hover:bg-red-600/40 transition-colors duration-200">
                                        YouTube
                                      </span>
                                    )}
                                    {member.instagram && (
                                      <span className="bg-pink-600/30 text-pink-300 px-3 py-1 rounded-full border border-pink-500/30 hover:bg-pink-600/40 transition-colors duration-200">
                                        Instagram
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                              
                              {team1.length === 0 && (
                                <div className="text-center py-16 text-brand-dust">
                                  <div className="relative">
                                    <Users size={80} className="mx-auto mb-6 opacity-20" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="w-20 h-20 border-2 border-brand-line border-dashed rounded-full animate-pulse" />
                                    </div>
                                  </div>
                                  <p className="text-lg font-semibold mb-2">No players assigned yet</p>
                                  <p className="text-sm text-brand-dust">Waiting for players to join {settings.team1_name}</p>
                                </div>
                              )}
                            </div>

                            {/* Add Player Button for Team 1 */}
                            {canEditDivision(division) && (
                              <div className="mt-6 pt-6 border-t border-brand-line/30">
                                <Dialog open={isAddingPlayer?.division === division && isAddingPlayer?.team === 1} onOpenChange={(open) => !open && setIsAddingPlayer(null)}>
                                  <DialogTrigger asChild>
                                    <Button
                                      onClick={() => setIsAddingPlayer({division, team: 1})}
                                      variant="outline"
                                      className="w-full border-brand-line/50 text-brand-loam hover:bg-brand-bedrock/50 hover:text-white transition-all duration-300"
                                    >
                                      <Plus size={16} className="mr-2" />
                                      Add Player to {settings.team1_name}
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="bg-brand-bedrock border-brand-line">
                                    <DialogHeader>
                                      <DialogTitle className="text-brand-ash brand-display">Add Player to {settings.team1_name}</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                      <div>
                                        <Label htmlFor="username" className="text-brand-loam">Username *</Label>
                                        <Input
                                          id="username"
                                          value={newPlayerData.username}
                                          onChange={(e) => setNewPlayerData(prev => ({...prev, username: e.target.value}))}
                                          className="bg-zinc-900 border-brand-line text-brand-ash"
                                          placeholder="Enter username"
                                        />
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <Label htmlFor="discord" className="text-brand-loam">Discord</Label>
                                          <Input
                                            id="discord"
                                            value={newPlayerData.discord}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, discord: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Discord username"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="twitch" className="text-brand-loam">Twitch</Label>
                                          <Input
                                            id="twitch"
                                            value={newPlayerData.twitch}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, twitch: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Twitch username"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="twitter" className="text-brand-loam">Twitter</Label>
                                          <Input
                                            id="twitter"
                                            value={newPlayerData.twitter}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, twitter: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Twitter handle"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="youtube" className="text-brand-loam">YouTube</Label>
                                          <Input
                                            id="youtube"
                                            value={newPlayerData.youtube}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, youtube: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="YouTube channel"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="instagram" className="text-brand-loam">Instagram</Label>
                                          <Input
                                            id="instagram"
                                            value={newPlayerData.instagram}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, instagram: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Instagram handle"
                                          />
                                        </div>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Switch
                                          id="captain"
                                          checked={newPlayerData.is_captain}
                                          onCheckedChange={(checked) => setNewPlayerData(prev => ({...prev, is_captain: checked}))}
                                        />
                                        <Label htmlFor="captain" className="text-brand-loam">Team Captain</Label>
                                      </div>
                                      <div className="flex gap-2">
                                        <Button
                                          onClick={() => addPlayer(division, 1)}
                                          disabled={!newPlayerData.username.trim()}
                                          className="bg-green-600 hover:bg-green-700"
                                        >
                                          <Save size={16} className="mr-2" />
                                          Add Player
                                        </Button>
                                        <Button
                                          variant="outline"
                                          onClick={() => setIsAddingPlayer(null)}
                                          className="border-brand-line text-brand-loam"
                                        >
                                          Cancel
                                        </Button>
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Team 2 */}
                        <div className="group bg-gradient-to-br from-zinc-900/60 to-zinc-800/40 rounded-2xl p-6 border border-brand-line/30 hover:border-gray-500/50 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden">
                          {/* Team Background Glow */}
                          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-3xl" />
                          
                          <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                              <h3 className="text-2xl font-bold text-white flex items-center group-hover:text-purple-300 transition-colors duration-300">
                                <div className="relative mr-3">
                                  <Users size={24} className="transition-transform duration-300 group-hover:scale-110" />
                                  <div className="absolute inset-0 bg-purple-400 blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                                </div>
                                {settings.team2_name}
                              </h3>
                              <div className="flex flex-col items-end">
                                <span className="text-brand-loam text-sm font-medium mb-1">
                                  {team2.length}/{settings.team2_max_players} players
                                </span>
                                <div className="w-20 h-3 bg-zinc-800 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full bg-gradient-to-r ${gameColors[division as keyof typeof gameColors]} transition-all duration-500`}
                                    style={{ width: `${(team2.length / settings.team2_max_players) * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                            
                            <div className="space-y-4">
                              {team2.map((member, index) => (
                                <div
                                  key={member.id}
                                  className="bg-gradient-to-r from-gray-700/60 to-zinc-700/40 rounded-xl p-5 hover:from-gray-600/60 hover:to-gray-500/40 transition-all duration-300 hover:scale-105 group/member border border-brand-line/30"
                                  style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center">
                                      {member.is_captain && (
                                        <div className="relative mr-3">
                                          <Crown className="text-yellow-400 animate-pulse" size={18} />
                                          <div className="absolute inset-0 bg-yellow-400 blur-md opacity-30" />
                                        </div>
                                      )}
                                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-red-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3 group-hover/member:scale-110 transition-transform duration-300">
                                        {member.username.charAt(0).toUpperCase()}
                                      </div>
                                      <div>
                                        <span className="text-white font-semibold text-lg group-hover/member:text-purple-300 transition-colors duration-300">
                                          {member.username}
                                        </span>
                                        {member.is_captain && (
                                          <span className="block text-yellow-400 text-xs font-medium">Team Captain</span>
                                        )}
                                      </div>
                                    </div>
                                    {canEditDivision(division) && (
                                      <div className="flex gap-2">
                                        <Dialog>
                                          <DialogTrigger asChild>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              onClick={() => setEditingPlayer(member)}
                                              className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/30 opacity-0 group-hover/member:opacity-100 transition-all duration-300"
                                            >
                                              <Edit size={14} />
                                            </Button>
                                          </DialogTrigger>
                                          <DialogContent className="bg-brand-bedrock border-brand-line">
                                            <DialogHeader>
                                              <DialogTitle className="text-brand-ash brand-display">Edit Player</DialogTitle>
                                            </DialogHeader>
                                            <div className="space-y-4">
                                              <div>
                                                <Label htmlFor="edit-username-2" className="text-brand-loam">Username</Label>
                                                <Input
                                                  id="edit-username-2"
                                                  value={editingPlayer?.username || ''}
                                                  onChange={(e) => setEditingPlayer(prev => prev ? {...prev, username: e.target.value} : null)}
                                                  className="bg-zinc-900 border-brand-line text-brand-ash"
                                                />
                                              </div>
                                              <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                  <Label htmlFor="edit-discord-2" className="text-brand-loam">Discord</Label>
                                                  <Input
                                                    id="edit-discord-2"
                                                    value={editingPlayer?.discord || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, discord: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Discord username"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-twitch-2" className="text-brand-loam">Twitch</Label>
                                                  <Input
                                                    id="edit-twitch-2"
                                                    value={editingPlayer?.twitch || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, twitch: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Twitch username"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-twitter-2" className="text-brand-loam">Twitter</Label>
                                                  <Input
                                                    id="edit-twitter-2"
                                                    value={editingPlayer?.twitter || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, twitter: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Twitter handle"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-youtube-2" className="text-brand-loam">YouTube</Label>
                                                  <Input
                                                    id="edit-youtube-2"
                                                    value={editingPlayer?.youtube || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, youtube: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="YouTube channel"
                                                  />
                                                </div>
                                                <div>
                                                  <Label htmlFor="edit-instagram-2" className="text-brand-loam">Instagram</Label>
                                                  <Input
                                                    id="edit-instagram-2"
                                                    value={editingPlayer?.instagram || ''}
                                                    onChange={(e) => setEditingPlayer(prev => prev ? {...prev, instagram: e.target.value} : null)}
                                                    className="bg-zinc-900 border-brand-line text-brand-ash"
                                                    placeholder="Instagram handle"
                                                  />
                                                </div>
                                              </div>
                                              <div className="flex items-center space-x-2">
                                                <Switch
                                                  id="edit-captain-2"
                                                  checked={editingPlayer?.is_captain || false}
                                                  onCheckedChange={(checked) => setEditingPlayer(prev => prev ? {...prev, is_captain: checked} : null)}
                                                />
                                                <Label htmlFor="edit-captain-2" className="text-brand-loam">Team Captain</Label>
                                              </div>
                                              <div className="flex gap-2">
                                                <Button onClick={updatePlayer} className="bg-green-600 hover:bg-green-700">
                                                  <Save size={16} className="mr-2" />
                                                  Save Changes
                                                </Button>
                                                <Button
                                                  variant="outline"
                                                  onClick={() => setEditingPlayer(null)}
                                                  className="border-brand-line text-brand-loam"
                                                >
                                                  Cancel
                                                </Button>
                                              </div>
                                            </div>
                                          </DialogContent>
                                        </Dialog>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => removePlayer(member.id, member.username)}
                                          className="text-brand-ember hover:text-brand-taproot hover:bg-red-900/30 opacity-0 group-hover/member:opacity-100 transition-all duration-300"
                                        >
                                          <Trash2 size={14} />
                                        </Button>
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-2 text-xs">
                                    {member.discord && (
                                      <span className="bg-indigo-600/30 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30 hover:bg-indigo-600/40 transition-colors duration-200">
                                        Discord
                                      </span>
                                    )}
                                    {member.twitch && (
                                      <span className="bg-purple-600/30 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30 hover:bg-purple-600/40 transition-colors duration-200">
                                        Twitch
                                      </span>
                                    )}
                                    {member.twitter && (
                                      <span className="bg-blue-600/30 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 hover:bg-blue-600/40 transition-colors duration-200">
                                        Twitter
                                      </span>
                                    )}
                                    {member.youtube && (
                                      <span className="bg-red-600/30 text-red-300 px-3 py-1 rounded-full border border-red-500/30 hover:bg-red-600/40 transition-colors duration-200">
                                        YouTube
                                      </span>
                                    )}
                                    {member.instagram && (
                                      <span className="bg-pink-600/30 text-pink-300 px-3 py-1 rounded-full border border-pink-500/30 hover:bg-pink-600/40 transition-colors duration-200">
                                        Instagram
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                              
                              {team2.length === 0 && (
                                <div className="text-center py-16 text-brand-dust">
                                  <div className="relative">
                                    <Users size={80} className="mx-auto mb-6 opacity-20" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="w-20 h-20 border-2 border-brand-line border-dashed rounded-full animate-pulse" />
                                    </div>
                                  </div>
                                  <p className="text-lg font-semibold mb-2">No players assigned yet</p>
                                  <p className="text-sm text-brand-dust">Waiting for players to join {settings.team2_name}</p>
                                </div>
                              )}
                            </div>

                            {/* Add Player Button for Team 2 */}
                            {canEditDivision(division) && (
                              <div className="mt-6 pt-6 border-t border-brand-line/30">
                                <Dialog open={isAddingPlayer?.division === division && isAddingPlayer?.team === 2} onOpenChange={(open) => !open && setIsAddingPlayer(null)}>
                                  <DialogTrigger asChild>
                                    <Button
                                      onClick={() => setIsAddingPlayer({division, team: 2})}
                                      variant="outline"
                                      className="w-full border-brand-line/50 text-brand-loam hover:bg-brand-bedrock/50 hover:text-white transition-all duration-300"
                                    >
                                      <Plus size={16} className="mr-2" />
                                      Add Player to {settings.team2_name}
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="bg-brand-bedrock border-brand-line">
                                    <DialogHeader>
                                      <DialogTitle className="text-brand-ash brand-display">Add Player to {settings.team2_name}</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                      <div>
                                        <Label htmlFor="username-2" className="text-brand-loam">Username *</Label>
                                        <Input
                                          id="username-2"
                                          value={newPlayerData.username}
                                          onChange={(e) => setNewPlayerData(prev => ({...prev, username: e.target.value}))}
                                          className="bg-zinc-900 border-brand-line text-brand-ash"
                                          placeholder="Enter username"
                                        />
                                      </div>
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <Label htmlFor="discord-2" className="text-brand-loam">Discord</Label>
                                          <Input
                                            id="discord-2"
                                            value={newPlayerData.discord}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, discord: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Discord username"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="twitch-2" className="text-brand-loam">Twitch</Label>
                                          <Input
                                            id="twitch-2"
                                            value={newPlayerData.twitch}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, twitch: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Twitch username"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="twitter-2" className="text-brand-loam">Twitter</Label>
                                          <Input
                                            id="twitter-2"
                                            value={newPlayerData.twitter}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, twitter: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Twitter handle"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="youtube-2" className="text-brand-loam">YouTube</Label>
                                          <Input
                                            id="youtube-2"
                                            value={newPlayerData.youtube}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, youtube: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="YouTube channel"
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="instagram-2" className="text-brand-loam">Instagram</Label>
                                          <Input
                                            id="instagram-2"
                                            value={newPlayerData.instagram}
                                            onChange={(e) => setNewPlayerData(prev => ({...prev, instagram: e.target.value}))}
                                            className="bg-zinc-900 border-brand-line text-brand-ash"
                                            placeholder="Instagram handle"
                                          />
                                        </div>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <Switch
                                          id="captain-2"
                                          checked={newPlayerData.is_captain}
                                          onCheckedChange={(checked) => setNewPlayerData(prev => ({...prev, is_captain: checked}))}
                                        />
                                        <Label htmlFor="captain-2" className="text-brand-loam">Team Captain</Label>
                                      </div>
                                      <div className="flex gap-2">
                                        <Button
                                          onClick={() => addPlayer(division, 2)}
                                          disabled={!newPlayerData.username.trim()}
                                          className="bg-green-600 hover:bg-green-700"
                                        >
                                          <Save size={16} className="mr-2" />
                                          Add Player
                                        </Button>
                                        <Button
                                          variant="outline"
                                          onClick={() => setIsAddingPlayer(null)}
                                          className="border-brand-line text-brand-loam"
                                        >
                                          Cancel
                                        </Button>
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {getFilteredMembers().length === 0 && selectedDivision !== 'all' && (
          <div className="text-center text-brand-loam py-20">
            <div className="relative">
              <Users size={96} className="mx-auto mb-6 opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border-2 border-brand-line border-dashed rounded-full animate-pulse" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">No Players in {selectedDivision}</h3>
            <p className="text-lg mb-2">This division doesn't have any players yet.</p>
            <p className="text-brand-dust">Check back later or contact division heads to add players.</p>
          </div>
        )}

        {teamMembers.length === 0 && selectedDivision === 'all' && (
          <div className="text-center text-brand-loam py-20">
            <div className="relative">
              <Users size={96} className="mx-auto mb-6 opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border-2 border-brand-line border-dashed rounded-full animate-pulse" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">No Players Yet</h3>
            <p className="text-lg mb-2">Team members will appear here once they're added.</p>
            <p className="text-brand-dust">Division heads can add players from their respective game pages.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Players;