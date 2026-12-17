# Sprint 62 · Rigging, Marconi entry and centre anchor

## From the aerial to the silent room

The former terminal was a 0.47 m post at station 55.4 on the centreline.
The [Marconi study, figures 3–12](https://rms-titanic.fr/otb/armement/pontemb/otb_pont_emb_radio.pdf#page=3)
describes the roof entry above the silent room and distinguishes the
load-bearing insulator from the lead-in. The model's [room 30](../exterior/quarters32.py)
spans stations 45.98–48. Use its centre at 46.99, port 2.01, as an inferred
placement. Inspect **Wireless** for the square 10 inch pillar, nominal 5 ft
height, Bradfield terminal, paired rods and separate eye. The four braces
are comparative, based on Republic. The reported Queenstown photograph
cannot determine the exact offsets.

**Bridle** shows the forward bridle and the longer after suspension with a
pendant and four spans. The former after spreader sat near the mainmast.
Move it to the end of the shorter active span, preserving the 5 ft insulating
break. Retain [study 09](sprint09.md) spacing. Vary the sag of the outer
pair by 12 percent as a visual estimate. The conductors have enlarged
display diameters. Downlead sag and the shackle shape are approximate.

## From the mast to the ship's side

[Standing rigging, figures 4–16](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Rigging-article.pdf)
shows three lower shrouds per side per mast, steel ratlines between the aft
two, double lower forestays and separate middle and upper attachments.
**ForeShrouds** shows the forward group. Fore and main first feet use trial
stations 0.47 and 185.48 m. Pitch, exact chainplates, pin rails, halyard
belaying side and roof eyes are inferred. Full signal flag running gear and
the two utility jackstays still need a rigging trace. The revised forward
walk passes 0.47 m to port of the centreline ahead of the paired eyes.

## Ground tackle and fittings

[Read, centre anchor figures 4–14](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Center-anchor-article-2.pdf#page=3)
gives 21 ft 6 in high and a 16 ft 6 in radius. These replace the 4.47 m
height and 4.64 m reach scaled from the small elevation in [study 07](foredeck.md).
The two treble blocks now carry six parts. The stowed assembly omits
temporary deployment guys. The [stem casting](sprint58.md) retains its
cover. A tapered inner sleeve runs back toward the forepeak lining.
The bore, liner length and the fairlead between compartments are unresolved.
No open route through the watertight partition is implied.

In figure 12 the reel lies forward of the windlasses and behind the
forepeak entry. Use C station −25.51 m with an estimated 0.84 m flange
radius, 3 inch wire and provisional spindle bearings. Walk outboard at
x 1.42 m to reach the forepeak door. The drum is static. A powered drive,
complete wire run and capstan reeving remain open.

[Study 06](outfit.md) and [Welin figure 143](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html)
guide the existing paired foundations. Added representative sheaves to 32
davit tackles, serving and locknuts to funnel stays, supports and bands to
the forward whistle pipes and intake ribs to the two mushroom vents.
Small profiles, individual sheave counts and pipe routing are inferred.
[Whistle evidence](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Whistle-Article-1.pdf)
does not settle which groups operated.

## Review

Run viewer/check-62.mjs, check-outfit, check-09, check-10, check-38,
check-46, check-52, check-58 and check-routes with Node after exporting.
The roof location, reel aisle, two-way forepeak access and guided walks
are checked independently. Repeating [study 57](sprint57.md) with
register.mjs, register.mjs --port and cobh.mjs yields unchanged errors
of 12.06, 9.51 and 4.24 pixels. The starboard wing still differs by
18 pixels horizontally. The thin marks by the bow name remain open for
a rendering check. No change to beam or lettering is supported by those
residuals alone.

Inspect the [roof terminal](views/review65/Wireless.jpg), [aerial bridle](views/review65/Bridle.jpg) and [reel](views/review65/REEL62.jpg) in the combined build.
The [forward shrouds](views/review65/ForeShrouds.jpg) can be inspected from ForeShrouds.
