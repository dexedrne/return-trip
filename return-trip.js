/* Load once with defer. Inspect ReturnTrip.samples after returning to your app. */
(() => {
  if (window.ReturnTrip) return
  const samples = []
  let timer
  function record(event) {
    const v = window.visualViewport
    const row = {
      ms: Math.round(performance.now()), event, hidden: document.hidden,
      layout: document.documentElement.clientWidth,
      visible: Math.round(v?.width ?? innerWidth),
      height: Math.round(v?.height ?? innerHeight),
      scale: v?.scale ?? 1
    }
    samples.push(row)
    if (samples.length > 80) samples.shift()
    window.dispatchEvent(new CustomEvent('returntrip', {detail: row}))
  }
  function observe(event) {
    record(event.type === 'visibilitychange' ? (document.hidden ? 'away' : 'return') :
      event.type === 'pageshow' && event.persisted ? 'restored' : event.type)
    clearTimeout(timer)
    if (!document.hidden) timer = setTimeout(() => record('settled'), 900)
  }
  document.addEventListener('visibilitychange', observe)
  for (const type of ['pageshow', 'pagehide', 'resize', 'orientationchange']) {
    window.addEventListener(type, observe)
  }
  window.visualViewport?.addEventListener('resize', () => observe({type:'visual resize'}))
  window.ReturnTrip = {samples, mark: () => record('mark')}
  record('start')
})()
