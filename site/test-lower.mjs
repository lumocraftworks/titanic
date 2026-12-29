import {chromium} from 'playwright'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const rows=JSON.parse(readFileSync('docs/spaces/lower-access.json'))
for(const row of rows.filter(r=>r.pending)){
 assert(Number.isInteger(row.study)&&row.observation?.length,row.id)
}
const browser=await chromium.launch()
try{
 for(const width of [375,1200]){
  const page=await browser.newPage({viewport:{width,height:810},hasTouch:width===375})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(process.argv[2]||pathToFileURL('dist/pages/research/lower.html').href)
  assert.deepEqual(errors,[])
  assert.equal(await page.locator('li').count(),34)
  assert.equal(await page.locator('li a[href*="start="]').count(),rows.filter(r=>r.visit).length+13)
  assert.equal(await page.locator('li').filter({hasText:'Hold003'}).locator('a[href="../explore/?start=GRATE546"]').count(),1)
  assert.equal(await page.locator('li').filter({hasText:'Orlop026'}).locator('a[href="./?s=632"]').count(),1)
  for(const id of ['Orlop003','Hold003'])assert.equal(await page.locator('li').filter({hasText:id}).locator('a[href="./?s=626"]').count(),1)
  for(const [study,start,n] of [[559,'HATCH559',1],[561,'PEAK561',2],[562,'FOREPEAKORLOP',2]]){
    const group=page.locator('li').filter({has:page.locator('a[href="./?s='+study+'"]')})
    assert.equal(await group.locator('a[href="../explore/?start='+start+'"]').count(),n)
  }
  const turbine=page.locator('li').filter({hasText:'Orlop021'})
  for(const visit of ['TURBINEEXIT','TURBINE565']){
    assert.equal(await turbine.locator('a[href="../explore/?start='+visit+'"]').count(),1)
  }
  assert.equal(await turbine.locator('a[href="./?s=565"]').count(),1)
  for(const [id,n] of [['Hold003',607],['Orlop026',608],['Hold020',609],['Orlop006',556],['Orlop006',610],['Orlop002',622],['Lower002',622]]){
    assert.equal(await page.locator('li').filter({hasText:id}).locator('a[href="./?s='+n+'"]').count(),1)
  }
  const shaft=page.locator('li').filter({hasText:'Hold020'})
  assert.equal(await shaft.locator('a[href="./?s=557"]').count(),1)
  assert.equal(await shaft.locator('a[href="./?s=552"]').count(),1)
  for(const visit of ['SHAFT122','EN544','EO551','BRINE165','CASING571','LINE609']){
    assert.equal(await shaft.locator('a[href="../explore/?start='+visit+'"]').count(),1)
  }
  for(const visit of ['PUMP573','EVAP573','ENGINEEXIT','CONTROLS72']){
    assert.equal(await page.locator('li').filter({hasText:'Orlop020'}).locator('a[href="../explore/?start='+visit+'"]').count(),1)
  }
  for(const [code,text] of [['FOREPEAKORLOP','Descend to the tank top'],['BAG529','Take the baggage stair'],['PARCEL530','Open the mail room door'],['MOTOR601','Inspect the tween deck'],['SPECIE612','Inspect the specie room'],['TWEEN622','Inspect No. 1 Orlop']]){
    assert.deepEqual(await page.locator('li a[href="../explore/?start='+code+'"]').allTextContents(),
      Array(code==='FOREPEAKORLOP'?3:1).fill(text))
  }
  for(const row of rows)assert.equal(await page.locator('a[href="../explore/?review='+row.id+'"]').count(),1)
  for(const [n,label] of ['All','Isolated walks','Orlop','Hold','Lower'].entries()){
   await page.getByRole('button',{name:new RegExp('^'+label)}).click()
   assert.equal(await page.locator('li:visible').count(),rows.filter(r=>!n||(n===1?r.survey==='Separate route sample':r.deck===label)).length)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  for(const [label,match] of [['Connected',r=>!r.pending&&r.survey==='Main route group'],['Under review',r=>r.pending]]){
    await page.getByRole('button',{name:new RegExp('^'+label)}).click()
    assert.equal(await page.locator('li:visible').count(),rows.filter(match).length)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await page.getByRole('button',{name:/^No. 1 hold/}).click()
  assert.equal(await page.locator('li:visible').count(),3)
  for(const id of ['Orlop002','Lower002','Hold002']){
    const entry=page.locator('li:visible').filter({hasText:id})
    assert.equal(await entry.count(),1)
    assert.equal(await entry.locator('a[href="./?s=622"]').count(),1)
    assert.equal(await entry.locator('a[href="./?s='+rows.find(r=>r.id===id).study+'"]').count(),1)
  }
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  for(const [label,study,n] of [['Ladder transit',531,6],['Coal storage',535,6],['Turbine',532,1],['Refrigeration',573,1],['Shaft escape',540,1],['Cargo access',541,2],['Specie room',612,1],['Aft cargo',559,1],['Afterpeak tank',561,2],['Forepeak tank',562,2],['No. 2 hold',601,1]]){
    await page.getByRole('button',{name:new RegExp('^'+label)}).click()
    assert.equal(await page.locator('li:visible').count(),n)
    assert.equal(await page.locator('li:visible a[href="./?s='+study+'"]').count(),n)
    assert.equal(rows.filter(r=>r.study===study&&r.pending).length,n)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  assert.deepEqual(errors,[])
  console.log(width,'lower deck reviews and links passed')
  await page.close()
 }
}finally{await browser.close()}
