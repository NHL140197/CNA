// Chạy trên máy tính cùng Wi-Fi với điện thoại: node serve-phone.cjs
const http=require("http"),fs=require("fs"),path=require("path"),os=require("os");
const root=path.join(__dirname,"CNA-pwa"),port=8080;
const audioRoot=path.resolve(root,"assets","hsk1-audio");
const types={"index.html":"text/html; charset=utf-8","manifest.webmanifest":"application/manifest+json",
  "sw.js":"text/javascript; charset=utf-8","icon-192.png":"image/png","icon-512.png":"image/png"};
if(!fs.existsSync(path.join(root,"index.html"))) {console.error("Hãy chạy node build-pwa.cjs trước.");process.exit(1);}
http.createServer((req,res)=>{
  let name;
  try{name=decodeURIComponent(new URL(req.url,"http://localhost").pathname.slice(1)||"index.html");}
  catch(_){res.writeHead(400);res.end("Đường dẫn không hợp lệ");return;}
  if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405,{"Allow":"GET, HEAD"});res.end();return;}
  if(name.startsWith("assets/hsk1-audio/")){
    const match=/^assets\/hsk1-audio\/(textbook|exercises)\/([^/\\]+\.mp3)$/i.exec(name);
    if(!match){res.writeHead(404);res.end("Không tìm thấy");return;}
    const file=path.resolve(audioRoot,match[1],match[2]);
    const relative=path.relative(audioRoot,file);
    if(relative.startsWith("..")||path.isAbsolute(relative)){res.writeHead(404);res.end("Không tìm thấy");return;}
    fs.stat(file,(err,stat)=>{
      if(err||!stat.isFile()){res.writeHead(404);res.end("Không tìm thấy");return;}
      const headers={"Content-Type":"audio/mpeg","Accept-Ranges":"bytes"};
      let start=0,end=stat.size-1,status=200;
      if(req.headers.range){
        const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        if(!range||(!range[1]&&!range[2])){res.writeHead(416,{"Content-Range":"bytes */"+stat.size});res.end();return;}
        if(range[1]){
          start=Number(range[1]);end=range[2]?Number(range[2]):end;
        }else{
          const suffix=Number(range[2]);
          start=Math.max(0,stat.size-suffix);
        }
        if(start>=stat.size||start>end){res.writeHead(416,{"Content-Range":"bytes */"+stat.size});res.end();return;}
        end=Math.min(end,stat.size-1);status=206;
        headers["Content-Range"]="bytes "+start+"-"+end+"/"+stat.size;
      }
      headers["Content-Length"]=end-start+1;
      res.writeHead(status,headers);
      if(req.method==="HEAD"){res.end();return;}
      const stream=fs.createReadStream(file,{start,end});
      stream.on("error",error=>{console.error("Audio stream failed:",error.message);res.destroy(error);});
      stream.pipe(res);
    });
    return;
  }
  if(!Object.hasOwn(types,name)){res.writeHead(404);res.end("Không tìm thấy");return;}
  fs.readFile(path.join(root,name),(err,data)=>{
    if(err){res.writeHead(404);res.end();return;}
    res.writeHead(200,{"Content-Type":types[name]});if(req.method==="HEAD")res.end();else res.end(data);
  });
}).listen(port,"0.0.0.0",()=>{
  console.log("Mở trên điện thoại cùng Wi-Fi. Các địa chỉ của máy tính");
  for(const entries of Object.values(os.networkInterfaces())) for(const a of entries||[])
    if(a.family==="IPv4" && !a.internal) console.log("http://"+a.address+":"+port);
  console.log("Nhấn Ctrl+C để dừng.");
});
