import {covers318} from './routes318.js'
import {crewTrip} from './crew37.js'
import p from '../dist/form/layout.json' with {type:'json'}
import q from '../exterior/controls.json' with {type:'json'}
import nav from '../dist/form/routes.json' with {type:'json'}
import {sections,sectionAt} from './escape52.js'
export {p,q,nav}
export const escapes=sections(nav)
export const escapeAt=pos=>sectionAt(escapes,pos)
export const wellAxis=nav.stairs.find(([name])=>name==='Well to B')[3]
const aft=Math.PI
const eCross=q.passage.doors.find(([k])=>k==='e')[1]
const [cabA,cabB,cabC,cabD,cabE,cabF]=q.passenger.cabinBounds
export const views=[
 ['Bow · looking aft',...p.bow_xy,aft+.035,-.135,'W'],
 ['Stem · open ocean',-.65,30.85,0,-.16,'W'],
 ['Starboard stairs',p.stair_offset,3,aft,-.52,'W'],
 ['Forward well · to B',wellAxis,-9.1,aft,.16,'W'],
 ['Port stairs',-p.stair_offset,-6,0,.28,'W'],
 ['Boat Deck · facing aft',8.9,-34,aft,-.10,'T'],
 ['A Deck · promenade',11.6,-36,aft,-.08,'A'],
 ['Aft well · to poop',6.85,-191,aft,.12,'C'],
 ['Poop deck · stern',1.22,-211,aft,-.10,'P'],
 ['Whole ship',0,0,0,0,'W'],
 ['Midships · to Boat Deck',6.12,-110.6,0,.22,'A'],
 ['Forward crew stairs · B',-10.18,-20,aft,.26,'B'],
 ['Second class · down to B',-1.85,-163.25,0,-.45,'T'],
 ['Vertical crew ladder · A',9.35,-170.22,0,.32,'A'],
 ['Aft B · down to well',10.8,-180,aft,-.38,'B'],
 ['Docking bridge',4.35,-222.65,0,.25,'P'],
 ['Lounge roof · port steps',-4.55,-72.5,aft,-.10,'T'],
 ['Compass platform · stair',0,-94,0,.56,'R'],
 ['Smoking room roof · aft steps',4.85,-159,0,-.12,'T'],
 ['Stewards · from A Deck',-5.85,-q.stewards[3],Math.PI/2,.15,'A'],
 ['Aft entrance · B to C',1.85,-182.0,aft,-.66,'B'],
 ['Aft entrance · C to B',-1.85,-181.5,aft,.18,'C'],
 ['Lounge roof · side steps',10.95,-104.8,-Math.PI/2,-.14,'T'],
 ['Forward cargo crane',4.24,-5.45,2.66,.47,'W'],
 ['Funnel 3 · pipework',-7.45,-124,.58,.59,'T'],
 ['After cargo cranes',4.55,-191.9,2.76,.42,'C'],
 ['Wheelhouse · main helm',0,-26.95,0,-.16,'T'],
 ['Port promenade · chairs',-11.32,-88.7,aft,-.07,'A'],
 ['Officers’ roof ladder',q.roofLadder[0],.66-q.roofLadder[1],aft,.37,'T'],
 ['C Deck · covered promenade',11.95,-171.15,aft,-.08,'C'],
 ['Forward well · down to D',-q.wellStairs.fore.doorX,-3.4,0,-.14,'W'],
 ['Under poop · down to D',1.9113,-200.4,aft,-.34,'C'],
 ['After well · third-class entrance',q.wellStairs.aft.doorX,-194.4,aft,-.10,'C'],
 ['Library stair · C to B',1.85,-165.1,0,.08,'C'],
 ['D promenade · aft to E',5.7029,-.82,aft,-.1,'U'],
 ['D Deck · under poop to E',1.9113,-201.6,aft,-.25,'V'],
 ['D Deck · forward to E',5.1829,1,0,-.29,'U'],
 ['B Deck · port boarding entrance',-11.47,-57.7,aft,-.07,'B'],
 ['B Deck · starboard boarding entrance',11.47,-57.7,aft,-.07,'B'],
 ['Forward Grand · A Deck',-.79,-62.89,0,.14,'A'],
 ['Forward Grand · Boat Deck',-2.1,-64.9,.23,-.30,'T'],
 ['After Grand · A Deck',-1.86,-135.78,.51,-.53,'A'],
 ['Forward Grand · E Deck',0,-eCross,0,.06,'e'],
 ['Working passage · port',-5.78,-17,aft,-.04,'E'],
 ['Library · down to D',-1.85,-164.1,0,-.24,'C'],
 ['Forward · F to G',5.1829,1.37,0,-.27,'f'],
 ['Forward Grand · D Deck lamps',-.92,-63.66,0,.066,'d'],
 ['Working passage · Grand door',-6.46,-eCross,Math.PI/2,-.06,'E'],
 ['Working passage · aft entrance',-6.2,-203.04,Math.PI/2,-.06,'E'],
 ['E Deck · dining descent',-2.286,-91.65,aft,-.41,'z'],
 ['Third class · forward dining',-12.35,-91.98,.99,-.08,'m'],
 ['Third class · after dining',9.66,-109.12,.38,-.11,'m'],
 ['E Deck · gangway passage',-11.78,-163.32,Math.PI/2,-.08,'E'],
 ['Working passage · crew ascent',-5.85,-q.stewards[3],Math.PI/2,.17,'E'],
 ['Service stair · return on D',1.95,-q.stewards[3]-1,-Math.PI/2,-.08,'d'],
 ['Service stair · down from A',1.95,-q.stewards[3],-Math.PI/2,-.56,'A'],
 ['Bridge · starboard cab',9.68,-q.wingCab,Math.PI/2,-.052,'T'],
 ['Bridge · port cab',-9.68,-q.wingCab,-Math.PI/2,-.052,'T'],
 ['Wheelhouse · chart room',q.chart[0]*2.1,-26.26,aft,-.09,'T'],
 ['Chart table · fan trunk lights',q.chart[0]*1.49,-28.82,-q.chart[0]*2.60,-.21,'T'],
 ['Port · verandah entrance',-q.court[2],-167.2,0,-.065,'A'],
 ['Starboard · verandah entrance',q.court[2],-167.2,0,-.065,'A'],
 ['Reception · from the D staircase',1.41,-62.1,aft-.75,-.08,'d'],
 ['Reception · looking to the Grand',5,-68,-.21,-.06,'d'],
 ['First class · dining saloon',5,-79.3,aft+.18,-.08,'d'],
 ['C Deck · first-class cabin alley',-7.68,-60.6,aft,-.05,'C'],
 ['C Deck · enquiry office',7.6,-57.1,Math.PI/2,-.11,'C'],
 ['After Grand · restaurant approach',5.7,-135.43,aft,-.06,'B'],
 ['À la carte restaurant',-10.9,-153,1.12,-.10,'B'],
 ['Café Parisien',11,-153.5,0,-.13,'B'],
 ['Class division · port to promenade',-6.33,-159.18,-Math.PI/2,-.07,'C'],
 ['After Grand · foot of the C staircase',.36,-135.65,0,.135,'C'],
 ['Forward Grand · public rooms',4.12,-58.23,aft,-.08,'A'],
 ['Reading and writing room',2.64,-82.35,-1.88,-.09,'A'],
 ['Raised reading recess',-6,-78.3,2.7,-.07,'A'],
 ['Lounge · library end',4.12,-93.85,3.81,-.09,'A'],
 ['Lounge · fireplace',-4.07,-98.75,.61,-.10,'A'],
 ['Port gallery · after Grand',-4.07,-121.3,aft,-.08,'A'],
 ['After Grand · smoking room approach',-4.24,-134.83,aft,-.08,'A'],
 ['Smoking room · hearth',4.24,-148.5,3.88,-.09,'A'],
 ['Smoking room · across the bays',-5.6,-150.62,1.49,-.09,'A'],
 ['Port verandah · revolving door',-5.6,-q.court[0]-2.2,0,-.08,'A'],
 ['Smoking room · fireside settee',0,-149.72,aft,-.11,'A'],
 ['Service · smoking room bar',-2.50,-157.12,.78,-.14,'A'],
 ['Service · pantry',1.91,-155.46,2.85,-.12,'A'],
 ['Promenade · smoking room bays',11.85,-137.12,aft+.36,-.03,'A'],
 ['Boat Deck · bar windows',-1.54,-157.46,0,-.82,'T'],
 ['Restaurant · kitchen',-5.15,-140.7,-1.4,-.18,'B'],
 ['Restaurant · pantry',-2.3,-140.7,1.51,-.19,'B'],
 ['Restaurant · café screen',5.7,-149,1.57,-.07,'B'],
 ['Second class · forward staircase',0,-163.7,0,-.12,'B'],
 ['Second class · smoking room',-4.5,-165.4,2.61,-.12,'B'],
 ['Second class · library',3.65,-177.26,-.37,-.1,'C'],
 ['Second class · dining saloon',0,-175.25,0,-.12,'j'],
 ['Second class · after staircase',0,-180.4,aft,-.12,'j'],
 ['Second class · service lobby',-1.8,-152.25,aft,-.12,'j'],
 ['First-class pantry · port',-4.48,-108.6,aft,-.16,'d'],
 ['Stewards’ stair · D landing',-1.9,-116.82,.78,.09,'d'],
 ['Shared galley · ranges',0,-125.65,aft,-.16,'d'],
 ['Second-class pantry return',-7.25,-149.3,1.57,-.14,'d'],
 ['Second-class pantry',-1.8,-148.12,aft,-.13,'d'],
 ['First-class pantry · starboard',4.48,-108.6,aft,-.14,'d'],
 ['Starboard scullery',9.18,-130.55,aft-.58,-.37,'d'],
 ['Restaurant spiral · lower entrance',nav.spiral.x-nav.spiral.path,-137,aft,-.17,'d'],
 ['Restaurant spiral · upper landing',nav.spiral.x-nav.spiral.path,-141.55,0,-.5,'B'],
 ['Reception · Steinway grand',1.17,-61.96,2.20,-.26,'d'],
 ['Reception · settees and saloon doors',5,-69.9,aft,-.16,'d'],
 ['First class · starboard gangway',10.32,-53.32,1.57,-.14,'d'],
 ['Dining saloon · aft casing and sideboard',5,-99.1,aft+.47,-.19,'d'],
 ['C-74 · port cabin entrance',-7.65,-(cabB-.64),-Math.PI/2,-.08,'C'],
 ['C-76 · suite bedroom',-10.73,-(cabC+.74),-2.26,-.18,'C'],
 ['C-74 / C-76 · bath passage',-10.7,-(cabB+cabC-.94)/2,-Math.PI/2,-.31,'C'],
 ['C-78 · connecting cabin',-10.73,-(cabD+.74),-2.26,-.18,'C'],
 ['C-80 · port stateroom',-10.73,-(cabE+.74),-2.26,-.18,'C'],
 ['Reciprocating engines · tank top',.44,-121.44,aft-.31,.38,'ER'],
 ['Engine gallery · cylinders',-.5,-126.89,aft-.75,.31,'EP'],
 ['Parsons turbine · condensers',-2.94,-142.04,aft-.556,.32,'ER'],
 ['Engine room · gallery stair',-1.365,-125.25,aft,.49,'ER'],
 ['C-76 · port sidelight',-12.54,-(cabC+cabD)/2,-2.04,-.1,'C']
]
export const shortcuts=['1','2','3','4','5','6','7','8','9','0','M','B','N','L','V','G','U','C','Y','J','K','I','X','Z','T','O','Q','-','=','/','[',']',',','.',';',"'",'~','B1','B2','G1','G2','G3','G4','G5','G6','G7','G8','E1','E2','E3','E4','E5','E6','S1','S2','S3','S4','S5','S6','S7','S8','S9','R1','R2','R3','R4','R5','R6','R7','R8','R9','R10','A1','A2','A3','A4','A5','A6','A7','A8','A9','A10','A11','A12','A13','A14','A15','R11','R12','R13','P1','P2','P3','P4','P5','P6','K1','K2','K3','K4','K5','K6','K7','K8','K9','D1','D2','D3','D4','C74','C76','CBATH','C78','C80','ENG','CYL','TUR','EST','W27']
for(const [name,x,s,yaw] of [...nav.cabinStarts].sort((a,b)=>+a[0].slice(2)-b[0].slice(2))){
 const use=['C-55','C-62'].includes(name)?'sitting room':'cabin'
 // Include the folded upper in the first view of the compact triples.
 const angle={'C-7':-.93,'C-32':1.02,'C-33':-1.02,'C-38':.88,'C-34':2.32,'C-35':-2.32,'C-36':2.15,'C-37':-2.15,'C-39':1.98}[name]
 views.push([name+' · '+(x<0?'port':'starboard')+' '+use,x,-s,angle??yaw,angle?-.36:-.26,'C'])
 shortcuts.push(name.replace('-',''))
}
views.push(['C-69 · cabin door',7.6,-98.66,Math.PI/2,-.23,'C'])
shortcuts.push('DOOR')
for(const [name,a,b,l,r,kind] of nav.parlours){
 if(kind!=='P'&&kind!=='C')continue
 const hand=Math.sign(l),sit=kind==='P'
 views.push([name,hand*(sit?6.43:6.18),-(sit?67.09:(a+b)/2),hand*(sit?.57:1.64),-.24,'B'])
 shortcuts.push(name.slice(0,4).replace('-',''))
}
views.push(['Gymnasium · starboard',5.83,-67.7,Math.PI,-.14,'T'],
           ['Gymnasium · bicycles',5.02,-76.62,Math.PI,-.15,'T'])
