---
title: "In-Process SPC X-Bar/R Control Charts for Carbide Punch Wear in High-Speed Presses"
seoTitle: "SPC X-Bar/R Charts for Carbide Punch Wear in Stamping"
description: "Track 100k-stroke progressive punch wear with X-bar/R subgroups every 2,500 strokes, separate carbide drift from coil HV shifts, and apply Nelson rules before."
pubDate: 2026-12-28T13:36:00Z
updatedDate: 2026-12-28T13:36:00Z
authorId: "tooling-process-desk"
category: "PPAP & Compliance"
standardRef: "NIST e-Handbook / ASME Y14.5"
customPath: "/process-capability-cpk-stamping-critical-features/"
takeaway: "A 100k-stroke run on C7521 strip shows tungsten carbide insert subgroup means drifting from -1.5 µm to -23.1 µm while D2 tool steel reaches -49.5 µm, crossing the -28 µm lower control action limit near 60k hits. Sampling n=5 every 2,500 strokes and applying Nelson run rules separates linear abrasive edge wear from raw coil HV lot shifts before scrap is produced."
chartImage: "/charts/process-capability-cpk-stamping-critical-features.webp"
ogImage: "/charts/process-capability-cpk-stamping-critical-features-og.jpg"
chartAlt: "Line chart of subgroup mean flange slot width deviation in micrometers versus cumulative press strokes from 5k to 100k. Tungsten carbide insert means drift from -1.5 to -23.1 micrometers; D2 tool steel means drift from -2.0 to -49.5 micrometers, crossing the -28 micrometer lower control action limit near 60k strokes."
figcaption: "In-process subgroup X-bar trajectory (n=5 every 2,500 strokes) tracking abrasive edge-rounding drift on C7521 strip, triggering scheduled D2 punch regrind before crossing the -28 um LCL."
related:
  - "asme-y14-5-true-position-mmc-progressive-stamping-brackets"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "How often should subgroups be sampled on a high-speed progressive press?"
    a: "Sample n=5 consecutive parts every 2,500 strokes. At 400 strokes per minute that is one subgroup every 6.25 minutes, giving 40 subgroups across a 100k-stroke run and enough resolution to detect a 0.35 µm per 1,000-stroke wear slope before the -28 µm action limit."
  - q: "What separates carbide punch wear from coil lot hardness shifts?"
    a: "Plot the subgroup range R alongside X-bar. A coil HV shift moves X-bar and R together within one subgroup transition; progressive edge wear moves X-bar monotonically while R stays flat near 4 to 6 µm. A 20 HV coil shift on C7521 typically moves slot width by 3 to 5 µm, not the 8 to 12 µm per 15k strokes seen in wear drift."
  - q: "When should a D2 punch be pulled for regrind?"
    a: "Pull the punch when the X-bar trend projects across -28 µm within the next 10k strokes, or when two consecutive subgroups fall below -24 µm. In the plotted run the D2 series reaches -26.8 µm at 60k strokes and -34.2 µm at 75k, so regrind is scheduled at 60k to 65k strokes."
citations:
  - code: "NIST/SEMATECH e-Handbook 6.3.2"
    title: "Engineering Statistics Handbook: Control Charts"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm"
  - code: "NIST/SEMATECH e-Handbook 6.3.2.3"
    title: "Engineering Statistics Handbook: Process Capability Cpk/Ppk"
    publisher: "NIST"
    url: "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc323.htm"
  - code: "ASME Y14.5"
    title: "Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "NIST SP 960-9"
    title: "Coordinate Measuring Metrology"
    publisher: "NIST"
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf"
---

## Why 100k-Stroke Drift Needs Its Own Control Chart

A progressive die that passes a 300-piece PPAP run at Cpk 1.67 can still produce scrap at 60,000 strokes. The reason is not the initial capability calculation; it is the slope of carbide edge wear against cumulative hits. On a high-speed press running C7521 nickel-silver strip at 400 strokes per minute, a tungsten carbide insert punch loses roughly 0.2 to 0.35 µm of effective cutting edge per 1,000 strokes through abrasive corner rounding. Over 100,000 hits that is 20 to 35 µm of slot width drift, which is enough to consume a ±25 µm feature tolerance before any coil lot change is blamed.

