import { useSeason } from '@/contexts/SeasonContext';
import { SEASONS, SEASON_ORDER } from '@/lib/seasons';

const SeasonSwitcher = () => {
  const { season, setSeason } = useSeason();

  return (
    <div>
      <p className="brand-signal mb-3">Season</p>
      <div role="group" aria-label="Season theme" className="inline-flex flex-wrap gap-2">
        {SEASON_ORDER.map((id) => {
          const isSelected = season === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSeason(id)}
              className={`ntg-btn-ghost px-3 py-1.5 text-xs${isSelected ? ' is-selected' : ''}`}
            >
              {SEASONS[id].label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SeasonSwitcher;
