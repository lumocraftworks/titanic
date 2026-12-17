// Read only committed studies. Local review notes never enter the public index.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim()
const studiesByFile={counter:56,'hull-markings':56,exterior:1,forecastle:1,routes:2,form:3,'raised-decks':4,fittings:5,outfit:6,foredeck:7,skin:8}
const views={1:'view=Forecastle',3:'view=Profile',7:'view=Anchor',20:'start=A4',55:'start=SMOKE55',56:'view=SternLights',57:'view=WingCab',58:'view=Hawse',59:'start=BERTH59',60:'start=HALL',62:'view=Wireless',63:'start=CABIN63',64:'start=SWITCH64',66:'view=Steam',67:'start=BASIN67',68:'start=ICE68',69:'review=C129',70:'review=C129',71:'start=STEERING',72:'start=CONTROLS72',73:'review=X052/2',74:'review=C132',75:'start=RECEIVER75',76:'start=VENT76',77:'review=Boat081',78:'review=C129',79:'start=DRIVE79',80:'start=STEAM80',81:'review=X1128/1',82:'start=CABIN82',83:'start=WIND83',84:'start=CONTROL84',85:'start=LOOK85',86:'start=CABIN86',87:'start=DRIVE87',88:'start=FAN88',89:'review=X844/1',90:'start=CABIN90',91:'start=BITTS91',92:'start=FIRE92',93:'review=X884/1',94:'start=CABIN94',95:'start=STEER95',96:'start=GAUGE96',97:'review=R36-225',98:'start=CABIN98',99:'start=CHAIN99',100:'start=FEED100',101:'start=WALL101',102:'start=SUITE102',103:'start=BERTH103',104:'start=BERTH59',105:'start=WELL105',106:'start=CABIN106',107:'start=SUITE107',108:'start=PORT108',109:'start=PUMP109',110:'start=SUITE110',111:'start=CABIN111',112:'start=BERTH112',113:'start=DRIVE113',114:'start=FLAT114',115:'start=CABIN115',116:'start=JAMB116',117:'start=CALL117',118:'start=SEAT118',119:'start=BUNK119',120:'start=BATH120',121:'start=CALL121',122:'start=SHAFT122',123:'start=DYNAMO123',124:'start=BUNK124',125:'start=BATH125',126:'start=JAMB126',127:'start=BUNK127',128:'start=LINE128',129:'start=BUNK129',130:'start=BERTH130',131:'start=COURT131',132:'start=FIELD132',133:'start=BYPASS133',134:'start=PERM134',135:'start=AFT135',136:'start=METERS136',137:'start=STAIR137',138:'start=BERTH138',139:'start=FWD139',140:'start=FEEDER140',141:'start=CROSS141',142:'start=SEAT142',143:'start=ENGINEER143',144:'start=LATHE144',145:'start=DOOR145',146:'start=CABIN146',147:'start=MESS147',148:'start=AIR148',149:'start=STAFF149',150:'start=LINING150',151:'start=MESS151',152:'start=AUX152',153:'start=FRUIT153',154:'start=PORT154',155:'start=WAITERS155',156:'start=REG156',157:'start=STORES157',158:'start=RANGE158',159:'start=BAY159',160:'start=FILTER160',161:'start=SEAL161',162:'start=POST162',163:'start=WASH163',164:'start=HEATER164',165:'start=BRINE165',166:'start=OIL166',167:'start=LINEN167',168:'start=DUAL168',169:'start=CENTRE169',170:'start=STEWARD170',171:'start=SEAMEN171',172:'start=QUIGGIN172',173:'start=LOCKER173',174:'start=POST174',175:'start=COURT175',176:'start=HATCH176',177:'start=PAIR177',178:'start=LINING178',179:'start=WATCH179',180:'start=CASING180',181:'start=STERN181',182:'start=LIGHT182',183:'start=HEAT183',184:'start=TIER184',185:'start=HOT185',186:'start=LIFT186',187:'start=CENTRE187',188:'start=BENCH188',189:'start=TANK189',190:'start=BAY190',191:'start=PAIR191',192:'start=STORE192',193:'start=NECK193',194:'start=BAY194',195:'start=DESK195',196:'start=BRINE196',197:'start=BILGE197',198:'start=REVEAL198',199:'start=FORE199',200:'start=PAINT200',201:'start=WING201',202:'start=STRIP202',203:'start=TRIPLE203',204:'start=FRAME204',205:'start=TANK205',206:'start=STEP206',207:'start=ALLEY207',208:'start=COLD208',209:'start=HALL209',210:'start=HINGE210',211:'start=RAIL211',212:'start=PIPE212',213:'start=FILTER213',214:'start=BASIN214',215:'start=GATES',216:'start=STERN216',217:'start=DRIVE217',218:'start=LIFT218',219:'start=BAY219',220:'start=BASIN214'}
const studies=[]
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
 studies.push({slug,sprint:sprint||0,title,sources,paragraphs,revisions,links,view:slug==='counter'?'view=SternProfile':slug==='hull-markings'?'view=BowName':views[sprint]})
}
studies.sort((a,b)=>b.sprint-a.sprint)
const folder='dist/pages/research'
mkdirSync(folder,{recursive:true})
writeFileSync(folder+'/index.html',readFileSync('site/research.html','utf8')
 .replace('/*studies*/',()=>JSON.stringify(studies).replaceAll('<','\\u003c')))
console.log('Indexed',studies.length,'public studies')
