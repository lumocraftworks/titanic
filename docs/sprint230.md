# Study 230 · Where a walk stops or changes deck unexpectedly

Use the [reconstruction plan](reconstruction-plan.md) and [deck summary](spaces/decks230.csv) to select a group of spaces. The [67 high priority checks](spaces/queue230.csv) describe survey coverage. They do not imply that 67 rooms are missing. The [British inquiry accommodation report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) and [Exhibit 14b](https://catalog.archives.gov/id/5722336) are starting points for use and layout. The tests below concern the current digital model. They do not establish passenger access in 1912.

## Door returns

The [original door test](https://github.com/lumocraftworks/titanic/blob/371a898/viewer/door-check54.mjs) checks closed collision, targeting from both sides, release, a crossing and geometry. Add 5,934 walks through 989 open doorways, two directions at 1×, 3× and 6×. From 360 mm beyond each opening, try continuing another 440 mm or turning 300 mm to either side, then retrace the move. These distances are inspection probes, not accessibility standards.

Of 1,978 approaches, 93 could not continue straight. Of those, 82 permitted a lateral return. The [eleven remaining approaches](spaces/turns230.csv) serve two B wardrobe rooms, two C light lockers and seven C lavatories. All permit backing out. Check the individual fittings, handedness and room depths before altering these compartments. Side is the sign of the oriented door normal, not port or starboard.

## Continuous routes

The [earlier route test](https://github.com/lumocraftworks/titanic/blob/371a898/viewer/check-routes.mjs) moves a body in small increments. Replay each surveyed direction using the actual walking input and frames no longer than 50 ms. Preserve the existing mesh probes. These paths test circulation with doors released. Work the doors separately and test guided travel, lifts and ladders with their own controls.

The first pass exposed four early transitions at each speed.

* At station −27.58 m on E, walking starboard from x −1.22 m could start an unintended ascent from the foot of the store ladder. Restrict automatic engine escape descent to an engine room destination. Repeat at all six store ladders. Manual ascent and automatic descent remain available.
* Walking aft at x −2.71 m on D started the spiral before the end of the 137.96 m pantry approach. The automatic trigger now begins within 240 mm of the rim instead of 320 mm. Test the full helix from K8 and K9.
* The two officers’ roof approaches at x ±3.83 m end at automatic descent points. The walk hands off to the ladder before its exact centre, as required by [the travel test](https://github.com/lumocraftworks/titanic/blob/371a898/viewer/check-travel.mjs). F here is a navigation code for the roof. Keep these transitions visible in [the replay record](spaces/replay230.csv).

The integrated test also found a blocked promenade turn at station 167.78 m on A. Use radial clearance at the crane service panel corners, as described in [study 229](sprint229.md).

Run `node viewer/door-check54.mjs`, `node viewer/check-routes.mjs`, `node viewer/check-travel.mjs`, `node viewer/check-52.mjs` and `node viewer/check-218.mjs`. The first two compare current results with tracked exceptions. Use `--record230` only for a reviewed update and inspect each changed row. Trace numbers follow the order of the test. Match by level, coordinates and intended endpoint when routes change.

After the corrections, the 4,070 directed traces produced 12,204 ordinary completions and six expected roof-ladder handoffs across 12,210 pace trials. The mesh audit sampled 166,033 floor and headroom locations and 1,328,264 body positions. The sampled paths do not exhaust every possible visitor trajectory.
