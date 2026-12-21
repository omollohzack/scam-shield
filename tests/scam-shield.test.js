import test from 'node:test';import assert from 'node:assert';
import {readFileSync} from 'node:fs';import {scoreMessage} from '../src/score.js';import {checklist} from '../src/checklist.js';
const cases=JSON.parse(readFileSync(new URL('../fixtures/cases.json',import.meta.url)));
for(const c of cases) test(`case ${c.id} ${c.label}`,()=>{
 const r=scoreMessage(c.text);
 if(c.label==='scam') assert.ok(r.score>=30,JSON.stringify(r));
 if(c.label==='legit') assert.ok(r.score<30,JSON.stringify(r));
 assert.ok(Array.isArray(r.reasons)); assert.ok(checklist(r).length>=3);
});
test('explainable',()=>{const r=scoreMessage(cases[0].text);assert.ok(r.reasons.length>0)});
