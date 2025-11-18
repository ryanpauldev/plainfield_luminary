# Plainfield Luminary Program Website

A modern, community-focused website for the Plainfield Luminary Program (PLP) — a 501(c)3 nonprofit organization dedicated to lighting and uniting Plainfield through holiday luminaries while supporting local people in need.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Features

- ✅ Built with Astro 5 + TypeScript
- ✅ Tailwind CSS styling with custom luminary theme colors
- ✅ Dark/Light theme toggle
- ✅ MDX blog, events, and impact stories
- ✅ Animated particle backgrounds (candle flames theme)
- ✅ SEO optimization
- ✅ RSS feed
- ✅ Automatic sitemap
- ✅ Responsive design
- ✅ Accessibility focused

## 🛠️ Technologies

- **Framework**: Astro 5
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Content**: MDX with content collections
- **Animations**: CSS + tsParticles
- **Icons**: SVG

## 📁 Project Structure

```
plainfield_luminary/
├── src/
│   ├── components/      # Reusable UI components
│   ├── content/         # Blog, events, and stories (MDX)
│   │   ├── blog/
│   │   ├── events/
│   │   └── stories/
│   ├── layouts/         # Page layouts
│   ├── lib/             # Utility functions
│   ├── pages/           # File-based routing
│   ├── styles/          # Global CSS
│   ├── consts.ts        # Site configuration
│   └── types.ts         # TypeScript types
├── public/              # Static assets
└── astro.config.mjs     # Astro configuration
```

## 💻 Development Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Install dependencies                             |
| `npm run dev`             | Start dev server at `localhost:4321`             |
| `npm run build`           | Build production site to `./dist/`               |
| `npm run preview`         | Preview production build locally                 |
| `npm run lint`            | Run ESLint                                       |

## 📝 Adding Content

### Blog Posts

Create a new folder in `src/content/blog/`:

```markdown
---
title: "Your Post Title"
description: "Post description"
date: "2024-11-18"
draft: false
author: "Author Name"
---

Your content here...
```

### Events

Create a new folder in `src/content/events/`:

```markdown
---
title: "Event Name"
description: "Event description"
date: "2024-12-15"
location: "Event Location"
time: "6:00 PM - 9:00 PM"
registrationURL: "https://..."
---

Event details...
```

### Impact Stories

Create a new folder in `src/content/stories/`:

```markdown
---
title: "Story Title"
description: "Story description"
date: "2024-11-18"
author: "Author Name"
---

Story content...
```

## 🎨 Theme Colors

The site uses custom luminary-themed colors:

- **Orange**: `#FF6B35` - Primary CTA color
- **Gold**: `#F7931E` - Accent color
- **Yellow**: `#FDC830` - Highlight color
- **Cream**: `#FFF8DC` - Background accent

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Deploy!

### Other Platforms

Build command: `npm run build`
Output directory: `dist`

## 📱 Social Media

Update social media links in `src/consts.ts`:

```typescript
export const SOCIALS: Socials = [
  {
    NAME: "Facebook",
    HREF: "https://facebook.com/plainfieldluminary",
    ICON: "/icons/facebook.svg",
  },
  // ...
];
```

## 🔧 Configuration

### Site Settings

Edit `src/consts.ts` to update:
- Site name and email
- Number of items shown on homepage
- Page metadata and descriptions
- Social media links

### Astro Config

Edit `astro.config.mjs` to:
- Change site URL
- Modify integrations
- Adjust build settings

## 📄 License

Copyright © 2024 Plainfield Luminary Program. All rights reserved.

## 🙏 Acknowledgments

Built with:
- Astro framework
- Tailwind CSS
- tsParticles
- Vercel for hosting

---

**Light & Unite Plainfield** 🕯️✨
