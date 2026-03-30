import { useState } from 'react';
import ReusableButton from './ReusableButton';

/**
 * AddSongModal — Modal dialog for adding a new song to the playlist.
 * Validates that title and artist are provided and that the song is not a duplicate.
 *
 * Props:
 *  - onClose: Handler to close the modal
 *  - onAdd: Handler to add a song (receives { title, artist, album })
 *  - existingSongs: Array of existing songs (used for duplicate checking)
 */
export default function AddSongModal({ onClose, onAdd, existingSongs }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Song title is required';
    }

    if (!artist.trim()) {
      newErrors.artist = 'Artist name is required';
    }

    // Check for duplicate
    if (title.trim() && artist.trim()) {
      const isDuplicate = existingSongs.some(
        (s) =>
          s.title.toLowerCase() === title.trim().toLowerCase() &&
          s.artist.toLowerCase() === artist.trim().toLowerCase()
      );
      if (isDuplicate) {
        newErrors.title = 'This song already exists in the playlist';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAdd({
        title: title.trim(),
        artist: artist.trim(),
        album: album.trim() || 'Unknown Album',
      });
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} id="add-song-modal">
        <h2>Add New Song</h2>
        <form onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="song-title-input">Title</label>
            <input
              id="song-title-input"
              type="text"
              placeholder="Enter song title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
              }}
              autoFocus
            />
            {errors.title && <div className="error-text">{errors.title}</div>}
          </div>

          <div className="modal-field">
            <label htmlFor="song-artist-input">Artist</label>
            <input
              id="song-artist-input"
              type="text"
              placeholder="Enter artist name"
              value={artist}
              onChange={(e) => {
                setArtist(e.target.value);
                if (errors.artist) setErrors((prev) => ({ ...prev, artist: '' }));
              }}
            />
            {errors.artist && <div className="error-text">{errors.artist}</div>}
          </div>

          <div className="modal-field">
            <label htmlFor="song-album-input">Album (optional)</label>
            <input
              id="song-album-input"
              type="text"
              placeholder="Enter album name"
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <ReusableButton variant="secondary" onClick={onClose} type="button">
              Cancel
            </ReusableButton>
            <ReusableButton variant="primary" type="submit">
              Add Song
            </ReusableButton>
          </div>
        </form>
      </div>
    </div>
  );
}
