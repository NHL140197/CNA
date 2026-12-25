// Tạo bản PWA từ giao diện HTML hiện tại. Chạy: node build-pwa.cjs
const fs=require("fs"),path=require("path"),zlib=require("zlib"),crypto=require("crypto");
const root=__dirname, dest=path.join(root,"CNA-pwa");
require("child_process").execFileSync(process.execPath,[path.join(root,"build-share.cjs")],{stdio:"inherit"});
fs.mkdirSync(dest,{recursive:true});
for(const n of [192,512]){
  fs.copyFileSync(path.join(root,"cna-logo-"+n+".png"),path.join(dest,"icon-"+n+".png"));
}
const manifest={name:"CNA · Học tiếng Trung",short_name:"CNA Trung",lang:"vi",start_url:"./",scope:"./",display:"standalone",background_color:"#fff7fb",theme_color:"#ff4d8d",
  icons:[192,512].map(n=>({src:"icon-"+n+".png",sizes:n+"x"+n,type:"image/png",purpose:"any"}))};
fs.writeFileSync(path.join(dest,"manifest.webmanifest"),JSON.stringify(manifest,null,2));
let html=fs.readFileSync(path.join(root,"CNA-web","index.html"),"utf8");
if(fs.existsSync(path.join(root,"CNA-web","assets"))){
  fs.cpSync(path.join(root,"CNA-web","assets"),path.join(dest,"assets"),{recursive:true,force:true});
}
html=html.replace("<head>",'<head><link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon-192.png">');
html=html.replace("</body>",`<script>
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
</script></body>`);
fs.writeFileSync(path.join(dest,"index.html"),html);
const version=crypto.createHash("sha256").update(html).digest("hex").slice(0,12);
const sw=`const CACHE="cna-${version}";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("cna-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET" || new URL(e.request.url).origin!==self.location.origin)return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(e.request).catch(()=>caches.match("./index.html")));return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});`;
fs.writeFileSync(path.join(dest,"sw.js"),sw);
console.log("Đã tạo bản PWA tại "+dest);