shortcuts.push('FIT','CYCLE')
for(const [code,name,x,s,yaw,pitch] of [
 ['CAPT','Captain’s sitting room',3.66,30.52,2.19,-.22],
 ['SMITH','Captain’s bedroom',4.47,34.92,1.88,-.44],
 ['NAV','Navigating room',4.43,27.74,2.14,-.41],
 ['CHIEF','Chief officer',-4.58,29.91,-.75,-.44],
 ['MESS32','Officers’ smoking room',4.96,43.15,2.02,-.24],
 ['RADIO','Wireless operating room',0,46.53,Math.PI,-.18],
 ['SILENT','Marconi silent room',-1.36,47.61,-.65,-.59],
 ['BUNKS','Wireless operators',1.39,47.63,.68,-.59]
]){
 views.push([name,x,-s,yaw,pitch,'T'])
 shortcuts.push(code)
}
views.push(['Lamp room · port',-8.06,.55,-1.03,-.24,'L'])
shortcuts.push('LAMP')
for(const [code,id,x,s,yaw] of [
 ['CREWPORT',361,-3.35,-2.43,0],['CREWSTBD',362,3.35,-2.43,0],
 ['SEAMEN',3,-5.12,-11.49,-.8],['FIREMESS',5,8.16,-7.3,-.4],
 ['GREASEMESS',370,5.35,-14.45,1.64],['COOK',4,-7.92,-7.28,-2.48],
 ['MEDPORT',363,-1.32,-2.39,2.95],['MEDSTBD',364,1.32,-2.39,-2.95],
 ['CREWSURGERY',365,1.35,-4.22,-1.1],['CARPENTER',368,-1.18,-10.52,1.59],
 ['DSTORE',8,-1.36,-3.97,1.52],['DECKHANDS',369,-5.22,-17.26,-1.21],
 ['TRIMMER',371,5.22,-17.26,1.21],['HATCH1',372,0,-16.45,Math.PI/2]
]){
 const name=nav.crew45.find(r=>r[0]===id)[2]
 views.push(['C Deck · '+name,x,-s,yaw,(id===363||id===364) ? .035 : -.33,'L'])
 shortcuts.push(code)
}
for(const [code,name,x,s,yaw,pitch,level] of [
 ['WINDLASS','C Deck · Windlass engines',0,-19.66,.39,-.29,'L'],
 ['FOREPEAK','C Deck · Forepeak stores',0,-30.8,2.6,-.36,'L'],
 ['STEERING','C Deck · Steering engines',4.8,219.74,-1.05,-.26,'C'],
 ['WARP','C Deck · After capstan gear',-3.1,226.66,-.42,-.28,'C'],
 ...nav.boilerBanks.map(([n,a])=>['BOILER'+n,'Boiler room '+n+' · firing floor',0,a+(n===6?3:1.06),2.82,.08,'ER']),
 ['COAL','Transverse bunker doors · No. 6',.72,q.crew37.end+q.crew37.bunker/2,1.57,-.24,'Pipe'],
 ...nav.ladders51.map(([n,x,s,t])=>['LADDER'+n+(x<0?'P':'S'),'No. '+n+' · '+(x<0?'port':'starboard')+' bunker ladder (inferred)',x,s,t>s?0:Math.PI,.61,'ER']),
 ['AUXCOND','Auxiliary condenser and pumps',8.36,132.54,1.24,-.17,'ER'],
 ['EVAP','Distilling plant · evaporators',3.12,157.65,1.43,.34,'ER'],
 ['COOLERS','Turbine room · oil coolers',-3.18,157.64,-1.44,.29,'ER'],
 ['HEATERS','Feed heaters at K',.35,125.1,-.57,.85,'ER'],
 ['CIRCULATOR','Turbine room · circulating pump and drive',4.06,143.14,2.27,.32,'ER'],
 ['AIRPUMP','Turbine room · twin air pumps',4.04,149.3,.98,.53,'ER'],
 ['FEEDPUMP','Reciprocating room · main feed pumps',10.84,120.49,2.28,-.21,'ER'],
 ['ASH','No. 5 · ash ejector',-6.30,51.39,-2.335,-.69,'ER'],
 ...nav.services52.map(([label,x,t],i)=>[['RETURN52','LINEN52','CASING2','CASING3','KACCESS','ALINEN','PORT79'][i],label+' · inferred',x,t,0,-.25,'E']),
 ['FANS','F Deck · Fan service',-6.91,77.66,0,-.27,'m'],
 ['TANK','Pool tank inspection · inferred',12.77,49,0,-.15,'Bunker'],
 ...nav.lifts52.filter(([,k])=>k!=='Peak').map(([name,k,h,x,s,u])=>[name.replace(' ','').toUpperCase(),name+' · inferred ladder',u,s,x>u?Math.PI/2:-Math.PI/2,-.73,h]),
 ...escapes.map(({id,label,base})=>[id,'Escape · '+label+' · cutaway',base.x,-base.y,0,-.18,base.level]),
 ['ENGINEEXIT','Engine room · E Deck ladder (inferred)',nav.escape51[0],nav.escape51[2],Math.PI/2,-.31,'ER'],
 ['HALL','Port refrigeration engines',-11.89,130.15,2.55,-.25,'ER'],
 ['SHAFT','Shaft tunnel · N to O',2.2987,186.5,2.88,-.21,'ER'],
 ['TAIL','After shaft tunnel · escape cutaway',1.18,199.6,-.23,-.3,'ER'],
 ['AFTER349','D Deck · After stair passages',3.08,208.58,Math.PI/2,-.23,'V'],
 ['RUDDER355','C Deck · Rudder head and steering quadrant',5.32,219.78,-1.606,-.065,'C'],
 ['STEER354','C Deck · Steering entrance',1.35,212.66,Math.PI,-.21,'C'],
 ['PEAK340','After shaft tunnel · inferred footway',.77,206.36,aft,-.38,'ER'],
 ['DYNAMO','Electrical generating room',1.25,160.12,2.61,.03,'ER'],
 ...nav.service48.map(([num,name,a,b,l,r,x,s])=>[
   ({28:'SCULLERY',35:'LARDER',30:'VEG',31:'BAKERS',32:'BUTCHER',38:'SURGERY',42:'ATTENDANT',39:'HOSPITAL',81:'WARD',43:'ISOLATION'})[num],
   'D Deck · '+name,...(num===43?[10.31,153.145,1.57]:num===31?[-10.76,143.32,-.62]:[x+(x===l?1.28:-1.28),s,x===l?1.26:-1.26]),-.28,'d']),
 ['STOKE','No. 6 · Forward stokehold landing',0,25.92,0,-.1,'Pipe'],
 ['HOLD1','No. 1 · Lower cargo inspection',1.1,-20.31,Math.PI,-.06,'ForeLower'],
 ['HOLD2','No. 2 · Cargo inspection beside tunnel',-1.63,-7.9,Math.PI,.17,'Cargo'],
 ['HOLD3','No. 3 · Reserve bunker inspection',1.63,20.91,0,.13,'Cargo'],
 ['BAG529','G Deck · Port baggage stair down to Orlop',-7.06,9.64,Math.PI/2,-.82,'g'],
 ['MAIL518','G Deck · Post office down to mail hold',4.88,18.97,0,-.66,'g'],
 ['PROVISION516','G Deck · Port stair to Orlop provisions',-10.28,159.1,Math.PI,-.98,'i'],
 ['RETURN516','Orlop · Port stair up to G Deck',-10.28,162.35,0,.46,'AftStore'],
 ['CROSS519','Orlop · Starboard provision vestibule',2.26,176.85,Math.PI/2,-.18,'AftStore'],
 ['COLD519','Orlop · Refrigerated store',5.46,173.14,Math.PI,-.18,'AftStore'],
 ['HOLD4P','No. 4 · Port provisions',-5.46,159.31,Math.PI,-.08,'AftStore'],
 ['HOLD4S','No. 4 · Refrigerating stores',5.46,159.31,Math.PI,-.08,'AftStore'],
 ['HOLD5','No. 5 · Refrigerated cargo',1.8,178.92,Math.PI,-.08,'AftStore'],
 ['HOLD6','No. 6 · After cargo',.72,209,0,-.08,'AftStore'],
 ['WINE','D Deck · Wine steward',-11.68,110.56,-1.84,-.23,'d'],
 ['SALOONBAR','D Deck · First-class saloon bar',11.68,110.92,2.12,-.22,'d'],
 ['SALADS','D Deck · Salad pantry',-11.68,123.55,-1.56,-.25,'d'],
 ['GLASS','D Deck · Glass pantry',11.68,123.05,1.43,-.23,'d'],
 ['PLATES','D Deck · Port pantry return',-9.51,112,-2.36,-.23,'d'],
 ['SERVE','D Deck · Starboard pantry return',9.51,116.25,1.06,-.22,'d'],
 ['WATCHPORT','D Deck · Port watch quarters',-2.74,-16.26,-.26,-.24,'U'],
 ['WATCHSTBD','D Deck · Starboard watch quarters',2.36,-18.45,.34,-.26,'U'],
 ['WASHPORT','D Deck · Port crew washroom',-6.63,-10.98,-2.72,-.31,'U'],
 ['WASHSTBD','D Deck · Starboard crew washroom',6.63,-10.98,2.72,-.31,'U'],
 ['WATCH','D Deck · Firemen’s spiral',-1.62,-11.29,Math.PI,-.85,'U'],
 ['PIPE','Firemen’s passage and pipe tunnel',0,-8,Math.PI,-.1,'Pipe'],
 ['TRIMMERS','E Deck · Trimmers’ inspection',0,-11.29,-.91,-.1,'E'],
 ['FIREMEN','F Deck · Firemen’s inspection',0,-11.29,-.91,-.1,'f'],
 ['GREASERS','G Deck · Greasers’ inspection',0,-11.29,.91,-.1,'g'],
 ['EGATE405','E Deck · Forward starboard gangway',8.18,14.32,Math.PI/2,-.14,'E'],
 ['BGLASS422P','B-36 · Dressing glass',-5.55,45.48,Math.PI/2,-.25,'B'],
 ['BGLASS422S','B-37 · Dressing glass',5.55,45.48,-Math.PI/2,-.25,'B'],
 ['BANGLE434','B-15 · Corner wardrobe',7.78,28.60,-2.397,-.39,'B'],
 ['BANGLE434P','B-14 · Corner wardrobe',-7.78,28.60,2.397,-.39,'B'],
 ['BCASE432','B-18 · Mirror wardrobe',-5.86,31.80,Math.PI,-.45,'B'],
 ['BDESK425','B-9 · Pedestal dressing table',7.85,23.596,-Math.PI/2,-.43,'B'],
 ['BDESK425P','B-10 · Pedestal dressing table',-7.85,23.596,Math.PI/2,-.43,'B'],
 ['BPRESS417','B-9 · Mirrored wardrobe',8.221,23.31,Math.PI,-.22,'B'],
 ['BPRESS511','B-12 · Mirrored wardrobe',-5.29,27.24,-1.22,-.28,'B'],
 ['BPRESS412','B-11 · Mirrored wardrobe',5.29,27.24,1.22,-.28,'B'],
 ['EBRANCH413','E Deck · E-1 through E-4',6.85,nav.eBranch413[0],Math.PI/2,-.09,'E'],
 ['EBED416A','E-1 · Inboard berth',8.83,18.66,-.83,-.49,'E'],
 ['EBED416B','E-2 · Opposite bedsteads',10.535,18.92,0,-.52,'E'],
 ['EBED416C','E-3 · Pullman berth',8.57,21.23,-2.74,-.45,'E'],
 ['EBED416D','E-4 · Outer berth',10.90,22.35,.36,-.45,'E'],
 ['EBRANCH428','E Deck · E-5 through E-8',6.85,28.10,Math.PI/2,-.09,'E'],
 ['EBED428E','E-5 · Tandem berth',8.57,26.71,-.34,-.42,'E'],
 ['EBED428F','E-6 · Outer berth',11.10,26.75,.43,-.49,'E'],
 ['EBED428G','E-7 · Pullman berth',8.57,29.54,-2.74,-.42,'E'],
 ['EBED428H','E-8 · Outer berth',11.10,30.55,.41,-.49,'E'],
 ['EBASIN444','E-9 · Washstand and return',8.57,33.65,Math.PI/10,-.45,'E'],
 ['ETABLE446','E-1 · Dressing table',8.565,17.815,Math.PI/2,-1.25,'E'],
 ['EBASIN446','E-2 · Forward washstand',10.284,16.66,0,-.60,'E'],
 ['EBASIN441','E-8 · Washstand between wardrobes',11.07,29.72,Math.PI,-.29,'E'],
 ['ECASE442','E-9 · Wardrobe and dressing table',8.57,34.89,-Math.PI/2-.28,-.53,'E'],
 ['EWINDOW443','E-4 · Light over berth 3',10.90,21.70,Math.PI/2,.19,'E'],
 ['EBRANCH436','E Deck · E-9, E-10, E-16 and E-17',6.85,36.35,Math.PI/2,-.09,'E'],
 ['EBRANCH436B','E Deck · E-18 through E-21',6.85,44.55,Math.PI/2,-.09,'E'],
 ['EBED436','E-10 · Outer berth',11.10,35.10,.43,-.49,'E'],
 ['EINNER437','E-11 · Single berth',4.83,32.40,.90,-.38,'E'],
 ['EALLEY437','E-14 · Inner cabin',6.85,39.50,-Math.PI/2,-.17,'E'],
 ['ELIGHT439','E-20 · Side light behind E-21',9.39,48.25,Math.PI/2,.09,'E'],
 ['ELINING433','E Deck · Deep side light',9.45,40.90,Math.PI/2,.056,'E'],
 ['ELIGHT428','E-5 · Side light beyond E-6',9.39,24.45,Math.PI/2,-.04,'E'],
 ['EGANGWAY409','E Deck · Inside the starboard gangway compartment',8.88,11.32,Math.PI/2,-.15,'E'],
 ['CLINK431','C-69 · Connecting door to C-71',10.46,100.10,Math.PI,-.35,'C'],
 ['CLINK431B','C-71 · Connecting door to C-73',10.32,103.75,Math.PI,-.35,'C'],
 ['CLINK423','C-75 · Connecting door to C-77',11.21,113.05,Math.PI,-.35,'C'],
 ['CLINK419','C-77 · Connecting door to C-79',10.95,116.67,Math.PI,-.35,'C'],
 ['CLINK415','C-81 · Connecting door to C-83',10.95,125.90,Math.PI,-.35,'C'],
 ['CLINK411','C-85 · Connecting door to C-87',9.82,135.32,Math.PI,-.35,'C'],
 ['CLINK410','C-87 · Connecting door to C-89',10.21,138.27,Math.PI,-.35,'C'],
 ['ECROSS','E Deck · Forward cross passage',0,14.32,Math.PI/2,-.09,'E'],
 ['STORES','E Deck · Stores stair',-10.28,158.64,Math.PI,-.59,'E'],
 ['GSTORES','G Deck · Cold stores',-3.95,159.1,Math.PI,-.1,'i'],
 ...[-1,1].map(h=>[h<0?'OILSTAIR':'SHOPSTAIR','F Deck · '+(h<0?'Oil stores':'Workshop')+' descent (inferred)',h*q.shop49[0],q.shop49[2]+.63,0,-.58,'l']),
 ['WORKSHOP','G Deck · Engineers’ workshop inspection',12.13,126.91,Math.PI,-.14,'i'],
 ['OILSTORE','G Deck · Engineers’ stores inspection',-12.13,126.91,Math.PI,-.14,'i'],
 ['FLOUR','G Deck · Flour store inspection',-11.09,154.801,-Math.PI/2,-.14,'i'],
 ['ELECTRIC','G Deck · Electrical stores inspection',11.09,147.66,Math.PI/2,-.14,'i'],
 ['BAGP','G Deck · Port baggage approach',-3.91,7.41,Math.PI,-.14,'g'],
 ['BAGS','G Deck · Starboard baggage and mail passage',3.91,7.41,Math.PI,-.14,'g'],
 ['COURT7','G Deck · Third-class rooms by court',-3.9,12.32,Math.PI,-.12,'g'],
 ['FPERM','F Deck · Starboard permanent rooms',4.43,23.1,Math.PI,-.1,'f'],
 ['LINEN','F Deck · Linen room',-5.15,42.45,Math.PI,-.14,'f'],
 ['FSTAFF','F Deck · Stewards’ quarters',-5.65,56.94,Math.PI,-.14,'f'],
 ...nav.casing50.map(([name,h,a,b,l,r,s],i)=>[
   ['EPANTRY','ENGINELOOK','COOKS','CREWWASH','ETWIN','ETWINAFT','ESTORE'][i],
   'E Deck · '+name+' · inferred',h*(i===1?l+.48:r-1.25),s,-h*1.57,i===1?-1.06:-.24,'E']),
 ['ENGPORT','E Deck · Port engineers’ stair',-11.09,139.52,0,-.56,'E'],
 ['ENGSTBD','E Deck · Starboard engineers’ stair',9.39,140.08,Math.PI/2,-.6,'E'],
 ['ENGINEP','F Deck · Engineering officers',-11.09,121.05,Math.PI,-.14,'l'],
 ['ENGINES','F Deck · Assistant engineers',11.09,121.05,Math.PI,-.14,'l'],
 ['MAIL','F Deck · Mail stair to G',6,13.21,Math.PI,-.58,'f'],
 ['POST','G Deck · Sea post office',5.93,19.98,Math.PI/2,-.14,'g'],
 ['GROOMS','G Deck · Third-class cabin branches',-3.55,181.42,Math.PI,-.1,'n'],
 ['EMESS','E Deck · Engineers’ mess',-8.54,132.49,-Math.PI/2,-.12,'E'],
 ['ECABINS','E Deck · Alternate cabins',6.85,26.43,Math.PI/2,-.14,'E'],
 ['FGALLEY','F Deck · Third-class galley approach',6.91,107.80,Math.PI,-.29,'m'],
 ['FROOMS','F Deck · Second-class cabin branches',3.58,163.32,Math.PI,-.12,'l'],
 ['FTURBINE','F Deck · Turbine-side cabins',-6.78,157.45,0,-.14,'l'],
 ['FSTERN','F Deck · Third-class stern alley',-3.08,203,0,-.16,'h'],
 ['GSTERN','G Deck · Third-class stern alley',3.08,203,0,-.16,'i'],
 ['AFTERD','D Deck · Third-class waiting room and surgery doors',1.35,202.92,0,-.21,'V'],
 ['SMOKE55','A Deck · Smoking room entrance',-4.24,134.65,Math.PI,-.18,'A'],
 ['DINE55','B Deck · À la carte restaurant doors',5.7,141.45,Math.PI,-.18,'B'],
 ['CAFE55','B Deck · Café Parisien sliding doors',7.28,149,Math.PI/2,-.18,'B'],
 ['GRANDA','A Deck · Forward Grand entrance',-10.18,60.92,Math.PI/2,-.22,'A'],
 ['GRANDB','B Deck · Forward lobby doors',-6.45,56.67,-Math.PI/2,-.21,'B'],
 ['GRANDE','E Deck · Working passage door',-5.78,eCross,Math.PI/2,-.26,'E'],
 ['ENTRY35','Boat Deck · Forward Grand doors',9.36,58.23,-Math.PI/2,-.2,'T'],
 ['CHAIR34','Open promenade · deck chairs',11.98,136.18,-2.14,-.44,'A'],
 ['AFTRECESS','C Deck · Aft well entrance',4.86348258306386,194.34494996555648,2.860186403589788,-.16017187499999985,'C'],
 ['GENERAL','Third class · general room',3.56,208.07,1.94,-.18,'C'],
 ['PIANO','Third class · upright piano',6.8,206.77,.14,-.27,'C'],
 ['SMOKE3','Third class · smoking room',-3.58,208.06,-2.61,-.19,'C'],
 ['WELL3','Third class · after entrance',3.52,200.05,Math.PI,-.035,'C'],
 ['CLOCK','Grand Staircase · Honour and Glory',0,57.13,0,-.04,'5'],
 ['DOME','Grand Staircase · dome',.14,64.92,-.03,.24,'T'],
 ['LIFT218','Forward lifts · B Deck',1.84,q.liftFront-.71,Math.PI,-.08,'B'],
 ['SECOND218','Second-class lift · B Deck',0,162.63,0,-.08,'B'],
 ['WC221','C Deck · Bath and WC 15',7.95,25.5,.795,-.57,'C'],
 ['ALLEY223','E Deck · After stair side opening',4.27,204.16,-2.40,-.11,'N'],
 ['PLATE224','Hall maker’s plate',-12.24,132.84,1.5708,-.96,'ER'],
 ['CHAIN225','Forecastle · Step across the cable',0,-24.26,Math.PI/2,-.69,'W'],
 ['BAY219','Reading room · Projecting bay',-6.6,83.8,-Math.PI/2,-.07,'A'],
 ['GATES','First-class lift gates',3.5,48.52,-1.83,.03,'B'],
 ['COURT','Squash racquets court',1.92,13.12,-2.82,.07,'Racquet'],
 ['GALLERY','Spectators · squash gallery',-1.36,19.89,.28,-.46,'Gallery'],
 ['RACKETS','Racquets stair entrance',4.8,26.47,0,-.62,'d'],
 ['POOL','Swimming bath',10.1,51.08,0,-.27,'Bath'],
 ['FOUNTAIN','Cooling room · fountain',7.48,56.9,0,-.32,'Bath'],
 ['BATHS','Turkish baths · cooling room',7.48,61.4,0,-.1,'Bath'],
 ['BENTRY','B Deck · forward entrance',-3.71,16.35,Math.PI,-.15,'B'],
 ['B16','B-16 · port forward cabin',-11.41,26.54,Math.PI,-.27,'B'],
 ['B17','B-17 · starboard forward cabin',11.41,26.54,Math.PI,-.27,'B'],
 ['CPORT','C Deck · port passage from forward Grand Staircase',-7.68,58.6,Math.PI,-.13,'C'],
 ['CSTBD','C Deck · starboard passage from after Grand Staircase',7.68,133.8,0,-.13,'C'],
 ['CAFT','C Deck · after Grand to doctors and staff',7.68,135.41,Math.PI,-.13,'C'],
 ['BAFT','B Deck · aft cabin branches',3.96,129.84,Math.PI/2,-.15,'B'],
 ['B016','B Deck · port boarding lobby doors',-5.246213,62.663842,-1.565657,-.177281,'B'],
 ['BPORT','B Deck · port to after Grand Staircase',-3.96,62.74,Math.PI,-.13,'B'],
 ['BSTBD','B Deck · starboard to forward Grand Staircase',3.96,130.58,0,-.13,'B'],
 ['BMID','B Deck · cabin cross passage',-3.96,88.4,Math.PI/2,-.17,'B'],
 ['BGRAND','B Deck · forward passage to Grand Staircase',-3.71,46.08,Math.PI,-.12,'B'],
 ['BHALL','B Deck · lift hall to forward cabins',3.71,50,0,-.12,'B'],
 ['BCROSS','B Deck · forward cross passage',-3.71,25.33,-Math.PI/2,-.13,'B'],
 ['STEAM','Hot and steam rooms',9.56,71.51,1.81,-.22,'Bath']
]){
 views.push([name,x,-s,yaw,pitch,level])
 shortcuts.push(code)
}
export function serviceCode(name){
 return 'C'+name.toUpperCase().replace(/[^A-Z0-9]/g,'')
}
for(const [name,x,s,yaw] of nav.serviceStarts){
 // Look along the bed or towards the table group in the larger saloon.
 const bath=(name in nav.bathStrips407||name.replace(' bath ',' bath lobby ') in nav.bathSteps423)&&nav.fit28.find(([id,type])=>name===id&&type==='Bath')
 const angle=bath?[Math.atan2(bath[2]-x,s-bath[3]),-.68]:
   name==='Starboard Marconi and postal staff'?[yaw,-.47]:name==='Port barber shop'?[-.79,-.32]:name==='Starboard doctor bedroom'?[-.66,-.73]:
   name.endsWith('valets saloon')?[yaw,-.31]:[yaw,/WC|bath|washroom|locker/.test(name)?-.57:-.35]
 views.push(['C Deck · '+name+(name==='Starboard surgery'?' landing':''),x,-s,...angle,'C'])
 shortcuts.push(serviceCode(name))
}
// Starts use the surveyed clear point inside each room. Retain B1/B2
// keyboard shortcuts for the existing bridge studies.
// Keep the two short access lobbies out of adjacent rooms.
export function forwardOutline([name,a,b,l,r]){
 const side=l<0?-1:1
 const wing=nav.forwardReturns284[name]
 if(wing){
   const [lo,hi,u,v]=wing,inside=side<0?r:l,shoulder=side<0?l:r,outer=side<0?u:v
   return lo===a?
     [[a,inside],[b,inside],[b,shoulder],[hi,shoulder],[hi,outer],[a,outer]]:
     [[a,inside],[b,inside],[b,outer],[lo,outer],[lo,shoulder],[a,shoulder]]
 }
 const closet=nav.midRooms.find(([label])=>label==='Wardrobe '+name)
 if(closet){
   const [,start,end,x,y]=closet
   const inside=Math.max(Math.abs(x),Math.abs(y))*side
   const outer=side<0?l:r,inner=side<0?r:l
   // Study 198. Continue the outboard part of each bedroom to the
   // physical divider behind its shared entrance. Exclude the recess.
   const entry=start===a?b:a
   const wall=nav.obstacles.find(([k,u,v,L,R])=>k==='B'&&Math.abs((u+v)/2-entry)<.60&&
     Math.min(L*side,R*side)<=Math.abs(inside)+.01&&Math.max(L*side,R*side)>=Math.abs(outer)-.01)
   if(!wall)throw Error('Missing outboard partition at '+name)
   const mid=(wall[1]+wall[2])/2
   return start===a?
     [[a,inside],[a,outer],[mid,outer],[mid,inside],[b,inside],[b,inner],[end,inner],[end,inside]]:
     [[a,inner],[a,inside],[mid,inside],[mid,outer],[b,outer],[b,inside],[start,inside],[start,inner]]
 }
 const pts=['B-14','B-15'].includes(name)?[[a,6.67],[a,8.39],[27.12,8.39],[27.12,9.53],[b,9.53],[b,6.67]]:null
 return pts?pts.map(([s,x])=>[s,x*side]):[[a,l],[a,r],[b,r],[b,l]]
}
export function houseRoom(x,s){
 return nav.house289.rooms.find(([,a,b,l,r])=>s>a&&s<b&&x>l&&x<r)
}
const accommodationB=[...nav.forwardCabins,...nav.midRooms]
const outlines=accommodationB.map(room=>{
 const pts=forwardOutline(room),stations=pts.map(([s])=>s)
 return [Math.min(...stations),Math.max(...stations),pts]
})
export function forwardRoom(x,s){
 return accommodationB.find((room,i)=>{
   const [a,b,pts]=outlines[i]
   if(s<=a||s>=b)return false
   let inside=false
   // Orthogonal outlines only. Count crossings of the ray toward starboard.
   for(let j=0;j<pts.length;j++){
     const [u,v]=pts[j], [w]=pts[(j+1)%pts.length]
     if((u>s)!==(w>s)&&v>x)inside=!inside
   }
   return inside
 })
}
export function forwardCode(name){
 if(name.startsWith('Wardrobe B-'))return 'WR'+name.slice(11)
 const services={'Fish store':'BFISH','Galley larder':'BLARDER','Chef’s office':'BCHEF','Confectionery':'BSWEET',
   'Scullery':'BSCULL','Chef’s larder':'BCOLD','Fruit and flowers':'BFRUIT','Wine room':'BWINE','Company office':'BOFFICE',
   'Smoking-room bar':'BBAR','Smoking-room lavatory':'BSMOKEWC','Gentlemen’s lavatory amidships':'BMEN','Ladies’ lavatory amidships':'BLADIES',
   'Steward station':'BSTEWARD','Stewards’ pantry':'BPANTRY','Service WC':'BSWC'}
 if(services[name])return services[name]
 if(name.startsWith('Bath '))return 'BT'+name.split(' ')[1]
 if(name.startsWith('B-'))return 'B'+name.slice(2).padStart(2,'0')
 const [room,side]=name.split(' · ')
 const code={'Forward strip':'FSTRIP','Narrow compartment':'BSTRIP','Second-class vestibule':'BVEST','Forward bath':'BBATH','Lift lobby bath':'BTUB','Wardrobe room':'BWARD',
   'Gentlemen’s lavatory':'BWC','Ladies’ lavatory':'BWC',Pantry:'BPAN'}[room]
 if(!code)throw Error('Missing B Deck shortcut for '+name)
 return code+(side==='port'?'P':'S')
}
for(const [rooms,paths,fits] of [[nav.forwardCabins,nav.forwardWalks,nav.forwardFit],[nav.midRooms,nav.midWalks,nav.midFit]])for(const [name,a,b,l,r] of rooms){
 const code=forwardCode(name)
 if(shortcuts.includes(code))continue
 const [x,s]=paths.map(path=>path.at(-1)).find(([x,s])=>s>a&&s<b&&x>l&&x<r)
 if(code.startsWith('FSTRIP')||code==='BSTRIPP'||code==='BSTRIPS'){
   // Look back at the existing passage. No fixtures assumed here.
   views.push([name,x,-s,Math.sign(x)*-Math.PI/2,-.11,'B'])
   shortcuts.push(code)
   continue
 }
 // Aim between twin beds so the folded upper and the window are in view.
 const beds=fits.filter(([label,type])=>label===name&&type==='Bed')
 const [,,cx,v]=fits.find(([label,type])=>label===name&&(!['B07','B08'].includes(code)||type==='Sofa'))
 const u=beds.length===2?(beds[0][2]+beds[1][2])/2:cx
 const target=beds.length===2?(beds[0][3]+beds[1][3])/2:v
 views.push([name,x,-s,Math.atan2(u-x,s-target),-.38,'B'])
 shortcuts.push(code)
}
views.push(['G Deck · Third-class four-berth cabin',4.73,-190.1525,Math.PI/2,-.14,'n'])
shortcuts.push('BERTH59')
for(const [id,name,x,s,yaw,pitch,k] of [
 ['CABIN106','C-117 · Washstand approach',4.6,103.45,-.55,-.31,'C'],
 ['SUITE107','C-80 · Ceiling rings and side lights',-10.51,107.34,-1.12,.28,'C'],
 ['PORT108','G Deck · Port four-berth cabin',-4.73,190.1525,-Math.PI/2,-.14,'n'],
 ['PUMP109','Turbine room · Air pump glands',3.96,148.39,Math.PI/2,.65,'ER'],
 ['SUITE110','C-80 · Paired beds',-10.35,107.50,0,-.42,'C'],
 ['CABIN111','C-124 · Revised partition',-6.45,95.56,1.8,-.34,'C'],
 ['BERTH112','G Deck · After four-berth cabin',4.73,192.6575,Math.PI/2,-.14,'n'],
 ['DRIVE113','Turbine room · Compound drive',4.06,142.17,2.18,.21,'ER'],
 ['FLAT114','Turbine room · Pump supports',3.87,146.98,2.19,-.52,'ER'],
 ['CABIN115','C-115 · Starboard bedroom',4.4,94.8,1.03,-.36,'C'],
 ['JAMB116','G Deck · Starboard threshold',4.55,180.74,Math.PI/2,-.04,'n'],
 ['CALL117','C-120 · Bedside fittings',-1.3,93.9,.94,-.25,'C'],
 ['SEAT118','Turbine room · After pump foundations',-3.86,156.40,-1.65,.31,'ER'],
 ['BUNK119','G Deck · Forward third-class berth',4.145,1.75,Math.PI,-.22,'g'],
 ['BATH120','C-113 · Private bath',2.59,96.08,-2.21,-1.03,'C'],
 ['CALL121','C-46 · Bedside and port light',-12.1,58.4,-2.42,-.28,'C'],
 ['SHAFT122','Port shaft tunnel · Isolated inspection',-1.4,184.65,2.07,-.12,'ER'],
 ['DYNAMO123','Generating room · Direct coupling',1.16,167.62,1.97,.12,'ER'],
 ['BUNK124','G Deck · After third-class room',4.24,195.26,Math.PI/2,-.27,'i'],
 ['JAMB126','C-109 · Bath passage',4.35,89.6,2.38,-.28,'C'],
 ['BUNK127','G Deck · Berth below the counter',-3.84,200.75,-2.44,-.62,'i'],
 ['LINE128','Shaft tunnel · Wing coupling',4.46,179.91,2.18,-.53,'ER'],
 ['SEAT142','E Deck · Second-class settee',11.83,134.2,-.58,-.35,'E'],
 ['ENGINEER143','F Deck · Engineers’ quarters',-12.22,120.80,-2.80,-.67,'l'],
 ['LATHE144','Engineers’ workshop · Lathe',12.10,132.37,2.34,-.33,'i'],
 ['WHEEL144','Engineers’ workshop · Grinding wheel',12.10,137.68,2.37,-.33,'i'],
 ['CABIN146','E Deck · Second-class trial',10.52,100.956,1.27,-.31,'E'],
 ['MESS147','E Deck · Former mess trial',-10.72,143.395,-2.23,-.44,'E'],
 ['LINING150','E Deck · E-10 cabin lining',10.85,34.50,-1.37,-.04,'E'],
 ['MESS151','E Deck · Engineers’ tables',-10.72,132.49,-2.23,-.44,'E'],
 ['AUX152','Auxiliary circulating pump · Drive',8.55,132.23,.97,-.43,'ER'],
 ['PORT154','E Deck · Working passage by crew quarters',-5.78,86.60,-.29,-.18,'E'],
 ['WAITERS155','E Deck · Waiters’ quarters',-8.36,77.81,-Math.PI/2,-.33,'E'],
 ['REG156','Evaporators · Feed regulator',4.15,155.85,2.42,.72,'ER'],
 ['RANGE158','F Deck · Third-class range',6.87,110.86,2.10,-.39,'m'],
 ['BAY159','F Deck · Outboard accommodation',-5.55,189.53,-1.42,-.38,'l'],
 ['FILTER160','Feed filters · Port pair',-9.21,123.82,-.11,-.33,'ER'],
 ['LINEN167','F Deck · Drying room',-7.46,43.085,-2.10,-.29,'f'],
 ['DUAL168','Dual air pump · Beam drive',3.89,146.93,2.55,.75,'ER'],
 ['CENTRE169','E Deck · Centreline return',-1.38,210.1,2.32,-.14,'N'],
 ['COURT175','G Deck · Court side passage',-5.98,14.235,-Math.PI/2,-.13,'g'],
 ['HATCH176','G Deck · No. 2 hatch sleeping bay',4.145,1.75,Math.PI,-.22,'g'],
 ['PAIR177','Main feed pumps · Paired controls',10.66,121.665,1.571,-.28,'ER'],
 ['DRIVE217','Port wing · Hall bearings',-11.89,132.11,1.02,-.48,'ER'],
 ['HALL584','Port wing · Inner machinery walk',-8.99,130.35,-2.34,-.24,'ER'],
 ['STERN216','E Deck · Aft approach',-4.27,206.52,-.14,-.15,'N'],
 ['BASIN214','C Deck · C-9 washstand',8.07,20.72,3.57,-.24,'C'],
 ['HINGE210','B Deck · B-97 upper berth supports',9.93,134.94,2.10,-.11,'B'],
 ['RAIL211','C Deck · C-9 bed ends',8.07,20.72,3.57,-.51,'C'],
 ['PIPE212','G Deck · Open brine returns',-13.055,139.06,0,-.84,'i'],
 ['FILTER213','Engine room · Starboard filters',9.44,123.75,-.07,-.36,'ER'],
 ['STEP206','B Deck · Port alley step',-7.90,129.84,-2.84,-.08,'B'],
 ['ALLEY207','C Deck · C-9 from the forward crossing',7.915,20.23,3.14,-.26,'C'],
 ['COLD208','No. 5 hold · Insulated lining',-1.8,185.6,2.67,.14,'AftStore'],
 ['HALL209','Engine room · Hall duplex machinery',-11.91,131.37,2.31,-.23,'ER'],
 ['RETURN209','G Deck · Open brine tanks',-12.94,139.21,-.10,-.57,'i'],
 ['STRIP202','B Deck · Narrow compartment entrance',-3.96,117.5954,-Math.PI/2,-.16,'B'],
 ['TRIPLE203','C Deck · C-7 staggered berths',11.07,16.30,3.24,-.36,'C'],
 ['FRAME204','No. 3 hold · Forward frames',1.63,9.14,1.03,.18,'Cargo'],
 ['TANK205','Engine room · Control tank and pumps',-9.03,126.36,-2.48,-.26,'ER'],
 ['REVEAL198','B Deck · B-90 stepped reveal',-11.30,125.70,-.91,-.09,'B'],
 ['FORE199','C Deck · C-1 paired berths',1.54,17.48,.15,-.39,'C'],
 ['PAINT200','G Deck · Paint store entrance',-13.25,128.35,Math.PI,-.24,'i'],
 ['WING201','Engine room · Port feed pumps',-10.30,123.60,-.97,-.17,'ER'],
 ['BAY194','B Deck · B-58 windows',-11.30,81.10,-Math.PI/2,-.11,'B'],
 ['DESK195','C Deck · C-111 dressing table',1.53,90.18,0,-.32,'C'],
 ['BRINE196','G Deck · Brine room door',-10.89,138.24,-2.94,-.22,'i'],
 ['FORE600','G Deck · Across the brine tank ends',-13.10,135.92,2.90,-.56,'i'],
 ['BILGE197','Engine room · Bilge suction branch',4.06,143.00,2.33,.195,'ER'],
 ['BAY190','B Deck · B-22 side windows',-11.30,31.30,-Math.PI/2,-.09,'B'],
 ['PAIR191','C Deck · C-113 lower berths',1.49,95.28,0,-.47,'C'],
 ['STORE192','G Deck · Oil bay to engineers’ stores',-12.87,127.97,0,-.29,'i'],
 ['NECK193','Engine room · Auxiliary condenser inlet',8.36,132.54,1.26,.51,'ER'],
 ['WING595','Port wing · Auxiliary pump pair',-10.12,126.62,.50,-.28,'ER'],
 ['PUMPS590','Starboard wing · Aft auxiliary pumps',10.48,134.95,2.48,-.31,'ER'],
 ['LIFT186','B Deck · Forward cabin deckhead',-1.60,45.90,-.32,-.074,'B'],
 ['CENTRE187','C Deck · Centreline heater pair',1.25,94.575,-1.57,-.90,'C'],
 ['BENCH188','G Deck · Workshop bench',12.13,130.57,2.80,-.77,'i'],
 ['TANK189','Turbine room · Feed tank by bulkhead L',4,141.99,Math.PI/2,-.28,'ER'],
 ['LIGHT182','B Deck · Forward cabin lights',-1.50,20.73,-.17,-.04,'B'],
 ['HEAT183','C Deck · Electric cabin heater',-11.78,54.52,-1.50,-.92,'C'],
 ['TIER184','E Deck · Forward of turbine store',5.99,142.50,-1.57,-.29,'E'],
 ['HOT185','Engine room · Hotwell pump trial',-11.30,127.74,-.91,-.37,'ER'],
 ['LINING178','E Deck · After cabin lining',-7.64,196.33,-2.73,-.22,'E'],
 ['GWASH458','G Deck · Port wash place',-3.945,-9.50,0,-.79,'g'],
 ['GWASH458S','G Deck · Starboard wash place',3.945,-9.50,0,-.79,'g'],
 ['FPORT508','F Deck · Port pantry approach',-6.91,107.80,Math.PI,-.29,'m'],
 ['EPORT512','E Deck · L bulkhead port',-8.54,139.145,Math.PI,-.28,'E'],
 ['ESTBD512','E Deck · L bulkhead starboard',8.31,139.145,Math.PI,-.28,'E'],
 ['ESTERN513','E Deck · Aft starboard cabin light',5.15,197.65,Math.PI/2,-.005433023,'N'],
 ['EPORT509','E Deck · Port cabin light',-7.46,23.55,-Math.PI/2,.008991257,'E'],
 ['BOARD514','B Deck · Forward boarding pair',-9.26,56.67,Math.PI/2,-.18,'B'],
 ['BOARD510','B Deck · Port boarding pair',-9.26,61.86,Math.PI/2,-.18,'B'],
 ['FM504','F Deck · Bulkhead M door',-3.6957,159.21,0,-.15,'l'],
 ['FTURN504','F Deck · Transverse passage by M',-3.6957,157.39,Math.PI/2,-.12,'l'],
 ['FLINEN505','F Deck · Linen room light',-12.27,51.9,-Math.PI/2,.054017724,'f'],
 ['LOCKER506','Boat Deck · Chart locker',-2.42,28.85,Math.PI-.30,-.44,'T'],
 ['NPORT500','F Deck · Bulkhead N door',-3.7338,176.61,Math.PI,-.15,'l'],
 ['NBACK500','F Deck · Return through bulkhead N',-3.7338,178.63,0,-.15,'l'],
 ['EPORT501','E Deck · Starboard cabin light',10.87,171.45,1.6086,.00730,'E'],
 ['GRILLE502','C Deck · C-80 entrance',-7.83,107.40,-Math.PI/2,-.45,'C'],
 ['FD496','F Deck · Port forward compartment',-5.65,22.6336,-Math.PI/2,-.2,'f'],
 ['FNECK496','F Deck · Forward cross passage',7.12,23.548,0,-.2,'f'],
 ['FPORT497','F Deck · Forward outer room light',-9.12,25.15,-1.629965543,-.067369067,'f'],
 ['PRESS498','C-45 · Cupboard doors',3.95,28.012,-Math.PI/2,-.47,'C'],
 ['DOOR498','C Deck · C-45 entrance',5.65,26.90,-Math.PI/2,-.3,'C'],
 ['FINNER492','F Deck · Inboard third-class cabin',-4.03,28.12,Math.PI,-.24,'f'],
 ['FALLEY492','F Deck · Inboard passage',-5.35,28.12,Math.PI/2,-.1,'f'],
 ['PRESS494','C Deck · Starboard wardrobe 57',9.36,72.71,Math.PI,-.45,'C'],
 ['PILOT','Boat Deck · Pilot doorway',1.89,27.51,Math.PI,-.35,'T'],
 ['SOFFIT','Boat Deck · Forward Grand ceiling',-4,49,Math.PI,.19,'T'],
 ['FASCIA','A Deck · Open promenade beam ends',11.94,99.5,1.12,.47,'A'],
 ['CPORT488','F Deck · Bulkhead C door',-3.7846,5.88,Math.PI,-.18,'f'],
 ['FSPUR489','F Deck · Port branch light',-7.12,28.1,-1.5673162643,-.0287022495,'f'],
 ['DGRIP490','D Deck · D-42 door clearance',-6.125,29.285,Math.PI/2,-.6,'d'],
 ['GCAB484','G Deck · Cabin beside the stair',6.95,-.425,0,-.14,'g'],
 ['EPORT485','E Deck · Port after cabin light',-7.02,181.60,-Math.PI/2,.001974,'E'],
 ['LINEN486','C Deck · Starboard linen press',7.63,96.55,-Math.PI/2,-.25,'C'],
 ['GHATCH480','G Deck · No. 2 hatch branch',5.56,3.335,Math.PI/2,-.12,'g'],
 ['GSPUR481','G Deck · Port spur light',-5.56,3.55,-1.5833,-.05951,'g'],
 ['BUNK482','G Deck · Aft transverse berth',7.45,5,Math.PI,-.25,'g'],
 ['GCAB476','G Deck · Forward six cabins',-4.56,-5.53,-.94,-.06,'g'],
 ['GPORT477','G Deck · Port stern cabin light',-3.86,201,-Math.PI/2,-.03238,'i'],
 ['GCLEAR478','G Deck · Port court cabin door',-9.406,14.235,Math.PI,-.35,'g'],
 ['GCORE472','G Deck · Central cabin passage',3.91,-5.53,-Math.PI/2,0,'g'],
 ['GPOST473','G Deck · Sea post office light',7.35,15.70,1.46733,-.07689,'g'],
 ['GBED474','G Deck · Central cabin bunks',-3.07,-4.16,Math.PI,-.36,'g'],
 ['GCROSS468','G Deck · No. 2 hatch crossing',4.23,-.33,-Math.PI/2,0,'g'],
 ['GPORT469','G Deck · Port cabin light',-6.875,.25,-Math.PI/2,-.10395,'g'],
 ['GBUNK470','G Deck · Starboard bunk clearance',7.10,1.46,0,-.25,'g'],
 ['FCROSS464','F Deck · No. 2 hatch crossing',4.23,-.30,-Math.PI/2,0,'f'],
 ['FPORT465','F Deck · Port cabin light',-6.20,.25,-Math.PI/2,-.05394,'f'],
 ['FSTAND466','F Deck · Port washstand',-6.93,8.32,0,-.36,'f'],
 ['FCABIN466','F Deck · Starboard washstand',8.54,8.04,1.55,-.2,'f'],
 ['ESEAMEN460','E Deck · Seamen’s entrance',-2.93,-5.19,Math.PI,-.10,'E'],
 ['ESEALIGHT461','E Deck · Seamen’s side light',-5.90,.25,-Math.PI/2,.01982,'E'],
 ['WCPORT462','E Deck · Port WC bank',-6.69,6.88,0,-.62,'E'],
 ['WCSTBD462','E Deck · Starboard WC bank',5.43,3.77,Math.PI,-.62,'E'],
 ['GWATCH456','G Deck · Leading firemen’s entrance',-2.93,-10.78,0,-.07,'g'],
 ['GWATCH457','G Deck · Greasers’ side light',2.36,-20.70,Math.PI/2,-.058,'g'],
 ['FWATCH452','F Deck · Firemen’s entrance',-2.93,-10.78,0,-.07,'f'],
 ['FBEDS452','F Deck · Third watch berths',1.285,-17.24,0,-.16,'f'],
 ['FWATCH453','F Deck · Third watch side light',1.30,-18.65,Math.PI/2,-.0212,'f'],
 ['FWC454','F Deck · Port firemen’s WC',-4.23,-9.64,1.285,-.58,'f'],
 ['FWC454S','F Deck · Starboard firemen’s WC',4.23,-9.64,-1.285,-.58,'f'],
 ['EWATCH448','E Deck · Trimmers’ approach',-2.93,-11.29,0,-.15,'E'],
 ['EWATCH449','E Deck · Forward watch lights',0,-23.45,Math.PI/2,.0422,'E'],
 ['EWASH450','E Deck · Port wash place',-5.205,-10.09,0,-.39,'E'],
 ['EWASH450S','E Deck · Starboard wash place',5.205,-10.09,0,-.39,'E'],
 ['GREASE451','G Deck · Greasers’ berths',2.365,-18.80,.08,-.30,'g'],
 ['WATCH179','G Deck · Forward crew berths',-2.05,-18.80,-.08,-.30,'g'],
 ['CASING180','E Deck · Turbine casing berths',5.99,145.46,-1.57,-.29,'E'],
 ['STERN181','E Deck · Port tier under the counter',-7.18,201.58,0,-.46,'E'],
 ['POST174','G Deck · Registered letters',8.88,14.90,-.14,-.19,'g'],
 ['STEWARD170','F Deck · Stewards’ sleeping quarters',-8.04,63.96,-2.13,-.17,'f'],
 ['SEAMEN171','E Deck · Forward seamen',-6.07,2.245,-2.15,-.30,'E'],
 ['QUIGGIN172','Distilling plant · Heating grid doors',4.0,155.88,2.01,.58,'ER'],
 ['LOCKER173','E Deck · After locker passage',-4.25,206.40,-2.6,-.06,'N'],
 ['OIL166','G Deck · Engine oil tanks',-13.03,128.23,2.70,-.34,'i'],
 ['POST162','G Deck · Letter sorting case',8.43,19.65,.06,-.24,'g'],
 ['WASH163','E Deck · Forward washroom',5.82,2.245,1.40,-.39,'E'],
 ['HEATER164','Direct-contact heater · Valve chest',.79,125.55,-.18,.92,'ER'],
 ['BRINE165','Orlop · Refrigerated cargo',-1.6,191.45,2.56,-.13,'AftStore'],
 ['SEAL161','Shaft tunnel · Port side of N',-1.4,179.2,.68,-.30,'ER'],
 ['LINE609','Port shaft tunnel · Centre line and coupling',-.94,193.5,.70,-.30,'ER'],
 ['STORES157','G Deck · Facing store doors',-3.95,171.80,2.88,-.16,'i'],
 ['FRUIT153','G Deck · Fruit store entrance',-3.95,172.30,-2.48,-.20,'i'],
 ['AIR148','Auxiliary air pump · Twin barrels',8.54,132.23,2.02,-.44,'ER'],
 ['STAFF149','E Deck · Kitchen staff entrance',-6.40,39.85,-.48,-.31,'E'],
 ['DOOR145','E Deck · Starboard passenger door',8.31,134.49,.54,-.29,'E'],
 ['BERTH138','E Deck · Second-class trial bay',9.15,150.52,Math.PI/2,-.18,'E'],
 ['PAIR139','F Deck · Two-berth forward trial',-5.64,2.17,-2.02,-.40,'f'],
 ['FWD139','F Deck · Forward third-class berths',-7.88,18.66,-Math.PI/2,-.25,'f'],
 ['FEEDER140','Electrical gallery · Feeder protection',-.56,160.13,.24,-.39,'EP'],
 ['CROSS141','E Deck · After stair approach',-3.70,181.42,Math.PI/2,-.12,'E'],
 ['PERM134','F Deck · Forward permanent room',-6.53,24.85,-1.39,-.43,'f'],
 ['AFT135','E Deck · After third-class room',-9.08,166.575,-Math.PI/2,-.28,'E'],
 ['METERS136','Electrical gallery · Main instruments',.42,159.36,-2.87,-.025,'EP'],
 ['STAIR137','F Deck · Second-class branch',1.85,163.32,1.23,-.17,'l'],
 ['BERTH130','F Deck · Second-class berths',-5.5783,166.03,0,-.30,'l'],
 ['COURT131','G Deck · Beside the court',-5.44,19.595,-Math.PI/2,-.25,'g'],
 ['FIELD132','Generating room · Ten-pole dynamo',1.50,168.16,.78,-.10,'ER'],
 ['BYPASS133','E Deck · Port engine bypass',-8.54,139.4,Math.PI,-.15,'E'],
 ['BUNK129','F Deck · After third-class cabin',4.16,195.26,Math.PI/2,-.26,'h'],
 ['BATH125','C-114 · Bath compartment',-2.57,87.30,.99,-.93,'C'],
 ['WELL105','Forward well · Port crew entrance',-6.46,5,.055,-.095,'W'],
 ['SUITE102','C-76 · Wall panels and coffered ceiling',-9.5,100.125,-1.35,.035,'C'],
 ['BERTH103','C-41 · Berth fittings',-.86,20.38,-2.22,-.31,'C'],
 ['CABIN98','C-76 · Twin beds and dressing table',-9.5,100.125,-1.35,-.28,'C'],
 ['CHAIN99','Forecastle · Cable compressors',0,-26,.54,-.44,'W'],
 ['BRAKE99','Forecastle · Remote brakes',0,-19.5,2.73,-.39,'W'],
 ['FEED100','Engine room · Feed pump controls',10.34,124.33,2.1,-.26,'ER'],
 ['CHEST100','Turbine room · Condenser flanges',4.05,149.97,Math.PI/2,.91,'ER'],
 ['WALL101','B Deck · Forward Grand boarding wall',-3.97,59.1,-Math.PI/2,-.09,'B'],
 ['CABIN94','C-90 · Berth and washstand',-10.95,127.7,-1.5,-.34,'C'],
 ['STEER95','C Deck · Steering engine slides',2.45,215.78,Math.PI,-.36,'C'],
 ['RIMS95','C Deck · Steering gear rims',4.8,218.60,-1.19,-.36,'C'],
 ['GAUGE96','Boiler room 5 · Gauges and signals',0,42.58,Math.PI,.27,'ER'],
 ['CABIN90','C-41 · Wardrobe approach',-.88,19.95,3.04,-.46,'C'],
 ['BITTS91','C Deck · Forepeak bitts',0,-30.45,.56,-.54,'L'],
 ['LANE426','E Deck · port passage toward the after cabins',-5.78,148.1,Math.PI,-.12,'E'],
 ['FIRE92','Boiler room 5 · Furnace fronts',0,42.15,Math.PI,-.09,'ER'],
 ['CABIN86','C-34 · Lower berth aisle',-7.915,49.46,-.78,-.35,'C'],
 ['DRIVE87','C Deck · Windlass controls',0,-22.8,1.27,-.05,'L'],
 ['FAN88','F Deck · Fan bearings',6.60,77.55,0,-.36,'m'],
 ['CABIN82','C-12 · Washstand and wardrobe',-10,22,-1.8,-.35,'C'],
 ['WIND83','C Deck · Windlass drive',0,-22.4,1.05,-.4,'L'],
 ['CONTROL84','F Deck · Fan controller',3.635,77.66,0,-.36,'m'],
 ['LOOK85','A Deck · Forward lookout walk',-11.425,21.1,1.57,-.14,'A'],
 ['DRIVE79','C Deck · Capstan drive',5.32,217.1,1.3,-.50,'C'],
 ['STEAM80','Engine room · Steam stops',.45,122.95,0,.76,'ER'],
 ['FAN80','F Deck · No. 3 fan connections',4.23,77.66,0,-.32,'m'],
 ['RECEIVER75','C Deck · Steering receivers',2.45,215.78,Math.PI,.02,'C'],
 ['VENT76','Boiler room 4 · Ventilation outlet',3.48,60.68,.72,-.15,'ER'],
 ['FIRE76','Boiler room 4 · Firing floor',4.83,59.8124,Math.PI,.24,'ER'],
 ['PUMP573','Orlop · Brine pumps',-9.61,131.48,-Math.PI/2,-.43,'EP'],
 ['CROSS598','Orlop · Below the brine lines',-12.98,134.27,Math.PI/2,.24,'EP'],
 ['EVAP573','Orlop · Evaporator inspection',-9.65,134.27,-2.62,-.34,'EP'],
 ['CONTROLS72','Engine gallery · Starting controls',-.9,130.48,-1.95,-.24,'EP'],
 ['BASIN67','B-1 · Washstand',1.27,21.04,1.77,-.32,'B'],
 ['ICE68','G Deck · Ice machinery',-5.96,160.67,-Math.PI/2,-.38,'i'],
 ['CABIN63','F Deck · Second-class cabin',8.965,143.14,0,-.18,'l'],
 ['SWITCH64','Electrical switchboard gallery',2.91,160.10,-1.12,-.17,'EP'],
 ['FRUIT64','G Deck · Refrigerated stores',-6.6,173.73,-1.57,-.25,'i'],
 ['REEL62','C Deck · Centre hawser reel',.85,-23.02,-.33,-.25,'L']
]){views.push([name,x,-s,yaw,pitch,k]);shortcuts.push(id)}
views.push(['D Deck · Forward port alley',-6.125,-48.82,0,-.14,'d'],
           ['D Deck · Cross passage to racquets',-6.125,-26.38,Math.PI/2,-.14,'d'])
