# Halloween Streaming Landing Page

A premium, cinematic Halloween-themed streaming platform landing page built with React, Vite, and Tailwind CSS. This full-page experience combines the aesthetics of horror posters, streaming service UI, and immersive seasonal atmosphere.

## 🎃 Features

- **Cinematic Hero Showcase**: Giant condensed typography, atmospheric layering, and creature silhouette composition
- **Halloween Spotlight**: 4-column grid of featured horror titles with premium card design
- **Curated Collections**: Thematic content collections (Haunted Forest, Ritual Night, etc.)
- **Secondary Hero Banner**: Candlelit séance-themed showcase with contrasting mood
- **What's Next Panel**: Floating recommendation module with premium UI
- **Responsive Design**: Desktop, tablet, and mobile optimized layouts
- **Smooth Animations**: Subtle Framer Motion transitions and fog/glow effects
- **Custom Tailwind Theme**: Extended color palette with Halloween-specific tokens
- **Accessibility**: Semantic HTML, focus states, reduced motion support

## 🛠️ Tech Stack

- **React 18.3** - UI framework
- **Vite 5.0** - Build tool and dev server
- **Tailwind CSS 3.3** - Utility-first styling
- **Framer Motion 10** - Smooth animations
- **Lucide React 0.344** - Icon library

## 📦 Project Structure

