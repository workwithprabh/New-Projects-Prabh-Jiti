# New Projects (Prabh & Jiti): working notes

- `jiti-ai-academy/`: course plan for Jiti's AI & digital marketing academy.
- `jiti-ai-academy/instagram/PLAN.md`: Instagram plan, rules, topics and results for the academy. Read it before any academy reel.
- `jiti-ai-academy/ads/PLAN.md`: Meta and Google ads plan, ad names, leads sheet rules. Read it before touching the ads or the sheet.
- Academy scripts: load the `academy-stories` skill first (what the user likes and rejects, how a story is built); `storytelling-hooks` has hook patterns.
- Story films (cartoon, through the hero's eyes): load the `story-film` skill; the kit is `video_reels/story_kit/`.
- `video_reels/`: animated explainer reels (code animation + ElevenLabs voiceover). Read `video_reels/README.md` first.

## Video reels

Moved here from `workwithprabh/Be-carrot-social-posting-scripts` on 14 Dec 2026 (user). That repo still holds the
client posting flow (tracker sheet, covers, captions, Meta posting); this one is for making the videos.

- **How a reel is made:** `video_reels/scene.html` is the animation (all timings in `render(t)`, captions in the `W`
  and `G` lists); `node video_reels/render.js <scene.html> <out.mp4> <seconds> 30` renders it with the pre-installed
  Playwright; ffmpeg adds the voice (command in the README). Look at a contact sheet of frames before sending a video.
- **Voice:** ElevenLabs plugin (`plugin:elevenlabs:elevenlabs`). Default voice for Hinglish reels: Mayank – Energetic
  Hinglish Explainer, voice_id `39m7C2CL9vJqXNRnEBUD`, model `eleven_v4`, `[excited]` tag, Hindi words in Devanagari,
  English words in English, captions in Roman script. Use the per-word timings ElevenLabs returns to time the
  animation and captions. Ask for 1 take (`generations_count: 1`) unless the user wants options: each take costs credits.
- **ElevenLabs in a new session:** `.claude/settings.json` enables the plugin for this repo (not yet tested in a cloud
  session). If the ElevenLabs tools are missing, install it (`claude plugin marketplace add elevenlabs/plugin`, then
  `claude plugin install elevenlabs@elevenlabs`) and offer to add those lines to the "New Projects Prabh & Jiti"
  environment's setup script (the user asked for it to be there every session; the install block is in the README,
  section 6). The sign-in is needed once per session: run `claude mcp login --no-browser plugin:elevenlabs:elevenlabs`
  inside a pseudo-terminal (`script -qfec "…" <log> < <fifo>`, since it needs a TTY), give the user the link, and
  write the `http://localhost:…/callback?code=…` address they paste back into the fifo followed by `\r`. Then the
  user types `/reload-plugins`.
- **Facts:** client reels use only facts the client confirmed (prices, EMIs, offers). Illustrative numbers in a demo
  must not be presented as real results.
- **Approval:** show the user the final video before it goes anywhere. Posting stays in the Be Carrot repo's flow.
