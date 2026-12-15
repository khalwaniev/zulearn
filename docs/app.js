'use strict';
(function(root){
  const KEY='zulearn-learning-path-v1';
  const doneStatus=s=>['completed_reported','completed_assisted','completed_independent','independently_mastered'].includes(s);
  const leaves=nodes=>nodes.flatMap(n=>n.children?leaves(n.children):[n]);
  const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const resourceAnchor = id => 'resource-' + encodeURIComponent(id);
  function validate(m){
    if(m.schema_version!==1||!Array.isArray(m.sections)||!Array.isArray(m.bank))return false;
    const ls=leaves(m.sections),ids=new Set(ls.map(x=>x.id)),bs=new Set(m.bank.map(x=>x.id));
    const supplements = m.gga_supplements ?? [];
    if (!Array.isArray(supplements) ||
        !supplements.every(x => x && typeof x.id === 'string' && x.id.startsWith('GGA-SUP-') && !ids.has(x.id) &&
          ['title','provider','locator','scope'].every(k => typeof x[k] === 'string' && x[k].trim()) &&
          Array.isArray(x.complete) && x.complete.length >= 2 && x.complete.every(c => typeof c === 'string' && c.trim()) &&
          ['course','textbook','reference'].includes(x.kind) && typeof x.url === 'string' && /^https:\/\//.test(x.url)) ||
        new Set(supplements.map(x => x.id)).size !== supplements.length) return false;
    const entryPoints = m.entry_points ?? [];
    if (!Array.isArray(entryPoints) ||
        !entryPoints.every(point => point && ids.has(point.id) && typeof point.label === 'string' && point.label.trim()) ||
        new Set(entryPoints.map(point => point.id)).size !== entryPoints.length) return false;
    return ls.length===ids.size&&bs.size===m.bank.length&&ls.every(x=>x.id&&x.title&&['Deep-ML','TensorTonic','Zulearn'].includes(x.platform)&&(/^https:\/\//.test(x.url)||x.url==='#problem-'+encodeURIComponent(x.id)&&bs.has(x.id)))&&m.bank.every(x=>ids.has(x.id)&&ls.find(l=>l.id===x.id).url==='#problem-'+encodeURIComponent(x.id)&&/^https:\/\//.test(x.source_url));
  }
  function completion(id,by,local,progress){const key=by.get(id)?.completion_key||id;return Object.prototype.hasOwnProperty.call(local,key)?local[key]===true:!!by.get(id)?.committed_id&&doneStatus(progress.records?.[by.get(id).committed_id]?.status)}
  const supplementKey=id=>'supplement:'+id;
  const supplementDone=(id,local)=>local[supplementKey(id)]===true;
  function supplementHTML(items,local={}){
    if(!items?.length)return '';
    const group=(title,resources)=>'<h3>'+esc(title)+'</h3>'+resources.map(x=>'<div class="supplement-row'+(supplementDone(x.id,local)?' done':'')+'" id="'+esc(x.id)+'"><input type="checkbox" data-supplement="'+esc(x.id)+'" aria-label="Complete optional supplement: '+esc(x.title)+'"'+(supplementDone(x.id,local)?' checked':'')+'><div class="resource"><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.title)+'</a><span class="platform">'+esc(x.provider)+'</span><p class="resource-guide"><strong>Find:</strong> '+esc(x.locator)+'</p><p class="resource-guide"><strong>Apply:</strong> '+esc(x.scope)+'</p><div><strong>Complete when:</strong><ul>'+x.complete.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul></div></div></div>').join('');
    return '<section class="learning-stage" id="gga-supplements"><h2>GGA supplementary resources</h2><p>Optional, just-in-time support for GGA. These are not additional mandatory steps or prerequisites for running the agent. Check a supplement only when all applicable completion criteria are demonstrated independently. Reuse equivalent evidence from existing learning steps; leave unnecessary or deferred supplements unchecked. These checkmarks are saved separately and do not affect Next in sequence.</p>'+group('Selected courses and textbook',items.filter(x=>x.kind!=='reference'))+group('Technical references',items.filter(x=>x.kind==='reference'))+'</section>';
  }
  const api={leaves,validate,completion,supplementHTML,supplementKey,supplementDone};if(typeof module!=='undefined'){module.exports=api;return;}
  let manifest,progress,local={},by,ordered,numberBy,storageOK=true;
  const app=document.getElementById('app');
  const get=async path=>{const r=await fetch(path,{cache:'no-store'});if(!r.ok)throw Error('Could not open '+path);return r.json()};
  function loadLocal(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');if(x&&typeof x==='object'&&!Array.isArray(x))local=Object.fromEntries(Object.entries(x).filter(([id,v])=>typeof v==='boolean'));}catch{storageOK=false;}}
  const checked=id=>completion(id,by,local,progress);
  function guidance(x){return [x.locator&&'<div class="resource-guide"><strong>Find:</strong> '+esc(x.locator)+'</div>',x.scope&&'<div class="resource-guide"><strong>Complete:</strong> '+esc(x.scope)+'</div>'].filter(Boolean).join('')}
  function bankBody(x){return x.problem?'<div class="bank-problem">'+esc(x.problem)+'</div><details class="bank-reveal"><summary>Hint</summary><p>'+esc(x.hint)+'</p></details><details class="bank-reveal"><summary>Solution / checks</summary><p>'+esc(x.solution)+'</p></details>':''}
  function row(x,bank=false){
    const anchor = bank ? 'problem-' + encodeURIComponent(x.id) : resourceAnchor(x.id);
    return '<div class="learning-row" id="'+esc(anchor)+'"><input type="checkbox" data-unit="'+esc(x.id)+'" aria-label="Complete '+esc(x.title)+'"'+(checked(x.id)?' checked':'')+'><div class="resource"><a href="'+esc(bank?x.source_url:x.url)+'" title="'+esc([x.locator,x.scope].filter(Boolean).join(' — '))+'"'+((bank||x.url.startsWith('https:'))?' target="_blank" rel="noopener noreferrer"':'')+'>'+(bank?'':numberBy.get(x.id)+'. ')+esc(x.title)+'</a><span class="platform">'+esc(x.platform)+'</span>'+guidance(x)+(bank?bankBody(x):'')+'</div></div>';
  }
  function nodes(ns,top=false){return ns.map(n=>n.children?(top?'<section class="learning-stage"><h2>'+esc(n.title)+'</h2>'+nodes(n.children)+'</section>':'<details open class="learning-group"><summary>'+esc(n.title)+'</summary><div class="nested">'+nodes(n.children)+'</div></details>'):row(n)).join('')}
  function revealRow(row) {
    for (let parent = row?.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true;
    }
  }
  function showNext(){
    const x=ordered.find(x=>!checked(x.id));
    const e=document.getElementById('next');
    if(x){
      e.innerHTML='<span class="next-label">Next in sequence</span> <a href="'+esc(x.url)+'" title="'+esc([x.locator,x.scope].filter(Boolean).join(' — '))+'"'+(x.url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'>'+numberBy.get(x.id)+'. '+esc(x.title)+'</a><span class="platform">'+esc(x.platform)+'</span>'+guidance(x);
      revealRow(document.getElementById(resourceAnchor(x.id)));
    }else{
      e.textContent='All selected resources checked.';
    }
    document.querySelectorAll('.learning-row,.supplement-row').forEach(r=>r.classList.toggle('done',r.querySelector('input').checked));
  }
  function route() {
    const hash = location.hash;
    const bank = hash === '#bank' || hash.startsWith('#problem-');
    document.getElementById('resources').hidden = bank;
    document.getElementById('bank').hidden = !bank;
    document.querySelectorAll('nav a').forEach(link => {
      link.setAttribute('aria-current', link.getAttribute('href') === (bank ? '#bank' : '#resources') ? 'page' : 'false');
    });

    const resource = hash.startsWith('#resource-');
    const target = resource || hash.startsWith('#problem-') || hash === '#gga-supplements' ? document.getElementById(hash.slice(1)) : null;
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }
    revealRow(target);
    if (resource) target.querySelector('input').focus({preventScroll: true});
    target.scrollIntoView({block: 'center'});
  }
  function render(){
    const links = (manifest.entry_points ?? []).map(point =>
      '<a href="#'+esc(resourceAnchor(point.id))+'">'+esc(point.label)+'</a>'
    );
    const practice = links.length
      ? '<p id="competition-practice" class="resource-guide"><strong>Practice shortcuts</strong> · '+links.join(' · ')+(manifest.gga_supplements?.length?' · <a href="#gga-supplements">GGA supplementary resources</a>':'')+'</p>'
      : '';
    app.innerHTML='<section id="resources"><h1>Learning Path</h1><p class="resource-guide">Run the GGA starter, then use Python and NumPy to make one measured change. Use the shortcuts for ARC practice or a foundation review. Checkmarks record completed scopes.</p>'+practice+'<div id="next" class="next" aria-live="polite"></div>' +nodes(manifest.sections,true)+supplementHTML(manifest.gga_supplements,local)+'</section><section id="bank" hidden><h1>Problem Bank</h1>'+manifest.bank.map(x=>row(x,true)).join('')+'</section><p id="saveStatus" role="status" class="save-status"></p>';
    showNext();
    route();
    if(!storageOK)document.getElementById('saveStatus').textContent='Browser storage unavailable. Checkmarks cannot persist after reload.';
  }
  async function start(){try{[manifest,progress]=await Promise.all([get('learning-path.json'),get('progress.json')]);if(!validate(manifest))throw Error('Invalid learning path');ordered=leaves(manifest.sections);numberBy=new Map(ordered.map((x,i)=>[x.id,i+1]));by=new Map(ordered.map(x=>[x.id,x]));loadLocal();render();app.addEventListener('change',e=>{const input=e.target;if(input.matches('input[data-supplement]')){const id=input.dataset.supplement;if(!(manifest.gga_supplements??[]).some(x=>x.id===id))return;local[supplementKey(id)]=input.checked;try{localStorage.setItem(KEY,JSON.stringify(local));}catch{storageOK=false;document.getElementById('saveStatus').textContent='Browser storage unavailable. Checkmarks cannot persist after reload.'}showNext();return;}if(!input.matches('input[data-unit]'))return;const id=input.dataset.unit;if(!by.has(id))return;local[by.get(id)?.completion_key||id]=input.checked;try{localStorage.setItem(KEY,JSON.stringify(local));}catch{storageOK=false;document.getElementById('saveStatus').textContent='Browser storage unavailable. Checkmarks cannot persist after reload.'}document.querySelectorAll('input[data-unit]').forEach(i=>{if(i.dataset.unit===id)i.checked=input.checked;});showNext();});window.addEventListener('hashchange',route);window.addEventListener('storage',e=>{if(e.key===KEY){local={};loadLocal();document.querySelectorAll('input[data-unit]').forEach(i=>i.checked=checked(i.dataset.unit));document.querySelectorAll('input[data-supplement]').forEach(i=>i.checked=supplementDone(i.dataset.supplement,local));showNext();}});root.ZulearnPath={manifest,getLocal:()=>({...local})};}catch(e){app.textContent=e.message;}}
  start();
})(typeof globalThis!=='undefined'?globalThis:this);
