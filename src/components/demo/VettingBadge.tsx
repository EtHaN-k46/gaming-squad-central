import type { VettingStatus } from '@/demo/mockData';
import { BRAND } from '@/lib/brand';

const config: Record<
  VettingStatus,
  { dotColor: string; label: string }
> = {
  pending: { dotColor: '#F59E0B', label: 'PENDING · UNDER REVIEW' },
  approved: { dotColor: '#4ADE80', label: BRAND.voice.vettedChip },
  rejected: { dotColor: 'var(--brand-dust)', label: 'REJECTED · PROFILE ONLY' },
};

const VettingBadge = ({ status }: { status: VettingStatus }) => {
  const { dotColor, label } = config[status];

  return (
    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-brand-line bg-brand-bedrock/80 shrink-0">
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: dotColor }}
        aria-hidden
      />
      <span className="brand-signal text-[10px] text-brand-loam">{label}</span>
    </span>
  );
};

export default VettingBadge;
