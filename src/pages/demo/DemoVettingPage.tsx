import { useMemo, useState } from 'react';
import DemoPageHeader from '@/components/demo/DemoPageHeader';
import Reveal from '@/components/demo/Reveal';
import VettingBadge from '@/components/demo/VettingBadge';
import {
  DEMO_VETTING_QUEUE,
  type DemoVettingApplicant,
  type VettingStatus,
} from '@/demo/mockData';

type StatusFilter = 'all' | VettingStatus;

const DemoVettingPage = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('pending');
  const [selected, setSelected] = useState<DemoVettingApplicant | null>(
    DEMO_VETTING_QUEUE.find((a) => a.status === 'pending') ?? null
  );

  const filtered = useMemo(
    () =>
      statusFilter === 'all'
        ? DEMO_VETTING_QUEUE
        : DEMO_VETTING_QUEUE.filter((a) => a.status === statusFilter),
    [statusFilter]
  );

  const counts = useMemo(() => {
    const c = { pending: 0, approved: 0, rejected: 0 };
    DEMO_VETTING_QUEUE.forEach((a) => {
      c[a.status] += 1;
    });
    return c;
  }, []);

  const filters: { value: StatusFilter; label: string; count?: number }[] = [
    { value: 'pending', label: 'Pending', count: counts.pending },
    { value: 'approved', label: 'Approved', count: counts.approved },
    { value: 'rejected', label: 'Rejected', count: counts.rejected },
    { value: 'all', label: 'All' },
  ];

  return (
    <div>
      <DemoPageHeader
        title="Vetting queue"
        description="Admin reviews applicants before ops access. Select an applicant to preview the detail panel."
      />

      <Reveal className="flex flex-wrap gap-2 mb-8">
        {filters.map((btn) => (
          <button
            key={btn.value}
            type="button"
            onClick={() => {
              setStatusFilter(btn.value);
              setSelected(null);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
              statusFilter === btn.value
                ? 'bg-brand-ember text-brand-ash'
                : 'bg-brand-bedrock text-brand-loam border border-brand-line'
            }`}
          >
            {btn.label}
            {btn.count !== undefined && (
              <span className="ml-1.5 text-xs opacity-70">({btn.count})</span>
            )}
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {filtered.length === 0 ? (
            <Reveal>
              <div className="text-center py-12 border border-dashed border-brand-line rounded-2xl">
                <p className="text-brand-loam">No applicants in this queue.</p>
              </div>
            </Reveal>
          ) : (
            filtered.map((applicant, i) => (
              <Reveal key={applicant.id} delay={i * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelected(applicant)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 hover:-translate-y-px active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
                    selected?.id === applicant.id
                      ? 'border-brand-ember/50 bg-brand-ember/10'
                      : 'border-brand-line bg-brand-bedrock/40 hover:border-brand-line'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{applicant.username}</p>
                      <p className="text-sm text-brand-dust">{applicant.divisionInterest}</p>
                    </div>
                    <VettingBadge status={applicant.status} />
                  </div>
                  <p className="text-xs text-brand-dust font-mono mt-2">
                    Applied {applicant.appliedAt}
                  </p>
                </button>
              </Reveal>
            ))
          )}
        </div>

        <div className="lg:col-span-3">
          {selected ? (
            <Reveal>
              <div className="ntg-surface-card p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-brand-ash">{selected.username}</h2>
                    <p className="text-brand-loam mt-1">{selected.divisionInterest}</p>
                  </div>
                  <VettingBadge status={selected.status} />
                </div>

                <dl className="space-y-4 text-sm mb-6">
                  <div>
                    <dt className="text-brand-dust text-xs mb-1">Applied</dt>
                    <dd className="font-mono text-brand-loam">{selected.appliedAt}</dd>
                  </div>
                  {selected.note && (
                    <div>
                      <dt className="text-brand-dust text-xs mb-1">Applicant note</dt>
                      <dd className="text-brand-loam leading-relaxed">{selected.note}</dd>
                    </div>
                  )}
                </dl>

                {selected.status === 'pending' && (
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-brand-line">
                    <span
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-emerald-600/20 text-emerald-400 border border-emerald-600/30"
                    >
                      Approve
                    </span>
                    <span
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-brand-stratum text-brand-loam border border-brand-line"
                    >
                      Reject
                    </span>
                    <span className="text-xs text-brand-dust self-center ml-auto">
                      Demo only: buttons are non-functional
                    </span>
                  </div>
                )}

                {selected.status === 'approved' && (
                  <p className="text-sm text-emerald-400/80 pt-4 border-t border-brand-line">
                    Approved applicants gain profile access and await roster placement.
                  </p>
                )}

                {selected.status === 'rejected' && (
                  <p className="text-sm text-brand-dust pt-4 border-t border-brand-line">
                    Rejected applicants remain on profile-only access.
                  </p>
                )}
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <div className="rounded-2xl border border-dashed border-brand-line p-12 text-center">
                <p className="text-brand-dust">Select an applicant to view details.</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
};

export default DemoVettingPage;
