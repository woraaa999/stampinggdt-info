---
title: "PPAP Level 3 Dimensional Results and Cpk 1.67 Capability Targets"
seoTitle: "PPAP Level 3 Dimensional Results & Cpk 1.67 Targets"
description: "Structuring AIAG PPAP Level 3 dimensional balloon reports, separating initial Ppk >= 1.67 from ongoing Cpk >= 1.33, and handling multi-cavity die data."
pubDate: 2026-12-24T02:38:19Z
updatedDate: 2026-12-25T09:33:00Z
authorId: "quality-compliance-desk"
category: "Automotive PPAP"
standardRef: "AIAG Core Tools / NIST"
takeaway: "Automotive PPAP Level 3 sign-off requires a minimum 300-piece significant production run and 30-to-100 sample SPC evaluation on designated Special Characteristics. Initial Ppk must reach at least 1.67 (under 0.6 PPM) before dropping to an ongoing Cpk threshold of 1.33, while multi-cavity dies must never pool bimodal cavity data."
chartImage: "/charts/ppap-level-3-dimensional-results-capability-cpk-1-67-target.webp"
ogImage: "/charts/ppap-level-3-dimensional-results-capability-cpk-1-67-target-og.jpg"
chartAlt: "Initial Ppk versus ongoing Cpk across four stamped Special Characteristics against the 1.67 PPAP target"
figcaption: "300-piece PPAP production trial capability indices across four stamping features, showing pierce diameter (Ppk 2.14) and flange height (1.82) passing 1.67 while uncoined bend coplanarity stalls at 1.24."
related:
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
  - "progressive-die-springback-compensation-coining-bend-angle-cpk"
faqs:
  - q: "What is the statistical difference between initial Ppk and ongoing Cpk in AIAG PPAP?"
    a: "Ppk divides tolerance spread by overall sample standard deviation across the entire trial lot, whereas Cpk uses within-subgroup R-bar/d2 sigma to measure inherent short-term press capability."
  - q: "Why does pooling measurements from a 4-out progressive die destroy Ppk?"
    a: "Minor 0.03 mm station offsets between Cavity 1 and Cavity 4 create a wide bimodal distribution whose overall standard deviation deflates pooled Ppk below 1.0 even when each cavity individually runs above 1.8."
  - q: "Can I submit a PPAP package if initial coplanarity Ppk scores 1.24?"
    a: "Only with an approved interim containment Control Plan—such as 100 percent automated optical flatness sorting—paired with a corrective die rework schedule committed to the OEM."
  - q: "How is capability indexed for one-sided zero-bound limits such as stamped burr height?"
    a: "One-sided tolerances such as maximum 0.05 mm burr height or coplanarity lack a meaningful lower limit, so compute Cpu toward the upper spec only rather than inventing a symmetric normal Cp."
citations:
  - code: "AIAG Core Tools"
    title: "AIAG Quality Core Tools — APQP, PPAP, FMEA, MSA, and SPC"
    publisher: "AIAG"
    url: "https://www.aiag.org/expertise-areas/quality/quality-core-tools"
  - code: "NIST Process Capability"
    title: "NIST/SEMATECH Engineering Statistics Handbook — Process Capability (Cp, Cpk)"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm"
  - code: "NIST Control Charts"
    title: "NIST/SEMATECH — Univariate and Multivariate Control Charts"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc3.htm"
  - code: "NIST CMS Software Testing"
    title: "Testing Coordinate Measuring System Software — NIST Dimensional Fitting Benchmarks"
    publisher: "NIST"
    url: "https://www.nist.gov/publications/testing-coordinate-measuring-system-software"
  - code: "NIST Statistical Glossary"
    title: "NIST/SEMATECH Engineering Statistics Glossary — Population vs Subgroup Dispersion"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/handbook/glossary.htm"
---
## Core Dimensional Deliverables in PPAP Level 3

