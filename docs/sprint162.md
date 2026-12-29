# Study 162 · Where the letters were sorted

[Study 621](sprint621.md) fits open mail bags and facing slips. The three-hoop stand is in the registered letters bay after the 174 revision.

## Reading the two labels

The [National Postal Museum](https://postalmuseum.si.edu/exhibition/fire-ice-hindenburg-and-titanic-exhibition-ice-the-titanic-disaster/titanic%E2%80%99s-mail-clerks) places the post office on G Deck, describes sorting mail into bags and identifies an overturned table in the wreck footage. The [G Deck comparison plate](https://titanicverein.ch/wp-content/uploads/2012/12/plangdeck.pdf) gives a useful distinction within the office.

Render the plate 6,500 pixels wide, bow right. Crop x 4700–5680 and y 370–780. Beneath the racquet court the large compartment reads POST OFFICE. The small outboard enclosure forward of it appears to read REG'D LETTERS. Inspect that label at three times the resolution around x 15430, y 1850. A [discussion of the filmed gate](https://www.encyclopedia-titanica.org/community/threads/gate-in-the-g-deck-mail-room.53021/) offers the same reading. The discussion is secondary evidence. No measurement of the gate follows from it.

## How far does the enclosure extend?

Use the [study 33](sprint33.md) court length as a local ruler. The court spans about 224 pixels, columns 4969 to 5193. At 9.144 m this yields 40.8 mm per pixel. Take the forward court edge as model station 11.58 m and add 0.0408 m for each pixel to the left of column 5193. The two vertical strokes enclosing the label at columns 5103 and 5174 give roughly 15.25 m and 12.36 m. This estimate depends on matching the court ends and neglects the small step in the after edge.

The comparison enclosure would extend about 1.23 m aft of the trial partition at 14.02 m. It would overlap part of the stair station range but sit farther outboard. Moving the partition requires registering the intervening landing and the opening in the stepped screen together. Keep this discrepancy visible in the register.

## Working fit

Place a single sorting table and case in R36-180, the larger after space. POST162 faces the writing edge. Six legs take up the changing deck grade beneath a level work surface. Five rows of twelve cells are a trial for legibility and reach. Neither that count nor the 2.86 m length or its orientation is established. R36-181 has a removable three-hoop sack stand, keeping the door approach clear. The stand is a functional inference. The existing second room remains a sorting reservation. Its inboard door and rectangular footprint do not reproduce the step in the outboard enclosure on the plate.

The plate and [inquiry report](https://www.titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php) support the nearby first-class baggage use. The racks in R36-232 and 245 are trial fits. Keep the Orlop bag storage and the uncertain transfer down to it separate. See [study 36](sprint36.md) for the existing upper stair.

## Inspection

Run `node viewer/check-162.mjs` on the rebuilt export. It checks both baggage rooms and both mail rooms with 7,266 enclosure probes, all ten frame feet against the local deck, open paths into 60 cells and twelve door round trips at 1×, 3× and 6×. The narrow face at the mail stair foot projects 50 mm forward from station 14.02 m. The opposite lining projects 37 mm aft.

![Sorting table and case](views/review165/165-POST162.jpg)
