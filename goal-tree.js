const {MAP, LAYERS, NODES, LINKS, SHADOW, PILLARS, TREE, RISK} = singlePlan();
(()=>{
const KINDS={R:'Research',E:'Engineer / build',P:'Policy / institutions',F:'Finance / markets',M:'Measure / monitor'};
const COLX=[0,220,458,768,1026], WIDTH=[196,214,287,233,386];
const LABEL_START=[18,13,14,12,22];
const COLNAMES=['Vision','Pillar',MAP.colGoal,'Sub-goal','Action'];
const RISKS=new Set(typeof RISK!=='undefined'?RISK:[]);
document.getElementById('h1').textContent=MAP.title;document.getElementById('rev').textContent=MAP.rev;
document.getElementById('maps').innerHTML='<a class="paired" href="'+MAP.diagram+'">← Dependency map</a>'+'<a class="paired" id="workLink" href="'+workURL(MAP.key)+'">Work breakdown ↗</a><span>Goal trees</span>'+MAPS.map(m=>`<a href="${m.file}"${m.file===MAP.file?' aria-current="page"':''}>${m.name}</a>`).join('');
const nodeMeta={};NODES.forEach(n=>nodeMeta[n.id]={...n,sink:!!n.sink});
const layerColor=l=>LAYERS[l].color;const ROOTC=Object.values(LAYERS)[0].color;

// ---- build full data tree ----
const ALL=Object.create(null);
function mk(o){ALL[o.id]=o;return o;}
const ROOT=mk({id:'ROOT',type:'root',name:MAP.root,children:[]});
PILLARS.forEach(p=>{
  const P=mk({id:p.id,type:'pillar',name:p.name,sub:p.sub,parent:ROOT,children:[]});ROOT.children.push(P);
  p.nodes.forEach(gid=>{
    const m=nodeMeta[gid];const G=mk({id:gid,type:'goal',name:m.name,meta:m,parent:P,children:[]});P.children.push(G);
    (TREE[gid]||[]).forEach((s,si)=>{
      const S=mk({id:gid+'.'+(si+1),type:'sub',name:s[0],done:s[1],parent:G,children:[]});G.children.push(S);
      s[2].forEach((a,ai)=>{
        const now=a[0]==='!';const body=now?a.slice(1):a;const kind=body[0];const text=body.slice(2);
        const A=mk({id:S.id+'.'+(ai+1),type:'act',name:text,kind,now,parent:S});S.children.push(A);
      });
    });
  });
});

const ups={},downs={},risksOut={},risksIn={};
LINKS.forEach(({source:s,target:t,type:st,conf,label})=>{(downs[s]=downs[s]||[]).push({id:t,st,conf,label});(ups[t]=ups[t]||[]).push({id:s,st,conf,label});});
SHADOW.forEach(({source:s,target:t,label})=>{(risksOut[s]=risksOut[s]||[]).push({id:t,label});(risksIn[t]=risksIn[t]||[]).push({id:s,label});});


// The panel and the diagram share one filtered tree. Folding a branch is purely visual.
const field=document.getElementById('q'), nb=document.getElementById('nowOnly');
const wrap=document.getElementById('treewrap'), panel=document.getElementById('panel');
const stats=document.getElementById('stats');
const open=new Set(), kindOn=new Set(Object.keys(KINDS)), visible=new Map();
let query='', nowOnly=false, selected=null, matches=[], focused=null, rows=[], pos={};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
wrap.insertAdjacentHTML('beforeend',`
  <div class="tools">
    <button class="btn details">Details ↓</button>
    <button class="btn" aria-label="Zoom out" id="zoomOut">−</button>
    <button class="btn" aria-label="Zoom in" id="zoomIn">+</button>
  </div>
  <div id="empty" role="status" hidden><b>No matching actions</b>
  <span>Try another search or include more action types.</span><button class="btn" data-clear>Clear filters</button></div>`);
const empty=document.getElementById('empty');
wrap.querySelector('.details').onclick=()=>panel.scrollIntoView({block:'start'});
wrap.querySelector('[data-clear]').onclick=()=>clearFilters();
stats.addEventListener('click',e=>{if(e.target.closest('[data-clear]'))clearFilters();});
// kind buttons
const kb=document.getElementById('kinds');
Object.entries(KINDS).forEach(([k,label])=>{
  const b=document.createElement('button');b.className='btn toggle';b.setAttribute('aria-pressed','true');b.title=label;
  b.innerHTML=`<span class="k">${k}</span>${label.split(' ')[0]} <span style="color:var(--dim)"></span>`;
  b.onclick=()=>{kindOn.has(k)?kindOn.delete(k):kindOn.add(k);b.setAttribute('aria-pressed',kindOn.has(k));applyFilters();};
  b.dataset.kind=k;kb.appendChild(b);
});


function active(){return query!==''||nowOnly||kindOn.size!==Object.keys(KINDS).length;}
function hit(o){return !!query&&o!==ROOT&&[o.name,o.done].some(s=>s&&s.toLowerCase().includes(query));}
function children(o){return visible.get(o)?.children||[];}
function counts(o){return visible.get(o).counts;}
function filter(){
  visible.clear();
  const available={R:0,E:0,P:0,F:0,M:0};
  function visit(o,fromParent){
    const matched=hit(o);
    const c={g:0,s:0,a:0,n:0};
    const kids=[];
    if(o.type==='act'){
      if((nowOnly&&!o.now)||(query&&!matched&&!fromParent))return false;
      available[o.kind]++;
      if(!kindOn.has(o.kind))return false;
      c.a=1;c.n=Number(o.now);
    }else{
      for(const child of o.children){
        if(!visit(child,fromParent||matched))continue;
        kids.push(child);
        for(const key of Object.keys(c))c[key]+=counts(child)[key];
      }
      if(!kids.length&&o!==ROOT)return false;
      if(o.type==='goal')c.g++;
      if(o.type==='sub')c.s++;
    }
    visible.set(o,{children:kids,counts:c,matched});
    return true;
  }
  visit(ROOT,false);
  for(const b of kb.children)b.lastElementChild.textContent=available[b.dataset.kind];
  matches=Object.values(ALL).filter(o=>visible.get(o)?.matched);
  const c=counts(ROOT);
  stats.innerHTML=(active()?'<b>'+c.g+'</b> goals · ':'')+'<b>'+c.s+'</b> sub-goals · <b>'+c.a+'</b> actions · <b>'+c.n+'</b> can start now'+
    (active()?'<button class="btn" data-clear>Clear filters</button>':'');
  empty.hidden=c.a!==0;
  svg.attr('hidden',!c.a?'':null);
  for(const b of document.querySelectorAll('#fit,#expand,#collapse'))b.disabled=!c.a;
}
function resetOpen(expand){
  open.clear();
  for(const o of visible.keys())if(expand||o===ROOT||o.type==='pillar')open.add(o.id);
}
function clearFilters(){
  field.value=query='';nowOnly=false;nb.setAttribute('aria-pressed','false');
  for(const b of kb.children){kindOn.add(b.dataset.kind);b.setAttribute('aria-pressed','true');}
  applyFilters();
}
function applyFilters(){
  query=field.value.trim().toLowerCase();
  filter();resetOpen(active());
  if(!visible.has(selected))selected=null;
  if(query&&!matches.includes(selected))selected=matches[0]||null;
  if(selected)reveal(selected);
  refresh();
}
nb.onclick=()=>{nowOnly=!nowOnly;nb.setAttribute('aria-pressed',nowOnly);applyFilters();};
field.addEventListener('input',applyFilters);
field.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&matches.length){e.preventDefault();moveMatch(e.shiftKey?-1:1);}
});
function moveMatch(step){
  const i=matches.indexOf(selected);
  goTo(matches[(i<0?0:(i+step+matches.length)%matches.length)].id);
}

