// Merge the five independent trees by qualifying IDs, never by matching titles.
function createWorkModel() {
  const kinds={R:'Research',E:'Engineering',P:'Policy',F:'Finance',M:'Measurement'};
  const index=new Map(), goals=[], links=[], work=[];
  function add(item) {
    if(index.has(item.id)) throw new Error('Duplicate work item '+item.id);
    index.set(item.id,item);
    return item;
  }
  function connect(collection,source,target,kind,info={}) {
    if(!index.has(source)||!index.has(target)) throw new Error('Unknown work link '+source+' / '+target);
    // Keep endpoint IDs immutable. D3 mutates its own copies of these edges.
    const edge={source,target,kind,label:info.label||'',low:info.conf==='low'};
    collection.push(edge);
    if(collection===links) {
      index.get(source).links.push(edge);
      index.get(target).links.push(edge);
    }
  }
  for(const [t,topic] of MAPS.entries()) {
    const key=topic.key, plan=PLANS.get(key);
    const meta=new Map(plan.NODES.map(n=>[n.id,n]));
    for(const [p,pillar] of plan.PILLARS.entries()) {
      for(const [i,local] of pillar.nodes.entries()) {
        const n=meta.get(local), id=key+'.'+local;
        const goal=add({id,local,key,topic,pillar:pillar.name,code:[t+1,p+1,i+1].join('.'),
          name:n.name,year:n.year,rl:n.rl,effort:n.effort,desc:n.desc,layer:n.layer,sink:!!n.sink,evidence:n.evidence||'',
          source:n.source||null,maintain:n.frag==='maintain',risk:plan.RISK.includes(local),
          level:0,goal:id,packages:[],actions:[],links:[]});
        goals.push(goal);
        for(const [j,[name,done,tasks]] of plan.TREE[local].entries()){
          const pkg=add({id:id+'.'+(j+1),name,done,key,level:1,goal:id,code:goal.code+'.'+(j+1),actions:[]});
          goal.packages.push(pkg);
          connect(work,id,pkg.id,'work');
          for(const [k,str] of tasks.entries()){
            const now=str.startsWith('!'),body=now?str.slice(1):str;
            const action=add({id:pkg.id+'.'+(k+1),key,level:2,goal:id,parent:pkg.id,code:pkg.code+'.'+(k+1),
              name:body.slice(2),kind:body[0],discipline:kinds[body[0]],now});
            goal.actions.push(action);
            pkg.actions.push(action);
            connect(work,pkg.id,action.id,'work');
          }
          pkg.now=pkg.actions.some(a=>a.now);
        }
        goal.now=goal.actions.some(a=>a.now);
      }
    }
    for(const e of plan.LINKS) connect(links,key+'.'+e.source,key+'.'+e.target,
      {s:'strong',w:'partial',f:'feedback'}[e.type],e);
  }
  for(const [a,b] of RELATED)connect(links,a,b,'related');

  function graph(scope,depth,settings) {
    const milestones=goals.filter(g=>scope==='all'||g.key===scope);
    const nodes=milestones.flatMap(g=>[g,...(depth>0?g.packages:[]),...(depth>1?g.actions:[])]);
    const ids=new Set(nodes.map(d=>d.id));
    const edges=links.filter(e=>ids.has(e.source)&&ids.has(e.target)&&
      (!e.low||settings.speculative)&&(e.kind!=='related'||settings.related)&&
      (e.kind!=='feedback'||settings.feedback));
    if(depth>0)edges.push(...work.filter(e=>ids.has(e.target)));
    return {nodes,edges,milestones};
  }
  function neighbors(goal) {
    return goal.links.map(edge=>{
      const from=edge.source===goal.id;
      const direction=['related','feedback'].includes(edge.kind)?edge.kind:from?'output':'input';
      return {node:index.get(from?edge.target:edge.source),edge,direction};
    });
  }
  function breakdown(goal) {
    const related=neighbors(goal).filter(x=>x.direction!=='feedback');
    const ids=new Set([goal.id,...goal.packages.map(p=>p.id),...goal.actions.map(a=>a.id)]);
    return {nodes:[...ids].map(id=>index.get(id)).concat(related.map(n=>n.node)),
      edges:[...work.filter(e=>ids.has(e.target)),...related.map(n=>n.edge)],related};
  }
  return {index,goals,links,work,graph,neighbors,breakdown};
}
