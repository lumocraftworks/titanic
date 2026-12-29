# Study 631 · The beam crossing the forepeak scuttle

[Look up from the Orlop](https://rmstitanic.app/explore/?start=BEAM631). Standing, you see a channel across the deckhead. Sitting, you can see the short return at the far edge of the opening. Follow the beam on either side to the triangular plates that connect it to the side frames. These are the bracket knees. [Approach from G Deck](https://rmstitanic.app/explore/?start=FOREPEAKORLOP) to inspect the same opening from above.

![Trial below G with the 141F beam interrupted at the existing ladder, the two fore-and-aft carlings, and a section through one bracket knee](plan-631.svg)

## Where a beam can fit

The [official flooding report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php) supports a descent by scuttle. [Samuel Hemming, questions 17716–21](https://www.titanicinquiry.org/BOTInq/BOTInq15Hemming01.php), places the dry store forward of the chain locker. [Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up) shows a small outline and circular mark there. The centre of the outline on G lies roughly 0.48 m forward of the locker front. [Study 523](sprint523.md) estimates 0.12 m for five pixels on the scan. That leaves room for the existing [ladder fit](sprint526.md) at 0.5632 m forward. The function of the symbol, the exact opening size and how a lid operated remain unresolved.

[The Shipbuilder, Building of the Hulls](https://www.encyclopedia-titanica.org/building-of-the-hulls.html), describes channel beams, bracket knees and 24 in forward frame spacing. The published 10 in beam depth applies **amidships**. For the trial we borrow that depth at the bow and keep the underside of the existing G plate as the upper surface of the beams. Its local slope determines their shape. We retain [study 628’s frame positions](sprint628.md) based on [Bob Read’s reconstruction, sheet 9](https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic9-website.pdf). The [Olympic correspondence read at the inquiry](https://www.titanicinquiry.org/BOTInq/BOTInq30Arguments03.php) supplies a sister-ship check on the 12 ft interval between frames 134F and 140F.

For this clearance test, place a beam at every frame from 141F to 154F. Frame spacing alone cannot establish that the yard did this. With 140F at the locker, subtract 0.6096 m per frame forward from station −26.2868 m.

| Control | Station in metres | Consequence for the trial |
| --- | ---: | --- |
| 142F | −27.5060 | Last complete beam before the ladder |
| Forward rim | −27.3200 | Leaves 186 mm to 142F |
| 141F | −26.8964 | Crosses the aperture 46.4 mm forward of its centre |
| Aft rim | −26.3800 | Leaves 56.2 mm to the fitted wall |
| Forward face of fitted wall | −26.3238 | Includes 37 mm from the locker datum |

At 141F the two short beams stop against the outside faces of longitudinal channels called carlings. The carlings run from the 142F web to the locker face. The 940 mm square opening retains the original port offset, between x −0.95 and −0.01 m. The 42 mm aft return leaves only 14.2 mm before the wall. That small residual is well inside the uncertainty of the plan. An original framing drawing could place full beams at alternate frames starting at 142F, avoiding this particular conflict altogether.

## How much detail can be supported

[Robert Riegel, Merchant Vessels, p. 37 and figure 16](https://upload.wikimedia.org/wikipedia/commons/9/9d/Merchant_vessels_%28IA_merchantvessels00riegrich%29.pdf#page=57), illustrates half-beams supported by carlings around a cargo hatch. Applying that construction to a small scuttle is an analogy. [Naval Architecture, §311](https://boatregister.net/Library/Maritime%20History/NavalArchitecture_Shipbuilding.pdf#page=31) describes angle pieces joining rolled beams to carlings. Neither reference locates a fastener aboard Titanic.

The [adjustable trial](../exterior/store631.py) uses 254 mm channels with a 10 mm web and 12 mm flanges. Returns are 76 mm on the main beams and 56 mm on the carlings. Beam ends sit about 2 mm into the frame returns to avoid gaps. Knee arms shorten toward the stem, capped at 490 mm. The plate reaches 464 mm down from G. These dimensions and the four angle clips and 128 fastener heads are estimates. The viewer streams the small fittings with nearby detail. No texture is used.

[Check 631](../viewer/check-631.mjs) measures 644 channel sections and 56 flange seats against the side frames. It checks the opening on a 20 mm grid, compares both sides of its edges, and sweeps a 420 mm wide, 1.82 m high body through 642 ladder poses and across the clear floor. It also checks for contact with the hull, iron ladder and overflow pipe. The tightest sampled overhead clearance in the trial was about 2.00 m under a knee near the stem. This is a reconstruction measurement. X210 remains the only transfer here. The watertight floor over the tank stays closed.
