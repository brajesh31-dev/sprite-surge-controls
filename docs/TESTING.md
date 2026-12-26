# Testing and release gates

| Layer | Check | Evidence required |
|---|---|---|
| Static | `node tests/check.mjs` | Exact catalog/export/file count; syntax of every module; no imports, runtime dependencies, or external asset URL; strict CSV parser edge cases. |
| Browser | `node tests/browser.mjs` after installing development tooling | 930, 390, 320 px, normal and reduced motion. Every standalone route must pass actual interaction assertions, FormData state and visible reset output, no page errors, no overflow and no external request. |
| File interaction | Browser tests | Choose real synthetic fixture files, decode locally, reject invalid filters, assert exact Blob downloads and undo or clear. No network transfer. |
| Archive | `node scripts/pack-local.mjs <directory>` | 218 individual archives and umbrella; SHA256SUMS and source byte-matches. This alone is not install verification. |
| Installation | `node scripts/verify-install.mjs <archive-directory>` | Clean offline npm installation of all local archives, manifest scope, zero runtime dependencies, exact source byte-matches, no lifecycle scripts or registry lookup. |
| Release | GitHub Actions | Audit development tooling, all six browser configurations, install verification, immutable tag, all archives and checksums. |
| GitHub Packages | Separate release job | Only GitHub's npm package registry; verify each registry version SHA512 against its archive. No npmjs publication/staging. |

The CI matrix and release workflow are independent gates. Never infer a successful deployment, installation or registry publication solely from a source count. Local archive candidates are explicitly distinct from installation proof.
