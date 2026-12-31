---
title: "Datum Target Points & Restraint Rules for Non-Rigid EMI Shields"
seoTitle: "Datum Targets & Restraint Rules for Non-Rigid EMI Shields"
description: "Why restrained CMM clamps mask 0.048 mm twist in 0.20 mm EMI shields and how ASME Y14.5 free-state datum targets align metrology with unweighted SMT reflow."
pubDate: 2027-03-13T10:41:27Z
updatedDate: 2027-03-13T10:41:27Z
authorId: "metrology-dfm-desk"
category: "Datum Control"
standardRef: "ASME Y14.5-2018"
customPath: "/asme-y14-5-datum-target-points-flexible-thin-shield-cans/"
takeaway: "Clamping a flexible 0.20 mm stamped EMI shield with 1.8 N touch-probe fixture pressure flattens out 0.089 mm twisted strip legs to 0.041 mm, passing CMM incoming inspection while failing unweighted SMT paste slump on the line. Specify ASME Y14.5 free-state inspection for solder-foot coplanarity (<=0.05 mm) and reserve restrained datum targets solely for checking upper two-piece cover snap dimples."
chartImage: "/charts/asme-y14-5-datum-target-points-flexible-thin-shield-cans.webp"
ogImage: "/charts/asme-y14-5-datum-target-points-flexible-thin-shield-cans-og.jpg"
chartAlt: "Grouped bar chart comparing free-state 2.5D optical CMM corner lift versus restrained 1.8 N touch-probe fixture readings on 0.20 mm shields"
figcaption: "Comparison of unweighted 2.5D optical CMM free-state coplanarity readings against restrained touch-probe fixture measurements across four 0.20 mm stamped lot conditions."
related:
  - "coplanarity-datum-selection-stamped-frames"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "Why does ASME Y14.5 treat stamped 0.20 mm EMI shields as non-rigid parts?"
    a: "Under ASME Y14.5-2018, any part that deforms significantly under gravity or light inspection fixturing qualifies as non-rigid. A 28 x 24 mm 0.20 mm shield leg twists more than 0.04 mm under under 2 N of hold-down force, requiring explicit free-state vs restrained callouts."
  - q: "Should solder-foot coplanarity ever be inspected with magnetic or vacuum hold-down?"
    a: "Never. During SMT reflow, a stamped shield rests purely under its own 0.5-1.8 gram mass on wet SAC305 paste. Inspecting solder-foot flatness with fixture clamps hides bow that immediately opens corner solder joints."
  - q: "When is a restrained datum callout actually appropriate on a shield blueprint?"
    a: "Use restrained datum targets solely to verify snap-fit dimple width, overall frame outer envelope, or post-reflow hole alignment once the perimeter flange sits flush on a simulated PCB surface."
  - q: "What minimum three-point datum target spacing works best on rectangular shield feet?"
    a: "Place three free-state primary datum points A1, A2, and A3 at the three widest corner solder lands enclosing maximum triangle area so localized foot burrs near the fourth corner do not tilt the reference plane."
citations:
  - code: "ASME Y14.5-2018"
    title: "ASME Y14.5 Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "NIST SP 960-9"
    title: "NIST Special Publication 960-9 — Coordinate Measuring Metrology"
    publisher: "NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf"
  - code: "IPC-A-610G"
    title: "IPC-A-610G — Acceptability of Electronic Assemblies"
    publisher: "IPC"
    url: "https://www.electronics.org/TOC/IPC-A-610G.pdf"
---

## Why Clamped CMM Fixtures Pass Warped Shields That Fail Reflow

Quality engineers frequently encounter an infuriating inspection mismatch on thin-wall EMI shield frames (`0.15-0.25 mm` gauge). Incoming supplier dimensional reports produced on a tactile Coordinate Measuring Machine (CMM) certify `100%` pass at `0.031-0.041 mm` foot flatness, comfortably within a `<= 0.05 mm` drawing callout. Yet when those exact frames are placed by vacuum nozzle onto `120 um` wet solder paste on the SMT line, corner solder opens jump past `3.8%` under <a href="https://www.electronics.org/TOC/IPC-A-610G.pdf" rel="noopener noreferrer">IPC-A-610G workmanship inspection</a>.

Putting the rejected frames onto an unweighted optical flat immediately exposes the measurement discrepancy: true unweighted corner lift measures `0.058 to 0.089 mm`. The tactile CMM technician held the lightweight 1.2-gram frame down onto a magnetic or spring-finger fixture using `1.8 N` of clamp force so the ruby touch-probe (`0.08 N` trigger force) would not slide the part across the granite plate during perimeter wall hits! That tiny `1.8 N` restraint flattened out `0.048 mm` of genuine elastic strip twist, masking an out-of-spec progressive die run until assembly yield collapsed.

Solving this disconnect requires explicitly separating **free-state** inspection (`ASME Y14.5-2018` encircled `F` modifier or explicit unweighted optical notes) for bottom solder feet from **restrained-state** datum targets used strictly to measure upper frame sidewalls and snap-cover dimple positions.

