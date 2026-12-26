# Installation
Each control is a single ES module. Download the matching JavaScript file from the gallery, then load it with a module script and use the corresponding custom element.
```html
<script type="module" src="./sprite-blink-switch.js"></script>
<form><sprite-blink-switch name="drive"></sprite-blink-switch></form>
```
GitHub Packages release commands after publication:
```sh
npm install @brajesh31-dev/sprite-blink-switch --registry=https://npm.pkg.github.com
npm install @brajesh31-dev/sprite-surge-controls --registry=https://npm.pkg.github.com
```
The registry may require GitHub authentication. Direct release archives will also be available. No runtime dependencies.

See [all short scoped install names](COMMANDS.md) and [the integration API](API.md). Set the scoped GitHub registry in your own npm config once; do not share or commit authentication tokens. The candidate archive checks are offline and independent of public npm.
