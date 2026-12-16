const {MAP, LAYERS, NODES, LINKS, SHADOW, PILLARS, TREE, RISK} = singlePlan();
/* Each page provides read-only scenario data shared with its goal tree. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const small = matchMedia('(max-width:940px)');
  const chart = $('chart'), side = $('sidebar');
  const nodes = NODES.map(n=>({...n, radius:Math.round(19+(n.r-14)*.38)}));
  const byId = new Map(nodes.map(n=>[n.id,n]));
  const node = id=>byId.get(id);
  const hidden = new Set();
  const colors = {up:'#b4570c',down:'#067c9e',risk:'#c22f42',edge:'#536075',feedback:'#86734a'};
  let selected = null, direct = false, speculative = MAP.key==='longevity', risks = false, showLayers = !small.matches;
  const visible = n => !hidden.has(n.layer);
  const edgeVisible = e => visible(node(e.source)) && visible(node(e.target)) && (speculative || e.conf!=='low');
  const related = (e,n) => e.source===n.id || e.target===n.id;
  const speculativeOnly = nodes.filter(n=>!LINKS.some(e=>e.conf!=='low'&&related(e,n))).length;

  $('sitepages').innerHTML = `
    <a class="brand" href="index.html" aria-label="ICP overview">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <path d="M5 6L20 13L5 20Z" fill="none" stroke="#435265" stroke-width="1.5"/>
        <circle cx="5" cy="6" r="4" fill="#418898"/><circle cx="5" cy="20" r="4" fill="#cd782d"/><circle cx="20" cy="13" r="5" fill="#222c3b"/>
      </svg><span>ICP</span>
    </a>
    ${MAPS.map(m=>`<a class="tab" href="${m.diagram}" ${m.key===MAP.key?'aria-current="page"':''}>${m.name}</a>`).join('')}
    <select aria-label="Choose a map">${MAPS.map(m=>`<option value="${m.diagram}" ${m.key===MAP.key?'selected':''}>${m.name}</option>`).join('')}</select>
    <a class="button primary" id="treeLink" href="${MAP.file}">Goal tree ↗</a>
    <a class="button" id="workLink" href="${workURL(MAP.key)}" aria-label="Work breakdown">Work<span> breakdown</span> ↗</a>
    <button id="guidebtn" aria-haspopup="dialog">Guide</button>`;
  $('sitepages').querySelector('select').onchange = e=>location.assign(e.target.value);
  $('guidebtn').onclick = ()=>$('guide').showModal();
  $('tools').innerHTML = `
    <div id="searchbox">
      <input type="search" autocomplete="off" id="find" placeholder="Find a node…" aria-label="Find a node" aria-controls="results" aria-expanded="false" role="combobox" aria-autocomplete="list">
      <div id="results" role="listbox" aria-label="Matching nodes" hidden></div>
    </div>
    <button id="layerbtn" aria-controls="sidebar">Layers</button>
    <button id="minus" class="zoom" aria-label="Zoom out">−</button>
    <button id="plus" class="zoom" aria-label="Zoom in">+</button>
    <button id="fit" title="Fit visible nodes">Fit</button>
    <button id="reset" title="Reset layout and filters">Reset</button>`;
  document.querySelector('footer').innerHTML = `
    <span class="totals" id="stats"></span>
    <span class="desktop">Select to trace · Drag to move · Scroll to zoom · Esc to clear</span>
    <span class="desktop">Rev ${MAP.revision} · Dec 2026</span>
    <span id="scale"></span>`;

  // Use compact year groups, with equal space for each column. Every disc shows its exact year.
  const breaks = MAP.columnEnds;
  const columns = [];
  const layers = Object.keys(LAYERS);
  let lower = MAP.ticks[0];
  for (const end of breaks) {
    const group = nodes.filter(n=>n.year>=lower && n.year<=end)
      .sort((a,b)=>a.year-b.year || layers.indexOf(a.layer)-layers.indexOf(b.layer));
    // Keep dense years (notably AI 2027) on two tracks without changing dates.
    const count=Math.ceil(group.length/7), size=Math.ceil(group.length/count);
    for(let i=0;i<group.length;i+=size){
      const part=group.slice(i,i+size);
      const first=part[0].year, last=part.at(-1).year;
      part.sort((a,b)=>layers.indexOf(a.layer)-layers.indexOf(b.layer) || a.year-b.year);
      columns.push({label:first===last?String(first):first+'–'+last,part});
    }
    lower=end+1;
  }
  const cols=columns.length, rows=Math.max(...columns.map(c=>c.part.length));
  const svg=d3.select(chart).append('svg').attr('role','group').attr('aria-label',MAP.heading);
  const defs=svg.append('defs');
  for(const [name,color] of Object.entries(colors)){
    defs.append('marker').attr('id','arrow-'+name).attr('viewBox','0 0 10 10')
      .attr('refX',9).attr('refY',5).attr('markerUnits','userSpaceOnUse')
      .attr('markerWidth',8).attr('markerHeight',8).attr('orient','auto')
      .append('path').attr('d','M0,0 L10,5 L0,10Z').attr('fill',color);
  }
  const g=svg.append('g'), grid=g.append('g').attr('class','axis');
  const axis=grid.selectAll('g').data(columns).join('g');
  axis.append('line');
  axis.append('text').attr('text-anchor','middle').attr('y',21).text(c=>c.label);
  const edge=g.append('g').selectAll('path').data(LINKS).join('path').attr('class','edge');
  const shadow=g.append('g').selectAll('path').data(SHADOW).join('path')
    .attr('class','edge risk').attr('stroke',colors.risk).attr('stroke-dasharray','6 4')
    .attr('stroke-width',2.2).attr('marker-end','url(#arrow-risk)');
  const dot=g.append('g').selectAll('g').data(nodes).join('g')
    .attr('class','node').attr('data-node',n=>n.id).attr('role','button').attr('tabindex',0)
    .attr('aria-label',n=>n.name+', '+n.year+', '+LAYERS[n.layer].name);
  dot.each(function(n){
    const sel=d3.select(this), c=LAYERS[n.layer].color;
    sel.append('title').text(n.name+' · '+n.year+'\n'+n.desc);
    sel.append('circle').attr('r',n.radius+5).attr('fill','var(--paper)');
    if(n.frag==='maintain')sel.append('circle').attr('class','pulse').attr('r',n.radius+3)
      .attr('stroke',c).attr('stroke-width',2).attr('fill','none');
    if(n.sink)sel.append('circle').attr('r',n.radius+6).attr('fill','none')
      .attr('stroke',c).attr('stroke-width',1.6).attr('stroke-dasharray','3 2');
    sel.append('circle').attr('class','disc').attr('r',n.radius).attr('stroke',c)
      .attr('stroke-width',2.6).attr('fill',c).attr('fill-opacity',.16);
    sel.append('circle').attr('class','focus').attr('r',n.radius+9).attr('fill','none');
    sel.append('text').attr('class','year').attr('text-anchor','middle').attr('dy','.35em').text(n.year);
    const label=sel.append('text').attr('class','label').attr('text-anchor','middle');
    const words=n.name.split(' ').flatMap(w=>w.length>17?w.split(/(?<=-)/):[w]), lines=[];
    let current='';
    for(const word of words){
      const line=(current+(current.endsWith('-')?'':' ')+word).trim();
      if(current && line.length>17){lines.push(current);current=word;}
      else current=line;
    }
    lines.push(current);
    n.lines=lines.length;
    lines.forEach((s,i)=>label.append('tspan').attr('x',0).attr('y',n.radius+20+i*14).text(s));
  });

  // Direct and transitive traversals use the exact same visible edge set as the canvas.
  function walk(start,from,to){
    const seen=new Set([start]), paths=new Set();
    for(const id of seen){
      for(const l of LINKS){
        if(l.type==='f'||l[from]!==id||!edgeVisible(l))continue;
        paths.add(l); // Include converging paths even if their destination was already visited.
        seen.add(l[to]);
      }
      if(direct)break;
    }
    seen.delete(start);
    return {seen,paths};
  }
  function paint(focus){
    const up=focus&&walk(focus.id,'target','source'), down=focus&&walk(focus.id,'source','target');
    const active=n=>!focus||n===focus||up.seen.has(n.id)||down.seen.has(n.id);
    const sideNodes=new Set();
    if(focus){
      for(const e of [...LINKS.filter(l=>l.type==='f'),...(risks?SHADOW:[])])
        if(edgeVisible(e)&&related(e,focus))sideNodes.add(e.source===focus.id?e.target:e.source);
    }
    dot.style('display',n=>visible(n)?null:'none').classed('chosen',n=>focus===n)
      .attr('aria-pressed',n=>n===selected).attr('opacity',n=>active(n)?1:sideNodes.has(n.id) ? .7 : .16);
    dot.select('.disc').attr('stroke',n=>up?.seen.has(n.id)?colors.up:down?.seen.has(n.id)?colors.down:LAYERS[n.layer].color);
    edge.each(function(e){
      const path=d3.select(this), feedback=e.type==='f', low=e.conf==='low';
      const dir=up?.paths.has(e)?'up':down?.paths.has(e)?'down':null;
      const lit=dir || (feedback && focus && edgeVisible(e) && related(e,focus));
      const kind=dir || (feedback?'feedback':'edge');
      path.style('display',edgeVisible(e)?null:'none').attr('stroke',colors[kind])
        .attr('stroke-width',(e.type==='s'?1.7:1.05)+(lit?1:0))
        .attr('stroke-dasharray',feedback?'5 5':low?'2 4':null)
        .attr('opacity',lit ? (low ? .75 : 1) : focus ? .06 : low ? .32 : .44)
        .attr('marker-end',lit?'url(#arrow-'+kind+')':null);
    });
    shadow.style('display',e=>risks&&edgeVisible(e)?null:'none')
      .attr('opacity',e=>!focus||related(e,focus) ? .9 : .09);
    return {up,down};
  }

  // Cross intermediate columns in the gaps between milestones. Vertical turns
  // stay in the gutters so a long link cannot look like several shorter ones.
  function crossColumn(part,preferred,previous,target,offset){
    const clear=y=>part.every(n=>Math.abs(n.y-y)>n.radius+7);
    const lanes=[preferred,previous,target,...part.map(n=>n.y-n.radius-12+offset/3)];
    let best=preferred, cost=Infinity;
    for(const y of lanes){
      if(!clear(y))continue;
      const label=part.some(n=>y>n.y+n.radius && y<n.y+n.radius+26+(n.lines-1)*14);
      const score=Math.abs(y-preferred)+.6*Math.abs(y-previous)+(label?42:0);
      if(score<cost){best=y;cost=score;}
    }
    return best;
  }
  // Rounded orthogonal tracks keep the direction marker outside the target disc.
  function route(e,i){
    const a=node(e.source), b=node(e.target);
    const offset=((i%7)-3)*3;
    const sign=a.x<=b.x?1:-1;
    const start=a.x+sign*(a.radius+4), end=b.x-sign*(b.radius+7);
    const path=d3.path();
    if(Math.abs(b.x-a.x)<84){
      const dir=a.col===cols-1?-1:1;
      const x=a.x+dir*(51+Math.abs(offset));
      path.moveTo(a.x+dir*(a.radius+4),a.y);
      path.arcTo(x,a.y,x,b.y,10);
      path.arcTo(x,b.y,b.x,b.y,10);
      path.lineTo(b.x+dir*(b.radius+7),b.y);
    }else if(Math.abs(a.col-b.col)>1 && !a.moved && !b.moved){
      const steps=Math.abs(a.col-b.col), dx=(b.x-a.x)/steps;
      let y=a.y;
      path.moveTo(start,y);
      for(let j=1;j<=steps;j++){
        const x=a.x+(j-.5)*dx+offset;
        const next=j===steps?b.y:crossColumn(columns[a.col+j*sign].part,
          j*2<=steps?a.y:b.y,y,b.y,offset);
        if(next===y)continue;
        const bend=Math.min(9,Math.abs(next-y)/2);
        path.arcTo(x,y,x,next,bend);
        path.arcTo(x,next,x+sign*20,next,bend);
        y=next;
      }
      path.lineTo(end,b.y);
    }else{
      const mid=(start+end)/2+offset;
      const bend=Math.min(11,Math.abs(b.y-a.y)/2,Math.abs(end-start)/4);
      path.moveTo(start,a.y);
      path.arcTo(mid,a.y,mid,b.y,bend);
      path.arcTo(mid,b.y,end,b.y,bend);
      path.lineTo(end,b.y);
    }
    return path.toString();
  }
  function draw(){
    dot.attr('transform',n=>'translate('+n.x+','+n.y+')');
    edge.attr('d',route);shadow.attr('d',route);
  }
  let worldW,worldH,viewW,viewH;
  const zoom=d3.zoom().scaleExtent([.08,4]).on('zoom',e=>{
    g.attr('transform',e.transform);
    $('scale').textContent=Math.round(100*e.transform.k)+'%';
  });
  svg.call(zoom).on('dblclick.zoom',null).on('click',()=>clear());
  function frame(x,y,k){
    svg.call(zoom.transform,d3.zoomIdentity.translate(x,y).scale(k));
  }
  function fit(initial=false){
    const shown=nodes.filter(visible);
    const x0=initial?0:Math.min(...shown.map(n=>n.x-68));
    const x1=initial?worldW:Math.max(...shown.map(n=>n.x+68));
    const y0=initial?0:Math.min(0,...shown.map(n=>n.y-40));
    const y1=initial?worldH:Math.max(...shown.map(n=>n.y+n.radius+n.lines*14+16));
    const usableH=small.matches&&selected?viewH-side.offsetHeight:viewH;
    let k=Math.min(viewW/(x1-x0),usableH/(y1-y0),1.25);
    if(initial && small.matches)k=Math.max(.93,k);
    frame(Math.max(0,(viewW-(x1-x0)*k)/2)-x0*k,Math.max(0,(usableH-(y1-y0)*k)/2)-y0*k,k);
  }
  function ensureVisible(n){
    const t=d3.zoomTransform(svg.node()), k=small.matches ? Math.max(t.k,.92) : t.k;
    const availableH=small.matches?viewH-side.offsetHeight:viewH;
    const x=t.applyX(n.x),y=t.applyY(n.y);
    if(t.k===k&&x>68*k&&x<viewW-68*k&&y>35*k&&y<availableH-80*k)return;
    frame(viewW/2-n.x*k,availableH/2-(n.y+18)*k,k);
  }
  function layout(){
    viewW=chart.clientWidth;viewH=chart.clientHeight;
    if(!viewW||!viewH)return;
    const cw=Math.max(138,viewW/cols), rh=Math.max(110,(viewH-32)/rows);
    worldW=cw*cols;worldH=32+rows*rh;
    axis.attr('transform',(_,i)=>'translate('+((i+.5)*cw)+',0)');
    axis.select('line').attr('x1',-cw/2).attr('x2',-cw/2).attr('y1',8).attr('y2',worldH-8);
    columns.forEach(({part},col)=>{
      part.forEach((n,j)=>{
        n.col=col;n.moved=false;
        n.x=(col+.5)*cw;
        n.y=32+(j+.5)*(worldH-32)/part.length-17;
      });
    });
    draw();fit(true);
    if(selected)ensureVisible(selected);
  }
  dot.call(d3.drag().clickDistance(4)
    .on('start',function(){d3.select(this).raise();})
    .on('drag',(e,n)=>{n.x=e.x;n.y=e.y;n.moved=true;draw();}))
    .on('click',(e,n)=>{e.stopPropagation();choose(n);})
    .on('pointerenter',(e,n)=>{if(!selected && e.pointerType==='mouse')paint(n);})
    .on('pointerleave',()=>{if(!selected)paint(null);})
    .on('keydown',(e,n)=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(n);}
    })
    .on('focus',(e,n)=>{if(e.currentTarget.matches(':focus-visible'))ensureVisible(n);});

  function filters(){
    return `<div class="filters">
      <label><input id="specbtn" type="checkbox" ${speculative?'checked':''}>Speculative links (${LINKS.filter(l=>l.conf==='low').length})</label>
      <label class="risk"><input id="riskbtn" type="checkbox" ${risks?'checked':''}>Risk links (${SHADOW.length})</label>
    </div>`;
  }
  function legend(){
    return `<div class="row"><h3>Layers</h3><button data-command="all">Show all</button>
      ${small.matches?'<button data-command="hide">Close</button>':''}</div>
      <div id="layers">${layers.map(key=>`
        <button data-layer="${key}" aria-pressed="${!hidden.has(key)}">
          <span class="dot" style="--color:${LAYERS[key].color}"></span>
          <span>${esc(LAYERS[key].name)}</span>
          <span class="count">${nodes.filter(n=>n.layer===key).length}</span>
        </button>`).join('')}</div>
      <section><h3>Connections</h3>
        <div class="key"><i></i>Strong dependency</div><div class="key"><i class="partial"></i>Partial support</div>
        ${LINKS.some(e=>e.type==='f')?'<div class="key"><i class="feedback"></i>Feedback or influence</div>':''}
        ${filters()}
        ${speculativeOnly&&!speculative?`<p>${speculativeOnly} goals have only speculative connections. Turn on <b>Speculative links</b> to see them.</p>`:''}
      </section>
      <section><h3>Reading the map</h3>
        <p>Columns group years. Spacing varies with the number of milestones.</p>
        <p>Pulsing rings mark ongoing work. A dashed ring marks a special role · ${esc(MAP.sinkLabel.toLowerCase())}.</p>
        <p>Select a node to trace <b class="up">inputs</b> and <b class="down">outputs</b> or open its goal tree.</p>
      </section>`;
  }
  function crossLinks(n){
    const ref=MAP.key+'.'+n.id;
    const refs=RELATED.filter(pair=>pair.includes(ref)).map(pair=>pair.find(id=>id!==ref));
    if(!refs.length)return '';
    return '<section><h3>Related maps</h3>'+refs.map(r=>{
      const [key,id]=r.split('.'), m=MAPS.find(x=>x.key===key);
      return `<a class="more" href="${m.diagram}#${id}">${esc(m.name)} · ${id} ↗</a>`;
    }).join('')+'</section>';
  }
  function details(n,trace){
    const rows=(label,list,dir,indirect=0)=>{
      if(!list.length)return '';
      return `<section><h3 class="${dir}">${label} · ${list.length}</h3>`+list.map(l=>{
        const isInput=l.target===n.id;
        const other=node(isInput?l.source:l.target);
        const description=[l.conf==='low'?'Speculative':'',l.type==='w'?'Partial':'',l.label].filter(Boolean).join(' · ');
        return `<button class="rel ${dir}" data-go="${other.id}">${isInput?'←':'→'} <strong>${esc(other.name)}</strong>
          <small>${esc(description)}</small></button>`;
      }).join('')+(indirect>0?`<p class="hint">+ ${indirect} indirect</p>`:'')+'</section>';
    };
    const links=LINKS.filter(l=>related(l,n)&&edgeVisible(l));
    const input=links.filter(l=>l.target===n.id&&l.type!=='f');
    const output=links.filter(l=>l.source===n.id&&l.type!=='f');
    const feedback=links.filter(l=>l.type==='f');
    const risk=risks?SHADOW.filter(l=>related(l,n)&&edgeVisible(l)):[];
    const actions=TREE[n.id].flatMap(s=>s[2]);
    const hiddenCount=LINKS.filter(l=>related(l,n)&&!edgeVisible(l)).length;
    const layer=LAYERS[n.layer];
    return `<div id="info">
      <div class="row"><button data-command="back">← Layers</button><button data-command="close" aria-label="Close details">Close ×</button></div>
      <p class="kicker"><span class="dot" style="--color:${layer.color}"></span>${esc(layer.name)}</p>
      <h2 id="i-name">${esc(n.name)}</h2>
      <div class="meta">${MAP.yearLabel} ${n.year} · ${n.frag==='maintain'?'Ongoing':'Milestone'}
      ${n.sink?' · '+esc(MAP.sinkLabel):''}${RISK.includes(n.id)?' · Risk to prevent':''}</div>
      <p id="i-desc">${esc(n.desc)}</p>
      ${n.evidence?`<p class="ref"><b>Evidence</b> · ${esc(n.evidence)}</p>`:''}
      ${n.source?`<a class="ref" target="_blank" rel="noopener" href="${esc(n.source[1])}">${esc(n.source[0])} ↗</a>`:''}
      <a class="primary button" href="${MAP.file}#${n.id}">View ${actions.length} ${actions.length===1?'action':'actions'} in goal tree ↗</a>
      <div class="actions"><button aria-pressed="${!direct}" data-command="full">Full trace</button>
        <button aria-pressed="${direct}" data-command="direct">Direct only</button></div>
      ${filters()}
      ${hiddenCount?`<p class="filtered">${hiddenCount} adjacent ${hiddenCount===1?'link is':'links are'} hidden by filters.</p>`:''}
      ${rows('Direct inputs',input,'up',trace.up.seen.size-input.length)}
      ${rows('Direct outputs',output,'down',trace.down.seen.size-output.length)}
      ${rows('Feedback / influence',feedback,'')}
      ${rows('Risks',risk,'risk')}
      ${crossLinks(n)}
    </div>`;
  }
  function refresh(keepScroll=false){
    const top=side.scrollTop;
    const trace=paint(selected);
    side.hidden=!selected&&!showLayers;
    side.classList.toggle('details',!!selected);
    side.innerHTML=selected?details(selected,trace):legend();
    side.scrollTop=keepScroll?top:0;
    $('layerbtn').setAttribute('aria-expanded',!side.hidden&&!selected);
    $('workLink').href=workURL(MAP.key,selected?.id);
    $('treeLink').href=MAP.file+(selected?'#'+selected.id:'');
    $('stats').textContent=nodes.filter(visible).length+' nodes · '+LINKS.filter(edgeVisible).length+' links'+
      (risks?' · '+SHADOW.filter(edgeVisible).length+' risks':'');
  }
  function setHash(id){
    if(location.hash.slice(1)!==id)history.replaceState(null,'',location.href.split('#')[0]+(id?'#'+id:''));
  }
  function choose(n){
    hidden.delete(n.layer);
    selected=n;setHash(n.id);
    refresh();ensureVisible(n);
  }
  function clear(){
    selected=null;setHash('');
    if(small.matches)showLayers=false;
    refresh();
  }
  function readHash(){
    const n=node(location.hash.slice(1));
    if(n)choose(n);else clear();
  }
  function restoreFocus(selector){
    const el=side.querySelector(selector);
    if(el)el.focus({preventScroll:true});
  }
  side.addEventListener('change',e=>{
    if(e.target.id==='specbtn')speculative=e.target.checked;
    if(e.target.id==='riskbtn')risks=e.target.checked;
    refresh(true);restoreFocus('#'+e.target.id);
  });
  side.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const {layer,command,go}=button.dataset;
    if(go){choose(node(go));return;}
    if(layer){
      if(hidden.has(layer))hidden.delete(layer);
      else if(hidden.size<layers.length-1)hidden.add(layer);
      else return;
      refresh(true);restoreFocus('[data-layer="'+layer+'"]');return;
    }
    if(command==='close'||command==='hide'){clear();return;}
    if(command==='back'){clear();showLayers=true;}
    if(command==='all')hidden.clear();
    if(command==='direct'||command==='full')direct=command==='direct';
    refresh(true);restoreFocus('[data-command="'+command+'"]');
  });
  $('layerbtn').onclick=()=>{
    const open=!!selected||!showLayers;
    clear();showLayers=!!open;refresh();
  };
  $('plus').onclick=()=>svg.call(zoom.scaleBy,1.3);
  $('minus').onclick=()=>svg.call(zoom.scaleBy,1/1.3);
  $('fit').onclick=()=>fit();
  $('reset').onclick=()=>{
    hidden.clear();speculative=MAP.key==='longevity';risks=direct=false;showLayers=!small.matches;
    closeSearch();clear();layout();
  };

  const find=$('find'), results=$('results');
  let matches=[], current=-1;
  function closeSearch(){
    results.hidden=true;find.value='';current=-1;
    find.setAttribute('aria-expanded','false');find.removeAttribute('aria-activedescendant');
  }
  function search(){
    const q=find.value.toLowerCase().trim();
    matches=nodes.filter(n=>(n.name+' '+n.year+' '+n.id+' '+n.desc).toLowerCase().includes(q))
      .sort((a,b)=>Number(b.name.toLowerCase().includes(q))-Number(a.name.toLowerCase().includes(q))||a.year-b.year);
    results.innerHTML=matches.map(n=>`<button role="option" tabindex="-1" id="opt-${n.id}" data-go="${n.id}">
      <span class="dot" style="--color:${LAYERS[n.layer].color}"></span><small>${n.year}</small>${esc(n.name)}</button>`).join('')||'No matching nodes';
    results.hidden=false;find.setAttribute('aria-expanded','true');highlight(0);
  }
  function highlight(idx){
    current=matches.length?(idx+matches.length)%matches.length:-1;
    [...results.children].forEach((el,i)=>{
      el.classList.toggle('current',i===current);
      el.setAttribute('aria-selected',i===current);
      if(i===current){find.setAttribute('aria-activedescendant',el.id);el.scrollIntoView({block:'nearest'});}
    });
  }
  function fromSearch(n){
    closeSearch();find.blur();choose(n);
  }
  find.oninput=find.onfocus=search;
  results.onclick=e=>{
    const b=e.target.closest('[data-go]');if(b)fromSearch(node(b.dataset.go));
  };
  find.onkeydown=e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight(current+(e.key==='ArrowDown'?1:-1));}
    if(e.key==='Enter'&&current>=0)fromSearch(matches[current]);
    if(e.key==='Tab')closeSearch();
  };
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('#searchbox'))closeSearch();});
  document.addEventListener('keydown',e=>{
    if($('guide').open)return;
    if(e.key==='Escape'){
      if(!results.hidden){closeSearch();find.blur();}
      else clear();
    }
    if(e.key==='/'&&document.activeElement!==find){e.preventDefault();find.focus();}
  });
  small.addEventListener('change',()=>{showLayers=!small.matches;refresh();});
  window.addEventListener('hashchange',readHash);
  new ResizeObserver(layout).observe(chart);
  layout();readHash();
})();
