# Architecture
One self-contained registered custom element per file, shadow DOM style isolation and ElementInternals form association. Native input events update the state and the pixel pose; the gallery and standalone demonstration are optional consumers, not runtime dependencies. The catalog is the source of truth for package exports and tests.
