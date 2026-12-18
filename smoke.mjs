import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const dom=new JSDOM(fs.readFileSync('dist/index.html','utf8'),{runScripts:'dangerously',url:'https://example.org/'})
const doc=dom.window.document, wait=()=>new Promise(r=>setTimeout(r,80))
await wait()
const count=()=>doc.querySelectorAll('article').length
assert.equal(count(),10)
for(const i of [1,2,0]){
 doc.querySelectorAll('nav button')[i].click();await wait();assert.equal(count(),10)
}
doc.querySelector('.actions button').click();await wait()
doc.querySelectorAll('nav button')[3].click();await wait();assert.equal(count(),1)
const field=doc.querySelector('input')
Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value').set.call(field,'zzz-no-match')
field.dispatchEvent(new dom.window.Event('input',{bubbles:true}));await wait();assert.equal(count(),0)
doc.querySelector('header button').click();await wait()
assert.ok(doc.querySelector('.night'))
console.log('UI OK')
dom.window.close()
