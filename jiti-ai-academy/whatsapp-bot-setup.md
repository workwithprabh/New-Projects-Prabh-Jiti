# WhatsApp AI bot: setup checklist

Goal of this first version: a student messages the academy on WhatsApp and gets a sensible reply from Claude within seconds. Memory of earlier messages, booking, handover to a person and follow-ups come after it works.

How it fits together:

```
Student's WhatsApp
   → Pabbly Chatflow (your WhatsApp number on Meta's official system)
   → Pabbly Connect workflow (you already own this)
   → Claude writes the reply, using whatsapp-bot-instructions.md
   → Pabbly Chatflow sends the reply back
```

Button and menu names below may be worded slightly differently on screen. If something doesn't match, send a screenshot.

---

## Phase 1: academy number on Pabbly Chatflow (about 20–30 min)

Decision: the bot uses a separate academy number (not 9818338793, which has other projects' chats). WhatsApp is NOT installed on it. You reply to students yourself from the Chatflow Inbox in a browser.

Follows Pabbly's guide "Method 1: WhatsApp Connect (Add New Whatsapp Business Number)" at https://docs.pabbly.com/pabbly/pabbly-chatflow.

Keep ready: a laptop with Chrome, the phone with the new SIM (for the OTP), your Facebook login, and your Pabbly login (the same one as Pabbly Connect).

A. Open Chatflow
1. https://www.pabbly.com/chatflow/ → Sign in with your Pabbly Connect login (or Sign up free with the same email).
2. If asked to pick a plan, choose **Free**. You land on the Chatflow dashboard.

B. Connect the number
3. Dashboard → **Add WhatsApp Number** (top right) → dropdown arrow → **WhatsApp Connect (Preferred)**.
4. First window: pick the new-number option, NOT "I want to use a number that is currently active on the WhatsApp Business app". Choose **Connect without a catalog**, allow pop-ups, then **Continue with Facebook**.
5. Facebook window: log in → **Get started** → business portfolio: choose or create **Be Carrot** (website https://academy.becarrot.com, country India).
6. Setup option: **Start with a new WhatsApp phone number**.
7. WhatsApp Business account: **Create a new WhatsApp Business account**.
8. Profile: account name **Be Carrot Academy**, display name **Jiti's AI Academy**, category **Education**.
9. Phone number: enter the new number → code by **Text message** or **Phone call** → enter the 6-digit code.
   Do NOT pick "Get a free WhatsApp number" (a US +1 555 number that can only send).
10. Permissions: leave all ticked → confirm → wait → **Finish**. The number appears on the Chatflow dashboard.

C. Settings
11. If Chatflow or Meta asks for a payment method or message credits, add your card. Replies to people who message first are free (up to 1,000 a month).
12. Make sure no chatbot, welcome message or keyword reply is switched on in Chatflow.

D. Test
13. From your own phone, send "hi" to the new number. It should appear in the Chatflow **Inbox**.
14. Reply "hello" from the Inbox. It should arrive on your phone.

✅ Done when: both 13 and 14 work.
⏳ Meta reviews the display name and business in the background, usually within 24 hours. You can keep going.

Keep the SIM recharged, or the number can be switched off.

---

## Phase 2: Claude API key (about 10 min)

1. Sign up at https://platform.claude.com and create the organisation **Be Carrot**.
2. https://platform.claude.com/settings/billing → add your card → **Buy credits**, the minimum (about $5). Turn on international transactions in your bank app first. Leave **auto-reload off**.
3. Settings → **API keys** → **Create key**, named `pabbly-whatsapp-bot`. Keep the tab open; you'll paste the key into Pabbly in Phase 3, step 4. It's shown only once. Never paste it into WhatsApp, email, the website or a chat.

✅ Done when: you can see your credit balance and you have the key.

---

## Phase 3: Pabbly Connect workflow (about 20–30 min)

Log in to Pabbly Connect → **Create Workflow** → name it `WhatsApp AI bot`.

1. **Trigger:** app **Pabbly Chatflow**, event **New Message Received** → Connect (sign in or paste the Chatflow API token Pabbly asks for).
   Then, from a different phone, send the number: "Hi, course ke baare mein batao". Click Save / Send test request in Pabbly and check that the message text and the sender's phone number appear.
2. **Only reply to text messages:** add **Filter by Pabbly**, continuing only if the message text field *exists* (is not empty). This stops voice notes and images from sending Claude an empty message.
3. **Claude writes the reply:** add app **Anthropic (Claude)**, event **Create Message** → Connect → paste the API key from Phase 2.
   - Model: **Claude Haiku 5.5** (about 10 paise per reply). Pick Claude Opus 5.5 instead if Haiku's answers aren't good enough (about ₹2–3 per reply).
   - System prompt: paste the instructions block from `whatsapp-bot-instructions.md` (everything between the two lines).
   - User message: map the **message text** field from step 1.
   - Max tokens: 600.
   - Save and test: you should see a reply written for the student.
4. **Remove the hidden tags:** add **Text Formatter by Pabbly** → Replace. In Claude's reply, replace `#BOOK` with nothing. Add a second Replace step for `#HUMAN`. (Later, these tags will trigger booking and handover. For now they're just hidden.)
5. **Send the reply:** add app **Pabbly Chatflow**, event **Send Text Message** (the plain text one, not a template).
   - To: map the **sender's phone number** from step 1.
   - Message: map the cleaned text from step 4.
   - Save and test: the test phone should get the reply on WhatsApp.
6. Switch the workflow **ON**.

✅ Done when: you message the number from another phone and get Claude's reply within about 15 seconds, with no second reply.

Note: the free Chatflow plan appears to allow only about 20 API calls, and each reply uses one, so it may stop after about 20 test replies. Upgrade to the ₹1,499/month plan when going live.

---

## Phase 4: test it like a student

Send the 15 test questions at the bottom of `whatsapp-bot-instructions.md`. Write down any wrong, too long or risky reply. We fix those in the instructions, not in Pabbly.

Known limit of this first version: it doesn't remember earlier messages, so each reply only sees the latest message. That's fixed in the next phase.

---

## Next, after it works (we'll do these together)

1. **Memory:** save each chat to a Google Sheet and pass the last few messages to Claude.
2. **Booking:** when Claude adds `#BOOK`, log the lead in the Sheet, and send a confirmation and reminder after the ₹299 payment.
3. **Handover:** when Claude adds `#HUMAN`, alert you and pause the bot for that chat while you reply yourself.
4. **Follow-ups:** Meta-approved templates, for example a reminder a day later to people who asked but didn't book.
5. **Go live:** upgrade Chatflow and point the website's WhatsApp buttons (the `WA` number in academy/index.html) at the new academy number.
6. **Meta Business Verification** (Business Settings → Security Center), with GST, Udyam or another registration, to lift the daily limit on new chats.
