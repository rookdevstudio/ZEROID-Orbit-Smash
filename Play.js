(()=>{


const $=id=>document.getElementById(id),C=$("scene"),g=C.getContext("2d"),pi=Math.PI,T=2*pi,S=Math.sin,K=Math.cos,r=Math.random
let W,H,u,d,bg
function fill(c){g.fillStyle=c;g.fill()}
function oval(x,y,a,b,c){g.beginPath();g.ellipse(x,y,a,b,0,0,T);fill(c)}
function box(x,y,w,h,b,c){g.beginPath();g.roundRect(x,y,w,h,b);fill(c)}
function grad(x,y,a,b,...c){let t=g.createLinearGradient(x,y,a,b);c.forEach((v,i)=>t.addColorStop(i/(c.length-1),v));return t}
function glow(x,y,a,...c){let t=g.createRadialGradient(x,y,0,x,y,a);c.forEach((v,i)=>t.addColorStop(i/(c.length-1),v));oval(x,y,a,a,t)}
function line(p,c,w=2){g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.lineWidth=w;g.lineCap=g.lineJoin="round";g.strokeStyle=c;g.stroke()}
function star(x,y,a,c){g.beginPath();for(let j=0;j<8;j++){let s=j%2?a*.28:a;g.lineTo(x+s*K(j*pi/4),y+s*S(j*pi/4))}fill(c)}

const worlds=[
['Sunset Bay','#6332cb','#fa528e','#ffbb55','#52238e','#ffdf11','#ff9d00'],
['Neon City','#090a45','#403adb','#ff46ce','#141041','#27ebff','#0081ec'],
['Polar Peak','#175cca','#4ad8ff','#e4faff','#3c5bd7','#9cff39','#02c692'],
['Deep Space','#060522','#342073','#a638d8','#120932','#be70ff','#6323ed'],
['Candy Sky','#784cff','#ff89e9','#ffebcc','#ac53cd','#ff5491','#cf1352']]
let planet=0,skyTime=0
function resize(){
 if(!innerWidth||!innerHeight)return
 d=Math.min(devicePixelRatio||1,2,3840/Math.max(1,innerWidth,innerHeight));u=Math.max(.01,Math.min(innerHeight/840,innerWidth/450));W=innerWidth/u;H=innerHeight/u
 document.documentElement.style.setProperty('--u',u)
 C.width=innerWidth*d;C.height=innerHeight*d
 g.setTransform(d*u,0,0,d*u,C.width/2,C.height/2-420*d*u);sky()
}
function sky(){
 let [name,a,b,c,h]=worlds[planet],seed=42,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let edge=420-H/2
 box(-W/2,edge,W,H,0,grad(0,edge,0,420+H/2,a,b,c,h))
 let sunX=-Math.min(W*.32,320)
 for(let i=0;i<W*.21;i++)star(W*(rand()-.5),rand()*450+edge,1+rand()**4*5,'#fff9')
 glow(sunX,346,295,'#fffbc899','#ffe18000')
 if(planet===3||planet===4){
   g.save();g.translate(sunX,290);g.rotate(-.37)
   oval(0,0,65,65,grad(0,-64,0,65,'#fff0cf','#fa83bf','#652cb7'))
   g.beginPath();g.ellipse(0,0,110,20,0,-.91,pi+.91);g.lineWidth=8;g.strokeStyle='#fff4c8';g.stroke();g.restore()
 }else{
   oval(sunX,357,70,70,grad(0,292,0,428,'#fff8c9','#ffe77d'))
   for(let j=0;j<5;j++)box(sunX-74,362+j*12,148,2+j,0,b+'ac')
 }
 for(let i=0;i<24;i++){
   let x=(rand()-.5)*W,y=206+rand()*234
   if(planet===3)continue
   for(let j=0;j<5;j++)oval(x+rand()*74,y+rand()*6,22+rand()*40,rand()*5+1,'#fff4')
 }
 for(let i=0;i<3;i++){
   let v=470+72*i
   let p=[[-W/2,420+H/2]]
   for(let x=-W/2;x<W/2+130;x+=100){
     let y=v-rand()*107
     p.push([x,y],[x+24,y+34],[x+43,y+28],[x+80,v])
     if(planet===2)poly([[x,y],[x+18,y+26],[x+3,y+17],[x-12,y+31]],'#fff9')
   }
   p.push([W/2+150,420+H/2]);poly(p,grad(0,v-110,0,v+150,h+'98',a+'50'))
 }
 if(planet===0||planet===1){
 for(let layer=0;layer<2;layer++){
   for(let x=-W/2;x<W/2;){
    let w=16+rand()*(32+layer*25),y=(planet===1?420:545)+layer*95-rand()*160
    let col=layer?'#191145':'#512675'
    box(x,y,w,900,1,col+'cf');box(x+3,y-7,w/2,15,1,col+'cf')
    if(rand()>.53){line([[x+w/2,y],[x+w/2,y-29]],col,2);oval(x+w/2,y-29,2,2,'#ffc76a')}
    for(let z=y+7;z<810;z+=10)for(let j=x+4;j<x+w-4;j+=8)if(rand()>.6)box(j,z,4,5,1,rand()>.4?'#fff1a890':'#71daff70')
    if(planet===1)box(x+1,y+1,3,rand()*140,1,rand()>.5?'#ff3ae7':'#32dfff')
    x+=w+rand()*6
   }
 }
 }
 if(planet===0){
  for(let sign of [-1,1]){
   g.save();g.translate(sign*Math.min(W*.51,465),649);g.scale(-sign*1.04,1.04)
   let ink='#211044'
   g.beginPath();g.moveTo(-30,80);g.quadraticCurveTo(-6,-121,40,-195);g.quadraticCurveTo(8,-106,0,80);fill(ink)
   g.translate(39,-191)
   for(let j=0;j<8;j++){
    g.save();g.rotate(j*.71-2.9);g.scale(.68+rand()*.56,.8)
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(44,-45,111,14);g.quadraticCurveTo(69,-7,0,0);fill(ink)
    for(let z=12;z<100;z+=9){let y=-.004*z*(100-z);poly([[z,y],[z+9,y],[z+17,y+17-z*.1]],ink)}
    g.restore()
   }g.restore()
  }
 }
 if(planet===4)for(let j=0;j<52;j++){let x=(rand()-.5)*W,y=480+rand()*200;oval(x,y,75,55,grad(0,y-55,0,y+50,'#fff8f7','#f1c3ff'))}
 box(-W/2,500,W,H,0,grad(0,500,0,850,'#160b3c00','#160b3cdb'))
 bg=document.createElement('canvas');bg.width=C.width;bg.height=C.height;if(C.width&&C.height)bg.getContext('2d').drawImage(C,0,0)
}
function coin(x,y,r,spin=1){
 g.save();g.translate(x,y);g.scale(r/20,r/20)
 let w=6+13*Math.abs(spin)
 oval(-2,3,w,20,'#ba5500');oval(0,0,w,20,grad(0,-20,0,20,'#fffe9e','#ffb700','#ffed68'))
 oval(0,0,w*.78,16,'#dd7300');oval(0,1,w*.7,14,grad(-6,-11,6,12,'#ffc816','#ff9115'))
 g.scale(w/19,1);star(0,0,11,'#fff687');oval(-6,-16,4,1.6,'white');g.restore()
}
const skins=[
 ['Azure',0,'#5dfff9','#079bff','#1025ab'],['Ruby',120,'#ffcabd','#ff2154','#8d0736'],['Lime',240,'#edff88','#77ed07','#087451'],
 ['Striker',420,'#fff','#fffffc','#8f9cb3'],['Dunk',600,'#fff887','#ff8a14','#9d2800'],['Eclipse',800,'#bf9cff','#552089','#120d3e'],
 ['Bubblegum',1050,'#fff4ff','#ff8efb','#be22ad'],['Tiger',1350,'#fff68d','#ffb31c','#c74304'],['Emerald',1750,'#efffec','#00f5a1','#036a66'],
 ['Nova',2200,'#ffdee2','#e81a33','#460c36'],['Disco',2800,'#fff','#8c6cff','#282677'],['Sovereign',3850,'#fffeb3','#ffc316','#af5707']]
function orb(ctx,id,x,y,r,turn=0){
 let t=ctx;t.save();t.translate(x,y);t.scale(r/30,r/30)
 let [name,c1,a,b,c]=skins[id]
 let radial=t.createRadialGradient(-11,-13,0,-3,-4,35)
 ;[a,b,c,b].forEach((z,i)=>radial.addColorStop([0,.49,.89,1][i],z))
 t.beginPath();t.arc(0,0,30,0,T);t.fillStyle=radial;t.fill();t.clip()
 t.save();t.rotate(turn)
 function path(p,color,stroke=0){t.beginPath();p.forEach(([xx,yy])=>t.lineTo(xx,yy));if(stroke){t.strokeStyle=color;t.lineWidth=stroke;t.stroke()}else{t.fillStyle=color;t.fill()}}
 function pent(x,y,r,a,n,col){path(Array.from({length:n},(_,i)=>[x+K(i*T/n+a)*r,y+S(i*T/n+a)*r]),col)}
 function arc(x,y,rx,ry,clr,sw){t.beginPath();t.ellipse(x,y,rx,ry,0,0,T);t.strokeStyle=clr;t.lineWidth=sw;t.stroke()}
 if(id===3){pent(0,0,11,0,5,'#11152d');for(let j=0;j<5;j++){t.rotate(T/5);path([[8,0],[22,0]],'#15223f',1.2);pent(29,0,10,pi,5,'#11152d')}}
 if(id===4){for(let j of [-1,1])arc(j*40,0,26,33,'#371837',2.6);path([[0,-31],[0,31]],'#371837',2.5);path([[-31,0],[31,0]],'#371837',2.5)}
 if(id===5){for(let j=0;j<22;j++)pent(K(j*5)*((j*11)%27),S(j*5)*((j*11)%27),1+j%2,0,4,'#fff');arc(1,0,31,10,'#f08eff',4)}
 if(id===6||id===9){for(let j=0;j<7;j++){t.rotate(T/7);t.beginPath();t.moveTo(0,0);t.quadraticCurveTo(5,27,33,12);t.quadraticCurveTo(12,12,0,0);t.fillStyle=id===6?'#fffafa':'#ffbc1c';t.fill()}}
 if(id===7){for(let j=0;j<11;j++){t.rotate(T/11);path([[30,-5],[30,4],[j%2?7:15,3]],'#241846')}}
 if(id===8||id===10){for(let j=0;j<10;j++){t.rotate(T/10);path([[0,0],[17,-6],[17,6]],id===8?(j%2?'#dbfff780':'#00565550'):'hsl('+j*36+' 95% 67%)');path([[17,-6],[32,0],[17,6]],id===8?'#fff7':'hsl('+j*36+' 95% 53%)')}}
 if(id===11){arc(0,0,21,21,'#9f5005',3);arc(0,0,19,19,'#fffbbc',2);path([[-14,-7],[-6,-2],[0,-13],[6,-2],[14,-7],[10,9],[-10,9]],'#fffed7')}
 t.restore()
 let shade=t.createLinearGradient(-9,-22,7,30);shade.addColorStop(0,'#ffffff38');shade.addColorStop(.56,'#28044200');shade.addColorStop(.88,'#11013b49');shade.addColorStop(1,'#fff3')
 t.fillStyle=shade;t.fillRect(-31,-31,62,62);arc(0,0,29,29,'#ffffff68',1.8)
 t.rotate(-.55);t.beginPath();t.ellipse(-1,-20,10,4.2,0,0,T);t.fillStyle='#fffe';t.fill();pent(12,-16,2,0,12,'#fff')
 t.restore()
}
function iconArt(){
 document.querySelectorAll('#menu canvas').forEach((el,i)=>{
 let t=el.getContext('2d');t.setTransform(2,0,0,2,68,54);t.clearRect(-34,-27,68,54)
 t.shadowColor='#100b3a88';t.shadowOffsetY=4;t.shadowBlur=5
 if(!i){orb(t,db.skin,0,-1,21,.2);return}
 function rect(x,y,w,h,r,c){t.beginPath();t.roundRect(x,y,w,h,r);t.fillStyle=c;t.fill()}
 function stroke(p,c,w){t.beginPath();p.forEach(v=>t.lineTo(...v));t.strokeStyle=c;t.lineCap='round';t.lineWidth=w;t.stroke()}
 t.rotate(i===2?-.12:.11)
 if(i===1){rect(-17,-20,34,41,5,'#44c4ff');t.shadowBlur=t.shadowOffsetY=0;rect(-13,-15,26,32,3,'white');rect(-8,-22,16,9,4,'#ffa820');for(let z of [-6,5]){stroke([[-10,z],[-7,z+3],[-3,z-2]],'#0cbc90',2.8);stroke([[1,z],[8,z]],'#7388ce',2.6)}}
 if(i===2){rect(-19,-10,38,30,4,'#ff357c');t.shadowBlur=t.shadowOffsetY=0;for(let j of [-1,1]){t.beginPath();t.ellipse(j*8,-15,9,5,j*-.6,0,T);t.lineWidth=5;t.strokeStyle='#ffdf3d';t.stroke()}rect(-22,-12,44,10,3,'#ff8097');rect(-5,-12,10,32,1,'#ffda2f')}
 if(i===3){rect(-13,-18,26,28,12,'#ffaf0c');t.shadowBlur=t.shadowOffsetY=0;for(let j of [-1,1])stroke([[j*13,-14],[j*20,-14],[j*19,-6],[j*10,1]],'#ffcc26',4);rect(-4,6,8,11,1,'#ffcf2c');rect(-13,15,26,5,2,'#ffdd2b');rect(-15,-21,30,6,3,'#fff798');stroke([[-7,-12],[-7,-6]],'#fff99b',4)}
 })
}

const D=27,A=T/12,front=pi/2
// Platform silhouettes obtained from the supplied FBX files in Blender
const profiles={"Circle_Shape":[[0,1],[15,1],[30,0.9996],[45,1],[60,0.9996],[75,1],[90,1],[105,1],[120,0.9996],[135,1],[150,0.9996],[165,1],[180,1],[195,1],[210,0.9996],[225,1],[240,0.9996],[255,1],[270,1],[285,1],[300,0.9996],[315,1],[330,0.9996],[345,1]],"Flower_shape":[[0,1],[15,0.8508],[30,0.8505],[45,1],[60,0.8505],[75,0.8508],[90,1],[105,0.8508],[120,0.8505],[135,1],[150,0.8505],[165,0.8508],[180,1],[195,0.8508],[210,0.8505],[225,1],[240,0.8505],[255,0.8508],[270,1],[285,0.8508],[300,0.8505],[315,1],[330,0.8505],[345,0.8508]],"6Cubes":[[0,1],[60,0.9996],[120,0.9996],[180,1],[240,0.9996],[300,0.9996]],"Spike_Shape":[[0,0.9037],[7.5,1],[15,0.9037],[30,0.9034],[45,0.9037],[52.5,1],[60,0.9034],[75,0.9037],[90,0.9037],[97.5,1],[105,0.9037],[120,0.9034],[135,0.9037],[142.5,1],[150,0.9034],[165,0.9037],[180,0.9037],[187.5,1],[195,0.9037],[210,0.9034],[225,0.9037],[232.5,1],[240,0.9034],[255,0.9037],[270,0.9037],[277.5,1],[285,0.9037],[300,0.9034],[315,0.9037],[322.5,1],[330,0.9034],[345,0.9037]],"Square_Sides":[[0,1],[90,1],[180,1],[270,1]]}
const profileNames=Object.keys(profiles)
let shape=0,pieces=[],waves=[]
function model(name){
 let data=profiles[name], profile=[]
 for(let j=0;j<data.length;j++){
   let [a,x]=data[j], [b,y]=data[(j+1)%data.length]
   if(!b)b=360
   let p=[K(a*pi/180)*x,S(a*pi/180)*x],q=[K(b*pi/180)*y,S(b*pi/180)*y]
   profile.push(p)
   for(let k=Math.floor(a/30)*30+30;k<b;k+=30){
     let n=k*pi/180,den=(q[0]-p[0])*S(n)-(q[1]-p[1])*K(n)
     let t=(p[1]*K(n)-p[0]*S(n))/den
     profile.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])
   }
 }
 return profile
}
const models=profileNames.map(model)
function poly(p,c,edge,w=1){
 g.beginPath();for(let v of p)g.lineTo(v[0],v[1]);g.closePath();fill(c)
 if(edge){g.lineJoin="round";g.strokeStyle=edge;g.lineWidth=w;g.stroke()}
}

