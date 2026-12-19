const $=s=>document.querySelector(s)
const links=['https://play.google.com/store/apps/details?id=com.rewiro.app.rewiro', 'https://adi303330--lnmiit-exam-evaluator-fastapi-app.us-east.modal.run/', 'https://maps-fawn.vercel.app/', 'https://gate-pink-one.vercel.app/', 'https://prisml-pi.vercel.app/','https://ripples-effect.vercel.app/']
let i=0,j=0,skill=0,sound=false,audio
function ping(){if(!sound)return;let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=[330,440,494,660,740][(i+j+skill)%5];g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.24);o.connect(g).connect(audio.destination);o.start();o.stop(t+.25)}
$('#sound').onclick=()=>{audio??=new AudioContext();audio.resume();sound=!sound;$('#sound span').textContent=sound?'Sound on':'Sound off';$('#sound').setAttribute('aria-pressed',sound);ping()}
const cases=[
 ['Rewiro','Android · Independent developer','A daily pledge is easy to make in the morning. The harder question is what someone can do later, when an urge interrupts the day.',[
 ['A daily routine','I built Rewiro in Flutter and published it on Google Play. Users can make a daily pledge, track their streak and review progress over time.'],
 ['In the moment','Guided breathing and grounding exercises give people a short activity to focus on. The library also offers meditation timers and sounds such as rain and ocean waves.'],
 ['Optional accountability','People who want a shared goal can invite a friend with a lobby code and start a streak challenge.'],
 ['Public release','I took Rewiro from a solo Flutter build to a public Android release. Google Play lists 10+ downloads as of December 2026.']]],
 ['LNMIIT Scanner','Computer vision · Faculty workflow','A professor has already marked the exam. Copying the same numbers into Excel is a second job, and every additional paper means another row.',[
 ['01  Capture the paper','The faculty member scans the marked answer sheet. Image preprocessing straightens the page so the next step can find the relevant areas.'],
 ['02  Locate and read','A YOLOv8 model finds the student information and the marks table. Optical character recognition reads the entries inside those regions. The marks still come from the professor.'],
 ['03  Update the spreadsheet','The extracted marks populate a spreadsheet row, replacing manual entry in Excel. The repository also documents Google Sheets sync and a local CSV backup.'],
 ['What the model result means','The detector scored 99.5% mAP50 on the two regions, according to the project README. Handwriting recognition is a separate step with its own error rate.']]],
 ['CivicLens AI','Civic technology · Prototype','If a streetlight breaks, a resident should be able to report the location without first figuring out which office manages it.',[
 ['A report from the street','A resident submits a photo and location. Image analysis helps classify the issue so a team can route it to the relevant department.'],
 ['The operations view','A shared map shows reports near each other. Staff can use severity and community votes to prioritize work, then send issues to the appropriate crew.'],
 ['Following up','Residents can add context and check progress. Before-and-after evidence lets people compare the original issue with the reported fix.']]],
 ['CampusPass','React · Supabase','CampusPass connects a student’s request to the people who approve and check it.',[
 ['Request and approval','A student requests an outpass. The warden reviews it from a separate dashboard.'],
 ['At the gate','Security staff can check the pass and record movements. Separate views give students, wardens and guards the information they need for their part of the process.']]],
 ['PrismI','AI · Career guidance','A student may know what they like without knowing which roles to explore or what to learn first.',[
 ['Start with the student','The app collects skills, interests and goals before suggesting a career direction.'],
 ['From suggestion to roadmap','Gemini helps turn the inputs into personalized career options and an ordered learning path that students can use to plan their next steps.']]],
 ['Ripple Effect','Freelance work · Leo Joseph Design','I built a portfolio for Leo Joseph Design. Move the pointer or tap the preview to send waves through a field of stars.',[
 ['How it works','I used React and Three.js to build the page. A WebGL shader tracks the height and velocity of the water. Adjacent waves overlap and slowly fade.'],
 ['Fine-tuning the motion','I adjusted how far each ripple travels and how quickly the surface settles so the name stays easy to read. Try the interactive preview above.']]]
]
let current=0
function openBox(el){if(!el.open)el.showModal();el.scrollTop=0;el.querySelector('.close').focus({preventScroll:true})}
function photo(n){current=n;$('#full').src=n?'analytics.jpg':'library.jpg';$('#full').alt=n?'Rewiro progress analytics':'Rewiro sound library';openBox($('#viewer'))}
const demos=[$('#demos .scandemo'),$('#demos .civicdemo')]
function story(n){
 $('#article .pond')?.cleanup()
 demos.forEach(el=>$('#demos').append(el))
 const [title,tag,intro,notes]=cases[n],next=(n+1)%cases.length
 $('#article').innerHTML='<div class="eyebrow">'+tag+'</div><h2 id="storyTitle">'+title+'</h2><p>'+intro+'</p>'+notes.map(([name,detail])=>'<h4>'+name+'</h4><p>'+detail+'</p>').join('')+(n===0?'<div class="photos"><button onclick="photo(0)"><img src="library.jpg" alt="Open library screenshot"></button><button onclick="photo(1)"><img src="analytics.jpg" alt="Open analytics screenshot"></button></div>':'')+'<div class="actions"><a class="primary" target="_blank" rel="noopener" href="'+links[n]+'">'+(n===5?'Open website':n?'Open project':'Google Play')+' ↗</a>'+(n===5?'<a class="plain" href="https://github.com/adi303330/Ripples-effect" target="_blank" rel="noopener">Source code ↗</a>':n==1?'<a class="plain" href="https://github.com/adi303330/Lnmiit-grader" target="_blank" rel="noopener">Source ↗</a>':'')+'<button class="plain" onclick="story('+next+')">Next · '+cases[next][0]+' →</button></div>'
 const introNode=$('#article p')
 introNode.after($('#article .actions'))
 if(n===1||n===2)$('#article .actions').after(demos[n-1])
 if(n===0)$('#article .actions').after($('#article .photos'))
 if(n===5){
   const water=$('.pond').cloneNode(true)
   $('#article .actions').after(water)
   makeRipples(water)
 }
 if(n>=2&&n<5){let hero=$('article#'+['rewiro','scanner','civic','campus','prism'][n]+' .device img').cloneNode()
 hero.className='realshot project'+n;$('#article .actions').after(hero)}
 openBox($('#detail'))
}
function reportAt(n){
 const [name,team]=[['Pothole','Roads'],['Leaking pipe','Water supply'],['Broken streetlight','Electrical maintenance']][n]
 $('#report').innerHTML=name+'<small>Assigned to '+team+'</small>'
 document.querySelectorAll('.map button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n))
}
reportAt(0)
$('#scan').onclick=()=>{
 let b=$('#scan');b.disabled=true;b.textContent='Reading sample…';$('.sheet').classList.add('busy')
 let row=$('#scores').cells
 for(let k=1;k<=4;k++)row[k].textContent='–'
 setTimeout(()=>{let marks=Array.from(document.querySelectorAll('.sheet td+td'),el=>Number(el.textContent));marks.push(marks.reduce((sum,x)=>x+sum,0));marks.forEach((v,k)=>row[k+1].textContent=v)
 $('#result').textContent='Sample row added. Total '+marks[3];b.textContent='Replay sample ↻';b.disabled=false;$('.sheet').classList.remove('busy')},matchMedia('(prefers-reduced-motion:reduce)').matches?0:1100)
}
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target!==d)return;let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()})
document.addEventListener('click',e=>{if(e.target.closest('a,button')&&!e.target.closest('#sound'))ping()})
// The same scroll coordinates drive both renderers. The document owns scrolling.
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px),(max-aspect-ratio:9/10)')
const world=$('#world'),poster=$('#poster'),rig=$('#rig'),orbit=$('#orbit')
const projects=[...document.querySelectorAll('article')],nav=[...document.querySelectorAll('nav a')]
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
let xmouse=0,ymouse=0,scrollFrame=false,sceneDraw=null,assets=[],oldFrame=-1,pose={}
projects.forEach((el,n)=>{
 const link=document.createElement('a')
 link.href='#'+el.id
 link.innerHTML='<small>0'+(n+1)+'</small><img alt="" src="'+el.querySelector('img').getAttribute('src')+'"><strong>'+cases[n][0]+'</strong><span>↗</span>'
 link.onclick=()=>$('#indexDialog').close()
 $('#jump').append(link)
})
function paint(){
 scrollFrame=false
 let h=innerHeight,w=document.documentElement.clientWidth,y=scrollY,m=mobile.matches
 let start=$('#about').offsetTop,work=$('#work').offsetTop,end=$('#contact').offsetTop
 let intro=clamp(y/start),v=smooth((intro-.07)/.86),out=smooth((y-start)/(work-start)),back=smooth((y-end+h)/h)
 let progress=reduce.matches?Math.round(v):v
 let r=world.offsetWidth
 let left=m?w*.5:w*(.698-.422*v+.422*back)
 let top=m?Math.min(start-52-r*.5,($('.intro').offsetTop+$('.intro').offsetHeight+start-48)*.5):start*.502
 top+=(m?start*.766-top:0)*v
 if(m)top-=back*start*.069
 let scale=1-(m?.196:.21)*v+.11*back
 let dock=out*(1-back),compact=!m&&h>610
 let visible=compact||y<work||y>end-h
 if(compact){
  let travel=smooth((out-.02)/.7)*(1-smooth(back))
  left+= (w*.052-left)*travel
  top+=(h-55-top)*travel
  scale+=(102/r-scale)*travel
 }else top-=dock*h*.53
 const edge=smooth((v-.025)/.37)*(1-smooth((v-.56)/.23))
 world.style.maskImage=edge?'radial-gradient(circle at 48% 50%,black '+(76-48*edge)+'%,transparent '+(103-38*edge)+'%)':'none'
 world.style.visibility=visible?'visible':'hidden'
 world.style.transform='translate3d('+left+'px,'+top+'px,0) scale('+scale+')'
 world.style.zIndex=compact&&out>.16&&back<.65?'6':'1'
 $('#indexButton').hidden=!compact||dock<.85
 orbit.style.opacity=smooth((v-.52)*2.2)*(1-back)*(1-out)
 $('.local').style.opacity=$('.scrollhelp').style.opacity=1-smooth(intro*3)
 $('.intro').style.opacity=1-smooth((intro-.09)*2.8)
 $('#about .copy').style.opacity=reduce.matches?1:smooth((intro-.47)*2.6)
 document.body.classList.toggle('dark',y>=start-58&&y<work-58)
 nav.forEach((a,n)=>{let sel=n===(y<start-h*.49?-1:y<work-h*.44?0:y<end-h*.52?1:2);a.classList.toggle('active',sel);a.setAttribute('aria-current',sel?'location':'false')})
 pose={v:progress,back,x:xmouse,y:ymouse,visible,size:compact&&dock>.98?136:r,still:reduce.matches}
 if(sceneDraw)sceneDraw(pose)
 else if(visible)showFrame()
 projects.forEach((el,n)=>{
 let box=el.getBoundingClientRect(),d=(box.top+box.height*.5-h*.5)/h
 if(Math.abs(d)>1.8)return
 let k=reduce.matches?0:clamp(d,-1,1)
 el.querySelector('.device').style.transform='translate3d(0,'+(k*55)+'px,'+(-Math.abs(k)*180)+'px) rotateX('+(-k*16-ymouse*6)+'deg) rotateY('+(k*(n%2?47:-47)+xmouse*9)+'deg)'
 })
}
function showFrame(){
 let wanted=Math.round(48*pose.v),best=-1
 if(!wanted){if(oldFrame!==0)poster.src=assets[0]?.naturalWidth?assets[0].src:baseImage;oldFrame=0;return}
 for(let k=0;k<=48;k++)if(assets[k]?.naturalWidth&&Math.abs(k-wanted)<Math.abs(best-wanted))best=k
 if(best!==oldFrame&&best>=0){poster.src=assets[best].src;oldFrame=best}
}
function redraw(){if(!scrollFrame){scrollFrame=true;requestAnimationFrame(paint)}}
const baseImage=poster.src
async function fallback(){
 let order=[0,48,24,12,36,6,18,30,42,...Array.from({length:49},(_,k)=>k)].filter((x,i,a)=>a.indexOf(x)===i)
 async function loader(){while(order.length){let k=order.shift(),img=assets[k]=new Image();img.src='frames/'+k+'.webp';try{await img.decode();redraw()}catch{}}}
 await Promise.all([loader(),loader(),loader()])
}
function onMove(e){if(e.pointerType==='mouse'&&!reduce.matches){xmouse=e.clientX/innerWidth-.5;ymouse=e.clientY/innerHeight-.5;redraw()}}
addEventListener('pointermove',onMove,{passive:true})
addEventListener('resize',redraw)
addEventListener('scroll',redraw,{passive:true})
document.fonts.ready.then(redraw)
document.querySelectorAll('.exhibit[role=button]').forEach(el=>el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})
nav[1].addEventListener("click",e=>{if(nav[1].classList.contains("active")){e.preventDefault();openBox($("#indexDialog"))}})
paint()
async function startWorld(){
 try{
 let context=rig.getContext('webgl2',{alpha:true,antialias:true})
 if(!context)throw Error('Use rendered frames')
 let {studio}=await import('./scene.js')
 sceneDraw=studio(rig,context,pose)
 rig.addEventListener('webglcontextlost',()=>{sceneDraw=null;rig.hidden=true;poster.hidden=false;fallback()})
 poster.hidden=true
 }catch(err){sceneDraw=null;rig.hidden=true;poster.hidden=false;fallback()}
}
startWorld()

