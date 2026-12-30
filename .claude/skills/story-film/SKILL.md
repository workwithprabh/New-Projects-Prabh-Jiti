---
name: story-film
description: How to turn an approved story script into a finished cartoon reel, seen through the hero's eyes, with code animation, an ElevenLabs voice, captions and sound. Works for any brand. Load before making, changing or checking a story film.
---

# Story film: from approved script to finished reel

The kit is `video_reels/story_kit/` (another repo may keep it elsewhere). `do-tiffin/` and `recorded-call/` are full examples, about 2 minutes each.
The brand's own rules, facts and approvals always beat this file. The people, sets and sounds are drawn in code; only the voice costs credits.

## Order of work, with a stop at each yes

1. **Script.** The user says yes to the words before any credits are spent. Give an honest score, and say what is weak.
2. **Voice.** One take. Hindi in Devanagari, English in English. Keep the word times. Transcribing a fresh ElevenLabs take was free (30 Dec 2026), but transcribing a joined file we uploaded cost about 330 credits a minute: say the price first, or check it with sound levels instead. The user listens and says yes.
3. **Pauses.** Add silence only where the voice is already silent (find it with ffmpeg `silencedetect`), after the worst moment and before the last line.
4. **Shot list.** For each voice line: which place, what the hero sees, which object. Write it in take seconds; `v(x)` turns those into film seconds.
5. **Stills.** At least one from every shot. Look at all of them and fix. Several rounds are normal.
6. **Full render** in the background: about 20 to 25 minutes for 2 minutes of film on 4 cores. Make the sound, cover and post text meanwhile.
7. **Check** a contact sheet of the whole film, the joins, the loudness and the length. Redo only the bad seconds and splice them in.
8. **Show the film.** Nothing is posted before a yes on the final video.

## The look the user chose (23 Dec 2026)

- We see through the hero's eyes (for a narrated story read "When the voice says a name" below first): two hands in the frame, big round eyes on the others, black outlines, long shots, a head that is never quite still.
- From outside only in the first and the last picture. They match, and one thing has changed (a name badge, a tiffin).
- One accent colour, kept for the story's object. Everything else is quieter.
- Turned down: side-on toy look, AI-made pictures or video, short skits that are ads with one joke.

## The files

- `kit.js`: shapes, outlines, `paint()` for screens and signs (`redraw()` changes them during a shot).
- `look.js`: people (`put`), the hero's hands (`mine`), where the hero looks (`gaze`), light, and `film({ shots, subs, ... })`.
- `sfx.py`: effects and soft notes made in code. Each film's `sound.py` places them.
- One folder per film: `world.js` (people, places, screens), `film.js` (shots, captions), `lips.js` (mouth, made from the voice), `sound.py`.
- The commands are in `video_reels/README.md`, section 7.

## Faults that came up, so look for them

| Look for | Fix |
|---|---|
| A caption on top of other text (a screen, a badge, a sign) | Move the head, not the caption. Captions sit at y 1150 to 1290 |
| Hands sinking into a desk or table | Fix them to a place in the room (`keys()` in `recorded-call/film.js`) or move them out of the frame |
| Something covering the object that matters most, above all in the last picture | Move the hand or the phone away |
| A face that smiles while the voice says something sad | Set `mood` for each part of the line |
| Lines through a flat picture that hangs in the air | Give it a thin box behind |
| Text or face cut in the profile grid | Cover: keep them between y 240 and 1680 |
| A girl or woman on screen, mouth moving, with the narrator's male voice (user, 25 Dec 2026, "Teen phone") | Before the voice is made, list who says each line; every character who speaks on screen gets a voice that fits |
| A cover or pinned comment that gives away the ending | Ask about the feeling, not the line |
| Eyebrows or hair coming through a cap | Hide them under it (`guard()` in `gate/world.js`) |
| The same screen from the same angle for long, even when its content changes | Start on the room, then move in on the part the line is about |
| Standing people cut at the forehead | Their eyes are at y 1.62, seated people at 1.34: put the camera there |
| A new voice take louder or quieter than the last film | Compare the levels; aim for about -16 LUFS, peak below -3 dB |

## What lifted "Recorded Call" from its first cut (24 Dec 2026; made after the user asked for a 10/10; approved the same day)

- **Open on the clash, not on the person:** the badge says POOJA while the voice says Priya, in the first second. The last picture is the same badge, turning over.
- **No screen for more than about 10 seconds.** Cut to what the line is about: Papa hiding the letter, Papa saying hello, the dhaba itself.
- **In the silence, show the hero's face** without leaving their eyes: a reflection in the dark monitor.

## From the user's check of both films (24 Dec 2026)

- **Captions sit exactly in the middle of the screen** (540 of 1080). They were 40 px left and the user saw it. Measure it, do not judge by eye. Lines up to about 820 px wide; split longer ones with `<br>`.
- **Going into the hero's eye:** use `dive` in `look.js`: aim at one pupil, then zoom until the screen is black. Aiming between the eyes ends on the nose.
- **First frame:** eyes open, caption already there, something moving.
- **Words on props** (a CV, a date) must not be under a hand or under the caption: check stills at the start, middle and end of the shot.
- **A sheet laid on a desk** needs its lower edge kept above the desk on every frame.

