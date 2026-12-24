// Tiến độ mới dùng khóa riêng để giữ nguyên dữ liệu từ vựng cũ.
const KHOA_HOC = "cna-ngu-phap-doc-nghe-v1";
let hoc = {ketQua:{}, xem:{}, kho:{}, doc:{}, nghe:{}};
try {
  const saved = JSON.parse(localStorage.getItem(KHOA_HOC) || "{}");
  hoc = {...hoc, ...saved};
} catch (_) {}
function ghiHoc(){
  try { localStorage.setItem(KHOA_HOC, JSON.stringify(hoc)); }
  catch (_) { luuDuoc=false; }
}
let baiDangHoc=0, baiDangDoc=0, baiDangNghe=0, cheDoThi=false, boCau=[], traLoi={}, ketQua=null;
let hienDich=false, tuMo=-1, dongNghe=0, daGuiChep=false;
const thoat = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const chuan = s => String(s||"").normalize("NFC").toLowerCase().replace(/[\s，。？！、,.!?;:：；“”‘’'"]/g,"");
const daQua = i => (hoc.ketQua[i]||0)>=6;
function moDuoc(i){return i===0 || daQua(i-1) && Array.from({length:i},(_,j)=>j).every(daQua);}
function dungGiong(){
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
function docGiong(s,rate=1){
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    alert("Trình duyệt này chưa hỗ trợ đọc thành tiếng."); return;
  }
  dungGiong();
  const u=new SpeechSynthesisUtterance(s);
  u.lang="zh-CN"; u.rate=rate;
  const voice=window.speechSynthesis.getVoices().find(v=>/^zh[-_]CN/i.test(v.lang)) ||
    window.speechSynthesis.getVoices().find(v=>/^zh/i.test(v.lang));
  if(voice) u.voice=voice;
  window.speechSynthesis.speak(u);
}
function dauMuc(ten,moTa){
  main.append(el("h2",thoat(ten)),el("p",thoat(moTa),"muted"));
}
function chonBai(ds,idx,doi,khoa=()=>false){
  const box=el("div","","lesson-list");
  [1,2,3].forEach(cap=>{
    const group=el("details",""); group.open=ds[idx]?.cap===cap;
    group.append(el("summary","HSK "+cap+" · "+ds.filter(b=>b.cap===cap).length+" bài"));
    ds.forEach((b,i)=>{
      if(b.cap!==cap)return;
      const btn=nut(thoat((i+1)+". "+b.ten)+(khoa(i)?" · Chưa mở":""),
        ()=>doi(i),i===idx?"primary":"");
      btn.disabled=khoa(i); group.append(btn);
    });
    box.append(group);
  });
  return box;
}
function viDu(d){
  return el("div",'<div class="han chinese" lang="zh-CN">'+thoat(d.han)+'</div><div class="pinyin">'+thoat(d.py)+'</div><div>'+thoat(d.vi)+'</div>',"example");
}
function taoCau(i,thi=false){
  const ds=docDong(NGU_PHAP[i]);
  if(thi) return ds.map((d,n)=>{
    const opts=ds.filter((_,j)=>j!==n).slice(0,3).map(x=>x.vi);
    opts.splice((i+n+1)%4,0,d.vi);
    return {type:"chon",cau:"Chọn nghĩa đúng của câu "+d.han,correct:d.vi,opts,
      why:d.py+" — "+d.vi};
  });
  const out=[];
  function lua(cau,correct,opts,why){
    const choices=[...new Set([correct,...opts])];
    // Xoay vị trí đáp án để đáp án đúng không luôn đứng đầu.
    const shift=(i+out.length+1)%choices.length;
    const moved=choices.slice(shift).concat(choices.slice(0,shift));
    out.push({type:"chon",cau,correct,opts:moved,why});
  }
  const a=ds[0], b=ds[1];
  lua("Chọn nghĩa của câu "+a.han,a.vi,ds.slice(1,4).map(d=>d.vi),a.py+" — "+a.vi);
  lua("Chọn câu tiếng Trung có nghĩa «"+b.vi+"»",b.han,[ds[0].han,ds[2].han,ds[3].han],b.py+" — "+b.vi);
  [2,3].forEach(n=>{
    const d=ds[n], target=d.han.includes(NGU_PHAP[i].tu)?NGU_PHAP[i].tu:d.han.match(/[\u4e00-\u9fff]/g)[Math.floor(d.han.match(/[\u4e00-\u9fff]/g).length/2)];
    const missing=d.han.replace(target,"〔　〕");
    out.push({type:"dien",cau:"Điền chữ còn thiếu theo nghĩa: "+d.vi+"\n"+missing,correct:target,why:d.han+" — "+d.py+" — "+d.vi});
  });
  const s=ds[4];
  const pieces=s.han.replace(/[。！？？，、]/g,"").match(/.{1,2}/g)||[];
  const shift=Math.max(1,Math.floor(pieces.length/2));
  out.push({type:"sap",cau:"Sắp xếp các mảnh thành câu: "+s.vi,pieces:pieces.slice(shift).concat(pieces.slice(0,shift)),correct:pieces.join(""),why:s.han+" — "+s.py});
  out.push({type:"dichvi",cau:"Dịch sang tiếng Việt: "+ds[2].han,correct:ds[2].vi,why:ds[2].py+" — "+ds[2].vi});
  out.push({type:"dichhan",cau:"Dịch sang tiếng Trung: "+ds[3].vi,correct:ds[3].han,why:ds[3].py+" — "+ds[3].vi});
  out.push({type:"dat",cau:"Đặt một câu dùng cấu trúc «"+NGU_PHAP[i].ct+"». Có thể dùng câu mẫu bên dưới để đối chiếu.",correct:ds[4].han,why:ds[4].py+" — "+ds[4].vi});
  return out;
}
function batDauBai(thi=false){
  cheDoThi=thi; boCau=taoCau(baiDangHoc,thi); traLoi={}; ketQua=null;
}
function veBaiTap(){
  const form=el("form","","quiz");
  boCau.forEach((q,i)=>{
    const box=el("fieldset","<legend>"+(i+1)+". "+thoat(q.cau)+"</legend>");
    if(q.type==="chon"){
      q.opts.forEach((o,j)=>{
        const l=el("label",'<input type="radio" name="q'+i+'" value="'+j+'" '+(traLoi[i]===o?"checked":"")+'> <span>'+thoat(o)+'</span>',"option");
        l.querySelector("input").onchange=()=>traLoi[i]=o; box.append(l);
      });
    } else {
      if(q.type==="sap"){
        const chosen=el("div",thoat(traLoi[i]||"Chạm các mảnh theo thứ tự."),"order-answer");
        const chips=el("div","","chips");
        const used=[];
        const refresh=()=>{traLoi[i]=used.map(n=>q.pieces[n]).join("");chosen.textContent=traLoi[i]||"Chạm các mảnh theo thứ tự."; [...chips.children].forEach((b,n)=>b.disabled=used.includes(n));};
        q.pieces.forEach((p,n)=>chips.append(nut(p,()=>{used.push(n);refresh();})));
        box.append(chosen,chips,nut("Làm lại",()=>{used.length=0;refresh();}));
      } else {
        const input=el("textarea",""); input.rows=2; input.value=traLoi[i]||"";
        input.setAttribute("aria-label","Trả lời câu "+(i+1));
        input.placeholder=q.type==="dat"?"Viết câu tiếng Trung…":"Nhập đáp án…";
        input.oninput=()=>traLoi[i]=input.value; box.append(input);
      }
    }
    if(ketQua){
      const ok=ketQua[i];
      const reason = {
        chon:"Đối chiếu nghĩa và cấu trúc câu.",
        dien:"Chữ cần điền nằm ở vị trí chỗ trống trong câu mẫu.",
        sap:"Giữ thứ tự các thành phần theo câu mẫu.",
        dichvi:"Đối chiếu ý nghĩa câu tiếng Trung với bản dịch.",
        dichhan:"Đối chiếu trật tự từ và cấu trúc trong câu mẫu.",
        dat:"Câu tự viết cần dùng đúng cấu trúc của bài."
      }[q.type];
      box.append(el("p",(ok?"✓ Đúng. ":"Chưa khớp đáp án. ")+"Đáp án tham khảo: "+thoat(q.correct)+"<br>"+thoat(q.why)+"<br>"+thoat(reason)+"<br>"+thoat(NGU_PHAP[baiDangHoc].gt),ok?"feedback good":"feedback"));
      if(["dat","dichvi","dichhan"].includes(q.type) && traLoi[i] && !ok){
        box.append(nut("Tôi kiểm tra lại và câu trả lời cũng đúng",()=>{
          ketQua[i]=true; luuDiem(); ve();
        }));
      }
    }
    form.append(box);
  });
  const submit=nut(ketQua?"Làm lại":"Chấm điểm",()=>{
    if(ketQua){batDauBai(cheDoThi);ve();return;}
    if(boCau.some((_,i)=>!String(traLoi[i]||"").trim())){alert("Hãy trả lời đủ các câu trước khi chấm.");return;}
    ketQua=boCau.map((q,i)=>chuan(traLoi[i])===chuan(q.correct));
    luuDiem(); ve();
  },"primary");
  form.onsubmit=e=>e.preventDefault();
  if(ketQua) main.append(el("p","Kết quả: <strong>"+ketQua.filter(Boolean).length+"/"+boCau.length+"</strong>. Câu tự viết được so với đáp án mẫu. Bạn có thể đối chiếu và xác nhận cách diễn đạt tương đương.","feedback"));
  main.append(form,submit);
}
function luuDiem(){
  if(cheDoThi && ketQua){
    hoc.kiemTra= hoc.kiemTra || {};
    hoc.kiemTra[baiDangHoc]=Math.max(hoc.kiemTra[baiDangHoc]||0,ketQua.filter(Boolean).length);
    ghiLichSu("Kiểm tra ngữ pháp",baiDangHoc,NGU_PHAP[baiDangHoc].ten,ketQua.filter(Boolean).length,"",5);
    ghiHoc();
  } else if(ketQua){
    const score=ketQua.filter(Boolean).length;
    ghiLichSu("Ngữ pháp",baiDangHoc,NGU_PHAP[baiDangHoc].ten,score,"",8);
    hoc.ketQua[baiDangHoc]=Math.max(hoc.ketQua[baiDangHoc]||0,score);
    ghiHoc();
  }
}
function veNguPhap(){
  if(!boCau.length) batDauBai();
  dauMuc("Ngữ pháp","Học theo thứ tự từ nền tảng. Đạt ít nhất 6/8 câu để mở bài tiếp theo.");
  main.append(el("p","Đã đạt "+NGU_PHAP.filter((_,i)=>daQua(i)).length+"/"+NGU_PHAP.length+" bài.","feedback good"));
  main.append(chonBai(NGU_PHAP,baiDangHoc,i=>{
    baiDangHoc=i;hoc.cuoi=i;hoc.xem[i]=true;ghiHoc();batDauBai();ve();
  },i=>!moDuoc(i) && !hoc.kho["g"+i]));
  const b=NGU_PHAP[baiDangHoc];
  main.append(el("h2","Bài "+(baiDangHoc+1)+" · "+thoat(b.ten)),
    el("p","Cấp độ HSK "+b.cap+" · Ngày học "+(baiDangHoc+1),"muted"),
    el("p",thoat(b.gt)),
    el("div","<strong>Công thức</strong><br>"+thoat(b.ct),"feedback good"),
    el("p","<strong>Lỗi dễ mắc</strong><br>"+thoat(b.loi),"feedback"));
  const key="g"+baiDangHoc;
  main.append(nut(hoc.daHoc?.[baiDangHoc]?"✓ Đã học":"Đánh dấu đã học",()=>{
    hoc.daHoc=hoc.daHoc||{};hoc.daHoc[baiDangHoc]=!hoc.daHoc[baiDangHoc];
    hoc.xem[baiDangHoc]=true;ghiHoc();ve();
  }));
  main.append(nut(hoc.kho[key]?"✓ Đã đánh dấu chưa hiểu":"☆ Đánh dấu chưa hiểu",()=>{hoc.kho[key]=!hoc.kho[key];ghiHoc();ve();}));
  main.append(el("h2","Ví dụ thực tế"));
  docDong(b).forEach(d=>main.append(viDu(d)));
  main.append(el("h2",cheDoThi?"Kiểm tra chủ đề · 5 câu":"Thực hành · 8 câu"),
    nut(cheDoThi?"Về thực hành":"Kiểm tra chủ đề",()=>{batDauBai(!cheDoThi);ve();}));
  veBaiTap();
  if(daQua(baiDangHoc) && baiDangHoc+1<NGU_PHAP.length)
    main.append(nut("Sang bài tiếp theo →",()=>{baiDangHoc++;hoc.cuoi=baiDangHoc;hoc.xem[baiDangHoc]=true;ghiHoc();batDauBai();ve();},"primary"));
}
// Từ điển dùng khi chạm vào từ trong bài đọc.
const TU_DIEN = Object.fromEntries(`
我|tôi
你|bạn
他|anh ấy
她|cô ấy
叫|tên là, gọi
小明|Tiểu Minh
每天|mỗi ngày
六点|6 giờ
七点|7 giờ
五点|5 giờ
起床|thức dậy
喝|uống
一杯|một cốc
水|nước
妈妈|mẹ
爸爸|bố
在|ở, đang
家|nhà
做早饭|làm bữa sáng
去|đi
学校|trường học
兰|Lan
四口人|bốn người trong gia đình
老师|giáo viên
医生|bác sĩ
弟弟|em trai
很|rất
喜欢|thích
看书|đọc sách
今天|hôm nay
商店|cửa hàng
想|muốn
买|mua
苹果|táo
这个|cái này
多少钱|bao nhiêu tiền
三个|ba cái
下午|buổi chiều
回家|về nhà
去年|năm ngoái
过|từng
北京|Bắc Kinh
坐飞机|đi máy bay
冷|lạnh
比|so với
吃了|đã ăn
北京烤鸭|vịt quay Bắc Kinh
两本|hai quyển
书|sách
正在|đang
图书馆|thư viện
门|cửa
开着|đang mở
桌子上|trên bàn
放着|đang được đặt
词典|từ điển
朋友|bạn bè
写作业|làm bài tập
我们|chúng tôi
忙|bận
上班|đi làm
中午|buổi trưa
没|không, chưa
吃|ăn
米饭|cơm
一碗|một bát
面条|mì
晚上|buổi tối
早点儿|sớm một chút
睡觉|đi ngủ
因为|vì
要|sắp, muốn
出发|khởi hành
所以|nên
收拾|thu xếp
行李|hành lý
把|đưa đối tượng lên trước động từ
护照|hộ chiếu
放在|đặt ở
包里|trong túi
已经|đã
买好|mua xong
车票|vé xe
如果|nếu
下雨|trời mưa
就|thì, ngay
带|mang
一把伞|một chiếc ô
一到|vừa đến
车站|bến xe, nhà ga
给|cho
打电话|gọi điện
虽然|tuy
中文|tiếng Trung
不容易|không dễ
但是|nhưng
学|học
说得|nói ở mức
清楚|rõ ràng
有时候|đôi khi
听不懂|nghe không hiểu
不懂|không hiểu
问|hỏi
读完|đọc xong
一篇|một bài
短文|bài văn ngắn
开门|mở cửa
茶|trà
聊得|trò chuyện ở mức
开心|vui
时间|thời gian
不多|không nhiều
吃完|ăn xong
下周|tuần sau
有空|rảnh
再来|lại đến
有|có
是|là
的|của, trợ từ nối
了|rồi, đánh dấu thay đổi hoặc hoàn thành
一|một
本|lượng từ cho sách
八|tám
点|giờ
明|sáng
天|ngày, trời
都|đều
饭|cơm, bữa ăn
`.trim().split("\n").map(s=>s.split("|")));
const tuKhoa=Object.keys(TU_DIEN).sort((a,b)=>b.length-a.length);
function tachTu(s){
  const out=[];
  while(s){
    const word=tuKhoa.find(t=>s.startsWith(t)) || s[0];
    out.push(word);s=s.slice(word.length);
  }
  return out;
}
function veDoc(){
  dauMuc("Đọc hiểu","Chọn bài theo cấp độ. Chạm vào từ để xem nghĩa.");
  main.append(chonBai(BAI_DOC,baiDangDoc,i=>{baiDangDoc=i;hienDich=false;tuMo=-1;ve();}));
  const b=BAI_DOC[baiDangDoc], ds=docDong(b);
  main.append(el("h2",thoat(b.ten)),nut(hienDich?"Ẩn bản dịch":"Hiện bản dịch",()=>{hienDich=!hienDich;ve();}));
  let n=0;
  ds.forEach(d=>{
    const line=el("div","","example");
    const words=el("div","","word-line han");
    tachTu(d.han).forEach(w=>{
      const id=n++;
      if(!TU_DIEN[w]) {words.append(document.createTextNode(w));return;}
      const btn=nut(thoat(w),()=>{tuMo=tuMo===id?-1:id;ve();},"word");
      btn.setAttribute("aria-expanded",String(tuMo===id));words.append(btn);
      if(tuMo===id) words.append(el("span",thoat(TU_DIEN[w]),"word-tip"));
    });
    line.append(words,el("div",thoat(d.py),"pinyin"));
    if(hienDich) line.append(el("p",thoat(d.vi)));
    main.append(line);
  });
  main.append(el("h2","Câu hỏi đọc hiểu · 5 câu"));
  const form=el("form","","quiz");
  const key="r"+baiDangDoc;
  const ans=hoc.doc[key]||{};
  CAU_HOI_DOC[baiDangDoc].split("\n").forEach((line,i)=>{
    const [question,correct,...wrong]=line.split("|");
    const box=el("fieldset","<legend>"+(i+1)+". "+thoat(question)+"</legend>");
    const opts=[correct,...wrong];const shift=(i+1)%opts.length;
    const order=opts.slice(shift).concat(opts.slice(0,shift));
    order.forEach(v=>{
      const l=el("label",'<input type="radio" name="r'+i+'" '+(ans.answers?.[i]===v?"checked":"")+'> <span>'+thoat(v)+'</span>',"option");
      l.querySelector("input").onchange=()=>{pending[i]=v;};box.append(l);
    });
    if(ans.answers) box.append(el("p",(ans.answers[i]===correct?"✓ Đúng. ":"Chưa đúng. ")+"Đáp án: "+thoat(correct)+". Trong bài: "+thoat(ds[i].han)+" — "+thoat(ds[i].vi),"feedback"));
    form.append(box);
  });
  let pending={...(ans.answers||{})};
  form.onsubmit=e=>{e.preventDefault();if(ds.some((_,i)=>!pending[i]))return alert("Hãy trả lời đủ 5 câu.");
    hoc.doc[key]={answers:pending,score:CAU_HOI_DOC[baiDangDoc].split("\n").filter((line,i)=>pending[i]===line.split("|")[1]).length};
    ghiLichSu("Đọc",baiDangDoc,b.ten,hoc.doc[key].score,"",5);ghiHoc();ve();};
  if(ans.answers) main.append(el("p","Điểm lần gần nhất "+ans.score+"/5","feedback good"));
  const submit=el("button","Chấm đọc hiểu","primary");submit.type="submit";form.append(submit);main.append(form);
}
function veNghe(){
  dauMuc("Nghe và chép chính tả","Dùng giọng tiếng Trung có sẵn trên trình duyệt. Nghe từng câu rồi nhập chữ Hán.");
  main.append(chonBai(BAI_DOC,baiDangNghe,i=>{
    dungGiong();baiDangNghe=i;dongNghe=0;daGuiChep=false;ve();
  }));
  const b=BAI_DOC[baiDangNghe], ds=docDong(b), d=ds[dongNghe];
  const key=baiDangNghe+"-"+dongNghe;
  main.append(el("h2",thoat(b.ten)),el("p","Câu "+(dongNghe+1)+"/"+ds.length+" · HSK "+b.cap,"muted"));
  const controls=el("div","","chips");
  controls.append(nut("▶ Nghe",()=>docGiong(d.han),"primary"),
    nut("◷ Nghe chậm",()=>docGiong(d.han,0.65)),nut("■ Dừng",dungGiong));
  main.append(controls);
  if(!("speechSynthesis" in window)) main.append(el("p","Trình duyệt không hỗ trợ giọng đọc. Hãy mở bằng trình duyệt có Speech Synthesis.","feedback"));
  const form=el("form","","quiz");
  const input=el("textarea","");input.rows=3;input.placeholder="Nhập câu bạn nghe được…";input.setAttribute("aria-label","Câu chép chính tả");
  if(hoc.nghe[key]) input.value=hoc.nghe[key].answer||"";
  form.append(input);
  const submit=el("button","Chấm chính tả","primary");submit.type="submit";form.append(submit);
  form.onsubmit=e=>{
    e.preventDefault();if(!input.value.trim())return;
    const got=chuan(input.value), want=chuan(d.han);
    // Khoảng cách chỉnh sửa để phản hồi số chữ cần sửa.
    let row=Array.from({length:want.length+1},(_,i)=>i);
    for(let i=0;i<got.length;i++){
      const next=[i+1];
      for(let j=0;j<want.length;j++) next.push(Math.min(next[j]+1,row[j+1]+1,row[j]+(got[i]===want[j]?0:1)));
      row=next;
    }
    const errors=row[want.length];
    hoc.nghe[key]={answer:input.value,errors,score:Math.max(0,Math.round(100*(1-errors/Math.max(want.length,got.length))))};
    ghiLichSu("Nghe",key,b.ten+" · Câu "+(dongNghe+1),hoc.nghe[key].score,"",100);
    ghiHoc();daGuiChep=true;ve();
  };
  main.append(form);
  const result=hoc.nghe[key];
  if(result && daGuiChep) main.append(el("div","<strong>"+result.score+"/100 · "+(result.errors===0?"Chính xác":"Cần sửa "+result.errors+" chữ")+"</strong><br><span class='han'>"+thoat(d.han)+"</span><br>"+thoat(d.py)+"<br>"+thoat(d.vi),"feedback good"));
  const row=el("div","","row");
  function di(n){dungGiong();dongNghe=(dongNghe+n+ds.length)%ds.length;daGuiChep=false;ve();}
  row.append(nut("← Trước",()=>di(-1)),nut("Nghe lại",()=>docGiong(d.han)),nut("Sau →",()=>di(1)));
  main.append(row);
}
function veOnTap(){
  dauMuc("Ôn tập","Các bài được đánh dấu chưa hiểu và tiến độ học của bạn.");
  const flagged=NGU_PHAP.map((b,i)=>({b,i})).filter(({i})=>hoc.kho["g"+i]);
  if(!flagged.length) main.append(el("p","Chưa có bài nào được đánh dấu. Bạn có thể đánh dấu trong mục Ngữ pháp.","feedback"));
  flagged.forEach(({b,i})=>main.append(nut("Ôn bài "+(i+1)+" · "+thoat(b.ten),()=>{baiDangHoc=i;batDauBai();moTrang("Ngữ pháp");})));
  main.append(el("h2","Tiến độ ngữ pháp"));
  NGU_PHAP.forEach((b,i)=>{
    const score=hoc.ketQua[i], test=hoc.kiemTra?.[i];
    if(score===undefined && test===undefined && !hoc.xem[i])return;
    main.append(el("p",thoat(b.ten)+" · "+(hoc.daHoc?.[i]?"Đã học · ":"")+(score===undefined?"Đã mở bài":"Thực hành "+score+"/8")+(test!==undefined?" · Kiểm tra "+test+"/5":""),"feedback"));
    if(moDuoc(i)) main.append(nut("Xem lại bài "+(i+1),()=>{baiDangHoc=i;batDauBai();moTrang("Ngữ pháp");}));
  });
  const reads=Object.keys(hoc.doc);
  main.append(el("p","Bài đọc đã kiểm tra: "+reads.length+"/"+BAI_DOC.length),
    el("p","Câu nghe đã chép: "+Object.keys(hoc.nghe).length+"/"+(BAI_DOC.length*5)));
}
if(Number.isInteger(hoc.cuoi) && hoc.cuoi>=0 && hoc.cuoi<NGU_PHAP.length && moDuoc(hoc.cuoi)){
  baiDangHoc=hoc.cuoi;
}
