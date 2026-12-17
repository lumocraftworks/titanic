// Extend the main promenade and poop traces to both ends of each raised walk.
// Coordinates are starboard metres, station aft and arrival level.
export const routes239 = [-1,1].flatMap(side=>[
 [[side*11.1,106.45,'T'],[side*11.1,104.8,'T'],[side*5,104.8,'R'],[side*5,93.98,'R'],[0,93.98,'R'],[0,91.37,'Q']],
 [[side*8.9,133,'T'],[side*4.85,133,'T'],[side*4.85,145,'S'],[side*4.85,159,'T'],[side*8.9,159,'T']]
])
routes239.push([[-11.1,106.45,'T'],[-11.1,104.8,'T'],[-5,104.8,'R'],[-5,93.98,'R'],
 [-5.66,93.98,'R'],[-5.66,76,'R'],[-4.55,76,'R'],[-4.55,72,'T']])
// The docking bridge has one surveyed stair, to starboard.
routes239.push([[1.05,222.65,'P'],[4.35,222.65,'P'],[4.35,218.47,'D'],[-4.35,218.47,'D']])