## Free-State Unweighted Coplanarity vs. Restrained Structural Envelope

Under <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME Y14.5-2018 non-rigid part rules</a>, engineering drawings must specify whenever a part is evaluated free of external force versus pulled down onto specified datum targets under controlled clamping loads. Unless a note explicitly limits restraint, different metrology labs interpret fixture holding differently—producing artificial disputes between stamper and EMS receiver.

For a five-sided or two-piece stamped frame weighing roughly `1.1 grams` (`0.011 N`), structural bending stiffness around its diagonal diagonal torsion axis is tiny. Calculate approximate corner deflection under a modest `1.5 N` hold-down clip applied at mid-flange for a `28 x 24 mm` open `0.20 mm C7521` frame (`E = 130 GPa`, flange width `b = 1.4 mm`):

`I_rail = (b * t^3) / 12 = (1.4 * 0.20^3) / 12 = 0.000933 mm^4`

Because a `1.5 N` clamp force equals more than `135x` the weight of the entire shield part, even an uncalibrated `0.5 N` thumb-clip over a corner tab compresses `0.040-0.055 mm` of spring twist flush against the reference block! On the PCB solder paste screen, surface tension of molten SAC305 holds near-zero vertical pull-down stiffness until solidus cooling begins—meaning the PCB sees *pure free-state geometry*; align fixture rules with <a href="/coplanarity-datum-selection-stamped-frames/">datum selection for stamped frames</a> and <a href="/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/">3-2-1 thin-wall CMM alignment</a>.

<div class="gdt-grid-scroll"><table><thead><tr><th>Feature Group on Stamped Shield</th><th>ASME Y14.5 State</th><th>Permitted Fixture Load</th><th>Primary Datum Method</th><th>Typical Target Tolerance</th></tr></thead><tbody><tr><td>Bottom Perimeter Solder Feet</td><td>Free-State (Unweighted)</td><td>Gravity only (&lt; 0.02 N total)</td><td>Unweighted optical 3-point tangent plane</td><td>Coplanarity &le; 0.05 mm (&le; 0.03 mm auto)</td></tr><tr><td>Frame Outer Wall Profile (X/Y Fit)</td><td>Restrained (Simulated Reflow)</td><td>1.0 - 2.0 N evenly over Datums A1-A3</td><td>Datum targets A1-A4 + 2-pin B/C alignment</td><td>Profile &plusmn; 0.10 mm (ISO 2768-f base)</td></tr><tr><td>Two-Piece Snap Dimple Spacing</td><td>Restrained (Simulated Reflow)</td><td>1.0 - 2.0 N over Datums A1-A4</td><td>Laser line / optical edge from Datums B &amp; C</td><td>True position &plusmn; 0.08 mm</td></tr><tr><td>Pick-Up Roof Center Flatness</td><td>Restrained or Free</td><td>Light stop &le; 0.15 N</td><td>3-point perimeter seat + Z height scan</td><td>Flatness &le; 0.08 mm inside &Oslash;4.5 mm pad</td></tr></tbody></table></div>

## Designing Datum Targets A1-A3 and Optional Restraint Notes Correctly

Never place datum target zones casually across the center of long open walls or directly on sharp blanked corners where sheared edge burrs (`<= 0.02 mm`) skew optical Z-planes. Follow these four blueprint conventions vetted against <a href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf" rel="noopener noreferrer">NIST coordinate metrology guidance</a>:

1. **Assign Free-State Modifier to Solder-Foot Coplanarity:** Write `Coplanarity <= 0.05 mm [F] (Free State, Unweighted Optical Datum)` directly beside the bottom seating plane profile callout. Clarify that gravity-only seating onto an optically flat glass stage is mandatory and mechanical clamping, magnets, or adhesive tape are forbidden during the coplanarity sweep.
2. **Use Four Restrained Corner Targets (`A1-A4`) Only for Upper Wall Features:** Once the frame is clamped down by `1.5 N +/- 0.3 N` total force distributed across four `1.2 mm` diameter flat target pads centered over the widest corner mounting shoulders (`A1, A2, A3, A4`), measure upper wall height, lid snap-lock pitch, and side window openings. This accurately mirrors how the soldered frame sits mechanically locked onto cured FR4 pads after peak reflow!
3. **Establish Secondary `B` & Tertiary `C` From Coined Datums, Not Cut Burrs:** Use two circular stamped pilot notches or internal opposite wall centroids for Datum `B` (axis vector) and one corner notch for Datum `C` (origin lock), staying at least `0.8 mm` clear of sheared breakaway carrier tabs where slight die edge pull-out occurs.

