# Study 67 · First-class room schedules and sanitary fittings

## Coverage

The [audit](spaces/cabins67.csv) starts from the individual rooms represented
in the model. Compare the B and C strips of [court exhibit 14b](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg)
with the registrations in [28](sprint28.md), [30](sprint30.md),
[41](sprint41.md) and [43](sprint43.md). There are 101 numbered B entries
and 137 C entries, including four sitting rooms. B-99 through B-102 are
bedrooms with separate baths. No individual room is certified complete.
The three A reservations A028–030 still need a trace of the cabin divisions,
pantry, sanitary spaces, stairs and doors. Do not distribute rooms equally
across these blocks. Compare the A and B examples in figures 107 and 108
of [The Shipbuilder](https://www.encyclopedia-titanica.org/passenger-accommodation.html).

Coordinates are model bounds. Wardrobe returns cut into some of these
rectangles. The leaf count uses exact label matches only. The fittings
column counts scheduled objects inside the bounds, with selected suite
items transcribed from cabins26.py and parlour30.py. A review term means
a category is absent from the selected schedule. Check separate wardrobe
rooms, communicating doors, folded berths and dressing tables before adding
objects. Writing tables were optional in the account accompanying figures
91–93. Confirm radiator positions and service cupboards separately. The
source does not photograph each room.

## Construction study

[Olympic sale lots 269 and 273](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=12)
and [461–465](https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=20)
support framed cupboards, paired soap or sponge holders, taps, mirrors
and enamel body baths as comparative types. These are 1935 descriptions
and may include refits. A 2 ft 4 in stand measures 711 mm across. Keep
the existing model bounds of 550–840 mm pending individual measurements.

Search C39 and compare a narrow washstand against B16. Within 215 existing
numbered B/C footprints, replace the generic drawer with a fixed two-door
front, base shelf and slatted holders. Add 162 shallow mirror cabinets,
using an opaque study plate. Defer tall backs beyond 11.5 m off centre
and at B15 and B16 to allow a separate lining and mirror check.
The model does not animate these small cabinet fronts.

In 42 scheduled baths replace flat slabs with a sloping body, rolled edge,
feet, controls, drain, low inlet and overflow. A 5 ft 6 in bath would be
1.676 m. Keep current fitted lengths. The low inlet follows a
[secondary account](https://en.wikipedia.org/wiki/First-class_facilities_of_the_Titanic)
and needs a plumbing drawing. Curvature, pipe centres, heights, repetition
and valve designs are estimates. Dedicated suite geometry remains separate.

After Blender export regenerate with `python3 plan/cabins67.py` and run
`node viewer/check-67.mjs`. This checks scheduled work against recorded
construction calls, dimensions and the register. Checks 28 and 40–44
cover earlier sightlines, thresholds, fixture bounds and branch walks.
These tests cannot confirm individual historical furnishings.

## Combined inspection

Viewing B-1 from the aisle showed the back of its cabinet. The forward
schedule used a default hand that faced five washstands toward nearby
room boundaries. Reverse B-1, B-6, B-12, B-14 and B-17 without changing
their footprints. The regression in check-67 now checks all 215 numbered
washstands for over 300 mm of space toward the front within their room
bounds. This catches a reversal at the wall. It does not measure free
space around adjacent furniture or prove an original orientation.
Use BASIN67 for the [inspection view](views/review69/BASIN67.jpg).
