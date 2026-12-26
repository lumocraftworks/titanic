// Same decoder as the shell. These packs retain their original independent
// file boundaries, triangle order and material assignments.
export const coded418=new Set(['amidships-deck-service','bridge-deck-cabins','amidships-deck-cabins','after-deck-cabins'])

// Study 426. Enumerate only measured bays. A future split needs a fresh
// size comparison and the paired browser probe before it joins this list.
export const lower426=[
 'bridge-deck-lower','amidships-deck-lower','after-deck-lower',
 ...Array.from({length:7},(_,i)=>'amidships-deck-fit-e'+(8+i)),
 ...Array.from({length:7},(_,i)=>'after-deck-fit-e'+(14+i)),
 ...Array.from({length:6},(_,i)=>'amidships-deck-fit-fire'+(7+i))
]
for(const name of lower426)coded418.add(name)

// Study 447. Keep each machinery region independently streamable.
// Study 499. Keep each end of the same boiler bank with its gauges.
export const fires499=['bridge-deck-fit-fire3','bridge-deck-fit-fire5']
export const hold447=['bridge-deck-hold','amidships-deck-hold','after-deck-hold',...fires499,'after-deck-engine']
for(const name of hold447)coded418.add(name)

// Study 455. Only F cabin bays measured independently of machinery.
export const cabins455=[
 ...Array.from({length:4},(_,i)=>'bridge-deck-fit-f'+(1+i)),
 'amidships-deck-fit-f7','amidships-deck-fit-f8',
 ...Array.from({length:6},(_,i)=>'after-deck-fit-f'+(15+i))
]
for(const name of cabins455)coded418.add(name)

// Study 459. These undivided regions retain the original Blender normals.
export const forward459=['bow','well']
for(const name of forward459)coded418.add(name)

// Study 463. Split only static interiors out of the all-height stern.
export const stern463=['main','cabins','lower','hold'].map(k=>'stern-deck-'+k)
for(const name of stern463)coded418.add(name)

// Study 467. Independent files without shared fixture dependencies.
export const upper467=['after-deck-main','after-deck-prom','amidships-deck-weather',
 'amidships-deck-upper','amidships-deck-lounge','bridge-deck-main','bridge-deck-weather']
for(const name of upper467)coded418.add(name)

// Study 471. Remaining independently packed deck files without shared fixtures.
export const regional471=[
 'bridge-deck-upper','amidships-deck-main','amidships-deck-gym','amidships-deck-prom',
 'after-deck-weather','after-deck-service',
 ...[4,5,6].map(i=>'bridge-deck-fit-bath'+i),
 ...[3,4,5].map(i=>'bridge-deck-fit-t'+i),
 ...[13,14,15].map(i=>'amidships-deck-fit-b'+i),
 ...[10,11].map(i=>'amidships-deck-fit-c'+i),
 ...[19,20].map(i=>'after-deck-fit-g'+i)
]
for(const name of regional471)coded418.add(name)

// Study 475. Fixture assembly precedes encoding on these nineteen files.
export const shared475=[
 'after-deck-upper',
 ...Array.from({length:9},(_,i)=>'bridge-deck-fit-b'+(3+i)),
 ...Array.from({length:9},(_,i)=>'amidships-deck-fit-b'+(16+i))
]
for(const name of shared475)coded418.add(name)

// Fine geometry retains Blender's full-precision source normals.
// The two largest packs are subdivided in study 487.
export const fine479=['fine-bow','fine-well','fine-stern','fine-amidships']
for(const name of fine479)coded418.add(name)

// Study 483. Optional rooms and caps keep full precision after fixture sharing.
export const shared483=[
 ...['after','amidships','bridge'].map(n=>'caps-'+n),
 ...[8,9].map(n=>'room-after-'+n),
 ...[4,5,6,7].map(n=>'room-amidships-'+n),
 ...[0,1,2,3,4].map(n=>'room-bridge-'+n),
 ...[2,3,4].map(n=>'room-bridge-388-'+n),
 ...[4,5,6,8].map(n=>'room-bridge-392-'+n)
]
for(const name of shared483)coded418.add(name)

// Study 487. Mid-height selects the file, complete mesh bounds select visibility.
export const detail487=['bridge','after'].flatMap(region=>['low','high'].map(key=>'fine-'+region+'-'+key))
for(const name of detail487)coded418.add(name)
