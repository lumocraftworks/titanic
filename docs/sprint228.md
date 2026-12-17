# Study 228 · Diagnosing missing scenery

## Reporting

Open **Viewpoints → Copy loading report** at the point of the problem. Opening Viewpoints freezes the snapshot, so a delayed download completing before you press Copy does not erase the evidence. Close and reopen for a fresh report. If clipboard access fails, save the JSON download. In local builds **Comment** records the same information alongside the usual pose when the note opens. Existing notebook entries remain readable. Both paths require a working viewer and neither sends any report automatically.

Review the JSON before sharing. It includes the build, location and speed setting, resident and requested model names, outstanding and required sections, recent failures, evictions, timings, resource counts and WebGL context state. No request URLs, hardware identifier or screenshot are collected. Manually attached evidence may still contain identifying information. The [feedback guide](community-feedback.md) covers the notebook and attachments.

The browser reports a section as loaded after the viewer prepares it. The scene can still look incomplete if a source mesh is absent, occluded or culled. The viewer guards required surfaces separately from nearby optional fittings. Pending transfers can be normal while moving. Compare missing required sections, actual loading waits and recent failures before interpreting a pause. Cumulative processed bytes include repeat loads. They do not measure current GPU memory. Geometry and texture counts come from [Three.js renderer statistics](https://threejs.org/docs/#WebGLRenderer.info) and serve as indicators of resource pressure.

## Reproduce

Run `node viewer/test-228.mjs http://127.0.0.1:4176/` or substitute the deployed explorer URL. Each fresh Chromium page starts at GRANDE. Face starboard and strafe aft to station 68 m on E Deck, then forward to 61 m. The walks cross the bridge to amidships streaming boundary at 65 m at 6× and 1×. Use `--quick` for 6× alone. Add `--fault` to intercept the first required bridge request with a simulated HTTP 503 inside the test browser. It never changes the server. The fallback response is also intercepted when the browser first tries Brotli.

The test samples every stats update, rejects a released loading guard with required geometry missing, checks the two-request limit and WebGL context, and waits for the requested set to settle before copying a report. It logs waits, peak resource counts, processed bytes and evictions for comparison across builds. Review screenshots and walk the route on target devices for visual gaps. The software renderer does not establish native frame rates. Keep the existing [geometry limits](../CONTRIBUTING.md) in force independently of this test.
