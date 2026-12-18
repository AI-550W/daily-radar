import {rank} from './core.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
const rows=Array.from({length:15},(_,stars)=>({name:'r'+stars,stars}))
test('first day',()=>assert.equal(rank(rows,{})[0].stars,14))
test('unique',()=>assert.equal(rank([...rows,...rows],{}).length,10))
test('delta',()=>assert.deepEqual(rank(rows,{r1:0,r14:16}).slice(0,2).map(x=>x.delta),[1,-2]))
