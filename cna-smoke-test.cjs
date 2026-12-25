// Chạy bằng node cna-smoke-test.cjs để kiểm tra dữ liệu và các trang chính.
const fs=require("fs"), vm=require("vm"), assert=require("assert");
let backupText="";
class Element {
  constructor(){this.children=[];this.attributes={};this.dataset={};this.value="";this.innerHTML="";}
  append(...items){this.children.push(...items);}
  replaceChildren(...items){this.children=items;}
  setAttribute(k,v){this.attributes[k]=v;}
  querySelector(){return new Element();}
  focus(){}
  scrollIntoView(){}
  click(){}
  remove(){}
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
class FakeBlob {constructor(parts){backupText=parts.join("");}}
class FakeFileReader {readAsText(file){this.result=file.content;this.onload();}}
class FakeDate extends NativeDate {
  constructor(...args){super(...(args.length?args:[fakeNow]));}
  static now(){return fakeNow;}
}
const ctx=vm.createContext({
  Date:FakeDate,
  setInterval:fn=>{const id=nextInterval++;intervals.set(id,fn);return id;},
  clearInterval:id=>intervals.delete(id),
  SpeechSynthesisUtterance:FakeUtterance,
  document:{body:new Element(),getElementById:k=>elements[k]||new Element(),createElement:tag=>{const e=new Element();e.tagName=String(tag).toUpperCase();return e;},
    createTextNode:s=>s,addEventListener:()=>{},querySelector:()=>new Element()},
  window:{speechSynthesis,SpeechSynthesisUtterance:FakeUtterance,SpeechRecognition:class extends FakeRecognition {
    constructor(){super();recognitionInstances.push(this);}
  }},speechCalls,speechQueue,recognitionInstances,
  localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},
  Blob:FakeBlob,FileReader:FakeFileReader,URL:{createObjectURL:()=>"blob:test",revokeObjectURL:()=>{}},
  setTimeout:fn=>fn(),confirm:()=>true,location:{reload:()=>{}},
  alert:()=>{}, console
});
const html=fs.readFileSync("Lộ trình tiếng Trung CNA.html","utf8");
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
  if(m[1].trim()!=="ve();") vm.runInContext(m[1],ctx);
}
for(const f of ["cna-data.js","cna-hsk1-course.js","cna-app.js","cna-practice.js"]) vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
vm.runInContext(`
  if(NGU_PHAP.length!==18 || BAI_DOC.length!==9 || BAI_NEN_TANG.length!==5 || TU.length!==40) throw Error("Sai số bài");
  if(MENU[0]!=="Trang chủ" || !MENU.includes("Nền tảng") || !MENU.includes("Lộ trình HSK 1")) throw Error("Thiếu điều hướng nền tảng/HSK 1");
  if(luu.thoiLuong===undefined || !luu.thuoc["起床"] || !xong("2025-01-01")) throw Error("Mất tương thích tiến độ cũ");
  if(HSK1_LESSONS.length!==15 || HSK1_WORDS.length<150) throw Error("Thiếu dữ liệu lộ trình HSK 1");
  const wordMap=new Map(HSK1_WORDS.map(w=>[w.han,w]));
  const incomplete=HSK1_LESSONS.flatMap(b=>b.words.filter(w=>!wordMap.has(w)).map(w=>b.id+":"+w));
  if(HSK1_LESSONS.some(b=>!b.id||!b.title||!b.page||!b.words.length||!b.grammar.length)||incomplete.length)
    throw Error("Thiếu từ vựng hoặc thông tin bài HSK 1: "+incomplete.join(", "));
  if(HSK1_WORDS.some(w=>!w.py||!w.vi||w.verification!=="visual-source-check")||HSK1_WORDS.filter(w=>w.tier==="extra").length!==10)
    throw Error("Thiếu pinyin/nghĩa hoặc nhãn kiểm tra nguồn/từ bổ sung");
  if(!HSK1_LESSONS[12].words.includes("吧")||HSK1_LESSONS[12].words.includes("呢"))
    throw Error("Từ bổ sung bài 13 không khớp mục lục nguồn");
  if(HSK1_LESSONS.reduce((n,b)=>n+b.textbookTracks,0)!==85 || HSK1_LESSONS.reduce((n,b)=>n+b.exerciseTracks,0)!==36)
    throw Error("Sai số track gắn với các bài");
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
  hsk1CourseIndex=0;trang="Lộ trình HSK 1";ve();
  const pageNodes=root=>[root,...(root.children||[]).filter(x=>x&&typeof x==="object").flatMap(pageNodes)];
  let page=pageNodes(main),lessonPicker=page.find(x=>x.tagName==="SELECT");
  if(!lessonPicker||lessonPicker.children.length!==15||lessonPicker.attributes["aria-label"]!=="Chọn bài học HSK 1")
    throw Error("Bộ chọn phải gọn, truy cập được và chứa đủ 15 bài");
  let selectedLesson=page.find(x=>x.tagName==="SECTION");
  if(!selectedLesson||!selectedLesson.innerHTML.includes("你好！")||selectedLesson.innerHTML.includes("谢谢你！"))
    throw Error("Chỉ bài đang chọn được hiển thị");
  lessonPicker.value="1";lessonPicker.onchange();
  page=pageNodes(main);
  selectedLesson=page.find(x=>x.tagName==="SECTION");
  if(hsk1CourseIndex!==1||!selectedLesson?.innerHTML.includes("谢谢你！")||
    selectedLesson.innerHTML.includes("你叫什么名字？"))
    throw Error("Chọn bài cần hiển thị riêng bài được chọn");
  lessonPicker=page.find(x=>x.tagName==="SELECT");
  if(!lessonPicker||lessonPicker.children.length!==15||lessonPicker.value!=="1")
    throw Error("Bộ chọn không giữ bài hiện tại sau khi đổi");
  if(!JSON.stringify(HSK1_LESSONS[0].words).includes("你")) throw Error("Thiếu từ bài đầu");
  hsk1Progress.completed[HSK1_LESSONS[0].id]=true;ghiHSK1();
  if(!JSON.parse(localStorage.getItem(KHOA_HSK1)).completed["hsk1-01"]) throw Error("Không lưu tiến độ HSK 1");
  if(KHOA_HSK1===KHOA || KHOA_HSK1===KHOA_HOC) throw Error("Tiến độ HSK 1 phải dùng khóa riêng");
  hoc.nenTang[0]=true;ghiHoc();
  if(!JSON.parse(localStorage.getItem("cna-ngu-phap-doc-nghe-v1")).nenTang[0]) throw Error("Không lưu tiến độ nền tảng");
  baiDangNghe=0;dongNghe=0;daGuiChep=false;
  hoc.nghe["0-0"]={answer:"你好",errors:0,score:100};veNghe();
  const flatten=node=>(node.innerHTML||"")+(node.children||[]).map(child=>typeof child==="string"?child:flatten(child)).join("");
  if(!flatten(document.getElementById("main")).includes("100/100")) throw Error("Không khôi phục phản hồi nghe đã lưu");
  if(CHU_DE_THUC_HANH.length!==10) throw Error("Sai số chủ đề");
  for(let i=0;i<10;i++){chuNoi=i;chuViet=i;veThucHanh("noi");veThucHanh("viet");}
  chuNoi=0;trang="Nói";ve();
  let speakingNodes=pageNodes(main);
  const speakingSample=CHU_DE_THUC_HANH[0].mau;
  const sampleButton=speakingNodes.find(x=>x.innerHTML==="🔊 Nghe bài nói mẫu");
  const speechStart=speechCalls.length;
  if(!sampleButton)throw Error("Thiếu nút nghe bài nói mẫu");
  sampleButton.onclick();
  if(speechCalls.length!==speechStart+1||speechCalls.at(-1).text!==speakingSample||
    speechCalls.at(-1).lang!=="zh-CN")
    throw Error("Nút nghe bài nói mẫu phải đọc đoạn mẫu tiếng Trung");
  ghiLichSu("Nói","0-a","Giới thiệu bản thân",8,"你好");
  ghiLichSu("Nói","0-b","Giới thiệu bản thân",7,"你好");
  ghiLichSu("Viết",0,"Giới thiệu bản thân",9,"大家好");
  if(thucHanh.lichSu.filter(x=>x.loai==="Nói").length!==2) throw Error("Mất lịch sử lần thử");
  const sample="我叫小安。我来自越南。我是学生。我喜欢音乐。";
  const strong=chamDiemThucHanh(sample,CHU_DE_THUC_HANH[0],true);
  if(strong.tong!==9||strong.soChuHan<15||strong.tuDaDung.length!==3) throw Error("Chấm điểm nói theo rubric sai");
  if(chamDiemThucHanh("I like music",CHU_DE_THUC_HANH[0],false).tong!==0) throw Error("Không được chấm điểm khi không có chữ Hán");
  main.replaceChildren();chuNoi=0;veThucHanh("noi");
  const allNodes=root=>[root,...(root.children||[]).filter(x=>x&&typeof x==="object").flatMap(allNodes)];
  let nodes=allNodes(main),answer=nodes.find(x=>x.tagName==="TEXTAREA");
  const gradeButton=nodes.find(x=>x.innerHTML==="Chấm điểm");
  if(!answer||!gradeButton||nodes.some(x=>x.innerHTML==="Copy nhờ ChatGPT chữa")) throw Error("Thiếu nút chấm hoặc còn nút copy chữa");
  answer.value=sample;answer.oninput();gradeButton.onclick();
  if(draftsMissing() || !allNodes(main).some(x=>(x.innerHTML||"").includes("Điểm luyện tập: 9/10")))
    throw Error("Nút chấm không hiển thị/lưu kết quả");
  answer.value="你好";answer.oninput();
  if(thucHanh.nhap.noi[0].diem!==undefined||!allNodes(main).some(x=>(x.textContent||"").includes("chấm lại")))
    throw Error("Sửa bài phải xóa điểm cũ và yêu cầu chấm lại");
  function draftsMissing(){return thucHanh.nhap.noi[0]?.diem!==9||thucHanh.nhap.noi[0]?.cachCham!=="rubric-v1";}
  answer.value=sample;answer.oninput();
  nodes=allNodes(main);nodes.find(x=>x.innerHTML==="Chấm điểm").onclick();
  nodes.find(x=>x.innerHTML==="Lưu vào lịch sử").onclick();
  if(thucHanh.lichSu.at(-1)?.cachCham!=="rubric-v1"||thucHanh.lichSu.at(-1)?.diem!==9)
    throw Error("Lịch sử phải lưu nguồn và điểm chấm tự động");
  main.replaceChildren();chuViet=0;veThucHanh("viet");
  nodes=allNodes(main);answer=nodes.find(x=>x.tagName==="TEXTAREA");
  if(!nodes.some(x=>x.innerHTML==="Chấm điểm")||nodes.some(x=>x.innerHTML==="Copy nhờ ChatGPT chữa"))
    throw Error("Giao diện chấm điểm viết không đúng");
  veLichSu();
  if(!allNodes(main).some(x=>(x.innerHTML||"").includes("Điểm luyện tập theo văn bản 9/10")))
    throw Error("Lịch sử không phân biệt điểm luyện tập tự động");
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
vm.runInContext("xuatBanSao(document.createElement('div'))",ctx);
assert.strictEqual(JSON.parse(backupText).hsk1Course.completed["hsk1-01"],true,"Backup must include HSK 1 course progress");
const imported={format:"cna-local-backup",version:1,progress:{ngay:{},thuoc:{}},learning:{ketQua:{}},
  practice:{nhap:{noi:{},viet:{}},lichSu:[]},hsk1Course:{completed:{"hsk1-02":true}}};
vm.runInContext("nhapBanSao({content:"+JSON.stringify(JSON.stringify(imported))+"},document.createElement('div'))",ctx);
assert.strictEqual(JSON.parse(store["cna-hsk1-progress-v1"]).completed["hsk1-02"],true,"Restore must include HSK 1 course progress");
delete imported.hsk1Course;
vm.runInContext("nhapBanSao({content:"+JSON.stringify(JSON.stringify(imported))+"},document.createElement('div'))",ctx);
assert.strictEqual(JSON.parse(store["cna-hsk1-progress-v1"]).completed["hsk1-02"],true,"Legacy restore must preserve separately stored HSK course progress");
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
assert.ok(html.includes('src="cna-data.js"') && html.includes('src="cna-hsk1-course.js"') && html.includes('src="cna-app.js"'));
assert.ok(/<head>[\s\S]*<title>[\s\S]*<\/head>/.test(html),"Title phải nằm trong head");
assert.ok(html.includes("Từ số 0 đến HSK 1"),"Sai mục tiêu học");
const textbookDir="assets/hsk1-audio/textbook",exerciseDir="assets/hsk1-audio/exercises";
const textbookFiles=fs.readdirSync(textbookDir),exerciseFiles=fs.readdirSync(exerciseDir);
assert.strictEqual(textbookFiles.filter(f=>f.toLowerCase().endsWith(".mp3")).length,86,"Sai số audio giáo trình");
assert.strictEqual(exerciseFiles.filter(f=>f.toLowerCase().endsWith(".mp3")).length,37,"Sai số audio bài tập");
assert.ok(textbookFiles.includes("00 HSK标准教程1--片头.mp3"));
assert.ok(exerciseFiles.includes("16 HSK（一级）模拟试卷.mp3"));
for(let i=1;i<=15;i++){
  const prefix=String(i).padStart(2,"0");
  const lesson=vm.runInContext(`HSK1_LESSONS[${i-1}]`,ctx);
  for(let n=1;n<=lesson.textbookTracks;n++)assert.ok(textbookFiles.includes(prefix+"-"+n+".mp3"),"Thiếu audio giáo trình "+prefix+"-"+n);
  for(let n=1;n<=lesson.exerciseTracks;n++)assert.ok(exerciseFiles.includes(prefix+"-"+n+".mp3"),"Thiếu audio bài tập "+prefix+"-"+n);
}
console.log("OK: HSK 1 course/audio/progress/backup, Nói/Viết rubric scoring and history, vocabulary audio/recognition, foundation, timer, existing lesson sections, and HTML.");
