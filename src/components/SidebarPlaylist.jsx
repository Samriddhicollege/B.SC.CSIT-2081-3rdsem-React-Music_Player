/**
 * SidebarPlaylist — Sidebar with navigation, playlist list, and add song triggers.
 *
 * Props:
 *  - playlists: Array of playlist objects [{ name, cover, count }]
 *  - activeView: Current active navigation view ('all' | 'liked' | 'recent')
 *  - onViewChange: Handler for navigation item clicks
 *  - onAddSong: Handler to open Add Song modal
 *  - isOpen: Whether sidebar is open (mobile)
 *  - onClose: Handler to close sidebar (mobile)
 */
import ReusableButton from './ReusableButton';

export default function SidebarPlaylist({
  playlists,
  activeView,
  onViewChange,
  onAddSong,
  isOpen,
  onClose,
}) {
  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} id="sidebar">
        {/* Logo */}
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">♪</div>
            <h1>Beatra</h1>
          </div>
          <ReusableButton
            variant="icon"
            onClick={onAddSong}
            title="Add new song"
            id="add-song-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </ReusableButton>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <button
            className={`sidebar-nav-item ${activeView === 'all' ? 'active' : ''}`}
            onClick={() => { onViewChange('all'); onClose(); }}
            id="nav-all"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Home
          </button>
          <button
            className={`sidebar-nav-item ${activeView === 'liked' ? 'active' : ''}`}
            onClick={() => { onViewChange('liked'); onClose(); }}
            id="nav-liked"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Liked Songs
          </button>
          <button
            className={`sidebar-nav-item ${activeView === 'recent' ? 'active' : ''}`}
            onClick={() => { onViewChange('recent'); onClose(); }}
            id="nav-recent"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            Recently Played
          </button>
        </nav>

        {/* Playlists Section */}
        <div className="sidebar-section-title">Your Library</div>
        <div className="sidebar-playlist-list">
          {playlists.map((playlist, i) => (
            <div
              className="sidebar-playlist-item"
              key={`playlist-${i}`}
              onClick={() => { onViewChange('all'); onClose(); }}
            >
              <img
                className="sidebar-playlist-cover"
                src={playlist.cover}
                alt={playlist.name}
              />
              <div className="sidebar-playlist-info">
                <div className="sidebar-playlist-name">{playlist.name}</div>
                <div className="sidebar-playlist-meta">
                  Playlist · {playlist.count} songs
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}
