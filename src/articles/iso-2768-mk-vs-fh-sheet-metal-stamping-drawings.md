---
title: "ISO 2768-1 & -2 (fH vs mK) Tolerance Tables for Thin Stamped Sheet Metal Drawings"
seoTitle: "ISO 2768 mK vs fH Sheet Metal Tolerance Tables"
description: "ISO 2768-1 linear/angular and ISO 2768-2 flatness/perpendicularity tables for thin stamped sheet metal, with fH vs mK tradeoffs and non-rigid caveats."
pubDate: 2027-01-18T13:23:48Z
updatedDate: 2027-01-18T13:23:48Z
authorId: "metrology-dfm-desk"
category: "Forming GD&T"
standardRef: "ISO 2768-1:1989 / ISO 2768-2:1989"
takeaway: "ISO 2768-mK permits ±0.20 mm on 6–30 mm features and 0.2 mm flatness on 30–120 mm spans, which exceeds the 0.10 mm coplanarity ceiling typical of SMT seating planes. ISO 2768-fH tightens linear limits to ±0.10 mm at 6–30 mm and flatness to 0.05 mm, but neither class controls thin-sheet springback or non-rigid free-state distortion without explicit GD&T."
chartImage: "/charts/iso-2768-mk-vs-fh-sheet-metal-stamping-drawings.webp"
ogImage: "/charts/iso-2768-mk-vs-fh-sheet-metal-stamping-drawings-og.jpg"
chartAlt: "Line chart of ISO 2768-1 linear general tolerances from 0.5 mm to 1,000 mm: class f rises from ±0.05 mm to ±0.30 mm, class m from ±0.10 mm to ±0.80 mm, and class c from ±0.20 mm to ±2.00 mm, with a 0.10 mm SMT coplanarity threshold line."
figcaption: "Linear tolerance envelope across ISO 2768-1 bands from 0.5 mm to 1,000 mm, illustrating why relying on default ISO 2768-mK (±0.20 mm at 6–30 mm) leaves solder seating coplanarity under-constrained without explicit GD&T."
related:
  - "asme-y14-5-true-position-mmc-progressive-stamping-brackets"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "What is the ISO 2768-m linear tolerance for a 6–30 mm stamped feature?"
    a: "±0.20 mm. Class f is ±0.10 mm and class c is ±0.50 mm over the same 6–30 mm band."
  - q: "Does ISO 2768-2 class K control flatness on a 100 mm thin sheet panel?"
    a: "Class K permits 0.2 mm flatness over 30–120 mm, which is twice the 0.10 mm SMT coplanarity ceiling. Specify a tighter flatness callout or class H (0.1 mm) for seating planes."
  - q: "Can ISO 2768-fH replace explicit GD&T on a non-rigid stamped bracket?"
    a: "No. ISO 2768-2 states that tolerances apply to rigid parts; thin sheet deflects under clamping and gravity, so datum-referenced profile or flatness callouts are required."
citations:
  - code: "ISO 2768-1:1989"
    title: "General tolerances — Part 1: Tolerances for linear and angular dimensions without individual tolerance indications"
    publisher: "ISO"
    url: "https://qualityforum.zeiss.com/migration/images/137_8bb2b6eeb6a9e6554d254c216a890c89.pdf"
  - code: "ASME Y14.5"
    title: "Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "DFM"
    title: "Avoiding Sheet Metal Forming Issues"
    publisher: "Proto Labs"
    url: "https://www.protolabs.com/resources/design-tips/avoiding-sheet-metal-dfm-issues/"
  - code: "GD-Prototyping"
    title: "GD-Prototyping Sheet Metal ISO 2768 Guide"
    publisher: "GD-Prototyping"
    url: "https://www.gd-prototyping.com/sheet-metal-tolerances-iso-2768/"
---

## ISO 2768-1 linear and angular limits: what the title block actually buys

A stamped drawing that cites ISO 2768-mK in the title block is not a precision drawing. It is a default envelope. ISO 2768-1 governs linear and angular dimensions without individual tolerance indications; ISO 2768-2 governs geometrical tolerances (flatness, straightness, perpendicularity, symmetry, circular run-out) without individual indications. The two-letter code combines one letter from each part: fH, mK, cL, and so on. For thin stamped sheet metal, the choice between fH and mK is a direct trade between die cost, inspection burden, and assembly fit.

