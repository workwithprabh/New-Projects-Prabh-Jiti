# Jiti AI Academy: first ads plan

Written 26 Dec 2026. **Nothing is live, and nothing goes live without a yes.**
Status, 26 Dec: the user said "Build Meta draft". `demo-dec26` is a draft in Ads Manager: 2 ad sets, 4 video ads and (27 Dec) 3 image ads, no errors from Meta, total spend cap ₹10,000,
Meta's automatic creative changes all off. Not published (checked in Meta 27 Dec: nothing has ever been published in this ad account). PMax is not started; see "Google Ads: where we are".
Budget from the user: ₹10,000 on Meta and ₹10,000 on Google Performance Max (PMax), to use in 15 days or less.

## Pending before the ads start (funnel QC, 28 Dec)

Checked on the live site at phone size: all 3 pages, form, ad details saved with the lead, prices and the Razorpay window (₹299 on each page, ₹40,000 on the students page). All pass. Ads draft: text, prices, links and dates match, no Meta errors.

**User to do (said "I'll do later", 28 Dec). Remind them before any ad goes live:**
1. Leads sheet: replace the `const PAID` line in Apps Script with the one in the website's `academy/README.md`, deploy as a *new version* of the same deployment, and add
   Paid ₹10,000, ₹13,334, ₹30,000 and ₹40,000 to the Status dropdown. Until then course payments stay "New"; ₹299 works.
2. Meta: add a payment method to the academy ad account (still none on 28 Dec).
3. One real booking: fill the form and pay ₹299, then check the sheet row, the Meta events and the refund. Meta has only ever received `PageView`,
   and both campaigns optimise for `Lead`, so a real `Lead` must arrive first. Also ask Razorpay if a single ₹40,000 payment is within the account's limit.
4. New batch date: pages say 9 Jan, the same day as the first demo. Suggested 16 Jan.
5. Teleperformance **is** a hiring partner (user, 28 Dec). Website branch `academy-teleperformance` adds it to every partner list on the 3 pages; needs the user's yes to go live.
   The ads stay as they are: the partners they show are all correct.
6. `student-ad`: leave out of the launch until its wording, logo and captions are fixed and the student agrees. The other ads can run without it.
7. The student list behind "86% of 160+ placed", which is on all 3 pages.
8. Ads say the demo is "har Saturday", but there is no class on 2 Jan. The pages show 9 Jan. Fine to run; reword if people ask.

## Goal and dates

- Goal: bookings for the ₹299 demo class. First number to watch: forms filled. Real number: demos paid.
- Meta: 30 Dec to 8 Jan, 10 days, ₹1,000 a day. If it is not ready by 29 Dec, aim for the 16 Jan demo instead.
- PMax: 10 days, ₹1,000 a day, from the day its conversion tracking works. Not before.
- First demo class: **Sat 9 Jan 2027** (user, 26 Dec; there is no 2 Jan class). The calendar and the sheet follow it (`Messages`, "First demo class").
  The website shows 9 Jan too (fixed and live 27 Dec). It still says the batch starts Sat 9 Jan, the same day. **Ask the user:** new batch date?

## Who, where, which ad

| | Career (60%) | Parents (40%) |
|---|---|---|
| Who | 20 to 35, all genders: students, freshers, people stuck in another job | 40 to 60, all genders, with a child aged 18 to 26 |
| Meta suggestions | Digital marketing, Social media marketing, Online advertising, Job hunting, Career and job listings, Career development, Canva | Parents with adult children (18 to 26), Higher education |
| Ads | `student-ad` (student v7), `hiring-ad` (hiring v4), `working-ad` (Send v2), images `career-offer-lime`, `career-offer-lavender` | `parents-ad` (parents v2), image `parents-offer` |
| Page | `/` for student, hiring and the images, `/professionals/` for working | `/parents/` |
| Meta spending hint (added to the row above) | Prefers high-value goods in India, or uses an iPhone/iPad | Same |
| Per day on Meta | ₹600 | ₹400 |

