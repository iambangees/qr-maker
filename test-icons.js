const assert=require('assert'),fs=require('fs'),path=require('path');
const I=require('./site/icons.js');assert(Object.keys(I.ICONS).length>=20);
for(const n of ['qr','scan','link','download','copy','check','phone','message','whatsapp','external','shield','vector'])assert(I.ICONS[n],n);
const src=['index.html','icons.js','sw.js'].map(f=>fs.readFileSync(path.join(__dirname,'site',f),'utf8')).join('\n');
assert(!/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]/u.test(src),'emoji left');
assert(src.includes('qr-maker-pwa-v7')&&src.includes('./icons.js')&&src.includes('btnDownloadSvg')&&src.includes('qrLevel'));
console.log(`QR Maker icon tests passed (${Object.keys(I.ICONS).length} icons)`);
