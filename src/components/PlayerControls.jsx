import { useRef, useCallback } from 'react';

/**
 * PlayerControls — Bottom audio player bar with playback controls, progress, volume.
 *
 * Props:
 *  - currentSong: Currently selected song object (or null)
 *  - isPlaying: Boolean indicating play state
 *  - progress: Current playback position in seconds
 *  - duration: Total duration of current song in seconds
 *  - volume: Current volume (0 - 1)
 *  - shuffle: Boolean shuffle mode
 *  - repeat: Boolean repeat mode
 *  - isLiked: Whether current song is liked
 *  - onPlayPause: Toggle play/pause
 *  - onNext: Skip to next song
 *  - onPrev: Skip to previous song
 *  - onSeek: Seek to position (receives fraction 0-1)
 *  - onVolumeChange: Change volume (receives fraction 0-1)
 *  - onShuffleToggle: Toggle shuffle
 *  - onRepeatToggle: Toggle repeat
 *  - onLike: Toggle like on current song
 */
export default function PlayerControls({
  currentSong,
  isPlaying,
  progress,
  duration,
  volume,
  shuffle,
  repeat,
  isLiked,
  onPlayPause,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onShuffleToggle,
  onRepeatToggle,
  onLike,
}) {
  const progressBarRef = useRef(null);
  const volumeBarRef = useRef(null);

  /** Format seconds to mm:ss */
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  /** Handle click on progress bar to seek */
  const handleProgressClick = useCallback((e) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(fraction);
  }, [onSeek]);

  /** Handle click on volume slider */
  const handleVolumeClick = useCallback((e) => {
    if (!volumeBarRef.current) return;
    const rect = volumeBarRef.current.getBoundingClientRect();
    const fraction = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onVolumeChange(fraction);
  }, [onVolumeChange]);

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

  /** Volume icon based on level */
  const VolumeIcon = () => {
    if (volume === 0) {
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      );
    }
    if (volume < 0.5) {
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
      </svg>
    );
  };

  return (
    <div className="player-bar" id="player-bar">
      {/* Left - Now Playing Info */}
      <div className="player-now-playing">
        {currentSong ? (
          <>
            <img
              className="player-cover"
              src={currentSong.cover}
              alt={currentSong.title}
            />
            <div className="player-song-info">
              <div className="player-song-title">{currentSong.title}</div>
              <div className="player-song-artist">{currentSong.artist}</div>
            </div>
            <button
              className={`player-song-like-btn ${isLiked ? 'liked' : ''}`}
              onClick={onLike}
              title={isLiked ? 'Unlike' : 'Like'}
              aria-label={isLiked ? 'Unlike' : 'Like'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </>
        ) : (
          <>
            <div
              className="player-cover"
              style={{
                background: 'var(--bg-glass)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                fontSize: '20px',
              }}
            >
              ♪
            </div>
            <div className="player-song-info">
              <div className="player-song-title" style={{ color: 'var(--text-muted)' }}>
                No song selected
              </div>
              <div className="player-song-artist">Select a song to play</div>
            </div>
          </>
        )}
      </div>

      {/* Center - Controls + Progress */}
      <div className="player-center">
        <div className="player-controls">
          {/* Shuffle */}
          <button
            className={`player-control-btn shuffle ${shuffle ? 'active' : ''}`}
            onClick={onShuffleToggle}
            title="Shuffle"
            id="shuffle-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 3 21 3 21 8" />
              <line x1="4" y1="20" x2="21" y2="3" />
              <polyline points="21 16 21 21 16 21" />
              <line x1="15" y1="15" x2="21" y2="21" />
              <line x1="4" y1="4" x2="9" y2="9" />
            </svg>
          </button>

          {/* Previous */}
          <button
            className="player-control-btn"
            onClick={onPrev}
            title="Previous"
            id="prev-btn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>

          {/* Play/Pause */}
          <button
            className="player-play-btn"
            onClick={onPlayPause}
            title={isPlaying ? 'Pause' : 'Play'}
            id="play-pause-btn"
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>

          {/* Next */}
          <button
            className="player-control-btn"
            onClick={onNext}
            title="Next"
            id="next-btn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          {/* Repeat */}
          <button
            className={`player-control-btn repeat ${repeat ? 'active' : ''}`}
            onClick={onRepeatToggle}
            title="Repeat"
            id="repeat-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 0 1 4-4h14" />
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13v2a4 4 0 0 1-4 4H3" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="player-progress">
          <span className="player-time">{formatTime(progress)}</span>
          <div
            className="progress-bar-container"
            ref={progressBarRef}
            onClick={handleProgressClick}
            id="progress-bar"
          >
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right - Volume */}
      <div className="player-right">
        <div className="volume-container">
          <button
            className="volume-btn"
            onClick={() => onVolumeChange(volume > 0 ? 0 : 0.7)}
            title={volume > 0 ? 'Mute' : 'Unmute'}
            id="volume-btn"
          >
            <VolumeIcon />
          </button>
          <div
            className="volume-slider-container"
            ref={volumeBarRef}
            onClick={handleVolumeClick}
            id="volume-slider"
          >
            <div
              className="volume-slider-fill"
              style={{ width: `${volume * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
