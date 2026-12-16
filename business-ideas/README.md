# Business ideas

Ideas picked up from reels and articles. Each one says what the source claimed, what we checked, and what is still open.
Nothing here is a confirmed fact for a client reel until it is checked again (see the Facts rule in CLAUDE.md).

## 1. AI cold-outreach agent (Sellbird)

**Source:** reel "I turned Claude Code into a salesman" (@scalebysarthak, comment SELL), seen 16 Dec 2026.

**What it claims:** you tell a Claude agent what you sell. It finds businesses that need it and the person who decides,
writes each one a personal cold email, reads the replies, flags who is interested and drafts your answer. Nothing goes
out until you approve it. It runs on the Claude plan you already pay for.

**Checked (16 Dec 2026):** the tool is real: [ethanplusai/sellbird](https://github.com/ethanplusai/sellbird), AGPL-3.0,
formerly called Harvey. v0.5.0 (late Nov 2026) adds `sellbird connect` to install it into Claude Code. Star counts
differ by source (6.4k to 9.8k); the reel showed 9.5k.

**How we could use it:**
- Find clients for Be Carrot itself (dealerships, clinics, local shops) instead of cold calling.
- Offer "we run your outreach" as a monthly service to existing clients.

**Open questions before using it:**
- Email rules: cold email to Indian businesses falls under the DPDP Act and anti-spam norms. Use a separate sending
  domain so the main domain's reputation isn't hurt.
- Running automated outreach on a personal Claude subscription: read Anthropic's usage terms first
  ([one article](https://explainx.ai/blog/sellbird-open-source-cold-email-agent-claude-code-codex-subscription-risks-december-2026)
  flags subscription risks; not read in full).
- AGPL: fine for our own use. If we change it and run it as a service for others, the changed source must be shared.

## 2. "Claude for Small Business" setup service

**Source:** reel "Anthropic quietly created a new job" (comment SHOP), seen 16 Dec 2026.

**What it claims:** Claude for Small Business chases unpaid invoices, gets payroll ready and closes the month. Most
plumbers, dentists and salons won't set it up alone, so the job is setting it up for them: a one-time setup fee plus a
monthly fee to keep it running. A free Anthropic × PayPal course gives a certificate to show clients.

**Checked (16 Dec 2026):**
- [Claude for Small Business](https://www.anthropic.com/news/claude-for-small-business) launched May 2026: a Claude
  Cowork plugin with connectors (QuickBooks, PayPal, HubSpot, Canva, DocuSign, Google Workspace, Microsoft 365) and
  ready-made workflows. The owner approves each step before anything is sent or paid
  ([Axios](https://www.axios.com/2026/05/13/anthropic-claude-small-business-smb)).
- The free course "AI Fluency for Small Business" is real, made with PayPal, nine lessons, certificate at the end
  ([PayPal](https://newsroom.paypal-corp.com/2026-05-PayPal-partners-with-Anthropic-to-Close-the-AI-Gap-for-Small-Businesses)).
- The "1,000 owners" tour was 10 US cities ([Anthropic](https://claude.com/blog/what-1-000-small-business-owners-taught-us-about-ai)).
  The reel's "two-thirds asked for hands-on help" was not checked.
- "$500/month × 5 clients = $30,000/year" is the reel's example, not a market price. Indian pricing needs its own test.

**How we could use it:**
- Jiti's academy: a module on setting up Claude for a local shop, with the free course as homework.
- Be Carrot: an add-on for current clients (invoice follow-ups, month-end), billed as setup fee + monthly fee.

**Open questions before selling it:**
- Which connectors matter in India (Tally, Zoho, Razorpay, GST invoicing) and whether they exist yet. QuickBooks and
  PayPal are US-first.
- Each client pays for their own Claude plan, so the total cost to the client is our fee plus that.
- Who finds the first clients (idea 1 could do this).
