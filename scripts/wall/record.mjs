import p from 'puppeteer-core';import {serve} from './serve.mjs';import {mkdirSync,rmSync} from 'fs'
const only=process.argv[2],still=process.argv[3]
const J={name:[1692,720,232,60],'name-m':[1000,760,176,60],agents:[675,560,112,60],face:[675,560,132,60],field:[1692,720,240,40,'field&ry=1'],'field-m':[1000,900,200,40,'field&ry=1&p=1'],end:[1692,440,240,40,'field&ry=1&fv=20'],'end-m':[1000,520,200,40,'field&ry=1&p=1&fv=30&ra=.04&rb=.24'],'agents-s':[480,480,96,60,'agents'],'face-s':[480,480,104,60,'face'],'play-s':[480,480,96,60,'play'],'blog-s':[480,480,96,60,'blog'],'merge-s':[480,480,96,60,'merge'],play:[675,560,112,60],blog:[920,400,150,60],merge:[920,400,150,60],talk:[1692,440,232,40,"name&txt=LET'S%20TALK"],'talk-m':[1000,460,176,40,"name&txt=LET'S%20TALK"]}
const {u,s}=await serve(),b=await p.launch({executablePath:''+(process.env.CHROME||'chrome')+'',headless:true,args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']})
await Promise.all(Object.entries(J).filter(([n])=>only==='all'||only.split(',').includes(n)).map(async([n,[w,h,nx,N,sc]])=>{const g=await b.newPage();g.on('pageerror',e=>console.log(n,e.message));await g.setViewport({width:w,height:h});await g.goto(`${u}wall.html?s=${sc??n.replace('-m','')}&w=${w}&h=${h}&nx=${nx}${n.endsWith('-m')?'&p=1':''}`);await g.waitForFunction('window.ready',{timeout:12000,polling:150})
const d=`fr/${n}`;mkdirSync(d,{recursive:true});const t0=Date.now()
for(const i of still?[18]:Array(N).keys().filter(i=>!n.endsWith('-s')||i%2==0)){const x=await g.evaluate(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/png')},i/N);(await import('fs')).writeFileSync(`${d}/${String(i).padStart(2,'0')}.png`,Buffer.from(x.split(',')[1],'base64'))}
console.log(n,Date.now()-t0)}))
await b.close();s.close()
