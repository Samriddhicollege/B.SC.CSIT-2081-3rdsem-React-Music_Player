import { useState, useRef, useEffect, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import useDebounce from '../hooks/useDebounce';
import defaultSongs from '../data/songData';

import SidebarPlaylist from './SidebarPlaylist';
import SearchBar from './SearchBar';
import SongCard from './SongCard';
import PlayerControls from './PlayerControls';
import ReusableButton from './ReusableButton';
import AddSongModal from './AddSongModal';

/**
 * MusicPlayerContainer — Root container component.
 * Manages all state: playlist, playback, search, theme, CRUD, and localStorage persistence.
 * Follows the hierarchy: App -> MusicPlayerContainer -> UI Components
 */
export default function MusicPlayerContainer() {
  // ─── Persisted State (localStorage via custom hook) ────────────────
  const [songs, setSongs] = useLocalStorage('moodify-songs', defaultSongs);
  const [likedSongIds, setLikedSongIds] = useLocalStorage('moodify-liked', []);
  const [lastSelectedId, setLastSelectedId] = useLocalStorage('moodify-last-selected', null);
  const [recentlyPlayedIds, setRecentlyPlayedIds] = useLocalStorage('moodify-recently-played', []);
  const [theme, setTheme] = useLocalStorage('moodify-theme', 'dark');

  // ─── UI State ──────────────────────────────────────────────────────
  const [searchInput, setSearchInput] = useState('');
  const [activeView, setActiveView] = useState('all'); // 'all' | 'liked' | 'recent'
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | artist names
  const [showAddModal, setShowAddModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // ─── Audio Playback State ──────────────────────────────────────────
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  // ─── Refs ──────────────────────────────────────────────────────────
  const audioRef = useRef(new Audio());
  const animationRef = useRef(null);

  // ─── Debounced search ──────────────────────────────────────────────
  const debouncedSearch = useDebounce(searchInput, 300);

  // ─── Theme effect ──────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // ─── Restore last selected song on mount ───────────────────────────
  useEffect(() => {
    if (lastSelectedId && songs.length > 0) {
      const lastSong = songs.find((s) => s.id === lastSelectedId);
      if (lastSong) {
        setCurrentSong(lastSong);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Audio: sync source when current song changes ──────────────────
  useEffect(() => {
    const audio = audioRef.current;
    if (currentSong && currentSong.audioUrl) {
      audio.src = currentSong.audioUrl;
      audio.volume = volume;
      if (isPlaying) {
        audio.play().catch(() => {});
      }
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSong]);

  // ─── Audio: progress update loop ───────────────────────────────────
  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
      animationRef.current = requestAnimationFrame(updateProgress);
    };

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(updateProgress);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  // ─── Audio: handle song end ────────────────────────────────────────
  useEffect(() => {
    const audio = audioRef.current;
    const handleEnded = () => {
      if (repeat) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        handleNext();
      }
    };
    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeat, songs, currentSong, shuffle]);

  // ─── Toast helper ──────────────────────────────────────────────────
  const showToast = useCallback((message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exiting: true } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, 2500);
  }, []);

  // ─── CRUD: Add Song ────────────────────────────────────────────────
  const handleAddSong = useCallback(({ title, artist, album }) => {
    const covers = ['/cover1.png', '/cover2.png', '/cover3.png', '/cover4.png'];
    const newSong = {
      id: `song-${Date.now()}`,
      title,
      artist,
      album,
      duration: `${Math.floor(Math.random() * 3) + 3}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      durationSeconds: Math.floor(Math.random() * 180) + 180,
      cover: covers[Math.floor(Math.random() * covers.length)],
      audioUrl: `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${Math.floor(Math.random() * 16) + 1}.mp3`,
    };
    setSongs((prev) => [newSong, ...prev]);
    showToast(`Added "${title}" to your playlist`);
  }, [setSongs, showToast]);

  // ─── CRUD: Delete Song ─────────────────────────────────────────────
  const handleDeleteSong = useCallback((songId) => {
    const song = songs.find((s) => s.id === songId);
    setSongs((prev) => prev.filter((s) => s.id !== songId));
    setLikedSongIds((prev) => prev.filter((id) => id !== songId));
    setRecentlyPlayedIds((prev) => prev.filter((id) => id !== songId));
    if (currentSong && currentSong.id === songId) {
      audioRef.current.pause();
      setCurrentSong(null);
      setIsPlaying(false);
      setProgress(0);
      setDuration(0);
    }
    if (song) showToast(`Removed "${song.title}"`);
  }, [songs, currentSong, setSongs, setLikedSongIds, setRecentlyPlayedIds, showToast]);

  // ─── CRUD: Rename Song ─────────────────────────────────────────────
  const handleRenameSong = useCallback((songId, newTitle) => {
    setSongs((prev) =>
      prev.map((s) => (s.id === songId ? { ...s, title: newTitle } : s))
    );
    if (currentSong && currentSong.id === songId) {
      setCurrentSong((prev) => ({ ...prev, title: newTitle }));
    }
    showToast(`Renamed to "${newTitle}"`);
  }, [currentSong, setSongs, showToast]);

  // ─── Like / Unlike ─────────────────────────────────────────────────
  const handleLike = useCallback((songId) => {
    setLikedSongIds((prev) =>
      prev.includes(songId)
        ? prev.filter((id) => id !== songId)
        : [...prev, songId]
    );
  }, [setLikedSongIds]);

  // ─── Song Select & Play ────────────────────────────────────────────
  const handleSongSelect = useCallback((song) => {
    setCurrentSong(song);
    setLastSelectedId(song.id);
    setIsPlaying(true);

    // Update recently played (keep max 10, most recent first)
    setRecentlyPlayedIds((prev) => {
      const without = prev.filter((id) => id !== song.id);
      return [song.id, ...without].slice(0, 10);
    });

    // Start playback
    const audio = audioRef.current;
    audio.src = song.audioUrl;
    audio.volume = volume;
    audio.play().catch(() => {});
  }, [setLastSelectedId, setRecentlyPlayedIds, volume]);

  // ─── Play / Pause ──────────────────────────────────────────────────
  const handlePlayPause = useCallback(() => {
    if (!currentSong) return;
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [currentSong, isPlaying]);

  // ─── Next Song ─────────────────────────────────────────────────────
  const handleNext = useCallback(() => {
    if (songs.length === 0) return;
    if (shuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      handleSongSelect(songs[randomIndex]);
    } else {
      const currentIndex = songs.findIndex((s) => s.id === currentSong?.id);
      const nextIndex = (currentIndex + 1) % songs.length;
      handleSongSelect(songs[nextIndex]);
    }
  }, [songs, currentSong, shuffle, handleSongSelect]);

  // ─── Previous Song ─────────────────────────────────────────────────
  const handlePrev = useCallback(() => {
    if (songs.length === 0) return;
    const audio = audioRef.current;
    // If more than 3 seconds in, restart current song
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    const currentIndex = songs.findIndex((s) => s.id === currentSong?.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    handleSongSelect(songs[prevIndex]);
  }, [songs, currentSong, handleSongSelect]);

  // ─── Seek ──────────────────────────────────────────────────────────
  const handleSeek = useCallback((fraction) => {
    const audio = audioRef.current;
    if (audio.duration) {
      audio.currentTime = fraction * audio.duration;
      setProgress(audio.currentTime);
    }
  }, []);

  // ─── Volume ────────────────────────────────────────────────────────
  const handleVolumeChange = useCallback((fraction) => {
    setVolume(fraction);
    audioRef.current.volume = fraction;
  }, []);

  // ─── Search ────────────────────────────────────────────────────────
  const handleSearch = useCallback((value) => {
    setSearchInput(value);
  }, []);

  // ─── Theme toggle ──────────────────────────────────────────────────
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  // ─── Keyboard shortcuts ────────────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayPause();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePlayPause]);

  // ─── Derived Data ──────────────────────────────────────────────────
  const getFilteredSongs = () => {
    let filtered = [...songs];

    // View filter
    if (activeView === 'liked') {
      filtered = filtered.filter((s) => likedSongIds.includes(s.id));
    } else if (activeView === 'recent') {
      filtered = recentlyPlayedIds
        .map((id) => songs.find((s) => s.id === id))
        .filter(Boolean);
    }

    // Artist filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter((s) => s.artist === activeFilter);
    }

    // Search filter
    if (debouncedSearch.trim()) {
      const query = debouncedSearch.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.artist.toLowerCase().includes(query) ||
          s.album.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const filteredSongs = getFilteredSongs();

  // Get unique artists for filter tabs
  const artists = [...new Set(songs.map((s) => s.artist))];

  // Recently played songs (for the horizontal card section)
  const recentSongs = recentlyPlayedIds
    .map((id) => songs.find((s) => s.id === id))
    .filter(Boolean)
    .slice(0, 6);

  // Playlists for sidebar
  const sidebarPlaylists = [
    { name: 'My Playlist', cover: '/cover1.png', count: songs.length },
    { name: 'Favorites', cover: '/cover3.png', count: likedSongIds.length },
  ];

  // View title
  const viewTitles = {
    all: 'All Songs',
    liked: 'Liked Songs',
    recent: 'Recently Played',
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <SidebarPlaylist
        playlists={sidebarPlaylists}
        activeView={activeView}
        onViewChange={setActiveView}
        onAddSong={() => setShowAddModal(true)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <main className="main-content">
        {/* Header with Search */}
        <header className="main-header">
          {/* Mobile menu button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
            title="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <SearchBar
            value={searchInput}
            onChange={handleSearch}
          />

          <div className="header-actions">
            <ReusableButton
              variant="primary"
              onClick={() => setShowAddModal(true)}
              id="header-add-btn"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Song
            </ReusableButton>

            {/* Theme Toggle */}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              id="theme-toggle"
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="content-area">
          {/* Recently Played Section (only on Home view) */}
          {activeView === 'all' && recentSongs.length > 0 && !debouncedSearch && (
            <section className="content-section" id="recently-played-section">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Recently Played</h2>
                  <p className="section-subtitle">Pick up where you left off</p>
                </div>
              </div>
              <div className="recently-played-grid">
                {recentSongs.map((song) => (
                  <div
                    className="recently-played-card"
                    key={`recent-${song.id}`}
                    onClick={() => handleSongSelect(song)}
                  >
                    <div className="recently-played-cover-wrap">
                      <img src={song.cover} alt={song.title} />
                      <div className="recently-played-play-btn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                      </div>
                    </div>
                    <div className="recently-played-title">{song.title}</div>
                    <div className="recently-played-artist">{song.artist}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Playlist Section */}
          <section className="content-section" id="playlist-section">
            <div className="section-header">
              <div>
                <h2 className="section-title">{viewTitles[activeView]}</h2>
                <p className="section-subtitle">
                  {filteredSongs.length} song{filteredSongs.length !== 1 ? 's' : ''}
                  {debouncedSearch && ` matching "${debouncedSearch}"`}
                </p>
              </div>
            </div>

            {/* Filter Tabs */}
            {activeView === 'all' && !debouncedSearch && (
              <div className="filter-tabs" style={{ marginBottom: '16px' }}>
                <button
                  className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  All
                </button>
                {artists.map((artist) => (
                  <button
                    className={`filter-tab ${activeFilter === artist ? 'active' : ''}`}
                    key={artist}
                    onClick={() => setActiveFilter(artist)}
                  >
                    {artist}
                  </button>
                ))}
              </div>
            )}

            {/* Song List */}
            {filteredSongs.length > 0 ? (
              <>
                {/* Table Header */}
                <div className="song-list-header">
                  <span>#</span>
                  <span>Title</span>
                  <span>Album</span>
                  <span>Duration</span>
                  <span></span>
                </div>

                {/* Song Rows */}
                {filteredSongs.map((song, i) => (
                  <SongCard
                    key={song.id}
                    song={song}
                    index={i + 1}
                    isPlaying={currentSong?.id === song.id && isPlaying}
                    isLiked={likedSongIds.includes(song.id)}
                    onSelect={handleSongSelect}
                    onLike={handleLike}
                    onDelete={handleDeleteSong}
                    onRename={handleRenameSong}
                  />
                ))}
              </>
            ) : (
              /* Empty State */
              <div className="empty-state" id="empty-state">
                <div className="empty-state-icon">
                  {debouncedSearch ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  ) : activeView === 'liked' ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  )}
                </div>
                <h3>
                  {debouncedSearch
                    ? 'No songs found'
                    : activeView === 'liked'
                    ? 'No liked songs yet'
                    : activeView === 'recent'
                    ? 'No recently played songs'
                    : 'Your playlist is empty'}
                </h3>
                <p>
                  {debouncedSearch
                    ? `No results for "${debouncedSearch}". Try a different search.`
                    : activeView === 'liked'
                    ? 'Like songs to see them here.'
                    : activeView === 'recent'
                    ? 'Start listening to build your history.'
                    : 'Add songs to get started.'}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Player Controls */}
      <PlayerControls
        currentSong={currentSong}
        isPlaying={isPlaying}
        progress={progress}
        duration={duration}
        volume={volume}
        shuffle={shuffle}
        repeat={repeat}
        isLiked={currentSong ? likedSongIds.includes(currentSong.id) : false}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrev={handlePrev}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onShuffleToggle={() => setShuffle((p) => !p)}
        onRepeatToggle={() => setRepeat((p) => !p)}
        onLike={() => currentSong && handleLike(currentSong.id)}
      />

      {/* Add Song Modal */}
      {showAddModal && (
        <AddSongModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddSong}
          existingSongs={songs}
        />
      )}

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map((toast) => (
            <div
              className={`toast ${toast.exiting ? 'toast-exit' : ''}`}
              key={toast.id}
            >
              {toast.message}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