let coinsFly=[],stageTime=0
const dark=['#433e59','#242336','#242035','#0d0c1c','#706985'],golden=['#ffffc0','#ffe527','#ffbd05','#f67902','#fffdd0']
let pal=golden
function palette(){
 let [,,,,,a,b]=worlds[planet];pal=[a,a,a,b,'#fff9']
}
function project(y,z=0){return 1/(1+(y-base)*.00070-z*.00093)}
function ring(i,y){
 let l=rings[i],m=models[shape],ca=K(l.a),sa=S(l.a),rad=shape===4?146:136
 let side=[],surf=[],shade=project(y)
 let pts=m.map(([x,z])=>{
   let X=(x*ca-z*sa)*rad,Z=(z*ca+x*sa)*rad,k=project(y,Z)
   return [X*k,y+Z*k*.38,Z,X]
 })
 for(let j=0;j<pts.length;j++){
   let p=pts[j],q=pts[(j+1)%pts.length],a=Math.atan2(p[2]+q[2],p[3]+q[3]),sector=Math.floor(((a-l.a+2*T)%T)/A)
   let bad=l.bad.includes(sector),c=bad?dark:l.gold?golden:pal
   let [x,z]=p,[X,Z]=q
   if(x>X)side.push({depth:z+Z,x,z,X,Z,c,bad})
   surf.push({x,z,X,Z,c,bad})
 }
 side.sort((a,b)=>a.depth-b.depth)
 let hh=21*shade
 for(let {x,z,X,Z,c,bad} of side){
  let mid=(z+Z)/2
  let quad=[[x,z],[X,Z],[X,Z+hh],[x,z+hh]]
  poly(quad,grad(0,mid-5,0,mid+hh,c[2],c[3]),c[3],1)
  poly(quad,grad(-155,0,155,0,"#4a0b4b80","#fff2","#50103818","#17044299"))
  line([[x,z+hh-1],[X,Z+hh-1]],"#1c0d413b",2)
  if(bad&&x-X>19&&i===index){let bx=(x+X)/2;for(let t of [-4,4])line([[bx+t-2,mid+14],[bx+t+2,mid+7]],"#ff487f",2.7)}
 }
 let paint=grad(-145,y-25,130,y+30,'#fff9','#fff0','#9006411c')
 for(let {x,z,X,Z,c,bad} of surf){
  let a=[x*.26,y+(z-y)*.26],b=[X*.26,y+(Z-y)*.26],quad=[[x,z],[X,Z],b,a]
  poly(quad,c[0],c[1],1)
  poly(quad,paint)
  line([[x,z],[X,Z]],c[4],2.1)
  if(i===index){
    line([[x,z],a],"#32257c28",1.1)
    if(bad||l.gold){
      let tx=(x+X)*.395,ty=y+(z+Z-2*y)*.395
      if(l.gold)star(tx,ty,5,"#fff")
      else if(Math.abs(x-X)>17)line([[tx-5,ty+1],[tx,ty-2],[tx+5,ty+1]],"#ff4b76",2)
    }
  }
 }
 if(i===index)wetPaint(l,pts,y)
}
// Wet paint is stored in the local coordinate system of the struck plate.
const unit=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-unit(x))**3
let drops=[],intro=0,stageCombo=0,stageFans=0
const finaleTime=2.92
function inkHit(l){
 if(!db.ink||!l)return
 const k=db.skin, skin=skins[k],a=accent()
 let baseColor=timers.ice||timers.rainbow||db.trail?a[2]:skin[3],shine=timers.ice||timers.rainbow||db.trail?a[1]:skin[2]
 if(!db.trail&&!timers.rainbow&&!timers.ice&&k===0){baseColor='#1050ff';shine='#24faff'}
 let ink={stamp:clock,angle:l.a,baseColor,shine,phase:r()*T,arms:[]}
 for(let j=0;j<11;j++){
  let a=(j+r()*.42)*T/11,rad=26+r()*22
  ink.arms.push([a,rad,1.7+r()*3.4])
  if(j<[3,6,10][quality()]){
    let dx=K(a)*(80+r()*130)
    drops.push({t:0,x:K(a)*16,y:base+cam+38+S(a)*5,vx:dx,vy:-95-r()*195,rad:2+r()*4.4,baseColor,shine})
  }
 }
 l.ink??=[];l.ink.push(ink);trim(l.ink,4);trim(drops,18)
}
function wetPaint(l,pts,y){
 if(!db.ink||!l.ink?.length)return
 g.save()
 g.beginPath();for(let [x,b] of pts)g.lineTo(x,b);g.closePath();g.clip()
 for(let mark of l.ink){
  let t=clock-mark.stamp;if(t>=3.25)continue
  let a=l.a-mark.angle,ca=K(a),sa=S(a),z=90*ca,k=project(y,z)
  let size=.42+.58*ease(t/.13)+.12*S(unit(t/.21)*pi)
  g.save();g.globalAlpha=unit((3.25-t)*2.2)*.96
  g.translate(-90*sa*k,y+.38*z*k);g.scale(k*size,k*.38*size);g.rotate(a+mark.phase)
  let {shine,baseColor:c,arms}=mark
  g.beginPath();g.moveTo(19*K(arms[0][0]-.28),19*S(arms[0][0]-.28))
  for(let [b,d,w] of arms){
    let x=K(b),y=S(b),len=19+(d-19)*ease(t/.18)
    g.quadraticCurveTo(17*x-2*y,17*y+2*x,len*x+w*y,len*y-w*x)
    g.quadraticCurveTo((len+w)*x,(len+w)*y,len*x-w*y,len*y+w*x)
    g.quadraticCurveTo(17*x-4*y,17*y+4*x,19*K(b+.28),19*S(b+.28))
  }
  g.closePath();g.lineJoin='round';g.lineWidth=4.5;g.strokeStyle='#28103577';g.stroke()
  g.lineWidth=2;g.strokeStyle=shine;g.stroke();fill(c)
  oval(0,0,21,19,grad(-5,-21,6,17,shine,c,c))
  oval(-7,-11,6,2.7,'#ffffffcc');oval(3,-13,2,2,'#fff')
  for(let [b,d,w] of arms){
    let radius=d+10*ease(t/.21)
    oval(radius*K(b),radius*S(b),w,w*.93,c)
    if(w>3)oval(radius*K(b)-1,radius*S(b)-1,w*.45,w*.32,shine)
  }
  g.restore()
 }
 g.restore()
}
function inkMist(){
 if(!db.ink)return
 for(let d of drops){
  let t=d.t,x=d.x+d.vx*t,y=d.y+d.vy*t+536*t*t
  if(y>base+cam+50&&t>.12)continue
  let a=d.rad*unit((.54-t)*5)
  g.save();g.translate(x,y);g.rotate(Math.atan2(d.vy+1072*t,d.vx))
  oval(0,0,a*1.45,a,d.baseColor);oval(0,-a*.24,a*.85,a*.48,d.shine);oval(a*.26,-a*.45,a*.44,a*.28,'#fff')
  g.restore()
 }
}
let stageScore=0
const powerColors=['#ff8124','#47e4ff','#ffce30','#ff5190','#a8fb4c','#55dbff','#ff75eb','#d99bff','#f3b0ff']
function liveMark(){
 let ok=connected&&$('listen').checked
 box(116,27,94,35,18,'#201142ea')
 oval(132,44,6,6,ok?'#46ffc7':'#ffac41')
 txt(ok?'CHAT ON':connected?'OFF':'WAIT',169,45,12,ok?'#98ffe5':'#ffe084')
}
function voteBanner(y){
 let center=y-6
 let items=[['!sun',sun,'GOLD PLATES','#ffdb55'],['!moon',moon,'2× SCORE','#81edff']]
 g.save();g.translate(0,center)
 box(-151,-67,302,29,15,'#211240e8');txt('VOTE FOR THE NEXT LEVEL',0,-52,15,'#fff')
 for(let i=0;i<2;i++){
   let [cmd,count,label,c]=items[i],x=i?97:-97,share=(count+1)/(sun+moon+2)
   box(x-92,-30,184,62,17,c)
   box(x-90,-28,180,58,16,grad(0,-28,0,30,'#38256d','#190e36'))
   txt(cmd,x-26,-9,22,c)
   txt(count,x+48,-9,17)
   txt(label,x,11,12,'#f3ecff')
   box(x-70,21,140*share,3,2,c)
 }
 g.restore()
}
function waveHud(){
 let boss=level%5===0, area=boss?'GOLD CORE':worlds[planet][0].toUpperCase()
 txt(area+'   •   '+(total-index)+' LEFT',0,149,15,'#fff',4)
 for(let i=0;i<4;i++){
   let x=-91+i*46,frac=unit((index-i*sectionSize)/sectionSize)
   box(x,169,42,7,3,'#251447d9')
   if(frac)box(x,169,Math.max(.5,42*frac),7,3,i===3?'#ffe65b':'#53f6e2')
 }
 let l=rings[index]
 if(l?.armor){
   let N=l.lock?2:3
   box(-78,188,156,29,14,'#301844ee')
   txt(l.lock?'LOCK':'CORE',-39,203,13,'#ffe475')
   for(let i=0;i<N;i++)box(-3+24*i,198,18,10,5,i<l.armor?'#ffe624':'#675276')
 }else if(perk&&index<(perk==='sun'?24:30)){
   box(-94,187,188,28,14,'#211444ed')
   txt(perk==='sun'?'SUN   •   GOLD PLATES':'MOON   •   2× SCORE',0,202,14,perk==='sun'?'#ffcf38':'#65e8ff')
 }
 if(checkpoint>0&&!rush&&toast<=0&&life<=0){
   g.save();g.globalAlpha=unit(checkpoint*3)
   txt(chapter===4?'FINAL WAVE':'WAVE '+chapter+' / 4',0,550,29,'#fff',6);g.restore()
 }
}
function streakHud(){
 let lit=rush>0,N=lit?rushLength:goal(),now=lit?rush:charge
 let glowColor=lit?'#ff782a':boostTime?'#ffe758':'#51fbe0'
 let x=-162,y=237
 g.save();g.translate(x,y)
 if(lit&&quality())glow(0,1,74,'#ffcc4566','#ff490050','#ff530000')
 box(-50,-32,100,70,19,lit?'#ff9634':'#958fed')
 box(-48,-30,96,66,17,grad(0,-30,0,36,lit?'#af272f':'#45287b',lit?'#66172b':'#1c113e'))
 txt(lit?'FIRE RUSH':'STREAK',0,-15,12,lit?'#fff4af':'#e4e4ff')
 txt(lit?now+' LEFT':now+' / '+N,0,6,lit?16:20,'#fff')
 for(let i=0;i<N;i++){
   let len=80/N
   box(-40+i*len,21,len-1.4,7,2,i<now?(lit?'#fff16c':glowColor):'#756898')
 }
 if(boostTime&&!lit){box(-42,41,84,22,11,'#230d41e8');txt('HELP  '+Math.ceil(boostTime)+'s',0,53,12,'#ffe15d')}
 g.restore()
 if(lit){
   g.save();g.translate(0,517)
   let sc=1+.08*ignite/.42;g.scale(sc,sc)
   txt('FIRE RUSH',0,0,34,'#fff883',7)
   txt('SMASH THROUGH',0,30,13,'#fff',4)
   g.restore()
 }else if(charge===N-1&&toast<=0){
   txt('1 MORE TO IGNITE',0,535,22,'#ffe965',5)
 }else if(life>0&&toast<=0){
   g.save();g.globalAlpha=unit(life*4);txt(caption,0,base+133+life*16,26,'#ffec58',6);g.restore()
 }
 if(chain>1){txt('×'+chain,145,239,37,'#fff252',6);txt('COMBO',145,266,14,'#fff',4)}
 if(eventId<0){
   let y=638
   if(!auto&&!playing||toast>0&&rush||total-index<=8&&bonusFlash<=0)return
   g.save();g.translate(0,y)
   let won=rushCount>=3
   box(-133,-16,266,32,15,'#1b103edb')
   if(bonusFlash>0){
    txt('BONUS UNLOCKED   +30',0,1,15,'#ffde35')
   }else{
    txt(won?rushCount+' RUSHES':'3 RUSHES',-79,1,13,'#fff')
    for(let i=0;i<3;i++){
      let x=-15+i*21
      if(i<rushCount)flareStar(x,0,8);else oval(x,0,6,6,'#71639d')
    }
    coin(63,0,10);txt(won?'PAID':'+30',99,1,13,'#ffde52')
   }
   g.restore()
 }
}


