# CLAUDE.md — Toronto Commercial Emissions Scorecard Prototype

## 🚨 ABSOLUTE RULE — READ THIS FIRST
Build EVERYTHING autonomously. NEVER ask the user anything. NEVER pause. NEVER say "should I", "would you like", "shall I", "do you want", "let me know", "please confirm". The user is GONE. Make every single decision yourself. If you hit an error, fix it and continue. If something is ambiguous, pick the better option and move on. Stop ONLY when all 4 HTML pages open correctly in a browser and all features work. Do NOT create a plan and wait — just start building immediately.

## WHAT THIS IS
A real government RFP submission prototype for the City of Toronto Commercial Emissions Scorecard (Doc5329786271, $150K CAD). It will be evaluated by City of Toronto committee members. It must be visually STUNNING — the kind of work that makes someone say "holy shit" when they open it. Think award-winning design agency quality, not developer demo.

Company: Visual Climate Inc. (Toronto-based, climate data visualization specialists)
Team: Harim Jung (Director), Phoenix Majumder (Data Architect), Anthony Davis (Data Engineer), Seonju Yeo (Design Lead), Tiana Gao (PM/QA), Rachel Chiu (Climate SME)

## THE 4 PAGES TO BUILD

### Page 1: index.html — Landing Page
Professional landing page. Three large cards linking to badge, summary, map pages. Visual Climate Inc. logo/branding at top. Subtle Toronto skyline silhouette or geometric city pattern as background decoration. Team member names in footer. "Prepared for City of Toronto — RFP Doc5329786271" subtitle. Must feel like opening a premium product — not a coding exercise.

### Page 2: badge.html — Visual Badge Generator
THE most important page. This is the core deliverable the City is buying.

5-tier rating system based on GHG intensity (kgCO₂e/m²):
- Tier 1 "Excellent" ≤20 → dark green #1B7A3D, 5 stars
- Tier 2 "Good" 20-40 → light green #6AAB2B, 4 stars
- Tier 3 "Average" 40-60 → amber #F5A623, 3 stars
- Tier 4 "Below Average" 60-80 → orange-red #E85D3A, 2 stars
- Tier 5 "Poor" >80 → red #C0392B, 1 star

Features:
- Dropdown to pick from 80 sample buildings → badge updates instantly with smooth animation
- Manual input option (name, address, type, GFA, GHG intensity)
- D3.js renders badge as SVG — large, centered, beautiful
- Badge shows: "CITY OF TORONTO" header, "COMMERCIAL EMISSIONS SCORECARD", star rating, tier label, GHG intensity number + unit, building name, property type, floor area, year 2024
- All 5 tier badges shown small below for full system overview
- Colorblind mode toggle (switches to patterns + alternative color palette)
- Download as PDF button (jsPDF + html2canvas)
- The badge must look like a REAL government energy label — think EU Energy Label meets ENERGY STAR certification. Authoritative. Clean. Trustworthy.

### Page 3: summary.html — Performance Summary Sheet
Detailed single-building analytics report with D3.js visualizations.

- Building selector dropdown at top
- Building info card (name, address, type, GFA, year) with small badge thumbnail
- D3.js histogram: GHG intensity distribution of ALL buildings with same property type. Color bars by tier. Show "YOU ARE HERE" marker for selected building. Show tier boundary vertical dashed lines. Show mean/median lines.
- D3.js semi-circle gauge: needle pointing to building's GHG intensity on a colored arc
- D3.js donut chart: energy source breakdown (electricity vs natural gas)
- Percentile text: "Your building ranks in the top X% of [type] buildings in Toronto"
- PDF download button for full summary

### Page 4: map.html — Interactive Toronto Map
D3.js geographic map of Toronto with all 80 buildings plotted.

- Fetch TopoJSON from: https://raw.githubusercontent.com/jasonicarter/toronto-geojson/master/toronto_topo.json
- Toronto neighbourhood boundaries rendered as base layer
- Each building = colored circle (color by tier)
- Hover tooltip: building name, address, type, GHG intensity, tier label
- Left sidebar with filters: checkboxes for property type + checkboxes for tier level
- Summary stats: total buildings shown, average GHG, min/max
- Zoom + pan (D3 zoom behavior)
- Colorblind mode toggle

## SAMPLE DATA — GENERATE IT YOURSELF
Create 80 realistic Toronto commercial buildings in a JS file. Use REAL Toronto building names and REAL addresses spread across Financial District, Midtown, Scarborough, Etobicoke, North York, East York, Waterfront. Use REAL lat/lng that actually place correctly on a Toronto map. Mix of property types: Office, Retail, Hotel, Multifamily Housing, Hospital, Warehouse, Mixed Use, Restaurant, Supermarket. Realistic GHG intensity ranges per type (offices 15-60, hospitals 40-100, warehouses 5-25, etc.). Spread buildings across all 5 tiers. Each building needs: id, name, address, postal code, neighbourhood, lat, lng, property type, gross floor area m², total GHG emissions kgCO₂e, GHG intensity kgCO₂e/m², electricity kWh, natural gas m³, energy star score (or null), year 2024.

## DESIGN
- City of Toronto colors: Navy #00205B, Red #EF3E42
- Tier colors: #1B7A3D, #6AAB2B, #F5A623, #E85D3A, #C0392B
- Background: #FAFBFC
- Text: #1A1A2E
- Typography: Inter (Google Fonts) for all text, JetBrains Mono (Google Fonts) for data numbers
- Design must be premium, modern, with generous whitespace
- Subtle shadows, smooth transitions, micro-interactions
- Responsive (works on desktop + tablet at minimum)

## TECH RULES
- Pure HTML/CSS/JS. NO frameworks. NO npm. NO build tools. NO bundlers.
- D3.js v7 from CDN: https://d3js.org/d3.v7.min.js
- TopoJSON from CDN: https://unpkg.com/topojson@3
- jsPDF from CDN: https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
- html2canvas from CDN: https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js
- Must work by opening index.html directly in browser (file:// protocol or any static server)

## ACCESSIBILITY — WCAG 2.1 AA (NON-NEGOTIABLE)
- Contrast ratio ≥ 4.5:1 for ALL text
- NEVER use color alone — always pair with pattern + text label
- Full keyboard navigation (Tab, Enter, Escape)
- aria-label, title, desc on all SVG elements
- Colorblind toggle on EVERY page (consistent position — top right)
- Visible focus indicators
- html lang="en"
- Semantic HTML (header, main, nav, section, footer)

## CRITICAL REMINDERS
1. Do NOT create placeholder files — write COMPLETE, WORKING code in every file
2. Do NOT ask any questions — just build
3. The badge page is the MOST important — spend the most effort there
4. Every chart must render with real data, not empty containers
5. All 4 pages must share consistent navigation, styling, and colorblind toggle
6. Test that all CDN links work
7. The TopoJSON map must actually show Toronto neighbourhoods, not a blank rectangle
8. PDF export must actually generate a downloadable PDF
9. Animations should be smooth (CSS transitions + D3 transitions)
10. This must look like it was built by a professional design team, not a weekend hackathon
