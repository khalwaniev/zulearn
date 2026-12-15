'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process'),M=require('../docs/app.js');
const m=JSON.parse(fs.readFileSync('docs/learning-path.json')),a=JSON.parse(fs.readFileSync('docs/complementary-audit.json')),p=JSON.parse(fs.readFileSync('docs/progress.json')),l=M.leaves(m.sections),by=new Map(l.map(x=>[x.id,x]));
assert.ok(M.validate(m));assert.equal(l[0].id,'LP-GGA-RULES');assert.equal(new Set(l.map(x=>x.id)).size,l.length);const evidence=JSON.parse(fs.readFileSync('LEARNING_PATH_EVIDENCE.json'));assert.ok(m.bank.every(x=>a.entries.some(y=>y.id===x.id&&y.status==='confirmed_complementary')||Object.hasOwn(evidence.competition_revision.bank_adjudications,x.id)));assert.ok(m.bank.every(x=>l.filter(y=>y.id===x.id).length===1));assert.ok(l.filter(x=>x.kind==='concept').every(x=>x.locator.includes('Deep-Path Everything')));assert.ok(l.every(x=>!M.completion(x.id,by,{},p)||x.committed_id));assert.equal(M.completion(l[0].id,by,{[l[0].id]:true},p),true);assert.equal(M.completion(l[0].id,by,{[l[0].id]:false},p),false);
const pos=id=>l.findIndex(x=>x.id===id);
for(const [a,b] of [["OS-PA2-TI-4.133","OS-PA2-TI-4.47"],["LP-PYTHON","LP-UNIT-TT-PLAN-NUMPY-SECTION-1"],["LP-D001","D024"],["D107","LP-ALG-SYN"],["LP-ALG-SYN","LP-ARC-007bbfb7"],["LP-D003","LP-D002"],["LP-D025","LP-UNIT-DML-PROJECTS-3B579ABA3C31"],["LP-D070","LP-UNIT-DML-PROJECTS-78F1D6EAB3F7"],["LP-UNIT-DML-PROJECTS-78F1D6EAB3F7","LP-D071"],["LP-TT-ENV","LP-UNIT-DML-PROJECTS-A430C8767EE5"],["LP-D036","LP-UNIT-DML-PROJECTS-AA0292BEC707"],["LP-UNIT-DML-PROJECTS-AA0292BEC707","LP-D037"],["LP-D057","LP-D059"]])assert.ok(pos(a)>=0&&pos(a)<pos(b),a+' before '+b);
const targetAudit = evidence.competition_revision.target_audit;
const foundationAudit = evidence.competition_revision.foundation_entry_audit;
const firstRunAudit = evidence.competition_revision.competition_first_run;
const knowledgeAudit = evidence.competition_revision.knowledge_coverage;
const independentAudit = evidence.competition_revision.independent_audit_refinement;
const pathAt = hash => JSON.parse(cp.execFileSync('git', ['show', hash + ':docs/learning-path.json'], {encoding: 'utf8'}));
assert.equal(l.length, knowledgeAudit.resources_before + knowledgeAudit.added.length);
assert.equal(m.bank.filter(x=>x.problem&&x.hint&&x.solution).length,6);
for(const [a,b] of [['LP-GGA-BENCHMARK','LP-FRA-01'],['LP-GGA-EARLY-BASELINE','CP-02'],['LP-GGA-EARLY-BASELINE','LP-GGA-PRACTICE'],['CP-01','LP-ARC1-TRANSFER'],['LP-DML-1878','LP-DML-FEWSHOT-LAB'],['LP-ARC3-PREVIEW','LP-ARC3-MILESTONE1'],['LP-DREAMCODER','CP-04']])assert.ok(pos(a)>=0&&pos(a)<pos(b),a+' before '+b);
assert.equal(m.bank.length,36);
assert.ok(l.every(x=>x.title&&x.scope&&x.locator));
for(const [a,b] of [["LP-GGA-RULES","LP-FRA-01"],["LP-ARC-GUIDE","LP-ARC-007bbfb7"],["LP-ARC2020","LP-ALG-SYN"],["LP-ALG-SYN","CP-01"],["LP-D037","LP-DML-1878"],["LP-DML-1876","CP-03"],["LP-ARC3-PREVIEW","CP-03"],["LP-D054","LP-TTT"],["LP-TTT","LP-NVARC"],["LP-NVARC","CP-05"],["LP-ARCMEMO","CP-04"],["LP-D085","CP-06"]])assert.ok(pos(a)>=0&&pos(a)<pos(b),a+' before '+b);
assert.ok(evidence.competition_revision.deferred.every(x=>!by.has(x.id)||evidence.competition_revision.system_refinement.restored.includes(x.id)));
const diff=cp.execFileSync('git',['diff','--name-only','c5a0cfd7fedb9bfe3b01cdb53f102b44372d7946','HEAD','--','curriculum/v1','data','learning','research','tracking','assessment','practice','reading','docs/progress.json','docs/resources.json','docs/activities.json','docs/priority-map.json','docs/complementary-audit.json'],{encoding:'utf8'});assert.deepEqual(diff.trim().split('\n').filter(Boolean).filter(f=>f!=='learning/CHATGPT_TUTOR.md'),[]);for(const [a,b] of [["OS-PA2-TI-3.97","OS-PA2-TI-5.7"],["LP-D082","CP-02"],["LP-GGA-EARLY-BASELINE","CP-02"],["CP-02","LP-D033"],["LP-ARC3-TOOLKIT","LP-D070"],["LP-D057","LP-D059"],["LP-MCS-PROOF","LP-MAT-PROOF"],["LP-MCS-GRAPH","LP-ALG-SEARCH"],["LP-ALG-SEARCH","LP-ALG-SYN"]])assert.ok(pos(a)>=0&&pos(a)<pos(b),a+' before '+b);for(const id of ['CP-01','CP-02','CP-03','CP-04','CP-05','CP-06']){const key=by.get(id).completion_key;assert.equal(M.completion(id,by,{[id]:true},p),false);assert.equal(M.completion(id,by,{[id]:true,[key]:true},p),true);}console.log('PASS learning path: '+l.length+' unique leaves, '+m.bank.length+' confirmed complementary problems; historical data unchanged');


