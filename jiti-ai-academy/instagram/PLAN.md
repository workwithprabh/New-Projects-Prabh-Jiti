# Jiti AI Academy: Instagram plan

**Name (user, 25 Dec 2026):** "Jiti AI Academy", no longer "Jiti's AI Academy". Jiti's real photo is shown in a film when the academy is named or teaching. The landing pages have the new name too (seen 25 Dec 2026).

Goal: bookings for the ₹299 demo class. Jiti leads topics and scripts. Claude plans, writes, makes and posts.

**This repo is public (user's choice, 23 Dec 2026).** Plans, scripts and reel results go here. Never put here: student
names, photos or salaries, leads, DMs, client numbers, tokens.

**Status (25 Dec 2026):** the account is **@jitiaiacademy**, linked to the Facebook page "Jiti Ai Academy". "Do Tiffin" went out first, 25 Dec 2026. The other three films are in `posts/`; see "First posts" below.
Posting works with `post_reel.py` and the academy's key, saved as a network secret of this environment (never in chat or here). The connected Meta tool is only for ads.
The ad account has no payment method and is marked read-only, so ads cannot run yet.

## First posts (user, 25 Dec 2026: "Let's start posting from today, and then we can post daily")

One a day, 8 pm India time. **1 to 3 January: two a day, 1 pm and 8 pm** (user, 31 Dec 2026: people are on holiday and on their phones; "Approve holiday plan"). We have no numbers yet that show two a day helps.

| Day | Reel | DM keyword | Why here |
|---|---|---|---|
| Friday 25 Dec, **posted** | [Do Tiffin](https://www.instagram.com/reel/DhX_EN-A3eF/) | TIFFIN | Strongest story, for freshers; opens the page |
| Saturday 26 Dec, **posted** | [Gate Number Do](https://www.instagram.com/reel/DhakvQphD4I/) | GATE | For people with a job |
| Sunday 27 Dec, **posted** | [Recorded Call](https://www.instagram.com/reel/DhdJhAbKyui/) | WEEKEND | Not next to Do Tiffin: both end with a parent who knew |
| Tuesday 29 Dec, **posted** (missed on Monday: the scheduled task was read a day late) | [Achaar](https://www.instagram.com/reel/DhiS-kCOU-k/) | CV | Two reels after Do Tiffin |
| Wednesday 30 Dec, **posted** | [Ek Shirt, Do Dost](https://www.instagram.com/reel/Dhk324ihVbu/) | SHIRT | Interview story, for freshers |
| Thursday 31 Dec, **posted** | [Dadi Ko Sunai Nahi Deta](https://www.instagram.com/reel/DhnclUpQBBx/) | DADI | Interview fear and family |
| Friday 1 Jan, 1 pm, **posted** | [Badhai Ho Sonu](https://www.instagram.com/reel/DhpRVFVNDST/) | BANNER | Mock interview, telling the truth at home |
| Friday 1 Jan, 8 pm, **posted** | [Sauvi Rejection](https://www.instagram.com/reel/DhqBZoTxhUr/) | SAU | First film in the new frame: no job, joins the academy, help up to the interview |
| Saturday 2 Jan, 1 pm, **posted** | [Biodata Mein Manager](https://www.instagram.com/reel/Dhr2HvgJoyE/) | BIODATA | For people with a job outside digital |
| Saturday 2 Jan, 8 pm, **posted** | [Raat Do Baje](https://www.instagram.com/reel/DhsmbeiB_LO/) | RAAT | For people on night shift |
| Sunday 3 Jan, 8 pm | Paanch Sau Ka Note | NOTE | New frame, brother and sister |
| Monday 4 Jan, 8 pm | Bhoot | BHOOT | Father and son, a ghost in a mall |
| Tuesday 5 Jan, 8 pm | Do Saal | ASLI | Freshers, a fake experience letter |
| Wednesday 6 Jan, 8 pm | I Am Not A Robot | ROBOT | Freshers, people who fear AI will take their job |
| Saturday 9 Jan, 8 pm | Good Morning | GULAAB | Families, freshers who ignore Mummy's messages |

- To post: `python3 post_reel.py <folder>` shows it, `--post` sends it once. It needs the network secret for `graph.facebook.com`.
- 8 pm is a guess, there is no data yet. Change it after the first results.
- After 2 January new films are needed: long stories like the first four (user, 25 Dec 2026; the short Interview Room scripts were turned down). Two are in `scripts/round-6-stories.md`, scripts and voices approved. "Ek Shirt" (`posts/ek-shirt/`) is approved for 30 December; the "Dadi" film (`posts/dadi/`) is approved for 31 December. Two more scripts in `scripts/round-7-stories.md` and their voices are approved (30 Dec 2026). Sonu's film (`posts/badhai-ho/`) is approved for 1 January. Komal's film (`posts/biodata/`) was posted on Saturday 2 January, 1 pm. The Sauvi Rejection film (`posts/sauvi-rejection/`) is approved for Friday 1 January, 8 pm. The Raat Do Baje and Paanch Sau films are approved (1 Jan 2027, "Approve both films") for 2 and 3 January, 8 pm. "Do Saal" (`posts/do-saal/`) is approved for Tuesday 5 January, 8 pm ("Yes we can", 1 Jan 2027); "Good Morning" (`posts/good-morning/`) is approved for Saturday 9 January, 8 pm ("Yes, approve Good Morning for Saturday 9 January", 2 Jan 2027); "I Am Not A Robot" (`posts/not-a-robot/`) is approved for Wednesday 6 January, 8 pm ("Yes we can if they pass the qc", 2 Jan 2027; the check passed); "Sharma Ji" is next. Five new scripts in `scripts/round-10-stories.md` are approved (1 Jan 2027, "Approve all five scripts"); their voices are approved too ("We can go ahead"); the Bhoot film (`posts/bhoot/`) is approved for Monday 4 January, 8 pm ("Yes we can go ahead if you approve the qc"; the check passed); films in the order Bhoot, Do Saal, Good Morning, I Am Not A Robot, Sharma Ji. "Raat Do Baje" (`scripts/round-8-stories.md`) and "Paanch Sau Ka Note" (`scripts/round-9-journey.md`) are approved (31 Dec 2026) and their voices are made; "Pencil Wali" still waits for the user's yes. The user then asked to try another frame (no job, problems, joins the academy, gets help up to the interview): "Sauvi Rejection" and "Paanch Sau Ka Note" in `scripts/round-9-journey.md`, also waiting.
- Before the first post: bio (below), link `https://academy.becarrot.com/?src=instagram`, Jiti's photo as the profile picture.
- With each post: the cover, the caption and the pinned comment from its `post.md`. Share it to the Story from the phone.
- DMs with a keyword get the reply in `post.md`. Until the scheduled check works, someone answers them by hand, the same day.
- Fill in the results table after 24 and 72 hours.

## Facts

- 3 months of live weekend classes, in Hinglish, recorded, with job assistance. 10 students a batch.
- The live pages (read 25 Dec 2026) say the next batch starts Saturday, 9 January 2027. Ad scripts: `../ads/round-1.md`.
- ₹40,000 with job assistance (₹13,334, ₹13,333, ₹13,333) or ₹30,000 without it (₹10,000 x 3) (live on the website since 28 Dec). Full refund in the first week.
- Demo: ₹299, every Saturday, 12 noon, Google Meet. It comes off the fee if they join. Refunded if they cancel 24 hours
  before, not if they attend and are not picked.
- Jiti picks the 10 students. They must be comfortable in English.
- Jiteshwari Jain: IIM Visakhapatnam alumna, 7+ years in digital marketing, has trained teams at IRCTC and HCLTech.
- "86% of 160+ students placed in 2 months": always the full line.
- Job assistance, as the landing pages say it (read 24 Dec 2026): mock interviews, CV building, LinkedIn help, interview scheduling with hiring partners (Delhi NCR and Hyderabad, mostly ad support roles) when they have openings, and a WhatsApp job community. The pages also say "we can't promise a job".
- **Our commitment (user, 25 Dec 2026):** no promise of a job, but we help them until they land an interview: CV, practice, and interview scheduling with hiring partners. Say "Naukri ka vaada nahi. Interview tak saath." Never "interview guaranteed".
- Check the batch date with Jiti before using it. The academy pages in `becarrot-website/academy/` win over this file.

## Links

| For | Link |
|---|---|
| Students | https://academy.becarrot.com/?src=instagram |
| Working people | https://academy.becarrot.com/professionals/?src=instagram |
| Parents | https://academy.becarrot.com/parents/?src=instagram |

Each reel gets a DM keyword. The reply is the right link plus `&utm_content=<reel name>`, so the leads sheet shows which
reel brought the booking.

## Rules

- No "guaranteed job", "100% placement" or promised salary. No IIM logo. No logo shown as a hiring partner unless it is one.
- Nothing invented is called real: no made-up reviews, results or student stories.
- A student appears only with their yes. Client ads and dashboards only with that client's yes; hide names, spend and leads.
- Script yes before spending credits. **Nothing is posted until Jiti says yes to the final video.** No ad spend without a yes.
- Start with 4 reels a week. Stories can be long, 60 to 120 seconds (user, 23 Dec). One reel, one idea, one next step.
- Load the `academy-stories` skill before writing. Add every script verdict there.
- Post only with the academy's own access, never JPP World's or another client's.
- Comments and DMs: scheduled check, 9 am to 10 pm. Never promise a job or salary. Refunds, complaints and partnerships go to Jiti.

## Bio (proposed)

Name: Jiti | Digital Marketing + AI Course

```
Zero se digital marketing + AI 💻
Live weekend classes, 10 students a batch
Job assistance, no false promises
👇 ₹299 demo, Saturday 12 baje
```

## The five shows (locked, 23 Dec 2026)

Same format every time, so people recognise it. No script without a show.

| Show | What happens every time | In 10 reels | Needs |
|---|---|---|---|
| Interview Room | Same room, same strict interviewer, new candidate, one task; stuck, then the right way | 3 | Claude makes it; Jiti checks the answer is right |
| 90 Din | One or two real students from the first class to month 3, good weeks and bad | 2 | Written consent, 15 s of phone video a week, filming in class |
| Jiti, sach bolo | One real doubt, one honest answer, 30 s | 2 | Jiti's answer and one clip to camera |
| AI vs Main | One job-related task, by hand and with AI, timer on screen | 2 | A real screen recording, by anyone on the team |
| Ghar wale | The same animated family: Mummy, Papa, a job-hunting son or daughter | 1 | Claude makes it |

- Working people: 2 of 10 (one in Interview Room, one in Sach bolo).
- If no student agrees to 90 Din, its two reels go to Interview Room and Sach bolo. The agreement must come before 2 January.
- 90 Din shows the truth, even if a student struggles. Never promise how it ends. No other student's face or name without their yes.
- AI vs Main: real times and real answers only. Never mock the jobless person. Every story must reach the course.
- Week: Monday Interview Room, Wednesday AI vs Main, Thursday Sach bolo or 90 Din (ask for Saturday's demo), Sunday Ghar wale or Interview Room.

## Topics for later

| Show | Topic | First line |
|---|---|---|
| Interview Room | The fresher job that wants experience | "Fresher chahiye. Do saal experience ke saath." |
| Interview Room | A BPO worker opens the appraisal letter (working people) | "Badhai ho! Salary badh gayi. Aath sau rupaye." |
| AI vs Main | Practise tonight with an AI interviewer | "Kal interview hai? Aaj raat AI se practice kar lo." |
| Sach bolo | The other 14% (needs Jiti's true answer) | "86% placed. Toh baaki 14% ka kya hua?" |
| Sach bolo | Switching without quitting (working people) | "Naukri chhode bina switch ho sakta hai?" |
| Sach bolo | An ad Jiti really switched off (only if true) | "Sabse sundar ad maine band kar diya." |

## Results

Fill in after 24 and 72 hours. Compare after 10 reels.

| Posted | Reel | Show | Hours | Views | Reached | Avg watch | Shares | Saves | Demo bookings |
|---|---|---|---|---|---|---|---|---|---|
| 25 Dec 2026, evening | [Do Tiffin](https://www.instagram.com/reel/DhX_EN-A3eF/) | Ghar wale | 24 | 2,347 | 1,770 | 53 s of 139 s | 1 | 1 | |
| 26 Dec 2026, 8 pm | [Gate Number Do](https://www.instagram.com/reel/DhakvQphD4I/) | | 24 | 1,658 | 1,240 | 34 s of 113 s | 0 | 3 | |
| 27 Dec 2026, 8 pm | [Recorded Call](https://www.instagram.com/reel/DhdJhAbKyui/) | | 48 | 28,184 | 20,702 | 61 s of 126 s | 17 | 41 | |
| 29 Dec 2026, 8 pm | [Achaar](https://www.instagram.com/reel/DhiS-kCOU-k/) | | 24 | 8,394 | 5,547 | 52 s of 100 s | 0 | 10 | |
| 30 Dec 2026, 8 pm | [Ek Shirt, Do Dost](https://www.instagram.com/reel/Dhk324ihVbu/) | | 24 | 246 | 190 | 32 s of 134 s | 5 | 0 | |
| 31 Dec 2026, 8 pm | [Dadi Ko Sunai Nahi Deta](https://www.instagram.com/reel/DhnclUpQBBx/) | | 24 | 1,431 | 1,029 | 48 s of 136 s | 2 | 0 | |
| 1 Jan 2027, 1 pm | [Badhai Ho Sonu](https://www.instagram.com/reel/DhpRVFVNDST/) | | 24 | 23,890 | 15,338 | 62 s of 134 s | 11 | 24 | |
| 1 Jan 2027, 8 pm | [Sauvi Rejection](https://www.instagram.com/reel/DhqBZoTxhUr/) | | 24 | 1,821 | 1,292 | 49 s of 142 s | 1 | 2 | |
| 2 Jan 2027, 1 pm | [Biodata Mein Manager](https://www.instagram.com/reel/Dhr2HvgJoyE/) | | 7 | 4,544 | 3,028 | 58 s of 146 s | 0 | 5 | |
| 2 Jan 2027, 8 pm | [Raat Do Baje](https://www.instagram.com/reel/DhsmbeiB_LO/) | | | | | | | | |

Do Tiffin after 24 hours, also: 34 likes, 0 comments, skip rate 21.8% (Instagram's figure), 1 follower on the page. Demo bookings are not visible from here.

Gate Number Do after 24 hours, also: 26 likes, 0 comments, skip rate 23.3%, 2 followers on the page. Views of both reels almost stop after the first day (Do Tiffin: 2,347 at 24 hours, 2,359 at 48).

Recorded Call after 48 hours, also: 620 likes, 1 comment, skip rate 16.6%, 8 followers on the page. Best of the three on every number.

Achaar after 24 hours, also: 159 likes, 0 comments, skip rate 15.8% (the lowest so far), 10 followers on the page. Recorded Call after 72 hours: 28,793 views, 21,185 reached, 634 likes, 19 shares, 40 saves, 1 comment.

Ek Shirt after 24 hours, also: 7 likes, 0 comments, skip rate 28.6% (the highest so far), 10 followers on the page. The smallest reach by far, but 5 shares from 190 people. Achaar after 48 hours: 8,475 views, 5,612 reached, 160 likes, 10 saves. Recorded Call after 96 hours: 29,050 views, 21,378 reached, 20 shares.

Dadi after 17 hours, also: 31 likes, 0 comments, skip rate 19.9%, 10 followers on the page. Watched 48 s with the academy at 0:55; the two reels that name it at 20 s got 32 and 34 s. One more reel for the same hint, not proof. After 24 hours: skip rate 20.1%, still 31 likes.

Badhai Ho Sonu after 7 hours, also: 461 likes, 0 comments, skip rate 16.5%, 12 followers on the page. The fastest start so far: more views in 7 hours than any reel except Recorded Call has in total. Academy named at 1:16, watched 60 s. The three reels that went far (Recorded Call, Sonu, Achaar) have a skip rate of 15.9 to 16.7%; the others 20% or more. Fill in the 24-hour numbers after 1 pm on 2 January.

**Whole page, 25 to 30 December (read on 31 December, 9:15 am):** 29,283 people reached, 1,014 engaged, 77 profile visits, 1 tap on the website link, 10 followers. People watch, but almost nobody goes on to the profile. Skip rate and reach go together so far: Achaar 15.9% and Recorded Call 16.7% reached far more people than Do Tiffin 21.5%, Gate 23.9% and Ek Shirt 28% (13 hours: 217 views, 5 shares). Only five reels, so a hint, not a rule.

**When the academy is named and how long people watch (31 December, after the user asked if it comes too early):** Gate at 20 s: 34 s watched. Ek Shirt at 20 s: 33 s. Achaar at 41 s: 52 s. Recorded Call at 75 s: 61 s. Do Tiffin at 85 s: 53 s. Named early, the average is about 20 s shorter. Five reels, Ek Shirt with only 166 people, and no second-by-second curve from here, so likely, not proven. Dadi (23 s), Sonu (24 s) and Komal (21 s) also name it early. **Done, 31 December:** Dadi, Badhai Ho Sonu and Biodata were rewritten (`scripts/academy-later.md`), re-made and approved ("Approve all three films"). The academy is now named at 0:55, 1:16 and 0:54. Compare their average watch time with the five reels above.
