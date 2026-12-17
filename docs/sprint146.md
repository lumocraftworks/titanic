# Study 146 · The change of class on E Deck

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) counts 19 second-class rooms off the starboard passage and describes the order of the classes. [The Shipbuilder, Second-class Staterooms](https://www.encyclopedia-titanica.org/passenger-accommodation.html) places second class well forward on E Deck and describes four-person rooms and tandem arrangements for daylight. Neither identifies an individual berth in this model.

## Reading the lower margin

On the [E plate](https://titanicverein.ch/wp-content/uploads/2012/12/planedeck.pdf) at 1,650 pixels wide, bow right, **both intervals flanking column 665 read second class**. That division near the engine casing does not establish a change to first class. The adjacent first-class caption begins near column 900. This revises the question left by [study 142](sprint142.md).

Use the engine bypass and after cross passage as approximate registration points. Taking column 665 near station 122.5 m and 425 near 162 m gives 0.165 m per pixel. Projecting forward to 900 gives about 84 m. A different choice of features moves the line. Taking the forward edge of the engine room at 665 and its after edge near 535 against the [Hold017 envelope](spaces/manifest.json) at 120.02 and 141.05 m gives about 82 m. These are model comparisons. Even a four-pixel shift is about 650 mm. The second estimate also assumes alignment with the casing above.

Keep R36-141 and 142 at stations 79–86.984 m unfurnished pending better registration. Their second-class ledger entries remain provisional. Use the eight bays aft of them to station 118.92 m to test the fit. Seventeen of nineteen model bays now carry a trial. The regular divisions do not reproduce the staggered returns in the plan. Do not infer a passenger total or count a window as serving both halves of a tandem pair.

## What was tested

* **Berths.** Two transverse stacks of two per bay with heads outboard. The common approach and pillow-end guards follow [study 142](sprint142.md). Neither the orientation nor the head end is confirmed.
* **Washstands.** One cabinet between stacks, following [study 130](sprint130.md). A basin at each location would require separate plumbing evidence.
* **Lining.** The first export missed the 4 mm low probe against the outer lining at station 88.859 m. Split long surfaces to follow the deck crown, keeping the original edge coordinates.

Start at CABIN146. On the revised export `node viewer/check-146.mjs` passed 14,568 enclosure probes with a minimum sampled hull margin of 469 mm, 32 tier checks, eight washstands and 24 returns at three speeds. Study 63 also tests the locker, seat and both door states for clearance. Only the enclosure criterion advances to Pass.

A further 3,642 enclosure probes passed in the two unfurnished bays. At station 79 m use the centre of the 6 mm gap between the adjacent transverse walls to inspect the forward face. The class assignment stays open.

[E Deck cabin trial](views/review149/149-CABIN146.jpg)