// Independently recompute the corrected toy fixtures; no performance claims.
const rotate=g=>g[0].map((_,i)=>g.map(r=>r[i]).reverse()),recolor=g=>g.map(r=>r.map(v=>v===1?2:v)),reflect=g=>g.map(r=>[...r].reverse());
assert.deepEqual(recolor(rotate([[1,0,0],[0,1,0]])),[[0,2],[2,0],[0,0]]);
assert.deepEqual(recolor(rotate([[0,1],[1,1],[0,0]])),[[0,2,0],[0,2,2]]);
assert.deepEqual(recolor(rotate([[1,0],[0,0],[1,1]])),[[2,0,2],[2,0,0]]);
assert.deepEqual(reflect(recolor([[0,1,0]])),recolor([[0,1,0]]));
assert.notDeepEqual(reflect(recolor([[1,0,0]])),recolor([[1,0,0]]));
assert.deepEqual(rotate(rotate(rotate(rotate([[1,0,2],[3,4,5]])))),[[1,0,2],[3,4,5]]);
function simulate(arr,dur,final,newest){
 const deadline=arr.map((_,i)=>arr[i+1]??final),queue=[],jobs=[],fallback=[],stale=[],timely=[],dispatched=new Set();let i=0,active=null;
 for(let t=0;t<=final+dur.reduce((a,b)=>a+b,0);t++){
  for(let j=0;j<arr.length;j++)if(deadline[j]===t&&!dispatched.has(j)){fallback.push([j,t]);dispatched.add(j);}
  if(i<arr.length&&arr[i]===t){if(newest)queue.length=0;queue.push(i++);}
  if(active&&active.end===t){let j=active.id;if(t<deadline[j]&&!dispatched.has(j)){timely.push([j,t]);dispatched.add(j);}else stale.push([j,t]);active=null;}
  if(!active&&queue.length){let j=queue.shift();jobs.push(j);active={id:j,end:t+dur[j]};}
  if(i===arr.length&&!active&&!queue.length&&t>=final)break;
 }
 return {jobs,fallback,stale,timely};
}
for(const newest of [false,true]){const s=simulate([0,50,100,150],[80,10,80,10],200,newest);assert.deepEqual(s.timely,[[1,90],[3,190]]);assert.deepEqual(s.stale,[[0,80],[2,180]]);assert.deepEqual(s.fallback,[[0,50],[2,150]]);}
const fifo=simulate([0,10,20,30,40],[35,5,5,5,5],50,false),latest=simulate([0,10,20,30,40],[35,5,5,5,5],50,true);
assert.deepEqual(fifo.jobs,[0,1,2,3,4]);assert.equal(fifo.timely.length,0);assert.equal(fifo.fallback.length,5);
assert.deepEqual(latest.jobs,[0,3,4]);assert.deepEqual(latest.timely,[[4,45]]);assert.equal(latest.fallback.length,4);
const worlds=[];for(const r of [0,1])for(const g of [0,1])for(const mr of [0,1])for(const mg of [0,1])worlds.push({r,g,mr,mg});
for(const w of worlds){let h=worlds;for(const fn of [x=>x.mr,x=>x.r^x.mr,x=>x.mg,x=>x.g^x.mg]){const n=h.length;h=h.filter(x=>fn(x)===fn(w));assert.equal(h.length,n/2);}assert.deepEqual(h,[w]);}
assert.deepEqual([20,80,10].map(s=>55<s?'slow':17<s?'fast':'fallback'),['fast','slow','fallback']);
console.log('PASS deterministic CP-01, CP-02, CP-03, CP-04, CP-05 rotation, CP-06 scheduling fixtures; empirical/model tests remain learner experiments');

