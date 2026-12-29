# Study 568 · The baggage stair and the door into the specie room

[Study 612](sprint612.md) now fits the specie room on the Orlop plate. Inspection is separate. The hatch landing and proposed X292 door remain unverified.

[Study 589](sprint589.md) restores the baggage turn up to the specie room. [Study 594](sprint594.md) tests clearance over the raised cover.

[Study 577](sprint577.md) extended the mail room. [Study 585](sprint585.md) restored the missing span above the tunnel and moved the lower cover behind the tank at C. The original unsupported point below is now covered. The boarding and door thresholds remain unverified.

[Walk down to the port baggage hold](https://rmstitanic.app/explore/?start=BAG529). At the bottom you can turn aft and use the [centreline door into the mail room](https://rmstitanic.app/explore/?start=PARCEL530). The route survey now follows both edges of the baggage stair onto the existing landings. The proposed way forward through No. 3 hatch to the specie room remains closed.

![At left the proposed doors around No. 3 hatch compared with the existing cover. At right the survey turns at the baggage stair and the result of the door trial.](plan-568.svg)

## A gap in the survey

The [stair from G](sprint529.md) was already usable. The survey took three parallel tracks down it at stations 9.52, 9.64 and 9.76 m. Only the middle track met the recorded approaches. Each offset track left two points on G, seven on the stairs and two in baggage detached in the graph.

On G, the new survey follows the turn from 7.06 to 7.01 m port of centre. On the Orlop, it follows the turn from 4.02 to 4.40 m port. At each landing it then moves 120 mm forward or aft to meet the corresponding test track. These turns passed 72 walking tests, both directions at 1×, 3× and 6× and 20, 30 and 60 Hz. They do not add another room or a new physical stair.

The route graph now joins all **46 baggage samples** to the main walk, including four new points on the turns. Previously it joined 38 of 42. All 27 stair samples now connect, up from 13. The 52 mail samples and 116 cargo samples in No. 3 remain connected by their existing routes.

## Five leaves around No. 3

The [British inquiry](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) associates this hatch with baggage, mail, specie, parcels and the hold. A [later account, post 2 and its postscript](https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/) describes double steel doors giving five feet of entry width and a single door into the specie room. [Paul Lee](https://www.paullee.com/titanic/bank.php) also discusses how baggage could obstruct entry. These secondary accounts need independent confirmation. The actual state of the cargo and covers on the voyage is unresolved.

Take the [study 556](sprint556.md) crop of [Plate V](https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up). Measure rightward from column 625 at C toward the bow and subtract that distance times 15.5448/595 from station 6.6316 m. Port is above the centreline. The forward end of the hatch near column 519 falls at station 9.401 m. The paired swings at columns 491 and 423 put their hinges near 10.132 and 11.909 m. Five pixels represent about 131 mm before allowing for distortion.

At the forward starboard corner, the single leaf swings aft from a pin about 2.21 m to starboard. The forward leaf of the pair swings inboard from 3.048 m. Test the two independently from 0° to 90° in 1° increments. The modelled rectangles include a 46 mm leaf and a small pull projecting 88 mm from the centre plane. Take an 8 mm gap between the two leaves of the pair.

| Trial | Pair hinges, m | Each leaf | Contacts in 8,281 positions |
|---|---|---:|---:|
| Direct plan reading | 10.132 and 11.909 | 884 mm | 101 |
| Fitted for five feet between the open pulls | 10.310 and 12.010 | 846 mm | 0 |

The trial single leaf is 860 mm wide in both cases. The second fit gives at least 25 mm of projected separation in the sampled poses. It moves the forward pin of the pair aft by 178 mm, more than the five-pixel allowance. Locks, jambs and hinge details could change the result. The five feet might be a nominal opening dimension.

## Why the hatch is still closed

The [existing mouth](sprint318.md) is centred at 9.30 m. Its lower cover projects 1.829 m into the specie reservation. Using the end of the hatch measured against C as the forward edge of a 3.6576 m long opening instead puts the centre at 11.23 m. The [court section](https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg) gives different stations when measured from the forecastle break. A shift of the lower opening alone would introduce an unexplained 1.93 m offset from C Deck.

On the port side, a crossing would require an opening in the baggage wall and a 292 mm extension to the side of the hatch. The mail floor begins at station 11.58 m, already aft of the centre of the paired doors. A possible approach from the [mail stair](sprint518.md) would turn inboard at 12.64 m, cross the existing solid wall at 4.02 m starboard, then follow the 972 mm strip beside the hatch to the door. These are proposed changes only.

Although the trial spaces are empty at the Orlop, no continuous floor supports this arrangement. At 300 mm starboard and station 11.18 m, the first surface below the proposed deck is the firemen’s passage roof, 1.78 m lower. X292 stays a door proposal. X333 stays a ladder proposal. A builder’s section showing removable platforms, supports and coaming heights could establish whether the threshold was reachable during cargo work.

Below the hatch the [two reserve coal doors at D](sprint521.md) already connect both sides of No. 3 hold, consistent with [Wilding’s evidence on exhibit 4-a](https://titanicinquiry.org/lol/depositions/wilding04.php). No opening is needed through the pipe tunnel roof.

## Reproduce the checks

After export and route registration, run `node viewer/check-568.mjs`. It repeats the door trials and landing walks, checks seven proposed volumes, the existing side walls, the crew roof at 303 positions and main route membership. Repeat checks 518, 521, 529, 530 and 556 for the surrounding routes, doors and evidence limits.
