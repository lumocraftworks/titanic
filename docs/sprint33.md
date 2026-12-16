# Study 33 · Lamp room, baths and racquets

## Lamp room

Use the C Deck strip on [NARA 5722336, Exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg). In the 13,249 × 11,481 scan crop from (10430,9150), bow right. The port break is near column 84, the galley partition at 195, and the stair side at row 244. The door symbol sits just outboard, near row 211. Compare the [Swiss collection C Deck](https://titanicverein.ch/wp-content/uploads/2012/12/plancdeck.pdf) at the forward edge of the well.

The registered third-class stair enclosure ends at x −7.325 m. Retain the existing x −7.99 m leaf with 0.83 m opening and outward swing. Cut the solid backing and move the C006 boundary from −8.65 to the stair side. The 2.55 m depth fits the roughly 111 pixel return at 43–44 pixels per metre. C335 reserves the forward remainder for the crew galley. The atlas extends to the shell. The walkable lining stops at x −10.93 for clearance. Shelf heights, turned lantern profiles, guards, handles, finishes and inventory are inferred. No lamp type is asserted for Titanic.

Search **LAMP** or approach from the well. The viewer switches between W and L below the forecastle. The upper deck remains continuous. Run `node viewer/check-11.mjs`, `node viewer/check-33.mjs` and `node viewer/door-audit.mjs`. The lamp-room mismatch in [study 32](sprint32.md) is resolved. Both faces respond, the shut leaf blocks both approaches, and six traversals at three speeds passed along with 544 sampled body checks.
