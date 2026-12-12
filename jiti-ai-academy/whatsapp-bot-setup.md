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

## Phase 1: WhatsApp number on Pabbly Chatflow (about 30–45 min)

Keep ready: your Facebook login, the phone with the number, a debit or credit card, and the website academy.becarrot.com.

1. **Decide the number.**
   - To keep using 9818338793 in the normal app *and* for the bot ("coexistence"), the number must be on the **WhatsApp Business** app, not personal WhatsApp. If it's on personal WhatsApp, back up your chats, install WhatsApp Business, and move the number to it first.
   - If coexistence isn't offered for your number, use a new SIM that isn't on WhatsApp.
2. **Sign up** at https://www.pabbly.com/chatflow/ → "Sign up free". The free plan is fine for testing.
3. **Connect WhatsApp.** In Chatflow, choose "Connect WhatsApp Number" (or WhatsApp Connect). A Meta window opens:
   - Log in with Facebook.
   - Create or choose the business portfolio: **Be Carrot**, website academy.becarrot.com.
   - Create the WhatsApp Business Account.
   - Display name: **Jiti's AI Academy**. Category: Education.
   - Choose your number. For 9818338793, pick the option to connect an existing WhatsApp Business app number (coexistence) if it's shown. Confirm with the OTP or the QR code in the Business app.
4. **Add a payment method in Meta:** https://business.facebook.com → WhatsApp Manager → Payment settings → add your card. Replies to students who message you first are free for the first 1,000 a month. Your own outgoing templates are charged.
5. **Turn off Chatflow's own auto-replies.** Make sure no welcome message, chatbot or keyword reply is switched on in Chatflow. Otherwise students get two replies, one from Chatflow and one from Claude.
6. **Test:** from a different phone, send "hi" to the number. It should appear in Chatflow's inbox.

✅ Done when: the message from step 6 shows in Chatflow's inbox.
⏳ Meta reviews the display name in the background, usually within hours and at most 1–2 days. You can keep going.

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
5. **Go live:** upgrade Chatflow and point the website's WhatsApp buttons at the bot number (only needed if it isn't 9818338793).
6. **Meta Business Verification** (Business Settings → Security Center), with GST, Udyam or another registration, to lift the daily limit on new chats.
