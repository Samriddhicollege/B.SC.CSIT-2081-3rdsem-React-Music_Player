/**
 * SearchBar — Search input with icon, clear button, and debounce support.
 *
 * Props:
 *  - value: Current search input value
 *  - onChange: Handler called with the raw input value
 *  - placeholder: Placeholder text
 */
export default function SearchBar({ value, onChange, placeholder = 'Search songs, artists, albums...' }) {
  return (
    <div className="search-container" id="search-bar">
      <span className="search-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      <input
        id="search-input"
        className="search-input"
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />
      <button
        className="search-clear"
        onClick={() => onChange('')}
        title="Clear search"
        aria-label="Clear search"
      >
        ✕
      </button>
    </div>
  );
}
