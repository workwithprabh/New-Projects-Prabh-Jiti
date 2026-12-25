# Ads, round 1: bookings for the ₹299 demo

**On hold, 25 Dec 2026:** the user said "I think the add ones we can ignore". No new work on ads until the user brings them up.

**Status, 25 Dec 2026:** version 2 of the scripts, waiting for a yes. The user on version 1: topics "somewhat correct, but scripting part, I think we should think a bit more". **"Seedhi baat": film approved 25 Dec 2026** (the user asked Claude to check and approve; picture, sound level, timing and facts passed, not judged by ear). **"Teen phone": approval taken back the same day.** The user saw what Claude missed: the daughter speaks with the narrator's male voice ("Papa, aap chahte kya ho?" and "Papa, inhone toh mana kar diya!"). Fixed the same evening with a young woman's voice; waiting for the user's yes. "Seedhi baat" must not run until the user confirms that the six hiring partners may be named in a paid ad. No ad money spent, nothing published.

**What was wrong with version 1:** one good first line, then the landing page read aloud. Nobody wanted anything, nothing could go wrong, and all three ended the same way.

**How version 2 is built**

- One ad changes **one** belief. Everything else stays on the page.
- A small story with something at stake in the first 3 seconds, a silence, and an answer nobody expects.
- The course is the reason the story turns, never a list.
- **One line for the whole campaign: "___ baad mein. Pehle demo."** It asks for a small step, not for ₹35,000.

**The promise (user, 25 Dec 2026):** "We are not committing that we will land them a job, but we are committing that we will help till interview to land the interview." In ads: **"Naukri ka vaada nahi. Interview tak saath."** We share the profile with companies when an opening fits. Never say "interview guaranteed" or give a number of interviews.

**The path:** ad, then ₹299 demo (Saturday, 12 noon, live), then Jiti picks, then the course.
**Facts:** from the three live pages, read 25 Dec 2026. They say the batch starts **Saturday, 9 January 2027**. No date is spoken, so the ads can run again.
**Small text through ads 1 to 3:** "Kahani banayi hui hai. Naukri ki guarantee nahi."

| # | Ad | For | They believe | We show | Length |
|---|---|---|---|---|---|
| 1 | Teen phone | Parents | "Sab institute jhooth bolte hain" | The one that says no | about 39 s |
| 2 | Chaar certificate | Freshers | "Certificate se naukri milti hai" | Work you did, even if it failed | about 50 s |
| 3 | Galti se print | BPO, sales, other jobs | "Seekhne ke liye naukri chhodni padegi" | Learn first, leave later | about 45 s |
| 5 | Seedhi baat (direct ad) | People already looking for a course | "Course sab jagah same hai" | Help until the interview, and the facts | about 42 s |
| 4 | Jiti ka "nahi" (real video) | People who saw an ad or the page, but did not book | "Pata nahi kaun hai" | Jiti, honest, face to face | about 25 s |

Last card on 1 to 3: Jiti's real photo, "Jiti AI Academy", "₹299 live demo", "Saturday, 12 baje, Google Meet".
Links: page + `?src=instagram&utm_source=meta&utm_campaign=demo&utm_content=<ad name>`.

## 1. Teen phone (`ad-teen-phone`), page /parents/

**Script approved, voice made 25 Dec 2026** ("Make the voice"): `audio/teen-phone-voice.mp3` (44 s, one take, 395 credits); with silences from `audio/join-teen-phone.py` = `teen-phone-voice-paused.mp3` (50 s). User on 25 Dec: "this is okay". Film made: `teen-phone.mp4` (53 s), code in `video_reels/story_kit/teen-phone/`. The daughter has her own voice since the evening of 25 Dec; waiting for a yes.

**Version 3, 25 Dec 2026** (user: "make the changes and then suggest if we should go ahead"): opens on the voices, and Papa asks "Toh phir, aap karenge kya?", so the help is answers, not a list. About 39 s at the pace of our last voice.

**Question in the viewer's head:** why does he cross out the ones who say yes? **Object:** Papa's list and pen.