**Places, both channels:** Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad, Hyderabad (hiring partners recruit there), and Chandigarh, Mohali,
Panchkula, Jaipur, Dehradun (near enough to move to NCR). The user wants people who can pay ₹40,000, and no Bihar.
Dropped 26 Dec: Lucknow, Kanpur, Indore (only 3 to 4% iPhone users at 20 to 35, and further away). Later, with more budget: Mumbai, Pune, Bengaluru.
Meta has no income targeting in India. The price (₹40,000 or 3 payments) is in every ad's text and headline, to keep out people who can't pay.

**Language:** no language filter on Meta (many Hindi speakers use the app in English). Hindi and English on Google.

## Meta set-up

- Ad account "Jiti Ai Academy", pixel "Jiti AI Academy Website". The old Be Carrot pixel is full of test purchases; do not use it.
- One campaign, `demo-dec26`, goal Leads on the website, optimised for the pixel's `Lead` event (form filled). Move to `Purchase` when it has enough.
- Two ad sets, `career` and `parents`. Interests are suggestions, not a fence (Advantage+ audience on). Placements: Feed, Reels and Stories on
  Facebook and Instagram, plus Instagram Explore home.
- shortcut: Meta wants about 50 results a week per ad set to finish learning. ₹10,000 will not give that, so expect uneven days.
  That is why there are two ad sets, not six.
- Ad names must be exactly the names in the table: the leads sheet matches on them.
- URL parameters: `utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`

## Image ads (to compare with the videos)

- **User, 26 Dec: "Art nahi ad."** No clever ideas or story hooks in image ads. Say it straight: Digital Marketing + AI Course, job assistance,
  company logos, the course fee large, "Register for demo".
- **User, 26 Dec:** a static with stripes and two full sets of logos was "very cluttered". The next one (large photo, one set of logos) got: show the
  hiring partners in the same post too, keep Jiti's photo small in a circle or frame, use colours that matter, think about human psychology.
- **Static layout approved, 26 Dec.** Sizes: **1:1 and 9:16 only** (user). It answers the viewer's questions in order: what is it, will I get a job (hiring
  partners straight under "Job Assistance"), can I trust them (Jiti in a circle, three brands), how much, what now. Gold stops the scroll, white
  holds the proof, black marks job assistance and the button (on the other colours, gold does that job).
- Evidence behind it: in 1,363 print ads, a larger picture did not raise attention to the ad, more text area did (Pieters and Wedel, 2004). No study
  found that one colour always wins; contrast is what we rely on. None of it is tested on our audience: our own cost per paid demo decides.
- Timings, instalments and "not a job guarantee, each company decides who it hires" go in the ad text, always.
- **Correction, 27 Dec:** gold against blue is not a real test. Meta treats ads that look alike as versions of one creative, so test different ideas,
  one colour each. The offer static runs in gold only.

### What every static must have (user, 27 Dec: "we are missing the hiring partner logos"; "List is complete")

1. Course name: Digital Marketing + AI Course. 2. "with Job Assistance". 3. Hiring partners, one row of 4 logos on white. 4. Course fee ₹40,000, large (the plan with job assistance, never ₹30,000 here).
5. Button: Register for ₹299 demo. 6. Jiti AI Academy, small. Added 27 Dec: 7. "3 months, live weekend classes". 8. "₹299 fees mein adjust" by the button
(only true if they join, so the ad text must say "if you join").
- Jiti's round photo on all. The brands Jiti runs marketing for: offer static only, in their own white box, so nobody thinks those brands hire our students.
- **Never write "guarantee nahi" or similar on a static** (user, 27 Dec). Ask about help with the job search, never "Job milegi?" with a "haan". The "not a
  job guarantee" line stays in the ad text. This also applies to the parents' letter.
- **User, 27 Dec, overrides the above and the words in the table below:** statics in simple English, no "demo dekho". No "adjusted in your fee" line on the image
  (it stays in the ad text). Fee as "₹40,000", with "course fee, or 3 payments of about ₹13,333" as a small second line (user, 28 Dec).
  The class line moves up beside "with Job Assistance". No carousel work for now. The offer static is final (user, 27 Dec) in three
  colours: `career-offer-lime` and `career-offer-lavender` for the young (20 to 35), `parents-offer` in gold for parents (40 to 60, "For your son or daughter").
  Lime and lavender are the same design, so Meta may count them as one creative: do not read the result as a test of two ideas.
  The chat and 299 pictures are on hold with the old Hinglish words: do not use them.
  Videos stay in Hinglish; ad text says classes are in Hinglish (proposed).
