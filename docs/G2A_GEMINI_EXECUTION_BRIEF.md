# G2A Tours & Safaris — Gemini Implementation Brief

## Execution instruction

You are working in the GitHub repository:
https://github.com/tnconsultoria19-creator/Group2Africa

Your task is to audit and correctly implement the G2A Tours & Safaris website requirements in this brief and in the accompanying file, G2A_GEMINI_EXECUTION_SPEC.json.

These two files are the implementation contract. Read both completely before modifying code. Also inspect the six visual reference screenshots supplied by the user in the Gemini conversation. Their order and purpose are defined below. Do not start coding until you have inspected the current repository and mapped the requirements to the existing components.

This is an implementation task, not a request for a new concept or an unrestricted redesign. The user has already explained what they want. Do not reinterpret the brief, remove requirements, add unrequested sections, or replace the existing website with a generic travel template.

## 1. First audit the current repository

Inspect the current main branch and relevant files before editing. At minimum, inspect:

- src/App.tsx
- src/data/g2aData.ts
- src/config/pricingConfig.ts
- src/components/PackageBuilder.tsx
- src/components/QuotationPreview.tsx
- src/utils/pdfGenerator.ts
- src/index.css
- index.html
- about.html and src/About.tsx, if present
- package.json and vite.config.ts

The repository is React 19, TypeScript, Vite and Tailwind CSS. The pricing configuration, quotation builder, quotation preview and PDF generation are existing functionality. Preserve and reuse them where appropriate.

The current code may contain earlier partial implementations of the requested sequential selection flow. Do not assume they are correct just because stage state or modal names exist. Verify the actual rendered behaviour, state transitions, data mapping, price calculations and visual proportions.

Before editing, create a short internal audit checklist that maps every requirement in the JSON spec to the exact component/data/configuration that owns it. Identify duplicate or conflicting selection flows and pricing calculations. Use one coherent source of truth rather than adding another parallel implementation.

## 2. Visual direction and screenshot interpretation

Use a clean, minimalist, modern and quietly elegant visual language. Typography should be clear and refined, not handwritten, script-like, decorative or excessively stylised. Reuse the existing Manrope typography if suitable. Maintain a restrained colour palette, clear whitespace, consistent image proportions, subtle borders and restrained shadows.

The screenshots are visual references for specific components, not permission to copy their unrelated content:

1. image(2).webp — package-card visual reference. Use only the idea of three distinct, attractive Gold, Silver and Bronze package cards. Do not copy Platinum, weekly/monthly labels, prices, dollar amounts, dummy features or the original brand.
2. image(3).webp — destination gallery reference. Five equally sized, tall portrait photographs in a single balanced desktop row with consistent gaps and image heights.
3. image(4).webp — popular-tour card reference. Three equal-width travel cards. Each card has a photo collage with one large image and three smaller images stacked vertically beside it, followed by compact tour information and an Explore action. Do not copy fake discounts, prices, ratings, destinations or review counts.
4. image(5).webp — trip-inspiration reference. Compact horizontal tiles, each with a small image on the left and a title with a short description on the right. Use G2A's existing inspiration categories, not the unrelated sample categories or lorem ipsum.
5. image(6).webp — package-detail pop-up reference. Use the clear split layout: a large relevant photograph on the left and package inclusions/exclusions with icons on the right.
6. image(7).webp — an earlier combined package-and-attraction modal reference. Its visual clarity can inform spacing and typography only. Its combined interaction is explicitly superseded. Do NOT put package choice and attraction selection together in one pop-up.

If the six screenshots are not visible in your Gemini session, stop and tell the user to attach them. Do not pretend to have seen screenshots you cannot access and do not guess their proportions.

## 3. Homepage structure and content

Preserve the current G2A brand identity:
- G2A TOURS & SAFARIS
- A Division of G2A GROUP
- Discover Africa. Experience the Extraordinary.

Keep the site a responsive, continuous-scrolling homepage. Keep the About Us content on its separate page.

### Hero
- Retain the full photographic hero.
- Show the G2A brand introduction and tagline in a restrained, legible panel.
- Include a visible X close control.
- The introduction panel must disappear when the visitor closes it and automatically disappear when the visitor begins scrolling. The hero photograph itself remains.
- Ensure the X does not cover or interfere with the navigation.

### Destinations
Keep exactly these five destination cards:
1. Cape Town
2. Winelands
3. Cape Peninsula
4. Wildlife & Safari
5. Rest of Africa

