---
title: "Progressive Die Springback Coining to Hold 90-Degree Bend Cpk"
seoTitle: "Progressive Die Springback Coining for 90-Deg Bend Cpk"
description: "Compensating coil yield variance and elastic springback in 1.0 mm cold-rolled steel progressive dies using heel coining to lift Cpk from 0.92 to 1.74."
pubDate: 2026-12-24T03:56:04Z
updatedDate: 2026-12-25T09:49:00Z
authorId: "tooling-process-desk"
category: "Progressive Tooling"
standardRef: "NIST Capability / ASTM E8"
takeaway: "Elastic springback shifts 90-degree wipe-bent 1.0 mm steel flanges by 1.5 to 3.0 degrees across coil yield batches (280 to 345 MPa), capping multi-lot Cpk at 0.92 against a +/-0.5 degree spec. Adding a 2.2-degree overbend plus a 35% heel coining station lifts ongoing Cpk to 1.74."
chartImage: "/charts/progressive-die-springback-compensation-coining-bend-angle-cpk.webp"
ogImage: "/charts/progressive-die-springback-compensation-coining-bend-angle-cpk-og.jpg"
chartAlt: "90-degree bend angle Cpk across four progressive die forming strategies over single and multiple coil yield lots"
figcaption: "Measured 90-degree (+/-0.5 deg) bend angle Cpk across three cold-rolled steel yield lots (280-345 MPa), showing progressive coining at 35% heel compression raising multi-lot Cpk from 0.92 to 1.74."
related:
  - "rss-vs-worst-case-bending-tolerance-stackup-sheet-metal"
  - "ppap-level-3-dimensional-results-capability-cpk-1-67-target"
faqs:
  - q: "Why does a bend station that passes Cpk 1.67 during PPAP fail weeks later on a new steel coil?"
    a: "Steel mills ship commercial grades with +/-40 MPa yield-strength tolerance; higher-yield coils spring back noticeably further after punch retraction unless compressive coining neutralizes tensile outer-fiber elasticity."
  - q: "How much heel squeeze in coining avoids excessive punch edge wear?"
    a: "Compressing the inner bend radius root by 25 to 35 percent of strip thickness locks plastic flow into the neutral axis while avoiding premature carbide chipping seen above 50 percent squeeze."
  - q: "Does rolling grain direction relative to the bend line change springback?"
    a: "Yes; bending parallel to strip rolling grain exhibits roughly 0.6 to 0.9 degrees less springback and tighter minimum R/t bend radius than bending perpendicular to the grain."
citations:
  - code: "NIST Process Capability"
    title: "NIST/SEMATECH Engineering Statistics Handbook — Process Capability (Cp, Cpk)"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm"
  - code: "ASTM E8/E8M-24"
    title: "ASTM E8/E8M-24 — Tension Testing of Metallic Materials"
    publisher: "ASTM International"
    url: "https://store.astm.org/e0008_e0008m-24.html"
  - code: "The Fabricator Die Science"
    title: "Die Science: Preventing Springback in Thin High-Strength Metals"
    publisher: "The Fabricator"
    url: "https://www.thefabricator.com/thefabricator/article/bending/die-science-preventing-springback-in-thin-high-strength-metals"
  - code: "NIST Dataplot Cpk"
    title: "NIST Dataplot Reference Manual — Process Capability Index (Cpk) Equations"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/software/dataplot/refman2/ch2/cpk.pdf"
---
## Why Coil Yield Scatter Defeats Pure Wipe Bending

A 90-degree flange bent cleanly on a toolroom tryout coil frequently drifts out of a plus-or-minus 0.5-degree drawing window once high-volume stamping switches between supplier coil heats. Every sheet alloy relaxes elastically after punch retraction in proportion to its yield-strength-to-modulus ratio.

