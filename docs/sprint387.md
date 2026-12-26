# Washstands in B-7 through B-10

Visit [B-7](https://rmstitanic.app/explore/?start=B07) or [B-9](https://rmstitanic.app/explore/?start=B09) and turn inboard. The basin sits beside the sofa, with the mirror cabinet against the partition. Compare [B-10](https://rmstitanic.app/explore/?start=B10) on the other side.

![B-7 and B-9 in plan showing furniture, the door opening and route clearance](plan-387.svg)

## Evidence and placement

[The Shipbuilder, 1911](https://www.encyclopedia-titanica.org/passenger-accommodation.html) includes a washbasin among the standard contents of single-berth rooms. The [berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) lists these rooms with a sofa place. The [B Deck exhibit](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) and [existing room study](sprint40.md) supply the compartment layout. The sources support the fixture type more strongly than its location. No room-specific plumbing plan has been established.

The model turns the existing B-11 stand through 90 degrees. It occupies 660 mm along the inboard lining and projects 490 mm into the room. The legs follow the local deck slope. Cabinet frames, taps and mirror plates follow the comparative [single-room fittings](sprint386.md).

## Fit checks

The initial 40 mm gap beside the sofa overlapped the padded route endpoint in the inner rooms by 10 mm longitudinally and 2 mm across. Moving the stand 20 mm closer to the sofa keeps the original walk unchanged. No doorway moved.

| Model distance in mm | B-7 and B-8 | B-9 and B-10 |
| --- | ---: | ---: |
| Gap to sofa | 20 | 40 |
| Bed to cabinet front | 838 | 1,403 |
| Minimum margin outside the viewer's 210 mm path padding | 10 | 550 |
| Stand to limit of door swing along the ship | 765 | 735 |
| Span between doorway and bed at entrance wall | 215 | 790 |

The last span would leave zero fitting allowance even in the larger pair for the [790 mm C-12 wardrobe](sprint67.md). Wardrobe, dressing table and pipe routes remain open. The narrow margins are checks of this model, not historical tolerances.

Run `node viewer/check-387.mjs` after export to sample all four routes at intervals of at most 1 mm, check the stand and mirror positions, and probe the new cabinet fittings. Studies 40, 67 and 220 test door operation, the fixture register and reflections. Forward B Deck fittings now use the [five-metre groups](sprint383.md) already tested amidships. The [bridge walk](sprint379.md) turns at station 26 m to cover all nine groups.
