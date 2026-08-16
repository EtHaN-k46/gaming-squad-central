import type { VettingStatus } from '@/demo/mockData';

const styles: Record<VettingStatus, string> = {
  pending: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  approved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  rejected: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
};

const VettingBadge = ({ status }: { status: VettingStatus }) => (
  <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${styles[status]}`}>
    {status}
  </span>
);

export default VettingBadge;
