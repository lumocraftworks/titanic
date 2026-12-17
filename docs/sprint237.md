# Study 237 · Looking through the screened side lights

Stand at PORT237 on D Deck facing port at station 72.90 m. Lower the eye height and look up through the leaded screen. The paired round apertures are deeper than the rectangular screen. This differs from the duplicated frames corrected in [study 233](sprint233.md).

## What warrants a cut

[The Shipbuilder's accommodation account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes the paired arrangement. Compare the stations in [study 27](sprint27.md), [Read's profiles](https://titanic-cad-plans.website/titanic-plans/) and the [deck reservations](https://catalog.archives.gov/id/5722336). In the model, 56 first-class reception and dining screens serve 112 upper and lower ports. The other matched treatments comprise 21 forward D shelter lights, 25 second-class dining lights and 29 third-class dining lights on F.

On the previous export, centre rays hit both a solid lining and the station loft at all 187 positions. The forward and F Deck fittings also used solid retainers. Open the two surfaces on the same axis, retain a twelve-sided lining between them, and hollow the metal rings. Preserve the existing decorative screen, dogs and hinge bars where modeled. Bore radius is the smaller of 0.391 times the profile diameter and half that diameter less 36 mm. This is an adjustable clearance assumption. Exact throat profiles, glazing transmission, dogging arrangements, deadlights and individual service conditions remain unverified.

## Reproducible checks

* Run `node viewer/window-audit.mjs` and `node viewer/register233.mjs`. The original surface component tag describes the exterior disc. The grouped review distinguishes screened through ports from 853 pending cuts.
* Run `python3 plan/ports237.py` to compare the [1,040 positions](spaces/ports237.csv) to the atlas. Rank same-band, same-side plan envelopes at the station using the interpolated strip if available. There are 1,025 unique nearest results and 15 ties. Even zero plan distance can identify a broad reservation. Inspect deck breaks, frames, shut ports and room linings before accepting a match.
* Run `node viewer/check-237.mjs` against the six exported regions. Each of four offsets must meet both panes in both directions. The first-class offsets sample the central division. Elsewhere sample both sides of the centre bar. Of 1,496 probes, 1,374 clear all fittings and 122 cross decorative iron. At least two must clear per direction per light. This checks the aperture locally, without claiming unobstructed sight from a particular seat.
* [B partition margins](spaces/bays194.csv) remain negative by 75–270 mm at five stations per side. Study 194's 2,350 aperture and 94 eye rays still pass. Preserve these ten conflicts and the four A port service backings at 60.70, 64.36, 66.20 and 68.94 m until a measured partition or service plan supports changes.
