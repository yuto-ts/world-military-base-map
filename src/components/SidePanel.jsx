import { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';

const REGIONS = ['asia_pacific', 'europe', 'middle_east', 'americas', 'africa'];
const BRANCHES = ['army', 'navy', 'air_force', 'marines', 'joint'];

const BRANCH_COLORS = {
  army: '#4ade80',
  navy: '#60a5fa',
  air_force: '#38bdf8',
  marines: '#f87171',
  joint: '#fbbf24',
};

export default function SidePanel({ bases, selectedBase, onBaseSelect, onFilteredBasesChange }) {
  const { lang, t, toggleLang } = useLanguage();
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const filteredBases = useMemo(() => {
    let result = bases;

    if (regionFilter !== 'all') {
      result = result.filter(b => b.region === regionFilter);
    }
    if (branchFilter !== 'all') {
      result = result.filter(b => b.branch === branchFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(b =>
        b.name.en.toLowerCase().includes(q) ||
        b.name.ja.includes(q) ||
        b.country.en.toLowerCase().includes(q) ||
        b.country.ja.includes(q)
      );
    }

    return result;
  }, [bases, regionFilter, branchFilter, search]);

  useMemo(() => {
    onFilteredBasesChange(filteredBases);
  }, [filteredBases, onFilteredBasesChange]);

  const handleBaseClick = (base) => {
    onBaseSelect(base);
    setExpandedId(prev => prev === base.id ? null : base.id);
  };

  return (
    <div className="side-panel">
      <div className="panel-header">
        <h1 className="panel-title">{t.title}</h1>
        <button className="lang-toggle" onClick={toggleLang}>
          {t.toggleLang}
        </button>
      </div>

      <div className="panel-filters">
        <input
          type="text"
          className="search-input"
          placeholder={t.searchPlaceholder}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="filter-row">
          <select
            className="filter-select"
            value={regionFilter}
            onChange={e => setRegionFilter(e.target.value)}
          >
            <option value="all">{t.allRegions}</option>
            {REGIONS.map(r => (
              <option key={r} value={r}>{t.regions[r]}</option>
            ))}
          </select>
          <select
            className="filter-select"
            value={branchFilter}
            onChange={e => setBranchFilter(e.target.value)}
          >
            <option value="all">{t.allBranches}</option>
            {BRANCHES.map(b => (
              <option key={b} value={b}>{t.branches[b]}</option>
            ))}
          </select>
        </div>
        <div className="bases-count">{t.basesCount(filteredBases.length)}</div>
      </div>

      <div className="base-list">
        {filteredBases.length === 0 ? (
          <div className="no-results">{t.noResults}</div>
        ) : (
          filteredBases.map(base => (
            <div
              key={base.id}
              className={`base-item ${selectedBase?.id === base.id ? 'selected' : ''}`}
              onClick={() => handleBaseClick(base)}
            >
              <div className="base-item-header">
                <span
                  className="branch-dot"
                  style={{ backgroundColor: BRANCH_COLORS[base.branch] }}
                />
                <div className="base-item-info">
                  <span className="base-name">{base.name[lang]}</span>
                  <span className="base-country">{base.country[lang]}</span>
                </div>
                <span className={`branch-badge branch-${base.branch}`}>
                  {t.branches[base.branch]}
                </span>
              </div>
              {expandedId === base.id && (
                <div className="base-detail">
                  <p className="base-description">{base.description[lang]}</p>
                  <div className="base-meta">
                    <div className="meta-row">
                      <span className="meta-label">{t.address}:</span>
                      <span className="meta-value">{base.address[lang]}</span>
                    </div>
                    <div className="meta-row">
                      <span className="meta-label">{t.coordinates}:</span>
                      <span className="meta-value">{base.lat.toFixed(4)}, {base.lng.toFixed(4)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="panel-legend">
        {BRANCHES.map(b => (
          <div key={b} className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: BRANCH_COLORS[b] }} />
            <span className="legend-label">{t.branches[b]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
