import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch()
const latest=Math.max(...execFileSync('git',['ls-tree','-r','--name-only','HEAD','docs'],{encoding:'utf8'})
 .split('\n').map(n=>Number(n.match(/^docs\/sprint(\d+)\.md$/)?.[1]||0)))
try{
 for(const width of [1200,375]){
   const page=await browser.newPage({viewport:{width,height:830},hasTouch:width===375})
   page.setDefaultTimeout(5000)
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.goto(process.argv[2]||pathToFileURL(resolve('dist/pages/research/index.html')).href)
   const input=page.locator('input'),select=page.locator('select')
   await select.selectOption(String(latest))
   assert(await page.locator('li').count()>0)
   for(const n of [22,23,24,25,291,292,294,303,305,309,310,312,313,315,317,321,323,333,334,335,337,338,340,343,345,349,353,354,355,357,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,523,525,526,528,529,530,531,532,533,535,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635])if(n<=latest){
     await select.selectOption(String(n))
     const diagram=page.locator('a[href="plan-'+n+'.svg"]')
     await diagram.waitFor()
     if(n===323){
       const trial=page.locator('a.trial323')
       assert.equal(await trial.getAttribute('href'),'c-deck-323/')
       assert.equal(await trial.locator('img').getAttribute('src'),'plan-323.svg')
     }
     assert.equal(await diagram.evaluate(a=>new Promise(resolve=>{
       const img=new Image()
       img.onload=()=>resolve(img.naturalWidth>0&&img.naturalHeight>0)
       img.onerror=()=>resolve(false)
       img.src=a.href
     })),true)
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
   }
   for(const n of [336,344,348,350,352,356,358,359])if(latest>=n){
     await select.selectOption(String(n))
     assert.equal(await page.locator('a.trial323').getAttribute('href'),'c-deck-323/')
   }
   await select.selectOption('1')
   await input.fill('forecastle')
   const row=page.locator('li').first()
   const detail=row.locator('summary')
   if(width===375)await detail.tap()
   else await detail.press('Enter')
   await row.getByText('Commit 3a1b374').waitFor()
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
   await input.fill('nonesuch-test')
   assert(await page.locator('#empty').isVisible())
   await page.locator('button').click()
   await page.locator('#empty').waitFor({state:'hidden'})
   await select.selectOption('20')
   await page.getByText('Later study 21').waitFor()
   for(const [number,query] of [[58,'view=Hawse'],[59,'start=BERTH59'],[60,'start=HALL'],[297,'start=G8'],[298,'start=G4'],[309,'review=C017'],[311,'start=FOREPEAKD'],[312,'start=SEAL161']]){
     await select.selectOption(String(number))
     assert.equal(await row.getByText('View aboard').getAttribute('href'),'../explore/?'+query)
   }
   await select.selectOption('57')
   await input.fill('mast')
   await row.locator('summary').click()
   await row.locator('a[href*="norwayheritage.com"]').waitFor()
   assert.equal(await row.getByText('View aboard').getAttribute('href'),'../explore/?view=WingCab')
   if(process.argv[2]){
     await page.reload()
     assert.equal(await input.inputValue(),'mast')
     assert.equal(await select.inputValue(),'57')
   }
   assert.deepEqual(errors,[])
   await page.close()
 }
 console.log('Archive search, source links, revisions, keyboard, touch, zero results and Sprint '+latest+' passed')
}finally{await browser.close()}
