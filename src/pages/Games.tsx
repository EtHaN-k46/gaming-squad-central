import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import LoadingScreen from '@/components/layout/LoadingScreen';
import PageShell from '@/components/layout/PageShell';
import Reveal from '@/components/motion/Reveal';
import { supabase } from '@/integrations/supabase/client';
import { MVP_DIVISIONS } from '@/lib/divisions';
import { useEffect, useState } from 'react';

interface TeamMember {
  id: string;
  division: string;
  team_name: string;
  username: string;
  team_number: number;
  is_captain: boolean;
}

const Games = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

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

      setTeamMembers(membersData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPlayerCountForDivision = (divisionName: string) =>
    teamMembers.filter((member) => member.division === divisionName).length;

  if (loading) {
    return <LoadingScreen label="Loading divisions..." />;
  }

  return (
    <PageShell
      title="Game divisions"
      description="Valorant and Apex Legends are active for the current MVP season."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {MVP_DIVISIONS.map((division, i) => {
          const playerCount = getPlayerCountForDivision(division.name);
          return (
            <Reveal key={division.slug} delay={i * 0.06}>
              <Link
                to={division.path}
                className="group block ntg-surface-card overflow-hidden transition-all duration-300 hover:-translate-y-px active:scale-[0.99]"
                style={{ borderLeftWidth: 3, borderLeftColor: division.colorHex }}
              >
                <div className="aspect-video relative overflow-hidden bg-brand-stratum">
                  <img
                    src={division.image}
                    alt={division.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-soil/90 via-brand-soil/20 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <p className="brand-signal mb-1" style={{ color: division.colorHex }}>
                      {division.code}
                    </p>
                    <h3 className="brand-display text-2xl font-bold text-brand-ash">
                      {division.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="font-body text-brand-loam text-sm mb-4 line-clamp-2 leading-relaxed">
                    {division.description}
                  </p>
                  <p className="brand-signal text-brand-dust mb-4">{division.format}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center brand-signal text-brand-dust text-[11px]">
                      <Users size={14} className="mr-2" aria-hidden />
                      {playerCount} rostered
                    </div>
                    <span
                      className="brand-signal text-[11px] group-hover:opacity-80 transition-opacity"
                      style={{ color: division.colorHex }}
                    >
                      View branch →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </PageShell>
  );
};

export default Games;