function prompts(y,clean){
 if(voteOpen()&&connected){voteBanner(y);return}
 let live=connected&&$('listen').checked
 let phase=(tick+.45)%4.8,n=Math.floor((tick+.45)/4.8)%3
 g.save();g.translate(0,y)
 if(clean){
  let label=!$('listen').checked?'CHAT PAUSED':!connected?'WAITING FOR CHAT':queue.length?queue.length+' IN QUEUE':'TYPE IN CHAT'
  box(-89,-66,178,29,14,'#271349ed');txt(label,0,-50,14,live?'#7affde':'#ffcf6b')
 }
 let h=clean?48:38,w=clean?127:110
 for(let j=0;j<3;j++){
   let id=n*3+j,name=powers[id],col=powerColors[id]
   let shift=unit((phase-j*.055)/.26)
   if(shift<=0)continue
   g.save();g.globalAlpha=shift;g.translate((j-1)*(w+7),10*(1-shift))
   box(-w/2,-h/2,w,h,15,'#140a38ee')
   box(-w/2+2,-h/2+2,w-4,h-6,13,grad(0,-h/2,0,h/2,'#483187','#251449'))
   box(-w/2+14,h/2-6,(w-28)*unit(1-phase/4.8),3,2,col)
   txt('!'+name,0,-1,clean?21:18,col,2)
   g.restore()
 }
 g.restore()
}
// Identity is scoped to the accepted action. Never read an image link from chat text.
const avatarCache=new Map()
const graphemes=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null
function letters(s){return graphemes?Array.from(graphemes.segment(s),v=>v.segment):Array.from(s)}
function screenName(s){
 let val=String(s||'Viewer').slice(0,192).replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim()
 return letters(val||'Viewer').slice(0,32).join('')
}
function portraitURL(src,platform){
 if(typeof src!=='string'||src.length>2048)return ''
 let domains={YouTube:['ggpht.com','googleusercontent.com','ytimg.com'],Kick:['kick.com','kickcdn.com','kick.tv'],Twitch:['jtvnw.net','twitchcdn.net','twitch.tv']}[platform]
 if(!domains)return ''
 try{
  let url=new URL(src)
  if(url.protocol!=='https:'||url.username||url.password||url.port)return ''
  if(domains.some(x=>url.hostname===x||url.hostname.endsWith('.'+x)))return url.href
 }catch{}
 return ''
}
function loadPortrait(src){
 if(!src||typeof Image==='undefined'||!$('names').checked||!$('photos').checked)return null
 let entry=avatarCache.get(src)
 if(entry){avatarCache.delete(src);avatarCache.set(src,entry);return entry}
 let img=new Image()
 img.referrerPolicy='no-referrer';img.decoding='async'
 entry={img,ready:false}
 avatarCache.set(src,entry)
 img.onload=()=>{entry.ready=!!(img.naturalWidth&&img.naturalHeight)}
 img.onerror=()=>{entry.ready=false;if(avatarCache.get(src)===entry)avatarCache.delete(src)}
 img.src=src
 while(avatarCache.size>32)avatarCache.delete(avatarCache.keys().next().value)
 return entry
}
let badge=null,ballotsToShow=[]
function resetBadges(){badge=null;ballotsToShow=[]}
function spotlight(item,seconds){
 let name=screenName(item.user),symbol=letters(name.replace(/^@/,'')||'?')[0].toUpperCase()
 let color=item.cmd==='sun'?'#ffda44':item.cmd==='moon'?'#92d6ff':powerColors[powers.indexOf(item.cmd)]||'#78fcef'
 badge={name,symbol,color,cmd:item.cmd,photo:item.photo||loadPortrait(item.src),age:0,ttl:seconds}
}
function updateBadge(dt){
 if(badge){
  badge.age+=dt
  if(badge.age>=badge.ttl)badge=null
 }
 if((!badge||badge.age>2.4)&&ballotsToShow.length&&voteOpen())spotlight(ballotsToShow.shift(),1.22)
}
function viewerTag(y,item=badge){
 if(!item||!$('names').checked||!$('listen').checked&&item.name!=='HOST')return
 let {name,symbol,color,cmd,age,ttl,photo}=item
 let appear=ease(age/.16),fade=unit((ttl-age)/.18)
 if(!appear||!fade)return
 g.save()
 let font='bold 17px "Segoe UI","Nirmala UI",Arial,sans-serif'
 g.font=font
 let chunks=letters(name),cut=false
 while(chunks.length>1&&g.measureText(chunks.join('')+(cut?'…':'')).width>133){chunks.pop();cut=true}
 let display=chunks.join('')+(cut?'…':''),width=Math.min(199,Math.max(152,66+g.measureText(display).width))
 let x=-width/2,cy=Math.max(211,y-(rush?162:radius()+52))
 if(!win&&rings[index]?.armor)cy=Math.max(cy,251)
 g.translate(0,cy-9*(1-appear));g.globalAlpha=appear*fade
 let pop=.84+.16*appear+.05*S(pi*unit(age/.3));g.scale(pop,pop)
 poly([[-9,24],[9,24],[0,34]],color)
 box(x-2,-26,width+4,55,26,'#17083099')
 box(x-1,-27,width+2,53,26,color)
 box(x+1,-25,width-2,49,24,grad(0,-25,0,24,'#342069','#15112f'))
 let px=x+26
 oval(px,0,20,20,'#fff')
 oval(px,0,18.5,18.5,grad(px-17,-17,px+17,18,color,'#5b23b7'))
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='white';g.font='900 18px "Segoe UI","Nirmala UI",Arial'
 g.fillText(symbol,px,0,29)
 if(photo?.ready&&$('photos').checked){
  let img=photo.img,sw=img.naturalWidth,sh=img.naturalHeight,k=Math.min(sw,sh)
  g.save();g.beginPath();g.arc(px,0,18.5,0,T);g.clip()
  try{g.drawImage(img,(sw-k)/2,(sh-k)/2,k,k,px-19,-19,38,38)}catch{photo.ready=false}
  g.restore()
 }
 g.textAlign='left';g.font=font;g.fillStyle='#fff'
 g.fillText(display,x+53,-8,width-62)
 g.font='italic 900 13px Arial';g.fillStyle=color
 g.fillText('!'+cmd.toUpperCase()+(['sun','moon'].includes(cmd)?'  VOTE':''),x+53,10,width-62)
 box(x+49,20,Math.max(1,(width-74)*unit(1-age/ttl)),2,1,color)
 g.restore()
}
function hostPower(){
 if($('names').checked)return
 let c=powerColors[powers.indexOf(lastPower)]||'#fff'
 box(-78,557,156,36,18,'#271442ed')
 txt('!'+lastPower.toUpperCase(),0,576,19,c)
}

// Checkered landing deck below the final plate.
const runout=1.95,landAt=.48
let fallFrom=0,deckStart=0,preview=0
function racingFlag(side,t){
 g.save();g.scale(side,1);g.translate(144,-10);g.rotate(.095+.035*S(4*clock))
 line([[0,0],[0,-182]],'#1a1246',7);line([[-1,0],[-1,-182]],'#f0f8ff',3)
 oval(0,1,11,5,'#100c27');oval(0,-183,6,6,'#ffc732');star(0,-185,5,'#fff')
 function pt(i,j){return [i*8.4,-177+j*8.4+S(i*.78-clock*7+side)*3*i/6+j*i*.068]}
 for(let i=0;i<7;i++)for(let j=0;j<5;j++){
  let col=(i+j)%2?'#1b1630':'#ffffff'
  poly([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],col,col,.6)
 }
 for(let j of [0,5])line(Array.from({length:8},(_,i)=>pt(i,j)),j?'#53fbef':'#ffcf36',2)
 g.restore()
}
function finishDeck(y,s,t=-1){
 let hit=t>=landAt,now=hit?t-landAt:0
 g.save();g.translate(0,y);g.scale(s,s)
 if(quality())glow(0,17,233,hit?'#fff892aa':'#66fbff77','#533df04d','#ab73ff00')
 for(let j of [-1,1])racingFlag(j,t)
 function slab(h,col){oval(0,h,181,62,col)}
 slab(40,'#220f46');slab(35,'#3feeff')
 box(-181,0,362,31,1,'#251654');slab(31,grad(-180,0,180,0,'#352780','#0b0b25','#412489'))
 slab(12,'#bf6600');slab(7,'#f7a107');slab(3,'#fff78d')
 slab(0,grad(0,-62,0,60,'#ffa405','#fff4a0','#ffbf12','#ff8b00'))
 g.save();g.scale(1,.343)
 oval(0,0,169,169,'#17132f')
 for(let j=0;j<4;j++){
  let r=165-j*18
  for(let i=j%2;i<40;i+=2){
   let a=i*T/40,b=(i+1)*T/40
   g.beginPath();g.arc(0,0,r,a,b);g.arc(0,0,r-18,b,a,true);g.closePath();fill('#fff')
  }
 }
 oval(0,0,95,95,'#fff275');oval(0,0,89,89,'#ad5906')
 oval(0,0,84,84,grad(0,-84,0,84,'#fffbd1','#ffa511','#fff09a'))
 for(let j=0;j<12;j++){let a=j*T/12+clock*.6;star(K(a)*71,S(a)*71,8,'#fff')}
 if(hit){
  let f=unit(now/.52);g.globalAlpha=1-f;g.beginPath();g.arc(0,0,34+178*ease(f),0,T);g.strokeStyle='#fff';g.lineWidth=13*(1-f)+1;g.stroke()
 }
 g.restore()
 for(let j=0;j<18;j++){
  let a=(j+.5)*pi/18,x=176*K(a),v=21+61*S(a)
  if(Math.abs(x)>80)oval(x,v,4,4,(j+Math.floor(clock*7))%3?'#ffd545':'#fff')
 }
 box(-76,59,152,42,15,'#160b36')
 box(-75,56,150,41,14,'#ffcf24');box(-72,59,144,35,11,'#221044')
 txt('FINISH',0,78,23,'#fff')
 for(let dir of [-1,1])star(dir*58,76,8,'#ffdf25')
 g.restore()
}
function finishFlight(t,origin,deckY){
 let hit=t>=landAt,u=t-landAt
 let py=deckY-(deckY-(base+33))*ease(t/.93)
 let height=0
 if(u>=0&&u<.65){let f=u/.65;height=98*4*f*(1-f)}
 else if(u>=.65&&u<1.05){let f=(u-.65)/.4;height=32*4*f*(1-f)}
 let rad=radius(),sink=hit?Math.max(0,...[0,.65,1.05].map(h=>u>=h?.27*unit(1-(u-h)/.14):0)):0
 let ground=py+5,cy=hit?ground-height-rad*(1-sink):origin+(ground-rad-origin)*(t/landAt)**2
 let retraction=unit(t/.46)
 if(retraction<1)rod(base-(base+H/2+120)*ease(retraction),41,420-H/2)
 finishDeck(py,1,t)
 if(hit){
  let slow=ease(u/.29)
  g.save();g.globalAlpha=unit(u*8);g.translate(0,214-28*slow)
  txt('LEVEL '+level,0,-30,17,'#fff',4)
  txt('FINISH!',0,14,52+6*S(pi*slow),'#ffdf22',8)
  g.restore()
 }
 for(let dir of [-1,1]){
  let f=unit(u/.38),edge=147*dir
  if(f<1){
   let loose=edge*ease(f),d=46*S(f*pi)
   let ribbon=[[edge,py-52],[loose,py-41+d],[loose,py-23+d],[edge,py-34]]
   poly(ribbon,'#fb2252','#fff3df',1.7)
   for(let j=0;j<6;j++){
    let x=edge+(loose-edge)*(j+.5)/6,z=py-43+(11+d)*(j+.5)/6
    if(f<.67)line([[x-3,z+4],[x+3,z-4]],'#fff9bd',3)
   }
  }
  if(hit)for(let j=0;j<[12,27,45][quality()];j++){
   let a=u-(j%9)*.041
   if(a<0||a>1.12)continue
   let x=dir*(146+((j*59)%255-162)*a),y=py-20-(305+j*31%460)*a+650*a*a
   g.save();g.globalAlpha=unit((1.12-a)*4);g.translate(x,y);g.rotate(a*9+j)
   let c=['#ff457f','#4fffff','#fff167','#9dff34','#fff'][j%5]
   if(j%5===1)star(0,0,7,c);else box(-4,-3,9,3+4*Math.abs(S(13*a+j)),1,c)
   g.restore()
  }
 }
 oval(0,ground,Math.max(9,rad-height*.145),7,'#5c260578')
 g.save();g.translate(0,cy);g.scale(1+sink*.7,1-sink)
 glow(0,0,rad*1.55,'#ffef75','#ffe67b99','#fff0')
 orb(g,db.skin,0,0,rad,spin+3*t);g.restore()
 return cy
}
function previewFinish(){
 if(home||eventId>=0){note('Preview is available in Auto Play or Manual');return}
 if(paused||popup||win||intro||preview)return
 preview=runout;held=false;$('panel').hidden=true
}

