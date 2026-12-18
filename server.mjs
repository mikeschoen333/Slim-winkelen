import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT=fileURLToPath(new URL(".",import.meta.url)),PORT=Number(process.env.PORT||3000);
const BASE="https://www.prijsprofeet.nl/api/v1";
const mime={
 ".html":"text/html; charset=utf-8",
 ".webmanifest":"application/manifest+json; charset=utf-8",
 ".js":"text/javascript; charset=utf-8",
 ".svg":"image/svg+xml"
};
http.createServer(async(req,res)=>{
 const u=new URL(req.url,`http://${req.headers.host||"localhost"}`);
 if(u.pathname==="/health"){res.writeHead(200,{"content-type":"application/json"});return res.end(JSON.stringify({ok:true,app:"Slim Winkelen"}));}
 if(u.pathname==="/api/deals"){
  const q=(u.searchParams.get("q")||"").trim();
  if(q.length<2||q.length>80){res.writeHead(400,{"content-type":"application/json"});return res.end(JSON.stringify({error:"Zoekterm moet 2–80 tekens bevatten."}))}
  try{
   const api=new URL(BASE+"/search");api.searchParams.set("q",q);api.searchParams.set("page_size","40");api.searchParams.set("current_only","true");
   const h={"accept":"application/json","user-agent":"SlimWinkelen/1.1 (+https://slim-winkelen.onrender.com)"};
   if(process.env.PRIJSPROFEET_API_KEY)h["X-API-Key"]=process.env.PRIJSPROFEET_API_KEY;
   const upstream=await fetch(api,{headers:h,signal:AbortSignal.timeout(15000)}),body=await upstream.text();
   if(!upstream.ok){res.writeHead(upstream.status,{"content-type":"application/json"});return res.end(JSON.stringify({error:`Aanbiedingenbron antwoordde met status ${upstream.status}.`}))}
   const data=JSON.parse(body),results=Array.isArray(data.results)?data.results:[];
   res.writeHead(200,{"content-type":"application/json","cache-control":"public, max-age=300"});
   return res.end(JSON.stringify({results:results.filter(x=>x.promotion_status==="active"),source:"PrijsProfeet"}));
  }catch{res.writeHead(502,{"content-type":"application/json"});return res.end(JSON.stringify({error:"Aanbiedingenbron tijdelijk niet bereikbaar."}))}
 }
 const rel=u.pathname==="/"?"index.html":decodeURIComponent(u.pathname.slice(1)),file=normalize(join(ROOT,rel));
 if(!file.startsWith(ROOT)){res.writeHead(403);return res.end("Forbidden")}
 try{const b=await readFile(file);res.writeHead(200,{"content-type":mime[extname(file)]||"application/octet-stream"});res.end(b)}
 catch{res.writeHead(404);res.end("Niet gevonden")}
}).listen(PORT,"0.0.0.0",()=>console.log(`Slim Winkelen luistert op poort ${PORT}`));
