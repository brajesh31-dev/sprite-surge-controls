# Sprite Surge Controls
**Every tap a move.** An original library of reusable pixel-art UI controls, with the moving sprite as the mechanism. Each control is one dependency-free ES module.
- [Interactive gallery](https://brajesh31-dev.github.io/sprite-surge-controls/)
- [Installation](docs/INSTALL.md) · [Motion design](docs/CHOREOGRAPHY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md)

## Pilot catalog
6 of 218 planned controls, not a completed release.
| Control | Function |
|---|---|
| [Blink Switch](demo.html?control=sprite-blink-switch) | Native toggle with a reversing pixel-comet thumb |
| [Pixel Check Burst](demo.html?control=sprite-pixel-check-burst) | Native checkbox with tile-to-check sprite transformation |
| [Star Seek](demo.html?control=sprite-star-seek) | Native range with exact pixel-star movement |

| [Charge Action](demo.html?control=sprite-charge-action) | A pixel core grows only while a continuous 650ms press is held; release after charge activates once. |
| [Double Dash](demo.html?control=sprite-double-dash) | Two native presses within 1.2 seconds complete two directional dash poses and increment the actual action count. |
| [Toggle Shield](demo.html?control=sprite-toggle-shield) | Three distinct shield plates assemble with the native pressed state and split apart on reversal. |

## Use in any website
Download the one-file module and load it with `type="module"`. All sprite art and styles are included. The controls work with actual forms, keyboard, pointer and touch. No runtime libraries or external assets.

## Development
Run `npm run check`, then `npm install --ignore-scripts`, `npx playwright install chromium` and `npm test`. GitHub Actions deploys the gallery. Release will include individual and umbrella archives and GitHub Packages when verified.

MIT · Brajesh Kumar.
