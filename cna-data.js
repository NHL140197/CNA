// Mỗi dòng gồm chữ Hán, pinyin và nghĩa tiếng Việt.
const NGU_PHAP = [
{cap:1, ten:"Đại từ và câu với 是", ct:"Chủ ngữ + 是 + danh từ", gt:"Dùng 是 để nói một người hoặc vật là ai, là gì. 我 là tôi, 你 là bạn, 他/她 là anh ấy/cô ấy. Không dùng 是 trước tính từ trong câu miêu tả thông thường.", loi:"Tránh nói 我是很好. Với tính từ, học mẫu 我很好 ở bài sau.", tu:"是", ex:`我是学生。|Wǒ shì xuésheng.|Tôi là học sinh.
你是老师吗？|Nǐ shì lǎoshī ma?|Bạn là giáo viên à?
他是医生。|Tā shì yīshēng.|Anh ấy là bác sĩ.
她是我的朋友。|Tā shì wǒ de péngyou.|Cô ấy là bạn tôi.
这是我的书。|Zhè shì wǒ de shū.|Đây là sách của tôi.`},
{cap:1, ten:"Danh từ, 的 và lượng từ", ct:"Người sở hữu + 的 + danh từ / Số + lượng từ + danh từ", gt:"的 nối người sở hữu với đồ vật. Sau số thường có lượng từ như 个, 本 (sách), 杯 (cốc). Với người thân gần gũi có thể bỏ 的.", loi:"Không nói 一书. Hãy dùng 一本书.", tu:"的", ex:`这是我的手机。|Zhè shì wǒ de shǒujī.|Đây là điện thoại của tôi.
他的书在桌子上。|Tā de shū zài zhuōzi shàng.|Sách của anh ấy ở trên bàn.
我有一本书。|Wǒ yǒu yì běn shū.|Tôi có một quyển sách.
请给我一杯水。|Qǐng gěi wǒ yì bēi shuǐ.|Làm ơn cho tôi một cốc nước.
我买了三个苹果。|Wǒ mǎi le sān ge píngguǒ.|Tôi đã mua ba quả táo.`},
{cap:1, ten:"Câu động từ và phủ định", ct:"Chủ ngữ + 不 + động từ / Chủ ngữ + 没 + động từ", gt:"不 thường phủ định thói quen, ý muốn hoặc việc không làm. 没 thường nói việc đã không xảy ra. 没有 cũng dùng để nói không có.", loi:"Khi phủ định việc đã xảy ra, thường bỏ 了: 我没吃, không nói 我没吃了.", tu:"不", ex:`我不喝咖啡。|Wǒ bù hē kāfēi.|Tôi không uống cà phê.
他不吃辣。|Tā bù chī là.|Anh ấy không ăn cay.
我昨天没去学校。|Wǒ zuótiān méi qù xuéxiào.|Hôm qua tôi không đến trường.
她没有车。|Tā méiyǒu chē.|Cô ấy không có xe.
我们今天不买书。|Wǒmen jīntiān bù mǎi shū.|Hôm nay chúng tôi không mua sách.`},
{cap:1, ten:"Câu hỏi 吗, 呢 và từ hỏi", ct:"Câu kể + 吗？ / Chủ ngữ + động từ + từ hỏi？", gt:"Thêm 吗 cuối câu kể để hỏi có hay không. 谁 hỏi người, 什么 hỏi vật, 哪儿 hỏi nơi chốn. Từ hỏi đứng ở vị trí thông tin cần hỏi. 呢 có thể hỏi tiếp về người khác.", loi:"Không thêm 吗 vào câu đã có 什么 để hỏi thông tin thông thường.", tu:"吗", ex:`你是学生吗？|Nǐ shì xuésheng ma?|Bạn là học sinh à?
你喜欢什么？|Nǐ xǐhuan shénme?|Bạn thích gì?
他是谁？|Tā shì shéi?|Anh ấy là ai?
你去哪儿？|Nǐ qù nǎr?|Bạn đi đâu?
我很好，你呢？|Wǒ hěn hǎo, nǐ ne?|Tôi khỏe, còn bạn?`},
{cap:1, ten:"Tính từ với 很", ct:"Chủ ngữ + 很 + tính từ", gt:"Trong câu miêu tả trung tính, 很 thường nối chủ ngữ với tính từ. 很 không phải lúc nào cũng nhấn mạnh rất. 太…了 diễn tả mức độ cao hoặc quá mức tùy ngữ cảnh.", loi:"Tránh thêm 是 trước tính từ trong mẫu cơ bản: 天气很好.", tu:"很", ex:`今天天气很好。|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết đẹp.
这本书很有意思。|Zhè běn shū hěn yǒu yìsi.|Quyển sách này rất thú vị.
她很忙。|Tā hěn máng.|Cô ấy bận.
这个菜很好吃。|Zhège cài hěn hǎochī.|Món này ngon.
水太热了。|Shuǐ tài rè le.|Nước nóng quá.`},
{cap:1, ten:"Thời gian và nơi chốn", ct:"Chủ ngữ + thời gian + 在 + địa điểm + động từ", gt:"Thời gian thường đứng trước động từ, có thể đứng trước chủ ngữ. 在 + nơi chốn cho biết hành động diễn ra ở đâu. 去 và 来 thường đi trực tiếp với nơi đến.", loi:"Tránh đặt thời gian sau động từ theo thói quen tiếng Việt trong mẫu cơ bản.", tu:"在", ex:`我今天在家学习。|Wǒ jīntiān zài jiā xuéxí.|Hôm nay tôi học ở nhà.
他下午去学校。|Tā xiàwǔ qù xuéxiào.|Buổi chiều anh ấy đến trường.
我们明天在咖啡店见。|Wǒmen míngtiān zài kāfēidiàn jiàn.|Ngày mai chúng ta gặp ở quán cà phê.
妈妈在厨房做饭。|Māma zài chúfáng zuò fàn.|Mẹ nấu cơm trong bếp.
我八点上班。|Wǒ bā diǎn shàngbān.|Tôi đi làm lúc 8 giờ.`},
{cap:2, ten:"了 và việc đã hoàn thành", ct:"Động từ + 了 + tân ngữ", gt:"了 sau động từ thường cho biết hành động được nhìn như đã hoàn thành. 了 cuối câu có thể báo tình huống mới. 了 không đơn thuần là dấu hiệu thì quá khứ.", loi:"Không thêm 了 vào mọi câu có 昨天. Phân biệt việc hoàn thành với thói quen.", tu:"了", ex:`我买了两本书。|Wǒ mǎi le liǎng běn shū.|Tôi đã mua hai quyển sách.
他吃了早饭。|Tā chī le zǎofàn.|Anh ấy đã ăn sáng.
我们到了。|Wǒmen dào le.|Chúng tôi đến rồi.
下雨了。|Xiàyǔ le.|Trời bắt đầu mưa rồi.
我昨天看了一部电影。|Wǒ zuótiān kàn le yí bù diànyǐng.|Hôm qua tôi đã xem một bộ phim.`},
{cap:2, ten:"过 và trải nghiệm", ct:"Động từ + 过 / 没 + động từ + 过", gt:"过 sau động từ nói về trải nghiệm từng có. 没…过 nói chưa từng trải qua. So với 了, 过 nhấn vào việc đã từng làm, không kể một sự kiện cụ thể.", loi:"Khi hỏi trải nghiệm, dùng 去过吗 thay vì chỉ dùng 去了吗.", tu:"过", ex:`我去过北京。|Wǒ qù guo Běijīng.|Tôi từng đến Bắc Kinh.
你吃过北京烤鸭吗？|Nǐ chī guo Běijīng kǎoyā ma?|Bạn từng ăn vịt quay Bắc Kinh chưa?
他没坐过飞机。|Tā méi zuò guo fēijī.|Anh ấy chưa từng đi máy bay.
我们见过面。|Wǒmen jiàn guo miàn.|Chúng tôi từng gặp nhau.
她学过中文。|Tā xué guo Zhōngwén.|Cô ấy từng học tiếng Trung.`},
{cap:2, ten:"着 và trạng thái đang duy trì", ct:"Động từ + 着", gt:"着 thường cho biết trạng thái đang duy trì, như cửa đang mở hoặc đang cầm một vật. 在/正在 nhấn vào hành động đang diễn ra.", loi:"Không dùng 着 thay cho mọi chữ đang trong tiếng Việt.", tu:"着", ex:`门开着。|Mén kāi zhe.|Cửa đang mở.
她穿着一件白衬衫。|Tā chuān zhe yí jiàn bái chènshān.|Cô ấy đang mặc một chiếc sơ mi trắng.
他手里拿着一本书。|Tā shǒu li ná zhe yì běn shū.|Anh ấy đang cầm một quyển sách.
墙上挂着一张照片。|Qiáng shàng guà zhe yì zhāng zhàopiàn.|Trên tường treo một tấm ảnh.
她笑着说话。|Tā xiào zhe shuōhuà.|Cô ấy vừa cười vừa nói.`},
{cap:2, ten:"在 và 正在 khi hành động diễn ra", ct:"Chủ ngữ + 正在 / 在 + động từ (+ 呢)", gt:"在 hoặc 正在 trước động từ cho biết hành động đang diễn ra. Có thể thêm 呢 cuối câu. 在 đứng trước địa điểm lại có nghĩa ở.", loi:"Phân biệt 在家 (ở nhà) với 在学习 (đang học).", tu:"正在", ex:`我正在吃饭。|Wǒ zhèngzài chī fàn.|Tôi đang ăn cơm.
他正在看书。|Tā zhèngzài kàn shū.|Anh ấy đang đọc sách.
妈妈在做饭呢。|Māma zài zuò fàn ne.|Mẹ đang nấu cơm.
你在等谁？|Nǐ zài děng shéi?|Bạn đang đợi ai?
孩子们正在睡觉。|Háizimen zhèngzài shuìjiào.|Các em đang ngủ.`},
{cap:2, ten:"So sánh với 比", ct:"A + 比 + B + tính từ", gt:"比 đặt đối tượng được so sánh sau nó. Thêm 更 để nhấn mạnh hơn, hoặc dùng số lượng sau tính từ để nói chênh lệch. Với bằng nhau dùng 一样.", loi:"Trong mẫu 比 cơ bản không thêm 很 trước tính từ.", tu:"比", ex:`他比我高。|Tā bǐ wǒ gāo.|Anh ấy cao hơn tôi.
今天比昨天热。|Jīntiān bǐ zuótiān rè.|Hôm nay nóng hơn hôm qua.
这本书比那本便宜。|Zhè běn shū bǐ nà běn piányi.|Quyển này rẻ hơn quyển kia.
姐姐比我大三岁。|Jiějie bǐ wǒ dà sān suì.|Chị lớn hơn tôi ba tuổi.
我和他一样高。|Wǒ hé tā yíyàng gāo.|Tôi và anh ấy cao bằng nhau.`},
{cap:2, ten:"Động từ năng nguyện 会、能、想", ct:"Chủ ngữ + 会 / 能 / 想 / 要 + động từ", gt:"会 thường nói kỹ năng đã học hoặc dự đoán; 能 nói khả năng trong điều kiện cụ thể. 想 diễn tả mong muốn, 要 có thể thể hiện ý định hoặc nhu cầu.", loi:"Khi nói biết nói tiếng Trung do đã học, dùng 会说.", tu:"会", ex:`我会说中文。|Wǒ huì shuō Zhōngwén.|Tôi biết nói tiếng Trung.
今天我不能去。|Jīntiān wǒ bù néng qù.|Hôm nay tôi không thể đi.
我想喝茶。|Wǒ xiǎng hē chá.|Tôi muốn uống trà.
他要买一张票。|Tā yào mǎi yì zhāng piào.|Anh ấy muốn mua một vé.
你能帮我吗？|Nǐ néng bāng wǒ ma?|Bạn có thể giúp tôi không?`},
{cap:3, ten:"Bổ ngữ mức độ với 得", ct:"Động từ + 得 + phần miêu tả", gt:"得 nối động từ với phần miêu tả cách thức hoặc mức độ. Khi có tân ngữ, có thể lặp động từ: 他说中文说得很好.", loi:"Phân biệt 的 nối danh từ, 得 đứng trước phần miêu tả sau động từ.", tu:"得", ex:`他说得很快。|Tā shuō de hěn kuài.|Anh ấy nói rất nhanh.
她写得很好。|Tā xiě de hěn hǎo.|Cô ấy viết rất đẹp.
你跑得真快。|Nǐ pǎo de zhēn kuài.|Bạn chạy nhanh thật.
我睡得不好。|Wǒ shuì de bù hǎo.|Tôi ngủ không ngon.
他唱歌唱得很好。|Tā chàng gē chàng de hěn hǎo.|Anh ấy hát rất hay.`},
{cap:3, ten:"Bổ ngữ kết quả và phương hướng", ct:"Động từ + kết quả / Động từ + 来 hoặc 去", gt:"Kết quả như 完, 到, 懂 cho biết hành động đạt kết quả gì. 来 hướng về người nói, 去 hướng ra xa. 不 đặt giữa động từ và kết quả thường nói không thể đạt kết quả.", loi:"Không đặt 了 giữa động từ và bổ ngữ: 看完了, không nói 看了完.", tu:"完", ex:`我看完这本书了。|Wǒ kàn wán zhè běn shū le.|Tôi đọc xong quyển này rồi.
我听懂了。|Wǒ tīng dǒng le.|Tôi nghe hiểu rồi.
他找到了钥匙。|Tā zhǎo dào le yàoshi.|Anh ấy tìm thấy chìa khóa rồi.
请进来。|Qǐng jìn lai.|Mời vào đây.
她把书拿来了。|Tā bǎ shū ná lái le.|Cô ấy mang sách đến đây rồi.`},
{cap:3, ten:"Câu 把 và xử lý đồ vật", ct:"Chủ ngữ + 把 + đối tượng xác định + động từ + kết quả / nơi chốn", gt:"把 đưa đối tượng đã xác định lên trước động từ để nói rõ nó được xử lý ra sao. Sau động từ thường có kết quả, nơi chốn hoặc thành phần khác.", loi:"Tránh kết thúc câu 把 chỉ bằng một động từ đơn như 我把书看.", tu:"把", ex:`我把门关上了。|Wǒ bǎ mén guān shàng le.|Tôi đã đóng cửa lại.
请把书放在桌子上。|Qǐng bǎ shū fàng zài zhuōzi shàng.|Hãy đặt sách lên bàn.
他把作业做完了。|Tā bǎ zuòyè zuò wán le.|Anh ấy làm xong bài tập rồi.
妈妈把饭做好了。|Māma bǎ fàn zuò hǎo le.|Mẹ nấu cơm xong rồi.
我把名字写在纸上。|Wǒ bǎ míngzi xiě zài zhǐ shàng.|Tôi viết tên lên giấy.`},
{cap:3, ten:"Câu 因为…所以 và 虽然…但是", ct:"因为 + nguyên nhân，所以 + kết quả / 虽然 + điều kiện thực tế，但是 + ý trái chiều", gt:"因为 và 所以 nối nguyên nhân với kết quả. 虽然 và 但是 nối hai ý tương phản. Trong hội thoại có thể lược một từ nối khi quan hệ đã rõ.", loi:"Sau 因为 nên nêu nguyên nhân, sau 所以 nêu kết quả.", tu:"因为", ex:`因为下雨，所以我没去。|Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.|Vì trời mưa nên tôi không đi.
因为太忙，所以他没来。|Yīnwèi tài máng, suǒyǐ tā méi lái.|Vì quá bận nên anh ấy không đến.
虽然很累，但是我很高兴。|Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.|Tuy mệt nhưng tôi rất vui.
虽然下雨，但是我们还是去了。|Suīrán xiàyǔ, dànshì wǒ háishi qù le.|Tuy mưa nhưng chúng tôi vẫn đi.
因为我喜欢中文，所以每天都学。|Yīnwèi wǒ xǐhuan Zhōngwén, suǒyǐ měi tiān dōu xué.|Vì thích tiếng Trung nên ngày nào tôi cũng học.`},
{cap:3, ten:"Nếu…thì và vừa…đã", ct:"如果…就… / 一…就…", gt:"如果…就… nêu điều kiện và kết quả. 一…就… thường nói việc này xảy ra thì việc kia diễn ra ngay hoặc theo thói quen.", loi:"Không đảo quan hệ điều kiện và kết quả khi dùng 如果 và 就.", tu:"就", ex:`如果明天下雨，我们就不去了。|Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù le.|Nếu mai mưa thì chúng ta không đi nữa.
如果你有空，就来我家吧。|Rúguǒ nǐ yǒu kòng, jiù lái wǒ jiā ba.|Nếu rảnh thì đến nhà tôi nhé.
我一到家就给你打电话。|Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.|Tôi vừa về đến nhà là gọi cho bạn.
他一吃完饭就去上班。|Tā yì chī wán fàn jiù qù shàngbān.|Anh ấy ăn xong là đi làm ngay.
如果不懂，你就问我。|Rúguǒ bù dǒng, nǐ jiù wèn wǒ.|Nếu không hiểu thì cứ hỏi tôi.`},
{cap:3, ten:"Hai hành động đồng thời với 一边", ct:"Chủ ngữ + 一边 + động từ 1 + 一边 + động từ 2", gt:"一边…一边… cho biết cùng một người thực hiện hai hành động đồng thời. Có thể hiểu là vừa… vừa… trong tiếng Việt.", loi:"Đặt 一边 trước mỗi hành động. Nếu hai việc nối tiếp nhau, dùng 先…再… thay vì 一边…一边…", tu:"一边", ex:`我一边吃饭一边看电视。|Wǒ yìbiān chī fàn yìbiān kàn diànshì.|Tôi vừa ăn cơm vừa xem tivi.
她一边走一边打电话。|Tā yìbiān zǒu yìbiān dǎ diànhuà.|Cô ấy vừa đi vừa gọi điện.
他一边听音乐一边写作业。|Tā yìbiān tīng yīnyuè yìbiān xiě zuòyè.|Anh ấy vừa nghe nhạc vừa làm bài tập.
妈妈一边做饭一边唱歌。|Māma yìbiān zuò fàn yìbiān chàng gē.|Mẹ vừa nấu cơm vừa hát.
我们一边喝茶一边聊天。|Wǒmen yìbiān hē chá yìbiān liáotiān.|Chúng tôi vừa uống trà vừa trò chuyện.`}
];
const docDong = bai => bai.ex.split("\n").map(d => {const [han,py,vi]=d.split("|");return {han,py,vi};});
const BAI_DOC = [
{cap:1,ten:"Buổi sáng của tôi",ex:`我叫小明。|Wǒ jiào Xiǎomíng.|Tôi tên là Tiểu Minh.
我每天六点起床。|Wǒ měi tiān liù diǎn qǐchuáng.|Mỗi ngày tôi thức dậy lúc 6 giờ.
我喝一杯水。|Wǒ hē yì bēi shuǐ.|Tôi uống một cốc nước.
妈妈在家做早饭。|Māma zài jiā zuò zǎofàn.|Mẹ làm bữa sáng ở nhà.
七点我去学校。|Qī diǎn wǒ qù xuéxiào.|7 giờ tôi đến trường.`},
{cap:1,ten:"Gia đình của Lan",ex:`我叫兰。|Wǒ jiào Lán.|Tôi tên là Lan.
我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Nhà tôi có bốn người.
爸爸是老师。|Bàba shì lǎoshī.|Bố là giáo viên.
妈妈是医生。|Māma shì yīshēng.|Mẹ là bác sĩ.
弟弟很喜欢看书。|Dìdi hěn xǐhuan kàn shū.|Em trai rất thích đọc sách.`},
{cap:1,ten:"Mua trái cây",ex:`今天我去商店。|Jīntiān wǒ qù shāngdiàn.|Hôm nay tôi đến cửa hàng.
我想买苹果。|Wǒ xiǎng mǎi píngguǒ.|Tôi muốn mua táo.
这个苹果多少钱？|Zhège píngguǒ duōshao qián?|Quả táo này bao nhiêu tiền?
我买三个苹果。|Wǒ mǎi sān ge píngguǒ.|Tôi mua ba quả táo.
我下午回家。|Wǒ xiàwǔ huí jiā.|Buổi chiều tôi về nhà.`},
{cap:2,ten:"Chuyến đi Bắc Kinh",ex:`我去年去过北京。|Wǒ qùnián qù guo Běijīng.|Năm ngoái tôi từng đến Bắc Kinh.
我坐飞机去的。|Wǒ zuò fēijī qù de.|Tôi đi bằng máy bay.
北京比我家冷。|Běijīng bǐ wǒ jiā lěng.|Bắc Kinh lạnh hơn quê nhà tôi.
我吃了北京烤鸭。|Wǒ chī le Běijīng kǎoyā.|Tôi đã ăn vịt quay Bắc Kinh.
我买了两本书。|Wǒ mǎi le liǎng běn shū.|Tôi đã mua hai quyển sách.`},
{cap:2,ten:"Ở thư viện",ex:`我正在图书馆看书。|Wǒ zhèngzài túshūguǎn kàn shū.|Tôi đang đọc sách ở thư viện.
门开着。|Mén kāi zhe.|Cửa đang mở.
桌子上放着一本词典。|Zhuōzi shàng fàng zhe yì běn cídiǎn.|Trên bàn có một quyển từ điển.
我的朋友在写作业。|Wǒ de péngyou zài xiě zuòyè.|Bạn tôi đang làm bài tập.
我们五点回家。|Wǒmen wǔ diǎn huí jiā.|Chúng tôi về nhà lúc 5 giờ.`},
{cap:2,ten:"Một ngày bận rộn",ex:`今天我很忙。|Jīntiān wǒ hěn máng.|Hôm nay tôi bận.
我八点就上班了。|Wǒ bā diǎn jiù shàngbān le.|Tôi đã đi làm từ 8 giờ.
中午我没吃米饭。|Zhōngwǔ wǒ méi chī mǐfàn.|Buổi trưa tôi không ăn cơm.
我吃了一碗面条。|Wǒ chī le yì wǎn miàntiáo.|Tôi đã ăn một bát mì.
晚上我想早点儿睡觉。|Wǎnshang wǒ xiǎng zǎodiǎnr shuìjiào.|Buổi tối tôi muốn ngủ sớm một chút.`},
{cap:3,ten:"Chuẩn bị đi du lịch",ex:`因为明天要出发，所以我今天收拾行李。|Yīnwèi míngtiān yào chūfā, suǒyǐ wǒ jīntiān shōushi xíngli.|Vì mai khởi hành nên hôm nay tôi thu xếp hành lý.
我把护照放在包里。|Wǒ bǎ hùzhào fàng zài bāo li.|Tôi để hộ chiếu trong túi.
我已经买好车票了。|Wǒ yǐjīng mǎi hǎo chēpiào le.|Tôi đã mua vé xe xong rồi.
如果下雨，就带一把伞。|Rúguǒ xiàyǔ, jiù dài yì bǎ sǎn.|Nếu trời mưa thì mang một chiếc ô.
我一到车站就给妈妈打电话。|Wǒ yí dào chēzhàn jiù gěi māma dǎ diànhuà.|Tôi vừa đến bến xe là gọi cho mẹ ngay.`},
{cap:3,ten:"Học tiếng Trung",ex:`虽然中文不容易，但是我很喜欢学。|Suīrán Zhōngwén bù róngyì, dànshì wǒ hěn xǐhuan xué.|Tuy tiếng Trung không dễ nhưng tôi rất thích học.
老师说得很清楚。|Lǎoshī shuō de hěn qīngchu.|Giáo viên nói rất rõ.
有时候我听不懂。|Yǒu shíhou wǒ tīng bu dǒng.|Đôi khi tôi nghe không hiểu.
如果不懂，我就问老师。|Rúguǒ bù dǒng, wǒ jiù wèn lǎoshī.|Nếu không hiểu, tôi hỏi giáo viên.
我每天都读完一篇短文。|Wǒ měi tiān dōu dú wán yì piān duǎnwén.|Mỗi ngày tôi đọc xong một bài văn ngắn.`},
{cap:3,ten:"Đến thăm bạn",ex:`我一到朋友家，他就开门了。|Wǒ yí dào péngyou jiā, tā jiù kāi mén le.|Tôi vừa đến nhà bạn thì anh ấy mở cửa ngay.
他把茶放在桌子上。|Tā bǎ chá fàng zài zhuōzi shàng.|Anh ấy đặt trà lên bàn.
我们聊得很开心。|Wǒmen liáo de hěn kāixīn.|Chúng tôi trò chuyện rất vui.
虽然时间不多，但是我们吃完了饭。|Suīrán shíjiān bù duō, dànshì wǒmen chī wán le fàn.|Tuy không có nhiều thời gian nhưng chúng tôi đã ăn xong.
如果下周有空，我就再来。|Rúguǒ xià zhōu yǒu kòng, wǒ jiù zài lái.|Nếu tuần sau rảnh thì tôi sẽ lại đến.`}
];
// Mỗi câu hỏi ứng với một dòng của bài đọc, gồm đáp án đúng và hai đáp án nhiễu.
const CAU_HOI_DOC = [
`Người kể tên gì?|Tiểu Minh|Tiểu Lan|Tiểu Hoa
Người kể dậy lúc mấy giờ?|6 giờ|7 giờ|8 giờ
Người kể uống gì?|Nước|Trà|Sữa
Ai làm bữa sáng?|Mẹ|Bố|Em trai
Người kể đi đâu lúc 7 giờ?|Trường học|Cửa hàng|Nơi làm việc`,
`Người kể tên gì?|Lan|Minh|Mai
Nhà Lan có mấy người?|Bốn người|Ba người|Năm người
Bố làm nghề gì?|Giáo viên|Bác sĩ|Lái xe
Mẹ làm nghề gì?|Bác sĩ|Giáo viên|Học sinh
Em trai thích làm gì?|Đọc sách|Nấu cơm|Chơi bóng`,
`Hôm nay người kể đi đâu?|Cửa hàng|Thư viện|Trường học
Người kể muốn mua gì?|Táo|Trà|Sách
Người kể hỏi điều gì?|Giá quả táo|Giờ đóng cửa|Đường về nhà
Người kể mua mấy quả táo?|Ba quả|Hai quả|Bốn quả
Khi nào người kể về nhà?|Buổi chiều|Buổi sáng|Buổi tối`,
`Người kể từng đi đâu?|Bắc Kinh|Thượng Hải|Quảng Châu
Người kể đi bằng gì?|Máy bay|Tàu hỏa|Xe buýt
So với quê nhà, Bắc Kinh thế nào?|Lạnh hơn|Nóng hơn|Ấm như nhau
Người kể đã ăn gì?|Vịt quay Bắc Kinh|Mì|Cơm
Người kể mua bao nhiêu sách?|Hai quyển|Ba quyển|Một quyển`,
`Người kể đang ở đâu?|Thư viện|Nhà hàng|Trường học
Trạng thái của cửa là gì?|Đang mở|Đang đóng|Bị khóa
Trên bàn có gì?|Một quyển từ điển|Một chiếc điện thoại|Một cốc nước
Bạn của người kể đang làm gì?|Làm bài tập|Đọc báo|Ngủ
Hai người về nhà lúc mấy giờ?|5 giờ|6 giờ|7 giờ`,
`Hôm nay người kể thế nào?|Bận|Rảnh|Ốm
Người kể đi làm lúc mấy giờ?|8 giờ|7 giờ|9 giờ
Buổi trưa người kể không ăn gì?|Cơm|Mì|Bánh mì
Người kể đã ăn gì?|Một bát mì|Một bát cơm|Một quả táo
Buổi tối người kể muốn làm gì?|Ngủ sớm|Đi mua sách|Đi làm`,
`Vì sao người kể thu xếp hành lý hôm nay?|Ngày mai khởi hành|Hôm nay đi học|Ngày mai ở nhà
Hộ chiếu được để ở đâu?|Trong túi|Trên bàn|Ở nhà
Người kể đã mua gì?|Vé xe|Vé máy bay|Sách
Nếu trời mưa thì mang gì?|Một chiếc ô|Một quyển sách|Một chiếc áo
Người kể gọi cho ai khi đến bến xe?|Mẹ|Bố|Bạn`,
`Người kể thấy việc học tiếng Trung thế nào?|Không dễ nhưng rất thích|Rất dễ và không thích|Không khó và không thích
Giáo viên nói thế nào?|Rất rõ|Rất nhỏ|Rất nhanh
Đôi khi người kể gặp khó khăn gì?|Nghe không hiểu|Không có sách|Không có lớp học
Khi không hiểu, người kể hỏi ai?|Giáo viên|Mẹ|Bạn
Mỗi ngày người kể đọc gì?|Một bài văn ngắn|Hai quyển sách|Một lá thư`,
`Khi người kể đến thì bạn làm gì?|Mở cửa|Đi ngủ|Gọi điện
Người bạn đặt gì lên bàn?|Trà|Nước|Sách
Hai người trò chuyện thế nào?|Rất vui|Rất buồn|Rất ít
Hai người đã làm xong việc gì?|Ăn cơm|Đọc sách|Uống cà phê
Khi nào người kể sẽ lại đến nếu rảnh?|Tuần sau|Ngày mai|Tháng sau`
];

