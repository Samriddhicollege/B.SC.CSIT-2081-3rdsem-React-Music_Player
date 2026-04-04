# Project Title: Beatra — Premium Music Player

A clean, modern, and premium music playlist manager and audio player application built with React, Vite, and vanilla CSS. This project focuses on high-end UI/UX inspired by Spotify and Apple Music, featuring actual audio playback, local storage persistence, and a responsive glassmorphic design.

**🌐 Live Site:** https://ojaswee-paudel.web.app/

---

## Student Information
- **Name:** Ojaswee Paudel
- **Roll Number:** 15
- **Course / Program:** BSc Computer Science And Information Technology
- **Semester / Year:** 3rd Semester / 2026

---

## Instructor Information
- **Instructor Name:** Mr. Dipak Shrestha
- **Course Title:** React Development / Full Stack Development
- **College Name:** Samriddhi College

---

## Project Overview
> This project is a premium, web-based Music Playlist Manager and Audio Player developed using React.
> It allows users to browse a library of songs, play actual audio tracks, and manage their personal playlists.
> Users can add new custom songs, toggle favorites, and scrub through tracks easily.
> The system utilizes a modern glassmorphic black-and-white aesthetic.
> The main goal is to demonstrate practical knowledge of React hooks, state management, and advanced UI/UX principles.

---

## Objectives
- Build a highly responsive React application.
- Implement real-world features (audio playback, playlist arrays, search filtering).
- Understand component hierarchy and prop drilling.
- Apply clean UI/UX design principles and CSS variables.

---

## Technologies Used

**Frontend**
- React.js
- HTML, Vanilla CSS, JavaScript

**Other Tools & APIs**
- Git & GitHub
- Firebase Hosting (Deployment)
- HTML5 Web Audio API (Media Playback)
- Browser LocalStorage (Data Persistence)

---

## Key Features
- Component-Based Architecture
- State Management (`useState`, `useEffect`, `useRef`)
- Responsive UI Design with Custom CSS
- Dynamic Data Rendering (Mapping arrays of objects)
- Real Audio Playback & Progress Tracking
- Persistent Storage Across Page Reloads

---

## Screens / Modules
- **Main Library View:** Displays all songs with dynamic search sorting.
- **Sidebar Navigation:** Switch between Home, Liked Songs, and Recently Played.
- **Player Controls:** Bottom bar managing volume, play state, and track progress.
- **Add Song Modal:** Form to insert new items into the playlist dynamically.

---

## Installation & Setup
```bash
# Clone repository
git clone https://github.com/Samriddhicollege/B.SC.CSIT-2081-3rdsem-React-Music_Player.git

# Go to project folder
cd music-app

# Install dependencies
npm install

# Run frontend development server
npm run dev
```

---

## Project Structure
```text
/music-app
│── src/
│   ├── components/       # Reusable UI (PlayerControls, SongCard, etc.)
│   ├── data/             # Dummy data and default music URLs
│   ├── hooks/            # Custom hooks (useLocalStorage, useDebounce)
│   ├── App.jsx           # Root presentation component
│   ├── main.jsx          # React entry point
│   └── styles.css        # Core styling and theme tokens
│── index.html
│── package.json
└── README.md
```

---

## GitHub & Live Demo
- **GitHub Repository:** [https://github.com/Samriddhicollege/B.SC.CSIT-2081-3rdsem-React-Music_Player.git](https://github.com/Samriddhicollege/B.SC.CSIT-2081-3rdsem-React-Music_Player.git)
- **Live URL:** [https://ojaswee-paudel.web.app/](https://ojaswee-paudel.web.app/)

---

## Testing
- Tested UI responsiveness on different screen sizes (mobile, tablet, desktop).
- Verified audio playback stability and tracking synchronization.
- Checked edge cases (adding duplicate songs, empty search results, seeking while paused).

---

## Challenges Faced
> Example:
- Difficulty in managing shared audio playing states across deeply nested components.
- Ensuring the LocalStorage custom hook perfectly synchronized without causing infinite re-render loops.
- Building a custom responsive progress bar slider purely with CSS and React events.

---

## Future Enhancements
- Integrate a real backend database (like Firebase Firestore or PostgreSQL).
- Add Spotify API integration to search real-world global catalogs.
- Implement user authentication for multiple profiles.
- Add advanced audio equalizers.

---

## Acknowledgement
> I would like to thank my instructor **Mr. Dipak Shrestha** for guidance and support throughout this project.

---

## Declaration
> I hereby declare that this project is my original work and has been completed as part of my academic submission.