shortcuts.push('DPORT299','DCROSS299')
views.push(['D Deck · First-class baths',-.44,-26.38,0,-.11,'d'])
shortcuts.push('DBATH316')
views.push(['D Deck · D-46 entrance',-6.125,-35.671,Math.PI/2,-.13,'d'])
shortcuts.push('DROOM326')
for(const [key,entry,s,eye] of nav.forward320){
 views.push(['D Deck · First-class side passage '+key,eye,-s,Math.sign(entry)*Math.PI/2,.03,'d'])
 shortcuts.push('LANE320'+key)
}
for(const [name,key,a,b,l,r,t,x] of nav.tandem331){
 views.push(['D Deck · '+name+' · First-class cabin',x,-(t+(t<a?1.10:-1.10)),x<(l+r)/2?Math.PI/2:-Math.PI/2,-.20,'d'])
 shortcuts.push(name.replace('-',''))
}
for(const [name,,,,l,r,t,x] of nav.rooms361){
 views.push(['D Deck · '+name+' · First-class cabin',x,-(t-.91),Math.atan2((l+r)/2-x,1.4),-.33,'d'])
 shortcuts.push(name.replace('-','0'))
}
for(const k of [-1,1]){
 views.push(['D Deck · covered promenade · '+(k<0?'port':'starboard')+' aft light',k*10.18,-nav.shelter362[3],k*Math.PI/2,-.16,'U'])
 shortcuts.push(k<0?'PORT362':'STBD362')
}
const crosswayCabins=[...nav.rooms357,...nav.rooms360,...nav.rooms361]
for(const [name,,,,l,r,t,x] of nav.rooms360){
 // Look aft down the aisle so the berths frame the room on arrival.
 views.push(['D Deck · '+name+' · First-class cabin',x,-(t+.98),Math.atan2((l+r)/2-x,-1.9),-.32,'d'])
 shortcuts.push(name.replace('-',''))
}
views.push(['E Deck · Linen stair to F',-5.36,-38.3,Math.PI,-.52,'E'],
           ['E Deck · Galley staff stair to F',-5.58,-73.55,0,-.52,'E'])
shortcuts.push('LINEN300','COOKS300')
views.push(['B Deck · Stewards’ return lockers',.12,-(nav.lockers328[0][1]-.57),Math.PI,-.37,'B'])
shortcuts.push('LOCKERS328')
for(const [name,,s,,,x] of nav.side330){
 views.push(['B Deck · '+name,x,-(s+.65),0,-.41,'B'])
 shortcuts.push(x<0?'PORT330':'STBD330')
}
views.push(['D Deck · After second-class alleys',0,-178.85,Math.PI/2,-.12,'j'],
           ['D Deck · Between hatches 5 and 6',-3.65,-193.43,Math.PI/2,-.12,'j'])
shortcuts.push('AFTER306','CROSS306')
const secondCabins=[...nav.rooms364,...nav.rooms365,...nav.rooms367,...nav.rooms368]
for(const [code,label,x,s,yaw] of [...nav.starts364,...nav.starts365,...nav.starts367,...nav.starts368]){
 // Look along the opening towards the side light, or down into the tub.
 const outboard=/^SC364[PS][37]$|^[PS](2C|3C|3F)365$/.test(code)
 const bath=label.includes('bath')
 const hand=Math.sign(x)
 const inner=code.endsWith('368')
 // In port 2C the second tier now lies between the aisle and the side light.
 const entrance=code==='P3F365'||code==='S3F365'
 const facing=entrance?-hand*.12:code==='P2C365'?Math.PI-.075:inner?yaw-.82*Math.cos(yaw):outboard?hand*(Math.PI/2+(Math.cos(yaw)>0?-.12:.12)):
   bath?-hand*2.18:yaw
 const pitch=entrance?-.43:code==='P2C365'?-.39:/^SC367[PS]2$/.test(code)?-.09:bath?-.73:outboard?-.19:-.4
 views.push(['D Deck · '+label,x,-s,facing,pitch,'j'])
 shortcuts.push(code)
}
views.push(['D Deck · Port bath passage',-3.74,-46.24,-1.41,-.28,'d'],
           ['D Deck · Ladies’ lavatory',0,-47.41,1.19,-.32,'d'],
           ['D Deck · No. 2 hatch and framing',-4.55,-.38,2.38,-.40,'U'],
           ['D Deck · Third-class ladder guards',8.5,-9.45,-2.5,-.29,'U'])
