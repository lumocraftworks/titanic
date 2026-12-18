# Study 355 · Align the rudder with its steering head

Use **RUDDER355** on C Deck. The stock, working quadrant and spare tiller now turn about the same geometric axis at station 221.70 m. This is a stationary model. The checks rotate the tooth meshes offline only.

![Side and overhead views of the new stock alignment and the retained pinion shafts](plan-355.svg)

## Which axis moved

[Study 354](sprint354.md) found a 0.50 m discrepancy. The court profile suggested 222.16 m after alignment to P and O. The model put the sector at 222.20 m and the exterior stock at 221.70 m. A local fit to the coarse court drawing is useful for the steering partition. For the axis itself we can measure the stock against the same frame datum used to fit the blade.

Use [Bob Read’s two elevations](https://titanic-cad-plans.website/titanic-plans/) at 144 dpi. Measure absolute columns. AP is the marked after perpendicular, not the centre of the stock. [Halpern, note 11](https://www.titanicology.com/Titanica/Stability%26Trim.pdf#page=10), places the after perpendicular at the forward side of the rudder post and gives 850 ft between perpendiculars.

| Sheet | AP | FP | Midpoint of frame 1 marks | Stock | Model station |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 · starboard, March 2025 | 1029 | 11229 | 6121 | 1017.5 | 221.689 m |
| 2 · port, January 2025 | 10869 | 669 | 5777.5 | 10881 | 221.689 m |

Apply `92.06 + (midpoint − stock) × 259.08 / (FP − AP)`. The two views are from the same draughtsman, so their agreement checks orientation and scale without providing independent historical corroboration. The drawn stock is about 12 pixels aft of AP. The project frame datum, scale and reading precision all contribute uncertainty. Preserve the [study 10](sprint10.md) blade and move the upper gear forward.

## What changed

- The [1911 hull account, fig. 17](https://www.encyclopedia-titanica.org/building-of-the-hulls.html) specifies a 23½ in forged stock and a maximum width of 15 ft 3 in. Keep the five sections, six bearing stations, frame and paint boundary. Extend the formerly clipped stock from −5 m to the fitted C floor at −3.651 m. This addition lies inside the counter. There is no new hole through the shell, no steering flat threshold and no change to the peak ladder.
- [The Shipbuilder, steering gear, figs. 139–140](https://www.encyclopedia-titanica.org/working-arrangements-of-the-ships.html) describes the quadrant, paired pinions, involute teeth, two sprung tiller arms, tie bar and spare tiller. Keep the [study 71](sprint71.md) engine trains and pinion shafts at 218.17 m, x = ±0.96 m. Moving them with the head would also shift the engine beds toward the ladder and inspection aisle.
- With the former estimated pinion radius 0.302 m the sector pitch radius is `hypot(221.70 − 218.17, 0.96) − 0.302 = 3.3562 m`. Refit the arms and spring centres in proportion to this radius. The two pinions retain 27 teeth each. Use 65 teeth over the approximately 79° modeled sector, sampled involute flanks and a 20° trial pressure angle. Index each pinion to a space between teeth. The count, tooth depth, angular range, backlash allowance and pressure angle are modeling assumptions. The two steering engines were alternatives. Their control, disengagement and loaded motion are beyond this fit test.
- The full reported 78 ft 8 in (23.978 m) remains unresolved. From the present blade foot to the top of the head is 22.259 m. Continuing the reported length straight up from the fitted foot reaches +0.468 m, above the poop deck. Retain the tested clearance until a section reconciles the heel, head, bearing casing and deck levels. The model still lacks a documented stock tube and gland detail at the counter.

## Checks

Run `node viewer/check-355.mjs` and repeat with `--wire` to validate the compressed shell through the viewer decoder. Repeat checks 10, 46, 71, 75, 95, 315, 349 and 354.

Both pilot runs passed 340 blade sections from port and starboard, sampling 8 mm inside and outside the traced trailing edge. The paint split remains at −13.8832 m on blade, frame and fittings. At 48 angular stations around the stock, the shaft meets the head and the added length stays enclosed. The lowest measured clearance to the overhead was 0.338 m. The model retains a continuous deck and shell at these concealed intersections. A mechanical penetration is not established.

Each pinion was advanced independently through one tooth at 25 angles with opposite angular travel at the quadrant. The minimum measured mesh gaps were 1.985 mm to port and 1.978 mm to starboard. These are numerical clearances of the trial geometry. Both eye heights see the stock boss, spare tiller and quadrant teeth from the starboard aisle. Both side passages remain clear.
