---
title: "Burr Orientation & Bend K-Factor Effects in 0.15–0.30 mm Shields"
seoTitle: "Burr Orientation & Bend K-Factor in Shields | StampingGDT"
description: "Quantify blanked burr direction and K-factor neutral axis shifts to hold +/-0.05 to +/-0.10 mm external tolerances on thin sheet shields."
pubDate: 2027-01-05T14:18:00Z
updatedDate: 2027-01-05T14:18:00Z
authorId: "tooling-process-desk"
category: "Bending Tolerance"
standardRef: "DIN 6935 / ASME Y14.5"
customPath: "/burr-direction-bend-allowance-thin-gauge-metal/"
takeaway: "In 0.15–0.30 mm thin-gauge metal shields, choosing wrong bend K-factors (0.33 vs 0.45) shifts unfolded flange lengths by 0.04–0.08 mm per 90-degree fold—quickly consuming outer +/-0.10 mm BOM envelopes. Keeping blanked burrs facing inward toward the compression radius prevents wall tension splitting."
chartImage: "/charts/gdt-burr-direction-fold-edge-hero.webp"
ogImage: "/charts/gdt-burr-direction-fold-edge-hero-og.jpg"
chartAlt: "Minimalist studio macro photograph of a thin 90-degree bent sheet-metal bracket resting beside a white ceramic square on black granite"
figcaption: "Right-angle thin-gauge bent metal specimen calibrated beside a ceramic reference square on black granite."
related:
  - "progressive-die-springback-compensation-coining-bend-angle-cpk"
  - "rss-vs-worst-case-bending-tolerance-stackup-sheet-metal"
faqs:
  - q: "Should sheared stamping burrs face inside or outside a 90-degree EMI shield bend?"
    a: "Keep sheared burr edges facing inward (compression side) so stretched outer tension fibers remain smooth without cracking along hard C7521/C7701 corners."
  - q: "How much dimensional error comes from assuming K=0.33 versus true K=0.43 on 0.20 mm strip?"
    a: "Across four consecutive 90-degree folds, a 0.10 shift in K-factor changes unfolded flat length by ~0.03–0.06 mm per wall, skewing snap-fit lid engagement."
  - q: "When does punch-to-die clearance increase burr height past SMT safety limits?"
    a: "Exceeding ~10% of stock thickness per side draws ductile nickel-silver into sharp stringy burrs >0.025 mm that interfere with EIA-481 tape pockets."
  - q: "Can bottom coining sharpen inside bend radii below standard K-factor predictions?"
    a: "Yes. Adding a coining station at bottom dead center thins corner metal slightly and stabilizes neutral axis movement within +/-0.02 mm."
citations:
  - code: "ISO 2768"
    title: "General tolerances for linear and angular dimensions"
    publisher: "ISO"
    url: "https://www.iso.org/standard/7748.html"
  - code: "ASME Y14.5"
    title: "Dimensioning and Tolerancing"
    publisher: "ASME"
    url: "https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing"
  - code: "ISO 1101"
    title: "Geometrical product specifications (GPS) — Geometrical tolerancing"
    publisher: "ISO"
    url: "https://www.iso.org/standard/66777.html"
  - code: "ASTM B122/B122M"
    title: "Standard Specification for Copper-Nickel-Zinc Alloy Strip"
    publisher: "ASTM International"
    url: "https://www.astm.org/b0122_b0122m-16r22.html"
---

When CAD assemblies flatten folded four-wall shields using generic software sheet-metal defaults (`K = 0.50` or `K = 0.33`), first-article pressed housings consistently measure oversize or undersize across snapped perimeter flanges. Pairing empirical **sheet metal k factor** calibration with strict blanking burr side control keeps finished parts inside `&plusmn;0.10 mm` general envelopes and `&plusmn;0.05 mm` critical cavity zones.

Validating neutral-axis bend allowance alongside <a href="https://www.iso.org/standard/7748.html" rel="noopener noreferrer">ISO 2768 tolerance tables</a> and <a href="https://www.astm.org/b0122_b0122m-16r22.html" rel="noopener noreferrer">alloy strip ductility behavior</a> keeps progressive tools on target from the first T1 press hit.

## Thin-Gauge K-Factor & Burr Orientation Impact Table

| Foil Thickness &amp; Alloy | Recommended R / t Ratio | Typical Empirical K-Factor | Cumulative Shift Across 2 Bends (if K wrong by 0.10) | Required Burr Direction |
| --- | --- | --- | --- | --- |
| 0.15 mm SPTE Tinplate | 0.8t (R=0.12 mm) | 0.38 – 0.42 | ~0.047 mm profile shift | Down/Inward inside fold |
| 0.20 mm C7521 1/4H | 0.8t (R=0.16 mm) | 0.40 – 0.44 | ~0.063 mm profile shift | Inward (compression fiber) |
| 0.20 mm C7701 1/2H | 1.2t (R=0.24 mm) | 0.42 – 0.46 | ~0.063 mm profile shift | Inward strictly (prevent split) |
| 0.30 mm SUS304 1/4H | 1.2t (R=0.36 mm) | 0.44 – 0.47 | ~0.094 mm profile shift | Inward + deburr if &gt;0.02 mm |

## Mechanics of Neutral Axis Shift in Thin Strip Bends

During 90-degree sheet bending, inner radius fibers compress while outer surface grains stretch axially. Because compressive work hardening outpaces outer radial thinning in `0.15–0.30 mm` strips, the unstretched neutral axis drifts inward from mid-thickness (`0.50t`) toward `0.38t–0.44t`, tracking the punch radius ratio.