const svg=d3.select('#tree'), g=svg.append('g');
const gHead=g.append('g'),gLinks=g.append('g'),gArcs=g.append('g'),gNodes=g.append('g');
const zoom=d3.zoom().scaleExtent([.02,3]).on('zoom',e=>g.attr('transform',e.transform));
svg.call(zoom).on('dblclick.zoom',null);
document.getElementById('zoomIn').onclick=()=>svg.call(zoom.scaleBy,1.3);
document.getElementById('zoomOut').onclick=()=>svg.call(zoom.scaleBy,1/1.3);

// Wrap measured labels inside their columns, leaving space for the year and disclosure count.
const measure=document.createElement('canvas').getContext('2d');
const fonts=getComputedStyle(document.documentElement);
function wrapLabel(o,depth){
  const display=depth<2;
  const start=LABEL_START[depth];
  const budget=WIDTH[depth]-start-[0,32,63,29,0][depth]-5;
  measure.font=(display?'700 '+(14-depth)+'px ':'600 12px ')+fonts.getPropertyValue(display?'--font-display':'--font-mono');
  const lines=[''];
  for(const word of o.name.split(/\s+/)){
    const i=lines.length-1, line=(lines[i]+' '+word).trim();
    const length=measure.measureText(display?line.toUpperCase():line).width+(display?line.length*.65:0);
    if(lines[i]&&length>budget)lines.push(word);else lines[i]=line;
  }
  o.lines=lines;o.height=Math.max(28,16*lines.length+8);
}
function render(){
  const h=d3.hierarchy({data:ROOT},n=>{
    const o=n.data;
    n.hit=visible.get(o).matched;n.total=children(o).length;n.collapsed=n.total>0&&!open.has(o.id);
    return n.collapsed?null:children(o).map(data=>({data}));
  });
  rows=[];pos={};
  h.eachBefore(d=>{
    const o=d.data.data;
    if(!o.lines)wrapLabel(o,d.depth);
    rows.push(o);pos[o.id]=d;
  });
  d3.tree().nodeSize([1,1]).separation((a,b)=>
    (a.data.data.height+b.data.data.height)/2+(a.parent===b.parent?2:12))(h);
  h.each(d=>d.y=COLX[d.depth]);
  if(!focused||!pos[focused.id])focused=selected||ROOT;
  // column heads
  const minX=d3.min(h.descendants(),d=>d.x);
  const maxDepth=d3.max(h.descendants(),d=>d.depth);
  gHead.selectAll('text').data(COLNAMES.slice(0,maxDepth+1)).join('text').attr('class','colhead').attr('x',(d,i)=>COLX[i]-6).attr('y',minX-34).text(d=>d);

  gLinks.selectAll('path').data(h.links(),d=>d.target.data.data.id).join('path').attr('class','link')
    .attr('d',d3.linkHorizontal().source(l=>({y:l.source.y+WIDTH[l.source.depth]-5,x:l.source.x})).x(d=>d.y).y(d=>d.x))
    .style('stroke',d=>{const t=d.target.data.data;return t.type==='goal'?layerColor(t.meta.layer):null;})
    .style('stroke-opacity',d=>d.target.data.data.type==='goal'?.45:null);

  const sel=gNodes.selectAll('g.node').data(h.descendants(),d=>d.data.data.id);
  sel.exit().remove();
  const en=sel.enter().append('g').attr('tabindex',0).attr('role','treeitem')
    .on('click',(e,d)=>{e.stopPropagation();activate(d.data.data);})
    .on('keydown',(e,d)=>onKey(e,d.data.data));

  const all=en.merge(sel);
  all.each(function(d){
    const s=d3.select(this);
    if(this.labelLines!==d.data.data.lines){
      s.selectAll('*').remove();drawNode(s,d);this.labelLines=d.data.data.lines;
    }
    updateNode(s,d);
  });
  all.attr('transform',d=>`translate(${d.y},${d.x})`);
  drawArcs(pos);
}

