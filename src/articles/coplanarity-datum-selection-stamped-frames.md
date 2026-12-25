---
title: "Coplanarity Datum Selection on Stamped EMI Shield Frames"
seoTitle: "Coplanarity Datum Selection for Shield Frames | StampingGDT"
description: "Compare three-point tangent plane versus least-squares regression datums when measuring <=0.05 mm coplanarity on stamped EMI shield frames."
pubDate: 2026-12-24T10:00:00Z
updatedDate: 2026-12-24T10:00:00Z
authorId: "metrology-dfm-desk"
category: "Datum Metrology"
standardRef: "ASME Y14.5 / ISO 1101"
customPath: "/coplanarity-datum-selection-stamped-frames/"
takeaway: "Measuring thin stamped EMI frames against unweighted three-point minimum-zone tangent planes matches physical solder paste landing geometry far better than best-fit least-squares regression. Unweighted optical CMM inspections eliminate artificial flattening force, preventing false-pass warping errors above 0.05 mm."
chartImage: "/charts/gdt-granite-datum-frame-hero.webp"
ogImage: "/charts/gdt-granite-datum-frame-hero-og.jpg"
chartAlt: "Minimalist CMM granite plate studio photograph of a thin folded silver electronics frame beside a red ruby touch probe"
figcaption: "Unconstrained rectangular shield frame resting cleanly on a polished granite surface plate under precision CMM probing."
related:
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
  - "rss-vs-worst-case-bending-tolerance-stackup-sheet-metal"
faqs:
  - q: "Why does three-point tangent plane coplanarity disagree with least-squares plane fitting?"
    a: "A tangent plane simulates a flat PCB by contacting the three lowest shield legs (measuring upward lift to the highest gap), whereas least-squares splits average deviations symmetrically."
  - q: "Should thin 0.15 mm stamped frames be vacuum-clamped flat during optical coplanarity checks?"
    a: "Only when drawings explicitly allow restrained condition modifiers; free-state SMT placement relies on unweighted optical scanning under ASME Y14.5 free-state rules."
  - q: "Can least-squares flatness hide an isolated corner twist that opens reflow joints?"
    a: "Yes. Regression tilts the fitted virtual plane to minimize squared errors, sometimes cutting reported gap nearly in half relative to physical solder bridging distance."
  - q: "How many perimeter contact points should 2.5D optical CMM programs sample along 25 mm rails?"
    a: "Sample every corner corner-heel plus mid-wall segments at 2.0 to 3.0 mm intervals (minimum 16 to 24 points) cleanly inside solder-foot flat seating bands."
citations:
  - code: "ASME Y14.5"
    title: "Dimensioning and Tolerancing — Geometric Form & Datum Reference Systems"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "ISO 1101"
    title: "Geometrical product specifications (GPS) — Geometrical tolerancing"
    publisher: "ISO"
    url: "https://www.iso.org/standard/66777.html"
  - code: "IPC-A-610"
    title: "Acceptability of Electronic Assemblies"
    publisher: "IPC"
    url: "https://www.electronics.org/TOC/IPC-A-610G.pdf"
  - code: "ISO 2768"
    title: "General tolerances for linear and angular dimensions"
    publisher: "ISO"
    url: "https://www.iso.org/standard/7748.html"
---

When an incoming stamped EMI frame shows `0.038 mm` flatness on a supplier quality sheet yet suffers corner solder opens on the SMT reflow line, the discrepancy almost always lies inside datum plane math rather than instrument calibration. Choosing between physical tangent resting planes and least-squares software fitting changes reported coplanarity sharply on flexible four-wall sheet metal. The two algorithms can disagree by a factor of two on the same point cloud, which is enough to flip a pass/fail verdict on a `0.05 mm` callout.

Evaluating frame geometry under <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME Y14.5 geometric tolerancing</a> free-state datum principles aligns metrology numbers cleanly with physical behavior on printed solder paste pads. The same logic governs how a <a href="https://www.iso.org/standard/66777.html" rel="noopener noreferrer">GD&T flatness callout</a> is interpreted on a drawing versus how it is evaluated in CMM software — the symbol is identical, the math behind it is not.

## Datum Plane Fitting Algorithms vs. SMT Placement Physics

| CMM Plane Fitting Method | Mathematical Behavior | Correlation to Flat Rigid PCB | Sensitivity to Single Bent Corner | Typical Reported Value on a 0.070 mm Twist | Recommended Application |
| --- | --- | --- | --- | --- | --- |
| Unweighted 3-Point Minimum Tangent (L1) | Rests physically on lowest 3 stable corners | High (true max air-gap distance) | Direct 1:1 gap height reported | `0.070 mm` | Final SMT coplanarity pass/fail (&le;0.05 mm) |
| Minimum-Zone Parallel Planes (Chebyshev) | Two closest parallel planes enclosing points | Good baseline form error metric | Measures peak-to-valley bow | `0.070 mm` | Checking stamped strip flatness / progressive camber |
| Least-Squares Regression Plane (L2) | Minimizes sum of squared Z distances | Low on twisted frames (~30% understates gap) | Tilts plane and hides corner lift | `0.046 mm` | Die forming angle trend SPC only |
| Restrained Datum Fixture Clamping | Pulls flimsy parts flat with weights/vacuum | Invalid unless assembly clamps hard | Masks springback twist completely | `0.018 mm` | Thin flexible lids (only with ASME free-state note) |

## Why Do Three-Point Tangent Planes Mirror Board Assembly Physics Better Than Least-Squares?