Use five equal-width cards on a wide desktop layout, with matching portrait image proportions and consistent card heights. On smaller screens use an orderly responsive grid. The image must not contain text overlays, badges, promotional descriptions or long subtitles. The destination name belongs below the photograph, centred and clearly legible. A subtle hover effect may emphasise the image/name, but do not place the name over the photograph.

Clicking any destination starts the selection journey described in section 4. Do not remove Safari or Rest of Africa just because only three tours appear in the Popular Tours section.

### Our Packages
The section heading is “Experiences Worth Discovering” and it presents the three G2A packages:
- Gold
- Silver
- Bronze

Use three clean, equally proportioned photographic package cards. The visible card title should be only Gold, Silver or Bronze. Do not display prices on these package cards. Do not add long feature lists, promotional subtitles or clutter to the card face.

When a package card itself is clicked, open a package-information pop-up. This is an informational view of that package only; it must not mix in a destination, activity list or a visitor's attraction selections. Use the split photograph-left / information-right visual language of image(6). Explain inclusions and exclusions with clear icons and plain language. Provide a clear close action and a clear way to begin selecting a destination with that package.

### Most Popular Tours
Show only these three homepage tours:
1. Cape Town City Tour
2. Cape Peninsula Tour
3. Cape Winelands Tour

Do not display Wildlife & Safari or Rest of Africa in this three-card homepage group. Their destination cards and other relevant data must remain available elsewhere.

Match the proportions of image(4): three balanced cards across a wide screen. Each card's image collage has one dominant photograph and three smaller supporting photographs stacked vertically alongside it. Keep consistent collage height, card width, image gutters and card padding across all three. Beneath the collage show concise, genuine information from the project data and an Explore action.

Do not invent or display star ratings, customer review counts, discounted prices, durations, discounts or prices unless the repository has verified data for those exact tours. Do not substitute fake values simply to fill the reference layout.

### Why Travel With G2A
Retain this section. Refine only spacing and typography where necessary to make it clean and consistent.

### Find Your Experience / Trip Inspiration
Retain G2A's existing five inspiration categories, including Family Holidays, Weddings & Honeymoons, Adventure & Outdoors, Wildlife & Safari, and Culture & Gastronomy. Use compact horizontal tiles based on image(5): thumbnail on the left, title and the existing short description on the right. Make the grid balanced and responsive. Do not replace these with the screenshot's sample categories.

### Google Reviews
Place a Google-style reviews section immediately before the footer. It should visually read as a Google Business reviews panel, not as a generic quotation box.

Use only real, verifiable Google Business Profile information and actual customer reviews. Never invent a Google star rating, number of reviews, reviewer names, dates or testimonials. If the G2A Google Business Profile cannot be identified or connected from repository data, create the clean panel structure with a configurable profile URL and an honest “reviews will appear here once connected” state. Do not make up reviews to fill empty space.

### Footer
Retain the footer content and give the footer a full-width photographic background with a dark overlay so that all footer text remains legible. Do not allow the photograph to reduce contrast or readability.

## 4. Critical interaction: a strictly sequential three-stage journey

This is the most important requirement. The user does not want one combined destination/package/attraction pop-up.

### Stage 1 — visitor selects a destination or tour

When the visitor clicks a destination card or one of the three Popular Tour cards, open the first pop-up only.

The first pop-up must be titled “Select Your Package” and show:
- Gold
- Silver
- Bronze

Show a clear, plain-language explanation of each package's inclusions and exclusions. Use a clean selection-card or radio-card layout with one package selected at a time. Do not show the attraction list, destination-specific activity list, attraction checkboxes, activity photographs or attraction tally in this first pop-up.

The selected destination/tour context may be shown as a small heading, so the visitor knows which journey they are configuring. It must not turn the first pop-up into a combined destination-and-attraction builder.

The visitor must explicitly choose one package before continuing. The Continue button must remain disabled until a package is selected.

### Stage 2 — visitor chooses attractions or activities

Only after the visitor selects Gold, Silver or Bronze and clicks Continue, close/replace stage 1 with a separate second pop-up titled “Choose Your Attractions” or similarly clear wording.

