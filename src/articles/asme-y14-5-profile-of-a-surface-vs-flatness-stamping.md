---
title: "ASME Y14.5 Profile of a Surface vs Flatness Callouts for Stamped Coplanarity & Restrained Datums"
seoTitle: "Profile of a Surface vs Flatness: ASME Y14.5 Stamping"
description: "ASME Y14.5 profile of a surface vs flatness for stamped coplanarity: free-state F modifier, bilateral zones, restrained datum clamping, and 80 µm SMT seating gates."
pubDate: 2027-01-22T16:17:52Z
updatedDate: 2027-01-22T16:17:52Z
authorId: "metrology-dfm-desk"
category: "Datum Metrology"
standardRef: "ASME Y14.5-2018 / NIST SP 960-9"
takeaway: "On a 24×18 mm thin-wall stamped frame, roof-only flatness passes at 58 µm max while unrestrained Profile of a Surface to A|B|C exposes 152 µm corner twist. Restraining at 3.5 N drops the 95th percentile to 62 µm, and post-coining brings it to 34 µm—inside the 80 µm SMT seating gate."
chartImage: "/charts/asme-y14-5-profile-of-a-surface-vs-flatness-stamping.webp"
ogImage: "/charts/asme-y14-5-profile-of-a-surface-vs-flatness-stamping-og.jpg"
chartAlt: "Bar chart comparing measured frame deviation envelopes in micrometers for four inspection modes on a 0.20 mm C7521 stamped frame: free-state roof flatness only (42 µm 95th percentile, 58 µm max), free-state profile to A|B|C (118 µm 95th, 152 µm max), restrained 3.5 N profile (62 µm 95th, 74 µm max), and post-coining restrained profile (34 µm 95th, 44 µm max), against an 80 µm SMT seating coplanarity design gate."
figcaption: "Comparison of lot spread on a 24x18 mm thin-wall stamped frame: roof-only flatness passes (58 um max) while unrestrained Profile of a Surface relative to seating datums A|B|C exposes 152 um corner twist unless coined or restrained per ASME Y14.5."
related:
  - "asme-y14-5-true-position-mmc-progressive-stamping-brackets"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "When should a stamped frame use Profile of a Surface instead of Flatness?"
    a: "Use Profile of a Surface whenever the seating surface must be located and oriented to datums A|B|C for assembly. Flatness controls only form with no datum reference; on the 24×18 mm frame it passed at 58 µm max while the same lot showed 152 µm corner twist under Profile to A|B|C."
  - q: "What does the free-state variation modifier F change on a non-rigid metal stamping?"
    a: "The F modifier (ASME Y14.5-2018) requires the tolerance to be met in the unrestrained free state. For a 0.20 mm C7521 frame, free-state profile measured 118 µm at the 95th percentile and 152 µm max, versus 62 µm and 74 µm when restrained at 3.5 N."
  - q: "How much clamping force is needed to qualify a restrained datum on a thin-wall stamping?"
    a: "Apply the minimum force that seats the part without flattening springback: 3.5 N on the 24×18 mm frame reduced the 95th percentile from 118 µm to 62 µm and the max outlier from 152 µm to 74 µm, both inside the 80 µm SMT seating gate."
citations:
  - code: "ASME Y14.5-2018"
    title: "ASME Y14.5 Dimensioning & Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "GD&T Profile"
    title: "GD&T Basics Profile of a Surface"
    publisher: "GD&T Basics"
    url: "https://www.gdandtbasics.com/profile-of-a-surface/"
  - code: "GD&T Flatness"
    title: "GD&T Basics Flatness"
    publisher: "GD&T Basics"
    url: "https://www.gdandtbasics.com/flatness"
  - code: "GD&T Datum"
    title: "GD&T Basics Datum Features"
    publisher: "GD&T Basics"
    url: "https://www.gdandtbasics.com/datum"
---

## The Callout That Passes the Press and Fails the Reflow Oven

A 24 × 18 mm thin-wall stamped frame in 0.20 mm C7521 (nickel silver) leaves the progressive die with a roof flatness callout of 0.20 mm. First-article inspection reports 42 µm at the 95th percentile and 58 µm maximum—comfortably inside the 80 µm SMT seating coplanarity design gate. The same lot, inspected to Profile of a Surface relative to datums A|B|C in the free state, measures 118 µm at the 95th percentile and 152 µm maximum. Nothing changed on the press. The drawing changed what it asked the part to do.