// Preserve previous active IDs, bank, prerequisites and progress semantics.
const prev=JSON.parse(cp.execFileSync('git',['show','eb169ed88b143ce959bda2d942c45692535e4e8a:docs/learning-path.json'],{encoding:'utf8'}));
const system=evidence.competition_revision.system_refinement;
assert.deepEqual(m.bank,prev.bank);
assert.ok(M.leaves(prev.sections).every(x=>by.has(x.id)));
const priorSystem=JSON.parse(cp.execFileSync('git',['show','62818c86b3e62b61fdc876f4e3e52df775277469:docs/learning-path.json'],{encoding:'utf8'}));
assert.deepEqual(M.leaves(priorSystem.sections).reduce((o,x)=>(o[x.platform]=(o[x.platform]||0)+1,o),{}),system.counts);
assert.deepEqual(M.leaves(priorSystem.sections).filter(x=>!M.leaves(prev.sections).some(y=>y.id===x.id)).map(x=>x.id).sort(),[...system.added,...system.restored].sort());
for(const [a,b] of [['LP-D048','LP-D049'],['LP-D054','LP-D041'],['LP-D041','LP-D056'],['LP-UNIT-TT-PROJECTS-76D9187577A6','LP-D056'],['LP-D083','LP-D084'],['LP-D084','LP-D085'],['CP-06','LP-ARCFORGE-SYSTEM']])assert.ok(pos(a)>=0&&pos(a)<pos(b),a+' before '+b);
for(const id of [...system.restored,...system.expanded]){const key=by.get(id).completion_key;assert.ok(key&&key!==id);assert.equal(M.completion(id,by,{[id]:true},p),false);assert.equal(M.completion(id,by,{[key]:true},p),true);}
console.log('PASS system refinement invariants');

