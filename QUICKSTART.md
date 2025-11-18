# Plainfield Luminary Program - Quick Start Guide

## ✅ Project Setup Complete!

Your new Plainfield Luminary Program website is ready to go!

## 🚀 What's Been Created

### Core Files
- ✅ Full Astro 5 + TypeScript setup
- ✅ Tailwind CSS with custom luminary theme colors
- ✅ All configuration files (astro.config.mjs, tailwind.config.mjs, tsconfig.json)
- ✅ ESLint configuration

### Pages
- ✅ **Home** (`/`) - Hero section, mission statement, featured content
- ✅ **About** (`/about`) - Organization story, mission, and how it works
- ✅ **Donate** (`/donate`) - Donation information and methods
- ✅ **Contact** (`/contact`) - Contact information and social media
- ✅ **Blog** (`/blog`) - News and updates listing + individual post pages
- ✅ **Events** (`/events`) - Event listings + individual event pages
- ✅ **Stories** (`/stories`) - Impact stories + individual story pages

### Components
- ✅ Header with navigation and theme toggle
- ✅ Footer with social links
- ✅ Container for consistent max-width
- ✅ ArrowCard for blog/event/story links
- ✅ FormattedDate component
- ✅ BackToPrev and BackToTop navigation
- ✅ Head component with full SEO meta tags
- ✅ PageLayout with particle background effects

### Content Collections
- ✅ **Blog** - Type-safe blog posts with MDX support
- ✅ **Events** - Event listings with location, time, and registration URLs
- ✅ **Stories** - Impact stories showcasing community support

### Features
- ✅ Light/Dark theme toggle with localStorage persistence
- ✅ Animated particle backgrounds (candle flame theme - orange/gold/yellow)
- ✅ Fade-in animations on page elements
- ✅ SEO optimization (meta tags, Open Graph, Twitter cards)
- ✅ RSS feed at `/rss.xml`
- ✅ Automatic sitemap generation
- ✅ Responsive design (mobile-first)
- ✅ robots.txt

### Sample Content
- ✅ 1 welcome blog post
- ✅ 1 sample event (Annual Luminary Night 2024)
- ✅ 1 impact story (The Johnson Family)

## 🎨 Theme Colors

The site uses custom "luminary" themed colors:
- **Orange** (#FF6B35) - Primary CTA buttons, links
- **Gold** (#F7931E) - Accents
- **Yellow** (#FDC830) - Highlights
- **Cream** (#FFF8DC) - Background accents

## 🏃‍♂️ Getting Started

### 1. Start Development Server
```bash
npm run dev
```
Visit http://localhost:4321

### 2. View Your Site
The dev server is currently running! Open your browser to:
- **Home**: http://localhost:4321/
- **About**: http://localhost:4321/about
- **Donate**: http://localhost:4321/donate
- **Events**: http://localhost:4321/events
- **Blog**: http://localhost:4321/blog
- **Stories**: http://localhost:4321/stories
- **Contact**: http://localhost:4321/contact

### 3. Customize Content

#### Update Site Information
Edit `src/consts.ts` to update:
- Organization name and email
- Social media links
- Page metadata

#### Add Blog Posts
Create a new folder in `src/content/blog/`:
```
src/content/blog/my-post/index.md
```

#### Add Events
Create a new folder in `src/content/events/`:
```
src/content/events/my-event/index.md
```

#### Add Impact Stories
Create a new folder in `src/content/stories/`:
```
src/content/stories/my-story/index.md
```

### 4. Update Social Media Links
Edit the social media URLs in `src/consts.ts`:
```typescript
export const SOCIALS: Socials = [
  {
    NAME: "Facebook",
    HREF: "https://facebook.com/YOUR_PAGE",
    ICON: "/icons/facebook.svg",
  },
  // ... update other links
];
```

### 5. Update Contact Information
Edit `src/pages/contact.astro` to add:
- Your actual mailing address
- Any additional contact methods

### 6. Update Donation Information
Edit `src/pages/donate.astro` to add:
- Your actual PayPal email
- Your Venmo username
- Mailing address for checks
- Any other donation methods

## 📝 Next Steps

### Content
1. ✏️ Write more blog posts about your programs and events
2. 📅 Add upcoming events (fundraisers, luminary nights, volunteer opportunities)
3. 💝 Share more impact stories from the community
4. 📸 Add images to your content (place in `public/images/`)

### Customization
1. 🎨 Add your logo to `public/` and update the Header component
2. 🖼️ Create an Open Graph image (`public/og-image.png`, 1200x630px)
3. 📱 Add a favicon (`public/favicon.ico`)
4. 🎭 Customize colors in `tailwind.config.mjs` if desired

### Functionality
1. 💰 Integrate payment processing (Stripe, PayPal, etc.) on the donate page
2. 📧 Add a contact form (consider services like Formspree or Netlify Forms)
3. 📊 Add analytics (Google Analytics, Plausible, etc.)
4. 🔔 Add email newsletter signup (Mailchimp, ConvertKit, etc.)

## 🚀 Deployment

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Deploy! (automatic builds on every push)

### Option 2: Netlify
1. Push your code to GitHub
2. Go to https://netlify.com
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `dist`

### Option 3: Other Static Hosts
Build command: `npm run build`
Output directory: `dist`

## 📚 Documentation

- **Astro**: https://docs.astro.build
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Content Collections**: https://docs.astro.build/en/guides/content-collections/
- **MDX**: https://mdxjs.com

## 🆘 Need Help?

If you encounter issues:
1. Check the console for error messages
2. Review the Astro documentation
3. Make sure all dependencies are installed (`npm install`)
4. Try clearing the cache (`.astro/` folder) and rebuilding

## 🎉 You're All Set!

Your Plainfield Luminary Program website is ready to light up the web! Start customizing the content to match your organization's needs and deploy when you're ready.

**Light & Unite Plainfield!** 🕯️✨