const BAI_NEN_TANG = [
  {
    ten:"Tiếng Trung và Pinyin",
    moTa:"Trước khi học từ, làm quen với chữ Hán và cách Pinyin ghi âm để đọc từ mới.",
    ghiNho:[
      "Chữ Hán (汉字) là chữ viết; Pinyin dùng chữ cái Latin và dấu thanh để ghi cách đọc.",
      "Một âm tiết thường gồm thanh mẫu (âm đầu), vận mẫu (phần vần) và thanh điệu.",
      "Pinyin giúp đọc chữ mới nhưng không thay thế việc nhận diện chữ Hán."
    ],
    mau:[["你好","nǐ hǎo","xin chào"],["中文","Zhōngwén","tiếng Trung"]]
  },
  {
    ten:"Bốn thanh điệu và thanh nhẹ",
    moTa:"Thanh điệu làm thay đổi nghĩa. Hãy đọc chậm, nghe mẫu và tập phân biệt cao độ.",
    ghiNho:[
      "Thanh 1: cao và ngang (mā); thanh 2: đi lên (má).",
      "Thanh 3: hạ xuống rồi lên (mǎ); thanh 4: đi xuống dứt khoát (mà).",
      "Thanh nhẹ không có dấu, thường đọc ngắn và nhẹ. Ví dụ 吗 ma trong câu hỏi."
    ],
    mau:[["妈","mā","mẹ"],["麻","má","cây gai"],["马","mǎ","ngựa"],["骂","mà","mắng"],["吗","ma","trợ từ hỏi"]]
  },
  {
    ten:"Thanh mẫu, vận mẫu và ghép âm",
    moTa:"Ghép âm đầu với phần vần rồi đọc thanh điệu. Không đọc tên chữ cái tiếng Việt thay cho âm Pinyin.",
    ghiNho:[
      "Thanh mẫu thường gặp: b, p, m, f, d, t, n, l, g, k, h.",
      "Các nhóm âm cần nghe kỹ: zh/ch/sh/r; z/c/s; j/q/x.",
      "Vận mẫu cơ bản: a, o, e, i, u, ü; các vần ghép gồm ai, ei, ao, ou, an, en, ang, eng, ong.",
      "Sau j, q, x, âm ü thường viết thành u: xu, ju, qu."
    ],
    mau:[["爸","bà","bố"],["你","nǐ","bạn"],["好","hǎo","tốt; khỏe"]]
  },
  {
    ten:"Làm quen với chữ Hán và nét viết",
    moTa:"Chữ Hán được tạo từ các nét theo thứ tự nhất quán. Bắt đầu bằng việc quan sát cấu tạo và chép chậm.",
    ghiNho:[
      "Nét ngang thường viết trước nét sổ; nét phẩy thường viết trước nét mác.",
      "Viết từ trên xuống dưới, từ trái sang phải; phần ngoài thường viết trước phần trong.",
      "Giữ các nét trong một khung vuông cân đối. Hãy tra thứ tự nét khi học chữ mới."
    ],
    mau:[["一","yī","một"],["人","rén","người"],["口","kǒu","miệng"]]
  },
  {
    ten:"Câu chào và giới thiệu đầu tiên",
    moTa:"Dùng các câu ngắn quen thuộc để bắt đầu giao tiếp. Nghe, đọc theo rồi thay tên bằng tên của bạn.",
    ghiNho:[
      "你好！— Xin chào!",
      "我叫……。— Tôi tên là…",
      "我是越南人。— Tôi là người Việt Nam.",
      "谢谢！— Cảm ơn!  再见！— Tạm biệt!"
    ],
    mau:[["你好！","Nǐ hǎo!","Xin chào!"],["我叫小安。","Wǒ jiào Xiǎo Ān.","Tôi tên là Tiểu An."],["谢谢！","Xièxie!","Cảm ơn!"]]
  }
];
