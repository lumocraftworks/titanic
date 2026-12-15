// Closed intervals in metres aft of the forecastle break.
export const sections={bow:[-38.1,0],well:[0,15.24],bridge:[15.24,65],amidships:[65,128],after:[128,184],stern:[184,231]}
import bounds from '../dist/form/fine.json' with {type:'json'}
export const fine=bounds
export const assets=['shell',...Object.keys(sections),...Object.keys(fine)]