<figure class="eng-svg-box"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 280" role="img" aria-label="Blueprint datum target layout showing unweighted optical plane for coplanarity versus four corner restrained targets A1-A4"><rect x="0" y="0" width="820" height="280" fill="#ffffff"/><text x="24" y="28" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">Datum Target Segregation: Free-State Coplanarity vs. Restrained Upper Profile</text><rect x="65" y="70" width="300" height="160" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="215" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">FREE-STATE (Unweighted Glass Stage)</text><rect x="105" y="122" width="220" height="14" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/><path d="M 105 136 Q 215 162 325 136" fill="none" stroke="#dc2626" stroke-width="2.5"/><text x="215" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#dc2626">True Corner Warp Preserved (0.089 mm Caught)</text><line x1="95" y1="202" x2="335" y2="202" stroke="#0f766e" stroke-width="2"/><text x="215" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0f766e">3-Point Unclamped Optical Tangent Plane</text><rect x="440" y="70" width="315" height="160" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="598" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#7c2d12">RESTRAINED (1.5 N @ Targets A1-A4)</text><rect x="485" y="142" width="225" height="44" fill="none" stroke="#0f172a" stroke-width="2.5"/><circle cx="485" cy="142" r="6" fill="#7c2d12"/><circle cx="710" cy="142" r="6" fill="#7c2d12"/><circle cx="485" cy="186" r="6" fill="#7c2d12"/><circle cx="710" cy="186" r="6" fill="#7c2d12"/><text x="598" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">Measure Wall &amp; Snap Dimple Position Here</text><text x="598" y="216" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Targets A1-A4 Simulating Reflowed FR4 Pads</text></svg><figcaption>Keep solder-foot coplanarity strictly on unweighted optical stages (left), reserving restrained 1.5 N datum targets A1-A4 strictly for upper wall and snap-dimple geometry (right).</figcaption></figure>

## Worked Audit Case: Debugging 0.089 mm Twisted Frame Escapes

Examine four lot conditions measured in the chart above on `28 x 24 x 3.0 mm` `0.20 mm` C7521 frames:

1. **Nominal Coined Strip:** Free-state `0.028 mm` vs. restrained `0.022 mm` (both cleanly pass `<= 0.05 mm`). Coining heel stress kept twist negligible.
2. **Light Edge Camber:** Slit-coil camber `1.9 mm / 2 m` pulls one leg rail upward cleanly to `0.058 mm` unweighted, yet the `1.8 N` touch-probe fixture pulls it back down to `0.031 mm`! Unweighted optical CMM catches the failing lot immediately; tactile CMM passes it straight into production.
3. **Twisted Carrier Strip:** Stripping punch drag twists opposite corners `0.089 mm` apart. Even a light hold-down flattens `54%` of that twist down to `0.041 mm`, creating severe intermittent open-foot defects on boards whose paste margin sits near `0.065 mm`.

Enforce this simple shop-floor rule during incoming QA audit: run five random pieces per reel face-down on an automated telecentric optical flat (`Z-focus` or structured laser triangulation) using *zero* clamping pressure before running any tactile CMM wall profile check. Whenever free-state delta exceeds `0.050 mm`, quarantine the reel for coil twist or stamping heel springback adjustment instead of letting fixture clamping mask solderability risk.

## Resolving Disputes Between Stamping Houses and EMS Receivers

When a stamping supplier insists parts pass CMM inspection at `0.035 mm` while the contract manufacturer measures `0.068 mm` corner lift before placement, three concrete calibration mismatches almost always explain the gap:

1. **Plane-Fitting Algorithm Difference (Least Squares vs. 3-Point Tangent):** Many general CMM macros default to Least-Squares Best-Fit Gaussian planes (`L2` norm), which split positive and negative Z deviations symmetrically around an imaginary tilted plane—halving the apparent maximum foot-to-board gap! By contrast, a printed circuit board solder mask represents a hard rigid physical boundary underneath the shield feet; the physical seating plane touches only the lowest three convex-hull perimeter feet (`min-max tangential plane`). Always lock CMM software to outer three-point tangential seating (`L1` min-zone outer tangent) so supplier and EMS software compute identical Z gaps.
2. **Fixture Hold-Down Vacuum or Side-Nest Pinch:** Even a tiny edge-clamp spring used to index a part horizontally into an optical fixture adds side load if its contact tip sits too tight (`< 0.10 mm` clearance). Drop parts freely onto flat glass without side compression pins.
3. **Thermal Relaxation Between T1 Off-Die and Tape-and-Reel Arrival:** Stamped `C7521` or `SUS301` bends sometimes relax outward slightly over 72 hours after coining or shift inside tight embossed pocket shoulders during transport; always run free-state CMM validation directly on parts extracted gently from the final EIA-481 pocket rather than warm press-side blanks.

## Worked Fixture Audit: Checking Gravity Distortion vs. Stamped Twist

Before locking any free-state coplanarity blueprint note on oversized `55 x 55 mm` multi-compartment `0.15 mm` aluminum or copper-nickel frames, verify that self-weight sagging over spans exceeding `45 mm` does not confuse gravity bow with true permanent die twist. Measure corner lift first with the shield legs resting downward (`upright SMT orientation`), then flip the part roof-down and inspect perimeter wall straightness over an optical flat. Because a `1.4-gram` stamped shield exerts less than `0.005 mm` gravitational deflection across `55 mm` when stiffened by vertical side walls, nearly 100% of measured corner lift stems cleanly from stamped springback or carrier cutoff twist rather than elastic gravity droop—confirming unweighted optical stage measurement remains the right production gate.