function drawNode(s,d){
  const o=d.data.data;s.attr('class','node n-'+o.type);
  s.append('rect').attr('class','hit').attr('x',-10).attr('y',-o.height/2).attr('height',o.height).attr('width',WIDTH[d.depth]+10);
  if(o.type==='root'){s.append('circle').attr('r',11).style('fill',ROOTC).style('fill-opacity',.25).style('stroke',ROOTC).style('stroke-width',3);}
  if(o.type==='pillar'){s.append('rect').attr('x',-6).attr('y',-6).attr('width',12).attr('height',12).attr('rx',2).style('fill','var(--ink-strong)');}
  if(o.type==='goal'){const c=layerColor(o.meta.layer);
    if(o.meta.sink)s.append('circle').attr('r',11).style('fill','none').style('stroke','var(--danger)').style('stroke-dasharray','3 2.5').style('stroke-width',1.2);
    s.append('circle').attr('r',7).style('fill',c).style('fill-opacity',o.meta.frag==='maintain'?.08:.3).style('stroke',c).style('stroke-width',o.meta.frag==='maintain'?1.4:2.2);
    if(o.meta.frag==='maintain')s.append('circle').attr('r',2.4).style('fill',c);}
  if(o.type==='sub'){s.append('path').attr('d','M0,-5L5,0L0,5L-5,0Z').style('fill','var(--panel)').style('stroke','var(--edge)').style('stroke-width',1.4);}
  if(o.type==='act'){s.append('circle').attr('r',3.6).attr('class','adot').style('stroke-width',1.4);
    s.append('text').attr('class','n-kind').attr('x',9).attr('dy','0.35em').text(o.kind);}
  const lx=LABEL_START[d.depth];
  const label=s.append('text').attr('class','n-label');
  o.lines.forEach((line,i)=>label.append('tspan').attr('x',lx)
    .attr('y',(i-(o.lines.length-1)/2)*16).attr('dy','0.35em').text(line));
  if(o.type==='goal')s.append('text').attr('class','n-year').attr('dy','0.35em');
  s.append('text').attr('class','n-badge').attr('dy','0.35em');
  s.append('title').text(o.type==='goal'?o.name+' — '+o.meta.desc:o.type==='sub'?o.name+' — done when: '+o.done:o.name);
}
function updateNode(s,d){
  const o=d.data.data;
  s.attr('tabindex',focused===o?0:-1).attr('aria-level',d.depth+1)
    .attr('aria-selected',selected===o).attr('aria-label',o.name+(o.meta?', '+MAP.yearLabel+' '+o.meta.year:''));
  if(o.meta)s.select('.n-year').attr('x',WIDTH[2]-60).text(o.meta.year);
  s.select('.n-badge').attr('text-anchor','end').attr('x',WIDTH[d.depth]-5).text(d.data.collapsed?'+'+d.data.total:'');
  if(o.type==='act')s.select('.adot').style('fill',o.now?'var(--now)':'var(--panel)').style('stroke',o.now?'var(--now)':'var(--dim)');
  s.attr('aria-expanded',d.data.collapsed?'false':(d.children?'true':null));
  const up=selected&&selected.type==='goal'&&(ups[selected.id]||[]).some(u=>u.id===o.id);
  const dn=selected&&selected.type==='goal'&&(downs[selected.id]||[]).some(u=>u.id===o.id);
  s.classed('sel',selected&&selected.id===o.id).classed('is-up',!!up).classed('is-down',!!dn)
   .classed('match',!!d.data.hit)
   .classed('faded',!!(selected&&selected.type==='goal'&&o.type==='goal'&&!up&&!dn&&selected.id!==o.id));
}
function drawArcs(pos){
  const arcs=[];
  if(selected&&selected.type==='goal'&&pos[selected.id]){
    const me=pos[selected.id];
    (ups[selected.id]||[]).forEach(u=>{if(pos[u.id])arcs.push({a:pos[u.id],b:me,dir:'up',st:u.st,conf:u.conf,k:u.id+'>'});});
    (downs[selected.id]||[]).forEach(u=>{if(pos[u.id])arcs.push({a:me,b:pos[u.id],dir:'down',st:u.st,conf:u.conf,k:'>'+u.id});});
  }
  gArcs.selectAll('path').data(arcs,d=>d.k).join('path').attr('class',d=>`arc ${d.dir} ${d.st} ${d.conf}`)
    .attr('d',d=>{const x=d.a.y-10,y1=d.a.x,y2=d.b.x;const bulge=Math.min(82,20+Math.abs(y2-y1)*.11);
      return `M${x},${y1} C${x-bulge},${y1} ${x-bulge},${y2} ${x},${y2}`;})
    .attr('marker-end',d=>`url(#ah-${d.dir})`);
}
const defs=svg.append('defs');
['up','down'].forEach(k=>defs.append('marker').attr('id','ah-'+k).attr('viewBox','0 0 10 10').attr('refX',9).attr('refY',5).attr('markerWidth',6).attr('markerHeight',6).attr('orient','auto')
  .append('path').attr('d','M0,1L9,5L0,9Z').style('fill',`var(--${k})`));


