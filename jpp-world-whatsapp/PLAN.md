# JPP World: lead flow and WhatsApp automation plan

Status: planning. Nothing is built yet. The open questions are at the end.

## The team

| Person | Handles | The bot pings them when |
|---|---|---|
| Jiti | Calling | A new lead comes in, a lead asks for a call back, or a lead goes quiet after a quote |
| Pawan | Quotes | A lead needs a price, quote or estimate |
| Alam | Site visits | A lead books a visit |
| _to confirm_ | Anything else (fallback) | Claude isn't sure who should take it |

The live list is the **Team** tab of the Google Sheet. Partners' phone numbers go only there, never in this repo. To change who handles what, message the bot (for example "Alam now also handles X"). The bot repeats the change back and updates the Sheet only after a yes.

## The tools

- **Pabbly Chatflow:** the official WhatsApp Business API number and its **team inbox**. Every partner replies from the same JPP World number, so the customer always sees one number, and every chat stays logged.
- **Pabbly Connect:** carries leads in from each source to the Sheet and to Chatflow. It also calls Claude.
- **Google Sheets:** a **Leads** tab (one row per lead, with stage, owner and history) and a **Team** tab (who handles what).
- **Google Drive:** the brochure, past-project photos and videos, and quote PDFs.
- **Claude API:** answers customers' questions from the approved FAQ, and works out what each reply is about (quote, visit, call, other). It never quotes prices: those go to Pawan.

## How a lead flows

```mermaid
flowchart TD
  A[Lead comes in: Meta form, Click-to-WhatsApp ad, website] --> B[Row added to Leads sheet]
  B --> C[Instant WhatsApp: welcome + Drive link + buttons]
  B --> D[Jiti pinged: call now]
  D --> E{Jiti's call outcome}
  E -->|No answer| F[Bot: 'Tried calling, when suits you?' + time buttons; Jiti retries]
  E -->|Wants site visit| G[Bot offers slots → Alam pinged → reminders]
  E -->|Wants quote| H[Pawan pinged → quote sent]
  E -->|Not interested| L[Marked Lost + reason]
  C -->|Customer taps a button| G
  C -->|Customer taps a button| H
  G -->|Alam marks visit done| H
  H --> I[Quote follow-ups: Day 1, 3, 7; Jiti calls on Day 10]
  I -->|Yes| W[Won → onboarding + review request]
  I -->|No reply| N[Monthly nurture]
```

### Step 1: Capture (automatic, within seconds)
- Every source sends the lead through Pabbly Connect to the **Leads** tab, with its source, name, number, what they want, and the time.
- Stage: **New**.

### Step 2: First contact (automatic, within 1 minute)
- **Customised by service:** the lead's **Service** column (Rooftop, Interior design, Custom furniture) in the JPP World Leads sheet decides the Drive link and which questions are asked. The customer answers 5 quick tap-button questions about the property and the work before Jiti calls. Details are in [QUALIFY.md](QUALIFY.md).
- **To the customer** (approved template): "Hi {name}, thanks for contacting JPP World. I'm Jiti, I'll call you shortly. Meanwhile, here is our work: {Drive link}". Buttons: **Get a quote** · **Book a site visit** · **Call me later**.
- **To Jiti:** "New lead: {name}, {source}, wants {need}. Call now". Buttons for the call outcome: **Wants quote** · **Wants visit** · **No answer** · **Call later** · **Not interested**.
- **Outside working hours,** the customer gets "We'll call you at {opening time}" and Jiti's ping waits until then.

### Step 3: Jiti's call (a person, target within 15 minutes)
- Jiti taps the outcome button, and the bot does the rest. Jiti doesn't type into the Sheet.
- **No answer:** the customer gets "Tried calling you, when is a good time?" with time buttons. Jiti is reminded at that time. After 3 attempts the lead moves to follow-ups.
- **Not interested:** the bot asks Jiti for a one-tap reason (price, timing, location, other). The lead is marked **Lost**.

### Step 4a: Site visit (Alam)
- The customer picks a slot from buttons. Alam is pinged with the name, number, address and slot.
- **Reminders** to the customer: the day before and 2 hours before, with Alam's name. Alam gets a reminder too.
- After the visit, Alam taps **Visit done** and adds a note (size, needs). Pawan is pinged to prepare the quote.

