---
title: "RoHS 2015/863 and REACH SVHC Compliance for Plated Stamped Parts"
seoTitle: "RoHS 2015/863 & REACH SVHC for Plated Stamped Parts"
description: "Managing 1,000 ppm RoHS 3 phthalate and heavy metal limits, 100 ppm cadmium ceilings, and REACH 0.1% article SVHC rules on stamped and plated hardware."
pubDate: 2026-12-24T03:17:48Z
updatedDate: 2026-12-24T04:22:14Z
authorId: "quality-compliance-desk"
category: "Regulatory Compliance"
standardRef: "Directive 2011/65/EU / REACH"
takeaway: "EU RoHS Directive 2011/65/EU and Delegated Directive 2015/863 restrict Pb, Cr6+, and four phthalates below 1,000 ppm and Cd below 100 ppm per homogeneous material layer. Under REACH Regulation (EC) 1907/2006, even a 3% Pb brass insert inside a heavy stamped assembly triggers 0.1 wt% SVHC notification under the once-an-article rule."
chartImage: "/charts/rohs-2015-863-reach-svhc-compliance-plated-stamped-parts.webp"
ogImage: "/charts/rohs-2015-863-reach-svhc-compliance-plated-stamped-parts-og.jpg"
chartAlt: "Bar chart of legal homogeneous thresholds versus internal XRF lab screening triggers under RoHS and REACH"
figcaption: "Homogeneous material thresholds under EU RoHS 2011/65/EU and 2015/863 alongside REACH 0.1 wt% (1,000 ppm) SVHC limits and internal XRF laboratory screening action triggers."
related:
  - "ppap-level-3-dimensional-results-capability-cpk-1-67-target"
  - "asme-y14-5-true-position-mmc-progressive-stamping-brackets"
faqs:
  - q: "Why do RoHS limits apply separately to base strip and plating layers rather than total part weight?"
    a: "EU RoHS enforces thresholds per mechanically separable homogeneous material; a 3 um hexavalent chromate passivation film over 1.0 mm steel violates RoHS even if total part Cr6+ averages 10 ppm."
  - q: "How do RoHS 3 phthalates (2015/863) affect bare stamped metal parts?"
    a: "Pure metal alloys do not contain phthalates, yet stamped brackets shipped with adhesive-backed Kapton/PET insulators, PVC protective sleeves, or soft elastomer gaskets frequently trigger DEHP/DBP failures."
citations:
  - code: "Directive 2011/65/EU"
    title: "EU RoHS Directive 2011/65/EU"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/eli/dir/2011/65/oj"
  - code: "Directive (EU) 2015/863"
    title: "EU RoHS 3 Delegated Directive (EU) 2015/863 — Phthalates Restriction"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015L0863"
  - code: "Regulation (EC) 1907/2006"
    title: "EU REACH Regulation (EC) No 1907/2006"
    publisher: "EUR-Lex"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32006R1907"
---
## Homogeneous Material Rules Under RoHS 2 and RoHS 3

Electronics and automotive suppliers shipping stamped brackets, shield cans, or busbars into European supply chains must verify compliance with <a href="https://eur-lex.europa.eu/eli/dir/2011/65/oj" rel="noopener noreferrer">EU RoHS Directive 2011/65/EU</a> and its amendment <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015L0863" rel="noopener noreferrer">Delegated Directive (EU) 2015/863</a>. Ten restricted substances carry strict maximum concentration values.

Lead, mercury, hexavalent chromium, PBB, PBDE, and the four RoHS 3 phthalates (DEHP, BBP, DBP, DIBP) are capped at 0.1 percent by weight (1,000 ppm), while cadmium sits ten times tighter at 0.01 percent (100 ppm). Crucially, these limits apply to every individual homogeneous material layer.

A 2 um zinc-chromate passivate or a 0.2 mm die-cut insulating tape bonded onto a 20 g steel bracket cannot be diluted against total steel mass during compliance testing.

## Hidden Compliance Traps in Stamped & Plated Assemblies

Raw cold-rolled carbon steel, SUS304 stainless, and C7521 nickel silver rarely fail heavy metal screening on their own. Compliance failures enter downstream during electroplating, conversion coating, and secondary sub-assembly bonding.

Classic failure points include hexavalent chromium dip rinses left over on older zinc rack lines, lead contamination in tin-bath brighteners, and DEHP plasticizer inside PVC cable clamps or acrylic PSA backing liners applied onto stamped EMI shields.

Even trace cadmium contamination inside recycled zinc anode balls can push a 10 um zinc electroplate past the 100 ppm cadmium cap if bath impurity audits lapse.

