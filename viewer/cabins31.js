// Start on the starboard side of the forward Grand. x, station aft.
export const cabinPaths=[
 [[4.14,53.18],[9,53.18],[9,51.15],[11.5,51.15]],
 [[9,51.15],[9,48.515],[11.5,48.515]],
 [[4.14,53.18],[5.78,53.18],[5.78,49.285],[7.58,49.285]],
 [[5.78,51.51],[7.44,51.51]]
].map(path=>path.map(([x,s])=>[x,s,'C']))

export const gymPaths=({entry,service})=>[
 [[9.7,entry],[5.85,entry],[5.85,76.62],[5.02,76.62]],
 [[9.7,service],[5.7,service],[5.7,63.46]],
 [[5.85,76.62],[6.81,76.62],[6.81,79.76]]
].map(path=>path.map(([x,s])=>[x,s,'T']))