// Verify the original notebook audit at its committed snapshot.
const na=evidence.competition_revision.notebook_audit;
const notebookPath = pathAt(targetAudit.baseline);
const notebookLeaves = M.leaves(notebookPath.sections);
const notebookById = new Map(notebookLeaves.map(resource => [resource.id, resource]));
const oldLeaves=M.leaves(priorSystem.sections), oldIds=new Set(oldLeaves.map(x=>x.id));
assert.deepEqual(notebookLeaves.filter(x=>oldIds.has(x.id)).map(x=>x.id),oldLeaves.map(x=>x.id));
assert.deepEqual(notebookPath.bank,priorSystem.bank);
assert.deepEqual(notebookLeaves.filter(x=>!oldIds.has(x.id)).map(x=>x.id).sort(),na.added.slice().sort());
assert.deepEqual(notebookLeaves.reduce((o,x)=>(o[x.platform]=(o[x.platform]||0)+1,o),{}),na.counts);
assert.deepEqual(na.removed,[]);assert.deepEqual(na.reordered,[]);
for(const id of na.expanded){const key=notebookById.get(id).completion_key,oldKey=oldLeaves.find(x=>x.id===id).completion_key||id;assert.notEqual(key,oldKey);assert.equal(M.completion(id,notebookById,{[oldKey]:true},p),false);assert.equal(M.completion(id,notebookById,{[key]:true},p),true);}
for(const x of oldLeaves.filter(x=>!na.expanded.includes(x.id)))assert.deepEqual(notebookById.get(x.id),x);
for(const [a,b] of [['LP-D035','LP-D109'],['LP-D109','LP-D070'],['LP-D056','LP-ARCFORGE-SYSTEM'],['CP-06','LP-GGA-SYSTEM'],['LP-GGA-SYSTEM','LP-GGA-PRACTICE']])assert.ok(pos(a)>=0&&pos(a)<pos(b),a+' before '+b);
// Deterministic math fixtures: not a training run or competition-score assertion.
const misWeight=r=>r>=0.2&&r<=5?r:0;
assert.deepEqual([0.19,0.2,1,5,5.01].map(misWeight),[0,0.2,1,5,0]);
const rs=[1,0],lengths=[2,6],H=1,T=lengths.reduce((a,b)=>a+b,0),avg=rs.reduce((a,b)=>a+b,0)/rs.length;
assert.deepEqual(rs.map(r=>(r-avg)/(H*T)),[0.0625,-0.0625]);
const lp=(z,k,s)=>z[k]-Math.log(s.reduce((a,i)=>a+Math.exp(z[i]),0));
assert.ok(Math.abs(lp([0,0,Math.log(8)],0,[0,1])+Math.log(2))<1e-12);
assert.ok(Math.abs(lp([0,0,Math.log(8)],0,[0,1,2])+Math.log(10))<1e-12);
const pix=(v,lo,hi)=>Math.round(lo+v*(hi-lo-1)/999);
assert.deepEqual([pix(0,10,110),pix(999,10,110)],[10,109]);
assert.equal(na.sources.arc.embedded.manifest_mismatches,0);
assert.equal(na.contamination.c2_exact_overlap,0);assert.equal(na.contamination.d3_exact_overlap,0);
console.log('PASS notebook audit retention, scopes, MIS and crop fixtures');

// Verify the four-target revision at its published snapshot.
const competitionPath = pathAt(foundationAudit.baseline);
const competitionLeaves = M.leaves(competitionPath.sections);
const competitionById = new Map(competitionLeaves.map(resource => [resource.id, resource]));
assert.deepEqual(competitionPath.bank, notebookPath.bank);
assert.deepEqual(competitionLeaves.filter(x => notebookById.has(x.id)).map(x => x.id), notebookLeaves.map(x => x.id));
assert.deepEqual(competitionLeaves.filter(x => !notebookById.has(x.id)).map(x => x.id), targetAudit.added);
assert.deepEqual(competitionLeaves.reduce((counts, x) => {
  counts[x.platform] = (counts[x.platform] ?? 0) + 1;
  return counts;
}, {}), targetAudit.counts);
for (const before of notebookLeaves) {
  const after = competitionById.get(before.id);
  if (!targetAudit.edited.includes(before.id)) assert.deepEqual(after, before);
  if (targetAudit.revised_scopes.includes(before.id)) {
    const oldKey = before.completion_key ?? before.id;
    assert.notEqual(after.completion_key, oldKey);
    assert.equal(M.completion(before.id, competitionById, {[oldKey]: true}, p), false);
    assert.equal(M.completion(before.id, competitionById, {[after.completion_key]: true}, p), true);
  } else {
    assert.equal(after.completion_key, before.completion_key);
  }
}

