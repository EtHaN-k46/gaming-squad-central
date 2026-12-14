import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useNavigate, useLocation } from 'react-router-dom';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import NotificationBanner from '@/components/NotificationBanner';
import PageShell from '@/components/layout/PageShell';
import LoadingScreen from '@/components/layout/LoadingScreen';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { ProfileSidebar } from '@/components/profile/ProfileSidebar';
import type { ProfileUpdateData } from '@/lib/validation/profile';

interface ProfileData {
  id: string;
  username: string;
  first_name: string;
  last_name: string;
  bio: string;
  avatar_url: string;
}

const Profile = () => {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const { vettingStatus, isVetted } = useVettingStatus();
  const redirectState = location.state as {
    requiresVetting?: boolean;
    from?: string;
  } | null;

  useEffect(() => {
    if (redirectState?.requiresVetting && vettingStatus === 'pending') {
      toast({
        title: 'Vetting required',
        description:
          'Team tools are available after an admin approves your account. You can update your profile here.',
      });
    }
  }, [redirectState?.requiresVetting, vettingStatus, toast]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileData>({
    id: '',
    username: '',
    first_name: '',
    last_name: '',
    bio: '',
    avatar_url: '',
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        // Data from DB is trusted but we still handle null values safely
        setProfile({
          id: data.id,
          username: data.username || '',
          first_name: data.first_name || '',
          last_name: data.last_name || '',
          bio: data.bio || '',
          avatar_url: data.avatar_url || '',
        });
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred';
      toast({
        title: 'Error loading profile',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpdate = (url: string) => {
    setProfile((prev) => ({ ...prev, avatar_url: url }));
  };

  const handleProfileUpdate = (data: ProfileUpdateData) => {
    setProfile((prev) => ({
      ...prev,
      username: data.username,
      first_name: data.first_name,
      last_name: data.last_name,
      bio: data.bio,
    }));
  };

  if (authLoading || loading) {
    return <LoadingScreen label="Loading profile..." />;
  }

  if (!user) {
    return null;
  }

  return (
    <PageShell title="Player profile" description="Manage your gaming profile and account details.">
      {!isVetted && vettingStatus === 'pending' && (
        <div className="mb-8 max-w-2xl">
          <NotificationBanner
            type="warning"
            dismissible={false}
            message="Your account is pending vetting. You can update your profile here until an admin approves you for team tools (calendar, attendance, rosters)."
          />
        </div>
      )}
      {!isVetted && vettingStatus === 'rejected' && (
        <div className="mb-8 max-w-2xl">
          <NotificationBanner
            type="error"
            dismissible={false}
            message="Your application was not approved at this time. Contact a division head or admin if you believe this is an error."
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="lg:col-span-1">
          <ProfileSidebar
            userId={user.id}
            email={user.email || ''}
            username={profile.username}
            firstName={profile.first_name}
            lastName={profile.last_name}
            avatarUrl={profile.avatar_url}
            onAvatarUpdate={handleAvatarUpdate}
          />
        </div>

        <div className="lg:col-span-2">
          <ProfileForm
            userId={user.id}
            initialData={{
              username: profile.username,
              first_name: profile.first_name,
              last_name: profile.last_name,
              bio: profile.bio,
              avatar_url: profile.avatar_url,
            }}
            onUpdate={handleProfileUpdate}
          />
        </div>
      </div>
    </PageShell>
  );
};

export default Profile;
