# JPP World: WhatsApp bot plan

Status: planning. Nothing is built yet.

## Stack

- WhatsApp Business API through **Pabbly Chatflow**, with **Pabbly Connect** carrying leads in from forms, ads and Sheets.
- **Claude** (through its API) answers lead questions within WhatsApp's 24-hour reply window, using only the approved FAQ.
- Follow-ups after the window closes are Meta-approved templates, never Claude.
- This is the same stack as BCarrot Academy.

## Who handles what

The live list is a Google Sheet. Partners' phone numbers go in that Sheet, never in this repo.

| Partner | Handles | Gets pinged when |
|---|---|---|
| Pawan | Quotes | A lead asks for a price, quote or estimate |
| Alam | Site visits | A lead wants a visit, or agrees to one |
| _to confirm_ | Everything else (fallback) | Claude isn't sure who should take it |

To change who handles what, message the bot (for example "Alam now also handles X"). The bot repeats the change back and updates the Sheet only after a yes.

## Lead flow

1. **New lead (instant):** a welcome template plus the relevant Drive link, then 2–3 button questions (what they need, location, timeline).
2. **Asks for a quote:** Pawan gets a WhatsApp with the lead's name, number, need and location. The lead is told "Pawan will share your quote".
3. **Wants a site visit:** Alam gets the same kind of summary. The bot asks the lead for a preferred day and time slot.
4. **Asks a question:** Claude answers from the FAQ. If it isn't sure, or the question is about price, it hands over to Pawan or the fallback partner. It never makes up prices or offers.
5. **No reply:** follow-up templates on Day 1, 3, 7, 14 and 30, each carrying something useful (a past project, a testimonial, the FAQ, an offer). The sequence stops as soon as the lead replies.
6. **Logging:** every lead becomes a row in the leads Sheet: source, stage, owner (Pawan or Alam), last message.

## Open questions

- What JPP World sells. This decides the FAQ, the Drive links and the follow-up content.
- Where leads come from (Meta lead forms, Click-to-WhatsApp ads, website) and roughly how many arrive a day.
- Whether the WhatsApp API is already set up on Pabbly Chatflow.
- Who takes leads that are neither a quote nor a site visit, and whether a site visit has to come before a quote.
- Whether Pabbly Chatflow supports WhatsApp groups. Groups also need Meta's green tick, so for now partners are messaged one to one.