assert.deepEqual(competitionPath.entry_points.map(x => x.id), [
  'LP-GGA-EARLY-BASELINE', 'LP-GGA-PRACTICE', 'LP-ARC3-TOOLKIT', 'LP-ARC4-INVENTION', 'LP-ARC-PAPER-PRIZE'
]);
assert.ok(pos('LP-ARC3-FINAL2026') < pos('LP-ARC3-PRACTICE'));
assert.ok(pos('LP-ARC3-PRACTICE') < pos('LP-ARC-PAPER-PRIZE'));
assert.ok(M.validate(notebookPath));
assert.equal(M.validate({...m, entry_points: [{id: 'missing', label: 'Invalid'}]}), false);
assert.equal(M.validate({...m, entry_points: [m.entry_points[0], m.entry_points[0]]}), false);
assert.equal(M.validate({...m, entry_points: [{id: m.entry_points[0].id, label: ''}]}), false);
console.log('PASS four-target revision, active practice links and scope completion');

// Verify the foundation entry release at the live baseline of this revision.
const foundationPath = pathAt(firstRunAudit.baseline);
const foundationLeaves = M.leaves(foundationPath.sections);
const foundationById = new Map(foundationLeaves.map(resource => [resource.id, resource]));
assert.equal(foundationLeaves.length, foundationAudit.resources);
assert.equal(foundationPath.bank.length, foundationAudit.bank);
assert.deepEqual(foundationLeaves.map(x => x.id), competitionLeaves.map(x => x.id));
assert.deepEqual(foundationPath.bank, competitionPath.bank);
assert.deepEqual(foundationPath.entry_points.map(x => x.id), [
  ...foundationAudit.foundation_entry_points,
  ...competitionPath.entry_points.map(x => x.id)
]);
for (const before of competitionLeaves) {
  const after = foundationById.get(before.id);
  if (!foundationAudit.updated_entries.includes(before.id)) assert.deepEqual(after, before);
  assert.equal(after.committed_id, before.committed_id);
  assert.equal(after.completion_key, before.completion_key);
}

const firstLesson = JSON.parse(fs.readFileSync('data/lessons.json')).lessons.find(x => x.id === 'CODE-01');
const pythonLessons = [firstLesson, ...JSON.parse(fs.readFileSync('docs/activities.json')).opening
  .filter(x => /^CODE-0[2-6]$/.test(x.id))];
const guide = fs.readFileSync(foundationAudit.python_lessons.guide, 'utf8');
assert.equal(pythonLessons.length, 6);
assert.ok(by.get('LP-PYTHON').url.endsWith('/' + foundationAudit.python_lessons.guide));
assert.ok(by.get('LP-MAT-LOG').url.endsWith('MATHEMATICS.md#L164'));
for (const lesson of pythonLessons) {
  assert.ok(guide.includes('## ' + lesson.id + ' — ' + lesson.title));
  assert.ok(guide.includes('```python\n' + lesson.worked_example.text + '\n```'));
}
console.log('PASS six readable original Python lessons, foundation anchors, and exact scope/progress compatibility');

// Follow Next through an unchanged starter and one measured code change.
const ggaSequence = [
  'LP-GGA-RULES',
  'LP-GGA-FIRST-RUN',
  'LP-GGA-BENCHMARK',
  'LP-PYTHON',
  'LP-UNIT-TT-PLAN-NUMPY-SECTION-1',
  'LP-UNIT-TT-PLAN-NUMPY-SECTION-2',
  'LP-GGA-EARLY-BASELINE'
];
assert.deepEqual(M.leaves([m.sections[0]]).map(x => x.id), ggaSequence);
assert.deepEqual(l.slice(7, 10).map(x => x.id), ['LP-ARC3-ORIENT', 'LP-ARC3-TOOLKIT', 'LP-ARC-GUIDE']);
const firstRunPath = pathAt(knowledgeAudit.baseline);
const firstRunLeaves = M.leaves(firstRunPath.sections);
const firstRunById = new Map(firstRunLeaves.map(resource => [resource.id, resource]));
assert.equal(firstRunLeaves.length, foundationAudit.resources + 1);
assert.deepEqual(firstRunLeaves.filter(x => !foundationById.has(x.id)).map(x => x.id), [firstRunAudit.added]);
const moved = new Set(firstRunAudit.moved);
assert.deepEqual(
  l.filter(x => foundationById.has(x.id) && !moved.has(x.id)).map(x => x.id),
  foundationLeaves.filter(x => !moved.has(x.id)).map(x => x.id)
);
assert.deepEqual(m.bank, foundationPath.bank);
for (const old of foundationLeaves) {
  const current = firstRunById.get(old.id);
  if (!firstRunAudit.updated.includes(old.id)) assert.deepEqual(current, old);
  assert.equal(current.committed_id, old.committed_id);
  assert.equal(current.completion_key, old.completion_key);
}

