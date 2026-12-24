# Weekendev

Landing page for Weekendev. Plain HTML, CSS and JavaScript, with no build step.

## Preview

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

## Files

- `index.html`: landing page content and inline SVG icons
- `terms.html`, `privacy.html`: terms and privacy pages. The header and footer are copied from `index.html`, so change all three together
- `css/style.css`: styles. Part 1 is the base layout, Part 2 is the weekendev.com theme that overrides it
- `js/main.js`: floating call button, booking form and guarantee chart animation
- `assets/images/`: favicon (placeholder) and Google results screenshot

Fonts (Geist, Geist Mono, Instrument Serif) load from the jsDelivr CDN.

## Booking form

The form does not send anywhere yet. Set the `action` of `.bookform` in `index.html` to a form service URL such as Formspree.
