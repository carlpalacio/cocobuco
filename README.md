# Cocobuco website

Static, information-only brand site. No build step: `index.html`, `css/styles.css`, `js/main.js`.

- **Colors, fonts, spacing, motion:** all in `:root` at the top of `css/styles.css`.
- **Hero crop:** `--hero-focus-mobile` / `--hero-focus-desktop` in `:root` (e.g. `50% 45%`) move the engraved word to the optical center.
- **How It's Made photos are shown black-and-white** by the `.is-bw` class in `index.html`. Remove it to show them in color.
- **Preview locally:** `python3 dev-server.py` then open http://localhost:4173 (it turns off browser caching, so replaced photos show right away)

## Files to add

Any missing file shows a labeled placeholder (or the Fredoka "cocobuco" text for logos) until you add it.

### Logo — `assets/brand/`
| File | Used in |
|---|---|
| `logo-green.png` | Nav (top left) |
| `logo-white.png` | Footer (big, on deep green) |
| `icon-coconut.png` | Favicon + Apple touch icon (square, at least 512×512) |

### Photos — `assets/photos/`
All photo slots are filled with photos from @cocobucoph (posts and the Christmas gift-box reel).
To swap one, drop a new file with the same name (e.g. `hero-husk.jpg`) into `assets/photos/` and run `./optimize-images.sh`.
It makes `-800`, `-1600` and `-2400` sizes. Untouched sources live in `assets/photos/originals/`. Don't upload that folder when deploying.

| File | Section | Source |
|---|---|---|
| `hero-husk.jpg` | Hero | Engraved coconuts on ice, Dec 5 post (cropped on the stamp) |
| `card-coconut.jpg` | Band card "The Coconut" | Engraved coconut with straw, Dec 5 post |
| `card-harvest.jpg` | Band card "Harvested by Hand" | Palm grove, Oct 19 post (cropped above the caption) |
| `card-giftbox.jpg` | Band card "Gift Boxes" | Frame from the gift-box reel |
| `manifesto-coconut.jpg` | Under the manifesto | Coconut on the boat, Dec 5 post |
| `how-01` … `how-04` | From the tree to you (shown B&W) | Oct 19 + Dec 5 posts |
| `event-01` … `event-05` | Events grid | Nov 23 café collab + Nov 1 post |
| `gift-01`, `gift-02` | Gifting | Frames from the gift-box reel |
| `help-bg.jpg` | Help block | Sailboat, Nov 1 post |

## Open TODOs
- Live at https://cocobuco.onsiteph.com (GitHub Pages, repo carlpalacio/cocobuco). Push to `main` to update.