const next = (resources, resourceMap, completed) =>
  resources.find(resource => !M.completion(resource.id, resourceMap, completed, p)).id;
assert.equal(next(foundationLeaves, foundationById, {'LP-GGA-RULES': true}), firstRunAudit.before_next.after_gga_orientation);
const priorOrientations = Object.fromEntries(foundationLeaves.slice(0, 4).map(x => [x.id, true]));
assert.equal(next(foundationLeaves, foundationById, priorOrientations), firstRunAudit.before_next.after_four_orientations);
assert.equal(next(l, by, {'LP-GGA-RULES': true}), firstRunAudit.after_next.after_gga_orientation);
assert.equal(pos('LP-GGA-FIRST-RUN') + 1, firstRunAudit.new_positions.first_gga_run);
assert.equal(pos('LP-GGA-EARLY-BASELINE') + 1, firstRunAudit.new_positions.first_gga_change);
assert.equal(pos('LP-ARC3-TOOLKIT') + 1, firstRunAudit.new_positions.arc3_starter);
assert.equal(foundationLeaves.findIndex(x => x.id === 'LP-GGA-EARLY-BASELINE') + 1, firstRunAudit.old_positions.first_gga_practice);
assert.equal(foundationLeaves.findIndex(x => x.id === 'LP-ARC3-TOOLKIT') + 1, firstRunAudit.old_positions.arc3_starter);
for (const id of ['LP-D003', 'LP-TT-LEAKAGE']) {
  assert.ok(foundationLeaves.indexOf(foundationById.get(id)) < firstRunAudit.old_positions.first_gga_practice - 1);
  assert.ok(pos('LP-GGA-EARLY-BASELINE') < pos(id));
}
assert.equal(m.entry_points[0].id, 'LP-GGA-FIRST-RUN');
assert.equal(m.entry_points[1].id, 'LP-GGA-EARLY-BASELINE');
assert.equal(by.get('LP-GGA-FIRST-RUN').url, firstRunAudit.source_checks.gga_starter_notebook);
assert.ok(by.get('LP-GGA-EARLY-BASELINE').url.endsWith('#first-gga-change'));
assert.ok(fs.readFileSync('LEARNING_PATH.md', 'utf8').includes('### First GGA change'));
console.log('PASS GGA run at #2, first measured change at #7, ARC-AGI-3 starter at #9 and prior progress');

// Check the earlier release that added five missing scopes.
const knowledgePath = pathAt(independentAudit.baseline);
const knowledgeLeaves = M.leaves(knowledgePath.sections);
const firstRunIds = new Set(firstRunLeaves.map(resource => resource.id));
assert.equal(firstRunLeaves.length, knowledgeAudit.resources_before);
assert.deepEqual(knowledgeLeaves.filter(resource => firstRunIds.has(resource.id)), firstRunLeaves);
assert.deepEqual(knowledgeLeaves.filter(resource => !firstRunIds.has(resource.id)).map(resource => resource.id),
  knowledgeAudit.added.map(resource => resource.id));
