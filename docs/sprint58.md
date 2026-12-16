# Sprint 58 · Forward shell, stem casting and anchor cheeks

Choose **Hawse** or search for *bower anchors*. Compare **BowName**,
**Departure** and **PortBow**. The [Southampton departure](https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg)
shows the low, dark side fitting against the bow. The [opposite view](https://commons.wikimedia.org/wiki/File:Titanic_leaving_Southampton.png)
checks the silhouette. Neither gives a reliable depth for the centre throat.
[Study 57](sprint57.md) records the camera fits. Those landmark errors still
apply. No shift to the wing or counter was justified by the bow work.

## Evidence and registration

* **Documented.** The [1911 Shipbuilder account of hull construction](https://www.encyclopedia-titanica.org/building-of-the-hulls.html)
  identifies the cast-steel hawsepipe at the stem for the central anchor wire.
  [Olympic in dry dock, figure 14.3](https://rms-titanic.fr/otb/armement/gaillards/ot_gaillard_av_ja_01.pdf#page=14)
  provides comparative evidence for the curved side anchors.
* **Comparative.** [Bob Read’s reconstructed sheets 1, 3 and 8](https://titanic-cad-plans.website/titanic-plans/)
  constrain profile, end view and half-breadth. At 144 dpi, the sheet 1 side
  fitting is around (11030, 2801). Using [frame 1 and the keel](skin.md#registration)
  gives about −32.63 m station and −2.78 m height. Use −32.65 and −2.78 m
  in place of −32.88 and −1.72. Sheet 3 at x 1000 gives a pointed vertical
  casting about 24 by 82 pixels, approximately 0.61 by 2.08 m. The centre
  lies roughly 100 pixels below the deck edge. The lip projects an estimated
  0.18 m. The visible mouth ends in a blind recess. No internal wire run
  is claimed.
* **Inferred.** At 12,096 pixels across sheet 8 the half-breadth detail
  begins near (9630,2310). At local column 601, roughly six metres abaft
  the extreme bow, the deck is about 113 pixels off centre and the lower
  lines converge before reaching the stem. Use the existing 19.1 m line
  above keel and blend to the stripe underside, with the full correction
  forward of station −32 fading out by −15. This removes the abrupt flare
  just below the old upper plating joint. It is a fitted surface, pending
  yard offsets. At the anchor station the half-breadth increases from
  about 1.5 m at height −5.3 to 2.3 m at the cheek and 3.3 m near deck.
  The deck, loaded draft, wing stations and stern are retained.

## Fit and access

The first pass left a ridge at the −30.8 m paint control and a scuttle rim
projecting through the seam. Sample the control in the loft, project fittings
and lettering onto the resulting triangles, and check both sides. The narrower
shell exposed the ends of the [watch quarters](sprint47.md). Step both D floors
inboard, rotate the foremost double rack on each side and shift the adjacent
racks without shortening them. The partitions and individual bed orientations
are clearance estimates. The 108 berths, four thresholds and watch access
from the forward well remain.

Run Node on viewer/check-58.mjs for the flare, casting, 560 scuttle vertices
and 40,434 interior vertices. Checks 46 and 47 cover both directions to the
well, washrooms and machinery, including access to every rack. Run check-form,
check-skin, check-56 and check-outfit for displacement, markings, lower panels
and bow hardware. The submerged controls were unchanged.

## Integrated inspection

A closer browser view showed the C Deck slab and stepped lining cutting
through the shell by about 10 mm. Allow up to 100 mm additional clearance
forward of station −21, reaching the full allowance at −26. This is a model
fit. The revised check includes the forepeak and C Deck lining. Raking views
still show a few fine specks beside the name. At the nearest checked points
the lining is inboard, so no further change to hull width is supported.

![Hawse and revised forward shell](views/review61/view58.jpg)
