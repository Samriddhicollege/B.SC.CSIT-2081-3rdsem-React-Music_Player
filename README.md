# Beatra — Premium Music Player

A clean, modern, and premium music playlist manager and audio player application built with React, Vite, and vanilla CSS. This project focuses on high-end UI/UX inspired by Spotify and Apple Music, featuring actual audio playback, local storage persistence, and a responsive glassmorphic design.

**🌐 Live Site:** [https://YOUR-FIREBASE-URL.web.app/](https://YOUR-FIREBASE-URL.web.app/) *(Replace with your actual Firebase URL)*

---

## 🚀 Features

- **Premium Interface**: A visually appealing black-and-white minimalist aesthetic with smooth animations and glassmorphism effects.
- **Dark & Light Themes**: Seamlessly switch between a sleek dark mode and a clean light mode.
- **Real Audio Playback**: Fully functional bottom player bar with play, pause, next/previous, progress seeking, and volume control using HTML5 Audio.
- **Playlist Management (CRUD)**: Create (add new songs), Read (browse your library), Update (rename songs and toggle favorites), and Delete (remove from playlist) tracks.
- **Data Persistence**: Your liked songs, custom added tracks, theme preference, and recently played history are all saved in the browser's Local Storage so you never lose them.
- **Search & Filtering**: Lightning-fast, debounced search bar to find songs, artists, or albums instantly.
- **Recently Played**: Automatically tracks and displays your history in a swipeable horizontal layout.

---

## 🛠️ Technologies Used

- **React**: Component-based UI rendering.
- **Vite**: Ultra-fast frontend build tool.
- **Vanilla CSS**: Custom styling, CSS variables, and modern layouts without reliance on external frameworks like Tailwind or Bootstrap.
- **React Hooks**:
  - `useState` for state management
  - `useEffect` for syncing audio playback and theme handling
  - `useRef` for direct manipulation of the HTML5 Audio element
  - Custom `useLocalStorage` and `useDebounce` hooks
- **HTML5 Audio API**: For seamless mp3 streaming and playback control.

---

## 🚀 Deployment

This application is deployed using Firebase Hosting, providing fast and reliable global delivery.

---

## 📁 Folder Structure

```text
src/
├── components/   # Reusable UI components (SongCard, PlayerControls, etc.)
├── data/         # Mock data and default royalty-free MP3 URLs
├── hooks/        # Custom React hooks (useLocalStorage, useDebounce)
├── App.jsx       # Root presentation component
├── main.jsx      # Application entry point
├── styles.css    # Global design system and component styles
└── ...
```

---

## 🏁 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You need to have Node.js and npm installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Samriddhicollege/B.SC.CSIT-2081-3rdsem-React-Music_Player.git
   ```

2. Navigate to the project directory:
   ```bash
   cd B.SC.CSIT-2081-3rdsem-React-Music_Player
   ```
   *(Or just `cd music-app` if cloning a specific folder).*

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit the local URL provided in your terminal (usually `http://localhost:5173`).

---

## 🎮 How to Use

1. **Browse Music**: Scroll through the default library or check out your "Recently Played" and "Liked Songs" from the sidebar.
2. **Play Audio**: Click on any song card to start playback. Use the bottom control bar to pause, skip, scrub through the track, or adjust the volume.
3. **Manage Library**: Click the "Add Song" button to inject custom songs into your playlist. Use the icons on individual song cards to like, rename, or delete them.
4. **Search**: Use the top search bar to instantly filter the playlist by song name, artist, or album.
5. **Toggle Theme**: Click the sun/moon icon in the top right corner to switch between light and dark modes.

---

## 📜 License

This project was developed as a B.Sc. CSIT 3rd Semester React coursework project for Samriddhi College.
