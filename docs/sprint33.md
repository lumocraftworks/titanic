# Study 33 · Lamp room, baths and racquets

## Lamp room

Use the C Deck strip on [NARA 5722336, Exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). In the 13,249 × 11,481 scan crop from (10430,9150), bow right. The port break is near column 84, the galley partition at 195, and the stair side at row 244. The door symbol sits just outboard, near row 211. Compare the [Swiss collection C Deck](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) at the forward edge of the well.

The registered third-class stair enclosure ends at x −7.325 m. Retain the existing x −7.99 m leaf with 0.83 m opening and outward swing. Cut the solid backing and move the C006 boundary from −8.65 to the stair side. The 2.55 m depth fits the roughly 111 pixel return at 43–44 pixels per metre. C335 reserves the forward remainder for the crew galley. The atlas extends to the shell. The walkable lining stops at x −10.93 for clearance. Shelf heights, turned lantern profiles, guards, handles, finishes and inventory are inferred. No lamp type is asserted for Titanic.

Search **LAMP** or approach from the well. The viewer switches between W and L below the forecastle. The upper deck remains continuous. Run `node viewer/check-11.mjs`, `node viewer/check-33.mjs` and `node viewer/door-audit.mjs`. The lamp-room mismatch in [study 32](sprint32.md) is resolved. Both faces respond, the shut leaf blocks both approaches, and six traversals at three speeds passed along with 544 sampled body checks.

## F Deck swimming bath and Turkish suite

Use the [F plate](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) with the [E stair landing](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf). On the 1020 px F reduction with bow right, register E and F bulkheads near columns 522 and 291 at stations 38.6356 and 56.0092 m. The pool centre near column 429 gives about 45.6 m. The controls use 45.652 m. [The Shipbuilder, June 1911, figs 87–89](https://www.encyclopedia-titanica.org/passenger-accommodation.html) provides the comparative 30 × 14 ft (9.144 × 4.2672 m) opening, starboard position forward of the baths, screen, lamps and fountain. The plates and Olympic examples are comparative evidence. They cannot establish every Titanic detail.

The first browser pass showed the hull through the forward corner. The F envelope at the E bulkhead allows about 13.12 m from centre. Use a 13.065 m lining and move the opening 0.27 m inboard to x 7.97–12.2372. Keep the basin empty for inspection. The exterior sea is masked inside the basin and court. The [pool account](https://www.titanicpages.com/swimmingpool) supports 13 cubicles and two showers. Use [Milford](https://www.jmilford-titanic.com/2014/05/the-turkish-baths.html) as secondary guidance for a provisional 7 ft depth. No Olympic diving boards assumed. Curtain arrangements, ladder ends, curvature, depths, floor slope and exact stall pitches remain open.

From the E Grand landing descend across the ship to starboard. Turn forward into the pool or aft into cooling. The changing and shampoo branch returns through cooling. Continue aft through temperate and hot rooms to steam. This is a circulation hypothesis. The division of rooms, thresholds, step count, swings and clearances require better Titanic detail plans. The [Turkish bath account](https://www.titanicpages.com/turkishbaths) guides the suite. The screen repeat, arch profiles, pedestal, lamps, couches, marble slabs and bench joinery are inferred geometry. Lower hull light centres remain unconfirmed. No shell cuts were made.

## Squash court

[The Shipbuilder, fig. 89 and adjacent text](https://www.encyclopedia-titanica.org/passenger-accommodation.html) places the spectators at the after end, at F level. Replace the two longitudinal strips with a transverse gallery above the back of the court. Keep the centreline G floor 30 × 20 ft (9.144 × 6.096 m), open to the E overhead ahead of the gallery. Compare the [D](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf), [E](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf), [F](https://titanicverein.ch/wp-content/uploads/2012/12/planfdeck.pdf) and [G](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) plates. On the same F reduction, D and E bulkheads are near columns 744 and 522. With those anchors the forward end near column 887 falls about 11.57 m aft of the forecastle break. Set the front to 11.58, rear to 20.724 and D bulkhead to 22.1764. The old 12.50 m start left only 0.5324 m behind play.

[Joseph Wheat, British inquiry, day 9, questions 11041 onward](https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat02.php) discusses both the starboard stair and the stair aft of the court. The questioning concerns access and bulkheads. It gives no surveyed flight dimensions. The [access discussion](https://www.encyclopedia-titanica.org/community/threads/which-stairs-were-used-to-get-to-the-turkish-bath-pool-andd-squash-court.17607/) is a secondary lead only.

Walk forward along D008 from the starboard side of the Grand landing. Turn inboard at D066 and descend towards the bow. Return aft alongside the stair at E088 and descend again to F078. Walk aft along the starboard side into F017, or take the transverse flight F018 down to G012. Enter G010 through the rear door. No direct route through the aft bulkhead is assumed. The gallery projects 1.404 m in this fit. The stair turns, passage width, projection, door side, beams, supports, rail profiles, service boxes, front board and lines are adjustable interpretations. Dimensions in the controls apply at nominal deck levels. The model still uses the ship’s sheer and camber under the playing floor. The historical levelling treatment needs a section drawing.

## Review in the viewer

| Search | What to check |
| --- | --- |
| [LAMP](views/review33/LAMP.png) | Port well threshold, shelves and lantern guards |
| [POOL](views/review33/POOL.png) | Clear walk around both ends, returned handrails and open cubicles |
| [BATHS](views/review33/BATHS.png) · [FOUNTAIN](views/review33/FOUNTAIN.png) | Screen relief, lamp profiles, dressing table, locker and archway clearance |
| [STEAM](views/review33/STEAM.png) | Bench rails across the hot-room partition |
| [RACKETS](views/review33/RACKETS.png) · [GALLERY](views/review33/GALLERY.png) · [COURT](views/review33/COURT.png) | Stair approach, sightline down to the court and return view from the floor |

The dressing table, mirror and locker follow the list in the cooling-room text accompanying fig. 87. Their positions and profiles are inferred. Treat the mirror as a plain insert. The two pool ladders are for visual inspection. Entry into the basin is disabled. The four bath doors and court door operate from either side.

Run `node viewer/check-33.mjs` for shut stops, targeting, swing samples against registered furniture and 120 directed walks. Run `node viewer/check-routes.mjs --survey` for the ship survey. It passed 1,766 directed routes, 93,296 floor and headroom samples and 746,368 body samples. These are checks of selected paths through the exported mesh. They do not establish historical certainty or verify every possible movement. The [door register](spaces/doors32.csv) covers 693 panels, with 609 complete, 9 reserved, 7 partial and 68 unresolved. Its scope includes storage and hull closures.
