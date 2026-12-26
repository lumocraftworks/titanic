# 474 · Twenty-four sleeping places ahead of No. 2 hatch

[Stand between the two stacks in R36-339](https://rmstitanic.app/explore/?start=GBED474). Twelve new two-tier frames occupy the [eight central G Deck cabins](sprint472.md). All eight doors clear the new furniture. The wider check identified **two existing door collisions beside the racquets court**, in R36-248 and R36-249.

> [Study 478](sprint478.md) subsequently revised both aft court leaves and repeated the clearance checks. The results below describe the earlier model.

![Eight central rooms with berth footprints, pillow ends, guards and swept door paths](plan-474.svg)

## Reading the berth marks

The [British inquiry report, G Deck](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) records 26 rooms for 106 people between the leading firemen and greasers and the compartment containing the court. The [comparative G plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) shows open accommodation here. [Paul Lee’s comparison](https://paullee.com/titanic/g_deck_comp.jpg) and [discussion](https://paullee.com/titanic/switch.php) give a partitioned Titanic panel consistent with the inquiry.

On the 750 × 370 comparison, read columns 656–707 and rows 160–248, port above and bow right. A central partition near column 680 separates two groups of four rooms. The [G Deck plan key](https://www.encyclopedia-titanica.org/deck-plan-key.html) identifies 2B as a two-tier bunk. In each group we read two stacks, one, one and two from port to starboard. That gives 12 places on each side of the central partition. The small paired squares do not settle whether each cabin had a basin.

The [joint brochure, scan 22](https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22) supports facing tiers with raised fronts. We reused the [earlier G Deck frame](sprint175.md) at 1.95 × 0.59 m. The frame centres are 355 mm from their side partitions in the paired rooms and 347 mm in the single-stack rooms. This leaves 23 mm and 15 mm at the sides respectively, and 38 mm at each end after allowing for the linings. The posts meet the sloping floor. The guard faces the aisle. Pillow ends toward the central partition, metalwork, frame measurements and actual upper-berth access remain provisional.

Together with the [six rooms beside the hatch](sprint470.md), the model now has 14 rooms and 40 places in this compartment. The difference from the inquiry is 12 rooms and 66 places. Some earlier room divisions and capacities may need revision before assigning that difference to any remaining area.

The first 680 mm doorway trial cleared the berths. A separate 210 mm body-radius probe caught the hinge trim in the open passage. Increasing the openings to 710 mm with 675 mm leaves moved the hinges outward by 15 mm. The single stacks moved 8 mm toward their side walls to keep the fittings clear.

## Door clearance across third-class cabins

Run `node viewer/check-474.mjs` on the exported ship. The check uses the moving meshes from the viewer, including handles, trim and hinge barrels, and the exported berth, locker and washstand groups. It measures door-to-furniture separation only. It does not test collisions between two moving doors or establish historical hinge positions.

| Check | Result |
|---|---|
| Cabin entrances on D through G | 122 |
| Entrances clear by bounding geometry alone | 38 |
| Remaining door sweeps | 84 leaves × 181 poses at half-degree intervals |
| Smallest sampled gap among the eight new doors | 13.87 mm |
| Minimum clearance beyond the 210 mm body radius with new doors fully open | 6.08 mm |
| New sleeping positions and floor contacts checked | 24 tiers and 48 feet |
| Existing contacts reproduced | R36-248 and R36-249 at 81.5° |

The test first checks every moving vertex against a cylinder around its hinge. It keeps whole fitting triangles whose bounds intersect a larger box around that cylinder. If the box is empty, the door cannot reach the audited fittings. Otherwise it compares the meshes from shut to fully open. Sampling leaves the intervals between poses unmeasured. At full opening every moving vertex of each new leaf also has to clear the 420 mm wide straight path through the centre of the door.

Both contacts are at station 14.685 m on the aft side of the [short port return](sprint175.md), with door centres at x −7.726 and −9.406 m. The previous centreline check missed the projecting hardware. The moving assemblies touch the inboard corners of the forward berth ends. The test reports both locations as open defects and rejects additional contacts. The next comparison should check the modeled hinge axes against the barrels and recheck the adjoining jambs, full-open targets and [side-light views](sprint473.md) before changing either opening.

Run checks 36, 59, 63, 131, 175, 176, 470, 472 and 473 for the surrounding routes, fixtures and lighting apertures. Study 472 separately tests walking through the new entrances.
