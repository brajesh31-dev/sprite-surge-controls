# API and integration

Every control uses a standalone custom element with a shadow root. Loading the same module more than once is safe because it guards registration. Elements expose a `value` getter, reflect state in a native input or button where appropriate, and participate in forms when given a name.

## Native events
- Inputs: `input` for continuous values and `change` on commit, dispatched from the component to host listeners.
- Buttons and selections: `change` on actual values; no event is generated just by an initial render.
- Reset the parent form to restore the documented default value. The parent form can read these values using FormData.
- Track local preferences in your own application. A notification or lock preference does not grant a browser permission or block access by itself.

```html
<form id="settings">
  <sprite-blink-switch name="drive" label="Motion drive"></sprite-blink-switch>
  <sprite-star-seek name="level"></sprite-star-seek>
  <button type="reset">Reset</button>
</form>
<script type="module" src="./sprite-blink-switch.js"></script>
<script type="module" src="./sprite-star-seek.js"></script>
```

Use the module export path from the matching package after release. Nothing in a control requires the gallery.

## Specialized interfaces
| Control | Interface | Meaning |
|---|---|---|
| Charge Action / Double Dash | `activate` CustomEvent with count | Emits only after the intentional gesture. The count is local. |
| Undo Warp | `history`, `push(value)`, `undo()` | Values are local strings; undo stops at the first value. |
| Redo Portal | `history`, `redo()` | Advances through supplied local history until the end. |
| Copy Rune | `text` attribute/property and `copy()` | Uses browser clipboard if permitted and reports failure honestly. |
| Retry Spark | `operation = async () => result`, `retry()` | Reports actual fulfilled/failed outcome; reset invalidates stale completions. |
| Confirm Gate | `confirm`, `revoke` events | Confirmation state only, no external action. |
| Cancel Flick | `cancel`, `restore` events | Host subscribes to perform local cancel or restoration. |
| Reload Ring | `refresh` event with count | Host controls actual application refresh behavior. |
| Visibility Lens / Expand Tile / Collapse Tile | Default slot | Shows or hides real supplied content. |
| Active Tab Toggle | Slots `overview`, `details` | Native tab semantics and roving keyboard navigation. |
| Focus Mode | Slot `secondary` | Hides real secondary information in the local sample. |
| Privacy Pixel | `text` attribute | Visual masking only; not encryption or access control. |
| Currency Selector | `amount` attribute | Formats the amount as a chosen currency without exchange rates. |
| Unit Selector | `centimeters` attribute; `converted` getter | Canonical length stays unchanged. |
| Sort Direction | `items` array; `sorted` getter | Stable numeric ascending/descending copy. |
| Tag Multi Select | `tags` string-array getter/setter | Normalizes unique local tags, caps at six. |
| Theme Choice | `resolvedTheme` getter | Resolves auto from system preference; does not change global theme. |
| Threshold Input | `reading` attribute; `exceeded` getter | Compares supplied reading with selected threshold. |
| Temperature Dial | `fahrenheit` getter | Converts canonical Celsius numerically. |
| Aspect Ratio | `ratio` getter | Returns numeric width divided by height. |
| Playback Speed | `duration` getter | Actual local preview interval scales with selected factor. |
| Difficulty Choice | `pace` getter | Exposes 0.75, 1, or 1.35 as a local parameter. |
| Contrast Checker | `ratio` getter | Relative luminance contrast for grayscale against white. |
| Crop Bounds / Twin Range | comma-separated lower,upper | Two values remain constrained and ordered. |

## Limitations
The UI controls are framework-independent and do not provide authentication, encryption, network connectivity, or remote notification services. Native browser support for custom elements and ElementInternals is required. Clipboard behavior requires a secure context and browser permissions. Controls do not load bundled music, fonts, or remote imagery.
