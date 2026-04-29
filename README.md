# Subscriptions Overview — Wireframes

Mid-fidelity wireframes for the **Cedar Ridge Church** subscriptions & billing management page. Three layout directions are presented side-by-side on an interactive design canvas.

**Live preview:** https://cal-at-gloo.github.io/subscription-overview/Subscriptions%20Overview.html

---

## Layout directions

| Variation | Concept |
|-----------|---------|
| **V1 — Classic bento** | 2-column product grid, top summary card spanning three metrics, right rail with announcements / billing / invoices |
| **V2 — Editorial / spacious** | Single-column horizontal product rows, hero summary strip, full-width inline upsell nudges |
| **V3 — Dense / dashboard** | 5-up KPI bar, 3-column compact product cards, tabular powerpacks pane |

All three share:
- Kebab menu open on one card (Change plan tier · Add seats · Go to app settings · Cancel plan)
- Monthly / Yearly billing toggle
- All three announcement severities (danger / warning / info)
- Powerpacks section — active packs with qty steppers, available-to-add tiles
- **Tweaks panel** (bottom-right) to toggle upsells on/off

## Opening the file

Just open `Subscriptions Overview.html` directly in a browser — no build step, no server needed. All dependencies are inlined or loaded from CDN.

## Design system

Uses the **Gloo Cypress** design system:
- Fonts: F37 Jan (display) + F37 Zagma Text (body) — loaded from `design-system/fonts/`
- Color & type tokens: `design-system/colors_and_type.css`
- Icons: [Phosphor Icons](https://phosphoricons.com/) via CDN

## Canvas controls

| Action | How |
|--------|-----|
| Pan | Two-finger scroll, or drag the background |
| Zoom | Pinch, or scroll with mouse wheel |
| Focus an artboard | Click its label or the ⤢ button on hover |
| Navigate focused artboards | ← / → (within section), Esc to exit |
| Toggle upsells | Tweaks panel → Show upsells |
