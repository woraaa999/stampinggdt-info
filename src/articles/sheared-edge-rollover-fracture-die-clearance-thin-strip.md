---
title: "Die Clearance Percentage vs Edge Rollover and Burr on Thin Strip"
seoTitle: "Die Clearance vs Edge Rollover & Burr on Thin Strip"
description: "Controlling punch-to-die clearance (4% to 12% per side) on 0.15 to 0.40 mm strip to balance burnish land, edge rollover, and burr height under 25 um."
pubDate: 2027-01-13T11:44:00Z
updatedDate: 2027-01-13T11:44:00Z
authorId: "tooling-process-desk"
category: "Blanking Mechanics"
standardRef: "ASME Y14.5 / Die Mechanics"
takeaway: "Tightening per-side punch-to-die clearance down to 2% on 0.20 mm C7521 strip maximizes clean burnish land (64% t) yet invites secondary shear flaking and fast punch flank wear. Operating at 5% to 7% per side locks burrs near 14 um (<25 um ceiling) while stabilizing downstream bend line cracking."
chartImage: "/charts/sheared-edge-rollover-fracture-die-clearance-thin-strip.webp"
ogImage: "/charts/sheared-edge-rollover-fracture-die-clearance-thin-strip-og.jpg"
chartAlt: "Line graph charting clean burnish ratio, rollover depth, and burr height across 2% to 15% die clearance on 0.20 mm strip"
figcaption: "Sheared edge cross-section metrics for 0.20 mm half-hard C7521 strip from 2% to 15% per-side punch clearance, highlighting optimal 5-7% window keeping burrs under 25 um without secondary shear."
related:
  - "selective-burr-direction-cut-side-orientation-stamped-contacts"
  - "cmm-datum-alignment-3-2-1-thin-wall-stamped-shield-frames"
faqs:
  - q: "Why does ultra-tight 2% per-side clearance hurt progressive die life on thin copper alloys?"
    a: "Insufficient clearance misaligns upper punch and lower die fracture cracks, forcing double shear planes that triple lateral stripping load and gall tungsten carbide flanks rapidly."
  - q: "How does burr height affect 90-degree wipe bending near a blanked edge?"
    a: "Orientation of tension-fracture burrs on the outer bend fiber creates microscopic stress-riser notches that tear half-hard copper or stainless flanges open during acute bending."
  - q: "What optical magnification checks sheared edge burnish and burr cleanly in 0.20 mm strip?"
    a: "Use a calibrated 50x to 100x cross-section metallurgical scope or optical laser profiler rather than hand calipers, because flat micrometer anvils crush rolled fracture tips by 10 to 15 um."
citations:
  - code: "The Fabricator Sheared Edge"
    title: "Engineering Angle: Factors Affecting Sheared Edge Quality in Stamped Parts"
    publisher: "The Fabricator"
    url: "https://www.thefabricator.com/thefabricator/article/bending/engineering-angle-factors-affecting-sheared-edge-quality-in-stamped-parts"
  - code: "The Fabricator Stamping Rules"
    title: "Five Essential Stamping Rules for Component Designers"
    publisher: "The Fabricator"
    url: "https://www.thefabricator.com/thefabricator/article/bending/five-essential-stamping-rules-for-component-designers"
  - code: "ASME Y14.5"
    title: "ASME Y14.5 — Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
---

## Four Anatomical Zones of a Stamped Strip Edge

Every progressive blanking and piercing stroke creates four distinct cross-sectional regions across sheet thickness: rounded top die rollover, bright burnished shear land, angular tensile fracture taper, and tension breakage burr. Under high-volume SMT stamping tolerances evaluated per <a href="https://www.thefabricator.com/thefabricator/article/bending/engineering-angle-factors-affecting-sheared-edge-quality-in-stamped-parts" rel="noopener noreferrer">sheared edge quality mechanics in stamped components</a>, punch-to-die clearance dictates the exact ratio among these four zones.

