# How this profile is made

The header and the project pictures show one machine: a wall of about fifty thousand small metal pins, drawn in 3D. Pins rise to form the name, the agent logos, a face and a play button.

- `scripts/content.mjs` holds the links, the skills and the picture descriptions. After a change, run `node scripts/build-static.mjs`. It redraws the buttons and the skills strip and rewrites `README.md`.
- `scripts/build-activity.mjs` draws the contribution blocks from public GitHub data. A workflow runs it every day.
- `scripts/wall/` holds the source of the pin wall: `wall.html` (three.js), `record.mjs` (saves the frames) and `compose.py` (adds the words and makes the animated pictures). It needs three, puppeteer-core, the Archivo font and Pillow, and is only used when those pictures change.

Phones get their own header, skills strip and activity chart with larger text. People who turned off motion get a still header.

Sources: [Archivo](https://github.com/Omnibus-Type/Archivo) (OFL), icons from [Simple Icons](https://simpleicons.org) (CC0), and the canonical face model from [MediaPipe](https://github.com/google-ai-edge/mediapipe) (Apache 2.0). It is a general model, not a real person.
