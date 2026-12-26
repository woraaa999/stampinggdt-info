---
title: "Applying Least Material Condition (LMC) vs MMC to Protect Edge-to-Slot Margins in Stamping"
seoTitle: "LMC vs MMC for Stamped Slot Edge Margins"
description: "How LMC vs MMC true position callouts control minimum remaining web around pierced slots in 0.20 mm stock, with bonus tolerance math and die-safety gates."
pubDate: 2027-02-03T09:53:41Z
updatedDate: 2027-02-03T09:53:41Z
authorId: "tooling-process-desk"
category: "Blanking Mechanics"
standardRef: "ASME Y14.5-2018"
takeaway: "On a 0.20 mm strip with a 2.00 ±0.075 mm pierced slot, a 0.10 mm true position callout at MMC lets the edge web fall from 0.425 mm to 0.275 mm as the punch wears open, breaching the 1.5t = 0.30 mm die-safety floor. The same 0.10 mm callout at LMC holds a constant 0.350 mm minimum wall across the full slot tolerance band."
chartImage: "/charts/asme-y14-5-lmc-minimum-wall-pierced-stamping.webp"
ogImage: "/charts/asme-y14-5-lmc-minimum-wall-pierced-stamping-og.jpg"
chartAlt: "Line chart of worst-case minimum remaining edge web thickness versus actual finished pierced slot diameter from 1.95 to 2.10 mm. The MMC series declines from 0.425 mm to 0.275 mm, crossing the 0.30 mm die-safety threshold near 2.07 mm, while the LMC series stays flat at 0.350 mm."
figcaption: "Worst-case remaining edge-to-slot web calculation across +/-0.075 mm slot tolerance: MMC bonus erodes the thin web below 1.5t (0.30 mm) when the punch opens toward 2.10 mm, whereas LMC enforces a constant 0.350 mm wall boundary."
related:
  - "asme-y14-5-true-position-mmc-progressive-stamping-brackets"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "When should a pierced slot use LMC instead of MMC in a progressive die?"
    a: "Use LMC whenever the functional risk is loss of remaining material rather than loss of clearance. For a 2.00 ±0.075 mm slot in 0.20 mm stock with a 0.30 mm minimum web, LMC holds the wall at 0.350 mm; MMC drops it to 0.275 mm at the 2.10 mm punch limit."
  - q: "How is the LMC bonus tolerance calculated for a slot?"
    a: "Bonus at LMC equals the departure of the actual feature from LMC, capped by the size tolerance. For a 2.00 ±0.075 mm slot, LMC is 2.075 mm; at an actual 2.00 mm slot the bonus is 0.075 mm, and at 1.925 mm it is 0.150 mm, but the positional boundary still protects the 0.350 mm wall."
  - q: "What minimum web thickness prevents punch breakage in thin stainless strip?"
    a: "A practical die-safety floor is 1.5t to 2.0t of remaining strip web. For 0.20 mm stock that is 0.30 to 0.40 mm; below 0.30 mm the punch edge and stripper plate see concentrated shear and slug-pull risk, so the callout must be gated at 0.30 mm minimum."
citations:
  - code: "ASME Y14.5-2018"
    title: "ASME Y14.5 Dimensioning & Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "GD&T Basics"
    title: "GD&T Basics True Position"
    publisher: "GD&T Basics"
    url: "https://www.gdandtbasics.com/true-position"
  - code: "Proto Labs DFM"
    title: "Proto Labs Avoiding Sheet Metal Forming Issues"
    publisher: "Proto Labs"
    url: "https://www.protolabs.com/resources/design-tips/avoiding-sheet-metal-dfm-issues/"
  - code: "NIST SP 960-9"
    title: "NIST SP 960-9 Coordinate Measuring Metrology PDF"
    publisher: "NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf"
---

## The edge-to-slot problem in thin-stock stamping

A pierced slot near a part edge is a material-removal problem before it is a tolerance problem. On 0.20 mm stainless or phosphor-bronze strip, a 2.00 ±0.075 mm slot leaves a nominal edge web of 0.400 mm if the slot centerline sits 1.400 mm from the edge. That web is only 2.0t. Once punch wear, grind-back, and positional shift are added, the remaining wall can fall under 1.5t = 0.30 mm, where the die edge loses support, slugs pull, and the punch corner chips. The GD&T callout on the slot must therefore protect the *minimum remaining material*, not the maximum clearance.

