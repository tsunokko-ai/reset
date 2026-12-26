'use strict';
// Built by ../build.py from the figure of the daily news. Do not edit here.
const HOST=(()=>{const M={},R={};
R['./bust.cjs']=(module,require)=>{
// How the host's half-length pictures bend (alive.cjs asks for it instead of its own field when shape.json says "bust"). Coordinates: 1254 px pictures of host/.
const {sin,cos,abs,min,max,PI,hypot,exp,sqrt}=Math,T=2*PI,sat=x=>x<0?0:x>1?1:x,sm=(a,b,x)=>{x=sat((x-a)/(b-a));return x*x*(3-2*x)}
// body=true: only what the trunk does (for the arm and hand layers)
module.exports=(g,p,body)=>{const q=g[p.face],t=p.t,[nx,ny]=q.neck,[fx,fy,frx,fry]=q.face,B=sin(T*t/3.1),ca=cos(p.tilt),sa=sin(p.tilt),bob=p.nod*8,pitch=p.nod*9+2.5*B+15*(p.read||0),wave=q.wave,still=q.still,hold=q.hold||[],locks=q.locks||[],hang=q.hang||[],brow=q.brow||[],tap=q.tap,flop=q.flop,low_=p.low||0,open=p.open||0,talks=p.mouth&&p.mouth!=='closed'&&p.mouth!=='hum',[mx,my]=q.mouth,[lo,hi]={wide:[.5,1.12],laugh:[.55,1.1],small:[.7,1.5],round:[.72,1.22],ee:[.75,1.2]}[p.mouth]||[1,1],gape=talks?lo+(hi-lo)*sat((open-.12)/.72):1,lift=q.lift||[],ear=q.ear,read=p.read||0
 return (X,Y,out)=>{let dx=0,dy=0,free=1
  const spin=(x,y,a,w)=>{const c=cos(a),s=sin(a),u=X-x,v=Y-y;dx+=w*(u*c-v*s-u);dy+=w*(u*s+v*c-v)}
  if(body!==true){
  if(wave)free*=sm(wave[2]*.8,wave[2]*1.25,hypot(X-wave[0],Y-wave[1]))      // around the waving hand (its own layer, turned in alive.cjs) nothing else moves
  const h=(1-sm(ny-10,ny+105,Y))*(still?sm(still[2]*.9,still[2]*1.45,hypot(X-still[0],Y-still[1])):1);if(h>0){const x=X-nx,y=Y-ny;dx+=(x*ca-y*sa-x)*h;dy+=(x*sa+y*ca-y+bob)*h                                       // head around the neck, horns and all
   const F=exp(-(((X-fx)/185)**2)-(((Y-fy-4)/158)**2))*h;dx+=p.turn*20*F;dy+=pitch*F
   const r=hypot((X-fx)/frx,(Y-fy)/fry),w=sm(1.05,1.7,r)*sm(fy-120,fy+150,Y)*h*free;dx-=p.turn*7*sm(1.05,1.5,r)*h
   if(w>0){const z=T*t/2.6+X*.004;dx+=w*(8*sin(z)+3*sin(z*2.2+Y*.016)+p.hx*1.3);dy+=w*(4*sin(z-1.1)+p.hy*.9)}
   for(const[x,y]of q.eyes){const a=(X-x)/108,b=(Y-y)/88,k=1-sm(.55,1.05,hypot(a,b));if(k>0){dy+=k*(Y-y)*.075*(p.wide||0);dx+=k*(X-x)*.03*(p.wide||0)}}                  // eyes a touch larger
   if(talks||open>.02){const k=1-sm(.55,1.1,hypot((X-mx)/82,(Y-my)/64));if(k>0){dy+=k*(Y-my+20)*(gape-1);dx-=k*(X-mx)*(gape-1)*.16}dy+=7*open*exp(-(((X-mx)/125)**2)-(((Y-my-76)/40)**2))}   // the mouth opens as far as the voice is loud, the chin follows
   if(ear){const[x,y,R,s]=ear,k=(1-sm(.6,1.1,hypot(X-x,Y-y)/R))*sm(4,48,(X-x)*s);if(k>0)spin(x,y,-s*.2*(p.ear||0),k)}
   for(const[x,y,rx,ry]of brow){const k=1-sm(.35,1,hypot((X-x)/rx,(Y-y)/ry));if(k>0)dy-=k*p.brow*10}
   if(flop){const[x,y,R]=flop,k=(1-sm(.45,1,hypot(X-x,Y-y)/R))*sm(0,90,g.root-Y);if(k>0){dx+=k*(8*sin(T*t/1.05)*(.35+p.talk)+p.hx*1.5);dy+=k*(p.hy*1.3-2)}}}
  for(const[x,y0,y1,w,m]of locks){const k=(1-sm(w*.6,w*1.35,abs(X-x)))*(1-sm(y1+24,y1+90,Y));if(k>0&&Y>y0){const u=min(1,(Y-y0)/(y1-y0))**1.4*k*free,z=T*t/3+x*.004-Y*.0042;dx+=u*((m||1)*(15*sin(z)+5*sin(z*2.1+1))+p.hx*1.9);dy+=u*(4*sin(z-1.2)+p.hy*.8)}}       // long hair beside the body
  for(const[x,y0,y1,w,m]of hang){const k=(1-sm(w*.7,w*2.1,abs(X-x)))*(1-sm(y1+8,y1+46,Y));if(k>0&&Y>y0){const u=sat((Y-y0)/(y1-y0))*k*free;dx+=u*m*(6*sin(T*t/1.7+x*.02)+p.hx*1.6);dy-=u*u*abs(p.hx)*.12}}                             // tassels and earrings
  for(const[x,y,rx,ry,m]of hold){const k=1-sm(.62,1.12,hypot((X-x)/rx,(Y-y)/ry));if(k>0){dy-=k*m*(15*p.arm+2.2*sin(T*t/3.1+.9)-46*low_+9*read);dx+=k*m*2.5*sin(T*t/4.3)}}                                                                        // hands with the tablet
  if(tap){const k=1-sm(.4,1.1,hypot(X-tap[0],Y-tap[1])/tap[2]),z=(t%2.8)/.34;if(k>0&&z<2)dy+=k*7*abs(sin(PI*z))}                                                                                                                       // finger taps the cheek
  }
  for(const[x,y,rx,ry,m]of lift){const k=1-sm(.5,1.1,hypot((X-x)/rx,(Y-y)/ry));if(k>0)dy+=k*m*low_}                                                                                                      // the hand comes up into the new pose
  const up=1-sm(1010,1190,Y),bust=sm(ny+20,ny+120,Y)*(1-sm(ny+290,ny+400,Y));dy-=(6*B-24*low_)*(1-sm(ny+60,1185,Y));dx+=(X-nx)*.011*B*bust                                          // breath
  const low=max(up,1-sm(q.cut[0]-75,q.cut[0],X),sm(q.cut[1],q.cut[1]+75,X));   // the straight lower edge of the picture stays put, the hair beside it may swing
  out[0]=dx*low+p.lean*1.5*max(0,g.feet-Y);out[1]=dy*low}}
// angle of the waving hand, the fingers a little later: two or three waves, a short rest, again
module.exports.wave=p=>{const E=t=>.25+.75*sm(-.55,.05,sin(T*t/3.3+1.2));return r=>{const t=p.t-.055*r/240;return -.03-.34*(p.low||0)+.235*sin(T*t/.62)*E(t)*(1+.15*sat(p.talk))}}
// the inviting arm: swings with the voice, points a little higher on stressed words, the hand follows later; low = down at the side while she changes the pose
module.exports.show=p=>{const t=p.t,k=.4+.6*sat(p.talk*1.6),beat=.075*sin(T*t/2.7+.4)*k+.17*(p.point||0)-.42*(p.low||0),flick=.1*sin(T*t/2.7-.6)*k+.16*(p.point||0)-.3*(p.low||0);return r=>beat+flick*sm(215,440,r)}

};
R['./act.cjs']=(module,require)=>{
// Acting: turns a scene (30 fps loudness, mouth shapes, which face when) into motion tracks. The whole scene is worked out at once, so every frame can be drawn alone.
// act({n,env,shape,faces:[{at,face}],wink:[[a,b]],pout:[[a,b]],seed}) -> {i -> pose}
const {sin,cos,abs,max,min,PI,sign,exp}=Math,T=2*PI
const MOOD={ // tilt, turn: size of a pose change; nod: weight of an accent; base: resting pose; look: where the eyes go first
 base:{tilt:.042,turn:.75,nod:1,hop:1,rest:[0,0]},taunt:{tilt:.05,turn:.8,nod:1.1,hop:1,rest:[-.018,-.25]},angry:{tilt:.03,turn:.45,nod:1.7,hop:1.6,rest:[0,.1]},
 pray:{tilt:.026,turn:.35,nod:1.3,hop:.6,rest:[.006,.04]},show:{tilt:.036,turn:.65,nod:1.1,hop:1,rest:[-.012,-.25]},think:{tilt:.024,turn:.45,nod:.6,hop:.45,rest:[.014,.1]},wave:{tilt:.045,turn:.5,nod:1,hop:1.1,rest:[0,0]},   // the host
 cheer:{tilt:.034,turn:.4,nod:1.1,hop:.8,rest:[0,0]},lose:{tilt:.022,turn:.35,nod:.6,hop:.3,rest:[.03,0]}}
module.exports=function act(d){
 const {n,env,shape}=d,rnd=(k=>()=>{k=(k*16807)%2147483647;return k/2147483647})((d.seed||7)*7919+11),faceAt=i=>d.faces.filter(f=>f.at*30<=i+.01).at(-1).face
 // phrases and accents out of the loudness
 const ph=[];let a=-1,q=0;for(let i=0;i<=n;i++){const on=i<n&&env[i]>.3;if(on){if(a<0)a=i;q=0}else if(a>=0&&++q>=4||i===n&&a>=0){if(i-q-a>4)ph.push([a,i-q]);a=-1;q=0}}
 const ac=[];for(let i=3;i<n-3;i++){const lo=min(...env.slice(max(0,i-8),i));if(env[i]>.55&&env[i]>=max(...env.slice(i-3,i+4))&&env[i]-lo>.12&&(!ac.length||i-ac.at(-1)[0]>=9))ac.push([i,min(1,(env[i]-lo)*1.6)])}
 // key poses: a new one for every phrase, small ones in silence
 const key=[],flips=d.faces.slice(1).map(f=>Math.round(f.at*30));let s=rnd()<.5?-1:1;const add=(i,k,why)=>{const m=MOOD[faceAt(i)];s=-s;key.push({i,tilt:m.rest[0]+s*m.tilt*k*(.75+.5*rnd()),turn:m.rest[1]-s*m.turn*k*(.7+.6*rnd()),lean:-s*.011*k*(.6+.8*rnd()),why})}
 add(0,.35,'idle');for(const[p,e]of ph){add(max(0,p-3),1,'talk');for(let i=p+34;i<e-12;i+=30+rnd()*16|0)add(i,.8,'talk')}for(const f of flips)add(f,.9,'flip')
 for(let i=20;i<n-20;i++)if(!key.some(k=>abs(k.i-i)<38)&&env[i]<.2)add(i,.45,'idle');key.sort((x,y)=>x.i-y.i)
 // eyes: glance first, then the head follows; blinks between, never two things at once
 const eye=Array(n).fill(''),put=(i,s)=>s.forEach((v,j)=>{if(i+j>=0&&i+j<n)eye[i+j]=v}),B=['half','half','shut','shut','shut','half','half'];for(const k of key)if(k.why!=='flip'&&abs(k.turn)>.3&&rnd()<(k.why==='idle'?.9:.6))put(k.i-3,Array(k.why==='idle'?22:16).fill(k.turn<0?'left':'right'))
 for(const[a,b,w]of d.look||[]){const g=w==='left'?-1:1;put(a*30|0,Array(Math.min(30,(b-a)*30|0)).fill(w));for(const k of key)if(k.i>=a*30-4&&k.i<b*30)k.turn=k.turn*.6+g*.4}   // listening: eyes and face go to the speaker
 const bl=flips.map(f=>f-3),free=b=>bl.every(q=>abs(q-b)>=34)&&b>10&&b<n-8,tryB=b=>free(b)&&bl.push(b);for(const k of key)if(k.why==='talk'&&rnd()<.45)tryB(k.i+12);for(let i=18+rnd()*30|0;i<n;i+=50+rnd()*55|0)tryB(i);for(const b of bl.slice()){put(b,B);if(!flips.includes(b+3)&&rnd()<.15)put(b+10,B)}
 // joy: eyes happily closed, wide open now and then; sorrow: heavy lids
 let run=0;for(let i=0;i<n;i++){const f=faceAt(i);run=f==='cheer'||f==='wave'?run+1:0;if(f==='cheer'||f==='wave'){const q=(run+(d.seed||7)*13%30)%96;eye[i]=q>=34&&q<78?(q<37||q>=75?'half':'joy'):''}else if(f==='lose'&&eye[i]===''&&i%74>58)eye[i]='half';else if(f==='think'&&eye[i]===''&&env[i]<.2&&i%104>36&&i%104<84)eye[i]='up'}
 for(const[a,b]of d.smile||[]){const x=Math.round(a*30),y=Math.round(b*30);for(let i=max(0,x);i<min(n,y);i++)if(!['cheer','wave','think'].includes(faceAt(i)))eye[i]=i<x+2||i>=y-2?'half':'smile'}   // eyes laugh
 // cheering body: two real hops (knees bend, push off, short flight, knees give on landing), then a while of bouncing on the spot
 const HOP=23,joy=Array(n).fill(null);{let a=-1;for(let i=0;i<=n;i++){const on=i<n&&faceAt(i)==='cheer';if(on&&a<0)a=i;if(!on&&a>=0){const len=i-a,H=(d.jump??1),st=[];for(let s=(a?3:5)+(d.late||0);s+HOP+8<len;s+=2*HOP+58+(rnd()*16|0)){st.push(s);if(s+2*HOP+8<len)st.push(s+HOP)}
  for(let j=0;j<len;j++){const o={J:0,c:0,tuck:0,raise:0,str:0,land:0,push:0,busy:0},idle=j/30/.64*T;for(const s of st){const k=j-s;if(k<0||k>HOP+12)continue;if(k<=HOP)o.busy=1
     if(k<7){const w=k<5?(k/5)**2*(3-2*k/5):cos(PI/2*(k-5)/2);o.c=max(o.c,34*w);o.raise=-.2*sin(PI/2*min(1,k/4))+(k>4?.2*(k-4)/3:0)}
     else if(k<18){const u=(k-7)/11;o.J=4*62*H*u*(1-u);o.tuck=13*H*sin(PI*u);o.raise=.13*sin(PI*min(1,u*1.3)*.5)*(u>.75?1-(u-.75)*2.4:1);o.str=.075*abs(1-2*u);o.push=k===7?1:0}
     else{const x=k-18;o.c=max(o.c,34*(x+.6)/2.6*exp(1-(x+.6)/2.6));o.raise=o.raise||-.1*exp(-x/4);o.land=k===18?1:0}}
    if(!o.busy){const f=min(1,min(99,...st.map(s=>s>j?s-j:99))/6,min(99,...st.map(s=>s<j?j-s-HOP:99))/14,j/6,(len-j)/6);o.c+=f*(6-6*cos(idle));o.raise+=f*.06*sin(idle+.6)}joy[a+j]=o}a=-1}}}
 // springs
 const mk=(f,z)=>({x:0,v:0,go(to,dt){const w=T*f;this.v+=(w*w*(to-this.x)-2*z*w*this.v)*dt;this.x+=this.v*dt}}),S={tilt:mk(1.9,.5),turn:mk(2.1,.62),lean:mk(1.3,.55),nod:mk(3.1,.34),hop:mk(3.4,.3),hx:mk(1.55,.2),hy:mk(1.9,.24),sk:mk(1.25,.2),brow:mk(3.6,.45),arm:mk(2.6,.36),bow:mk(2.3,.18),fly:mk(3.4,.5),up:mk(6.5,.62)}
 const out=[];let ki=-1;for(let i=0;i<n;i++){const f=faceAt(i),m=MOOD[f],t=i/30;while(ki+1<key.length&&key[ki+1].i<=i){ki++;if(key[ki].why==='talk')S.hop.v+=.62*m.hop;if(key[ki].why==='flip')S.hop.v-=1.5,S.nod.v-=.6}const k=key[max(0,ki)]
  for(const[j,w]of ac)if(j-2===i){S.nod.v+=11*w*m.nod;S.arm.v+=9*w*m.nod;S.brow.v+=8*w;S.hop.v-=.35*w*m.hop}
  if(f==='lose'&&i%52===20&&env[i]<.3)S.hop.v+=.42,S.nod.v-=2.2   // a sob
  const Q=joy[i];if(Q){if(Q.push)S.nod.v-=6;if(Q.land)S.nod.v+=10}
  const W=(d.wink||[]).some(([a,b])=>t>=a&&t<b),talk=env[i],sway=.012*sin(T*t/4.1+1)+.006*sin(T*t/1.9);for(let z=0;z<4;z++){const dt=1/120;S.tilt.go(k.tilt+sway+(W?-.035:0),dt);S.turn.go(k.turn,dt);S.lean.go(k.lean+.004*sin(T*t/3.3),dt);S.nod.go(0,dt);S.hop.go(0,dt);S.arm.go(.35*talk,dt);S.brow.go(f==='taunt'?.25*talk:f==='angry'?-.35:.45*talk*sin(T*t/2.2)**2,dt);const X=S.tilt.x*300+S.lean.x*900,Y=S.nod.x*6-S.hop.x*90;S.hx.go(X,dt);S.hy.go(Y,dt);S.sk.go(S.lean.x*700,dt);S.bow.go(X*.6,dt)}
  const X=S.tilt.x*300+S.lean.x*900,Y=S.nod.x*6-S.hop.x*90,shake=f==='angry'?(.5+.9*talk):0,P=(d.pout||[]).some(([a,b])=>t>=a&&t<b),e=eye[i]
  out.push({face:f,t,talk,mouth:W?'tongue':P&&shape[i]===0?'pout':e==='smile'&&shape[i]===3?'laugh':e==='up'&&shape[i]===0?'hum':['closed','small','round','wide','ee'][shape[i]],eyeL:W?'':e,eyeR:W?'wink':e,tilt:S.tilt.x,turn:S.turn.x,lean:S.lean.x,nod:S.nod.x,hop:S.hop.x,hx:S.hx.x-X,hy:S.hy.x-Y,sk:S.sk.x-S.lean.x*700,bow:S.bow.x-X*.6,brow:S.brow.x,arm:S.arm.x,shx:shake*2.6*sin(i*2.9),shy:shake*1.8*sin(i*4.1+1)});if(Q){const q=out.at(-1),body=Q.c-Q.J;for(let z=0;z<4;z++){S.fly.go(body,1/120);S.up.go(Q.raise+.1*S.arm.x,1/120)}const lag=S.fly.x-body;q.jump=Q.J;q.crouch=Q.c;q.tuck=Q.tuck;q.hop+=Q.str-Q.c/34*.05;q.hy+=lag*.3;q.fly=lag;q.raise=S.up.x;q.raise2=(out.at(-3)||q).raise??q.raise;if(Q.busy&&!env.slice(max(0,i-14),i+14).some(e=>e>.3)&&!W)q.mouth='wide'}else{S.fly.x=S.fly.v=S.up.x=S.up.v=0}}
 return Object.assign(out,{key,ph,ac,eye})}

};
R['./hostact.cjs']=(module,require)=>{
// The host's acting: act.cjs plus what only she does. Every value is worked out for the whole scene at once, like there.
// point: stressed words for the long arm · open: how far the mouth is open (loudness, smooth) · wide: eyes a touch larger after a blink and on stressed words · low: arms lowered while she changes the pose · read: nods over her tablet · ear: ear twitch · tr.twinkle: winks
const act=require('./act.cjs'),{sin,cos,exp,min,max,PI,round}=Math,T=2*PI
module.exports=function(d){
 const n=d.n,end=i=>(d.faces[i+1]||{at:n/30}).at,flips=d.faces.slice(1).map(f=>round(f.at*30)),shape=d.shape.slice(),env=d.env
 for(let i=1;i<n-1;i++)if(shape[i]!==shape[i-1]&&shape[i]!==shape[i+1])shape[i]=shape[i-1]                          // no mouth for a single frame
 // a wide mouth needs a voice: when it is quiet the small one (the wide picture pressed too flat would fold at the lower lip)
 {const l=i=>i<0||i>=n||!shape[i]?0:env[i],o=i=>(l(i-2)+2*l(i-1)+3*l(i)+2*l(i+1)+l(i+2))/9,q=shape.map((v,i)=>v===3&&o(i)<.4);for(let i=0;i<n;i++)if(q[i])shape[i]=1;for(let i=1;i<n-1;i++)if(shape[i]!==shape[i-1]&&shape[i]!==shape[i+1]&&shape[i]!==0)shape[i]=shape[i-1]===0||shape[i-1]===3&&o(i)<.4?1:shape[i-1]}
 // eyes with a purpose: to the board when she points at it, a small nod when she takes the tablet
 const look=[...(d.look||[])],read=[];d.faces.forEach((f,i)=>{const b=end(i);if(f.face==='show'&&b-f.at>1.5)look.push([f.at+(f.at?.12:.45),f.at+(f.at?.95:1.25),'left']);if(f.face==='base'&&d.notes!==0){for(let t=f.at+(f.at?.1:2.2);t+1.6<b;t+=5.6)read.push([t===f.at+.1?round(f.at*30)+2:round(t*30),round((t+.45)*30),t===f.at+.1])}})
 const tr=act({...d,shape,look}),mk=(f,z)=>({x:0,v:0,go(to){const w=T*f;for(let q=0;q<4;q++){this.v+=(w*w*(to-this.x)-2*z*w*this.v)/120;this.x+=this.v/120}return this.x}}),W=mk(3.6,.45),R=mk(2.2,.7),A=mk(1.35,.75)
 const loud=i=>i<0||i>=n||!shape[i]?0:env[i],K=[1,2,3,2,1]
 // blinks: open - half2 - shut - half2 - half1 - open, lids from lids.py, with the eyes still where they looked; from and to laughing eyes only 'half1'
 const E=tr.map(p=>p.eyeL),set=(i,v)=>{if(i>=0&&i<n)tr[i].eyeL=tr[i].eyeR=v},gaze=(i,j)=>{const g=i>=0&&i<n&&tr[i].face===tr[j].face?E[i]:'';return['left','right','up'].includes(g)?g:''}
 {const G=['left','right','up'],runs=()=>{const r=[];for(let i=0;i<n;){let j=i;while(j<n&&E[j]===E[i]&&tr[j].face===tr[i].face)j++;r.push([i,j,E[i]]);i=j}return r},put=(a,b,v)=>{for(let i=a;i<b;i++){E[i]=v;set(i,v)}}
  runs().forEach(([a,b,v],k,r)=>{const p=r[k-1],q=r[k+1];if(v===''&&b-a<12&&p&&q&&p[2]===q[2]&&G.includes(p[2])&&tr[p[0]].face===tr[q[0]].face)put(a,b,p[2])})      // no flickering glances: short gaps are filled,
  runs().forEach(([a,b,v])=>{if(G.includes(v)&&b-a<9)put(a,b,'')})                                                                                                  // very short ones dropped
  runs().forEach(([a,b,v],k,r)=>{const p=r[k-1],q=r[k+1];if(v==='half'&&p&&q&&p[2]==='smile'&&q[2]==='shut'&&tr[a].face===tr[p[0]].face){put(a,b,'smile');if(tr[q[0]].face===tr[a].face)put(q[0],q[1],'smile')}})}   // laughing eyes stay closed through a change of pose
 for(let i=0;i<n;i++){if(E[i]!=='half')continue;let j=i;while(j<n&&E[j]==='half'&&tr[j].face===tr[i].face)j++;const wave=tr[i].face==='wave',L=j-i,to=E[j]??'',from=E[i-1]??'',dark=v=>wave?v==='':v==='shut'||v==='smile',closing=wave?to==='':dark(to),laugh=to==='smile'||from==='smile'
  for(let q=0;q<L;q++){const k=closing?L-1-q:q,g=wave?'':closing?gaze(i-1,i):gaze(j,i);set(i+q,laugh?(k===0?'smile':k===1?'half2'+g:g):wave?(k===0?(closing?'':'half2'):k===1?(closing?'half2':'half1'):'joy'):closing?(k===0?'shut':'half2'+g):k===0?'half2'+g:'half1'+g)}i=j-1}
 // a wink after the last word of a wave
 tr.twinkle=[];if(d.winks!==0)d.faces.forEach((f,i)=>{if(f.face!=='wave')return;const a=round(f.at*30),b=min(n,round(end(i)*30));let z=-1;for(let j=a;j<b;j++)if(shape[j])z=j;if(z>0&&b-z>27&&z-a>24){const s=z+4,e=min(b-4,s+22);for(let j=max(a,s-8);j<b;j++){tr[j].eyeL='joy';tr[j].eyeR=j>=s&&j<e?'':'joy'}tr[s-1].eyeR='half2';tr[e].eyeR='half2';tr[min(b-1,e+1)].eyeR='half1';tr.twinkle.push(s/30)}})
 for(let i=0;i<n;i++){const p=tr[i],q=tr[i-1]
  p.open=K.reduce((s,k,j)=>s+k*loud(i+j-2),0)/9
  if(q&&q.eyeL!==''&&q.eyeL!=='joy'&&(p.eyeL===''||p.eyeL==='joy'))W.v+=9
  p.wide=W.go(.35*max(0,p.brow))
  p.read=R.go(read.some(([a,b])=>i>=a&&i<b-3)?1:0)
  p.point=A.go(p.arm)   // the long arm answers more slowly than a small hand
  p.low=0;for(const f of flips){const j=i-f;if(j>=0&&j<24)p.low+=exp(-j/4.5)*cos(j*.42);else if(j<0&&j>-5)p.low+=.8*((5+j)/4)**2}
  if(p.low<0)p.low*=.55
  p.ear=0;const tw=j=>j>=0&&j<16?sin(T*j/7)*exp(-j/5):0;for(const f of flips)p.ear+=tw(i-f-9);for(let s=70+(d.seed||7)*7%50;s<n;s+=131)p.ear+=tw(i-s)+.7*tw(i-s-13)}
 return tr}

};
const req=n=>{if(!M[n]){const m={exports:{}};R[n](m,req);M[n]=m.exports}return M[n]};
const SHAPE={"bust": 1, "feet": 1214, "cx": 627, "root": 150, "neck": [715, 690], "face": [720, 520, 210, 155], "wave": {"neck": [722, 682], "face": [705, 530, 210, 155], "brow": [[600, 372, 75, 34], [795, 346, 85, 34]], "locks": [[185, 860, 1160, 170, 0.6], [1070, 640, 1170, 175, 0.9], [628, 745, 965, 48, 0.35]], "hang": [[381, 430, 585, 24, 0.8], [420, 430, 690, 24, 0.8], [471, 600, 722, 22, 0.6]], "flop": [628, 84, 105], "hold": [[830, 1090, 120, 110, 0.4]], "wave": [300, 850, 170], "cut": [305, 1022], "layer": {"pic": "host_wave_hand.png", "front": "host_wave_front.png", "pivot": [336, 800], "box": [30, 440, 500, 900]}, "eyes": [[583, 502], [831, 467]], "mouth": [730, 601], "lift": [[290, 800, 190, 260, 34]], "still": [300, 850, 185]}, "pray": {"neck": [715, 690], "face": [712, 520, 210, 155], "brow": [[600, 372, 75, 34], [800, 356, 78, 34]], "locks": [[235, 620, 1165, 190, 0.9], [1050, 600, 1160, 175, 0.9]], "hang": [[381, 430, 580, 24, 0.8], [413, 430, 690, 24, 1], [471, 600, 722, 24, 0.9]], "flop": [640, 78, 105], "hold": [[715, 905, 170, 150, 0.55]], "cut": [305, 1028], "eyes": [[593, 502], [828, 484]], "mouth": [724, 592]}};
const RIG={"pray": {"mouth_small": [0, 468, 125, 101, 662, 547], "mouth_round": [127, 468, 125, 101, 662, 547], "mouth_wide": [254, 468, 125, 101, 662, 547], "mouth_ee": [381, 468, 125, 101, 662, 547], "mouth_laugh": [508, 468, 125, 101, 662, 547], "eyeL_smile": [0, 0, 203, 157, 476, 420], "eyeR_smile": [215, 314, 199, 150, 741, 407], "eyeL_shut": [205, 0, 203, 157, 476, 420], "eyeR_shut": [416, 314, 199, 150, 741, 407], "eyeL_half1": [410, 0, 203, 157, 476, 420], "eyeR_half1": [617, 314, 199, 150, 741, 407], "eyeL_half2": [615, 0, 203, 157, 476, 420], "eyeR_half2": [818, 314, 199, 150, 741, 407]}, "wave": {"mouth_small": [635, 468, 116, 96, 672, 557], "eyeL_joy": [402, 159, 213, 152, 473, 422], "eyeR_joy": [820, 0, 199, 153, 741, 386], "mouth_round": [753, 468, 116, 96, 672, 557], "mouth_wide": [871, 468, 116, 96, 672, 557], "mouth_ee": [0, 571, 116, 96, 672, 557], "eyeL_half1": [617, 159, 213, 152, 473, 422], "eyeR_half1": [0, 159, 199, 153, 741, 386], "eyeL_half2": [0, 314, 213, 152, 473, 422], "eyeR_half2": [201, 159, 199, 153, 741, 386]}};
return{bust:req('./bust.cjs'),act:req('./hostact.cjs'),SHAPE,RIG}})();
// The living host in the browser (WebGL2). const S=await stage(canvas); S.say(id,line) ; S.mood('pray'|'joy') ; S.tick()
async function stage(cv,base=''){
 const N=1254,{bust,act,SHAPE:G,RIG}=HOST,gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true});if(!gl)throw Error('no webgl2')
 const pic=async n=>{const i=new Image;i.src=(window.ART||{})[n]||base+'art/'+n+'.webp';await i.decode();return i},[P,V,H,F,E]=await Promise.all(['pray','wave','hand','front','face'].map(pic))
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pr=gl.createProgram()
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 p,u,w;out vec2 U,W;uniform vec4 v;void main(){gl_Position=vec4((p.x-v.x)*v.z-1.,1.-(p.y-v.y)*v.w,0,1);U=u/1254.;W=w/1254.;}`))
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 U,W;out vec4 o;uniform sampler2D a,f;uniform float m;void main(){o=texture(a,U)*(1.-m*texture(f,W).r);}`))
 gl.linkProgram(pr);gl.useProgram(pr);const loc=n=>gl.getUniformLocation(pr,n);gl.uniform1i(loc('a'),0);gl.uniform1i(loc('f'),1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 const tex=s=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
 // a face = finished picture + the eyes and mouth she wears now
 const face={};for(const[k,im]of[['pray',P],['wave',V]]){const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.drawImage(im,0,0);face[k]={im,c,x,t:tex(c),on:''}}const hand=tex(H),front=tex(F)
 const wear=(k,p)=>{const f=face[k],r=RIG[k],has=(q,v)=>v&&r[q+'_'+v]?q+'_'+v:'',l=[has('mouth',p.mouth==='closed'?'':p.mouth)||(p.mouth==='closed'?'':has('mouth','small')),has('eyeL',p.eyeL),has('eyeR',p.eyeR)],id=l.join();if(id===f.on)return;f.on=id;f.x.clearRect(330,300,700,440);f.x.drawImage(f.im,330,300,700,440,330,300,700,440);for(const n of l)if(n){const[a,b,w,h,x,y]=r[n];f.x.drawImage(E,a,b,w,h,x,y,w,h)}gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,f.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,f.c);gl.generateMipmap(gl.TEXTURE_2D)}
 // meshes: corners of the picture move, the graphics card does the rest
 const mesh=(x0,y0,x1,y1,nx,ny)=>{const g=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)g.push([x0+(x1-x0)*i/nx,y0+(y1-y0)*j/ny]);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);return{g,ib,n:ix.length,d:new Float32Array(g.length*6),vb:gl.createBuffer()}}
 const body=mesh(0,0,N,N,66,66),arm=mesh(30,440,500,900,22,22),v=[0,0],at=['p','u','w'].map(n=>gl.getAttribLocation(pr,n));at.forEach(a=>gl.enableVertexAttribArray(a))
 const put=(m,t,mask)=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,m.d,gl.DYNAMIC_DRAW);at.forEach((a,i)=>gl.vertexAttribPointer(a,2,gl.FLOAT,false,24,i*8));gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,front);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1f(loc('m'),mask);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}
 const VIEW=[-24,-10,1300,1226]                                                    // part of the picture that is shown
 function draw(p){wear(p.face,p);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const[a,b,c,d]=VIEW,q=-p.hop*.32,sx=1+q*.55,sy=1-q,X=x=>627+(x-627)*sx,Y=y=>1214+(y-1214)*sy;gl.uniform4f(loc('v'),a,b,2/(c-a),2/(d-b))
  const f=bust(G,p);body.g.forEach(([x,y],i)=>{f(x,y,v);body.d.set([X(x+v[0]),Y(y+v[1]),x,y,x,y],i*6)});put(body,face[p.face].t,0)
  const l=G[p.face].layer;if(l){const F=bust(G,p,true),ang=bust[p.face](p),[cx,cy]=l.pivot;arm.g.forEach(([x,y],i)=>{const u=x-cx,w=y-cy,a=ang(Math.hypot(u,w)),ca=Math.cos(a),sa=Math.sin(a),px=cx+u*ca-w*sa,py=cy+u*sa+w*ca;F(px,py,v);arm.d.set([X(px+v[0]),Y(py+v[1]),x,y,px,py],i*6)});put(arm,hand,1)}}
 // scenes of ten seconds, one after the other, the new one grows out of the old pose
 let mood='pray',tr=null,t0=0,old=null,seed=3,last=null,peek=[]
 const scene=(line,now)=>{const m=line?line.s.length:0,n=(mood==='joy'?150:300)+m,env=Array(n).fill(0),shape=Array(n).fill(0);if(line)for(let i=0;i<m;i++){env[i+2]=line.e[i];shape[i+2]=line.s[i]}
  const f=mood==='joy'?'wave':'pray',T=act({id:'host',n,env,shape,faces:[{at:0,face:f}],smile:[],look:[],winks:0,notes:0,seed:seed=seed*7%89+2});peek=[]
  if(f==='pray'){const P=line?(line.peek?[[4,m+34]]:Math.random()<.5?[[m+50,m+88]]:[]):[[70,112],[214,246]];for(let i=0;i<n;i++){const p=T[i];p.eyeL=p.eyeR='shut';for(const[a,b]of P)if(i>=a&&i<b){const k=Math.min(i-a,b-1-i);p.eyeL=k===0?'half2':k===1?'half1':''}p.brow=p.brow*1.5+.25}}
  old=last;tr=T;t0=now}
 const mix=(a,b,k)=>{const o={...b};for(const n in b)if(typeof b[n]==='number'&&typeof a[n]==='number'&&n!=='t')o[n]=a[n]+(b[n]-a[n])*k;return o}
 let clock=0,prev=0,bump=0
 function tick(ms){const now=ms/1000;if(prev&&now-prev<.028)return;const dt=prev?Math.min(.1,now-prev):0;prev=now;clock+=dt;if(!tr||(clock-t0)*30>=tr.length-1)scene(null,clock)
  const x=(clock-t0)*30,i=Math.min(tr.length-2,x|0),k=x-i,j=Math.min(1,(clock-t0)/.3),e=j*j*(3-2*j);let p=mix(tr[i],tr[i+1],k);for(const q of['mouth','eyeL','eyeR','face'])p[q]=tr[i][q];if(old&&e<1&&old.face===p.face)p=mix(old,p,e);p={...p,t:clock}
  if(bump){const u=clock-bump;if(u<.6){const w=Math.exp(-u*6)*Math.sin(u*22);p.nod+=.9*w;p.hop+=.1*w}else bump=0}
  last=p;const r=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*r),h=Math.round(w*(VIEW[3]-VIEW[1])/(VIEW[2]-VIEW[0]));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}draw(p)}
 return{tick,say(line){bump=clock||.001;scene(line,clock)},mood(m){if(m!==mood){mood=m;scene(null,clock)}},get now(){return mood},get last(){return last},draw,scene:()=>tr}}
