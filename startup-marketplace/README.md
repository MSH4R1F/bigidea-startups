# 🚀 Startup Marketplace Explorer

A modern, interactive Next.js application for browsing and analyzing startups from TrustMRR and Acquire.com marketplaces.

## Features

- **1,153+ Startups**: Browse startups from both TrustMRR (535) and Acquire.com (618)
- **Advanced Filtering**: Search by name, category, platform, country
- **Detailed Analytics**: View revenue, profit, asking price, and multiples
- **Market Insights**: Key insights from comprehensive market analysis
- **Responsive Design**: Clean, minimalistic UI that works on all devices
- **Dark Mode Support**: Automatic dark mode based on system preferences

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Client-side filtering** - Fast, interactive search

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Data Sources

The application uses data scraped from:
- **TrustMRR**: 535 startups (AI-heavy, micro-SaaS focused)
- **Acquire.com**: 618 startups (SaaS, eCommerce, Agencies)

## Key Insights

- **TrustMRR**: Median revenue $478, focused on AI tools and early-stage products
- **Acquire.com**: Median revenue $153K, median profit $63K, more established businesses
- **Valuation Range**: From $18 to $300M asking prices
- **Categories**: SaaS, AI, Ecommerce, Agencies, Mobile, and more

## Project Structure

```
startup-marketplace/
├── app/
│   ├── components/
│   │   ├── StartupCard.tsx    # Individual startup card
│   │   ├── Filters.tsx         # Search and filter controls
│   │   ├── Modal.tsx           # Detailed startup view
│   │   ├── Stats.tsx           # Statistics dashboard
│   │   └── Insights.tsx        # Market insights
│   ├── page.tsx                # Main page
│   ├── layout.tsx              # App layout
│   ├── types.ts                # TypeScript types
│   └── globals.css             # Global styles
└── public/
    └── data/
        ├── acquire_startups.json
        └── trustmrr_startups.json
```

## Build for Production

```bash
npm run build
npm start
```

## License

This project is for educational and analysis purposes.

