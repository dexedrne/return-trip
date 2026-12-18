# Return Trip

[Download Return Trip](https://github.com/dexedrne/return-trip/releases/latest/download/return-trip.html)

Does the right edge of your game disappear when you come back from a wallet or a text? Mark the layout, switch apps, return and wait a second. Compare the layout and visible widths, then save the trace as JSON.

<img src="docs/preview.png" width="420" alt="A simulated 84-pixel layout change with resize events and timestamps">

## Test your own web app

The standalone file measures its own window. To measure your installed game, serve return-trip.js from the same origin and include it once in a test build.

```html
<script defer src="/return-trip.js"></script>
```

Call `ReturnTrip.mark()` before leaving the app. Inspect `console.table(ReturnTrip.samples)` after returning. You can also listen for the `returntrip` event on window and read the latest row in `event.detail`.

The last 80 events live in memory. A reload clears the trace. The script records elapsed milliseconds, visibility, layout width, visual viewport dimensions and scale. It never reads links, wallet details or typed input. No storage writes or network calls.

## Quick check

Open index.html with return-trip.js alongside it. Mark a 951 CSS pixel window, resize to 867 and wait for the settled row. Expect a change of -84 px. Resizing simulates the difference. A trace alone cannot prove which pixels the device painted.
