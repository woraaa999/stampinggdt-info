---
title: "ASME Y14.5 True Position and MMC for Stamped Mounting Brackets"
seoTitle: "ASME Y14.5 True Position & MMC for Stamped Brackets"
description: "Applying ASME Y14.5 true position, Maximum Material Condition bonus tolerance, virtual condition pins, and ASME Y14.43 functional gages to stamped brackets."
pubDate: 2026-12-24T00:36:51Z
updatedDate: 2026-12-24T04:12:18Z
authorId: "metrology-dfm-desk"
category: "GD&T Tolerancing"
standardRef: "ASME Y14.5 / ASME Y14.43"
takeaway: "Calling out 0.25 mm true position at MMC on a 6.50 +/-0.08 mm stamped M6 clearance hole unlocks up to 0.16 mm of bonus tolerance as punch wear opens the hole toward LMC (6.58 mm). Virtual condition locks at 6.17 mm, guaranteeing M6 bolt assembly while widening die maintenance intervals."
chartImage: "/charts/asme-y14-5-true-position-mmc-progressive-stamping-brackets.webp"
ogImage: "/charts/asme-y14-5-true-position-mmc-progressive-stamping-brackets-og.jpg"
chartAlt: "Chart showing MMC bonus tolerance growth from 0.25 mm to 0.41 mm across stamped hole diameter range"
figcaption: "Allowable diametral true-position tolerance zone for a 6.50 +/-0.08 mm pierced bracket hole, illustrating 0.16 mm bonus growth from MMC (6.42 mm) to LMC (6.58 mm) while holding 6.17 mm virtual condition."
related:
  - "rss-vs-worst-case-bending-tolerance-stackup-sheet-metal"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "Why does MMC true position make sense for clearance mounting holes in progressive dies?"
    a: "Clearance holes only need to pass a fastener cleanly; as punch edges wear slightly or strip springback shifts hole size within limits, MMC grants extra positional freedom without risking bolt interference."
  - q: "What happens if an engineer specifies RFS instead of MMC on an M6 bracket hole?"
    a: "Regardless of Feature Size locks positional tolerance at 0.25 mm across every part, forcing operators to scrap brackets that would still assemble effortlessly over an M6 stud."
  - q: "How is a functional go-gage pin sized under ASME Y14.43?"
    a: "The fixed gage pin diameter equals the hole virtual condition—6.42 mm MMC minus 0.25 mm positional tolerance, giving 6.17 mm before applying 5 percent gage wear allowance."
  - q: "Does datum feature shift (MMB) apply automatically when datum B has an MMC modifier?"
    a: "Yes; when secondary or tertiary circular datums carry the (M) Maximum Material Boundary modifier, datum displacement bonus permits the entire hole pattern to translate and rotate collectively relative to the gage pin."
  - q: "When must RFS replace MMC on high-speed stamped connector frames?"
    a: "Specify Regardless of Feature Size whenever threaded self-clinching nuts, press-fit pins, or optical centering dowels require uniform radial alignment regardless of hole diameter growth."
citations:
  - code: "ASME Y14.5"
    title: "ASME Y14.5 — Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "ASME Y14.43"
    title: "ASME Y14.43 — Dimensioning and Tolerancing Principles for Gages and Fixtures"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-43-dimensioning-tolerancing-principles-gages-fixtures"
---
## Why Coordinate Plus-Minus Hole Tolerances Fail Stamped Assemblies

Assigning rectangular X and Y plus-minus coordinates to clearance holes on stamped mounting brackets forces manufacturing into an unnecessarily small square tolerance box. Under <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME Y14.5 geometric dimensioning standards</a>, converting rectangular boxes to cylindrical true position increases usable corner area by 57 percent immediately.

For progressive die stampings where bend springback shifts flange holes along diagonal vectors, cylindrical positional zones capture real fastener clearance accurately. Yet true position without material modifiers still throws away valuable assembly margin whenever hole sizes depart from their tightest boundary.

Pairing cylindrical position with the Maximum Material Condition (M) modifier aligns engineering drawings directly with physical M6 bolt assembly mechanics while cutting scrap rates on multi-station dies.

## Virtual Condition and Bonus Tolerance Calculation

Consider an automotive bracket pierced with four 6.50 mm plus-or-minus 0.08 mm clearance holes for M6 fasteners. The smallest allowable hole size—Maximum Material Condition (MMC)—sits at 6.42 mm, whereas Least Material Condition (LMC) sits at 6.58 mm.

If the feature control frame specifies 0.25 mm true position at MMC relative to primary datum A and secondary datum B, worst-case virtual condition equals 6.42 mm minus 0.25 mm, or 6.17 mm. Because an M6 bolt maximum shank diameter is 6.00 mm, every compliant bracket preserves at least 0.17 mm radial clearance.

Whenever a measured hole opens to 6.54 mm, it departs from MMC by 0.12 mm. That 0.12 mm departure adds straight onto the 0.25 mm base tolerance, expanding the allowable true position zone to 0.37 mm without compromising mating fit.

