# Aquenok

Full 3D marketing website for Aquenok — an AI infrastructure platform. Built with a deep purple / black / white design language, Three.js 3D scene on the homepage, and smooth Framer Motion page transitions.

## Pages

- **Home** — 3D hero scene, features, how it works, stats, testimonials, CTA
- **About** — Mission, values, team, company timeline
- **Pricing** — Monthly/annual toggle, plan comparison table, FAQ accordion
- **Blog** — Featured post, filterable post grid, newsletter signup

## Stack

| Layer | Tech |
|-------|------|
| Framework | React 18 + Vite |
| 3D | Three.js, React Three Fiber, @react-three/drei |
| Animations | Framer Motion |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Fonts | Space Grotesk (headings), Inter (body) |

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build
```

## AWS Deployment (S3 + CloudFront)

```bash
# Build
npm run build

# Sync to S3
aws s3 sync dist/ s3://YOUR_BUCKET_NAME --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

For a CloudFront SPA setup, set the default root object to `index.html` and add a custom error response for 403/404 → `index.html` with HTTP 200.
