{
const P=[
 {d:1,w:0,lab:'1 m',cond:'No wall, direct line of sight',r:[-29,-29,-28,-29,-29]},
 {d:3,w:0,lab:'3 m',cond:'No wall, direct line of sight',r:[-45,-45,-41,-36,-35]},
 {d:5,w:1,lab:'5 m',cond:'One wall, no line of sight',r:[-52,-52,-52,-52,-52]},
 {d:8,w:2,lab:'8 m',cond:'Two walls, no line of sight',r:[-74,-71,-71,-71,-71]}];
const PING=[
 {lab:'1 m',min:2.923,avg:26.770,max:197.175,sd:47.279},
 {lab:'3 m',min:3.078,avg:26.576,max:163.449,sd:36.926},
 {lab:'5 m, 1 wall',min:2.907,avg:13.406,max:104.349,sd:21.117},
 {lab:'8 m, 2 walls',min:2.825,avg:8.461,max:44.457,sd:8.889}];
const LIT=[
 ['Jaafar (2015)','Bachelor’s, Universiti Teknologi MARA','Wi-Fi','Measured RSS with inSSIDer on three library floors, 12 to 36 ft from the AP, after mapping APs with Ekahau HeatMapper; studied distance and internal walls with two APs.','Closest in purpose. Results chapters restricted, so only the method is used.'],
 ['Daud (2014)','Bachelor’s, Universiti Teknologi MARA','Wi-Fi','Logged RSS from 6 APs for an hour each at 5 to 25 m with inSSIDer; compared with an indoor propagation model; named space, people, interference and path loss as causes.','Supports software RSS readings. Values not verifiable.'],
 ['Tummala (2005)','Master’s, University of North Texas','2.4 GHz, 802.11b','NetStumbler readings every 5 ft in corridors, a classroom and a lab in two buildings; path loss exponents 1.26 to 1.69 and a 3 to 4 dB spread.','Shows loss rising with distance and the spread expected at a fixed spot.'],
 ['Oladimeji (2023)','Doctoral, University of KwaZulu-Natal','28 and 38 GHz (5G)','Horn antennas in a 30 m corridor, 2 m steps to 24 m, LOS and NLOS; highest path loss exponent 3.33 at 38 GHz without line of sight.','Shows blocked paths add loss. Different band, so sizes are not compared.'],
 ['Keskintas (2025)','Master’s, University of Vaasa','5G with UWB positioning','Coverage mapping of indoor 5G signal strength (from the repository description only).','Full text not opened; not used as evidence.']];
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1))};
const f1=x=>(x<0?'−':'')+Math.abs(x).toFixed(1);
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
P.forEach(p=>{p.m=mean(p.r);p.s=sd(p.r)});
const $=id=>document.getElementById(id);

if($('rtab'))$('rtab').innerHTML=P.map((p,i)=>`<tr><td data-l="Spot"><strong>${p.lab}</strong></td><td data-l="Line of sight">${p.cond}</td><td data-l="Readings">${p.r.map(f=>'−'+Math.abs(f)).join(', ')}</td><td class="r" data-l="Mean"><strong>${f1(p.m)}</strong></td><td class="r" data-l="SD">${p.s.toFixed(2)}</td><td class="r" data-l="Change">${i?f1(p.m-P[i-1].m):'–'}</td></tr>`).join('');
if($('lit'))$('lit').innerHTML=LIT.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${['Thesis','Level','Technology','What it did','Use here'][i]}">${i?c:'<strong>'+c+'</strong>'}</td>`).join('')}</tr>`).join('');

const pos=v=>(v+90)/65*100;
if($('meter'))$('meter').innerHTML=P.map((p,i)=>`<div class="mk${i%2?' hi':''}" style="left:${pos(p.m)}%">${p.lab} ${f1(p.m)}</div>`).join('');

if($('pings'))$('pings').innerHTML=PING.map(p=>`<div class="prow"><div><strong>${p.lab}</strong></div><div class="ptrack"><div class="pbar" style="left:${p.min/2}%;width:${(p.max-p.min)/2}%"></div><div class="pavg" style="left:${p.avg/2}%"></div></div><div class="pval">mean ${p.avg.toFixed(1)} · max ${p.max.toFixed(0)} ms</div></div>`).join('');

