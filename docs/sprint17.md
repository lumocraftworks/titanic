# Study 17 · Promenade continuity and viewer comments

Open the same-network viewer and choose **Comment** or press **Enter**. Describe the issue and select **Save comment**. A short receipt confirms the Mac mini saved the note. It is available for investigation in a later chat turn. The button does not send a chat message or start a job.

## What to inspect

* **Screen** follows the port enclosed A promenade aft from station 34. Compare the edge angles, head channels, brackets and pipe clips with **Browne** on the open part. Use `?start=7` to walk the starboard side.
* **AftHall** looks toward the forward return of the after Grand Staircase. Use `?start=G3` to turn around inside it. Inspect the forward flights from `?start=G1` and `?start=G2`.
* **Collapsible** shows the near side of C inside the cutter. **Cradles** looks along the port boat row. Use `?start=6` to walk along the starboard row. Each named camera is available through Whole ship and accepts `?view=` followed by the name.

[Enclosed A Deck](views/review17/Screen.png) · [Grand Staircase exterior](views/review17/AftHall.png) · [Collapsible C](views/review17/Collapsible.png) · [Port boat supports](views/review17/Cradles.png)

## Walk review

The contact sheets pair the two sides at the same stations, recorded in metres aft of the forecastle break. Negative stations lie forward of it. The two long exterior passes use 10 m intervals. The last pair looks back along each run. The shelter sheets use tighter intervals. U and V denote the forward and aft D Deck spaces. The start sheets show the 61 individual walking presets in menu order. Their labels indicate camera position, including the side of the centreline. These 298 views sample accessible areas and do not cover every possible sightline.

| Pass | Standing | Seated |
| --- | --- | --- |
| A promenade | [30 views](views/review17/A-standing.jpg) | [30 views](views/review17/A-seated.jpg) |
| Boat Deck | [28 views](views/review17/T-standing.jpg) | [28 views](views/review17/T-seated.jpg) |
| B, C and D | [30 views](views/review17/Shelter-standing.jpg) | [30 views](views/review17/Shelter-seated.jpg) |
| Walking starts | [61 views](views/review17/Starts-standing.jpg) | [61 views](views/review17/Starts-seated.jpg) |

## What the evidence supports

Grades apply to specific decisions in this revision. **A** means Titanic documentation, **B** a strong inference from repetition or continuity, **C** a compatible sister-ship comparison, **D** a provisional construction detail, and **E** unresolved. Earlier studies retain their original grading. An observed pattern can have estimated dimensions.

* **A and B, A promenade.** [Browne's port photograph](https://commons.wikimedia.org/wiki/File:Titanic%27s_A_Deck_promenade_on_portside.png) and [the earlier alignment](sprint14.md) establish the open bay as the starting point. Use the existing 42 openings on each enclosed side for the sash and beam pattern. The wider crew passage division and both expansion locations interrupt regular spacing. Continue the framing to the changing house faces. Keep the reading room projection on port. The cable stays on the open part. The lower cable remains optional.
* **B and D, fittings.** [The underside study](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Boat-Deck-Underside.pdf) informs the structural comparison. The precise sash grips, attachment sizes, pipe routing and repetition in the screened portion are reconstructions. [Baywork](../exterior/baywork.py) shares casings, skirting and overhead trim across the walkable faces. [Walkway](../exterior/walkway.py) cuts seams at both expansion strips. Chair runs retain their earlier layout. The [private promenade photograph](https://commons.wikimedia.org/wiki/File:B515355.jpg) and [B Deck register](sprint12.md) constrain B. Keep the extra starboard leaf. C follows its actual narrowing sides, library openings and closed gangways. D follows its hold trunks and landing walls. No identical set of furniture or windows has been assumed for different accommodations.
* **B, stair enclosures.** [Exhibit 14, sheet 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg) and [the stair study](sprint13.md) provide the plan context. The model blocked passage at several transverse boundaries without a wall reaching the side casing. Shell returns now meet both sides on A and B and the forward Boat Deck. The aft A house narrows before the smoking room. The former glass planes were buried inside the 128 mm wall. Place all twelve on the outer face. The second arched light aft moves 0.30 m aft to station 133.50 to clear the jamb, an inferred correction. Door headers and casings preserve the inspected side openings. The wall thicknesses and precise junctions are estimates. These are corrections to existing spaces, with no new public route implied.
* **A and D, boats.** [Inquiry table](https://titanicinquiry.org/BOTInq/BOTReport/botRepLSApp.php), [stowage plan](https://www.encyclopedia-titanica.org/titanic-deckplans/boat-deck.html) and [boat dimensions](outfit.md). The original hull vertices cleared the nominal surface, but A and B approached the roof to 47 mm and C and D the deck to 77 mm with no bearers. The four remain folded. The new adjustable `foldedBed` in [controls](../exterior/controls.json) sets the allowance over the high corner of the footprint in metres, bearing offset as a fraction of length, and pad width in metres. Resulting minimum hull clearances are 184 and 190 mm. The two cutters remain outboard. The 14 large boats retain the earlier keel height. Timbers now bear on the local sheer and crown. The 9-inch frame centres remain unchanged. Fitting the frame edges to the polygonal sections removed exposed ribs visible in the first review. Exact chock profiles and folded heights are estimates.
* **E, withheld.** Unrecorded doorways, changes of access, extra window bays and undocumented changes in rigging remain unresolved. Sister ships can support comparisons where fitted arrangements agree. No incompatible features were copied from them in this pass.

## Comment records

The local server accepts a same-origin JSON POST at `/comments`. It writes a JPEG of the WebGL canvas and a matching JSON file in the Git-ignored `observations/` directory. Files include a timestamp and receipt ID. The record includes camera position in Three.js world metres (starboard, up, aft), quaternion, projection, canvas dimensions and walk or orbit state. The server has no read endpoint for notes. Anyone who can use the LAN viewer can submit notes. Keep it on a trusted network. The standalone file and failed submissions offer a JSON download with the embedded image for attaching in chat.

To investigate a note locally, inspect the saved image, then run `node viewer/review-17.mjs --note path/to/note.json` to render that camera against the current build in `output/review17/replay.jpg`. This uses the saved projection and viewpoint. Streaming time, shadow state and subsequent model changes may affect the result. The original JPEG records what the reviewer saw.

## Reproduction

Use [the previous build commands](sprint16.md) and add the following checks. The review script renders both eye heights using the viewer and compact streaming thresholds. Its camera control is confined to the test bundle.

```sh
node viewer/check-17.mjs
node viewer/test-comments.mjs
node viewer/review-17.mjs
node viewer/sheets-17.mjs A T Shelter Starts
```

The exported scene contains 16 validated GLBs totalling 102,274,532 bytes and 2,153,146 stored triangles. The full shell carries wall returns and boat supports. Repeated hardware remains in nearby sections. Floor and body tests sampled 61,911 positions and 495,288 offsets along the 106 mapped connections. Compact-mode tests picked the hardware on either side of the 65 m section boundary at two eye heights, then verified that the local geometry unloaded in the overall view. Additional rays tested 36 bearings, 80 transverse wall points, 12 hall panes, the side door openings, 84 sash pulls and paired trims. They establish consistency with the modeled surfaces. The evidence grades describe historical confidence separately.
