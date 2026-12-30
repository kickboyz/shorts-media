# Shorts kit: how to make one video
Vertical 3D explainer Shorts about science and engineering stories: how it works, what went wrong, what if. Audience: worldwide, US viewers first.

## Start (fresh workspace)
Clone this repository, then `bash setup.sh`. Tools: `python3 make.py` prints its usage. Pushing `episodes/<id>/episode.js` (after `script.json`) renders the video on GitHub and puts `<id>.mp4` in a release named `<id>`.

## Steps for each video
1. **Story.** Pick one the log does not have. It needs a stake, a turn and an ending that changes the start. Best endings correct what most people believe.
2. **Facts.** Two good sources per claim (official, academic, major press). Open the page that carries each key claim. If sources disagree, use wording true under both ("may have", "about", "his estimate"). Never invent numbers, quotes or dates. No tragedies played for shock, no graphic injury, no animals or children in distress. Avoid health, money, legal and political topics: YouTube does not pay for AI-voiced ones.
3. **Script** (`script.json`, 110 to 170 words, 40 to 65 seconds). Line 1 is the hook: the most surprising true thing, under 9 seconds, no "did you know". One idea per line, short spoken words. Last line pays off the hook so the video loops. `say` is what the voice reads (spell out years and odd names by sound); `show` is the caption. Ids a, b, c...
4. `make.py voice EP`, then read the word times. Under 70 seconds.
5. **Scenes** (`episode.js`). Copy `examples/starter`. `examples/skyscraper` shows a full-length one. One new picture every 3 to 7 seconds, cut on `api.start(id)` or `api.at(id,'word')`. Show the mechanism itself: build the real object from boxes, cylinders and extrusions, open it up, move it.
6. `make.py stills EP ...` for at least 12 moments, including 0.0 and one per scene. Look at the sheet. Fix everything, then look again.
7. `make.py render EP`, `make.py finish EP "Title Words.mp4"`. It must print `"ok": true`. Look at check.jpg.

## Look
White model world with shadows. Orange = what matters or is failing. Teal = wind, water, force. Amber = highlight. Night = ink blue with warm windows. Captions and labels come from the kit: do not restyle them. Keep the look, change the world: every video needs its own places, objects, camera moves and ending. If a viewer could mistake two videos for each other, remake one. YouTube refuses to pay for template videos.

## Screen map (1080 x 1920)
- Captions sit at y 1290 to 1450. Keep the subject above y 1250.
- Big year or number: y 318 to 430. Label: y 330 (560 under a big number). One label at a time, 4 words at most.
- Nothing important under y 1500, right of x 960 below y 900, or above y 150: YouTube's buttons cover those.

## Mistakes already made
- Buildings between camera and subject: use `clear` in `city()` to open that side (0 = park).
- Labels under captions, arrows under labels: check the stills.
- Northern storms turn anticlockwise seen from above, and the arms trail.
- Fast changes read badly under 0.4 seconds.
- Everything must depend on t alone. Use `rng(seed)`, never Math.random or Date.
- `api.at` fails if the caption word differs: numbers are matched as shown ("1978", "16").

## For the upload
Title under 60 characters, true, curious, no clickbait the video does not pay off. Description: two plain sentences, then the sources. Not made for kids. Category Education or Science and technology.