<div class="gdt-grid-scroll">
  <table>
    <caption>MMC Bonus Tolerance &amp; Virtual Condition Schedule (6.50 +/-0.08 mm Hole, 0.25 MMC Base)</caption>
    <thead>
      <tr>
        <th scope="col">Measured Hole Dia.</th>
        <th scope="col">Condition</th>
        <th scope="col">Departure from MMC</th>
        <th scope="col">Bonus Tolerance</th>
        <th scope="col">Total Position Zone</th>
        <th scope="col">Virtual Condition</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>6.42 mm</td>
        <td>MMC (Smallest Hole)</td>
        <td>0.00 mm</td>
        <td>0.00 mm</td>
        <td>0.25 mm</td>
        <td>6.17 mm</td>
      </tr>
      <tr>
        <td>6.46 mm</td>
        <td>In-Spec Lower</td>
        <td>0.04 mm</td>
        <td>0.04 mm</td>
        <td>0.29 mm</td>
        <td>6.17 mm</td>
      </tr>
      <tr>
        <td>6.50 mm</td>
        <td>Nominal Target</td>
        <td>0.08 mm</td>
        <td>0.08 mm</td>
        <td>0.33 mm</td>
        <td>6.17 mm</td>
      </tr>
      <tr>
        <td>6.54 mm</td>
        <td>In-Spec Upper</td>
        <td>0.12 mm</td>
        <td>0.12 mm</td>
        <td>0.37 mm</td>
        <td>6.17 mm</td>
      </tr>
      <tr>
        <td>6.58 mm</td>
        <td>LMC (Largest Hole)</td>
        <td>0.16 mm</td>
        <td>0.16 mm</td>
        <td>0.41 mm</td>
        <td>6.17 mm</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="gdt-swipe-cue" data-nosnippet>Swipe horizontally to inspect full metrology table &rarr;</p>

## Functional Attribute Gaging Under ASME Y14.43

One major manufacturing advantage of MMC callouts lies in rapid attribute go-gaging on the press floor. Following <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-43-dimensioning-tolerancing-principles-gages-fixtures" rel="noopener noreferrer">ASME Y14.43 gage and fixture principles</a>, a steel check fixture simply mounts fixed 6.17 mm pins at true-position centers.

If the stamped bracket drops cleanly onto datum A, registers against datum B, and clears all four 6.17 mm gage pins without binding, the part passes both location and bonus simultaneously. Operators verify an entire multi-bend bracket in eight seconds versus twelve minutes on a bridge CMM.

Remember that attribute check fixtures validate pass/fail acceptance only. During launch qualification, CMM variable data remains mandatory as explained in our <a href="/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/">PPAP Level 3 Cpk 1.67 capability guide</a> and <a href="/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/">CMM 3-2-1 datum alignment tutorial</a>.

## How Do You Account for Die Rollover When Sizing Pierced Holes?

Stamped sheet-metal holes are never pure cylinders; punch entry forms a rounded rollover zone followed by a smooth burnished shear land and a torn fracture cone. Measuring an MMC hole across the fracture cone exaggerates diameter artificially and grants false bonus tolerance.

Program tactile CMM routines to probe a circle strictly inside the burnished cylindrical band (typically 15 percent to 35 percent below the punch entry face) using maximum inscribed circle fitting. Maximum inscribed evaluation reflects the true mating pin envelope that an M6 bolt encounters during assembly.

## When Should Engineers Never Apply MMC Modifiers?

Never attach an MMC modifier to threaded extruded holes, press-fit bearing bores, or tight dowel locator holes where radial play destroys alignment. Keep dowel locators and datum features at Regardless of Feature Size (RFS) or pair them with <a href="/articles/rss-vs-worst-case-bending-tolerance-stackup-sheet-metal/">statistical bending stack-up budgets</a> to hold assembly clearances tight.

## Secondary Datum MMB Shift and Composite Patterns

When secondary datum B itself carries an MMC or Maximum Material Boundary (MMB) symbol inside the feature control frame, the entire four-hole pattern gains collective translation and rotation freedom whenever datum B departs from its tightest boundary.

Verify whether the mating sub-assembly genuinely floats around datum B before granting MMB shift. In progressive brackets locating off a 6.00 mm pierced pilot slot, MMB datum shift often adds another 0.10 mm of pattern clearance without altering bolt assembly torque.

For two-by-two bracket hole clusters where hole-to-hole spacing matters more than overall frame alignment, apply composite true position. Setting PLTZF (upper tier) to 0.50 mm MMC relative to datums A, B, and C while tightening FRTZF (lower tier) to 0.15 mm MMC holds bracket bolt patterns tight without scrapping parts for minor bend drift.

## Projected Tolerance Zones for Clinched PEM Fasteners

Standard flat true position evaluates hole axis wander only across the 0.8 mm or 1.2 mm sheet thickness itself. Once a self-clinching M6 stud or PEM nut installs perpendicular to that stamped flange, minor angular flange tilt projects outward along the entire 15 mm bolt length.

Specify the ASME Y14.5 Projected Tolerance Zone modifier (P) with the maximum mating plate thickness (for example, P12) right inside the feature control frame. Adding (P) forces inspection fixtures and CMM cylinders to evaluate axis straightness across the full projected bolt engagement zone.

## How Do Punch Wear and Maintenance Intervals Track With MMC?

Track hole diameter and positional scatter together on X-bar and R charts across stamping shifts. As carbide pierce punches wear downward by 0.02 mm to 0.04 mm over 250,000 strokes, hole size drifts slowly from nominal toward MMC, reducing available bonus tolerance until positional margin tightens and triggers scheduled punch regrinding.

## Calculating Gage Wear Allowance Without Rejecting Good Parts

Under ASME Y14.43 absolute tolerancing rules, allocate 5 percent of the positional zone for go-gage pin manufacturing tolerance and 5 percent for wear allowance inside the part tolerance boundary. On a 6.17 mm virtual condition pin, machining the pin to 6.18 mm plus 0.01 mm protects assembly fit while preventing false rejections on borderline stamped lots.

Document base alloy hexavalent chromium and restricted substance tolerances prior to final print sign-off via our <a href="/articles/rohs-2015-863-reach-svhc-compliance-plated-stamped-parts/">RoHS &amp; REACH compliance checklist</a>.
