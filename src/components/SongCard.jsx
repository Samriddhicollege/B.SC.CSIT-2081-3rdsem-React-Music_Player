import { useState } from 'react';

/**
 * SongCard — Displays a single song row in the playlist table.
 *
 * Props:
 *  - song: Song object { id, title, artist, album, duration, cover }
 *  - index: Position number in the playlist
 *  - isPlaying: Whether this song is currently playing
 *  - isLiked: Whether this song is liked/favorited
 *  - onSelect: Handler when song is clicked to play
 *  - onLike: Handler to toggle like status
 *  - onDelete: Handler to delete this song
 *  - onRename: Handler to rename this song (receives id, newTitle)
 */
export default function SongCard({
  song,
  index,
  isPlaying,
  isLiked,
  onSelect,
  onLike,
  onDelete,
  onRename,
}) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState(song.title);

  const handleRenameSubmit = () => {
    const trimmed = renameValue.trim();
    if (trimmed && trimmed !== song.title) {
      onRename(song.id, trimmed);
    } else {
      setRenameValue(song.title);
    }
    setIsRenaming(false);
  };

  const handleRenameKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleRenameSubmit();
    } else if (e.key === 'Escape') {
      setRenameValue(song.title);
      setIsRenaming(false);
    }
  };

  return (
    <div
      className={`song-card ${isPlaying ? 'playing' : ''}`}
      id={`song-card-${song.id}`}
      onClick={() => onSelect(song)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(song)}
    >
      {/* Index / Playing Indicator */}
      <div className="song-card-index">
        {isPlaying ? (
          <div className="playing-bars">
            <span />
            <span />
            <span />
          </div>
        ) : (
          <>
            <span className="index-number">{index}</span>
            <span className="play-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </span>
          </>
        )}
      </div>

      {/* Song Info */}
      <div className="song-card-info">
        <img
          className="song-card-cover"
          src={song.cover}
          alt={`${song.title} cover`}
          loading="lazy"
        />
        <div className="song-card-details">
          {isRenaming ? (
            <input
              className="rename-input"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onBlur={handleRenameSubmit}
              onKeyDown={handleRenameKeyDown}
              onClick={(e) => e.stopPropagation()}
              autoFocus
            />
          ) : (
            <div className="song-card-title">{song.title}</div>
          )}
          <div className="song-card-artist">{song.artist}</div>
        </div>
      </div>

      {/* Album */}
      <div className="song-card-album">{song.album}</div>

      {/* Duration */}
      <div className="song-card-duration">{song.duration}</div>

      {/* Actions */}
      <div className="song-card-actions">
        {/* Like */}
        <button
          className={`song-action-btn ${isLiked ? 'liked' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onLike(song.id);
          }}
          title={isLiked ? 'Unlike' : 'Like'}
          aria-label={isLiked ? 'Unlike' : 'Like'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Rename */}
        <button
          className="song-action-btn"
          onClick={(e) => {
            e.stopPropagation();
            setIsRenaming(true);
            setRenameValue(song.title);
          }}
          title="Rename"
          aria-label="Rename song"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>

        {/* Delete */}
        <button
          className="song-action-btn btn-danger"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(song.id);
          }}
          title="Remove from playlist"
          aria-label="Remove song"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
