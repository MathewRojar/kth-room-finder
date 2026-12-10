# KTH Room Finder

An unofficial, student-made room finder for KTH Campus. Search all 430 student rooms (lecture halls, classrooms, group rooms, computer rooms, study spaces, seminar rooms and more), or ask in plain words. See the room on a real map, get a walking route along real paths (or from your own location), check which floor it's on, and view KTH's floor plan.

Room data and floor plans come from [KTH Places](https://www.kth.se/places), collected December 2026. Not affiliated with KTH.

## Features
- All 430 student rooms on KTH Campus, searchable by code, name, building or type
- Plain-language questions ("Find a group room near the library")
- Real OpenStreetMap map with walking routes along campus footpaths, plus written turn-by-turn directions
- Live navigation: follows your GPS position, shows the next turn, reroutes if you go the wrong way, and tells you the entrance and floor when you arrive
- "My location" as a start point
- Floor guide: which floor you enter on and which floor the room is on
- KTH's floor plan shown in the app (tap to enlarge)
- Seats, exam seats, accessibility and equipment
- One tap to Google Maps for turn-by-turn directions

## Publish it free on GitHub Pages
1. Create a free account at github.com.
2. Create a new **public** repository, e.g. `kth-room-finder`.
3. Upload `index.html`, `rooms.json`, `campusmap.json`, `README.md` and `worker.js` (Add file → Upload files → Commit).
4. Go to **Settings → Pages**. Under "Branch", choose `main` and `/ (root)`, then click Save.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/kth-room-finder/`.

## Optional: turn on real AI answers
Without this, the site uses its built-in question reader, which handles room codes and names, room types ("group room", "computer room with Linux"), "near the library", "from the T-bana", "from here" and similar phrasing. With it, the site's search picks up to 20 likely rooms and Claude chooses the best one and answers in the asker's language.
1. Get an API key at console.anthropic.com (usage is paid, but questions like these cost a fraction of a cent each).
2. Create a free account at cloudflare.com → Workers & Pages → Create Worker, and paste in `worker.js`.
3. In the worker's Settings → Variables, add a **secret** named `ANTHROPIC_API_KEY` with your key.
4. Copy the worker URL into `AI_ENDPOINT` at the top of the script in `index.html`.
5. In `worker.js`, set `ALLOWED_ORIGIN` to your GitHub Pages address.

Never put the API key in `index.html`: anyone could read it there.

## Updating the room data
All rooms live in `rooms.json`. To fix a room or add tips (like which floor an entrance is on), edit the `OVR` list near the top of the script in `index.html`.

## Credits
Map and footpath data © OpenStreetMap contributors (ODbL) · Off-campus routing by FOSSGIS / OSRM · Room data and floor plans © KTH
