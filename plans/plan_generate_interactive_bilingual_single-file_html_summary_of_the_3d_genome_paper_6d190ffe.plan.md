---
name: "Plan: Generate Interactive Bilingual Single-File HTML Summary of the 3D Genome Paper"
overview: ""
todos:
  - id: setup
    content: Confirm exact numeric values and figure captions from PDF (already completed in prior read)
    status: pending
  - id: html
    content: Write full inline HTML with sections 01–05
    status: pending
  - id: charts
    content: Implement 5 Chart.js instances with paper data
    status: pending
  - id: interactivity
    content: Add language toggle, collapse animations, print button
    status: pending
  - id: qa
    content: Test in Chrome/Edge (desktop + mobile) and print preview
    status: pending
isProject: false
---

**Plan: Generate Interactive Bilingual Single-File HTML Summary of the 3D Genome Paper**

**Overview**
Create one self-contained HTML file that delivers a rich, interactive, researcher-oriented bilingual (Chinese/English) summary of the paper "Comparative 3D genome architecture in vertebrates" (Li et al., BMC Biology 2022). The page will faithfully cover Background, Project Design, Analysis Methods, Results (with charts corresponding 1:1 to paper Figures 1–6), and Conclusions, using inline Tailwind CSS + Chart.js + native details/smooth animations for easy sharing and offline use.

**Key Constraints & Decisions**
- Single HTML file only (no external assets except CDNs for Tailwind & Chart.js).
- All charts rebuilt from paper data (no image extraction needed; prioritize visual fidelity to original figures).
- Strict bilingual headings + key sentences; full Chinese body text for readability.
- Interactive: collapsible sections, language toggle, hover/click chart interactions, smooth scroll, print/PDF button.
- File location: `c:\Users\81899\test\3d-genome-vertebrates-interactive.html` (same folder as the source PDF).

**Implementation Steps (Actionable & Ordered)**

1. **Source Material Preparation**  
   Use the already-read PDF at `c:\Users\81899\test\Comparative 3D genome architecture in vertebrates.pdf` (21 pages + supplementary tables/figures). Extract exact statistics, figure data points, species lists, and statistical values (e.g., Spearman r = −0.498, 3DR ranges, TAD counts) to ensure charts and text are paper-accurate.

2. **HTML Structure Design**  
   Build semantic sections in order:  
   - Sticky bilingual nav + language toggle (中文 / EN)  
   - Hero with key metrics (12 species, 31 libraries, 5.75 B contacts)  
   - Abstract (bilingual)  
   - 01 Background  
   - 02 Project Design (species selection & phylogeny)  
   - 03 Analysis Methods (Hi-C processing, miniMDS, Phylo-HMGP, DI + HMM, 3DR, CNE) – all collapsible `<details>`  
   - 04 Results – six subsections, each headed “Figure X” with:  
     • Rebuilt Chart.js visualization (P(s) decay curves, inter-chromosomal CC/AD, A/B conservation, TAD scatter, TE correlation bars)  
     • One-to-one bullet findings pulled directly from the paper  
   - 05 Conclusions (four main takeaways + data availability)  
   - Footer with DOI, GEO accession, and “single-file HTML” note.

3. **Data & Visualization Layer**  
   Hard-code paper-derived datasets into Chart.js (no external data files).  
   - Fig.1: Multi-line P(s) plot with group filter dropdown.  
   - Fig.2: Grouped bar chart for CC & AD across three clades.  
   - Fig.3: Donut or stacked bar showing CA/CB/NC percentages + cross-tissue retention rates.  
   - Fig.4–5: Scatter (TAD number vs genome size) + highlighted human-gained boundary example.  
   - Fig.6: Bar chart of TE family correlations with contact frequency.  
   All charts responsive, with tooltips citing exact paper values and “Data source: Li et al. 2022, Fig. X”.

4. **Interactivity & Polish**  
   - Native `<details>` + CSS transitions for all method/result cards.  
   - Tailwind utility classes + custom academic styles (glassmorphism cards, monospace stats).  
   - JS: language switch (swap visible bilingual strings), print handler, smooth anchor scroll, optional dark-mode toggle.  
   - Accessibility: proper ARIA, keyboard-navigable, high-contrast text.

5. **Output & Verification**  
   Write the complete HTML to the target path.  
   Open in browser → verify: all charts render, sections collapse/expand, language toggle works, mobile responsive, print produces clean A4 layout.  
   No build step; file is immediately shareable via email, GitHub, or USB.

**Deliverable**
One polished, ~150–200 KB self-contained HTML file that researchers can open instantly, explore interactively, and cite back to the original open-access paper.

**Todos**
- [setup] Confirm exact numeric values and figure captions from PDF (already completed in prior read)
- [html] Write full inline HTML with sections 01–05
- [charts] Implement 5 Chart.js instances with paper data
- [interactivity] Add language toggle, collapse animations, print button
- [qa] Test in Chrome/Edge (desktop + mobile) and print preview

This plan produces exactly what was requested: a beautiful, information-rich, fully interactive single-file webpage strictly faithful to the scientific content.