// Filtered and expanded trees can be several screens tall. Frame the selected
// branch at reading size and reserve a full-extent overview for explicit Fit.
function frame(o,overview=false,keepScale=false){
  if(!empty.hidden)return;
  const {width:w,height:h}=svg.node().getBoundingClientRect();
  if(!w||!h)return;
  const b=g.node().getBBox(), n=o&&pos[o.id];
  const fit=Math.min((w-40)/b.width,(h-70)/b.height);
  let k=Math.min(1.12,Math.max(overview ? .02 : .93,fit));
  if(keepScale)k=Math.max(.93,d3.zoomTransform(svg.node()).k);
  let x=20-b.x*k,y=18-b.y*k;
  if(b.width*k<=w-40)x=(w-b.width*k)/2-b.x*k;
  else if(n){
    // Leave room for the first child column on wide screens.
    const inset=Math.min(120,Math.max(24,(w-k*WIDTH[n.depth])/2));
    x=Math.min(x,Math.max(w-18-(b.x+b.width)*k,inset-n.y*k));
  }else if(!overview){
    const first=rows.find(o=>o.type==='goal')||rows.find(o=>o.type==='pillar');
    if(first){
      const t=pos[first.id];
      x=Math.min(x,Math.max(22-t.y*k,w-14-(t.y+WIDTH[t.depth])*k));
    }
  }
  if(b.height*k<=h-70)y=(h-40-b.height*k)/2-b.y*k;
  else if(n)y=Math.min(y,Math.max(h-55-(b.y+b.height)*k,(h-40)/2-n.x*k));
  svg.call(zoom.transform,d3.zoomIdentity.translate(x,y).scale(k));
}
function reveal(o){
  for(let p=o;p;p=p.parent)open.add(p.id);
}
function refresh(keepScale=false){
  focused=selected||ROOT;
  render();showPanel(selected);frame(selected,false,keepScale);
  const hash=selected&&selected!==ROOT?'#'+encodeURIComponent(selected.id):'';
  if(hash!==location.hash){
    history.replaceState(history.state,'',location.href.split('#')[0]+hash);
  }
}
function activate(o){
  if(selected===o&&o!==ROOT&&open.has(o.id))open.delete(o.id);
  else open.add(o.id);
  selected=o;refresh(true);
}
function goTo(id){
  const o=ALL[id];if(!o||!visible.has(o))return;
  reveal(o);selected=o;refresh();
}
function loadHash(){
  let id;
  try{id=decodeURIComponent(location.hash.slice(1));}catch{id='';}
  const o=ALL[id];
  if(o){
    if(!visible.has(o))clearFilters();
    goTo(id);
  }else{
    selected=null;refresh();
  }
}
function onKey(e,o){
  const index=rows.indexOf(o);
  let next=o;
  switch(e.key){
    case 'Enter':case ' ':activate(o);break;
    case 'Home':next=ROOT;break;
    case 'End':next=rows[rows.length-1];break;
    case 'ArrowDown':next=rows[index+1];break;
    case 'ArrowUp':next=rows[index-1];break;
    case 'ArrowLeft':
      if(o!==ROOT&&open.has(o.id)&&children(o).length){
        open.delete(o.id);selected=o;refresh(true);
      }else next=o.parent;
      break;
    case 'ArrowRight':
      if(!open.has(o.id)&&children(o).length){open.add(o.id);render();}
      else next=children(o)[0];
      break;
    default:return;
  }
  e.preventDefault();
  if(next){
    focused=next;
    const target=gNodes.selectAll('.node').attr('tabindex',d=>d.data.data===next?0:-1)
      .filter(d=>d.data.data===next).node();
    frame(next,false,true);target.focus({preventScroll:true});
  }
}
svg.on('click',()=>{if(selected){selected=null;refresh();}});
document.getElementById('fit').onclick=()=>frame(null,true);
document.getElementById('expand').onclick=()=>{resetOpen(true);refresh();};
document.getElementById('collapse').onclick=()=>{
  resetOpen(false);
  if(selected&&(selected.type==='sub'||selected.type==='act'))selected=null;
  refresh();
};