shortcuts.push('DBATH363','LADIES363','HATCH366','RAILS366')
for(const [code,label,x,s,yaw,pitch] of [...nav.starts369,...nav.starts370,...nav.starts374,...nav.starts378]){
 views.push(['D Deck · '+label,x,-s,yaw,pitch??-.18,code==='RETURN369'?'d':'V'])
 shortcuts.push(code)
}
for(const [key,,s,x] of nav.branches308){
 const hand=Math.sign(x)
 views.push(['D Deck · Second-class side passage '+key.slice(1)+(hand<0?' · port':' · starboard'),x-hand*.79,-s,hand*Math.PI/2,.04,'j'])
 shortcuts.push('SIDE308'+key)
}
for(const {key,view} of covers318){
 views.push(view)
 shortcuts.push('COVER'+key)
}
// Study 321. Keep the old camera looking forward from No. 5.
// The orlop door is documented, its transverse station is a trial.
views.push(['No. 5 · Bulkhead N · refrigerator door study',-1.2192,-179.90,0,-.29,'AftStore'])
shortcuts.push('COLD321')
views.push(['Orlop · Low door to No. 5',-1.2192,-176.605,Math.PI,-.22,'AftStore'])
shortcuts.push('NSTORE520')
for(const [j,key,side] of [[-1,'PORT521','port'],[1,'COAL521','starboard']]){
 views.push(['No. 3 reserve coal · '+side,j*1.74,-23.548,0,-.27,'Pipe'])
 shortcuts.push(key)
}
views.push(['No. 6 · Cargo end before the peak tank',-.72,-207.8,Math.PI,-.16,'AftStore'])
shortcuts.push('CARGO338')
for(const [i,[,s,x,,label]] of nav.pantry325.entries()){
 views.push(['A Deck · '+label,x+1.8,-s,-Math.PI/2,-.12,'A'])
 shortcuts.push(i?'CLOAK325':'PANTRY325')
}
// Append the Orlop jump without renumbering the existing store starts.
{
 const [,,,x,s,u]=nav.lifts52.find(([,k])=>k==='Peak')
 views.push(['Forepeak · inferred ladder to the Orlop store',u,-s,Math.sign(x-u)*Math.PI/2,-.73,'g'])
 shortcuts.push('FOREPEAKORLOP')
}
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const {stair_offset:o,stair_width:w,stair_run:r,stations}=p
const profile=[[-p.well_length,p.well_half_width],...stations]
function interp(rows,t){
 const j=clamp(rows.findIndex(([a])=>a>=t),1,rows.length-1)
 const [a,b]=rows[j-1],[c,d]=rows[j]
 return b+(d-b)*(t-a)/(c-a)
}
export function sheer(s){return interp(q.sheer,clamp(s,-38.1,q.widths.at(-1)[0]))}
const stairLane=x=>Math.abs(Math.abs(x)-o)<w/2
// A flared flight has a curved first riser. Invert the same parameterisation
// used to generate the steps, so the eye follows them even off centre.
export const grandCurve=(key,lo)=>q.grandCurves[key==='forward'&&lo==='e'?'lower':
 key==='forward'&&lo==='d'?'reception':key]
const fans=nav.stairs.map(([name,lo,,,,,width,axis])=>
 !axis&&name.startsWith('Grand ')?{...grandCurve(name.split(' ')[1],lo),r:width/2}:null)
function flight(i,x,s){
 const [,,,,u,v,,axis]=nav.stairs[i],fan=fans[i]
 if(!fan)return ((axis?x:s)-u)/(v-u)
 let t=(s-u)/(v-u)
 for(let k=0;k<4;k++){
   const f=x/(fan.r+fan.flare*(1-clamp(t,0,1))**1.55)
   const edge=u+fan.bow*Math.max(0,1-f*f)
   t=(s-edge)/(v-edge)
 }
 return t
}
function span(i,t){
 const fan=fans[i]
 return fan?fan.r+fan.flare*(1-clamp(t,0,1))**1.55:nav.stairs[i][6]/2
}
function inWell(x,s,row){
 const arc=row[5]
 if(!arc)return inside(x,s,row,-.00001)
 // The visitor has a circular footprint. Padding only aft misses
 // the steep edges of the gallery, even directly through the handrail.
 const X=Math.abs(x),w=row[4],end=row[2],radius=pad+.054,cap=pad+q.newelRadius
 if(s<=row[1]||X>=w+cap||s>=end+cap)return false
 const m=row[1]+q.grand[row[1]<100?'forward':'after'][3]
 if(Math.hypot(X-w,s-m)<cap)return true
 if(arc[0][0]&&Math.hypot(X-arc[0][0],s-end)<cap)return true
 const start=arc.at(-1)[1]
 if(s<=start)return X<w||(s>=m&&X<w+radius)
 if(X>=w+radius||s>=end+radius)return false
 if(X<arc[0][0])return s<end
 for(let i=1;i<arc.length;i++){
   const [u,v]=arc[i-1],[U,V]=arc[i]
   if(X>U+radius)continue
   if(X<u-radius)break
   const dx=U-u,ds=V-v
   if(X>=u&&X<=U&&s<v+ds*(X-u)/dx)return true
   const t=clamp(((X-u)*dx+(s-v)*ds)/(dx*dx+ds*ds),0,1)
   if((X-u-t*dx)**2+(s-v-t*ds)**2<radius**2)return true
 }
 return false
}
// Study 340. Only a fitted plank on the connected side of the shaft.
const [footStart,footEnd,footWidth,footTip,footRise]=nav.approach340
const footFraction=s=>clamp((s-footStart)/(footEnd-footStart),0,1)
const footEdge=s=>footWidth+(footTip-footWidth)*footFraction(s)-pad-.020
export function floor(x,y,level='W'){
 const s=-y,base=sheer(s)-q.camber*(2*x/q.beam)**2
 if(typeof level==='number'){
   const [,lo,hi,,u,end,,cross]=nav.stairs[level]
   const fraction=clamp(flight(level,x,s),0,1)
   // The lower landing is fixed. Apply sheer and camber only at the G end.
   if(lo==='Baggage')return q.levels[lo]+fraction*(floor(end,-nav.stairs[level][3],hi)-q.levels[lo])
   if((lo==='AftStore'&&hi==='i')||(lo==='Mail'&&hi==='g'))return q.levels[lo]+fraction*(floor(nav.stairs[level][3],-end,hi)-q.levels[lo])
   const name=nav.stairs[level][0]
   if(name==='Hospital'){
     const [a,b]=q.diningTaper
     const foot=q.levels.d+(q.levels.j-q.levels.d)*clamp((u-a)/(b-a),0,1)
     return base+foot+fraction*(q.levels.C-foot)
   }
   const staff=lo==='f'&&hi==='E'&&u>=q.forwardGrade[1]
   const top=staff||name.startsWith('Engineers ')?interp(q.passage.profile,cross?nav.stairs[level][3]:end)
     :name==='Racquets D'?interp(q.passage.profile,end)+9*.3048
     :q.levels[name==='Provisions upper'?'k':hi]
   const h=(1-fraction)*q.levels[staff?'m':lo]+fraction*top
   return lo==='ER'?h:base+h
 }
 if(level==='ER'&&s>footStart)return q.levels.ER+footRise*footFraction(s)
 if(level==='ForeLower'||level==='Tween'){
   const [,rim,axis]=q.cargo563,[,,,,,,u,v,,r]=q.cargo37[0]
   // Ease the eye up over the final footfall before the square coaming.
   // At the edge the viewer is already at board height in either direction.
   const lift=rim*clamp(1+Math.min(s-u,v-s,r-Math.abs(x))/.21,0,1)
   return q.levels[level]+sheer(s)-q.camber*(2*axis/q.beam)**2+lift
 }
 if(level==='ER'||level==='EP'||['Motor','Specie','Baggage','Mail','Pipe','AftStore','Cargo','Bunker'].includes(level))return q.levels[level]
 if(level==='A'&&x< -3.3&&x> -8.65&&s>=q.publicA.forward[2]&&s<q.publicA.forward[3])
   return base+q.levels.A+q.publicA.alcoveStep*clamp((q.publicA.forward[3]-s)/.42,0,1)
 if(level==='U'&&s>nav.shelter362[0]&&s<=nav.shelter362[1])
   return base+interp(q.passage.profile,s)+9*.3048
 if(level==='d'){
   if(s<48)return base+interp(q.passage.profile,Math.max(s,q.passage.profile[0][0]))+9*.3048
   const [a,b]=q.diningTaper
   return base+q.levels.d+(q.levels.j-q.levels.d)*clamp((s-a)/(b-a),0,1)
 }
 if(level==='f'&&s>q.forwardGrade[0]){
   const [a,b]=q.forwardGrade
   return base+q.levels.f+(q.levels.m-q.levels.f)*Math.min(1,(s-a)/(b-a))
 }
 if(level==='E'&&s>=q.passage.profile[0][0])return base+interp(q.passage.profile,Math.min(s,q.passage.end))
 if(level!=='W')return base+q.levels[level]
 const t=stairLane(x)?clamp(s/r,0,1):Number(s>0||s===0&&foreDoor(x))
 return base+q.levels.W*t
}
const names={f:'F Deck · forward',g:'G Deck · forward',h:'F Deck · aft',i:'G Deck · aft',
 j:'Second class · D Deck',k:'Second class · E Deck',l:'Second class · F Deck',n:'Second class · G Deck',
 o:'C–D landing',p:'D–E landing',q:'E–F landing',r:'F–G landing',E:'E Deck · forward landing',N:'E Deck · after landing',L:'Third class · under forecastle',U:'D Deck · forward landing',V:'D Deck · after landing',M:'Library stair · turn',F:'Officers’ roof',I:'Aft entrance · turn',R:'Lounge roof',S:'Smoking room roof',Q:'Compass platform',D:'Docking bridge',A:'A Deck promenade',B:'B Deck',T:'Boat Deck',C:'Aft well',P:'Poop deck',
 H:'Second class · turn',J:'Second class · no A exit',K:'Second class · turn'}
const branchEnds=Object.entries({...nav.branchReturns,...nav.bathSteps423})
branchEnds.push(['first-class cabin alley',nav.postalEntry396],
                ['Starboard maids and valets station',nav.staffReturn396])
