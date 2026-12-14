import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

export type VettingStatus = 'pending' | 'approved' | 'rejected';

interface VettingState {
  vettingStatus: VettingStatus | null;
  isVetted: boolean;
  loading: boolean;
}

export const useVettingStatus = (): VettingState => {
  const { user, loading: authLoading } = useAuth();
  const [vettingStatus, setVettingStatus] = useState<VettingStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      setVettingStatus(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const fetchVettingStatus = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from('profiles')
        .select('vetting_status')
        .eq('id', user.id)
        .maybeSingle();

      if (cancelled) {
        return;
      }

      if (error) {
        console.warn('Could not load vetting status:', error.message);
        setVettingStatus('pending');
      } else {
        setVettingStatus(data?.vetting_status ?? 'pending');
      }

      setLoading(false);
    };

    void fetchVettingStatus();

    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  return {
    vettingStatus,
    isVetted: vettingStatus === 'approved',
    loading: authLoading || loading,
  };
};