// Completion sequence is on its own clock so speed boosts never skip the reward.
function flareStar(x,y,size,fillColor){
 g.save();g.translate(x,y);g.scale(size/20,size/20);let p=[]
 for(let j=0;j<10;j++){let a=j*pi/5-pi/2,h=j%2?10.3:20;p.push([K(a)*h,S(a)*h])}
 poly(p.map(([x,y])=>[x,y+3]),'#b54d07','#39164a',5)
 poly(p,fillColor||grad(0,-20,0,20,'#ffffcf','#ffd419','#ff8b00'),'#fffada',2)
 poly([[0,-18],[-3,-6],[0,0],[3,-6]],'#fffda2')
 g.restore()
}
function celebration(){
 let t=finaleTime-win,q=quality()
 let shade=ease(t/.42)
 g.save()
 g.globalAlpha=shade*.88;box(-W/2,420-H/2,W,H,0,grad(0,60,0,780,'#241453','#471a94','#241553'))
 g.globalAlpha=shade*.26;g.save();g.translate(0,322);g.rotate(.32*t)
 for(let j=0;j<16;j++){
  g.rotate(T/16);poly([[0,0],[620,-54],[620,54]],grad(0,0,600,0,'#fff7aa','#fd8aff00'))
 }
 g.restore()
 g.globalAlpha=shade
 glow(0,306,211,'#ffeda6','#fc7d7844','#ff8b0000')
 const cols=['#46faff','#ffd233','#ff6196','#8dffbc','#fff9e9']
 for(let i=0;i<[1,4,7][q];i++){
   let z=(t-.04-i*.32)/.92
   if(z<0||z>=1)continue
   let x=(i%2?1:-1)*(117+(i*47)%70),y=132+((i*119)%415)
   for(let j=0;j<17;j++){
    let a=j*T/17+i,d=(j%2?74:102)*ease(z),u=K(a),v=S(a),b=y+50*z*z
    g.globalAlpha=(1-z)**1.4
    line([[x+u*d,b+v*d],[x+u*d*.79,b+v*d*.79]],cols[i%5],2.8)
    if(j%3===0)star(x+u*d,b+v*d,6*(1-z),'white')
   }
 }
 for(let i=0;i<[28,62,102][q];i++){
    let f=(i*.618+t*(.32+(i%6)*.019))%1
    let x=(i*73.68%Math.min(W,1120))-Math.min(W,1120)/2+23*S(i+7*t)
    g.save();g.globalAlpha=shade*(Math.abs(x)<120?.42:.95);g.translate(x,420+H*(f-.5));g.rotate(i+5*t)
    box(-4,-3,9,1+6*Math.abs(K(i+8*t)),1,cols[i%5]);g.restore()
 }
 g.globalAlpha=shade
 let lift=unit(t/.52),y=base+13-102*ease(lift)-45*S(lift*pi)+5*S(6*t)
 g.save();g.translate(0,y)
 let sz=1+.07*S(4*t)
 for(let n of [-1,1]){
  g.save();g.scale(n,1);g.translate(-38*(1-shade),0)
  for(let j=0;j<3;j++){
   let y=-38+20*j,x=113-j*14
   poly([[39,y+11],[x,y-6],[x-13,y+14],[42,y+30]],grad(0,y,0,y+23,'#fffddd','#ffcf25','#f7770b'),'#70313c',2)
  }
  g.restore()
 }
 oval(0,4,67,67,'#962e3b');oval(0,0,67,67,grad(0,-68,0,68,'#fffedd','#ffbe03','#fff480','#ff9300'))
 oval(0,0,57,57,'#371568');oval(0,0,54,54,grad(-45,-45,40,46,'#fff5f2','#ff64b4','#5729cc'))
 orb(g,db.skin,0,0,26+20*lift,spin+3*t)
 for(let i=0;i<6;i++){let a=t*1.8+i*T/6;star(61*K(a),61*S(a),sz*(4+2*S(i+9*t)),'#fff')}
 for(let j=-1;j<=1;j++){
  let f=unit((t-.35-.14*(j+1))/.36)
  if(f>0)flareStar(j*51,-68+14*Math.abs(j)-13*S(pi*f),(.04+ease(f)+.23*S(f*pi))*(j===0?31:23))
 }
 g.restore()
 g.save();let h=unit((t-.12)/.46);g.translate(0,398+50*(1-h)**2);g.globalAlpha=h;let pop=.6+.4*ease(h)+.09*S(h*pi);g.scale(pop,pop)
 txt('LEVEL '+level,0,-21,23,'#ffffff',6)
 txt(level%5===0?'CORE CRUSHED!':'CLEARED!',0,26,level%5===0?40:59,'#ffdd23',9)
 g.restore()
 g.globalAlpha=unit((t-.48)/.28)
 let top=494+30*(1-ease((t-.45)/.4))
 box(-170,top-20,340,87,24,'#ffffff66');box(-168,top-18,336,83,23,'#251350')
 coin(-127,top+12,15,K(t*7));txt('+'+Math.floor(levelCoins*ease((t-.5)/.8)), -86,top+13,22,'#ffe441')
 txt('×'+stageCombo,12,top+13,22,'#62ffda')
 txt('+'+Math.max(0,score-stageScore).toLocaleString('en-US'),109,top+13,18,'#fff')
 for(let [x,label] of [[-100,'COINS'],[12,'COMBO'],[109,'POINTS']])txt(label,x,top+43,12,'#bdb7ff')
 let next=worlds[db.world<0?level%5:db.world][0].toUpperCase()
 g.globalAlpha=unit((t-.98)/.32)
 txt('NEXT   '+(level+1)+'   /   '+next,0,617,18,'#fdfbff',4)
 box(-117,645,234,8,4,'#130b42');box(-117,645,Math.max(2,234*unit((t-1)/1.64)),8,4,'#68ffd4')
 if(sun+moon)txt(winner()?winner().toUpperCase()+' WINS   •   '+Math.max(sun,moon)+' VOTES':'TIED VOTE   •   NO BONUS',0,695,17,'#ffe885',4)
 else if(stageFans>0)txt(stageFans+' CHAT BOOST'+(stageFans===1?'':'S'),0,695,15,'#ffe885',4)
 if(eventId<0)txt(rushCount+' RUSHES'+(rushCount>=3?'   •   +30 BONUS':''),0,582,14,'#9dffed',4)
 g.restore()
}
function transition(){
 if(!intro&&(!win||win>.39))return
 let t=win?1-unit(win/.39):1+unit(1-intro/.42)
 let dist=W+H*.24+100,mid=dist*(t-1)
 g.save();g.translate(mid,420);g.transform(1,0,-.2,1,0,0)
 let left=-dist*.5,top=-H*.5-2
 box(left,top,dist,H+4,0,grad(0,top,0,-top,'#6126ed','#b339ff','#4437dc'))
 for(let side of [-1,1]){
  box(side*(dist*.5-27)-8,top,16,H+4,0,'#5affde')
  box(side*(dist*.5-44)-2,top,4,H+4,0,'#fff')
 }
 txt('ZEROID',0,0,54,'white',6)
 g.restore()
}
function rod(y,w,from){
 let c=grad(-w,0,w,0,'#796baf','#b9b0dd','#fff','#fff','#e4dcff','#9f92c8','#8279b3')
 box(-w,from,w*2,y-from,0,c)
 oval(0,y,w,w*.34,c)
}
function tower(){
 let y=base+cam
 let end=Math.min(total,index+Math.ceil((H/2+480-y)/D)+1)
 let deck=y+(total-index)*D+112
 if(!home&&eventId<0&&deck<420+H/2+221){
  rod(deck,34,420-H/2)
  finishDeck(deck,Math.max(.73,1-(total-index-1)*.016))
 }else rod(H/2+460,34,420-H/2)
 for(let i=end-1;i>=index;i--)ring(i,y+(i-index)*D)
 if(index<total){
  oval(0,y,54,19,"#3818503d")
  debris(false);rod(y,41,420-H/2)
  box(-41,y-83,82,83,0,grad(0,y-83,0,y,'#7043b300','#7043b332'))
  crack(y,rings[index])
  let shadow=Math.max(7,radius()-alt*.12)
  g.save();g.globalAlpha=Math.max(.12,.59-alt*.003)
  oval(0,y+38,shadow,shadow*.30,'#190c3d')
  if(rush)oval(0,y+37,shadow*1.2,9,accent()[1])
  g.restore()
 }
 if(!home){
  for(let j=0;j<Math.min(14,total-index);j++){
    let l=rings[index+j]
    if(l.coin){let z=y+j*D;coin(158*project(z)+11*S(j*.23),z+18,14*project(z),K(clock*5+j*.5))}
  }
 }
}
// Impact system. Mesh vertices are measured in the original plate's XZ plane.
const effects=[
 ['Skin sync','#58e7ff','#1984ff','#ffffff'],
 ['Solar','#ffb523','#ff4206','#fffdaa'],
 ['Glacier','#58ffff','#0070ff','#efffff'],
 ['Plasma','#80ff96','#00b97f','#ffff9b'],
 ['Nebula','#fd89ff','#6d21ff','#ffe6ff'],
 ['Prism','#ff85ec','#6623ff','#faffff']
]
const trim=(a,n)=>{if(a.length>n)a.splice(0,a.length-n)}
let sparks=[],ripples=[],puffs=[],trail=[],flare=0,sting=0,kick=0,spin=0,impactY=0,launch=0,slow=0,rollSpeed=1,trailSample=0,heat=0
function quality(){return [0,1,2].includes(db.detail)?db.detail:2}
function accent(){
 if(rush>0)return effects[1]
 if(timers.ice)return effects[2]
 if(timers.rainbow||db.trail===5)return ['Prism','hsl('+((clock*240)%360)+' 100% 65%)','hsl('+((clock*240+90)%360)+' 100% 48%)','#fff']
 if(db.trail>0&&effects[db.trail])return effects[db.trail]
 return ['Skin',skins[db.skin][2],skins[db.skin][3],'#fff']
}
function zeroEffects(){
 drops=[];intro=0
 pieces=[];waves=[];sparks=[];puffs=[];ripples=[];trail=[]
 flare=sting=kick=launch=slow=heat=trailSample=0
 spin=0;rollSpeed=1
}
function contact(kind,y){
 let q=quality(),red=kind==='hurt',mild=kind==='tap',strong=['rush','core','blast','win'].includes(kind)
 let clr=red?'#ff3150':kind==='gold'||kind==='core'?'#ffcf22':accent()[1]
 impactY=y+38
 let power=red?1.2:strong?1:mild?.24:.58
 flare=Math.max(flare,power)
 if(red)sting=.4
 if(!mild){kick=Math.max(kick,power);rollSpeed=4.5+Math.min(6,chain*.5)}
 if(strong&&!rush||red)slow=Math.max(slow,red?.14:.09)
 if(!mild||q>0)ripples.push({x:0,y:impactY,c:clr,age:0,power})
 if((strong||red)&&q===2)ripples.push({x:0,y:impactY,c:'#fff8da',age:-.065,power:power*.72})
 let amount=Math.round((3+q*6)*power)
 for(let j=0;j<amount;j++){
  let a=pi*(j+.35+r()*.5)/amount,vel=135+r()*(strong?465:280)
  sparks.push({x:(r()-.5)*35,y:impactY-6+r()*11,vx:K(a)*vel,vy:-S(a)*vel*(.45+r()*.57),age:0,life:.15+r()*.28,col:j%3?clr:'#fffadb',size:.85+r()*1.75})
 }
 if(q&&!mild)for(let j=0;j<(strong?6:3);j++)puffs.push({x:(r()-.5)*74,y:impactY+5,vx:(j%2?1:-1)*(100+r()*130),vy:-35-r()*118,t:0,sz:10+r()*15})
 trim(sparks,[26,48,78][q]);trim(puffs,16);trim(ripples,6)
}
function shatter(l,y){
 let hard=!!rush||timers.boom>0,goal=index===total,q=quality()
 contact(goal?'win':hard?'rush':l.gold?'gold':'normal',y)
 // Combine adjacent, identically coloured sectors. A break never crosses a hazard boundary.
 let m=models[shape],rad=shape===4?146:136,ca=K(l.a),sa=S(l.a)
 let dirs=m.map(([x,z])=>[rad*(x*ca-z*sa),rad*(z*ca+x*sa)])
 let sectors=Array.from({length:12},()=>[])
 for(let j=0;j<m.length;j++){
  let [x,z]=m[j],a=(Math.atan2(z,x)+T)%T
  let k=Math.floor((a+.000001)/A)%12
  sectors[k].push(dirs[j])
 }
 let chunks=[],step=q===0?3:hard?2:shape===4?3:2
 for(let i=0;i<12;){
  let n=1,bad=l.bad.includes(i)
  while(i+n<12&&n<step&&l.bad.includes(i+n)===bad&&(!q||r()>.14))n++
  let rim=sectors.slice(i,i+n).flat()
  rim.push(sectors[(i+n)%12][0])
  let p=rim[0],e=rim[rim.length-1]
  let inner=[e[0]*.31,e[1]*.31],back=[p[0]*.31,p[1]*.31]
  let pts=[...rim,inner,back]
  let a=l.a+(i+.5*n)*A,dx=K(a),dz=S(a),force=1+.34*dz
  let cx=dx*84,cz=dz*84,sgn=dx<0?-1:1
  let speed=(145+r()*130)*(hard?1.3:1)
  let c=bad?dark:l.gold?golden:pal
  chunks.push({points:pts.map(([x,z])=>[x-cx,z-cz]),x:cx,z:cz,y:y+10,
    vx:dx*speed+sgn*(57+53*force),vz:dz*speed*.62,vy:-(210+r()*180)*(hard?1.26:1)*force,
    age:0,life:.44+r()*.21,rx:0,ry:0,rz:0,wx:(r()-.5)*14,wy:(r()-.5)*8,wz:sgn*(2.2+r()*6.3),
    delay:(1-dz)*.024,c,side:bad?'#121023':l.gold?'#bb5506':worlds[planet][6],hot:hard})
  i+=n
 }
 pieces.push(...chunks);trim(pieces,[13,25,38][q])
}
function shards(t){
 let old=heat
 heat+=((rush||home?1:0)-old)*(1-Math.exp(-13*t))
 flare=Math.max(0,flare-t*6.2);kick=Math.max(0,kick-t*5.5);sting=Math.max(0,sting-t)
 slow=Math.max(0,slow-t);launch=Math.max(0,launch-t)
 spin+=t*(rollSpeed+Math.min(4,Math.abs(v)*.005))
 rollSpeed+=(.9-rollSpeed)*(1-Math.exp(-7*t))
 for(let p of pieces){
  p.age+=t;if(p.age<p.delay)continue
  p.x+=p.vx*t;p.y+=p.vy*t;p.z+=p.vz*t;p.vy+=1120*t
  p.rx+=p.wx*t;p.ry+=p.wy*t;p.rz+=p.wz*t
 }
 pieces=pieces.filter(p=>p.age<p.life&&Math.abs(p.x)<W/2+120)
 pieces.sort((a,b)=>a.z-b.z)
 for(let s of sparks){s.age+=t;s.x+=s.vx*t;s.y+=s.vy*t;s.vy+=850*t}
 sparks=sparks.filter(s=>s.age<s.life)
 for(let p of puffs){p.t+=t;p.x+=p.vx*t;p.y+=p.vy*t}
 puffs=puffs.filter(p=>p.t<.34)
 for(let w of ripples)w.age+=t
 ripples=ripples.filter(w=>w.age<.34)
 for(let w of waves)w.t+=t
 waves=waves.filter(w=>w.t<.44);trim(waves,8)
 trailSample+=t
 let rate=chain>0?118:0
 if(rush)rate=685
 for(let p of trail){p.age+=t;p.y-=t*rate}
 trail=trail.filter(p=>p.age<.185)
 if(trailSample>=.012&&!win){
  let color=accent()
  trail.push({y:ballY(),age:0,color:color[1],edge:color[2]})
  trailSample=0
 }
 trim(trail,16)
}
function chunk(p){
 let age=Math.max(0,p.age-p.delay),fade=Math.min(1,(p.life-p.age)*5.8)
 let size=fade*(.46+.54*Math.exp(-6*age))
 let cx=K(p.rx),sx=S(p.rx),cy=K(p.ry),sy=S(p.ry),cz=K(p.rz),sz=S(p.rz)
 let lo=[],hi=[],faces=[]
 function vertex(x,y,z){
   let X=x*cy+z*sy,Z=z*cy-x*sy
   let Y=y*cx-Z*sx,z1=Z*cx+y*sx
   let x1=X*cz-Y*sz,y1=Y*cz+X*sz
   let depth=p.z+z1*size,k=1/Math.max(.61,1+(p.y-base)*.00070-depth*.00093)
   return [(p.x+x1*size)*k,p.y+(y1*size+depth*.38)*k,depth-y1*.38]
 }
 for(let [x,z] of p.points){lo.push(vertex(x,10,z));hi.push(vertex(x,-10,z))}
 function face(polyPts,paint,outline){
  let cross=0,sum=0
  for(let j=0;j<polyPts.length;j++){let a=polyPts[j],b=polyPts[(j+1)%polyPts.length];cross+=a[0]*b[1]-a[1]*b[0];sum+=a[2]}
  if(cross>0)faces.push({arr:polyPts,paint,outline,dist:sum/polyPts.length})
 }
 face(hi,p.c[0],p.c[4]);face(lo.slice().reverse(),p.c[3],p.side)
 for(let j=0;j<hi.length;j++){
   let k=(j+1)%hi.length
   face([hi[k],hi[j],lo[j],lo[k]],j===hi.length-2?p.side:j%2?p.c[3]:p.side,p.c[3])
 }
 faces.sort((a,b)=>a.dist-b.dist)
 g.save()
 g.globalAlpha=fade*(age>.07&&Math.abs(p.x)<57?.54:1)
 for(let o of faces){
   let paint=o.paint
   if(quality()&&o.arr.length>=4){
     let y0=Infinity,y1=-Infinity,x0=Infinity,x1=-Infinity
     for(let [x,y] of o.arr){y0=Math.min(y,y0);y1=Math.max(y,y1);x0=Math.min(x,x0);x1=Math.max(x,x1)}
     paint=grad(x0,y0,x0+(x1-x0)*.33,y1,p.c[0],o.paint,p.c[3])
   }
   poly(o.arr,paint,o.outline,.8)
   if(quality()&&o.arr!==hi){
     g.save();g.globalAlpha*=.16+.21*Math.abs(sx);poly(o.arr,'#180833');g.restore()
   }
 }
 if(p.hot&&age<.15&&quality()>0){g.globalAlpha*=.42*(1-age/.15);poly(hi,'#fff8b9')}
 g.restore()
}
function crack(y,l){
 if(!l||!l.armor||l.armor===(l.lock?2:3))return
 g.save();g.translate(0,y+32);g.scale(1,.39)
 for(let j=0;j<(l.armor===2?4:8);j++){
   let sgn=j%2?1:-1,h=(j*11)%17
   let p=[[0,0],[sgn*15,h-6],[sgn*22,2-h],[sgn*(36+j*4),8-h*1.45],[sgn*(52+j*4),-8+h*.8]]
   line(p,'#bd4d06',5);line(p,'#fffac9',2)
 }
 g.restore()
}
function debris(frontLayer){
 for(let p of pieces)if((p.z>=0)===frontLayer)chunk(p)
 if(!frontLayer)return
 g.save()
 for(let p of puffs){
   g.globalAlpha=.24*(1-p.t/.34)
   oval(p.x,p.y,p.sz*(.7+3*p.t),p.sz*(.52+2*p.t),'#fffde6')
 }
 g.globalAlpha=1
 if(quality()&&flare>0){
   g.globalAlpha=Math.min(.67,flare*.72)
   glow(0,impactY,95*flare,'#fffdf5','#ffe78f88','#fff0')
 }
 function ripple(w,t,power){
   if(t<0||t>=1)return
   let f=1-(1-t)**3,rad=19+145*f*power
   g.globalAlpha=(1-t)**1.4*.93
   g.beginPath();g.ellipse(w.x,w.y,rad,rad*.34,0,0,T)
   g.strokeStyle=w.c;g.lineWidth=(1-t)*4+1;g.stroke()
 }
 for(let w of ripples)ripple(w,w.age/.34,w.power)
 for(let w of waves)ripple(w,w.t/.44,1.26)
 for(let s of sparks){
   let f=1-s.age/s.life;g.globalAlpha=Math.min(1,2*f)
   line([[s.x,s.y],[s.x-s.vx*.037*f,s.y-s.vy*.037*f]],s.col,s.size*f+.65)
   if(f>.32&&s.size>2)star(s.x,s.y,s.size*2.2*f,'#fff9b6')
 }
 g.restore()
}
function radius(){return timers.mega?34:home?32:25}
function stretch(){return 1+Math.min(.19,Math.abs(v)/3100)*Math.min(1,alt/32)-Math.min(.23,squish)}
function ballY(){return base+cam+39-alt-radius()*stretch()}
function aura(y){
 let [,light,edge,core]=accent(),sz=radius(),q=quality()
 let intense=rush>0,active=intense?1:0
 let power=home?.67:Math.max(.1,Math.min(1,chain/5),active)
 let air=home?0:Math.min(1,Math.max((Math.abs(v)-100)/400,chain?.88:0))
 g.save()
 if(air>0&&trail.length>1){
  for(let i=0;i<trail.length-1;i++){
   let p=trail[i],next=trail[i+1],f=Math.max(.001,1-p.age/.185)
   g.globalAlpha=f*.43*air
   line([[0,p.y],[0,next.y]],p.edge,sz*1.52*f)
   g.globalAlpha=f*.67*air
   line([[0,p.y],[0,next.y]],p.color,sz*.82*f)
  }
 }
 g.globalAlpha=1
 if(intense){
  let h=badge&&$('names').checked?108+ignite*25:140+ignite*76,w=sz*(1.07+ignite*.37)
  g.save();g.translate(0,y);g.globalAlpha=Math.min(.99,power+.13)
  if(q){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.52;glow(0,-14,sz*2.7,light,edge,'transparent');g.restore()}
  for(let layer=0;layer<3;layer++){
    let W0=w*(1-layer*.22),L=h*(1-.19*layer),s=clock*(9+layer*2),tip=S(s)*W0*.4
    g.beginPath();g.moveTo(-W0,0)
    g.bezierCurveTo(-W0*1.38,-L*.28,-W0*.16,-L*.39,-W0*(.94+.17*K(s)),-L*.76)
    g.quadraticCurveTo(-W0*.12,-L*.5,-W0*.31,-L*.37)
    g.bezierCurveTo(W0*.3,-L*.53,-W0*.53,-L*.76,tip,-L*(1+.12*S(s)))
    g.bezierCurveTo(-W0*.12,-L*.73,W0*.98,-L*.59,W0*.39,-L*.34)
    g.quadraticCurveTo(W0*.9,-L*.49,W0*.92,-L*(.72+.17*S(s)))
    g.bezierCurveTo(W0*.63,-L*.41,W0*1.47,-L*.29,W0,0)
    fill(grad(0,-L,0,0,layer===0?edge:light,[edge,light,core][layer],core))
  }
  if(q)for(let i=0;i<8*q;i++){
    let f=(i*.61803+clock*(1.36+i%3*.18))%1,x=(i%2?-1:1)*(w+8*S(4*i+f*4))
    g.globalAlpha=(1-f)*.94
    oval(x,-16-h*f,1+1.7*(1-f),1+4.6*(1-f),i%2?light:core)
  }
  g.restore()
 }
 if(timers.rainbow||timers.ice||rush){
  g.save();g.translate(0,y);g.rotate(-.35+S(clock*5)*.24)
  g.globalAlpha=.85
  g.beginPath();g.ellipse(0,0,sz+12,sz*.48,0,pi-.4,T+.4);g.lineWidth=2.5;g.strokeStyle=light;g.stroke()
  for(let j=0;j<6;j++){
   let a=clock*4+j*T/6;star((sz+10)*K(a),(sz+10)*S(a),3+j%3,timers.rainbow?'hsl('+j*60+' 99% 67%)':core)
  }
  g.restore()
 }
 g.restore()
}
function ball(y){
 let sz=radius(),t=stretch(),[,light,edge,core]=accent()
 g.save();g.translate(0,y)
 if(sting>0)g.translate(S(clock*88)*sting*9,0)
 g.scale(1/Math.sqrt(t),t)
 if(rush||home||launch>0){
   if(quality()>0)glow(0,0,sz*1.78,core,light,'#fff0')
   oval(0,0,sz+2.4,sz+2.4,'#fffdd9')
 }
 orb(g,db.skin,0,0,sz,spin)
 if(sting>0){g.globalAlpha=.58*sting/.4;oval(0,0,sz,sz,'#ff1644');g.globalAlpha=1}
 if(rush||timers.ice||timers.rainbow){
  g.rotate(-.35+S(clock*5)*.24)
  g.beginPath();g.ellipse(0,0,sz+12,sz*.48,0,0,pi);g.strokeStyle=core;g.lineWidth=2.3;g.stroke()
  star((sz+12)*K(clock*6),sz*.48*Math.abs(S(clock*6)),6,core)
 }
 g.restore()
}
function vignette(){
 if(quality()===0||!sting)return
 g.save();g.globalAlpha=.48*sting/.4
 let grad0=g.createRadialGradient(0,base,92,0,base,Math.max(320,W*.56))
 grad0.addColorStop(0,'#ff163a00');grad0.addColorStop(1,'#ff163a')
 box(-W/2,420-H/2,W,H,0,grad0);g.restore()
}

