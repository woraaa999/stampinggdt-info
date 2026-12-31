---
title: "FAI Balloon Indexing & Sample Rules for Stamping Dies"
seoTitle: "FAI Balloon Indexing & Sample Rules for Stamping Dies"
description: "Structuring AS9102 Form 3 balloon numbering and n=5 per-cavity sampling across multi-cavity progressive EMI shield dies to cut drift escape from 31% to 2.2%."
pubDate: 2027-04-18T15:11:48Z
updatedDate: 2027-04-18T15:11:48Z
authorId: "quality-compliance-desk"
category: "PPAP & FAI"
standardRef: "AIAG PPAP / AS9102"
customPath: "/first-article-inspection-as9102-balloon-numbering-stamping/"
takeaway: "Measuring n=1 or n=5 random parts pulled from a mixed bin hides cavity-to-cavity punch offset on dual-row progressive EMI shield dies, leaving a 31-42% undetected defect escape rate. Numbering every balloon uniquely per drawing callout and sampling n=5 consecutive strip shots separately per die cavity (10 parts total) cuts escape risk to 2.2% under AIAG PPAP and AS9102 discipline."
chartImage: "/charts/first-article-inspection-as9102-balloon-numbering-stamping.webp"
ogImage: "/charts/first-article-inspection-as9102-balloon-numbering-stamping-og.jpg"
chartAlt: "Bar chart showing undetected tool-wear drift escape probability (%) across single-part, n=3 strip, n=5 cavity-A only, and n=5 per cavity sampling plans"
figcaption: "Statistical probability of failing to catch a 1.5-sigma cavity imbalance or coplanarity drift on a two-cavity progressive stamping tool across four FAI sampling protocols."
related:
  - "process-capability-cpk-stamping-critical-features"
  - "iso-2768-mk-vs-fh-sheet-metal-stamping-drawings"
faqs:
  - q: "Why is measuring one part (n=1) insufficient for a progressive stamping FAI?"
    a: "High-speed stamping runs across dual or quad die cavities with coil-to-coil hardness scatter. Measuring n=1 misses systematic cavity imbalance, progressive feeder pitch drift, and angular bend scatter across shots."
  - q: "Do I need a full 100% dimension check on all 10 parts of a dual-cavity FAI?"
    a: "Verify 100% of print balloons on n=1 piece per cavity for complete geometry verification, and inspect all Critical-to-Quality (CTQ) characteristics—coplanarity, wall height, pitch, and snap dimples—across n=5 consecutive strip shots per cavity."
  - q: "When does a carbide die maintenance regrind trigger a Partial or Delta FAI?"
    a: "Routine surface sharpening of flat blanking punches does not alter geometry if shimmed back to datum height, yet replacing a forming punch insert, changing bend relief, or revising strip width triggers an immediate Delta FAI on affected balloons."
  - q: "Should general ISO 2768-f default dimensions each get separate FAI Form 3 balloons?"
    a: "Yes. Every explicit dimension, tolerance note, material spec, and surface plating requirement on the engineering print receives a sequential integer balloon ID so Form 3 traceability has zero blind spots."
citations:
  - code: "AIAG PPAP"
    title: "AIAG Production Part Approval Process (PPAP) Reference"
    publisher: "AIAG"
    url: "https://www.aiag.org/quality/automotive-core-tools/ppap"
  - code: "AIAG MSA"
    title: "AIAG Measurement Systems Analysis Reference"
    publisher: "AIAG"
    url: "https://www.aiag.org/quality/automotive-core-tools/msa"
  - code: "ISO 2768 / NIST"
    title: "NIST Coordinate Measuring Machine & Inspection Metrology"
    publisher: "NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf"
---

## Why Loose-Bin `n=1` First Articles Fail Dual-Row Progressive Dies

To accelerate tooling T1 qualification, stampers frequently pull one shiny shield frame off a plastic catch tray, measure `30` dimensions once, type results into an Excel table, and submit an `n=1` First Article Inspection (FAI) package. If every cell turns green, the EMS buyer approves pilot production—only to encounter random carrier-pocket jams or `0.065 mm` corner lifts across half the first 5,000-piece reel!

