// Claims are intentionally narrower than the room name. A model test
// establishes fit only. Expand the case list after reviewing each source.
const inquiry=['British inquiry · Accommodation','https://titanicinquiry.org/BOTInq/BOTReport/botRepAccomo.php']
const compartments=['British inquiry · Compartments','https://titanicinquiry.org/BOTInq/BOTReport/botRepWC.php']
const exhibit=['Court exhibit 14b · B Deck strip','https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_(page_2).jpg']
const exhibitA=['Court exhibit 14b · A Deck strip',exhibit[1]]
const love=['White Star Line · first class · Love Collection','https://shiphistory.org/first-class-deck-plan-steamship-titanic/']
const boat=['Boat Deck plan · first-class entrance','https://www.encyclopedia-titanica.org/titanic-deckplans/boat-deck.html']
const paper=['The Shipbuilder · passenger accommodation','https://www.encyclopedia-titanica.org/passenger-accommodation.html']
const plans=d=>['Comparative '+d+' Deck plan','https://titanicverein.ch/wp-content/uploads/2012/12/plan'+d.toLowerCase()+'deck.pdf']
const bathPlan=['Samuel Halpern · figure 4','https://www.titanicology.com/Titanica/LifeboatLaunchTimesList%26TrimPart1.pdf#page=9']
const wheat=['Joseph Wheat · questions 10927–34','https://www.titanicinquiry.org/BOTInq/BOTInq09Wheat01.php']
const layout='Estimated boundaries and fittings. The model dimensions are adjustable.'
const unreviewed='No individual source linked yet. Treat this assignment as provisional.'
export function evidence(place,d){
 const title=place.replace(/ · inferred store$/,' stores').replace(/ · inferred$| \(inferred\)$/,'').replace('inferred bunker','bunker')
 const items=[],links=new Map()
 function add(key,text,source){
   items.push([key,text])
   if(source)links.set(source[1],source[0])
 }
 const sheetD=['White Star Line · D Deck','https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg']
 const second=/^D Deck · Second-class (cabin [PS][1-7] · [24] berths|(cabin|bath) · (port|starboard) (M|1[AB]|2[ABC]|3[A-F]|inner forward|inner after))$/.test(title)
 const recess=title==='D Deck · Port recess · use unknown'
 const sheetE=['White Star Line · E Deck · sheet 004','https://shiphistory.org/wp-content/uploads/2022/09/love_art_004.jpg']
 const plateV=['The Shipbuilder · joint plan, Plate V','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up']
 if(title==='C Deck · Forward well hospital lights'||/^C Deck · (Port|Starboard) crew (hospital|passage)$/.test(title)){
   add('Rooms','The court plan labels two crew hospitals between the well entrances. The berth arrangements and fittings remain estimates.',['Court exhibit 14b · C Deck','https://commons.wikimedia.org/wiki/File:Deck_Views_of_RMS_Titanic_-_DPLA_-_d1f1d1cb8d7c33ec4579d41f41f74802_%28page_2%29.jpg'])
   add('Recess','Two guarded lights and stepped entrances follow the later reconstruction. The doors retain low inspection thresholds.',['Bob Read · forward well elevation','https://titanic-cad-plans.website/wp-content/uploads/2026/06/Titanic7-website.pdf'])
 }
 if(title==='C Deck · Bunker hatch grating'||title==='C Deck · No. 2 hatch ventilation grating'){
   const bunker=title.includes('Bunker')
   add('Use',bunker?'The inquiry associates this hatch with baggage, mails, specie and lower cargo.':'The inquiry places No. 2 beside the bunker hatch in the forward well.',inquiry)
   add('Cover',bunker?'The joint lies a third of the way from the forward end. The second beam position is estimated.':'Two equal banks of boards lie between side grilles. Fitting gauges are estimated.',['Bob Read · weather covers','https://titanic-cad-plans.website/wp-content/uploads/2023/06/Hatches.pdf#page='+(bunker?7:6)])
   add('View','The display exposes the gratings for inspection. The state of the coverings on the voyage remains uncertain.',['Overhead plan · sheet 3','https://titanic-cad-plans.website/wp-content/uploads/2026/12/Titanic3-website.pdf'])
 }
 if(title.startsWith('C Deck · No. 1 hatch grating')){
   add('No. 1 hatch','Symons looked down through a grating from C Deck. The view to the covered hatch below is reconstructed. The grille spacing is estimated.',['Symons · Q11365–11410','https://www.titanicinquiry.org/BOTInq/BOTInq10Symons01.php'])
 }
 if(title==='Orlop · Specie room'){
   add('Room','The joint plan places this secure store forward of No. 3 hatch. Two strips mark the possible entrance width.',plateV)
   add('Access','The inquiry names the hatch. The approach to the raised cover remains unknown. Use Viewpoints to leave.',inquiry)
   add('Shelving','An empty rack illustrates a period practice on another liner. Its presence, size and position here are uncertain.',['Guarding Gold at Sea · 1912','https://www.ggarchives.com/OT/InterestingFacts/1912-09-GuardingGoldAtSea-SteamshipsPreciousCargo.html'])
 }
 if(title==='Orlop · No. 1 cargo'){
   add('Use','The joint plan shows the cargo deck below G and a second Orlop below it. The frame pitch and linings are fitted.',plateV)
   add('Hatch','Wilding described the hold decks as permeable. A closed cover still stops the walk. No ladder position or door to the crew stairs has been verified.',['Wilding · Q20381–97','https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php'])
 }
 if(['Orlop · No. 2 cargo or motor cars','Orlop · No. 2 frame at 101 forward','Cargo inspection · No. 2','No. 2 · Port side below the Orlop'].includes(title)){
   add('Spacing','The profile shows nineteen frame spaces between B and C. Their pitch changes towards the bow. The fit holds C fixed.',['Court exhibit 14b · keel ruler',exhibit[1]])
   add('Side plates','Two short strokes per side appear on both plans. The plate shape, edge detail and connection to the side framing are estimates.',plateV)
   add('Access','The firemen’s tunnel divides the lower walk. No landing from it into No. 2 has been established.',['Wilding · exhibit 4-a','https://titanicinquiry.org/lol/depositions/wilding04.php'])
 }

 if(['Orlop · Bulkhead C above the tunnel','No. 2 · Brackets at bulkhead C','Cargo inspection · No. 2','Orlop · No. 2 cargo or motor cars'].includes(title)){
   add('Bulkhead','Wilding describes rolled stiffeners with brackets at both ends. The channel shape, side and position at C are reconstructed.',['Wilding · strengthening the bulkheads','https://www.titanicinquiry.org/lol/depositions/wilding02.php'])
   add('Interval','The trial uses 29⅞ inches from a discussion of bulkhead D. No spacing has been established for C.',['Wilding · Q20640–42','https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding05.php'])
 }

 if(title==='Orlop · No. 2 cargo or motor cars'){
   add('Use','The joint plan reserves the space for cargo or motor cars. A particular vehicle or cargo is unconfirmed.',plateV)
   add('Hatches','The court profile shows a flush Orlop and raised edges above. Closed boards and frame details are fitted. No permanent ladder is located.',['Court exhibit 14b · profile',exhibit[1]])
 }
 const firing=/^Boiler room [1-6] · firing floor$/.test(title)
 const grating=title.match(/^Boiler room ([1-6]) · (port|starboard) grating below G Deck$/)
 if(title==='Boiler room 2 · firing floor'||title==='No. 2 · starboard ash discharge at J'){
   add('Equipment','The two See’s ash ejectors were recessed in the coal bank. The guards and castings use estimated sizes.',['The Shipbuilder · Fig. 44','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n236/mode/1up'])
   add('Operation','Ash went through a low grating to a water jet. The model stops the discharge pipe at the side of the recess.',['Art Braunschweiger · ash ejectors','https://www.titanicmodel.net/uploads/4/1/6/0/41607523/titanics_ash_ejectors.pdf'])
   add('Escape','The after ladder marks do not identify a side or an Orlop landing. The two forward flights end on inspection gratings.',['Longitudinal section · Plate VI','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n322/mode/1up'])
 }
 const cavell=['Cavell · Q4194–4210, 4228–31','https://www.titanicinquiry.org/BOTInq/BOTInq05Cavell01.php']
 if(grating){
   // Measured against each wing strip at the ladder head. See check 597.
   const offset=[null,'0.27','0.33','0.48','0.69','1.01','1.24'][grating[1]]
   add('Access','The inspection grating is '+offset+' m below the local G Deck reference. The height and landing are estimates. The upper escape is a cutaway.',plateV)
 }
 if(firing||grating){
   add('Ladder transit','The ladders pass through the Orlop height. There is no confirmed intermediate landing there.',['Wilding · Q19982–87','https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding02.php'])
 }
 if(firing){
   add('Engine orders','Figure 69 shows two angled banks of four windows. The mounting, size and one receiver per firing aisle are estimates.',['Shipbuilder · Figure 69','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n257/mode/1up'])
 }
 if(title.startsWith('Boiler room 4 ·')||title==='No. 4 aft starboard bunker · fitted inspection'){
   add('Bunker access','Cavell climbed out of the after starboard bunker and descended to the firing floor, where he saw the stop signal. The bunker door and ladder he used remain unlocated.',cavell)
   add('Escape','Cavell later crossed the boilers to reach the port working passage on E Deck. The upper flights are shown in cutaway only.',cavell)
 }
 if(title==='Port wing · Inner auxiliary pumps'||title==='Starboard wing · Auxiliary condenser'){
   add('Four beds','Plate VIII shows two paired symbols beside the port feed group and two beside the starboard condenser.',['The Shipbuilder · Plate VIII','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n326/mode/1up'])
   add('Location','The machinery account places bilge and ballast pumps in the wings.',['The Shipbuilder · Machinery','https://www.encyclopedia-titanica.org/the-propelling-machinery.html'])
   add('Allocation','The inquiry identifies two ballast and two bilge pumps in this room. Bed assignments, cylinder sizes and access widths are estimates.',['Machinery report','https://titanicinquiry.org/BOTInq/BOTReport/botRepMach.php'])
 }
 if(/^Starboard wing · (Aft auxiliary pumps|Auxiliary condenser)$/.test(title)){
   add('Plan','The air pump is forward of the circulating pump. Four more paired symbols lie aft of both drives. The aisles and boundaries are fitted.',['The Shipbuilder · Plate VIII','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n326/mode/1up'])
   add('Duty','Andrews identifies the four sets aft of the condenser as sanitary pumps. That interpretation and the cylinder dimensions remain provisional.',['Andrews · October 2005, post 20','https://www.encyclopedia-titanica.org/community/threads/titanics-firefighting-equipment.17932/page-2'])
   add('Location','The machinery account places the pumps in the wings. The workshop was above the floor.',['The Shipbuilder · Machinery','https://www.encyclopedia-titanica.org/the-propelling-machinery.html'])
 }
 if(title==='Port wing · Refrigerating engines'){
   add('Orientation','Both machines show their divided wheels at the forward end on the joint plan. The positions and side clearances are fitted.',['The Shipbuilder · Plate VIII','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n326/mode/1up'])
   add('Supports','The hull description specifies widely spaced round pillars. The fitted shoes and girder reflect an interpretation of the plan symbols.',['The Shipbuilder · Hulls','https://www.encyclopedia-titanica.org/building-of-the-hulls.html'])
   add('Access','The rooms above have separate inspection views. Their entrances remain unresolved.',plateV)
 }
 if(title==='Orlop · Brine pump inspection'||title==='Orlop · Evaporator room inspection'){
   add('Rooms','The joint plan puts the brine pump room forward of the carbon dioxide evaporator room on the port side of the Orlop.',plateV)
   add('Equipment','The machinery account places three pumps and four evaporators at this level, with return tanks above. Pipe routes and dimensions are estimated.',['The Shipbuilder · Refrigeration','https://www.encyclopedia-titanica.org/refrigerating-installation.html'])
   add('Inspection','The working height is fitted to the wing section. No entrance or ladder has been located. Use Viewpoints to leave.',['The Shipbuilder · Figure 53','https://www.ggarchives.com/CVimages/OT/Titanic/TheShipbuilder/1911-Midsummer/53-SectionThroughReciprocatingEngineRoom.jpg'])
 }
 if(/^(Engine gallery · inspection platform|Turbine room · condensers)/.test(title)){
   add('Escape routes','The inquiry describes different routes up from the two engine rooms. The exact path from the turbine room remains unresolved.',['Wilding · Q19921–22','https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php'])
 }
 if(title.startsWith('G Deck · Brine return tank room')){
   add('Duty','The return tanks were on G Deck above the evaporators. Their number and dimensions are estimated.',['The Shipbuilder · Refrigeration','https://www.encyclopedia-titanica.org/refrigerating-installation.html'])
   add('Position','The joint plan shows a larger room by the shell. The model follows the clipped corner and one passage along the casing. The casing width is estimated.',plateV)
   add('Door','A mark near the after end suggests an entrance. The hinge and exact opening are fitted.',plans('G'))
 }
 if(/^(Orlop · Forepeak store|C Deck · Forepeak stores)/.test(title)){
   add('Overflow','Haines located the exhaust right forward. The pipe leads down to the tank, whose roof remains closed to visitors.',['Haines · US inquiry','https://www.titanicinquiry.org/USInq/AmInq07Haines01.php'])
   add('Air pipe','Hemming heard the tank vent under the forecastle. The port position, straight lead and open end are estimates.',['Hemming · Questions 17723–30','https://www.titanicinquiry.org/BOTInq/BOTInq15Hemming01.php'])
 }
 if(/^Orlop · Forepeak store|^Forepeak G stores/.test(title)){
   add('Framing','End frames with reverse bars, channel beams and bracket knees are documented. The sizes, beam spacing and frame around the scuttle are estimates.',['The Shipbuilder · Hull construction','https://www.encyclopedia-titanica.org/building-of-the-hulls.html'])
   add('Store','The Orlop plan places the dry store forward of the chain locker. The locker access has not been located.',plateV)
   add('Tank top','Hemming reached a dry storeroom on top of the tank. The intermediate scuttle and ladder positions are fitted. The tank remains sealed.',['Hemming · US inquiry','https://www.titanicinquiry.org/USInq/AmInq07Hemming01.php'])
 }
 if(/^(G Deck · Baggage hold landing|Orlop · Baggage hold)/.test(title)){
   add('Port stair','The inquiry describes a port stair from G Deck to the baggage hold. Its alignment, slope and lower floor height are estimates.',['British inquiry · Progress of flooding','https://titanicinquiry.org/BOTInq/BOTReport/botRepGradEff.php'])
 }
 if(/^G Deck · (Sea post office|Registered letters|Mail sorting room|Sea post office · Facing slips|Registered letters · Open bags)$/.test(title)){
   add('Layout','The G plan identifies the post office and registered letters. The partition positions, separate sorting bay and doors are estimated.', ['G Deck · Lee comparison','https://paullee.com/titanic/g_deck_comp.jpg'])
   add('Bundles','Two facing slips recovered from a Titanic clerk were 5 × 3⅛ inches. The model uses their size. The piles and desk positions are illustrative.',['Facing slip · 10 April 1912','https://www.christies.com/en/lot/lot-5093806'])
   add('Bags','A 1910 account describes stands holding bags open for sorted letters. The hoops, ties and count are a trial fit.',['Scientific American · The Sea Post Office','https://www.gutenberg.org/cache/epub/79935/pg79935-images.html'])
 }
 if(title.startsWith('Orlop · Mail hold')){
   add('Mail hold','Boxhall saw floating mail bags from the stair. This small sample shows one possible arrangement before flooding. The positions and sizes are estimates.',['Boxhall · Q15374–15377','https://www.titanicinquiry.org/BOTInq/BOTInq13Boxhall01.php'])
   add('Registration','The 1906 rules required seals and labels for sea mail. An F on a letter sack marked the registered packet inside. The fittings are illustrative.',['Postal regulations · Article XXIV','https://dheller.org/Timeline-files/US-Statutes/v35/treaties/UPU-Regulations-1906.pdf#page=30'])
 }
 if(/^(Orlop · (Baggage hold|Mail bags|Mail hold)|No[.]? 3 baggage to mail room)/.test(title)){
   add('Mail room','The joint drawing shows a centreline door swinging into the mail room. The fit and hardware are estimates. No partition separates the mail functions.',plateV)
 }
 if(/^(Orlop · (N bulkhead|Provision passage)|Cargo inspection · No. 5)/.test(title)){
   add('Refrigerator access','The inquiry records a door through N to the refrigerator spaces. Its exact height, lateral position and mechanism remain estimates.',['British inquiry · Watertight doors','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php'])
   add('Passage','The fitted return follows the provision spaces on the joint Olympic and Titanic drawing.',plateV)
 }
 if(/^(Bunker passage · Double doors|No. 3 · Reserve bunker doorway|Cargo inspection · No. 3)/.test(title)){
   add('Reserve coal','Wilding describes two ordinary doors leading from the reserve bunker to a watertight box beside the firemen’s passage.',['Wilding · Exhibit 4-a','https://titanicinquiry.org/lol/depositions/wilding04.php'])
   add('Comparison','Door widths, swings and offsets are fitted to the shared plan.',plateV)
 }
 if(/^Forepeak [DEFG] stores$|^[EFG] Deck · (Forepeak|Trimmers’ watch · forward)/.test(title)){
   if(/^Forepeak [FG] stores$/.test(title))add('Chain locker','The joint plan places the store forward of the locker. The ladder is fitted to the store marks.',plateV)
   add('Bulkhead','A 1910 letter about Olympic describes a step of about 12 feet. Titanic’s profile supports fitting the step at E Deck.',['Inquiry · shipyard correspondence','https://www.titanicinquiry.org/BOTInq/BOTInq30Arguments03.php'])
   add('Comparison','Archer compared the bulkhead plans. The forepeak ladder position remains a working estimate.',['Archer · Q24436','https://www.titanicinquiry.org/BOTInq/BOTInq25Archer04.php'])
   add('Deck','The final arguments describe the step between D and E.',['Inquiry · Day 33','https://www.titanicinquiry.org/BOTInq/BOTInq33Arguments03.php'])
 }
 const number443=Number(title.match(/^E Deck · E-(\d+)$/)?.[1])
 if([1,2,3,4,5,6,7,8,9,10,16,17,18,19,20,21].includes(number443)){
   const outer=[4,6,8,10,17,19,21].includes(number443)
   const far=[4,8,17,19].includes(number443)
   add('Plan key','W means wardrobe, W.B. wash basin and D.T. dressing table.',['White Star Line · index','https://shiphistory.org/wp-content/uploads/2022/09/love_art_002.jpg'])
   if(outer){
     add('Berth 3',far?'The wardrobe at the far end puts bed 3 nearer the door.':'The wardrobe by the entrance puts bed 3 farther inside.',sheetE)
     add('Joinery','Three wardrobes and a '+([10,19].includes(number443)?'dressing table':'washstand')+'. Cabinet depths and front details are estimates.')
   }else if(number443<3)add('Joinery',number443===1?'Wardrobe, dressing table and washstand fitted. Their sizes are estimated.':'Two wardrobes and a washstand fitted. The forward side light remains unassigned.',sheetE)
   else add('Joinery','The wardrobe and dressing table follow the alley wall. A compact washstand fits at the far end. Step around it to reach the light.',sheetE)
 }
 if(/^E Deck · E-(9|1[0-24-9]|2[01])$/.test(title)){
   const n=Number(title.split('-').at(-1)),inner=[11,12,14,15].includes(n),extended=[9,16,18,20].includes(n)
   add('Use','White Star lists this cabin on the first-class plan. Its possible use for second class remains uncertain.',sheetE)
   add('Berths',inner?'One lower bed and an optional upper. The fold and joinery are estimates.':'Two lower beds and an upper. Frame sizes and the folding mechanism are estimates.',sheetE)
   add('Layout',inner?'The entrance faces the main alley. The washstand position follows the plan marks.':extended?'A narrow return reaches the side light behind the neighbouring cabin. The exact width is fitted.':'The door faces the transverse passage. The deep sill limits the seated view.',sheetE)
 }else if(/^E Deck · E-[1-8]$/.test(title)){
   const n=Number(title.at(-1))
   add('Use','White Star lists this numbered first-class cabin on the starboard branch.',sheetE)
   add('Berths',n===1?'Positions 1 and 2 share a footprint. A folding upper is inferred.':n===2?'Positions 1 and 3 are separate lower beds. No upper is shown.':n%2?'Two lower beds and an upper over the inboard bed.':'Two lower beds and an upper against the divider.',sheetE)
   add('Layout','Frame dimensions, hinge details and partition positions are estimates.'+(n>2?' Turn slightly between the beds after entering.':''))
   if(n===2)add('Light','The forward light at 16.25 m falls inside this room in the model. Its original use remains unknown.')
   if(n>2&&n%2)add('Light','The room widens behind its neighbour to reach a side light. The shape of this return is fitted to the paired marks.',sheetE)
 }else if(/^C Deck · (C-(38|40|42)|Starboard linen press)$/.test(title)){
   add('Layout','Exhibit 14b locates these spaces. Furniture offsets and door clearances are fitted to the model.', ['Court exhibit 14b · C Deck',exhibit[1]])
 }else if(title==='E Deck · After starboard cabin bay'){
   add('Use','Plate IV shows cabins near the second-class entrance. The identification of each room is unresolved.',inquiry)
   add('Layout','The six temporary bays preserve the previous furniture. The plan groups two and four places differently.',['Read · Shipbuilder Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
 }else if(title==='E Deck · Third-class after cabin'){
   add('Use','The inquiry records third-class rooms aft. Their individual limits remain provisional.',inquiry)
   add('Openings','The shell drawings locate the side lights. Lining depths and offsets around furniture are estimates.', ['Read · shell drawings','https://titanic-cad-plans.website/titanic-plans/'])
 }else if(/^C Deck · C-(69|71|73)$/.test(title)){
   add('Use','The plan shows two places in each cabin and private links between the three rooms.',['Court exhibit 14b · C Deck',exhibit[1]])
   add('Layout','Furniture positions and connecting door widths are fitted estimates.')
 }else if(/^B Deck · B-(14|15|18|19|24|25|30|31)$/.test(title)){
   add('Use','The numbered room appears on the passenger plan.',exhibit)
   add('Wardrobe',(/B-1[45]$/.test(title)?'A 20-inch angle case':'A 24-inch mirror case')+' follows an Olympic comparison. Depth, placement and hinge hand are estimates.',['Olympic sale · lot 470','https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=20'])
 }else if(/^C Deck · C-(81|83)$/.test(title)){
   add('Use','The cabin number and private connection appear on the C Deck plan.',['Court exhibit 14b · C Deck',exhibit[1]])
   add('Layout','The connecting door swings into C-83. Furniture positions and door width are fitted estimates.')
 }else if(/^C Deck · (C-7[79]|Starboard (WC|bath) (79|81))$/.test(title)){
   add('Use','Exhibit 14b shows C-77 and C-79 connected and private bathrooms for C-79 and C-81.',['Court exhibit 14b · C Deck',exhibit[1]])
   add('Layout','The two smaller sidelights serve the C-79 bath and WC. The WC door positions and sanitary fittings are estimates.')
 }else if(/^B Deck · B-(7|8|9|10)$/.test(title)){
   add('Use','The cabin appears on the passenger plan.',exhibit)
   if(/B-(9|10)$/.test(title))add('Dressing table','Olympic lot 287 supplies the width and drawer count. The depth, placement and details are fitted.',['Olympic auction · lot 287','https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13'])
   add('Layout','The mirrored wardrobe uses a 26-inch Olympic comparison. Its position is estimated.',['Olympic auction · page 13','https://www.encyclopedia-titanica.org/titanic-store/1935-olympic-auction.pdf#page=13'])
 }else if(title.startsWith('D Deck · covered promenade')||/^D Deck · (No\. 2 hatch and framing|No\. 3 bunker hatch|Third-class ladder guards)$/.test(title)){
   add('Use','The inquiry puts the covered third-class promenade immediately ahead of the first-class cabins.',inquiry)
   add('Boundary','The D Deck comparison shows a continuous wall here. Its station and the two aft light assignments are estimates.',plans('D'))
   add('Cabins','The eight cabins open on the far side of the partition.',love)
   add('Framing','The drawing locates both hatches. The spacing of beams, fastenings and ladder guards is estimated.',plans('D'))
   if(title.endsWith('bunker hatch')){
     add('Hatch','The rounded corners suggest a free rim. The beams and closed boards are fitted.',['The Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
     add('Height','The profile shows a higher step here than at No. 2. The fitted rise of 610 mm is approximate.',['Court exhibit 14b · profile',exhibit[1]])
     add('Alignment','The lower cover projects 1.93 m aft of this centre. No passenger descent is established.',inquiry)
   }else{
     add('Hatch','The four rounded corners suggest a low rim around No. 2. The height is inferred from the profile. The boards show a closed condition.',['The Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
     add('Height','The court section shows a step on D. The fitted rise above deck is 305 mm.',['Court exhibit 14b · profile',exhibit[1]])
   }
 }else if(title==='D Deck · Starboard recess · use unknown'){
   add('Use','The plan shows an opening just forward of D-43. The space has no clear label. Its use is unknown.',sheetD)
   add('Layout','The comparison supports a separate compartment. Door width, trim and hinge side are estimates.',plans('D'))
 }else if(/^[FG] Deck · After third-class room/.test(title)){
   add('Use','The inquiry describes third-class accommodation aft on both decks.',inquiry)
   add('Openings','The side lights follow the port and starboard shell drawings. Two inner openings angle around washstand hardware. The lining depths are estimated.', ['Read · shell drawings','https://titanic-cad-plans.website/titanic-plans/'])
   add('Layout','Door positions and individual berth assignments remain provisional.',plans(title[0]))
 }else if(title==='G Deck · Third-class room by court'){
   add('Use','The inquiry records seven third-class rooms for 34 people in the compartment containing the court.',inquiry)
   add('Hardware','Two narrow rooms use a compact hinge and pull arrangement to clear the berths. Its exact profile is estimated.',plans('G'))
 }else if(title==='G Deck · No. 2 hatch crossing'||title==='G Deck · No. 2 hatch branch'){
   add('Access','The inquiry places a single flight to G on the starboard side.',inquiry)
   add('Route','The comparative plan places a crossing ahead of the hatch. Its width and the shape of the landing are estimates.',plans('G'))
   add('Cabins','The Titanic panel suggests paired branches leading to outer rooms. The door positions are estimates.', ['Lee · G Deck comparison','https://paullee.com/titanic/g_deck_comp.jpg'])
   add('Openings','The side lights follow the shell drawings. The fitted inner lining is estimated.', ['Read · shell drawings','https://titanic-cad-plans.website/titanic-plans/'])
 }else if(title==='G Deck · Sea post office'){
   add('Use','The inquiry places the post office in the compartment with baggage and the racquets court.',inquiry)
   add('Layout','The forward light angles aft inside the lining to clear the corner. The offset is estimated.',plans('G'))
 }else if(/^G Deck · (Central third-class cabin|Central cabin passage|Forward third-class cabin|Third-class cabin abaft B|Third-class cabin beside stair)$/.test(title)){
   add('Use','The inquiry gives 26 rooms for 106 people in this compartment. The trial fits 90 places in 23 rooms. Three rooms and 16 places remain unresolved.',inquiry)
   add('Layout','The comparative G sheet shows open accommodation. Cabin divisions, berth directions and door swings remain provisional.',plans('G'))
   add('Divisions','The Titanic panel suggests two central rows of four rooms and a forward row of six. Eight more rooms flank the hatch and one sits beside the stair. Individual capacities are provisional.', ['Lee · G Deck comparison','https://paullee.com/titanic/g_deck_comp.jpg'])
   add('Furnishings','The joint brochure illustrates paired tiers. It does not locate these particular beds.', ['Olympic and Titanic · scan 22','https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22'])
 }else if(title==='F Deck · Third-class side passage'){
   add('Location','The comparable plan puts these passages farther forward. The present door and bed positions are provisional.',plans('F'))
   add('Openings','The shell drawings locate the lights. The inner openings are fitted to the present partitions.', ['Read · shell drawings','https://titanic-cad-plans.website/titanic-plans/'])
 }else if(title==='F Deck · Bulkhead C door'){
   add('Access','The inquiry gives one F Deck opening at bulkhead C. Its operation is represented by a horizontal sliding door.', ['Inquiry · watertight doors','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php'])
   add('Position','The port alley follows the comparative plan. The exact frame and recess are estimates.',plans('F'))
 }else if(title==='F Deck · No. 2 hatch crossing'){
   add('Access','The inquiry describes the forward starboard stair down to F and a single stair on to G.',inquiry)
   add('Layout','The comparative drawing supports a crossing ahead of No. 2 hatch. Its width and offsets are estimated.',plans('F'))
 }else if(/^F Deck · (Forward third-class cabin|Third-class forward berths)/.test(title)){
   add('Use','The inquiry describes third-class accommodation abaft the third watch.',inquiry)
   add('Layout','These cabins follow the comparative F plan. Positions of the dividers and fittings are estimated to keep the sidelights clear.',plans('F'))
   add('Furnishings','A joint brochure illustrates tiered berths and a washstand. It does not establish the individual cabins’ bed counts or orientations.', ['Olympic and Titanic · scan 22','https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22'])
 }else if(title.startsWith('D Deck · Third-class aft bath')){
   add('Use','The comparison drawing labels two baths behind the stair hall.',plans('D'))
   add('Layout','The side entrance, bath position, plumbing and fittings are estimated. The inquiry places the main third-class lavatories aft.',inquiry)
 }else if(title.startsWith('D Deck · Third-class inner pair')){
   add('Use','Third-class accommodation aft is documented. These are local labels.',inquiry)
   add('Layout','The D comparison sheet shows two places in each port cell. The mirrored count, door offsets and bunk positions are estimates.',plans('D'))
   add('Furnishings','The berth boards and basin follow a brochure example. Their exact fittings are uncertain.', ['Olympic and Titanic · scan 22','https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22'])
 }else if(title.startsWith('D Deck · Third-class stern cabin')){
   add('Use','The inquiry places third-class accommodation aft. The stores lie below this deck on the court profile.',inquiry)
   add('Layout','The comparative plan shows two side entrances. The tapered ends, number of beds and door swings are estimates. There is no confirmed landing on the peak ladder.',plans('D'))
   add('Furnishings','Iron bunks and a tank washstand follow a brochure example. Their positions in this room are inferred.', ['Olympic and Titanic · brochure, scan 22','https://tile.loc.gov/storage-services/service/gdc/gdcwdl/wd/l_/11/25/7/wdl_11257/wdl_11257.pdf#page=22'])
 }else if(recess){
   add('Use','The sheet shows an opening aft of D-50. The room has no legible designation.',sheetD)
   add('Layout','The recess depth and swing are estimated. The room is left unfurnished.')
 }else if(/^D Deck · ((Port|Starboard) (bath passage|(forward|after) tub room)|Ladies’ lavatory|Stewardess room)$/.test(title)){
   add('Use','The passenger plan shows the four baths, their two passages, the ladies’ lavatory and the stewardess room aft of D-49.',sheetD)
   add('Layout',title.endsWith('Stewardess room')?'The room is left unfurnished pending evidence. The doorway width and swing are estimates.':
     title.endsWith('lavatory')?'Five closet symbols are visible. The two corner ovals are interpreted as basins. Cisterns and pipework are estimated. Cubicle doors remain unresolved.':
     'The tubs follow the outer walls. Door centres shift inboard by about half a metre to clear them. Dimensions and fittings are estimated.')
 }else if(second){
   add('Use','The inquiry records 38 second-class rooms and sanitary facilities aft of the saloon. The room codes here are model references.',inquiry)
   if(title.includes('bath')){
     add('Layout','The short outlines on the comparison plan suggest baths. Lavatories remain possible. The partition positions, tubs and taps are estimates.',plans('D'))
   }else{
     if(title.includes(' inner '))add('Fit','The drawing suggests four places on the port side and two on starboard. The crossing is centred between the existing hatch faces. The narrow middle strips are unresolved.',plans('D'))
     else if(/ 1[AB]$/.test(title))add('Fit','Two compartments on each side fit around No. 4. Port berth marks guide the starboard fit. The cabin numbers and relation to D-56 are unknown.',plans('D'))
     else if(title.endsWith(' 3F'))add('Layout','The plan suggests an entrance closer to the bath partition. The fitted swing clears the inner berth frame. Two places are shown here. A second pair fits in a trial, but the capacity mark is unclear.',plans('D'))
     else if(title.endsWith('starboard 2C'))add('Layout','The port room carries a four. This side has no legible number. The second pair remains a study option.',plans('D'))
     else add('Layout',title.endsWith('port 2C')?'The port drawing marks four places. Two pairs fit, with the porthole clear. The starboard numeral remains uncertain.':
       'Partitions and berth counts follow a reading of the comparative plan. Starboard markings are less clear. The porthole assignments are fitted.',plans('D'))
     add('Furniture','Olympic E-89 guides the stacked bunks and washstand. Their placement here is estimated.',['Royal Museums Greenwich · Olympic E-89','https://www.rmg.co.uk/collections/objects/rmgc-object-20503'])
   }
 }
 const division=title.startsWith('B Deck · Narrow compartment · ')
 const stripA=title.startsWith('A Deck · Narrow compartment · ')
 if(/^C Deck · (Third-class (smoking|general) room|Steering engines|After capstan gear)$/.test(title)){
   add('Use','The inquiry puts the steering machinery behind the two third-class rooms.',inquiry)
   add('Layout','Both C plans show a central projection. Its function, height and the bench sizes are uncertain.', ['Exhibit 14b · Shelter deck',exhibit[1]])
   add('Access','The exhibit shows the emergency door to port. The comparative plan shows it to starboard, as fitted here. The shaft tunnel landing remains unknown.',plans('C'))
 }else if(/^(C Deck · Starboard surgery( landing)?|D Deck · (Medical passage|Hospital side ward|Isolation ward)|Hospital stairs)$/.test(title)){
   add('Use','The C surgery and the D hospital for first and second class were connected by a stair.', ['Titanic medical history','https://pmc.ncbi.nlm.nih.gov/articles/PMC13290243/'])
   add('Access','The Titanic drawing marks the descent at the after end of the surgery. A separate door opens aft to the promenade beside the cabin alley.', ['Court exhibit 14b · C Deck',exhibit[1]])
   add('Layout','The alley door follows the joint plan. Stair length, landing positions, ward returns and furniture are estimates.', ['The Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
 }else if(title==='C Deck · open promenade return'){
   add('Access','The inquiry describes doors from the promenade into the first-class alleys on both sides.',inquiry)
   add('Layout','The plan shows open turns around the second-class entrance on both sides. Their widths are fitted.',['Court exhibit 14b · C Deck',exhibit[1]])
 }else if(/^D Deck · Third-class (waiting room|surgery)$/.test(title)){
   add('Use','Third-class passengers had a separate dispensary aft on D. The surgery served as a consulting room.', ['Titanic medical study','https://pmc.ncbi.nlm.nih.gov/articles/PMC13290243/'])
   add('Layout','A later Titanic reconstruction suggests a corner bench, couch and cupboard. Dimensions are fitted and the basin is conjectural.', ['The Bonds of Service · page 13','https://www.aquietsea.org/pdfs/THE%20BONDS%20OF%20SERVICE.pdf#page=13'])
   add('Access','Each room opens to the stair hall. An inner door connects the rooms. No door through the cargo trunk appears here.', ['The Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
 }else if(/^D Deck · (after landing|After sanitary passage|(Port|Starboard) after stair return)$/.test(title)){
   add('Use','The inquiry places third-class accommodation and lavatories aft and gives a landing at each deck.',inquiry)
   add('Layout','The D plan suggests side doors and two baths behind the landing. Passage widths, door swings and the centre enclosures are estimated.', plans('D'))
   add('Access','The two doors reach the rear cross passage. The centre of the landing remains closed. No connection to the steering escape is established.', ['Wilding · Questions 19924–28','https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php'])
 }else if(/^(Port shaft tunnel · |Shaft tunnel · N to O|Shaft tunnel · O forward controls)/.test(title)){
   add('Controls','Scott described opening the doors going aft using handles on their forward side.', ['Scott · Questions 5586–92','https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php'])
   add('Fittings','The crank, release lever and warning bell use estimated shapes and heights. Their inboard position is provisional.', ['Payne · Vertical watertight doors','https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html'])
   add('Shaft','The joint specification gives the turbine line a 20½ inch diameter. The coupling sizes and bearing positions are estimated.', ['The Shipbuilder · page 56','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n247/mode/1up'])
   add('Access','One machinery door at each end is listed. The port inspection stays separate. No passage across the shaft has been located.',compartments)
 }else if(/^After shaft tunnel · /.test(title)){
   add('Use','The after tunnel runs under the cargo hold. The inquiry lists no door through P to the peak tank.',compartments)
   add('Layout','The starboard side, rising footway, rails and shaft cover are fitted estimates. The profile shows the tunnel but gives no walkway details.', ['Exhibit 14b · Profile',exhibit[1]])
   add('Access','Wilding placed an escape to the steering gear house here. The cutaway shows its destination. The ladder and its landing remain unlocated.', ['Wilding · Questions 19924–28','https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php'])
 }else if(title==='E Deck · No. 6 hatch passage'){
   add('Use','The hatch stands between two passages, with cabins and a pantry at its ends.', ['The Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
   add('Layout','D encloses the hatch above the fitted E cover. The beam, recess and height remain estimates.', ['Hatchway study · J. Roches','https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/'])
   add('Access','Continue aft beside the hatch. No descent through the cargo opening is established.', ['Exhibit 14b · Profile',exhibit[1]])
 }else if(/^[FG] Deck · No. 6 hatch passage$/.test(title)){
   add('Use','Passenger passages flank the No. 6 cargo hatch. The passenger stair is farther aft.', ['The Shipbuilder · Plate V','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n320/mode/1up'])
   add('Layout','The fore and aft walls follow the plans. The removable cover, beam and fastening details show one possible arrangement at sea.', ['Hatchway study · J. Roches','https://www.encyclopedia-titanica.org/community/threads/open-or-enclosed-hatchways.31675/'])
   add('Access','Walk along either passage. No working ladder to the hold has been located here.', ['Exhibit 14b · Profile',exhibit[1]])
 }else if(title==='No. 6 · Starboard frame under the hatch'){
   add('Spacing','The keel ruler places the hatch centre above frame 115 aft. The frame pitch changes farther aft.', ['Exhibit 14b · Profile',exhibit[1]])
   add('Side plates','The opposed marks on the plan suggest four pairs of webs. Their extent and shape remain estimates.',plateV)
   add('Access','Cargo work required entry. The ladder side and availability at sea remain open questions.',['Carlisle · Hold access','https://titanicinquiry.org/lol/depositions/carlisle1.php'])

 }else if(title==='Cargo inspection · No. 6'){
   add('Use','The longitudinal profile places cargo over the after shaft tunnel.', ['Exhibit 14b · Profile',exhibit[1]])
   add('Layout','The aft lining stops an estimated 1.35 m before the peak tank. Its width and framing are inferred. The flat over the tunnel remains closed.', ['British inquiry · Structure','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepStructure.php'])
   add('Access','No verified descent to the cargo room. Wilding’s escape to the steering gear house serves the separate tunnel below the watertight flat.', ['Wilding · Questions 19924–28','https://www.titanicinquiry.org/BOTInq/BOTInq18Wilding01.php'])
 }else if(/^A Deck · (lounge deck pantry|aft cloakroom)$/i.test(title)){
   add('Use','The A Deck plan labels this room and shows its door to the starboard promenade.',exhibitA)
   add('Layout','The dimensions are fitted. The adjoining tank room remains closed pending evidence for an entrance.')
 }else if(stripA){
   add('Use','The narrow space between the cabin rows has no established function.',exhibitA)
   add('Layout','Both plans show this division. The opening and clearances follow a provisional fit.',love)
 }else if(/^A Deck · A-\d+ · provisional layout$/.test(title)){
   add('Use','The White Star plan places a first-class bedroom here.',love)
   add('Layout','The room number follows the forward cabin rows. Wall positions and hinge locations are approximate.',exhibitA)
   add('Furnishings','This is an empty room. The period illustrations are a comparison for a later furnishing study.',paper)
 }else if(title==='A Deck · forward cabin passage'){
   add('Layout','Two longitudinal alleys and short branches connect the bedrooms to the lift lobby.',love)
   add('Access','The baize doors follow the plan. The front wall has no confirmed exit to the lookout.',exhibitA)
 }else if(division){
   add('Use','Unknown. The B Deck strip shows a narrow division on each side without a legible use.',exhibit)
   add('Layout','The model fits a 1.05 m strip between the bedroom banks. The outer wall stays closed.')
 }else if(/^D Deck · D-(9|10|11|12) · First-class cabin$/.test(title)){
   add('Use','The White Star print shows an entrance from the crossway and three berth numbers. The upper berth is folded here.',love)
   add('Layout','Berths 1 and 2 share the inboard wall. Berth 3 is opposite. The hinges, door width and joinery dimensions are estimated.',
     ['D Deck · White Star plan and berth key','https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg'])
 }else if(/^D Deck · D-(38|39|40|41) · First-class cabin$/.test(title)){
   const pair=/D-3[89]/.test(title)
   add('Use',pair?'The White Star print shows three berth marks and a door to the transverse passage.':'The print shows one berth. The key allows an upper berth on request. It is omitted here.',love)
   add('Layout',pair?'The paired berths are on the outer wall. Berth 3 and the dressing table are against the centre partition.':
     title.includes('D-40')?'The berth is beside the port alley, opposite the settee.':'The berth is inboard and the wardrobe fits beside the racquets stair.',
     ['D Deck · White Star plan and berth key','https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg'])
   add('Fittings','The plan marks a basin, wardrobe and dressing table. Hinge hand, precise dimensions, pillow end and joinery are estimated.')
 }else if(title.startsWith('D Deck · Forward crossway ')){
   add('Use','The White Star print shows an uninterrupted transverse passage between the cabin banks.',love)
   add('Access','Both longitudinal alleys connect here. D-38 and D-39 open onto this passage. Twelve other printed entrances remain closed.')
 }else if(title==='D Deck · Racquets stair head'){
   add('Use','The stair is beside D-41, with the head at the bath cross passage.',love)
   add('Layout','The comparative sheet agrees on the position but differs on the length of the opening. The fitted lower end extends under D-41.',plans('D'))
   add('Access','The upper flight descends to a turn on E. Its riser count and exact alignment are estimated.',plans('E'))
 }else if(/^D Deck · D-(1[4-9]|2[0-9]|3[0-7]) · First-class cabin$/.test(title)){
   add('Use','The White Star plan shows the room number, three berth marks and an entrance from the side passage.',love)
   add('Layout','The partitions fit the surviving light pattern. Hinge hand, door width and the after boundary beside reception are estimates.')
   add('Fittings','Berth 2 folded above 1. Berth 3 stood opposite. The plan also marks a basin, dressing table and storage.',
     ['White Star Line · D Deck and cabin photograph','https://shiphistory.org/wp-content/uploads/2022/09/love_art_006.jpg'])
   add('Reconstruction',/D-3[4-7]/.test(title)?
     'The fitted room is shorter beside reception. Cupboards are compressed. Pillow direction, bed ends and mirror details are estimates.':
     'The C-9 photograph guides the bed ends and mirror. Pillow direction, cabinet sizes and finishes remain uncertain.')
 }else if(title.startsWith('D Deck · Second-class side passage ')){
   add('Access',title.includes('passage 1 ')?
     'A line crosses the forward passage on the drawing. The model leaves its frame open. The closure is uncertain.':
     'The drawing shows a passage here. Its width and the positions of the adjoining cabin doors remain uncertain.',plans('D'))
   add('Layout','Passenger Lawrence Beesley describes his gangway near the saloon. The exact location of D-56 is unresolved.',
     ['Lawrence Beesley · The Loss of the S. S. Titanic','https://www.gutenberg.org/files/6675/6675-h/6675-h.htm'])
   add('Glazing','The lining flares toward the room to preserve a seated view. Its profile and the fittings at the side of the ship are estimated.')
 }else if(/second-class room/i.test(title)&&title.startsWith('F Deck')){
   add('Use','The inquiry records 64 second-class rooms in three compartments on F Deck. This individual assignment is estimated.',inquiry)
   add('Layout',layout,plans('F'))
 }else if(/^B Deck · B-\d+$/.test(title)){
   add('Use','The cabin number and accommodation bank follow the B Deck passenger plan.',exhibit)
   add('Layout','Partitions are fitted to the plan. Furniture positions and door swings are estimates.',paper)
 }else if(title.startsWith('B Deck · Stair locker')){
   add('Use','The B Deck plan marks a locker at each end of the stewards’ stair.',exhibit)
   add('Layout','The openings face aft to the crossing. The height, shelving and closure arrangements are uncertain.',love)
 }else if(title.startsWith('B Deck · Return locker')||title==='B Deck · Stewards’ return lockers'){
   add('Use','The court plan marks three L compartments at the crossing beside the engine casing.',exhibit)
   add('Layout','The White Star plan shows three mouths facing the crossing. Closures, shelf heights and contents are unknown.',love)
 }else if(/peak stores/i.test(title)){
   add('Use','The compartment schedule supports storage at this end of the ship.',compartments)
   add('Access','The store limits, ladder positions and landings are estimated.')
 }else if(/^F Deck · (Cooling room|Electric bath|Bath side passage|Dressing recess|Forward shampoo room|Aft shampoo room)$/.test(title)){
   add('Use','The plan separates cooling and dressing from the electric bath and two shampoo rooms.',bathPlan)
   add('Layout','The partition offsets and door swings are estimated. The side passage runs forward to the outer watertight door.',bathPlan)
   if(title.endsWith('Electric bath'))add('Cabinet','The Shipbuilder shows the bath type. Its orientation and dimensions here are estimated.',
     ['The Shipbuilder · figures 132 and 133','https://www.ggarchives.com/OT/Titanic/25-ImageLibrary/TheShipbuilder-07-ElectricalEquipment.html'])
 }else if(title==='F Deck · Swimming bath'){
   add('Use','The Shipbuilder gives a 30 by 14 ft pool forward of the Turkish baths.',paper)
   add('Layout','The changing bays and showers follow the plan sequence. Their spacing and the bench length are estimates.',bathPlan)
 }else if(/^F Deck · Bath (passage|lobby)$/.test(title)){
   add('Use','The passage connects the stairs and swimming bath. Its position follows a fit to the side lights.',bathPlan)
   add('Access','Wheat described two watertight doors. Their positions, slide direction and sill profiles are estimated.',wheat)
 }else if(/Grand · |Grand Staircase/.test(title)){
   add('Use','First-class circulation is documented. The illustrations are comparative evidence for the joinery.',paper)
   add('Layout','Hall dimensions, individual door finishes and fittings are reconstructed.')
 }else if(/^E Deck · (Firemen’s spiral landing|Forward trimmers’ passage|(Port|Starboard) hatch passage)$/.test(title)){
   add('Access','Hendrickson describes the stairs and the hatch beside the crew quarters.',['Charles Hendrickson · questions 4859–4869 and 4912–4918','https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php'])
   add('Route','The port turn follows the comparative E plan. The width and door positions are estimated.',plans('E'))
 }else if(title==='E Deck · Seamen’s quarters'){
   add('Use','The inquiry puts 44 seamen on the port side of E Deck.',inquiry)
   add('Fit','Twenty-two paired stacks fit the reported capacity. Tier count, orientation and clearances are estimates.',plans('E'))
 }else if(title==='E Deck · Seamen’s approach'){
   add('Access','The comparative plan guides the forward entrance. The passage to the starboard stair is fitted.',plans('E'))
 }else if(/^E Deck · (Crew washrooms|Forward lavatories)$/.test(title)){
   add('Use','The inquiry records sanitary accommodation for crew and third class. The precise user groups for each bank remain uncertain.',inquiry)
   add('Fit','Across the five rooms the model shows 14 closets and nine basins. The partitions and fixture counts are estimates.',plans('E'))
 }else if(/^E Deck · Trimmers’/.test(title)){
   add('Use','The inquiry records three separate compartments for 24 trimmers each.',inquiry)
   add('Layout','The port turn and forward entrance follow the comparative plan. Only 24 of 72 places are fitted across the three rooms.',plans('E'))
 }else if(/^E Deck · (Port|Starboard) crew wash place$/.test(title)){
   add('Use','Proposed wash place beside the crew stairs. The comparison suggests sanitary use but the equipment is uncertain.',plans('E'))
   add('Fit','One trial basin. The door position and individual fittings are estimates.')
 }else if(title==='F Deck · Firemen’s third watch'){
   add('Use','The inquiry places 53 firemen of the third watch forward on F Deck.',inquiry)
   add('Fit','The port approach follows the comparative plan. Fourteen paired stacks show 28 places. The remaining 25 and exact arrangement are unresolved.',plans('F'))
 }else if(title==='F Deck · Starboard crew annex'){
   add('Use','Proposed crew space. The comparative sheet suggests a leading group here. The inquiry places the leading firemen one deck lower.',inquiry)
   add('Layout','The room size and entrance are estimates. The model leaves it unfurnished.',plans('F'))
 }else if(title==='F Deck · Spiral landing'){
   add('Access','The port door leads around the hatch to the third watch. The comparative drawing guides the turn. Door positions are estimates.',plans('F'))
 }else if(/^F Deck · (Port|Starboard) firemen’s WC$/.test(title)){
   add('Use','Proposed firemen’s WC based on the comparative F plan. The assignment aboard Titanic remains provisional.',plans('F'))
   add('Fit','One trial closet per side. Count, plumbing, dimensions and door hands are uncertain.')
 }else if(title==='G Deck · Spiral landing'){
   add('Access','Both watches face the landing. The model fits the doors to the comparative drawing. Their precise positions are estimates.',plans('G'))
 }else if(/^G Deck · (Port|Starboard) crew wash place$/.test(title)){
   add('Use','Proposed wash place. The comparison suggests a service room but the label is unclear.',plans('G'))
   add('Comparison','Pounder identifies wash places beside the stairs on Olympic. The corresponding arrangement aboard Titanic is uncertain.',['C. C. Pounder · Olympic · figure 14','https://library.imarest.org/record/246/files/233.pdf#page=15'])
   add('Fit','One trial basin per side. The number, use and water supply remain unconfirmed.')
 }else if(/^G Deck · (Leading firemen|Greasers)$/.test(title)){
   const grease=title.endsWith('Greasers')
   add('Use','The inquiry report places '+(grease?'30 greasers':'15 leading firemen')+' forward on G Deck.',inquiry)
   add('Side',grease?'Leading fireman Charles Hendrickson places the greasers to starboard.':'Hendrickson places the greasers opposite his quarters to starboard. That puts his group to port by inference.',['Charles Hendrickson · questions 4924–4929','https://www.titanicinquiry.org/BOTInq/BOTInq05Hendrickson01.php'])
   add('Fit',(grease?'20 of 30 places shown. Ten remain unresolved.':'12 of 15 places shown. Three remain unresolved.')+' The stepped division, doors and berth spacing are estimates.',plans('G'))
 }else if(/bunker landing|pool inspection flat|descent|engine ladder/i.test(title)){
   add('Access','The route and landing shown here are estimates. The inquiry describes the surrounding machinery spaces.',compartments)
 }else if(place.includes('inferred')){
   add('Use',/Forward service return|Pool tank inspection/.test(title)?'Proposed use. The precise function of this space is unknown.':unreviewed)
   add('Layout',layout)
   if(/^[A-G] Deck/.test(title))add('Comparison','Check the surrounding compartment on the plan. It may group several rooms.',plans(title[0]))
 }
 if(d){
   const where=(d.x<0?'Port':d.x>0?'Starboard':'Centreline')+' · station '+d.s.toFixed(2)+' m'
   add('Door',d.label+' · '+where)
   if(d.gate593==='X1870'){
     add('Opening','Coal was drawn at firing level. This working slide and the level inspection space behind it are fitted. The position of Cavell’s ladder remains unknown.',['Shipbuilder · Coal bunkers','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n238/mode/1up'])
   }else if(/^E Deck · E-([1-9]|1[0-24-9]|2[01])$/.test(d.label)){
     add('Opening','The passenger plan gives the branch entrances. Hinge side and dimensions are fitted.',sheetE)
   }else if(d.study===431){
     add('Opening','The C Deck plan shows this private link opening aft. Width and hardware are estimated.',['Court exhibit 14b · C Deck',exhibit[1]])
   }else if(d.study===419){
     add('Opening','The plan shows a connecting door into C-79. Width and hardware are estimates.',['Court exhibit 14b · C Deck',exhibit[1]])
   }else if(d.study===415){
     add('Opening','The arc opens into C-83 on the inboard hinge. Width and trim are estimates.',['Court exhibit 14b · C Deck',exhibit[1]])
   }else if(d.study===363||d.study===369){
     add('Opening','The passenger sheet shows the passage openings. The fitted leaves, width, hinge side and handles are estimates.',sheetD)
   }else if(d.study===378){
     add('Opening','A lateral opening from the sanitary passage is inferred. The threshold and hinge hand are fitted.',plans('D'))
   }else if([364,365,367,368,370,374].includes(d.study)){
     add('Opening','The approach follows the comparative D plan. The exact centre, 0.70 m width, swing and hardware are fitted.',plans('D'))
   }else if(d.study===331||d.study===360||d.study===361){
     add('Opening','The White Star plan shows this cabin entrance. The solid leaf and its inward swing are fitted.',love)
   }else if(d.gate333==='X149'){
     add('Opening','The inquiry records one F Deck crossing at D and hand-worked horizontal doors outside the machinery spaces.',
       ['British inquiry · Watertight doors','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php'])
     add('Mechanism','The port offset and opening size follow a secondary table. The aft face, travel direction and gearing are fitted.',
       ['Lateral door table','https://www.encyclopedia-titanica.org/an-analysis-of-titanics-vertical-and-lateral-watertight-doors-20167.html'])
   }else if(d.gate327==='X153'){
     add('Opening','Wheat identified both doors to starboard. The outer one was shut from E Deck. Its control plate location is unknown.',wheat)
     add('Mechanism','Travel, sill elevation and head clearance are model fits. Local operation here previews the motion.',
       ['British inquiry · Watertight doors','https://www.titanicinquiry.org/BOTInq/BOTReport/botRepTitanic.php'])
   }else if(d.gate305==='X154'){
     add('Opening','Wheat described closing the inner watertight door. The exact position is estimated.',wheat)
     add('Mechanism','The plate parks on the forward face to clear a possible partition. Its travel direction and gearing are provisional.',bathPlan)
   }else if(d.level==='Bath'&&d.label==='Swimming bath'){
     add('Opening','The pool entrance faces the transverse passage. Its width and swing are estimates.',bathPlan)
   }else if(d.study===289){
     add('Opening',d.label.includes('strip')?'The plan suggests a door at the inner end. The use of the space remains unknown.':
       d.label.includes('baize')?'The plan labels baize doors on both sides of the after bath group.':
       'The plan guides the entrance position. The exact jambs remain uncertain.',exhibitA)
     add('Joinery','The width, swing, panel design and hardware are estimated.')
   }else if(d.study===202){
     add('Opening','The plan shows an opening at the inboard end. The recess, 700 mm leaf and inward swing are estimates.',exhibit)
   }else if(d.gate325){
     add('Opening','Exhibit 14b shows the starboard door and room. The width, hinge hand and solid panel are estimates.',exhibitA)
   }else if(d.stop618){
     add('Opening','The 1911 plan shows a door into the alley. Its presence on Titanic is uncertain. The angle keeps the stair landing clear.', ['The Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
   }else if(d.gate618||['X344','X345'].includes(d.gate55)){
     add('Opening',d.gate618?'A separate door opens aft from the hospital stair to the promenade. Width and panel are estimated.':'The cabin alley opens aft onto the promenade return. Width and panel are estimated.',['Court exhibit 14b · C Deck',exhibit[1]])
   }else if(d.gate55){
     const id=Number(d.gate55.slice(1))
     const k=d.across||({d:'D',j:'D',L:'C',T:'Boat'})[d.level]||d.level
     const strip=['Court exhibit 14b · '+k+' Deck strip',exhibit[1]]
     if(id===357||id===358){
       add('Opening',id===357?'The March 1912 design shows restaurant doors beyond reception. The paired fit is estimated.':'A separate café entrance from reception is a proposed route. The drawing identifies the restaurant doors only.',
         ['Greenwich G10671 · Titanic reception','https://www.rmg.co.uk/collections/objects/rmgc-object-20395'])
     }else if(id===359){
       add('Opening','The sliding screen follows an Olympic comparison. Its position and the two panels on Titanic remain provisional.',
         ['Greenwich G10679 · Olympic comparison','https://www.rmg.co.uk/collections/objects/rmgc-object-20403'])
     }else if([367,368,376,377,378,379].includes(id)){
       add('Opening','One swing mark on each side of the central casing supports separate single leaves. The exact width is estimated.',strip)
     }else if(id>=370&&id<=372){
       add('Opening','The bar and pantry follow the frame 71A study. The service route and hinges are reconstructed.',
         ['Bob Read · figure 9','https://titanic-cad-plans.website/wp-content/uploads/2023/06/Titanic-Smokeroom-Bar-Windows-revised2-1.pdf#page=6'])
     }else if(id===788||id===789){
       add('Opening','The aft entrances are documented. The sliding panels follow a starboard photograph. Matching port details are inferred.',paper)
       add('Mechanism','The frame and guide arrangement are estimates.',['Bob Read · sliding door comparison','https://titanic-cad-plans.website/wp-content/uploads/2025/03/Crew-Stairway-article.pdf#page=6'])
     }else if(k==='Boat'){
       add('Opening','The plan guides the room arrangement. Door position and swing are fitted to the model.',['Boat Deck plan',boat[1]])
     }else if(k==='D'||k==='E'){
       add('Opening','Comparative layout only. The precise door and its arrangement are estimated.',plans(k))
     }else{
       add('Opening','Use this plan for surrounding rooms. The particular opening, swing and panel count are provisional.',strip)
     }
     add('Joinery',d.gate55+' · '+(d.family==='Panel55'?'Plain':'Glazed')+' panel and fittings are estimates.')
   }else if(d.family==='GrandSide'){
     add('Opening','The A Deck strip shows single doors swinging toward the promenade. Width, exact position and panel design are estimates.',['Court exhibit 14b · A Deck strip',exhibit[1]])
   }else if(d.family==='GrandLobby'){
     add('Opening','Two pairs per side follow the boarding lobby plan. Leaf widths, round lights and hardware are estimates shared with the aft pair.',exhibit)
   }else if(d.landing634){
     add('Opening','The C plan shows two outward openings on each side of the covered promenade. Inspection stops at the ship’s side.',['Court exhibit 14b · C Deck',exhibit[1]])
     add('Hinge','Both plans show forward hinges. The later profile reverses the after one. The exact hinge position and sill are estimates.',['Shipbuilder · Plate IV','https://archive.org/details/the_shipbuilder_special_numbers_images_201909/page/n318/mode/1up'])
     add('Comparison','The model keeps the plan direction for both leaves.',['Read · shell profiles','https://titanic-cad-plans.website/titanic-plans/'])
   }else if(d.family==='GrandService'){
     add('Opening','The comparative plan suggests a port door and open starboard passage. Swing and fittings are estimated.',plans('E'))
   }else if(d.family==='GrandEntry'){
     add('Opening','The plan locates side entrances. The paired arrangement, round lights and inward swing are estimates.',boat)
   }else if(/baize door/i.test(d.label)){
     add('Opening','B Deck passage doors follow the plan. The plain panels, hardware and hinge sides are estimates.',exhibit)
   }else if(d.family==='LobbyLeaf'){
     add('Opening','The plan guides the entrance position. Panel division, round lights and hinges are estimated.',exhibit)
   }else if(d.family==='OfficersDoor'){
     add('Opening','Side elevations guide the door positions. The exits are staggered. Glazing and hardware are estimates.',['Read · Sheet 6','https://titanic-cad-plans.website/titanic-plans/'])
   }else if(d.family==='A.Door'){
     if(d.x<0)add('Opening','Exhibit 14b shows the vestibule facing aft onto the open port promenade. The width, round pane and hardware are estimates.',exhibit)
     else add('Opening','Trial opening on the starboard gallery. The door type and swing remain provisional.',plans('A'))
   }else add('Opening','The exact style and swing have not been verified for this opening.')
   if(d.roundLight)add('Glazing','One round pane passes through the panel. Its diameter and placement are estimated.')
 }
 if(!items.length)return null
 return {title,items,links:[...links],summary:d?'Door evidence':division||stripA||recess?'Division shown · use unknown':items[0][1]===unreviewed?'Use unverified · layout estimated':
   items[0][1].startsWith('Proposed')?'Use and layout proposed':items[0][0]==='Access'?'Access estimated':
   second||title==='F Deck · Second-class room'?'Room group documented · layout estimated':'Use documented · layout estimated'}
}
export function showEvidence(record){
 const body=document.getElementById('sources')
 body.replaceChildren()
 function line(tag,text){
   const el=document.createElement(tag)
   el.textContent=text
   body.append(el)
   return el
 }
 line('h2',record.title)
 for(const [key,text] of record.items){
   line('strong',key)
   line('p',text)
 }
 for(const [href,name] of record.links){
   const a=line('a',name+' ↗')
   a.href=href
   a.target='_blank'
   a.rel='noopener'
 }
 document.exitPointerLock?.()
 document.getElementById('evidencePanel').showModal()
}
