/* Studio kartu: cap, maskot, unduh PNG/PDF */
(()=>{'use strict';
const AJAK='https://www.jumantik-warakas.my.id',ajakan=j=>`🦟 Kenalan lebih dekat dengan Tim Jumantik Warakas!\n\nAda aksi menarik di balik gerakan kecil kami untuk Warakas yang lebih sehat. 👀\n\n${j}\n\nYuk, intip di sini! 👇\n${AJAK}`;
const cfg=window.JUMANTIK_PUBLIC_CONFIG,read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const T={Emas:['#2a0a16','#5c1530','#f6d27a','#fff7e6'],Gading:['#fbf3df','#f1e2bd','#a3271f','#2b2118'],Senja:['#ff6a4d','#7a1f6e','#ffe27a','#fff']};
const img=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
async function draw(o,tm,H){
 await document.fonts.ready;const W=1080,c=Object.assign(document.createElement('canvas'),{width:W,height:H}),g=c.getContext('2d'),[a,b,ac,ink]=T[tm];
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.strokeStyle=ac;g.globalAlpha=.16;for(const[x,y]of[[W,0],[0,H]])for(let k=0;k<18;k++){g.beginPath();for(let q=0;q<=6.3;q+=.02){const r=330+70*Math.sin(12*q+k*.35);g.lineTo(x+r*Math.cos(q),y+r*Math.sin(q))}g.stroke()}
 g.globalAlpha=1;g.lineWidth=5;g.strokeRect(32,32,W-64,H-64);g.lineWidth=1.5;g.strokeRect(46,46,W-92,H-92);
 const txt=(s,x,y,z,col=ink,f='Jakarta',w=700)=>{g.font=`${w} ${z}px ${f},sans-serif`;g.fillStyle=col;g.fillText(s,x,y)};
 const wrap=(s,max)=>s.split(' ').reduce((l,w)=>{const n=l.at(-1)?l.at(-1)+' '+w:w;g.measureText(n).width>max&&l.at(-1)?l.push(w):l[l.length-1]=n;return l},['']);
 const now=new Date(),tgl=now.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Jakarta'});
 txt('Jumantik '+cfg.wilayah,84,120,40,ac,'Bricolage',800);txt(cfg.lokasi,84,160,27);
 let y=270;g.font='800 84px Bricolage,sans-serif';for(const l of wrap(o.judul,W-168)){txt(l,84,y,84,ink,'Bricolage',800);y+=88}
 const bottom=H-430;let z=42,rows;do{z-=2;g.font=`700 ${z}px Jakarta,sans-serif`;rows=o.poin.map(p=>wrap(p,W-260))}while(z>22&&y+rows.reduce((n,r)=>n+r.length*z*1.3+34,0)>bottom);
 for(const r of rows){const h=r.length*z*1.3+20;g.globalAlpha=.1;g.fillStyle=ink;g.beginPath();g.roundRect(84,y-20,W-168,h,22);g.fill();g.globalAlpha=1;g.fillStyle=ac;g.beginPath();g.arc(118,y-20+h/2,9,0,7);g.fill();r.forEach((l,i)=>txt(l,150,y+z*.55+i*z*1.3,z));y+=h+14}
 const m=await img(`assets/mascot/${o.mas}.webp`);if(m){const h=390,w=h*m.width/m.height;g.shadowColor='#fff';g.shadowBlur=24;g.drawImage(m,W-w-60,H-h-60,w,h);g.shadowBlur=0}
 /* cap */
 const s=Object.assign(document.createElement('canvas'),{width:320,height:320}),p=s.getContext('2d');p.translate(160,160);p.strokeStyle=p.fillStyle=ac;p.lineWidth=7;for(const r of[150,104]){p.beginPath();p.arc(0,0,r,0,7);p.stroke()}
 p.textAlign='center';p.font='800 25px Jakarta,sans-serif';const ring=`★ JUMANTIK ${cfg.wilayah.toUpperCase()} ★ JAGA KELUARGA `;[...ring].forEach((ch,i)=>{p.save();p.rotate(i/ring.length*6.283);p.fillText(ch,0,-118);p.restore()});
 p.font='800 32px Bricolage,sans-serif';p.fillText('GERAKAN',0,-14);p.fillText('WARGA',0,24);p.font='700 19px Jakarta,sans-serif';p.fillText(tgl,0,58);
 p.globalCompositeOperation='destination-out';for(let i=0;i<900;i++)p.fillRect(Math.random()*320-160,Math.random()*320-160,Math.random()*4,2);
 g.save();g.translate(470,H-260);g.rotate(-.2);g.drawImage(s,-140,-140,280,280);g.restore();
 txt('Ayo 3M Plus',84,H-170,38,ac,'Bricolage',800);txt(AJAK.replace('https://',''),84,H-122,25);txt(`No. JW-${now.toISOString().slice(2,10).replace(/-/g,'')}-${String(now.getTime()).slice(-4)}`,84,H-80,22);
 return c}
function pdf(c){const j=atob(c.toDataURL('image/jpeg',.92).split(',')[1]),w=595,h=595*c.height/c.width|0,cm=`q ${w} 0 0 ${h} 0 0 cm /I Do Q`;
 const objs=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>',`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>`,`<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n${j}\nendstream`,`<</Length ${cm.length}>>stream\n${cm}\nendstream`];
 let s='%PDF-1.4\n';const at=objs.map((o,i)=>{const p=s.length;s+=`${i+1} 0 obj${o}endobj\n`;return p}),x=s.length;
 s+=`xref\n0 6\n0000000000 65535 f \n${at.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
 return new Blob([Uint8Array.from(s,ch=>ch.charCodeAt(0))],{type:'application/pdf'})}
const d=document.createElement('dialog');d.className='studio';document.body.append(d);d.addEventListener('keydown',e=>e.stopPropagation());addEventListener('popstate',()=>d.close());
function kartu(o){let tm='Emas',H=1350,c,ver=0;
 d.innerHTML=`<button data-a="x">Tutup</button><img alt="Pratinjau kartu: ${o.judul}"><div class="seg">${Object.keys(T).map(k=>`<button data-t="${k}">${k}</button>`).join('')}<button data-h="1350">Feed</button><button data-h="1920">Story</button></div><button class="wa" data-a="w">Kirim ajakan ke WhatsApp</button><div class="seg"><button data-a="s">Bagikan gambar</button><button data-a="p">Unduh PNG</button><button data-a="f">Unduh PDF</button></div><p role="status"></p>`;
 const paint=async()=>{const v=++ver,n=await draw(o,tm,H);if(v!==ver)return;c=n;d.querySelector('img').src=c.toDataURL();d.querySelectorAll('[data-t],[data-h]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tm||+b.dataset.h===H))};
 const save=(blob,n)=>{const l=Object.assign(document.createElement('a'),{href:URL.createObjectURL(blob),download:n});l.click();setTimeout(()=>URL.revokeObjectURL(l.href),4000)};
 d.onclick=async e=>{e.stopPropagation();const x=e.target.dataset;if(x.t){tm=x.t;paint()}else if(x.h){H=+x.h;paint()}else if(x.a==='x')d.close();else if(x.a==='w')window.open('https://wa.me/?text='+encodeURIComponent(ajakan(o.judul)),'_blank','noopener');else if(x.a&&c){if(x.a==='f')return save(pdf(c),'jumantik-warakas.pdf');c.toBlob(async bl=>{if(x.a==='p')return save(bl,'jumantik-warakas.png');const f=new File([bl],'jumantik-warakas.png',{type:'image/png'});try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],text:ajakan(o.judul)});else d.querySelector('p').textContent='Perangkat ini belum bisa berbagi gambar. Pakai Unduh PNG.'}catch(er){if(er.name!=='AbortError')d.querySelector('p').textContent='Gagal dibagikan. Coba unduh.'}})}};
 d.showModal();paint()}
window.JW.kartu=kartu;
window.JW.share=()=>{
 const caption="🦟 Kenalan lebih dekat dengan Tim Jumantik Warakas!\n\nAda aksi menarik di balik gerakan kecil kami untuk Warakas yang lebih sehat. 👀\n\nYuk, intip di sini! 👇\nhttps://www.jumantik-warakas.my.id/";
 window.location.href="https://wa.me/?text="+encodeURIComponent(caption);
};})();
