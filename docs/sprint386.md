# Single-room fittings on B Deck

Visit [B-18](https://rmstitanic.app/explore/?start=B18) and look up along the bed wall. Compare the opposite arrangement in [B-24](https://rmstitanic.app/explore/?start=B24). Switch to seated height to see the small pocket and the scrolled sofa ends.

![Rack elevation and the corner overlap in the B-7 basin trial](plan-386.svg)

## Reading the evidence

The [Titanic berth key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies 24 B Deck rooms with a possible extra sofa place. The [1911 accommodation account alongside figures 107 and 108](https://www.encyclopedia-titanica.org/passenger-accommodation.html) describes single rooms with a bedstead, large sofa, wardrobe, dressing table and wash basin. The schedule establishes the sofa option. Applying one pattern of trim to B-7–12, 14–15, 18–21, 24–27, 30–33 and 36–39 remains an inference.

In [figure 108, page 96](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/96a-FirstClassSingleBerthStateroomOnBDeck-500.jpg), look above the right-hand bed for a projecting rack with crossed mesh, a central division and dark brackets. Below it is a small open pocket of uncertain purpose. A shaded fitting stands by the exposed headpost. At the left edge an upholstered arm curves into a scroll. The photograph illustrates an Olympic-class example without a cabin number. The [Project 401 gallery, image 31](https://titanichg.com/img/p401_gallery/1/image31.webp) provides a modern comparison for a divided rack in a different room.

* **Twenty racks.** Each 1.394 m shelf meets the partition on three knees. A 332 mm projection and underside 1.696 m above the bed's local floor leave the aisle unchanged. The exact pitch of the mesh, pocket form and heights are estimates. Omit B-9 and B-10 beside the end windows at station 24.46 m. The [recess geometry](sprint284.md) in B-38 and B-39 places the main wall too far from these beds for the same arrangement.
* **Twenty-four bedside fittings and sofas.** The [electrical account](https://www.encyclopedia-titanica.org/the-electrical-equipment.html) describes portable appliances and fixed lights. The exposed headpost supports a modeled stem and shade. Attachment, mounting height and power lead routing are uncertain. No illumination or cable run has been added. Scrolled arms return towards the seat fronts. The berth key gives no basis for transferring the second-class folding mechanism to these sofas.
* **Twenty washstands.** The [Olympic sale catalogue, pp. 13–14](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13) lists mirror cabinets, plated taps and fittings, possibly from later refits. The new frame, cornice, hinge plates and tap bonnets use comparative profiles. The earlier [washstand audit](sprint67.md) held back B-15. Its basin is actually at x +8.03 m, opposite B-14. The [outboard stand mirrors](https://github.com/lumocraftworks/titanic/blob/5a90b7e0c59ae9a36f866399484fb10f491a3105/exterior/cabins40.py) serve B-16 and B-17 at ±13.34 m. B-15 now has its own mirror cabinet without a duplicate plate on either outboard stand.

## The four missing basins

The [forward cabin inventory](spaces/cabins67.csv) still lacks B-7 through B-10 washstands. Try the B-11 stand, 660 × 490 mm, against each inboard partition, 40 mm aft of the sofa. Keep the walk endpoint and its existing 210 mm square padding on each axis.

| Rooms | Bed to stand | Margin along ship | Margin across ship |
| --- | ---: | ---: | ---: |
| B-7 and B-8 | 838 mm | −10 mm | −2 mm |
| B-9 and B-10 | 1,403 mm | +550 mm | −12 mm |

Negative margins on **both** axes indicate overlap. B-7 and B-8 narrowly fail this particular trial. B-9 and B-10 clear the endpoint along the ship. Test these four arrangements together with the wardrobe and dressing table before reserving space. Their positions, plumbing routes, wall panel spacing, skirtings and ceiling trim need another plan comparison. No trial basin or unsupported wardrobe has been placed.

## Verify

Run `node viewer/check-386.mjs` after export. It checks the delivered fitting groups against both orientations, the shell at the bracket feet, clear space above the shelves, the mirrored glass schedule and the four trial footprints. The three new families add 24,592 triangles. The B-15 cabinet belongs to the existing washstand family. Run checks 67, 77, 220 and 382 for the register, partition equivalence, mirror surfaces and earlier bed details. No textures were added.
