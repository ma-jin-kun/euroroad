// 白地図・道路・都市座標を作る。使い方: node tools/build_map.mjs <ne_10m_roads.geojson>
// 出力: data/map.js（window.MAP）、data/cities.js（window.CITIES）
import fs from 'fs';
import {createRequire} from 'module';
const require = createRequire(import.meta.url);
const d3 = await import('d3-geo');
const topo = await import('topojson-client');
const here = new URL('.', import.meta.url).pathname;
const root = here + '../';
const world = require('world-atlas/countries-50m.json');

// ISO数字 → 国コード（ゲームに出てくる国とまわりの国）
const N2A = {826:'gb',250:'fr',276:'de',528:'nl',56:'be',442:'lu',40:'at',756:'ch',438:'li',203:'cz',616:'pl',703:'sk',348:'hu',208:'dk',752:'se',578:'no',380:'it',246:'fi',233:'ee',428:'lv',440:'lt',643:'ru',642:'ro',100:'bg',792:'tr',724:'es',620:'pt',20:'ad',705:'si',191:'hr',70:'ba',688:'rs',499:'me',8:'al',807:'mk',300:'gr',352:'is',372:'ie',112:'by',804:'ua',498:'md',492:'mc',674:'sm',336:'va',470:'mt',196:'cy'};
// 国→DLC（国単位の概略。フランス・イタリア・ポーランド・北欧は緯度経度で分ける）
function dlcOf(cc, lon, lat){
  switch(cc){
    case 'gb': return (lat<55.3 && lon<-5.4)?'ireland':'base'; // 北アイルランド
    case 'de': case 'nl': case 'be': case 'lu': case 'at': case 'ch': case 'li': return 'base';
    case 'cz': return lon>17.8?'east':'base';                    // オストラヴァはGoing East!
    case 'fr': return (lat>45.5 && lon>1.5 && (lat>48 || lon>4))?'base':'fr'; // 基本マップ：カレー、リール、パリ、ランス、メス、ストラスブール、ディジョン、リヨン
    case 'it': return (lat>44.95)?'base':'it';                  // 基本マップ：トリノ、ミラノ、ヴェローナ、ヴェネツィア、トリエステ
    case 'pl': return (lon<17.3)?'base':'east';                 // 概略：西部が基本マップ
    case 'sk': return lon>17.6?'east':'base';                   // ブラチスラヴァは基本マップ
    case 'hu': return 'east';
    case 'dk': return 'scan';
    case 'se': case 'no': return lat>64.5?'nordic':'scan';
    case 'fi': return lat>63.5?'nordic':'baltic';
    case 'ee': case 'lv': case 'lt': return 'baltic';
    case 'ru': return (lon<35 && lat>54)?'baltic':null;
    case 'ro': case 'bg': return 'black';
    case 'tr': return lon<29.1 && lat>40.4?'black':'anatolia';
    case 'es': case 'pt': case 'ad': return 'iberia';
    case 'si': case 'hr': case 'ba': case 'rs': case 'me': case 'al': case 'mk': case 'xk': return 'balkans';
    case 'gr': return 'greece';
    case 'is': return 'iceland';
    case 'ie': return 'ireland';
  }
  return null;
}
const fc = topo.feature(world, world.objects.countries);
for (const f of fc.features){ f.cc = N2A[+f.id] || (f.properties.name==='Kosovo'?'xk':''); }
const proj = d3.geoAzimuthalEqualArea().rotate([-12,-54]);
const ext = {type:'MultiPoint',coordinates:[[-24.5,63.3],[-10.5,51.5],[-9.5,36.5],[-9,43],[45,41],[36,36],[30,70.5],[25,71.2],[-23,66.5],[10,34.5],[44,36]]};
const W=1000; proj.fitWidth(W, ext);
const path = d3.geoPath(proj);
const [[x0,y0],[x1,y1]] = path.bounds(ext);
const vb = [Math.round(x0-10), Math.round(y0-10), Math.round(x1-x0+20), Math.round(y1-y0+20)];
const r1 = v=>Math.round(v*10)/10;
path.digits && path.digits(1);
const clip = d3.geoPath(proj.clipExtent([[vb[0]-40,vb[1]-40],[vb[0]+vb[2]+40,vb[1]+vb[3]+40]]));
clip.digits && clip.digits(1);
// 線を間引く（ダグラス・ポイカー法）。eps は地図の単位（全体の幅が1000）
function dp(pts,eps){if(pts.length<3)return pts;const keep=new Uint8Array(pts.length);keep[0]=keep[pts.length-1]=1;const st=[[0,pts.length-1]];
  while(st.length){const [a,b]=st.pop();const [ax,ay]=pts[a],[bx,by]=pts[b];const dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1e-9;let m=-1,mi=-1;
    for(let i=a+1;i<b;i++){const d=Math.abs(dy*(pts[i][0]-ax)-dx*(pts[i][1]-ay))/L;if(d>m){m=d;mi=i;}}
    if(m>eps){keep[mi]=1;st.push([a,mi],[mi,b]);}}
  return pts.filter((_,i)=>keep[i]);}
