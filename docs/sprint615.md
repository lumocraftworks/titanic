# Seeing the D Deck bunker cover through the C Deck grating

[Stand at No. 3 on the forward well deck](https://rmstitanic.app/explore/?start=GRATE615). Look down through the starboard grating, then sit without turning. The centre of either view reaches the [raised cover on D](https://rmstitanic.app/explore/?start=BUNKER610). The change leaves both cargo openings closed to walking.

![Plan and transverse section of No. 3 showing short forward boards, long aft boards, two grating strips and the position of the second supporting beam](plan-615.svg)

## Which arrangement belongs here?

The [1912 inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) identifies the forward well’s two openings and the baggage, mails, specie, parcels and lower hold served by the bunker hatch. The [1911 footage of Olympic described by Encyclopedia Titanica](https://www.encyclopedia-titanica.org/olympic-film.html) supplies a comparison for loading beside the winches. It depicts the sister ship during work. Neither source tells us which coverings were in place on Titanic on a particular day.

[Bob Read’s hatch study, page 7, figures 10 and 11](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Hatches.pdf#page=7) gives a **20 ft × 12 ft** opening, two beams and a plan with the gratings and boards in place. In the [21 December revision of his overhead sheet](https://titanic-cad-plans.website/wp-content/uploads/2026/12/Titanic3-website.pdf) the gratings also occupy the outside strips and the board joint falls toward the bow. This is one researcher in two drawings. Treat the details as a reconstruction. The older model had an uninterrupted shell cap, a central imitation grille and three equal banks of boards.

## Reading the drawings

* Render page 7 of the hatch paper 4900 px high. Crop 1970 × 1310 from (902, 2880). The bow is up. At row 596 the inside width runs between columns 80½ and 1899½. The solid board field runs from 262½ to 1717½, about four fifths of the available width. Eight boards sit abreast. The sixteen panels carry paired diagonal end marks, shown as lifting rings.
* At column 997 the inner ends lie near rows 116½ and 1214. The joint at 483½ puts the forward bank at 33.4% of the clear length. On sheet 3 use [study 611’s crop](sprint611.md). Bow right, the edges fall near columns 573 and 718. The seam near 669 gives a 34% forward bank. Use one third, with the other beam midway under the longer bank. The forward beam under the joint follows the drawing. The exact position of the other is inferred.
* Count six holes across each side strip. There are eleven rows forward and twenty-three aft. The last two rows toward each rounded end lose one and two holes respectively. This gives **396 openings**. The two fitted beams have independent positions from the [longer No. 2 assembly](sprint546.md).
* Render page 7 at 2400 px high. Crop figure 10 to 1170 × 640 from (339, 420). Count nineteen cleats across each end, eleven down each side and three further side marks shown as securing eyes. The end view suggests a rise near 16 pixels over 1063 pixels of breadth, roughly 90 mm. Retain the common 85 mm crown, 49 mm boards, nominal 30 in coaming above the central deck reference and 12 in corner radius. Plate and bar thicknesses, fastening positions and the separate 610 mm rise on D are working estimates.

## What changed

The [two weather covers](../exterior/hatch546.py) now share the coaming and board construction. The [shorter grate](../exterior/grate615.py) clips the bars to the inside of the rounded rim. The [opening in C](../exterior/recess.py) ends at the rim on all four sides. This exposes the space above the D cover even with nearby trim unloaded. The [frame comparison](sprint611.md) still rules out moving the weather openings alone. No. 3 remains at station 9.30 m and the separate [Orlop cover](sprint594.md) at 11.2288 m.

## Verification

Run [check 615](../viewer/check-615.mjs) with and without `--shell-only`. Of the 396 apertures, 126 forward and 258 aft look down to D. The remaining twelve look onto the second beam. Four further rays per clear opening test the area around its centre. Both modes also check the board centres, sleeve against the C cut, beam undersides, both eye heights, 144 floor and headroom profiles and 24 walks on C and D at three speeds. The full check probes the 32 lifting points, 60 cleats and six securing eyes. Repeat checks 11, 546, 607, 610 and 611 to verify the adjacent cover, D crossway and narrow C lane beside the winches.
