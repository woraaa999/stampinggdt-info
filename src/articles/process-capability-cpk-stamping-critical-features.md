---
title: "Progressive Stamping Cpk Control & Punch Wear Drift Charts"
seoTitle: "Stamping Cpk & Punch Wear Control Charts | StampingGDT"
description: "Monitor progressive die punch wear drift, Cpk >= 1.67 sampling cadence, and X-bar/R trend triggers across stamped EMI shield runs."
pubDate: 2026-12-28T13:36:00Z
updatedDate: 2026-12-28T13:36:00Z
authorId: "quality-compliance-desk"
category: "Process Capability"
standardRef: "IATF 16949 / ISO 22514"
customPath: "/process-capability-cpk-stamping-critical-features/"
takeaway: "High-speed progressive stamping exhibits gradual linear tool wear drift rather than stationary white noise. Tracking X-bar/R charts across 5-piece samples per 25,000 hits catches punch edge rounding before key shield heights or slot clearances breach Cpk = 1.67 margins."
chartImage: "/charts/gdt-optical-cmm-wall-cpk-hero.webp"
ogImage: "/charts/gdt-optical-cmm-wall-cpk-hero-og.jpg"
chartAlt: "Minimalist studio metrology view of a stamped rectangular metal housing on an optical CMM stage beneath a vision lens"
figcaption: "Optical CMM stage capturing multi-feature SPC capability metrics across periodic stamping strip production lots."
related:
  - "ppap-level-3-dimensional-results-capability-cpk-1-67-target"
  - "progressive-die-springback-compensation-coining-bend-angle-cpk"
faqs:
  - q: "Why can a high short-term Ppk still drop below Cpk 1.33 mid-way through a 500k coil run?"
    a: "Sharp tungsten-carbide blanking corners wear steadily over hundreds of thousands of strokes, shifting process mean gradually upward while short-term within-subgroup variance stays tight."
  - q: "Which stamped EMI shield dimensions require continuous X-bar/R monitoring?"
    a: "Track perimeter seating plane coplanarity, critical RF outer cavity width, two-piece snap-lid interference rim width, and pilot registration pitch."
  - q: "When should production operators trigger preventative carbide punch resharpening?"
    a: "Schedule die maintenance at 70% consumed tolerance drift or when burr height hits 12–15% of material thickness—well before out-of-spec defects reach Tape & Reel pockets."
  - q: "Does swapping raw coil master spools reset statistical SPC subgroups cleanly?"
    a: "Always log a fresh 5-piece subgroup immediately after every coil splice or new master lot changeover because tensile HV shifts alter wiping springback instantly."
citations:
  - code: "ISO 22514-2"
    title: "Statistical methods in process management — Capability and performance"
    publisher: "ISO"
    url: "https://www.iso.org/standard/57885.html"
  - code: "ASME Y14.5"
    title: "Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "ISO 2768"
    title: "General tolerances"
    publisher: "ISO"
    url: "https://www.iso.org/standard/7748.html"
  - code: "ISO 1101"
    title: "Geometrical product specifications"
    publisher: "ISO"
    url: "https://www.iso.org/standard/66777.html"
---

Static capability numbers taken solely from 30 clean T1 samples mislead volume buyers once a progressive stamping die enters multi-month production. Blanking punches and wipe blocks abrade linearly over hundreds of thousands of coil strikes, so SPC control charts must detect steady dimensional drift weeks before hard tolerance walls break. Structuring periodic subgroup sampling per <a href="https://www.iso.org/standard/57885.html" rel="noopener noreferrer">ISO 22514 statistical process capability frameworks</a> protects automated SMT yields and keeps critical shielding features safely past `Cpk >= 1.67`.

## Progressive Tooling Wear Signatures & SPC Intervention Triggers

| Monitored Stamped Feature | Primary Mechanical Drift Driver | Recommended Subgroup Cadence | Alert Trend / Action Limit | Preventative Die Intervention |
| --- | --- | --- | --- | --- |
| Overall External Frame Width (12.00 ±0.10 mm) | Wipe block face abrasion / springback | 5 pcs / 25,000 strokes + coil swap | 7 consecutive points rising toward USL; mean shift > 0.020 mm | Adjust wipe shim / verify incoming HV |
| Snap Cover Rim Interference Fit (0.35 +0.05/−0.00 mm) | Emboss dimple nose flattening | 5 pcs / 20,000 strokes | Mean shift > 0.015 mm; range R > 0.030 mm | Polish or swap modular dimple insert |
| Ground Foot Coplanarity (≤ 0.05 mm) | Strip feed pitch slip / slug buildup | 5 pcs / 15,000 strokes (2.5D CMM) | Individual reading > 0.042 mm (84% of tolerance) | Clear die slug chutes, inspect coining block |
| Pierced Vent & Slot Diameters (Ø2.50 ±0.05 mm) | Blanking punch corner radius erosion | Pin/optical gauge / 50k hits | Hole shrinkage > 0.015 mm / burr spike > 12% of t | Surface-grind 0.15 mm off punch face |

