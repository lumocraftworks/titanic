# Fourteen G Deck sidelights and a narrow view

[Look to starboard from the greasers’ aisle](https://rmstitanic.app/explore/?start=GWATCH457). The pane beyond the upper berth is light 34. Farther aft on the opposite side, light 55 is harder to see through. From the tested standing position, only five points on a vertical line through the glass give a clear view.

![G Deck plan with the leading firemen to port, greasers to starboard, trial berth stacks, measured sightlines and fourteen numbered lights](plan-457.svg)

## What the evidence tells us

The [British inquiry report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) puts the leading firemen and greasers forward on G Deck. [Hendrickson, questions 4920–4929](https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php), places the greasers to starboard. The [comparative G drawing](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) supports extending the rooms beside No. 1 hatch. [Study 456](sprint456.md) explains the stepped partition. The purpose of the [aft service spaces](sprint458.md) and the arrangement of beds remain provisional.

The individual centres and nominal diameters come from [Bob Read’s modern profile sheets](https://titanic-cad-plans.website/titanic-plans/) through the [project registration](skin.md). The port marks at −18.65 and −14.55 m measure about 220 mm across. The other twelve are about 230 mm. The last starboard light sits 750 mm farther forward than the last port light. The new openings follow those observations without moving the glass. The measured depths below reflect the current lining and hull models. A yard section or interior photograph would help check the sleeve lengths and fasteners.

| Space | Port IDs | Starboard IDs | Inner face to glass |
| --- | --- | --- | --- |
| Forward sleeping area | 33, 47, 55 | 34, 48, 56 | 1.320–2.289 m |
| Beside No. 1 hatch | 65, 83 | 69, 84 | 1.464–1.929 m |
| Spiral landing | 92 | 93 | 2.233 m |
| Trial wash places | 104 | 98 | 2.393–2.541 m |

Lights 23 and 24 at −22.75 m are forward of [lower bulkhead A](sprint445.md). A different wall near the centreline lies behind them. They remain separate from the crew rooms pending a better reconstruction of the chain locker.

## How much of the view survives

Every one of the fourteen panes had an unbroken wall behind it. Each now has a physical opening, sleeve and retaining rim. The [register](spaces/sightlines457.csv) gives a standing eye position and aim for every pane. To check how sensitive each view is, the test casts rays at 1 mm intervals from 100 mm below to 100 mm above centre, at both eye heights. It holds the fore-and-aft aim fixed. The recorded heights describe that slice of the pane.

* At light 48 the standing eye clears 63 samples from 83 to 21 mm below centre.
* At light 55 the fitted partition leaves only 23 mm beyond the viewer’s clearance allowance at x = −2.42 m. A ray aimed 77 mm below centre hits the hinge. The clear samples are 83 to 79 mm below centre. Aim halfway between them. This view can still look almost closed.
* At light 104 the eye sits 90 mm forward of the mark to avoid the aft wall. The ray aims 34 mm aft of centre and 68 mm below it.
* None of the seated rays cleared the same fourteen slices. Other positions and oblique views remain untested.

## Keeping the count reproducible

The [original survey](spaces/lining433.csv) recorded six hits at the old room walls and six alongside the hatch and landing. The last two, 98 and 104, fell beyond its 2.25 m limit. Those two additional fixes do not reduce the old count. After [453](sprint453.md) and the twelve closures here, 183 observations remained at this stage. Of these, 42 on E, 50 on F and 37 on G match room walls. The other 54 need individual inspection.

[Study 461](sprint461.md) subsequently cleared eleven E Deck observations, leaving 172.

Run `node viewer/check-457.mjs` after export. It verifies 1,036 two-way rays, 504 rim and wall samples, fourteen standing aims, 56 checks with individual doors open, and 5,628 vertical sightline samples. Use `--write457` to refresh the register. [The shared F and G test](../viewer/sightlines457.mjs) loads the shell and both bow packs. Run `node viewer/check-453.mjs` for F, `node viewer/check-244.mjs` for the 530 through ports and `node viewer/check-433.mjs` for the original observations.