Why did `n=1` pass cleanly while pilot yields bled? Dual-row and multi-up progressive dies cut two or four nearly identical shield blanks side-by-side per press stroke (`Cavity A` left row, `Cavity B` right row). Even a `0.015 mm` shim thickness error under Cavity B's coining punch or a slight `0.8 mm / 2m` incoming coil camber creates systematic offset between Cavity A and Cavity B while Cavity A alone looks pristine. Pulling `n=1` or even `n=5` parts from an unsorted tote gives a `31% to 42%` chance of inspecting only the good cavity!

Structuring FAI accountability strictly around sequential print balloon indexing (`Form 3` discipline under <a href="https://www.aiag.org/quality/automotive-core-tools/ppap" rel="noopener noreferrer">AIAG PPAP</a> and AS9102 frameworks) paired with **cavity-segregated consecutive strip sampling** reduces undetected cavity drift escape to `2.2%` while catching thermal coil shifts early.

## Balloon Indexing Hierarchy: Separating CTQs From Reference Notes

A poorly indexed engineering drawing groups five corner radii, two slot widths, and overall flange thickness under one vague "General Profile" check—making automated defect tracking impossible across regrinds. Enforce this deterministic balloon numbering scheme before releasing any progressive print for quoting:

1. **Sequential Integer Balloons Across All Views (1 through N):** Assign one unique integer balloon clockwise around Orthographic View 1, moving sequentially to Section Views, Detail Views, and Drawing Notes (`Material`, `Plating`, `Coplanarity`, `Burr Limit`). Never use decimal sub-letters (`14a, 14b`) on initial release—reserve decimals solely for later revision additions (`Rev B`).
2. **Designate Explicit CTQ Flags (`[CTQ]`):** Highlight 5 to 8 functional assembly characteristics directly tied to SMT yield: bottom solder-foot coplanarity (`<= 0.05 mm`), overall solder perimeter width/length, wall height, two-piece snap interference width, pickup roof flatness, and maximum cut-edge burr (`<= 0.02 mm`).
3. **Separate General `ISO 2768` Chamfers & Non-Critical Reliefs:** Stamp minor corner reliefs and `45-degree` feeder lead-ins as standard Form 3 verified geometries checked across `n=1` full layout per cavity (`check` <a href="/iso-2768-mk-vs-fh-sheet-metal-stamping-drawings/">ISO 2768-f vs -m tolerance allocation</a>), reserving `n=5` multi-piece statistical checks for flagged `[CTQ]` features and <a href="/process-capability-cpk-stamping-critical-features/">Cpk qualification</a>.

<div class="gdt-grid-scroll"><table><thead><tr><th>Sampling Plan Strategy</th><th>Parts Checked (2-Cavity Die)</th><th>Cavity Segregation Tracked?</th><th>Catches Punch-Wear Drift?</th><th>Undetected Cavity Drift Risk</th><th>Recommended Usage Gate</th></tr></thead><tbody><tr><td>Loose Bin n=1 Single Part</td><td>1 total</td><td>No</td><td>No</td><td>42.0%</td><td>Forbidden for progressive tooling</td></tr><tr><td>Consecutive Strip n=3</td><td>3 total (mixed)</td><td>Partial</td><td>Marginal</td><td>26.5%</td><td>Single-stage laser prototype only</td></tr><tr><td>Unsegregated n=5 Batch</td><td>5 (random A/B)</td><td>No (6% chance all A)</td><td>Partial</td><td>31.0%</td><td>Insufficient for dual-row hard dies</td></tr><tr><td>n=5 Consecutive Per Cavity</td><td>10 total (5 A + 5 B)</td><td>Yes (Separate A/B cols)</td><td>Yes (High confidence)</td><td>2.2%</td><td>Mandatory PPAP / T1 progressive release</td></tr></tbody></table></div>

## Worked Probability Check: Why `n=5` Unsegregated Misses Cavity Skew

Suppose a dual-cavity progressive shield die runs `Cavity A` perfectly centered (`0.026 +/- 0.004 mm` coplanarity) while `Cavity B` suffers a `0.018 mm` tilted die heel block pushing mean coplanarity to `0.044 +/- 0.006 mm` (approaching the `0.050 mm` ceiling).