The control strategy is an in-process X-bar/R chart built on subgroups of n=5 consecutive parts pulled every 2,500 strokes. That cadence gives 40 subgroups across a 100k-stroke run and one subgroup every 6.25 minutes at 400 spm. The chart is not a PPAP submission artifact; it is a tool-life trigger. The [NIST control chart framework](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm) supplies the X-bar/R constants and the run-rule logic, while the [ASME Y14.5 dimensioning standard](https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing) fixes the feature tolerance band that the control limits must sit inside.

## Subgroup Math and Control Limit Construction

For each subgroup of five consecutive parts, measure the critical flange slot width on a CMM or vision system and record the deviation from nominal in micrometers. Compute the subgroup mean and range:

- X-bar_i = (x1 + x2 + x3 + x4 + x5) / 5
- R_i = max(x) - min(x)

After 20 subgroups (50,000 strokes) establish the grand mean X-double-bar and average range R-bar. For n=5, the standard constants are A2 = 0.577, D3 = 0, and D4 = 2.114. The X-bar control limits are:

- UCL_X = X-double-bar + A2 * R-bar
- LCL_X = X-double-bar - A2 * R-bar
- UCL_R = D4 * R-bar
- LCL_R = D3 * R-bar = 0

On the C7521 slot width study, R-bar settles at 5.2 µm, so A2 * R-bar = 3.0 µm. With X-double-bar at -8.0 µm after the first 20 subgroups, the 3-sigma X-bar limits land at -5.0 µm and -11.0 µm. Those are statistical limits, not the drawing tolerance. The drawing tolerance is ±25 µm, and the tool-life action limit is set at -28 µm, outside the statistical band but inside the point where the feature would fail. That distinction matters: the X-bar chart detects wear slope, while the -28 µm line is the regrind trigger.

## Reading the 100k-Stroke Wear Trajectory

The plotted run compares a tungsten carbide insert punch against a D2 tool steel punch on the same C7521 strip and press. Subgroup means are recorded at 5k, 15k, 30k, 45k, 60k, 75k, 90k, and 100k strokes.

| Cumulative Strokes (k) | Carbide X-bar (µm) | D2 X-bar (µm) | Carbide Delta vs Prior (µm) | D2 Delta vs Prior (µm) |
|---:|---:|---:|---:|---:|
| 5 | -1.5 | -2.0 | — | — |
| 15 | -3.2 | -6.5 | -1.7 | -4.5 |
| 30 | -5.8 | -13.1 | -2.6 | -6.6 |
| 45 | -8.4 | -19.6 | -2.6 | -6.5 |
| 60 | -11.9 | -26.8 | -3.5 | -7.2 |
| 75 | -15.2 | -34.2 | -3.3 | -7.4 |
| 90 | -19.8 | -42.0 | -4.6 | -7.8 |
| 100 | -23.1 | -49.5 | -3.3 | -7.5 |

The carbide series moves from -1.5 µm to -23.1 µm over 95k strokes, an average slope of -0.23 µm per 1,000 strokes. The D2 series moves from -2.0 µm to -49.5 µm over the same span, an average slope of -0.50 µm per 1,000 strokes. The D2 punch crosses the -28 µm lower control action limit between 60k and 75k strokes; the carbide insert is still 4.9 µm above the limit at 100k strokes. That is the tool-life difference between carbide and D2 on abrasive nickel-silver, and it is visible only because the chart tracks cumulative strokes rather than batch-to-batch averages.