const ev=[['1 m, line of sight',[0,1,2,3,4]],['3 m, line of sight',[5,6,7,8,9]],['5 m, one wall',[10,11,12,13,14]],['8 m, two walls',[15,16,17,18,19]]];
let k=0;
if($('gal'))$('gal').innerHTML=ev.map(([t,ids],g)=>`<figure><h3>${t} · mean ${f1(P[g].m)} dBm</h3><div class="shots">${ids.map(i=>`<img src="ev/r${String(i).padStart(2,'0')}.png" alt="Evidence ${i+1}: RSSI ${'−'+Math.abs(P[g].r[i-ids[0]])} dBm" loading="lazy">`).join('')}</div><figcaption>Evidence ${ids[0]+1}–${ids[4]+1}</figcaption></figure>`).join('');
if($('pinggal'))$('pinggal').innerHTML=PING.map((p,i)=>`<figure><img src="ev/p${20+i}.png" alt="Ping summary at ${p.lab}: 20 sent, 20 received, 0% loss" loading="lazy"><figcaption>Evidence ${21+i}: ping summary at ${p.lab}</figcaption></figure>`).join('');

const ms=$('mapsvg'),mf=$('map');
const drawMap=()=>{if(!ms)return;
 const W=ms.clientWidth,H=ms.clientHeight,narrow=W<560;
 const L=narrow?44:80,R=narrow?22:46,top=narrow?78:84,bot=H-(narrow?60:58);
 const x=d=>L+d/8.6*(W-L-R);
 const ink=css('--ink'),wall=css('--wall'),acc=css('--acc'),deep=css('--deep'),soft=css('--soft'),sea=css('--sea'),rule=css('--rule');
 const walls=[4,6.5];
 let s=`<defs><radialGradient id="g" cx="0" cy="0.5" r="1"><stop offset="0" stop-color="${deep}" stop-opacity=".28"/><stop offset="1" stop-color="${deep}" stop-opacity="0"/></radialGradient></defs>`;
 s+=`<rect x="${x(0)-12}" y="${top}" width="${x(8.6)-x(0)+12}" height="${bot-top}" fill="url(#g)"/>`;
 for(let r=1;r<=8;r++){const rr=x(r)-x(0);s+=`<path d="M${x(0)},${top+(bot-top)/2-rr} A${rr},${rr} 0 0 1 ${x(0)},${top+(bot-top)/2+rr}" fill="none" stroke="${deep}" stroke-opacity="${0.35-r*0.03}" stroke-dasharray="3 5" clip-path="url(#c)"/>`}
 s+=`<clipPath id="c"><rect x="${x(0)}" y="${top}" width="${x(8.6)-x(0)}" height="${bot-top}"/></clipPath>`;
 s+=`<rect x="${x(0)-12}" y="${top}" width="${x(8.6)-x(0)+12}" height="${bot-top}" fill="none" stroke="${ink}" stroke-width="3"/>`;
 walls.forEach((w,i)=>{s+=`<line x1="${x(w)}" y1="${top}" x2="${x(w)}" y2="${bot}" stroke="${wall}" stroke-width="${narrow?6:9}" stroke-linecap="round"/><text x="${x(w)}" y="${bot+20}" text-anchor="middle" font-size="13" fill="${wall}" font-weight="600">${narrow?'W'+(i+1):'Wall '+(i+1)}</text>`});
 const cy=top+(bot-top)/2;
 s+=`<g transform="translate(${x(0)},${cy})"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="${ink}"/><line x1="-8" y1="-10" x2="-12" y2="-24" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><line x1="8" y1="-10" x2="12" y2="-24" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="0" r="3" fill="${acc}"/></g>`;
 s+=`<text x="${x(0)}" y="${cy+32}" text-anchor="middle" font-size="13" font-weight="600" fill="${ink}">${narrow?'AP':'Router'}</text>`;
 s+=`<path d="M${x(0)+16},${cy} L${x(8)-12},${cy}" stroke="${acc}" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>`;
 P.forEach(p=>{
  const px=x(p.d),bars=p.m>-50?4:p.m>-67?3:p.m>-80?2:1;
  s+=`<g transform="translate(${px},${cy})"><rect x="-13" y="-9" width="26" height="18" rx="3" fill="${css('--panel')}" stroke="${ink}" stroke-width="2"/><rect x="-17" y="9" width="34" height="3" rx="1.5" fill="${ink}"/></g>`;
  for(let b=0;b<4;b++){s+=`<rect x="${px-11+b*6}" y="${top+30-b*6}" width="4" height="${8+b*6}" rx="1" fill="${b<bars?acc:rule}"/>`}
  s+=`<text x="${px}" y="${top-26}" text-anchor="middle" font-size="${narrow?14:17}" font-weight="800" fill="${ink}">${f1(p.m)}</text>`;
  s+=`<text x="${px}" y="${top-8}" text-anchor="middle" font-size="12.5" fill="${soft}">${narrow?'dBm':'dBm mean'}</text>`;
  s+=`<text x="${px}" y="${cy+34}" text-anchor="middle" font-size="14" font-weight="800" fill="${ink}">${p.lab}</text>`;
 });
 s+=`<text x="${x(0)-12}" y="${H-12}" font-size="12.5" fill="${soft}">${narrow?'Sketch; wall positions approximate':'Sketch of the test layout: distances to scale, wall positions approximate'}</text>`;
 ms.innerHTML=s;
};
if(mf)new ResizeObserver(drawMap).observe(mf);

