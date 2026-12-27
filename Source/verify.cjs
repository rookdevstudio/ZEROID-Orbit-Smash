const fs=require('fs'),assert=require('node:assert/strict')
let els={},saveobj={},timersTest=0
global.window=global;global.location={hash:''}; global.document={getElementById(id){return els[id]??={checked:true,value:40,lastChild:{},dataset:{},getContext(){return {}},append(){},classList:{toggle(){}}}},createElement(){return {}},querySelectorAll(){return []},body:{classList:{add(){},remove(){},contains(){return false}}}}
global.Audio=class{play(){return Promise.resolve()}pause(){}}
global.addEventListener=()=>{};global.setInterval=()=>{};global.setTimeout=()=>{}
global.localStorage={getItem(k){return saveobj[k]},setItem(k,v){saveobj[k]=v}}
global.WebSocket=class{constructor(url){assert.equal(url,'ws://127.0.0.1:8080/');this.readyState=1}send(s){assert.equal(JSON.parse(s).request,'Subscribe');this.onmessage({data:JSON.stringify({id:'orbit-live',status:'ok'})})}}
let js=fs.readFileSync(require('node:path').join(process.argv[2]||require('node:path').resolve(__dirname,'..'),'Play.js'),'utf8')
let tests=String.raw`
W=450;H=840;lobby()
assert.equal(db.coins,60);assert(home)
chooseSkin(11);assert.equal(db.skin,0)
play('auto');connect();sock.onmessage({data:'{"request":"Hello"}'});assert(connected)
for(let [i,p] of powers.entries()){
 let platform=['YouTube','Twitch','Kick'][i%3],u={name:'User'+i,id:String(i)}
 let obj={event:{source:platform,type:i%3===0?'Message':'ChatMessage'},data:{user:u,[i%3===0?'message':'text']:'!'+p,messageId:'m'+i}}
 for(let j=0;j<2;j++)sock.onmessage({data:JSON.stringify(obj)})
}
assert.equal(queue.length,9);assert(!command('hello fire test'));assert.equal(command('🔥'),'fire');assert.equal(command(' FIRE '),'fire');assert.equal(command('💥'),'boom')
let order=[],prev=0,lvlt=0,highTime=0,oldLevel=1,rows=[],cc=0
for(let j=0;j<120*24000&&level<=100;j++){
 liveTick(1/120);step(1/120);lvlt++
 if(level!==oldLevel){let times=(db.tally.rush||0)-cc;rows.push([oldLevel,Math.round(lvlt/120),times]);cc=db.tally.rush||0;highTime=Math.max(highTime,lvlt/120);lvlt=0;oldLevel=level}
 if(hits>prev){prev=hits;order.push(lastPower)}
 assert(isFinite(alt));assert(pieces.length<500)
}
console.log('Sample [level, seconds, rushes]',rows.filter(row=>[1,5,10,20,25,40,60,80,100].includes(row[0])))
assert(rows.slice(5).every(x=>x[1]>30))
assert.deepEqual(order,powers);assert.equal(level,101);assert.equal(db.tally.cores,20)
console.log('100 levels, slowest',highTime,'s, score',score, 'coins',db.coins,'cores',db.tally.cores,'commands',order)
let money=db.coins;claim(0);claim(0);assert.equal(db.coins,money+45);page('Skins');chooseSkin(1);assert.equal(popup,'Unlock skin');chooseSkin(1);chooseSkin(1);assert.equal(db.coins,money+45-120)
assert.equal(db.skin,1);assert.equal(JSON.parse(localStorage.getItem(key)).skin,1)
console.log('Rewards, double claim protection, save, skin purchase and equip passed')
play('manual');assert.equal(level,1);for(let i=0;i<400;i++)step(1/120);assert.equal(index,0);dive()
for(let i=0;i<80&&index===0;i++)step(1/120);assert(index>0)
held=false;let z=index;for(let i=0;i<400;i++)step(1/120);assert.equal(index,z)
for(let j=0;j<3&&!finished;j++){rings[index].bad=[0,1,2,3,4,5,6,7,8,9,10,11];rush=0;dive();for(let i=0;i<80&&!paused;i++)step(1/120)}
assert(finished);let prevCash=db.coins;revive();assert.equal(db.coins,prevCash-45);assert(!finished);assert.equal(hp,1)
console.log('Manual idle, attack, release, damage, revive passed')
for(let ev=0;ev<3;ev++){
 play('manual',ev);testPower('fire');assert.equal(queue.length,0);dive()
 for(let i=0;i<120*60&&!finished;i++){
  if(!win){let l=rings[index];let zone=((front-l.a-l.w/120+T)%T)/A;held=!!rush||!l.bad.includes(Math.floor(zone))}
  step(1/120)
 }
 console.log('Event',ev,progress,popup)
 assert.equal(popup,'Event won')
}
assert.equal(db.tally.event,3);assert(db.medals[2]);db.day='old';daily();assert.equal(db.rewards.length,0);assert(!db.medals[2]);console.log('Daily rollover passed')
validSave({skin:9999,owned:[null,-2,0,999],world:234,high:null,detail:17,trail:88})
assert.equal(db.skin,0);assert.deepEqual(db.owned,[0]);assert.equal(quality(),2);assert.equal(db.trail,0)
for(let q=0;q<3;q++){
 db.detail=q;play('auto')
 for(let n=0;n<6;n++){
  setTrail(n);assert.equal(JSON.parse(localStorage.getItem(key)).trail,n)
  for(let k=0;k<240;k++){
   if(k%49===0&&!win)playPower({cmd:'mega',user:'Test'})
   step(1/120)
   assert(pieces.length<=[13,25,38][q] && sparks.length<=[26,48,78][q] && trail.length<=16)
   assert(waves.length<=8 && puffs.length<=16 && ripples.length<=6)
   assert(Number.isFinite(ballY()))
   for(let p of pieces)assert(Number.isFinite(p.x+p.y+p.z+p.rx+p.ry+p.rz))
  }
 }
}
console.log('Out-of-range save, 3 detail presets, 6 trail options and effect budgets passed')
play('manual');db.ink=true;db.detail=2;alt=0;step(1/120)
const firstMark=rings[0].ink[0],oldAngle=rings[0].a
for(let t=0;t<22;t++)step(1/120)
assert.equal(firstMark.angle,oldAngle);assert.notEqual(rings[0].a,oldAngle)
assert.equal(index,0);assert(drops.length>0)
for(let j=0;j<120*32;j++)step(1/120)
assert(rings[0].ink.length<=4&&drops.length<=18)
$('ink').checked=false;$('ink').onchange();assert(!drops.length&&!rings[0].ink.length)
$('ink').checked=true;$('ink').onchange()
play('auto');start(5);index=total-1;rings[index].armor=1;alt=0;step(1/120)
assert(win>0);assert.equal(db.auto,6);let before=db.coins
delay=0;enqueue('ice','Live tester')
for(let i=0;i<Math.ceil((finaleTime+runout)*120)+4;i++){liveTick(1/120);step(1/120)}
assert.equal(level,6);assert.equal(queue.length,1);assert(intro>0);assert.equal(db.coins,before)
for(let i=0;i<56;i++){liveTick(1/120);step(1/120)}
assert.equal(queue.length,0);assert.equal(lastPower,'ice');assert.equal(stageFans,1)
assert.equal(stageScore,score);assert.equal(stageCombo,0)
console.log('Ink rotation and budget, host toggles, single reward, finish landing, medal transition and live queue passed')
// Consecutive breaks only. Every chat skill must leave rush locked until earned.
play('manual');start(1);held=true
function impact(bad=false,armor=0){
 let l=rings[index];l.bad=bad?Array.from({length:12},(_,i)=>i):[];l.armor=armor
 alt=0;v=-20;cam=0;step(1/120)
}
for(let i=0;i<6;i++){impact();assert(!rush)}
assert.equal(charge,6);held=false;impact();assert.equal(charge,0);assert.equal(chain,0)
held=true
for(let cmd of powers){playPower({cmd,user:'HOST'});assert.equal(rush,0)}
assert.equal(goal(),5)
for(let i=0;i<4;i++){impact();assert(!rush)}
impact();assert.equal(rush,15);let hp0=hp,at=index
for(let i=0;i<15;i++){impact(true,i===7?3:0);assert.equal(rush,14-i)}
assert.equal(index,at+15);assert.equal(hp,hp0);assert.equal(charge,0)
impact(true);assert.equal(hp,hp0-1);assert.equal(rush,0)
play('manual');start(26);held=true;assert.equal(goal(),10)
for(let i=0;i<9;i++){impact();assert.equal(rush,0)}
impact();assert.equal(rush,15);held=false;impact();assert.equal(rush,0)
console.log('No fire from commands alone. Streak, release, hazard, armor, 15 hits and cooldown verified.')
play('auto');start(8);let chatVote=(name,cmd)=>chat({event:{source:'Twitch',type:'ChatMessage'},data:{user:{name},text:cmd}})
chatVote('a','!sun');assert.equal(sun,0);index=sectionSize*3
chatVote('a','!sun');chatVote('a','!moon');assert.equal(sun,1);assert.equal(moon,0)
chatVote('b','!moon');assert.equal(winner(),'')
chatVote('c','!moon');assert.equal(winner(),'moon');nextTower()
assert.equal(perk,'moon');assert.equal(sun+moon,0);intro=0;let s0=score;impact();assert.equal(score-s0,20)
index=sectionSize*3;chatVote('a','!sun');nextTower();assert.equal(perk,'sun')
for(let i=2;i<24;i+=3)assert(rings[i].gold&&rings[i].coin&&!rings[i].bad.length)
console.log('Vote window, duplicate rejection, ties, Moon scoring and Sun gold verified.')
play('auto');start(3);assert(!badge);delay=0
global.Image=class {set src(v){this.url=v;this.naturalHeight=48;this.naturalWidth=48;this.onload()}}
const profileA='https://yt3.ggpht.com/sample'
const profileB='https://files.kick.com/images/user/demo.jpg'
function send(src,who,url,cmd){
 let u={name:who,id:who}
 if(src==='Kick')u.profilePicture=url;else u.profileImageUrl=url
 chat({event:{source:src,type:src==='YouTube'?'Message':'ChatMessage'},data:{messageId:'msg'+who,user:u,message:cmd}})
}
send('YouTube','தமிழ் Gamer',profileA,'!fire')
send('Kick','Another',profileB,'!ice')
assert(!badge);assert.equal(queue.length,2);liveTick(.01)
assert.equal(badge.name,'தமிழ் Gamer');assert.equal(badge.photo.img.url,profileA);assert.equal(badge.cmd,'fire')
liveTick(2.45);assert.equal(badge.name,'Another');assert.equal(badge.photo.img.url,profileB)
send('Twitch','No photo','','!gold');liveTick(2.45)
assert.equal(badge.name,'No photo');assert.equal(badge.symbol,'N');assert(!badge.photo)
assert(!portraitURL('https://youtube.com.bad.invalid/abc','YouTube'))
assert(!portraitURL('https://yt3.ggpht.com.fake.test/demo','YouTube'))
assert(!portraitURL('http://yt3.ggpht.com/demo','YouTube'))
$('photos').checked=false;$('photos').onchange();assert.equal(avatarCache.size,0)
assert.equal(loadPortrait(profileA),null)
$('names').checked=false;$('names').onchange();assert.equal(badge,null)
$('names').checked=true;$('names').onchange();$('photos').checked=true;$('photos').onchange()
start(2);index=total-5;send('YouTube','Vote',profileA,'!moon');liveTick(.01);assert.equal(badge.cmd,'moon')
let oldScore=score,oldIndex=index;previewFinish();assert.equal(preview,runout)
assert.equal(score,oldScore);assert.equal(index,oldIndex)
console.log('Viewer badge timing, avatar selection, privacy, vote, fallback, preview and photo host tests passed')

preview=0;play('auto');start(1);delay=0;intro=0
last=rafAt=100;paintAt=100;background=true;document.hidden=true
let timer0=tick,score0=score
enqueue('ice','Away viewer')
for(let i=1;i<=200;i++)backupPulse(100+33*i)
assert.equal(lastPower,'ice');assert.equal(bgPowers,1)
assert(score>score0&&bgPlates>0);assert(Math.abs(tick-timer0-6.6)<1e-6)
let recorded=tick
pump(last,true);assert.equal(tick,recorded)
for(let i=0;i<6;i++)backupPulse(last+1000)
assert(Math.abs(tick-recorded-6)<1e-6)
paused=true;recorded=tick;let heldScore=score
for(let i=0;i<3;i++)backupPulse(last+1000)
assert.equal(tick,recorded);assert.equal(score,heldScore)
paused=false;document.hidden=false;background=false
for(let i=0;i<120;i++){pump(last+16,true);backupPulse(last+5)}
assert(Math.abs(tick-recorded-1.92)<1e-6)
let tResume=tick;backupPulse(last+3600000)
assert(Math.abs(tick-tResume-2)<1e-6)
console.log('Hidden play, background command, throttled timers, pause, foreground handoff and sleep cap passed')
})()`
eval(js.slice(0,js.indexOf('window.onresize='))+tests)
