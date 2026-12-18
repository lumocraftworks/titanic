# Study 273 · One working pair at each dining entrance

Walk aft through reception on D Deck to either side of the No. 2 casing. Close the doors at station 73.2984 m, then open them again. The two glazed leaves at each entrance swing into reception. Look back from the dining side. The extra solid doors standing against the jambs have been removed.

## Why these four leaves changed

[Figure 76 of The Shipbuilder](https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/73-PlanOfFirstClassDiningSaloon.jpg) and the [comparative D plan](https://titanicverein.ch/wp-content/uploads/2012/12/planddeck.pdf) show the relationship of the two rooms to the casing. The [inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies the actual deck and room sequence. The plate predates the voyage. None of these establishes a second independent pair at either threshold.

The [registration trial](sprint270.md) found four contacts at the hinges. [Study 25](sprint25.md) had placed fixed leaves at every first-class D reception opening. [Study 55](sprint55.md) later supplied working pairs at X352 and X355. Both versions occupied the same jambs. At the outer starboard jamb the moving hinge axis at x 6.130 m lay inside the older obstacle from 6.092 to 6.198 m. The two static mesh batches in the prior amidships export contained 240 timber and 560 hardware triangles. All 24 test rays struck the old panels.

Remove just those four stationary leaves and collision boxes. The eight fixed leaves in the bridge section at the entrance and reception side openings stay in place. The modeled 2.38 m openings at x ±5 m, glazing, hardware, and swing directions remain estimates. No room, light, texture or opening position changed.

## Verification

Run `node viewer/check-273.mjs`. At x ±3.855 and ±6.145 m, trace 180 mm across each old panel position at 210, 590 and 980 mm aft of the wall, 430 and 1,420 mm above the deck. All 24 paths now clear. Test each working pane from both faces while closed, open and reclosed. Check the open threshold at three heights on three lines. Together these make 66 geometry probes. Walk both ways through each open pair on the centreline and 700 mm either side at 1×, 3× and 6× for 36 crossings. Checks 25, 55, 262 and 270 cover the remaining fixed leaves, working door register, seats and alternative layouts.
