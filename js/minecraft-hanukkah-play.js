(function(){
  const q=new URLSearchParams(location.search),li=Math.max(1,Math.min(6,+q.get('lesson')||1)),mi=Math.max(1,Math.min(6,+q.get('mission')||1));
  const lesson=window.MINECRAFT_HANUKKAH_LESSONS[li-1],mission=lesson.missions[mi-1],$=id=>document.getElementById(id),dirs={up:[0,-1,'⬆️'],down:[0,1,'⬇️'],right:[1,0,'➡️'],left:[-1,0,'⬅️']};
  let commands=[],pos={...mission.start},collected=new Set(),running=false,activeAudio=null;const same=(a,b)=>a.x===b.x&&a.y===b.y,key=p=>p.x+','+p.y;
  function playClip(name){if(activeAudio){activeAudio.pause();activeAudio.currentTime=0}activeAudio=new Audio(`assets/minecraft-hanukkah/audio/${name}.mp3`);activeAudio.play().catch(()=>{})}
  function playVictory(){
    if(activeAudio){activeAudio.pause();activeAudio.currentTime=0}
    const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
    const ctx=new AudioCtx(),gain=ctx.createGain(),notes=[523.25,659.25,783.99,1046.5];
    gain.connect(ctx.destination);gain.gain.setValueAtTime(.0001,ctx.currentTime);
    notes.forEach((frequency,index)=>{const start=ctx.currentTime+index*.13,osc=ctx.createOscillator();osc.type='square';osc.frequency.value=frequency;osc.connect(gain);gain.gain.exponentialRampToValueAtTime(.16,start+.015);gain.gain.exponentialRampToValueAtTime(.0001,start+.12);osc.start(start);osc.stop(start+.13)});
    setTimeout(()=>ctx.close(),900);
  }
  function playFailure(){
    if(activeAudio){activeAudio.pause();activeAudio.currentTime=0}
    const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return;
    const ctx=new AudioCtx(),gain=ctx.createGain(),notes=[329.63,261.63,196];
    gain.connect(ctx.destination);gain.gain.setValueAtTime(.0001,ctx.currentTime);
    notes.forEach((frequency,index)=>{const start=ctx.currentTime+index*.14,osc=ctx.createOscillator();osc.type='square';osc.frequency.value=frequency;osc.connect(gain);gain.gain.exponentialRampToValueAtTime(.11,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+.13);osc.start(start);osc.stop(start+.14)});
    setTimeout(()=>ctx.close(),700);
  }
  const heroMarkup=()=>'<span class="mine-hero" role="img" aria-label="דמות בנאי ממיינקראפט"><i></i></span>';
  function draw(){const grid=$('grid');grid.innerHTML='';for(let y=1;y<=5;y++)for(let x=1;x<=6;x++){const p={x,y},c=document.createElement('div');c.className='cell '+((x+y)%2?'grass-a':'grass-b');let icon='';if(mission.obstacles.some(o=>same(o,p)))icon='🧱';if(mission.lava.some(o=>same(o,p))){icon='🌋';c.classList.add('lava')}if(same(p,mission.goal)){icon=lesson.goalIcon;c.classList.add('goal')}const item=mission.required.find(o=>same(o,p)&&!collected.has(key(o)));if(item){icon=item.icon;c.classList.add('mission-item')}if(mission.bonuses.some(o=>same(o,p)))c.innerHTML='<i>💎</i>';if(same(p,pos)){icon=heroMarkup();c.classList.add('robot')}c.insertAdjacentHTML('afterbegin',`<span>${icon}</span>`);grid.appendChild(c)}}
  function renderProgram(){$('program').innerHTML=commands.length?commands.map((c,index)=>`<button class="program-step" type="button" data-command-index="${index}" aria-label="מחיקת החץ ${dirs[c][2]}"><span>${dirs[c][2]}</span><i aria-hidden="true">🗑️</i></button>`).join(''):'<small>👆 ⬆️ ⬇️ ⬅️ ➡️</small>'}
  function say(text,type='',clip=''){$('result').textContent=text;$('result').className='result '+type;if(clip)playClip(clip)}
  function goToNextMission(){
    if(mi<lesson.missions.length)return location.assign(`?lesson=${li}&mission=${mi+1}`);
    showLessonCertificate();
  }
  function studentName(){
    const bootstrap=window.__HAI_CLASSROOM_BOOTSTRAP||{};
    return bootstrap.student?.name||localStorage.getItem('minecraft-hanukkah-certificate-name')||'';
  }
  function showLessonCertificate(){
    const screen=$('lesson-certificate'),name=$('certificate-name'),next=$('next-lesson');
    $('certificate-lesson').textContent=`שיעור ${li}: ${lesson.title}`;
    name.value=studentName();
    next.href=li<window.MINECRAFT_HANUKKAH_LESSONS.length?`?lesson=${li+1}&mission=1`:'minecraft-hanukkah.html';
    next.textContent=li<window.MINECRAFT_HANUKKAH_LESSONS.length?'➡️ לשיעור הבא':'🏠 סיימתי את כל השיעורים';
    screen.hidden=false;
    document.body.classList.add('certificate-open');
    name.focus();
  }
  function reset(){pos={...mission.start};collected.clear();draw()}
  function failMission(text){
    say(text,'bad');
    playFailure();
    running=true;
    setTimeout(()=>{
      reset();
      const hero=document.querySelector('.cell.robot .mine-hero');
      if(hero)hero.classList.add('respawn');
      running=false;
    },1500);
  }
  function setup(){$('level').textContent=`${lesson.emoji} ${li} · ${mi}`;$('emoji').textContent=lesson.emoji;$('title').textContent=lesson.title;$('copy').textContent=lesson.story;$('joke').textContent=mission.fact;$('item-guide').textContent=mission.required.length?mission.required.map(x=>x.icon).join(''): '🧱';$('goal-guide').textContent=lesson.goalIcon;$('nav').innerHTML=lesson.missions.map(m=>`<a class="${m.id===mi?'on':''}" href="?lesson=${li}&mission=${m.id}">${m.id}</a>`).join('');draw();renderProgram()}
  async function run(){if(running)return;if(!commands.length){say('בחרו חצים ואז לחצו על המשולש','bad');playFailure();return}running=true;reset();for(const cmd of commands){const d=dirs[cmd],next={x:pos.x+d[0],y:pos.y+d[1]};if(next.x<1||next.x>6||next.y<1||next.y>5||mission.obstacles.some(o=>same(o,next))||mission.lava.some(o=>same(o,next)))return failMission('אופס! יש בלוק בדרך. הסתכלו איפה נעצרנו — עוד רגע חוזרים להתחלה');pos=next;mission.required.forEach(o=>{if(same(o,pos))collected.add(key(o))});draw();await new Promise(r=>setTimeout(r,360))}if(!same(pos,mission.goal))return failMission('כמעט! הסתכלו איפה הגענו — עוד רגע חוזרים להתחלה');if(collected.size<mission.required.length)return failMission('חסר לנו פריט. הסתכלו על הדרך — עוד רגע חוזרים להתחלה');localStorage.setItem(`minecraft-hanukkah-progress-${li}-${mi}`,'1');say('הצלחתם! עוברים למשימה הבאה','good');playVictory();window.dispatchEvent(new CustomEvent('minecraft-hanukkah:mission-complete',{detail:{lesson:li,mission:mi}}));setTimeout(goToNextMission,1800)}
  function bfs(){const targets=[...mission.required,mission.goal],blocked=new Set([...mission.obstacles,...mission.lava].map(key));let at={...mission.start},all=[];for(const target of targets){const queue=[[at,[]]],seen=new Set([key(at)]);let path=[];while(queue.length){const [p,sofar]=queue.shift();if(same(p,target)){path=sofar;break}for(const name of Object.keys(dirs)){const d=dirs[name],n={x:p.x+d[0],y:p.y+d[1]};if(n.x<1||n.x>6||n.y<1||n.y>5||seen.has(key(n))||blocked.has(key(n)))continue;seen.add(key(n));queue.push([n,sofar.concat(name)])}}all=all.concat(path);at={...target}}commands=all;renderProgram()}
  document.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>{if(!running){commands.push(b.dataset.cmd);renderProgram()}});$('program').onclick=e=>{const step=e.target.closest('[data-command-index]');if(!step||running)return;commands.splice(Number(step.dataset.commandIndex),1);renderProgram()};$('run').onclick=run;$('undo').onclick=()=>{if(!running){commands.pop();renderProgram()}};$('clear').onclick=()=>{if(!running){commands=[];reset();renderProgram()}};$('hint').onclick=()=>{if(!running)bfs()};$('speak').onclick=()=>playClip(`mission-${li}`);$('speak-joke').onclick=()=>playClip(`fact-${li}-${mi}`);$('certificate-name').oninput=e=>localStorage.setItem('minecraft-hanukkah-certificate-name',e.target.value.trim());$('print-certificate').onclick=()=>window.print();setup();
})();