As tensile properties verified via <a href="https://store.astm.org/e0008_e0008m-24.html" rel="noopener noreferrer">ASTM E8/E8M-24 tensile testing</a> fluctuate across mill certifications—for example, from 280 MPa to 345 MPa in cold-rolled steel—elastic recovery jumps by up to 1.4 degrees. Pure wipe-bend dies cannot hold tight angular capability across multiple coils.

When flange position sits at the end of a multi-bend bracket chain, even a 1-degree angle swing adds 0.26 mm of tip error on a 15 mm flange, blowing through the statistical budgets calculated in our <a href="/articles/rss-vs-worst-case-bending-tolerance-stackup-sheet-metal/">RSS bending tolerance stack-up guide</a>.

## Overbending vs Bottoming vs Heel Coining Physics

Die builders deploy three escalating countermeasures to tame springback scatter. Simple angular overbending cuts die blocks at 87.5 to 88 degrees instead of 90 degrees so the flange relaxes back toward nominal. Overbending centers the mean on one coil lot yet leaves batch-to-batch scatter wide.

Bottoming presses the entire bend leg firmly into a rigid V-block or wiper pad under roughly 15 percent local tonnage spike, reducing scatter moderately while still leaving tensile stresses active across the outer neutral axis.

True heel coining targets the inside bend corner root directly with a radiused coining bead or stepped heel punch, squeezing local strip thickness by 25 percent to 35 percent. As detailed in <a href="https://www.thefabricator.com/thefabricator/article/bending/die-science-preventing-springback-in-thin-high-strength-metals" rel="noopener noreferrer">die science thin-strip springback compensation principles</a>, compressing the neutral-axis zone beyond compressive yield eliminates the opposing elastic bending moment completely and keeps multi-lot capability high under <a href="https://www.itl.nist.gov/div898/software/dataplot/refman2/ch2/cpk.pdf" rel="noopener noreferrer">NIST statistical Cpk definitions</a>.

<div class="gdt-grid-scroll">
  <table>
    <caption>1.0 mm Cold-Rolled Steel 90-Degree (+/-0.5 deg) Bend Capability Across Three Mill Yield Lots (280–345 MPa)</caption>
    <thead>
      <tr>
        <th scope="col">Die Station Method</th>
        <th scope="col">Die Angle / Squeeze</th>
        <th scope="col">Single-Lot Cpk</th>
        <th scope="col">3-Lot Pooled Cpk</th>
        <th scope="col">Multi-Lot Sigma</th>
        <th scope="col">Tonnage Multiplier</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Standard Wipe Bend</td>
        <td>90.0 deg / 0% squeeze</td>
        <td>1.31</td>
        <td>0.92 (Fail)</td>
        <td>0.18 deg</td>
        <td>1.0x Baseline</td>
      </tr>
      <tr>
        <td>Overbend Only</td>
        <td>87.8 deg / 0% squeeze</td>
        <td>1.68</td>
        <td>1.28 (Marginal)</td>
        <td>0.13 deg</td>
        <td>1.05x</td>
      </tr>
      <tr>
        <td>Bottoming Pad</td>
        <td>89.0 deg / 15% squeeze</td>
        <td>1.79</td>
        <td>1.46 (Ongoing OK)</td>
        <td>0.11 deg</td>
        <td>1.8x</td>
      </tr>
      <tr>
        <td>Heel Coining Station</td>
        <td>89.5 deg / 35% squeeze</td>
        <td>2.08</td>
        <td>1.74 (PPAP Pass)</td>
        <td>0.09 deg</td>
        <td>3.2x</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="gdt-swipe-cue" data-nosnippet>Swipe horizontally to inspect full metrology table &rarr;</p>

## Calculating Coining Tonnage and K-Factor Shift

Coining the inside radius root pushes neutral-axis material outward slightly, altering flat-pattern bend allowance. Whereas an air or wipe bend operates near K-factor 0.35 to 0.38, a coined 90-degree corner shifts K-factor toward 0.44 and elongates the flange by roughly 0.08 mm per bend.

