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
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
              statusFilter === btn.value
                ? 'bg-red-600 text-white'
                : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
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
              <div className="text-center py-12 border border-dashed border-zinc-800 rounded-2xl">
                <p className="text-zinc-400">No applicants in this queue.</p>
              </div>
            </Reveal>
          ) : (
            filtered.map((applicant, i) => (
              <Reveal key={applicant.id} delay={i * 0.04}>
                <button
                  type="button"
                  onClick={() => setSelected(applicant)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 hover:-translate-y-px active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
                    selected?.id === applicant.id
                      ? 'border-red-600/50 bg-red-600/10'
                      : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{applicant.username}</p>
                      <p className="text-sm text-zinc-500">{applicant.divisionInterest}</p>
                    </div>
                    <VettingBadge status={applicant.status} />
                  </div>
                  <p className="text-xs text-zinc-600 font-mono mt-2">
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
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-zinc-50">{selected.username}</h2>
                    <p className="text-zinc-400 mt-1">{selected.divisionInterest}</p>
                  </div>
                  <VettingBadge status={selected.status} />
                </div>

                <dl className="space-y-4 text-sm mb-6">
                  <div>
                    <dt className="text-zinc-500 text-xs mb-1">Applied</dt>
                    <dd className="font-mono text-zinc-300">{selected.appliedAt}</dd>
                  </div>
                  {selected.note && (
                    <div>
                      <dt className="text-zinc-500 text-xs mb-1">Applicant note</dt>
                      <dd className="text-zinc-300 leading-relaxed">{selected.note}</dd>
                    </div>
                  )}
                </dl>

                {selected.status === 'pending' && (
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-zinc-800">
                    <span
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-emerald-600/20 text-emerald-400 border border-emerald-600/30"
                    >
                      Approve
                    </span>
                    <span
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-zinc-800 text-zinc-400 border border-zinc-700"
                    >
                      Reject
                    </span>
                    <span className="text-xs text-zinc-600 self-center ml-auto">
                      Demo only: buttons are non-functional
                    </span>
                  </div>
                )}

                {selected.status === 'approved' && (
                  <p className="text-sm text-emerald-400/80 pt-4 border-t border-zinc-800">
                    Approved applicants gain profile access and await roster placement.
                  </p>
                )}

                {selected.status === 'rejected' && (
                  <p className="text-sm text-zinc-500 pt-4 border-t border-zinc-800">
                    Rejected applicants remain on profile-only access.
                  </p>
                )}
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <div className="rounded-2xl border border-dashed border-zinc-800 p-12 text-center">
                <p className="text-zinc-500">Select an applicant to view details.</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
};

export default DemoVettingPage;
