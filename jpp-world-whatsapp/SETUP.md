# JPP World WhatsApp: step-by-step setup guide

Tick the boxes as you go. Menu names in Meta and Pabbly change now and then. If a label below doesn't match, look for the nearest one. When you're stuck, send me a screenshot.

**What this sets up:** every website lead and Meta form lead automatically:
1. becomes a contact in Pabbly Chatflow
2. gets a welcome WhatsApp for its service, with the Drive link
3. sends Jiti an alert

The bot's questions come later (QUALIFY.md).

**Number:** keep **82879 18081**, working in the WhatsApp Business phone app *and* in Chatflow at the same time (Meta calls this "coexistence"). Why: the website already opens WhatsApp to this number, and it's on the ads and visiting cards.

---

## Day 1, part 1: Meta Business (about 30 minutes, then wait)

- [ ] **1.1** Go to **business.facebook.com** and pick the business portfolio that runs the JPP World ads. Don't create a new one.
- [ ] **1.2** Open **Settings**, then **Business info**. Check the legal name is exactly **Laying Infrastructure Pvt. Ltd.**, and the address and website (`jppworld.becarrot.com`) match what the website footer shows.
- [ ] **1.3** Go to **Settings**, then **Security Centre** (or **Business verification**), and click **Start verification**.
  - Document: the **GST certificate** (GSTIN 09AABCL8169M1ZT) or the **Udyam certificate**.
  - Verify by phone or email when Meta offers it. A company email works best.
  - Meta takes from a few hours to a few days. **You can carry on with the steps below while it's pending**, though sending limits stay low until it's approved.
- [ ] **1.4** Make sure **you are an admin** of the portfolio (Settings, then People). Chatflow's connection needs an admin to log in.

## Day 1, part 2: the phone

- [ ] **2.1** On the phone that has 82879 18081, check it's the **WhatsApp Business** app (green icon with a **B**), not personal WhatsApp.
- [ ] **2.2** Update the WhatsApp Business app from the Play Store or App Store.
- [ ] **2.3** Keep this phone **beside you** for step 3. It's needed for the code or QR scan.
- [ ] **2.4** In the WhatsApp Business app, set the **profile**: business name "JPP World", address, website, hours, and logo (from the Drive "Logo" folder).

## Day 1, part 3: Pabbly Chatflow (about 20 minutes)

- [ ] **3.1** Sign up for **Pabbly Chatflow** (pabbly.com, then Chatflow), with the same Google account as Pabbly Connect if you already have one.
- [ ] **3.2** Before connecting, ask Pabbly support in chat: *"I want coexistence: keep my number on the WhatsApp Business app and use it in Chatflow. Which connect option should I use?"* Their forum says **WhatsApp Connect**, not **Manual Token**.
  - ⚠️ Manual Token moves the number **off the phone app permanently**.
- [ ] **3.3** In Chatflow, click **Connect WhatsApp number**, then **WhatsApp Connect**, then log in with Facebook as the admin from 1.4.
  - Pick the **JPP World business portfolio**, and create a new WhatsApp Business account named **JPP World**.
  - Enter **82879 18081** and choose the option to **connect your existing WhatsApp Business app**.
  - Follow the prompt on the phone (a QR code or a code). When it asks about **sharing chat history**, saying yes copies recent chats into Chatflow.
  - Display name: **JPP World**. Meta reviews it, and it must match the business.
- [ ] **3.4** Add a **payment method**: in Meta, go to **WhatsApp Manager**, then **Payment settings** (Chatflow may link there), and add a card. Messages the business starts are charged per message. Replying within 24 hours of the customer's last message is free.
- [ ] **3.5** In Chatflow, go to **Team members** (or **Agents**) and invite **Jiti, Pawan and Alam**, each by their own email. They'll reply from the shared inbox, and customers still see one number.
- [ ] **3.6** Send yourself a test message: from your personal WhatsApp, message 82879 18081. It should show up in **both** the Chatflow inbox and the phone app.

## Day 1, part 4: templates (submit today, because Meta takes hours to a day)

In Chatflow, go to **Templates**, then **Create template**. Language: **English**. Hinglish in Roman script is fine under English.

First, share each Drive folder as **"Anyone with the link can view"** and copy its link: `Rooftop Construction`, `Interior`, and a furniture folder (create one with 5–10 good photos).

- [ ] **4.1** `jpp_welcome_rooftop`. Category: **Marketing**. Body:
  > Namaste {{1}} 🙏 JPP World mein aapka swagat hai! Aapne rooftop room construction ke liye enquiry ki thi.
  > Hamare banaye hue rooftop rooms yahan dekhiye: PASTE_ROOFTOP_DRIVE_LINK
  > Hamari team aapko jaldi call karegi. Tab tak neeche se bataiye aapko kya chahiye 👇

  Quick-reply buttons: `Site visit chahiye` · `Price jaanna hai` · `Call kijiye`. Sample value for {{1}}: `Rahul`.
