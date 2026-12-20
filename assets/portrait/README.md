# Portrait assets

No personal photo has been supplied yet, so the hero shows an abstract,
non-human placeholder. Do not treat it as a likeness.

When portrait assets are ready, keep the original and the approved character
as separate files in this directory:

- `original-photo.jpg` — source photo, retained for future replacement.
- `character.webp` — final transparent character cutout used on the site.

The hero image is configured in `index.html` on `.hero-portrait` using
`data-portrait-src`. Set it to `assets/portrait/character.webp` to display the
character. The SVG placeholder remains the fallback if that image is
unavailable. The site has no admin dashboard or upload endpoint; this static
file path is the current image configuration.
