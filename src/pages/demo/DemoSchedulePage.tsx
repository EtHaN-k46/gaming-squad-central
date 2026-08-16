import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import gsap from 'gsap';
import DemoPageHeader from '@/components/demo/DemoPageHeader';
import Reveal from '@/components/demo/Reveal';
import {
  DEMO_EVENTS,
  EVENT_TYPE_LABEL,
  type DemoEvent,
} from '@/demo/mockData';
import {
  divisionColor,
  formatDateKey,
  formatDemoDate,
  formatDemoTime,
} from '@/demo/demoUtils';

type DivisionFilter = 'all' | 'Valorant' | 'Apex Legends';

const DemoSchedulePage = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1));
  const [selectedDate, setSelectedDate] = useState<string | null>('2026-08-18');
  const [selectedEvent, setSelectedEvent] = useState<DemoEvent | null>(null);
  const [divisionFilter, setDivisionFilter] = useState<DivisionFilter>('all');
  const detailRef = useRef<HTMLDivElement>(null);

  const filteredEvents = useMemo(
    () =>
      DEMO_EVENTS.filter(
        (e) => divisionFilter === 'all' || e.division === divisionFilter
      ),
    [divisionFilter]
  );

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();
  const monthYear = currentDate.toLocaleDateString('en-ZA', {
    month: 'long',
    year: 'numeric',
  });

  const getEventsForDate = (day: number) => {
    const key = formatDateKey(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );
    return filteredEvents.filter((e) => e.event_date === key);
  };

  const selectedDayEvents = selectedDate
    ? filteredEvents.filter((e) => e.event_date === selectedDate)
    : [];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!selectedEvent || !detailRef.current || reduced) return;

    gsap.fromTo(
      detailRef.current,
      { opacity: 0, x: 24 },
      { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' }
    );
  }, [selectedEvent]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + (direction === 'next' ? 1 : -1),
        1
      )
    );
    setSelectedEvent(null);
  };

  const handleDayClick = (day: number) => {
    const key = formatDateKey(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );
    setSelectedDate(key);
    setSelectedEvent(null);
  };

  const filterButtons: { value: DivisionFilter; label: string }[] = [
    { value: 'all', label: 'All divisions' },
    { value: 'Valorant', label: 'Valorant' },
    { value: 'Apex Legends', label: 'Apex' },
  ];

  return (
    <div>
      <DemoPageHeader
        title="Schedule and calendar"
        description="Month view with division filters, day selection, and event detail. All times in SAST. Mock data only."
      />

      <Reveal className="flex flex-wrap gap-2 mb-8">
        {filterButtons.map((btn) => (
          <button
            key={btn.value}
            type="button"
            onClick={() => {
              setDivisionFilter(btn.value);
              setSelectedEvent(null);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
              divisionFilter === btn.value
                ? 'bg-brand-ember text-brand-ash'
                : 'bg-brand-bedrock text-brand-loam border border-brand-line hover:border-brand-loam/30'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Reveal className="xl:col-span-2">
          <div className="rounded-2xl border border-brand-line bg-brand-bedrock/40 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-line bg-brand-bedrock/80">
              <button
                type="button"
                onClick={() => navigateMonth('prev')}
                className="p-2 rounded-lg text-brand-loam hover:text-brand-ash hover:bg-brand-stratum transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-bold">{monthYear}</h2>
              <button
                type="button"
                onClick={() => navigateMonth('next')}
                className="p-2 rounded-lg text-brand-loam hover:text-brand-ash hover:bg-brand-stratum transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 md:p-6">
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs font-medium text-brand-dust py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfMonth }, (_, i) => (
                  <div key={`empty-${i}`} className="min-h-[4.5rem] p-1" />
                ))}

                {Array.from({ length: daysInMonth }, (_, index) => {
                  const day = index + 1;
                  const dateKey = formatDateKey(
                    currentDate.getFullYear(),
                    currentDate.getMonth(),
                    day
                  );
                  const dayEvents = getEventsForDate(day);
                  const isSelected = selectedDate === dateKey;
                  const isToday = dateKey === '2026-08-16';

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleDayClick(day)}
                      className={`min-h-[4.5rem] p-2 rounded-lg border text-left transition-all duration-200 hover:-translate-y-px active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
                        isSelected
                          ? 'border-brand-ember/60 bg-brand-ember/10'
                          : isToday
                            ? 'border-amber-500/40 bg-amber-500/5'
                            : 'border-brand-line bg-brand-soil/50 hover:border-brand-line'
                      }`}
                    >
                      <span className="text-sm font-mono text-brand-loam">{day}</span>
                      <div className="mt-1 space-y-1">
                        {dayEvents.slice(0, 2).map((ev) => (
                          <span
                            key={ev.id}
                            className="block w-full truncate text-[10px] px-1 py-0.5 rounded"
                            style={{
                              backgroundColor: `${divisionColor(ev.division)}22`,
                              color: divisionColor(ev.division),
                            }}
                          >
                            {ev.title}
                          </span>
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="text-[10px] text-brand-dust">
                            +{dayEvents.length - 2} more
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="space-y-4">
          <Reveal>
            <div className="rounded-2xl border border-brand-line bg-brand-bedrock/40 p-5">
              <h3 className="font-semibold text-brand-ash mb-1">
                {selectedDate ? formatDemoDate(selectedDate) : 'Select a day'}
              </h3>
              <p className="text-sm text-brand-dust mb-4">
                {selectedDayEvents.length} event
                {selectedDayEvents.length !== 1 ? 's' : ''} on this day
              </p>

              {selectedDayEvents.length === 0 ? (
                <p className="text-sm text-brand-dust py-4 text-center border border-dashed border-brand-line rounded-lg">
                  No events for this filter. Try another day or division.
                </p>
              ) : (
                <ul className="space-y-2">
                  {selectedDayEvents.map((event) => (
                    <li key={event.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(event)}
                        className={`w-full text-left p-3 rounded-lg border transition-all duration-200 hover:-translate-y-px active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50 ${
                          selectedEvent?.id === event.id
                            ? 'border-brand-ember/50 bg-brand-ember/10'
                            : 'border-brand-line bg-brand-soil/50 hover:border-brand-line'
                        }`}
                        style={{ borderLeftWidth: 3, borderLeftColor: divisionColor(event.division) }}
                      >
                        <p className="font-medium text-sm text-brand-ash">{event.title}</p>
                        <p className="text-xs text-brand-dust mt-0.5">
                          {formatDemoTime(event.event_time)} SAST
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          {selectedEvent && (
            <div
              ref={detailRef}
              className="rounded-2xl border border-brand-line bg-brand-bedrock/60 p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full border mb-2 inline-block"
                    style={{
                      color: divisionColor(selectedEvent.division),
                      borderColor: `${divisionColor(selectedEvent.division)}40`,
                      backgroundColor: `${divisionColor(selectedEvent.division)}15`,
                    }}
                  >
                    {selectedEvent.division}
                  </span>
                  <h3 className="text-lg font-bold text-brand-ash">{selectedEvent.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="p-1.5 rounded-lg text-brand-dust hover:text-brand-ash hover:bg-brand-stratum transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-ember/50"
                  aria-label="Close event detail"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-brand-dust text-xs mb-0.5">Type</dt>
                  <dd className="text-brand-loam">{EVENT_TYPE_LABEL[selectedEvent.type]}</dd>
                </div>
                <div>
                  <dt className="text-brand-dust text-xs mb-0.5">When</dt>
                  <dd className="font-mono text-brand-loam">
                    {formatDemoDate(selectedEvent.event_date)} at{' '}
                    {formatDemoTime(selectedEvent.event_time)} SAST
                  </dd>
                </div>
                {selectedEvent.location && (
                  <div>
                    <dt className="text-brand-dust text-xs mb-0.5">Location</dt>
                    <dd className="text-brand-loam flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-dust" aria-hidden />
                      {selectedEvent.location}
                    </dd>
                  </div>
                )}
                {selectedEvent.description && (
                  <div>
                    <dt className="text-brand-dust text-xs mb-0.5">Notes</dt>
                    <dd className="text-brand-loam leading-relaxed">
                      {selectedEvent.description}
                    </dd>
                  </div>
                )}
              </dl>

              <p className="mt-4 pt-4 border-t border-brand-line text-xs text-brand-dust">
                Demo only. Check-in window T-5 to T+0 in production.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DemoSchedulePage;
