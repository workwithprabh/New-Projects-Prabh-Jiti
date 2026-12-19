# Asking qualifying questions on WhatsApp, by service

The goal: by the time Jiti calls, the team already knows the property, the size and the scope. The call then confirms details and books a visit, instead of collecting basic information.

## What the lead sheet already has (don't ask again)

From the **JPP World Leads** sheet, Website tab: Service, Wants (visit / estimate / exploring), Area, How soon, Visit or call, Date, Time slot, Budget (in "Message"), Priority (Hot / Warm / Cold).
The Meta form tab also has work type, location, timeline, budget, design status, and visit or WhatsApp preference.

What the call notes show is missing, and what the team ends up asking by phone:
- size: "1120 area-single room, washroom, kitchen", "48 sq metr … 1bhk", "kitchen 7 by 7, height 12 ft"
- the address
- whether the property is outside the area the team serves (Bihar, Haridwar, Hyderabad)
- "builder hai"
- photos ("she is sending her interior pictures")

Of the ~80 website leads, about half are still marked **New**, and roughly 1 in 5 are "not picking up" or "call back later". WhatsApp questions get information even from people who don't answer calls.

## How it runs

1. **The first message is an approved template** (required, because the business messages first). It is chosen by the lead's **Service**, and carries that service's Drive link and one button: **Start (1 min)**.
2. Once the customer taps it, the 24-hour window is open. The questions after that are normal messages and don't need template approval.
3. **Mostly tap buttons or lists**, with at most one typed answer. A photo is optional at the end.
4. Each answer goes into its own column in the lead's row in the Sheet.
5. **If the customer stops halfway:** after 2 hours, one nudge ("2 questions left"). Jiti calls anyway at the usual time, with whatever answers came in.
6. **When it's done:** Jiti gets a one-screen summary, and the Priority column is filled in automatically (rules below).

## Which question set a lead gets

| Service column value | Question set | Drive link |
|---|---|---|
| Rooftop room construction | Rooftop | `Rooftop Construction` folder |
| Interiors, Bathroom renovation, Kitchen, Flooring/tiles | Interior design | `Interior` folder |
| Custom furniture | Custom furniture | _no folder yet_ |
| Civil work & repairs | _to confirm_ | _to confirm_ |

## Question 0: all services
**"Property kis area mein hai?"** (Where is the property?) The answer is a list of the areas the team serves, plus **Other city**.
- If the answer is **Other city**, the bot sends a polite note that the team doesn't work there yet, and the lead is marked **Irrelevant**. Jiti isn't pinged.

## Rooftop room construction
1. **Property type:** Independent house / kothi · Builder floor (top floor) · Flat (top floor)
2. **Is the roof yours to build on?** Yes, it's mine · Shared with other floors · Not sure
3. **Number of floors in the building now:** Ground + 1 · Ground + 2 · Ground + 3 or more
4. **What do you want to build?** 1 room · Room + washroom · Room + washroom + kitchen · More than this · Shed or other
5. **Roof area (approximate):** Under 500 sq ft · 500–1000 · 1000–1500 · Over 1500 · Don't know
6. **Optional:** "Send 2–3 photos of the roof, it helps us estimate faster."

## Interior design
1. **Property type:** Flat · Builder floor · Independent house · Office / shop
2. **Size:** 1 BHK · 2 BHK · 3 BHK · 4 BHK+ · Office
3. **What do you need done?** Full home · Kitchen · Bathroom · Bedroom · Living room · Flooring / tiles. This is a list, followed by "Anything else?" with **No, that's it** or one more pick.
4. **Property status:** New, not moved in yet · Living in it · Old, needs renovation
5. **Design:** I know what I want · I have reference pictures · Need your team's help
6. **Optional:** photos of the space or reference pictures

## Custom furniture
1. **What do you need?** Modular kitchen · Wardrobe · TV unit · Bed · Study / office table · Other
2. **How much?** 1 piece · 2–3 pieces · A full room · The full home
3. **Measurements:** I have them · Need someone to measure
4. **Finish:** Laminate · Acrylic / high gloss · Veneer / wood · Not sure
5. **Design:** I have a reference picture · Need suggestions
6. **Optional:** a photo of the space or a reference picture

## Setting Priority automatically
- **Hot:** in the service area, and starting immediately or within a month, and wants a visit or an estimate. For rooftop, the roof must also be theirs.
- **Cold:** "just exploring", or starting in more than 3 months, or the roof is shared or they're not sure.
- **Warm:** everything else.
- **Irrelevant:** outside the service area.

Jiti calls **Hot** leads first. Cold leads go straight to the follow-up schedule, with a call within 2 days.

## Draft messages (the team approves the wording)

**First message (template, one for each service).** Hinglish draft:
> Namaste {name} 🙏 JPP World mein aapka swagat hai! Aapne **{service}** ke liye enquiry ki thi.
> Hamara kaam yahan dekhiye: {drive_link}
> Sahi estimate dene ke liye 5 chhote sawaal hain (1 minute). Hamari team aapko jaldi call karegi.
> [Start (1 min)]

**After the last answer:**
> Shukriya {name}! Aapki details mil gayi hain. Hamari team {call_window} mein call karegi. Site visit {date}, {slot} ke liye note kar liya hai ✅

**To Jiti:**
> 🔥 HOT · Rooftop · {name} · {area}
> House, G+1, roof is theirs · Room + washroom + kitchen · 1000–1500 sq ft
> Start: within a month · Budget: ₹3–6 lakh · Visit: Sat 12–2 pm · 2 photos received
> [Wants quote] [Wants visit] [No answer] [Call later] [Not interested]

## New columns for the Website tab
Q0 area check · Q1 to Q5 (meaning depends on the service) · Photos (yes/no plus a Drive link) · Questions completed (time) · Priority (filled automatically).
