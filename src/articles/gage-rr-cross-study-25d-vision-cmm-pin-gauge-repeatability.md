---
title: "Gage R&R Study: 2.5D Optical CMM vs. Feeler Gauge Coplanarity"
seoTitle: "Gage R&R: 2.5D Optical CMM vs Feeler Gauge Coplanarity"
description: "Crossed 10x3x3 Gage R&R ANOVA decomposition comparing manual feeler pin gauges (28.4% GRR) against 2.5D telecentric Z-focus optical CMM (6.2% GRR)."
pubDate: 2027-03-25T14:29:54Z
updatedDate: 2027-03-25T14:29:54Z
authorId: "metrology-dfm-desk"
category: "Metrology QC"
standardRef: "AIAG MSA 4th Ed"
customPath: "/gage-rr-cross-study-25d-vision-cmm-pin-gauge-repeatability/"
takeaway: "Manual feeler and plug-pin gauges inserted beneath stamped EMI shield feet score 28.4% Gage R&R against a 0.05 mm coplanarity tolerance—failing AIAG MSA 10% acceptance due to 21.6% operator finger-force variance. Upgrading to a non-contact 2.5D telecentric optical CMM with automated Z-focus drops total %GRR to 6.2% (ndc = 18). Always run a 10-part x 3-operator x 3-trial crossed MSA study before approving supplier coplanarity reports."
chartImage: "/charts/gage-rr-cross-study-25d-vision-cmm-pin-gauge-repeatability.webp"
ogImage: "/charts/gage-rr-cross-study-25d-vision-cmm-pin-gauge-repeatability-og.jpg"
chartAlt: "Bar chart showing total %GRR and operator reproducibility share across manual feeler gauge, dial indicator, laser confocal, and 2.5D optical CMM"
figcaption: "Crossed 10x3x3 AIAG MSA variance comparison across four EMI shield coplanarity inspection systems evaluated against a 0.050 mm bilateral tolerance window."
related:
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
  - "process-capability-cpk-stamping-critical-features"
faqs:
  - q: "Why do manual feeler gauges fail AIAG MSA on 0.05 mm shield coplanarity?"
    a: "A 0.03 mm stainless feeler leaf sliding under a 0.6-gram shield frame lifts the opposite corner slightly if inserted with even 0.05 N of lateral friction, turning operator hand technique into 21.6% of total measurement noise."
  - q: "What %GRR and ndc thresholds does AIAG MSA 4th Edition require for CTQ dimensions?"
    a: "Total %GRR below 10% of tolerance indicates an acceptable gage, 10-30% is conditionally marginal depending on defect risk, and above 30% is rejected; number of distinct categories (ndc) must be >= 5."
  - q: "Why does Z-axis optical autofocus beat overhead XY vision alone for coplanarity?"
    a: "Standard 2D XY camera inspection sees outline profile only. Coplanarity requires measuring vertical Z-height across 12 to 24 bottom legs to within 1-2 micrometers without physical contact."
  - q: "Can laser line triangulation replace 2.5D telecentric optical Z-focus on shiny tinplate?"
    a: "Specular reflection on bright SPTE tinplate often introduces +/-0.008 mm laser speckle jitter on sharp sheared corners unless paired with diffuse structured-light exposure tuning, giving confocal or telecentric Z-focus tighter repeatability."
citations:
  - code: "AIAG MSA"
    title: "AIAG Measurement Systems Analysis (MSA) Core Tool Reference"
    publisher: "AIAG"
    url: "https://www.aiag.org/quality/automotive-core-tools/msa"
  - code: "NIST SP 960-9"
    title: "NIST Special Publication 960-9 — Coordinate Measuring Metrology"
    publisher: "NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf"
  - code: "ASME Y14.5-2018"
    title: "ASME Y14.5 Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
---

## Why Uncalibrated Feeler Gauges Inflate Both Scrap and Escapes

When receiving inspectors check stamped EMI shield cans against a `<= 0.050 mm` seating coplanarity print using a granite surface plate and a `0.05 mm` feeler blade, apparent lot yields flip unpredictably between shift A and shift B. Operator 1 passes a batch with zero rejects because they slide the calibrated blade gently sideways without tapping the part. Operator 2 holds the roof lightly with one index finger to prevent sliding and rejects 35% of parts—or worse, tilts the unweighted part so an `0.072 mm` bowed corner escapes unnoticed.

Until an assembly team quantifies measurement uncertainty mathematically through a crossed Gauge Repeatability and Reproducibility (Gage R&R) study under <a href="https://www.aiag.org/quality/automotive-core-tools/msa" rel="noopener noreferrer">AIAG MSA 4th Edition rules</a>, Cpk capability audits on progressive stamping tools remain statistically meaningless. If measurement instrument error consumes `28%` of your entire `0.050 mm` tolerance band, true part-to-part stamping capability `Cpk >= 1.67` becomes impossible to distinguish from inspector hand noise.

