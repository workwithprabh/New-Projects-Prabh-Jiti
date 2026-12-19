# JPP World: connection setup, from scratch

Goal of this stage: every new lead reaches WhatsApp automatically, and the team sees it. The bot's replies (QUALIFY.md) and follow-ups (PLAN.md) come later. This only builds the pipes.

## What exists today

- **Website** `jppworld.becarrot.com/start/` is a step-by-step form. It already asks the service, goal, rooftop home and build type, furniture item, space size, timeline, area and slot. It works out Hot, Warm or Cold itself.
- **On submit, two things happen:**
  1. It posts the lead to a **Google Apps Script** web app, which writes the row to the **Website** tab of the *JPP World Leads* sheet. The script's address is in `start.js` (`LEADS_ENDPOINT`).
  2. It **opens WhatsApp to 8287918081** with the lead's details typed in. If the customer presses send, *they* started the chat, so the bot can reply for free with no approved template for 24 hours.
- **Meta lead-form ads** land in the **Meta Leads** tab.
- **No WhatsApp API yet.** 8287918081 is on the phone app.

## The big decision: which number

**Recommended: keep 8287918081 and use "coexistence".** The same number works in the WhatsApp Business phone app *and* in Pabbly Chatflow at the same time.
- The website, ads and old chats all keep pointing at the number customers already know.
- The team can still reply from the phone. Messages sent from the phone app stay free. Messages sent through the API are charged by Meta.
- **In Pabbly Chatflow, connect using "WhatsApp Connect", not "Manual Token".** Manual Token moves the number off the phone app for good. Confirm with Pabbly support first, because their forum answers conflict.
- **Requirements:** the number must be active on the WhatsApp **Business** app (not personal WhatsApp), the app must be up to date, and the phone that has it must be present during setup (for a QR scan or OTP). Old chat history may not copy into Chatflow.

The alternative is a fresh number used only for the API. It's cleaner, but the website, ads and visiting cards would all need changing.

## Steps

### Phase A: accounts (you; mostly waiting on Meta, 1–3 days)
| # | Step | Notes |
|---|---|---|
| A1 | Open the **Meta Business portfolio** that runs the JPP World ads (business.facebook.com) | Use the same portfolio, so ads, the Page and WhatsApp stay together |
| A2 | Start **business verification** for *Laying Infrastructure Pvt. Ltd.* | The website already shows the legal name, GSTIN and address, which Meta checks. Upload the GST certificate or Udyam certificate |
| A3 | Make sure 8287918081 is on the **WhatsApp Business app**, updated, with the phone at hand | |
| A4 | Create the **Pabbly Chatflow** account and connect the number with **WhatsApp Connect** (coexistence). Display name: **JPP World** | Meta reviews the display name |
| A5 | Add a **payment method** in Meta (WhatsApp Manager, then Payment settings) | Needed for template messages |
| A6 | Add **Jiti, Pawan, Alam** as team members in Chatflow | Their numbers go into Chatflow, not this repo |

### Phase B: connect the leads (together, about a day once A is done)
| # | Step | Notes |
|---|---|---|
| B1 | In **Pabbly Connect**, create workflow *"JPP website lead → WhatsApp"* with a **Webhook** trigger | This gives a webhook address |
| B2 | Have the **Apps Script** forward each lead to that webhook (snippet below) | Instant and reliable. Pabbly's "new Sheet row" trigger often misses rows that a script adds |
| B3 | Workflow actions: **add or update the contact in Chatflow**, tagged with service, area and priority, then **send Jiti an alert** with the lead summary | The customer message comes in B5 |
| B4 | Workflow *"JPP Meta lead → WhatsApp"*: **Facebook Lead Ads** trigger, then add a row to the Meta Leads tab, then the same Chatflow steps | This replaces copying leads from Meta by hand |
| B5 | Submit **templates** to Meta now, because approval takes from hours to a day or two: one welcome template per service (rooftop, interior, furniture), one general welcome, and a **utility** alert for partners | Wording is in QUALIFY.md. Each one has a **Start** button |
| B6 | Add a step that sends the welcome template **only if the customer hasn't messaged within 10 minutes** | Customers who sent the website's WhatsApp message are already talking to us; don't message them twice |
| B7 | **Test** with your own number: fill the website form, check the Sheet row, the Chatflow contact, the welcome message and Jiti's alert. Do the same with a Meta test lead (Meta's Lead Ads Testing Tool) | |

### Phase C: the bot (later)
Qualifying questions by service (QUALIFY.md), routing to Pawan and Alam, and follow-ups (PLAN.md).

## Apps Script change (B2)

Add this to the existing `doPost(e)`, **after** the row is written, so the lead is never lost even if Pabbly is down:

```js
// Forward the lead to Pabbly Connect. Errors are ignored: the Sheet row is already saved.
try {
  UrlFetchApp.fetch(PropertiesService.getScriptProperties().getProperty('PABBLY_WEBHOOK_URL'),
    {method: 'post', payload: e.parameter, muteHttpExceptions: true});
} catch (err) { console.error('Pabbly forward failed: ' + err); }
```

Put the webhook address in **Script properties** (Project settings, then Script properties, key `PABBLY_WEBHOOK_URL`), not in the code. Then **redeploy the web app as a new version of the same deployment**. Creating a new deployment would change the address the website posts to.

## What I need from you
1. Is 8287918081 on the **WhatsApp Business** app, and whose phone is it on?
2. Access to the **Meta Business portfolio**: is the business verified already?
3. Access to the **Apps Script** behind the leads form, either from the sheet's Extensions menu or wherever the website's script lives.
4. Is the Pabbly Chatflow account created, or should it be created fresh?
