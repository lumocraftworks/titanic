// ID, hand, station, nominal diameter (mm), face, atlas, room, aft shift.
// Eyes are |x|, station (m), aft aim and vertical aim (mm).
// Null room numbers denote the three cross passages on each side.
import marks from '../exterior/ports489.json' with {type:'json'}
const eyes={
 318:[[9.57, 23.55, 0, -45], null],
 319:[[9.57, 23.55, 0, -45], null],
 337:[[7, 25.081, 0, -15], [7, 25.081, 0, 25]],
 338:[[7, 25.081, 0, -15], [7, 25.081, 0, 25]],
 353:[[9.57, 28.433, -88, -35], null],
 354:[[9.57, 28.433, -88, -35], null],
 363:[[9.57, 29, 0, -5], null],
 365:[[9.57, 29.05, 0, -5], null],
 381:[[7, 30.555, 0, 0], [7, 30.555, 0, 55]],
 382:[[7, 30.555, 0, 0], [7, 30.555, 0, 55]],
 398:[[9.57, 32.362, 85, 0], null],
 400:[[9.57, 32.377, 100, -10], null],
 415:[[9.57, 34.5, 0, 0], null],
 416:[[9.57, 34.5, 0, 0], null],
 424:[[5.35, 35.73, 0, 0], [5.35, 35.731, 20, 65]],
 428:[[5.35, 35.72, 0, 0], [5.35, 35.72, 20, 65]],
 444:[[9.57, 37.25, 0, 0], null]
}
export const marks489=marks.map(row=>[...row,...eyes[row[0]]])