<div class="gdt-grid-scroll">
  <table>
    <caption>RoHS 2015/863 &amp; REACH Compliance Audit Matrix for Stamped &amp; Plated Hardware</caption>
    <thead>
      <tr>
        <th scope="col">Substance / Regulation</th>
        <th scope="col">Legal Ceiling</th>
        <th scope="col">High-Risk Stamping Component</th>
        <th scope="col">Screening Method</th>
        <th scope="col">Lab Retest Trigger</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Lead (Pb) — RoHS Annex II</td>
        <td>1,000 ppm (Exemption 6c: 4% Cu)</td>
        <td>Free-machining brass inserts / solder tabs</td>
        <td>XRF + ICP-OES</td>
        <td>&gt;700 ppm (non-exempt)</td>
      </tr>
      <tr>
        <td>Cadmium (Cd) — RoHS Annex II</td>
        <td>100 ppm</td>
        <td>Recycled Zn anodes / Ag-Cd contacts</td>
        <td>XRF + ICP-OES (Check Sn overlap)</td>
        <td>&gt;50 ppm</td>
      </tr>
      <tr>
        <td>Hexavalent Cr (Cr6+)</td>
        <td>1,000 ppm</td>
        <td>Yellow/olive chromate passivates on Zn/Al</td>
        <td>IEC 62321-7-1 boiling water test</td>
        <td>Any color spot &gt;0.1 ug/cm2</td>
      </tr>
      <tr>
        <td>DEHP / BBP / DBP / DIBP (RoHS 3)</td>
        <td>1,000 ppm</td>
        <td>Die-cut insulating films, PVC sleeves, gaskets</td>
        <td>Py-GC/MS or GC-MS solvent extract</td>
        <td>&gt;500 ppm</td>
      </tr>
      <tr>
        <td>REACH SVHC Candidate List</td>
        <td>0.1% wt per component article</td>
        <td>Boric acid bath residues / Pb brass / siloxanes</td>
        <td>Supplier FMD + ECHA SCIP check</td>
        <td>&gt;700 ppm</td>
      </tr>
    </tbody>
  </table>
</div>
<p class="gdt-swipe-cue" data-nosnippet>Swipe horizontally to inspect full metrology table &rarr;</p>

## How Do You Apply the REACH Once-An-Article Rule to Sub-Components?

Under <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32006R1907" rel="noopener noreferrer">EU REACH Regulation (EC) No 1907/2006</a>, Substances of Very High Concern (SVHC) trigger Article 33 communication duties and SCIP database reporting whenever concentration exceeds 0.1 percent by weight (1,000 ppm) of any constituent article.

Following the European Court of Justice "once an article, always an article" ruling, a 1.2 g C36000 leaded brass clinch stud (containing 3.0 percent lead) pressed into a 150 g stamped aluminum heatsink still triggers SVHC reporting—even though lead equals only 240 ppm of total assembly mass.

Always map every press-fit PEM fastener, spring pin, and polymer insulator separately inside your <a href="/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/">PPAP Level 3 material declaration tree</a> rather than declaring assembly-averaged percentages.

## Why Do XRF Screenings Misread Tin and Silver Electroplatings?

Hand-held XRF analyzers screen incoming strip and plated stampings quickly under IEC 62321-3-1, yet suffer spectral overlap artifacts. Tin and silver L-alpha emission lines sit closely adjacent to cadmium lines, generating false cadmium alerts on matte-tin plated shields unless calibrated specifically for multilayer plating stacks.

Similarly, XRF detects total elemental chromium rather than distinguishing safe trivalent Cr3+ passivation from banned hexavalent Cr6+. Whenever XRF flags total chromium above 500 ppm on zinc-plated brackets, immediately run an IEC 62321-7-1 boiling-water diphenylcarbazide colorimetric check to prove Cr6+ absence.

## Tracking RoHS Annex III Exemption 6(c) Copper Alloy Limits

Many precision screw-machined brass standoffs and press-fit ground pins riveted onto stamped steel brackets rely on C36000 free-cutting brass containing 2.5 percent to 3.7 percent lead for high-speed chip breaking. Under <a href="https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en" rel="noopener noreferrer">European Commission RoHS Annex III Exemption 6(c)</a>, copper alloys up to 4.0 percent lead by weight remain provisionally permitted only under active exemption validity windows.

Because Annex III exemption expiration dates undergo periodic European Commission review cycles, stamping houses assembling hybrid brass-and-steel brackets should qualify lead-free silicon-brass or C46400 naval brass alternatives ahead of customer phase-out notices. Always record exact exemption codes explicitly in customer IMDS or Full Material Declaration (FMD) trees.

## Hidden SVHC Risks in Electroplating Baths and Stamping Oils

Even when base strips and coatings pass RoHS heavy-metal limits cleanly, REACH candidate list updates add new Substances of Very High Concern twice annually. Classic hidden culprits on metal stamping lines include boric acid (an SVHC reproductive toxicant) retained inside nickel sulfamate plating bath drag-out, and short-chain chlorinated paraffins (SCCPs) inside heavy-duty deep-draw stamping lubricants.

Audit plating chemical Safety Data Sheets (SDS) line by line, require boric-acid-free buffer chemistries or verified DI hot-water rinse cascades, and transition heavy draw presses strictly to sulfur-ester or synthetic chlorine-free lubricants.

## Structuring Homogeneous Layers in Automotive Declarations

When submitting material data sheets for plated stamped parts, never report "zinc-plated steel" as one blended material entry. Break the bill of materials into distinct homogeneous layers by mass percentage—for example, 98.4 percent SPCC carbon steel substrate, 0.9 percent electrodeposited zinc, and 0.7 percent trivalent chromium seal—to match official <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32006R1907" rel="noopener noreferrer">REACH disclosure obligations</a>.

## Annual Third-Party Lab Renewal and Batch Retention

Maintain accredited ISO/IEC 17025 IEC 62321 test reports refreshed every 12 months per unique plating bath line and polymer liner SKU, backed by incoming lot XRF logs archived alongside <a href="/articles/ppap-level-3-dimensional-results-capability-cpk-1-67-target/">PPAP Level 3 quality records</a>.

## Managing Conflict Minerals and PFAS Reporting Overlap

Alongside EU RoHS and REACH declarations, automotive customers increasingly bundle tin, tantalum, tungsten, and gold (3TG) CMRT traceability and PFAS fluoropolymer disclosures into the same IMDS portal submission. Keep matte-tin anode smelter IDs and PTFE die-lubricant SDS records indexed alongside chemical compliance certificates for single-pass customer audits.