| Voice | Picture |
|---|---|
| "Naukri pakki hai?" "Hundred percent, uncle!" Papa ne naam kaat diya. | First frame: Papa's pen on a list of three names, phone at his ear. The happy "yes", and the pen crosses it out |
| Teen institute. Ek hi sawaal. | The list, close. Two names left. His daughter watches from the door |
| Doosra bola, "Likh ke de denge!" Woh bhi kaat diya. | Crossed out harder. She holds her head |
| "Papa, aap chahte kya ho?" "Tere bhaiya ke time bhi, sabne haan bola tha." | The brother's certificate on the wall, dusty |
| Teesra phone. Jiti AI Academy. "Naukri pakki hai?" "Nahi." *(silence)* | The pen is already on the name. It stops in the air |
| "Naukri ka vaada koi nahi kar sakta." "Toh phir, aap karenge kya?" | Papa sits up. Now he really asks |
| "Digital marketing sikhayenge, AI ke saath." | He writes **Seekhna**; the class, with Jiti's real photo |
| "CV banwayenge." | He writes **CV**; the daughter's page fills up |
| "Jahan jagah khulegi, wahan profile bhejenge." | He writes **Profile**; it goes out to companies (no names, no logos) |
| "Practice karwayenge. Interview tak, hum saath hain." | He writes **Interview**; she sits outside an interview room, and the door opens |
| "Papa, inhone toh mana kar diya!" "Isiliye." | He draws a circle round the third name. She looks at the four words |
| Bharosa baad mein. Pehle demo dekhiye. Saath mein. Do sau ninyanve rupaye, Saturday, barah baje. | Both at one phone, then the card, with "Pehle hafte mein poori fee wapas" |

The answer on the phone comes from the academy, not from Jiti by name. The small text says the story is made up; the interview room shows no company and no job.

## 2. Chaar certificate (`ad-chaar-certificate`), page /

**Question:** why would anyone say that in an interview? **Object:** the pile of certificates.

| Voice | Picture |
|---|---|
| Chaar log. Chaar certificate. Ek naukri. | Four people on four chairs, the same paper in every hand |
| Sir sabse ek hi baat bolte. "Kuch kiya hua dikhao." Pehla, chup. Doosra, chup. Teesra bola, "Sir, certificate hai." "Hum call karenge." | Three papers land on a pile. He does not look up |
| Phir Ritu. "Sir, mera pehla ad fail ho gaya tha." *(silence)* | The other three stare. Sir looks up for the first time |
| "Kyun?" "AI ne likha tha, 'Best parlour in town.' Kisi ne dhyan nahi diya. Phir maine khud likha, 'Shaadi Sunday ko hai? Mehendi Saturday ko.'" | Her phone: the loud ad, then her own line |
| Sir ne kursi aage kheenchi. "Dikhao." | He pushes the pile aside and leans in |
| Yeh ad Ritu ne seekhte hue chalaya tha. Chachi ke parlour ke liye. Jiti AI Academy mein aap apna chhota business online laate ho. Ads khud chalate ho. AI ke saath. Phir hum aapki profile companies ko bhejte hain. Interview tak saath. | Class on the laptop; Chachi at her parlour door; Ritu corrects the AI; her profile goes out, and we are back at this same door |
| Certificate baad mein. Pehle demo dekho. Do sau ninyanve rupaye, Saturday, barah baje. | The pile of certificates, her phone on top, then the card |

It stops at "Dikhao". No job is shown.

## 3. Galti se print (`ad-galti-se-print`), page /professionals/

**Question:** will the boss read it? **Object:** the resignation letter.

| Voice | Picture |
|---|---|
| Aman ko resign letter delete karna tha. Galti se print ho gaya. | His finger, the wrong button, the printer starts far away |
| Printer boss ke cabin ke bahar tha. | He gets up and runs past the headsets |
| Yeh uska chautha letter tha. Har saal appraisal aata. Aath sau rupaye. Aman letter likhta. Phir EMI ka message aata. Delete. | Quick: "+ ₹800", typing, EMI message, delete |
| Is baar, boss pehle pahunch gaye. "Toh, jaa rahe ho?" *(silence)* | The page is in the boss's hand |
| "Abhi nahi, sir. Weekend pe seekh raha hoon. Digital marketing, AI ke saath. Taiyaar ho jaaunga, tab." | Aman stands straight for the first time |
| Boss ne letter moda. Cabin ka darwaza band kiya. Dheere se poochha, "Kaunsi class?" | He looks left and right; his own old appraisal letter is on the desk |
| Jiti AI Academy. Live, weekend pe. Naukri chhode bina. Aur interview tak, saath. | Two laptops, two homes, the same class |
| Resign baad mein. Pehle demo dekho. Do sau ninyanve rupaye, Saturday, barah baje. | The letter becomes a paper plane, then the card |

## 4. Jiti ka "nahi" (`ad-jiti`): real video, filmed by phone

Only if Jiti agrees with every word; Jiti changes any line. Upright phone, face to a window, quiet room, two takes.

> "Main aapko naukri ki guarantee nahi dungi. *(pause)* Par interview tak, main saath hoon.
> Main Jiti. Saat saal se digital marketing kar rahi hoon.
> Main kaam sikhaungi, AI ke saath. CV banwaungi. Jahan jagah khulegi, wahan aapki profile bhejungi. Interview ki practice karwaungi.
> Interview mein bolna aapko hai.
> Fee baad mein. Pehle demo mein aao, dekho main kaise padhati hoon.
> Do sau ninyanve rupaye. Saturday, barah baje."