// Panel buttons navigate the same filtered nodes used for the graph.
function actLi(a){
  const status=a.now?'Can start now':'Waits on upstream goals';
  return '<li><span class="k" title="'+KINDS[a.kind]+'">'+a.kind+'</span>'+
    '<span class="dot '+(a.now?'on':'')+'" title="'+status+'" aria-label="'+status+'"></span>'+
    '<button class="actlink" data-go="'+a.id+'">'+esc(a.name)+'</button></li>';
}
function subBlock(s){
  return '<div class="sub"><button class="sub-t" data-go="'+s.id+'">'+esc(s.name)+'</button>'+
    '<div class="done"><b>Done when</b> '+esc(s.done)+'</div><ul class="acts">'+children(s).map(actLi).join('')+'</ul></div>';
}
function connections(u,d,ro,ri){
  function group(title,edges,cls){
    const shown=edges.filter(e=>visible.has(ALL[e.id]));
    if(!shown.length)return '';
    return '<div><h3>'+title+'</h3><div class="chips">'+shown.map(e=>{
      const style=e.st==='w'?' weak':e.st==='f'?' soft':'';
      const desc=[e.st==='w'?'Partial support':'',e.conf==='low'?'Low confidence · speculative':'',e.label].filter(Boolean).join(' · ');
      return '<button class="chip '+cls+style+'" data-go="'+e.id+'">'+esc(nodeMeta[e.id].name)+
        (desc?'<small>'+esc(desc)+'</small>':'')+'</button>';
    }).join('')+'</div></div>';
  }
  const direct=e=>e.st!=='f',feedback=e=>e.st==='f';
  const hidden=[...u,...d,...ro,...ri].filter(e=>!visible.has(ALL[e.id])).length;
  return group('Direct inputs',u.filter(direct),'up')+group('Direct outputs',d.filter(direct),'down')+
    group('Feedback from',u.filter(feedback),'up')+group('Feedback to',d.filter(feedback),'down')+
    group('Risk links · incoming',ri,'risk')+group('Risk links · outgoing',ro,'risk')+
    (hidden?'<p class="none">Filters hide '+hidden+' related '+(hidden===1?'link':'links')+'.</p>':'');
}
function legend(){return `<div><h3>Key</h3><div class="legend">${Object.entries(KINDS).map(([k,v])=>`<span class="k">${k}</span><span>${v}</span>`).join('')}
<span class="dot on" style="justify-self:center"></span><span>${MAP.nowLabel}</span>
<span class="dot" style="justify-self:center"></span><span>Waits on upstream goals</span>
<svg width="16" height="16" viewBox="-8 -8 16 16"><circle r="5.5" fill="var(--layer-hub)" fill-opacity=".3" stroke="var(--layer-hub)" stroke-width="2"/></svg><span>Milestone</span>
<svg width="16" height="16" viewBox="-8 -8 16 16"><circle r="5.5" fill="none" stroke="var(--layer-planet)" stroke-width="1.4"/><circle r="2" fill="var(--layer-planet)"/></svg><span>Maintained state</span>
<svg width="16" height="16" viewBox="-8 -8 16 16"><circle r="7" fill="none" stroke="var(--danger)" stroke-dasharray="3 2.5"/></svg><span>${MAP.sinkLabel}</span>
</div></div>`;}
function crumbs(o){const c=[];let p=o.parent;while(p&&p.type!=='root'){c.unshift(`<button data-go="${p.id}">${esc(p.name)}</button>`);p=p.parent;}return `<div class="crumbs">${c.join(' / ')}</div>`;}
function showPanel(o){
  let h='';
  if(!empty.hidden){
    h='<div class="eyebrow">Filtered view</div><h2>No results</h2><p>No actions match these filters.</p>';
  }else if(!o||o.type==='root'){
    h=`<div class="eyebrow">Overview</div><h2>From goals to actions</h2>
<p class="lede">${esc(MAP.lede)} Select a goal to explore its dependencies, completion tests and actions. Select it again to fold the branch.</p>
<div><h3>Pillars</h3><div class="plist">${PILLARS.filter(p=>visible.has(ALL[p.id])).map(p=>{const c=counts(ALL[p.id]);return `<button class="prow" data-go="${p.id}"><span class="swatch" style="background:var(--ink-strong);border-radius:2px"></span><span>${esc(p.name)}</span><span>${c.a} actions · ${c.n} now</span></button>`;}).join('')}</div></div>
${legend()}`;
  } else if(o.type==='pillar'){
    const p=PILLARS.find(x=>x.id===o.id);const c=counts(o);
    h=`<div class="eyebrow">Pillar</div><h2>${esc(o.name)}</h2><p class="lede">${esc(p.sub)}. ${c.s} sub-goals, ${c.a} actions, ${c.n} can start now.</p>
<div><h3>Goals</h3><div class="plist">${children(o).map(G=>{const k=counts(G);return `<button class="prow" data-go="${G.id}"><span class="swatch" style="background:${layerColor(G.meta.layer)}"></span><span>${esc(G.name)} <span style="color:var(--dim)">${G.meta.year}</span></span><span>${k.a} · ${k.n} now</span></button>`;}).join('')}</div></div>`;
  } else if(o.type==='goal'){
    const m=o.meta;const c=counts(o);
    const u=ups[o.id]||[],d=downs[o.id]||[],ro=risksOut[o.id]||[],ri=risksIn[o.id]||[];
    h=`<div class="eyebrow"><span class="swatch" style="background:${layerColor(m.layer)}"></span>${esc(LAYERS[m.layer].name)}${LAYERS[m.layer].name.toLowerCase()===o.parent.name.toLowerCase()?'':' · '+esc(o.parent.name)}</div>
<h2>${esc(m.name)}</h2>
<div class="meta"><span class="pill">${esc(MAP.yearLabel)} ${m.year}</span><span class="pill">${m.frag==='maintain'?'Maintained state':'Milestone'}</span>${m.sink?'<span class="pill sink">'+esc(MAP.sinkLabel)+'</span>':''}${RISKS.has(o.id)?'<span class="pill sink">Risk to prevent</span>':''}${m.evidence?'<span class="pill">Evidence · '+esc(m.evidence)+'</span>':''}<span class="pill">${c.a} actions · ${c.n} now</span></div>
<p class="note">${esc(m.desc)}<span class="src">${m.source?`<a href="${esc(m.source[1])}" target="_blank" rel="noopener">${esc(m.source[0])} ↗</a>`:esc(MAP.noteLabel)}</span></p>
${connections(u,d,ro,ri)}
<div><h3>Sub-goals and actions</h3>${children(o).map(s=>subBlock(s)).join('')}</div>`;
  } else if(o.type==='sub'){
    h=`${crumbs(o)}<div class="eyebrow">Sub-goal</div><h2>${esc(o.name)}</h2><div class="done"><b>Done when</b> ${esc(o.done)}</div>
<div><h3>Actions</h3><ul class="acts">${children(o).map(actLi).join('')}</ul></div>`;
  } else {
    h=`${crumbs(o)}<div class="eyebrow">Action · ${esc(KINDS[o.kind])}</div><h2>${esc(o.name)}</h2>
<div class="meta"><span class="pill"><span class="dot ${o.now?'on':''}"></span> ${o.now?'Can start now':'Waits on upstream goals'}</span></div>
<div class="done"><b>Serves</b> ${esc(o.parent.name)}, done when ${esc(o.parent.done)}</div>`;
  }
  let goal=o;
  while(goal&&goal.type!=='goal')goal=goal.parent;
  const mapUrl=MAP.diagram+(goal?'#'+encodeURIComponent(goal.id):'');
  document.querySelector('#maps .paired').href=mapUrl;
  document.getElementById('workLink').href=workURL(MAP.key,goal && o.id);
  const link=goal?'<a class="maplink" href="'+mapUrl+'">View '+esc(goal.name)+' on the map →</a>':'';
  const i=matches.indexOf(o);
  const pager=matches.length?'<div id="matches"><span><b>'+(i<0?'':(i+1)+' of ')+matches.length+'</b> '+(matches.length===1?'match':'matches')+'</span>'+
    (matches.length>1?'<button class="btn" data-move="-1">Previous</button><button class="btn" data-move="1">Next</button>':'')+'</div>':'';
  panel.innerHTML=pager+link+h;
  panel.scrollTop=0;
}
panel.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.go)goTo(b.dataset.go);
  if(b.dataset.move)moveMatch(+b.dataset.move);
});

filter();resetOpen(false);loadHash();
addEventListener('hashchange',loadHash);
new ResizeObserver(()=>{
  // Keep complete action labels within the phone viewport at reading size.
  const width=Math.min(386,Math.max(216,wrap.clientWidth-42));
  if(width!==WIDTH[4]){
    WIDTH[4]=width;
    for(const o of Object.values(ALL))if(o.type==='act')delete o.lines;
    render();
  }
  frame(selected);
}).observe(wrap);
document.fonts.ready.then(()=>{
  for(const o of Object.values(ALL))delete o.lines;
  render();frame(selected);
});
})();