// EP is a height shared by separate platforms. Match plan/access.py.
const wing573=(x,s)=>x< -8.94&&x> -13.42&&s>130.13&&s<140.61
export const platformDeck=(x,s)=>s>158||wing573(x,s)?'Orlop':'Hold'
export function zone(x,y,level='W'){
 if(level==='U'&&Math.abs(x)<4.85){
   if(Math.abs(-y-q.hatchStations[1])<=16.5*.1524)return 'D Deck · No. 2 hatch and framing'
   if(Math.abs(-y-q.hatchStations[2])<=12*.1524)return 'D Deck · No. 3 bunker hatch'
 }
 if(level==='Specie')return 'Orlop · Specie room'
 if(level==='Tween')return 'Orlop · No. 1 cargo'
 if(level==='Motor')return 'Orlop · No. 2 cargo or motor cars'
 if(level==='Peak')return 'Orlop · Forepeak store above the tank'
 if(level==='Baggage'&&-y<q.cargo37[2][6])return 'Orlop · Forward baggage beside the specie room'
 if(level==='Baggage')return 'Orlop · Baggage hold · partial fit'
 if(level==='g'&&x< -6.68&&x> -7.45&&-y>9.16&&-y<10.12)return 'G Deck · Baggage hold landing'
 if(level==='Mail'&&-y<13.42)return 'Orlop · Mail room beside No. 3 hatch'
 if(level==='Mail'&&x>5.34&&-y>=15.6)return 'Orlop · Mail hold · Registered sacks'
 if(level==='Mail'&&x<4.02)return 'Orlop · Mail bags and parcels · shared space'
 if(level==='Mail')return 'Orlop · Mail hold · partial fit'
 if(level==='g'&&x>4.38&&x<5.34&&-y>=18.34&&-y<=19.40)return 'G Deck · Mail hold landing'
 const s=-y,ax=Math.abs(x)
 if(level==='W'&&ax>=3.30&&ax<=3.80){
   if(Math.abs(s-q.hatchStations[1])<2.51)return 'C Deck · No. 2 hatch ventilation grating'
   if(Math.abs(s-q.hatchStations[2])<1.82)return 'C Deck · Bunker hatch grating'
 }
 if(level==='A'&&s>22.1&&s<55.92&&ax<9.53){
   const room=houseRoom(x,s)??nav.house289.service.find(([,a,b,l,r])=>s>a&&s<b&&x>l&&x<r)
   if(room)return 'A Deck · '+room[0].replace(/^A Deck strip/,'Narrow compartment')+' · provisional layout'
   if(s<49.86||ax>4.45)return 'A Deck · forward cabin passage'
 }
 if((level==='h'||level==='i')&&s>195.912&&s<198.96&&ax>2.80&&ax<3.50)return (level==='h'?'F':'G')+' Deck · No. 6 hatch passage'
 if(s>195.912&&s<198.96&&((level==='E'&&x< -2.90&&x> -4.16)||(level==='N'&&x>2.90&&x<4.82)))return 'E Deck · No. 6 hatch passage'
 if(level==='i'&&nav.paint200){
   const {box:[a,b,l,r],label}=nav.paint200
   if(s>a&&s<b&&x>l&&x<r)return label+' · comparative enclosure, fittings inferred'
 }
 if(level==='i'&&nav.brine196){
   const {box:[a,b,l,r],corner:[tip,c],label}=nav.brine196
   const side=s<c?tip+(r-tip)*(s-a)/(c-a):r
   if(s>a&&s<b&&x>l&&x<side)return label+' · comparative enclosure, tank count and placement estimated'
 }
 if(level==='T'&&s>105.90&&s<113.48){
   if(s<109.75&&x> -5.55&&x< -3.15)return 'Boat Deck · Deck chair store'
   if(s>110.85&&x>3.15&&x<5.1)return 'Boat Deck · Officers’ pantry'
   if(s<111.25&&x>3.15&&x<(s>109.83?6.9:5.55))return 'Boat Deck · Officers’ mess'
 }
 const bay=roomsAt(level).find(([k,a,b,l,r])=>level===k&&a<s&&s<b&&l<x&&x<r)
 if(bay&&['G Deck · Sea post office','G Deck · Registered letters','G Deck · Mail sorting room'].includes(bay[5]))return bay[5]
 if(bay?.[5]==='E Deck · Fan store')return bay[5]+' · Plate IV · dimensions fitted'
 if(level==='E'&&s>149.4278&&s<151.25&&x> -4.4846&&x<= -2.8)return 'E Deck · Fan store recess · fitted'
 if(bay)return bay[5]+' · inferred'
 if(level==='g'&&s>=-6.08&&s<=-4.98&&x>=-6.48&&x<=4.78)return 'G Deck · Central cabin passage · inferred'
 if(level==='g'&&s>=-.78&&s<=.115&&ax<=5.99)return 'G Deck · No. 2 hatch crossing · inferred'
 if(level==='g'&&((s>=-.78&&s<-.07&&x>5.99&&x<7.49)||(s>.115&&s<3.82&&ax>5.12&&ax<5.99)||(s>2.85&&s<3.82&&ax>=5.99&&ax<8.6)))return 'G Deck · No. 2 hatch branch · inferred'
 if(level==='f'&&ax>=6.07&&ax<=(s<27.66?11.47:12.36)&&[23.548,28.12,32.692,38.1784].some(c=>Math.abs(s-c)<=.4572))return 'F Deck · Third-class side passage · inferred'
 if(level==='m'&&s>=107.7&&s<110.42&&Math.abs(ax-6.91)<.56)return 'F Deck · Bulkhead J door · position estimated'
 if(level==='l'&&Math.abs(s-158.43)<.85&&Math.abs(x+3.6957)<.56)return 'F Deck · Bulkhead M door · position estimated'
 if(level==='l'&&Math.abs(s-157.39)<.87&&ax<6)return 'F Deck · Transverse passage by M · estimated'
 if(level==='l'&&Math.abs(s-177.6244)<1.28&&Math.abs(x+3.7338)<.53)return 'F Deck · Bulkhead N door · position estimated'
 if(level==='f'&&s>5.5&&s<7.41&&x> -4.95&&x< -3.1)return 'F Deck · Bulkhead C door · inferred'
 if(level==='f'&&s>=-.73&&s<=.115&&x>=-5.05&&x<=4.95)return 'F Deck · No. 2 hatch crossing · inferred'
 if(level==='E'&&s>=-.78&&s<5.27&&x>=-8.68&&x<(s<.115?0:-3.42))return 'E Deck · Seamen’s quarters · inferred'
 if(level==='E'&&s>=-5.58&&s< -4.20&&x>=-3.80&&x<3.29)return 'E Deck · Seamen’s approach · inferred'
 if(level==='g'&&s>=-22.6292&&s< -16.27&&ax<=3.39){
   const port=x<(s< -16.94?-.60:-2.15)
   return 'G Deck · '+(port?'Leading firemen':'Greasers')+' · inferred'
 }
 if(level==='g'&&s>=-11.73&&s< -10.49&&ax<4.67)return 'G Deck · Spiral landing · inferred'
 if(level==='f'&&s>=-22.6292&&s< -9.12){
   if(s< -16.27&&ax<3.88)return 'F Deck · Firemen’s third watch · inferred'
   if(s>=-10.49&&ax>2.2&&ax<3.42)return 'F Deck · '+(x<0?'Port':'Starboard')+' firemen’s WC · inferred'
   if(s>=-11.73&&s< -10.49&&ax<3.42)return 'F Deck · Spiral landing · inferred'
 }
 if(level==='E'&&s>=-21.65&&s< -9.12&&ax<=4.11){
   if(s< -16.45&&ax>.67||s>=-16.45&&s< -14.35&&ax>3.28)return 'E Deck · Trimmers’ watch · inferred'
   if(s< -15.73)return 'E Deck · Forward trimmers’ passage · inferred'
   if(s< -11.73&&ax>2.25)return 'E Deck · '+(x<0?'Port':'Starboard')+' hatch passage · inferred'
   if(s>=-11.73)return 'E Deck · Firemen’s spiral landing · inferred'
 }
 if(level==='n'&&ax>=2.9&&s>=177.78&&s<=193.91)return 'G Deck · Third-class cabin passage · layout inferred'
 if(level==='AftStore'&&s>=177.49&&s<178.21)return 'Orlop · N bulkhead'
 if(level==='AftStore'&&s<q.cargo37[3][3]){
   if(ax<4)return 'Orlop · Provision passage'
   if(x<0)return 'Orlop · Port provisions'
   return s>174.52?'Orlop · Starboard provision vestibule':'Orlop · Refrigerated store'
 }
 if(level==='ForeLower'&&s>q.cargo37[0][3])return 'No. 1 · Lower Orlop · '+(x<0?'port':'starboard')+' of crew stairs'
 if(['Cargo','ForeLower','AftStore'].includes(level))return 'Cargo inspection · No. '+q.cargo37.find(([n,k,a,b])=>k===level&&s>=a&&s<=b)?.[0]
 if(level==='A'&&x< -6.54&&x> -8.6&&s>63.69&&s<65.8)return 'A Deck · Port Grand vestibule'
 if(level==='E'&&s>142.33&&s<146.84&&x< -1.46&&x> -2.9)return 'E Deck · Turbine inspection landing · fitted'
 if(level==='E'&&Math.abs(s-nav.escape51[2])<.4&&x< -1.45&&x> -3.1)return 'E Deck · Engine ladder'
 const peak=nav.lifts52.find(([,k,,u,t])=>level===k&&Math.abs(s-t)<2.4&&Math.abs(x)<2)
 if(peak)return peak[0]+' · inferred store'
 if(level==='Bunker'){
   const row=nav.ladders51.find(([,u,,t])=>Math.abs(x-u)<.55&&Math.abs(s-t)<1.15)
   return row?'Boiler room '+row[0]+' · '+(x<0?'port':'starboard')+' grating below G Deck':'Pool inspection flat below G Deck'
 }
 if(level==='Pipe'&&s>=21.82&&s<=22.49&&ax>1.25)return 'No. 3 · Reserve bunker doorway'
 if(level==='Pipe')return s>24.92?'No. 6 · Forward stokehold landing':s>22.1764?'Bunker passage · Double doors':'Tank top · Firemen’s passage'
 if(level==='U'&&s< -6.46){
   const side=x<0?'Port':'Starboard'
   if(s< -11.72)return 'D Deck · '+side+' watch quarters'
   if(ax>5.94)return 'D Deck · '+side+' crew washroom'
 }
 if(['U','E','f','g'].includes(level)&&s< -9)return ({U:'D',E:'E',f:'F',g:'G'})[level]+' Deck · Crew quarters'
 if(level==='E'&&Math.abs(s-14.32)<1.3716&&ax>7.83&&ax<11.42)return 'E Deck · Forward '+(x>0?'starboard':'port')+' gangway'
 if(level==='E'&&s>13.6&&s<15.19&&ax<3.81)return 'E Deck · Forward cross passage'
 if(level==='E'&&x< -9.8354&&s>=139&&s<140)return 'E Deck · Port engineers’ stair'
 if(level==='E'&&x>8.98&&Math.abs(s-140.08)<.61)return 'E Deck · Starboard engineers’ stair'
 if(level==='l'&&x< -8.4&&s>161.81&&s<163.07)return 'F Deck · Stores stair'
 if(level==='i'&&s<178)return s>158.5?'G Deck · Provisions alley':'G Deck · Engineering and stores'
 if(level==='l'&&Math.abs(s-q.shop49[2]-.63)<.64&&ax<10.51)
   return 'F Deck · '+(x<0?'Oil stores':'Workshop')+' descent (inferred)'
 if(level==='l'&&s<141)return 'F Deck · Engineering officers'
 if(level==='g'&&s>6.6&&s<11.5)return 'G Deck · Baggage'
 if(level==='g'&&s>11.5&&x<0)return 'G Deck · Port alley beside court'
 if(level==='f'&&s>38.6356)return s<56?'F Deck · Linen service':'F Deck · Stewards'
 if(level==='g'&&s>11)return 'G Deck · Mail passage'
 if(level==='f'&&x>5&&s>12.46&&s<18)return 'F Deck · Mail landing'
 if(level==='Racquet')return 'G Deck · '+(s<q.racquets[1]?'Squash court':'Court entrance')
 if(level==='CourtE')return 'E Deck · Racquets landing'
 if(level==='Gallery')return 'F Deck · Squash gallery'
 if(level==='d'&&s<nav.entrance337[0]){
   const room363=[...nav.rooms363,...nav.rooms369].find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(room363)return 'D Deck · '+room363[0]
   if(s>=25.88&&s<=26.88&&x>=nav.notch346[1]&&x<5.42)return 'D Deck · Racquets stair head'
   if(s>=25.88&&s<=26.88&&x> -5.51&&x<5.42)return 'D Deck · Forward cross passage'
   if(s>=23.83&&s<25.88&&x> -5.51&&x<3.02)
     return 'D Deck · Forward bath '+(1+[-3.04,-1.01,1.055].filter(u=>x>u).length)
   if(s>26.88&&s<30.41&&x> -3.04&&x<3.02)return 'D Deck · Forward gentlemen’s lavatory'
   const [,,portWall,partition,start,end]=nav.room353
   if(x>portWall&&x<partition&&s>=start&&s<=end)return 'D Deck · D-40 · First-class cabin'
   if(s<start&&s>=19.44)return 'D Deck · Forward crossway '+(x< -6.74?'P4':x>6.68?'S4':'between alleys')
   const [corner,stair,wardrobe,step]=nav.notch346
   const [,,out,back,a,b]=nav.room346
   if(x>=back&&x<out&&s>=a&&s<step&&(s<corner||x<stair)&&(s<b||x>=wardrobe))return 'D Deck · D-41 · First-class cabin'
   if(x>=back&&x<stair&&s>=b&&s<25.88)return 'D Deck · Forward cross passage'
   const room=nav.rooms326.find(([,a,b,l,r])=>x>=l&&x<=r&&s>=a&&s<=b)
   if(room)return 'D Deck · '+room[0]+' · First-class cabin'
   const pair=crosswayCabins.find(([,key,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(pair)return 'D Deck · '+pair[0]+' · First-class cabin'
   const tandem=nav.tandem331.find(([,key,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(tandem)return 'D Deck · '+tandem[0]+' · First-class cabin'
   const branch=nav.forward320.find(([,edge,t])=>x/edge>=1&&Math.abs(s-t)<.43)
   if(branch)return 'D Deck · First-class side passage '+branch[0]
   return x<0?'D Deck · Forward port alley':'D Deck · Racquets passage'
 }
 if(level==='8')return 'Bath stair · intermediate landing'
 if(level==='Bath'){
   const t=q.turkish,[electric,trunk,split,hot]=t.breaks
   const label=s<q.passage.bathPassage[2]?'Swimming bath':
     s<q.passage.bathUpperF?'Bath passage':
     s>=70.52?x>11.16?'Steam room':'Hot room':
     s>=hot?'Temperate room':
     x<t.lining?'Bath lobby':
     x<t.lane[0]?s>=t.dress&&x<7.15?'Dressing recess':'Cooling room':
     x<t.lane[1]?'Bath side passage':
     s<electric?'Electric bath':s<trunk?'Service trunk':
     s<split?'Forward shampoo room':'Aft shampoo room'
   return 'F Deck · '+label
 }
 if(level==='ER'&&s>70.7328&&s<72.4328&&Math.abs(x-10.82)<.74)return 'No. 4 aft starboard bunker · fitted inspection'
 if(level==='ER'&&s>52.5942&&s<55.9392&&x>(s<55.02?-.51:-.75)&&x<2.004)return 'No. 5 auxiliary pump room · fitted'
 if(level==='ER'&&s>88.1414&&s<90.6864&&x>-.55&&x<2.004)return 'No. 3 auxiliary pump room · fitted'
 if(level==='ER'&&s>36.0206&&s<38.5656&&x>.32&&x<2.004)return 'No. 6 auxiliary pump room · fitted'
 if(level==='ER'&&s>106.4294&&s<108.9744&&x>-.47&&x<2.004)return 'No. 2 auxiliary pump room · fitted'
 if(level==='ER'&&s<q.plant.limits[0]){
   const bank=nav.boilerBanks.find(([,a,b])=>s>=a&&s<=b)
   return bank?'Boiler room '+bank[0]+' · firing floor':'Transverse bunker passage'
 }
 if(level==='ER'&&s>=q.plant.limits[0]&&ax>8&&s<140.61){
   if(x<0&&s>=123.5&&s<=129.76&&ax<10.6)return 'Port wing · Inner auxiliary pumps'
   if(x<0&&s>130.10&&s<140.61)return 'Port wing · Refrigerating engines'
   if(x>0&&s>133.75)return 'Starboard wing · Aft auxiliary pumps'
   if(x>0&&s>129.7)return 'Starboard wing · Auxiliary condenser'
   if(ax>9.6||s>123.15)return (x<0?'Port':'Starboard')+' wing · '+(s>126.6?'Hotwell pumps':'Main feed pumps')
 }
 if(level==='ER'&&s>nav.plantGates[8][2]&&x<0)return 'Port shaft tunnel · isolated inspection'
 if(level==='ER'&&s>footStart)return 'After shaft tunnel · inferred footway'
 if(level==='ER'&&s>nav.plantGates[8][2])return s>nav.plantGates[9][2]?'After shaft tunnel · escape cutaway':'Shaft tunnel · N to O'
 if(level==='ER'&&s>q.plant.limits[2])return 'Electrical generating room'
 if(level==='ER')return s<q.plant.limits[1]?'Reciprocating engine room':'Turbine room · condensers'
 if(level==='EP'&&wing573(x,s))return s<132.75?'Orlop · Brine pump inspection':'Orlop · Evaporator room inspection'
 if(level==='EP')return s>158?'Electrical switchboard gallery':'Engine gallery · inspection platform'
 if(level==='d'&&s>=124.51){
   if(s>=150.14&&s<151.60&&x>=8.16&&x<10.92)
     return x<9.70?'D Deck · Medical passage':'D Deck · Isolation ward'
   const room=nav.service48.find(([,,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(room)return 'D Deck · '+room[1]
   if(s>=138.23&&x>=3.88)return 'D Deck · Medical passage'
   if(x< -8.4)return s>=138.23?'D Deck · Stores passage':'D Deck · Galley return'
 }
 if(level==='d'&&s>=q.passenger.dining[1]){
   const [a,b,c,d]=q.galley.bands
   if(ax>q.galley.width&&s<b){
     const room=nav.pantryRooms.find(([hand,,,u,v])=>hand*x>10.62&&s>=u&&s<=v)
     return 'D Deck · '+(room?.[2]??(x<0?'Port':'Starboard')+' pantry return')
   }
   if(x>q.galley.width)return 'D Deck · starboard scullery'
   if(s>=d)return x<q.galley.lobby[0]?'D Deck · pantry return':'D Deck · second-class pantry'
   if(s>=c)return 'D Deck · pantry passage'
   if(s>=b)return 'D Deck · shared galley'
   if(s<a||ax>2.45)return 'D Deck · first-class pantry'
 }
 if(level==='d'&&s>=48&&s<q.passenger.dining[1]){
   if(s>=q.passenger.dining[0])return 'D Deck · first-class dining saloon'
   if(s>=59.75)return 'D Deck · first-class reception'
   const [,step,port,starboard,screen]=nav.entrance337
   if(s<step?(x<port||x>starboard):ax>screen)return 'D Deck · first-class entrance'
 }
 if(level==='C'){
   // 407. Disambiguate the overlapping bounds using the actual diagonal.
   const [,p,q411]=nav.bathStrips407['Starboard bath 83']
   if(s>=p[0]&&s<=q411[0]&&x>=q411[2]&&x<=p[2]){
     const edge=p[2]+(q411[2]-p[2])*(s-p[0])/(q411[0]-p[0])
     return 'C Deck · Starboard bath '+(x<edge?'83':'85')
   }
   for(const number of [79,89]){
     const [,start,end]=nav.bathStrips407['Starboard bath '+number]
     if(s>=start[0]&&s<=end[0]&&x>=start[1]&&x<=end[1]){
       const edge=start[1]+(end[1]-start[1])*(s-start[0])/(end[0]-start[0])
       return 'C Deck · Starboard bath '+(x<edge?number+2:number)
     }
   }
   for(const [name,[a,b,l,r]] of branchEnds)
     if(s>=a&&s<=b&&x>=l&&x<=r)return 'C Deck · '+name
   if(s>=151.92&&s<=157.85&&x>=8.33&&x<9.70)return 'C Deck · Starboard surgery landing'
   const room=nav.accommodation.find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(room)return 'C Deck · '+room[0]+(['C-55','C-62'].includes(room[0])?' · sitting room':'')
 }
 if(level==='C'&&x< -8.33){
   const room=nav.suiteRooms.find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(room)return 'C Deck · '+room[0]+' · port suite study'
 }
 if(level==='C'&&s>=48&&s<59.75&&ax>q.passenger.hallC[0]){
   if(x<0)return 'C Deck · cloakroom and baths'
   return s>54.2?'C Deck · enquiry office':'C Deck · purser’s office'
 }
 if(level==='C'&&s>=59.75&&s<q.publicA.forward[0]&&ax<8.33)return 'Forward Grand · C Deck'
 if(level==='C'&&((s>=q.publicA.forward[0]&&s<=129)||(s>=136.2&&s<157.85))&&ax>7&&ax<8.4)return 'C Deck · first-class cabin alley'
 if(level==='C'&&s>=157.85&&s<=160.505&&ax>3&&ax<8.85)return 'C Deck · open promenade return'
 if(level==='C'&&[...q.passenger.crossings,q.passenger.afterCross].some(t=>Math.abs(s-t)<.51)&&ax<=7)return 'C Deck · cross passage'
 const {smoke,library,saloon}=q.secondClass
 if(level==='B'){
   if(s>nav.side330[0][2]&&s<nav.lockers328[0][1]){
     const side=nav.side330.find(([,,,l,r])=>x>l&&x<r)
     if(side)return 'B Deck · '+side[0]+' approach'
   }
   if(s>=nav.lockers328[0][1]&&s<nav.lockers328[0][2]){
     const locker=nav.lockers328.find(([,,,l,r])=>x>l&&x<r)
     if(locker)return 'B Deck · '+locker[0]
   }
   const forward=forwardRoom(x,s)
   if(forward)return 'B Deck · '+forward[0]+' · inferred'
   if(s>18.12&&s<48&&(ax<9.53||s>26.08))return 'B Deck · forward passage'
   if(s>=129&&s<136.2&&ax>=7.35)return 'B Deck · after cabin passage'
   if(s>=79.84&&s<129&&ax>=2.45)return 'B Deck · '+(x<0?'port':'starboard')+' accommodation passage'
   if(s>=79.84&&s<114.8)return 'B Deck · cross passage'
   const room=nav.parlours.find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(room)return 'B Deck · '+room[0]
 }
 if(level==='B'&&s>=161.5&&s<164.5&&ax<3)return 'B Deck · second-class forward staircase'
 if(level==='j'&&s>=176.03){
   const cabin=secondCabins.find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(cabin)return 'D Deck · '+cabin[0]
   if(ax>4.25){
     const run=nav.branches308.find(([,u,t])=>u*x>0&&Math.abs(s-t)<.51)
     if(run)return 'D Deck · Second-class side passage '+run[0].slice(1)+(x<0?' · port':' · starboard')
   }
   if(ax>=2.90)return 'D Deck · second-class alley · '+(x<0?'port':'starboard')
   if(s>=193.03&&s<=193.83)return 'D Deck · second-class cross passage'
   return 'D Deck · second-class after staircase'
 }
 if(level==='B'&&s>smoke[0]&&s<smoke[1]&&ax<smoke[2])return 'B Deck · second-class smoking room'
 if(level==='C'&&s>library[0]&&s<library[1]&&ax<library[2])return 'C Deck · second-class library'
 if(level==='j'&&s<saloon[0])return 'D Deck · second-class service lobby'
 if(level==='j'&&s>=saloon[0]&&s<saloon[1]&&(s<157.9||s>164.6||ax>3))return 'D Deck · second-class dining saloon'
 if(level==='B'&&s>=136.2&&s<154.6){
   if(s<143&&x<q.passenger.serviceB[0])return 'B Deck · restaurant kitchen'
   if(s<143&&x<4)return 'B Deck · restaurant pantry'
   if(s<143)return 'B Deck · restaurant reception'
   return x>8.82?'B Deck · Café Parisien':'B Deck · À la carte restaurant'
 }
 if(typeof level==='number')return nav.stairs[level][0]+' stairs'
 if('wdCBA'.includes(level)&&Math.abs(y+q.stewards[3])<1.7&&Math.abs(x)<4.5&&!(level==='A'&&x>3.15))
   return 'Crew stair · '+(level==='w'?'E':level.toUpperCase())+' Deck'
 if(level==='A'){
   const {forward:[start,step,alcove,bend,fore],loungeEnd,afterHall:[hall,smoke]}=q.publicA
   if(s>=alcove&&s<fore&&x<3.15&&x>-8.65&&(s>=bend||x< -3.3))
     return s<bend?'A Deck · reading recess':'A Deck · reading and writing room'
   if(s>=start&&s<fore&&x>3.15&&x<(s<step?6.8:5.05))return 'A Deck · starboard gallery'
   if(s>=fore&&s<loungeEnd&&ax<8.65)return 'A Deck · first-class lounge'
   if(s>=loungeEnd&&s<hall&&x< -3.15&&ax<(s<110?5.35:s<120?5:7.2))return 'A Deck · port gallery'
   if(s>=loungeEnd&&s<111.5&&x>3.15&&x<5.35)return 'A Deck · bar lobby'
   if(x>3.15&&x<nav.pantry325[0][2]){
     if(s>=111.5&&s<120)return 'A Deck · lounge deck pantry'
     if(s>=125.75&&s<hall)return 'A Deck · aft cloakroom'
   }
   if(s>=q.publicA.hearth&&s<157.8&&ax<3.15)return x<q.smokeBar.divide?'A Deck · smokeroom bar':'A Deck · smokeroom pantry'
   if(s>=smoke&&s<q.court[0]&&ax<q.smokeBase)return 'A Deck · smoking room'
 }
 if(level==='L'){
   if(s>=-15.50&&s<=-12&&ax>1.95&&ax<2.85)return 'C Deck · No. 1 hatch grating · '+(x<0?'port':'starboard')
   if(s>= -26.8&&Math.abs(s-q.hawser62[0])<2.6&&ax<1.55)return 'C Deck · Centre hawser reel'
   if(s< -18.55)return s< -26.8?'C Deck · Forepeak stores':'C Deck · Windlass engines'
   if(nav.break616.some(([a,b,l,r])=>s>a&&s<=b&&x>=l&&x<=r))return 'C Deck · Forward well hospital lights'
   const room=nav.crew45.find(([id,,,a,b,l,r])=>![2,7,9].includes(id)&&s>=a&&s<=b&&x>=l&&x<=r)
   if(room)return 'C Deck · '+room[2]
 }
 if(level==='L'&&x<q.lamp[2])return 'C Deck · Lamp room'
 if(level==='T'&&s>=27.04&&s<48&&ax<6.95){
   const space=nav.quarters.find(([id,,,a,b,l,r])=>id!==15&&id!==16&&s>=a&&s<b&&x>=l&&x<r)
   if(space)return 'Boat Deck · '+space[1]
 }
 if(level==='T'&&x>3.3&&x<8.46&&s>62&&s<80.4)return s<nav.gym.start?'Boat Deck · forward gym compartment (inferred)':'Boat Deck · Gymnasium'
 if(level==='T'&&Math.abs(x)>12.36&&Math.abs(-y-q.wingCab)<.94)return 'Boat Deck · wing cab'
 if(level==='A'&&Math.abs(x)>3.15&&Math.abs(x)<9.75&&-y>q.court[0]&&-y<q.court[1])return 'A Deck · verandah café'
 if(level==='z')return 'E Deck · dining stairs'
 if(level==='m'&&s>=74.1&&s<=79.26&&ax>=2.49&&ax<=8.51)return 'F Deck · Fan service gangway'
 if(level==='m')return -y<q.passage.dining[0]?'F Deck · forward dining':'F Deck · after dining'
 if(level==='E'&&Math.abs(-y-q.passage.doors[1][1])<1.37)return 'E Deck · cross passage'
 if(level==='E'&&x>0&&-y>15.24)return 'E Deck · starboard alley'
 if(level==='E'&&-y>=15.24)return 'E Deck · working passage'
 if(level==='e')return 'Forward Grand · E Deck'
 if(level==='T'&&s>=48&&s<65.8&&x> -7.65&&x<(s<62?7.65:3.3))return 'Forward Grand · Boat Deck'
 if('1234567'.includes(level))return 'Grand Staircase · half landing'
 if(((-y>48&&-y<({T:65.8,A:65.8,B:59.75,C:65.8,d:65.15,e:62.8})[level]&&Math.abs(x)<({T:7.65,A:8.6,B:8.06,C:q.passenger.hallC[0],d:7.6,e:4.32})[level])||(-y>129&&-y<136.2&&Math.abs(x)<({A:9.05,B:7.35,C:x>0?8.33:q.passenger.hallC[1]})[level])))
   return (s<q.publicA.forward[0]?'Forward':'After')+' Grand · '+(level==='T'?'Boat':level.toUpperCase())+' Deck'
 if(level==='B'&&-y>q.privateB[0]&&-y<q.privateB[2])return -y<q.privateB[1]?'B Deck · boarding entrance':'B Deck · private promenade'
 if(level==='V'&&s>=209.32&&s<211.41){
   const bath=nav.rooms378.find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(bath)return 'D Deck · '+bath[0]
 }
 if(level==='V'&&s>=212.10){
   const room=(s>=217?nav.rooms370:nav.rooms374).find(([,a,b,l,r])=>s>=a&&s<=b&&x>=l&&x<=r)
   if(room)return 'D Deck · '+room[0]
 }
 if(level==='V'&&s>q.wellStairs.aft.stations[3])return 'D Deck · After sanitary passage · inferred'
 if(level==='V'&&s<q.lower.aftRooms[0])return ax<q.lower.aftRooms[1]?(x<0?'D Deck · Third-class waiting room':'D Deck · Third-class surgery'):'D Deck · After stair side return'
 if(level==='U'&&s>=14.72&&Math.abs(x)>9)return 'D Deck · covered promenade · '+(x<0?'port':'starboard')+' aft light'
 if(level==='U'&&y<2.18)return 'D Deck · covered promenade'
 if(level==='C'&&s>q.thirdPublic[1]+.04)return s>q.steering.axis?'C Deck · After capstan gear':'C Deck · Steering engines'
 if(level==='C'&&s>198.96){
   if(s>=q.wellStairs.aft.stations[2]||ax>4.4&&s>=q.thirdPublic[0])return x>0?'C Deck · Third-class general room':'C Deck · Third-class smoking room'
   if(ax>4.4)return 'C Deck · Covered well recess'
   return 'Third class · under poop'
 }
 if(level==='C'&&-y<166&&Math.abs(x)<8.85)return 'Second class · library entrance'
 if(level==='C'&&-y<182.82&&Math.abs(x)>7.25)return 'C Deck · covered promenade'
 if(level==='T'&&Math.abs(x)<3&&-y>28.32&&-y<28.32+q.chart[1])return x*q.chart[0]>0?'Chart room':'Pilot’s room'
 if(level==='T'&&Math.abs(x)<3&&-y>24&&-y<28.32)return 'Wheelhouse'
 return names[level]??(y>=0?'Forecastle':y>-r&&stairLane(x)?'Stairs':'Forward well')
}
// Surveyed spans and apron edges. Never infer a climbable surface from
// the width of a collision box (the same box can represent a stair void).
export const footings229=[]
for(const side of [-1,1]){
 for(const [y,x] of [...p.capstans_y_offset,[-215.65,6.48],[-223.9,4.12]])
   footings229.push({level:y>0?'W':'P',x:side*x,y,core:p.drum_radius,edge:.49,height:.184})
 for(const [hold,level,s,x,r,,,angle] of q.cranes){
   const a=angle*Math.PI/180
   footings229.push({level,x:side*x,y:-s,core:r,edge:r+.045,height:.149,hold,
     axis:side*Math.sin(a),aft:Math.cos(a)})
 }
}
export function stepLift225({x,y,level}){
 let lift=0
 if(level==='W')for(const [u,v,half,riseSpan,height] of nav.stepOvers){
   const a=Math.abs(y-v)/half,b=Math.abs(x-u)/(riseSpan+.34)
   if(a<1&&b<1)lift=Math.max(lift,.18*height*(1-b*b)**2*(1-Math.max(0,2*a-1)**2)**2)
 }
 for(const [,f] of feetAt(level)){
   const gap=Math.hypot(x-f.x,y-f.y)-f.edge
   // Toe clearance only. Do not lift the deck, walk through the drum,
   // or imply that a foot can land on a 45 mm flange.
   if(gap<.34)lift=Math.max(lift,.18*f.height*(1-(Math.max(0,gap)/.34)**2)**2)
 }
 return lift
}
export const machinery=[[0,10.15,2.7,1.5,1.03],[0,q.foreWinch,3.5,1.35,.95],
 ...[-1,1].map(side=>[side*1.4,21.4,1.22,2.4,1.15])]
export const mast=[0,-q.foremast,.598]
const boxes=[...machinery]
for(const [key,[y,b,l]] of Object.entries(p.hatches_y_width_length_height)){
 const end=key.startsWith('C')?Math.min(0,y+l/2):y+l/2
 // The forecastle brackets and forward deflector extend beyond the coaming.
 const extra=key==='B.No1'?.48:0
 if(extra){
   // No. 1 projecting apron and local pairs of transverse brackets.
   boxes.push([0,end+.35,3.32,.70])
   for(const dy of [-.86,.86])boxes.push([0,y+dy,b+1.31,.18])
 }
 boxes.push([0,(y-l/2+end+extra)/2,b+(extra?2*extra:.05),end-y+l/2+extra])
}
const rounds=[mast,[0,-q.foremast-.79-q.derrickHeel*q.mastRake,.145]]

// Deck identity is independent of height or viewpoint. Only crossing a stair
// mouth from its approach side can change level.
const pad=.21
// Static rectangles only. Moving door tests stay in doorSystem.
function byLevel(rows){
 const index=new Map()
 for(const row of rows){
   if(!index.has(row[0]))index.set(row[0],[])
   index.get(row[0]).push(row)
 }
 return level=>index.get(level)??[]
}
// Remove only matching crane squares from pedestrian tests. Keep their
// conservative envelopes for door swings and the exported geometry audit.
const feetAt=byLevel(footings229.map(f=>[f.level,f]))
const craneBoxes=new Set()
for(const f of footings229)if(f.hold){
 const row=nav.obstacles.find(([k,a,b,l,h])=>k===f.level&&a===-f.y-f.core&&b===-f.y+f.core&&l===f.x-f.core&&h===f.x+f.core)
 if(row)craneBoxes.add(row)
}
function footBlocked(x,y,level){
 for(const [,f] of feetAt(level)){
   const dx=x-f.x,dy=y-f.y,d=Math.hypot(dx,dy)
   if(d<f.core+pad)return true
   if(!f.hold||d>f.core+1)continue
   // Local frame from fittings.Parts. The service door and dogs protrude
   // opposite the jib. Protect the small crane driver's footplate too.
   const along=f.axis*dx-f.aft*dy,left=f.aft*dx+f.axis*dy
   // A round body needs radial clearance at a corner. Padding both
   // local axes independently blocked the A Deck return at 167.78 m.
   const endGap=Math.max(0,-f.core-.19-along,along+f.core-.09)
   if(Math.hypot(endGap,Math.max(0,Math.abs(left)-.46))<pad)return true
   if(f.hold===4&&along>-.775*.78-pad&&along<.575*.78+pad&&left>.23*.78-pad&&left<1.31*.78+pad)return true
 }
 return false
}
const areasAt=byLevel(nav.areas),obstaclesAt=byLevel(nav.obstacles.filter(r=>!craneBoxes.has(r))),roomsAt=byLevel(nav.lowerRooms)
function inside(x,s,[,a,b,l,h],gap){
 return s>a-gap&&s<b+gap&&x>l-gap&&x<h+gap
}
function foreDoor(x){
 const {doorX,doorWidth}=q.wellStairs.fore
 // The seam is now open to the passenger stair wall. The working
 // doors are 66 inches farther forward, both entirely on L.
 const crew=Math.abs(x)>nav.crewEntry-.45+pad&&Math.abs(x)<nav.break616[1][3]-.045-.26
 return crew||Math.abs(Math.abs(x)-doorX)<doorWidth/2-pad||Math.abs(x-q.lamp[3])<q.lamp[4]/2-pad
}
let doorBlocks
export function useDoorCollision(fn){doorBlocks=fn}
function usable(x,s,level){
 if(doorBlocks?.(x,s,level)||footBlocked(x,-s,level))return false
 if(level==='W'){
   const a=Math.abs(x),d=Math.abs(a-o)
   if(s>15.24||s<=-p.length+.5||a+.42>interp(profile,-s))return false
   if(Math.abs(s)<.26&&d>w/2-.26&&!(s>=0&&foreDoor(x)))return false
   if(s>=-.26&&s<=r+.26&&Math.abs(d-w/2)<.26)return false
   if(boxes.some(([X,Y,B,L])=>Math.abs(x-X)<B/2+.26&&Math.abs(-s-Y)<L/2+.26)
     || rounds.some(([X,Y,R])=>Math.hypot(x-X,-s-Y)<R+.26))return false
 }else{
   if(!areasAt(level).some(row=>inside(x,s,row,.0001)))return false
   if(level==='Peak'&&Math.abs(x)>interp(nav.store628,Math.min(s,nav.store628.at(-1)[0])))return false
   if(level==='ER'&&s>footStart&&x>footEdge(s))return false
   // The mainmast stays lean into the walk above their sockets (spars.py).
   if(level==='T'&&s>=167&&s<168.4&&Math.abs(x)>9.35-.42*(s-167))return false
   if(level==='R'&&nav.edges.some(([deck,side,a,b,l,r])=>
     level===deck&&s>=a&&s<=b&&side*x>l+(r-l)*(s-a)/(b-a)))return false
   if((level==='P'||level==='C')&&Math.abs(x)+.43>interp(q.widths,s))return false
   if(['A','B','C'].includes(level)&&Math.hypot(x,s-q.mainmast-(floor(x,-s,level)+.8)*q.mastRake)<.95)return false
   if(level==='C'&&nav.returns.some(([side,a,b,l,r])=>s>=a&&s<=b&&side*x>=3&&side*x<l+(r-l)*(s-a)/(b-a)+pad))return false
   // The promenade continues beyond the Boat Deck shoulder. Allow the
   // turn across the open deck, keeping clear of the crane controls.
   if(level==='A'&&s>165.4){
     const [,,station,offset]=q.cranes.find(([id])=>id===4)
     if(Math.abs(x)>(s<station-1.4?12.65:offset-1.48))return false
   }
 }
 if(['1','2','3','4','5','6','7'].includes(level)){
   const [a,,,len,r0]=q.grand[level<'6'?'forward':'after']
   const r=level==='1'?q.grandCurves.lower.half:r0
   if(Math.hypot(Math.abs(x)-r,s-a-len)<pad+q.newelRadius)return false
 }
 if(level==='e'&&Math.hypot(Math.abs(x)-q.grandCurves.lower.half,s-q.grandCurves.lower.foot)<pad+q.newelRadius)return false
 // Timber standards flank each well on the upper storeys.
 if(nav.wells.some(row=>{
   if(row[0]!==level||!row[5])return false
   const [a,run,w,len]=q.grand[row[1]<100?'forward':'after']
   return Math.abs(Math.abs(x)-w-.19)<pad+.18&&Math.abs(s-a-len-run)<pad+.18
 }))return false
 if(nav.wells.some(row=>row[0]===level&&inWell(x,s,row)))return false
 return !obstaclesAt(level).some(row=>{
   if(!inside(x,s,row,pad))return false
   // Only the two walls meeting at the Boat Deck gym step share
   // this corner. Treat the body as a circle around their forward
   // inboard ends, preserving square padding on all other walls.
   if(level!=='T'||!nav.gym.corner)return true
   const [u,v]=nav.gym.corner
   if(row[3]!==u||row[1]<v||row[1]>v+.05||x>=u||s>=row[1])return true
   return Math.hypot(u-x,row[1]-s)<pad
 })
}
export function clear(x,y,level='W'){
 const s=-y
 if(typeof level==='number'){
   const [,,,X,a,b,width,cross]=nav.stairs[level]
   const t=flight(level,x,s)
   if(fans[level]){
     const cap=q.newelRadius
     if(Math.hypot(Math.abs(x)-fans[level].r,s-b)<pad+cap)return false
     if(Math.hypot(Math.abs(x)-span(level,0),s-a)<pad+cap)return false
     if(Math.abs(x)>span(level,t)-pad-.055)return false
   }
   if(nav.divided.includes(level)){
     const radius=nav.stairs[level][1]==='d'&&t<.26?.53:.15
     if(Math.abs(x)<pad+radius)return false
   }
   const name=nav.stairs[level][0]
   // Include the well stair's 55 mm post shoes in both detail states.
   const rail=name==='Well to B' ? .055
     : ['Baggage handling','Mail handling','Hospital'].includes(name) ? .06
     : name==='Provisions orlop' ? .10 : name.startsWith('Baths') ? .045 : 0
   return Math.abs((cross?s:x)-X)<=span(level,t)-pad-rail&&t>=0&&t<=1
 }
 if(!usable(x,s,level))return false
 return !nav.stairs.some(([,lo,hi,X,u,v,width,cross],i)=>{
   if(level!==lo&&level!==hi)return false
   // D-41 floors the lower end of the flight. Only the open stairwell
   // removes D Deck. Entry from D still requires crossing the top riser.
   if(level==='d'&&nav.stairs[i][0]==='Racquets D'&&s<nav.notch346[0])return false
   // The control gallery remains plated over the first .87 m of each flight.
   if(level==='EP'&&nav.stairs[i][0].startsWith('Engine gallery')&&s<u+.87)return false
   const t=flight(i,x,s)
   return Math.abs((cross?s:x)-X)<span(i,t)+.055&&t>0&&t<1
 })
}
function step(pos,x,s){
 const level=pos.level??'W'
 let next=level
 // The 1911 plan shows a centreline door aft of the bunker hatch.
 if(Math.abs(s-17.32)<.46-pad){
   if(level==='Baggage'&&pos.x<=0&&x>0)next='Mail'
   if(level==='Mail'&&pos.x>=0&&x<0)next='Baggage'
 }
 // Only the two D-end apertures lead into No. 3. Never change levels
 // beside the tunnel wall or from No. 2 through the C bulkhead.
 if(Math.abs(Math.abs(x)-1.74)<=.28&&s>=21.65&&s<22.32){
   if(level==='Cargo'&&s>=21.82)next='Pipe'
   if(level==='Pipe'&&s<21.82)next='Cargo'
 }
 if(level==='Pipe'&&s>nav.plantSeam)next='ER'
 if(level==='ER'&&s<=nav.plantSeam)next='Pipe'
 // Follow the flaring sides in the dry forepeak store.
 if(level==='Peak'&&s< -pos.y&&x===pos.x&&s>=nav.store628[0][0]){
   const limit=interp(nav.store628,s)
   x=clamp(x,-limit,limit)
 }
 // Let a forward step slide along the narrowing outboard edge. Side
 // steps still test the full width and the centre shaft still blocks.
 if(level==='ER'&&s>footStart&&s>-pos.y&&x===pos.x&&x<=footEdge(-pos.y)+.0001)
   x=Math.min(x,footEdge(s))
 if(Math.abs(s-153.14)<.47-pad){
   if(level==='j'&&pos.x<=3.88&&x>3.88)next='d'
   if(level==='d'&&pos.x>=3.88&&x<3.88)next='j'
 }
 const [seam,door]=q.secondClass.service
 if((level==='d'||level==='j')&&Math.abs(x-door)<.68-pad){
   if(level==='d'&&-pos.y<=seam&&s>seam)next='j'
   if(level==='j'&&-pos.y>=seam&&s<seam)next='d'
 }
 if(level==='W'&&pos.y<=0&&s<0&&foreDoor(x))next='L'
 if(level==='L'&&s>=0&&foreDoor(x))next='W'
 if(typeof level==='string')for(const [room,X,a,b] of nav.portals){
   if((level!=='E'&&level!==room)||s<a+pad||s>b-pad)continue
   const signed=Math.sign(X)*(x-X),before=Math.sign(X)*(pos.x-X)
   if(level==='E'&&before>=0&&signed<0)next=room
   if(level===room&&before<=0&&signed>0)next='E'
 }
 if(typeof level==='number'){
   const [,lo,hi,,u,v,,cross]=nav.stairs[level]
   const t=flight(level,x,s)
   if(t<=0)next=lo
   if(t>=1)next=hi
 }else{
   for(const [i,[,lo,hi,X,u,v,width,cross]] of nav.stairs.entries()){
     if(![lo,hi].includes(level)||Math.abs((cross?s:x)-X)>span(i,level===lo?0:1)-pad)continue
     if(fans[i]){
       const from=flight(i,pos.x,-pos.y),to=flight(i,x,s)
       if(level===lo?from<=0&&to>0:from>=1&&to<1){next=i;break}
       continue
     }
     const [a,b]=level===lo?[u,v]:[v,u]
     const current=cross?pos.x:-pos.y,along=cross?x:s
     if((current-a)*(b-a)<=0&&(along-a)*(b-a)>0){next=i;break}
   }
 }
 if(clear(x,-s,next))Object.assign(pos,{x,y:-s,level:next})
}
export function move(pos,dx,dy){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.035))
 for(let i=0;i<n;i++){
   // Axis splitting alone sticks on a circle under straight keyboard
   // input. Remove only the component pushing into a nearby drum.
   let ax=dx/n,ay=dy/n
   for(const [,f] of feetAt(pos.level??'W')){
     const u=pos.x-f.x,v=pos.y-f.y,d2=u*u+v*v
     if(d2>(f.core+pad+.035)**2||!d2)continue
     const inward=(u*ax+v*ay)/d2
     if(inward<0&&(u+ax)**2+(v+ay)**2<(f.core+pad)**2){
       ax-=u*inward
       ay-=v*inward
     }
   }
   step(pos,pos.x+ax,-pos.y)
   step(pos,pos.x,-pos.y-ay)
 }
}
// Keep collision steps short at every pace, including stair transitions.
export const travelSpeed=multiplier=>1.4*multiplier
export function ladderTrip(pos,to){
 // Approach the centre between the uprights before climbing. A sideways
 // approach at full speed must not carry the camera through a ladder rail.
 const store=storeStep(pos)
 if(store||pos.level==='ER'||to.level==='ER'){
   const up=store?floor(to.x,to.y,to.level)>floor(pos.x,pos.y,pos.level):pos.level==='ER',low=up?pos:to,high=up?to:pos
   const [foot,,station]=Math.abs(high.y+nav.escape565[2])<.3?nav.escape565:nav.escape51
   const [x,s]=store?nav.lifts52.find(([,k,h])=>k===low.level&&h===high.level).slice(3,5):high.level==='E'?[foot,station]:nav.ladders51
     .find(([,u,,v])=>Math.abs(u-high.x)<.5&&Math.abs(v+high.y)<.5).slice(1,3)
   const base=floor(x,-s,low.level),top=floor(high.x,high.y,high.level)
   const lead=Math.hypot(low.x-x,low.y+s),rise=top-base
   const exit=Math.hypot(high.x-x,high.y+s),length=lead+rise+exit
   const at=t=>{
     const d=(up?t:1-t)*length
     const k=d<lead?1-d/lead:0,j=Math.max(0,(d-lead-rise)/exit)
     return [x+(low.x-x)*k+(high.x-x)*j,base+clamp(d-lead,0,rise),s-(low.y+s)*k-(high.y+s)*j]
   }
   return {from:{...pos},to,t:0,up,length,vertical:rise/length,at,engineering:true}
 }
 const rise=floor(to.x,to.y,to.level)-floor(pos.x,pos.y,pos.level)
 const length=Math.hypot(to.x-pos.x,to.y-pos.y)+Math.abs(rise)
 return {from:{...pos},to,t:0,length,vertical:Math.abs(rise)/length,up:rise>0}
}
// Two tangent approaches and two complete turns. Guided travel keeps the
// same metres per second through the narrow well without forcing camera yaw.
export function spiralTrip(pos){
 const {x,s,r,path,base}=nav.spiral
 const up=pos.level==='d'
 const X=x-path
 const to={x:X,y:-(s+(up?1:-1)*(r+.42)),level:up?'B':'d'}
 const lead=Math.hypot(pos.x-X,pos.y+s)
 const arc=Math.hypot(4*Math.PI*path,base)
 const length=lead+arc+r+.42
 function at(t){
   const distance=t*length
   const mix=(a,b,f)=>a+(b-a)*f
   if(distance<lead){
     const f=distance/lead,u=mix(pos.x,X,f),y=mix(pos.y,-s,f)
     return [u,floor(u,y,pos.level),-y]
   }
   if(distance>=lead+arc){
     const y=mix(-s,to.y,(distance-lead-arc)/(r+.42))
     return [X,floor(X,y,to.level),-y]
   }
   const t0=(distance-lead)/arc,f=up?t0:1-t0
   const a=f*4*Math.PI,u=x-path*Math.cos(a),v=s+path*Math.sin(a)
   return [u,floor(u,-v,'B')+base*(1-f),v]
 }
 return {length,at,to,t:0}
}
export function walk(pos,forward,right,yaw,seconds,multiplier){
 const norm=Math.max(1,Math.hypot(forward,right))
 const dx=(Math.sin(yaw)*forward+Math.cos(yaw)*right)/norm
 const dy=(Math.cos(yaw)*forward-Math.sin(yaw)*right)/norm
 const distance=seconds*travelSpeed(multiplier)
 const slices=Math.max(1,Math.ceil(distance/.035)),step=distance/slices
 for(let i=0;i<slices;i++){
   if(pos.y>10&&step>0){
     const trip=crewTrip(q,pos,dx,dy,floor)
     if(trip)return trip
   }
   if(pos.level==='d'||pos.level==='B'){
     const {x,s,r,path}=nav.spiral,up=pos.level==='d'
     const gap=(up?1:-1)*(s+pos.y)-r
     if(gap>=0&&gap<.24&&Math.abs(pos.x-x+path)<.19&&(up?-dy:dy)>.55)
       return spiralTrip(pos)
   }
   const store=storeStep(pos)
   if(store&&dx*(store.x-pos.x)>0&&Math.abs(dx)>Math.abs(dy)&&step>0&&
      floor(pos.x,pos.y,pos.level)>floor(store.x,store.y,store.level))return store
   // Only a deliberate approach into the opening starts a descent.
   if(pos.level==='E'&&dx>Math.abs(dy)&&step>0&&pos.x>(Math.abs(pos.y+nav.escape565[2])<.3?nav.escape565:nav.escape51)[1]+.045){
     const to=ladder(pos)
     // A store ladder foot can also be on E. Only the engine
     // escape head should start a descent in this direction.
     if(to?.level==='ER')return to
   }
   if((pos.level==='Bunker'||pos.level==='F'||pos.level==='T')&&Math.abs(dy)>Math.abs(dx)&&step>0){
     const to=ladder(pos)
     if(to&&(pos.level!=='Bunker'||Math.abs(to.y-pos.y)<.94)&&(to.y-pos.y)*dy>0&&floor(to.x,to.y,to.level)<floor(pos.x,pos.y,pos.level))return to
   }
   move(pos,dx*step,dy*step)
 }
}
function storeStep(pos){
 for(const [,lo,hi,x,s,u] of nav.lifts52){
   if(Math.abs(pos.y+s)>.22)continue
   if(pos.level===lo&&Math.abs(pos.x-x)<.26)return {x:u,y:-s,level:hi}
   if(pos.level===hi&&Math.abs(pos.x-u)<.32)return {x,y:-s,level:lo}
 }
}
export function ladder(pos){
 const store=storeStep(pos)
 if(store)return store
 for(const [foot,head,station] of [nav.escape51,nav.escape565]){
   if(Math.abs(pos.y+station)>=.28)continue
   if(pos.level==='E'&&Math.abs(pos.x-head)<.32)return {x:foot,y:-station,level:'ER'}
   if(pos.level==='ER'&&Math.abs(pos.x-foot)<.15)return {x:head,y:-station,level:'E'}
 }
 if(pos.level==='ER'||pos.level==='Bunker'){
   const top=pos.level==='Bunker'
   for(const [,x,s,t] of nav.ladders51){
     if(Math.abs(pos.x-x)>(top?.38:.29)||Math.abs(-pos.y-(top?t:s))>(top?.38:.14))continue
     return {x,y:-(top?s:t),level:top?'ER':'Bunker'}
   }
   return
 }
 const fore=-pos.y<65
 const [x,s]=fore?q.roofLadder:q.ladder
 const [low,high]=fore?['T','F']:['A','T']
 const top=pos.level===high
 if(!top&&pos.level!==low)return
 const dir=fore?1:-1
 const approach=s+dir*(top?.6:-.66)
 if(Math.abs(Math.abs(pos.x)-x)>.38||Math.abs(-pos.y-approach)>.46)return
 return {x:Math.sign(pos.x)*x,y:-(s+dir*(top?-.66:.6)),level:top?low:high}
}
export function guidance(pos){
 if(pos.level==='ER'&&Math.abs(pos.y+69.56)<.70&&Math.abs(pos.x)<1.2)return 'Engine orders above the central boiler · coal slide to starboard'
 if(pos.level==='ER'&&pos.y< -69&&pos.y> -72.4328&&Math.abs(pos.x-10.82)<.84)return pos.y> -70.7328?'Aft to the low coal slide · automatic crouch':'Return forward through the slide · no upper route established'
 if(pos.level==='ER'&&pos.y< -52.5942&&pos.y> -55.9392&&pos.x>(pos.y> -55.02?-.51:-.75)&&pos.x<3.55)return pos.x<2.004?'Steam valve aft · ballast position under review':'No. 5 pump room to port · step aside for the outward swing'
 if(pos.level==='ER'&&pos.y< -88.1414&&pos.y> -90.6864&&pos.x>-.55&&pos.x<3.55)return pos.x<2.004?'Auxiliary pump aft · forward ballast position under review':'No. 3 pump room to port · step aside for the outward swing'
 if(pos.level==='ER'&&pos.y< -36.0206&&pos.y> -38.5656&&pos.x>.32&&pos.x<3.55)return pos.x<2.004?'No. 6 auxiliary pump · coal overhead · return to starboard':'No. 6 pump room to port · keep right as the door opens'
 if(pos.level==='ER'&&pos.y< -106.4294&&pos.y> -108.9744&&pos.x>-.47&&pos.x<3.55)return pos.x<2.004?'Auxiliary pump · return to the starboard passage':'No. 2 pump room to port · step aside for the outward swing'
 if(pos.level==='Specie')return 'Inspection only · hatch approach unknown · leave via Viewpoints'
 if(pos.level==='Tween')return 'Inspection only · both sides end at B · leave via Viewpoints'
 if(pos.level==='Motor')return 'Inspection only · no verified ladder · leave via Viewpoints'
 if(pos.level==='Peak')return 'Forepeak store · return by ladder to G · sealed tank below'
 if(pos.level==='g'&&pos.y>26.28)return 'G Deck · pass forward of the hatch · port for Orlop, starboard for F'
 if(pos.level==='Baggage'&&-pos.y<q.cargo37[2][6])return 'Stair to G Deck on the port side · hatch and specie room closed'
 if(pos.level==='Baggage')return 'Forward to the baggage stair · centreline door to the mail room'
 if(pos.level==='Mail'&&-pos.y<13.42)return 'Aft to the post office stair · hatch and specie room closed'
 if(pos.level==='Mail'&&pos.x>5.34&&-pos.y>=15.6)return 'Forward to the postal stair · round the aft end for the baggage door'
 if(pos.level==='Mail'&&pos.x<4.02)return 'Port door to baggage · forward then starboard to the postal stair'
 if(pos.level==='g'&&zone(pos.x,pos.y,pos.level)==='G Deck · Baggage hold landing')return 'Face starboard for the Orlop · forward for the G Deck door'
 if(pos.level==='Mail')return 'Return up the inclined ladder to the post office · cargo cover closed'
 if(pos.level==='g'&&zone(pos.x,pos.y,pos.level)==='G Deck · Mail hold landing')return 'Forward down to the Orlop · turn outboard for the F Deck stair'
 const s=-pos.y,a=Math.abs(pos.x)
 const label=zone(pos.x,pos.y,pos.level)
 if(pos.level==='E'&&s>149.4278&&s<151.25&&pos.x> -4.4846&&pos.x< -1.31)
   return pos.x> -2.8?'Fan store · only the port door opens to the working passage':'Fan store ahead to starboard · fitted recess'
 if(label.includes('Service store beside turbine casing'))return 'Forward to turbine casing · port door to working alley is conjectural'
 if(label.includes('Turbine inspection landing'))return 'Forward and starboard to descend · aft to electrical store · fitted route'
 if(label==='A Deck · lounge deck pantry')return 'Starboard to the promenade · inboard to the stewards’ stair'
 if(label==='A Deck · aft cloakroom')return 'Return to the starboard promenade · no passage through the tank room'
 if(pos.level==='A'&&pos.x< -3.3&&pos.x> -8.65&&s>65.9&&s<75.4)
   return 'Forward for the Grand vestibule · outboard to pass the reading room'
 if(pos.level==='A'&&s>=55.92&&s<=61.25&&a>3.2&&a<4.48)
   return pos.x>0?'Starboard passage aft for the lounge · forward for the cabin alley':'Forward beside the lifts for the cabin alley · aft for the Grand Staircase'
 if(pos.level==='A'&&s>22.1&&s<55.92&&a<9.53){
   if(houseRoom(pos.x,s))return 'Return through the cabin door · aft to the Grand Staircase'
   if(s<49.86||a>4.45)return 'Follow either alley aft through the baize door to the Grand Staircase'
 }
 if(pos.level==='N'&&a>3.72&&a<4.82&&s>203.8&&s<208.27)
   return Math.abs(s-205.10)<.35?'Turn inboard to the stair landing':(s>205.1?'Forward':'Aft')+' to the inboard opening beside the lockers'
 if(pos.level==='N'&&s<203.65)
   return 'Port door to Scotland Road · face aft on an inner flight for F Deck'
 if(pos.level==='i'&&pos.x< -9.72&&s>=158.71&&s<159.52)return 'Face aft to descend to provisions · adjacent stair climbs to F'
 if(pos.level==='AftStore'&&s>=176.4&&s<180.4&&Math.abs(pos.x+1.2192)<.6)
   return s<177.74?'Open the low door aft for No. 5 · automatic duck':'Open the low door forward for provisions · automatic duck'
 if(pos.level==='AftStore'&&s<q.cargo37[3][3]){
   if(a<4)return 'Pass forward of the casing · port to the G Deck stair · starboard to cold stores'
   if(pos.x>0)return s>174.52?'Port through the vestibule door for the G Deck stair · no exit through hatch':'Aft through the store door and turn to port for the G Deck stair · no exit through hatch'
   if(s>162.7)return 'Forward to the port stair · no exit through hatch'
   if(pos.x> -9.72)return 'Turn outboard at the foot of the stair · no exit through hatch'
   return 'Face forward to climb to G Deck · turn inboard for stores'
 }
 if(pos.level==='AftStore'&&s>207)
   return 'No. 6 cargo end · closed before the peak tank · leave via Viewpoints'
 if(pos.level==='AftStore'&&s>=178&&s<194)
   return 'Forward to the low port door at N · no exit through hatch'
 if(pos.level==='Cargo'&&s>6.71)return 'Aft through the reserve door to No. 6 · no exit through hatch'
 if(pos.level==='Pipe'&&s>=21.82&&s<24.92&&Math.abs(pos.x)>1.25&&Math.abs(pos.x)<2.22)return 'Forward into No. 3 · return amidships for the firemen’s passage'
 if(pos.level==='ForeLower'&&s>q.cargo37[0][3])return 'Forward to the cargo cover · crew stairs enclosed'
 if(['Cargo','ForeLower','AftStore'].includes(pos.level))return 'Inspection only · no exit through hatch · leave via Viewpoints'
 if(storeStep(pos))return 'Peak stores · E to use ladder · inferred'
 if(pos.level==='E'&&ladder(pos))return 'Walk toward the opening to descend'
 if(pos.level==='ER'&&ladder(pos)?.level==='E')return 'Press E to climb to the port landing on E Deck · inferred route'
 if(pos.level==='Bunker'){
   if(label.startsWith('Pool inspection'))return 'Return along the inspection flat to the No. 5 starboard ladder'
   return 'Continue to the end of the grating for an escape cutaway or return to the ladder'
 }
 if(pos.level==='ER'&&ladder(pos))return 'Press E to climb to the fitted grating below G Deck'
 if(pos.level==='Pipe'&&s>24.92)return 'Aft into No. 6 · forward through the two sliding doors to crew stairs'
 if(pos.level==='Pipe')return s> -9?'Forward to crew stairs · aft through two sliding doors to No. 6':'Cross to either stair and face aft on the inner side to climb'
 if(pos.level==='U'&&s< -26.8)return 'Port ladder up to C · starboard down to E'
 if(pos.level==='U'&&s< -6.46){
   if(s< -11.72)return 'Aft beside No. 1 hatch · inboard door to the stairs · outboard door to washroom'
   if(a>5.94)return 'Forward through the watch quarters · turn inboard for the stairs'
   if(a>2.12)return 'Forward for watch quarters · inboard for spirals · aft at the outer end to climb to the messes'
 }
 if(label.startsWith('E Deck · Seamen’s quarters'))return 'Forward to the door · turn to starboard to reach the stairs'
 if(label.startsWith('G Deck · Central cabin passage'))return 'Starboard to the stairs · port then aft for No. 2 hatch'
 if(label.startsWith('G Deck · No. 2 hatch branch'))return 'Follow the passage forward to the crossing and starboard stairs'
 if(label.startsWith('G Deck · No. 2 hatch crossing'))return 'Forward starboard to climb to F · turn aft for either cabin aisle'
 if(label.startsWith('F Deck · Third-class side passage'))return 'Return inboard to the main alley'
 if(label.startsWith('F Deck · Bulkhead J door'))return pos.x<0?"Aft through the sliding door · turn inboard for the pantry":"Aft through the sliding door · turn inboard for the galley"
 if(label.startsWith('F Deck · Bulkhead M door'))return 'Forward to the transverse passage · aft to the second-class stair'
 if(label.startsWith('F Deck · Transverse passage by M'))return 'Follow the passage to either cabin alley'
 if(label.startsWith('F Deck · Bulkhead N door'))return 'Follow the port alley between the second-class stairs'
 if(label.startsWith('F Deck · Bulkhead C door'))return 'Open the sliding door · the view lowers automatically under the lintel'
 if(label.startsWith('F Deck · No. 2 hatch crossing'))return 'Forward starboard for the stairs · cross to port for the cabins'
 if(label.startsWith('E Deck · Seamen’s approach'))return 'Aft through the door for the seamen · starboard for the stairs'
 if(pos.level==='f'&&s>=-22.6292&&s< -9.12&&a<4.67){
   if(s< -16.27)return 'Follow the aisle aft · keep to port to pass the hatch'
   if(s< -11.73)return pos.x<0?'Forward for the third watch · aft to the spiral landing':'Return aft to the landing · cross to port for the third watch'
   if(a>3.42||s>=-10.49&&a>2.2)return 'Use the inboard door near the forward wall to return to the stairs'
   if(a>2.12)return 'Port door for the third watch · outboard for the WC · inboard for stairs'
 }
 if(pos.level==='E'&&s>=-26.2868&&s< -9.12&&a<5.79){
   if(a>3.69&&s> -11.73)return 'Return through the inboard door for the spiral landing'
   if(s< -21.65)return 'Aft to the central door · turn to port around the hatch'
   if(s< -16.45&&a>.67)return 'Follow the side room aft to the door beside the hatch'
   if(s< -16.27)return 'Forward to the trimmers’ door · follow the port turn aft for the stairs'
   if(a>3.69)return 'Inboard to the hatch passage · aft to the landing'
   if(a>2.25)return pos.x<0?'Forward beside the hatch for the trimmers · inboard for the spirals':'Outboard for the watch · cross the landing to port to reach the forward room'
 }
 if(pos.level==='g'&&s>=-22.6292&&s< -9.12&&a<4.67){
   if(s< -16.27)return label.includes('Leading firemen')?'Aft along the port side of the hatch for the stairs':'Turn to starboard beside the hatch and follow the aisle aft'
   if(s>=-10.49&&a>2.2)return 'Forward through the inboard door to the spiral landing'
   if(s>=-11.73&&a>2.12)return 'Forward to the berths · aft to the wash place · inboard for stairs'
   if(s>=-11.73)return 'Face aft into either spiral · outer half down · inner half up'
   return 'Forward for '+(pos.x<0?'leading firemen':'greasers')+' · aft to the spiral landing'
 }
 if(['U','E','f','g'].includes(pos.level)&&s< -9&&s> -11.74)return pos.level==='U'?'Face aft at the outer half of either spiral to descend':'Face aft into either spiral · outer half down · inner half up'
 if(pos.level==='g'&&s>6.6&&pos.x<0)return 'Port return beside the court · at station 14 turn outboard and face forward to climb to F'
 if(label.includes('Engine inspection landing'))return 'Look down over the rail · return outboard to Scotland Road'
 if(pos.level==='E'&&pos.x< -8&&Math.abs(s-139.52)<.51)return 'Through the port opening · face forward to descend to the engineers’ quarters'
 if(pos.level==='E'&&pos.x>8&&Math.abs(s-140.08)<.6)return 'Face starboard to descend · at the foot turn forward'
 if(pos.level==='i'&&s<141){
   if(label.includes('Brine return tank room')&&s<136.2&&pos.x< -12.43)return 'Turn inboard across the tank ends · follow the aisle aft'
   if(label.includes('Brine return tank room'))return 'Go aft · turn inboard through the door for the F stair'
   if(label.includes('Paint store'))return 'Use the forward door · turn inboard to return to the oil tanks'
   if(label.includes('Engineer store'))return pos.x<0?'Use the aft door into the oil bay':'Use the aft door into the workshop'
   if(pos.x< -10.51&&a<=11.26&&s>=129.3)return s>135.6?'Brine room door aft · forward to the stair at 129 m':'Follow the casing aft for the brine room · turn outboard past the oil tanks'
   if(label.includes('Oil and paint stores')&&s>135)return 'Turn inboard for the brine room and the F stair'
   if(label.includes('Oil and paint stores')&&s>127&&s<129.84)return 'Paint store aft by the shell · engineer store forward · inboard door to the stair passage'
   return a>(pos.x<0?11.26:11.71)?'Return inboard through the forward door':'At the inboard opening near 129 m turn aft to climb to F'
 }
 if(pos.level==='l'&&Math.abs(s-q.shop49[2]-.63)<1.2)return a<10.51?'Walk forward down to G Deck':'Turn inboard and face forward to descend to G'
 if(pos.level==='l'&&s<141)return pos.x<0?'Walk aft to climb to the mess on E':'Walk aft, turn outboard and climb inboard to E'
 if(pos.level==='l'&&pos.x< -8.4&&s>161.81&&s<163.07)return 'Face forward · outboard to E · inboard to G'
 if(pos.level==='i'&&s>145.7&&s<=158.5)return a>11.71?'Exit inboard, then follow the alley aft to the provisions stair':'Open the division door aft and turn inboard for the provisions stair'
 if(pos.level==='i'&&s>158.5&&s<159.51&&pos.x< -9.5)return 'Turn inboard to the stair · face aft to climb to F'
 if(pos.level==='i'&&s>158.5&&s<176)return 'Forward end of alley · turn to port and face aft to climb to F'
 if(pos.level==='E'&&s>157.9&&s<159.51&&pos.x< -5)return 'Through the port opening · face aft for the provisions stairs'
 if(pos.level==='g'&&pos.x>0&&s>6.6&&s<11.58)return 'Aft through the service door to the mail stair'
 if(pos.x< -4.25&&pos.x> -7.05){
   if(pos.level==='E'&&s>35&&s<44)return 'Face aft at the forward end for the linen stair · stay outboard for Scotland Road'
   if(pos.level==='E'&&s>68&&s<76)return 'Face forward at the aft end for the cooks’ stair · stay outboard for Scotland Road'
   if(pos.level==='f'&&s>38.64&&s<56.01)return 'Linen stair near the forward end · face forward to climb to E'
   if(pos.level==='f'&&s>56.01&&s<73.21)return 'Galley staff stair near the aft end · face aft to climb to E'
 }
 if(pos.level==='f'&&s>22&&s<38.64&&pos.x> -3.73)return 'Cross to port at the forward end of the alley · use the port division door'
 if(pos.level==='i'&&s<178)
   return 'Inspection area · connecting route unconfirmed · choose Viewpoints to leave'
 if(label==='G Deck · Sea post office')return 'Case facing aft · pass its port end for registered letters'
 if(label==='G Deck · Registered letters')return 'Aft through the door · keep to port of the sorting case'
 if(label==='G Deck · Mail sorting room')return 'Port door to the passage · aft to the mail hold stair'
 if(!['B','V'].includes(pos.level)&&label.endsWith(' · inferred'))return 'Return through the door to the passage · room boundaries estimated'
 if(pos.level==='g'&&s>11)return 'Starboard mail stair at the forward end of the post office · face forward to climb'
 if(pos.level==='f'&&s>0&&pos.x>0)return 'Aft to the mail stair · forward to the third-class stair'
 if(pos.level==='f'&&pos.x<0)return 'Port stairs · from forward face aft for G · from aft face forward for E'
 if(['i','h'].includes(pos.level)&&s<202.38)return 'Walk aft beside No. 6 hatch to the third-class stair'
 if(pos.level==='m'&&s>109.74)return 'Forward to the dining saloon · E Deck stairs near the centre'
 if(pos.level==='C'&&s>=190&&s<=198.96)return 'Aft beside No. 6 hatch for third class · outside stairs to the poop deck'
 if(pos.level==='C'&&s>q.thirdPublic[1]+.04)return 'Forward between the engines · door just starboard of centre to the general room'
 if(pos.level==='C'&&s>211&&pos.x>0)return 'Aft to the steering door, starboard of the centre enclosure · forward to the well'
 if(pos.level==='C'&&s>211)return 'No door on this side in the model · forward to the stairs'
 if(pos.level==='C'&&s>198.96){
   if(s>=q.wellStairs.aft.stations[2]||a>4.4&&s>=q.thirdPublic[0])return 'Use the door beside the stairs, 3.5 m from centre · stair down to D or forward to the well'
   if(a>4.4)return 'Inboard doors to the after stairs · forward to the open well'
   return 'Through either side door to the recesses · pass beside the stairs for the public rooms · centre down to D'
 }
 if(['A','B','C','d','e'].includes(pos.level)&&s>48&&s<q.liftFront&&a<4)
   return 'Call a lift here · walk outboard then aft to the Grand Staircase'
 if(pos.level==='T'&&s>=27.04&&s<48&&a>=3.04&&a<6.95)return 'Forward to the wheelhouse · aft to wireless · side exits beside the funnel'
 if(pos.level==='T'&&s>=42.65&&s<48&&a<3.04)return 'Cross passage between the officers’ alleys at the wireless room'
 if(/Gymnasium|gym compartment/.test(label))return 'Exit to starboard near the forward end · forward to the Grand'
 if(pos.level==='d'&&-pos.y<nav.entrance337[0]){
   if(nav.rooms369.some(([name])=>label==='D Deck · '+name))return 'Out to the starboard alley · aft to the forward staircase'
   if(nav.rooms363.some(([name])=>label==='D Deck · '+name))return 'Out to the first-class alley · aft to the Grand'
   if(/D-[1-8] · First-class cabin/.test(label))return 'Aft to the crossway · take either alley to the Grand'
   if(/D-(9|10|11|12|38|39) · First-class cabin/.test(label))return 'Forward to the crossway · aft to the Grand'
   if(label.includes('First-class cabin'))return 'Leave by the alley door · turn aft towards the Grand'
   if(label.includes('Forward crossway'))return 'Both alleys lead aft to the Grand · starboard alley for racquets'
   if(label.includes('First-class side passage'))return 'Inboard to the alley · aft to the Grand'
   if(label.includes('Racquets stair head'))return 'Forward down to E · either alley aft to the Grand'
   if(s<25.88)return pos.x<0?'Aft past D-40 · cross at the baths for racquets':'Aft past D-41 · turn inboard for the racquets stair'
   if(Math.abs(pos.y+26.38)<=.5)return pos.x>5.42?'Port for the racquets stair · aft to the Grand':'Starboard for the racquets stair · aft on either side to the Grand'
   if(pos.x<0)return 'Aft then inboard through the arch to the Grand · cross for racquets'
   return 'Aft then inboard through the arch to the Grand · forward for racquets'
 }
 if(pos.level==='CourtE')return 'Aft for the stair to D · forward and inboard to descend to spectators'
 if(pos.level==='Gallery')return 'Across to port for gallery · down behind gallery to court · forward to climb'
 if(pos.level==='Racquet')return 'Aft door on port side · climb to starboard for spectators'
 if(pos.level==='8')return 'Turn to starboard for F Deck or aft for E Deck'
 if(pos.level==='e'&&s>q.grandCurves.lower.foot)return 'Centre stair up to D Deck · port stair down to the baths'
 if(pos.level==='Bath'){
   if(s<q.passage.bathPassage[2])return 'Aft door by the showers · straight on for the baths or turn to port for the stair'
   if(s<q.passage.bathUpperF)return 'Two sliding doors aft · stair to port, bath side passage to starboard'
   if(pos.x<q.turkish.lining)return 'Sliding door forward for the pool · cooling to starboard · stairs to port'
   if(s<q.turkish.breaks[3]){
     if(pos.x>q.turkish.lane[1])return 'Return to port to reach the side passage'
     if(pos.x>q.turkish.lane[0])return 'Pool forward through the sliding door · cooling to port · temperate room aft'
     return 'Stair lobby to port · side passage to starboard near the forward end'
   }
   return 'Forward to the stair lobby · aft to the temperate and hot rooms'
 }
 if(pos.level==='ER'){
   const [K,L,M]=q.plant.limits
   if(s<K)return 'Side doors in the transverse passages lead to bunkers · ladders beside the firing floors'
   if(pos.x< -8&&pos.x> -10.6&&s>=123.5&&s<=129.76)return 'Pass outboard of the paired pumps · step inboard before the square tank'
   if(pos.x< -8&&s>130.10&&s<140.61){
     if(s>140.23)return 'Cross behind the after machine here · both aisles lead forward'
     if(pos.x> -9.3)return 'Keep between the beds and pillars · turn to port at the aft rail'
     return 'Walk forward to the pumps · the narrow turn behind the after machine leads inboard'
   }
   if(pos.x>8&&s>129.7&&s<140.61){
     if(s>134.40)return 'Cross between the two pairs or behind them · return forward on the inner side of the condenser'
     if(s>133.5)return 'Aft to the paired pumps · forward between the auxiliary drives and pillars'
     return 'Pass between the paired pumps and condenser drives · turn outboard behind them'
   }
   if(s<(pos.x<0?130.10:129.71)&&a>8){
     if(s>123.10)return 'Walk forward along the pumps · turn inboard before the forward bulkhead'
     if(s<122.4)return 'Walk aft to the cross passage · turn inboard toward the engines'
     return 'Go inboard to the central aisle · the wing platform layout is inferred'
   }
   if(s<L){
     for(const [side,[x,foot]] of [['port',q.plant.stair],['starboard',q.plant.stairAft]]){
       if(Math.abs(pos.x-x)<.65&&s>=foot-1.35&&s<=foot)return 'Climb aft on the '+side+' stair to the engine controls'
     }
     return 'Gallery stairs forward on port and aft on starboard · boilers forward · turbine aft'
   }
   if(s<M)return 'Forward to reciprocating engines · follow the starboard aisle aft to the dynamos'
   if(s>nav.plantGates[8][2]&&pos.x<0)return 'Port access unresolved · select Shaft tunnel N to O for the starboard route'
   if(s>footStart)return 'Inspection only · P is sealed · return forward to the steering gear cutaway'
   if(s>nav.plantGates[9][2])return 'Aft beside the centre shaft to inspect P · forward to bulkhead O'
   if(s>nav.plantGates[8][2])return 'Follow the starboard side of the centre shaft · return forward via N'
   return 'Forward through M to turbine room · aft through N to shaft tunnel'
 }
 if(pos.level==='EP'&&wing573(pos.x,-pos.y))return 'Inspection only · access unknown · leave via Viewpoints'
 if(pos.level==='EP')return -pos.y>158?'Descend the starboard stair aft to the generating sets':'Forward down the port stair · aft flight descends forward on starboard'
 if(label==='C Deck · Starboard surgery landing')return 'Hospital stairs forward · promenade aft · Grand via alley'
 if(pos.level==='C'&&s>=15.24&&s<157.85&&label.startsWith('C Deck · ')&&!/port suite study|cabin alley/.test(label)){
   if(label.endsWith('doctor bedroom'))return 'Through the doctor’s room to the starboard alley · forward to the after Grand'
   if(s>=136.2)return 'Follow the passage forward to the after Grand · continue forward for the other staircase'
   if(s>=129)return 'Return inboard to the after Grand · forward for the cabin passages'
   if(s>=q.publicA.forward[0])return 'Return to the passage · Grand Staircases at both ends'
   if(s>=48)return 'Return inboard to the forward Grand · side passages lead aft to the after Grand'
   return 'Follow the cabin passage aft to the forward Grand Staircase'
 }
 if(label.includes('port suite study'))return 'Inboard to the cabin alley · connecting doors open for inspection'
 if(label.includes('reading'))return 'Leave on the starboard side · turn aft for the lounge'
 if(label.includes('starboard gallery'))return 'Reading room to port · continue aft into the lounge'
 if(label.includes('first-class lounge'))return 'Forward on starboard to the reading room · aft on port to the after Grand'
 if(label.includes('bar lobby'))return 'Return through the lounge for the port gallery'
 if(label.includes('port gallery'))return 'After Grand ahead going aft · forward to the lounge'
 if(label.includes('smokeroom'))return 'Service access · port side to the smoking room and verandah'
 if(label.includes('smoking room'))return 'Forward on either side to the after Grand · aft on port to the verandah'
 if(label.includes('verandah café')&&pos.x<0)return 'Forward through the drum to the smoking room · aft to the promenade'
 if(label.includes('verandah café'))return 'Return aft through the opening to the promenade and boat deck ladders'
 if(label==='Boat Deck · wing cab')return 'Return inboard along the bridge wing to the wheelhouse'
 if(label==='Chart room'||label==='Pilot’s room')return 'Return forward through the doorway to the wheelhouse'
 if(label.startsWith('B Deck · Stair locker'))
   return 'Side locker toward the bow · cross between the cabin alleys behind the stair'
 if(label.startsWith('B Deck · Return locker'))return 'Step forward to the stewards’ crossing · both cabin alleys are open'
 if(label.startsWith('Crew stair'))return pos.level==='w'?'Cross to starboard to climb · exit port to E passage':'Climb from port · descend from starboard · walk around the aft rail to change sides'
 if(label.includes('Grand Staircase'))return 'Turn outboard to go up or take the centre flight down'
 if(label.includes('open promenade return'))return 'First class forward · second-class promenade outboard'
 if(label.includes('cabin alley')&&s>136)return 'Forward to after Grand · class division ahead going aft'
 if(label.includes('cabin alley'))return 'Forward and after Grand Staircases at either end'
 if(pos.level==='d'&&s>=59.75&&s<107.44)return 'Forward to the Grand · pass either side of the uptake'
 if(pos.level==='j'&&s>=176.03){
   if(label.includes(' inner ')&&label.includes('Second-class cabin'))return 'Return to the crossing · turn outboard for either alley · forward to the staircase'
   if(/^D Deck · Second-class (bath|cabin)/.test(label))return 'Return through the door · inboard to the alley and forward to the stair'
   if(a>4.25)return 'Back inboard to the alley · forward for the second-class stair'
   if(Math.abs(s-193.43)<.40)return 'Cross between hatches 5 and 6 · forward on either side to the staircase'
   if(a>=2.9)return s<178.25?'Aft then inboard for the staircase':'Forward to the staircase · cross between hatches 5 and 6'
   return 'Forward for dining · outboard for the alleys · aft to the stairs'
 }
 if(label.includes('second-class smoking'))return 'Forward doors lead to the B Deck stair and promenade'
 if(label.includes('second-class library'))return 'Use either end of the library to reach a staircase'
 if(label.includes('second-class dining'))return 'Centre aisle aft to the after staircase · forward around the lift'
 if((pos.level==='B'||pos.level==='d')&&Math.abs(pos.x-nav.spiral.x+nav.spiral.path)<.87&&Math.abs(s-nav.spiral.s)<2.9)
   return pos.level==='B'?'Walk forward into the spiral to descend to D':'Walk aft into the spiral to reach the B Deck restaurant pantry'
 if(pos.level==='d'&&a>8.4&&s>=107.436&&s<124.51)
   return 'Inboard to the first-class pantry · cross beside either end of the forward dresser'
 if(label.includes('Medical passage'))return 'Aft then port to the second-class service lobby'
 if(label.includes('Stores passage'))return 'Inboard to the pantry passage'
 if(nav.service48.some(([,name])=>label==='D Deck · '+name))return 'Return through the door to the service passage'
 if(label.includes('shared galley'))return 'Port passage aft to second class · both forward doors lead to the first-class pantry'
 if(label.includes('first-class pantry'))return 'Forward to the saloon · aft to the galley · service stair on port side of casing'
 if(label.includes('scullery'))return 'Port door to the shared galley'
 if(label.includes('pantry return'))return 'Starboard to the pantry · forward to the galley'
 if(label.includes('second-class pantry'))return 'Aft through the lobby to the dining saloon · port to the galley passage'
 if(label.includes('second-class service'))return 'Aft through the serving door to the dining saloon'
 if(label.includes('restaurant kitchen'))return 'Starboard into the pantry · aft to the restaurant return'
 if(label.includes('restaurant pantry'))return 'Port to the kitchen · aft through the waiters’ door'
 if(pos.level==='B'&&label.endsWith(' · inferred')&&s>175)return 'Return forward through the smoking room for the second-class staircase'
 if(pos.level==='B'&&label.endsWith(' · inferred')&&s>=136.2)return 'Return to the service aisle · aft for the restaurant'
 if(pos.level==='B'&&s>=136.2&&s<154.6)return 'Forward via reception to the after Grand · café to starboard'
 if(pos.level==='B'&&s>=129&&s<136.2&&a>=7.35)return 'Follow the short passage forward and turn inboard to the after Grand'
 if(pos.level==='B'&&label.includes('Wardrobe B-'))return 'Exit through the bedroom and follow the vestibule inboard'
 if(pos.level==='B'&&s>=79.84&&s<129&&label.endsWith(' · inferred'))
   return 'Return to the passage · forward and after Grand Staircases at opposite ends'
 if(pos.level==='B'&&s>=79.84&&s<129&&a>=4.62)return 'Go inboard for the passage between the two Grand Staircases'
 if(pos.level==='B'&&s>=59.75&&s<64.6&&a<4.62)return 'Aft through either baize door to the after Grand · forward for the lifts'
 if(pos.level==='B'&&s>=64.6&&s<129&&a<4.62&&(a>2.45||s<114.8))
   return a<3.30?'Cross passage · either side leads to both Grand Staircases':'Forward Grand toward the bow · after Grand toward the stern · open the baize doors at each end'
 if(label.includes(' Grand · ')){
   if(pos.level==='B'&&s<51)return 'Forward through the baize door for cabins · aft past the lifts for the Grand Staircase'
   if(pos.level==='B'&&s>120)return 'Forward through either baize door to the forward Grand · aft on starboard to the restaurant and café'
   if(pos.level==='d')return 'Aft to reception and dining · side flights down to E'
   if(pos.level==='C'&&s<q.publicA.forward[0])return 'Aft via either alley to the after Grand · offices to starboard'
   if(pos.level==='A')return s<q.publicA.forward[0]?'Starboard passage aft to reading room and lounge':'Port gallery forward to lounge · smoking room on both sides aft'
   if(pos.level==='T')return 'Walk alongside the opening and turn inboard to descend'
   if(pos.level==='e')return 'Centre stair up · for baths go forward on port, then descend toward starboard under the landing'
   if(pos.level==='C'&&s>120)return 'Face forward and climb the broad centre stair'
   return 'Centre flight up · side flights down'
 }
 if(['o','p','q','r'].includes(pos.level))return 'Cross to the opposite flight and turn back'
 if(['j','k','l','n'].includes(pos.level)){
   if(pos.level==='l'&&s<170)return 'Second-class cabins · follow the alley to the forward second-class stair'
   if(pos.level==='n')return 'Lowest landing · return up the stair'
   return s<170?'Port down · starboard up':'Starboard down · port up'
 }
 if(pos.level==='z')return 'Port pair down aft · starboard pair down forward'
 if(pos.level==='m')return s<q.passage.dining[0]?'Starboard stairs up to E · sliding doors aft beside the stairs':'Port stairs up to E · sliding doors forward beside the stairs'
 if(pos.level==='E'&&Math.abs(s-14.32)<1.3716&&Math.abs(pos.x)>7.83)return 'Gangway closed · return inboard to the stairs and cross passage'
 if(pos.level==='E'&&s>13.6&&s<15.19&&Math.abs(pos.x)<3.81)return 'Starboard · turn aft for the cabins and lifts · port for Scotland Road'
 if(pos.level==='E'&&s>13.6&&s<21.52&&pos.x>5.9)return 'Aft through the starboard passage · forward for the stairs to D'
 if(pos.level==='E'&&s>=15.24){
   if(Math.abs(s-163.32)<1.37)return 'Cross passage · second class inboard · gangway closed outboard'
   if(pos.x>0)return 'Starboard alley · forward Grand and both second-class stairs'
   if(Math.abs(s-94.5)<5)return 'Inboard to third-class dining stairs'
   if(s>173&&s<180.76&&pos.x>=-4.50&&pos.x<=-2.90)return 'Continue aft to the second-class stair on the inboard side'
   if(Math.abs(s-181.42)<=.66&&pos.x>=-4.50&&pos.x<=-2.90)return 'Turn inboard here for the second-class stair'
   // The temporary turn beyond No. 6 leads to the existing third-class entrance.
   if(s>195.85&&s<199.91&&pos.x>=-4.16&&pos.x<=-2.90)return 'For the third-class entrance, go aft to the end and turn to port'
   if(s>=198.87&&s<202.52&&pos.x>=-6.70&&pos.x< -4.16)return 'Aft for the entrance · turn inboard at the bend to go forward'
   if(s>187)return 'Aft to third-class entrance · forward to second-class stairs'
   return 'Working passage · forward Grand, dining and second-class doors inboard'
 }
 if(pos.level==='N'||pos.level==='h')return 'Walk forward beside the stair and turn aft to descend'
 if(pos.level==='E'&&s>0&&pos.x>0)return 'Starboard landing · return to D'
 if(pos.level==='E'&&s>0)return 'Port · aft to the working passage or forward around the stair to descend'
 if(pos.level==='E'||(pos.level==='f'&&s<0))return 'Pass inboard of the stair and face forward to descend'
 if(['f','g','i'].includes(pos.level))return 'Lowest landing · return up the stair'
 if(pos.level==='B'&&s>=64.6&&s<79.84&&Math.abs(pos.x)<9.63)return 'Suite alley inboard · private promenade through the sitting room'
 if(pos.level==='B'&&s>q.privateB[0]&&s<q.privateB[2])return 'Inspection walk · private promenade aft, boarding entrance forward'
 if(pos.level==='U'&&s>=14.72)return 'Forward around the stair rails · both sides lead down to E'
 if(pos.level==='U')return 'D promenade · up forward on either side · down aft or forward starboard'
 if(pos.level==='V'&&s>=q.lower.aftRooms[0]&&s<203.30&&a<2.74)return 'Waiting room forward to port · surgery forward to starboard · stairs aft'
 if(pos.level==='V'&&s<q.lower.aftRooms[0]){
   if(a<q.lower.aftRooms[1])return (pos.x<0?'Surgery to starboard':'Waiting room to port')+' · aft to the stair hall'
   return 'Return aft to the stair hall · no through route past No. 6 hatch'
 }
 if(pos.level==='V'&&s>=217)return 'Forward through the door · turn inboard beside the ladder casing and continue to the after stair'
 if(pos.level==='V'&&s>212.1)return 'Return forward beside the centre enclosure · the peak ladder is separate'
 if(pos.level==='V'&&s>209.32&&s<211.40&&a<2.3)return 'Outboard to the sanitary passage · forward via the side return to the stairs'
 if(pos.level==='V'&&s>209.32)return 'Cross behind the baths near the centre · outboard and forward to the stair doors'
 if(pos.level==='V'&&a>4.40)return 'Inboard door to the stair landing · aft to the sanitary passage'
 if(pos.level==='V')return 'Side doors aft lead to the sanitary passage · stairs forward down to E, aft up to C'
 if(label==='C Deck · Lamp room')return 'Leave by the aft door to the forward well'
 if(pos.level==='L'&&s< -26.8)return 'Aft through the starboard door · keep clear of the hatch cover'
 if(pos.level==='L'&&s< -15.65)return 'Forward between the engines · starboard for the stores · aft around No. 1 to the well'
 if(pos.level==='L'&&Math.abs(s+7.27)<.8&&a>4.315&&a<8.4)return 'Face forward at the inboard stair for D Deck · crew passage aft to the well'
 if(pos.level==='L'&&label==='C Deck · Forward well hospital lights')return 'Between No. 2 hatch and the two crew hospitals · enter either side passage'
 if(pos.level==='L'&&label.startsWith('C Deck · No. 1 hatch grating'))return 'Look down to the covered hatch on G Deck · follow the side passage aft'
 if(pos.level==='L'&&label.startsWith('C Deck · '))return 'Crew passage aft to the forward well · keep clear of No. 1 hatch'
 if(pos.level==='L')return 'Third class · forward down to D, aft to the well'
 if(pos.level==='M')return 'Cross forward of the lift · port up to B, starboard down to C'
 if(pos.level==='C'&&s<166&&a<8.85)return 'Port down to D · starboard up to B · side doors to promenades'
 if(pos.level==='B'&&s<164.6&&s>161.4&&a<3)return 'Port down to C · starboard up to Boat Deck'
 if(pos.level==='I')return 'Cross to the other flight and turn forward'
 if(pos.level==='C'&&s<182.82&&a>7.25)return 'Second class · aft to the well or inboard to the B Deck stair'
 if(pos.level==='C'&&s<183.3)return 'Aft entrance · port up to B · starboard down to D'
 if(pos.level==='R')return 'Compass stair · approach from aft between the skylight and platform'
 if(pos.level==='Q')return 'Compass platform · descend facing aft'
 if(pos.level==='S')return 'Steps at both ends, either side of the centreline'
 if(ladder(pos))return ladder(pos).level==='F'||pos.level==='A'?'E · Climb crew ladder':'Walk toward the ladder to descend · E also works'
 if(pos.level==='F')return 'Crew inspection · return to either forward ladder beside the collapsibles'
 if(pos.level==='W'&&s< -25&&a<1)return 'Pass beside the hook and walk between the windlasses'
 if(pos.level==='W'&&s< -4&&s>= -20)return 'Follow the breakwater outboard and round its end to reach the stairs'
 if(pos.level==='C'&&s<186&&a>9.8)return 'Third-class well · raised gate to second-class promenade'
 if(pos.level==='W'&&s>=0&&s<5&&a>5.89&&a<7.15)return 'Third class · through the doorway to D Deck'
 if(pos.level==='W'&&s>5)return 'B Deck · single port stair, left when facing the bow'
 if(pos.level==='B'&&s>18.12&&s<55.70&&(a<9.53||s>26.08)){
   if(s>48&&s<52.29){
     const room=forwardRoom(pos.x,s)?.[0]
     if(room?.startsWith('Wardrobe room · '))return 'Outboard through '+(pos.x<0?'B-42':'B-43')+' · turn aft for the passage'
     if(room==='B-42'||room==='B-43')return 'Forward recess for the window · inboard for the wardrobe · aft for the passage'
   }
   if(label.endsWith(' · inferred'))return 'Return to the passage · forward for the open deck, aft for the Grand Staircase'
   if(s>=48)return 'Go inboard to the lifts · forward through the baize door for the open deck'
   if(s>27)return a>4.36?'Go inboard to the main passage':'Aft through the baize door for the Grand Staircase · forward for the open deck'
   if(s>24.8&&a>7.8)return 'Turn aft into the short recess for '+(pos.x<0?'B-16':'B-17')
   return 'Forward to the open deck · outboard at the aft crossing for B-16 or B-17'
 }
 if(pos.level==='B'&&s<26)return 'Bow · single port stair to the well. A Deck · climb aft on either side'
 if(pos.level==='A'&&a>10.75&&s<27.35)return s<24?'Go aft to the gap between flights · turn inboard for B Deck':'Bow · turn inboard between flights, then forward down to B'
 if(pos.level==='A'&&a>10.5&&s>161)return 'Turn inboard before the crane, then aft to the crew ladder'
 if(pos.level==='A'&&a>10.5&&s>105&&s<114)return 'Stern · turn inboard and climb forward to Boat Deck'
 if(pos.level==='A'&&a>10.5)return 'Viewpoints · guided walks to the bow and stern'
 if(pos.level==='T'&&s>165&&a>7)return 'Go inboard of the rigging, then forward to the second-class stairs'
 if(pos.level==='A'&&s<27.35)return 'Forward landing · aft to Boat Deck, forward to B'
 if(pos.level==='A'&&s>165)return 'Stern · crew ladders up on either side, or stairs back amidships'
 if(pos.level==='T'&&s>155&&s<165)return 'Second class · enter from either side to descend to B'
 if(['H','J','K'].includes(pos.level))return 'Turn around the lift · no exit to A Deck'
 if(pos.level==='B'&&s>179&&a>9.8)return 'Raised gate · second-class promenade to third-class well'
 if(pos.level==='B'&&s>155)return 'Follow the side promenades aft to the well stairs'
 if(pos.level==='P'&&s>212)return 'Docking bridge · stair on the starboard side, facing forward'
 if(pos.level==='C')return 'Poop deck · walk aft between the cranes and hatches'
 return ''
}

// Opposing views of the same openings, independent of the promenade screen.
for(const [id,label,x,s,yaw] of [
 ['ARCH233','Gallery · arch from inside',5.35,60.7,Math.PI/2],
 ['OUT233','Promenade · gallery arch',8.15,60.7,-Math.PI/2],
 ['SMOKE233','Smoking room · out through the bay',7.64,151.4356,Math.PI/2],
 ['BAY233','Promenade · into the smoking room',10.91,151.4356,-Math.PI/2]
]){
 views.push([label,x,-s,yaw,-.085,'A'])
 shortcuts.push(id)
}

views.push(['D Deck · paired lights behind the port screen',-11.5,-72.9,-Math.PI/2,.15,'d'])
shortcuts.push('PORT237')

for(const [id,title,x,s,k,yaw,pitch] of [
 ['ARCH241','Boat Deck · forward Grand windows',-6.2,52.88,'T',-Math.PI/2,-.06],
 ['RETURN241','Boat Deck · looking into the Grand entrance',9,51.10,'T',-Math.PI/2,-.08],
 ['FAN258','D Deck · saloon sideboard',5.85,76.7,'d',-Math.PI/2,-.10],
 ['MESS282','Boat Deck · Officers’ mess',5.89,112.72,'T',0,-.14],
 ['BATH277','E Deck · port descent to the baths',q.bathStair[2]-q.bathStair[3]/2,eCross,'e',0,-.56],
 ['ELECTRIC322','F Deck · Electric bath',10.72,55.31,'Bath',1.74,-.31],
 ['DPORT333','F Deck · D bulkhead sliding door',-3.7846,23.56,'f',0,-.42],
 ['BATH327','F Deck · outer watertight door',9.4869,55.44,'Bath',0,-.44],
 ['BATH305','F Deck · sliding door to the bath passage',3.18,57.19,'Bath',-.27,-.24],
 ['LOBBY277','F Deck · baths landing',3.5,q.bathStair[0],'Bath',-Math.PI/2,.15],
 ['PORT259','E Deck · port crew side light',-12.063,103.664,'E',-1.6891,.11537],
 ['SALOON418','D Deck · starboard dining aisle',5,75,'d',Math.PI,-.15],
 ['DOORS273','D Deck · glazed saloon entrance',5,71,'d',Math.PI,-.15],
 ['AXIS269','A Deck · forward Grand landing',0,63.17,'A',0,-.15],
 ['ENDS270','D Deck · aft dining bays',9.6,106.1,'d',1.84,.05],
 ['BAY271','B Deck · B-72 partition',-10.5,101.1,'B',-1.0,-.06],
 ['LEAD266','D Deck · leaded dining bay',11.1,103,'d',Math.PI/2,.16],
 ['PROM267','A Deck · port walk by the uptake',-4.2,68.9,'A',-.46,-.10],
 ['VEST268','A Deck · port Grand vestibule',-7.62,67.10,'A',0,-.11],
 ['PORT263','E Deck · Scotland Road side light',-12.20,126.10438,'E',-1.434297,.108071],
 ['PORT264','F Deck · forward shampoo room light',12.30,61.55774011,'Bath',1.26217283,.08569773],
 ['PORT260','F Deck · forward third-class bunks',-8.30,15.71973,'f',-1.4485,-.07233],
 ['PORT255','F Deck · assistant engineer’s side light',12,120.45,'l',1.52205,-.14125],
 ['PORT250','D Deck · D-37 after sidelight',12.29,48.25,'d',Math.PI/2,.10],
 ['PORT251','F Deck · third-class stewards',-11.5,116.866,'m',-1.5057,.0034],
 ['RACK252','C Deck · C-28 luggage rack',-7.915,41.90,'C',-2.24,.04],
 ['PORT245','E Deck · starboard cabin light',12.1,92.95,'E',Math.PI/2,.13],
 ['PORT246','F Deck · engineering officers’ sidelight',-12.18,122.15,'l',-Math.PI/2,-.155],
 ['PORT247','C Deck · third-class stern light',7.5,210.2,'C',Math.PI/2,.11],
 ['BERTH248','C Deck · C-20 transverse berth',-10.13,33.52,'C',-.74,-.35],
 ['PORT244','E Deck · second-class side light',12.10,80.25,'E',Math.PI/2,.14]
]){
 views.push([title,x,-s,yaw,pitch,k])
 shortcuts.push(id)
}
for(const [name,a,b,l,r] of nav.house289.rooms){
 // Aim the four forward starts between their two lights, including
 // the narrow inner pair beside the alley. Keep each surveyed floor point.
 const x=(l+r)/2,s=(a+b)/2,hand=Math.sign(x)
 const mid=hand*(Math.abs(x)<3.05?(1.13+2.68)/2:(5.99+7.58)/2)
 const yaw=a===22.1?Math.atan2(mid-x,s-a):hand*Math.PI/2
 views.push(['A Deck · '+name+' · room volume',x,-s,yaw,a===22.1?.055:-.16,'A'])
 shortcuts.push(name)
}
for(const [id,title,x,s,yaw] of [
 ['ALLEY289','Forward cabin alley · port',-3.75,51.45,0],
 ['ACROSS289','Second cross passage',3.75,48.1738,-Math.PI/2],
 ['PORT295','Port promenade beside No. 2 casing',-4.2,72.7,-.44],
 ['HOUSE289','Grand Staircase to staterooms',-4.12,60.92,0]
]){
 views.push(['A Deck · '+title,x,-s,yaw,-.085,'A'])
 shortcuts.push(id)
}
views.push(['D Deck · Port arch from the lift landing',-2.1,-50.7,-Math.PI/2,-.09,'d'])
shortcuts.push('DARCH337')
views.push(['D Deck · D-41 beside the racquets stair',4.38,-22.48,-.04,-.48,'d'])
shortcuts.push('D41')
views.push(['D Deck · D-40 beside the forward crossway',-4.30,-22.805,.04,-.48,'d'])
shortcuts.push('D40')
for(const [key,,s,x] of nav.cross353){
 // Face port from both ends to show a lined light and the through view.
 views.push(['D Deck · Forward crossway '+key,x,-s,-Math.PI/2,-.11,'d'])
 shortcuts.push('CROSS353'+key)
}
for(const [name,,,,,,,x] of nav.rooms357){
 const k=Math.sign(x)
 views.push(['D Deck · '+name+' beside the centreline',1.21*k,-21.44,Math.atan2(.68*k,-1.46),-.28,'d'])
 shortcuts.push(name.replace('-',''))
}
views.push(['E Deck · Port working passage by the aft third-class cabins',-3.70,-172.75,-.55,-.14,'E'])
shortcuts.push('LANE393')
views.push(['Orlop · Baggage to mail room',-1.68,-17.32,Math.PI/2,-.20,'Baggage'])
shortcuts.push('MAIL530')
views.push(['Orlop · Mail bags and parcels beside the baggage door',1.68,-17.32,-Math.PI/2,-.20,'Mail'])
shortcuts.push('PARCEL530')
for(const hand of [-1,1]){
 views.push(['C Deck · No. 1 hatch grating · '+(hand<0?'port':'starboard'),hand*2.41,13.75,-hand*(Math.PI/2+.06),-1.24,'L'])
 shortcuts.push(hand<0?'GRATE528P':'GRATE528S')
}
views.push(['E Deck · Port working passage at bulkhead N',-3.70,-175.2,Math.PI,-.12,'E'])
shortcuts.push('EN543')
views.push(['E Deck · Port sliding door at bulkhead N',-3.70,-175.89,Math.PI,-.12,'E'])
shortcuts.push('EN544')
views.push(['C Deck · No. 2 hatch ventilation grating',-3.44,-3.06,Math.PI/2,-.89,'W'])
shortcuts.push('GRATE546')
views.push(['E Deck · Port working passage at bulkhead O',-3.36,-192.25,Math.PI,-.12,'E'])
shortcuts.push('EO545')
views.push(['E Deck · Port sliding door at bulkhead O',-3.429,-192.35,Math.PI,-.12,'E'])
shortcuts.push('EO551')
views.push(['E Deck · Starboard approach to bulkhead N',3.74,-175.89,Math.PI,-.12,'E'])
shortcuts.push('ENS550')
views.push(['G Deck · No. 6 hatch cover from port',-3.08,-197.436,Math.PI/2,-.41,'i'])
shortcuts.push('HATCH559')
views.push(['G Deck · Landing above the afterpeak',-.51,-212.22,2.56,-.97,'i'])
shortcuts.push('PEAK561')
views.push(['Turbine room · Fitted ladder to E Deck',nav.escape565[0],-nav.escape565[2],Math.PI/2,.53,'ER'])
shortcuts.push('TURBINE565')
views.push(['E Deck · Turbine casing door',-2.13,-145.8,Math.PI,-.14,'E'])
shortcuts.push('TURBINEDOOR565')
views.push(['E Deck · Fan store from the working alley',-4.1,-150.06,Math.PI/2,-.12,'E'])
shortcuts.push('FAN569')
views.push(['No. 5 · Closed casing by the brine coils',-1.32,-191.67,3.63,-.15,'AftStore'])
shortcuts.push('CASING571')

views.push(['No. 2 pump room · side door at J',3.15,-107.98,-Math.PI/2,-.18,'ER'])
shortcuts.push('PUMP578')
views.push(['No. 6 pump room · side door at E',3.15,-36.84,-Math.PI/2,-.18,'ER'])
shortcuts.push('PUMP579')
views.push(['No. 3 pump room · side door at H',3.15,-89.87,-Math.PI/2,-.18,'ER'])
shortcuts.push('PUMP583')
views.push(['No. 1 · Four bullseyes above the cargo grating',1.60,11.58,0,-.476,'W'])
shortcuts.push('BULL580')
views.push(['Engine room · after gallery stair',1.365,-130.85,Math.PI,.49,'ER'])
shortcuts.push('EST581')
views.push(['No. 5 pump room · side door at F',3.15,-55.22,-Math.PI/2,-.18,'ER'])
shortcuts.push('PUMP586')
views.push(['No. 4 · forward ash ejector',-7.84,-59.8124,.208,-.901,'ER'])
shortcuts.push('ASH588')
views.push(['No. 6 · port ash hopper at E',-7.84,-34.8656,3.0975,-.823,'ER'])
shortcuts.push('ASH591E')
views.push(['No. 3 · port ash hopper at H',-7.07,-86.9364,Math.PI,-.795,'ER'])
shortcuts.push('ASH591H')
views.push(['No. 2 · offset ash hoppers at J',-5.29,-105.2244,Math.PI,-.745,'ER'])
shortcuts.push('ASH591J')
views.push(['No. 4 · aft starboard bunker slide',10.82,-69.5628,Math.PI,-.23,'ER'])
shortcuts.push('COAL593')
views.push(['No. 4 · stokehold order receiver',.05268,-69.5628,0,1.042,'ER'])
shortcuts.push('ORDER597')
views.push(['Orlop · No. 2 cargo or motor cars',0,6.6,Math.PI,.09,'Motor'])
shortcuts.push('MOTOR601')
views.push(['F Deck · No. 6 cargo hatch from starboard',3.08,-197.14,-Math.PI/2,-.43,'h'])
shortcuts.push('HATCH602')
views.push(['E Deck · No. 6 hatch from the working passage',-3.36,-196.75,Math.PI/2,-.40,'E'])
shortcuts.push('HATCH605')
views.push(['D Deck · Third-class waiting room by No. 6',-1.35,-200.04,-.55,-.81,'V'])
shortcuts.push('WAIT608')
views.push(['D Deck · Third-class surgery by No. 6',1.29,-199.94,-.30,-.79,'V'])
shortcuts.push('SURGERY608')
views.push(['No. 6 cargo trunk through D from E',-3.36,-197.14,Math.PI/2,.82,'E'])
shortcuts.push('HATCH608')
views.push(['D Deck · No. 3 bunker hatch',4.45,-7.8,-2.13,-.40,'U'])
shortcuts.push('BUNKER610')
views.push(['Orlop · Specie room',1.78,-8.9,-.15,-.33,'Specie'])
shortcuts.push('SPECIE612')
views.push(['D Deck · Hospital stair to surgery',9.015,-150.84,Math.PI,.48,'d'])
shortcuts.push('CLINIC613')
views.push(['C Deck · Hospital stair down to D',9.015,-155.53,0,-.78,'C'])
shortcuts.push('STAIR613')
views.push(['C Deck · Surgery off the hospital stair',11.38,-155.53,-1.57,-.25,'C'])
shortcuts.push('ROOM613')
views.push(['C Deck · Bunker hatch grating',3.34,-9.10,-Math.PI/2,-.762,'W'])
shortcuts.push('GRATE615')
views.push(['Orlop · Mail hold · Registered sacks',6.90,-17.32,Math.PI/2,-.6771,'Mail'])
shortcuts.push('MAIL617')
views.push(['C Deck · Forward well hospital lights',3.59,.40,-1.43,.02,'L'])
shortcuts.push('RECESS616')
views.push(['C Deck · Hospital stair and alley doors',10.30,-161.40,-.49,-.14,'C'])
shortcuts.push('RETURN618')
views.push(['No. 2 · starboard ash discharge at J',7.90,-105.2244,3.00,-.77,'ER'])
shortcuts.push('ASH620')
views.push(['G Deck · Registered letters · Open bags',8.95,-13.53,-Math.PI/2,-.68,'g'])
shortcuts.push('BAGS621')
views.push(['G Deck · Sea post office · Facing slips',8.63,-18.23,0,-.67,'g'])
shortcuts.push('SLIPS621')
views.push(['Orlop · No. 1 cargo',0,19.5,Math.PI,-.24,'Tween'])
shortcuts.push('TWEEN622')
views.push(['C Deck · Covered promenade windows',11.95,-162.69,Math.PI/2,0,'C'])
shortcuts.push('LIGHT623')
views.push(['Shaft tunnel · O forward controls',1.5087,-192.88,Math.PI,-.26,'ER'])
shortcuts.push('GEAR624')
views.push(['Orlop · No. 2 frame at 101 forward',6.04,-.9,2.39,-.14,'Motor'])
shortcuts.push('WEB626')
views.push(['No. 2 · Port side below the Orlop',-3.29,-.9,-1.89,.53,'Cargo'])
shortcuts.push('BILGE626')
views.push(['C Deck · Forward cabin windows from the well',3.6576,-12.35,-2.656316,.027326,'W'])
shortcuts.push('WELL627')
views.push(['Orlop · Forepeak store and air pipe',0,28.55,-.609,-.31,'Peak'])
shortcuts.push('PEAK628')
views.push(['C Deck · Forepeak stores and tank exhaust',0,30.8,-2.006,-.52,'L'])
shortcuts.push('VENT628')
views.push(['Orlop · Forepeak store scuttle and knees',0,28.55,-2.866,.455,'Peak'])
shortcuts.push('BEAM631')
views.push(['No. 6 · Starboard frame under the hatch',2.98,-196.28,2.61,.06,'AftStore'])
shortcuts.push('WEB632')
views.push(['No. 2 · Brackets at bulkhead C',1.8970625,-4.2,Math.PI,.96,'Cargo'])
shortcuts.push('STAY633')
views.push(['Orlop · Bulkhead C above the tunnel',.3794125,-5.95,Math.PI,.16,'Motor'])
shortcuts.push('CHANNEL633')
views.push(['C Deck · Port forward landing door',-11.95,-166.70,-Math.PI/2,-.15,'C'],
           ['C Deck · Starboard after landing door',11.95,-169.40,Math.PI/2,-.15,'C'])
shortcuts.push('GATE634P','GATE634S')