const ss=$('stripsvg'),sf=$('strip');
const drawStrip=()=>{if(!ss)return;
 const W=ss.clientWidth,H=ss.clientHeight,narrow=W<520;
 const L=narrow?56:150,R=24,T=20,B=40,lo=-80,hi=-20;
 const x=v=>L+(v-lo)/(hi-lo)*(W-L-R),row=(H-T-B)/P.length;
 const ink=css('--ink'),acc=css('--acc'),deep=css('--deep'),soft=css('--soft'),rule=css('--rule');
 let s='';
 for(let v=lo;v<=hi;v+=10){if(narrow&&v%20)continue;s+=`<line x1="${x(v)}" y1="${T}" x2="${x(v)}" y2="${H-B}" stroke="${rule}"/><text x="${x(v)}" y="${H-B+20}" text-anchor="middle" font-size="13" fill="${soft}">${'−'+Math.abs(v)}</text>`}
 s+=`<text x="${W-R}" y="${H-4}" text-anchor="end" font-size="13" fill="${soft}">RSSI (dBm), stronger →</text>`;
 P.forEach((p,i)=>{
  const cy=T+row*i+row/2,cnt={};
  s+=`<text x="${L-12}" y="${cy-(narrow?0:3)}" text-anchor="end" font-size="14" font-weight="800" fill="${ink}">${p.lab}</text>`;
  if(!narrow)s+=`<text x="${L-12}" y="${cy+14}" text-anchor="end" font-size="12.5" fill="${soft}">${['line of sight','line of sight','one wall','two walls'][i]}</text>`;
  p.r.forEach(v=>{const n=cnt[v]=(cnt[v]||0)+1;const off=(n-1)*9-(p.r.filter(z=>z===v).length-1)*4.5;s+=`<circle cx="${x(v)}" cy="${cy+off}" r="5.5" fill="${deep}" fill-opacity=".75"/>`});
  s+=`<line x1="${x(p.m)}" y1="${cy-row*0.36}" x2="${x(p.m)}" y2="${cy+row*0.36}" stroke="${acc}" stroke-width="3" stroke-linecap="round"/>`;
  const lx=x(p.m)+(p.m<-60?14:-14);
  s+=`<text x="${p.m<-60?lx:x(Math.max(...p.r))+12}" y="${cy-row*0.22}" text-anchor="start" font-size="14" font-weight="800" fill="${acc}">${f1(p.m)}</text>`;
 });
 ss.innerHTML=s;
};
if(sf)new ResizeObserver(drawStrip).observe(sf);
new MutationObserver(()=>{drawMap();drawStrip()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
