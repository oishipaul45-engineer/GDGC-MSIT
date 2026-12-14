import { chromium } from 'playwright';
import fs from 'node:fs/promises';
const browser=await chromium.launch({channel:"msedge",headless:false});
const url=process.env.QA_URL||'http://127.0.0.1:5173';
await fs.mkdir('test-results',{recursive:true});
let failures=[];
try {
for(const [name,width,height] of [['mobile',390,844],['tablet',768,1024],['desktop',1440,900]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 page.on('pageerror',e=>failures.push(`${name}: ${e.message}`));
 await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('h1').first().waitFor();
 // Trigger lazy images and scroll-reveal sections.
 await page.evaluate(async()=>{for(const e of document.querySelectorAll('main section')){e.scrollIntoView();await new Promise(r=>setTimeout(r,100));}window.scrollTo(0,0)});
 await page.evaluate(async()=>{const imgs=[...document.querySelectorAll("main img")];imgs.forEach(i=>i.loading="eager");await Promise.race([Promise.allSettled(imgs.map(i=>i.decode())),new Promise(r=>setTimeout(r,10000))]);});
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
 const broken=await page.locator('main img').evaluateAll(es=>es.filter(e=>!e.complete||!e.naturalWidth).map(e=>e.getAttribute('src')));
 if(overflow)failures.push(`${name}: horizontal overflow`);if(broken.length)failures.push(`${name}: broken assets ${broken.join(', ')}`);
 await page.screenshot({path:`test-results/${name}-light.png`,fullPage:true,animations:'disabled'});
 await page.getByRole('button',{name:'Dark mode',exact:true}).click();
 await page.reload();await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
 await page.screenshot({path:`test-results/${name}-dark.png`,fullPage:true,animations:'disabled'});
 await page.goto(url+'/join');await page.getByRole('heading',{name:'Identity',exact:true}).waitFor();
 await page.goto(url+'/admin/login');await page.getByRole('heading',{name:'Sign in',exact:true}).waitFor();
 console.log(`Checked ${name}`);await page.close();
}
} finally {await browser.close();}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log('Browser smoke checks passed. Review test-results screenshots for visual quality.');


