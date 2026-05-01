import React, { useState, useEffect, useRef, useCallback } from 'react';
import { searchProducts, getSuggestions, getTrending, saveSearchHistory } from './utils/api';
import { useDebounce, formatPrice, getSessionId, platformConfig } from './utils/helpers';
import './styles/App.css';

// ─── Icons (inline SVG) ───────────────────────────────────────────────────────
const SearchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const StarIcon = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? '#FBBF24' : 'none'} stroke="#FBBF24" strokeWidth="2">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
  </svg>
);
const TrendIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
  </svg>
);
const FilterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
  </svg>
);
const SortIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/>
    <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);
const ExternalLinkIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
const HistoryIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/>
  </svg>
);
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

// ─── Stars Component ──────────────────────────────────────────────────────────
const Stars = ({ rating }) => (
  <span className="stars">
    {[1,2,3,4,5].map((i) => <StarIcon key={i} filled={i <= Math.round(rating)} />)}
    <span className="rating-val">{rating.toFixed(1)}</span>
  </span>
);

// ─── Product Card ─────────────────────────────────────────────────────────────
const ProductCard = ({ product, index }) => {
  const cfg = platformConfig[product.platform] || { label: product.platform, color: '#888', bg: '#f9f9f9', logo: '🛍️' };

  return (
    <div
      className={`product-card ${product.isCheapest ? 'badge-cheapest' : ''} ${product.isBestValue ? 'badge-value' : ''}`}
      style={{ '--platform-color': cfg.color, '--platform-bg': cfg.bg, animationDelay: `${index * 60}ms` }}
    >
      {product.isCheapest && <div className="badge badge-green">🏆 Lowest Price</div>}
      {product.isBestValue && !product.isCheapest && <div className="badge badge-blue">⭐ Best Value</div>}
      {product.discount > 0 && <div className="discount-pill">-{product.discount}%</div>}

      <div className="card-platform" style={{ background: cfg.bg }}>
        <span className="platform-logo">{cfg.logo}</span>
        <span className="platform-label" style={{ color: cfg.color }}>{cfg.label}</span>
        {!product.inStock && <span className="out-of-stock">Out of Stock</span>}
      </div>

      <div className="card-body">
        <div className="card-img-wrap">
          <img
            src={product.image}
            alt={product.name}
            className="card-img"
            loading="lazy"
            onError={(e) => { e.target.src = `https://placehold.co/200x200/f1f5f9/64748b?text=${encodeURIComponent(product.brand || 'Product')}`; }}
          />
        </div>

        <div className="card-info">
          <p className="card-brand">{product.brand}</p>
          <h3 className="card-name">{product.name}</h3>
          <Stars rating={product.rating} />
          <p className="review-count">{product.reviewCount?.toLocaleString()} reviews</p>

          <div className="price-block">
            <span className="price-main">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="price-original">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="buy-btn"
            style={{ background: cfg.color }}
          >
            Buy Now <ExternalLinkIcon />
          </a>
        </div>
      </div>
    </div>
  );
};

