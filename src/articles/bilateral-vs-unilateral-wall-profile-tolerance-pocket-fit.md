---
title: "Unilateral Profile Tolerance for Two-Piece Lid Detent Fit"
seoTitle: "Unilateral Profile Tolerance for Two-Piece Lid Detent Fit"
description: "Applying ASME Y14.5 unequal-bilateral (U) wall profile callouts (+0.02/-0.08 mm) to maintain 3.0-5.4 N snap retention without colliding with 0402 discretes."
pubDate: 2027-04-06T08:37:12Z
updatedDate: 2027-04-06T08:37:12Z
authorId: "tooling-process-desk"
category: "Tolerance Stack"
standardRef: "ASME Y14.5-2018"
customPath: "/bilateral-vs-unilateral-wall-profile-tolerance-pocket-fit/"
takeaway: "Symmetric +/-0.05 mm outer profile tolerances on two-piece EMI shield frames push upper-limit wall builds 0.05 mm outward into tight 0402 courtyard clearances while raising lid snap interference above 6.8 N. Switching to an ASME Y14.5 unequal-bilateral profile callout +0.02 / -0.08 mm via the (U) modifier holds outward PCB excursion within +0.02 mm while keeping pair detent retention steady between 2.9 N and 5.4 N."
chartImage: "/charts/bilateral-vs-unilateral-wall-profile-tolerance-pocket-fit.webp"
ogImage: "/charts/bilateral-vs-unilateral-wall-profile-tolerance-pocket-fit-og.jpg"
chartAlt: "Line chart plotting two-piece lid retention force across frame wall deviation for symmetric +/-0.05 mm profile versus unequal-bilateral +0.02/-0.08 (U) callout"
figcaption: "Detent snap retention force across stamped wall deviation comparing symmetric +/-0.05 mm tolerances against tuned ASME Y14.5 unequal-bilateral +0.02 / -0.08 (U) control."
related:
  - "asme-y14-5-true-position-mmc-progressive-stamping-brackets"
  - "rss-vs-worst-case-bending-tolerance-stackup-sheet-metal"
faqs:
  - q: "What does the ASME Y14.5 (U) modifier mean on a stamped shield wall drawing?"
    a: "The circle-U symbol designates an Unequally Disposed Profile tolerance. The total tolerance width follows the symbol first, then (U), followed by the outward positive material allowance from true profile (for example, 0.10 (U) 0.02 yields +0.02 / -0.08 mm)."
  - q: "Why should stamped shield frame outer walls shift material tolerance inward rather than outward?"
    a: "Moving outer wall tolerance toward the inside protects adjacent 0402 SMD passives on dense PCBs against tombstoning or mechanical cover interference, while snap-lid spring tabs easily flex inward to compensate."
  - q: "Can toolmakers hold +0.02 / -0.08 mm easier than +/-0.05 mm on progressive dies?"
    a: "Yes. Both callouts share the exact same 0.10 mm total manufacturing bandwidth; the die designer simply biases forming punch clearance 0.03 mm inward relative to nominal CAD so natural springback stays inside +0.02 mm."
  - q: "What happens if snap retention force climbs above 7 N on a two-piece lid?"
    a: "Excessive interference scrapes tin/nickel debris during lid insertion, risks bowing thin 0.15 mm lids upward at corners, and stresses soldered base frame fillets during rework pry-off."
citations:
  - code: "ASME Y14.5-2018"
    title: "ASME Y14.5 Dimensioning and Tolerancing Standard"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "IPC-A-610G"
    title: "IPC-A-610G — Acceptability of Electronic Assemblies"
    publisher: "IPC"
    url: "https://www.electronics.org/TOC/IPC-A-610G.pdf"
  - code: "NIST SP 960-9"
    title: "NIST Coordinate Measuring Metrology Reference"
    publisher: "NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf"
---

## Why Symmetric `+/-0.05 mm` Wall Profiles Pinch SMD Courtyards

Mechanical engineers drafting two-piece EMI shield assemblies (a permanently soldered base frame paired with a removable snap-on lid) routinely stamp symmetric `+/-0.05 mm` or `+/-0.10 mm` profile tolerances onto every outer frame wall. On paper, `+/-0.05 mm` looks evenly balanced. On a packed RF transceiver PCB where `0402` decoupling capacitors sit just `0.25 mm` outside the nominal shield footprint, symmetric outward tolerance breaks assembly clearances as soon as progressive forming punches experience minor springback opening.