The linear bands in ISO 2768-1 are fixed. For nominal dimensions from 0.5 mm to 3 mm, class f is ±0.05 mm, m is ±0.10 mm, and c is ±0.20 mm. From 3 mm to 6 mm, f is ±0.05 mm, m is ±0.10 mm, c is ±0.30 mm. From 6 mm to 30 mm, f is ±0.10 mm, m is ±0.20 mm, c is ±0.50 mm. From 30 mm to 120 mm, f is ±0.15 mm, m is ±0.30 mm, c is ±0.80 mm. From 120 mm to 400 mm, f is ±0.20 mm, m is ±0.50 mm, c is ±1.20 mm. From 400 mm to 1,000 mm, f is ±0.30 mm, m is ±0.80 mm, c is ±2.00 mm. These are the exact step bands plotted in the hero chart and reproduced in the table below.

| Nominal range (mm) | ISO 2768-f (± mm) | ISO 2768-m (± mm) | ISO 2768-c (± mm) |
|---|---:|---:|---:|
| 0.5 to 3 | 0.05 | 0.10 | 0.20 |
| >3 to 6 | 0.05 | 0.10 | 0.30 |
| >6 to 30 | 0.10 | 0.20 | 0.50 |
| >30 to 120 | 0.15 | 0.30 | 0.80 |
| >120 to 400 | 0.20 | 0.50 | 1.20 |
| >400 to 1,000 | 0.30 | 0.80 | 2.00 |

Angular dimensions follow a separate table. For shorter side lengths up to 10 mm, class f permits ±1°, m permits ±1°, and c permits ±1°30′. From 10 mm to 50 mm, f is ±0°30′, m is ±0°30′, c is ±1°. From 50 mm to 120 mm, f is ±0°20′, m is ±0°30′, c is ±0°30′. From 120 mm to 400 mm, f is ±0°10′, m is ±0°15′, c is ±0°15′. Above 400 mm, f is ±0°5′, m is ±0°10′, c is ±0°10′. On a progressive die, bend angle is rarely the limiting factor; springback and coining compensation dominate, as covered in [Progressive Die Springback & Coining Compensation](/articles/progressive-die-springback-compensation-coining-bend-angle-cpk/).

## ISO 2768-2 geometrical classes H, K, and L

ISO 2768-2 defines three geometrical classes: H (tight), K (medium), and L (loose). Flatness and straightness are banded by the longer side of the feature. For nominal lengths up to 10 mm, H is 0.02 mm, K is 0.05 mm, and L is 0.10 mm. From 10 mm to 30 mm, H is 0.05 mm, K is 0.10 mm, and L is 0.20 mm. From 30 mm to 100 mm, H is 0.10 mm, K is 0.20 mm, and L is 0.40 mm. From 100 mm to 300 mm, H is 0.20 mm, K is 0.40 mm, and L is 0.80 mm. From 300 mm to 1,000 mm, H is 0.30 mm, K is 0.60 mm, and L is 1.20 mm. From 1,000 mm to 3,000 mm, H is 0.40 mm, K is 0.80 mm, and L is 1.60 mm.

Perpendicularity is banded by the shorter side of the feature. Up to 100 mm, H is 0.20 mm, K is 0.40 mm, and L is 0.60 mm. From 100 mm to 300 mm, H is 0.30 mm, K is 0.60 mm, and L is 1.00 mm. From 300 mm to 1,000 mm, H is 0.40 mm, K is 0.80 mm, and L is 1.50 mm. Above 1,000 mm, H is 0.50 mm, K is 1.00 mm, and L is 2.00 mm. Symmetry uses the same bands as perpendicularity. Circular run-out is fixed at 0.10 mm for H, 0.20 mm for K, and 0.50 mm for L.

