# Architecture
One self-contained registered custom element per file, shadow DOM style isolation and ElementInternals form association. Native input events update the state and the pixel pose; the gallery and standalone demonstration are optional consumers, not runtime dependencies. The catalog is the source of truth for package exports and tests.

## Source → gallery → archive

```mermaid
flowchart LR
  Native[Native input or button] --> State[Form-associated state]
  State --> Sprites[Pixel motion / state indicator]
  State --> Event[Form value and host events]
  Module[Self-contained module] --> Gallery[Interactive gallery]
  Module --> Demo[Standalone demo]
  Module --> Archive[Individual and umbrella archives]
```

The application chooses whether to consume the local state or subscribe to events. Motion itself cannot change the submitted value.
