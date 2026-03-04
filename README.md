QURAN WBSITE
============================================================================================================
## Features
- 📖 Quran by Juz (parts 1–30)
- 📜 Surahs list with full text
- 📄 Browse by page number
- 🕌 Sajda (prostration) verses
- 🎧 Audio listening (ayah-by-ayah or full surah)
- 📻 Live radio stations
- 📡 Live Quran stream
- 🔍 Tafsir (commentary) audio
- 📚 Hadith books
- 🤲 Azkar (daily remembrances)

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Setup

1. **Open the project in VS Code**
   ```
   File → Open Folder → select `islamic-app-react`
   ```

2. **Open the integrated terminal**
   ```
   Terminal → New Terminal  (or Ctrl + `)
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser** at the URL shown (usually http://localhost:5173)

### Build for Production
```bash
npm run build
npm run preview
```

## Project Structure
```
islamic-app-react/
├── public/
│   ├── Images/          # App images & backgrounds
│   ├── JS/
│   │   └── adhkar.json  # Local azkar data
│   └── webfonts/        # FontAwesome webfonts
├── src/
│   ├── App.jsx          # Main React app (all components)
│   └── main.jsx         # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## APIs Used
- [AlQuran Cloud API](https://alquran.cloud/api) — Quran text by juz/surah/page/sajda
- [Quran Endpoint](https://quran-endpoint.vercel.app) — Surah audio
- [MP3Quran API](https://www.mp3quran.net/api) — Radio stations & tafsir
- [Hadith API](https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1) — Hadith books
- [MuslimKit](https://ahegazy.github.io/muslimKit) — Azkar JSON feeds