- **Scenario 1 (`n=1` random draw):** There is a `50%` coin-flip probability the technician grabs Cavity A and signs off a pristine `0.026 mm` report; even if Cavity B is grabbed, `50%` of Cavity B parts still measure below `0.044 mm`, masking the looming `0.050 mm` breach (`~42%` total escape risk when accounting for within-lot variability).
- **Scenario 2 (`n=5` pulled straight from Strip Cavity A + `n=5` from Strip Cavity B):** Leave ten blanks attached along the continuous `carrier skeleton strip` (`5` consecutive press strokes = `10` total parts labeled `A1-A5` and `B1-B5`)! Inspecting `A1-A5` separately from `B1-B5` instantly exposes the `+0.018 mm` mean gap between rows with a two-sample `t`-significance above `97.8%` (`escape risk = 2.2%`). Keeping parts attached or numbered directly off consecutive press strokes also lets toolmakers correlate cyclic feeder pitch errors directly against strip progression.

## Delta FAI Triggers During Die Life and Plating Transfers

Knowing when *not* to repeat a full 60-balloon FAI saves weeks of lab backlog while preserving full traceability under <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf" rel="noopener noreferrer">NIST inspection audit discipline</a> and <a href="https://www.aiag.org/quality/automotive-core-tools/msa" rel="noopener noreferrer">AIAG measurement standards</a>. Trigger a targeted **Partial / Delta FAI** immediately upon any of these five events:

- **Forming punch or carbide die-block replacement:** Any new wire-EDM forming insert can alter bend radius or heel coining penetration depth; re-measure affected bends + full coplanarity across `n=5` per cavity.
- **Change in strip coil width, slitter, or raw alloy mill:** Switching `C7521` suppliers or strip tempers alters springback angle and grain anisotropy; run a Delta FAI covering all formed wall heights, snap widths, and unweighted optical coplanarity.
- **Plating line transfer or rack-to-barrel shift:** Changing plating bath type affects barrier thickness and mechanical tumbling distortion; re-verify XRF plating thickness, salt-fog witness, and post-plate coplanarity.
- **Two-year tooling inactivity gap:** Dies sitting in cold storage longer than 24 months accumulate subtle ejector pin oxidation or datum bushing play; capture a quick CTQ verification batch before full shipment.
- **ECO drawing revision:** Inspect strictly those balloon numbers added or modified by the Engineering Change Order plus downstream mating datums, linking back clearly to the original baseline FAI report ID.

## Digital Thread Traceability: Carrier Strip Labeling & CMM Export Linking

Linking FAI Form 3 balloon indices directly to optical CMM CSV output labels transforms receiving disputes from multi-day email threads into 30-second quantitative checks. Enforce this exact reporting discipline on every PPAP and T1 submission package:

1. **Keep Balloon IDs Identical Across CAD Print, CMM Macro, and Form 3 Sheet:** Name each feature inside the 2.5D optical routine with its exact integer print prefix (for example, `B04_Coplanarity_Max`, `B09_OuterWidth_X`, `B12_WallHeight_Z`). Automated statistical parsers then ingest supplier reports cleanly without manual row mapping errors.
2. **Photograph and Label Strip Orientation Before Cutting:** Attach one high-resolution macro photo of the ten-shot dual-cavity skeleton strip showing feed direction (`Feeding ->`), `Cavity A` upper lane, `Cavity B` lower lane, and engraved strip sample numbers (`A1-A5`, `B1-B5`) directly inside Form 1/Form 2 attachments.
3. **Verify Non-Numeric Notes Explicitly:** Material mill certification heat numbers, RoHS/REACH compliance declarations, ASTM B117 salt-fog witness dates, and ultrasonic cleanliness dyne test readings each receive their own numbered balloon and recorded pass observation (`Pass — Mill Heat #...`), ensuring zero administrative gaps hold up SMT pilot launch.

## Setting Realistic FAI Sign-Off Lead Times During Tooling T1 Tryout

Do not compress T1 First Article Inspection into a rushed 2-hour floor check before shipping pilot shield reels to an EMS factory. Even an automated 2.5D optical CMM + stereomicroscope cross-section workflow requires roughly four hours per cavity to run all 40+ print balloons cleanly, verify ultrasonic wash dyne tension (`>= 38 mN/m`), photograph the ten-shot carrier skeleton, and measure burr cut-edges without skipping features. Building that full `n=5 per cavity` verification window right into the T1 schedule prevents rushed blind-spot escapes from halting million-dollar SMT pilot builds days later.

Maintain one sealed physical "golden witness strip" alongside the signed Form 3 binder inside quality engineering archives so incoming receiving inspectors can visually cross-check burr orientation, carrier-bridge trim quality, and snap-tab forming direction against original T1 tooling intent throughout the multi-year progressive die campaign.
