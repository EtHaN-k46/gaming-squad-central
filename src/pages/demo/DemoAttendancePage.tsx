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
            className={`p-4 rounded-xl border text-left transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
              statusFilter === status
                ? ATTENDANCE_STATUS_CLASS[status]
                : 'border-zinc-800 bg-zinc-900/40'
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
            className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
              statusFilter === btn.value
                ? 'bg-zinc-100 text-zinc-900'
                : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
            }`}
          >
            {btn.label}
          </button>
        ))}
        <span className="w-px h-6 bg-zinc-800 self-center mx-1 hidden sm:block" />
        {(['all', 'Valorant', 'Apex Legends'] as DivisionFilter[]).map((div) => (
          <button
            key={div}
            type="button"
            onClick={() => setDivisionFilter(div)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 ${
              divisionFilter === div
                ? 'bg-red-600 text-white'
                : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
            }`}
          >
            {div === 'all' ? 'All divisions' : div}
          </button>
        ))}
      </Reveal>

      {groupedByEvent.length === 0 ? (
        <Reveal>
          <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl">
            <p className="text-zinc-400">No records match these filters.</p>
          </div>
        </Reveal>
      ) : (
        <div className="space-y-6">
          {groupedByEvent.map(([eventKey, rows], i) => (
            <Reveal key={eventKey} delay={i * 0.05}>
              <div className="rounded-2xl border border-zinc-800 overflow-hidden">
                <div className="px-5 py-3 bg-zinc-900/80 border-b border-zinc-800">
                  <h3 className="font-semibold text-zinc-200 text-sm">{eventKey}</h3>
                  <p className="text-xs text-zinc-500">{rows[0]?.division}</p>
                </div>
                <ul className="divide-y divide-zinc-800/80">
                  {rows.map((row) => (
                    <li
                      key={row.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 hover:bg-zinc-900/40 transition-colors"
                    >
                      <span className="font-medium text-sm">{row.player}</span>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${ATTENDANCE_STATUS_CLASS[row.status]}`}
                        >
                          {ATTENDANCE_STATUS_LABEL[row.status]}
                        </span>
                        {row.excuse && (
                          <span className="text-xs text-zinc-600 max-w-xs">{row.excuse}</span>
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