<figure class="eng-svg-box">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" role="img" aria-label="X-bar control chart showing carbide and D2 punch wear drift across 100k strokes with a -28 micrometer lower control action limit">
  <rect x="0" y="0" width="820" height="320" fill="#ffffff"/>
  <line x1="80" y1="40" x2="80" y2="270" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="80" y1="270" x2="780" y2="270" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="80" y1="230" x2="780" y2="230" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="80" y1="190" x2="780" y2="190" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="80" y1="150" x2="780" y2="150" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="80" y1="110" x2="780" y2="110" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="80" y1="70" x2="780" y2="70" stroke="#cbd5e1" stroke-width="1"/>
  <line x1="80" y1="250" x2="780" y2="250" stroke="#dc2626" stroke-width="2" stroke-dasharray="8 5"/>
  <text x="86" y="244" font-family="Arial, sans-serif" font-size="11" fill="#dc2626">3-Sigma X-Bar Lower Control Action Limit (-28 um)</text>
  <text x="40" y="274" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">-50</text>
  <text x="40" y="234" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">-40</text>
  <text x="40" y="194" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">-30</text>
  <text x="40" y="154" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">-20</text>
  <text x="40" y="114" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">-10</text>
  <text x="40" y="74" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">0</text>
  <text x="360" y="300" font-family="Arial, sans-serif" font-size="12" fill="#0f172a">Cumulative Press Strokes (Thousands)</text>
  <text x="18" y="160" font-family="Arial, sans-serif" font-size="12" fill="#0f172a" transform="rotate(-90 18 160)">Subgroup Mean Flange Slot Width Deviation (um)</text>
  <polyline points="110,76 190,83 310,93 430,104 550,118 670,131 730,150 770,162" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <polyline points="110,78 190,96 310,122 430,148 550,177 670,207 730,238 770,268" fill="none" stroke="#d97706" stroke-width="2.5"/>
  <circle cx="110" cy="76" r="4" fill="#2563eb"/>
  <circle cx="190" cy="83" r="4" fill="#2563eb"/>
  <circle cx="310" cy="93" r="4" fill="#2563eb"/>
  <circle cx="430" cy="104" r="4" fill="#2563eb"/>
  <circle cx="550" cy="118" r="4" fill="#2563eb"/>
  <circle cx="670" cy="131" r="4" fill="#2563eb"/>
  <circle cx="730" cy="150" r="4" fill="#2563eb"/>
  <circle cx="770" cy="162" r="4" fill="#2563eb"/>
  <circle cx="110" cy="78" r="4" fill="#d97706"/>
  <circle cx="190" cy="96" r="4" fill="#d97706"/>
  <circle cx="310" cy="122" r="4" fill="#d97706"/>
  <circle cx="430" cy="148" r="4" fill="#d97706"/>
  <circle cx="550" cy="177" r="4" fill="#d97706"/>
  <circle cx="670" cy="207" r="4" fill="#d97706"/>
  <circle cx="730" cy="238" r="4" fill="#d97706"/>
  <circle cx="770" cy="268" r="4" fill="#d97706"/>
  <rect x="560" y="52" width="210" height="44" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="570" y1="64" x2="600" y2="64" stroke="#2563eb" stroke-width="2.5"/>
  <text x="606" y="68" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">Carbide Insert (n=5)</text>
  <line x1="570" y1="82" x2="600" y2="82" stroke="#d97706" stroke-width="2.5"/>
  <text x="606" y="86" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">D2 Tool Steel (n=5)</text>
  <text x="110" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">5</text>
  <text x="190" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">15</text>
  <text x="310" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">30</text>
  <text x="430" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">45</text>
  <text x="550" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">60</text>
  <text x="670" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">75</text>
  <text x="730" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">90</text>
  <text x="770" y="290" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">100</text>
</svg>
<figcaption>In-process subgroup X-bar trajectory (n=5 every 2,500 strokes) tracking abrasive edge-rounding drift on C7521 strip, triggering scheduled D2 punch regrind before crossing the -28 um LCL.</figcaption>
</figure>

## Separating Punch Drift from Coil Lot Hardness Shifts

The most common false alarm on a progressive stamping SPC chart is a coil change. C7521 strip arrives in coils with hardness varying from 180 HV to 210 HV. A 20 HV shift changes the blanking force and the elastic recovery at the shear zone, moving slot width by 3 to 5 µm within one subgroup transition. That looks like a step change on X-bar, but it is not wear.