- **Offer statics redone, final (user, 27 Dec):** Claude and ChatGPT as logo + name under the headline, "3 months, live on weekends / Only 10 students a batch"
  beside job assistance, more space, and in 9:16 the price and button moved up, clear of Reels' caption and buttons. The Meta draft has
  the new images in both sizes since 27 Dec, with text, links and settings unchanged.
- Only the middle of the picture changes from ad to ad, with one idea in it. In the ad text, not on the picture: first-week
  refund, "not a job guarantee". Not used until confirmed: the 86% line, salary, any date.

### Statics plan from the research (27 Dec)

Made: `career-offer` (layout approved), `career-chat` and `career-299` (redone 27 Dec with all six elements, waiting for the user's yes), each in 1:1 and 9:16 in `images/`.
Not made: the two parents statics.

| Ad | Idea | Words on it | Why |
|---|---|---|---|
| `career-offer` | Offer banner (made, gold) | As approved | Education: 8.76% hit rate, 1.5 spend ratio |
| `career-chat` | Chat with two straight answers | Experience nahi hai, chalega? Haan, zero se shuru. / Job dhoondhne mein help milegi? Haan. In hiring partners ke saath interview schedule karte hain (4 logos). | Education: chat style 11.28%, highest spend ratio (3.0) |
| `career-299` | Words only | "₹40,000 ka course. Pehle ₹299 mein demo dekho." ("demo" added so nobody thinks the course costs ₹299) | All industries: text only 11.6%, the best asset type; price comparison hooks 10.89% |
| `parents-offer` | Offer banner for parents | Same, "For your son or daughter" | Same as the first |
| `parents-letter` | Short letter signed by Jiti | Live classes, 10 students, CV and mock interviews; sit in the ₹299 demo with your child, then decide | Letters: 9.22% in Education, near the top in most industries |

- The chat is a list of common questions, never shown as a real student's chat. No WhatsApp logo. Jiti approves the letter's words before it is made.
- Carousels wait for round 2: lowest hit rate of 15 asset types (4.45%), though from only 15 winners.
- Source: Motion Creative Benchmarks 2026, 578,750 Meta ads, Sep 2025 to Jan 2026. "Hit" means the ad got 10 times the account's usual spend, not that it
  sold more. It covers the big sale season, and nothing in it is about Indian course ads. Our cost per paid demo decides.

- Files come from `images/make.js`. The three offer images are in the Meta draft (new versions) and the sheet's `Ad results` tab (27 Dec): 9:16 in Stories and Reels, 1:1 everywhere else.
- **First line of the ad text (new copy in all nine drafts, 27 Dec, user approved):** it must say what the ad sells on its own, because the rest is behind "more".
  Meta's previews: Instagram feed cuts at about 57 to 65 characters, Reels at about 25 to 40, Facebook feed shows 3 lines plus the headline, image Stories show no text,
  the description shows nowhere. Aim for 57 characters or fewer and check in Meta's preview, a count alone missed two. First lines now:
  - `career-offer-lime`, `career-offer-lavender`: "Learn digital marketing + AI. Then get help finding a job."
  - `parents-offer`: "Get your child job-ready in 3 months: digital marketing + AI."
  - `student-ad`: "Digital marketing + AI karke seekho, job assistance ke saath."
  - `hiring-ad`: "Fresher? Digital marketing + AI seekho, job assistance ke saath."
  - `working-ad`: "Job ke saath digital marketing + AI seekho, weekends par."
  - `parents-ad`: "Bachche ko job-ready banaiye: digital marketing + AI."
  - All four videos end with "Job assistance milegi, guarantee nahi. Hire karna company ka faisla hai."
- **Reels cover (28 Dec):** Instagram Reels lays Meta's headline card over everything below y=1400 of the 1920 frame. `hiring-ad`, `working-ad` and `parents-ad`
  are exported again with captions and cards above it (same voices), five partner logos (Teleperformance was left out; the user confirmed it as a partner on 28 Dec) and the job assistance list on screen from the start.
  All three are in the Meta draft (28 Dec, user approved), not published. The small labels at the bottom and the ₹299 strip are still covered in Reels.
  **Open:** `student-ad` still has low captions, "Placement Assistance" and the Teleperformance logo; its source is not in this repo.
- Always fill the ad's description field (now "With job assistance"). Left empty, Meta fills it with text from the website.
- Judge by cost per **paid demo**, then cost per form, not clicks. Meta will not split the money evenly.
- Confirm before they run: the logo rules of Claude and ChatGPT allow it; every brand is a current client of Jiti's; any hiring partner shown is current and fine with its logo in a paid ad.

## Two course plans (user, 28 Dec 2026): built, NOT live

- Course ₹30,000 (₹10,000 x 3) and Course + Job Assistance ₹40,000 (₹13,334, ₹13,333, ₹13,333; regular fee ₹49,999). Say "Job Assistance", not "Career Support".
- The job plan adds CV, mock interviews, job-ready kit, interview scheduling with hiring partners (user, 28 Dec: this, not "profile shared"; logos shown) and the WhatsApp job community. The other 4 bonuses are in both.
- Each page talks only to its own reader: students, parents, professionals. No "working people" or "business owners" on the students page.
- **Live on the website since 28 Dec** (user approved). Still to do by the user: the new amounts in the leads sheet's Apps Script (README, `PAID`) and its Status dropdown.
  Until then a course payment shows in Razorpay but its row stays New; ₹299 is not affected. Then publish the ads, only with a yes.
- The old price, ₹35,000, was never told to anybody (user, 28 Dec), so no one keeps it.
- Confirmed by the user, 28 Dec: ₹49,999 is the regular fee; the hiring partners are fine with their logos; toppers get the fee back on both plans.
- "Interview scheduling with our hiring partners" everywhere, never "profile shared" (user, 28 Dec). Still old: the voices of `teen-phone.mp4` and `seedhi-baat.mp4` (ads on hold) say the profile is sent, so they need new lines before use.

## Google Ads: where we are (27 Dec 2026)

- Account made by the user. Its number is not kept here (public repo): ask the user.
- Tag live on all four pages (website PRs 121 bonuses, 122 tag): Tag Manager loads the Google Ads tag, live address only. It counts **visits only**. Privacy page updated.
- **No Google ads before both conversions work.** The user creates them in Goals > Conversions with the manual code option, then sends the codes:
  `Form filled` (submit lead form, no value, count One) and `₹299 paid` (purchase, different values, count One). Claude adds them to `track()` on the pages,
  tests, and shows the user before going live. The custom form also fires `Lead`: keep it out of the demo conversion.
- Access: the Claude environment has a Google Ads API login saved. It works, but has no permission on the academy account yet (checked 27 Dec).
  Fix: the user adds that login's email in Admin > Access and security, with Standard access, and accepts the invite.
  Backup: a separate login through Google Cloud (Google Ads API, Explorer access, service account). No developer token or manager account needed since Sept 2026.
  Google's own MCP can't create campaigns. Paid connectors such as Adspirer can.
- Once it opens: only touch the academy account, build everything **paused**, show the user, and go live only with their yes.
- Still open: Search first (Claude's advice) or PMax; billing; advertiser verification.

## PMax set-up (to build once we have access, or by hand)

Plan revised 27 Dec, **waiting for the user's yes**. Nothing is built.

- **Advice given:** a new account has no conversions for PMax to learn from, so start with Search on the same words and add PMax after about 15 forms.
  The user asked for PMax; Search first is their decision. The conversion set-up, words and dates are the same either way.
- One campaign, `pmax-demo-jan27`, ₹1,000 a day for 10 days, ₹10,000 in all. Proposed 4 to 13 Jan (covers the demo on 9 Jan and the push for 16 Jan).
  Google can spend up to twice the daily amount on one day, so set the end date.
- Main goal: form filled. Also recorded: ₹299 paid (with its value). WhatsApp taps are only watched, never a goal. Bidding: maximise conversions, no target cost at first.
- People **in** the places, not "interested in". Same places as Meta. Hindi and English.
- Off: final URL expansion, automatically created text, automatic video and image changes. Use campaign negative keywords (below).
- Two asset groups:

| Asset group | Final URL | Audience signal |
|---|---|---|
| `google-students` | `https://academy.becarrot.com/?utm_source=google&utm_medium=pmax&utm_campaign=pmax-demo-jan27&utm_content=google-students` | 18 to 34; the search themes below |
| `google-working` | `https://academy.becarrot.com/professionals/?utm_source=google&utm_medium=pmax&utm_campaign=pmax-demo-jan27&utm_content=google-working` | 25 to 44; the search themes below |

- Search themes: digital marketing course, digital marketing course online, digital marketing course with placement, AI marketing course, performance marketing
  course, Meta ads course, Google Ads course, social media marketing course, weekend digital marketing course, career change to digital marketing.
- Negative keywords: free, pdf, youtube, udemy, coursera, google digital garage, answers, quiz, internship, vacancy, salary, agency, services, login.
- Images needed (Google Ads Help, 27 Dec): wide 1200x628 and square 1200x1200 are required, 4:5 960x1200 recommended, square logo 1200x1200 required. JPG or PNG, 5 MB at most.
  We have squares; wide, 4:5 and logo are still to make. Same static rules as Meta.
- Videos on YouTube (unlisted is enough): student v7 and Send v2. Vertical only today; Google can auto-make videos when a shape is missing, so keep that off or make square and wide cuts.
- Stop point: read the leads at ₹3,000. No real people by then: stop and move the rest to Search.

Headlines (30 characters or fewer, 15 is the most allowed):

- Digital Marketing + AI Course
- AI + Digital Marketing Course
- ₹299 Live Demo Class
- Course Fee ₹40,000
- Pay in 3 Monthly Payments
- With Job Assistance
- Mock Interviews and CV Help
- Live Weekend Classes
- Only 10 Students a Batch
- Learn Meta and Google Ads
- Learn ChatGPT and Claude
- Taught in Hinglish
- 3-Month Live Online Course
- For Students and Job Changers
- Learn from an IIM Alumna

Long headlines (90 or fewer):

- Learn digital marketing with AI in live weekend classes. Start with a ₹299 demo class.
- 3-month live course in Hinglish. 10 students a batch, mock interviews and CV help.
- Digital Marketing + AI Course with job assistance. ₹40,000, or 3 monthly payments.
- Meet your teacher before you pay the full fee. Join a live demo class for ₹299.

Descriptions (90 or fewer; the first is 60 or fewer):

- Live demo class with Jiti on Google Meet, Saturday 12 noon.
- The ₹299 comes off your fee if you join the 3-month course. Book your place now.
- Taught by Jiteshwari Jain: 7+ years in digital marketing, IIM Visakhapatnam alumna.
- Job assistance: CV help, mock interviews and LinkedIn. Course fee ₹40,000.
- Run Meta and Google ads, and use AI for daily marketing work. Live classes, 10 students.

## Rules while it runs

Costs below come from agency blogs (₹200 to ₹450 for one education form in India). They are a guess until we have our own numbers.

| When | Do |
|---|---|
| First 3 days | Change nothing, unless a page, form or payment is broken |
| An ad has spent ₹900 with no form | Stop that ad |
| Many forms, no payments | Do not raise the budget. Call five people and ask why |
| A form costs under ₹450 and people pay ₹299 | Raise that ad set by 20%, once every 3 days |
| ₹10,000 is used | Stop. Decide the next budget from cost per **paid demo** and per enrolment. One enrolment on either plan pays for both budgets |

Every morning: enter yesterday's spend in the sheet's `Ad spend` tab, clear `WhatsApp to send`, call everyone who paid.

## Leads sheet and WhatsApp

- Sheet: "Academy Leads" (link is not kept here because this repo is public).
- **Never move or insert anything in Registrations columns A to P**: the website writes there. Q to X are ours.
- `WhatsApp to send` fills itself with who is due which message. `Messages` holds the texts, the Meet link and the batch date.
- Stage 1, now: tap the link, send from the phone, type today's date in the column it names.
- Stage 2, automatic: the official WhatsApp API sends from the same tab and writes the date. Needs: which number, a paid tool or Meta's own API, and Meta's yes
  to the message texts. The website already says people agree to these messages and can reply STOP.

## Custom course ads (page `/custom/`; draft in Meta, not published)

- **User, 27 Dec:** sell the choice, not one skill such as Meta Ads. Say clearly it is AI and digital marketing only. For students too, not only professionals.
- Message, same as the page (approved and live 27 Dec): "Choose the AI and digital marketing skills you want. Pay only for those." Button: Customise my course.
- From ₹6,000 for 2 one-hour classes, live, one-to-one with Jiti. No hiring partner logos and no job assistance: this course does not include it.
- Images `custom-skills` (tick list, black) and `custom-topics` ("My course" page, gold), 1:1 and 9:16, from `images/make.js`. User's additions, 27 Dec: the brands
  Jiti works with; Claude and ChatGPT as logo + name under the headline (Jiti teaches both); no Canva logo; smaller text with more space around it;
  "for 2 live, one-to-one classes, 1 hour each" under the price. Final (user, 27 Dec).
- The example on an image must fit the price beside it: "From ₹6,000" goes with one simple skill, not three big ones.
- Before publishing: Hyundai, Tata Motors and Fortis are current clients and fine with paid ads; check the logo rules of Claude and ChatGPT;
  Jiti confirms the three topics fit in 2 classes.
- Proposed, waiting for a yes: video "Mujhe sirf...", age 18 to 50, ₹5,000 over 10 days on Meta after the demo ads end.
- **`custom-jan27` is a draft in Meta (27 Dec), not published, no errors.** ₹500 a day on the campaign, spend cap ₹5,000, 9 Jan 6:00 to the end of 18 Jan, one ad set `custom`,
  no interests, button "Learn more". Budget and dates still need the user's yes; ad text is approved (27 Dec).
- What is in it: campaign `custom-jan27`, goal Leads on the website, one ad set, ages 18 to 50, same places as above, ads `custom-skills` and `custom-topics`
  (9:16 in Stories and Reels, 1:1 elsewhere), Meta's automatic creative changes off, same URL parameters, page `https://academy.becarrot.com/custom/`.
  - Text: "Pay only for the AI + digital marketing skills you want to learn. Want one skill, not a full course? Tell Jiti what you want to learn, and she plans your
    classes around it. Live, one-to-one, on Google Meet. She teaches both ChatGPT and Claude. From ₹6,000 for 2 classes of one hour each. Your fee depends on the skills
    you choose. You see it on WhatsApp before you pay."
  - Headline "One-to-one classes from ₹6,000". Description "Live, one-to-one, from ₹6,000".
- The custom form fires the same `Lead` event as the demo form (`content_name` "Custom course"). Separate them in Ads Manager before either campaign is judged.
- Ask Jiti: how many one-to-one hours a week?

## Before going live

- [ ] Payment method on the "Jiti Ai Academy" ad account (user, in Ads Manager). Meta still shows none on 27 Dec
- [x] Yes to this plan, then Claude puts the campaign in as a draft (26 Dec)
- [x] Meta's AI label: user said skip (26 Dec). The declaration is left blank, not set to "no AI", because the voices are AI
- [ ] User looks at the four ads in Ads Manager and says yes to publishing. If that is after 30 Dec, move the end date too
- [ ] Student in the student ad has agreed to be in an ad; the "86% of 160+ students" records exist
- [x] Google Ads tag live on all four pages, privacy page updated (27 Dec). It counts visits only
- [ ] Google Ads, still needed: access for the saved login, conversion codes for form filled and ₹299 paid, billing, verification, Search or PMax
- [ ] One real ₹299 booking, then a refund: on 26 Dec the pixel had only ever received page views, no Lead or Purchase
- [ ] 6 to 9 posts on Instagram first: the page had 1 post and 1 follower on 26 Dec
- [x] Meet link in the `Messages` tab (26 Dec): a weekly Saturday 12 to 1 event in Jiti's Google Calendar, same link every week. The link is not kept here
- [ ] One real ₹299 test payment from a phone, then refund it
