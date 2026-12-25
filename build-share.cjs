// Tạo một tệp HTML độc lập để chia sẻ. Chạy: node build-share.cjs
const fs=require("fs"), path=require("path");
const root=__dirname;
let html=fs.readFileSync(path.join(root,"Lộ trình tiếng Trung CNA.html"),"utf8");
const logo=fs.readFileSync(path.join(root,"cna-logo.jpg")).toString("base64");
const logoData="data:image/jpeg;base64,"+logo;
html=html.replaceAll('href="cna-logo.jpg"','href="'+logoData+'"');
html=html.replaceAll('src="cna-logo.jpg"','src="'+logoData+'"');
for(const name of ["cna-data.js","cna-hsk1-course.js","cna-app.js","cna-practice.js"]){
  const tag='<script src="'+name+'"></script>';
  if(!html.includes(tag)) throw Error("Không tìm thấy "+tag);
  const code=fs.readFileSync(path.join(root,name),"utf8").replace(/<\/script/gi,"<\\/script");
  html=html.replace(tag,()=>"<script>\n"+code+"\n</script>");
}
const out=path.join(root,"CNA-HocTiengTrung-Share.html");
fs.writeFileSync(out,html,"utf8");
const web=path.join(root,"CNA-web");
fs.mkdirSync(web,{recursive:true});
fs.writeFileSync(path.join(web,"index.html"),html,"utf8");
if(fs.existsSync(path.join(root,"assets"))){
  fs.cpSync(path.join(root,"assets"),path.join(web,"assets"),{recursive:true,force:true});
}
console.log("Đã tạo "+out);
console.log("Thư mục đăng web "+web);