```
halloween-streaming-page/
├─ package.json                  # Dependencies and scripts
├─ vite.config.js                # Vite configuration
├─ tailwind.config.js            # Tailwind theme customization
├─ postcss.config.js             # PostCSS plugins
├─ index.html                    # HTML entry point
├─ src/
│  ├─ main.jsx                   # React entry point
│  ├─ App.jsx                    # Main app component
│  ├─ index.css                  # Global styles and utilities
│  ├─ data/
│  │  └─ halloweenContent.js    # Content and copy
│  └─ components/
│     ├─ Header.jsx              # Navigation and search header
│     ├─ HeroShowcase.jsx        # Main hero section
│     ├─ HalloweenSpotlight.jsx  # Featured titles grid
│     ├─ CollectionsSection.jsx  # Curated collections
│     ├─ SecondaryHero.jsx       # Candlelit secondary hero
│     ├─ CTAButtons.jsx          # Play, Trailer, Favorites buttons
│     ├─ WhatsNextPanel.jsx      # Recommendation module
│     ├─ RecommendationCard.jsx  # Individual recommendation card
│     ├─ FeaturedMeta.jsx        # Metadata display (year, rating, etc.)
│     └─ Footer.jsx              # Footer with branding and links
└─ README.md                     # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn installed

### Installation

1. **Navigate to project directory**:
   ```bash
   cd halloween-streaming-page
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```
   The page will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Color Palette

The Tailwind theme extends with Halloween-specific colors:

- **Voids**: `void` (#0a0a0a), `void2` (#1a1a1a), `void3` (#2d2d2d)
- **Fog/Cold**: `fog`, `fog2`, `swamp`, `swamp2`
- **Warmth**: `ember`, `pumpkin`, `candle` (gold)
- **Accents**: `bone` (off-white), `blood`, `moon`, `cyan`, `toxic`

### Typography

- **Display**: Bebas Neue (condensed, dramatic, cinematic)
- **Body**: System sans-serif (clean, readable, accessible)

### Components

All components follow Tailwind's component classes:
- `.premium-button-*` - CTA button variants
- `.badge-*` - Badge and label styles
- `.framed-section` - Rounded bordered containers
- `.hero-title` - Large display headings
- `.description-text` - Body text with proper opacity

## ✨ Key Features Explained

### 1. Hero Showcase
The main hero includes:
- Large stacked title with shadow effects
- Atmospheric background gradients (forest/fog mood)
- Creature silhouette area with animated eye emoji
- Metadata display (year, rating, duration, genre)
- CTA buttons (Play, Watch Trailer, Add to Favorites)
- Floating "What's Next?" recommendation panel
- Animated scroll indicator

### 2. Spotlight Section
Grid of 4 featured Halloween titles with:
- Individual gradient overlays (pumpkin, blood, cyan, candle colors)
- Badges indicating status (NEW, STREAMING NOW, COMING SOON)
- Full descriptive text and metadata
- Play button overlay
- Hover scale effect

### 3. Collections
5 curated themed collections:
- Haunted Forest (cold, foggy mood)
- Ritual Night (mystical purple mood)
- Graveyard Laughs (dark, comedic)
- Monster Hunt (predatory, forest mood)
- Candlelight Horror (warm, intimate horror)

Each shows featured titles, title count, and distinct gradient background.

### 4. Secondary Hero
Contrasting candlelit séance themed section:
- Ritual circle silhouette effect
- Warm candle glow animation
- Opposite layout (right-aligned visuals)
- Different badge and CTA styling
- Maintains cinematic atmosphere

### 5. Footer
Premium branded closing with:
- Festive Halloween message
- Brand statement and tagline
- Navigation links (Browse, My List, New & Hot, Help)
- Social media icons
- Privacy/Terms links
- Legal copy and decorative emojis

## 🎬 Animations

The page uses Framer Motion for subtle, cinematic motion:

- **Fade-in on load**: Content staggered entrance
- **Fog drift**: Animated opacity pulses on background elements
- **Card hover**: Scale and shadow lift on spotlight cards
- **Floating glow**: Pulsing light effects on hero sections
- **Scroll indicator**: Bouncing arrow animation
- **Hover movements**: Smooth icon and text color transitions

All animations respect `prefers-reduced-motion` for accessibility.

## 📱 Responsive Breakpoints

- **Mobile** (< 640px): Single column, stacked components
- **Tablet** (640px - 1024px): 2-column grids, optimized spacing
- **Desktop** (> 1024px): Full 4-column grids, side-by-side layouts

The hero title scales from 4xl on mobile to 7xl on desktop while maintaining impact.

## 🔧 Customization

### Changing Content

Edit `src/data/halloweenContent.js`:
- Modify featured titles, descriptions, metadata
- Update spotlight items and collections
- Change footer links and social accounts
- Update recommendations in whatsNext array

### Modifying Colors

In `tailwind.config.js`, extend the colors section:
```javascript
colors: {
  'custom-color': '#hexcode',
}
```

Then use in components: `className="bg-custom-color"`

### Adding Images

Replace placeholder gradients and silhouettes with real images:
- Update hero background: `HeroShowcase.jsx` line ~35
- Update secondary hero: `SecondaryHero.jsx` line ~65
- Update spotlight cards: `HalloweenSpotlight.jsx` line ~80

### Modifying Fonts

In `tailwind.config.js`, update the fontFamily section:
```javascript
fontFamily: {
  display: ['Your Font Name', 'fallback'],
}
```

## 🌙 Dark Mode

The entire page is built in dark mode by default. The `index.css` sets the body background to a void gradient. No additional dark mode toggle is needed.

## ♿ Accessibility

- Semantic HTML5 structure
- One `<h1>` hero title
- Proper heading hierarchy (h2, h3, h4)
- Accessible button and link states
- Focus visible on interactive elements
- Alt text prepared for image areas
- Sufficient color contrast (WCAG AA)
- Support for `prefers-reduced-motion`

## 🐛 Troubleshooting

### Styles not showing?
Ensure Tailwind CSS is properly configured:
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Fonts not loading?
The Bebas Neue font is loaded from Google Fonts in `index.html`. Check internet connectivity.

### Animations stuttering?
Ensure you have sufficient GPU resources. Reduce animation complexity by removing Framer Motion instances if needed.

### Build errors?
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📄 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## 📜 License

This project is provided as-is for Halloween-themed streaming platform use. Modify and extend as needed for your brand.

## 🤝 Contributing

Feel free to extend and customize this template:
1. Add real images and assets
2. Implement backend API calls for dynamic content
3. Add user authentication and profiles
4. Create additional page routes
5. Add video player integration

---

**Built with 🎃 and spooky vibes for the best Halloween streaming experience.**
