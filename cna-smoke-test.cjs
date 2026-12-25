// Chạy bằng node cna-smoke-test.cjs để kiểm tra dữ liệu và các trang chính.
const fs=require("fs"), vm=require("vm"), assert=require("assert");
class Element {
  constructor(){this.children=[];this.attributes={};this.dataset={};this.value="";}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  setAttribute(k,v){this.attributes[k]=v;}
  querySelector(){return new Element();}
  focus(){}
  scrollIntoView(){}
}
const elements={main:new Element(),nav:new Element()};
const store={"cna-tien-do":JSON.stringify({ngay:{"2025-01-01":[true,true,true,true]},thuoc:{"起床":true}})};
const NativeDate=Date;
let fakeNow=Date.now(),nextInterval=1;
const intervals=new Map();
const speechCalls=[],speechQueue=[],recognitionInstances=[];
const speechSynthesis={
  voices:[{lang:"zh-CN",name:"Mock Mandarin"}],
  cancel(){speechQueue.length=0;},
  getVoices(){return this.voices;},
  speak(utterance){speechCalls.push(utterance);speechQueue.push(utterance);if(utterance.onstart)utterance.onstart();}
};
class FakeUtterance {constructor(text){this.text=text;}}
class FakeRecognition {
  start(){this.started=true;}
  stop(){this.stopped=true;}
}
class FakeDate extends NativeDate {
  constructor(...args){super(...(args.length?args:[fakeNow]));}
  static now(){return fakeNow;}
}
const ctx=vm.createContext({
  Date:FakeDate,
  setInterval:fn=>{const id=nextInterval++;intervals.set(id,fn);return id;},
  clearInterval:id=>intervals.delete(id),
  SpeechSynthesisUtterance:FakeUtterance,
  document:{getElementById:k=>elements[k]||new Element(),createElement:()=>new Element(),
    createTextNode:s=>s,addEventListener:()=>{},querySelector:()=>new Element()},
  window:{speechSynthesis,SpeechSynthesisUtterance:FakeUtterance,SpeechRecognition:class extends FakeRecognition {
    constructor(){super();recognitionInstances.push(this);}
  }},speechCalls,speechQueue,recognitionInstances,
  localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},
  alert:()=>{}, console
});
const html=fs.readFileSync("Lộ trình tiếng Trung CNA.html","utf8");
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
  if(m[1].trim()!=="ve();") vm.runInContext(m[1],ctx);
}
for(const f of ["cna-data.js","cna-app.js","cna-practice.js"]) vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
vm.runInContext(`
  if(NGU_PHAP.length!==18 || BAI_DOC.length!==9 || BAI_NEN_TANG.length!==5 || TU.length!==40) throw Error("Sai số bài");
  if(MENU[0]!=="Trang chủ" || !MENU.includes("Nền tảng")) throw Error("Thiếu điều hướng nền tảng");
  if(luu.thoiLuong===undefined || !luu.thuoc["起床"] || !xong("2025-01-01")) throw Error("Mất tương thích tiến độ cũ");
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
  veNenTang();
  hoc.nenTang[0]=true;ghiHoc();
  if(!JSON.parse(localStorage.getItem("cna-ngu-phap-doc-nghe-v1")).nenTang[0]) throw Error("Không lưu tiến độ nền tảng");
  baiDangNghe=0;dongNghe=0;daGuiChep=false;
  hoc.nghe["0-0"]={answer:"你好",errors:0,score:100};veNghe();
  const flatten=node=>(node.innerHTML||"")+(node.children||[]).map(child=>typeof child==="string"?child:flatten(child)).join("");
  if(!flatten(document.getElementById("main")).includes("100/100")) throw Error("Không khôi phục phản hồi nghe đã lưu");
  if(CHU_DE_THUC_HANH.length!==10) throw Error("Sai số chủ đề");
  for(let i=0;i<10;i++){chuNoi=i;chuViet=i;veThucHanh("noi");veThucHanh("viet");}
  ghiLichSu("Nói","0-a","Giới thiệu bản thân",8,"你好");
  ghiLichSu("Nói","0-b","Giới thiệu bản thân",7,"你好");
  ghiLichSu("Viết",0,"Giới thiệu bản thân",9,"大家好");
  if(thucHanh.lichSu.filter(x=>x.loai==="Nói").length!==2) throw Error("Mất lịch sử lần thử");
  veLichSu();
`,ctx);
vm.runInContext("batDongHoHoc()",ctx);
fakeNow+=65000;
for(const callback of intervals.values())callback();
vm.runInContext("tamDungDongHoHoc()",ctx);
assert.strictEqual(vm.runInContext("luu.thoiLuong[maNgay(new Date())]",ctx),65,"Study timer should persist elapsed seconds");
vm.runInContext(`
{
  const status={textContent:"",dataset:{}},t=TU[0],start=speechCalls.length;
  ngheTuVung(t,"word",status);
  if(speechCalls.length!==start+1 || speechCalls.at(-1).text!==t.han || speechCalls.at(-1).lang!=="zh-CN") throw Error("Sai phát âm từ");
  ngheTuVung(t,"slow",status);
  if(speechCalls.at(-1).rate!==0.7 || speechQueue.length!==1) throw Error("Sai tốc độ hoặc phát âm chồng");
  ngheTuVung(t,"example",status);
  if(speechCalls.at(-1).text!==t.cau) throw Error("Sai phát âm câu ví dụ");
  ngheTuVung(t,"repeat",status);
  if(speechQueue.length!==2 || speechQueue[0].text!==t.han || speechQueue[1].text!==t.cau) throw Error("Sai phát lại từ và câu");
  batNhanDienTuVung(status);
  const recognition=recognitionInstances.at(-1);
  recognition.onresult({results:[{0:{transcript:"你好"}}]});
  if(!status.textContent.includes("không phải điểm đánh giá phát âm")) throw Error("Nhận diện không được gắn nhãn là chấm điểm");
  recognition.onerror({error:"not-allowed"});
  if(!status.textContent.includes("Chưa được cấp quyền")) throw Error("Thiếu thông báo từ chối quyền microphone");
  dungDocTuVung();
}
`,ctx);
speechSynthesis.voices=[];
vm.runInContext(`
{
  const status={textContent:"",dataset:{}};
  ngheTuVung(TU[0],"word",status);
  if(!status.textContent.includes("chất lượng tùy trình duyệt")) throw Error("Thiếu cảnh báo khi không có giọng Trung");
  window.SpeechRecognition=undefined;
  batNhanDienTuVung(status);
  if(!status.textContent.includes("không hỗ trợ nhận diện") || speechQueue.length) throw Error("Thiếu thông báo hoặc không dừng âm thanh khi thiếu Speech Recognition");
}
`,ctx);
assert.ok(html.includes('src="cna-data.js"') && html.includes('src="cna-app.js"'));
assert.ok(/<head>[\s\S]*<title>[\s\S]*<\/head>/.test(html),"Title phải nằm trong head");
assert.ok(html.includes("Từ số 0 đến HSK 1"),"Sai mục tiêu học");
console.log("OK: vocab audio/recognition, nền tảng, timer, tương thích tiến độ, ngữ pháp, đọc/nghe, nói/viết, lịch sử và HTML.");
