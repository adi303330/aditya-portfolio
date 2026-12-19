import * as T from './three.js'
import {RoundedBoxGeometry as Round} from './round.js'
export function studio(canvas,context,pose){
const scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,5,-5,.05,90)
const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.setClearColor(0,0)
renderer.setPixelRatio(Math.min(1.8,devicePixelRatio))
let root=new T.Group();scene.add(root);let room=root;let black=0x252536,metal=0x303860,cream=0xffefd2,orange=0xff481b,skin=0xc57e54,hair=0x241d27,wood=0xb66139
function add(g,c,x,y,z,parent=root){let a=new T.Mesh(g,c.isMaterial?c:new T.MeshStandardMaterial({color:c}));parent.add(a);a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;return a}
let B=(x,y,z,w,h,d,c,b=.04,p)=>add(b?new Round(w,h,d,2,b):new T.BoxGeometry(w,h,d),c,x,y,z,p),S=(x,y,z,w,h,d,c,p)=>{let a=add(new T.SphereGeometry(1,24,16),c,x,y,z,p);a.scale.set(w,h,d);return a},C=(x,y,z,w,h,c,f=1)=>add(new T.CylinderGeometry(w,w*f,h,32),c,x,y,z)
let sun=new T.DirectionalLight(0xffe7ce,2.6);sun.position.set(4,9,4);scene.add(sun,new T.HemisphereLight(0xfffaff,0xe8c5cb,1.55));sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sun.shadow.normalBias=.018;sun.shadow.bias=-.0003
B(0,-.105,0,7,.3,5.3,0xe5a96d,.1);B(-.4,.058,.9,4.5,.04,3.1,0x403fc9,.02)
for(let x of [-2.45,2.05]){B(x,1,-.95,.2,2,1.7,black);B(x,.12,-.95,.4,.14,1.95,metal)}
B(-.2,2,-.95,5.4,.21,2.16,wood,.1);B(-.2,2.13,-.38,3.45,.045,.88,metal)
let screens=[]
function panel(x,y,z,w,h,angle){let a=new T.Group();root.add(a);a.position.set(x,y,z);a.rotation.y=angle;B(0,0,0,w,h,.15,black,.07,a);let cv=document.createElement('canvas');cv.width=720;cv.height=440;let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;screens.push([cv.getContext('2d'),tx]);add(new T.PlaneGeometry(w-.11,h-.11),new T.MeshBasicMaterial({map:tx}),0,0,.081,a);B(x,2.52,z,.14,.8,.15,metal);B(x,2.17,z,.82,.1,.44,black)}
panel(-1.35,3.27,-1.38,2.16,1.42,.24);panel(.87,3.27,-1.33,2.16,1.42,-.24)
for(let m=0;m<12;m++)for(let n=0;n<4;n++)B(-1.46+m*.13,2.2,-.62+n*.13,.115,.07,.115,m==0||m==11?orange:cream,.012)
S(.57,2.21,-.34,.14,.09,.22,cream);C(1.9,2.35,-.32,.19,.49,cream);C(1.9,2.598,-.32,.16,.01,hair);add(new T.TorusGeometry(.14,.04,10,24),cream,2.09,2.38,-.32)
for(let l=0;l<3;l++)B(-2.48,2.18+l*.14,-.48,.61,.13,.79,[orange,cream,black][l]).rotation.y=l*.12
let firstChair=root.children.length
C(-.76,.58,1.07,.13,.91,metal)
for(let l=0;l<5;l++){let a=l*1.2566;B(-.76+.43*Math.sin(a),.27,1.07+.43*Math.cos(a),.14,.12,.92,metal).rotation.y=a;S(-.76+.84*Math.sin(a),.17,1.07+.84*Math.cos(a),.12,.12,.12,black)}
B(-.76,1.13,1,1.52,.3,1.38,black,.14);B(-.76,1.97,1.61,1.47,1.64,.28,metal,.14).rotation.x=.12;B(-.76,2.49,1.78,.55,.13,.06,orange)
for(let x of [-1.13,-.39]){B(x,1.45,.45,.57,.47,1.48,black,.2);B(x,.94,-.12,.49,1.12,.47,black,.18);B(x,.37,-.3,.54,.4,.88,cream,.17)}
B(-.76,2.04,.89,1.36,1.42,.91,orange,.36);S(-.76,2.62,1.1,.73,.32,.53,orange)
let arms=[]
for(let x of [-.05]){B(x,2.07,.57,.48,.51,1.05,orange,.21).rotation.x=-.27;arms.push(S(x,1.92,.015,.215,.16,.28,skin))}
let eyes=[];let head=new T.Group();root.add(head);head.position.set(-.76,3.36,.72)
B(0,0,0,1.31,1.37,1.28,skin,.52,head);B(0,.25,.145,1.47,1.25,1.29,hair,.48,head)
for(let l=0;l<10;l++)S(.52*Math.cos(l*.65),.64+.14*Math.sin(l*2),.49*Math.sin(l*.65),.34,.31,.33,hair,head)
for(let s of [-1,1]){eyes.push(S(s*.28,-.07,-.633,.048,.098,.047,black,head));S(s*.68,-.06,0,.14,.2,.15,skin,head);S(s*.737,.04,.02,.16,.422,.38,black,head);S(s*.83,.04,.02,.103,.33,.31,cream,head);S(s*.918,.04,.02,.03,.16,.15,orange,head)}
add(new T.TorusGeometry(.81,.085,12,48,Math.PI),black,0,.12,0,head)
let chair=new T.Group();chair.position.set(-.76,0,1);root.add(chair);root.children.slice(firstChair,-1).forEach(o=>chair.attach(o));chair.rotation.y=-1.78;head.rotation.y=-.79;head.rotation.x=.24;head.rotation.z=.06;chair.position.x-=.18
function plant(x,y,z,f){C(x,y+.36*f,z,.44*f,.7*f,cream,.74);C(x,y+.71*f,z,.41*f,.02,hair);for(let l=0;l<13;l++){let a=l*2.4,h=.5+l%4*.16;let leaf=S(x+Math.sin(a)*.33*f,y+(.66+h*.67)*f,z+Math.cos(a)*.33*f,.16*f,h*f,.087*f,[0x176353,0x498959,0x739c52][l%3]);leaf.rotation.set(.62*Math.cos(a),0,-.62*Math.sin(a))}}
plant(2.77,.04,1.25,1.1);plant(-2.48,2.55,-.46,.48)
// An open corner of the Jaipur studio
const blue=0x4843de,ochre=0xffae28,plaster=0xffdeaf,rose=0xe77546
B(0,2.86,-2.61,7,5.8,.2,plaster,.08)
B(-3.44,2.86,0,.19,5.8,5.35,0xffbe90,.08)
B(-3.44,2.86,2.64,.2,5.79,.08,wood)
B(0,5.76,-2.61,7.03,.1,.23,wood)
B(-3.44,5.75,0,.22,.12,5.35,wood)
for(let l=0;l<8;l++)B(0,.047,-2.3+l*.65,6.76,.002,.012,0xc18051,0)
for(let l=0;l<2;l++)B(-.4,.081,2.17+l*.08,4.35,.006,.026,cream,0)
function print(x,y,z,w,h,rot,paint,parent=root){
 let cv=document.createElement('canvas');cv.width=720;cv.height=440
 let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace
 let plane=add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}),x,y,z,parent);plane.rotation.y=rot;plane.castShadow=false
 let draw=()=>{paint(cv.getContext('2d'));t.needsUpdate=true};draw();return draw
}
function rect(c,col,x,y,w,h,b=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,b);c.fill()}
function dot(c,col,x,y,d){c.fillStyle=col;c.beginPath();c.arc(x,y,d,0,Math.PI*2);c.fill()}
function type(c,col,txt,x,y,size,max=650){c.fillStyle=col;c.font='bold '+size+'px Arial';c.fillText(txt,x,y,max)}
B(-3.30,3.75,.63,.15,3.03,3.06,wood)
print(-3.214,3.75,.63,2.86,2.82,Math.PI/2,c=>{
 let g=c.createLinearGradient(0,0,0,440);g.addColorStop(0,'#7dbde5');g.addColorStop(.7,'#ffddaa');g.addColorStop(1,'#ffa35f');rect(c,g,0,0,720,440)
 dot(c,'#fff0af',260,171,89)
 for(let [x,y] of [[75,145],[545,80],[379,205]])rect(c,'#fff5d9',x,y,125,10,5)
 for(let j=0;j<3;j++)for(let l=0;l<14;l++){
 let x=l*56-8,y=272+j*62+Math.sin(l*3.6+j)*18,col=['#e49372','#ca6352','#943e40'][j];rect(c,col,x,y,60,180)
 if(l%3==1){rect(c,col,x+7,y-44,42,52);dot(c,col,x+28,y-42,21);rect(c,col,x+25,y-75,5,20)}
 for(let k=0;k<3;k++)rect(c,'#ffe2a6',x+6+17*k,y+11,9,18,4)
 }
})
for(let l of [-.8,.63,2.06])B(-3.18,3.75,l,.08,2.92,.066,cream)
B(-3.18,4.46,.63,.08,.065,2.91,cream);B(-3.16,2.28,.63,.43,.12,3.18,wood)
B(-3.15,1.13,1.15,.38,2.12,2.55,wood)
for(let y of [.18,1.15]){B(-2.96,y,1.15,.64,.12,2.59,wood);for(let n=0;n<11;n++){let h=.49+(n*7%5)*.07;B(-2.91,y+h/2+.06,.12+n*.209,.45,h,.175,[cream,orange,blue,ochre,metal][(n+(y>1?2:0))%5])}}
B(-3,2.16,1.15,.68,.12,2.59,wood)
B(-1.38,4.3,-2.25,3.54,.115,.52,wood)
for(let l=0;l<6;l++){let h=.59+l%3*.1;B(-2.72+.17*l,4.36+h/2,-2.23,.16,h,.36,[orange,cream,black,blue,ochre,cream][l])}
plant(-.09,4.36,-2.18,.53)
B(-1.14,4.73,-2.27,.94,.7,.38,black,.09)
const redrawClock=print(-1.14,4.73,-2.07,.81,.49,0,c=>{rect(c,'#282632',0,0,720,440);type(c,'#ffc158',new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'}),43,320,265)})
B(.98,4.69,-2.39,1.65,1.72,.12,black)
print(.98,4.69,-2.32,1.53,1.59,0,c=>{rect(c,'#fff1cf',0,0,720,440);dot(c,'#ff531e',355,165,133);for(let n=0;n<6;n++)rect(c,n%2?'#293f98':'#fff1cf',44,188+22*n,632,16);type(c,'#151a3d','JAIPUR',75,407,105)})
B(2.79,3.22,-2.38,.46,4.27,.14,0xbf6536)
for(let l=0;l<10;l++)B(2.79,1.35+l*.41,-2.28,.36,.16,.14,l%2?cream:ochre)
C(2.68,5.24,-1.23,.028,1.1,black);C(2.68,4.7,-1.23,.17,.23,black);C(2.68,4.38,-1.23,.21,.47,orange,2.7);S(2.68,4.15,-1.23,.19,.16,.19,0xffed99)
const light=new T.PointLight(0xffad3e,3,4);light.position.set(2.54,4,-.97);room.add(light)
for(let s of [-1,1])S(.26*s,-.14,-.625,.108,.043,.025,0xca6846,head)
S(0,-.1,-.65,.09,.09,.074,skin,head)
add(new T.TorusGeometry(.135,.025,8,18,Math.PI),hair,0,-.217,-.639,head).rotation.z=Math.PI
// A little companion
function bot(x,y,z,k,parent){
 let g=new T.Group();parent.add(g);g.position.set(x,y,z);g.scale.setScalar(k)
 B(0,0,0,1.86,1.41,1.18,cream,.37,g);B(0,.01,.5,1.58,1.03,.29,black,.14,g)
 for(let s of [-1,1]){B(.35*s,.07,.663,.16,.34,.06,0x75f5fe,.03,g);S(s*.93,0,0,.19,.36,.36,orange,g);S(s*.46,-.83,0,.32,.2,.4,metal,g)}
 B(0,.85,0,.06,.47,.07,metal,.02,g);S(0,1.14,0,.17,.17,.17,orange,g);return g
}
let buddy=bot(1.92,.65,1.96,.56,room);buddy.rotation.y=.45
for(let [c,t] of screens){
 rect(c,'#1e233c',0,0,720,440)
 if(c==screens[0][0]){for(let l=0;l<11;l++){rect(c,['#fc8755','#88e5cd','#a5aaff'][l%3],46+l%3*44,60+32*l,90+l%4*50,13);rect(c,'#646787',162+l%3*44+l%4*50,60+32*l,125+l%5*27,13)}}
 else{rect(c,'#3852c7',0,0,720,440);type(c,'#ffe8bc','</>',121,325,301)}
 t.needsUpdate=true
}
for(let s of [-1,1]){
 add(new T.TorusGeometry(.23,.021,9,40),black,s*.266,-.04,-.69,head)
 B(s*.26,.24,-.62,.23,.056,.065,hair,.022,head).rotation.z=s*-.15
 B(s*.096,2.43,.419,.038,.32,.038,cream,.016,chair)
}
B(0,-.02,-.69,.083,.038,.033,black,.015,head)
let wave=new T.Group();chair.add(wave);wave.position.set(-.65,2.08,-.40);let handIndex=chair.children.length; B(-.924,2.43,-.40,.49,1.17,.52,orange,.22,chair).rotation.z=.61; S(-1.28,2.97,-.4,.206,.235,.164,skin,chair);for(let a=0;a<4;a++)S(-1.43+a*.099,3.16+(a==1?.05:0),-.4,.057,.157,.08,skin,chair).rotation.z=(1.5-a)*.15;S(-1.08,3.02,-.4,.103,.076,.106,skin,chair);chair.children.slice(handIndex).forEach(o=>wave.attach(o));scene.updateMatrixWorld(true)

// Preserve the world transform as the chair separates from the room.
scene.attach(chair)
const key=new T.DirectionalLight(0xfff7e5,1.1)
key.position.set(-3,6,6);scene.add(key)
const edge=new T.DirectionalLight(0xffcfab,1.5)
edge.position.set(-1,4,-5);scene.add(edge)
const mat=new T.ShadowMaterial({opacity:.14})
const floor=new T.Mesh(new T.PlaneGeometry(8,8),mat)
floor.rotation.x=-Math.PI/2;floor.position.set(-.94,-.04,1);floor.receiveShadow=true
scene.add(floor)
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
let size=-1,last=-100,minute=-1,request=0
function draw(ms){
 request=0
 let {visible,v,back,size:width,x,y,still}=pose
 if(!visible||document.hidden||context.isContextLost())return
 if(!still)request=requestAnimationFrame(draw)
 if(ms-last<24)return
 last=ms
 if(width!==size){size=width;renderer.setSize(size,size,false)}
 if(minute!==new Date().getMinutes()){minute=new Date().getMinutes();redrawClock()}
 const t=still?0:ms/1000,g=ease((v-.16)/.72)
 const a=.635-.47*v+x*.19+Math.sin(t*.65)*.022
 const H=9.35-3.86*v
 Object.assign(cam,{left:-H/2,right:H/2,top:H/2,bottom:-H/2})
 cam.position.set(Math.sin(a)*11-.94*v,7.42-3.67*v-y*.9,Math.cos(a)*11+v)
 cam.lookAt(-.94*v,2.8-.61*v,v);cam.updateProjectionMatrix()
 root.position.y=-9*g;root.visible=g<.85;floor.visible=g>.15
 chair.rotation.y=-1.78-.95*v+.08*Math.sin(t)
 head.rotation.y=-.79+.31*v+x*.35+.04*Math.sin(t*1.3)
 head.rotation.x=.24-.13*v+y*.2+.035*Math.sin(t*2)
 head.rotation.z=.055+.03*Math.cos(t*1.2)
 for(let eye of eyes)eye.scale.y=.098*(1-.94*Math.pow(Math.max(0,Math.cos(1.6*t+2)),190))
 wave.rotation.z=.22*Math.sin(t*6)*(back+.36+.46*Math.cos(.86*t))+.23*Math.sin(4*Math.PI*v)
 buddy.rotation.y=.45+.32*Math.sin(t*1.1)
 buddy.position.y=.65+.035*Math.sin(t*2.5)
 renderer.render(scene,cam)
}
document.addEventListener('visibilitychange',()=>{if(!request)request=requestAnimationFrame(draw)})
draw(performance.now())
return p=>{pose=p;if(!request)request=requestAnimationFrame(draw)}
}
