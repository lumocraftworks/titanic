// Model IDs, metres aft, nominal diameter in mm. The first three
// recesses are in the study 246 batch and must not be cut twice.
import added from '../exterior/ports505.json' with {type:'json'}
export const linen505=added
const eyes={
 474:[[12.27,40.90,0,30],[6.38,40.90,0,30]],
 538:[[7.15,48.20,0,0],[6.38,48.20,0,35]],
 558:[[7.15,50.05,0,0],[6.38,50.05,0,40]],
 576:[[12.27,51.90,0,0],[6.38,51.90,0,40]],
 589:[[12.27,53.70,0,0],[6.38,53.80,0,40]],
 609:[[7.15,55.55,0,0],[6.38,55.55,0,40]]
}
export const marks505=[
 [474,-1,40.90,300,12.783,'F020',253,0],
 [538,-1,48.20,300,12.783,'F020',254,0],
 [558,-1,50.05,300,12.783,'F020',254,0],
 ...added
].map(row=>[...row,...eyes[row[0]]])