assert.deepEqual(m.entry_points, firstRunPath.entry_points);
assert.equal(m.bank.length, knowledgeAudit.bank);
assert.deepEqual(m.bank, firstRunPath.bank);
assert.deepEqual(l.reduce((counts, resource) => {
  counts[resource.platform] = (counts[resource.platform] ?? 0) + 1;
  return counts;
}, {}), knowledgeAudit.counts);
for (const {id, after, url} of knowledgeAudit.added) {
  assert.equal(by.get(id).url, url);
  assert.equal(pos(id), pos(after) + 1);
}
for (const [foundation, application] of [
  ['LP-GGA-DEMONSTRATIONS', 'LP-GGA-SYSTEM'],
  ['LP-PRO-LONG', 'LP-ARC3-PRACTICE'],
  ['LP-OPINE-WORLD', 'LP-ARC3-PRACTICE'],
  ['LP-MAP-ELITES', 'LP-ARC4-INVENTION'],
  ['LP-RLIABLE-AGENT', 'LP-ARC-PAPER-PRIZE']
]) assert.ok(pos(foundation) >= 0 && pos(foundation) < pos(application), foundation + ' before ' + application);
console.log('PASS knowledge coverage additions, prerequisite order and unchanged existing checklist');

// The independent audit expands three completion scopes and retains the rest of the path.
assert.deepEqual(l.map(resource => resource.id), knowledgeLeaves.map(resource => resource.id));
assert.deepEqual(m.bank, knowledgePath.bank);
assert.deepEqual(m.entry_points, knowledgePath.entry_points);
assert.deepEqual(knowledgeLeaves.filter(resource => resource.scope !== by.get(resource.id).scope)
  .map(resource => resource.id), independentAudit.updated.map(item => item.id));
const revisedNumbers = new Map(independentAudit.updated.map(item => [item.id, item.number]));
for (const before of knowledgeLeaves) {
  const after = by.get(before.id);
  if (!revisedNumbers.has(before.id)) {
    assert.deepEqual(after, before);
    continue;
  }
  const oldKey = before.completion_key ?? before.id;
  const newKey = before.id + '@' + independentAudit.date;
  assert.equal(pos(before.id) + 1, revisedNumbers.get(before.id));
  assert.notEqual(newKey, oldKey);
  assert.deepEqual(after, {...before, scope: after.scope, evidence: after.evidence, completion_key: newKey});
  assert.equal(M.completion(before.id, by, {[oldKey]: true}, p), false);
  assert.equal(M.completion(before.id, by, {[newKey]: true}, p), true);
}
console.log('PASS three revised transfer exercises, unchanged order and scoped completion');


// Optional GGA references are separate from numbered scopes and saved completion.
assert.equal(m.gga_supplements.length, 11);
assert.equal(m.gga_supplements.filter(x => x.kind !== 'reference').length, 5);
assert.equal(m.gga_supplements.filter(x => x.kind === 'reference').length, 6);
assert.ok(m.gga_supplements.every(x => !by.has(x.id)));
assert.ok(M.validate(m));
assert.equal(M.validate({...m, gga_supplements: [m.gga_supplements[0], m.gga_supplements[0]]}), false);
assert.equal(M.validate({...m, gga_supplements: [{...m.gga_supplements[0], url: 'javascript:alert(1)'}]}), false);
const supplementMarkup = M.supplementHTML(m.gga_supplements);
for (const x of m.gga_supplements) assert.ok(supplementMarkup.includes('id="' + x.id + '"'));
assert.ok(!supplementMarkup.includes('data-unit='));
assert.equal(M.supplementHTML([]), '');
console.log('PASS optional GGA resources, source links and unchanged numbered completion');

// Optional supplement completion uses independent namespaced browser keys.
assert.ok(m.gga_supplements.every(x => x.complete.length >= 2));
assert.equal(M.validate({...m,gga_supplements:[{...m.gga_supplements[0],complete:[]}]}),false);
for(const x of m.gga_supplements){
  assert.ok(supplementMarkup.includes('data-supplement="'+x.id+'"'));
  assert.equal(M.supplementDone(x.id,{}),false);
  assert.equal(M.supplementDone(x.id,{[x.id]:true}),false);
  assert.equal(M.supplementDone(x.id,{[M.supplementKey(x.id)]:true}),true);
  assert.ok(M.supplementHTML([x],{[M.supplementKey(x.id)]:true}).includes(' checked'));
  assert.equal(M.completion(l[0].id,by,{[M.supplementKey(x.id)]:true},p),M.completion(l[0].id,by,{},p));
}
assert.ok(supplementMarkup.includes('Complete when:'));
console.log('PASS explicit optional completion criteria and separate browser keys');