The second pop-up must:
- Show the selected destination/tour and selected package.
- Display the relevant attractions/places for that destination or tour.
- Let visitors browse the available options without pre-selecting every option.
- When a visitor clicks an attraction, show that exact attraction's photograph, name and useful description in a prominent preview area.
- Allow the visitor to add/remove the attraction from their itinerary. The selected state must be unmistakable.
- Update the selected-attraction count and price estimate immediately after add/remove.
- Include adult and child traveller counts, with sensible minimum/maximum validation.
- Preserve the previously chosen package if the visitor goes back to change it.
- Provide a clear Back to Packages action, Close action and Continue action.

For the Cape Winelands, Franschhoek, Stellenbosch and Paarl must each have their own appropriate image and description. Selecting Franschhoek must show Franschhoek imagery and copy; selecting Stellenbosch must show Stellenbosch imagery and copy; selecting Paarl must show Paarl imagery and copy. Do not reuse the same unrelated photograph for every attraction. Apply the same data-to-image discipline to other destinations and activities.

The attraction detail should respond to the active attraction selection, not remain stuck on the original destination's hero image. A visitor must be able to see which activity they are considering before they add it.

### Stage 3 — visitor continues to the enquiry/quotation

Carry the complete selection into the existing enquiry or quotation flow:
- destination or tour
- package tier
- selected activity IDs and display names
- adult and child counts
- itemised indicative estimate/range

Allow the visitor to review and edit the selection without losing it. Keep all existing form validation and submission behaviour. Do not claim that an enquiry has been emailed or booked unless the actual backend confirms that it has.

## 5. Package descriptions — use plain, explicit wording

The visitor must understand exactly what is included without needing to infer what “transport” or “water” means.

### GOLD — Premium
Explain that Gold includes:
- Private return transport for the selected tour.
- Collection from the visitor's hotel, accommodation or agreed pickup address.
- Travel between the selected attractions/stops and drop-off at the agreed location at the end of the tour.
- Bottled water and non-alcoholic refreshments supplied in the vehicle for the journey to the attractions, the return journey and while touring.
- Standard admission tickets for the attractions included in the confirmed itinerary.
- Lunch during the tour.
- Priority/fast-track entry only where the venue offers it and availability is confirmed.
- Any premium/specialist experience is included only when it is specifically listed as included in the confirmed itinerary. Do not imply that every specialist activity is automatically included.

### SILVER — Comfort
Explain that Silver includes:
- Private return transport for the selected tour.
- Collection from the visitor's hotel, accommodation or agreed pickup address.
- Travel between selected attractions/stops and drop-off at the agreed location at the end of the tour.
- Bottled water and non-alcoholic refreshments supplied in the vehicle for the journey to attractions, the return journey and while touring.
- Standard admission tickets for the attractions included in the confirmed itinerary.

Explain clearly that Silver does NOT include:
- Lunch or meals.
- Priority/fast-track entry.
- Premium/specialist experiences not included as standard admission. These are quoted separately.

### BRONZE — Essential
Explain that Bronze includes:
- Private transport for the selected route.
- Collection from the visitor's hotel, accommodation or agreed pickup address.
- Travel between destinations/stops on the agreed itinerary.
- Drop-off at the agreed location at the end of the tour.

Explain clearly that Bronze does NOT include:
- Bottled water or refreshments in the vehicle.
- Attraction entrance tickets or activity fees.
- Lunch, meals or drinks.

Make it explicit that Bronze visitors pay attraction entry, activities, meals and drinks directly to the relevant venues/providers. Do not make Bronze sound as if tickets or refreshments are supplied.

Do not show package prices in the package cards or the package information pop-up. The visitor sees a calculated estimate only after they move to the attraction-selection stage.

## 6. Live estimate and itemised tally

The user specifically wants an estimate that changes as more attractions are added or removed, expressed as a range rather than a single fixed amount.

Inspect and reuse the existing central pricing configuration and quotation calculator wherever possible. Avoid duplicate calculators in App.tsx and PackageBuilder.tsx. Create one source of truth for pricing rules and call it from both the interactive selector and quotation preview where appropriate.

The estimate panel in stage 2 must:
- Show the selected adult and child quantities.
- Show every selected attraction as an itemised line.
- Clearly state whether the ticket/experience is included in Gold or Silver, charged as a Gold/Silver add-on, or paid directly to the venue under Bronze.
- Show the estimated G2A service/package/transport subtotal separately from amounts payable directly to venues.
- Show an overall indicative range.
- Recalculate immediately when an attraction is added/removed, traveller count changes or the package is changed.
- Include route/stop allowances in the total where configured.
- Avoid double-charging included admissions. Gold/Silver included tickets must not also be added as a separate ticket charge. Bronze venue-payable costs must be shown separately from the G2A amount while still being clear in the overall trip estimate.
- Show a clear note that all estimates are provisional and subject to final itinerary, date, supplier and venue confirmation.

