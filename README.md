# RoomFinder – KTH Campus

A free, open-source room finder for KTH Campus. Search any of the 430 student rooms, or just ask ("find a group room near the library"), and walk there with live navigation.

**Try it:** https://mathewrojar.github.io/kth-room-finder/

## Features

- **Search all 430 student rooms** on KTH Campus by code, name, building or type: lecture halls, classrooms, group rooms, computer rooms, study spaces and more
- **Ask in plain words**, e.g. "My exam is in B22, which entrance?"
- **Walking routes** along real campus footpaths, starting from your location
- **Live navigation** that follows your GPS, shows the next turn and reroutes if you go the wrong way
- **Getting in:** which entrance to use and how many floors to go up or down
- **Room details:** seats, exam seats, computers, accessibility, equipment and the floor plan
- **Installable app** on Android, with offline room search

## How it works

A static web app with no backend and no tracking. It runs entirely in the browser and is hosted on GitHub Pages.

- `index.html`: the app (Leaflet map, search, question reader, routing, live navigation)
- `rooms.json`: room data for KTH Campus
- `campusmap.json`: campus footpaths and buildings, used for on-campus routing
- `sw.js` and `manifest.webmanifest`: offline support and installing as an app
- `worker.js`: optional Cloudflare Worker that adds AI answers using Claude

Your location never leaves your phone, except when you navigate from off campus: then the start point is sent to the free OSRM routing service to calculate the route.

## Data and credits

- Room data and floor plans: [KTH Places](https://www.kth.se/places) © KTH, collected December 2026
- Map and footpath data: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. `campusmap.json` is derived from OpenStreetMap and is available under the [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/).
- Off-campus routing: FOSSGIS / OSRM

## Disclaimer

An unofficial student project, not affiliated with or endorsed by KTH. Room information can be out of date, so check KTH Places if something looks wrong.