function simp(d,eps){let out='';for(const sub of d.split(/(?=M)/)){const closed=/Z\s*$/.test(sub);
  let pts=sub.replace(/[MZ]/g,'').split('L').filter(Boolean).map(t=>t.split(',').map(Number));
  pts=pts.filter((p,i)=>i===0||p[0]!==pts[i-1][0]||p[1]!==pts[i-1][1]);
  if(closed&&pts.length>3){const last=pts.pop();pts=dp(pts,eps);pts.push(last);}else pts=dp(pts,eps);
  if(pts.length<2)continue;out+='M'+pts.map(p=>p.join(',')).join('L')+(closed?'Z':'');}
  return out;}
const land = [];
for (const f of fc.features){
  const d0 = clip(f); if(!d0) continue; const d=simp(d0,0.25);
  const c = d3.geoCentroid(f);
  land.push({c:f.cc, g:f.cc? (dlcOf(f.cc,c[0],c[1])?1:0):0, d});
}
// 道路
const roadsFile = process.argv[2];
const R = JSON.parse(fs.readFileSync(roadsFile,'utf8'));
const roads=[], ferries=[];
const inBox=(lon,lat)=>lon>-25&&lon<45&&lat>34&&lat<72;
const countryAt = (pt)=>{ for(const f of fc.features){ if(f.cc && d3.geoContains(f,pt)) return f.cc; } return null; };
for (const f of R.features){
  const p=f.properties; const g=f.geometry; if(!g) continue;
  const lines = g.type==='LineString'?[g.coordinates]:g.coordinates;
  const mid = lines[0][Math.floor(lines[0].length/2)];
  if(!inBox(mid[0],mid[1])) continue;
  if(p.type && p.type.startsWith('Ferry')){ const d=clip(g); if(d) ferries.push(simp(d,0.3)); continue; }
  const major = p.expressway===1 || p.type==='Major Highway';
  const second = p.type==='Secondary Highway';
  if(!major && !second) continue;
  const cc = countryAt(mid); if(!cc) continue;
  const dlc = dlcOf(cc, mid[0], mid[1]); if(!dlc) continue;
  // 高速道路が少ない地域（北欧の北部、アイスランドなど）は主要な一般道も描く
  if(!major && !['nordic','iceland','baltic','black','balkans','greece','scan','ireland','east'].includes(dlc)) continue;
  const d0 = clip(g); if(!d0) continue; const d=simp(d0,0.12); if(!d) continue;
  // Natural Earth のE番号のまちがい（その国を通らないE道路の番号がついている）は外す
  const eBad=new Set(['E63:se','E87:gr','E85:mk','E67:dk']);
  const eLab=(p.label||''); roads.push({d, dlc, e:eBad.has(eLab+':'+cc)?'':eLab, n:p.label2||'', x:p.expressway?2:(major?1:0), cc});
}
// 都市
const src = JSON.parse(fs.readFileSync(root+'data/cities_src.json','utf8')).cities;
const cities = src.map(a=>{const [g,ja,en,cc,dlc,lat,lon,port,up]=a; const [x,y]=proj([lon,lat]);
  return {id:g.toLowerCase().normalize('NFD').replace(/[^a-z]/g,''), g, ja, en, cc, dlc, lat, lon, x:r1(x), y:r1(y), port:port?1:0, up:up?1:0};});
// 景色ポイントの座標
const vm = await import('vm'); const ctx={window:{}}; vm.runInNewContext(fs.readFileSync(root+'data/points.js','utf8'),ctx);
const pxy={}; for(const q of ctx.window.POINTS){const [x,y]=proj([q.lon,q.lat]); pxy[q.id]=[r1(x),r1(y)];}
fs.writeFileSync(root+'data/points_xy.js','window.PXY='+JSON.stringify(pxy));
// 峠の断面図の地点の座標
const ctx2={window:{}}; vm.runInNewContext(fs.readFileSync(root+'data/passes.js','utf8'),ctx2);
const sxy={}; for(const q of ctx2.window.PASSES){ sxy[q.id]=q.pt.map(a=>{const [x,y]=proj([a[5],a[4]]); return [r1(x),r1(y)];}); }
fs.writeFileSync(root+'data/passes_xy.js','window.SXY='+JSON.stringify(sxy));
// 車窓ガイドの地点
const ctx3={window:{}}; vm.runInNewContext(fs.readFileSync(root+'data/guides.js','utf8'),ctx3);
const gxy={}; for(const g of ctx3.window.GUIDES){ gxy[g.id]=g.st.map(a=>{const [x,y]=proj([a[4],a[3]]); return [r1(x),r1(y)];}); }
fs.writeFileSync(root+'data/guides_xy.js','window.GXY='+JSON.stringify(gxy));
fs.writeFileSync(root+'data/map.js', 'window.MAP='+JSON.stringify({vb, land, roads, ferries}));
fs.writeFileSync(root+'data/cities.js', 'window.CITIES='+JSON.stringify(cities));
const cnt={}; roads.forEach(r=>cnt[r.dlc]=(cnt[r.dlc]||0)+1);
console.log('vb',vb,'land',land.length,'roads',roads.length,'ferries',ferries.length,'cities',cities.length, cnt);
console.log('bytes', fs.statSync(root+'data/map.js').size);
