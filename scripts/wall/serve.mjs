import {createServer} from 'http';import {readFile} from 'fs/promises'
const ty={html:'text/html',js:'text/javascript',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2'}
export const serve=()=>new Promise(k=>{const s=createServer(async(q,r)=>{try{const f=decodeURIComponent(q.url.split('?')[0]);const d=await readFile('.'+f).catch(()=>readFile('..'+f));r.setHeader('content-type',ty[f.split('.').pop()]||'application/octet-stream');r.end(d)}catch{r.statusCode=404;r.end()}}).listen(0,'127.0.0.1',()=>k({u:`http://127.0.0.1:${s.address().port}/`,s}))})
