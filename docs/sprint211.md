# Study 211 · Open bed ends in C-9 and C-10

## Reading the photograph

[The Shipbuilder, Midsummer 1911, p. 96, figure 109](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96b-FirstClassThreeBerthStateroomOnCDeck-500.jpg) shows a three-berth C Deck arrangement. The [plate listing](https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-06-PassengerAccommodation.html) associates the example with C-9 and similar rooms. The [period account](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes two bedsteads with a folding upper. This is evidence for the type, with the photograph used by comparison. It cannot identify a particular piece of furniture aboard Titanic.

On the 500 × 316 image, inspect x 232–318, y 139–202 below the stowed upper. There is a raised centre field below a separate curved rail. Five short vertical members appear between them. The shoulders curve back toward the posts with open space below. At x 275–440, y 209–316, the nearer foot has longer turned members under a low crest. The table and frame edge hide part of this end. The other foot, at the left margin, repeats the open rhythm.

The [C Deck plan, figure 106](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/94b-PlanOfStateroomsOnCDeck-ForwardOfGrandEntrance.jpg) shows a matching layout for C-9 and C-10. Apply the profiles only to these four lower beds. See [study 207](sprint207.md) for the [Titanic court drawing](https://catalog.archives.gov/id/5722336), the entrance correction, bed positions, pillow uncertainty and separate basin evidence.

## Geometry and limits

Replace the flat end panels with open joinery. Each bed retains its posts, feet, finials and bedding. The upper rail at the head rises to 953 mm above the local frame datum. A shaped panel rises to 758 mm at its centre. Five short balusters and two curved returns bridge the gap. Ten longer balusters across the foot carry a rail rising to 660 mm. The concealed foot count, heights, widths, turning profiles and their repetition on the opposite lower and port pair are estimates. The photograph is oblique and supplies no measured elevation.

The 1.97 × 0.84 m footprints, folded panel positions, inventory, door swings and collision map are unchanged. The profiles use the existing streamed meshes. The primitive calculation adds 736 triangles per bed, or 2,944 across the four. The comparison baseline is commit `337d13a`.

## Inspection

Enter C-9 and look aft toward the inboard bed from x 8.07 m, station 20.72 m. From x 7.80 m, station 22.05 m look down toward the outboard foot. Compare C-10 on the other side of the alley system.

Run `node viewer/check-211.mjs` to probe both faces of each shaped end, the changes of thickness along the sixty small uprights and the actual gaps between them. Clear openings must also pass through the adjoining bedding and trim meshes at the sampled heights. [Check 207](../viewer/check-207.mjs) covers the original footprint, pillow, post, stowed berth, room approach and door tests.

![C-9 open bed ends](views/review213/213-RAIL211.jpg)
