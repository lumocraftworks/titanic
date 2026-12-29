# Study 338 · The cargo end above the after tunnel

[Study 632](sprint632.md) revisits No. 6. Counting from the keel marks places 19 intermediate frames before the return, keeping the same cargo end.

Stand at [the No. 6 cargo return](https://rmstitanic.app/explore/?start=CARGO338), facing aft. The closed wall now stops about 1.35 m before bulkhead P. Under the floor, the red exterior fairing no longer cuts through the proposed tunnel approach. [TAILEXIT](https://rmstitanic.app/explore/?start=TAILEXIT) still gives an illustrative transfer to the steering gear house.

![Measured cargo return and sections at the candidate approach](plan-338.svg)

## Which surface moves?

Use the [court exhibit](https://catalog.archives.gov/id/5722336), [sheet 14b, lower profile](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) and the [study 335 crop and registration](sprint335.md). The heavy division under the after peak runs along column 609. A second line at column 664 closes the labelled cargo area. The [compartment table](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepWC.php) places O and P 57 ft apart. Scale the 55 px separation by 57 × 0.3048 / 711 to obtain 1.344 m. Subtracting from 211.4572 m gives 210.113 m. Adopt 210.11 m in the adjustable No. 6 entry of [the cargo schedule](../exterior/controls.json). Five pixels correspond to about 122 mm. The two decimal places are for mesh registration.

The former limit of 211.14 m placed 1.03 m of cargo space beyond this line. Refitting the ends leaves 22 internal frame stations on the [study 204 pitch](sprint204.md), down from 24. That number depends on the estimated frame pitch and end allowances. The profile gives no transverse dimensions for this return. Its full-width treatment and the absence of a recess on either side remain inferred. Retain Orlop026 as the overall O–P reservation. Leave the strip beyond the working cargo end unwalkable.

The [inquiry's structural description](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php) establishes the watertight Orlop flat over the tunnel. Continue a separate closure from the fitted wall to P on the current nominal deck level. The pitch of the flat near the peak and its junction with a possible escape trunk still need a section. Do not pierce it on the strength of a gap in a profile.

## Separating the fairing from the tunnel

The previous centre bossing began inside the hull at station 207. The visible skin is retained by clipping the two triangles of each panel separately at P, including the shared diagonal. The first exposed part remains aft of the clip. P acts as a convenient hidden cut plane, with no implication that it is a joint in the casting. No transverse red plate closes the shaft. The wing bossings are unchanged.

At station 210.785 m the gap from the rendered shaft to the shell at axis height is now 612 mm on port and 609 mm on starboard. The fairing had split each gap into two unusable strips. Repeat the 106-station trial in [study 335](sprint335.md) with a 420 mm walking envelope centred 750 mm from the shaft axis on each side. The former 39 fairing contacts per side fall to zero. Minimum height above the proposed raised path is 2.001 m on port and 1.993 m on starboard. These are geometric clearances. Bearings, the stern tube, its supports and the exact access arrangement could reduce them.

[Wilding's testimony, questions 19924–28](https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php) confirms the steering gear destination and cautions against reading a support web as a sealed division. The testimony does not identify the side, station or upper landing. The existing model still ends the physical walk at 200.25 m. No ladder, opening through P or additional exit is counted here.

## Reproduce

Run `node viewer/check-338.mjs` after export. This repeats the [335 section probes](../viewer/check-335.mjs) on the refitted geometry. In the isolated export, 20 two-sided wall probes, 400 closure samples and 12 inspection walks passed. Of 21,504 samples on the original centre panels, the 13,824 removed points lay at least 40 mm inside the hull. All 7,680 retained points met the new surface within 0.1 mm. Sampling does not certify every point on the surface.

Repeat checks 204, 318, 122, 315 and 37. In particular, keep the existing tunnel gate shut during the escape trials and the cargo covers closed during inspection.
