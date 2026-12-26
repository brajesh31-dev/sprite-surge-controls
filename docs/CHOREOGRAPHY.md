# Motion design
Each special move belongs to the control itself, follows the current native state and settles. No infinite idle animations. All state stays readable with reduced motion.
| Control | Trigger | Choreography | Reverse |
|---|---|---|---|
| Blink Switch | Checkbox change | Charge, stretch, impact, settle along the track | Direction changes with checked state |
| Pixel Check Burst | Checkbox change | Tile breaks into check while fragments scatter | Check retracts and tile reassembles |
| Star Seek | Native range input | Sprite tracks slider with trail proportional to actual signed delta | Trail follows opposite movement |

## Motion principles

- **Movement owns the state.** The moving sprite represents the real native input state, not an unrelated decorative animation. Direction, selected items and range bounds are input-driven.
- **Original sprites.** Each pixel path, tile, bar and icon is vector-coded within its own module. No runtime artwork requests, franchise assets, audio track or shared dependency.
- **Reversible actions.** Toggle, selection, movement, and disclosure actions reverse from the currently committed state. Cancel and Undo must preserve the actual original values; clear pending transitions when a reset arrives.
- **Timing and readability.** Short stepped transitions (typically 120–250ms), visible final holds, no idle loops that interfere with interaction. Media playback is the exception: it advances only when the actual play state is active. Hold and double-tap controls use explicit timing thresholds.
- **Reduced motion.** Motion preference is honored with static, readable equivalents. Native controls keep their functions and form values. Decorative sprites are hidden from accessibility trees.
- **No fake success.** Clipboard, local read/decode, validation, and download requests return actual status. A download request does not assert a file was saved. A local review flag does not authorize a remote action.

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Engaged: Native input / explicit action
    Engaged --> Settled: Committed state
    Engaged --> Ready: Cancel / gesture released
    Settled --> Engaged: Reverse or next input
    Settled --> Ready: Reset