let score=0,level=1,rings=[],total=30,index=0,chain=0,rush=0,charge=0,cam=0,alt=0,v=0,squish=0,base=385,particles=[],caption='',life=0,win=0,shake=0,clock=0,auto=true,held=false,paused=false,speeds=[1,1.5,2,.75],speed=0,muted=false
let home=true,hp=3,revived=false,runCoins=0,mode='auto',eventId=-1,eventTimer=0,progress=0,finished=false,levelCoins=0,playing=false,modeTime=0,runPeak=0,popup='',dirty=false
const key='zeroid.orbit.v2'
let db={coins:60,skin:0,owned:[0],auto:1,manual:1,high:{auto:0,manual:0},tally:{},medals:{},record:{},day:'',today:{},rewards:[],start:false,world:-1}
// Accept V2 data without requiring a clean profile. Reject malformed values independently.
function validSave(s){
 if(!s||typeof s!=='object')return
 let valid=n=>Number.isSafeInteger(n)&&n>=0
 for(let k of ['auto','manual'])if(valid(s[k])&&s[k]>0&&s[k]<=999999)db[k]=s[k]
 if(valid(s.coins))db.coins=s.coins
 for(let k of ['high','record','tally','today','medals']){
   if(!s[k]||typeof s[k]!=='object')continue
   for(let [p,x] of Object.entries(s[k]))if(/^[a-zA-Z0-9]{1,24}$/.test(p)&&p!=='constructor'&&(valid(x)||x===true))db[k][p]=x
 }
 if(Array.isArray(s.owned))db.owned=[...new Set([0,...s.owned.filter(x=>valid(x)&&x<skins.length)])]
 db.skin=db.owned.includes(s.skin)?s.skin:0
 if(Array.isArray(s.rewards))db.rewards=[...new Set(s.rewards.filter(x=>valid(x)&&x<8))]
 if(typeof s.day==='string')db.day=s.day
 db.ink=s.ink!==false
 db.streamStart=s.streamStart!==false
 db.start=db.streamStart||s.start===true
 for(let name of ['listen','names','photos','tips'])if(typeof s[name]==='boolean')db[name]=s[name]
 if(Number.isInteger(s.world)&&s.world>=-1&&s.world<worlds.length)db.world=s.world
 if(valid(s.detail)&&s.detail<=2)db.detail=s.detail
 if(valid(s.trail)&&s.trail<effects.length)db.trail=s.trail
 db.shake=s.shake!==false
}
db.trail=0;db.detail=2;db.shake=true;db.ink=true;db.streamStart=true;db.start=true
try{validSave(JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
// Import the original auto-play record once, in its existing browser profile.
try{if(!localStorage.getItem(key)){let prior=Number(localStorage.getItem('orbitBest'));if(Number.isSafeInteger(prior)&&prior>0)db.high.auto=prior}}catch{}
$('visuals').value=db.detail;$('trailColor').value=db.trail;$('shake').checked=db.shake
$('visuals').onchange=()=>{db.detail=Number($('visuals').value);save()}
$('shake').onchange=()=>{db.shake=$('shake').checked;save()}
function setTrail(n){
 db.trail=n;$('trailColor').value=n;launch=.8;save()
}
$('trailColor').onchange=()=>setTrail(Number($('trailColor').value))

let saveOk=true
function save(){
 try{localStorage.setItem(key,JSON.stringify(db));dirty=false}catch{saveOk=false}
}
window.addEventListener('pagehide',save)
setInterval(()=>{if(dirty)save()},1500)
function rotateTasks(){
 const x=(new Date().getDate()%3)
 const goals=[60+x*10,4+x,35+x*5,6+x,12+x,140+10*x]
 for(let i=0;i<goals.length;i++){let task=tasks[i];task[2]=goals[i];task[1]=task[1].replace(/\d+/,String(goals[i]))}
}
function daily(){
 let date=new Date().toDateString()
 if(db.day!==date){db.day=date;db.today={};db.rewards=[];db.medals={};dirty=true;rotateTasks()}
}
function stat(k,n=1,max=false){
 daily()
 for(let o of [db.tally,db.today])o[k]=max?Math.max(o[k]||0,n):(o[k]||0)+n
 dirty=true
}
function cash(n){
 db.coins+=n
 $('cash').textContent=db.coins>99999?(db.coins/1000).toFixed(1)+'K':db.coins.toLocaleString('en-US')
 dirty=true
}
function earn(n,y){
 if(home)return
 cash(n);stat('coins',n);levelCoins+=n;runCoins+=n
 if(y)coinsFly.push({y,t:0,n})
}
const tasks=[
 ['plates','Shatter 60 plates',60,45],['wins','Clear 4 towers',4,80],['manual','Smash 35 in Manual',35,110],
 ['rush','Trigger 6 natural Rushes',6,85],['peak','Chain 12 hits',12,95],['coins','Collect 140 coins',140,100],
 ['perfect','Clear a Manual tower unharmed',1,120],['event','Win an event',1,135]
]
daily();rotateTasks()
const events=[
 ['Gold Sprint','Collect 85 coins in 45 seconds. Rich towers and triple pickups.',85,45,180,'coins'],
 ['Last Heart','Break 45 plates with one heart. No revive. Take your time.',45,0,220,'plates'],
 ['Chain Reaction','Reach a 14-hit streak in 50 seconds. Rush charges every four hits.',14,50,260,'combo']
]
function countTask(i){return Math.min(tasks[i][2],db.today[tasks[i][0]]||0)}
function tickTask(){daily();$('dot').hidden=!tasks.some((t,i)=>countTask(i)>=t[2]&&!db.rewards.includes(i))}
// Four sections per tower. Each begins with a readable run of aligned plates.
let boostGoal=5,sectionSize=0,tier=0,baseGoal=7,rushLength=15,rushCount=0,bonusFlash=0,boostTime=0,ignite=0
let ballot=new Map(),sun=0,moon=0,perk='',checkpoint=0,chapter=1
function goal(){return eventId===2?4:boostTime>0?boostGoal:baseGoal}
function voteOpen(){return !home&&eventId<0&&!finished&&!win&&index>=3*sectionSize&&$('listen').checked}
function vote(team,id){
 if(!voteOpen()||!id||ballot.has(id)||ballot.size>=10000)return false
 ballot.set(id,team)
 if(team==='sun')sun++;else moon++
 return true
}
function winner(){return sun>moon?'sun':moon>sun?'moon':''}
function levelPlan(n){
 tier=Math.min(5,Math.floor((n-1)/5))
 sectionSize=Math.min(92,42+Math.min(20,n-1)+Math.floor((n-1)/2))
 baseGoal=eventId===2?4:eventId>=0?7:Math.min(10,7+Math.floor((n-1)/8))
 rushLength=eventId===2?11:15
 rushCount=bonusFlash=boostTime=ignite=checkpoint=0;chapter=1
 sun=moon=0;ballot.clear()
}
function weave(n){
 const dir=n%2?1:-1
 for(let i=0;i<total;i++){
   let l=rings[i],part=Math.floor(i/sectionSize),j=i%sectionSize
   let sign=part%2&&tier>0?-dir:dir
   let omega=sign*(1.05+tier*.17+part*.07+.025*((n-1)%5))
   let lock=j===sectionSize-1&&part<3&&tier>=3-part
   let boss=i===total-1&&n%5===0
   l.armor=boss?3:lock?2:0;l.lock=lock
   l.gold=boss||lock||i%17===13
   l.coin=l.gold||i%9===5
   l.w=omega
   let lane=j<baseGoal+3
   let count=lane?2+Math.floor(tier/3):3+Math.min(4,Math.floor((tier+part+1)/2))
   let offset=Number((n*7+part*5)%12)
   let shift=lane?0:Math.floor((j-baseGoal)/3)*(sign>0?2:3)
   let blocks=Array.from({length:count},(_,k)=>(k+offset+shift+(!lane&&k>=Math.ceil(count*.58)?3:0))%12)
   l.bad=l.gold||(!i&&n===1)?[]:blocks
   l.a=(T*10+part*1.63+(lane?-j*omega*(auto?.175:.15):.088*j+S(j*.26)*.48))%T
   if(!lane&&tier>=2&&Math.floor(j/8)%2===1)l.w=-omega*.89
 }
}
function streakHit(){
 if(rush>0)return
 charge++
 if(charge<goal()||index>=total)return
 charge=0;rush=rushLength;rushCount++;boostTime=0;ignite=.42;launch=.42
 stat('rush');label('FIRE RUSH!');slow=.135;fx('super',.34)
 for(let i=0;i<2;i++)waves.push({x:0,y:base+37,t:-i*.075,c:i?'#fffde3':'#ff9514'})
 trim(waves,8)
 if(eventId<0&&rushCount===3){earn(30,base+45);bonusFlash=2.8;stat('chests');fx('gold',.32)}
}
function breakStreak(){
 chain=charge=rush=ignite=heat=0;boostGoal=Math.max(5,baseGoal-2)
}
function afterBreak(wasHot){
 if(wasHot){
   rush--
   if(!rush){heat=ignite=0;trail=[];if(caption==='FIRE RUSH!')life=0}
 }else streakHit()
 if(eventId<0&&index<total&&index%sectionSize===0){chapter++;checkpoint=1.65;fx('pop',.29,1.25)}
}
function nextTower(){
 let result=eventId<0?winner():''
 start(level+1);intro=.42;toast=0;perk=result
 if(perk==='sun'){
  for(let j=2;j<24;j+=3){rings[j].bad=[];rings[j].gold=rings[j].coin=true}
 }
}

let unhurt=true
function changeWorld(){
 planet=db.world<0?(level-1)%5:Number(db.world);palette();if(bg)sky()
}
function start(n){
 preview=0;resetBadges()
 stageScore=score;stageCombo=stageFans=0
 zeroEffects()
 level=n;shape=[2,1,0,3,4][(n-1)%5];$('shapeBtn').textContent=names[shape]
 changeWorld()
 levelPlan(n);perk=''
 total=home?60:eventId>=0?60:4*sectionSize
 rings=[];index=chain=charge=rush=squish=cam=life=win=shake=0;particles=[];pieces=[];waves=[];stageTime=0
 alt=home?57:108;v=0;levelCoins=0;unhurt=true
 let dir=n%2?1:-1
 let phase=r()*.2
 for(let i=0;i<total;i++){
   let gold=!home&&((i===total-1&&n%5===0)||i%10===9||eventId===0&&i%5===1)
   let a=(.096*i+Math.sin(i*.173)*.43+phase+T)%T
   let bad=gold||(!auto&&n===1&&i===0)?[]:i<5?[5,6,7]:[4,5,6,10,11]
   if(!gold&&n>=6&&i<total-1&&i>=8)bad.push(7)
   rings.push({gold,a,bad,armor:!home&&eventId<0&&n%5===0&&i===total-1?3:0,coin:!home&&(gold||i%5===2||eventId===0&&i%3===0),w:dir*(1.13+Math.min(1.16,n*.063))})
 }
 if(!home&&eventId<0)weave(n)
}
function play(which,id=-1){
 document.body.classList.remove('lobby','clean')
 $('panel').hidden=true;$('shade').hidden=true;popup='';mode=which;auto=which==='auto';eventId=id
 timers={};queue=[];coinsFly=[];toast=delay=0;score=0;held=false;home=paused=finished=revived=false
 hp=id===1?1:3;runCoins=progress=modeTime=runPeak=0;playing=auto;eventTimer=id>=0?events[id][3]:0
 if(id>=0)speed=0
 $('mode').textContent=id>=0?'Event':auto?'Auto play':'Manual'
 $('speed').hidden=id>=0;$('speed').textContent=speeds[speed]+'×'
 start(id>=0?1:db[which]);audioState();save()
}
function lobby(){
 home=true;auto=true;eventId=-1;held=paused=finished=false;popup='';timers={};queue=[];coinsFly=[];toast=0
 $('shade').hidden=$('panel').hidden=true;document.body.classList.remove('clean');document.body.classList.add('lobby')
 $('alv').textContent='LEVEL '+db.auto;$('mlv').textContent='LEVEL '+db.manual
 $('record').textContent='BEST  '+Math.max(db.high.auto,db.high.manual).toLocaleString('en-US')
 cash(0);tickTask();iconArt();start(1);audioState();save()
}
function label(s){caption=s;life=.82}
function burst(y,c,count){
 count=Math.ceil(count*[.25,.58,1][quality()]);trim(particles,Math.max(0,[42,80,145][quality()]-count));for(let j=0;j<count;j++){
  let a=r()*T,s=90+300*r()
  particles.push({x:K(a)*66,y:y+S(a)*19,vx:s*K(a),vy:-100-r()*310+S(a)*140,life:.55+r()*.44,c:r()<.28?'#fff':(c===4?golden:pal)[j%4],size:3+r()*9,angle:a})
 }
}
function completeEvent(success){
 if(finished)return
 daily();let id=eventId,ev=events[id];finished=true;held=false
 db.record[id]=Math.max(db.record[id]||0,progress)
 let reward=0
 if(success){
  stat('event');reward=db.medals[id]?25:ev[4];db.medals[id]=true;cash(reward);fx('finish')
 }else fx('ouch')
 save();openSheet(success?'Event won':'Event over','<div class="hero">'+progress+' / '+ev[2]+'</div><div class="tile"><h3>'+ev[0]+'</h3>'+ev[5]+' · Best '+db.record[id]+'<br>Banked '+runCoins+' coins'+(success?' · Bonus +'+reward:'')+'</div>'+btn('Play again','replay','mint')+btn('All events','events'))
}
function step(t){
 clock+=t;stageTime+=t;base=home?397:377
 if(intro>0){intro=Math.max(0,intro-t);if(intro>0)return}
 for(let d of drops)d.t+=t
 if(drops.length)drops=drops.filter(d=>d.t<.54)
 if(home){
  spin+=t*1.55;heat=1;for(let l of rings)l.a=(l.a+t*.65)%T
  let k=(clock%1.01)/1.01;if(k<t/1.01)inkHit(rings[0]);alt=10+76*4*k*(1-k);v=301*(1-2*k);squish=Math.max(0,.14-k*1.6);return
 }
 shards(t)
 for(let f of coinsFly)f.t+=t
 coinsFly=coinsFly.filter(f=>f.t<.71)
 life-=t;shake=Math.max(0,shake-t*30);squish=Math.max(0,squish-2*t)
 for(let p of particles){p.x+=p.vx*t;p.y+=p.vy*t;p.vy+=850*t;p.angle+=t*7;p.life-=t}
 particles=particles.filter(p=>p.life>0)
 if(win>0){
  let prev=finaleTime-win;win-=t
  if(prev<landAt-runout&&finaleTime-win>=landAt-runout){
    burst(deckStart-20,4,43);fx('finish',.54);fx('bounce',.42,1.14)
  }
  if(prev<landAt+.65-runout&&finaleTime-win>=landAt+.65-runout)fx('bounce',.27,1.22)
  for(let j=0;j<3;j++)if(prev<.45+j*.15&&finaleTime-win>=.45+j*.15)fx('pop',.23,1.02+j*.19)
  if(win<=0)nextTower()
  return
 }
 ignite=Math.max(0,ignite-t);bonusFlash=Math.max(0,bonusFlash-t);checkpoint=Math.max(0,checkpoint-t)
 let rotation=t*(timers.reverse?-1:1)*(timers.ice?.38:1)
 for(let j=index;j<total;j++){let l=rings[j];l.a=(l.a+rotation*l.w+T)%T}
 cam=Math.max(0,cam-t*(rush?470:240))
 v-=1350*t;alt+=v*t
 if(alt>0)return
 let l=rings[index],zone=(front-l.a+T)%T/A,bad=l.bad.includes(Math.floor(zone))
 alt=0
 if((!auto&&!held)||(auto&&bad&&!rush)){
  inkHit(l);contact('tap',base+cam);v=516;breakStreak();squish=.22;fx('bounce',.36);return
 }
 if(bad&&!rush){
  contact('hurt',base+cam);squish=.22;hp--;unhurt=false;breakStreak();v=565;label('OUCH!');burst(base+33,5,16);fx('ouch');shake=8;held=false
  if(hp<=0){if(eventId>=0)completeEvent(false);else gameOver()}
  return
 }
 if(l.armor>1&&!rush){
   breakStreak()
   contact('core',base+cam);l.armor--;v=470;squish=.22;shake=9;burst(base+30,4,30);fx('super',.3)
   waves.push({x:0,y:base+36,t:0,c:'#ffdd40'});label((l.lock?'LOCK  ×':'CORE  ×')+l.armor);return
 }
 if(l.armor>0){earn(l.lock?5:35,base+45);stat(l.lock?'locks':'cores');l.armor=0}
 l.ink=undefined
 if(!l.gold&&!rush&&(l.bad.includes(Math.floor(zone+.1)%12)||l.bad.includes(Math.floor(zone+11.90)%12))){score+=25;label('SO CLOSE!  +25')}
 let wasHot=rush>0;chain++;stageCombo=Math.max(chain,stageCombo);index++;if(background&&!home)bgPlates++;score+=(l.gold?50:10)*Math.min(chain,12)*(timers.rainbow||timers.mega||perk==='moon'&&index<=30?2:1)
 if(eventId<0)db.high[mode]=Math.max(db.high[mode],score)
 stat('plates');stat('peak',chain,true);runPeak=Math.max(runPeak,chain)
 if(!auto)stat('manual')
 if(l.coin){earn((l.gold?3:1)*(eventId===0?3:1),base+cam);fx('pop')}
 if(!wasHot&&l.gold&&charge<goal()-1)label('GOLD!  +'+(eventId===0?9:3))
 squish=wasHot?.085:.15;burst(base+cam,l.gold||wasHot?4:0,quality()?4:1)
 fx(wasHot?'hot':'hit',.49,1+Math.min(chain,12)*.025);shatter(l,base+cam)
 afterBreak(wasHot)
 shake=index===total?7:wasHot?3.8:1.6;cam+=D;alt=D
 v=eventId>=0?(rush?-390:-126):rush?-205:auto?-36:-70
 if(eventId>=0){
   progress=[runCoins,progress+1,runPeak][eventId]
   if(progress>=events[eventId][2]){completeEvent(true);return}
 }
 if(index===total){
   fallFrom=ballY();deckStart=base+cam+112
   win=finaleTime+runout;burst(base,4,42);burst(base,0,25)
   if(eventId<0){
    db[mode]=level+1;stat('wins');earn(auto?6:18)
    if(!auto&&unhurt){stat('perfect');earn(12)}
   }
   save();return
 }
}

function icons(){
function icon(id,path){$(id).innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>'}
icon("pause",paused?"M6 3L21 12 6 21Z":"M5 4h5v16H5zM14 4h5v16h-5z")
icon("sound","M2 9h4l6-5v16l-6-5H2Z"+(muted?"M15 10l1.5-1.5 2.5 2.3 2.5-2.3L23 10l-2.5 2.5 2.5 2.5-1.5 1.5-2.5-2.4-2.5 2.4L15 15l2.5-2.5Z":"M15 8Q20 12 15 16v-3q1-1 0-2ZM17 4Q28 12 17 20v-3q6-5 0-10Z"))}

const powers=['fire','ice','gold','boom','fast','slow','rainbow','reverse','mega']
const names=['Circle','Flower','Hexagon','Spikes','Diamond']
let timers={},queue=[],tick=0,lastPower='',viewer='',toast=0,delay=0,seen=new Map(),recent=new Map(),hits=0
// Local music and pooled effects. A denied first play is a temporary lock,
// never an instruction to turn music off. Preferences survive a reload.
const audioKey='zeroid.orbit.sound.1'
let musicOn=true,track=new Audio('Media/background.mp3'),bank={}
let gate=false,pending=false,trackFault=false,fxFault='',playingMusic=false,revision=0,lastEffect=''
let musicLevel=26,effectsLevel=68
try{
 const cfg=JSON.parse(localStorage.getItem(audioKey)||'{}')
 muted=cfg.muted===true;musicOn=cfg.music!==false
 for(let k of ['musicLevel','effectsLevel'])if(Number.isInteger(cfg[k])&&cfg[k]>=0&&cfg[k]<=100){
   if(k==='musicLevel')musicLevel=cfg[k];else effectsLevel=cfg[k]
 }
}catch{}
function storeMix(){
 try{localStorage.setItem(audioKey,JSON.stringify({muted,music:musicOn,musicLevel,effectsLevel}))}catch{}
}
$('musVol').value=musicLevel;$('fxVol').value=effectsLevel
track.loop=true;track.preload='auto'
const fxMap={pop:'Pop.mp3',bounce:'jump.mp3',hit:'normalBreakStack.wav',hot:'immortalBreakStack.wav',super:'Invincible.wav',finish:'Finish.wav',ouch:'playerDied.mp3',button:'button.mp3',gold:'passedLevel.mp3'}
const balance={hit:1.38,hot:.46,bounce:1.15,super:1.22,pop:.76,button:1.5,gold:.76,finish:1.03,ouch:.72}
function soundUI(){
 $('master').textContent=muted?'Muted':'On'
 $('musicBtn').textContent=musicOn?'ON':'OFF'
 $('fxOut').textContent=effectsLevel+'%';$('musOut').textContent=musicLevel+'%'
 $('enableAudio').hidden=!gate||muted||paused||(!effectsLevel&&(!musicOn||!musicLevel))
 let bg=trackFault?'Cannot read background.mp3':!musicOn||!musicLevel?'Music off':playingMusic?'Music playing':'Music ready'
 let fxMsg=fxFault?'Check '+fxFault:!effectsLevel?'Effects off':lastEffect?'FX · '+lastEffect:'Effects ready'
 $('mixStatus').textContent=muted?'Sound muted · press S':paused?'Audio paused':gate?'Click Enable sound':bg+'  /  '+fxMsg
}
function wantsTrack(){return musicOn&&!muted&&!paused&&musicLevel>0}
function lockAudio(err,file){
 if(err?.name==='AbortError'||muted||paused)return
 if(err?.name==='NotAllowedError')gate=true
 else if(file)fxFault=file
 else trackFault=true
 soundUI()
}
track.onerror=()=>{pending=playingMusic=false;trackFault=true;soundUI()}
track.onplaying=()=>{if(wantsTrack()){playingMusic=true;trackFault=false;soundUI()}}
track.onpause=()=>{playingMusic=false;soundUI()}
for(let [k,url] of Object.entries(fxMap)){
 let pool=bank[k]=[]
 for(let j=0;j<(['hit','hot','pop'].includes(k)?4:1);j++){
   let a=new Audio('Media/'+url)
   a.preload='auto';a.onerror=()=>{fxFault=url;soundUI()};pool.push(a)
 }
}
function fx(name,vol=.6,rate=1){
 if(skipOldAudio)return
 if(muted||paused||gate||!effectsLevel)return
 let pool=bank[name];if(!pool)return
 let a=pool.shift();pool.push(a)
 try{
   a.volume=Math.min(.88,vol*balance[name]*effectsLevel/100);a.playbackRate=rate
   a.currentTime=0
   a.play().then(()=>{
     if(fxFault===fxMap[name])fxFault=''
     if(lastEffect!==name){lastEffect=name;if(!$('panel').hidden)soundUI()}
   }).catch(err=>lockAudio(err,fxMap[name]))
 }catch(err){lockAudio(err,fxMap[name])}
}
function audioState(){
 track.volume=musicLevel/100
 if(!wantsTrack()){
   revision++;pending=playingMusic=false;track.pause()
 }else if(!pending&&!playingMusic&&!gate&&!trackFault){
   let token=++revision;pending=true
   try{
     track.play().then(()=>{
       if(token!==revision)return
       pending=false;playingMusic=true;trackFault=false;soundUI()
     }).catch(err=>{
       if(token!==revision)return
       pending=playingMusic=false;lockAudio(err)
     })
   }catch(err){pending=false;lockAudio(err)}
 }
 if(muted||paused||!effectsLevel)for(let [k,pool] of Object.entries(bank)){if(paused&&finished&&!muted&&effectsLevel&&(k==='finish'||k==='ouch'))continue;for(let a of pool)a.pause()}
 soundUI();icons()
}
function allowAudio(){
 if(!gate||muted||paused)return
 gate=false;audioState();fx('pop',.48)
}
$('enableAudio').onclick=allowAudio
window.addEventListener('pointerdown',e=>{
 if(['enableAudio','master','musicBtn','sound','testSound','fxVol','musVol'].includes(e.target?.id))return
 if(e.pointerType==='mouse')allowAudio()
},true)
window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse'&&e.target===C)allowAudio()},true)
window.addEventListener('keydown',e=>{
 if(!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!['KeyM','KeyS','Escape'].includes(e.code))allowAudio()
},true)
$('musicBtn').onclick=()=>{
 if(gate&&musicOn){allowAudio();return}
 musicOn=!musicOn
 if(musicOn){gate=muted=false;if(!musicLevel)$('musVol').value=musicLevel=26}
 audioState();storeMix()
}
$('musVol').oninput=()=>{
 musicLevel=Number($('musVol').value)
 if(musicLevel){gate=muted=false;musicOn=true}
 audioState();storeMix()
}
$('fxVol').oninput=()=>{
 effectsLevel=Number($('fxVol').value)
 if(effectsLevel)gate=muted=false
 audioState();storeMix()
}
$('fxVol').onchange=()=>{fx('hit',.55)}
$('testSound').onclick=()=>{
 gate=muted=false
 if(!effectsLevel)$('fxVol').value=effectsLevel=68
 if(trackFault){trackFault=false;track.load()}
 audioState();storeMix();fx('hit',.7)
}
$('sound').onclick=$('master').onclick=()=>{
 if(gate)muted=gate=false
 else muted=!muted
 if(!muted&&!effectsLevel&&(!musicLevel||!musicOn))$('fxVol').value=effectsLevel=68
 audioState();storeMix();fx('button')
}
$('host').onclick=()=>{soundUI();$('panel').hidden=!$('panel').hidden}
$('close').onclick=()=>{$('panel').hidden=true}
$('clean').onclick=$('restore').onclick=()=>{if(home)play('auto');document.body.classList.toggle('clean');$('panel').hidden=true}
$('previewGoal').onclick=previewFinish
$('shapeBtn').onclick=()=>{shape=(shape+1)%5;$('shapeBtn').textContent=names[shape];fx('pop')}
function command(s){
 if(typeof s!=='string')return ''
 s=s.trim().toLowerCase()
 if(s==='🔥'||s==='🔥🔥')return 'fire'
 if(s==='💥')return 'boom'
 s=s.replace(/^!/,'')
 return powers.includes(s)?s:''
}
function enqueue(cmd,user='HOST',id='',msgid='',src=''){
 let now=performance.now()
 if(!cmd||queue.length>=24||!powers.includes(cmd))return false
 if(id){
   if(msgid&&seen.has(msgid))return false
   if(recent.has(id)&&now-recent.get(id)<4000)return false
   recent.set(id,now);if(msgid)seen.set(msgid,now)
   for(let m of [seen,recent])if(m.size>1024)m.delete(m.keys().next().value)
 }
 user=screenName(user)
 if(!id&&user==='HOST')src='Media/orbit.svg'
 queue.push({cmd,user,now,src,photo:loadPortrait(src)})
 $('meter').textContent=queue.length+' queued · '+hits+' played'
 return true
}
function playPower({cmd,user,src='',photo=null}){
 if(background)bgPowers++
 spotlight({user,cmd,src,photo},cmd==='boom'?2.35:cmd==='gold'?2.4:cmd==='fire'?4:6)
 if(user!=='HOST')stageFans++;hits++;lastPower=cmd;viewer=user;toast=2.35;delay=2.4
 $('meter').textContent='!'+cmd+' · '+hits+' played · '+queue.length+' queued'
 timers[cmd]=6
 if(cmd==='fire'){
   boostTime=12;boostGoal=Math.max(charge+1,5,baseGoal-2);fx('button',.46);burst(base,0,13)
 }else if(cmd==='mega'||cmd==='boom'){
   if(cmd==='boom')for(let j=index;j<Math.min(index+4,total);j++)rings[j].bad=[]
   launch=.4;contact('blast',base+cam);v=-430;shake=cmd==='boom'?14:6;burst(base,4,cmd==='boom'?100:44)
   fx('super',.38);timers[cmd]=cmd==='mega'?6:1.9
   for(let i=0;i<3;i++)waves.push({x:0,y:base+30,t:-.09*i,c:['#fff','#ffb922','#ff468d'][i]})
 }else if(cmd==='gold'){
   for(let j=index;j<Math.min(index+6,total);j++){rings[j].gold=true;rings[j].bad=[]}
   burst(base,4,36);fx('gold',.32)
 }else{
   if(cmd==='fast')timers.slow=0
   if(cmd==='slow')timers.fast=0
   burst(base,0,26);fx('button')
 }
}
function liveTick(dt){
 tick+=dt;delay-=dt;toast-=dt;updateBadge(dt)
 if(!win&&!intro&&!rush)boostTime=Math.max(0,boostTime-dt)
 if(!win&&!intro)for(let k in timers)timers[k]=Math.max(0,timers[k]-dt)
 while(queue.length&&performance.now()-queue[0].now>65000)queue.shift()
 if(!home&&!win&&!intro&&delay<=0&&queue.length&&total-index>=({fire:baseGoal+3,mega:6,boom:4,gold:6}[queue[0].cmd]||2))playPower(queue.shift())
}
function screenEffects(){
 if(quality()&&timers.boom>1.3){
  let t=(1.9-timers.boom)/.6
  glow(0,base,100+t*490,'#fff0','rgba(255,185,40,'+Math.max(0,.48*(1-t))+')','#fff0')
 }
 if(timers.ice)box(-W/2,0,W,H,0,grad(0,0,0,H,'#38ecff69','#ddfbff10','#36cef944'))
 if(rush>0&&quality()){
   g.save();g.globalAlpha=.47+ignite+.06*S(clock*14)
   let w=W*.5
   box(-w,420-H/2,W,H,0,grad(-w,0,w,0,'#ff5614cc','#ffbb1800','#ff220000','#ffbb1800','#ff5614cc'))
   g.restore()
 }
 if(quality()&&(rush||timers.fast)){
   for(let i=0;i<24;i++){
     let x=(i%2?1:-1)*(95+(i*73%Math.max(90,W*.45))),y=H-((tick*780+93*i)%H)
     line([[x,y],[x,y+20+i%6*9]],rush?'#fff5aa9a':'#fff8',2)
   }
 }
}
function chat(data){
 let e=data?.event,d=data?.data
 if(home||finished||eventId>=0||!$('listen').checked||!e||!d||!['YouTube.Message','Twitch.ChatMessage','Kick.ChatMessage'].includes(e.source+'.'+e.type))return
 let msg=d.message,raw=d.text??(typeof msg==='string'?msg:msg?.message)??d.content??msg?.text
 let u=d.user||d.author||d.sender||msg?.user||{}
 let user=screenName(u.name||u.displayName||u.login||msg?.displayName||d.displayName||d.userName||'Viewer')
 let id=e.source+':'+(u.id||u.userId||msg?.userId||d.userId||user)
 let team=typeof raw==='string'?raw.trim().toLowerCase():''
 let src=portraitURL(u.profileImageUrl||u.profileImageURL||u.profilePicture||u.avatarUrl||u.profile_image_url||msg?.profileImageUrl||d.profileImageUrl||d.profilePicture||d.userProfileImageUrl||d.avatarUrl,e.source)
 if(team==='!sun'||team==='!moon'){
   if(vote(team.slice(1),id)&&$('names').checked&&ballotsToShow.length<6){
    ballotsToShow.push({user,cmd:team.slice(1),src,photo:loadPortrait(src)})
   }
   return
 }
 let cmd=command(raw)
 if(!cmd)return
 let key=d.messageId||d.eventId||msg?.msgId||d.id
 enqueue(cmd,user,id,key?e.source+':'+key:'',src)
}
let sock,retry,connected=false
function status(s,ok=false){$('status').textContent=s;connected=ok;$('led').classList.toggle('ok',ok);$('host').title=s}
function connect(){
 clearTimeout(retry)
 let ws
 try{ws=new WebSocket('ws://127.0.0.1:8080/')}catch{status('Connection unavailable');retry=setTimeout(connect,5000);return}
 sock=ws
 let sent=false,auth=false
 let timeout=setTimeout(()=>{if(!connected&&!auth)ws.close()},9000)
 function subscribe(){
   if(sent||auth||ws.readyState!==1)return
   sent=true
   ws.send(JSON.stringify({request:'Subscribe',id:'orbit-live',events:{YouTube:['Message'],Twitch:['ChatMessage'],Kick:['ChatMessage']}}))
 }
 ws.onopen=()=>{status('Subscribing to chat…');setTimeout(subscribe,700)}
 ws.onmessage=ev=>{
   if(typeof ev.data!=='string'||ev.data.length>131072)return
   let p;try{p=JSON.parse(ev.data)}catch{return}
   if(p?.request==='Hello'){
     if(p.authentication){auth=true;status('Requires WebSocket authentication');return}
     subscribe()
   }else if(p?.id==='orbit-live'){
     if(p.status==='ok'){clearTimeout(timeout);status('Streamer.bot connected',true)}
     else status('Subscription failed')
   }else if(connected)chat(p)
 }
 ws.onclose=()=>{clearTimeout(timeout);status(auth?'Authentication required':'Waiting for Streamer.bot');retry=setTimeout(connect,4000)}
 ws.onerror=()=>{}
}
powers.forEach((p,i)=>{let el=document.createElement('button');el.textContent='!'+p;el.onclick=()=>testPower(p);$('tests').append(el)})

let notifyTime
function note(s){$('message').textContent=s;$('message').hidden=false;clearTimeout(notifyTime);notifyTime=setTimeout(()=>$('message').hidden=true,1800)}
function btn(title,key,style='blue'){return '<button class="go '+style+'" data-do="'+key+'">'+title+'</button>'}
function openSheet(name,html='',keep=false){
 held=false;paused=true;audioState();$('panel').hidden=true;popup=name
 let pos=keep?$('content').scrollTop:0
 $('shade').hidden=false;$('title').textContent=name;$('exit').hidden=finished
 $('content').innerHTML=html;$('content').scrollTop=pos
}
function closeSheet(){
 if(finished)return
 if(popup==='Unlock skin'||popup==='Trails'){page('Skins');return}
 popup='';$('shade').hidden=true;paused=false;audioState();if(home){tickTask();iconArt()}
}
function page(name,keep=false){
 daily()
 let html='',money='<span class="price"><i class="coin"></i> '+db.coins.toLocaleString('en-US')+'</span>'
 if(name==='Skins'){
  html='<button class="effects" data-do="trail">Ball trail <b>'+effects[db.trail][0]+'  ›</b></button><div class="summary">'+db.owned.length+' / '+skins.length+' collected '+money+'</div><div class="grid">'
  skins.forEach(([name,price],i)=>{
   let has=db.owned.includes(i)
   html+='<button class="skin '+(db.skin===i?'active':'')+'" data-do="skin'+i+'"><canvas width="138" height="130"></canvas>'+name+'<span>'+(db.skin===i?'Equipped':has?'Equip':'<i class="coin"></i>'+price)+'</span></button>'
  });html+='</div>'
 }else if(name==='Trails'){
  html='<div class="summary">Choose a finish <span>All free</span></div>'
  effects.forEach(([n,c,e],i)=>{
    let color=i===5?'linear-gradient(100deg,#ee55c0,#656fff,#38ffd2,#ffe255)':i===0?'linear-gradient(100deg,'+skins[db.skin][3]+',#ff7d17)': 'linear-gradient(100deg,'+e+','+c+')'
    html+='<button class="effects" data-do="pick'+i+'"><i style="background:'+color+'"></i>'+n+'<b>'+(db.trail===i?'Active':'Select')+'</b></button>'
  })
  html+='<small>Skin sync follows your equipped ball and changes colour during Rush. Ice and Rainbow temporarily override this choice.</small>'+btn('Back to skins','cancelSkin','blue')
 }else if(name==='Tasks'){
  html='<div class="summary">Daily tasks · '+db.rewards.length+' / '+tasks.length+' '+money+'</div><small>Resets at local midnight. Claim completed tasks here.</small>'
  tasks.forEach(([key,label,goal,n],i)=>{
   let value=countTask(i),taken=db.rewards.includes(i),ready=value>=goal&&!taken
   html+='<div class="row"><div><strong>'+label+'</strong><small>'+value+' / '+goal+' · +'+n+' coins</small><progress max="'+goal+'" value="'+value+'"></progress></div><button class="pill '+(ready?'ready':'')+'" data-do="task'+i+'" '+(ready?'':'disabled')+'>'+(taken?'Claimed':ready?'Claim':'Play')+'</button></div>'
  })
 }else if(name==='Events'){
  html='<div class="summary">Manual challenges '+money+'</div><small>First win bonus refreshes daily. Replays earn 25 bonus coins. Chat powers are off during events.</small>'
  events.forEach(([name,desc,target,time,award,unit],i)=>{
   html+='<div class="tile"><h3>'+name+'</h3><small>'+desc+'</small><div class="summary" style="margin:12px 0 0">Best '+(db.record[i]||0)+' '+unit+'<span class="price">+'+(db.medals[i]?25:award)+' coins</span></div>'+btn('Play event','event'+i,['amber','blue','mint'][i])+'</div>'
  })
 }else if(name==='Stats'){
  html='<div class="hero">'+Math.max(db.high.auto,db.high.manual).toLocaleString('en-US')+'</div><div style="text-align:center">Best score</div>'
  for(let [a,b] of [['Auto best',db.high.auto],['Manual best',db.high.manual],['Towers cleared',db.tally.wins],['Plates smashed',db.tally.plates],['Manual plates',db.tally.manual],['Best combo',db.tally.peak],['Natural rushes',db.tally.rush],['Coins earned in runs',db.tally.coins],['Cores broken',db.tally.cores],['Events won',db.tally.event],['Skins owned',db.owned.length]])html+='<div class="row">'+a+'<strong>'+(b||0).toLocaleString('en-US')+'</strong></div>'
  html+='<small>'+(saveOk?'Saved in this browser on this device.':'Browser storage unavailable. This session only.')+'</small>'
 }
 openSheet(name,html,keep)
 if(name==='Skins')document.querySelectorAll('.skin canvas').forEach((el,i)=>orb(el.getContext('2d'),i,69,65,56,.38))
}
function chooseSkin(i){
 if(!skins[i])return
 if(!db.owned.includes(i)){
  if(db.coins>=skins[i][1]&&popup==='Skins'){
   openSheet('Unlock skin','<div class="tile"><h3>'+skins[i][0]+'</h3><small>Balance after purchase · '+(db.coins-skins[i][1])+' coins</small></div>'+btn('Buy for '+skins[i][1]+' coins','skin'+i,'amber')+btn('Cancel','cancelSkin',''))
   return
  }
  if(db.coins<skins[i][1]){note('Earn '+(skins[i][1]-db.coins)+' more coins');return}
  cash(-skins[i][1]);db.owned.push(i)
 }
 db.skin=i;save();iconArt();page('Skins',true);note(skins[i][0]+' equipped')
}
function claim(i){
 daily()
 if(tasks[i]&&!db.rewards.includes(i)&&countTask(i)>=tasks[i][2]){
  db.rewards.push(i);cash(tasks[i][3]);save();note('+'+tasks[i][3]+' coins')
 }
 page('Tasks',true);tickTask()
}
function pauseMenu(){
 preview=0
 if(home||finished)return
 if(popup==='Paused'){closeSheet();return}
 let text=eventId>=0?events[eventId][1]:'Break '+goal()+' in a row for a '+rushLength+'-plate Fire Rush. A bounce resets your streak. '+(auto?'Chat can help with !fire.':'Release before dark plates. Hold through Rush.')
 openSheet('Paused','<div class="tile"><h3>'+ (eventId>=0?events[eventId][0]:auto?'Auto Play':'Manual')+' · Level '+level+'</h3><small>'+text+'</small></div>'+btn('Resume','resume','mint')+btn(eventId>=0?'Restart event':'Restart tower','replay')+(eventId<0?btn(auto?'Start Manual':'Start Auto Play','switch','amber'):'')+btn('Home','home',''))
}
function gameOver(){
 finished=true;save()
 openSheet('Out of hearts','<div class="hero">'+score.toLocaleString('en-US')+'</div><div class="summary">Level '+level+' · Combo ×'+runPeak+'<span class="price">+'+runCoins+' coins</span></div>'+(!revived&&db.coins>=45?btn('Revive · 45 coins','revive','amber'):'')+btn('Try again','replay','mint')+btn('Home','home',''))
}
function revive(){
 if(!finished||eventId>=0||revived||db.coins<45)return
 cash(-45);revived=true;finished=false;hp=1;alt=112;v=0;held=false;zeroEffects();save();closeSheet()
}
$('exit').onclick=closeSheet
$('content').onclick=e=>{
 let k=e.target.closest('button')?.dataset.do;if(!k)return
 if(k==='trail')page('Trails');else if(k.startsWith('pick')){setTrail(+k.slice(4));page('Trails',true)}else if(k==='cancelSkin')page('Skins');else if(k.startsWith('skin'))chooseSkin(+k.slice(4))
 else if(k.startsWith('task'))claim(+k.slice(4))
 else if(k==='events')page('Events')
 else if(k.startsWith('event'))play('manual',+k.slice(5))
 else if(k==='resume')closeSheet()
 else if(k==='home')lobby()
 else if(k==='revive')revive()
 else if(k==='replay')play(mode,eventId)
 else if(k==='switch')play(auto?'manual':'auto')
}
document.querySelectorAll('[data-page]').forEach(el=>el.onclick=()=>page(el.dataset.page))
$('auto').onclick=()=>play('auto')
$('manual').onclick=()=>play('manual')
$('pause').onclick=$('mode').onclick=pauseMenu
$('back').onclick=lobby
$('speed').onclick=()=>{if(eventId>=0)return;speed=(speed+1)%speeds.length;$('speed').textContent=speeds[speed]+'×'}
$('world').value=db.world;$('world').onchange=()=>{db.world=Number($('world').value);changeWorld();save()}
for(let name of ['listen','names','photos','tips','ink']){
 $(name).checked=db[name]!==false
 $(name).onchange=()=>{
   db[name]=$(name).checked
   if(name==='listen'&&!db.listen){queue=[];toast=0;if(!win){ballot.clear();sun=moon=0}$('meter').textContent='Chat paused'}
   if((name==='listen'||name==='names'||name==='photos')&&!db[name]){
     avatarCache.clear()
     for(let q of queue)q.photo=null
     if(name!=='photos')resetBadges();else if(badge)badge.photo=null
   }
   if(name==='ink'&&!db.ink){drops=[];for(let l of rings)l.ink=[]}
   save()
 }
}
$('streamStart').checked=db.streamStart
$('autostart').checked=db.start
$('autostart').onchange=()=>{
 db.start=$('autostart').checked
 if(!db.start)db.streamStart=$('streamStart').checked=false
 save()
}
$('streamStart').onchange=()=>{
 db.streamStart=$('streamStart').checked
 if(db.streamStart)db.start=$('autostart').checked=true
 save()
}
function dive(){if(auto||home||preview||paused||finished||win>0)return;playing=held=true;v=Math.min(-535,v)}
C.onpointerdown=e=>{if(e.button===0){C.setPointerCapture?.(e.pointerId);dive()}}
window.onpointerup=window.onpointercancel=window.onblur=()=>held=false
window.onkeydown=e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='SELECT')return
 if(preview){if(['Escape','KeyF'].includes(e.code))preview=0;return}
 if(e.code==='KeyF'){previewFinish();return}
 if(e.code==='Escape'){if(!$('panel').hidden)$('panel').hidden=true;else if(finished)lobby();else if(popup)closeSheet();else if(!home)pauseMenu();return}
 if(!!popup&&e.code!=='KeyP')return
 if(e.code==='Space'&&!auto&&!home){e.preventDefault();dive()}
 if(e.code==='KeyP')pauseMenu()
 if(e.code==='KeyH'){
   if(document.body.classList.contains('clean')){document.body.classList.remove('clean');$('panel').hidden=false;soundUI();return}
   $('host').click()
 }
 if(e.code==='KeyC'&&!home)$('clean').click()
 if(e.code==='KeyM'){$('musicBtn').click();note(musicOn?'Music on':'Music off')}
 if(e.code==='KeyS'){$('master').click();note(muted?'Sound muted':'Sound on')}
 if(/^[1-9]$/.test(e.key))testPower(powers[+e.key-1])
}
window.onkeyup=e=>{if(e.code==='Space')held=false}
function testPower(p){
 if(eventId>=0){note('Chat powers are off in events');return}
 if(home)play('auto')
 if(!auto&&!playing)note('Hold to start and activate powers')
 if(enqueue(p))$('panel').hidden=true
}

function txt(s,x,y,n,c="#fff",border=0){
g.font="italic 1000 "+n+"px Arial";g.textAlign="center";g.textBaseline="middle";g.lineJoin="round"
if(border){g.lineWidth=border;g.strokeStyle="#372365";g.strokeText(s,x,y+border*.26);g.strokeText(s,x,y)}
g.fillStyle=c;g.fillText(s,x,y)}

function hud(){
 let clean=document.body.classList.contains('clean'),z=45
 if(win){if(win<=finaleTime)celebration();return}
 if(clean&&eventId<0)liveMark()
 box(-72,z-7,144,14,7,'#221435d9')
 box(-72,z-5,Math.max(5,index/total*144),10,5,'#3ffac5')
 for(let dir of [-1,1]){
  let x=dir*73
  oval(x,z+2,21,21,'#210940');oval(x,z,21,21,'#fff')
  oval(x,z,18.5,18.5,grad(0,z-18,0,z+18,dir===1?'#866de3':'#30daff',dir===1?'#442e9e':'#1668ed'))
  txt(level+(dir===1?1:0),x,z+1,level>=99?13:17)
 }
 txt(score.toLocaleString('en-US'),0,104,score>999999?41:55,'#fff',7)
 if(eventId>=0){
  let e=events[eventId]
  box(-145,144,290,32,16,'#2b1858df')
  txt(e[0]+'   '+progress+'/'+e[2]+(e[3]?'   '+Math.ceil(eventTimer)+'s':''),0,161,16,'#ffed83')
 }else waveHud()
 if(!auto){
  for(let i=0;i<(eventId===1?1:3);i++){
   let x=-190+i*27
   g.save();g.translate(x,91)
   g.beginPath();g.moveTo(0,11);g.bezierCurveTo(-24,-6,-7,-16,0,-6);g.bezierCurveTo(7,-16,24,-6,0,11);fill(i<hp?'#ff3667':'#44305b88')
   g.lineWidth=2;g.strokeStyle='#fff';g.stroke();g.restore()
  }
 }
 streakHud()
 for(let p of coinsFly){
  let t=Math.min(1,p.t/.65),x=163-350*t,y=p.y+(40-p.y)*t-85*S(t*pi)
  coin(x,y,14-t*3,K(9*t));if(t<.72)txt('+'+p.n,x-26,y,17,'#ffee64',4)
 }
 if(toast>0&&!win)hostPower()
 let y=clean?748:728
 if(!auto&&!playing){
  box(-171,y-56,342,78,20,'#1d103df2')
  txt('HOLD TO SMASH',0,y-31,24,'#fff46c')
  txt('Release over dark plates',0,y-2,16)
 }else if(!auto&&eventId>=0){
  txt('HOLD TO SMASH  •  RELEASE ON DARK',0,y,15,'white',5)
 }else if($('tips').checked){
  if(clean||$('listen').checked)prompts(y,clean)
 }
}
function draw(){
 if(!C.width||!C.height||!bg?.width||!bg?.height)return;g.drawImage(bg,-W/2,420-H/2,W,H)
 for(let i=0;i<36;i++)star((i*173.35)%W-W/2,420+H/2-((i*79+clock*22)%H),2.8+2*S(clock*4+i),'#fff9')
 if(preview>0){
   finishFlight(runout-preview,base+12,base+D+112)
   txt('FINISH PREVIEW',0,665,15,'#fff',4);return
 }
 if(win>finaleTime){
   debris(false)
   let cy=finishFlight(runout+finaleTime-win,fallFrom,deckStart)
   debris(true)
   for(let p of particles){g.save();g.translate(p.x,p.y);g.rotate(p.angle);g.globalAlpha=unit(p.life*3);box(-p.size/2,-p.size/3,p.size,p.size*.68,2,p.c);g.restore()}
   if(badge&&win>finaleTime+runout-.6)viewerTag(cy)
   return
 }
 screenEffects();g.save();if($('shake').checked&&quality()>0)g.translate(shake*(r()-.5),shake*(r()-.5))
 let q=quality()
 if(q&&kick>0&&!win){let scale=1+kick*.022;g.translate(0,base);g.scale(scale,scale);g.translate(0,-base)}
 if(!win)tower();else debris(false)
 debris(true)
 for(let p of particles){
 g.save();g.translate(p.x,p.y);g.rotate(p.angle);g.globalAlpha=Math.min(1,p.life*3)
 box(-p.size/2,-p.size/3,p.size,p.size*.68,2,p.c);g.restore()}
 if(!win){
  let y=ballY()
  inkMist();aura(y);ball(y)
 }
 vignette()
 g.restore()
 if(!home){hud();if(!win&&!intro&&!paused)viewerTag(ballY());transition()}
}

function advance(elapsed){
 if(preview>0){
   let prev=runout-preview;preview=Math.max(0,preview-elapsed)
   if(prev<landAt&&runout-preview>=landAt)fx('bounce',.35)
 }else if(!paused){
  if(!home){
   if(playing||auto)liveTick(elapsed)
   if(playing&&eventId>=0&&events[eventId][3]>0&&!win&&!intro){
     eventTimer=Math.max(0,eventTimer-elapsed)
     if(eventTimer<=0)completeEvent(false)
   }
  }
  let dt=elapsed*(home?1:speeds[speed])*(timers.fast?1.6:timers.slow?.5:1)
  if(win||intro)dt=elapsed;else if(slow>0&&eventId<0&&quality()>0)dt*=.66
  while(!paused&&dt>0){step(Math.min(dt,1/120));dt-=1/120}
 }
}
// Animation frames may stop on a covered window or an inactive tab.
// Both clocks feed the same monotonic cursor, so waking up can't run a tick twice.
let last=0,paintAt=0,rafAt=0,lastBeat=0,workerClock=null,background=false
let bgTime=0,bgPlates=0,bgPowers=0,statusAt=-1,skipOldAudio=false
function clockStatus(now,force=false){
 if(!force&&now-statusAt<1000)return
 statusAt=now
 let state=paused?'Paused':home?'Home':background?'Playing in background':'Background play on'
 let report=bgTime>0?' · '+Math.floor(bgTime)+'s away · '+bgPlates+' plates · '+bgPowers+' powers':''
 let label=state+report
 if($('bgStatus').textContent!==label)$('bgStatus').textContent=label
}
function pump(now,fromRaf=false){
 if(fromRaf)rafAt=now
 if(now<=last)return
 let elapsed=(now-last)/1000
 last=now
 // Never replay hours of missed events or stack audio after PC sleep.
 let left=Math.min(elapsed,2)
 if(paused||home&&background)left=0
 while(left>1e-8&&!paused){
   let part=Math.min(left,1/30)
   skipOldAudio=left>.10
   if(background&&!home&&!preview)bgTime+=part
   advance(part)
   left-=part
 }
 skipOldAudio=false
 clockStatus(now)
 if((fromRaf||now-paintAt>=30)&&!(background&&(home||paused))){
   paintAt=now;draw()
 }
}
function frame(){
 requestAnimationFrame(frame)
 pump(performance.now(),true)
}
function awayChanged(){
 const now=performance.now()
 const away=document.hidden||!document.hasFocus()
 if(away===background)return
 pump(now)
 background=away
 held=false
 if(away){bgTime=bgPlates=bgPowers=0}
 else {if(innerWidth&&innerHeight&&(!C.width||!C.height))resize();draw()}
 clockStatus(now,true)
}
function backupPulse(now){
 // Leave an active, smoothly painting window to its native animation frames.
 if(now-rafAt>75 || document.hidden&&now-rafAt>29 || background&&now-rafAt>40){
   if(now-last>=15){
     pump(now)
   }
 }
}
function startClock(){
 last=rafAt=paintAt=lastBeat=performance.now()
 background=document.hidden||!document.hasFocus()
 clockStatus(last,true)
 window.addEventListener('blur',awayChanged)
 window.addEventListener('focus',awayChanged)
 document.addEventListener('visibilitychange',awayChanged)
 // At most one outstanding message, even while a window is being dragged.
 let url
 try{
   url=URL.createObjectURL(new Blob([
     "let timer;onmessage=e=>{clearTimeout(timer);timer=setTimeout(()=>postMessage(1),e.data)}"
   ],{type:'text/javascript'}))
   const worker=new Worker(url)
   workerClock=worker
   worker.onerror=()=>{worker.terminate();workerClock=null}
   worker.onmessage=()=>{
     let now=lastBeat=performance.now()
     worker.postMessage(paused||home?300:background||now-rafAt>75?30:125)
     backupPulse(now)
   }
   worker.postMessage(30)
 }catch{workerClock=null}
 finally{if(url)URL.revokeObjectURL(url)}
 // If workers are unavailable, throttled timers still consume elapsed wall time.
 setInterval(()=>{
   let now=performance.now()
   if(!workerClock||now-lastBeat>300)backupPulse(now)
 },100)
 requestAnimationFrame(frame)
}

window.onresize=()=>{resize();draw()}
resize();lobby();if(db.start||location.hash==='#auto'||location.hash==='#live'){
 play('auto')
 if(db.streamStart||location.hash==='#live')document.body.classList.add('clean')
}
connect();startClock()
})()