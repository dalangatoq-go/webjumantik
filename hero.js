(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,old=$('#beranda .hero');
const S=[
['Air jernih',['#0b1570','#1f5bff','#7ff3ff'],'Cek jentik, jaga keluarga.','Lima menit melihat tempat air bisa melindungi orang serumah.',`<div class="orb"><img src="assets/hero.webp" alt="Kader Jumantik memegang ponsel"></div><p class="chip"><b id="hk">–</b> kader aktif</p>`,`<a class="btn sun" href="#kondisi">Lihat kondisi RW saya</a><a class="btn ghost" href="#cegah">Cara mencegah</a>`],
['Senter',['#07041c','#24105c','#6a4cff'],'Berani cek yang gelap?','Geser senter di dalam drum. Temukan 6 jentik yang sembunyi.',`<div class="drum">${'<i>〰</i>'.repeat(6)}<p class="found" aria-live="polite">Ketemu 0 dari 6</p></div>`,`<button class="btn sun" data-go="#periksa">Periksa rumahku</button>`],
['7 hari',['#032e3a','#008f8a','#c6ff8a'],'Seminggu lengah, jadi nyamuk.','Geser harinya. Lama tiap tahap bisa berbeda, tergantung suhu.',`<div class="days"><output></output><h3></h3><input type="range" min="1" max="8" value="1" aria-label="Hari ke"></div>`,`<button class="btn sun" data-go="cycle">Kenali tiap tahap</button>`],
['Warga',['#4a0d52','#d92e72','#ffb45c'],'Satu rumah, satu penjaga.','Kader mengajak, warga ikut bergerak. Ajak tetanggamu juga.',`<div class="gang"><img src="assets/01-lingkungan-waraks.webp" alt="Gang permukiman yang bersih"><img src="assets/mascot/semangat.webp" alt=""></div>`,`<button class="btn sun" data-go="share">Buat kartu ajakan</button>`]];
const el=document.createElement('div');el.className='hv';
el.innerHTML=`<canvas aria-hidden="true"></canvas><div class="hv-st wrap">${S.map((s,i)=>`<section class="sl s${i}" aria-label="${s[0]}"><${i?'h2':'h1'}>${s[2]}</${i?'h2':'h1'}><p>${s[3]}</p><div class="vis">${s[4]}</div><div class="actions">${s[5]}</div></section>`).join('')}</div><div class="hv-nav wrap">${S.map(s=>`<button><i></i>${s[0]}</button>`).join('')}<button class="pz" aria-label="Jeda putaran">❚❚</button></div><p class="hv-as wrap" data-asof>Memuat informasi…</p>`;
old.replaceWith(el);
const sl=[...el.querySelectorAll('.sl')],tabs=[...el.querySelectorAll('.hv-nav button:not(.pz)')],pz=$('.pz',el);
let cur=0,t=0,pause=calm,hold=0,col=S[0][1].map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
const go=i=>{cur=(i+4)%4;t=0;sl.forEach((s,k)=>{s.classList.toggle('on',k===cur);s.inert=k!==cur});tabs.forEach((b,k)=>{b.setAttribute('aria-current',k===cur);b.style.setProperty('--p',0)})};
tabs.forEach((b,i)=>b.onclick=()=>go(i));const pzt=()=>pz.textContent=pause?'▶':'❚❚';pzt();pz.onclick=()=>{pause=!pause;pzt()};
let x0,y0;el.addEventListener('pointerdown',e=>{x0=e.target.closest('.drum,input')?null:e.clientX;y0=e.clientY;hold=Date.now()+6000;rip(e)});
el.addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-y0))go(cur+(d<0?1:-1))});
/* senter */
const drum=$('.drum',el),bugs=[...drum.querySelectorAll('i')],pos=[[18,25],[72,18],[45,48],[22,70],[78,62],[55,80]];
bugs.forEach((b,i)=>{b.style.left=pos[i][0]+'%';b.style.top=pos[i][1]+'%'});
const torch=e=>{const r=drum.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;drum.style.setProperty('--x',x+'px');drum.style.setProperty('--y',y+'px');hold=Date.now()+8000;
bugs.forEach(b=>{if(Math.hypot(b.offsetLeft+12-x,b.offsetTop+12-y)<44)b.classList.add('hit')});const n=drum.querySelectorAll('.hit').length;$('.found',drum).textContent=n<6?`Ketemu ${n} dari 6`:'Semua ketemu! Sekarang cek rumahmu.'};
drum.onpointermove=drum.onpointerdown=torch;
/* hari */
const rg=$('input',el),day=()=>{const d=+rg.value;$('output',el).textContent='Hari '+d;$('.days h3',el).textContent=d<3?'🥚 Telur menempel di dinding wadah':d<6?'〰️ Jentik berenang, mudah dibuang':d<7?'🌀 Pupa, hampir menetas':'🦟 Nyamuk dewasa siap terbang'};rg.oninput=day;day();
el.addEventListener('click',e=>{const g=e.target.closest('[data-go]')?.dataset.go;if(!g)return;e.stopPropagation();if(g==='share')window.JW.share();else if(g==='cycle')[...document.querySelectorAll('#cegah .row-link')].find(b=>b.textContent.includes('telur'))?.click();else $(g).click()});
addEventListener('jw-statistik',()=>$('#hk').textContent=window.JWStats.get()?.kader.aktif??'–');
/* air: shader kaustik + riak sentuh */
const cv=$('canvas',el),lite=document.documentElement.classList.contains('lite'),gl=!lite&&cv.getContext('webgl',{antialias:false});let U,R=[.5,.5,9];
function rip(e){const r=el.getBoundingClientRect();R=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height,0]}
if(gl){const p=gl.createProgram();[[35633,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[35632,`precision mediump float;uniform vec2 r;uniform float t;uniform vec3 a,b,c,k;
void main(){vec2 u=gl_FragCoord.xy/r,q=u*vec2(r.x/r.y,1.)*5.;float d=distance(u,k.xy);q+=sin(d*60.-k.z*9.)*exp(-d*7.-k.z*1.6)*.5;vec2 i=q;float s=0.;
for(int n=1;n<4;n++){float f=float(n);i=q+vec2(cos(t*.25/f-i.x)+sin(t*.2+i.y),sin(t*.22-i.y)+cos(t*.18/f+i.x));s+=1./length(vec2(sin(i.x+t*.2),cos(i.y+t*.2)));}
s=pow(clamp(s/5.,0.,1.),3.);vec3 o=mix(a,b,smoothstep(0.,1.1,u.x*.5+(1.-u.y)*.2+u.y*.35));gl_FragColor=vec4(o+c*s*.55,1.);}`]].forEach(([k,src])=>{const s=gl.createShader(k);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(p,s)});
gl.linkProgram(p);if(gl.getProgramParameter(p,gl.LINK_STATUS)){gl.useProgram(p);gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);U=Object.fromEntries(['r','t','a','b','c','k'].map(n=>[n,gl.getUniformLocation(p,n)]))}}
let last=0,seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(el);
function frame(now){requestAnimationFrame(frame);const dt=(now-last)/1000;if(dt<(lite?.1:.033))return;last=now;if(!seen||document.hidden||!el.offsetParent||document.body.classList.contains('locked'))return;
if(!pause&&Date.now()>hold&&!document.documentElement.classList.contains('splashing')){t+=Math.min(dt,.1);tabs[cur].style.setProperty('--p',t/8);if(t>8)go(cur+1)}
const to=S[cur][1];col=col.map((c,i)=>c.map((v,j)=>v+(parseInt(to[i].slice(1+j*2,3+j*2),16)/255-v)*.08));el.style.background=`linear-gradient(160deg,rgb(${col[0].map(v=>v*255|0)}) 20%,rgb(${col[1].map(v=>v*255|0)}))`;
if(!U)return;const w=el.clientWidth*.6|0,h=el.clientHeight*.6|0;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
R[2]+=dt;gl.uniform2f(U.r,w,h);gl.uniform1f(U.t,calm?3:now/1000);['a','b','c'].forEach((n,i)=>gl.uniform3fv(U[n],col[i]));gl.uniform3fv(U.k,R);gl.drawArrays(4,0,3)}
$('.hv-as',el).textContent=$('.summary [data-asof]').textContent;$('#hk').textContent=window.JWStats.get()?.kader.aktif??'–';
go(0);requestAnimationFrame(frame)})();
