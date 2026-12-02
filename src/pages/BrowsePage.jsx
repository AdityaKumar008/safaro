// ============================================
// 01. IMPORTS
// ============================================
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PackageCard from '../components/trip/PackageCard';
import Button from '../components/ui/Button';
import {
  packages,
  TRIP_STYLES,
  GROUP_TYPES,
  DIFFICULTIES,
  BUDGET_RANGES,
  DURATION_RANGES,
} from '../data/mockData';
import { SearchIcon, SlidersIcon, CloseIcon, GavelIcon, MapPinIcon } from '../components/icons';
import './BrowsePage.css';

// ============================================
// 02. OPTIONS
// ============================================
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most booked' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'short', label: 'Shortest first' },
];

const REGIONS = [...new Set(packages.map((p) => p.region))].sort();
const STYLES_IN_USE = TRIP_STYLES.filter((s) => packages.some((p) => p.style === s));

const DEFAULT_FILTERS = {
  search: '',
  region: '',
  styles: [],
  budget: 'any',
  duration: 'any',
  difficulties: [],
  groupType: '',
};

// ============================================
// 03. HELPERS
// ============================================
function toggleInList(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function countActive(f) {
  return [
    f.search.trim() !== '',
    f.region !== '',
    f.styles.length > 0,
    f.budget !== 'any',
    f.duration !== 'any',
    f.difficulties.length > 0,
    f.groupType !== '',
  ].filter(Boolean).length;
}

// ============================================
// 04. COMPONENT
// ============================================
export default function BrowsePage() {
  const [searchParams] = useSearchParams();

  // Initial values can come from the landing-page search (?q=…&style=…)
  const [filters, setFilters] = useState(() => {
    const style = searchParams.get('style');
    return {
      ...DEFAULT_FILTERS,
      search: searchParams.get('q') ?? '',
      styles: style && TRIP_STYLES.includes(style) ? [style] : [],
    };
  });
  const [sortBy, setSortBy] = useState('popular');
  const [panelOpen, setPanelOpen] = useState(false);

  const update = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const resetFilters = () => setFilters(DEFAULT_FILTERS);
  const activeCount = countActive(filters);

  const results = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const budget = BUDGET_RANGES.find((b) => b.id === filters.budget) ?? BUDGET_RANGES[0];
    const duration = DURATION_RANGES.find((d) => d.id === filters.duration) ?? DURATION_RANGES[0];

    const list = packages.filter((p) => {
      if (q) {
        const haystack = [p.title, p.region, p.from, p.to, p.style, p.agency, ...p.tags].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.region && p.region !== filters.region) return false;
      if (filters.styles.length && !filters.styles.includes(p.style)) return false;
      if (p.price < budget.min || p.price > budget.max) return false;
      if (p.days < duration.min || p.days > duration.max) return false;
      if (filters.difficulties.length && !filters.difficulties.includes(p.difficulty)) return false;
      if (filters.groupType && !p.groupTypes.includes(filters.groupType)) return false;
      return true;
    });

    const sorters = {
      'price-low': (a, b) => a.price - b.price,
      'price-high': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      short: (a, b) => a.days - b.days || a.price - b.price,
      popular: (a, b) => b.bookings - a.bookings,
    };
    return [...list].sort(sorters[sortBy] ?? sorters.popular);
  }, [filters, sortBy]);

  return (
    <div className="browse">
      {/* ============================================
          HEADER
          ============================================ */}
      <header className="browse__header" data-reveal>
        <div className="container">
          <span className="eyebrow">Package marketplace</span>
          <h1 className="page-title">
            Explore trips from <span className="accent-italic">verified agencies</span>
          </h1>
          <p className="page-lede">
            Full itineraries, real inclusions and transparent ₹ pricing — filter by destination,
            budget, duration, style and who you&apos;re travelling with.
          </p>

          <div className="browse__search">
            <SearchIcon size={19} />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => update({ search: e.target.value })}
              placeholder="Search Spiti, beaches, trekking, an agency…"
              aria-label="Search trips"
            />
            {filters.search && (
              <button type="button" className="browse__search-clear" onClick={() => update({ search: '' })} aria-label="Clear search">
                <CloseIcon size={16} />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="container browse__layout">
        {/* ============================================
            FILTER PANEL
            ============================================ */}
        <aside className={`filters ${panelOpen ? 'filters--open' : ''}`} aria-label="Filters" id="filters-panel">
          <div className="filters__head">
            <h2>
              <SlidersIcon size={17} /> Filters
              {activeCount > 0 && <span className="filters__count">{activeCount}</span>}
            </h2>
            {activeCount > 0 && (
              <button type="button" className="filters__reset" onClick={resetFilters}>
                Reset all
              </button>
            )}
          </div>

          <div className="filters__group">
            <label className="field__label" htmlFor="filter-region">
              <MapPinIcon size={13} /> Destination
            </label>
            <select
              id="filter-region"
              className="field__input"
              value={filters.region}
              onChange={(e) => update({ region: e.target.value })}
            >
              <option value="">All of India</option>
              {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <fieldset className="filters__group">
            <legend className="field__label">Trip style</legend>
            <div className="chip-row">
              {STYLES_IN_USE.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="chip"
                  aria-pressed={filters.styles.includes(s)}
                  onClick={() => update({ styles: toggleInList(filters.styles, s) })}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="filters__group">
            <legend className="field__label">Budget per person</legend>
            <div className="chip-row">
              {BUDGET_RANGES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className="chip"
                  aria-pressed={filters.budget === b.id}
                  onClick={() => update({ budget: b.id })}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="filters__group">
            <legend className="field__label">Duration</legend>
            <div className="chip-row">
              {DURATION_RANGES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className="chip"
                  aria-pressed={filters.duration === d.id}
                  onClick={() => update({ duration: d.id })}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="filters__group">
            <legend className="field__label">Travelling as</legend>
            <div className="chip-row">
              <button
                type="button"
                className="chip"
                aria-pressed={filters.groupType === ''}
                onClick={() => update({ groupType: '' })}
              >
                Anyone
              </button>
              {GROUP_TYPES.map((g) => (
                <button
                  key={g}
                  type="button"
                  className="chip"
                  aria-pressed={filters.groupType === g}
                  onClick={() => update({ groupType: filters.groupType === g ? '' : g })}
                >
                  {g}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="filters__group">
            <legend className="field__label">Difficulty</legend>
            <div className="chip-row">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  className="chip"
                  aria-pressed={filters.difficulties.includes(d)}
                  onClick={() => update({ difficulties: toggleInList(filters.difficulties, d) })}
                >
                  {d}
                </button>
              ))}
            </div>
          </fieldset>

          <Button variant="ink" fullWidth className="filters__done" onClick={() => setPanelOpen(false)}>
            Show {results.length} {results.length === 1 ? 'trip' : 'trips'}
          </Button>
        </aside>

        {/* ============================================
            RESULTS
            ============================================ */}
        <section className="browse__results" aria-live="polite">
          <div className="browse__toolbar">
            <button
              type="button"
              className="browse__filter-toggle"
              onClick={() => setPanelOpen((v) => !v)}
              aria-expanded={panelOpen}
              aria-controls="filters-panel"
            >
              <SlidersIcon size={16} /> Filters
              {activeCount > 0 && <span className="filters__count">{activeCount}</span>}
            </button>

            <p className="browse__count">
              <strong>{results.length}</strong> {results.length === 1 ? 'trip' : 'trips'} found
            </p>

            <label className="browse__sort">
              <span>Sort</span>
              <select className="field__input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>
          </div>

          {results.length > 0 ? (
            <div className="browse__grid">
              {results.map((pkg, i) => (
                <PackageCard key={pkg.id} pkg={pkg} revealDelay={(i % 3) * 90} />
              ))}
            </div>
          ) : (
            <div className="browse__empty">
              <span className="browse__empty-stamp">No match</span>
              <h3>Nothing on the shelf for that — yet.</h3>
              <p>
                Loosen a filter, or post a custom trip request and let verified agencies
                build exactly this trip for you.
              </p>
              <div className="browse__empty-actions">
                <Button variant="outline" onClick={resetFilters}>Reset filters</Button>
                <Button as={Link} to="/group-request" variant="primary" icon={<GavelIcon size={16} />}>
                  Post a custom request
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
