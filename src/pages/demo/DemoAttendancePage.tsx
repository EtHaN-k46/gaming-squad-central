import { useMemo, useState } from 'react';
import DemoPageHeader from '@/components/demo/DemoPageHeader';
import Reveal from '@/components/demo/Reveal';
import {
  DEMO_ATTENDANCE,
  ATTENDANCE_STATUS_LABEL,
  ATTENDANCE_STATUS_CLASS,
  type AttendanceStatus,
} from '@/demo/mockData';

type StatusFilter = 'all' | AttendanceStatus;
type DivisionFilter = 'all' | 'Valorant' | 'Apex Legends';

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'present', label: 'Present' },
  { value: 'late', label: 'Late' },
  { value: 'mia', label: 'MIA' },
  { value: 'not_showing', label: 'Not showing' },
];

const DemoAttendancePage = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [divisionFilter, setDivisionFilter] = useState<DivisionFilter>('all');

  const filtered = useMemo(
    () =>
      DEMO_ATTENDANCE.filter((row) => {
        if (statusFilter !== 'all' && row.status !== statusFilter) return false;
        if (divisionFilter !== 'all' && row.division !== divisionFilter) return false;
        return true;
      }),
    [statusFilter, divisionFilter]
  );

  const stats = useMemo(() => {
    const counts = { present: 0, late: 0, mia: 0, not_showing: 0 };
    DEMO_ATTENDANCE.forEach((r) => {
      counts[r.status] += 1;
    });
    return counts;
  }, []);

  const groupedByEvent = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    filtered.forEach((row) => {
      const key = `${row.eventDate} · ${row.eventTitle}`;
      const list = map.get(key) ?? [];
      list.push(row);
      map.set(key, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div>
      <DemoPageHeader
        title="Attendance ledger"
        description="Filter by status and division. Grouped by event with DH-only not showing excuses in production."
      />

      <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {(Object.keys(stats) as AttendanceStatus[]).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`p-4 rounded-xl border text-left transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
              statusFilter === status
                ? ATTENDANCE_STATUS_CLASS[status]
                : 'border-brand-line bg-brand-bedrock/40'
            }`}
          >
            <p className="text-2xl font-bold font-mono">{stats[status]}</p>
            <p className="text-xs mt-1 opacity-80">{ATTENDANCE_STATUS_LABEL[status]}</p>
          </button>
        ))}
      </Reveal>

      <Reveal className="flex flex-wrap gap-2 mb-8">
        {STATUS_FILTERS.map((btn) => (
          <button
            key={btn.value}
            type="button"
            onClick={() => setStatusFilter(btn.value)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
              statusFilter === btn.value
                ? 'bg-brand-ember text-brand-ash'
                : 'bg-brand-bedrock text-brand-loam border border-brand-line'
            }`}
          >
            {btn.label}
          </button>
        ))}
        <span className="w-px h-6 bg-brand-line self-center mx-1 hidden sm:block" />
        {(['all', 'Valorant', 'Apex Legends'] as DivisionFilter[]).map((div) => (
          <button
            key={div}
            type="button"
            onClick={() => setDivisionFilter(div)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
              divisionFilter === div
                ? 'bg-brand-ember text-brand-ash'
                : 'bg-brand-bedrock text-brand-loam border border-brand-line'
            }`}
          >
            {div === 'all' ? 'All divisions' : div}
          </button>
        ))}
      </Reveal>

      {groupedByEvent.length === 0 ? (
        <Reveal>
          <div className="text-center py-16 border border-dashed border-brand-line rounded-2xl">
            <p className="text-brand-loam">No records match these filters.</p>
          </div>
        </Reveal>
      ) : (
        <div className="space-y-6">
          {groupedByEvent.map(([eventKey, rows], i) => (
            <Reveal key={eventKey} delay={i * 0.05}>
              <div className="rounded-2xl border border-brand-line overflow-hidden">
                <div className="px-5 py-3 bg-brand-bedrock/80 border-b border-brand-line">
                  <h3 className="font-semibold text-brand-loam text-sm">{eventKey}</h3>
                  <p className="text-xs text-brand-dust">{rows[0]?.division}</p>
                </div>
                <ul className="divide-y divide-brand-line/80">
                  {rows.map((row) => (
                    <li
                      key={row.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 hover:bg-brand-bedrock/40 transition-colors"
                    >
                      <span className="font-medium text-sm">{row.player}</span>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${ATTENDANCE_STATUS_CLASS[row.status]}`}
                        >
                          {ATTENDANCE_STATUS_LABEL[row.status]}
                        </span>
                        {row.excuse && (
                          <span className="text-xs text-brand-dust max-w-xs">{row.excuse}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
};

export default DemoAttendancePage;
