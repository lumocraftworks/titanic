import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
try{
 for(const width of [390,1280]){
   const page=await browser.newPage({viewport:{width,height:850},hasTouch:width<500})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.goto(process.env.VIEWER?new URL('Plan.html',process.env.VIEWER).href:pathToFileURL('dist/form/Plan.html').href)
   assert.deepEqual(errors,[])
   for(const d of await page.locator('option').allTextContents()){
     await page.selectOption('#deck',{label:d})
     assert.equal(await page.locator('polygon[data-room]').count(),await page.locator('#list button').count())
   }
   await page.selectOption('#deck','G')
   assert(await page.locator('.fit36').count()>50)
   await page.uncheck('#outlines')
   assert.equal(await page.locator('.fit36').count(),0)
   await page.check('#outlines')
   await page.fill('#search','R36-001')
   await page.locator('#list button').first().click()
   assert((await page.locator('#item').textContent()).includes('R36-001'))
   await page.selectOption('#deck','Hold')
   await page.click('#gaps')
   assert(await page.locator('polygon[data-room=Hold020][fill="#cd8059"]').count()>0)
   assert(await page.isVisible('#gapkey'))
   await page.click('#gaps')
   assert(!await page.isVisible('#gapkey'))
   await page.fill('#search','Standing point only')
   assert.equal(await page.locator('#list button').count(),0)
   for(const term of ['No walking area','No clear sample','Pool basin','Flight sampled','Separate route sample']){
     await page.fill('#search',term)
     await page.locator('#list button').first().click()
     assert((await page.innerText('#item')).includes(term))
   }
   for(const [term,view] of [['shaft tunnel · port','SHAFT122'],['shaft tunnel · starboard','SHAFT'],['electrical generating room','DYNAMO123'],['port private bath 114','BATH125'],['starboard private bath 113','BATH120'],['third-class waiting room','WAIT608'],['third-class surgery','SURGERY608'],['third-class after stair hall','AFTERD'],['open promenade return · port','R9'],['open promenade return · starboard','RETURN618'],['after grand staircase','R10'],['café parisien','R8'],['restaurant kitchen','R11'],['second-class smoking room','P2'],['second-class library','P3'],['second-class dining saloon','P4'],
       ['reading and writing room','A2'],['first-class lounge','A4'],['port after gallery','A6'],
       ['smoking room and hearth','A11'],['smoking room bar','A12'],['smoking room pantry','A13'],['verandah café and palm court · port','A10']]){
     await page.fill('#search',term)
     await page.locator('#list button').filter({hasText:term==='after grand staircase'?/^C[0-9]/:term}).first().click({timeout:3000})
     assert((await page.getAttribute('#item a','href',{timeout:3000})).endsWith('?start='+view))
   }
   for(const [term,name] of [['gymnasium','Gymnasium'],['cargo hold','No. 1 cargo hold'],['swimming pool','Swimming bath · basin']]){
     await page.fill('#search',term)
     await page.locator('#list button').filter({hasText:name}).first().click()
     assert((await page.innerText('#item')).includes(name))
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
   await page.screenshot({path:'output/register'+width+'.png'})
   await page.locator('summary').first().click()
   await page.locator('details[open] button').first().click({timeout:3000})
   assert(await page.locator('h2').innerText().then(t=>!t.includes('basin')))
   await page.click('#fit')
   await page.uncheck('#dots')
   assert.equal(await page.locator('circle').count(),0)
   assert.deepEqual(errors,[])
   const atlas=page.url().split('#')[0]
   await page.goto(atlas+'#?deck=E&level=E&x=-10.28&s=158.64&yaw=3.1416')
   await page.reload()
   await page.waitForSelector('#you',{timeout:3000})
   assert.equal(await page.inputValue('#deck'),'E')
   async function select(id){
     await page.fill('#search',id)
     await page.locator('#list button').first().click()
     await page.click('#findRoute')
   }
   await select('G047')
   assert.deepEqual(await page.locator('#stops button').allTextContents(),['E Deck','F Deck','G Deck'])
   assert(await page.locator('.walk37').count()>0)
   await page.locator('#stops button').nth(1).click()
   assert.equal(await page.inputValue('#deck'),'F')
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await select('Hold020')
   assert.match(await page.innerText('#routeStatus'),/No continuous/)
   await select('G002')
   assert.doesNotMatch(await page.innerText('#routeStatus'),/No continuous/)
   assert((await page.locator('#stops button').allTextContents()).includes('G Deck'))
   await page.click('#setStart')
   await select('Tunnel001')
   assert.deepEqual(await page.locator('#stops button').allTextContents(),['G Deck','Tunnel'])
   await page.click('#resetRoute')
   assert.equal(await page.locator('.walk37').count(),0)
   assert.deepEqual(errors,[])
   console.log(width,'passed')
 }
}finally{await browser.close()}
