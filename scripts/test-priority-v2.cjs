'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const cp=require('node:child_process');
const load=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const v=load('docs/priority-map.json'), c=load('data/curriculum.json').competencies,d=load('data/deep_path.json').concepts,r=load('docs/resources.json'),a=load('docs/activities.json');
const ids=x=>x.map(y=>y.id).sort();
assert.deepEqual(ids(v.competencies),ids(c));assert.deepEqual(ids(v.concepts),ids(d));assert.deepEqual(ids(v.literature),ids(a.papers));
const m=new Map(v.competencies.map(x=>[x.id,x])), pos=new Map(v.competencies.map((x,i)=>[x.id,i]));
for(const x of c){const y=m.get(x.id);assert.deepEqual(y.entry_prerequisites,x.entry_prerequisites);assert.equal(y.conditional_depth,x.conditional_depth);assert.equal(y.independent_mastery_evidence,x.independent_evidence);assert.ok([1,2,3].includes(y.primary_priority)&&y.earliest_entry<=y.primary_priority);for(const z of x.entry_prerequisites){assert.ok(pos.get(z)<pos.get(x.id));assert.ok(m.get(z).earliest_entry<=y.earliest_entry)}}
const b=new Set(r.platforms.flatMap(p=>p.categories.flatMap(c=>c.branches.map(b=>b.id))));
for(const x of v.concepts){assert.ok(b.has(x.canonical_branch_id));assert.ok(x.competency_ids.every(y=>m.has(y)));assert.ok([1,2,3].includes(x.primary_priority)&&x.earliest_entry<=x.primary_priority)}
for(const x of v.literature)assert.ok(b.has(x.id));
const protectedPaths=['curriculum/v1','data','docs/activities.json','docs/resources.json','docs/syllabus.json','docs/progress.json','docs/complementary-audit.json','docs/model.js','research/curation','learning','assessment','tracking','practice','reading'];
const diff=cp.execFileSync('git',['diff','--name-only',v.baseline,'HEAD','--',...protectedPaths],{encoding:'utf8'}).trim();assert.equal(diff,'');
console.log('PASS: 109 competencies, 112 concepts, 17 paper IDs, dependency order and priority closure; protected trees unchanged');
