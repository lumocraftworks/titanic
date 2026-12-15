# Inspection lighting

[Compare the same fireplace view](views/lighting/index.html) · [Forward Grand Staircase](views/lighting/G1.png) · [Promenade](views/lighting/A14.png) · [Phone controls](views/lighting/phone-panel.png)

Open the sun button beside **Comment**. Drag **Brightness** from 60% to 155%. The initial value is 100%. Turn **Light the model** off to compare with the original daylight. **Shift+F** makes the same change without opening the panel. **F** alone still toggles the scale figures.

Inspection starts on in **Auto**. A browser remembers the switch, brightness and quality locally when storage is available. The standalone file and the web viewer may have separate preferences. The current scene lighting is visible in comment previews.

| Mode | What you see |
| --- | --- |
| Auto | Uses Lightweight for coarse pointers, reduced rendering quality or a drawing buffer larger than 3.2 megapixels. Otherwise uses Detailed. |
| Lightweight | Neutral fill, softer sunlight and a directional light from above the viewer’s left shoulder. Works throughout the ship. |
| Detailed | Adds short-range screen-space ambient occlusion. Look at the edges of the mantel, beneath the seats and around the clock relief. |

The extra light follows the camera. It helps compare shapes and does not simulate April 1912 lighting. No material textures or baked light maps are added. Detailed mode uses the current frame's colour and depth buffers. Its contact shadows fade with distance and depend on what is visible on screen. Use Lightweight if movement slows or fine edges look grainy.

## Repeat the review

Run `npm run build` against the exported model, then `node viewer/test-lighting.mjs`. Set `VIEWER` to the server root to test the streamed build. Captures go into `output/light`. Browser checks cover mobile and desktop layouts, brightness retention, both quality overrides, the comparison shortcut, changing ship sections, whole-ship mode and the comment preview. The reference images here use the current model without material textures.
