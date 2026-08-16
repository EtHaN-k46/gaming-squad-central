import React from 'react';
import { AvatarUpload } from '@/components/AvatarUpload';

interface ProfileSidebarProps {
  userId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatarUrl: string;
  onAvatarUpdate: (url: string) => void;
}

/**
 * Profile sidebar component displaying user summary
 * All text content is rendered using React's safe JSX escaping
 */
export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  userId,
  email,
  username,
  firstName,
  lastName,
  avatarUrl,
  onAvatarUpdate,
}) => {
  // React's JSX automatically escapes these values, preventing XSS
  const displayName = username || 'Set username';
  const fullName =
    firstName || lastName
      ? `${firstName} ${lastName}`.trim()
      : 'Not set';

  return (
    <div className="ntg-surface-card p-6 sticky top-24">
      <div className="text-center mb-6">
        <AvatarUpload
          userId={userId}
          currentAvatarUrl={avatarUrl}
          onAvatarUpdate={onAvatarUpdate}
        />
        <h3 className="text-xl font-bold text-brand-ash mt-4">{displayName}</h3>
        <p className="brand-signal text-brand-dust mt-1">{email}</p>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-brand-ash font-semibold mb-2">Full Name</h4>
          <div className="bg-brand-stratum px-3 py-2 rounded-lg border border-brand-line">
            <span className="text-brand-loam">{fullName}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
