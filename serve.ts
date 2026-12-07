import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
const root=resolve('game');
const at=process.argv.indexOf('--port');
const port=at<0?8080:Number(process.argv[at+1]);
createServer(async(req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname);
  const file=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+'/')){res.writeHead(403).end();return;}
  try{const data=await readFile(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css'})[extname(file)] || 'application/octet-stream');res.end(data);}
  catch{res.writeHead(404).end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('Ember Park ready on port '+port));
