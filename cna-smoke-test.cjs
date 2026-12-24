// Chạy bằng node cna-smoke-test.cjs để kiểm tra dữ liệu và các trang chính.
const fs=require("fs"), vm=require("vm"), assert=require("assert");
class Element {
  constructor(){this.children=[];this.attributes={};this.value="";}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  setAttribute(k,v){this.attributes[k]=v;}
  querySelector(){return new Element();}
  focus(){}
  scrollIntoView(){}
}
const elements={main:new Element(),nav:new Element()};
const store={};
const ctx=vm.createContext({
  document:{getElementById:k=>elements[k]||new Element(),createElement:()=>new Element(),
    createTextNode:s=>s,addEventListener:()=>{},querySelector:()=>new Element()},
  window:{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},
  alert:()=>{}, console
});
const html=fs.readFileSync("Lộ trình tiếng Trung CNA.html","utf8");
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
  if(m[1].trim()!=="ve();") vm.runInContext(m[1],ctx);
}
for(const f of ["cna-data.js","cna-app.js","cna-practice.js"]) vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
vm.runInContext(`
  if(NGU_PHAP.length!==18 || BAI_DOC.length!==9) throw Error("Sai số bài");
  NGU_PHAP.forEach((b,i)=>{
    if(docDong(b).length<5 || docDong(b).some(d=>!d.han||!d.py||!d.vi)) throw Error("Thiếu ví dụ "+i);
    if( taoCau(i).length!==8 || taoCau(i,true).length!==5 ) throw Error("Sai số câu "+i);
    baiDangHoc=i;batDauBai();veNguPhap();
  });
  BAI_DOC.forEach((b,i)=>{
    if(docDong(b).length!==5 || docDong(b).some(d=>!d.han||!d.py||!d.vi)) throw Error("Thiếu bài đọc "+i);
    baiDangDoc=i;baiDangNghe=i;veDoc();
    for(let j=0;j<5;j++){dongNghe=j;veNghe();}
  });
  MENU.forEach(m=>moTrang(m));veOnTap();
  if(CHU_DE_THUC_HANH.length!==10) throw Error("Sai số chủ đề");
  for(let i=0;i<10;i++){chuNoi=i;chuViet=i;veThucHanh("noi");veThucHanh("viet");}
  ghiLichSu("Nói",0,"Giới thiệu bản thân",8,"你好");
  ghiLichSu("Viết",0,"Giới thiệu bản thân",9,"大家好");
  veLichSu();
`,ctx);
assert.ok(html.includes('src="cna-data.js"') && html.includes('src="cna-app.js"'));
console.log("OK: ngữ pháp, đọc, nghe, 10 chủ đề nói/viết và lịch sử.");
