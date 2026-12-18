# RMS Titanic reconstruction plan

The unit of review is a named space, component or route. A sprint is a batch of work. Finishing the batch does not certify its rooms.

## What we can count

Open the [live register](https://rmstitanic.app/explore/?review) or use the [deck summary](spaces/decks230.csv) and [individual records](spaces/progress69.csv). The six [acceptance checks](sprint69.md) cover location, enclosure, access, furnishing, detail and verification. Count only explicit passes. Keep the atlas and fitted room groups separate because one can contain the other. Uninventoried closets and other subdivisions may still exist.

At study 230, 959 atlas reservations and 480 fitted entries had 136 location passes, 507 enclosure passes and no final sign-offs. A working route can still lack evidence for historical access. Progress on hardware does not certify the room.

## How we select work

1. Reproduce visitor reports first. Record the build, viewpoint, direction and whether the required models loaded.
2. Review the [access queue](spaces/queue230.csv) in adjoining groups. After [study 239](sprint239.md), the queue contains 40 reservations without recorded walking area, 12 without a clear sample, eight with a separate route sample and the pool basin. Test against current geometry before altering an opening. Some areas should remain closed. Use the [unmatched marker points](spaces/exceptions69.csv) as evidence leads, never as a count of missing doors.
3. Register adjacent spaces on the same sheet. Check each side independently. Record the plan or photograph, alignment controls, conflicting measurements and what could resolve them. Distinguish Titanic evidence, sister-ship comparisons and inference.
4. Inspect the built geometry at both eye heights and walk back from each entrance. Verify moving leaves, adjoining barriers and both directions on stairs and ladders. Keep a separate list of operational issues and historical questions.
5. Link the study and checks in the signed commit. Rebuild and check the existing performance limits. Verify the live revision, model responses and representative walks. Record formal decisions in [the review ledger](spaces/reviews69.csv) only when the evidence supports them.

## Current work and next checks

| Work | Delivered | Next decision and evidence needed |
| --- | --- | --- |
| [Movement](sprint229.md) | Checked machinery bases and screened collision boxes | Inspect offset approaches and obtain a height profile before relaxing another obstruction |
| [Access](sprint230.md) | Three-speed route replays, door approaches and automatic transition checks | Trace D007 from a confirmed landing, compare adjacent D Deck reservations against the plan and inspect the 11 tight returns individually |
| [Cabins](sprint231.md) | Registered two bath layouts and fitted joinery | Fit C092, C094, C095, C134, C136 and C137 together and test bath access without moving a conflict into the next cabin |
| [Staircases](sprint232.md) | Compared forward widths and inspected both sets of railings | Find a dimensioned section identifying the ends of the 16 ft line at A033 before changing the span |

Run `python3 plan/check69.py` and `python3 plan/review230.py` to check the register and its summaries. Regenerate with `python3 plan/review230.py --write` after reviewing register changes. Prioritize the next group by visitor impact, continuous route coverage and availability of evidence. Carry unresolved measurements forward explicitly.

## Review after studies 233–236

| Area | Evidence now available | Open decision |
| --- | --- | --- |
| [Windows](sprint233.md) | [Grouped register](spaces/windows233.csv), two-sided profile and through-view checks | [Study 241](sprint241.md) tests the nine forward entrance arches. [Study 250](sprint250.md) and [study 251](sprint251.md) bring the total to 1,186 through ports. [Study 255](sprint255.md) brings this to 1,190 among 1,207 candidates after excluding two load lines and a filled symbol. [Study 259](sprint259.md) and [study 260](sprint260.md) bring the total to 1,199. [Study 263](sprint263.md) and [study 264](sprint264.md) bring this to 1,203. Resolve [four D Deck lining conflicts](spaces/ports237.csv). Review the ten B partitions and four A service backings separately. |
| [Hull](sprint234.md) | Matched views and measured plate continuity across both wells | Inspect oblique views at other distances and retain deliberate plate seams and drain openings. |
| [Cabins](sprint235.md) | Two fits against a wider plan crop | [Study 253](sprint253.md) repositions the crossings through C-31. [Study 257](sprint257.md) tests the C-32 and C-33 crossing and locker returns. [Study 261](sprint261.md) reconnects C-34 through C-37. Check the next branch serving C-38. |
| [Cafés and smoking room](sprint236.md) | Furniture, grate, doorway and return checks | Resolve exact seating positions, mantel carvings and revolving door motion. |

No complete-room sign-off follows from these component checks. The [access queue](spaces/queue230.csv) remains open.
