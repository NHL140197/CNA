// Chủ đề HSK 1 là lộ trình chính; HSK 2–3 được giữ làm bài tập mở rộng.
const CHU_DE_THUC_HANH = [
  {ten:"Giới thiệu bản thân",cap:1,goiY:["Bạn tên gì và đến từ đâu?","Bạn học hay làm việc ở đâu?","Bạn thích làm gì?"],
    tu:"名字|míngzi|tên;来自|láizì|đến từ;学生|xuésheng|học sinh;喜欢|xǐhuan|thích",
    mau:"大家好！我叫小安，我来自越南。我现在学习中文。我喜欢听音乐，也喜欢看书。很高兴认识大家。",
    pinyin:"Dàjiā hǎo! Wǒ jiào Xiǎo Ān, wǒ láizì Yuènán. Wǒ xiànzài xuéxí Zhōngwén. Wǒ xǐhuan tīng yīnyuè, yě xǐhuan kàn shū. Hěn gāoxìng rènshi dàjiā.",
    viet:"Viết lời giới thiệu bản thân cho một lớp học mới.",dan:["Mở đầu bằng lời chào và tên","Giới thiệu quê quán, việc học hoặc công việc","Kết bằng sở thích và lời chào"]},
  {ten:"Gia đình tôi",cap:1,goiY:["Gia đình bạn có mấy người?","Mỗi người làm nghề gì?","Bạn thường làm gì cùng gia đình?"],
    tu:"家人|jiārén|người nhà;口|kǒu|lượng từ chỉ người trong gia đình;爸爸|bàba|bố;妈妈|māma|mẹ",
    mau:"我家有四口人。爸爸是老师，妈妈是医生。我有一个弟弟。我们晚上一起吃饭，我很喜欢我的家。",
    pinyin:"Wǒ jiā yǒu sì kǒu rén. Bàba shì lǎoshī, māma shì yīshēng. Wǒ yǒu yí ge dìdi. Wǒmen wǎnshang yìqǐ chī fàn, wǒ hěn xǐhuan wǒ de jiā.",
    viet:"Viết một đoạn giới thiệu gia đình và một hoạt động chung.",dan:["Nêu số người","Giới thiệu từng người","Kể hoạt động cùng nhau"]},
  {ten:"Một ngày của tôi",cap:1,goiY:["Bạn thức dậy lúc mấy giờ?","Buổi sáng bạn làm gì?","Buổi tối bạn thường làm gì?"],
    tu:"每天|měi tiān|mỗi ngày;起床|qǐchuáng|thức dậy;上班|shàngbān|đi làm;睡觉|shuìjiào|đi ngủ",
    mau:"我每天六点起床。七点吃早饭，然后去上班。下午五点我回家。晚上我学习中文，十点睡觉。",
    pinyin:"Wǒ měi tiān liù diǎn qǐchuáng. Qī diǎn chī zǎofàn, ránhòu qù shàngbān. Xiàwǔ wǔ diǎn wǒ huí jiā. Wǎnshang wǒ xuéxí Zhōngwén, shí diǎn shuìjiào.",
    viet:"Viết lịch sinh hoạt từ sáng đến tối của bạn.",dan:["Giờ thức dậy và việc buổi sáng","Hoạt động buổi chiều","Việc buổi tối và giờ ngủ"]},
  {ten:"Mua sắm",cap:1,goiY:["Bạn muốn mua gì?","Bạn mua bao nhiêu và giá bao nhiêu?","Bạn thích món nào hơn?"],
    tu:"买|mǎi|mua;多少钱|duōshao qián|bao nhiêu tiền;苹果|píngguǒ|táo;便宜|piányi|rẻ",
    mau:"今天我去商店买水果。苹果很好吃，我买了三个。香蕉也很便宜，我买了两根。然后我回家了。",
    pinyin:"Jīntiān wǒ qù shāngdiàn mǎi shuǐguǒ. Píngguǒ hěn hǎochī, wǒ mǎi le sān ge. Xiāngjiāo yě hěn piányi, wǒ mǎi le liǎng gēn. Ránhòu wǒ huí jiā le.",
    viet:"Viết về một lần đi mua đồ ở cửa hàng.",dan:["Bạn đến đâu và muốn mua gì","Số lượng, giá hoặc lý do chọn","Kết quả chuyến mua sắm"]},
  {ten:"Sở thích",cap:2,goiY:["Bạn thích hoạt động nào nhất?","Bạn bắt đầu từ khi nào?","Bạn thường làm cùng ai?"],
    tu:"爱好|àihào|sở thích;运动|yùndòng|vận động;常常|chángcháng|thường;一起|yìqǐ|cùng nhau",
    mau:"我的爱好是打篮球。我从去年开始打篮球。每个星期六我都和朋友一起打。打完以后我们常常去喝水聊天。",
    pinyin:"Wǒ de àihào shì dǎ lánqiú. Wǒ cóng qùnián kāishǐ dǎ lánqiú. Měi ge xīngqīliù wǒ dōu hé péngyou yìqǐ dǎ. Dǎ wán yǐhòu wǒmen chángcháng qù hē shuǐ liáotiān.",
    viet:"Viết về một sở thích và lý do bạn thích nó.",dan:["Nêu sở thích","Khi nào, với ai","Lý do và lợi ích"]},
  {ten:"Một chuyến du lịch",cap:2,goiY:["Bạn đã từng đi đâu?","Bạn đi bằng phương tiện gì?","Bạn đã làm gì ở đó?"],
    tu:"旅行|lǚxíng|du lịch;飞机|fēijī|máy bay;照片|zhàopiàn|ảnh;参观|cānguān|tham quan",
    mau:"去年我去过北京。我坐飞机去的。在北京我参观了很多地方，也吃了烤鸭。这次旅行很有意思。",
    pinyin:"Qùnián wǒ qù guo Běijīng. Wǒ zuò fēijī qù de. Zài Běijīng wǒ cānguān le hěn duō dìfang, yě chī le kǎoyā. Zhè cì lǚxíng hěn yǒu yìsi.",
    viet:"Viết một chuyến đi bạn đã trải qua hoặc muốn thực hiện.",dan:["Địa điểm và thời gian","Phương tiện và hoạt động","Cảm nhận hoặc dự định"]},
  {ten:"Học tiếng Trung",cap:2,goiY:["Bạn học tiếng Trung mỗi ngày thế nào?","Điều gì khó nhất?","Bạn làm gì để tiến bộ?"],
    tu:"练习|liànxí|luyện tập;听懂|tīng dǒng|nghe hiểu;发音|fāyīn|phát âm;进步|jìnbù|tiến bộ",
    mau:"我每天学习中文。早上我听中文，还跟着说。我的发音不太好，所以我多练习。如果听不懂，我就问老师。",
    pinyin:"Wǒ měi tiān xuéxí Zhōngwén. Zǎoshang wǒ tīng Zhōngwén, hái gēnzhe shuō. Wǒ de fāyīn bú tài hǎo, suǒyǐ wǒ duō liànxí. Rúguǒ tīng bu dǒng, wǒ jiù wèn lǎoshī.",
    viet:"Viết kế hoạch học tiếng Trung trong một tuần.",dan:["Mục tiêu học","Hoạt động cụ thể mỗi ngày","Khó khăn và cách khắc phục"]},
  {ten:"Một ngày ở nơi làm việc",cap:2,goiY:["Bạn bắt đầu làm việc lúc nào?","Bạn đang làm việc gì?","Khi bận bạn sắp xếp ra sao?"],
    tu:"工作|gōngzuò|công việc;会议|huìyì|cuộc họp;同事|tóngshì|đồng nghiệp;完成|wánchéng|hoàn thành",
    mau:"我八点开始工作。上午我和同事开会。现在我正在写一封邮件。今天虽然很忙，但是我想先把工作做完。",
    pinyin:"Wǒ bā diǎn kāishǐ gōngzuò. Shàngwǔ wǒ hé tóngshì kāi huì. Xiànzài wǒ zhèngzài xiě yì fēng yóujiàn. Jīntiān suīrán hěn máng, dànshì wǒ xiǎng xiān bǎ gōngzuò zuò wán.",
    viet:"Viết về một ngày bận rộn ở nơi làm việc hoặc trường học.",dan:["Nêu công việc chính","Mô tả việc đang làm","Cách hoàn thành công việc"]},
  {ten:"So sánh hai nơi ở",cap:3,goiY:["Hai nơi bạn biết khác nhau thế nào?","Nơi nào thuận tiện hơn?","Bạn muốn sống ở đâu và vì sao?"],
    tu:"方便|fāngbiàn|thuận tiện;安静|ānjìng|yên tĩnh;比|bǐ|so với;选择|xuǎnzé|lựa chọn",
    mau:"我以前住在市中心，现在住在郊区。市中心比这里热闹，但是这里更安静。这里坐车不太方便。我喜欢安静，所以我想继续住在这里。",
    pinyin:"Wǒ yǐqián zhù zài shì zhōngxīn, xiànzài zhù zài jiāoqū. Shì zhōngxīn bǐ zhèli rènao, dànshì zhèli gèng ānjìng. Zhèli zuò chē bú tài fāngbiàn. Wǒ xǐhuan ānjìng, suǒyǐ wǒ xiǎng jìxù zhù zài zhèli.",
    viet:"Viết đoạn so sánh hai nơi bạn từng sống hoặc đến thăm.",dan:["Giới thiệu hai nơi","So sánh ít nhất hai điểm","Nêu lựa chọn và lý do"]},
  {ten:"Kế hoạch cuối tuần",cap:3,goiY:["Cuối tuần bạn định làm gì?","Nếu trời mưa thì sao?","Bạn sẽ rủ ai đi cùng?"],
    tu:"计划|jìhuà|kế hoạch;如果|rúguǒ|nếu;一起|yìqǐ|cùng nhau;或者|huòzhě|hoặc",
    mau:"我打算星期六和朋友去公园。如果天气好，我们就一边散步一边聊天。如果下雨，我们就去咖啡店看书。希望大家都能来。",
    pinyin:"Wǒ dǎsuàn xīngqīliù hé péngyou qù gōngyuán. Rúguǒ tiānqì hǎo, wǒmen jiù yìbiān sànbù yìbiān liáotiān. Rúguǒ xiàyǔ, wǒmen jiù qù kāfēidiàn kàn shū. Xīwàng dàjiā dōu néng lái.",
    viet:"Viết lời nhắn mời bạn đi chơi cuối tuần, có phương án nếu trời mưa.",dan:["Thời gian và nơi gặp","Hoạt động dự định","Phương án khi trời mưa và lời mời"]}
];
const KHOA_THUC_HANH="cna-noi-viet-lich-su-v1";
let thucHanh={nhap:{noi:{},viet:{}},lichSu:[]};
try {
  const old=JSON.parse(localStorage.getItem(KHOA_THUC_HANH)||"{}");
  thucHanh={...thucHanh,...old};
} catch (_) {}
function ghiThucHanh(){
  try {localStorage.setItem(KHOA_THUC_HANH,JSON.stringify(thucHanh));}
  catch (_) {luuDuoc=false;}
}
function ngayHoatDong(){return maNgay(new Date());}
function ghiLichSu(loai,id,ten,diem=null,bai="",thangDiem=10,cachCham=null){
  const ngay=ngayHoatDong(), key=ngay+"|"+loai+"|"+id;
  const event={key,ngay,loai,ten,diem,thangDiem,bai,gio:new Date().toISOString()};
  if(cachCham)event.cachCham=cachCham;
  const i=thucHanh.lichSu.findIndex(x=>x.key===key);
  if(i<0) thucHanh.lichSu.push(event); else thucHanh.lichSu[i]=event;
  ghiThucHanh();
}
let chuNoi=0,chuViet=0;
let dongHoId=null,conLai=120,hetLuc=0,nhanGiong=null;
function dungNhanGiong(){
  if(nhanGiong){const r=nhanGiong;nhanGiong=null;try{r.stop();}catch(_){}}
}
function dungHoatDongMoi(){
  if(dongHoId!==null){clearInterval(dongHoId);dongHoId=null;}
  conLai=120;hetLuc=0;dungNhanGiong();
}
function hienGio(){
  const node=document.getElementById("dong-ho-noi");
  if(node) node.textContent=String(Math.floor(conLai/60)).padStart(2,"0")+":"+String(conLai%60).padStart(2,"0");
}
function batDongHo(){
  if(dongHoId!==null || conLai<=0)return;
  hetLuc=Date.now()+conLai*1000;
  dongHoId=setInterval(()=>{
    conLai=Math.max(0,Math.ceil((hetLuc-Date.now())/1000));hienGio();
    if(!conLai){clearInterval(dongHoId);dongHoId=null;dungNhanGiong();}
  },200);
}
function tamDungDongHo(){
  if(dongHoId!==null){conLai=Math.max(0,Math.ceil((hetLuc-Date.now())/1000));clearInterval(dongHoId);dongHoId=null;hienGio();}
}
function nhapGiong(input,status,save){
  if(nhanGiong){dungNhanGiong();status.textContent="Đã dừng micro.";return;}
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition){status.textContent="Trình duyệt chưa hỗ trợ nhập giọng nói. Bạn vẫn có thể gõ vào ô.";return;}
  const r=new Recognition();nhanGiong=r;r.lang="zh-CN";r.continuous=true;r.interimResults=true;
  let base=input.value.trim(), committed="";
  r.onresult=e=>{
    let interim="";
    for(let i=e.resultIndex;i<e.results.length;i++){
      if(e.results[i].isFinal) committed+=e.results[i][0].transcript;
      else interim+=e.results[i][0].transcript;
    }
    input.value=base+committed;save();status.textContent=interim?"Đang nghe "+interim:"Đang nghe micro.";
  };
  r.onerror=e=>{status.textContent="Không thể nhận giọng nói ("+e.error+"). Kiểm tra quyền micro hoặc nhập bằng bàn phím.";};
  r.onend=()=>{if(nhanGiong===r)nhanGiong=null;if(status.textContent.startsWith("Đang nghe"))status.textContent="Đã dừng micro.";};
  try{r.start();status.textContent="Đang nghe micro.";}catch(_){nhanGiong=null;status.textContent="Không mở được micro.";}
}
function chamDiemThucHanh(bai,chuDe,noi){
  const text=String(bai||"");
  const soChuHan=(text.match(/[\u3400-\u4DBF\u4E00-\u9FFF]/g)||[]).length;
  const mucTieu=(noi?[15,22,30]:[25,40,55])[Math.min(Math.max(chuDe.cap||1,1),3)-1];
  const diemDoDai=soChuHan>=mucTieu*2?3:soChuHan>=mucTieu?2:soChuHan>=Math.ceil(mucTieu/2)?1:0;
  const tuGoiY=chuDe.tu.split(";").map(item=>item.split("|")[0]).filter(Boolean);
  const tuDaDung=tuGoiY.filter(word=>text.includes(word));
  const diemTuVung=Math.min(3,tuDaDung.length);
  const soDauCau=(text.match(/[。！？；.!?]/g)||[]).length;
  const diemDauCau=soDauCau?1:0;
  const tuNoi=["也","和","但是","因为","所以","然后","如果","或者","比","先","再","是","有","在","吗","呢"];
  const cauTrucDaDung=tuNoi.filter(word=>text.includes(word));
  const diemCauTruc=cauTrucDaDung.length?1:0;
  const diemChuHan=soChuHan?2:0;
  const tong=diemChuHan+diemDoDai+diemTuVung+diemDauCau+diemCauTruc;
  return {tong,soChuHan,mucTieu,tuDaDung,soDauCau,cauTrucDaDung,
    diemChuHan,diemDoDai,diemTuVung,diemDauCau,diemCauTruc};
}
function hienDiemThucHanh(panel,result,noi){
  const details=[
    ["Có chữ Hán",result.diemChuHan,2,result.soChuHan+" ký tự chữ Hán"],
    ["Độ dài",result.diemDoDai,3,"Mục tiêu luyện tập: "+result.mucTieu+" ký tự"],
    ["Từ vựng gợi ý",result.diemTuVung,3,result.tuDaDung.length?result.tuDaDung.join("、"):"Chưa thấy từ gợi ý"],
    ["Dấu câu",result.diemDauCau,1,result.soDauCau?"Đã dùng dấu câu":"Nên ngắt câu bằng dấu câu"],
    ["Từ nối / cấu trúc cơ bản",result.diemCauTruc,1,result.cauTrucDaDung.length?result.cauTrucDaDung.join("、"):"Chưa thấy cấu trúc mẫu"]
  ];
  panel.replaceChildren();
  panel.append(el("strong","Điểm luyện tập: "+result.tong+"/10"));
  const list=el("ul","");
  details.forEach(([label,score,max,detail])=>list.append(el("li",label+": "+score+"/"+max+" · "+thoat(detail))));
  panel.append(list,el("p",noi
    ?"Điểm chỉ dựa trên văn bản đã nhập/nhận diện; ứng dụng không chấm phát âm, thanh điệu hay độ trôi chảy."
    :"Điểm chỉ dựa trên đặc điểm văn bản; ứng dụng chưa xác minh nghĩa, độ đúng ngữ pháp hoặc chất lượng diễn đạt."));
  panel.setAttribute("aria-label","Kết quả chấm điểm luyện tập");
}
function xuatBanSao(status){
  const progress=JSON.parse(JSON.stringify(luu));
  if(dongHocId!==null&&hocNgay===maNgay(new Date()))
    progress.thoiLuong[hocNgay]=(progress.thoiLuong[hocNgay]||0)+Math.floor((Date.now()-hocBatDau)/1000);
  const backup={format:"cna-local-backup",version:1,exportedAt:new Date().toISOString(),
    progress,learning:hoc,practice:thucHanh,hsk1Course:hsk1Progress};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),link=document.createElement("a");
  link.href=url;link.download="cna-backup-"+maNgay(new Date())+".json";
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  status.textContent="Đã tải bản sao lưu. Hãy cất file ở nơi an toàn.";
}
function laDoiTuong(value){return !!value&&typeof value==="object"&&!Array.isArray(value);}
function nhapBanSao(file,status){
  if(!file)return;
  const reader=new FileReader();
  reader.onerror=()=>{status.textContent="Không đọc được file sao lưu.";};
  reader.onload=()=>{
    let data;
    try{data=JSON.parse(String(reader.result));}
    catch(_){status.textContent="File không phải JSON hợp lệ.";return;}
    const valid=data?.format==="cna-local-backup"&&data.version===1&&
      laDoiTuong(data.progress)&&laDoiTuong(data.progress.ngay)&&laDoiTuong(data.progress.thuoc)&&
      laDoiTuong(data.learning)&&laDoiTuong(data.learning.ketQua)&&
      laDoiTuong(data.practice)&&laDoiTuong(data.practice.nhap)&&
      laDoiTuong(data.practice.nhap.noi)&&laDoiTuong(data.practice.nhap.viet)&&
      Array.isArray(data.practice.lichSu)&&
      (data.hsk1Course===undefined||
        laDoiTuong(data.hsk1Course)&&laDoiTuong(data.hsk1Course.completed));
    if(!valid){status.textContent="Cấu trúc hoặc phiên bản file sao lưu không được hỗ trợ.";return;}
    if(!confirm("Khôi phục sẽ thay thế tiến độ, bản nháp và lịch sử hiện tại trên trình duyệt này. Bạn đã sao lưu dữ liệu hiện tại chưa?"))return;
    const entries=[
      [KHOA,JSON.stringify({ngay:data.progress.ngay,thuoc:data.progress.thuoc,thoiLuong:data.progress.thoiLuong||{}})],
      [KHOA_HOC,JSON.stringify(data.learning)],
      [KHOA_THUC_HANH,JSON.stringify(data.practice)]
    ];
    if(data.hsk1Course!==undefined)entries.push([KHOA_HSK1,JSON.stringify(data.hsk1Course)]);
    const previous=entries.map(([key])=>[key,localStorage.getItem(key)]);
    try{
      entries.forEach(([key,value])=>localStorage.setItem(key,value));
      location.reload();
    }catch(error){
      previous.forEach(([key,value])=>{
        try{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);}catch(_){}
      });
      status.textContent="Không khôi phục được dữ liệu: "+error.message;
    }
  };
  reader.readAsText(file);
}
function veThucHanh(loai){
  const noi=loai==="noi", idx=noi?chuNoi:chuViet, b=CHU_DE_THUC_HANH[idx];
  dauMuc(noi?"Luyện nói":"Luyện viết","Ưu tiên chủ đề HSK 1; các chủ đề HSK 2–3 được giữ làm phần mở rộng.");
  const list=el("div","","chips");
  CHU_DE_THUC_HANH.forEach((t,i)=>list.append(nut((i+1)+". "+thoat(t.ten),()=>{
    dungHoatDongMoi();if(noi)chuNoi=i;else chuViet=i;ve();
  },idx===i?"primary":"")));
  main.append(list,el("h2",thoat(b.ten)),el("p","HSK "+b.cap,"muted"));
  if(noi){
    main.append(el("h3","Câu hỏi gợi ý"));
    const ul=el("ul","");b.goiY.forEach(q=>ul.append(el("li",thoat(q))));main.append(ul);
    main.append(el("h3","Từ vựng nên dùng"));
    const words=el("div","","chips");
    b.tu.split(";").forEach(w=>{const [h,p,v]=w.split("|");words.append(el("span",thoat(h)+" · "+thoat(p)+" · "+thoat(v),"word-tip"));});
    main.append(words,el("h3","Bài nói mẫu"),nut("🔊 Nghe bài nói mẫu",()=>docGiong(b.mau),"primary"),
      el("div",'<div class="han chinese">'+thoat(b.mau)+'</div><div class="pinyin">'+thoat(b.pinyin)+'</div>',"example"));
    const clock=el("div","","feedback good");
    const time=el("strong","02:00");time.id="dong-ho-noi";
    clock.append(el("p","Đồng hồ 2 phút"),time);
    const controls=el("div","","chips");
    controls.append(nut("Bắt đầu",batDongHo,"primary"),nut("Tạm dừng",tamDungDongHo),nut("Đặt lại",()=>{tamDungDongHo();conLai=120;hienGio();}));
    clock.append(controls);main.append(clock);hienGio();
  } else {
    main.append(el("h3","Đề viết"),el("p",thoat(b.viet),"feedback good"),el("h3","Dàn ý"));
    const ul=el("ol","");b.dan.forEach(d=>ul.append(el("li",thoat(d))));main.append(ul);
  }
  const drafts=thucHanh.nhap[loai];
  const input=el("textarea","");input.rows=8;input.placeholder=noi?"Gõ hoặc dùng micro để nhập bài nói tiếng Trung…":"Viết bài tiếng Trung của bạn…";
  input.setAttribute("aria-label",noi?"Bài nói của tôi":"Bài viết của tôi");input.value=drafts[idx]?.bai||"";
  const result=el("div","","feedback");result.setAttribute("role","status");
  const save=()=>{
    const current=drafts[idx]||{};
    const changed=current.bai!==input.value;
    drafts[idx]={...current,bai:input.value};
    if(changed&&current.cachCham==="rubric-v1"){
      delete drafts[idx].diem;delete drafts[idx].cachCham;
      result.textContent="Bài đã thay đổi. Hãy chấm lại để cập nhật điểm.";
    }
    ghiThucHanh();
  };
  input.oninput=save;
  main.append(el("h3",noi?"Bài nói của tôi":"Bài viết của tôi"),input);
  if(noi){
    const micStatus=el("p","Nhập giọng nói cần quyền micro và trình duyệt hỗ trợ.","muted");
    main.append(nut("Bật / tắt nhập giọng nói",()=>nhapGiong(input,micStatus,save)),micStatus);
  }
  main.append(el("p",noi
    ?"Chấm theo chữ Hán, độ dài, từ gợi ý, dấu câu và từ nối. Đây không phải điểm phát âm."
    :"Chấm theo chữ Hán, độ dài, từ gợi ý, dấu câu và từ nối. Đây là điểm luyện tập tham khảo."));
  if(drafts[idx]?.cachCham==="rubric-v1"&&Number.isFinite(drafts[idx]?.diem))
    hienDiemThucHanh(result,chamDiemThucHanh(input.value,b,noi),noi);
  main.append(result);
  const status=el("div","","feedback");status.setAttribute("role","status");
  const actions=el("div","","chips");
  actions.append(nut("Chấm điểm",()=>{
    if(!input.value.trim()){status.textContent="Hãy nhập bài trước khi chấm.";return;}
    const grade=chamDiemThucHanh(input.value,b,noi);
    drafts[idx]={...(drafts[idx]||{}),bai:input.value,diem:grade.tong,cachCham:"rubric-v1"};
    ghiThucHanh();hienDiemThucHanh(result,grade,noi);status.textContent="Đã chấm bài theo tiêu chí luyện tập.";
  },"primary"),nut("Lưu vào lịch sử",()=>{
    if(!input.value.trim()){status.textContent="Hãy nhập bài trước khi lưu.";return;}
    save();
    const graded=drafts[idx]?.cachCham==="rubric-v1"&&drafts[idx]?.bai===input.value;
    ghiLichSu(noi?"Nói":"Viết",idx+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,8),b.ten,
      graded?drafts[idx].diem:null,input.value,10,graded?"rubric-v1":null);
    status.textContent="Đã lưu bài vào lịch sử.";
  }));
  main.append(actions,status);
}
function veLichSu(){
  dauMuc("Lịch sử học","Dữ liệu lưu trên thiết bị này. Dùng sao lưu để chuyển trình duyệt hoặc khôi phục dữ liệu.");
  const status=el("p","Sao lưu không đồng bộ dữ liệu lên mạng.","muted");
  const file=el("input","");
  file.type="file";file.accept="application/json,.json";file.hidden=true;
  file.onchange=()=>nhapBanSao(file.files?.[0],status);
  const actions=el("div","","history-actions");
  actions.append(nut("Tải bản sao lưu",()=>xuatBanSao(status),"primary"),
    nut("Khôi phục từ file",()=>file.click()),nut("Xóa lịch sử và checklist",()=>{
      if(!confirm("Xóa toàn bộ lịch sử hoạt động và checklist ngày? Tiến độ từ vựng, ngữ pháp và bản nháp sẽ được giữ lại."))return;
      thucHanh.lichSu=[];luu.ngay={};ghiThucHanh();ghi();ve();
    }));
  main.append(actions,file,status);
  const cu=Object.entries(luu.ngay).filter(([ngay])=>!thucHanh.lichSu.some(e=>e.ngay===ngay && e.loai==="Trang chủ"))
    .map(([ngay,items])=>({ngay,gio:ngay+"T00:00:00",loai:"Trang chủ",ten:"Việc học hôm đó",diem:items.filter(Boolean).length,thangDiem:SO_VIEC,bai:""}));
  if(!thucHanh.lichSu.length && !cu.length){
    main.append(el("p","Chưa có hoạt động được ghi vào lịch sử. Hãy làm bài tập hoặc lưu bài nói, bài viết.","feedback"));
  }
  const groups={};
  [...thucHanh.lichSu,...cu].sort((a,b)=>b.gio.localeCompare(a.gio)).forEach(e=>{(groups[e.ngay]||=[]).push(e);});
  Object.entries(groups).forEach(([date,events])=>{
    main.append(el("h2",thoat(date)));
    events.forEach(e=>{
      const box=el("div","","example");
      const scoreText=e.diem===null?"Chưa tự chấm":e.cachCham==="rubric-v1"
        ?"Điểm luyện tập theo văn bản "+e.diem+"/"+e.thangDiem:"Điểm "+e.diem+"/"+e.thangDiem;
      box.append(el("strong",thoat(e.loai+" · "+e.ten)),el("p",scoreText,"muted"));
      if(e.bai)box.append(el("p",thoat(e.bai).replace(/\n/g,"<br>")));
      main.append(box);
    });
  });
}
