# Return Trip

See what changed on screen when you leave a web game to open a wallet or read a text and come back, for example when its right edge has disappeared.

**[Open Return Trip](https://vyvanse.beer/return-trip/)**, or save the [HTML file](https://github.com/dexedrne/return-trip/releases/latest/download/return-trip.html) to use it offline.

Mark the layout, switch apps, come back and wait a second. Compare the layout and visible widths, then save the trace as JSON.

<img src="docs/preview.png" width="420" alt="A simulated 84-pixel layout change with resize events and timestamps">

## Test your own web app

The page above measures only its own window. To measure your installed game, put [return-trip.js](return-trip.js) on the same site and load it in a test build.

```html
<script defer src="/return-trip.js"></script>
```

Call `ReturnTrip.mark()` before you leave the app and `console.table(ReturnTrip.samples)` when you are back. Each new row also arrives as a `returntrip` event on `window`, in `event.detail`.

The last 80 events stay in memory until a reload: milliseconds, visibility, layout width, visible size and zoom. It never reads links, wallet details or typed text, stores nothing and makes no network calls.

To try it on a computer, mark the layout, make the window narrower and wait for the `settled` row. Going from 951 to 867 px shows a change of -84 px. A trace is what the browser reports. It can't prove which pixels the screen painted.

More tools for mobile web games: [dexedrne.github.io/tools](https://dexedrne.github.io/tools/#mobile)

MIT, see [LICENSE](LICENSE).