// ─── Skeleton Loader ──────────────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="product-card skeleton">
    <div className="sk-bar sk-platform" />
    <div className="card-body">
      <div className="sk-img" />
      <div className="card-info">
        <div className="sk-bar w60" />
        <div className="sk-bar w100" />
        <div className="sk-bar w80" />
        <div className="sk-bar w40 sk-price" />
        <div className="sk-bar sk-btn" />
      </div>
    </div>
  </div>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [trending, setTrending] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [filters, setFilters] = useState({ sort: 'price', platform: 'all', minPrice: '', maxPrice: '', minRating: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const searchRef = useRef(null);
  const sessionId = getSessionId();
  const debouncedQuery = useDebounce(query, 350);

  // Fetch trending on mount
  useEffect(() => {
    getTrending().then(setTrending).catch(() => {});
    const hist = JSON.parse(localStorage.getItem('spc_history') || '[]');
    setSearchHistory(hist);
  }, []);

  // Autocomplete
  useEffect(() => {
    if (debouncedQuery.length >= 2) {
      getSuggestions(debouncedQuery).then((s) => {
        setSuggestions(s || []);
        setShowSuggestions(true);
      });
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [debouncedQuery]);

  const doSearch = useCallback(async (q, extraFilters = {}) => {
    if (!q || q.trim().length < 2) return;
    setLoading(true);
    setError(null);
    setShowSuggestions(false);
    setHasSearched(true);

    const params = { ...filters, ...extraFilters };
    try {
      const data = await searchProducts(q, params);
      setResults(data);
      saveSearchHistory(q, data.total, sessionId);
      // Save to local history
      const hist = JSON.parse(localStorage.getItem('spc_history') || '[]');
      const updated = [q, ...hist.filter((h) => h !== q)].slice(0, 8);
      localStorage.setItem('spc_history', JSON.stringify(updated));
      setSearchHistory(updated);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch results. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters, sessionId]);

  const handleSuggestion = (s) => {
    setQuery(s);
    setShowSuggestions(false);
    doSearch(s);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') doSearch(query);
    if (e.key === 'Escape') setShowSuggestions(false);
  };

  const handleFilterChange = (key, val) => {
    const newFilters = { ...filters, [key]: val };
    setFilters(newFilters);
    if (results) doSearch(query, newFilters);
  };

  const platforms = ['all', 'amazon', 'flipkart', 'snapdeal', 'croma', 'reliance'];
  const sortOptions = [
    { value: 'price', label: 'Lowest Price' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'discount', label: 'Best Discount' },
    { value: 'value', label: 'Best Value' },
  ];

  return (
    <div className="app">
      {/* ── Animated background ── */}
      <div className="bg-orbs">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>

      {/* ── Header ── */}
      <header className="header">
        <div className="logo-wrap" onClick={() => { setHasSearched(false); setResults(null); setQuery(''); }}>
          <div className="logo-icon">💰</div>
          <div>
            <h1 className="logo-title">SmartPrice<span>Compare</span></h1>
            <p className="logo-tagline">Compare. Save. Shop Smart.</p>
          </div>
        </div>
        <div className="header-right">
          <div className="live-badge">● LIVE</div>
        </div>
      </header>

      {/* ── Hero / Search ── */}
      <section className={`hero ${hasSearched ? 'hero-compact' : ''}`}>
        {!hasSearched && (
          <div className="hero-text">
            <h2 className="hero-headline">
              Find the <span className="gradient-text">Best Price</span><br />
              Across Every Store
            </h2>
            <p className="hero-sub">Compare prices from Amazon, Flipkart, Croma, Snapdeal & more — instantly.</p>
          </div>
        )}

        {/* Search Bar */}
        <div className="search-container" ref={searchRef}>
          <div className="search-box">
            <span className="search-icon-left"><SearchIcon /></span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => query.length >= 2 && setShowSuggestions(true)}
              placeholder="Search for phones, laptops, TVs, appliances..."
              className="search-input"
              autoComplete="off"
            />
            {query && (
              <button className="clear-btn" onClick={() => { setQuery(''); setSuggestions([]); }}>
                <CloseIcon />
              </button>
            )}
            <button className="search-btn" onClick={() => doSearch(query)}>
              <SearchIcon /> <span>Search</span>
            </button>
          </div>

          {/* Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="suggestions-dropdown">
              {suggestions.map((s, i) => (
                <button key={i} className="suggestion-item" onClick={() => handleSuggestion(s)}>
                  <SearchIcon /> {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick filters row */}
        {!hasSearched && (
          <div className="quick-searches">
            {['iPhone 15', 'Samsung TV', 'Sony Headphones', 'Laptop', 'Smart Watch'].map((q) => (
              <button key={q} className="quick-chip" onClick={() => { setQuery(q); doSearch(q); }}>
                {q}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* ── Trending (only on landing) ── */}
      {!hasSearched && trending.length > 0 && (
        <section className="trending-section">
          <h3 className="section-title"><TrendIcon /> Trending Now</h3>
          <div className="trending-grid">
            {trending.slice(0, 8).map((t, i) => (
              <button key={i} className="trending-card" onClick={() => { setQuery(t.query); doSearch(t.query); }}>
                <span className="trending-rank">#{i + 1}</span>
                <div>
                  <p className="trending-name">{t.query}</p>
                  <p className="trending-meta">{t.category} · {t.searchCount.toLocaleString()} searches</p>
                </div>
                <TrendIcon />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Search History ── */}
      {!hasSearched && searchHistory.length > 0 && (
        <section className="history-section">
          <h3 className="section-title"><HistoryIcon /> Recent Searches</h3>
          <div className="history-chips">
            {searchHistory.map((h, i) => (
              <button key={i} className="history-chip" onClick={() => { setQuery(h); doSearch(h); }}>
                <HistoryIcon /> {h}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Results Area ── */}
      {hasSearched && (
        <section className="results-section">
          {/* Filters Bar */}
          <div className="filters-bar">
            <button className="filter-toggle-btn" onClick={() => setShowFilters(!showFilters)}>
              <FilterIcon /> Filters {showFilters ? '▲' : '▼'}
            </button>

            <div className="sort-row">
              <SortIcon />
              {sortOptions.map((o) => (
                <button
                  key={o.value}
                  className={`sort-btn ${filters.sort === o.value ? 'active' : ''}`}
                  onClick={() => handleFilterChange('sort', o.value)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          {showFilters && (
            <div className="filters-panel">
              <div className="filter-group">
                <label>Platform</label>
                <div className="platform-chips">
                  {platforms.map((p) => (
                    <button
                      key={p}
                      className={`platform-chip ${filters.platform === p ? 'active' : ''}`}
                      style={filters.platform === p && p !== 'all' ? { background: platformConfig[p]?.color, color: '#fff' } : {}}
                      onClick={() => handleFilterChange('platform', p)}
                    >
                      {p === 'all' ? 'All Platforms' : (platformConfig[p]?.logo + ' ' + platformConfig[p]?.label)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group">
                <label>Price Range (₹)</label>
                <div className="price-inputs">
                  <input type="number" placeholder="Min" value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} className="price-input" />
                  <span>—</span>
                  <input type="number" placeholder="Max" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} className="price-input" />
                  <button className="apply-btn" onClick={() => doSearch(query)}>Apply</button>
                </div>
              </div>
              <div className="filter-group">
                <label>Minimum Rating</label>
                <div className="rating-btns">
                  {['', '3', '4', '4.5'].map((r) => (
                    <button
                      key={r}
                      className={`rating-btn ${filters.minRating === r ? 'active' : ''}`}
                      onClick={() => handleFilterChange('minRating', r)}
                    >
                      {r ? `${r}+ ★` : 'Any'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Stats bar */}
          {results && !loading && (
            <div className="stats-bar">
              <span className="stat-text">
                <strong>{results.total}</strong> results for "<em>{results.query}</em>"
                {results.fromCache && <span className="cache-badge">⚡ Cached</span>}
              </span>
              {results.priceRange && results.total > 0 && (
                <span className="price-range-text">
                  {formatPrice(results.priceRange.min)} — {formatPrice(results.priceRange.max)}
                </span>
              )}
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="error-box">
              <p>⚠️ {error}</p>
              <button onClick={() => doSearch(query)} className="retry-btn">Retry</button>
            </div>
          )}

          {/* Loading skeletons */}
          {loading && (
            <div className="products-grid">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Products grid */}
          {!loading && results && results.products.length > 0 && (
            <div className="products-grid">
              {results.products.map((p, i) => (
                <ProductCard key={p.id || i} product={p} index={i} />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && results && results.products.length === 0 && (
            <div className="empty-state">
              <div className="empty-emoji">🔍</div>
              <h3>No results found</h3>
              <p>Try a different search term or adjust your filters.</p>
              <div className="empty-suggestions">
                {['iPhone', 'Laptop', 'TV', 'Headphones'].map((s) => (
                  <button key={s} className="quick-chip" onClick={() => { setQuery(s); doSearch(s); }}>{s}</button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="footer">
        <p>© 2024 SmartPriceCompare · Built with ❤️ for smart shoppers</p>
        <p className="footer-note">Prices are fetched in real-time. Always verify on the retailer's website before purchase.</p>
      </footer>
    </div>
  );
}
