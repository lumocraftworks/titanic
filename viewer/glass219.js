// A single Study.glass material was shared by windows, mirrors, drinkware
// and fittings. Resolve by named assembly before mesh merging and door binding.
import {DoubleSide} from 'three'
const clear=new Set([
 'Sash','B.Window','B.Front','A.Front','Cabin','InnerLight','StairLight','CabinReveal',
 'A.Door','Officers','OfficersDoor','Gymnasium','GymService','GymAft','B.FrontDoor',
 'GrandBay','GrandEnd','Grand.Skylight','GrandEntry','GrandLobby','SuiteLeaf','LobbyLeaf','SuiteLight','GrandEntrance',
 'Reading','Lounge','Verandah','Saloon','Utley','RestaurantWindow','Second.PictureWindow',
 'Salon.PictureWindow','Salon.Sash','Salon.Drum','Glazed55','Screen55','Gallery55',
 'CourtEntry','ParkLight','ParkVent','DoorLights','CounterLight','EngineLight','PoopLight',
 'FanLight','Hatch1','ShelterLights'
])
const veil=new Set(['Grand.Cupola.forward','Grand.Cupola.after','Second.DiningLight','SaloonLights','DiningLights'])
export function glassType219(name){
 if(!name)return
 if(name.endsWith('.pane'))return 'clear'
 if(!name.endsWith('.glass'))return
 if(name==='shell.glass')return 'clear'
 const family=name.slice(name.indexOf('.')+1,-6)
 if(veil.has(family))return 'diffuse'
 if(family==='Lights')return 'recess'
 if(clear.has(family))return 'clear'
}
const cache=new WeakMap()
export function glaze219(object){
 const mode=glassType219(object.userData.name)
 if(!mode)return
 const base=object.material
 // Cache per GLB material, so eviction disposes only this stream's variants.
 if(!cache.has(base))cache.set(base,new Map())
 const variants=cache.get(base)
 if(!variants.has(mode)){
   const mat=base.clone()
   mat.color.setHex(mode==='diffuse'?0xd0d9d6:mode==='recess'?0x477584:0x90bdca)
   mat.opacity=mode==='diffuse'?.59:mode==='recess'?.44:.115
   mat.roughness=mode==='diffuse'?.72:.19
   mat.transparent=true
   mat.depthWrite=false
   mat.side=DoubleSide
   mat.forceSinglePass=true
   variants.set(mode,mat)
 }
 object.material=variants.get(mode)
}