Look at the geometric asymmetry of a two-piece shield joint: expanding a frame wall *outward* (`+0.05 mm` per wall = `+0.10 mm` across total frame width) directly consumes external solder fillet land margin and crowds the removable lid outer skirt straight into adjacent `0402` ceramics or test vias. Conversely, pulling the frame wall mildly *inward* (`-0.06 mm`) simply drops vertical skirt pressure slightly—an adjustment easily compensated by pre-biasing the spring-temper `C7701` or `SUS301` cover dimple overhang!

Using the <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME Y14.5-2018 unequally disposed profile modifier `(U)`</a> lets engineers hold the identical `0.10 mm` progressive die cost bandwidth while steering dimensional scatter *inward* (`+0.02 / -0.08 mm`), eliminating adjacent component interference while stabilizing snap retention forces across full production coil tolerances.

## Decoding `0.10 (U) 0.02` vs. Symmetric `+/-0.05` Tolerance Zones

In ASME Y14.5-2018 feature control frames, an ordinary profile tolerance `0.10` splits equally across the nominal CAD true profile line: `0.05 mm` outside the outer surface (`+Material`) and `0.05 mm` inside (`-Material`). Adding the encircled `U` modifier changes where that identical `0.10 mm` width sits:

`[Profile | 0.10 (U) 0.02 | A | B | C]`

- **First value (`0.10`):** Total allowable boundary zone width (`0.10 mm`, preserving normal progressive stamping capability without demanding expensive EDM wire-skim tolerances).
- **Value after `(U)` (`0.02`):** Exact maximum distance allowed strictly *outside* true CAD surface toward adding material (`+0.02 mm` outward wall ceiling).
- **Remaining negative allowance (`0.10 - 0.02 = 0.08`):** Allowable inward boundary (`-0.08 mm`).

Because tooling engineers calibrate forming station punch dimensions inside the CAD strip layout before cutting steel, biasing nominal forming target to the midpoint `-0.030 mm` (`-0.030 +/- 0.050 mm = +0.020 / -0.080 mm`) costs **zero dollars extra** in die NRE! Yet it guarantees no compliant frame ever flares past `+0.02 mm` toward neighboring PCB discretes; align stackup targets with <a href="/rss-vs-worst-case-bending-tolerance-stackup-sheet-metal/">RSS vs. worst-case bending stackups</a> and <a href="/asme-y14-5-true-position-mmc-progressive-stamping-brackets/">true position stamping rules</a>.

<div class="gdt-grid-scroll"><table><thead><tr><th>Wall Dimensioning Method</th><th>Total Die Zone Width</th><th>Outward Excursion Max</th><th>Inward Excursion Max</th><th>Peak Pair Snap Force</th><th>Minimum Pair Force</th><th>Adjacent 0402 Clash Risk</th></tr></thead><tbody><tr><td>Symmetric Profile 0.10 (&plusmn;0.05)</td><td>0.10 mm</td><td>+0.05 mm</td><td>-0.05 mm</td><td>6.8 N (Hard pry)</td><td>2.5 N (Loose edge)</td><td>High (+0.05 mm cover flare)</td></tr><tr><td>Symmetric Loose 0.20 (&plusmn;0.10)</td><td>0.20 mm</td><td>+0.10 mm</td><td>-0.10 mm</td><td>7.9 N (Damaged skirt)</td><td>1.4 N (Vibration pop)</td><td>Critical (Fillet / part strike)</td></tr><tr><td>Unequal Bilateral 0.10 (U) 0.02</td><td>0.10 mm</td><td>+0.02 mm</td><td>-0.08 mm</td><td>5.4 N (Controlled)</td><td>2.9 N (Passes vib)</td><td>Low (Protected courtyard)</td></tr><tr><td>Lid Skirt Complimentary 0.08 (U) 0.06</td><td>0.08 mm</td><td>+0.06 mm</td><td>-0.02 mm</td><td>5.2 N (Matched band)</td><td>3.1 N (Tight lock)</td><td>Very Low (Centered interference)</td></tr></tbody></table></div>

## Worked Worst-Case Interference Stack: Base Frame + Cover Detent

Compute one complete cross-wall two-piece detent interference stack on a `24.00 mm` wide frame + cover pair using symmetric vs. unequal-bilateral `(U)` controls, where each side wall employs a `0.18 mm` dimple engagement over a nominal `0.045 mm` interference per side (`0.090 mm` bilateral interference total) and spring rate `k = 52 N/mm` across a pair of snap locking indents:

