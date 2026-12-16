(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const colors={icp:'#167878',space:'#7360c4',agi:'#be6525',asi:'#346ca7',longevity:'#bd4d65'};
  const model=createWorkModel(), index=model.index;
  const topics=[{key:'all',name:'All scenarios'},...MAPS];
  const mobile=matchMedia('(max-width:790px)');
  const options=()=>Object.fromEntries(['speculative','related','feedback'].map(id=>[id,$(id).checked]));
  const dot=key=>'<i class="diamond" style="--color:'+colors[key]+'"></i>';
  const total=(n,unit)=>'<b>'+n+'</b> '+unit+(n===1?'':'s');
  const countNow=actions=>actions.filter(a=>a.now).length;
  let scope='all', goal=null, selection=null, overview=[], visibleIds=null, lastOverview='all';
  const items=$('items'), plot=$('plot'), search=$('search');
  $('tabs').innerHTML=topics.map(t=>`<button data-scope="${t.key}" style="--color:${colors[t.key]||'#19202c'}">${t.key!=='all'?'<i class="keydot"></i>':''}${esc(t.name)}</button>`).join('');
  $('scope').innerHTML=topics.map(t=>`<option value="${t.key}">${esc(t.name)}</option>`).join('');

  function go(id,replace=false) {
    if(location.hash!=='#'+id)history[replace?'replaceState':'pushState'](null,'','#'+id);
    readPage();
  }
  function changeScope(key) {
    search.value='';$('now').checked=false;
    go(key);
  }
  function openItem(id) {
    const item=index.get(id);
    if(!item)return;
    const prefix=(!goal?scope:lastOverview)==='all'?'all/':'';
    go(prefix+id,goal?.id===item.goal);
  }
  $('tabs').onclick=e=>{const b=e.target.closest('button');if(b)changeScope(b.dataset.scope);};
  $('scope').onchange=e=>changeScope(e.target.value);
  $('back').onclick=()=>go(lastOverview);
  $('depth').onchange=()=>readPage(true);
  $('settings').onchange=()=>readPage(true);
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('#settings'))$('settings').open=false;});
  $('inspect').onclick=()=>$('panel').scrollIntoView({block:'start'});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if($('settings').open)$('settings').open=false;
      else if(goal)go(lastOverview);
      else if(search.value||$('now').checked)clearSearch();
    }
    if(e.key==='/'&&document.activeElement!==search){
      e.preventDefault();if(goal)go(lastOverview);search.focus();
    }
  });

  // Search also finds a completion test or an individual action under a milestone.
  function findMatch(g,q,now) {
    const contains=s=>s.toLowerCase().includes(q);
    if(now&&!g.now)return;
    if(!q||contains([g.code,g.id,g.name,g.pillar,g.year,g.topic.name].join(' ')))return g;
    for(const p of g.packages){
      if(now&&!p.now)continue;
      if(contains([p.name,p.done,p.code].join(' ')))return p;
      const task=p.actions.find(a=>(!now||a.now)&&contains([a.name,a.code,a.discipline].join(' ')));
      if(task)return task;
    }
  }
  function list() {
    const q=search.value.trim().toLowerCase(),now=$('now').checked;
    const results=overview.map(g=>findMatch(g,q,now)).filter(Boolean);
    visibleIds=q||now?new Set(results.map(o=>o.goal)):null;
    $('matches').textContent=results.length+' milestone'+(results.length===1?'':'s');
    let section='',html='';
    for(const o of results) {
      const g=index.get(o.goal),title=scope==='all'?g.topic.name:g.pillar;
      if(section!==title) {
        section=title;
        html+='<div class="group">'+esc(title)+'</div>';
      }
      const sub=o===g?g.actions.length+' actions · '+countNow(g.actions)+' start now':esc(o.name);
      html+=`<button class="entry" data-go="${o.id}" data-goal="${g.id}">${dot(g.key)}<span>${esc(g.name)}</span><span class="year">${g.year}</span><small>${sub}</small></button>`;
    }
    items.innerHTML=html||'<div class="empty">No milestones match these filters.<br><button data-clear>Clear filters</button></div>';
    items.scrollTop=0;
    illuminate(null);
  }
  function clearSearch(){search.value='';$('now').checked=false;list();}
  search.oninput=list;
  $('now').onchange=list;
  search.onkeydown=e=>{if(e.key==='Enter')items.querySelector('[data-go]')?.click();};
  items.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-clear'))clearSearch();
    if(b.dataset.go)openItem(b.dataset.go);
  };
  items.addEventListener('pointerover',e=>{
    const id=e.target.closest('.entry')?.dataset.goal;
    if(!goal&&id&&e.pointerType==='mouse')illuminate(id);
  });
  items.addEventListener('pointerleave',()=>{if(!goal)illuminate(null);});

  function detail(g,o) {
    const rel=model.neighbors(g);
    const group=(title,dir)=>{
      const rows=rel.filter(r=>r.direction===dir);
      if(!rows.length)return '';
      return '<h3>'+title+' · '+rows.length+'</h3>'+rows.map(({node:n,edge:e})=>{
        const info=[dir==='related'?n.topic.name:'',dir==='feedback'?(e.source===g.id?'Outgoing':'Incoming'):'',
          e.kind==='partial'?'Partial':'',e.low?'Speculative':'',e.label].filter(Boolean).join(' · ');
        return `<button class="relation" data-go="${n.id}">${dot(n.key)}<span>${esc(n.name)}</span><span class="year">${n.year}</span>${info?'<small>'+esc(info)+'</small>':''}</button>`;
      }).join('');
    };
    const blocks=g.packages.map(p=>{
      const active=o===p||o.parent===p.id;
      const work=p.actions.map(a=>`<button class="task ${o===a?'active':''}" data-go="${o===a?g.id:a.id}" aria-pressed="${o===a}">
        <strong class="${a.now?'ready':''}">${a.code} · ${a.discipline} · ${a.now?'Start now':'Later'}</strong>${esc(a.name)}</button>`).join('');
      return `<section class="block ${active?'active':''}">
        <button class="package" data-go="${o===p?g.id:p.id}" aria-pressed="${active}">${esc(p.name)}<span>${p.code}</span></button>
        <p class="criterion"><b>Done when</b> ${esc(p.done)}</p>${work}</section>`;
    }).join('');
    items.innerHTML=`<article class="detail">
      <div class="eyebrow">${dot(g.key)} ${g.code} · ${esc(g.pillar)}</div>
      <h2>${esc(g.name)}</h2>
      <div class="row">${esc(PLANS.get(g.key).MAP.yearLabel)} ${g.year} · ${g.risk?'Risk to prevent':g.maintain?'Ongoing':'Milestone'}</div>
      <p>${esc(g.desc)}</p>
      <h3>Work packages · ${g.packages.length}</h3>
      <p class="note">${countNow(g.actions)} of ${g.actions.length} actions can start under the 2026 assumptions.</p>
      ${blocks}
      ${group('Direct inputs','input')}${group('Direct outputs','output')}${group('Related scenarios','related')}${group('Feedback and influence','feedback')}
      <p class="note">Years follow this scenario. Work packages can extend beyond the milestone. Dotted links connect related scenarios.</p>
    </article>`;
    items.scrollTop=0;
    const active=items.querySelector('.task.active,.package[aria-pressed=true]');
    if(active&&!mobile.matches){
      const offset=active.getBoundingClientRect().bottom-items.getBoundingClientRect().bottom;
      if(offset>0)items.scrollTop=offset+36;
    }
  }
  function legend() {
    const opt=options();
    const key=(cls,text)=>'<span><i class="'+cls+'"></i>'+text+'</span>';
    $('legend').innerHTML=key('diamond','Milestone')+
      (goal||+$('depth').value>0?key('pack','Work package'):'')+
      (goal||+$('depth').value>1?key('act','Start-now action'):'')+
      (goal?key('input','Input')+key('output','Output'):key('','Dependency'))+
      (goal||opt.speculative?key('low','Speculative'):'')+
      (goal||opt.related&&scope==='all'?key('related','Related'):'')+
      (!goal&&opt.feedback?key('feedback','Feedback'):'');
  }
  function readPage(keepScroll=false) {
    const hash=location.hash.slice(1), fromAll=hash.startsWith('all/');
    const id=fromAll?hash.slice(4):hash;
    const old=goal;
    selection=index.get(id)||null;
    goal=selection?index.get(selection.goal):null;
    scope=goal?.key||(PLANS.has(id)?id:'all');
    lastOverview=fromAll?'all':scope;
    const same=goal&&old===goal;
    if(old&&old.key!==scope&&scope!=='all'){search.value='';$('now').checked=false;}
    $('scope').value=scope;
    for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.scope===scope);
    $('depthLabel').hidden=$('settings').hidden=$('finder').hidden=!!goal;
    $('related').disabled=scope!=='all';
    $('back').hidden=!goal;
    $('back').textContent=lastOverview==='all'?'← All milestones':'← Overview';
    $('mapLink').hidden=$('treeLink').hidden=scope==='all';
    if(scope!=='all'){
      const plan=PLANS.get(scope).MAP;
      $('mapLink').href=plan.diagram+(goal?'#'+goal.local:'');
      $('treeLink').href=plan.file+(goal?'#'+selection.id.slice(scope.length+1):'');
    }
    overview=model.goals.filter(n=>scope==='all'||n.key===scope);
    const shown=goal?[goal]:overview;
    const packages=shown.flatMap(n=>n.packages),actions=shown.flatMap(n=>n.actions);
    $('totals').innerHTML=[total(shown.length,'milestone'),total(packages.length,'work package'),total(actions.length,'action')].join(' · ');
    document.title=(goal?goal.name+' · ':'')+'Work breakdown · ICP';
    visibleIds=null;
    legend();
    if(!same)build();
    if(goal){detail(goal,selection);illuminate(null);}
    else list();
    if(!keepScroll&&!same&&mobile.matches)window.scrollTo(0,0);
  }

  const svg=d3.select('#network'), defs=svg.append('defs');
  const paint={input:'#a64e0c',output:'#006c8d',normal:'#596677'};
  for(const [name,color] of Object.entries(paint)){
    defs.append('marker').attr('id','arrow-'+name).attr('viewBox','0 0 10 10').attr('refX',9).attr('refY',5)
      .attr('markerUnits','userSpaceOnUse').attr('markerWidth',8).attr('markerHeight',8).attr('orient','auto')
      .append('path').attr('d','M0,0 L10,5 L0,10Z').attr('fill',color);
  }
  const stage=svg.append('g'), wires=stage.append('g'), shapes=stage.append('g');
  const labels=svg.append('g').attr('aria-hidden',true);
  const measure=document.createElement('canvas').getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let simulation, nodes=[], edges=[], marks, paths, transform=d3.zoomIdentity, mode=0;
  let glyphScale=1;
  let dragging=false,lit=null, animation=0;
  const zoom=d3.zoom().scaleExtent([.04,9]).on('zoom',e=>{
    const previous=transform.k;
    transform=e.transform;
    // Pan the layer, but zoom only the distances between node centres.
    stage.attr('transform','translate('+transform.x+','+transform.y+')');
    if(previous!==transform.k)draw();
    hideTip();
    scheduleLabels();
  });
  svg.call(zoom).on('dblclick.zoom',null);
  $('less').onclick=()=>svg.call(zoom.scaleBy,.76);
  $('more').onclick=()=>svg.call(zoom.scaleBy,1.32);
  $('fit').onclick=fit;
  $('reset').onclick=build;

  function wrap(text,width,font) {
    measure.font=font+'px "Space Grotesk", Arial, sans-serif';
    const lines=[''];
    for(const word of text.split(/\s+/)){
      const i=lines.length-1, line=(lines[i]+' '+word).trim();
      if(lines[i]&&measure.measureText(line).width>width*.91)lines.push(word);
      else lines[i]=line;
    }
    return lines;
  }
  // Focus mode reserves shelves for the action lists. The links can stretch
  // as the nodes are dragged, and the shelves restore readable spacing.
  function focusLayout(data) {
    const byId=new Map(nodes.map(n=>[n.id,n]));
    function card(n,x,w,tag,kind){
      n.w=w;n.ax=x;n.tag=tag;n.kind=kind;
      n.lines=wrap(n.name,w-28,13);
      n.h=n.lines.length*16+35;
    }
    const root=byId.get(goal.id);
    card(root,121,172,String(goal.year),'milestone');
    root.lines=wrap(root.name,166,16);
    root.h=90+root.lines.length*20;
    root.ay=0;
    let y=0;
    for(const pkg of goal.packages){
      const p=byId.get(pkg.id);
      card(p,-104,180,'PACKAGE '+pkg.code,'package');
      const start=y;
      for(const task of pkg.actions){
        const n=byId.get(task.id);
        card(n,-382,262,(task.now?'● NOW':'○ LATER')+'   '+task.discipline.toUpperCase(),'action');
        n.ay=y+n.h/2;y+=n.h+8;
      }
      y=Math.max(y,start+p.h+8);
      p.ay=(start+y-8)/2;
      if(pkg.actions.length===1)byId.get(pkg.actions[0].id).ay=p.ay;
      y+=13;
    }
    for(const n of nodes)if(n.level)n.ay-=(y-21)/2;
    y=0;
    for(const direction of ['input','output','related']){
      for(const link of data.related.filter(r=>r.direction===direction)){
        const n=byId.get(link.node.id);
        const tag=direction==='related'?'RELATED':direction.toUpperCase()+(link.edge.low?' · SPEC.':'');
        card(n,365,210,'◆ '+tag+'   '+n.year,direction);
        n.ay=y+n.h/2;y+=n.h+10;
      }
    }
    for(const n of nodes){
      if(n.ax===365)n.ay-=(y-10)/2;
      n.x=n.ax;n.y=n.ay;
      n.radius=n.kind==='milestone'?37:n.w/2;
    }
  }

  // Related scenarios are drawn across clusters. Their springs must be weak
  // enough that they never pull a goal into a different scenario.
  const positions={icp:[0,0],space:[440,-218],agi:[-440,-218],asi:[-440,218],longevity:[440,218]};
  function overviewLayout(){
    const space=[1,1.44,1.86][mode],single=scope!=='all';
    const center=new Map();
    for(const [i,n] of nodes.entries()){
      const [x,y]=single?[0,0]:positions[n.key];
      const indexInGroup=center.get(n.key)||0;
      center.set(n.key,indexInGroup+1);
      const angle=i*2.399963, r=Math.sqrt(indexInGroup+1)*20;
      n.ax=x*space;n.ay=y*space;
      n.x=n.ax+Math.cos(angle)*r;n.y=n.ay+Math.sin(angle)*r;
      n.radius=n.level===0?9+Math.min(n.links.length,14)*.45:n.level===1?6:4.7;
      n.kind=['milestone','package','action'][n.level];
    }
  }
  function simulate() {
    const focus=!!goal, single=scope!=='all';
    const springs=d3.forceLink(edges).id(n=>n.id);
    simulation=d3.forceSimulation(nodes).stop().velocityDecay(.41).alphaDecay(.067);
    if(focus){
      springs.distance(e=>Math.hypot(e.source.ax-e.target.ax,e.source.ay-e.target.ay)).strength(.23);
      simulation.force('links',springs).force('x',d3.forceX(n=>n.ax).strength(.25))
        .force('y',d3.forceY(n=>n.ay).strength(.25));
    }else{
      springs.distance(e=>e.kind==='related'?480:e.kind==='work'?37:single?113:67)
        .strength(e=>e.kind==='related'?.0006:e.kind==='work'?.65:mode?.075:.15);
      simulation.force('links',springs)
        .force('charge',d3.forceManyBody().strength(n=>n.level? -22:single?-200:-75).distanceMax(single?390:265))
        .force('x',d3.forceX(n=>n.ax).strength(single?.045:.14))
        .force('y',d3.forceY(n=>n.ay).strength(single?.098:.17))
        .force('collision',d3.forceCollide(n=>n.radius+(n.level?3:single?12:6)).iterations(2));
      simulation.tick(85);
    }
    simulation.on('tick',draw).on('end',()=>{draw();scheduleLabels();});
  }

  function fit() {
    if(!nodes.length)return;
    const w=plot.clientWidth,h=plot.clientHeight;
    if(!w||!h)return;
    const x0=d3.min(nodes,n=>n.x-(n.w/2||n.radius)),x1=d3.max(nodes,n=>n.x+(n.w/2||n.radius));
    const y0=d3.min(nodes,n=>n.y-(n.h/2||n.radius)),y1=d3.max(nodes,n=>n.y+(n.h/2||n.radius));
    const margin=mobile.matches?14:28,top=goal?20:43,bottom=54;
    const k=Math.min(goal?1.26:2.6,(w-2*margin)/(x1-x0),(h-top-bottom)/(y1-y0));
    // Size glyphs once for this layout. Wheel, pinch and buttons preserve it.
    glyphScale=Math.min(1,Math.max(goal ? .04 : mode ? .35 : .5,k));
    draw();
    svg.call(zoom.transform,d3.zoomIdentity.translate(w/2,(h+top-bottom)/2).scale(Math.max(.04,k))
      .translate(-(x0+x1)/2,-(y0+y1)/2));
  }
  function route(e) {
    const a=e.source,b=e.target,k=transform.k,s=glyphScale;
    const ax=a.x*k,ay=a.y*k,bx=b.x*k,by=b.y*k;
    if(!goal){
      // A quadratic arc bends to the left of the directed chord. Clip along
      // both tangents so arrowheads stay just outside the target at any zoom.
      const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy);
      if(len<=(a.radius+b.radius)*s+2)return '';
      const bend=Math.min(.18,65/len);
      const cx=(ax+bx)/2-dy*bend,cy=(ay+by)/2+dx*bend;
      const tangent=Math.hypot(cx-ax,cy-ay);
      const start=a.radius*s/tangent,end=(b.radius*s+1)/tangent;
      return 'M'+(ax+(cx-ax)*start)+','+(ay+(cy-ay)*start)+
        ' Q'+cx+','+cy+' '+(bx+(cx-bx)*end)+','+(by+(cy-by)*end);
    }
    const step=bx>=ax?1:-1;
    const x=ax+step*(a.radius+2)*s,end=bx-step*(b.radius+3)*s;
    const y=ay-(a.id===goal.id?16*s:0),last=by-(b.id===goal.id?16*s:0);
    const mid=(x+end)/2;
    // Even cards on the same row get a gentle arc.
    const bow=Math.max(0,1-Math.abs(last-y)/30)*Math.min(18,Math.abs(end-x)*.2);
    return 'M'+x+','+y+' C'+mid+','+(y-bow)+' '+mid+','+(last-bow)+' '+end+','+last;
  }
  function draw(){
    const k=transform.k;
    marks.attr('transform',n=>'translate('+n.x*k+','+n.y*k+') scale('+glyphScale+')');
    paths.attr('d',route);
    scheduleLabels();
  }
  function diamond(group,r,color,y=0){
    const size=r*Math.SQRT2;
    group.append('rect').attr('x',-size/2).attr('y',-size/2).attr('width',size).attr('height',size)
      .attr('rx',size*.12).attr('transform','translate(0,'+y+') rotate(45)').attr('fill',color)
      .attr('stroke','#fcfbf7').attr('stroke-width',1.8);
  }
  function glyph(n){
    const el=d3.select(this), color=colors[n.key];
    if(!goal){
      el.append('circle').attr('r',Math.max(11,n.radius+3)).attr('fill','transparent');
      if(!n.level)diamond(el,n.radius,color);
      else if(n.level===1)el.append('rect').attr('width',11).attr('height',11).attr('x',-5.5).attr('y',-5.5)
        .attr('rx',2).attr('fill','#fcfbf7').attr('stroke',color).attr('stroke-width',2);
      else el.append('circle').attr('r',n.radius).attr('fill',n.now?'#09725f':'#fcfbf7')
        .attr('stroke',n.now?'#fcfbf7':'#6a7685').attr('stroke-width',1.2);
      el.append('circle').attr('class','pick').attr('r',n.radius+3);
    }else if(n.id===goal.id){
      el.append('circle').attr('class','pick').attr('cy',-16).attr('r',43);
      diamond(el,39,color,-16);
      el.append('text').attr('text-anchor','middle').attr('y',-11).style('fill','white').text(n.year);
      n.lines.forEach((s,i)=>el.append('text').attr('text-anchor','middle').attr('y',44+i*19)
        .style('font-size','16px').style('font-weight',700).text(s));
    }else{
      for(const [cls,delta] of [['pick',3],['sheet',0]]){
        el.append('rect').attr('class',cls).attr('x',-n.w/2-delta).attr('y',-n.h/2-delta)
          .attr('width',n.w+delta*2).attr('height',n.h+delta*2).attr('rx',5);
      }
      const x=-n.w/2+12,y=-n.h/2;
      const ink=paint[n.kind]||(n.level===2?(n.now?'#09725f':'#535e70'):color);
      el.append('text').attr('class','tag').attr('x',x).attr('y',y+17).style('fill',ink).text(n.tag);
      n.lines.forEach((s,i)=>el.append('text').attr('x',x).attr('y',y+35+i*16).text(s));
    }
  }

  // Label priority follows the number of connections. Labels remain at
  // reading size during zoom and are only added where there is room.
  function scheduleLabels(){
    if(!goal&&!animation)animation=requestAnimationFrame(layoutLabels);
  }
  function layoutLabels(){
    animation=0;
    if(goal)return;
    const width=plot.clientWidth,height=plot.clientHeight,k=transform.k;
    const points=nodes.map(n=>({n,x:transform.applyX(n.x),y:transform.applyY(n.y),r:n.radius*glyphScale}));
    const used=[],placed=[];
    function place(key,words,x,y,w,h,cls,color) {
      const l=x-w/2,t=y-h/2,r=l+w,b=t+h;
      if(l<3||r>width-3||t<3||b>height-4||(b>height-51&&l>width-212))return false;
      if(used.some(s=>l<s.r&&r>s.l&&t<s.b&&b>s.t))return false;
      used.push({l,r,t,b});
      placed.push({key,words,x,y,cls,color});
      return true;
    }
    if(scope==='all'){
      for(const m of MAPS){
        const group=points.filter(p=>p.n.key===m.key);
        const x=(d3.min(group,p=>p.x)+d3.max(group,p=>p.x))/2;
        const y=d3.min(group,p=>p.y-p.r)-18;
        place(m.key,m.name.toUpperCase(),x,y,m.name.length*8.6+10,20,'field-label',colors[m.key]);
      }
    }
    const candidates=points.filter(p=>p.x>0&&p.x<width&&p.y>0&&p.y<height&&
      (!visibleIds||visibleIds.has(p.n.goal))&&(p.n.level===0||k>1.8*p.n.level))
      .sort((a,b)=>a.n.level-b.n.level||(b.n.links?.length||0)-(a.n.links?.length||0));
    const groups=new Map();
    const limit=scope==='all'?(k<.32?0:Math.floor(6*k*k+1)):Math.floor(35*k*k+10);
    measure.font='600 12px "Space Grotesk", Arial, sans-serif';
    for(const p of candidates){
      const {n,x,y,r}=p;
      if((groups.get(n.key)||0)>=limit&&!visibleIds)continue;
      const text=n.name.length>43?n.name.slice(0,40)+'…':n.name;
      const w=measure.measureText(text).width+11;
      for(const [cx,cy] of [[x,y+r+10],[x,y-r-10],[x+r+w/2+2,y],[x-r-w/2-2,y]]){
        if(points.some(q=>q!==p&&Math.abs(q.x-cx)<q.r+w/2&&Math.abs(q.y-cy)<q.r+8))continue;
        if(place(n.id,text,cx,cy,w,17,n.level?'caption small':'caption',null)){
          groups.set(n.key,(groups.get(n.key)||0)+1);break;
        }
      }
    }
    labels.selectAll('text').data(placed,d=>d.key).join('text').attr('x',d=>d.x).attr('y',d=>d.y)
      .attr('dy','.35em').attr('text-anchor','middle').attr('class',d=>d.cls)
      .style('fill',d=>d.color).text(d=>d.words);
    dimLabels();
  }
  function dimLabels(){labels.selectAll('text').classed('dimmed',d=>!!lit&&index.has(d.key)&&!lit.has(d.key));}
  function illuminate(id){
    if(!marks)return;
    const branch=selection?.level?selection.parent||selection.id:null;
    const near=id||branch;
    lit=near?new Set([near]):null;
    paths.each(function(e){
      const a=e.source.id,b=e.target.id;
      const active=near&&(a===near||b===near);
      if(active){lit.add(a);lit.add(b);}
      const direction=goal?e.direction:!['work','related','feedback'].includes(e.kind)&&active?(a===near?'output':'input'):null;
      const marker=direction==='input'||direction==='output'?direction:
        (active&&e.kind==='feedback'?'normal':null);
      d3.select(this).classed('lit',!!active)
        .classed('input',direction==='input').classed('output',direction==='output')
        .classed('dimmed',near?!active:visibleIds&&(!visibleIds.has(e.source.goal)||!visibleIds.has(e.target.goal)))
        .attr('marker-end',marker?'url(#arrow-'+marker+')':null);
    });
    marks.classed('hot',n=>n.id===id).classed('selected',n=>selection?.level&&selection.id===n.id)
      .classed('dimmed',n=>lit?!lit.has(n.id):visibleIds&&!visibleIds.has(n.goal));
    dimLabels();scheduleLabels();
    if(!goal)for(const b of items.querySelectorAll('.entry'))b.classList.toggle('hot',b.dataset.goal===id);
  }

  function showTip(n) {
    if(dragging)return;
    const tip=$('tip'),t=transform,root=index.get(n.goal);
    const meta=n.level===0?[n.topic.name,n.year,n.actions.length+' actions',countNow(n.actions)+' start now']:
      [root.name,n.level===1?n.actions.length+' actions':n.discipline,n.now?'Can start now':'Later'];
    tip.innerHTML='<b>'+esc(n.name)+'</b><small>'+esc(meta.join(' · '))+'</small>';
    tip.hidden=false;
    const x=t.applyX(n.x),y=t.applyY(n.y),w=tip.offsetWidth,h=tip.offsetHeight;
    tip.style.left=Math.max(6,Math.min(x-w/2,plot.clientWidth-w-6))+'px';
    tip.style.top=Math.max(6,Math.min(plot.clientHeight-h-6,y>h+27?y-h-24:y+20))+'px';
  }
  function hideTip(){$('tip').hidden=true;}
  function activate(n) {
    if(goal&&n.id===goal.id){if(selection.level)openItem(goal.id);else go(lastOverview);return;}
    openItem(selection===index.get(n.id)?n.goal:n.id);
    if(mobile.matches&&n.level) $('panel').scrollIntoView({block:'start'});
  }
  function bind() {
    marks.call(d3.drag().clickDistance(4)
      .subject((e,n)=>({x:n.x*transform.k,y:n.y*transform.k}))
      .on('start',(e,n)=>{
        dragging=true;hideTip();
        if(!e.active&&!reduced.matches)simulation.alphaTarget(.22).restart();
        n.fx=n.x;n.fy=n.y;
      })
      .on('drag',(e,n)=>{
        n.fx=e.x/transform.k;n.fy=e.y/transform.k;
        if(reduced.matches){n.x=n.fx;n.y=n.fy;draw();}
      })
      .on('end',(e,n)=>{
        n.fx=n.fy=null;
        if(!e.active){
          dragging=false;
          if(reduced.matches){simulation.alpha(.35).tick(55);draw();}
          else simulation.alphaTarget(0);
        }
      }))
      .on('click',(e,n)=>{e.stopPropagation();activate(n);})
      .on('pointerenter',(e,n)=>{if(e.pointerType==='mouse'&&!dragging){
        illuminate(n.id);if(!goal)showTip(n);
      }})
      .on('pointerleave',()=>{hideTip();illuminate(null);})
      .on('focus',(e,n)=>{
        if(!e.currentTarget.matches(':focus-visible'))return;
        const x=transform.applyX(n.x),y=transform.applyY(n.y);
        if(x<22||x>plot.clientWidth-22||y<30||y>plot.clientHeight-45)svg.call(zoom.translateTo,n.x,n.y);
        illuminate(n.id);if(!goal)showTip(n);
      })
      .on('blur',()=>{hideTip();illuminate(null);})
      .on('keydown',(e,n)=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();activate(n);return;}
        const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[e.key];
        if(step){
          e.preventDefault();
          const els=marks.nodes(),i=els.indexOf(e.currentTarget);
          e.currentTarget.tabIndex=-1;
          const next=els[(i+step+els.length)%els.length];
          next.tabIndex=0;
          next.focus({preventScroll:true});
        }
      });
  }
  function build() {
    simulation?.stop();hideTip();
    labels.selectAll('*').remove();
    mode=+$('depth').value;
    const data=goal?model.breakdown(goal):model.graph(scope,mode,options());
    nodes=data.nodes.map(n=>({...n}));
    const directions=new Map((data.related||[]).map(r=>[r.edge,r.direction]));
    edges=data.edges.map(e=>({...e,direction:directions.get(e)}));
    svg.classed('focused',!!goal);
    if(goal)focusLayout(data);else overviewLayout();
    simulate();
    paths=wires.selectAll('path').data(edges).join('path')
      .attr('class',e=>'edge '+e.kind+(e.low?' low':''));
    shapes.selectAll('*').remove();
    marks=shapes.selectAll('g').data(nodes).join('g')
      .attr('class',n=>'graph-node '+n.kind).attr('data-id',n=>n.id)
      .attr('role','button').attr('tabindex',(n,i)=>i===0?0:-1)
      .attr('aria-label',n=>n.name+', '+(n.level===0?'milestone, '+n.year+', '+n.topic.name:n.level===1?'work package':'action'))
      .each(glyph);
    bind();draw();fit();illuminate(null);
  }
  window.addEventListener('hashchange',()=>readPage());
  new ResizeObserver(fit).observe(plot);
  readPage();
  document.fonts.ready.then(()=>{if(goal)build();else scheduleLabels();});
})();