```

## Control-by-control motion index

The index below identifies the actual working mechanism of every module. Open the standalone demo to inspect it at rest, during interaction, and after reversal/reset. Where a control has no animated transition beyond a native state update, the pixel signal remains directly tied to its state.

| # | Control | State-linked mechanism |
|---:|---|---|
| 1 | [Blink Switch](../demo.html?control=sprite-blink-switch) | A pixel comet is the actual thumb, with directional charge and impact on the native switch. |
| 2 | [Pixel Check Burst](../demo.html?control=sprite-pixel-check-burst) | A solid pixel tile breaks into the selected check. Clearing it assembles the tile again. |
| 3 | [Star Seek](../demo.html?control=sprite-star-seek) | An original pixel star follows the exact native range position with a directional trail. |
| 4 | [Charge Action](../demo.html?control=sprite-charge-action) | A pixel core grows only while a continuous 650ms press is held; release after charge activates once. |
| 5 | [Double Dash](../demo.html?control=sprite-double-dash) | Two native presses within 1.2 seconds complete two directional dash poses and increment the actual action count. |
| 6 | [Toggle Shield](../demo.html?control=sprite-toggle-shield) | Three distinct shield plates assemble with the native pressed state and split apart on reversal. |
| 7 | [Heart Favorite](../demo.html?control=sprite-heart-favorite) | A cracked pixel heart assembles as the native favorite toggle changes. |
| 8 | [Save Crystal](../demo.html?control=sprite-save-crystal) | The pixel crystal deposits into its slot when the bookmark is saved and withdraws on reversal. |
| 9 | [Mute Echo](../demo.html?control=sprite-mute-echo) | Stepped pixel waves retract into silence on the actual mute preference. |
| 10 | [Lock Cell](../demo.html?control=sprite-lock-cell) | A pixel latch slides into the case when the real local lock preference is enabled. |
| 11 | [Undo Warp](../demo.html?control=sprite-undo-warp) | A backwards pixel warp steps through actual local history until its first value. |
| 12 | [Redo Portal](../demo.html?control=sprite-redo-portal) | A forward pixel portal steps through actual redo history until its final value. |
| 13 | [Visibility Lens](../demo.html?control=sprite-visibility-lens) | Pixel eyelids separate to reveal actual slotted details and close on reversal. |
| 14 | [Pin Badge](../demo.html?control=sprite-pin-badge) | A pixel pin drives into a paper tile as the real pinned preference is selected. |
| 15 | [Notification Bell](../demo.html?control=sprite-notification-bell) | The pixel bell swings and the damper retracts when the real notification preference is enabled. |
| 16 | [Pause Frame](../demo.html?control=sprite-pause-frame) | A real frame index advances only while the native play preference is active and remains frozen on pause. |
| 17 | [Copy Rune](../demo.html?control=sprite-copy-rune) | A pixel copy tile moves only after the actual clipboard write succeeds, with a visible failure state. |
| 18 | [Confirm Gate](../demo.html?control=sprite-confirm-gate) | Pixel doors part after a real confirmation; the same control reverses it. |
| 19 | [Cancel Flick](../demo.html?control=sprite-cancel-flick) | The pending tile flicks away when canceled; restoring the action reverses the mechanism. |
| 20 | [Reload Ring](../demo.html?control=sprite-reload-ring) | Pixel arrows rotate on actual native refresh activation and emit an event containing the count. |
| 21 | [Retry Spark](../demo.html?control=sprite-retry-spark) | The sprite charges while a supplied async operation is running, then reports its real outcome. |
| 22 | [Expand Tile](../demo.html?control=sprite-expand-tile) | Pixel corners spread with a real slotted disclosure panel. |
| 23 | [Collapse Tile](../demo.html?control=sprite-collapse-tile) | Two pixel plates compress when real details are collapsed and expand when restored. |
| 24 | [Motion Preference](../demo.html?control=sprite-motion-preference) | Pixel speed lines retract with an actual local reduced-motion preference. |
| 25 | [Privacy Pixel](../demo.html?control=sprite-privacy-pixel) | The actual displayed text is masked by pixel blocks and revealed as the blocks break apart. |
| 26 | [Online Status](../demo.html?control=sprite-online-status) | A pixel marker travels between native online, away and busy availability options. |
| 27 | [Select All](../demo.html?control=sprite-select-all) | Three pixel cells assemble according to actual individual and mixed checkbox selections. |
| 28 | [Mixed Checkbox](../demo.html?control=sprite-mixed-checkbox) | Pixel strokes represent the actual three native checkbox states: mixed, checked and unchecked. |
| 29 | [Active Tab Toggle](../demo.html?control=sprite-active-tab-toggle) | A pixel cursor moves to the actual selected tab; arrow keys switch real panels. |
| 30 | [Focus Mode](../demo.html?control=sprite-focus-mode) | Pixel corners converge as secondary slotted information is hidden by a real local focus preference. |
| 31 | [Element Radio](../demo.html?control=sprite-element-radio) | Three original pixel elemental poses move with actual native radio selection. |
| 32 | [Color Swatch](../demo.html?control=sprite-color-swatch) | A pixel marker lands under the selected real hex color. |
| 33 | [Three-way Switch](../demo.html?control=sprite-three-way-switch) | A pixel carrier travels to the exact native low, auto or high selection. |
| 34 | [Segmented Gauge](../demo.html?control=sprite-segmented-gauge) | Pixel segments rise to the actual native Eco, Balanced or Max choice. |
| 35 | [Dropdown Token](../demo.html?control=sprite-dropdown-token) | The selected original token sprite swaps only as the native select value changes. |
| 36 | [Rating Hearts](../demo.html?control=sprite-rating-hearts) | Five pixel hearts fill and rise exactly to the native radio rating. |
| 37 | [Half-Star Rating](../demo.html?control=sprite-half-star-rating) | Five original pixel stars fill according to a native half-step range. |
| 38 | [Compass Direction](../demo.html?control=sprite-compass-direction) | A pixel compass needle pivots to the exact native cardinal choice. |
| 39 | [Anchor Grid](../demo.html?control=sprite-anchor-grid) | A pixel reticle travels between nine actual native anchor choices. |
| 40 | [Choice Chips](../demo.html?control=sprite-choice-chips) | Original pixel effect chips lift into the actual independent native selection set. |
| 41 | [Select Counter](../demo.html?control=sprite-select-counter) | Three pixel inventory slots track a bounded native selection, disabling unavailable options. |
| 42 | [Category Filter](../demo.html?control=sprite-category-filter) | Actual category choice filters local examples and matching pixel tiles appear. |
| 43 | [Theme Choice](../demo.html?control=sprite-theme-choice) | A pixel sun or moon travels as the actual local palette changes, including system auto mode. |
| 44 | [Font Choice](../demo.html?control=sprite-font-choice) | The actual local typeface switches with a stepped pixel reveal; no external fonts. |
| 45 | [Language Selector](../demo.html?control=sprite-language-selector) | The native locale changes the actual example language while a pixel globe pivots. |
| 46 | [Currency Selector](../demo.html?control=sprite-currency-selector) | A pixel coin flips with actual currency formatting of a supplied amount, not conversion. |
| 47 | [Unit Selector](../demo.html?control=sprite-unit-selector) | A pixel ruler changes spacing as the actual canonical length is converted between units. |
| 48 | [Sort Direction](../demo.html?control=sprite-sort-direction) | A pixel direction marker reverses and real local values are sorted in the corresponding order. |
| 49 | [Priority Choice](../demo.html?control=sprite-priority-choice) | Pixel chevrons rise with the actual low, normal or high native priority choice. |
| 50 | [Status Picker](../demo.html?control=sprite-status-picker) | A pixel status tile snaps between actual draft, review and complete state. |
| 51 | [Mood Choice](../demo.html?control=sprite-mood-choice) | Three original pixel expressions lift with the actual mood selection. |
| 52 | [Icon Picker](../demo.html?control=sprite-icon-picker) | Original pixel glyphs move as the actual native icon choice changes. |
| 53 | [Emblem Choice](../demo.html?control=sprite-emblem-choice) | Distinct pixel badge emblems brighten and expand with real selection. |
| 54 | [Avatar Picker](../demo.html?control=sprite-avatar-picker) | Three original pixel portraits lift when the native avatar selection changes. |
| 55 | [Tag Multi Select](../demo.html?control=sprite-tag-multi-select) | Unique actual tags snap into pixel chips when added and can be removed individually. |
| 56 | [Weekday Picker](../demo.html?control=sprite-weekday-picker) | Pixel calendar cells rise to match actual independent day selections. |
| 57 | [Size Picker](../demo.html?control=sprite-size-picker) | An original square pixel sprite grows to the real size selected by native radio choices. |
| 58 | [Aspect Ratio](../demo.html?control=sprite-aspect-ratio) | An actual pixel frame changes width and height to match the native ratio. |
| 59 | [Playback Speed](../demo.html?control=sprite-playback-speed) | Native playback rate changes the actual local pixel-preview duration; preview can pause. |
| 60 | [Difficulty Choice](../demo.html?control=sprite-difficulty-choice) | Pixel challenge bars rise to the real native mode and expose its exact pace multiplier. |
| 61 | [Step Level](../demo.html?control=sprite-step-level) | Pixel cells rise and fall with the actual bounded native button stepper. |
| 62 | [Twin Range](../demo.html?control=sprite-twin-range) | Two pixel jaws move according to the actual independently constrained native range values. |
| 63 | [Hue Dial](../demo.html?control=sprite-hue-dial) | The pixel needle and color sample follow the actual selected hue. |
| 64 | [Saturation Meter](../demo.html?control=sprite-saturation-meter) | Pixel pigment uses the real selected HSL saturation. |
| 65 | [Lightness Control](../demo.html?control=sprite-lightness-control) | The original pixel lantern and rays change actual lightness and intensity. |
| 66 | [Opacity Slider](../demo.html?control=sprite-opacity-slider) | A pixel ghost becomes transparent at the real native opacity value. |
| 67 | [Contrast Checker](../demo.html?control=sprite-contrast-checker) | Actual grayscale ink changes against white with computed WCAG contrast. |
| 68 | [Zoom Dial](../demo.html?control=sprite-zoom-dial) | The pixel sprite magnifies to the true native zoom percentage. |
| 69 | [Angle Spinner](../demo.html?control=sprite-angle-spinner) | A pixel needle rotates to the exact selected native angle. |
| 70 | [Distance Stepper](../demo.html?control=sprite-distance-stepper) | A pixel trail moves with actual bounded distance in 25-meter increments. |
| 71 | [Quantity Stepper](../demo.html?control=sprite-quantity-stepper) | Pixel inventory tiles appear or vanish according to the exact bounded count. |
| 72 | [Coordinate Pad](../demo.html?control=sprite-coordinate-pad) | The actual two-axis coordinate reticle follows pointer or native axis inputs. |
| 73 | [Balance Slider](../demo.html?control=sprite-balance-slider) | A pixel scale tilts with the true conserved 100-point allocation. |
| 74 | [Volume Meter](../demo.html?control=sprite-volume-meter) | Pixel sound waves show the actual local volume preference. No audio is played. |
| 75 | [Speed Dial](../demo.html?control=sprite-speed-dial) | Pixel tachometer needle follows the actual selected target speed. |
| 76 | [Temperature Dial](../demo.html?control=sprite-temperature-dial) | Actual thermometer fill follows Celsius and displays calculated Fahrenheit. |
| 77 | [Percentage Meter](../demo.html?control=sprite-percentage-meter) | Pixel fill and tip follow the exact native percentage. |
| 78 | [Allocation Split](../demo.html?control=sprite-allocation-split) | Pixel stock units move between two real bins while total quantity remains twelve. |
| 79 | [Threshold Input](../demo.html?control=sprite-threshold-input) | A true threshold marker compares against a supplied reading and shows the real result. |
| 80 | [Dial Tick Snap](../demo.html?control=sprite-dial-tick-snap) | A pixel rotor snaps to actual signed fifteen-degree increments. |
| 81 | [Frame Index](../demo.html?control=sprite-frame-index) | A pixel jump advances and reverses through twelve actual frame poses. |
| 82 | [Grid Cell Size](../demo.html?control=sprite-grid-cell-size) | The pixel grid cells change their actual dimensions. |
| 83 | [Spacing Slider](../demo.html?control=sprite-spacing-slider) | Real layout gaps expand and compress between three pixel blocks. |
| 84 | [Border Radius](../demo.html?control=sprite-border-radius) | An actual pixel badge corner radius follows the native slider value. |
| 85 | [Text Size](../demo.html?control=sprite-text-size) | A real local motion-lettered sample resizes to the selected font size. |
| 86 | [Line Height](../demo.html?control=sprite-line-height) | Pixel ruler and two lines of text use the actual selected line-height. |
| 87 | [Rotation Input](../demo.html?control=sprite-rotation-input) | An original pixel tile rotates to the exact signed native angle. |
| 88 | [Scale Input](../demo.html?control=sprite-scale-input) | The pixel sprite scales to the actual native hundredth-step factor. |
| 89 | [Pan Offset](../demo.html?control=sprite-pan-offset) | An original pixel panorama translates under its clipped frame by the real selected offset. |
| 90 | [Crop Bounds](../demo.html?control=sprite-crop-bounds) | Two independently constrained native crop bounds mask a real original pixel image. |
| 91 | [Accordion Fold](../demo.html?control=sprite-accordion-fold) | Pixel tabs fold open to show real single-open slotted accordion panels. |
| 92 | [Disclosure Flag](../demo.html?control=sprite-disclosure-flag) | A pixel flag rises and lowers with native details open and closed. |
| 93 | [Drawer Slide](../demo.html?control=sprite-drawer-slide) | A pixel door and native dialog open the actual drawer; Escape closes it and restores focus. |
| 94 | [Menu Drop](../demo.html?control=sprite-menu-drop) | A pixel chevron reverses as real local choices open and close, with native keyboard focus. |
| 95 | [Context Popover](../demo.html?control=sprite-context-popover) | Pixel speech bubbles move with an actual native contextual popover. |
| 96 | [Tooltip Reveal](../demo.html?control=sprite-tooltip-reveal) | A real helpful text tooltip bursts open on focus, hover or tap and dismisses on Escape. |
| 97 | [Breadcrumb Trail](../demo.html?control=sprite-breadcrumb-trail) | The pixel path meter moves with the real selected local breadcrumb path. |
| 98 | [Page Warp](../demo.html?control=sprite-page-warp) | A pixel portal travels to the actual bounded page number. |
| 99 | [Mobile Menu](../demo.html?control=sprite-mobile-menu) | Pixel hamburger bars become close controls as a real local navigation disclosure opens and closes. |
| 100 | [Search Reveal](../demo.html?control=sprite-search-reveal) | The pixel magnifier unfolds a real native search field and emits a submitted query. |
| 101 | [Search Suggestions](../demo.html?control=sprite-search-suggestions) | Actual local prefix matches appear as pixel suggestions, selectable by mouse or keyboard. |
| 102 | [History Back](../demo.html?control=sprite-history-back) | A pixel arrow moves backwards through actual local navigation history. |
| 103 | [History Forward](../demo.html?control=sprite-history-forward) | A pixel arrow moves forward through actual supplied local navigation history. |
| 104 | [Scroll To Top](../demo.html?control=sprite-scroll-to-top) | The pixel jump arrow resets real scroll position in a local or supplied target. |
| 105 | [Skip Link](../demo.html?control=sprite-skip-link) | The pixel skip arrow transfers keyboard focus to an actual content target. |
| 106 | [Section Navigator](../demo.html?control=sprite-section-navigator) | Actual local section selection moves focus to the corresponding slotted content. |
| 107 | [Page Jump](../demo.html?control=sprite-page-jump) | A pixel jump occurs only when the entered page is an actual valid integer. |
| 108 | [Step Navigator](../demo.html?control=sprite-step-navigator) | Pixel tiles rise and settle according to the real bounded current step. |
| 109 | [Carousel Flip](../demo.html?control=sprite-carousel-flip) | Original pixel cards flip in either direction with the actual carousel index. |
| 110 | [Pager Counter](../demo.html?control=sprite-pager-counter) | The true page count derives from total items and page size, with actual range output. |
| 111 | [Filter Reset](../demo.html?control=sprite-filter-reset) | The pixel reset mark reverses when real selected filters are cleared together. |
| 112 | [Tab Strip](../demo.html?control=sprite-tab-strip) | A pixel cursor moves along three real horizontal tabs and switches actual panels. |
| 113 | [Vertical Tabs](../demo.html?control=sprite-vertical-tabs) | A vertical pixel marker follows real keyboard and pointer tab selection. |
| 114 | [Anchor Jump](../demo.html?control=sprite-anchor-jump) | Actual internal anchor jumps scroll a real container and focus the selected section. |
| 115 | [Overflow Menu](../demo.html?control=sprite-overflow-menu) | Pixel dots rearrange to reveal actual keyboard-accessible action choices. |
| 116 | [Countdown Start](../demo.html?control=sprite-countdown-start) | Pixel sand and progress shrink with a real monotonic pausable countdown. |
| 117 | [Stopwatch](../demo.html?control=sprite-stopwatch) | Pixel watch hand tracks actual elapsed time with pause and reset. |
| 118 | [Split Timer](../demo.html?control=sprite-split-timer) | Pixel split tiles record actual monotonic elapsed timestamps without stopping the timer. |
| 119 | [Lap Counter](../demo.html?control=sprite-lap-counter) | The pixel track marker advances with actual bounded lap counts and supports undo. |
| 120 | [Progress Fill](../demo.html?control=sprite-progress-fill) | A real progress element supplied by the host fills with original pixel motion. |
| 121 | [Progress Stepper](../demo.html?control=sprite-progress-stepper) | Pixel progress rises and falls according to actual completed stages. |
| 122 | [Date Picker](../demo.html?control=sprite-date-picker) | Pixel calendar day flips to the real native date. |
| 123 | [Month Selector](../demo.html?control=sprite-month-selector) | A pixel month tile slides to the actual native month selection. |
| 124 | [Year Selector](../demo.html?control=sprite-year-selector) | Calendar digits slide in the actual bounded year direction. |
| 125 | [Time Picker](../demo.html?control=sprite-time-picker) | Pixel clock hands match the actual selected native time. |
| 126 | [Time Range](../demo.html?control=sprite-time-range) | A pixel band follows the actual ordered same-day native time range and exact duration. |
| 127 | [Week Selector](../demo.html?control=sprite-week-selector) | The pixel week tile changes to the real native ISO week. |
| 128 | [Duration Stepper](../demo.html?control=sprite-duration-stepper) | An actual bounded duration changes in five-minute increments with a rotating pixel clock. |
| 129 | [Interval Picker](../demo.html?control=sprite-interval-picker) | The pixel marker tracks a real native interval in stepped seconds. |
| 130 | [Schedule Toggle](../demo.html?control=sprite-schedule-toggle) | A pixel calendar mark snaps to the actual local schedule preference. |
| 131 | [Frequency Picker](../demo.html?control=sprite-frequency-picker) | The pixel recurrence ring pivots to the actual native recurrence choice. |
| 132 | [Repeat Days](../demo.html?control=sprite-repeat-days) | Pixel day cells rise according to the actual selected recurrence preset. |
| 133 | [Calendar Navigation](../demo.html?control=sprite-calendar-navigation) | Pixel calendar cells represent actual Gregorian month length while navigation crosses years. |
| 134 | [Elapsed Time](../demo.html?control=sprite-elapsed-time) | A pixel clock formats host-supplied elapsed seconds without simulating a live timer. |
| 135 | [Deadline Indicator](../demo.html?control=sprite-deadline-indicator) | The pixel flag and color state show the actual difference between supplied timestamps. |
| 136 | [Loading Pause](../demo.html?control=sprite-loading-pause) | Real pause and resume preference controls a host-supplied progress sample, without inventing network activity. |
| 137 | [Buffer Range](../demo.html?control=sprite-buffer-range) | The native seek is bounded by real supplied buffered extent on a pixel track. |
| 138 | [Download Progress](../demo.html?control=sprite-download-progress) | Pixel byte progress reflects only host-reported received and total bytes. |
| 139 | [Upload Progress](../demo.html?control=sprite-upload-progress) | Pixel transmitted-byte progress reflects only host-supplied sent and total bytes. |
| 140 | [Task Completion](../demo.html?control=sprite-task-completion) | Pixel checks follow actual independently selected tasks and true completion count. |
| 141 | [Image Compare](../demo.html?control=sprite-image-compare) | A pixel divider reveals the actual native split between two original artwork treatments. |
| 142 | [Frame Scrubber](../demo.html?control=sprite-frame-scrubber) | Native scrubber steps through twelve original pixel squash-and-stretch positions. |
| 143 | [Clip Start](../demo.html?control=sprite-clip-start) | The pixel trim edge follows an actual native start timestamp. |
| 144 | [Clip End](../demo.html?control=sprite-clip-end) | The right pixel trim edge follows the real native end timestamp. |
| 145 | [Frame Stepper](../demo.html?control=sprite-frame-stepper) | Pixel timeline cursor follows the exact configurable frame index. |
| 146 | [Play Pause](../demo.html?control=sprite-play-pause) | The pixel sprite advances only during actual local playback and pauses at the real time. |
| 147 | [Loop Preference](../demo.html?control=sprite-loop-preference) | The native repeat choice changes the true iteration count of an opted-in pixel preview. |
| 148 | [Playback Direction](../demo.html?control=sprite-playback-direction) | The pixel arrow flips with a real forward or reverse native choice and optional preview. |
| 149 | [Timeline Zoom](../demo.html?control=sprite-timeline-zoom) | Pixel ticks scale to actual pixels-per-second settings. |
| 150 | [Subtitle Toggle](../demo.html?control=sprite-subtitle-toggle) | The real slotted subtitle appears or disappears according to the native checkbox. |
| 151 | [Image Fit Choice](../demo.html?control=sprite-image-fit-choice) | Actual SVG image fitting changes between contain, cover and fill. |
| 152 | [Caption Position](../demo.html?control=sprite-caption-position) | The real slotted caption moves to the selected native position. |
| 153 | [Layer Visibility](../demo.html?control=sprite-layer-visibility) | Original pixel artwork layers appear and disappear according to real independent checkbox states. |
| 154 | [Focus Distance](../demo.html?control=sprite-focus-distance) | Actual foreground and background pixel art blur follows selected focus distance. |
| 155 | [Text Align](../demo.html?control=sprite-text-align) | Original pixel alignment glyphs select the actual text alignment. |
| 156 | [Text Case](../demo.html?control=sprite-text-case) | The original lettering reveal uses real CSS text-case transformation. |
| 157 | [Bold Preference](../demo.html?control=sprite-bold-preference) | Toggles actual bold text with a pixel-powered impact. |
| 158 | [Underline Switch](../demo.html?control=sprite-underline-switch) | Reversible pixel slash and real text underline. |
| 159 | [Font Weight](../demo.html?control=sprite-font-weight) | Seven discrete font weights with live charge bars. |
| 160 | [Letter Spacing](../demo.html?control=sprite-letter-spacing) | Pixel rails separate as actual letter spacing changes. |
| 161 | [Text Wrap](../demo.html?control=sprite-text-wrap) | A pixel return arrow follows real text wrapping. |
| 162 | [Character Limit](../demo.html?control=sprite-character-limit) | Native character capacity with original pixel charge bars. |
| 163 | [Password Reveal](../demo.html?control=sprite-password-reveal) | A reversible pixel shutter reveals the actual native password field. |
| 164 | [Value Copy](../demo.html?control=sprite-value-copy) | Copies editable text with an accurate clipboard confirmation. |
| 165 | [Input Clear](../demo.html?control=sprite-input-clear) | Clears actual text with a pixel trail and reversible Undo. |
| 166 | [Email Input](../demo.html?control=sprite-email-input) | A pixel envelope seals when native email validation passes. |
| 167 | [URL Input](../demo.html?control=sprite-url-input) | A pixel bridge links valid HTTP(S) URLs without contacting them. |
| 168 | [Numeric Input](../demo.html?control=sprite-numeric-input) | A native number field with working bounded step keys. |
| 169 | [Phone Input](../demo.html?control=sprite-phone-input) | Pixel signal responds to real phone number format validation. |
| 170 | [Text Mask](../demo.html?control=sprite-text-mask) | Live inventory code mask with three distinct completion blocks. |
| 171 | [Required Field](../demo.html?control=sprite-required-field) | A pixel lock opens only when the actual required value is valid. |
| 172 | [Validation Feedback](../demo.html?control=sprite-validation-feedback) | Three pixel seals genuinely reflect username rule validation. |
| 173 | [Code Input](../demo.html?control=sprite-code-input) | A six-digit reference code fills real pixel slots. |
| 174 | [Text Area](../demo.html?control=sprite-text-area) | A native multiline note with a real highlighted line gutter. |
| 175 | [Tag Entry](../demo.html?control=sprite-tag-entry) | Add and remove genuine unique tags with pixel token controls. |
| 176 | [File Picker](../demo.html?control=sprite-file-picker) | Native local file selection with an original docking pixel sprite. |
| 177 | [File Remove](../demo.html?control=sprite-file-remove) | Remove an actual File from a local collection of pixel tickets. |
| 178 | [File Type Filter](../demo.html?control=sprite-file-type-filter) | A pixel gate accepts matching local file extensions and rejects mismatches. |
| 179 | [Image Attachment](../demo.html?control=sprite-image-attachment) | An actual local raster is decoded and previewed in a pixel frame. |
| 180 | [Local Import](../demo.html?control=sprite-local-import) | Reads bounded UTF-8 text locally and shows the exact imported value. |
| 181 | [JSON Validation](../demo.html?control=sprite-json-validation) | Pixel braces reflect genuine JSON parsing, without execution. |
| 182 | [CSV Validation](../demo.html?control=sprite-csv-validation) | A pixel grid reflects strict CSV parsing and consistent column counts. |
| 183 | [Text Export](../demo.html?control=sprite-text-export) | A pixel download chute exports exact UTF-8 local text. |
| 184 | [JSON Export](../demo.html?control=sprite-json-export) | Valid JSON is formatted and downloaded exactly as local UTF-8 data. |
| 185 | [CSV Export](../demo.html?control=sprite-csv-export) | Real CSV serialization with optional spreadsheet-safe cells. |
| 186 | [Record Select](../demo.html?control=sprite-record-select) | Native selection of one record ID with original pixel icons. |
| 187 | [Row Selector](../demo.html?control=sprite-row-selector) | Independent native row selection with exact ID state. |
| 188 | [Form Reset](../demo.html?control=sprite-form-reset) | A pixel rewind action resets the actual associated form. |
| 189 | [Drag Reorder](../demo.html?control=sprite-drag-reorder) | Real drag and drop ordering with accessible arrow alternatives. |
| 190 | [Keyboard Reorder](../demo.html?control=sprite-keyboard-reorder) | Arrow navigation and Alt+Arrow perform real reorder operations. |
| 191 | [Chip Reorder](../demo.html?control=sprite-chip-reorder) | Select and shift actual pixel token positions. |
| 192 | [Item Swap](../demo.html?control=sprite-item-swap) | Two original pixel items exchange slots without duplication. |
| 193 | [Slot Allocation](../demo.html?control=sprite-slot-allocation) | Transfer conserved units between two genuine pixel slot trays. |
| 194 | [Capacity Counter](../demo.html?control=sprite-capacity-counter) | Bounded integer capacity displayed by original pixel charge cells. |
| 195 | [Add Item](../demo.html?control=sprite-add-item) | Adds genuine named items with stable unique IDs and a pixel arrival. |
| 196 | [Remove Confirm](../demo.html?control=sprite-remove-confirm) | A staged local removal requires an explicit confirmation. |
| 197 | [Undo Removal](../demo.html?control=sprite-undo-removal) | Restore actual removed items in original positions. |
| 198 | [Rename Field](../demo.html?control=sprite-rename-field) | Rename a genuine value with independent draft and confirmation. |
| 199 | [Draft Save](../demo.html?control=sprite-draft-save) | Explicit local draft storage with a pixel save cartridge. |
| 200 | [Draft Restore](../demo.html?control=sprite-draft-restore) | Restores actual locally saved or caller-supplied draft content. |
| 201 | [Editable Label](../demo.html?control=sprite-editable-label) | Inline label editing with real Enter, blur and Escape semantics. |
| 202 | [List Search](../demo.html?control=sprite-list-search) | Native search reveals the actual matching element records. |
| 203 | [Stable Sort](../demo.html?control=sprite-stable-sort) | Real record sorting with stable ties and pixel-bar movement. |
| 204 | [List Filter](../demo.html?control=sprite-list-filter) | Native category checkboxes filter the true matching record set. |
| 205 | [Item Bookmark](../demo.html?control=sprite-item-bookmark) | Actual per-record bookmarks with animated pixel ribbons. |
| 206 | [Notice Dismiss](../demo.html?control=sprite-notice-dismiss) | A local notice genuinely disappears through stepped pixel motion. |
| 207 | [Notice Undo](../demo.html?control=sprite-notice-undo) | Restore the exact original local notice with a reversible fold. |
| 208 | [Checklist Review](../demo.html?control=sprite-checklist-review) | Actual checklist completion gates a revocable reviewed state. |
| 209 | [Checklist Reset](../demo.html?control=sprite-checklist-reset) | Clears actual checked states without removing any checkpoint. |
| 210 | [Review Confirm](../demo.html?control=sprite-review-confirm) | Explicit acknowledgment and confirmation of supplied local summary. |
| 211 | [Review Revoke](../demo.html?control=sprite-review-revoke) | Revoke and restore a real local review state with a pixel stamp. |
| 212 | [Action History](../demo.html?control=sprite-action-history) | A genuine bounded edit history with actual undo. |
| 213 | [Selection Count](../demo.html?control=sprite-selection-count) | Native token selection count with Select All and Clear All. |
| 214 | [Local Toggle Group](../demo.html?control=sprite-local-toggle-group) | Independent real local preference states drive pixel rails. |
| 215 | [Range Reset](../demo.html?control=sprite-range-reset) | A native range returns to its real configured baseline. |
| 216 | [Focus Reset](../demo.html?control=sprite-focus-reset) | Genuine keyboard focus restoration without altering current selection. |
| 217 | [Value Restore](../demo.html?control=sprite-value-restore) | Capture and restore the exact in-memory value snapshot. |
| 218 | [Final Review](../demo.html?control=sprite-final-review) | Confirm a real local selection snapshot; edits invalidate approval. |