The **sheet metal k factor formula** governing flat length is:

`BA = &theta; &times; (R + K &times; t)` with `&theta;` in radians, `R` the inside bend radius, and `t` the stock thickness.

Worked example on 0.20 mm C7521 at `R = 0.16 mm`, 90&deg; fold (`&theta; = 1.5708 rad`):

- At `K = 0.33`: `BA = 1.5708 &times; (0.16 + 0.066) = 0.355 mm`
- At `K = 0.43`: `BA = 1.5708 &times; (0.16 + 0.086) = 0.386 mm`

That 0.031 mm delta per corner compounds across four consecutive walls to roughly 0.12 mm of flat-pattern error—enough to push a snap-fit lid past its `&plusmn;0.10 mm` BOM envelope before any press variation enters the stack. The same arithmetic drives **bend allowance thin gauge strip** tooling: a 0.10 K shift on 0.30 mm SUS304 moves each fold by ~0.047 mm, and two folds consume ~0.094 mm of the profile budget. On a 0.15 mm SPTE shield with four walls, the accumulated error reaches ~0.09 mm, which is why toolmakers calibrate K on the actual die rather than trusting a CAD library default.

Calculate exact additive profile tolerances interactively using our <a href="/calculator/">GD&T tolerance stack-up tool</a> and compare statistical versus worst-case limits in our <a href="/articles/rss-vs-worst-case-bending-tolerance-stackup-sheet-metal/">tolerance stack-up guide</a>.

<figure class="gdt-plate">
  <img src="/charts/gdt-sheared-edge-kfactor-macro.webp" alt="Extreme studio macro of a clean sheared 90-degree thin metal bend heel beside a cylindrical steel pin gauge" width="1280" height="720" loading="lazy" decoding="async" />
  <figcaption>Clean sheared corner edge resting next to a steel gauge pin verifying bend allowance geometry without outer cracking.</figcaption>
</figure>

## Controlling Shear Burr Orientation Against Outer Tensile Strain

### Why Burrs on the Outer Bend Fiber Fracture Shield Corners

Every blanking strike pulls top metal cleanly (`rollover`), shears middle thickness (`burnish`), and leaves micro-cracked rough fracture tears (`burr`) on the die exit side. Folding a sharp tab with that micro-cracked burr oriented outward forces stretched tensile strain straight across sharp stress-riser tears per <a href="https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing" rel="noopener noreferrer">ASME GD&T profile verification</a>.

Always specify progressive strip piercing direction cleanly so blanked burrs land inside the cavity compression surface—keeping outer corner contours smooth and minimizing <a href="https://www.iso.org/standard/66777.html" rel="noopener noreferrer">surface profile waviness</a>.

### Burr-In vs Burr-Out: Two Failure Modes on the Shop Floor

**Burr-in (compression side).** The rough fracture zone sits inside the bend radius where fibers shorten. Cracks close under compression instead of opening. On 0.20 mm C7701 1/2H at `R = 0.24 mm`, burr-in folds survive 180&deg; flatten tests without visible splitting at the heel. This is the default for EMI shield corners and spring-clip heels.

**Burr-out (tension side).** The micro-cracked fracture zone lands on the outer stretched fiber. Tensile strain of 15–25% on a tight `R/t = 0.8` corner opens those tears into a visible split, typically 0.03–0.08 mm deep, running along the bend line. The part may pass first-article dimensional checks and then fail during assembly shock or thermal cycling when the crack propagates. On C7701 1/2H, burr-out at `R/t < 1.0` is a reject condition, not a rework candidate.

**Burr height thresholds.** Punch-to-die clearance above ~10% of stock thickness per side draws ductile nickel-silver into stringy burrs exceeding 0.025 mm. Those burrs interfere with EIA-481 tape pockets and pierce cover tape during pick-and-place. Hold clearance at 6–8% per side to keep burr height under 0.020 mm on C7521 and SPTE.

**False-pass trap.** A CMM profile check on a burr-out corner measures the nominal contour correctly because the crack is sub-surface and closed at rest. Only a 10&times; optical check at the bend heel, or a 180&deg; flatten test, exposes it. Add both to the first-article inspection plan.

## Can Bottom Coining Stabilize K-Factor Drift on Thin Shields?

Yes, with limits. A coining station at bottom dead center thins the corner metal slightly and forces the neutral axis into a repeatable position, holding K-factor movement within `&plusmn;0.02 mm` across a production run. The trade is a 3–5% local thickness reduction at the bend heel, which lowers fatigue life on spring tabs. Reserve coining for fixed-geometry shield walls and snap-fit ledges where dimensional repeatability outranks flex endurance. On 0.15 mm SPTE, coining also flattens the inside radius to near-zero, so verify the outer profile against the `&plusmn;0.05 mm` cavity tolerance before releasing the die.

## Four DFM Rules Before Releasing Thin-Gauge Flat Patterns

1. **Confirm toolmaker's exact die-specific K-factor (`~0.40–0.45`) before locking DXF outlines:** Avoid generic CAD `0.50` formulas across multi-bend shields.
2. **State burr-direction arrows explicitly on folded sectional views:** Protects delicate spring clips and ground tabs during assembly shock.
3. **Hold punch-to-die clearance cleanly at 6–8% of stock thickness per side:** Limits blanking burr height under `0.020 mm` across C7521/SPTE shields.
4. **Verify unfolded strip width allowance alongside coining blocks:** Bottom coining eliminates springback variance cleanly without distorting wall height tolerances.
