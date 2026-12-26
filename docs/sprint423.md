# C-75 opens into C-77

[Stand at the connecting door](https://rmstitanic.app/explore/?start=CLINK423) and open it toward the settee in C-77. Both alley doors can stay shut. The new leaf swings aft from its inboard hinge. To clear the approach in C-75, the outer bed now sits against the forward partition. The chair and washstand move aft. Both 1.97 m beds remain in each room.

![The C-75 door, C-77 furniture and a separate enlargement of the C-67 bath lobby](plan-423.svg)

## Reading the arc

On [court exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) from [NARA 5722336](https://catalog.archives.gov/id/5722336), inspect columns 5840–6270 and rows 9950–10225 of the 13,249 × 11,481 scan. The bow points right. At column 5914 the arc lies in C-77, and the straight stroke returns toward the alley. The [June 1911 Shipbuilder account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) preceding figures 98, 99 and 101 describes communicating suites, wardrobes, baths and lavatories on B and C decks. The specific room numbers and swing come from 14b.

Register columns 6047 and 5914 to stations 110.27 and 113.93 m. Rows 9997 and 10216 correspond to x +8.33 and +13.57 m. Those local scales are 27.5 and 23.9 mm per pixel. The opening centre near row 10116 reads about +11.18 m. X1762 connects C243 to C244 at +11.21 m with a fitted .76 m opening. The exact width, hardware and furniture positions remain estimates. The four sidelights and both alley doors retain their stations.

## Seven wardrobe suites

Seven rooms marked BATH previously had just a basin. Each now contains a transverse tub. A small step in the lobby gives the bath more depth than the WC. The pair between C-67 and C-69 runs the other way round from the other six. The fold obscures part of BATH here, but WC reads clearly aft. This puts the 96.60 m sidelight in the bath and the 97.50 m light in the WC. The shell openings stay fixed.

Inspect rows 9090–9310 on port and 9990–10225 on starboard. Each panel below reads forward to aft. The numbers identify the forward cabin, the two access records run WC then bath and stations are metres.

| Panel | Scan columns | Divider column | Model span | Fitted divider | WC / bath |
| --- | --- | ---: | --- | ---: | --- |
| Port 64 | 7565–7447 | 7525 | 73.19–75.65 | 74.23 | X525 / X526 |
| Starboard 57 | 7565–7448 | 7524 | 73.19–75.65 | 74.23 | X574 / X575 |
| Port 68 | 7190–7074 | 7147 | 82.50–85.05 | 83.54 | X527 / X528 |
| Starboard 61 | 7188–7074 | 7145 | 82.50–85.05 | 83.54 | X576 / X577 |
| Starboard 67 | 6670–6564 | 6603 | 95.51–97.98 | 96.94 | X578 / X579 |
| Port 80 | 6166–6051 | 6123 | 108.04–110.27 | 109.08 | X529 / X530 |
| Starboard 73 | 6164–6047 | 6116 | 108.04–110.27 | 109.08 | X580 / X581 |

The WC bays read roughly .83–.95 m long. For a visitor to turn just inside each gate the model allows 1.04 m, moving the divider about .1–.2 m into the bath. The WC door sits .08 m forward of centre and swings out into the recess, leaving the 1.08 m through passage clear. The bath door swings inward. At C-73 and C-80 it sits .12 m forward of centre. All fourteen widths of .66 m and these swings are trials. The original internal arcs are faint or absent, particularly near C-73/75. Wardrobe divisions stay independent.

The [Olympic sale catalogue, lots 461–465](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=20) offers a later sister-ship comparison for body baths. The 1.54 × .69 m tub is a model choice. The catalogue cannot establish Titanic’s precise fixture or placement.

## Verification

Run `node viewer/check-423.mjs` against a fresh export. Six walks between bedrooms with corridor doors closed passed at 1×, 3× and 6×. Across 181 swing samples the closest exported door vertex stayed .078 m from furniture footprints. At three heights 45 rays passed through the new openings and 84 stopped against the stepped returns and their end walls. The seven suites passed 84 walks, 28 two-sided operating positions and 14 sidelight assignments. The nearest open hardware was .226 m off the path centre, leaving only .016 m beyond the simulated body radius. That small margin and the uncertain internal doors warrant another look if a larger-scale detail emerges.