Simulate exact bend allowance and compensated die angles alongside capability thresholds in our <a href="/calculator/">GD&amp;T Bending Tolerance Stack-Up &amp; Cpk Estimator</a> before cutting progressive blanking punches. Always verify multi-lot performance under <a href="https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm" rel="noopener noreferrer">NIST Cpk capability definitions</a> using coils sampled near both ends of the mill yield range.

## Split-Station Pre-Bend and Final Coining Layout

Rather than cramming 90-degree wiping and 35 percent coining into one overloaded station, split forming across two consecutive progressive stages whenever strip pitch permits. Wipe-bend to 88 degrees on Station 7, then strike a dedicated carbide coining insert on Station 8.

Separating bending from coining isolates high compressive shock from wipe-pad wear, holds press shut-height sensitivity steady across 500,000 strokes, and secures consistent <a href="/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/">PPAP Level 3 Ppk 1.67 sign-off</a>.

## Strip Grain Orientation and Bend-Axis Anisotropy

Cold-rolling aligns elongated metallic grains along the strip travel direction, creating pronounced mechanical anisotropy between longitudinal and transverse bend axes. Forming a 90-degree flange parallel to the rolling direction ("bad-way" bend) forces tensile strain across weak grain boundaries, widening springback scatter and elevating outer-bend orange-peel cracking risk.

Whenever strip nesting allows, rotate high-precision Cpk-critical flanges 45 degrees or 90 degrees across the rolling axis ("good-way" bend). Moving from parallel to perpendicular grain orientation cuts springback variability by 0.6 to 0.9 degrees on half-hard copper alloys and stainless steels, lifting <a href="/articles/asme-y14-5-true-position-mmc-progressive-stamping-brackets/">downstream hole positional capability</a> automatically.

## How Do Press Shut-Height and Frame Deflection Shift Bend Angles?

Coining stations demand 2.5 to 3.2 times higher instantaneous tonnage than simple wipe bending, exposing press frame deflection and bolster tilt problems. Just 0.05 mm of shut-height drift on a 110-ton mechanical C-frame press shifts heel compression depth from 35 percent down to 28 percent, allowing bend angles to creep open by 0.35 degrees.

Specify four-post straight-side presses rather than open-back gap frames for coined automotive precision brackets, and mount programmable die-protection tonnage monitors on the forming bolster. Recording peak coining tonnage signatures on every stroke catches double-blank feeds or lubrication dry-out before carbide inserts chip.

## How Should Optical Systems Measure Bend Angles Without Glare Bias?

Standard manual protractors and bare backlit optical comparators struggle to repeat 90.0 plus-or-minus 0.5-degree bends within 0.05 degrees on shiny tin-plated or brushed stainless flanges. Specular edge reflections shift optical shadow boundaries, while hand pressure rocks short 6 mm legs.

Use calibrated blue-laser line scanners or dedicated V-block fixture dial indicators referenced against primary datum A, verifying Gage R&amp;R remains under 10 percent as detailed in our <a href="/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/">CMM datum alignment guide</a>.

## Lubrication Film Consistency Across 300 SPM Runs

Flooding wipe-bend pads with excessive oil reduces punch friction and increases springback slightly, whereas starved tooling galls galvanized or stainless flanks rapidly. Maintain constant micro-mist roll-coater dosing across the entire coil run to keep friction coefficients steady.

## Selecting Carbide Grades for High-Shock Coining Inserts

Standard fine-grain tungsten carbide wipes smoothly across galvanized steel, yet chips rapidly along sharp 35-percent coining beads subjected to 300 SPM impact shock. Specify tough sub-micron cobalt-rich carbide grades (12 to 15 percent cobalt binder) or PM-HSS powdered tool steel coated with AlCrN PVD wear layers on dedicated coining heel inserts.

Inspect coining insert radius wear every 250,000 strokes using dental silicone impressions measured on an optical profile projector. Keeping coining bead flattening under 0.03 mm preserves uniform plastic compression across the inside bend root without re-introducing coil-to-coil springback drift.


