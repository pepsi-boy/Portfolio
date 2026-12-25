{
const $=i=>document.getElementById(i),all=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(d=>setTimeout(d,calm?0:ms));
const at=()=>document.scrollingElement.scrollTop,max=()=>document.documentElement.scrollHeight-innerHeight,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
document.documentElement.classList.add('js');scene.still=calm;

// name, letter by letter
$('name').innerHTML=(n=>{let i=0;return n.split(' ').map(w=>`<b style="font-weight:inherit;white-space:nowrap;display:inline-block">${[...w].map(c=>`<span style="--i:${i++}">${c}</span>`).join('')}</b>`).join(' ')})('Omar Jebril');

// projects as a team: goalkeeper first, then defenders to forwards. Tap one to read about it.
const git=u=>['Code','https://github.com/pepsi-boy/'+u];
const team=[
 ['guard',1,'Provenance Guard','Estimates whether writing is human or AI, and lets the writer appeal.',git('ai201-project4-provenance-guard')],
 ['dining',2,'Vanderbilt Dining RAG','Answers questions about campus food, with sources.',git('vanderbilt-dining-rag')],
 ['takemeter',4,'TakeMeter','Sorts r/soccer comments into analysis, hot takes and reactions.',git('takemeter-nlp')],
 ['fitfindr',5,'FitFindr','An AI agent that finds thrift clothes and styles them with what you own.',git('FitFindr')],
 ['pathreview',3,'PathReview','Open source, where I fixed a personal data leak.',['See experience','#experience']],
 ['initialview',6,'InitialView','My product management internship.',['See experience','#experience']],
 ['me',8,'Me',innerWidth>900?'Tap a project or professional experience to learn more.':'Tap a project to learn more.'],
 ['soccer',10,'SoccerAnalyzer','Watches match clips and works out each team’s formation.',git('soccer-formation-recognizer')],
 ['bulldozer',7,'Before the Bulldozer','Finds what’s worth saving in Nashville houses before they’re demolished.',git('before-the-bulldozer-calhacks')],
 ['partwatch',9,'PartWatch','Tracks PC part prices and flags the real deals.',['Live app','https://partwatch-dashboard.onrender.com'],git('partwatch')],
 ['tripplanner',11,'TripPlanner','Finds the trip that’s fairest to everyone in the group.',['Live app','https://trip-planner-nbgx.onrender.com'],git('trip-planner')]];
$('pitch').insertAdjacentHTML('beforeend',`<svg class="ball" id="pball" viewBox="0 0 40 40" aria-hidden="true">${$('navball').innerHTML}</svg>`+team.map(([id,n,name])=>`<button type="button" class="p" data-p="${id}"><svg viewBox="0 0 44 42" aria-hidden="true"><path d="M15 3C10 5 6 7 3 10l5 10 5-2.500v20.500q9 2 18 0V17.500l5 2.500 5-10c-3-3-7-5-12-7q-7 5-14 0Z" fill="url(#g0)"/><path class="lit" d="M15 3C10 5 6 7 3 10l5 10 5-2.500v20.500q9 2 18 0V17.500l5 2.500 5-10c-3-3-7-5-12-7q-7 5-14 0Z" fill="url(#g1)"/><text x="22" y="27">${n}</text></svg><span>${name}</span></button>`).join(''));
const men=all('.p'),forms=['4-3-3','4-4-2','4-2-3-1','3-5-2','5-3-2'];let shape=0,on='me';
const follow=()=>{const m=men[team.findIndex(t=>t[0]===on)];$('pball').style.left=m.style.left;$('pball').style.top=m.style.top};
const line=f=>{let k=1;const put=(m,x,y)=>{m.style.left=x+'%';m.style.top=y+'%'};put(men[0],50,94);const r=f.split('-').map(Number);
 r.forEach((n,ri)=>{const y=77-ri*(62/(r.length-1));for(let j=0;j<n;j++){const x=n===1?50:n===2?30+40*j:n===3?18+32*j:n===4?12+25.3*j:10+20*j;put(men[k++],x,y+(n>3?(j%2?3.4:-3.4):0))}});
 $('form').textContent=`Change formation: ${f}`;follow()};
const pick=id=>{on=id;const[,,name,text,...links]=team.find(t=>t[0]===id);$('card').innerHTML=`${id==='me'?'':`<b>${name}</b>`}<p>${text}</p>${links.map(([t,u])=>`<a href="${u}">${t}</a>`).join('')}`;all('[data-p]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.p===id));follow()};
all('.pills a').forEach(a=>a.setAttribute('role','button'));
$('projects').addEventListener('click',e=>{const m=e.target.closest('[data-p]');if(!m||e.metaKey||e.ctrlKey)return;e.preventDefault();pick(m.dataset.p);if(m.dataset.p==='me')glide('top')});
$('projects').addEventListener('keydown',e=>{if(e.key===' '&&e.target.matches('.pills a')){e.preventDefault();pick(e.target.dataset.p)}});
$('form').onclick=()=>line(forms[shape=(shape+1)%forms.length]);line(forms[0]);pick('me');

// arrive softly
let seen;{const groups=all('.txt-r');groups.forEach(g=>[...g.children].forEach((c,i)=>{c.dataset.r='';c.style.setProperty('--i',Math.min(i,5))}));
 all('figure,.stage,.shots .photo,.rig,.pcs .photo,.sheet').forEach(e=>e.dataset.r='');
 seen=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');seen.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});all('[data-r]').forEach(e=>seen.observe(e))}

// scrolling: a mouse wheel eases instead of jumping
let goal=null,trip=0,pos=0;
addEventListener('wheel',e=>{trip++;if(calm||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();if(goal===null)pos=goal=at();goal=clamp(goal+e.deltaY*(e.deltaMode===1?34:e.deltaMode===2?innerHeight:1),0,max())},{passive:false});
for(const e of['touchstart','pointerdown'])addEventListener(e,()=>{trip++;goal=null},{passive:true});
const topOf=el=>el.id==='top'?0:Math.min(el.getBoundingClientRect().top+at()-(el.matches('.band')?0:130),max());
const glide=async id=>{const el=$(id);if(!el)return;goal=null;const me=++trip,from=at(),gap=topOf(el)-from,ms=calm?0:Math.min(2300,800+Math.abs(gap)*.28),t0=performance.now();
 try{history.replaceState(null,'','#'+id)}catch{}
 await new Promise(done=>{const step=now=>{if(me!==trip)return done();const t=ms?clamp((now-t0)/ms,0,1):1,e=t<.5?8*t**4:1-((-2*t+2)**4)/2;scrollTo(0,from+gap*e);t<1?requestAnimationFrame(step):done()};requestAnimationFrame(step)});
 if(me===trip){el.tabIndex=-1;el.focus({preventScroll:true})}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();
 glide(a.hash.slice(1))});
const stops=all('a',$('run')),secs=stops.map(a=>$(a.hash.slice(1)));let near=0;
addEventListener('keydown',e=>{if(e.key===' '||/^(Arrow(Up|Down)|Page|Home|End)/.test(e.key))goal=null;if(e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('button,input'))return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,n=d&&secs[near+d];if(n){e.preventDefault();glide(n.id)}});

// the camera's path down the pitch, one stop per section
const keys=()=>{const w=innerWidth/innerHeight,big=w>1.05,k=big?1:.42;return[
 ['top',{x:0,y:1.55,z:-9,tilt:-.02,ox:0,oy:0,bx:big?2.75*Math.min(1,w/1.6):0,bz:big?5.4:26,r:big?1.35:.6,dim:big?0:.2,warm:.25}],
 ...(big?[]:[['kick',{x:0,y:1.3,z:-5,tilt:0,ox:0,oy:.08,bx:0,bz:5.6,r:.72,dim:0,warm:.4},()=>Math.max(60,$('top').offsetHeight-innerHeight)]]),
 ['experience',{x:3*k,y:1.8,z:10,tilt:0,ox:0,oy:0,bx:big?7:-2,bz:24,r:.5,dim:.5,warm:.8}],
 ['projects',{x:0,y:4.6,z:27,tilt:.2,ox:0,oy:0,bx:-5*k,bz:26,r:.6,dim:.46,warm:.1}],
 ['resume',{x:-4*k,y:2.4,z:46,tilt:.04,ox:0,oy:0,bx:big?.5:2,bz:20,r:.6,dim:.46,warm:.4}],
 ['story',{x:0,y:1.7,z:62,tilt:-.02,ox:0,oy:0,bx:big?-.3:1.9,bz:big?14:19,r:.5,dim:.5,warm:1}],
 ['outside',{x:2*k,y:1.6,z:79,tilt:0,ox:0,oy:0,bx:4*k,bz:16,r:.5,dim:.56,warm:.7}],
 ['contact',{x:0,y:1.45,z:big?95.8:90,tilt:big?.03:.02,ox:big?w*.40:0,oy:big?-.12:-.17,bx:0,bz:big?4.4:9,r:big?.24:.3,dim:.04,warm:.55}]]};
let K=keys(),tops=[];const measure=()=>{K=keys();tops=K.map(([id,,f])=>f?f():topOf($(id)))};
new ResizeObserver(measure).observe(document.body);addEventListener('resize',measure);document.fonts?.ready.then(measure);measure();
const want=()=>{const y=at();let i=0;while(i<tops.length-2&&y>=tops[i+1])i++;let t=clamp((y-tops[i])/(tops[i+1]-tops[i]||1),0,1);const a=K[i][1],b=K[i+1][1],s=t*t*(3-2*t),o={};for(const n in a)o[n]=mix(a[n],b[n],n==='z'||n==='bz'?t:s);
 if(i===tops.length-2){const q=clamp((t-.35)/.65,0,1),e=q*q*(3-2*q);for(const n of['ox','oy','bx','r','dim'])o[n]=mix(a[n],b[n],e)}return o};

// top bar: the ball rolls to where you are
const roll=()=>{const y=at(),t=secs.map(topOf);let i=0;while(i<t.length-1&&y>=t[i+1]-2)i++;const mid=k=>stops[k].offsetLeft+stops[k].offsetWidth/2,f=i<t.length-1?clamp((y-t[i])/(t[i+1]-t[i]||1),0,1):0,x=mid(i)+(f?(mid(i+1)-mid(i))*f:0);
 $('navball').style.transform=`translateX(${x}px) rotate(${x*4.4}deg)`;near=f>.8?i+1:i;stops.forEach((a,k)=>k===near?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};

// keepy-uppy: tap the big ball
let air=0,vy=0,vx=0,run=0,best=0,spin=0;
const ballAt=()=>{const v=scene.view,s=scene.shot,X=v.bx+s.x,Y=v.r+s.y-v.y,Z=v.bz+s.z,c=Math.cos(v.tilt),n=Math.sin(v.tilt),yy=Y*c+Z*n,zz=Z*c-Y*n,h=innerHeight/2;return{x:innerWidth/2+(X/zz*1.55+v.ox)*h,y:h-(yy/zz*1.55+v.oy)*h,r:v.r/zz*1.55*h}};
const onBall=e=>{if(!scene.ok||at()>$('top').offsetHeight*.7)return false;const b=ballAt();return Math.hypot(e.clientX-b.x,e.clientY-b.y)<b.r*1.15};
addEventListener('pointermove',e=>{aim=[e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2];document.body.style.cursor=!e.target.closest('a,button,p,h1')&&onBall(e)?'pointer':''},{passive:true});
const kick=dx=>{run=scene.shot.y>.12?run+1:1;best=Math.max(best,run);vy=5.1;vx=dx*1.5;spin+=5;$('ups').textContent=run>1?`${run} in a row${run===best&&run>2?', your best yet':''}`:'Keep it up!'};
document.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||!onBall(e))return;const b=ballAt();kick((b.x-e.clientX)/b.r)});
$('kick').onclick=()=>kick((Math.random()-.5)*.6);

// penalties at the far goal
let goals=0,saves=0,busy=false;const ease=t=>1-(1-t)**3;
const tween=(ms,f)=>new Promise(d=>{const t0=performance.now(),s=now=>{const t=calm?1:clamp((now-t0)/ms,0,1);f(t);t<1?requestAnimationFrame(s):d()};requestAnimationFrame(s)});
const shoot=async side=>{if(busy)return;busy=true;const s=scene.shot,v=scene.view,dive=Math.floor(Math.random()*3)-1,saved=dive===side,X=side*2.55,Z=105-(v.z+v.bz)+(saved?-.55:1.1),Y=saved?1.0:1.5-Math.abs(side)*.25;
 await tween(620,t=>{const e=ease(t),k=ease(clamp((t-.12)/.88,0,1));s.x=X*e*(saved?.86:1);s.z=Z*e;s.y=Y*e+Math.sin(t*Math.PI)*.35;s.keep=dive*2.1*k;s.dive=dive*1.05*k});
 saved?saves++:goals++;$('tally').textContent=(saved?'Saved! ':'Goal! ')+`${goals} scored, ${saves} saved.`;
 const y0=s.y,z0=s.z,x0=s.x;await tween(520,t=>{s.y=Math.max(0,y0*(1-t*t));if(saved){s.z=z0-2.200*t;s.x=x0*(1+.25*t)}});await wait(500);
 await tween(650,t=>{const e=t*t*(3-2*t);s.x=mix(saved?x0*1.25:x0,0,e);s.z=mix(saved?z0-2.2:z0,0,e);s.y=0;s.keep=dive*2.1*(1-e);s.dive=dive*1.05*(1-e)});busy=false};
$('aim').onclick=e=>e.target.dataset.s&&shoot(+e.target.dataset.s);

// one loop drives everything
let aim=[0,0],prev=0;const t0=performance.now();Object.assign(scene.view,want());
if(!calm)scene.view.z-=9;
const tick=now=>{const dt=Math.min(.05,(now-prev)/1000);prev=now;
 if(goal!==null){pos=mix(pos,goal,1-Math.exp(-dt*7.5));if(Math.abs(goal-pos)<.4){pos=goal;goal=null}scrollTo(0,pos)}
 const w=want(),v=scene.view,f=calm?1:1-Math.exp(-dt*4.6);for(const n in w)v[n]=mix(v[n],w[n],f);
 scene.lights=calm?1:clamp((now-t0)/2600,0,1);scene.mouse=scene.mouse.map((m,i)=>mix(m,calm?0:aim[i],1-Math.exp(-dt*3)));
 const s=scene.shot;if(!busy&&near<1){if(vy||s.y>0){vy-=9.5*dt;s.y+=vy*dt;if(s.y<=0){s.y=0;if(Math.abs(vy)>1.6){vy=-vy*.55}else vy=0;if(run>1||vy<2.4){run=0}}}s.x=clamp(s.x+vx*dt,-2,1.2);vx*=Math.exp(-dt*1.2);if(!s.y)s.x*=Math.exp(-dt*1.6)}
 else if(!busy){s.x*=.9;s.y*=.9;vy=0}
 s.spin+=spin*dt;spin*=Math.exp(-dt*.9);
 $('pitch').style.setProperty('--tx',(scene.mouse[0]*-3).toFixed(2));$('pitch').style.setProperty('--ty',(scene.mouse[1]*3).toFixed(2));
 for(const p of pics){const b=p.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight)p.style.setProperty('--y',clamp((b.top+b.height/2-innerHeight/2)/innerHeight*-1.4,-1,1).toFixed(3))}
 roll();if(!document.hidden)scene.draw?.(now);requestAnimationFrame(tick)};
const pics=calm?[]:all('.photo');requestAnimationFrame(tick);

// the PC comes together when you reach it
const parts=[0,1,2,3,4,5].map(i=>$('r'+i)),show=n=>parts.forEach((p,i)=>p.classList.toggle('out',i>=n));
if(!calm){show(1);const w=new IntersectionObserver(l=>{if(l.some(e=>e.isIntersecting)){w.disconnect();$('build').click()}},{threshold:.6});w.observe($('r0').closest('.rig'))}
$('build').onclick=async()=>{const b=$('build');b.disabled=true;show(0);await wait(650);for(let i=1;i<=6;i++){show(i);await wait(330)}b.disabled=false};

$('copy').onclick=async()=>{try{await navigator.clipboard.writeText('omar.b.jebril@vanderbilt.edu');$('copy').textContent='Copied'}catch{$('copy').textContent='Select the address to copy it'}};
}