Comparing four inspection methods—manual feeler gauge, low-force dial drop indicator, laser line triangulation, and non-contact 2.5D telecentric optical Z-focus CMM—across an identical 10-part x 3-operator x 3-trial matrix pinpoints exactly where variance enters and how optical automation cuts `%GRR` down to `6.2%`.

## Variance Decomposition Math Across a 0.050 mm Coplanarity Window

Under AIAG MSA two-way ANOVA crossed design (`10` numbered production shield frames spanning normal process variation x `3` operators x `3` randomized blind repeats = `90` total readings), total observed measurement variation decomposes into Equipment Repeatability (`EV`), Appraiser Reproducibility (`AV`), Operator-Part Interaction, and True Part-to-Part Variance (`PV`):

`GRR = sqrt(EV^2 + AV^2)` (where interaction `INT` folds into `AV` when statistically significant)

For a unilateral upper-bounded specification such as `Coplanarity <= 0.050 mm` (effective tolerance span `TOL = 0.050 mm`, where zero is the lower physical seating limit), `%GRR` of tolerance uses the 6-sigma study spread (`6 * sigma_GRR`):

`%GRR_tol = (6 * sqrt(sigma_EV^2 + sigma_AV^2) / 0.050) * 100%`

Number of distinct categories (`ndc`) measures how many non-overlapping resolution bins the gage reliably detects across observed part spread:

`ndc = floor(1.41 * (PV / GRR))`

To approve an automated or manual gage for production PPAP release, `%GRR_tol` must stay **under 10%** (`< 10%` clean pass; `10-30%` marginal/conditional; `> 30%` rejected) and `ndc` must reach **>= 5** (`>= 10` preferred for tight automotive screening); cross-check capability rules in <a href="/process-capability-cpk-stamping-critical-features/">Cpk qualification for stamping</a> and <a href="/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/">3-2-1 CMM datum alignment</a>.

<div class="gdt-grid-scroll"><table><thead><tr><th>Inspection System (10x3x3 Matrix)</th><th>Repeatability EV (6&sigma;)</th><th>Reproducibility AV (6&sigma;)</th><th>Combined GRR (6&sigma;)</th><th>%GRR (% of 0.05 mm Tol)</th><th>ndc Categories</th><th>AIAG MSA Verdict</th></tr></thead><tbody><tr><td>Manual 0.01-0.05 mm Feeler Gauge</td><td>0.0092 mm</td><td>0.0108 mm</td><td>0.0142 mm</td><td>28.4%</td><td>3</td><td>Marginal / Fail (Operator Bias)</td></tr><tr><td>0.15 N Dial Drop Indicator Stand</td><td>0.0061 mm</td><td>0.0056 mm</td><td>0.0083 mm</td><td>16.8%</td><td>6</td><td>Conditional (Touch Load Error)</td></tr><tr><td>Laser Line Triangulation (Non-Contact)</td><td>0.0035 mm</td><td>0.0010 mm</td><td>0.0037 mm</td><td>7.4%</td><td>14</td><td>Pass (Specular Glare Noise)</td></tr><tr><td>2.5D Telecentric Optical CMM (Z-Focus)</td><td>0.0030 mm</td><td>0.0007 mm</td><td>0.0031 mm</td><td>6.2%</td><td>18</td><td>Preferred Pass (&lt; 10% Gate)</td></tr></tbody></table></div>

## Worked Example: Auditing a 2.5D Telecentric Optical CMM Run

Examine why the 2.5D telecentric optical CMM delivers a massive leap over tactile indicators in the worked dataset above (`TOL = 0.050 mm`, observed 10-part standard deviation `sigma_PV = 0.0066 mm`, so `PV_6sig = 0.0396 mm`):

