// Read only committed studies. Local review notes never enter the public index.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const studiesByFile={'boat-deck-review':274,counter:56,'hull-markings':56,exterior:1,forecastle:1,routes:2,form:3,'raised-decks':4,fittings:5,outfit:6,foredeck:7,skin:8}
const views={1:'view=Forecastle',3:'view=Profile',7:'view=Anchor',20:'start=A4',55:'start=SMOKE55',56:'view=SternLights',57:'view=WingCab',58:'view=Hawse',59:'start=BERTH59',60:'start=HALL',62:'view=Wireless',63:'start=CABIN63',64:'start=SWITCH64',66:'view=Steam',67:'start=BASIN67',68:'start=ICE68',69:'review=C129',70:'review=C129',71:'start=STEERING',72:'start=CONTROLS72',73:'review=X052/2',74:'review=C132',75:'start=RECEIVER75',76:'start=VENT76',77:'review=Boat081',78:'review=C129',79:'start=DRIVE79',80:'start=STEAM80',81:'review=X1128/1',82:'start=CABIN82',83:'start=WIND83',84:'start=CONTROL84',85:'start=LOOK85',86:'start=CABIN86',87:'start=DRIVE87',88:'start=FAN88',89:'review=X844/1',90:'start=CABIN90',91:'start=BITTS91',92:'start=FIRE92',93:'review=X884/1',94:'start=CABIN94',95:'start=STEER95',96:'start=GAUGE96',97:'review=R36-225',98:'start=CABIN98',99:'start=CHAIN99',100:'start=FEED100',101:'start=WALL101',102:'start=SUITE102',103:'start=BERTH103',104:'start=BERTH59',105:'start=WELL105',106:'start=CABIN106',107:'start=SUITE107',108:'start=PORT108',109:'start=PUMP109',110:'start=SUITE110',111:'start=CABIN111',112:'start=BERTH112',113:'start=DRIVE113',114:'start=FLAT114',115:'start=CABIN115',116:'start=JAMB116',117:'start=CALL117',118:'start=SEAT118',119:'start=BUNK119',120:'start=BATH120',121:'start=CALL121',122:'start=SHAFT122',123:'start=DYNAMO123',124:'start=BUNK124',125:'start=BATH125',126:'start=JAMB126',127:'start=BUNK127',128:'start=LINE128',129:'start=BUNK129',130:'start=BERTH130',131:'start=COURT131',132:'start=FIELD132',133:'start=BYPASS133',134:'start=PERM134',135:'start=AFT135',136:'start=METERS136',137:'start=STAIR137',138:'start=BERTH138',139:'start=FWD139',140:'start=FEEDER140',141:'start=CROSS141',142:'start=SEAT142',143:'start=ENGINEER143',144:'start=LATHE144',145:'start=DOOR145',146:'start=CABIN146',147:'start=MESS147',148:'start=AIR148',149:'start=STAFF149',150:'start=LINING150',151:'start=MESS151',152:'start=AUX152',153:'start=FRUIT153',154:'start=PORT154',155:'start=WAITERS155',156:'start=REG156',157:'start=STORES157',158:'start=RANGE158',159:'start=BAY159',160:'start=FILTER160',161:'start=SEAL161',162:'start=POST162',163:'start=WASH163',164:'start=HEATER164',165:'start=BRINE165',166:'start=OIL166',167:'start=LINEN167',168:'start=DUAL168',169:'start=CENTRE169',170:'start=STEWARD170',171:'start=SEAMEN171',172:'start=QUIGGIN172',173:'start=LOCKER173',174:'start=POST174',175:'start=COURT175',176:'start=HATCH176',177:'start=PAIR177',178:'start=LINING178',179:'start=WATCH179',180:'start=CASING180',181:'start=STERN181',182:'start=LIGHT182',183:'start=HEAT183',184:'start=TIER184',185:'start=HOT185',186:'start=LIFT186',187:'start=CENTRE187',188:'start=BENCH188',189:'start=TANK189',190:'start=BAY190',191:'start=PAIR191',192:'start=STORE192',193:'start=NECK193',194:'start=BAY194',195:'start=DESK195',196:'start=BRINE196',197:'start=BILGE197',198:'start=REVEAL198',199:'start=FORE199',200:'start=PAINT200',201:'start=WING201',202:'start=STRIP202',203:'start=TRIPLE203',204:'start=FRAME204',205:'start=TANK205',206:'start=STEP206',207:'start=ALLEY207',208:'start=COLD208',209:'start=HALL209',210:'start=HINGE210',211:'start=RAIL211',212:'start=PIPE212',213:'start=FILTER213',214:'start=BASIN214',215:'start=GATES',216:'start=STERN216',217:'start=DRIVE217',218:'start=LIFT218',219:'start=BAY219',220:'start=BASIN214',221:'start=WC221',222:'start=CLOCK',223:'start=ALLEY223',224:'start=PLATE224',225:'start=CHAIN225',226:'start=C76',227:'start=GRANDE',228:'start=GRANDE',229:'start=CHAIN225',230:'review',231:'start=BASIN214',232:'start=R10',233:'start=ARCH233',234:'view=ForeSheer',235:'start=BASIN214',236:'start=A10',237:'start=PORT237',238:'start=BASIN214',239:'review',240:'start=SMOKE233',241:'start=ARCH241',242:'start=G3',243:'start=C14',244:'start=PORT244',245:'start=PORT245',246:'start=PORT246',247:'start=PORT247',248:'start=BERTH248',249:'view=Profile',250:'start=PORT250',251:'start=PORT251',252:'start=RACK252',253:'start=BERTH248',254:'start=WINE',255:'start=PORT255',256:'start=PORT250',257:'start=C32',258:'start=FAN258',259:'start=PORT259',260:'start=PORT260',261:'start=C34',262:'start=FAN258',263:'start=PORT263',264:'start=PORT264',265:'start=C38',266:'start=LEAD266',267:'start=PROM267',268:'start=VEST268',269:'start=AXIS269',270:'start=ENDS270',271:'start=BAY271',272:'view=Profile',273:'start=DOORS273',274:'start=G1',275:'start=G8',276:'start=BAY271',277:'start=BATH277',278:'start=G2',279:'start=LEAD266',280:'start=STRIP202',281:'start=BATH277',282:'start=MESS282',283:'start=P4',284:'start=B42',285:'start=BWARDP',286:'start=GRANDA',287:'start=E4',288:'start=WARD',289:'start=HOUSE289',290:'start=E4',291:'start=D1',292:'start=GRANDA',293:'start=A-1',294:'start=BATH277',295:'start=PORT295'}
Object.assign(views,{
 296:'view=Profile',297:'start=G8',298:'start=G4',299:'start=DCROSS299',
 300:'start=LINEN300',301:'start=AFTER306',302:'review=C017',303:'start=BATH305',
 304:'start=GRANDB',305:'start=BATH305',306:'start=AFTER306',307:'start=SIDE308P3',
 308:'start=SIDE308P3',309:'review=C017',310:'start=BATH305',311:'start=FOREPEAKD',
 312:'start=SEAL161',313:'review=C017',314:'start=BATH305',315:'start=TAILEXIT',
 316:'start=DBATH316',317:'start=BATH305',318:'start=COVER4P',319:'review=C017',320:'start=LANE320P1',321:'start=COLD321',
 322:'start=ELECTRIC322',323:'review=C017',324:'start=DBATH316',325:'start=PANTRY325',
 326:'start=DROOM326',327:'start=BATH327',328:'start=LOCKERS328',329:'start=LINEN300',330:'start=PORT330',331:'start=D37',332:'start=D14',333:'start=DPORT333',334:'start=D37',335:'start=TAILEXIT',
 337:'start=DARCH337',338:'start=CARGO338',339:'start=W27',340:'start=PEAK340',341:'start=DBATH316',342:'start=WATCH',343:'start=PEAK340',345:'start=LANE320S3',346:'start=D41',349:'start=AFTER349',351:'start=DARCH337',353:'start=CROSS353S4',354:'start=STEER354',355:'start=RUDDER355',357:'start=D38',360:'start=D12',361:'start=D08',362:'start=PORT362',
 363:'start=LADIES363',364:'start=SC364P3',365:'start=P3D365',366:'start=RAILS366',
 367:'start=SC367P2',368:'start=PF368',369:'start=RETURN369',370:'start=PEAK370P',
 371:'start=P2C365',372:'start=PEAK370P',373:'start=SC367P2',374:'start=PAIR374PF',
 375:'start=FROOMS',376:'start=P3F365',377:'start=DOORS273',378:'start=BATH378P',
 379:'start=BGRAND',380:'start=PEAK370P',381:'start=TUR',382:'start=B18',
 383:'start=BMID',384:'start=PEAK370S',385:'start=TUR',386:'start=B24',
 387:'start=B07',388:'start=B18',389:'start=PAIR374SA',390:'start=CSTARBOARDMAIDSANDVALETSSTATION',
 391:'start=CPORTPANTRYPASSAGE',392:'start=B20',393:'start=LANE393',394:'start=CSTARBOARDMAIDSANDVALETSSALOON',
 395:'start=C20',396:'start=CSTARBOARDMARCONIANDPOSTALSTAFF',397:'start=E3',398:'start=CPORTBARBERSHOP',
 399:'start=B20',400:'start=C125',401:'start=ECROSS',402:'start=CSTARBOARDMARCONIANDPOSTALSTAFF',
 403:'start=C69',404:'start=C87',405:'start=EGATE405',406:'start=B36',
 407:'start=CSTARBOARDBATH89',408:'start=B37',409:'start=EGANGWAY409',410:'start=CLINK410',
 411:'start=CLINK411',412:'start=BPRESS412',413:'start=EBRANCH413',414:'start=C69',
 415:'start=CLINK415',416:'start=EBED416B',417:'start=BPRESS417',418:'start=SALOON418',
 419:'start=CLINK419',420:'start=EBRANCH413',421:'start=B07',422:'start=BGLASS422S',
 423:'start=CLINK423',424:'start=EBRANCH413',425:'start=BDESK425',426:'start=LANE426',
 427:'start=EBRANCH413',428:'start=EBRANCH428',429:'start=EBED428H',430:'start=ELIGHT428',431:'start=CLINK431',432:'start=BCASE432',
 433:'start=ELINING433',434:'start=BANGLE434',435:'start=BCASE432',
 436:'start=EBRANCH436',437:'start=EINNER437',438:'start=EBRANCH436B',439:'start=ELIGHT439',
 440:'start=EBED416D',441:'start=EBASIN441',442:'start=ECASE442',443:'start=EWINDOW443',
 444:'start=EBASIN444',445:'start=FOREPEAKF',446:'start=EBASIN446',447:'start=TUR',
 448:'start=EWATCH448',449:'start=EWATCH449',450:'start=EWASH450',451:'start=GREASE451',
 452:'start=FWATCH452',453:'start=FWATCH453',454:'start=FWC454',455:'start=FROOMS',
 456:'start=GWATCH456',457:'start=GWATCH457',458:'start=GWASH458',459:'start=3',
 460:'start=ESEAMEN460',461:'start=ESEALIGHT461',462:'start=WCPORT462',463:'start=FSTERN',
 464:'start=FCROSS464',465:'start=FPORT465',466:'start=FSTAND466',467:'start=BMID',
 468:'start=GCROSS468',469:'start=GPORT469',470:'start=GBUNK470',471:'start=BGRAND',
 472:'start=GCORE472',473:'start=GPOST473',474:'start=GBED474',475:'start=BMID',
 476:'start=GCAB476',477:'start=GPORT477',478:'start=GCLEAR478',479:'start=3',
 480:'start=GHATCH480',481:'start=GSPUR481',482:'start=BUNK482',483:'start=CPORT',
 484:'start=GCAB484',485:'start=EPORT485',486:'start=LINEN486',487:'start=BGRAND',
 488:'start=CPORT488',489:'start=FSPUR489',490:'start=DGRIP490',491:'start=BOILER6',
 492:'start=FINNER492',493:'start=FALLEY492',494:'start=PRESS494',495:'start=BOILER6',
 496:'start=FD496',497:'start=FPORT497',498:'start=PRESS498',499:'start=BOILER5',
 500:'start=NPORT500',501:'start=EPORT501',502:'start=GRILLE502',503:'start=BOILER6',
 504:'start=FM504',505:'start=FLINEN505',506:'start=LOCKER506',507:'start=FEEDER140',
 508:'start=FGALLEY',509:'start=EPORT509',510:'start=BOARD510',511:'start=BPRESS511',512:'start=EPORT512',
 513:'start=ESTERN513',514:'start=BOARD514',515:'start=CAFE55',516:'start=PROVISION516',517:'start=LADDER6P',518:'start=MAIL518',519:'start=CROSS519',
 520:'start=NSTORE520',521:'start=COAL521',523:'start=FOREPEAKG',525:'start=3',
 526:'start=FOREPEAKORLOP',529:'start=BAG529',530:'start=MAIL530',533:'start=B20',
 528:'start=GRATE528P',531:'start=LADDER6P',532:'start=CONTROLS72',535:'start=COAL',537:'start=BOILER6',
 538:'start=CPORT',539:'start=TURBINEEXIT',540:'start=SHAFT122',541:'start=GRATE528S',542:'start=LANE393',543:'start=EN543',
 544:'start=EN544',545:'start=EO545',546:'start=GRATE546',547:'start=CPORT',
 548:'start=EO545',549:'start=BRINE165',550:'start=ENS550',551:'start=EO551',552:'start=SHAFT122',553:'start=ENS550',554:'start=BAG529',
 555:'start=P4',556:'start=PARCEL530',557:'start=EO551',558:'start=EPORT501',559:'start=HATCH559',
 560:'start=P4',561:'start=PEAK561',562:'start=FOREPEAKORLOP',
 563:'start=COVER1',564:'start=HOLD2',565:'start=TURBINE565',566:'start=BANGLE434',
 567:'start=HOLD1',568:'start=BAG529',
 569:'start=FAN569',570:'start=COVER6',571:'start=CASING571',572:'start=CLINK431',
 573:'start=PUMP573',574:'start=ASH',575:'start=SHAFT122',576:'start=CLINK431',577:'start=MAIL518',578:'start=PUMP578',
 579:'start=PUMP579',580:'start=BULL580',581:'start=EST',582:'start=3',583:'start=PUMP583',
 584:'start=HALL584',585:'start=COVER3',586:'start=PUMP586',587:'start=PUMP583',588:'start=ASH588',
 589:'start=BAG529',590:'start=PUMPS590',591:'start=ASH591J',592:'start=BCASE432',593:'start=COAL593',594:'start=COVER3',595:'start=WING595',
 596:'start=HOLD1',597:'start=ORDER597',598:'start=CROSS598',599:'start=BANGLE434',600:'start=FORE600',
 601:'start=MOTOR601',602:'start=HATCH602',603:'start=BRINE196',604:'start=6',605:'start=HATCH605',
 606:'start=ORDER597',607:'start=HATCH366',608:'start=WAIT608',609:'start=LINE609',610:'start=BUNKER610',
 611:'start=BUNKER610',612:'start=SPECIE612',613:'start=CLINIC613',614:'start=B016',615:'start=GRATE615',
 616:'start=RECESS616',617:'start=MAIL617',618:'start=RETURN618',619:'start=PRESS494',620:'start=ASH620',
 621:'start=BAGS621',622:'start=TWEEN622',623:'start=LIGHT623',624:'start=GEAR624',625:'start=ENGPORT',
 626:'start=WEB626',627:'start=WELL627',628:'start=PEAK628',629:'start=FD496',630:'start=4',
 631:'start=BEAM631',632:'start=WEB632',633:'start=STAY633',634:'start=GATE634P',635:'start=FD496'
})
export const studies=[]
for(const file of git('ls-tree','-r','--name-only','HEAD','docs').split('\n')){
 const slug=file.match(/^docs\/([a-z0-9-]+)\.md$/)?.[1]
 if(!slug)continue
 const sprint=studiesByFile[slug]??Number(slug.match(/^sprint(\d+)(?:-plan)?$/)?.[1])
 if(!sprint&&slug!=='sources')continue
 const body=git('show','HEAD:'+file)
 const revisions=git('log','--format=%H','--',file).split('\n')
 const title=body.split('\n')[0].replace(/^# +/,'').replace(/^.*?\d+ · /,'')
 const sources=[...new Set(Array.from(body.matchAll(/https?:\/\/(?:[^\s()\]>"`]|\([^()\s]+\))+/g),m=>m[0].replace(/[.,;]+$/,'')))]
 const paragraphs=body.replace(/!?\[([^\]]*)\]\([^)]+\)/g,'$1').replace(/[*`]/g,'').split(/\n\s*\n/).map(p=>p.replace(/\s+/g,' ').trim()).filter(Boolean)
 const links=[...new Set(Array.from(body.matchAll(/\(sprint(\d+)\.md/g),m=>Number(m[1])).filter(n=>n>sprint))]
 const diagram=slug==='sprint'+sprint&&body.includes('(plan-'+sprint+'.svg)')?'plan-'+sprint+'.svg':undefined
 studies.push({slug,diagram,sprint:sprint||0,title,sources,paragraphs,revisions,links,view:slug==='boat-deck-review'?'start=SOFFIT':slug==='counter'?'view=SternProfile':slug==='hull-markings'?'view=BowName':views[sprint]})
}
studies.sort((a,b)=>b.sprint-a.sprint)
const folder='dist/pages/research'
mkdirSync(folder,{recursive:true})
for(const {diagram} of studies)if(diagram)writeFileSync(folder+'/'+diagram,git('show','HEAD:docs/'+diagram))
writeFileSync(folder+'/index.html',readFileSync('site/research.html','utf8')
 .replace('/*studies*/',()=>JSON.stringify(studies).replaceAll('<','\\u003c')))
console.log('Indexed',studies.length,'public studies')

// The register is loaded only on demand. Keep it out of the explorer.
const register=['reuse414','savings414','codec418','blocks426','blocks447','blocks455','blocks459','blocks463','blocks467','blocks471','blocks475','blocks479','blocks483','blocks487','compressed491','fine479','whole495','furnace503','delivery511'].map(name=>{
 const csv=git('show','HEAD:docs/spaces/'+name+'.csv')
 writeFileSync(folder+'/'+name+'.csv',csv+'\n')
 return csv.split('\n').slice(1).map(line=>line.split(','))
})
writeFileSync(folder+'/reuse.html',readFileSync('site/reuse.html','utf8')
 .replace('/*register*/',()=>JSON.stringify(register).replaceAll('<','\\u003c')))

for(const name of ['tables515','sightlines513','fixed525','dresser533','room538','mid547','lower547','dining555','combined560','forward566','trim572','aft576','rail582','plant587','cabin592','berth599','framing604','firing606','seat614','press619','rim625','case629','bunk635']){
 // The 18,018-row bunk trial exceeds the default child-process buffer.
 // Preserve the committed bytes and keep the download out of the index.
 const data=execFileSync('git',['show','HEAD:docs/spaces/'+name+'.csv'],{maxBuffer:32*1024*1024})
 writeFileSync(folder+'/'+name+'.csv',data)
}
const lower=git('show','HEAD:docs/spaces/lower-access.json')
writeFileSync(folder+'/lower-access.json',lower+'\n')
writeFileSync(folder+'/lower.html',readFileSync('site/lower.html','utf8')
 .replace('/*lower*/',()=>lower.replaceAll('<','\\u003c')))