| Feature / span | Class H (mm) | Class K (mm) | Class L (mm) |
|---|---:|---:|---:|
| Flatness/straightness ≤10 mm | 0.02 | 0.05 | 0.10 |
| Flatness/straightness 10–30 mm | 0.05 | 0.10 | 0.20 |
| Flatness/straightness 30–100 mm | 0.10 | 0.20 | 0.40 |
| Flatness/straightness 100–300 mm | 0.20 | 0.40 | 0.80 |
| Perpendicularity ≤100 mm | 0.20 | 0.40 | 0.60 |
| Perpendicularity 100–300 mm | 0.30 | 0.60 | 1.00 |
| Circular run-out | 0.10 | 0.20 | 0.50 |

## fH vs mK on a stamped SMT shield frame

Take a 0.30 mm thick nickel-silver shield frame with a 24 mm × 24 mm seating footprint and a 12 mm tall wall. Under ISO 2768-mK, the 6–30 mm linear band gives ±0.20 mm on the footprint and wall height, and class K flatness gives 0.10 mm over the 10–30 mm band and 0.20 mm over the 30–100 mm band. The 0.10 mm flatness limit sits exactly at the typical SMT coplanarity ceiling, leaving zero margin for die wear, strip camber, or reflow warpage. Under ISO 2768-fH, the same 6–30 mm band tightens to ±0.10 mm and flatness to 0.05 mm, which restores 0.05 mm of margin. The cost is real: class f typically requires a second coining or sizing station, tighter strip thickness control, and more frequent first-article checks.

The decision gate is simple. If the seating plane must hold 0.10 mm coplanarity after reflow, mK is under-constrained. If the part is a non-seating bracket with 0.30 mm clearance to mating hardware, mK is adequate and fH adds cost without function. For mixed parts, put fH on the title block only when the entire drawing benefits; otherwise keep mK and add a local flatness callout on the seating plane. That local callout is cheaper than tightening every dimension on the sheet.

## The non-rigid thin sheet caveat

ISO 2768-2 applies to rigid parts. A 0.20 mm to 0.50 mm stamped panel is not rigid. It deflects under its own weight, under fixture clamping, and under CMM probe force. A flatness reading taken on a granite plate with three-point support can differ by 0.05 mm to 0.15 mm from a reading taken in a free state or on a vacuum fixture. This is why a drawing that cites ISO 2768-mK without a datum scheme is ambiguous for thin sheet.

The fix is to state the inspection state explicitly: free state, restrained state, or datum-referenced profile. For thin-wall frames, a 3-2-1 datum alignment with controlled clamp force is the practical baseline; see [CMM 3-2-1 Datum Alignment for Thin-Wall Stamped Shield Frames](/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/). Where the seating plane is functional, replace the general flatness with a profile-of-a-surface callout referenced to the primary datum, and specify the restraint condition. ASME Y14.5 provides the framework for datum references and material modifiers; ISO 2768 does not replace it. The [ASME Y14.5 Dimensioning & Tolerancing](https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing) standard is the reference for explicit GD&T, and [ASME Y14.5 True Position @ MMC Stamping](/articles/asme-y14-5-true-position-mmc-progressive-stamping-brackets/) covers the positional side.

## Shop-floor diagnostic gates

Use these gates before releasing a drawing with ISO 2768-fH or mK.

1. **Coplanarity gate.** Measure the seating plane in free state and in restrained state. If the free-state range exceeds 0.10 mm, mK is not enough. If the restrained-state range exceeds 0.10 mm, the die or the strip is the problem, not the tolerance class.
2. **Springback gate.** For 90° bends in 0.30 mm to 0.80 mm sheet, check bend angle after coining. If angle scatter exceeds ±0.5°, the angular general tolerance is not the limiting factor; the forming station is.
3. **Strip camber gate.** Check strip camber before the die. Camber above 1 mm per meter translates into flatness error that no tolerance class can fix.
4. **Inspection state gate.** If the drawing does not state free or restrained state, reject the first-article report and require a datum-referenced measurement.

For capability tracking, a Cpk target of 1.67 on the seating-plane flatness is the usual PPAP Level 3 expectation; see [PPAP Level 3 Cpk 1.67 Capability Targets](/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/). Run the numbers with the [Stack & Cpk Tolerance Calculator](/calculator/) before committing to fH.