1. **Calculating EV and AV Spread:** Across 90 blind optical measurements where operators simply place parts within an open corner alignment L-guide on an optically clear glass stage and press *Run Auto-Focus*, within-operator Equipment Repeatability standard deviation measures `sigma_EV = 0.00050 mm` (`EV = 6 * 0.00050 = 0.00300 mm`), driven mostly by micron-scale glass dust or ambient thermal stage drift. Operator Reproducibility drops nearly to zero (`sigma_AV = 0.00012 mm`, `AV = 0.00072 mm`) because the software extracts identical top/bottom Z planes algorithmically without human probing force!
2. **Computing Total `%GRR_tol` and `ndc`:** Combining orthogonal variances yields `GRR = sqrt(0.00300^2 + 0.00072^2) = 0.00309 mm`. Dividing by our `0.050 mm` specification tolerance gives `%GRR_tol = (0.00309 / 0.050) * 100% = 6.18%`—well inside the sub-10% automotive release ceiling! Checking resolution categories gives `ndc = floor(1.41 * (0.0396 / 0.00309)) = floor(18.06) = 18` distinct resolution tiers!
3. **Why Feeler Gauges Fail the Same 10 Parts:** On identical frames, feeler sliding friction produces `EV = 0.0092 mm` and massive `AV = 0.0108 mm`, yielding `GRR = 0.0142 mm` (`28.4%` of tolerance, `ndc = 3`). An `ndc` below 5 means the gage literally cannot distinguish "good-nominal" (`0.025 mm`) from "marginal-fail" (`0.048 mm`), rendering SPC control charts blind to progressive die punch dulling.

## Four Optical Stage Practices to Hold %GRR Under 7%

Even high-end 2.5D telecentric optical systems per <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf" rel="noopener noreferrer">NIST coordinate metrology principles</a> degrade into double-digit `%GRR` if shop-floor setup discipline slips:

- **Inspect through clean optical BK7 glass rather than scratched acrylic:** Micro-scratches on cheap plastic stage windows scatter telecentric ring illumination and confuse best-focus Z algorithms by `+/-0.005 mm`. Clean optical glass stages hourly using lint-free methanol wipes and compressed dry nitrogen.
- **Fit best-fit three-point lower tangent plane, NOT least-squares average plane:** Least-squares regression lets one bent-up corner tilt the mathematical plane downward, artificially lowering the worst-case lift reading by 25-40%. Ensure the CMM script solves the convex-hull lower 3-point tangent datum plane (`ASME` gravity seating equivalent) and measures positive orthogonal height above it at every perimeter solder foot!
- **Sample `16 to 24` perimeter points instead of just 4 corners:** Edge bow along long `40 mm` shield sides often bellies upward at the midpoint while all four corners sit flat! Auto-place focus boxes along corners *plus* mid-span solder castellations (`<= 4 mm` pitch).
- **Zero-clamp open alignment nests only:** Replace tight spring-loaded corner pushers with loose `0.3 mm` clearance nylon locator pins so parts drop strictly under gravity onto the glass without sidewall friction wedging one foot upward.

## Handling Thin-Wall Specular Reflection & Part Sampling Outliers

Even well-calibrated 2.5D optical CMMs exhibit sudden `0.015 mm` Z-focus spikes when measuring bright reflowed tin surfaces or mirror-finished stainless walls if coaxial illumination saturates pixel sensors. Lower vertical coaxial light intensity below 35% of dynamic ceiling and switch to wide-angle dark-field ring illumination paired with dual-direction Z-focus stepping (`2 um` fine step across the final `0.15 mm` focus travel).

For each MSA validation lot (`10 parts x 3 operators x 3 trials`), deliberately pick ten production shields spanning real process range (`0.015 mm` ultra-flat up to `0.058 mm` borderline twist) rather than pulling ten consecutive shots off a perfectly dialed press! Sampling ten identical `0.022 mm` nominal shots shrinks apparent Part Variation (`PV`), which artificially inflates `%GRR` above `30%` and collapses `ndc` even on a flawless sub-micron optical stage. Document both `%GRR of Tolerance` (against the fixed `0.050 mm` print ceiling) and `%GRR of Study Variation` inside the AIAG MSA Form 3 header so quality auditors trace gage suitability cleanly across every progressive die revision.

## Separating Thermal Drift from Calibration Bias on Multi-Shift CMM Lines

Long shift runs in unconditioned stamping inspection rooms (`22 C` morning vs. `29 C` afternoon) expand aluminum granite bridges and camera Z-columns measurably relative to glass calibration artifacts. Run a quick three-step optical step-block check (`0.000 mm`, `0.050 mm`, `0.100 mm` certified ceramic gage blocks) at the start of every 8-hour shift. If apparent step bias exceeds `+/-0.0015 mm`, re-zero the optical focal datum before releasing lot coplanarity sign-offs.

When documenting MSA approval for automotive `<= 0.030 mm` fine-pitch shields, confirm linearity across both `0.015 mm` flat parts and `0.045 mm` rejected parts in addition to `%GRR`. Bias drift near the upper `0.045 mm` reject boundary risks shipping borderline frames whenever optical stage lighting shifts across solder-foot burrs. Locking periodic telecentric lens magnification and Z-scale calibration keeps 2.5D CMM repeatability stable year-round across high-volume press schedules.
