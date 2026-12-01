# UGC Portfolio & Media Kit

Two single-page static sites for a UGC (User Generated Content) creator — a portfolio and a brand-facing media kit. Built with plain HTML/CSS/JS — no build step required.

## Structure

### Portfolio (`index.html`)
- `index.html` — page markup and content (About, What I Create, Why Work With Me, Work/portfolio, Services, Testimonials, Contact)
- `assets/css/styles.css` — all styling: neutral off-white/grey palette with a soft lavender accent, Archivo Black (headlines) + Mrs Saint Delafield (script accents) + Inter (body)
- `assets/js/main.js` — mobile nav toggle, scroll-reveal animations, animated stat counters, parallax hero blobs, portfolio filtering, phone-mockup video play/pause, contact form handling
- `assets/images/` — placeholder profile photo and video thumbnails (replace with real assets)

### Media Kit (`media-kit.html`)
- `media-kit.html` — page markup and content (Hero, About, Stats, Brands + Reviews, Previous Collabs, Video Analytics, Camera Roll, Contact)
- `assets/css/media-kit.css` — styling: same neutral palette, with a pink-to-lavender gradient applied to script accent words (Archivo Black + Mrs Saint Delafield + Playfair Display Italic + Inter), rectangular black CTA buttons
- `assets/js/media-kit.js` — nav toggle, scroll-reveal animations, collab category filter chips, video play/pause, inquiry form handling
- `assets/images/mediakit/` — placeholder hero/about collage images, brand-call photo grid, video thumbnails, and analytics screenshots (replace with real assets)

## Visual effects

- Scroll-triggered fade/slide-up reveals on every section (`.reveal` + `IntersectionObserver`)
- Animated count-up hero stats when they scroll into view
- Subtle parallax on the hero's decorative blobs
- Marquee-scrolling brand logo strip
- Phone-mockup video cards with a pulsing play button and reel-style progress bar
- Hover lift/tilt on cards, icon-circle fill transitions, and animated nav underline
- Respects `prefers-reduced-motion`

## Customizing

### Portfolio
1. Replace `[Your Name]`, `[Your City]`, bracketed placeholders, and social/contact links in `index.html`.
2. Swap `assets/images/profile-placeholder.svg` for a real photo.
3. Replace the video thumbnails in `assets/images/` and add real `.mp4` sources to the `<video>` tags in the "Work" section (or swap in embedded TikTok/Instagram Reels).
4. Update service pricing and testimonials with real details.
5. The contact form currently only shows a confirmation message on submit — connect it to a service like [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) to actually receive messages.

### Media Kit
1. Swap the placeholder images in `assets/images/mediakit/` for real photos, brand-gifted product shots, and video thumbnails.
2. Add real `.mp4` sources to the `<video>` tags in the "Previous Collabs" section, and set each card's `data-category` to match its filter chip (haircare/makeup/skincare/fashion/lifestyle).
3. Swap the `analytics-*.svg` placeholders for real TikTok/Instagram analytics screenshots in the "Video Analytics" section.
4. Update stats, brand names, and testimonials as your numbers and collaborations grow.
5. Same as the portfolio — connect the inquiry form to Formspree/EmailJS to actually receive submissions.

## Running locally

Just open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying

Works as-is on GitHub Pages, Netlify, Vercel, or any static host — no build step needed.