## 5. Seedhi baat (`ad-seedhi-baat`): the direct ad, pages / and /professionals/

**Asked for by the user, 25 Dec 2026:** hook with job assistance, then the partners, the course, its strong points, the demo; "a bit direct". Script approved the same day ("Approve Seedhi baat"), with Cognizant, Accenture and Genpact spoken by name. Voice made (Mayank, one take, 360 credits): `audio/seedhi-baat-voice-paused.mp3`, from `audio/join-seedhi-baat.py`. Voice approved 25 Dec 2026 ("Approve the voice"). Film code in `video_reels/story_kit/seedhi-baat/`; result `seedhi-baat.mp4` (50 s), waiting for a yes. Jiti's teaching photo is from the academy page, cropped so that no company logo or other person shows. No story, so no "made up" text.

| s | Voice | Picture |
|---|---|---|
| 0–5 | Course toh sab sikha dete hain. Par interview tak saath kaun deta hai? | Big words. A row of certificates; then one closed door, "INTERVIEW". The last two words light up in gold |
| 5–10 | Agar aap AI aur digital marketing seekhna chahte hain, toh Jiti AI Academy hai aapke liye. | Jiti's real photo, the name, "AI + Digital Marketing" |
| 10–18 | Jab hamare hiring partners ke paas aapke layak jagah khulti hai, hum aapki profile unhe bhejte hain. Jaise Cognizant, Accenture aur Genpact. | A profile card flies out; six names come up: Cognizant, Accenture, Genpact, WNS, Concentrix, Teleperformance. Small text: "Har company khud chunti hai. Naukri ka vaada nahi" |
| 18–27 | Teen mahine. Live classes, weekend pe. Google ads, Meta ads, aur roz ka kaam AI se. Sab apne chhote business par, khud karke. | Month 1, 2, 3 as three cards; a small shop goes online; AI writes, a hand corrects |
| 27–37 | Ek batch mein sirf das log. Jiti khud padhati hain, IIM Visakhapatnam alumna. CV aur mock interview bhi. Aur pehle hafte mein theek na lage, toh poori fee wapas. | Four big ticks, one at a time: 10 log, Jiti teaching (real photo from the page), CV + mock interview, full refund in week 1 |
| 37–42 | Pehle demo dekh lijiye. Live, do sau ninyanve rupaye. Saturday, barah baje. Abhi book kijiye. | The door from the start, now open. Card: ₹299 live demo, Saturday 12 baje, Google Meet |

- "Hiring partners", as on the page, not "placement partners": that sounds like a promised job. The six names are the ones the live page shows (read 25 Dec 2026).
- Text: "AI + digital marketing, live, weekend pe. Naukri ka vaada nahi. Interview tak saath: CV, mock interview, aur profile hiring partners tak."
- Headline: Fee baad mein. Pehle demo. · Button: Book Now
- [ ] The user confirms that these companies are hiring partners and that we may show their names or logos in a paid ad.

## Text under each ad

| # | Text | Headline |
|---|---|---|
| 1 | Naukri ka vaada nahi. Interview tak saath: CV, practice, aur profile companies tak. Bachche ke saath demo join kijiye, sawaal khud poochhiye. | Bharosa baad mein. Pehle demo. |
| 2 | Certificate sabke paas hai. Kuch kiya hua dikhao. Apna pehla ad khud chalana seekho, AI ke saath. | Certificate baad mein. Pehle demo. |
| 3 | Aapne bhi letter likh ke delete kiya hai? Naukri chhode bina seekho. Weekend pe kaam hai toh weekday class bhi hai. | Resign baad mein. Pehle demo. |
| 4 | Naukri ka vaada nahi. Interview tak saath. | Fee baad mein. Pehle demo. |

Button on all: Book Now.

## Before any ad runs

- [ ] Yes on each script, then on each voice, then on each video.
- [ ] The landing pages say the same: they already list CV, mock interviews and "we share your profile when an opening fits"; the line "interview tak saath" is not there yet.
- [ ] Batch date: 9 January 2027 on the pages. Confirm it.
- [ ] The academy's own page and ad account. No other client's.
- [ ] A test booking shows up as a paid booking in the ad account, so Meta looks for people who book, not people who watch.
- [ ] Daily budget and end date from the user. Nothing is spent before that.

## Later

- Real students (five are on the pages): the strongest proof, only with each one's written yes for ads.
- "Top the batch, fee back": a real offer, but the rules do not fit in an ad. Keep it for the page.