Level 3 stands as the default automotive Production Part Approval Process (PPAP) submission tier under <a href="https://www.aiag.org/expertise-areas/quality/quality-core-tools" rel="noopener noreferrer">AIAG Quality Core Tools frameworks</a>. For progressive die stamping suppliers, dimensional evidence cannot be gathered from hand-trimmed prototype blanks or slow toolroom tryout presses.

Parts must run on production tooling at full rated press stroke speed—typically 150 to 450 strokes per minute—across a minimum 300-piece significant production run unless customer agreements specify otherwise. From that continuous run, quality labs extract five numbered parts per die cavity for 100 percent ballooned drawing inspection.

Every numbered dimension on the master print receives a matching CMM or calibrated pin measurement entry alongside Measurement System Analysis (MSA) proof showing Gage R&amp;R below 10 percent and validated least-squares circle fitting per <a href="https://www.nist.gov/publications/testing-coordinate-measuring-system-software" rel="noopener noreferrer">NIST coordinate measuring system algorithm benchmarks</a>.

## Distinguishing Initial Ppk >= 1.67 from Ongoing Cpk >= 1.33

Many stamping engineers use Ppk and Cpk interchangeably, triggering rejections during Tier-1 Supplier Quality Engineer audits. As defined in the <a href="https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm" rel="noopener noreferrer">NIST Engineering Statistics Handbook</a> and <a href="https://www.itl.nist.gov/div898/handbook/glossary.htm" rel="noopener noreferrer">NIST capability distribution terminology</a>, initial capability Ppk evaluates total variation using overall sample standard deviation across the entire launch lot.

Ongoing capability Cpk instead estimates short-term variation from subgroup ranges (R-bar divided by d2), reflecting pure press repeatability inside consecutive five-piece hourly checks. Because initial launch lots lack months of tool-wear optimization, AIAG requires Ppk of at least 1.67 at PPAP submission.

Once production runs steadily under <a href="https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc3.htm" rel="noopener noreferrer">NIST X-bar and R control charting</a>, ongoing capability must hold Cpk at 1.33 or higher. Use our <a href="/calculator/">Cpk &amp; PPM Defect Rate Estimator</a> to translate capability scores into expected parts-per-million rejects.

<div class="gdt-grid-scroll">
  <table>
    <caption>300-Piece PPAP Trial Capability Summary (Four Stamped Special Characteristics, n = 30 Subgroup Trial)</caption>
    <thead>
      <tr>
        <th scope="col">Ballooned Feature</th>
        <th scope="col">Print Spec</th>
        <th scope="col">Observed Mean</th>
        <th scope="col">Initial Ppk</th>
        <th scope="col">Ongoing Cpk</th>
        <th scope="col">PPAP Disposition</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>#14 Pierce Dia. (6.50 mm)</td>
        <td>6.42–6.58 mm</td>
        <td>6.498 mm</td>
        <td>2.14</td>
        <td>2.25</td>
        <td>Approved (Standard SPC)</td>
      </tr>
      <tr>
        <td>#21 Flange Height (12.0 mm)</td>
        <td>11.85–12.15 mm</td>
        <td>12.012 mm</td>
        <td>1.82</td>
        <td>1.64</td>
        <td>Approved (Standard SPC)</td>
      </tr>
      <tr>
        <td>#28 90-Deg Bend Angle</td>
        <td>89.5–90.5 deg</td>
        <td>90.04 deg</td>
        <td>1.72</td>
        <td>1.51</td>
        <td>Approved (Coining active)</td>
      </tr>
      <tr>
        <td>#33 Frame Coplanarity</td>
        <td>0.00–0.08 mm max</td>
        <td>0.049 mm</td>
        <td>1.24</td>
        <td>1.38</td>
        <td>Hold (100% vision sort + rework)</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="gdt-swipe-cue" data-nosnippet>Swipe horizontally to inspect full metrology table &rarr;</p>

## Why Multi-Cavity Die Stratification Is Mandatory

High-volume progressive dies frequently stamp two, four, or eight parallel parts per press stroke. Never lump measurements from Cavity 1 through Cavity 4 into a single pooled capability spreadsheet before checking individual cavity means.

