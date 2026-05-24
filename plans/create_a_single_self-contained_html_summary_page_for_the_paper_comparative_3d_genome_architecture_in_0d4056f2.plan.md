---
name: Create a single self-contained HTML summary page for the paper "Comparative 3D genome architecture in vertebrates" based on the detailed bilingual interactive specification.
overview: Generate one HTML file (3d-genome-vertebrates-comparative.html) in the workspace root that presents the full paper summary in researcher-oriented bilingual format, with interactive folding sections, Chart.js visualizations exactly matching Figures 1-6, smooth animations, and print-friendly styling. No external dependencies beyond CDNs for Tailwind and Chart.js.
todos:
  - id: plan-html-structure
    content: "Define exact section order and bilingual headings: Hero + Abstract, Background, Project Design, Methods (with 4 collapsible details), Results (Fig 1-6 interactive charts + findings), Conclusions."
    status: pending
  - id: data-extraction
    content: Hard-code all quantitative data (P(s) slopes, CC/AD values, TAD counts, 3DR values, TE correlations, Phylo-HMGP percentages, etc.) directly from the PDF into Chart.js datasets and tables.
    status: pending
  - id: interactive-features
    content: Implement language toggle (zh/en), species filters on charts, native <details> folding with Tailwind transitions, IntersectionObserver scroll fade-ins, and window.print() export.
    status: pending
  - id: styling-and-assets
    content: Use inline Tailwind CSS 3 + custom academic styles (glassmorphism, genome-grid background, metric cards). Include responsive grid, 4 Chart.js canvases, and monospace data labels.
    status: pending
  - id: file-placement
    content: Write the complete HTML to c:\Users\81899\test\3d-genome-vertebrates-comparative.html as a single ~15-20 KB self-contained file ready for sharing or offline use.
    status: pending
isProject: false
---

Create a single self-contained HTML summary page for the paper "Comparative 3D genome architecture in vertebrates" based on the detailed bilingual interactive specification.