### Step 4b: Quote (Pawan)
- Pawan is pinged with everything known so far (Jiti's call outcome, Alam's notes).
- Pawan sends the quote from the team inbox (a PDF or a Drive link) and taps **Quote sent**. Stage: **Quote sent**.

### Step 5: Follow-up after the quote (automatic, stops as soon as the customer replies)
| When | What the customer gets |
|---|---|
| Day 1 | "Any questions on the quote?" Buttons: **Looks good** · **Have a question** · **Need changes** |
| Day 3 | A similar past project (photos or a video) |
| Day 7 | A customer review, plus an offer with an end date (only an offer the team has confirmed) |
| Day 10 | Jiti is pinged to call |
| Day 30, then monthly | A useful update or a new project; no hard sell |

- **When the customer replies,** Claude answers from the FAQ. Price questions or changes go to Pawan, a visit request goes to Alam, and "call me" goes to Jiti.

### Step 6: Close
- **Won:** an onboarding message (next steps, contact person). After the work is done, a request for a Google review.
- **Lost:** the reason is saved. The lead moves to the monthly nurture list and gets an opt-out button.

## Connecting with customers
- **Speed comes first.** The WhatsApp goes out within a minute and the call within 15 minutes.
- **One number, real people.** Every message comes from JPP World's number and is signed by a person (Jiti, Pawan or Alam), not "Team".
- **Buttons over typing.** Customers tap, and the next step happens by itself.
- **Every follow-up adds something:** a photo, a review, an answer. None of them is a bare "just checking in".
- **A voice note from Jiti** after a missed call feels personal.
- **Easy opt-out,** and no more than one message a few days apart. If too many people block or report the number, Meta can limit it.
- **Claude only states facts the team has confirmed:** prices, offers and timelines. If it isn't sure, it hands over to a person.

## What's automatic and what's done by hand
| Automatic | By a person |
|---|---|
| Logging leads, the first WhatsApp, the Drive link | Jiti's calls |
| Pinging the right partner with a summary | Pawan's quotes |
| Slot booking and reminders | Alam's visits |
| Follow-up schedule, nurture, review request | Answers Claude isn't sure about |
| FAQ answers, working out what a reply is about | Negotiation and closing |
| Weekly report: leads by source, calls made, visits, quotes, wins | |

## Templates to get approved by Meta
Welcome + Drive link · missed call · visit confirmation · visit reminder · quote follow-up ×3 · monthly nurture · onboarding · review request · partner alert (utility type, so cheap and approved quickly).

These are needed because partners only get free messages within 24 hours of last messaging the bot. Outside that window, the partner alerts go out as cheap utility templates.

## Build order (each phase works on its own)
1. **Week 1, the core:** (step-by-step setup in [SETUP.md](SETUP.md)) the Sheet, the Chatflow number, capturing leads, the welcome message with the Drive link, the alert to Jiti, and Jiti's outcome buttons. This alone fixes speed.
2. **Week 2, routing:** pings to Pawan and Alam, slot booking, reminders, and the quote follow-up schedule.
3. **Week 3, Claude:** FAQ answers and working out what each reply is about. Before this goes live, test it on 20 or so real past questions.
4. **Week 4, reporting:** the weekly report from the Sheet, and a look at where leads drop off.

## Open questions
- JPP World's services: bathroom, kitchen, interior design, custom furniture, waterproofing, rooftop, flooring. Leads land in the **JPP World Leads** sheet (Meta form tab and Website tab).
- Service area: Ghaziabad and Noida (confirmed). Messages are in Hinglish (confirmed).
- A Drive folder of past work for custom furniture.
- Where leads come from today, and how many arrive a day.
- Working hours for calls and visits.
- Done 19 Dec 2026: 82879 18081 moved to the WhatsApp Business app and connected to Pabbly Chatflow (coexistence). Payment method added. Messaging limit 250 customers a day.
- Who gets leads that are neither a quote, a visit nor a call (the fallback).
- Whether a site visit always comes before a quote, or Pawan can sometimes quote straight away.

## Price answers
- The bot's prices and policy answers come only from the **JPP World Rate Card** Google Sheet (in the JPP World Drive folder). It has a Rate card tab (price from and price up to, per item) and a Policies tab.
- Bani is filling it in (shared on 19 Dec 2026). Until it's filled, every price question goes to Pawan.
- Fittings the customer chooses (WC, basin, taps, shower, accessories, appliances) are never priced by the bot.