Even a 0.025 mm grind difference between Cavity 2 and Cavity 3 creates a skewed or bimodal histogram that forces pooled Ppk below 1.10. Always track and plot each die cavity independently as its own statistical stream during the 300-piece PPAP run.

## How Do You Handle One-Sided Tolerances Like Coplanarity and Burr?

Notice in our trial table above that frame coplanarity (0.08 mm max) scored Ppk 1.24 under standard two-sided normal formulas. One-sided tolerances bounded naturally at zero (flatness, coplanarity, concentricity, burr height) follow skewed Weibull or folded-normal distributions rather than symmetrical Gaussian bell curves.

Before rejecting a die for a skewed one-sided score, verify first that CMM fixture deflection is not distorting the measurement using our <a href="/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/">CMM 3-2-1 thin-wall alignment guide</a>. Next, compute non-normal percentile capability (Clements method) and confirm bend stability in our <a href="/articles/progressive-die-springback-compensation-coining-bend-angle-cpk/">progressive die springback coining study</a>.

## What Reaction Plan Applies When Ppk Falls Between 1.33 and 1.67?

Whenever an initial Special Characteristic scores between 1.33 and 1.67, AIAG rules require documented containment on the Control Plan—such as 100 percent in-die optical sensor verification or increased hourly SPC sampling—until tool adjustments push Ppk comfortably past 1.67.

## Linking PFMEA Detection Scores to Control Plan Sampling

AIAG PPAP Level 3 ties Process Failure Mode and Effects Analysis (PFMEA) directly to the production Control Plan. If PFMEA identifies a high-severity failure such as a broken pierce punch missing a ground hole, manual five-piece hourly SPC visual checks earn weak detection scores of 7 or 8.

Installing in-die optical through-beam sensors or slug-ejection proximity switches directly downstream of the pierce station drops PFMEA detection ratings down to 2 and automates 100 percent defect containment. Document sensor fault-stop verification tests inside the PPAP run-at-rate audit file.

## Material Certifications and Appearance Approval Reports

Dimensional numbers alone never clear Level 3 sign-off. Pair CMM balloon sheets with certified mill test reports (EN 10204 3.1) matching strip tensile, elongation, and surface hardness values, plus independent XRF or wet-lab plating thickness logs across flat and corner zones.

For visible exterior brackets or EMI covers requiring brushed stainless or uniform matte tin cosmetics, attach signed Appearance Approval Reports (AAR) capturing limit boundary samples under standardized D65 lighting. Store master boundary plaques in calibrated protective sleeves at press-side inspection benches.

## Coil Splice Subgroup Rules and Annual Layout Audits

High-speed stamping presses running 20,000 parts per coil experience transient dimensional shifts immediately after welding or threading a new coil tail into the straightener. Require operators to pull an immediate five-piece SPC subgroup verification within 25 strokes of every coil changeover.

Following initial PPAP approval, IATF 16949 mandates annual layout revalidation across every ballooned print dimension—not just Special Characteristics. Comparing annual layout distributions against baseline PPAP data detects gradual guide-post wear, die shoe deflection, and spring-pad fatigue months before scrap spikes occur.

## Packaging, Tape-and-Reel Coplanarity, and Traceability

Verify that automated carrier tape pockets support stamped shield frames along rigid side rails rather than cantilevered solder tabs, protecting PPAP coplanarity margins through ocean and air transit to final SMT assembly lines.

## Managing Interim Approval and Run-at-Rate Documentation

If an OEM assembly schedule demands parts before final coining tool revisions lift a 1.38 Cpk characteristic above 1.67, request a formal Interim Approval signed by customer supplier quality engineering. Pair the interim warrant with daily containment sort logs, a committed die-modification Gantt date, and updated Control Plan revision numbers.

Always archive material test declarations for post-plated stamped parts alongside dimensional tables per our <a href="/articles/rohs-2015-863-reach-svhc-compliance-plated-stamped-parts/">RoHS 2015/863 and REACH SVHC compliance protocol</a>, and verify foot seating against our <a href="/coplanarity-datum-selection-stamped-frames/">three-point coplanarity datum method</a>.