The 0.042 mm coplanarity trigger is not arbitrary. On a 0.20 mm thick nickel-silver shield, a 0.042 mm foot lift produces a 12° effective tilt across a 0.20 mm gap—enough to open a 0.8 mm solder-paste stencil aperture bridge during reflow and create a non-wetting corner that passes AOI but fails ICT continuity. Burr height above 12–15% of material thickness (0.024–0.030 mm on 0.20 mm stock) is the earlier warning: burr flare grows roughly 3–4 µm per 10k hits once punch edge radius exceeds 15 µm, so optical burr tracking buys 40k–60k strokes of reaction time before hole diameter itself drifts out.

<figure class="gdt-plate">
  <img src="/charts/gdt-pin-gauge-punch-wear-macro.webp" alt="Row of mirror-polished steel go/no-go pin gauges aligned beside clean circular holes in a brushed sheet-metal strip" width="1280" height="720" loading="lazy" decoding="async" />
  <figcaption>Go/no-go hardened steel pin gauges tracking blanking punch edge erosion across consecutive 50k-hit press runs.</figcaption>
</figure>

## Why Does the X-Bar Chart Climb While the R Chart Stays Flat?

That split signature is the single most diagnostic pattern on a progressive press. When the Range chart holds steady inside its upper control limit—say R-bar = 0.018 mm with UCL_R = 0.038 mm—strip thickness variation and press shut-height repeatability are intact. A monotonically rising X-bar chart with flat R proves the drift is a tool geometry effect: punch-to-die clearance opening, wipe face wear, or dimple nose flattening. The process mean walks toward one tolerance wall while within-subgroup scatter stays tight, which is exactly why a high short-term Ppk measured at T1 can collapse below Cpk 1.33 mid-coil.

Work the numbers. Frame width 12.00 ±0.10 mm, σ_within = 0.012 mm. At T1, mean = 12.000 mm: Cpk = (0.10 − 0.00) / (3 × 0.012) = 2.78. After 400k hits, mean drifts to 12.062 mm with the same σ: Cpk = (0.10 − 0.062) / 0.036 = 1.06—below the 1.33 floor, with zero change in the R chart. At 0.008 mm drift per 25k strokes, the mean crosses the Cpk = 1.67 boundary (0.10 − 3 × 1.67 × 0.012 = 0.040 mm offset) at roughly 125k hits. That is the resharpening window, not the tolerance wall.

Western Electric trend rules catch this early: 7 consecutive subgroup means rising, or 2 of 3 consecutive points beyond 2σ from centerline. Apply both to X-bar only—applying them to R generates false alarms from coil-to-coil hardness noise.

Evaluate batch PPM defect forecasts with our interactive <a href="/calculator/">GD&T stack-up & Cpk calculator</a> and review baseline <a href="/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/">PPAP Level 3 dimensional validation protocols</a>.

## How Should a Coil Changeover SPC Rule Reset the Subgroup Clock?

Never let a coil splice hide inside an averaged daily batch dump. Incoming strip hardness shifts of 10–15 HV change 90° wipe springback by roughly 0.4–0.6° on a 0.20 mm leg—about 0.0014–0.0021 mm of leg position per degree—which lands directly in the X-bar mean. Log every master spool ID on the press-side SPC sheet, pull a fresh 5-piece subgroup immediately after each splice or lot changeover, and hold those five readings as a separate short-run subgroup before resuming the 25k-hit cadence. Inspect first-off geometry under <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME geometric inspection rules</a> and <a href="https://www.iso.org/standard/66777.html" rel="noopener noreferrer">ISO tolerances</a> before releasing full stroke rate.

The coil changeover SPC rule has a second job: it separates metallurgy noise from carbide die erosion. If the mean jumps at a splice and then stays flat, the cause is strip hardness. If the mean keeps climbing across three consecutive coils with no splice event, the cause is tool wear and the die maintenance clock is running.

## Four Rules for Reliable High-Speed Tooling Capability

1. **Bias initial punch centering against the wear direction.** Set hole punches near the upper tolerance bound (+0.01 mm on a ±0.05 mm feature) so erosion walks the mean back through nominal instead of straight into the lower wall.
2. **Pull SPC checks directly after un-repaired coil splices.** Startup variation buried in daily averages masks the hardness step that drives springback scatter.
3. **Track sheared burr growth optically alongside hole size.** Burr flare precedes dimensional failure by 40k–60k hits and is the cheapest leading indicator on the floor.
4. **Resharpen tungsten-carbide inserts on fixed hit counters.** Schedule at 70% consumed tolerance drift or 12–15% burr height—whichever comes first—to prevent microchipping cascades across thin sheet walls.