Important pricing governance:
- The current pricing file contains configurable placeholder values, not approved G2A commercial rates. Audit each rate and keep that status explicit.
- Previous prototype edits introduced an additional-stop allowance of R250 and a 10% estimation variance. These are not confirmed business-approved rates. Do not represent them as approved prices. Keep them clearly configurable as provisional assumptions, or flag them for confirmation.
- Do not invent any new hidden rate. If a cost has no configured value, label it “to be confirmed” rather than fabricating a number.
- If a provisional extra-stop assumption is retained to make the estimate rise as more stops are added, label it as a temporary configurable assumption in one central configuration file and visibly disclose that the estimate is indicative only.
- The displayed range must be mathematically consistent with the itemised totals. No hard-coded estimate text, stale totals, double-counting or mismatched adult/child calculations.

## 7. Data mapping and images

Do not infer a pricing category from item names using loose regular expressions. Use an explicit, reviewable mapping from each destination/tour/inspiration selection to the correct category and activity IDs.

The current g2aData.ts contains attraction labels for homepage destinations and tours, while pricingConfig.ts contains priced activity IDs. Audit the relationship. Build a canonical mapping so that selecting an attraction uses one stable activity ID across:
- destination/tour display
- activity image and description
- selected itinerary state
- estimate calculation
- enquiry/quotation summary
- PDF quotation where supported

Do not match by array index or by similar display text. Keep Safari and Rest of Africa data. Rest of Africa may require a flexible multi-destination/country enquiry path; do not silently map all Rest of Africa options to an unrelated Cape Town safari list.

Use relevant local project assets where they genuinely match the location/activity. For Franschhoek, Stellenbosch and Paarl, provide distinct and accurate imagery. If suitable imagery is unavailable, add a clear image-data placeholder and report it rather than showing an unrelated image as though it depicts that place. Keep image URLs/paths Vite-compatible and verify that they load in the actual rendered page.

## 8. About page, navigation and preservation

- Keep About Us on its own page.
- Preserve the separate quotation builder, price calculation, quotation preview, PDF generation and server/email integration code.
- Do not remove existing components merely because the homepage flow changes.
- Do not remove Safari, Rest of Africa, or existing inspiration categories.
- Do not introduce made-up suppliers, activity availability, review data, package prices, discounts or venue promises.
- Do not add unrelated features, new sections or excess copy.
- Preserve the site's responsive behaviour and accessible keyboard interaction.

## 9. Implementation and validation workflow

Work on a new feature branch, not directly on main. Suggested branch name: gemini/g2a-reference-faithful-implementation.

Implement in small, coherent changes. Keep the diff limited to the components, data and styling required by this brief.

After implementation:
1. Run npm run lint.
2. Run npm run build.
3. Resolve all TypeScript, build and runtime errors.
4. Run the site locally and inspect it in a browser if browser access is available.
5. Compare desktop layout at approximately 1440px width and mobile layout at approximately 390px width against the supplied screenshots.
6. Exercise the complete journey: destination click → package-only pop-up → choose package → attraction-only pop-up → preview a specific attraction → add several attractions → verify itemised tally and range changes → remove an attraction → verify estimate drops → change package → verify package logic recalculates → continue to enquiry → verify selection and estimate remain.
7. Verify individual Winelands images for Franschhoek, Stellenbosch and Paarl.
8. Verify that no package option is pre-selected by default for a new selection.
9. Verify all destination and tour links still work, including Safari and Rest of Africa.
10. Check the browser console for errors and inspect all images for broken paths.

Do not state that visual checks, browser tests or build tests passed unless you actually ran them. If you lack browser access, say exactly which visual checks remain for the user.

Before finishing, provide:
- the feature branch name and commit hash
- a list of modified files
- the results of lint/build/browser checks
- any unresolved imagery or Google Reviews dependency
- any provisional pricing assumptions that still require G2A approval
- a concise acceptance-criteria checklist showing pass/fail for every requirement in the JSON spec

Do not merge to main until the user has reviewed the rendered result and approved it.