// An offline preview of the client's water effect. The grid solves a damped wave equation.
function makeRipples(button){
 const canvas=button.querySelector('canvas'),ctx=canvas.getContext('2d')
 const W=canvas.width,H=canvas.height,w=W/2,h=H/2
 const surface=document.createElement('canvas');surface.width=w;surface.height=h
 const c=surface.getContext('2d'),image=c.createImageData(w,h),pixels=image.data
 let a=new Float32Array(w*h),b=new Float32Array(w*h)
 let seed=73
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const stars=Array.from({length:390},()=>[rand()*W,rand()*H,.3+rand()**3*1.6])
 const base=new Float32Array(w*h)
 for(let i=0;i<base.length;i++){
  let u=i%w/w,v=Math.floor(i/w)/h
  base[i]=.03+rand()*.016+.26*Math.exp(-13*((u-.18)**2+(v-.22)**2))+.33*Math.exp(-17*((u-.76)**2+(v-.8)**2))
 }
 let active=false,frame=0,until=0,last=0,auto=0,stamp=0
 function drop(u,v,strength){
  const cx=Math.round(u*w),cy=Math.round(v*h)
  for(let y=Math.max(1,cy-7);y<=Math.min(h-2,cy+7);y++)for(let x=Math.max(1,cx-7);x<=Math.min(w-2,cx+7);x++){
   const bump=strength*Math.exp(-((x-cx)**2+(y-cy)**2)/8)
   a[y*w+x]+=bump;b[y*w+x]+=bump*.82
  }
  until=performance.now()+2400
  if(active&&!frame)frame=requestAnimationFrame(tick)
 }
 function step(){
  for(let y=1;y<h-1;y++)for(let i=y*w+1;i<(y+1)*w-1;i++)
   b[i]=(.5*(a[i-1]+a[i+1]+a[i-w]+a[i+w])-b[i])*.982
  let swap=a;a=b;b=swap
 }
 function draw(){
  for(let i=w;i<a.length-w;i++){
   let dx=a[i+1]-a[i-1],dy=a[i+w]-a[i-w],q=(dx*.6+dy)*.94
   let shine=Math.min(1,q*q*2.5+Math.max(0,q)*.4),m=base[i]+Math.abs(dx)*.33
   pixels[4*i]=6+35*m+156*shine;pixels[4*i+1]=9+99*m+196*shine;pixels[4*i+2]=30+156*m+230*shine;pixels[4*i+3]=255
  }
  c.putImageData(image,0,0);ctx.drawImage(surface,0,0,W,H)
  ctx.fillStyle='#e2f9ff'
  for(let [x,y,r] of stars){
   let i=Math.floor(y/2)*w+Math.floor(x/2)
   ctx.globalAlpha=.28+r*.34;ctx.beginPath();ctx.arc(x+(a[i+1]-a[i])*17,y+(a[i+w]-a[i])*17,r,0,Math.PI*2);ctx.fill()
  }
  ctx.globalAlpha=1
 }
 function tick(ms){
  frame=0
  if(!active)return
  if(ms-last>27){
   last=ms
   if(!reduce.matches&&ms>auto){auto=ms+2350;drop(.15+rand()*.7,rand()>.5?.76:.24,7)}
   step();step();draw()
  }
  if(!frame&&(!reduce.matches||ms<until))frame=requestAnimationFrame(tick)
 }
 function splash(e){
  const box=button.getBoundingClientRect()
  drop((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height,e.type==='pointerdown'?10:2.3)
  auto=performance.now()+3500
 }
 button.onpointermove=e=>{if(e.timeStamp-stamp>32){stamp=e.timeStamp;splash(e)}}
 button.onpointerdown=splash
 button.onclick=e=>{if(!e.detail)drop(.5,.48,10)}
 const observer=new IntersectionObserver(entries=>{
  active=entries[0].isIntersecting
  if(active&&!frame)frame=requestAnimationFrame(tick)
 })
 observer.observe(button)
 if(button.closest('dialog')){button.cleanup=stop;$('#detail').addEventListener('close',stop,{once:true})}
 function stop(){active=false;observer.disconnect();cancelAnimationFrame(frame)}
 drop(.72,.69,9);for(let k=0;k<34;k++)step();draw()
}
makeRipples($('#ripple .pond'))
