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

## Form, files and editing controls

Form values are explicit strings; multi-value controls use JSON-serialized values or clearly documented scalar pairs. A caller can subscribe to native input/change events and then read the element, or read FormData. The following interfaces are real local operations, not simulated server responses.

| Control(s) | Interface | Behavior |
|---|---|---|
| Password Reveal | `value`, `revealed` | Native password/text type; standalone demo masks its form display. Do not use real secrets in the demo. |
| Value Copy | `value`, `copy()` | Clipboard is written only on an explicit gesture; rejected permission reports failure. |
| Input Clear | `value`, Clear/Undo | Clears the real text; Undo restores the last cleared value; further editing discards the undo snapshot. |
| Email / URL / Phone / Numeric Input | `value`, `valid`, `checkValidity()` | Native input types, appropriate local format/range checks. URL accepts HTTP(S) only and never navigates. Email and phone formats do not verify ownership or deliverability. |
| Text Mask / Code Input | `value`; `formatted` or `complete` | Exact normalized alphanumeric inventory code or six-digit reference. Neither is an authentication mechanism. |
| Required Field / Validation Feedback | `value`, `valid` | Genuine validity with required non-blank or local username rules. |
| Text Area | `value`, `lines` | Native multiline content; line count reflects explicit newline characters. |
| Tag Entry | `tags`, `add(value)`, `remove(value)` | Unique case-sensitive tags up to eight, max 32 characters each. |
| File Picker | `file`, `metadata`, `value` | Actual local File object; form value is filename, not file contents. Use the File API to consume bytes. |
| File Remove | `files`, `removeAt(index)` | Actual local collection, maximum ten files. Form value serializes metadata, not file bytes. |
| File Type Filter | `mode`, `file` | User-selectable extension filters; advisory, not security scanning or content authenticity checks. |
| Image Attachment | `file`, `previewURL` | Decodes PNG/JPEG/WebP up to 10 MiB and revokes local object URLs on removal/reset/disconnect. |
| Local Import | `file`, `value` | Reads UTF-8 text only, up to 256 KiB; no server request, displays text safely. |
| JSON Validation | `valid`, `parsed` | Actual JSON parser, no evaluation of input as code. |
| CSV Validation | `valid`, `rows`, exported `parseSpriteCSV(text)` | Strict CSV including CRLF, escaped/quoted commas, multiline fields and consistent widths, maximum 100,000 characters. |
| Text Export / JSON Export | `value`, `download()` | Local Blob download: exact text or validated and pretty-printed JSON. |
| CSV Export | `csv`, `rows`, `download()`, `serializeSpriteCSV(rows,safe)` | Quotes and escapes all cells, CRLF records; spreadsheet-safe mode prefixes formula-like cells, raw mode preserves exact values. |
| Record Select / Row Selector | `value`; `selected` for rows | Single record ID or JSON list of independent selected IDs. |
| Form Reset | `value` | Actual associated form reset, or local sample reset if no form is associated. |
| Drag Reorder / Keyboard Reorder / Chip Reorder | `order`, `value` | Exact ordered IDs; native drag and accessible alternatives; keyboard-specific Alt+Arrow in Keyboard Reorder. |
| Item Swap / Slot Allocation | `order` / `allocation` | Atomic swap of two items; six-unit conserved split between two slots. |
| Capacity Counter | `value`, `capacity` attribute | Bounded integer with real remaining capacity display. |
| Add Item | `items`, `add(name)` | Stable unique IDs and ordered insertion, maximum six actual items. |
| Remove Confirm / Undo Removal | `value`, `pending`; `items`, `remove(id)`, `undo()` | Confirm/Cancel local deletion; reverse deletions in LIFO order with original positions preserved. |
| Rename Field / Editable Label | `value`, `initial` / `text` attributes | Commit draft, cancel without changing committed value; edit label commit on Enter/blur and cancel on Escape. |
| Draft Save / Draft Restore | `storage-key` attribute, `value`, `save()` / `restore()` | LocalStorage only on explicit save/restore; matching scoped keys integrate the controls. No account data, synchronization or security guarantees. Supplied fallback is labeled as a sample. |
| List Search / Stable Sort / List Filter | `matchesList` / `records` / `results`| Actual query results, stable sort preserves input tie order, category OR filtering. |
| Item Bookmark | `bookmarks` | Local set of distinct IDs; does not imply backend persistence. |
| Notice Dismiss / Notice Undo | `value`, `message` | Real notice visibility, cancellation-safe animation and reversible local state. |
| Checklist Review / Checklist Reset | `state` / `checked` | Real checkboxes, review only when all complete, edits revoke review state; reset clears values not records. |
| Review Confirm / Review Revoke | `value`, `summary` attribute | Acknowledgment, confirmation, invalidation on changed summary; local approval/revocation only. |
| Action History | `value`, `history`, `adjust(delta)`, `undo()` | Actual bounded integer history; last 20 actions retained. |
| Selection Count / Local Toggle Group | `selected`, `count` / `state` | True selections and independent local settings, not system permission changes. |
| Range Reset / Focus Reset / Value Restore | `baseline`, `value` / `value` / `snapshot` | Restores genuine range baseline; focus returns to first action without affecting selection; restores exact in-memory capture. |
| Final Review | `state`, `snapshot` | Records exact local snapshot; a subsequent edit clears confirmation. |

