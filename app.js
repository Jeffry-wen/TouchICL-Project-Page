(() => {
'use strict';
const one = (sel, parent=document) => parent.querySelector(sel);
const all = (sel, parent=document) => Array.from(parent.querySelectorAll(sel));
const svg = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
const esc = text => String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const time = (t,ceil=false) => {
  const raw=Math.max(0,(ceil?Math.round:Math.floor)(t || 0));
  return Math.floor(raw/60)+':'+String(raw%60).padStart(2,'0');
};
const $data = window.TOUCHICL;
const lookup = new Map([...$data.real,...$data.sim,...$data.demos].map(item=>[item.id,item]));
const precise = t => Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=one('#header'), menu=one('#menu'), viewer=one('#viewer');
function setupCover(){
  const video=one('.hero .cover'),toggle=one('#coverToggle');
  const film=one('.board-film'),ink=one('.board-ink'),seek=one('#boardTime');
  const elapsedLabel=one('#coverElapsed');
  const three=one('#stepThree'),four=one('#stepFour'),caption=one('#boardAction');
  const both=one('#markBoth'),last=one('#markOne'),kept=one('#markKept');
  function alignInk(){
    const w=film.clientWidth,h=film.clientHeight,scale=Math.max(w/960,h/720);
    const [x,y]=getComputedStyle(video).objectPosition.split(' ').map(n=>parseFloat(n)/100);
    Object.assign(video.style,{width:960*scale+'px',height:960*scale+'px',
      left:(w-960*scale)*x+'px',top:(h-720*scale)*y+'px'});
    Object.assign(ink.style,{width:960*scale+'px',height:720*scale+'px',
      left:(w-960*scale)*x+'px',top:(h-720*scale)*y+'px'});
  }
  new ResizeObserver(alignInk).observe(film);
  alignInk();
  // Editorial markers follow the two strokes in the retimed camera recording.
  const ramp=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  const panel=one('.board-feedback'), raster=one('#padRaster').getContext('2d',{alpha:false});
  const hudName=one('#padName'),hudDetail=one('#padDetail');
  function drawPads(source){
    raster.drawImage(source,0,720,640,240,0,0,640,240);
  }
  const still=new Image();
  still.onload=()=>{if(video.readyState<2)drawPads(still)};
  still.src=video.poster;
  // Sample the edit at the start of each 30 fps frame. A one-frame cut
  // should jump directly to the next shot, even on a high-refresh screen.
  function elapsedAt(frame){
    const t=frame/30, cues=window.boardElapsedCues;
    const i=cues.findLastIndex(([start])=>start<=t);
    const [start,from]=cues[i], [end,to]=cues[i+1];
    const seconds=from+(to-from)*(t-start)/(end-start);
    return time(Math.round(seconds*1000)/1000).padStart(5,'0');
  }
  let shown=-1,prevFrame=-1;
  function annotate(){
    const t=video.currentTime,reset=ramp(t,23.53,23.99);
    const frameIndex=Math.min(719,Math.floor(t*30));
    if(frameIndex!==prevFrame){
      const elapsed=elapsedAt(frameIndex);
      if(elapsedLabel.textContent!==elapsed)elapsedLabel.textContent=elapsed;
      if(video.readyState>=2 && !video.seeking){
        drawPads(video);prevFrame=frameIndex;
      }
    }
    both.style.opacity=1-ramp(t,1.27,1.50)+ramp(t,6.56,6.60)-ramp(t,7.7,8.1)+reset;
    last.style.opacity=ramp(t,11.05,11.32)-ramp(t,12.70,13.22);
    kept.style.opacity=ramp(t,20.57,21.12)-reset;
    four.style.setProperty('--wipe',100*(ramp(t,9.83,10.91)-reset)+'%');
    three.style.setProperty('--wipe',100*(ramp(t,15.30,16.50)-reset)+'%');
    four.style.setProperty('--focus',ramp(t,7.80,8.23)-ramp(t,10.45,10.91));
    three.style.setProperty('--focus',ramp(t,12.8,13.23)-ramp(t,16.1,16.50));
    const entry=window.boardCues.findLast(([when])=>when<=t);
    if(entry && shown!==entry[0]){
      const [when,kind,name,detail,label]=entry;
      shown=when;
      panel.dataset.kind=kind;
      hudName.textContent=name;
      hudDetail.textContent=detail;
      caption.textContent=label;
    }
    seek.value=t;
    seek.style.setProperty('--done',100*t/24+'%');
    const valueText=time(t)+' of 0:24, experiment time '+elapsedLabel.textContent;
    if(seek.getAttribute('aria-valuetext')!==valueText)seek.setAttribute('aria-valuetext',valueText);
  }
  video.addEventListener('loadeddata',annotate);
  video.addEventListener('seeked',()=>{prevFrame=-1;annotate()});
  let frame;
  function follow(){
    annotate();
    if(!video.paused)frame=requestAnimationFrame(follow);
  }
  video.addEventListener('playing',()=>{cancelAnimationFrame(frame);follow()});
  video.addEventListener('pause',()=>{cancelAnimationFrame(frame);annotate()});
  seek.oninput=()=>{
    const t=Math.min(23.96,seek.valueAsNumber);
    if(!video.src){video.preload='auto';video.src=video.dataset.src;video.load()}
    video.currentTime=t;
    annotate()
  };
  // Replay links start just before a selected event.
  const start=new Map([['regrasp',3.35],['stop',14.75]]).get(new URLSearchParams(location.search).get('event'));
  if(start!==undefined){seek.value=start;seek.oninput()}
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let enabled=!motion.matches && !navigator.connection?.saveData;
  let inView=false;
  function display(playing){
    toggle.innerHTML=svg(playing?'pause':'play');
    toggle.title=(playing?'Pause':'Play')+' math correction';
    toggle.setAttribute('aria-label',toggle.title)
  }
  function sync(){
    if(!enabled || !inView || document.hidden || one('dialog[open]')){
      video.pause();
      return
    }
    video.muted=true;
    if(!video.src)video.src=video.dataset.src;
    video.play().catch(error=>{
      if(error.name!=='AbortError'){enabled=false;display(false)}
    })
  }
  toggle.hidden=false;
  toggle.onclick=()=>{enabled=!enabled;sync()};
  video.onplay=()=>display(true);
  video.onpause=()=>display(false);
  video.onerror=()=>{toggle.hidden=true};
  motion.addEventListener('change',e=>{enabled=!e.matches && !navigator.connection?.saveData;sync()});
  document.addEventListener('visibilitychange',sync);
  const dialogs=new MutationObserver(sync);
  all('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
  new IntersectionObserver(entries=>{inView=entries.at(-1).isIntersecting;sync()}).observe(video)
}
setupCover();
function setMenu(show){
  header.classList.toggle('open',show);
  menu.setAttribute('aria-expanded',String(show));
}
menu.onclick=()=>setMenu(!header.classList.contains('open'));
header.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{if(!header.contains(e.target))setMenu(false)});
const anchors=all('#links a').map(a=>[a,one(a.hash)]);
function trackSection(){
  header.classList.toggle('pinned',window.scrollY>30);
  const current = anchors.filter(([,el])=>el.getBoundingClientRect().top<=header.offsetHeight+45).at(-1)||anchors[0];
  anchors.forEach(([a])=>{if(a===current[0])a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
document.addEventListener('scroll',trackSection,{passive:true});
trackSection();
const playerSet=new Set();
const stopAll=()=>playerSet.forEach(p=>p.pause());
const timingMark = clip => clip.recovery?.trigger ?? clip.highlight?.start;
const startAt = clip => Math.max(0,(timingMark(clip) || 0)-(clip.robot?2.1:1.3));
let pendingCard=null, preview=null, insetPreview=null;
function clearPreview(){
  clearTimeout(pendingCard);
  for(const v of [preview,insetPreview]){
    if(!v)continue;
    v.onplaying=v.onloadedmetadata=v.ontimeupdate=null;
    v.pause();v.removeAttribute('src');v.load();v.remove()
  }
  preview=insetPreview=null
}
function peek(screen,clip,focus){
  if(reduced||navigator.connection?.saveData||viewer.open)return;
  clearPreview();
  pendingCard=setTimeout(()=>{
    const vid=document.createElement('video');
    preview=vid;
    vid.muted=true;vid.playsInline=true;vid.loop=true;vid.preload='metadata';
    vid.setAttribute('aria-hidden','true');
    vid.onloadedmetadata=()=>{
      if(vid!==preview)return;
      if(focus)vid.currentTime=startAt(clip);
      vid.playbackRate=focus ? .7 : 1;
      vid.play().catch(()=>{});
    };
    vid.onplaying=()=>vid.classList.add('live');
    const inset=one('.preview-inset',screen);
    if(inset && clip.inset){
      const mini=document.createElement('video');
      insetPreview=mini;
      mini.muted=true;mini.playsInline=true;mini.loop=true;mini.setAttribute('aria-hidden','true');
      const resync=()=>{
        if(vid!==preview || !mini.readyState || mini.seeking)return;
        if(Math.abs(mini.currentTime-vid.currentTime)>.1)mini.currentTime=vid.currentTime;
      };
      mini.onplaying=()=>{resync();mini.classList.add('live')};
      vid.ontimeupdate=resync;
      vid.onplaying=()=>{vid.classList.add('live');mini.playbackRate=vid.playbackRate;mini.play().catch(()=>{})};
      inset.append(mini);mini.src=clip.inset.src
    }
    screen.append(vid);vid.src=clip.src;
  },170)
}
function newCard(clip,focus=false){
  const b=document.createElement('button');
  b.className='card';b.type='button';
  const title=focus?clip.recovery.title:clip.title;
  const label=clip.benchmark || clip.robot;
  const details=clip.demo ? [clip.robot,clip.view==='Overhead'?'Overhead + wrist':clip.views?.wrist?'External + wrist':clip.view+' view'] : clip.benchmark ? [label,clip.category] : [label,clip.observations?'Keyframe replay':clip.views?'Multiple views':'External view'];
  const top=clip.benchmark?'Simulation':'Real world';
  const img='<img src="'+clip.poster+'" loading="lazy" alt="" width="640" height="360">';
  const mark=focus?'<span class="scene-tag">'+top+'</span>':'<span class="duration">'+time(clip.duration,true)+'</span>';
  const copy=focus ? '<span class="feature-title">'+esc(title)+'<small>'+esc(label)+' · '+time(clip.duration,true)+'</small></span>'
    :'<span class="card-copy"><span class="card-title">'+esc(title)+'</span><span class="meta">'+details.map(d=>'<span>'+esc(d)+'</span>').join('')+'</span></span>';
  b.innerHTML='<span class="screen">'+img+mark+'<span class="play-float">'+svg('play')+'</span></span>'+copy;
  if(clip.inset&&(clip.demo||clip.view==='Wrist'))one('.screen',b).insertAdjacentHTML('beforeend','<span class="preview-inset"><img loading="lazy" alt="" src="'+clip.inset.poster+'"></span>');
  if(clip.view==='Wrist')b.classList.add('wrist-card');
  b.dataset.clip=clip.id;
  if(clip.benchmark&&clip.recovery)one('.screen',b).insertAdjacentHTML('beforeend','<span class="scene-tag">Recovery</span>');
  b.setAttribute('aria-label','Play '+title+', '+(clip.collection||label));
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')peek(one('.screen',b),clip,focus)});
  b.addEventListener('pointerleave',clearPreview);
  b.onclick=()=>openClip(clip,focus);
  return b;
}
const rail=one('#highlights');
const clips=['board-05','gear-05','unlock-04',...$data.featured.filter(k=>lookup.get(k).robot&&!['board-05','gear-05','unlock-04'].includes(k))].map(id=>lookup.get(id));
rail.append(...clips.map(clip=>newCard(clip,true)));
function pageSize(){return innerWidth<=650?1:innerWidth<=930?2:3}
function updateRail(){
  const pages=Math.ceil(clips.length/pageSize());
  const fraction=rail.scrollLeft/Math.max(1,rail.scrollWidth-rail.clientWidth);
  const current=Math.max(0,Math.min(pages-1,Math.round(fraction*(pages-1))));
  const dots=one('#dots');
  if(dots.childElementCount!==pages)dots.innerHTML='<i></i>'.repeat(pages);
  all('i',dots).forEach((i,k)=>i.classList.toggle('on',current===k))
}
function moveRail(dir){
  const width = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  const last=rail.scrollWidth-rail.clientWidth;
  let next=rail.scrollLeft+dir*width*pageSize();
  if(dir>0 && last-rail.scrollLeft<6)next=0;
  if(dir<0 && rail.scrollLeft<6)next=last;
  rail.scrollTo({left:Math.round(Math.max(0,Math.min(next,last))),behavior:reduced?'instant':'smooth'})
}
one('#prior').onclick=()=>moveRail(-1);
one('#later').onclick=()=>moveRail(1);
rail.addEventListener('scroll',updateRail,{passive:true});
window.addEventListener('resize',updateRail);updateRail();
function gallery(sel,items,field,limit){
  const area=one(sel),row=one('.filters',area),grid=one('.grid',area),more=one('.show-more',area);
  const demos=sel==='#demos';
  const initial=new URLSearchParams(location.search).get('demos');
  let filter=demos&&initial!=='all'?'Highlights':'All',expanded=false;
  const groups=demos?['Highlights','All']:['All',...new Set(items.map(c=>c[field]))];
  for(const group of groups){
    const btn=document.createElement('button');
    btn.textContent=group;
    btn.onclick=()=>{
      filter=group;expanded=false;render();
      if(demos&&location.protocol!=='file:'){
        const url=new URL(location.href);
        url.searchParams.set('demos',group.toLowerCase());url.hash='demos';
        history.replaceState(null,'',url)
      }
    };
    row.append(btn);
  }
  function render(){
    clearPreview();
    all('button',row).forEach(btn=>btn.setAttribute('aria-pressed',String(btn.textContent===filter)));
    const chosen=items.filter(c=>filter==='All'||filter===c[field]||(filter==='Highlights'&&c.highlightDemo));
    const shown=demos?items.length:limit;
    grid.replaceChildren(...chosen.slice(0,expanded?undefined:shown).map(c=>newCard(c)));
    more.replaceChildren();
    if(chosen.length>shown){
      const b=document.createElement('button');b.className='more';
      b.innerHTML=expanded?'Show fewer videos':svg('plus')+'Show all '+chosen.length+' videos';
      b.setAttribute('aria-expanded',String(expanded));
      b.onclick=()=>{
        const before=grid.children.length;
        expanded=!expanded;render();
        if(!expanded){area.scrollIntoView();one('button',row).focus({preventScroll:true})}
        else grid.children[before]?.focus({preventScroll:true})
      };
      more.append(b)
    }
  }
  render()
}
gallery('#real',$data.real,'category',3);
gallery('#demos',$data.demos,'collection',6);

// A single playback clock keeps comparisons aligned. A shorter run holds its last frame.
function player(host,parts,opts={}){
  const root=document.createElement('div');root.className='player';
  if(parts[0].observations)root.classList.add('keyframes');
  const multi=!!opts.multi;
  const paired=!multi && parts.length>=2;
  const trio=paired && parts.length===3;
  if(trio)root.classList.add('trio');
  if(multi)root.classList.add('multiview');
  const total=Math.max(...parts.map(p=>p.duration));
  const big='<button class="big-play" aria-label="Play">'+svg('play')+'</button>';
  const tool=(id,icon,label)=>'<button class="tool '+id+'" aria-label="'+label+'" title="'+label+'">'+svg(icon)+'</button>';
  const panel=(card,i)=>{
    let named='';
    if(multi && i>0)named='<span class="finger-tag">'+(i===1?'Left fingertip':'Right fingertip')+'</span>';
    if(paired){
      const seed=card.seed!=null?'<small>Seed '+esc(card.seed)+'</small>':'';
      const stats=card.steps!=null?'<span class="stats">'+card.steps+' steps'+(card.decisions!=null?' · '+card.decisions+' decisions':'')+'</span>':'';
      named='<span class="label '+(i?'':'ours')+'">'+esc(card.name)+seed+'</span><span class="outcome '+esc(card.outcome)+'">'+svg(card.outcome==='Success'?'check':'close')+esc(card.outcome)+'</span>'+stats;
    }
    const wrist=card.view==='Wrist';
    const label=(card.name||card.title||'Video')+(wrist?' · Wrist camera':'');
    return '<div class="video-panel'+(wrist?' wrist-first':'')+'"><video playsinline preload="'+(paired?'none':'metadata')+'" '+(card.poster?'poster="'+card.poster+'" ':'')+'aria-label="'+esc(label)+'" src="'+card.src+'"></video>'+named+'</div>'
  };
  root.innerHTML='<div class="player-image">'+parts.map(panel).join('')+big+'</div>'+
    '<div class="player-tools">'+tool('toggle','play','Play')+tool('restart','replay','Replay from start')+
    '<time>0:00</time><div class="seek"><input type="range" min="0" max="'+total+'" step="0.01" value="0" aria-label="Seek video">'+
    (opts.mark!=null?'<i style="left:'+(opts.mark/total*100)+'%"></i>':'')+'</div><span class="length">'+time(total,true)+'</span>'+
    (opts.audio?tool('sound','sound','Mute'):'')+
    '<label class="rate"><select aria-label="Playback speed">'+[.25,.5,.75,1,1.5,2].map(v=>'<option value="'+v+'" '+(v===1?'selected':'')+'>'+v+'×</option>').join('')+'</select>'+svg('down')+'</label>'+
    tool('expand','expand','Full screen')+'</div>';
  host.replaceChildren(root);
  const vids=all('video',root),master=vids[parts.findIndex(p=>p.duration===total)],playBtn=one('.toggle',root),bigPlay=one('.big-play',root),seekBar=one('input',root),rateControl=one('select',root);
  let playing=false, ended=false, generation=0, raf=0, destroyed=false, target=opts.start||0, speed=opts.speed||1;
  // Each camera inset follows the edits and final-frame hold of its main video.
  const insets=[];
  parts.forEach(({inset},i)=>{
    if(!inset)return;
    const box=document.createElement('div'),v=document.createElement('video');
    box.className='camera-inset';
    v.muted=true;v.playsInline=true;v.preload='none';v.poster=inset.poster;
    v.setAttribute('aria-label',inset.view==='External'?'External camera':inset.stills?'Wrist camera, approximate keyframes':'Wrist camera');
    v.onerror=()=>{box.hidden=true};
    v.src=inset.src;
    box.append(v);
    if(inset.stills)box.insertAdjacentHTML('beforeend','<span>Stills</span>');
    vids[i].parentElement.append(box);
    insets.push(v)
  });
  const tracks=vids.concat(insets);
  // Skill times refer to the edited recording, including its cuts between motions.
  const skills=opts.skills;
  const stamps=[];
  let badge, lastActive=-1;
  if(skills){
    const tray=document.createElement('div');
    tray.className='skill-tray';
    tray.innerHTML='<strong>TouchICL skills'+(skills.some(s=>s.approximate)?' · Approximate times':'')+'</strong>';
    if(!skills.length)tray.insertAdjacentHTML('beforeend','<span>No recovery skill selected</span>');
    for(const [i,skill] of skills.entries()){
      const b=document.createElement('button');
      b.innerHTML='<time>'+(skill.approximate?'≈ ':'')+precise(skill.start)+'</time>'+esc(skill.name);
      b.setAttribute('aria-label','Replay '+skill.name+' at '+precise(skill.start));
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>{seek(Math.max(0,skill.start-.26));rate(.5);play()};
      const mark=document.createElement('i');
      mark.className='skill-mark';mark.style.left=100*skill.start/total+'%';
      one('.seek',root).append(mark);
      stamps.push(b);tray.append(b)
    }
    badge=document.createElement('span');badge.className='skill-badge';badge.hidden=true;
    one('.video-panel',root).append(badge);root.append(tray)
  }
  const statuses=parts.map((c,i)=>{
    const states=c.states||(i===0?opts.states:null);
    if(!states?.length)return null;
    const el=document.createElement('div');el.className='robot-state';
    vids[i].parentElement.append(el);
    let current=null;
    return t=>{
      const next=states.findLast(item=>item.at<=t)||states[0];
      if(current===next)return;
      current=next;el.dataset.kind=next.kind;
      el.innerHTML='<small>'+esc(next.header)+'</small><strong>'+esc(next.text)+'</strong>'
    }
  });
  rateControl.value=String(speed);
  tracks.forEach((v,i)=>{
    v.muted=!opts.audio;
    v.playbackRate=speed;
    v.onclick=()=>toggle();
    v.onloadedmetadata=()=>{if(!destroyed){v.currentTime=Math.min(target,Math.max(0,v.duration-.025));v.playbackRate=speed}};
    if(i>=vids.length)return;
    v.onerror=()=>{
      if(destroyed||v.error?.code===1)return;
      pause();
      if(!one('.player-error',root))root.insertAdjacentHTML('beforeend','<div class="player-error">Playback unavailable. <a href="'+parts[i].src+'" download>Download the recording</a></div>')
    }
  });
  function update(){
    if(destroyed)return;
    const t=ended?total:master.readyState?master.currentTime:target;
    one('time',root).textContent=time(t);
    seekBar.value=String(t);
    seekBar.style.setProperty('--progress',Math.min(t/total*100,100)+'%');
    seekBar.setAttribute('aria-valuetext',time(t)+' of '+time(total,true));
    if(stamps.length){
      const active=skills.findIndex(s=>t>=s.start && t<s.end);
      if(lastActive!==active){
        lastActive=active;
        badge.hidden=active<0;
        badge.textContent=active<0?'':skills[active].name;
        stamps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)))
      }
    }
    if(paired)vids.forEach((v,i)=>{
      const held=t>=parts[i].duration-.055 && parts[i].duration<total-.06;
      if(v.parentElement.classList.contains('held')!==held)v.parentElement.classList.toggle('held',held)
    });
    statuses.forEach(render=>render?.(t));
    opts.onTime?.(t)
  }
  function tick(){
    if(!playing || destroyed)return;
    for(const other of tracks){
      if(other===master)continue;
      if(master.readyState>=2 && other.readyState>=2 && !other.seeking){
        if(master.currentTime<other.duration-.06){
          if(Math.abs(other.currentTime-master.currentTime)>(insets.length ? .065 : .15))other.currentTime=master.currentTime;
          if(other.paused)other.play().catch(()=>{})
        } else if(!other.paused){other.pause();other.currentTime=Math.max(0,other.duration-.025)}
      }
    }
    update();raf=requestAnimationFrame(tick);
  }
  const changeState=v=>{
    playing=v;playBtn.innerHTML=svg(playing?'pause':ended?'replay':'play');
    playBtn.setAttribute('aria-label',playing?'Pause':ended?'Replay':'Play');playBtn.title=playBtn.getAttribute('aria-label');
    bigPlay.hidden=playing;bigPlay.innerHTML=svg(ended?'replay':'play');
    bigPlay.setAttribute('aria-label',ended?'Replay':'Play')
  };
  function pause(){
    generation++;cancelAnimationFrame(raf);tracks.forEach(v=>v.pause());changeState(false);
    if(master.readyState && !master.seeking)insets.forEach(v=>{
      if(v.readyState)v.currentTime=Math.min(master.currentTime,Math.max(0,v.duration-.025))
    });
    update()
  }
  function play(){
    if(destroyed)return;
    playerSet.forEach(p=>{if(p!==api&&p.playing)p.pause()});
    if(ended||master.currentTime>=total-.04)seek(0);
    const version=++generation;changeState(true);cancelAnimationFrame(raf);
    const jobs=tracks.map((v,i)=>{
      if(v.duration && (master.readyState?master.currentTime:target)>=v.duration-.025 && v!==master)return Promise.resolve();
      return i<vids.length?v.play():v.play().catch(()=>{})
    });
    Promise.all(jobs).catch(err=>{if(version===generation && !destroyed && err.name!=='AbortError')pause()});
    tick()
  }
  function seek(t){
    target=Math.max(0,Math.min(t,total));ended=false;
    tracks.forEach(v=>{if(v.readyState)v.currentTime=Math.min(target,Math.max(0,v.duration-.025));else if(v.preload==='none'){v.preload='auto';v.load()}});
    if(!playing)changeState(false);
    update()
  }
  function toggle(){if(playing)pause();else play()}
  function rate(v){
    speed=v;
    tracks.forEach(video=>video.playbackRate=v);
    rateControl.value=String(v);
  }
  function expand(){
    if(document.fullscreenElement){document.exitFullscreen();return}
    if(root.classList.contains('expanded')){root.classList.remove('expanded');return}
    const fallback=()=>{if(!paired&&!multi&&!insets.length&&master.webkitEnterFullscreen)master.webkitEnterFullscreen();else root.classList.add('expanded')};
    if(root.requestFullscreen)root.requestFullscreen().catch(fallback);else fallback()
  }
  function destroy(){
    destroyed=true;generation++;cancelAnimationFrame(raf);
    tracks.forEach(v=>{v.onerror=null;v.onloadedmetadata=null;v.onended=null;v.pause();v.removeAttribute('src');v.load()});
    root.remove();playerSet.delete(api);
  }
  master.onended=()=>{ended=true;pause()};
  master.onseeked=update;
  playBtn.onclick=toggle;bigPlay.onclick=toggle;
  one('.restart',root).onclick=()=>{seek(0);play()};
  one('.expand',root).onclick=expand;
  seekBar.addEventListener('input',()=>seek(+seekBar.value));
  rateControl.onchange=()=>rate(+rateControl.value);
  if(opts.audio){
    const sound=one('.sound',root);
    sound.onclick=()=>{master.muted=!master.muted;sound.innerHTML=svg(master.muted?'mute':'sound');sound.title=master.muted?'Unmute':'Mute';sound.setAttribute('aria-label',sound.title)}
  }
  const api={root,play,pause,seek,rate,destroy,toggle,expand,get clock(){return master.readyState?master.currentTime:target},get playing(){return playing},get speed(){return speed}};
  playerSet.add(api);update();if(opts.autoplay)play();
  return api
}
let activePlayer, trialPlayer;
function showViewer(name,meta,film=false){
  clearPreview();stopAll();activePlayer?.destroy();
  viewer.classList.toggle('film',film);
  one('#viewTitle').textContent=name;one('#viewMeta').textContent=meta;
  one('#viewDetail').replaceChildren();viewer.showModal();viewer.scrollTop=0
}
one('#intro').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  showViewer('TouchICL','Project introduction',true);
  activePlayer=player(one('#stage'),[{name:'TouchICL introduction',duration:120,src:'media/intro/touchicl.mp4?v=pip1',poster:'media/intro/film.jpg?v=pip1'}],{audio:true,autoplay:true})
};
const tianjiViews={front:'Scene',leftWrist:'Left wrist',rightWrist:'Right wrist',pads:'Fingertips'};
function openClip(clip,focus){
  const rec=clip.recovery;
  const meta=clip.observations ? clip.robot+' · Keyframe replay · '+clip.observations+' observations'
    :clip.demo ? ('Human demonstration · '+clip.collection+' · '+clip.speed+'×') : clip.benchmark?clip.benchmark+((clip.seed||rec?.seed)?' · Seed '+(clip.seed||rec.seed):'') : 'RealMan · 8× · Waits removed';
  showViewer(clip.title,meta);
  const detail=one('#viewDetail'), buttons=[], moments=[];
  const multiView=clip.views?.left && clip.views?.right ? {multi:true}:null;
  const wristFirst=clip.view==='Wrist';
  const firstView=(focus && !wristFirst && multiView)||clip;
  if(clip.views){
    const row=document.createElement('div');row.className='cam-switch';row.setAttribute('aria-label','Camera view');
    const names=clip.observations?tianjiViews:{both:'Both views',multi:'Multi-view',front:clip.benchmark?'Scene':clip.view==='Overhead'?'Overhead':'External',wrist:clip.arm?clip.arm+' wrist':'Wrist',left:'Left fingertip',right:'Right fingertip',touch:'Both fingertips'};
    const primary=wristFirst?'wrist':'front';
    const paired=clip.inset && (clip.demo||wristFirst);
    const cameras={...(paired?{both:clip}:{}),...(multiView?{multi:multiView}:{}),
      [primary]:paired?{...clip,inset:null}:clip,...clip.views};
    Object.entries(cameras).forEach(([key,view])=>{
      const button=document.createElement('button');button.textContent=names[key];
      button.setAttribute('aria-pressed',String(firstView===view));buttons.push(button);
      button.onclick=()=>{
        if(button.getAttribute('aria-pressed')==='true')return;
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
        const {clock,playing,speed}=activePlayer;
        activePlayer.destroy();
        loadView(view,clock,playing,speed)
      };
      row.append(button);
    });
    detail.append(row)
  }
  if(rec){
    const list=document.createElement('div');list.className='moments';
    const entries=[
      [rec.type,rec.issue,rec.trigger,Math.max(0,rec.trigger-.75)],
      ['Recovery',rec.action,rec.recoveryStart,Math.max(0,rec.recoveryStart-.16)],
      ['Outcome',rec.outcome,Math.max(rec.recoveryEnd,clip.duration-2.2),Math.min(clip.duration-.6,Math.max(rec.recoveryEnd,clip.duration-3))],
    ];
    entries.forEach(([name,copy,marker,start],i)=>{
      const b=document.createElement('button');
      b.innerHTML='<strong><time>'+precise(marker)+'</time>'+esc(name)+'</strong>'+esc(copy);
      b.onclick=()=>{activePlayer.rate(i===2?1:.5);activePlayer.seek(start);activePlayer.play()};
      list.append(b);moments.push(b)
    });
    detail.append(list)
  }else{
    const desc=document.createElement('p');desc.textContent=clip.description;detail.append(desc);
    if(clip.highlight){
      const b=document.createElement('button');b.className='jump';
      b.textContent=time(clip.highlight.start,true)+' · '+clip.highlight.label;
      b.onclick=()=>{activePlayer.seek(clip.highlight.start-.35);activePlayer.rate(.5);activePlayer.play()};
      detail.append(b)
    }
  }
  function loadView(view,start,autoplay,speed){
    const tracks=view.multi?[clip,clip.views.left,clip.views.right]:[view];
    activePlayer=player(one('#stage'),tracks.map(t=>({...t,title:clip.title,duration:clip.duration,observations:clip.observations})),{multi:view.multi,
      start,autoplay,speed,states:clip.states,skills:clip.skills,mark:timingMark(clip),onTime:t=>{
        if(!rec)return;
        const active=t<rec.recoveryStart?0:t<Math.max(rec.recoveryEnd,clip.duration-2.2)?1:2;
        moments.forEach((el,i)=>el.classList.toggle('on',i===active))
      }
    })
  }
  loadView(firstView,focus?startAt(clip):0,true,focus ? .5 : 1)
}
viewer.onclose=()=>{activePlayer?.destroy();activePlayer=null};
const copyBib=one('#copyBib');
const bibEntry=one('#bibEntry');
const bibStatus=one('#bibStatus');
let copyTimer;
copyBib.hidden=false;
copyBib.onclick=async()=>{
  clearTimeout(copyTimer);
  let copied=false;
  try{
    await navigator.clipboard.writeText(bibEntry.textContent);
    copied=true;
  }catch{
    // Browsers without Clipboard API access can still copy a selection.
    const selection=window.getSelection();
    selection.selectAllChildren(bibEntry);
    try{copied=document.execCommand('copy')}catch{}
    if(copied)selection.removeAllRanges();
  }
  copyBib.classList.toggle('copied',copied);
  one('span',copyBib).textContent=copied?'Copied!':'Copy BibTeX';
  bibStatus.textContent=copied?'BibTeX copied.':'Citation selected. Use your device’s Copy command.';
  bibStatus.classList.toggle('sr-only',copied);
  copyTimer=setTimeout(()=>{
    copyBib.classList.remove('copied');
    one('span',copyBib).textContent='Copy BibTeX';
    bibStatus.textContent='';
    bibStatus.classList.add('sr-only');
  },copied?2400:8000);
};
one('#figureViewer').addEventListener('beforetoggle',e=>{
  if(e.newState==='open'){clearPreview();stopAll()}
});
all('dialog').forEach(dialog=>{
  one('.dismiss',dialog).onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const box=dialog.getBoundingClientRect();
    if(e.target===dialog&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))dialog.close()
  });
  dialog.addEventListener('cancel',e=>{if(one('.expanded',dialog)){e.preventDefault();one('.expanded',dialog).classList.remove('expanded')}})
});
const params=new URLSearchParams(location.search);
function remember(key,value,section){
  if(location.protocol==='file:')return;
  const url=new URL(location.href);
  url.searchParams.set(key,value);
  url.hash=section;
  history.replaceState(null,'',url)
}
function watchPanel(id,get){
  const watch=new IntersectionObserver(entries=>{if(!entries.at(-1).isIntersecting)get()?.pause()});
  watch.observe(one(id))
}
const titles={board:'Board wiping',gear:'Gear assembly',unlock:'Key extraction',plate:'Plate wiping',cups:'Cup stacking'};
const trials=$data.compare.filter(g=>g.benchmark==='RealMan'||g.benchmark==='Tianji');
one('#trialCount').textContent=trials.length+' comparisons';
const methodName=k=>k==='ours'?'TouchICL':'TacTalent';
const trialList=one('#trialList');
let trialSet,currentTry;
function trialContext(g){
  if(g.task==='gear')return 'Six selected TouchICL successes from eight trials, paired with all six standard TacTalent runs.';
  if(g.task==='unlock')return 'All five trials per method. An operator ended the TacTalent runs.';
  const score=side=>trialSet.filter(t=>t[side].outcome==='Success').length+'/'+trialSet.length;
  return titles[g.task]+' · TouchICL '+score('ours')+' · TacTalent '+score('theirs')+'.'+
    (g.task==='plate'?' Both methods used the same force cutoff for this task.':'');
}
function showInspection(g){
  const panel=one('#plateInspection'),grid=one('.plate-stills',panel);
  panel.hidden=!g.ours.inspection;
  grid.replaceChildren();
  if(panel.hidden){panel.open=false;return}
  for(const side of ['ours','theirs']){
    const {inspection,executedSteps}=g[side],name=methodName(side);
    const group=document.createElement('div');
    group.innerHTML='<strong>'+name+'<small>'+executedSteps+' steps</small></strong>';
    for(const key of ['before','after']){
      const shot=inspection[key],link=document.createElement('a');
      const label=key==='before'?'Before':'After';
      link.href=shot.src;link.target='_blank';link.rel='noopener';
      link.setAttribute('aria-label','Open full wrist frame for '+name+' '+key+' wiping, try '+g.try);
      const crop=document.createElement('span'),img=document.createElement('img');
      img.alt=name+' plate '+key+' wiping';img.loading='lazy';img.src=shot.src;
      img.style.transform='translate(-'+shot.x+'%, -'+shot.y+'%)';
      crop.append(img);link.append(crop,label);group.append(link)
    }
    grid.append(group)
  }
}
// Keep both independent executions on the same observation index when switching cameras.
function showTrialViews(g,playNow){
  const controls=one('#trialViews');
  const row=one('.cam-switch',controls);
  // The title describes the recording, independent of the player's speed control.
  one('#trialSpeed').hidden=!!g.keyframes;
  row.replaceChildren();
  controls.hidden=!g.keyframes;
  function show(key,start,autoplay,speed){
    trialPlayer?.destroy();
    const parts=['ours','theirs'].map(side=>{
      const clip=g[side],view=key==='front'?clip:clip.views[key];
      return {...clip,src:view.src,poster:view.poster,name:side==='ours'?'TouchICL':g.baseline};
    });
    trialPlayer=player(one('#liveTrials'),parts,{autoplay,start,speed,skills:g.ours.skills});
    for(const b of row.children)b.setAttribute('aria-pressed',String(key===b.dataset.view));
    if(g.keyframes&&start>0&&!autoplay)trialPlayer.seek(start);
  }
  if(g.keyframes)for(const [key,label] of Object.entries(tianjiViews)){
    const b=document.createElement('button');
    b.type='button';b.dataset.view=key;b.textContent=label;
    b.onclick=()=>{
      if(b.getAttribute('aria-pressed')!=='true')show(key,trialPlayer.clock,trialPlayer.playing,trialPlayer.speed);
    };
    row.append(b);
  }
  show('front',0,playNow,1);
}
function showTrial(g,playNow){
  currentTry=g;
  one('#trialPlatform').textContent=g.benchmark+(g.keyframes?' · Dual arm':' · Physical trials');
  showTrialViews(g,playNow);
  one('#trialName').textContent=trialSet.length===1?g.title:'Try '+g.try+' · '+g.title;
  one('#trialStory').textContent=g.description;
  showInspection(g);
  const detail=one('#contactDetail');
  detail.hidden=!g.detail;
  detail.onclick=g.detail?()=>{
    showViewer(g.detail.title,'TacTalent · Try 5 · Wrist camera');
    one('#stage').classList.add('inspection');
    viewer.addEventListener('close',()=>one('#stage').classList.remove('inspection'),{once:true});
    one('#viewDetail').innerHTML='<p>The operator reported a scratch. The right panel magnifies the boxed region beside the finger. The gripper stopped when its opening exceeded the permitted range.</p>';
    activePlayer=player(one('#stage'),[g.detail],{autoplay:true,start:2.2})
  }:null;
  one('#trialContext').textContent=g.keyframes
    ? 'One scored run per method on Tianji using the same demonstration. TouchICL executed '+g.ours.executedSteps+' steps and TacTalent executed '+g.theirs.executedSteps+'. These runs are separate from the RealMan results.'
    : 'RealMan · Independent trials with planning pauses removed. '+trialContext(g)+(g.approximate?' Skill times are approximate.':'');
  all('button',trialList).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===g.id)));
  if(playNow)remember('trial',g.task+'-'+g.try,'trials')
}
function setTask(task,playNow,chosen){
  trialSet=trials.filter(g=>g.task===task).sort((a,b)=>a.try-b.try);
  trialList.hidden=trialSet.length===1;
  one('#trials .trial-notes .row-controls').hidden=trialList.hidden;
  all('#trialTasks button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.task===task)));
  trialList.style.setProperty('--trials',trialSet.length);
  trialList.replaceChildren(...trialSet.map(g=>{
    const b=document.createElement('button');
    b.dataset.id=g.id;
    b.innerHTML='<span>Try '+g.try+'</span><span class="trial-results">'+[g.ours,g.theirs].map(c=>'<i class="'+c.outcome+'">'+svg(c.outcome==='Success'?'check':'close')+'</i>').join('')+'</span>';
    b.setAttribute('aria-label','Try '+g.try+', TouchICL '+g.ours.outcome+', '+g.baseline+' '+g.theirs.outcome);
    b.onclick=()=>showTrial(g,true);
    return b
  }));
  showTrial(chosen||trialSet[0],playNow)
}
for(const [task,title] of Object.entries(titles)){
  const b=document.createElement('button');b.textContent=title;
  b.dataset.task=task;b.onclick=()=>setTask(task,true,task==='board'?trials.find(g=>g.detail):null);
  one('#trialTasks').append(b)
}
function changeTry(by){showTrial(trialSet[(trialSet.indexOf(currentTry)+by+trialSet.length)%trialSet.length],true)}
one('#prevTrial').onclick=()=>changeTry(-1);
one('#nextTrial').onclick=()=>changeTry(1);
const initialTrial=trials.find(g=>g.task+'-'+g.try===params.get('trial'))||trials.find(g=>g.task==='board'&&g.try===5);
setTask(initialTrial.task,false,initialTrial);
watchPanel('#liveTrials',()=>trialPlayer);

// Each task counts once in the paper, regardless of how many videos are shown.
function mountTacMindScores(watchTask){
  const report=window.TOUCHICL_RESULTS;
  const benchmark=report.benchmarks.find(b=>b.name==='TacMind');
  const tasks=report.tacmindTasks;
  const groups=[['dynamic','Dynamic'],['precision','Precision'],['recog','Recognition']];
  const percent=value=>value.toFixed(2)+'%';
  const rates=groups.map(([key,label],i)=>[label,benchmark.scores[i][1],tasks.filter(t=>t.group===key).length]);
  rates.unshift(['TouchICL mean',benchmark.mean[0],tasks.length]);
  one('#tmRates').innerHTML=rates.map(([label,value,count])=>
    '<div><div class="tm-metric"><span>'+label+' <small>('+count+')</small></span><strong>'+percent(value)+'</strong></div>'+
      '<div class="tm-track"><i style="width:'+value+'%"></i></div></div>').join('');
  for(const [key,label] of groups){
    const list=document.createElement('div');
    const heading=document.createElement('h3');
    heading.textContent=label;
    list.append(heading);
    for(const task of tasks.filter(t=>t.group===key)){
      const button=document.createElement('button');
      const value=task.successes*100/task.trials;
      button.type='button';
      button.dataset.task=task.id;
      button.setAttribute('aria-label','Play '+task.name+' comparison. TouchICL succeeded in '+task.successes+' of '+task.trials+' trials.');
      button.innerHTML='<span>'+esc(task.name)+'</span><small>'+task.successes+'/'+task.trials+'</small>'+
        '<b>'+Number(value.toFixed(2))+'%</b>'+svg('play')+
        '<span class="tm-track"><i style="width:'+value+'%"></i></span>';
      button.onclick=()=>watchTask(task.id);
      list.append(button);
    }
    one('#tmTaskRows').append(list);
  }
}

function mountDataset(name){
 const area=one('#'+name.toLowerCase());
 const get=selector=>one(selector,area);
 const pair=get('.pair'), pairing=get('.pairing');
 const simulations=[...$data.trios,...$data.compare].filter(g=>g.benchmark===name);

 const named=simulations.find(g=>g.id===params.get('pair'));
 const recordings=$data.sim.filter(c=>c.benchmark===name);
 recordings.sort((a,b)=>Number(!!b.recovery)-Number(!!a.recovery));
 gallery('#'+area.id+'-gallery',recordings,'category',6);
 let pairPlayer;
const find=get('.findPair'),pairGallery=get('.pairGallery');
const perPage=8;
let subset=[],page=0;
function choices(sel,options){
  sel.replaceChildren(...options.map(([value,name])=>new Option(name,value)))
}
const filters=[
  ['three','Three methods',g=>!!g.tracks],
  ['split','Different outcomes',g=>g.tracks && new Set(g.tracks.map(c=>c.outcome)).size>1],
  ['success','All succeed',g=>g.tracks?.every(c=>c.outcome==='Success')],
  ['two','Two methods',g=>!g.tracks],
  ['same','Two · Same seed',g=>!g.tracks&&g.pairing==='same'],
  ['different','Two · Different seeds',g=>!g.tracks&&g.pairing==='different'],
  ['all','All comparisons',()=>true]
];
if(name==='TacMind'){
  // All two-method TacMind comparisons now have matched seeds.
  filters.find(([id])=>id==='two')[1]='Two · Same seed';
  mountTacMindScores(task=>{
    const first=simulations.find(g=>g.tracks && g.task===task);
    if(!first)return;
    pairing.value='three';
    selectPairs(true,first.id);
    get('#tmTasks').open=false;
    get('.dual').scrollIntoView({behavior:'instant',block:'start'});
    get('.dual .toggle').focus({preventScroll:true});
  });
}
const available=filters.filter(([id])=>name!=='TacMind'||!['same','different'].includes(id));
choices(pairing,available.map(([key,title,test])=>[key,title+' ('+simulations.filter(test).length+')']));
if(named&&!named.tracks)pairing.value='two';
const groupLabel=g=>g.tracks?'Three methods':g.baseline;
const names=g=>g.tracks||[g.ours,g.theirs];
const seedText=g=>g.pairing==='same'?'Same seed':'Different seeds';
const identifiers=g=>g.tracks?String(g.seed):g.ours.seed+(g.pairing==='same'?'':' / '+g.theirs.seed);
function browse(){
  const words=find.value.trim().toLowerCase().split(/\s+/);
  const matches=subset.filter(g=>{
    const txt=[g.title,g.benchmark,g.task,g.baseline,identifiers(g),seedText(g),groupLabel(g),'TouchICL',...names(g).map(c=>c.outcome)].join(' ').toLowerCase();
    return words.every(k=>txt.includes(k))
  });
  page=Math.max(0,Math.min(page,Math.ceil(matches.length/perPage)-1));
  const start=page*perPage;
  const batch=matches.slice(start,start+perPage);
  pairGallery.replaceChildren(...batch.map(g=>{
    const b=document.createElement('button');
    b.setAttribute('aria-pressed',String(g.id===pair.value));
    b.setAttribute('aria-label',g.title+', '+g.benchmark+', '+g.baseline+', '+seedText(g)+' '+identifiers(g));
    const thumbs=names(g).map(c=>'<img loading="lazy" alt="" src="'+c.poster+'">').join('');
    b.innerHTML='<span class="twin'+(g.tracks?' triple':'')+'">'+thumbs+'</span><strong>'+esc(g.title)+'</strong><small>'+esc(groupLabel(g))+' · '+(g.pairing==='same'?'Seed ':'Seeds ')+identifiers(g)+'</small>';
    b.onclick=()=>{
      pair.value=g.id;
      get('.dual').scrollIntoView({behavior:'instant',block:'start'});
      updatePair(true);get('.dual .toggle').focus({preventScroll:true})
    };
    return b
  }));
  get('.browseCount').textContent=matches.length?(start+1)+'–'+(start+batch.length)+' of '+matches.length:'No matches in this selection';
  get('.prevPage').disabled=start===0;
  get('.nextPage').disabled=start+perPage>=matches.length
}
function selectPairs(playNow,chosen=playNow?null:params.get('pair')){
  subset=simulations.filter(filters.find(([key])=>key===pairing.value)[2]);
  choices(pair,subset.map(g=>[g.id,g.title+' · '+identifiers(g)+(pairing.value==='all'?' · '+groupLabel(g):'')]));
  if(chosen && subset.some(g=>g.id===chosen))pair.value=chosen;
  find.value='';
  updatePair(playNow)
}
function updatePair(playNow){
  const g=subset[pair.selectedIndex];
  pairPlayer?.destroy();
  pairPlayer=player(get('.dual'),g.tracks||[{...g.ours,name:'TouchICL'},{...g.theirs,name:g.baseline}],{autoplay:playNow});
  get('.pairName').textContent=g.title+(g.tracks?' · Seed '+g.seed:'');
  const task=area.id==='tacmind' && window.TOUCHICL_RESULTS.tacmindTasks.find(t=>t.id===g.task);
  if(task){
    const rate=Number((100*task.successes/task.trials).toFixed(2));
    get('.pairStory').textContent='TouchICL succeeded in '+task.successes+' of '+task.trials+' trials on this task ('+rate+'%).';
  }else get('.pairStory').textContent=g.description||'';
  get('.pairStory').hidden=!!g.tracks&&!task;
  get('.pairContext').textContent=g.tracks?'Same task and seed. Each replay spans the full trial in 8 seconds. Playback speed varies by method.':g.benchmark+' · '+seedText(g)+(g.pairing==='same'?'':' · Starting conditions may vary')+' · Matched playback per control step';
  if(task && !g.tracks)get('.pairContext').textContent=g.description+' Playback follows the same control-step clock.';
  if(g.id==='gears'){
    const source=document.createElement('a');
    source.href='https://tactalent.github.io/media/61970c3dffff17378be2f30e.mp4';
    source.target='_blank';source.rel='noopener';
    source.textContent='TacTalent case study (separate run)';
    get('.pairContext').append(' · ',source);
  }
  get('.pairCount').textContent=(pair.selectedIndex+1)+' / '+subset.length;
  if(task)all('#tmTaskRows button',area).forEach(b=>{
    if(b.dataset.task===g.task)b.setAttribute('aria-current','true');
    else b.removeAttribute('aria-current');
  });
  const replay=get('.pairRecovery');
  replay.hidden=!g.recoveryClip;
  replay.onclick=g.recoveryClip?()=>openClip(lookup.get(g.recoveryClip),true):null;
  if(playNow)remember('pair',g.id,area.id);
  if(!find.value)page=Math.floor(pair.selectedIndex/perPage);
  browse()
}
function changePair(by){pair.selectedIndex=(pair.selectedIndex+by+pair.length)%pair.length;find.value='';updatePair(true)}
get('.prevPair').onclick=()=>changePair(-1);
get('.nextPair').onclick=()=>changePair(1);
function pageBy(n){
  page+=n;browse();
  if(get('.browse-tools').getBoundingClientRect().top<header.offsetHeight)get('.browse-tools').scrollIntoView({behavior:'instant'})
}
get('.prevPage').onclick=()=>pageBy(-1);
get('.nextPage').onclick=()=>pageBy(1);
find.oninput=()=>{page=0;browse()};
pair.onchange=()=>{find.value='';updatePair(true)};
pairing.onchange=()=>selectPairs(true);
selectPairs(false);
watchPanel('#'+area.id+' .dual',()=>pairPlayer);
}
['OpenViTac','UniVTAC','TacMind'].forEach(mountDataset);
if(['#comparisons','#simulation'].includes(location.hash)){
  const c=[...$data.trios,...$data.compare].find(g=>g.id===params.get('pair'));
  const section=c?.benchmark?.toLowerCase()||'openvitac';
  if(one('#'+section))one('#'+section).scrollIntoView({behavior:'instant'})
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearPreview();stopAll()}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && one('.expanded')&&!viewer.open){one('.expanded').classList.remove('expanded');return}
  if(!viewer.open&&!document.fullscreenElement)return;
  if(e.target.matches('input,select,button,summary')||e.metaKey||e.ctrlKey||e.altKey)return;
  const target=viewer.open?activePlayer:Array.from(playerSet).find(p=>p.root.matches(':fullscreen,.expanded'));
  if(!target)return;
  if(e.code==='Space'&&!e.repeat){e.preventDefault();target.toggle()}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();target.seek(target.clock+(e.key==='ArrowLeft'?-2:2))}
});
})();
