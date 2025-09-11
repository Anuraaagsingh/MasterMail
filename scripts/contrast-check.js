import fs from 'fs';
function luminance(r,g,b){const a=[r,g,b].map(v=>{v=v/255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];}
function hexToRgb(hex){hex=hex.replace('#','');if(hex.length===3)hex=hex.split('').map(s=>s+s).join('');const bigint=parseInt(hex,16);return [(bigint>>16)&255,(bigint>>8)&255,bigint&255];}
function contrast(h1,h2){const L1=luminance(...hexToRgb(h1)),L2=luminance(...hexToRgb(h2));const lighter=Math.max(L1,L2),darker=Math.min(L1,L2);return +(((lighter+0.05)/(darker+0.05)).toFixed(2));}
const pairs=[{fg:'#ffffff',bg:'#0f172a',name:'primary on slate-900'},{fg:'#e2e8f0',bg:'#0f172a',name:'secondary on slate-900'}];
const res=pairs.map(p=>({...p,ratio:contrast(p.fg,p.bg)}));fs.writeFileSync('contrast-report.json',JSON.stringify(res,null,2));console.log('written contrast-report.json');
