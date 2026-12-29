# Study 335 · What blocks a physical escape from the after shaft tunnel?

[Study 632](sprint632.md) revisits No. 6. The revised beam grid leaves the diagonal centreline between ribs. The aft edge of the body hits frame 124. The floor and ceiling still obstruct the line.

Keep **TAILEXIT** as the [study 315 cutaway](sprint315.md). The profile
gives us a promising place to look for a rising trunk, immediately forward
of the peak tank. The model runs the end of No. 6 hold into that space.
At shaft height the modeled exterior fairing also cuts through the proposed
walking corridor. Neither a port nor a starboard ladder can yet be placed.

![Longitudinal alignment and two transverse measurements of the shaft, bossing and hull](plan-335.svg)

## A narrow strip on the court exhibit

Use [NARA 5722336](https://catalog.archives.gov/id/5722336),
[exhibit 14b, page 2](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg)
at 13,249 × 11,481 pixels. Crop 2,400 × 1,010 from (1,390, 3,000).
The bow points right. All columns and rows below are local to this crop.

* Between rows 690 and 850 the three transverse divisions are near
  columns 609, 1320 and 1991. Check the watertight marks beneath them.
  Register P, O and N to the [inquiry compartment lengths](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php)
  and [project axes](../plan/access.py). O–P gives 40.924 px/m over
  57 ft. N–O independently gives 40.767 px/m over 54 ft.
* Use `s = 211.4572 − (column − 609) / 40.924`. Between rows 335 and
  613 the aft end of the cargo space is around column 664. The profile
  leaves about **1.34 m** between that line and P, roughly two frame
  spaces. The midpoint projects to station 210.79 m. Five pixels shift
  a mark by about 0.12 m before accounting for distortion. The model
  cargo reservation runs to 211.14 m, about 1.03 m beyond this reading.
* In columns 620–654 the upper deck E crosses the strip near row 325.
  The middle and lower deck lines stop either side of it. No rung,
  transverse offset, opening through E or steering-room hatch can be
  identified there. The tunnel roof also appears to rise aft. Between
  columns 1260–1300 and 685–750 the roof rises about 39 px, against about
  4 px for the bottom reference line. Check the flat model floor of
  No. 6 against a dimensioned section before assigning a trunk height.

[Wilding, questions 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php)
identifies the steering gear destination. He does not identify this strip
or give a station for the supporting web. The [structural report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php)
requires a watertight tunnel roof and afterpeak G flat and describes how
steps in watertight boundaries were closed. Preserve those boundaries.

## Three rejected shortcuts

Run `node viewer/check-335.mjs` after a full local export. This is a
standalone study of the current fit. Revisit the recorded clashes when
the cargo, shaft or hull geometry changes.

1. **Connect the two meeting points directly.** The segment encounters
   the tunnel stop at 200.25 m, No. 6 deck and a frame at 204.37 m,
   the hold ceiling and further deck surfaces. At P the segment is
   1.43 m below the extrapolated aft D elevation. The inquiry table
   carries P to the underside of D with no listed doors.
2. **Rise at the limit of the full-width tank top.** The [report on
   structure](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php)
   places that limit 20 ft before P, here 205.36 m. A vertical probe at
   the walk offset of +1.18 m intersects four after third-class stair
   details. The report supplies a station control only.
3. **Continue level to the strip.** The outer edge of a 420 mm walking
   envelope centred 1.18 m from the shaft hits the hull at 205.07 m
   starboard and 205.11 m port. At 210.79 m the hull is already about
   1.45 m above the walk on the same axis. A vertical probe through
   either offset intersects both No. 6 floor and ceiling.

## Separate the hull from the fairing

At the strip midpoint the shaft axis is 0.785 m above the current walk.
The [bossing generator](../exterior/build.py) deliberately overlaps
the shell. Its internal surface is a modeling artifact. At this height
the two gaps from shaft to fairing and fairing to hull measure 398 and
212 mm on starboard, 401 and 211 mm on port. Neither gap accommodates
the 420 mm viewer envelope. These are mesh distances, not historical
dimensions of a stern tube or its casting.

Try a narrower offset of 0.75 m either side, clear of the model's 0.52 m
shaft reservation. At 106 stations from 200.50 m to the strip midpoint
take 15 vertical slices at 30 mm pitch across that same walking width.
Use the higher of the current walk or the highest sampled hull plus a
trial 100 mm allowance. This leaves at least 1.99 m below the cargo floor
with a rise of about 0.91 m. The internal fairing still projects above the
trial surface at **39 of 106 stations on each side**. This isolates a
mesh conflict. It establishes neither a supported walkway nor access
through the tunnel stop. Retain the [separate port walk](sprint161.md).

## The upper boundary remains open to research

The heavy lower division near column 609 reaches E on the profile. A
straight continuation to D is uncertain. Project P onto the [study 169
E bays](sprint169.md) and test stations 0.57 m either side at transverse
offsets ±1.30 and ±3.08 m. All 24 short traversals pass at 1×, 3× and
6× with doors shut. Twelve horizontal probes at 0.35, 1.05 and 1.70 m
above E miss all surfaces. This exposes a registration conflict if P
continued straight up. It supplies no evidence for openings through P.
Keep the existing walks pending confirmation of any step and upper seal.

Prioritize [National Museums NI's ship plan inventory](https://cms.nationalmuseumsni.org/sites/default/files/2022-09/Digitised-Olympic-and-Titanic-Ship-Plans.pdf)
entries HOYFM.2010.73.45 (aft bulkheads), .5 (orlop and tunnel beams)
and .4 (general arrangement). The catalogue is a lead only. Check vessel,
revision and frame marks, especially the relationship of the cargo end,
centre shaft support, escape trunk and deck step. No physical connection,
new door, access count or texture change follows from this study.
