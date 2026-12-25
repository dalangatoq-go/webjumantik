/* Penambal untuk Android/browser lama + deteksi perangkat ringan */
(()=>{const n=navigator;
if((n.deviceMemory||8)<=2||(n.hardwareConcurrency||8)<=4||n.connection?.saveData)document.documentElement.classList.add('lite');
if(window.AbortSignal&&!AbortSignal.timeout)AbortSignal.timeout=ms=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal};
if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value(i){return this[i<0?this.length+i:i]},configurable:true,writable:true});
const C=window.CanvasRenderingContext2D?.prototype;if(C&&!C.roundRect)C.roundRect=function(x,y,w,h){this.rect(x,y,w,h)}})();
