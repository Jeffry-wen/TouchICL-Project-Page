(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const results = window.TOUCHICL_RESULTS;
  const methods = ['TouchICL', 'TacTalent', 'GPT-GEAR'];
  const colors = ['ours', 'tac', 'gpt'];
  const number = (v, digits=2) => v.toLocaleString('en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits
  });

  function choice(group, key, display, initialValue) {
    const buttons = all(group + ' button');
    function select(button) {
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b===button)));
      display(button.dataset[key],button.textContent);
    }
    buttons.forEach(b => b.addEventListener('click',()=>select(b)));
    const byValue=value=>buttons.find(b=>b.dataset[key]===value);
    select(byValue(initialValue)||buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0]);
    return value=>select(byValue(value));
  }

  const cases = {
    bottle: {
      seed:'UniVTAC · Seed 1000000', title:'Placing a bottle in seven model calls',
      story:'TouchICL combines the forward reach and downward motion in one coarse plan. Both robots place the bottle, but TacTalent needs 19 model calls to finish.'
    },
    hdmi: {
      seed:'UniVTAC · Seed 1000002', title:'A tactile alert at step 17',
      story:'The monitor cancels ten pending actions before the robot pushes farther. TouchICL relieves pressure on the plug, checks contact and inserts it in six model calls. TacTalent leaves the plug outside the socket after 60 calls.'
    },
    gear: {
      seed:'OpenViTac · Seed 10070 · Case study', title:'Backing off a blocked gear',
      story:'In this separate demonstration, TouchICL backs off by 39.6 mm to free the jammed gear and finishes in 134 steps. TacTalent reaches the 400-step limit. In the scored trials with this seed, both methods succeed.'
    },
    weight: {
      seed:'OpenViTac · Seed 10016', title:'A test lift reveals the load',
      story:'The first touch barely deforms the fingertips. Repeated test lifts shift the markers in opposite directions on the two fingers. TouchICL uses this change to identify the heavy object.'
    }
  };
  choice('.case-picks','case',(id,title)=>{
    const sample=cases[id], art=$('#caseArt'), img=art.querySelector('img');
    const path='media/paper/'+id+'.webp?v=b1a7c22a11';
    art.href=path;
    art.dataset.figure='Figure 3 · '+title+' · '+sample.seed;
    art.setAttribute('aria-label','Enlarge '+title+' comparison');
    if(img.getAttribute('src')!==path) img.src=path;
    img.alt='TacTalent and TouchICL. '+sample.story;
    $('#caseSeed').textContent=sample.seed;
    $('#caseHeading').textContent=sample.title;
    $('#caseStory').textContent=sample.story;
    $('#caseKey').textContent=id==='hdmi'
      ?'Dark dashed lines connect each contact region to its close-up.'
      :'White dashed arrows show the direction of motion.';
  });

  const viewer=$('#figureViewer'), viewport=viewer.querySelector('.figure-scroll');
  const picture=viewport.querySelector('img'), zoom=$('#figureZoom');
  function setZoom(large,x=.5,y=.5) {
    viewer.classList.toggle('zoomed',large);
    zoom.setAttribute('aria-pressed',String(large));
    zoom.textContent=large?'Fit figure':'Zoom in';
    if(large){
      viewport.scrollLeft=picture.clientWidth*x-viewport.clientWidth/2;
      viewport.scrollTop=picture.clientHeight*y-viewport.clientHeight/2;
    } else viewport.scrollTo(0,0);
  }
  zoom.onclick=()=>setZoom(!viewer.classList.contains('zoomed'));
  picture.onclick=e=>{
    const box=picture.getBoundingClientRect();
    setZoom(!viewer.classList.contains('zoomed'),(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
  };
  $('main').addEventListener('click',e=>{
    const link=e.target.closest('a[data-figure]');
    if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||typeof viewer.showModal!=='function')return;
    e.preventDefault();
    $('#figureTitle').textContent=link.dataset.figure;
    picture.alt=link.querySelector('img')?.alt||'TouchICL uses touch to select clips, vary action size and interrupt motion. The overview compares benchmark results and shows USB insertion and real-world gear assembly. OpenViTac uses the 11-task mean.';
    picture.src=link.href;
    viewer.showModal();
    setZoom(false);
  });

  // Build the bars from the paper's reported rates. The video galleries are curated subsets.
  function bars(rows,digits) {
    return '<div class="rate-plot"><div class="rate-axis" aria-hidden="true"><span>0%</span><span>50%</span><span>100%</span></div>'+
      rows.map(([title,...values])=>'<div class="rate-group'+(title==='Overall'?' total':'')+'">'+
        '<strong>'+title+'</strong><div>'+values.map((value,i)=>
          '<div class="rate-row '+colors[i]+'"><span class="sr-only">'+methods[i]+' </span>'+
          '<div class="rate-track"><i style="width:'+value+'%"></i></div><b>'+number(value,digits)+'%</b></div>'
        ).join('')+'</div></div>').join('')+'</div>';
  }
  $('#realPlot').innerHTML=bars(results.physical,0);
  $('#simulationPlot').innerHTML=bars([...results.benchmarks.map(b=>[b.name,...b.mean]),['Overall',...results.overall]],2);

  function table(caption,head,rows,kind='') {
    return '<table class="score-table '+kind+'"><caption class="sr-only">'+caption+'</caption><thead><tr>'+
      head.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(([title,...cells])=>'<tr><th scope="row">'+title+'</th>'+cells.join('')+'</tr>').join('')+
      '</tbody></table>';
  }
  const taskNotes={
    openvitac:'TouchICL improved on TacTalent from 60% to 95% on Block v1 and from 40% to 90% on the cube in Block v2. GPT-GEAR led on the half cylinder with 100%.',
    univtac:'The largest gains over TacTalent came on inclined tube insertion (75% to 90%) and key extraction (90% to 100%). TouchICL completed every rollout on five tasks.',
  };
  const url=new URL(location.href);
  function tacmindTable(b){
    const mine=methods.map((name,i)=>[name,...b.scores.map(row=>row[i+1]),b.mean[i]]).reverse();
    const records=[...b.reference,...mine];
    const rows=records.map(([method,...values],i)=>[method,...values.map((v,j)=>
      '<td class="heat'+(v===Math.max(...records.map(r=>r[j+1]))?' best':'')+'" style="--shade:'+
        (v*.19).toFixed(2)+'%">'+number(v,i<b.reference.length?1:2)+'%</td>')]);
    const heading=['Method','Dynamic<br>(11)','Precision<br>(6)','Recognition<br>(11)','Mean'];
    $('#taskScores').innerHTML='<div class="task-grid"><div>'+table('TacMind success by task group',heading,rows,'heatmap tm-table')+
      '<p class="plot-note">Table 1(b) in the paper. The first five rows are published results. We evaluated the last three methods on the same benchmark. Parentheses show the number of tasks.</p></div>'+
      '<div class="task-aside"><h4>TacMind</h4><p>TouchICL achieved <strong>'+number(b.mean[0])+'%</strong> across 28 tasks. It led TacTalent by '+number(b.mean[0]-b.mean[1])+' percentage points overall. The largest gain was on moving targets, where success rose from 43.18% to 57.73%.</p>'+
      '<a class="paper-link" href="#tacmind">Explore the 28 tasks <svg class="icon" aria-hidden="true"><use href="#i-next"/></svg></a>'+
      '<h5>How we calculated the mean</h5><p>TouchICL completed 500 trials. We calculated the success rate for each task, then averaged the 28 rates.</p>'+
      '<a class="paper-link" href="media/paper/tacmind-touchicl.csv" download>Download all 500 outcomes <svg class="icon" aria-hidden="true"><use href="#i-down"/></svg></a></div></div>';
  }
  function publishedScores(b){
    const references=b.reference.filter(row=>row[1]!=null);
    const rows=b.referenceTasks.map((task,i)=>[task,...references.map(row=>
      '<td>'+number(row[i+1],Number.isInteger(row[i+1])?0:1)+'%</td>')]);
    rows.push(['Mean',...references.map(row=>'<td>'+number(row.at(-1),1)+'%</td>')]);
    return '<details class="protocol"><summary>Published results by task</summary>'+
      (b.mean11?'<p>Prior work reports one score for the three Block v2 shapes. N₀-VTLA and N₀-TWAM report only the mean.</p>':'')+
      '<div class="published-scores" tabindex="0" role="region" aria-label="'+b.name+' published task scores">'+
      table(b.name+' published results',['Task',...references.map(row=>row[0])],rows)+'</div></details>';
  }
  choice('#benchmarkPicks','benchmark',(key,name)=>{
    const b=results.benchmarks.find(row=>row.name===name);
    if(key==='tacmind')return tacmindTable(b);
    const summaries=b.mean11?[['Mean (11)',...b.mean11],['Mean (13)',...b.mean]]:[['Mean',...b.mean]];
    const scores=b.scores.concat(summaries).map(([title,...values])=>[
      title,...values.map(v=>'<td class="heat'+(v===Math.max(...values)?' best':'')+'" style="--shade:'+
        (v*.19).toFixed(2)+'%">'+number(v,title.startsWith('Mean')?2:0)+'%</td>')]);
    const reference=b.reference.map(row=>'<div class="reference-row"><span>'+row[0]+'</span>'+
      '<div><i style="width:'+row.at(-1)+'%"></i></div><b>'+number(row.at(-1),1)+'%</b></div>').join('');
    $('#taskScores').innerHTML='<div class="task-grid"><div>'+table(name+' success rates',[
      'Task',...methods],scores,'heatmap')+
      '<p class="plot-note">Darker cells indicate higher success. Bold values mark the best result in each row, including ties.</p></div>'+
      '<div class="task-aside"><h4>'+name+'</h4><p>'+taskNotes[key]+'</p>'+
      '<a class="paper-link" href="#'+key+'">Browse '+name+' videos <svg class="icon" aria-hidden="true"><use href="#i-next"/></svg></a>'+
      (b.mean11?'<h5>Why two means?</h5><p>The paper overview averages the three Block v2 shapes first, giving <strong>94.09%</strong> across 11 tasks. The overall comparison counts each shape separately, giving <strong>93.46%</strong> across 13 tasks.</p>':'')+
      '<h5>Published means · '+(b.mean11?'11':'8')+' tasks</h5>'+reference+
      '<p class="plot-note">Table 1'+(b.mean11?'(c)':'(a)')+' separates published results from the three methods we evaluated under a common protocol.</p></div></div>'+
      publishedScores(b);
  },url.searchParams.get('benchmark'));

  $('#taskScores').addEventListener('click',e=>{
    if(e.target.closest('a[href="#tacmind"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)$('#tmTasks').open=true;
  });

  const efficiencyMetrics=[
    ['Demonstration tokens','K'],['Model calls',''],['Control steps',''],
    ['Time',' s'],['Total tokens','K'],['Estimated cost','$']
  ];
  $('#efficiencyPlots').innerHTML=[3,4,1,0,2,5].map(index=>{
    const [title,unit]=efficiencyMetrics[index],values=results.efficiency[index],scale=Math.max(...values);
    return '<div class="eff-plot"><h4>'+title+'</h4>'+values.map((v,i)=>
      '<div class="eff-row '+colors[i]+'"><span>'+methods[i]+'</span><div><i style="width:'+v/scale*100+'%"></i></div>'+
      '<b>'+(unit==='$'?'$'+number(v):number(v)+unit)+'</b></div>').join('')+'</div>';
  }).join('');

  // The table shows means across matched pairs. The chart shows one recorded replay.
  function setupInterruption(){
    const {metrics,responses,rotation}=results.interruption;
    const rows=metrics.map(([name,unit,n,...values])=>{
      const scale=unit==='%'?100:Math.max(...values);
      const suffix=unit==='calls'?'':unit==='mm'?' mm':unit;
      return [name+'<small>'+n+' pairs</small>', ...values.map(value=>
        '<td>'+number(value)+suffix+'<i style="width:'+100*value/scale+'%"></i></td>')];
    });
    $('#replayScores').innerHTML=table('Table 5. Responses to the first tactile alert',
      ['Metric',...responses],rows,'replay-table');

    const grid=$('.angle-grid'), slider=$('#alertTime'), end=rotation.at(-1)[0];
    const peaks=rotation.map(row=>row.slice());
    for(let i=1;i<peaks.length;i++){
      for(const j of [1,2])peaks[i][j]=Math.max(peaks[i-1][j],peaks[i][j]);
    }
    const maxDegrees=20;
    const lines=all('.angle-grid polyline');
    lines.forEach((line,i)=>line.setAttribute('points',peaks.map(row=>
      (row[0]/end*300)+','+(200-200*row[i+1]/maxDegrees)).join(' ')));
    slider.max=peaks.length-1;
    slider.value=slider.max;
    function inspect(){
      const [t,a,b]=peaks[slider.valueAsNumber];
      const elapsed=number(t,Number.isInteger(t)?0:1)+' ms';
      grid.style.setProperty('--elapsed',100*t/end+'%');
      grid.style.setProperty('--continued',100*a/maxDegrees+'%');
      grid.style.setProperty('--interrupted',100*b/maxDegrees+'%');
      $('#alertElapsed').value=elapsed;
      $('#continueAngle').textContent=number(a)+'°';
      $('#interruptAngle').textContent=number(b)+'°';
      slider.setAttribute('aria-valuetext',elapsed+' after alert. Peak rotation with continuation '+
        number(a)+' degrees, with interruption '+number(b)+' degrees.');
    }
    slider.addEventListener('input',inspect);
    grid.addEventListener('click',event=>{
      const box=grid.getBoundingClientRect();
      slider.value=Math.round((event.clientX-box.left)/box.width*(peaks.length-1));
      inspect();
    });
    inspect();
  }
  setupInterruption();

  const studies={
    components:{
      head:['Configuration','Success','Demo tokens','Calls','Total tokens'],units:['%','K','','K'],
      finding:'Full TouchICL solved 100 of 120 scenarios. Removing adaptive reasoning granularity (ARG) had the largest effect. The robot solved 90 scenarios and needed more model calls.',
      note:'Table 3 compares 12 tasks with ten matched seeds each. CCC selects demonstration clips around contact. ARG adapts step size and the frequency of model calls. The skill library contains 12 fixed procedures.'
    },
    selection:{
      head:['Selector','Demo tokens','Event recall','Success'],units:['K','%','%'],
      finding:'At a similar token budget, contact-aware context construction (CCC) preserved 22 of 41 annotated events. Uniform sampling and CCC without touch each preserved 16.',
      note:'Table 4 holds the TacTalent controller fixed. Event recall measures coverage in 11 UniVTAC and OpenViTac demonstrations. Success covers the same 120 scenarios across the three benchmarks.'
    },
    skillUse:{
      head:['Configuration','Skill invoked','Task completed'],units:['/10','/10'],
      finding:'On TacMind’s rectangular peg insertion task, full TouchICL chose the centering skill in six trials and completed the task in five. Each ablated version completed just one trial.',
      note:'All three versions had the same skills. The center_guided_feed procedure centers the peg along both transverse axes before a short insertion attempt. Counts cover all ten trials for each version.',
      trials:10
    }
  };
  const selectStudy=choice('#ablationPicks','study',key=>{
    $('#interruptionStudy').hidden=key!=='interruption';
    $('#ablationScores').hidden=key==='interruption';
    if(key==='interruption')return;
    const study=studies[key], source=results[key];
    const scales=study.units.map((unit,i)=>study.trials||(unit==='%'?100:Math.max(...source.map(row=>row[i+1]))));
    const rows=source.map(([title,...values])=>[title,...values.map((v,i)=>
      '<td><span>'+number(v,study.trials?0:2)+study.units[i]+'</span><i style="width:'+v/scales[i]*100+'%"></i></td>')]);
    $('#ablationScores').innerHTML='<p class="study-summary">'+study.finding+'</p>'+
      table(study.head[0]+' ablation study',study.head,rows,'ablation-table')+
      '<p class="plot-note">'+study.note+'</p>';
  },url.searchParams.get('study'));

  $('#libraryPicks').innerHTML=results.evolution.map(d=>'<button data-update="'+d.updates+'" aria-label="'+
    (d.updates?'Update '+d.updates:'Initial library')+'" aria-pressed="'+(d.updates===1)+'">'+(d.updates||'Initial')+'</button>').join('');
  const updateNotes=[
    'The 12 original skills cover both active probing and recovery. On the test set the initial library left 31 scenarios unsolved.',
    'The first update added eight skills, including one for aligning plugs. TacMind accounted for 10 of the 12 additional test successes.',
    'Updates 1 and 2 tied on the evolution set. On the test set, the second version trailed the first by five percentage points.',
    'This version solved 16 of the original failures but lost 14 earlier successes. That left a net gain of two test scenarios.',
    'This version recovered nearly as many failures as the first update, but lost twice as many earlier successes. The net gain was five test scenarios.'
  ];
  choice('#libraryPicks','update',index=>{
    const d=results.evolution[Number(index)];
    const fields=[['Library size',d.skills+' skills'],['Added',d.added],['Revised',d.revised]];
    $('#libraryScore').innerHTML='<div class="set-scores">'+[['Test set',d.test],['Evolution set',d.evolution]].map(([label,set])=>
      '<div><span>'+label+'</span><strong>'+number(set.rate)+'%</strong><small>'+set.successes+' of '+set.episodes+' successful</small></div>').join('')+'</div>'+
      '<div class="outcomes"><span>'+d.test.recovered+' recovered</span><span>'+d.test.lost+' lost</span> vs. initial test results</div>'+
      '<dl>'+fields.map(([key,val])=>'<div><dt>'+key+'</dt><dd>'+val+'</dd></div>').join('')+'</dl>'+
      '<p>'+updateNotes[d.updates]+'</p>';
  });

  function storeTab(tab){
    if(location.protocol==='file:')return;
    const link=new URL(location.href);
    link.searchParams.set('results',tab.id.slice(4));
    if(tab.id==='tab-tasks')link.searchParams.set('benchmark',$('#benchmarkPicks [aria-pressed="true"]').dataset.benchmark);
    else link.searchParams.delete('benchmark');
    if(tab.id==='tab-ablations')link.searchParams.set('study',$('#ablationPicks [aria-pressed="true"]').dataset.study);
    else link.searchParams.delete('study');
    link.hash='experiments';
    history.replaceState(null,'',link);
  }
  $('#benchmarkPicks').addEventListener('click',event=>{
    if(event.target.closest('button'))storeTab($('#tab-tasks'));
  });
  $('#ablationPicks').addEventListener('click',event=>{
    if(event.target.closest('button'))storeTab($('#tab-ablations'));
  });
  const tabs=all('#resultTabs button');
  function activate(tab,focus=false) {
    for(const b of tabs){
      b.setAttribute('aria-selected',String(b===tab));
      b.tabIndex=b===tab?0:-1;
      document.getElementById(b.getAttribute('aria-controls')).hidden=b!==tab;
    }
    if(focus)tab.focus({preventScroll:true});
  }
  const initial=tabs.find(t=>t.id==='tab-'+url.searchParams.get('results'));
  if(initial)activate(initial);
  all('a[data-result]').forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    event.preventDefault();
    const tab=$('#tab-'+link.dataset.result);
    if(link.dataset.study)selectStudy(link.dataset.study);
    activate(tab,true);
    storeTab(tab);
    $('#experiments').scrollIntoView();
  }));
  function switchTab(tab) {
    const top=$('#resultTabs').getBoundingClientRect().top;
    activate(tab,true);
    const delta=$('#resultTabs').getBoundingClientRect().top-top;
    if(delta)window.scrollBy({top:delta,behavior:'instant'});
    storeTab(tab);
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>switchTab(tab);
    tab.onkeydown=e=>{
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[e.key];
      if(next==null)return;
      e.preventDefault();
      switchTab(tabs[(next+tabs.length)%tabs.length]);
    };
  });
})();