Think physically about how a lightweight `1.2 gram` EMI frame drops from an SMT nozzle onto wet solder paste bricks resting atop a rigid board. Gravity pulls the frame downward until its three outermost stable support heels touch the board surface, leaving any fourth twisted corner hanging freely in air. That hanging corner is the only geometry the reflow oven actually cares about, because it is the gap molten alloy must bridge.

Under <a href="https://www.iso.org/standard/66777.html" rel="noopener noreferrer">ISO 1101 surface profile rules</a>, maximum gap measured perpendicularly upward from that three-point resting contact datum represents the actual physical distance molten SAC305 must bridge before solidifying. A `0.070 mm` lift on a `0.12 mm` stencil-printed paste brick leaves roughly `0.05 mm` of paste to wet a `0.15 mm`-wide pad — marginal at best, and a guaranteed open once the frame springs back during cooling.

Least-squares regression does something fundamentally different. It solves for the plane that minimizes the sum of squared Z residuals, which means a single lifted corner contributes its error squared and gets averaged against hundreds of well-behaved points along the other three walls. On a four-wall frame with one twisted corner, the fitted plane tilts toward the defect, absorbing roughly 30–35% of the true lift into the datum itself. The reported coplanarity drops from `0.070 mm` to `0.046 mm` — a false pass against a `0.05 mm` limit, on a part that will open joints on the line.

Chebyshev minimum-zone fitting is the mathematically correct form-error metric and matches the tangent plane result on pure twist, but it splits the zone symmetrically about the mid-plane. That is fine for progressive-die camber trending, where you want peak-to-valley bow independent of which way the part cups. It is the wrong number for assembly, because the board is a one-sided hard stop, not a mid-plane.

<figure class="gdt-plate">
  <img src="/charts/gdt-three-point-support-probe-macro.webp" alt="Minimalist studio close-up of a CMM ruby touch probe measuring a thin stamped frame resting on three datum points" width="1280" height="720" loading="lazy" decoding="async" />
  <figcaption>Three-point unweighted support datum isolating true corner coplanarity lift without artificial mechanical clamping.</figcaption>
</figure>

## How Can Teams Avoid False-Pass Errors Across Optical vs. Touch CMM Probes?

### Why Heavy Tactile Stylus Triggers Deflect Thin Stamping Feet

Probing unsupported `0.15 mm` copper-alloy tabs downward with mechanical touch-trigger styli pushes flexible rails `0.02–0.04 mm` downward before switch actuation registers contact. A `2 mN` trigger force on a `12 mm` cantilevered leg with a `0.15 × 0.8 mm` section deflects the tip by roughly `0.03 mm` — the same magnitude as the tolerance you are trying to verify. The probe reports the deflected position, the part springs back, and the next point is measured against a datum that no longer exists. Use non-contact `2.5D` laser triangulation or telecentric optical focus height gauges cleanly calibrated over granite surface plates, and confirm repeatability on a known wedge artifact before releasing the program.

### Gaging Protocol: Point Density, Seating Bands, and Rejection Thresholds

Point count drives whether you catch saddle bow. A four-corner check on a `35 mm` frame wall misses the mid-span hump entirely; sample every corner heel plus mid-wall segments at `2.0–3.0 mm` intervals, giving a minimum of 16 to 24 points per frame, all located cleanly inside the solder-foot flat seating bands rather than on the coined radius. Keep the seating band definition explicit: the last `0.8 mm` of each leg before the bend radius, where the foot actually contacts paste.

Set rejection thresholds against the paste brick, not the drawing alone. With a `0.12 mm` stencil and `0.15 mm` pad width, a `0.05 mm` coplanarity limit leaves `0.07 mm` of paste column for wetting — workable. Push coplanarity to `0.08 mm` and the remaining `0.04 mm` column collapses under frame weight before the oven reaches liquidus, producing head-in-pillow or full opens that pass visual inspection and fail in the field. Reject at `0.05 mm` on the tangent plane, and reject any part where the tangent-plane and least-squares numbers diverge by more than `0.015 mm` — that divergence is itself a signature of isolated corner twist.

Correlate coplanarity margins interactively in our <a href="/calculator/">GD&T stack-up & Cpk calculator</a> alongside <a href="/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/">3-2-1 datum alignment rules</a> and <a href="https://www.electronics.org/TOC/IPC-A-610G.pdf" rel="noopener noreferrer">IPC assembly standoff checks</a>.

## Specifying Unambiguous Coplanarity Callouts on Print

1. **Call out Free-State Unrestrained Measurement explicitly (`ISO 10579` / `ASME Y14.5`):** Prohibit magnet fixtures, glass plates pressing downward, or vacuum hold-downs during coplanarity checks. A `0.5 N` hold-down force flattens a `0.15 mm` frame by `0.03 mm` and erases the defect you paid to find.
2. **Mandate Tangent Plane evaluation instead of Regression Best-Fit:** Ensure incoming vendor inspection macros align strictly with SMT air-gap seating distance. Write the algorithm into the inspection plan; "coplanarity per drawing" alone lets the supplier pick the flattering fit.
3. **Inspect all corner heels plus 2.5 mm perimeter intervals:** Four-point checks miss saddle bow curving along long `35+ mm` frame walls. Require the point map in the PPAP submission so you can audit density.
4. **Verify general profile tolerance defaults cleanly:** Cross-check perimeter cut dimensions against <a href="https://www.iso.org/standard/7748.html" rel="noopener noreferrer">ISO 2768 limits</a> rather than relying on ambiguous default title-block text, and confirm the stamping supplier's trim-die wear allowance sits inside those limits before the first production run.
