# UGC Portfolio

A single-page static portfolio site for a UGC (User Generated Content) creator. Built with plain HTML/CSS/JS — no build step required.

## Structure

- `index.html` — page markup and content (About, What I Create, Why Work With Me, Work/portfolio, Services, Testimonials, Contact)
- `assets/css/styles.css` — all styling: neutral off-white/grey palette with a soft lavender accent, Archivo Black (headlines) + Mrs Saint Delafield (script accents) + Inter (body)
- `assets/js/main.js` — mobile nav toggle, scroll-reveal animations, animated stat counters, parallax hero blobs, portfolio filtering, phone-mockup video play/pause, contact form handling
- `assets/images/` — placeholder profile photo and video thumbnails (replace with real assets)

## Visual effects

- Scroll-triggered fade/slide-up reveals on every section (`.reveal` + `IntersectionObserver`)
- Animated count-up hero stats when they scroll into view
- Subtle parallax on the hero's decorative blobs
- Marquee-scrolling brand logo strip
- Phone-mockup video cards with a pulsing play button and reel-style progress bar
- Hover lift/tilt on cards, icon-circle fill transitions, and animated nav underline
- Respects `prefers-reduced-motion`

## Customizing

1. Replace `[Your Name]`, `[Your City]`, bracketed placeholders, and social/contact links in `index.html`.
2. Swap `assets/images/profile-placeholder.svg` for a real photo.
3. Replace the video thumbnails in `assets/images/` and add real `.mp4` sources to the `<video>` tags in the "Work" section (or swap in embedded TikTok/Instagram Reels).
4. Update service pricing and testimonials with real details.
5. The contact form currently only shows a confirmation message on submit — connect it to a service like [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) to actually receive messages.

## Running locally

Just open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying

Works as-is on GitHub Pages, Netlify, Vercel, or any static host — no build step needed.
