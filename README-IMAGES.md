# Image asset mapping

All photos live in `public/images/hero-images/`.
Every image is registered in `src/data/images.js`. To add a photo:
1. Copy the file into `public/images/hero-images/` using the filename listed in the `file` field.
2. Set `available: true` for that entry. It will then appear in the hero slider, galleries, events and cards automatically.

Until an image is available, cards show a branded icon panel (no placeholder text) and galleries simply omit it.