Use the range chart to separate the two. Progressive edge wear produces a monotonic X-bar slope while R stays flat near 4 to 6 µm, because the punch corner radius grows uniformly across the cutting edge. A coil HV shift moves X-bar and R together at the coil splice, and the shift persists until the next coil. If X-bar steps by 4 µm and R jumps from 5 µm to 9 µm at the same subgroup, flag the coil lot and hold the parts for hardness verification before touching the punch. If X-bar drifts by 3 µm over three subgroups while R remains between 4 and 6 µm, the punch is wearing and the regrind clock is running.

Record coil lot ID, HV test result, and splice stroke count on the control chart header. That single field prevents most unnecessary punch pulls and most missed wear events.

## Nelson Run Rules for Stamping SPC

The standard 3-sigma limit catches only large shifts. Nelson rules catch the smaller sustained drifts that precede a limit violation. Apply these four rules to the X-bar chart:

1. One point beyond 3 sigma: stop and verify the measurement and the punch edge.
2. Eight consecutive points on one side of the centerline: sustained drift, schedule regrind within 10k strokes.
3. Six consecutive points steadily increasing or decreasing: wear slope confirmed, pull the punch at the next scheduled die change.
4. Two of three consecutive points beyond 2 sigma on the same side: warning, increase sampling to every 1,000 strokes.

On the plotted run, the carbide series triggers rule 3 by 45k strokes and rule 2 by 60k strokes. The D2 series triggers rule 4 at 45k strokes and rule 1 between 60k and 75k strokes. Those triggers are the reason the D2 punch is pulled at 60k to 65k strokes rather than waiting for a dimensional reject.

## Measurement System and CMM Discipline

The control chart is only as good as the measurement repeatability behind it. Slot width on a stamped flange is a 2D feature; measure it on a vision system or CMM with a 2 µm or better repeatability. The [NIST coordinate measuring metrology guide](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication960-9.pdf) covers probe qualification and thermal drift, both of which matter when the press room runs 4 °C warmer in summer. A 4 °C shift on a 25 mm aluminum fixture moves the datum by roughly 2.4 µm, which is half the subgroup range. Clamp the part in a fixture that matches the press room temperature and qualify the probe every shift.

For datum alignment on thin-wall stamped frames, use a 3-2-1 scheme and document it in the control plan; the [CMM 3-2-1 datum alignment method](/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/) is the reference for fixture design. If the feature is a true-position callout at MMC, the [ASME Y14.5 true position at MMC guide](/articles/asme-y14-5-true-position-mmc-progressive-stamping-brackets/) explains how the bonus tolerance interacts with wear drift.

## Regrind Trigger and Tool-Life Planning

Set the regrind trigger from the wear slope, not from a fixed stroke count. Fit a linear trend to the last six subgroup means and project the stroke count at which X-bar reaches -28 µm. If the projection is within 10k strokes, schedule the punch pull at the next planned die change. On the carbide series, the slope is -0.23 µm per 1,000 strokes and the 100k value is -23.1 µm, so the projected crossing is near 121k strokes. On the D2 series, the slope is -0.50 µm per 1,000 strokes and the 60k value is -26.8 µm, so the crossing is near 62k strokes.

That projection is the tool-life plan. It also feeds the [stack and Cpk tolerance calculator](/calculator/) when the die engineer needs to check whether a regrind allowance of 15 µm keeps the feature inside the drawing tolerance. The [NIST process capability reference](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc323.htm) gives the Cpk and Ppk formulas for the capability check that follows each regrind.

## Shop-Floor Implementation Checklist

- Pull n=5 consecutive parts every 2,500 strokes; record X-bar and R on the chart.
- Log coil lot ID, HV result, and splice stroke count at every coil change.
- Apply Nelson rules 1 through 4 to X-bar; apply rule 1 to R.
- Verify measurement repeatability at the start of each shift with a master slot.
- Schedule regrind when the trend projection crosses -28 µm within 10k strokes.
- Re-establish X-double-bar and R-bar after every regrind; do not carry old limits forward.

The chart is a tool-life instrument. Treat it that way and the press runs to the regrind trigger instead of to the scrap bin.
