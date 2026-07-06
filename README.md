# Salesway — Sales Management Dashboard

A dark-themed sales management dashboard concept built with pure HTML, CSS and vanilla JavaScript. Designed for 1920x1080 screens with responsive fallbacks for smaller viewports.

![Tech](https://img.shields.io/badge/HTML5-CSS3-JS?style=flat-square&label=Stack&color=A9DFD8)

## Overview

The interface visualizes daily sales performance in a single screen:

- **Today's Sales** — total sales, orders, products sold and new customers with daily change indicators
- **Level** — volume vs. service comparison chart
- **Top Products** — product ranking table with popularity bars and sales share badges
- **Customer Fulfilment** — last month vs. this month trend comparison
- **Earnings** — total expense summary with an 80% profit gauge
- **Visitor Insights** — monthly visitor trend with highlighted data point

## Features

- Fixed sidebar navigation with active state switching
- Search bar with `/` keyboard shortcut focus
- Hover states and smooth micro-transitions across cards and controls
- Fluid CSS Grid layout that preserves the original design proportions
- Vector chart assets — crisp at any resolution
- Zero dependencies, zero build step

## Getting Started

No build tools required. Clone and open:

```bash
git clone https://github.com/dr4gan0x/sales-management-dashboard.git
cd sales-management-dashboard
```

Then open `index.html` in your browser, or serve it locally:

```bash
npx serve .
```

## Project Structure

```
├── index.html          # Page markup
├── css/
│   └── styles.css      # Design tokens, layout, components
├── js/
│   └── main.js         # Navigation & search interactions
└── assets/             # Icons, charts and images
```

## Design Reference

Layout and visual style are based on the [Sales Management Dashboard (Community)](https://www.figma.com/design/vm0ACLwvLjxnvf3YM1DpUv/Sales-Management-Dashboard--Community-) design on Figma, adapted to a full-screen 1920x1080 concept.

## License

MIT