## Practical selection rule

Use ISO 2768-mK as the default for non-seating brackets, covers, and internal stiffeners where 0.20 mm linear and 0.20 mm flatness over 30–100 mm are acceptable. Use ISO 2768-fH for seating planes, connector shells, and any feature that must hold 0.10 mm coplanarity, but pair it with an explicit datum-referenced flatness or profile callout and a stated inspection state. Never rely on the title block alone for a non-rigid thin sheet part. The general tolerance tables are a starting envelope, not a substitute for functional GD&T. For a broader shop reference on sheet metal tolerance practice, see the [GD-Prototyping Sheet Metal ISO 2768 Guide](https://www.gd-prototyping.com/sheet-metal-tolerances-iso-2768/) and [Proto Labs Avoiding Sheet Metal Forming Issues](https://www.protolabs.com/resources/design-tips/avoiding-sheet-metal-dfm-issues/). The ISO 2768-1 and -2 tables themselves are reproduced in the [Zeiss ISO 2768-1 & 2 General Tolerances PDF](https://qualityforum.zeiss.com/migration/images/137_8bb2b6eeb6a9e6554d254c216a890c89.pdf).

<figure class="eng-svg-box">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" role="img" aria-label="ISO 2768 fH vs mK tolerance comparison diagram for thin stamped sheet metal">
  <rect x="0" y="0" width="820" height="320" fill="#ffffff"/>
  <text x="410" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">ISO 2768 fH vs mK: Thin Stamped Sheet Metal Seating Plane</text>
  <line x1="60" y1="270" x2="760" y2="270" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="60" y1="60" x2="60" y2="270" stroke="#0f172a" stroke-width="1.5"/>
  <text x="410" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#0f172a">Nominal span (mm)</text>
  <text x="18" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#0f172a" transform="rotate(-90 18 165)">Permissible deviation (mm)</text>
  <line x1="60" y1="210" x2="760" y2="210" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="6 4"/>
  <text x="765" y="206" font-family="Arial, sans-serif" font-size="11" fill="#dc2626">0.10 mm SMT ceiling</text>
  <rect x="90" y="150" width="120" height="60" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="150" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d4ed8">fH: ±0.10</text>
  <rect x="230" y="120" width="120" height="90" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <text x="290" y="112" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#b45309">mK: ±0.20</text>
  <rect x="370" y="90" width="120" height="120" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="430" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#b91c1c">cL: ±0.50</text>
  <line x1="150" y1="210" x2="150" y2="150" stroke="#1d4ed8" stroke-width="1.5"/>
  <line x1="290" y1="210" x2="290" y2="120" stroke="#b45309" stroke-width="1.5"/>
  <line x1="430" y1="210" x2="430" y2="90" stroke="#b91c1c" stroke-width="1.5"/>
  <text x="150" y="285" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">6–30 mm</text>
  <text x="290" y="285" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">30–120 mm</text>
  <text x="430" y="285" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">120–400 mm</text>
  <path d="M 560 210 L 560 180" stroke="#0f172a" stroke-width="1.2" marker-end="url(#arr)"/>
  <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#0f172a"/></marker></defs>
  <text x="575" y="190" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">Non-rigid sheet:</text>
  <text x="575" y="206" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">state free vs restrained</text>
  <text x="575" y="222" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">and datum-reference</text>
  <text x="575" y="238" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">the seating plane.</text>
</svg>
<figcaption>Comparison of ISO 2768-fH, mK, and cL linear bands against the 0.10 mm SMT coplanarity ceiling, with the non-rigid thin-sheet inspection caveat.</figcaption>
</figure>

## Bottom line

ISO 2768-mK is a default, not a precision specification. On thin stamped sheet metal, the 6–30 mm band of ±0.20 mm and the 30–100 mm flatness of 0.20 mm exceed the 0.10 mm coplanarity ceiling that SMT seating planes require. ISO 2768-fH tightens those limits to ±0.10 mm and 0.05 mm, but it still does not control springback or free-state distortion. Pair the title block with explicit datum-referenced GD&T, state the inspection condition, and verify capability before releasing the drawing.
