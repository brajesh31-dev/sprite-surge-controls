# Sprite Surge Controls
**Every tap a move.** An original library of reusable pixel-art UI controls, with the moving sprite as the mechanism. Each control is one dependency-free ES module.
- [Interactive gallery](https://brajesh31-dev.github.io/sprite-surge-controls/)
- [Installation](docs/INSTALL.md) · [Motion design](docs/CHOREOGRAPHY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md)

## Pilot catalog
87 of 218 planned controls, not a completed release.
| Control | Function |
|---|---|
| [Blink Switch](demo.html?control=sprite-blink-switch) | Native toggle with a reversing pixel-comet thumb |
| [Pixel Check Burst](demo.html?control=sprite-pixel-check-burst) | Native checkbox with tile-to-check sprite transformation |
| [Star Seek](demo.html?control=sprite-star-seek) | Native range with exact pixel-star movement |

| [Charge Action](demo.html?control=sprite-charge-action) | A pixel core grows only while a continuous 650ms press is held; release after charge activates once. |
| [Double Dash](demo.html?control=sprite-double-dash) | Two native presses within 1.2 seconds complete two directional dash poses and increment the actual action count. |
| [Toggle Shield](demo.html?control=sprite-toggle-shield) | Three distinct shield plates assemble with the native pressed state and split apart on reversal. |

| [Heart Favorite](demo.html?control=sprite-heart-favorite) | A cracked pixel heart assembles as the native favorite toggle changes. |
| [Save Crystal](demo.html?control=sprite-save-crystal) | The pixel crystal deposits into its slot when the bookmark is saved and withdraws on reversal. |
| [Mute Echo](demo.html?control=sprite-mute-echo) | Stepped pixel waves retract into silence on the actual mute preference. |

| [Lock Cell](demo.html?control=sprite-lock-cell) | A pixel latch slides into the case when the real local lock preference is enabled. |
| [Undo Warp](demo.html?control=sprite-undo-warp) | A backwards pixel warp steps through actual local history until its first value. |
| [Redo Portal](demo.html?control=sprite-redo-portal) | A forward pixel portal steps through actual redo history until its final value. |

| [Visibility Lens](demo.html?control=sprite-visibility-lens) | Pixel eyelids separate to reveal actual slotted details and close on reversal. |
| [Pin Badge](demo.html?control=sprite-pin-badge) | A pixel pin drives into a paper tile as the real pinned preference is selected. |
| [Notification Bell](demo.html?control=sprite-notification-bell) | The pixel bell swings and the damper retracts when the real notification preference is enabled. |

| [Pause Frame](demo.html?control=sprite-pause-frame) | A real frame index advances only while the native play preference is active and remains frozen on pause. |
| [Copy Rune](demo.html?control=sprite-copy-rune) | A pixel copy tile moves only after the actual clipboard write succeeds, with a visible failure state. |
| [Confirm Gate](demo.html?control=sprite-confirm-gate) | Pixel doors part after a real confirmation; the same control reverses it. |

| [Cancel Flick](demo.html?control=sprite-cancel-flick) | The pending tile flicks away when canceled; restoring the action reverses the mechanism. |
| [Reload Ring](demo.html?control=sprite-reload-ring) | Pixel arrows rotate on actual native refresh activation and emit an event containing the count. |
| [Retry Spark](demo.html?control=sprite-retry-spark) | The sprite charges while a supplied async operation is running, then reports its real outcome. |

| [Expand Tile](demo.html?control=sprite-expand-tile) | Pixel corners spread with a real slotted disclosure panel. |
| [Collapse Tile](demo.html?control=sprite-collapse-tile) | Two pixel plates compress when real details are collapsed and expand when restored. |
| [Motion Preference](demo.html?control=sprite-motion-preference) | Pixel speed lines retract with an actual local reduced-motion preference. |

| [Privacy Pixel](demo.html?control=sprite-privacy-pixel) | The actual displayed text is masked by pixel blocks and revealed as the blocks break apart. |
| [Online Status](demo.html?control=sprite-online-status) | A pixel marker travels between native online, away and busy availability options. |
| [Select All](demo.html?control=sprite-select-all) | Three pixel cells assemble according to actual individual and mixed checkbox selections. |

| [Mixed Checkbox](demo.html?control=sprite-mixed-checkbox) | Pixel strokes represent the actual three native checkbox states: mixed, checked and unchecked. |
| [Active Tab Toggle](demo.html?control=sprite-active-tab-toggle) | A pixel cursor moves to the actual selected tab; arrow keys switch real panels. |
| [Focus Mode](demo.html?control=sprite-focus-mode) | Pixel corners converge as secondary slotted information is hidden by a real local focus preference. |

| [Element Radio](demo.html?control=sprite-element-radio) | Three original pixel elemental poses move with actual native radio selection. |
| [Color Swatch](demo.html?control=sprite-color-swatch) | A pixel marker lands under the selected real hex color. |
| [Three-way Switch](demo.html?control=sprite-three-way-switch) | A pixel carrier travels to the exact native low, auto or high selection. |

| [Segmented Gauge](demo.html?control=sprite-segmented-gauge) | Pixel segments rise to the actual native Eco, Balanced or Max choice. |
| [Dropdown Token](demo.html?control=sprite-dropdown-token) | The selected original token sprite swaps only as the native select value changes. |
| [Rating Hearts](demo.html?control=sprite-rating-hearts) | Five pixel hearts fill and rise exactly to the native radio rating. |

| [Half-Star Rating](demo.html?control=sprite-half-star-rating) | Five original pixel stars fill according to a native half-step range. |
| [Compass Direction](demo.html?control=sprite-compass-direction) | A pixel compass needle pivots to the exact native cardinal choice. |
| [Anchor Grid](demo.html?control=sprite-anchor-grid) | A pixel reticle travels between nine actual native anchor choices. |

| [Choice Chips](demo.html?control=sprite-choice-chips) | Original pixel effect chips lift into the actual independent native selection set. |
| [Select Counter](demo.html?control=sprite-select-counter) | Three pixel inventory slots track a bounded native selection, disabling unavailable options. |
| [Category Filter](demo.html?control=sprite-category-filter) | Actual category choice filters local examples and matching pixel tiles appear. |

| [Theme Choice](demo.html?control=sprite-theme-choice) | A pixel sun or moon travels as the actual local palette changes, including system auto mode. |
| [Font Choice](demo.html?control=sprite-font-choice) | The actual local typeface switches with a stepped pixel reveal; no external fonts. |
| [Language Selector](demo.html?control=sprite-language-selector) | The native locale changes the actual example language while a pixel globe pivots. |

| [Currency Selector](demo.html?control=sprite-currency-selector) | A pixel coin flips with actual currency formatting of a supplied amount, not conversion. |
| [Unit Selector](demo.html?control=sprite-unit-selector) | A pixel ruler changes spacing as the actual canonical length is converted between units. |
| [Sort Direction](demo.html?control=sprite-sort-direction) | A pixel direction marker reverses and real local values are sorted in the corresponding order. |

| [Priority Choice](demo.html?control=sprite-priority-choice) | Pixel chevrons rise with the actual low, normal or high native priority choice. |
| [Status Picker](demo.html?control=sprite-status-picker) | A pixel status tile snaps between actual draft, review and complete state. |
| [Mood Choice](demo.html?control=sprite-mood-choice) | Three original pixel expressions lift with the actual mood selection. |

| [Icon Picker](demo.html?control=sprite-icon-picker) | Original pixel glyphs move as the actual native icon choice changes. |
| [Emblem Choice](demo.html?control=sprite-emblem-choice) | Distinct pixel badge emblems brighten and expand with real selection. |
| [Avatar Picker](demo.html?control=sprite-avatar-picker) | Three original pixel portraits lift when the native avatar selection changes. |

| [Tag Multi Select](demo.html?control=sprite-tag-multi-select) | Unique actual tags snap into pixel chips when added and can be removed individually. |
| [Weekday Picker](demo.html?control=sprite-weekday-picker) | Pixel calendar cells rise to match actual independent day selections. |
| [Size Picker](demo.html?control=sprite-size-picker) | An original square pixel sprite grows to the real size selected by native radio choices. |

| [Aspect Ratio](demo.html?control=sprite-aspect-ratio) | An actual pixel frame changes width and height to match the native ratio. |
| [Playback Speed](demo.html?control=sprite-playback-speed) | Native playback rate changes the actual local pixel-preview duration; preview can pause. |
| [Difficulty Choice](demo.html?control=sprite-difficulty-choice) | Pixel challenge bars rise to the real native mode and expose its exact pace multiplier. |

| [Step Level](demo.html?control=sprite-step-level) | Pixel cells rise and fall with the actual bounded native button stepper. |
| [Twin Range](demo.html?control=sprite-twin-range) | Two pixel jaws move according to the actual independently constrained native range values. |
| [Hue Dial](demo.html?control=sprite-hue-dial) | The pixel needle and color sample follow the actual selected hue. |

| [Saturation Meter](demo.html?control=sprite-saturation-meter) | Pixel pigment uses the real selected HSL saturation. |
| [Lightness Control](demo.html?control=sprite-lightness-control) | The original pixel lantern and rays change actual lightness and intensity. |
| [Opacity Slider](demo.html?control=sprite-opacity-slider) | A pixel ghost becomes transparent at the real native opacity value. |

| [Contrast Checker](demo.html?control=sprite-contrast-checker) | Actual grayscale ink changes against white with computed WCAG contrast. |
| [Zoom Dial](demo.html?control=sprite-zoom-dial) | The pixel sprite magnifies to the true native zoom percentage. |
| [Angle Spinner](demo.html?control=sprite-angle-spinner) | A pixel needle rotates to the exact selected native angle. |

| [Distance Stepper](demo.html?control=sprite-distance-stepper) | A pixel trail moves with actual bounded distance in 25-meter increments. |
| [Quantity Stepper](demo.html?control=sprite-quantity-stepper) | Pixel inventory tiles appear or vanish according to the exact bounded count. |
| [Coordinate Pad](demo.html?control=sprite-coordinate-pad) | The actual two-axis coordinate reticle follows pointer or native axis inputs. |

| [Balance Slider](demo.html?control=sprite-balance-slider) | A pixel scale tilts with the true conserved 100-point allocation. |
| [Volume Meter](demo.html?control=sprite-volume-meter) | Pixel sound waves show the actual local volume preference. No audio is played. |
| [Speed Dial](demo.html?control=sprite-speed-dial) | Pixel tachometer needle follows the actual selected target speed. |

| [Temperature Dial](demo.html?control=sprite-temperature-dial) | Actual thermometer fill follows Celsius and displays calculated Fahrenheit. |
| [Percentage Meter](demo.html?control=sprite-percentage-meter) | Pixel fill and tip follow the exact native percentage. |
| [Allocation Split](demo.html?control=sprite-allocation-split) | Pixel stock units move between two real bins while total quantity remains twelve. |

| [Threshold Input](demo.html?control=sprite-threshold-input) | A true threshold marker compares against a supplied reading and shows the real result. |
| [Dial Tick Snap](demo.html?control=sprite-dial-tick-snap) | A pixel rotor snaps to actual signed fifteen-degree increments. |
| [Frame Index](demo.html?control=sprite-frame-index) | A pixel jump advances and reverses through twelve actual frame poses. |

| [Grid Cell Size](demo.html?control=sprite-grid-cell-size) | The pixel grid cells change their actual dimensions. |
| [Spacing Slider](demo.html?control=sprite-spacing-slider) | Real layout gaps expand and compress between three pixel blocks. |
| [Border Radius](demo.html?control=sprite-border-radius) | An actual pixel badge corner radius follows the native slider value. |

| [Text Size](demo.html?control=sprite-text-size) | A real local motion-lettered sample resizes to the selected font size. |
| [Line Height](demo.html?control=sprite-line-height) | Pixel ruler and two lines of text use the actual selected line-height. |
| [Rotation Input](demo.html?control=sprite-rotation-input) | An original pixel tile rotates to the exact signed native angle. |

## Use in any website
Download the one-file module and load it with `type="module"`. All sprite art and styles are included. The controls work with actual forms, keyboard, pointer and touch. No runtime libraries or external assets.

## Development
Run `npm run check`, then `npm install --ignore-scripts`, `npx playwright install chromium` and `npm test`. GitHub Actions deploys the gallery. Release will include individual and umbrella archives and GitHub Packages when verified.

MIT · Brajesh Kumar.