That is the practical difference between MMC and LMC on a pierced slot. A true position callout at MMC is the default habit from hole-and-fastener work: it gives bonus tolerance as the hole grows, which helps assembly clearance. On an edge-to-slot margin, the same bonus works against the die. As the slot opens toward its upper size limit, the positional zone expands and the wall thins. A true position callout at LMC reverses the protection: the positional boundary is tied to the least-material slot size, so the remaining wall is held constant across the size band. The standard basis is [ASME Y14.5 Dimensioning & Tolerancing](https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing), and the true-position mechanics are summarized by [GD&T Basics True Position](https://www.gdandtbasics.com/true-position).

## Worked geometry: 2.00 mm slot, 0.20 mm stock

Take a stamped bracket with a 2.00 ±0.075 mm pierced slot. The slot centerline is dimensioned 1.400 mm from the part edge, giving a nominal edge web of:

`W_nom = 1.400 - (2.000 / 2) = 0.400 mm`

At the upper slot limit, 2.075 mm, the web without any positional error is:

`W_size = 1.400 - (2.075 / 2) = 0.3625 mm`

Now apply a 0.10 mm true position callout. The positional zone is a cylinder of diameter 0.10 mm, so the radial shift is 0.05 mm. The worst-case web is the nominal edge distance minus half the actual slot size minus the radial positional shift:

`W_worst = 1.400 - (D_actual / 2) - 0.050`

For the MMC case, the callout is `⌖ 0.10 Ⓜ`. At MMC, the slot is at its smallest size, 1.925 mm, and the positional zone is 0.10 mm. As the slot grows, bonus tolerance is added to the positional zone. The bonus is the departure from MMC:

`bonus = D_actual - 1.925`

So the effective positional diameter becomes `0.10 + bonus`, and the radial shift becomes `(0.10 + bonus) / 2`. Substituting into the web equation gives the MMC series in the chart: at 1.95 mm the web is 0.425 mm; at 2.00 mm it is 0.375 mm; at 2.05 mm it is 0.325 mm; at 2.08 mm it is 0.295 mm; and at 2.10 mm it is 0.275 mm. The 0.30 mm die-safety floor is crossed between 2.05 and 2.08 mm. That is exactly the punch-open condition a worn die reaches after regrind.

For the LMC case, the callout is `⌖ 0.10 Ⓛ`. The positional zone is tied to the least-material slot size, 2.075 mm. The bonus is the departure from LMC:

`bonus = 2.075 - D_actual`

At the smallest slot, 1.925 mm, the bonus is 0.150 mm, so the effective positional diameter is 0.250 mm and the radial shift is 0.125 mm. The web is:

`W = 1.400 - (1.925 / 2) - 0.125 = 0.350 mm`

At the largest slot, 2.075 mm, the bonus is zero, the radial shift is 0.050 mm, and the web is:

`W = 1.400 - (2.075 / 2) - 0.050 = 0.350 mm`

Across the entire size band, the LMC boundary holds the minimum remaining wall at 0.350 mm. That is 1.75t, above the 1.5t = 0.30 mm floor. The chart below plots both envelopes against actual finished slot diameter.

<figure class="eng-svg-box">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" role="img" aria-label="Comparison of MMC and LMC true position callouts on a 2.00 mm pierced slot in 0.20 mm stock, showing remaining edge web versus actual slot diameter and a 0.30 mm die-safety threshold.">
  <rect x="0" y="0" width="820" height="320" fill="#ffffff"/>
  <text x="410" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">Edge Web vs. Actual Pierced Slot Diameter (0.20 mm Stock)</text>
  <line x1="80" y1="270" x2="760" y2="270" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="80" y1="50" x2="80" y2="270" stroke="#0f172a" stroke-width="1.5"/>
  <text x="420" y="305" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#0f172a">Actual Finished Pierced Slot Diameter (mm)</text>
  <text x="22" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#0f172a" transform="rotate(-90 22 160)">Worst-Case Minimum Edge Web (mm)</text>
  <line x1="80" y1="190" x2="760" y2="190" stroke="#b91c1c" stroke-width="1.5" stroke-dasharray="7 5"/>
  <text x="760" y="184" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#b91c1c">Die-safety floor 0.30 mm (1.5t)</text>
  <polyline points="80,95 193,125 267,140 340,155 450,180 560,205 633,220" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
  <polyline points="80,160 760,160" fill="none" stroke="#047857" stroke-width="2.5"/>
  <circle cx="80" cy="95" r="4" fill="#1d4ed8"/>
  <circle cx="633" cy="220" r="4" fill="#1d4ed8"/>
  <circle cx="80" cy="160" r="4" fill="#047857"/>
  <circle cx="760" cy="160" r="4" fill="#047857"/>
  <text x="90" y="88" font-family="Arial, sans-serif" font-size="11" fill="#1d4ed8">MMC: 0.425 mm at 1.95 mm slot</text>
  <text x="640" y="232" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#1d4ed8">MMC: 0.275 mm at 2.10 mm slot</text>
  <text x="90" y="152" font-family="Arial, sans-serif" font-size="11" fill="#047857">LMC: constant 0.350 mm wall</text>
  <text x="80" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">1.95</text>
  <text x="267" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">2.00</text>
  <text x="450" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">2.05</text>
  <text x="633" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">2.10</text>
  <text x="70" y="274" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">0.25</text>
  <text x="70" y="190" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">0.30</text>
  <text x="70" y="95" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">0.425</text>
</svg>
<figcaption>Worst-case remaining edge-to-slot web calculation across +/-0.075 mm slot tolerance: MMC bonus erodes the thin web below 1.5t (0.30 mm) when the punch opens toward 2.10 mm, whereas LMC enforces a constant 0.350 mm wall boundary.</figcaption>
</figure>

## MMC vs LMC: what the bonus actually does

The table below compares the two callouts at the same slot size limits. The numbers are the worst-case remaining web after the positional shift is applied.

| Actual slot diameter (mm) | MMC bonus (mm) | MMC worst-case web (mm) | LMC bonus (mm) | LMC worst-case web (mm) |
|---|---:|---:|---:|---:|
| 1.950 | 0.025 | 0.425 | 0.125 | 0.350 |
| 1.980 | 0.055 | 0.395 | 0.095 | 0.350 |
| 2.000 | 0.075 | 0.375 | 0.075 | 0.350 |
| 2.020 | 0.095 | 0.355 | 0.055 | 0.350 |
| 2.050 | 0.125 | 0.325 | 0.025 | 0.350 |
| 2.080 | 0.155 | 0.295 | 0.000 | 0.350 |
| 2.100 | 0.175 | 0.275 | 0.000 | 0.350 |

At MMC, the bonus grows as the slot opens, and the web falls from 0.425 mm to 0.275 mm. At LMC, the bonus shrinks as the slot opens, and the web stays at 0.350 mm. The LMC callout is not free: at the smallest slot, 1.925 mm, the positional zone expands to 0.250 mm, which is a looser positional requirement than the 0.10 mm MMC zone. That is acceptable when the slot is a clearance feature and the edge web is the functional risk. It is not acceptable when the slot locates a mating pin and the positional control is doing assembly work.

## Die-safety gates and punch breakage

The 0.30 mm floor is not arbitrary. For 0.20 mm stock, a remaining web below 1.5t concentrates shear on the punch corner and the die edge. In progressive dies, the failure sequence is predictable: the web thins, the slug pulls instead of shearing cleanly, the punch corner chips, and the next station sees a burr or a partial slug. The [Proto Labs sheet-metal DFM guidance](https://www.protolabs.com/resources/design-tips/avoiding-sheet-metal-dfm-issues/) makes the same point in general terms: minimum web and hole-to-edge distances must be respected before tolerances are stacked. A practical shop gate is:

- **Web >= 1.5t:** normal production, standard punch maintenance interval.
- **1.2t <= web < 1.5t:** conditional; shorten punch regrind interval and add first-piece web check every 2,000 strokes.
- **Web < 1.2t:** reject the callout; redesign the slot position or reduce the positional tolerance.

For 0.20 mm stock, 1.2t = 0.24 mm. The MMC series reaches 0.275 mm at 2.10 mm, which is above 0.24 mm but below 0.30 mm. That is the conditional zone: the die will run, but the punch life and slug control are no longer robust. The LMC series stays at 0.350 mm, which is in the normal zone across the full size band.

## Shop-floor calculation: converting a CMM report into a web verdict

A CMM report rarely hands over the number the die engineer needs. It reports slot width, slot centerline position, and edge datum location as separate characteristics. The web verdict has to be assembled on the floor, and the order of operations matters because the LMC bonus depends on the actual size, not the nominal size.

Worked example from a production lot: the CMM reports a slot width of 1.962 mm at the minimum inscribed station, a slot centerline offset of 0.038 mm toward the part edge, and an edge datum located 1.412 mm from the slot centerline. The LMC limit is 2.075 mm, so the bonus is `2.075 - 1.962 = 0.113 mm`, and the allowed positional diameter is `0.10 + 0.113 = 0.213 mm`. The measured centerline offset of 0.038 mm is a radial value, so the diametral position is `2 x 0.038 = 0.076 mm`, which passes the 0.213 mm zone with margin. The remaining web is `1.412 - (1.962 / 2) - 0.038 = 0.393 mm`. That is 1.97t, comfortably in the normal gate.

Now run the same lot against an MMC callout. The MMC limit is 1.925 mm, so the bonus is `1.962 - 1.925 = 0.037 mm`, and the allowed positional diameter is `0.10 + 0.037 = 0.137 mm`. The 0.076 mm diametral position still passes, but the web calculation is unchanged at 0.393 mm because the web is a physical result, not a tolerance result. The difference appears at the other end of the lot: a slot at 2.068 mm with a 0.045 mm radial offset gives an MMC bonus of 0.143 mm and an allowed zone of 0.243 mm, but the web is `1.412 - (2.068 / 2) - 0.045 = 0.333 mm`, and if the edge datum drifts to 1.395 mm the web drops to 0.316 mm. Under LMC the same 2.068 mm slot has a bonus of only 0.007 mm, so the allowed zone is 0.107 mm and the 0.090 mm diametral position is a near-miss that forces a die adjustment before the web reaches the floor.

That is the operational value of LMC: it converts a slow drift in slot size into a positional nonconformance while there is still web left, instead of letting the bonus absorb the drift until the web is gone.

## Edge-case failure diagnosis: when the web is thin but the callout passes

A passing positional report with a thin web usually means one of three things, and each has a different fix.

**Datum drift on the edge.** The edge datum is a sheared edge, not a machined surface. If the strip edge is rolled or the blanking station leaves a burr, the datum can shift 0.02 to 0.04 mm between lots. On a 0.350 mm LMC web, a 0.04 mm datum shift consumes 11 percent of the margin. Fix: establish the edge datum from a trimmed, straight section of the edge, and verify the datum location on the same CMM setup as the slot.

**Punch wear asymmetry.** A slot punch that wears unevenly opens the slot at one end first. The minimum inscribed width governs the LMC bonus, but the positional evaluation uses the slot centerline, which can shift as one side wears. Fix: measure slot width at three stations and evaluate position at the station with the minimum width; if the width spread exceeds 0.02 mm, the punch needs regrind before the next run.

**Stripper and slug-pull masking.** A thin web can pass dimensional inspection and still fail in the press because the slug pulls and leaves a partial cut. The dimensional report will not show it. Fix: add a first-piece visual check for slug pull and a stroke-counter gate that shortens the regrind interval when the web is in the conditional zone.

## Process parameter sensitivity: how much web the die consumes per parameter

The LMC boundary is a drawing limit, but the die consumes web through process parameters. The sensitivity below is for 0.20 mm stainless strip with a 2.00 mm slot punch and a 1.400 mm edge distance.

| Parameter | Typical drift per 100,000 strokes | Web consumed (mm) | Control action |
|---|---:|---:|---|
| Punch wear (slot opens) | 0.015 mm | 0.0075 | Regrind at 0.020 mm size growth |
| Die clearance growth | 0.010 mm | 0.0050 | Check clearance at each regrind |
| Strip edge roll | 0.020 mm | 0.0200 | Trim edge before the slot station |
| Feed pitch error | 0.010 mm | 0.0100 | Verify feed pilot and strip guide |
| Datum shift (edge) | 0.030 mm | 0.0300 | Re-establish edge datum on CMM |

The table shows why the LMC callout is not a substitute for process control. The four process drifts together can consume 0.0725 mm of web, which is 21 percent of the 0.350 mm LMC margin. The drawing protects the boundary; the die maintenance schedule protects the margin. Set the regrind interval so the slot size stays below 2.050 mm, where the MMC web is still 0.325 mm and the LMC web is 0.350 mm, and the die stays in the normal gate regardless of which callout is on the drawing.

## Inspection and CMM practice

Verifying an LMC callout on a thin stamped slot is not the same as verifying an MMC hole. The CMM must establish the slot's actual size and the edge datum before evaluating the positional zone. On thin-wall frames, datum alignment is the dominant error source; the 3-2-1 alignment sequence and fixture contact strategy are covered in [CMM 3-2-1 Datum Alignment for Thin-Wall Frames](/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/). The metrology fundamentals for coordinate measurement uncertainty are in [NIST SP 960-9 Coordinate Measuring Metrology PDF](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf).

A practical inspection sequence for the LMC slot:

1. Measure the slot width at three stations along its length; use the minimum inscribed width as the actual size for LMC bonus.
2. Establish the edge datum from the stamped edge, not from a secondary pierced feature.
3. Evaluate the slot centerline position relative to the edge datum; the allowed positional diameter is `0.10 + (2.075 - D_actual)`.
4. Compute the remaining web as `edge_distance - D_actual/2 - positional_shift/2` and compare to 0.30 mm.
5. Record the web as a derived characteristic in the PPAP dimensional results; the capability target for a safety-critical web is typically Cpk >= 1.67, as outlined in [PPAP Level 3 Cpk 1.67 Capability Targets](/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/).

If the process is already running an MMC callout and the web is marginal, the fix is not always a drawing change. Punch grind-back and die clearance control can hold the slot size toward the lower half of the tolerance band, which keeps the MMC web above 0.30 mm. But that is a process control, not a drawing control; it depends on the die being maintained to a tighter size window than the drawing requires. The LMC callout moves the protection into the drawing, where it belongs.

## Drawing callout and tradeoffs

The recommended callout for the 2.00 ±0.075 mm slot with a 0.30 mm minimum web is:

`⌖ 0.10 Ⓛ | A | B`

where A is the edge datum and B is the primary locating datum. The LMC modifier tells the inspector and the die designer that the positional boundary is tied to the least-material slot size, 2.075 mm. The 0.10 mm value is the positional tolerance at LMC; the bonus is added as the slot departs from LMC toward smaller sizes. The resulting minimum web is 0.350 mm, which is 1.75t and above the 0.30 mm floor.

The tradeoff is positional looseness at the small end of the slot tolerance. At 1.925 mm, the effective positional diameter is 0.250 mm. If the slot must locate a mating pin within 0.10 mm, the LMC callout is too loose and the design must either tighten the slot size tolerance or move the slot away from the edge. That is a design decision, not a GD&T trick. The [ASME Y14.5 True Position @ MMC Stamping](/articles/asme-y14-5-true-position-mmc-progressive-stamping-brackets/) article covers the complementary case where MMC is the correct choice for locating features. Use the [Stack & Cpk Tolerance Calculator](/calculator/) to check the web stack before releasing the drawing.

## Bottom line

On a 2.00 ±0.075 mm pierced slot in 0.20 mm stock, a 0.10 mm true position callout at MMC lets the worst-case edge web fall from 0.425 mm to 0.275 mm as the punch opens, crossing the 0.30 mm die-safety floor. The same callout at LMC holds the web at 0.350 mm across the full size band. Use LMC when the functional risk is loss of remaining material; use MMC when the functional risk is loss of clearance. Verify the actual slot size and edge datum on the CMM, compute the remaining web, and gate it at 1.5t before the die runs.

## Die-Button Ligament Audit: What the Stackup Means on the Press Floor

The stackup above is only useful if it survives contact with a worn die. Run the numbers on a 2.10 mm nominal slot pierced between two 0.35 mm minimum ligaments, and the two callouts diverge in a way the drawing alone will not show.

**MMC path.** Position at MMC on the slot width (2.10 mm) grants bonus equal to the actual departure from MMC. A punch ground to 2.10 mm and worn to 2.16 mm produces 0.06 mm of bonus, which the inspector is entitled to spend on position. Add the 0.05 mm positional tolerance at MMC and the slot centerline can shift 0.11 mm before rejection. Ligament remaining on the thin side: 0.35 − 0.11 = 0.24 mm. That is below the 0.30 mm tear threshold for 0.8 mm CRS at typical punch stripper loads, and the die button corner radius concentrates stress exactly there. The part passes inspection and tears in service.

**LMC path.** Position at LMC (2.10 mm) fixes the boundary at the smallest permissible slot. Bonus accrues only as the slot grows *smaller* than LMC, which a worn punch never does. The 0.05 mm positional zone stays fixed regardless of punch wear, so the ligament floor remains 0.35 − 0.05 = 0.30 mm. Wear moves the slot wall, not the centerline allowance.

**Audit actions.**

1. Pull the last 30 pierce-hit punch measurements. If any exceed 2.13 mm, the MMC bonus is already consuming ligament margin.
2. Measure ligament width on 10 parts per lot at the die-button side, not the punch side. The button side is where tearing initiates.
3. Set a punch replacement limit at 2.13 mm (0.03 mm wear) if the callout is MMC; at 2.16 mm if LMC.
4. Verify die-button corner radius does not exceed 0.10 mm R. A sharp button corner raises the local stress enough to tear a 0.30 mm ligament at half the nominal stripper force.

**Recommendation.** Where ligament integrity governs function, specify position at LMC on the slot width and control punch wear by a documented replacement limit. MMC is defensible only when the ligament is non-functional and the slot's position relative to a mating feature is what matters. The stackup does not decide this; the failure mode does.