1. **Symmetric Baseline Risk:** Suppose Frame Outer Width = `24.00 +/- 0.05 mm` (total `0.10 mm`) and Cover Inner Skirt Gap = `23.91 +/- 0.04 mm`.
   - *Worst-Case Maximum Tightness:* `24.05 - 23.87 = 0.18 mm` total (`0.09 mm` per side!). Pair snap force shoots up to `6.8 N` per pair—nearly tearing cold solder joints when servicing! Simultaneously, the cover outer skirt expands outward past `24.45 mm` into PCB assembly pads.
   - *Worst-Case Minimum Looseness:* `23.95 - 23.95 = 0.00 mm`! At lower frame + upper lid tolerances, detent overlap completely vanishes, leaving `< 1.8 N` vibration retention!
2. **Tuned `(U)` Stack Solution:** Now apply `0.10 (U) 0.02` (`+0.02 / -0.08 mm`, midpoint `23.97 mm`) to the base frame AND pair with an inner cover clearance tuned inward/outward (`+0.02 / -0.06 mm` on cover inner pocket centered cleanly for `0.045 mm` midpoint overlap, with stiffening ribs across cover corner flanges):
   - *Max Outward Excursion:* Strictly capped at `+0.02 mm` on the soldered base frame so PCB courtyard clearances hold cleanly under <a href="https://www.electronics.org/TOC/IPC-A-610G.pdf" rel="noopener noreferrer">IPC-A-610G assembly rules</a>.
   - *Interference Band:* Biased spring dimples keep bilateral retention force smoothly centered between `2.9 N` and `5.4 N` across worst-case tolerance corners—preventing vibration pop-off without gouging plating finishes during lid snapping.

## Four Print Notes That Prevent Supplier Tooling Misinterpretation

When releasing `(U)` unequal-bilateral blueprints to overseas progressive stampers per <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf" rel="noopener noreferrer">NIST coordinate metrology formats</a>, supplement the feature control frame with four explicit clarifications so toolmakers never misread directional signs:

- **Plot shaded directional zone arrows right on the cross-section view:** Show two parallel phantom boundary lines labeled `+0.02 MAX OUTSIDE` and `-0.08 MAX INSIDE` relative to basic CAD surface. Visual arrows eliminate confusion across legacy ISO 1101 (`UZ` notation) vs. ASME Y14.5 (`(U)`) shop-floor standards.
- **Specify identical `(U)` biasing across all four sides as a continuous perimeter:** Avoid mixing `+0.02/-0.08` on North/South walls with `+/-0.05` on East/West walls unless PCB layout specifically dictates asymmetric keepouts; uniform wall offset keeps forming die strip adjustments simple.
- **Lock Basic Dimensions around centerlines:** Never specify basic frame width alongside an independent un-basic radius; treat the entire outer perimeter envelope as a chained BASIC profile tied cleanly to secondary/tertiary datums `B` and `C`.
- **Verify post-reflow cooling shrinkage inside prototypes:** Remember `SUS301` frames soldered onto FR4 shrink slightly differently than free-standing blanks; inspect `10` reflowed boards prior to finalizing the die offset bias.

## Comparing Frame Wall Springback Compensation vs. Lid Dimple Depth Tuning

When translating a `0.10 (U) 0.02` asymmetric wall callout onto progressive die stations, toolmakers adjust two complementary levers rather than forcing tighter blanking tolerances on raw cut blanks. First, inside the 90-degree wipe-forming station, grinding `0.030 mm` deeper inward clearance on the final restrike heel cam shifts nominal frame width cleanly from `24.00 mm` to `23.97 mm` while keeping wall perpendicularity locked within `+/-0.5` degrees.

Second, on the mating cover snap dimples (`0.15-0.22 mm` nominal emboss projection), holding a uniform unilateral emboss depth tolerance (`+0.02 / -0.04 mm`) guarantees crisp auditory snap engagement across both `-0.08 mm` minimum frames (`2.9 N` per pair) and `+0.02 mm` maximum frames (`5.4 N` per pair). Without decoupling wall location from dimple stiffness, even high-precision CNC tools struggle to satisfy courtyard clearance and vibration retention simultaneously across 100,000-piece production campaigns.

Inspect first-article snap-on force using a miniature 20 N vertical push-pull force gauge mounted on a motorized linear stand (`25 mm/min` pull speed), logging first-lid seating force (`<= 12 N` total) alongside pry-off retention (`3.0-5.4 N` per dimple pair) across five full mate/unmate rework cycles.

Archive separate Cpk capability logs for both frame outer wall width (`+0.02/-0.08 mm`) and cover inner wall opening across all four compass sides rather than averaging East-West and North-South axes together. Grain-direction anisotropy shifts transverse walls roughly `0.02 mm` differently than longitudinal walls; tracking both axes cleanly prevents one tight axis from scraping plating off snap dimples while the perpendicular side pops loose.