- [ ] **4.2** `jpp_welcome_interior`: same as 4.1, but "interior design" and the Interior folder link, with the line "Hamare interior projects yahan dekhiye".
- [ ] **4.3** `jpp_welcome_furniture`: same, but "custom furniture" and the furniture folder link.
- [ ] **4.4** `jpp_welcome_general`, for other services. Use {{2}} for the service name and leave out the Drive line. Sample for {{2}}: `bathroom renovation`.
- [ ] **4.5** `jpp_new_lead_alert`. Category: **Utility**. This is the alert to Jiti:
  > Naya lead 🔔
  > Naam: {{1}}
  > Service: {{2}}
  > Area: {{3}}
  > Priority: {{4}}
  > Phone: {{5}}
  > Chatflow inbox mein dekhiye.

  Samples: `Rahul` · `Rooftop room construction` · `Indirapuram` · `Hot` · `919999999999`.

Until the bot is built (phase C), button taps land in the Chatflow inbox and the team answers them by hand.

## Day 2: Pabbly Connect, website leads (about 1 hour, once 4.1–4.5 are approved)

- [ ] **5.1** In Pabbly Connect, click **Create workflow** and name it *"JPP website lead → WhatsApp"*. Trigger: **Webhook by Pabbly Connect**. **Copy the webhook URL.**
- [ ] **5.2** Open the **JPP World Leads** sheet, then **Extensions**, then **Apps Script**. If the form's script isn't there, tell me: it lives in another project, and we'll find it. In the script:
  - Go to **Project settings**, then **Script properties**, and add `PABBLY_WEBHOOK_URL` = the URL from 5.1.
  - In `doPost(e)`, **after** the line that writes the row, paste:
    ```js
    // Forward the lead to Pabbly Connect. Errors are ignored: the Sheet row is already saved.
    try {
      UrlFetchApp.fetch(PropertiesService.getScriptProperties().getProperty('PABBLY_WEBHOOK_URL'),
        {method: 'post', payload: e.parameter, muteHttpExceptions: true});
    } catch (err) { console.error('Pabbly forward failed: ' + err); }
    ```
  - Click **Deploy**, then **Manage deployments**, then the ✏️ on the **existing** deployment. Set **Version** to **New version**, then click **Deploy**.
  - ⚠️ Don't click "New deployment". It changes the web address, and the website would stop saving leads.
- [ ] **5.3** Fill the website form once with your own number. Pabbly should show the captured fields: `name, phone, service, area, priority, …`. Check the Sheet row still arrived.
- [ ] **5.4** Add a step to clean up the phone number: keep digits only, and if it's 10 digits, add `91` in front. Use a **Text Formatter** or **Code** step. WhatsApp needs `91XXXXXXXXXX`.
- [ ] **5.5** Add **Pabbly Chatflow, Add/Update contact**: phone from 5.4, name, and tags for service, area and priority.
- [ ] **5.6** Add a **Router** with 4 routes, based on `service` (use "contains"):
  - *Rooftop* goes to **Chatflow, Send template** `jpp_welcome_rooftop`, with {{1}} = first name.
  - *Interiors / Bathroom / Kitchen / Flooring* go to `jpp_welcome_interior`.
  - *Furniture* goes to `jpp_welcome_furniture`.
  - *Everything else* goes to `jpp_welcome_general`, with {{2}} = service.
- [ ] **5.7** After the router, add **Chatflow, Send template** `jpp_new_lead_alert` **to Jiti's number**, mapping name, service, area, priority and phone.
- [ ] **5.8** Test again with your number. You should get the welcome message, Jiti should get the alert, and the contact should be in Chatflow with tags.

## Day 2: Pabbly Connect, Meta form leads (about 30 minutes)

- [ ] **6.1** Create a new workflow, *"JPP Meta lead → WhatsApp"*. Trigger: **Facebook Lead Ads, New lead**. Connect, then pick the **JPP World Page** and the lead form. Repeat for each active form, or choose all forms.
- [ ] **6.2** Add **Google Sheets, Add row** to the **Meta Leads** tab, so nobody has to copy leads in by hand.
- [ ] **6.3** Add the same steps as 5.4–5.7. Meta gives the phone as `p:+91…`, and the digits-only step handles that. Route on the "what work are you planning" answer: `rooftop_…` goes to rooftop, `kitchen_` / `bathroom_` / `flooring_` / `bedroom_` go to interior, and the rest to general.
- [ ] **6.4** Test it with Meta's **Lead Ads Testing Tool** (search for "Meta lead ads testing tool"), choosing the JPP Page and form.

## Done when
- [ ] A website test lead and a Meta test lead each produce: a Sheet row, a Chatflow contact, a welcome WhatsApp and Jiti's alert, all within a minute.
- [ ] The team can reply from both the Chatflow inbox and the phone app.

## Next (phase C, together)
The qualifying questions by service (QUALIFY.md), routing to Pawan and Alam, and follow-ups (PLAN.md). Two smaller items come with it:
- skip the welcome message for customers who already sent the website's WhatsApp message
- move the alert to whoever is on duty