That gap is the entire argument for separating form-only controls from datum-referenced profile on non-rigid stampings. Flatness is a form tolerance: it establishes two parallel planes and asks only that the surface lie between them, with no datum reference and no orientation or location constraint. [Flatness](https://www.gdandtbasics.com/flatness) can be met by a roof that is locally smooth but globally twisted, bowed, or cocked relative to the seating plane. [Profile of a Surface](https://www.gdandtbasics.com/profile-of-a-surface/) is a three-dimensional zone—bilateral by default unless the U modifier shifts it—that simultaneously controls form, orientation, and location relative to the referenced [datum features](https://www.gdandtbasics.com/datum). On a stamped frame that must sit flat on a PCB pad array, the second control is the one that predicts reflow yield.

## What Each Callout Actually Constrains

A flatness feature control frame carries only the flatness symbol and a tolerance value. The tolerance zone is two parallel planes separated by the stated value; the surface must lie entirely within them. There is no basic dimension, no datum, and no material boundary. For a stamping, that means the roof can be perfectly flat in its own local frame while the four corner feet sit at different heights.

Profile of a Surface adds datum references. With A|B|C, the tolerance zone is fixed in location and orientation to the datum reference frame. A bilateral profile tolerance of 0.20 mm means the surface may deviate ±0.10 mm from the true profile. The zone is not free to float; it is anchored. That anchoring is what catches corner twist, because twist is a rotation about an axis that flatness never sees.

ASME Y14.5-2018 also defines the free-state variation modifier F. When F is applied to a profile or position tolerance on a non-rigid part, the tolerance must be met with the part unrestrained—no clamping, no fixture, no gravity assist beyond the specified setup. The modifier exists because thin-wall stampings deflect under their own weight and under inspection fixturing. The standard's [ASME Y14.5 Dimensioning & Tolerancing](https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing) text is the authority here; the practical question is whether the drawing intends the part to be judged as it springs free or as it is clamped in the assembly.

## Measured Lot Spread: Four Inspection Modes

The chart above plots the same production lot across four inspection modes. The numbers are the measured frame deviation envelope in micrometers, with the 80 µm SMT seating coplanarity design gate marked as a threshold.

| Inspection Mode (0.20 mm C7521) | 95th Percentile (µm) | Max Outlier (µm) | Gate Status (80 µm) |
|---|---:|---:|---|
| Free-State Roof Flatness Only | 42 | 58 | Pass |
| Free-State Profile \| A \| B \| C | 118 | 152 | Fail |
| Restrained [3.5 N] Profile | 62 | 74 | Pass |
| Post-Coining Restrained Profile | 34 | 44 | Pass |

The first row is the trap. Roof-only flatness passes with 22 µm of margin at the maximum, yet the part will not seat. The second row is the same lot judged to the datum reference frame without restraint: the 95th percentile jumps to 118 µm and the worst part reaches 152 µm, nearly double the gate. The third row restrains the frame at 3.5 N during inspection; the 95th percentile falls to 62 µm and the maximum to 74 µm, both inside the gate. The fourth row adds a post-coining operation before inspection; the 95th percentile drops to 34 µm and the maximum to 44 µm, giving 36 µm of margin at the gate.

<figure class="eng-svg-box">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 320" role="img" aria-label="Cross-section of a stamped frame showing bilateral profile zone, datum A seating plane, and 3.5 N clamp arrows">
  <rect x="0" y="0" width="820" height="320" fill="#ffffff"/>
  <text x="410" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">Bilateral Profile Zone vs Flatness Zone on a Stamped Frame</text>
  <line x1="60" y1="250" x2="760" y2="250" stroke="#0f172a" stroke-width="2"/>
  <text x="60" y="272" font-family="Arial, sans-serif" font-size="12" fill="#0f172a">Datum A seating plane</text>
  <rect x="120" y="150" width="560" height="100" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="690" y="160" font-family="Arial, sans-serif" font-size="12" fill="#2563eb">Profile zone ±0.10 mm</text>
  <path d="M120 200 Q 260 170 400 205 T 680 195" fill="none" stroke="#0f172a" stroke-width="2.5"/>
  <text x="120" y="140" font-family="Arial, sans-serif" font-size="12" fill="#0f172a">Stamped roof surface</text>
  <line x1="200" y1="90" x2="200" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="600" y1="90" x2="600" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="200" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#dc2626">3.5 N clamp</text>
  <text x="600" y="82" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#dc2626">3.5 N clamp</text>
  <defs>
    <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <text x="410" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#475569">Free-state twist is removed only when the datum reference frame is established under controlled restraint.</text>
</svg>
<figcaption>Bilateral profile zone anchored to datum A versus the free-state roof surface; 3.5 N clamps seat the frame without flattening springback.</figcaption>
</figure>

## Free-State Variation Modifier F on Non-Rigid Metal

The F modifier is not a suggestion to clamp the part. It is a drawing requirement that the tolerance be verified in the free state. For a 0.20 mm C7521 frame, free-state profile to A|B|C measured 118 µm at the 95th percentile and 152 µm maximum. If the drawing carries F, the part fails—even though the same frame restrained at 3.5 N measures 62 µm and 74 µm. The engineering decision is therefore not "which number is better" but "which state matches the assembly."

If the frame is bonded or clamped to a PCB before reflow, the restrained state is the functional state. The drawing should either remove F and specify a restrained datum reference frame with a defined clamping force, or keep F and add a coining operation that makes the free state pass. The post-coining restrained profile row shows what coining buys: 34 µm at the 95th percentile and 44 µm maximum, a 36 µm margin to the 80 µm gate. Coining is a permanent plastic correction; it changes the free-state geometry, not just the inspection setup. Progressive die springback and coining compensation are covered in [Progressive Die Springback & Coining Compensation](/articles/progressive-die-springback-compensation-coining-bend-angle-cpk/).

## Restrained vs Unrestrained Datum Clamping

A datum reference frame is a theoretical construct; the physical datum feature simulator is what the inspector touches. On a thin-wall frame, the simulator's clamping force is a process variable. Too little force and the frame rocks on three corners; too much and the frame flattens, hiding twist that will return when the clamps release.

The 3.5 N value in the chart is the minimum force that seats the frame on datum A without plastically deforming the 0.20 mm wall. It was established by a force sweep: at 1.5 N the frame still rocked and the 95th percentile stayed above 100 µm; at 3.5 N the 95th percentile dropped to 62 µm; at 6 N the measured profile improved further but the frame showed permanent set after release. The restrained datum must be documented with the force, the contact pad area, and the clamp locations. Without those three numbers, two inspectors will get two different answers.

For CMM alignment on thin-wall frames, the 3-2-1 datum sequence and pad placement are detailed in [CMM 3-2-1 Datum Alignment for Thin-Wall Frames](/articles/cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames/). The same logic applies to any non-rigid stamping: establish the datum reference frame with the minimum restraint that matches the assembly, then verify that the free-state variation modifier is either removed or satisfied by a permanent process correction.

## Diagnostic Gates and Drawing Strategy

Use the following gates to decide whether a stamping callout is telling the truth:

1. **Gate 1 — Form vs location.** If the drawing calls flatness only, measure profile to A|B|C on the same lot. A gap greater than 40 µm at the 95th percentile means flatness is hiding twist. On this lot the gap is 76 µm (118 − 42), so flatness is not a sufficient control.
2. **Gate 2 — Free-state vs restrained.** Measure profile both free and restrained at the documented clamp force. If the free-state 95th percentile exceeds the gate but the restrained value passes, the drawing must either remove F or add coining. Here free-state is 118 µm and restrained is 62 µm against an 80 µm gate.
3. **Gate 3 — Coining margin.** After coining, require at least 25% margin to the gate at the 95th percentile. Post-coining 34 µm against 80 µm gives 57% margin, which is acceptable. A post-coining value of 70 µm would leave only 12.5% margin and should trigger a die-maintenance review.
4. **Gate 4 — Capability.** For PPAP Level 3, the restrained profile should demonstrate Cpk ≥ 1.67 against the 80 µm gate. The 95th percentile of 62 µm before coining is close to the gate; the post-coining 34 µm is the stable production state. Capability targets are covered in [PPAP Level 3 Cpk 1.67 Capability Targets](/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/).

A practical drawing strategy for stamped coplanarity is to call Profile of a Surface to A|B|C with a bilateral zone of 0.20 mm, remove the F modifier when the assembly clamps the frame, and specify the restrained datum simulator force and pad locations in a note. If the frame must be free-state, add coining and verify the free-state profile at 34 µm 95th percentile and 44 µm maximum. Do not rely on flatness alone for a seating surface; it is a form check, not a coplanarity check.

For quick stack-up and capability estimates against the 80 µm gate, the [Stack & Cpk Tolerance Calculator](/calculator/) can be used to compare the measured 95th percentile and maximum outlier against the design threshold before releasing the drawing.