When engineers inspect thin 0.15 mm to 0.30 mm connector terminals or EMI shield fences on a CMM, ignoring die rollover and fracture angle leads directly to false size-out-of-spec rejects. Specifying measurement datum planes inside the burnished band rather than across torn fracture edges prevents ambiguous inspection disputes under <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME Y14.5 geometric tolerances</a>.

<div class="gdt-grid-scroll">
  <table>
    <caption>0.20 mm Half-Hard C7521 Sheared Edge Quality vs Per-Side Clearance</caption>
    <thead>
      <tr>
        <th scope="col">Clearance (% of t)</th>
        <th scope="col">Gap (mm/side)</th>
        <th scope="col">Rollover (% t)</th>
        <th scope="col">Burnish Land (% t)</th>
        <th scope="col">Mean Burr (um)</th>
        <th scope="col">Tooling Edge Stability</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2% (Tight)</td>
        <td>0.004 mm</td>
        <td>5.0%</td>
        <td>64.0%</td>
        <td>12.0 um</td>
        <td>Risk of secondary shear &amp; slug pull</td>
      </tr>
      <tr>
        <td>6% (Target)</td>
        <td>0.012 mm</td>
        <td>10.0%</td>
        <td>44.0%</td>
        <td>14.0 um</td>
        <td>Clean single crack line, long life</td>
      </tr>
      <tr>
        <td>10% (Wide)</td>
        <td>0.020 mm</td>
        <td>17.0%</td>
        <td>29.0%</td>
        <td>24.0 um</td>
        <td>Approaching 25 um PCB burr limit</td>
      </tr>
      <tr>
        <td>15% (Excessive)</td>
        <td>0.030 mm</td>
        <td>26.5%</td>
        <td>16.0%</td>
        <td>44.0 um</td>
        <td>Severe edge flare &amp; solder bridge risk</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="gdt-swipe-cue" data-nosnippet>Swipe horizontally to inspect full metrology table &rarr;</p>

## Optimizing the 5% to 7% Clearance Window for Shielding Strip

Conventional mild steel stamping textbooks commonly advise 8 percent to 12 percent per-side clearance across 1.0 mm chassis brackets. Applying 12 percent clearance onto brittle or half-hard 0.20 mm electronics strip stretches rollover down past 20 percent of material thickness and drags jagged tensile burrs past 32 um—enough to lift tiny 0402 passive parts or tilt frame coplanarity inside solder paste deposits.

Holding per-side carbide punch clearance between 5 percent and 7 percent on ductile copper-nickel alloys—matching <a href="https://www.thefabricator.com/thefabricator/article/bending/five-essential-stamping-rules-for-component-designers" rel="noopener noreferrer">foundational stamping clearances for thin-gauge strip</a>—lets the top and bottom micro-cracks propagate straight toward each other at first break without secondary shearing. Resulting edge burrs stabilize comfortably near 14 um across 200,000 press hits before scheduled surface grinding.

## Burr Side Placement Relative to Wipe Bends and SMT Pads

Even a tight 14 um burr becomes hazardous if placed on the wrong face of a functional flange. Orient blanking punch direction upward wherever stamped edges terminate into SMT reflow pads so smooth rounded rollover sits flush against solder paste while the slight tension burr points up away from coplanarity contact points.

Equally critical, when a 90-degree bend runs parallel within 1.0 mm of a blanked notch, keep the burr on the inside compressive radius rather than the tensile outer fiber. See our <a href="/articles/progressive-die-springback-compensation-coining-bend-angle-cpk/">coining springback capability analysis</a> and <a href="/calculator/">GD&amp;T Tolerance Stack-Up Calculator</a> to balance blank variation alongside downstream bending budgets.

<p>Cross-check fracture-side burr orientation against flange elongation limits in our <a href="/burr-direction-bend-allowance-thin-gauge-metal/">burr direction and bend allowance study</a>.</p>
