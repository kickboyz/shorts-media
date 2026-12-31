# Shorts kit: how to make one video
Vertical 3D explainer Shorts about science and engineering stories: how it works, what went wrong, what if. Audience: worldwide, US viewers first.

## Start (fresh workspace)
Clone this repository, then `bash setup.sh`. Tools: `python3 make.py` prints its usage. Pushing `episodes/<id>/episode.js` (after `script.json`) renders the video on GitHub and puts `<id>.mp4` in a release named `<id>`.

## Steps for each video
1. **Story.** Pick one the log does not have. It needs a stake, a turn and an ending that changes the start. Best endings correct what most people believe.
2. **Facts.** Two good sources per claim (official, academic, major press). Open the page that carries each key claim. If sources disagree, use wording true under both ("may have", "about", "his estimate"). Never invent numbers, quotes or dates. No tragedies played for shock, no graphic injury, no animals or children in distress. Avoid health, money, legal and political topics: YouTube does not pay for AI-voiced ones.
3. **Script** (`script.json`, 120 to 180 words, 45 to 70 seconds). One idea per line, short spoken words. `say` is what the voice reads (spell out years and odd names by sound); `show` is the caption. Ids a, b, c...
   - **Hook, first line, always.** Under 4 seconds to the most surprising true thing: danger, a secret, an impossible fact or a wrong belief. No dates, names, greetings or "did you know" before it. The rest of line a raises the question the video answers. The picture is already moving at 0.0 with a 4-word label on screen, and it shows the most dramatic moment of the story.
   - **Re-hook** around the middle with a new problem ("But then...").
   - **Payoff, then a reason to engage, last line, always.** After the twist, ask one question a stranger can answer in a word and will want to argue about. Put the choices on screen (YES / NO, A / B). Change the type from video to video: would you, who was right, guess the number, which one next, what did we miss. Never beg for likes, never ask for a comment to unlock something, never fake a mystery. The question must come from the story.
4. `make.py voice EP`, then read the word times. Under 75 seconds.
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
- **Title:** under 60 characters, names the surprise and leaves a gap, and is true. No spoilers of the ending, no all caps. Write five, keep the best.
- **Description:** sentence 1 repeats the hook with the main search words, sentence 2 is the closing question. Then "Sources:" with the links. Then 3 to 5 exact hashtags, most specific first, ending with #shorts.
- **Tags:** 10 to 14: names, places and events in the story, then the topic, then broad words such as engineering, science, history.
- Not made for kids. Category Education. Never use a tag or hashtag the video is not about.
