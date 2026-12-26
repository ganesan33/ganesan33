# How this profile is made

All the pictures come from one 3D machine: a surface of small metal pins. In the header and at the end the pins move as a slow wave with one orange line running over it. In the project pictures they rise to form the agent logos, a face and a play button.

- `scripts/content.mjs` holds the links, the skills and the picture descriptions. After a change, run `node scripts/build-static.mjs`. It redraws the buttons and the skills strip and rewrites `README.md`.
- `scripts/build-activity.mjs` draws the contribution blocks from public GitHub data. A workflow runs it every day.
- `scripts/wall/` holds the source of the pin wall: `wall.html` (three.js), `record.mjs` (saves the frames) and `header.py`, `rows.py` and `compose.py` (add the words and make the animated pictures). It needs three, puppeteer-core, the Archivo font and Pillow, and is only used when those pictures change.

Phones get their own version of every picture: slim project rows (`scripts/wall/rows.py`), an even button block and larger text. People who turned off motion get a still header.

Sources: [Archivo](https://github.com/Omnibus-Type/Archivo) (OFL), icons from [Simple Icons](https://simpleicons.org) (CC0), and the canonical face model from [MediaPipe](https://github.com/google-ai-edge/mediapipe) (Apache 2.0). It is a general model, not a real person.
