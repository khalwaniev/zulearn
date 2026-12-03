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
assert.deepEqual(v.literature_sequence.filter(x=>x.canonical_id).map(x=>x.canonical_id).sort(),ids(a.papers));
const dc=new Map(v.concepts.map(x=>[x.id,x])),seen=new Set(),active=new Set();function visit(id){assert.ok(!active.has(id));if(seen.has(id))return;assert.ok(dc.has(id));active.add(id);for(const dep of dc.get(id).preferred_predecessor_concepts)visit(dep);active.delete(id);seen.add(id)}
for(const x of v.concepts){assert.ok(x.independent_concept_check.length>20&&x.early_entry_condition.length>10);visit(x.id)}assert.equal(seen.size,112);
const protectedPaths=['curriculum/v1','data','docs/activities.json','docs/resources.json','docs/syllabus.json','docs/progress.json','docs/complementary-audit.json','research/curation','learning','assessment','tracking','practice','reading'];
const diff=cp.execFileSync('git',['diff','--name-only',v.baseline,'HEAD','--',...protectedPaths],{encoding:'utf8'}).trim();assert.deepEqual(diff.split('\n').filter(Boolean).filter(f=>f!=='learning/CHATGPT_TUTOR.md'),[]);
console.log('PASS: 109 competencies, 112 concepts, 17 paper IDs, dependency order and priority closure; protected trees unchanged');

const M=require('../docs/model.js'), {loadData}=require('./progress-batch.cjs');const live=loadData(),blank={schema_version:1,records:{}};assert.ok(M.validateRegistry(live));assert.ok(M.validProgress(live,load('docs/progress.json')));assert.equal(M.activeBranches(live).length,21);assert.deepEqual(M.checklistStats(live,blank),{total:21,done:0});const first=M.activeBranches(live)[0];const batch=M.batchDraft(live,blank,{[first.id]:{record:{status:'completed_reported',evidence:[]}}});const merged=M.applyBatch(live,blank,batch,{authorized:true});assert.deepEqual(Object.keys(merged.records),[first.id]);assert.throws(()=>M.batchDraft(live,blank,{'UNIT-DP-01':{record:{status:'completed_reported',evidence:[]}}}),/Historical/);assert.throws(()=>M.applyBatch(live,blank,batch),/authorization/);console.log('PASS active competition scopes and historical isolation');