- **Changing a finished film:** record only the new lines, with one old sentence before and after so the tone matches; join at natural pauses; finish with the same `loudnorm` as the first voice, or mouths and loudness change. `jiti-ai-academy/instagram/audio/join-do-tiffin.py` is the example.
- **Handwriting:** font Kalam (Google, free licence), blue ink on ruled paper. One mark (a turmeric thumb) on every page from the same hand lets the viewer make the link.
- **Held paper going behind something in the room:** `hands({ near: .4 })` draws the same picture closer to the eyes.
- **The academy's name:** "Jiti AI Academy" on screen and in captions, written "Jeeti AI Academy" in voice prompts (user, 24 and 25 Dec 2026). Jiti's photo: `jiti()` in `do-tiffin/world.js`.
- **Small change to a finished film:** cut the new line to exactly the old length, then render only the changed seconds (last argument of `render.js`) and join by frame number.

## When the voice says a name, show that person ("Gate Number Do", 25 Dec 2026)

The user on the first cut: "the visuals are not making sense at all ... it is not connecting with the story". The narrator said "Deepak" while the picture, through his
eyes, showed Amit, Neha or a wall. Every technical check had passed. So, before the full render:

- **Match test:** one still per spoken line, caption hidden in your mind. Who is it about, and is that person in the picture? What happens, and can a stranger see it? Any "no": redraw.
- **Narrated "he/she" stories: the camera stands beside the hero.** Their face carries the shame, the idea, the relief. Through their eyes only for what they read or hold (class, ad, chat, CV, register).
- **First second:** a name label over the hero, and the hero in the same picture as the person they are compared with. Put the label back when their clothes change.
- **A place that returns keeps one angle and one big sign** (GATE 2), so the last scene is understood as the first one turned round.
- **Two people talking at the end: both faces whole in the frame.** Check left and right edges, not only top and bottom.
- **A number the line is about** (0 call, 11 call) is large, on a clean place, never over a head.
- **Phones are held upright** and fill the picture (`SCR` in `gate/world.js`, 1000 x 1600, nothing to read between y 1010 and 1190 where the caption lies). A sideways phone left half the screen as empty wall for 28 seconds.
- **If the voice says something is switched on, it switches on in the picture** (mic turns green, then the camera).
- **No blink and no smile in a shock**, also not on the people around. Who says the key line is shown with their own face.
- **A paper people must read** stays at least 1.5 s; bring it in while the line before ends, or keep it in the next picture.
- **Nothing that matters below y 1540.** Instagram's name and caption can cover it. The loose button in "Ek Shirt" hung at y 1700 and was missed until the second check (26 Dec 2026).
- **A long talk between two people shows what they talk about.** After about 8 s of two faces, cut to the memory, the person who is missing, or the object. Someone seen in a memory does not move their lips to another person's voice.
- **The story's object has one colour everywhere**, in hands, on a hanger and when worn: share one material.
- **"He looks at his watch / phone / paper" needs that thing in close-up**, with a real time or word on it.
- **Rate the editing from numbers** (shot lengths, seconds on the same kind of picture), not from the feeling of having finished.

## Honesty

- Say that the story is made up. No real customer, student or result unless that person agreed.
- Only facts and prices the brand confirmed. No other company's logo as if it were a partner.
- Tell the user what you could not judge: how it sounds, how the movement feels.

## From the hard check of "Dadi" (26 Dec 2026)

The film had passed every technical check and was rated 9 too early. Before giving any rating, look at **two pictures from every second** of the finished film:

- **The object the ending needs is fully visible in the first shot,** named once by a small label or the voice. A hand covered Dadi's machine. Show it again just before the turn.
- **"Every day" needs several days or times of day on screen.** One picture for five seconds is the slowest part of a film. No picture stays still for more than about 3 seconds.
- **No empty screens.** A phone page opens with its first line already there.
- **Captions off the mouth in close-ups:** the mouth sits above y 1100.
- **Nobody hides the person behind them** when that person is the point of the shot.
- **Measure each spoken line.** A line 10 dB under the next one is lost on a phone; raise it in `sound.py`, no new recording needed.
- **After joining a patch, compare every big jump between frames with the planned cuts** in `SHOTS`. A patch that ended five frames before its cut flashed the old camera angle.

## From the hard check of "Badhai Ho Sonu" (30 Dec 2026)

The film had passed the two-pictures-a-second check and was rated 9. A second check of the first and last frame of every shot and of every caption still found:

- **Lips moving to the storyteller.** Aunty's mouth moved while the male narrator spoke. Search `film.js` for `talk:`; only `said(...)` lines belong to a speaker, everything else stays closed.
- **What is behind a phone is a place too.** "Ghar pe" with the street behind the phone is wrong.
- **An action must reach the spot where its result appears** (he climbed above the place where his line was later written).
- **Two people in one office need two different backgrounds**, or they seem to sit on the same chair.
- **"Har Saturday" in a caption is wrong when the next Saturday has no class.** Read the next demo date on the live page before every post.
