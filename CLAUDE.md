# New Projects (Prabh & Jiti): working notes

- `jiti-ai-academy/`: course plan for Jiti's AI & digital marketing academy.
- `video_reels/`: animated explainer reels (code animation + ElevenLabs voiceover). Read `video_reels/README.md` first.
- `business-ideas/`: ideas from reels/articles, each with what was checked and what is still open.

## Video skills (added 16 Dec 2026, from the "5 FREE GitHub skills" reel)

Installed at user level by the environment's setup script (not committed here):
- Plugins: `hyperframes@hyperframes` (heygen-com/hyperframes: HTML to video), `autoclip@autoclip` (zhouxiaoka/autoclip:
  long video to shorts; its MCP server runs `uvx autoclip-mcp` and talks to a running AutoClip app).
- Skills in `~/.claude/skills`: the `remotion-*` skills (remotion-dev/skills) and `video-shotcraft`
  (Vincentwei1021/video-shotcraft: product promos built with Remotion).
- FFmpeg (#5 in the reel) is just the `ffmpeg` binary, already installed.
- Remotion needs a paid company license once a company has more than 3 people (`remotion-license` skill).
- First reel made with them: `video_reels/academy_students_v6/` (HyperFrames rebuild of the student ad; its README lists
  what changed and the commands).
- If they are missing in a session, run the setup script lines from the "New Projects Prabh & Jiti" environment, then
  `/reload-plugins`.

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
