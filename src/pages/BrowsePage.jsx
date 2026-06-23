// ============================================
// 01. IMPORTS
// ============================================
import { useState, useMemo } from 'react';
import PackageCard from '../components/trip/PackageCard';
import Button from '../components/ui/Button';
import { packages } from '../data/mockData';
import { SearchIcon, FilterIcon, MountainIcon } from '../components/icons';
import './BrowsePage.css';

// ============================================
// 02. FILTER OPTIONS
// ============================================
const DIFFICULTY_OPTIONS = ['All', 'Easy', 'Moderate', 'Challenging'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

// ============================================
// 03. COMPONENT
// ============================================
export default function BrowsePage() {
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const filteredPackages = useMemo(() => {
    let result = [...packages];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.region.toLowerCase().includes(q)
      );
    }

    if (difficulty !== 'All') {
      result = result.filter((p) => p.difficulty === difficulty);
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [search, difficulty, sortBy]);

  return (
    <div className="browse-page">
      {/* Header */}
      <div className="browse-header">
        <div className="container">
          <h1>Browse Trip Packages</h1>
          <p>Curated trips from verified Indian agencies — filter by difficulty, search by destination.</p>

          <div className="browse-search">
            <SearchIcon size={18} className="browse-search__icon" />
            <input
              type="text"
              placeholder="Search by destination or trip name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="browse-search__input"
            />
          </div>
        </div>
      </div>

      <div className="container browse-body">
        {/* Filters bar */}
        <div className="browse-filters">
          <div className="browse-filters__group">
            <span className="browse-filters__label">
              <FilterIcon size={14} />
              Difficulty
            </span>
            <div className="browse-filters__pills">
              {DIFFICULTY_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  className={`browse-filters__pill ${difficulty === opt ? 'browse-filters__pill--active' : ''}`}
                  onClick={() => setDifficulty(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="browse-filters__sort">
            <label htmlFor="sort-select">Sort by</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="browse-results-count">
          {filteredPackages.length} trip{filteredPackages.length !== 1 ? 's' : ''} found
        </p>

        {/* Results grid */}
        {filteredPackages.length > 0 ? (
          <div className="browse-grid">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="browse-empty">
            <MountainIcon size={40} />
            <h3>No trips match your filters</h3>
            <p>Try a different destination or reset your filters.</p>
            <Button variant="outline" onClick={() => { setSearch(''); setDifficulty('All'); }}>
              Reset filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}