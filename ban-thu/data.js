'use strict';
const places = ['Làng Phong Vân','Rừng Trúc','Đấu Trường','Thác Nguyệt','Thành Huyết Nguyệt'];
const regions = ['Thầy Ren • Sân tập','Lợn rừng • Thổ phỉ','Kỳ thi Trung nhẫn','Sói lam • Thiên cẩu','Quỷ tướng • Vô Diện'];
const roster = {
 // name, height, HP, strike, speed, XP, gold
 dummy:['Mộc nhân',108,200,0,0,0,0],
 boar:['Lợn rừng',73,80,8,86,22,35],
 bandit:['Thổ phỉ',108,120,11,122,32,50],
 tengu:['Thiên cẩu',121,185,16,153,49,65],
 wolf:['Sói lam',95,157,15,148,41,60],
 oni:['Quỷ tướng',165,660,27,109,130,180],
 wraith:['Vô Diện',173,1090,36,133,200,250]
};
const techniques = [
 // icon, hotkey, title, chakra, cooldown, description
 ['sword','J','Liên hoàn trảm',0,.38,'Áp sát và chém liên tiếp. Đòn thứ ba gây sát thương gấp đôi. Mỗi nhát trúng hồi 4 chakra.'],
 ['star','K','Song phi tiêu',10,1.6,'Ném hai phi tiêu xuyên qua kẻ địch. Mỗi phi tiêu gây 90% sức đánh.'],
 ['fire','L','Hỏa cầu',24,3.8,'Phóng cầu lửa gây 270% sức đánh và phát nổ trên diện rộng.'],
 ['bolt','U','Lôi trận',32,6,'Gọi sét xuống mọi địch thủ trong phạm vi, gây 340% sức đánh và làm choáng.'],
 ['dash','I','Ảnh bộ',12,2.5,'Lướt xuyên qua đối thủ gây 180% sức đánh. Né mọi sát thương trong nửa giây.'],
 ['potion','H','Bình hồi phục',0,4,'Hồi 55% máu và 40% chakra. Có thể mua thêm trong cửa hàng.']
];
const gear = [
 {icon:'sword',title:'Kunai thép',info:'+6 sức đánh',price:720},
 {icon:'vest',title:'Áo giáp trúc',info:'+45 máu tối đa',price:600},
 {icon:'boots',title:'Giày lướt gió',info:'+25% tốc độ chạy',price:500},
 {icon:'headband',title:'Băng trán ngọc',info:'+35 chakra tối đa',price:18,gem:true}
];
const items=[...gear,{icon:'potion',title:'Bình hồi phục',info:'Hồi máu và chakra',price:90},{icon:'coin',title:'Túi 500 vàng',info:'Đổi ngọc lấy vàng',price:5,gem:true}];
const story = [
 // title, tracker, zone, kind, quantity, speaker, briefing, ending, experience, gold, gems
 ['Lời gọi của thầy','Gặp thầy Ren',0,'talk',1,8,
 'Hôm nay là ngày đầu tiên con được đeo băng trán của làng Phong Vân. Ta đã hứa với cha con sẽ trao nó cho con vào đúng ngày này.',
 'Chiếc chuông canh làng vừa nứt. Trước khi đi tuần với tổ của Rin, con hãy cho ta xem vài đòn trên mộc nhân.',0,0,0],
 ['Buổi tập đầu tiên','Đánh mộc nhân',0,'dummy',5,8,
 'Chạm vào mộc nhân bên phải hoặc giữ J để áp sát và tấn công. Thử phối hợp phi tiêu và hỏa cầu xem nào!',
 'Vững tay lắm! Rin vừa gửi tin. Lợn rừng đang tràn qua hàng rào phía đông. Con hãy tới Rừng Trúc giúp bạn ấy.',55,120,2],
 ['Chuyến tuần tra','Hạ lợn rừng',1,'boar',3,10,
 'Không con nào chịu quay về rừng cả. Có thứ gì đó đang đuổi theo chúng. Cậu giúp tớ chặn đàn lợn nhé!',
 'Kỳ lạ thật, tớ tìm thấy mảnh đồng khắc hình chuông trong bẫy thú. Khoan đã… có bóng người sau bụi trúc!',70,150,2],
 ['Mảnh chuông thất lạc','Hạ thổ phỉ',1,'bandit',3,10,
 'Bọn chúng định mang mảnh chuông đi. Đánh từ xa bằng phi tiêu rồi dùng Ảnh bộ lướt qua chúng khi thấy dấu cảnh báo.',
 'Mảnh đồng chỉ rung khi hai chúng ta chạm vào cùng lúc. Thầy Ren muốn tớ đồng hành cùng cậu từ đây. Hẹn gặp ở kỳ thi Trung nhẫn!',90,200,3],
 ['Kỳ thi Trung nhẫn','Thắng đấu thủ',2,'bandit',3,8,
 'Ba đấu thủ sẽ lần lượt thách đấu con. Họ đều giỏi cận chiến. Hãy nhảy qua đòn đánh hoặc dùng Ảnh bộ khi đối phương áp sát.',
 'Con đã giành được đai Trung nhẫn! Nhưng Rin vừa đuổi theo một kẻ đeo mặt nạ ra ngoài đấu trường. Cửa ải cuối đang mất người canh.',110,240,3],
 ['Đôi cánh đen','Hạ thiên cẩu',2,'tengu',2,8,
 'Một bầy thiên cẩu đang bổ nhào xuống khán đài. Dùng Lôi trận để đánh cả nhóm và choáng chúng trước khi chúng lao tới.',
 'Dưới chân con chim cuối cùng có thư của Rin. “Tớ nhận ra chiếc mặt nạ của anh trai. Tớ phải tới Thác Nguyệt.”',130,240,4],
 ['Dấu chân bên thác','Hạ sói lam',3,'wolf',4,8,
 'Nhiều năm trước, anh của Rin đã mất tích khi đi tìm linh thú giữ chuông. Con hãy mở đường qua bầy sói để tìm con bé.',
 'Những dấu chân đã dẫn con đến một đàn tế. Cả chuông lẫn mặt nạ đều có cùng một vết nứt. Có lẽ không phải anh của Rin điều khiển nó.',150,300,4],
 ['Giao ước linh thú','Nhặt mảnh ấn',3,'seal',3,10,
 'Anh tớ còn sống, nhưng chiếc mặt nạ đang hút cạn chakra của anh ấy. Chạy qua ba mảnh ấn phát sáng bên thác để đánh thức linh thú trong chú cáo nhỏ.',
 'Ấn đã khép lại! Hơi ấm của linh thú sẽ hồi máu cho chúng ta trong chiến đấu. Nhưng tiếng trống trận từ phía thành đang đến gần.',160,350,5],
 ['Đại chiến ngũ trấn','Hạ quỷ tướng',4,'oni',1,8,
 'Quân của năm trấn đã tập hợp trước cổng thành. Ta sẽ giữ cổng. Con hãy phá vòng vây của quỷ tướng. Tránh vệt đỏ trước khi hắn giáng đao!',
 'Cổng đã mở. Đằng sau lớp giáp trống rỗng chỉ còn những sợi tơ chakra kéo dài tới ngai vàng. Chính Vô Diện điều khiển cả đạo quân.',200,400,5],
 ['Phá ấn Huyết Nguyệt','Đánh bại Vô Diện',4,'wraith',1,10,
 'Đừng để mặt nạ nuốt mất anh ấy! Khi mặt đất đỏ lên, nhảy hoặc lướt ra xa. Tớ sẽ hỗ trợ cậu từ phía sau.',
 'Tớ nghe thấy tiếng anh gọi tên mình rồi! Tiếng chuông làng lại vang lên. Chúng ta về nhà thôi, Kaito.',300,600,8],
 ['Thế hệ kế tiếp','Trở về gặp thầy Ren',0,'talk',1,8,
 'Đã nhiều mùa hoa trôi qua từ ngày con mang chuông về. Lũ trẻ trong làng đang đợi người thầy đầu tiên của chúng.',
 'Từ nay, con sẽ dẫn một tổ nhẫn giả mới. Hãy cho các em xem cách vượt qua thử thách cuối cùng trong đấu trường.',120,200,3],
 ['Người truyền lửa','Vượt ải liên hoàn',2,'trial',5,10,
 'Các học viên đang nhìn kìa, thầy Kaito! Năm đối thủ, một lượt đấu. Nếu bị hạ, cậu sẽ phải bắt đầu lại lượt này.',
 'Khi tiếng chuông ngân lên lần nữa, người đứng trên sân tập đã là một thế hệ mới. Cảm ơn cậu đã giữ lời hứa với làng Phong Vân.',400,1000,15]
].map(([title,goal,zone,kind,total,speaker,intro,end,xp,gold,gems])=>({title,goal,zone,kind,total,speaker,intro,end,xp,gold,gems}));
const names={8:'Thầy Ren',9:'Chị Mây',10:'Rin',11:'Hồ ly'};
const trial=['boar','bandit','tengu','oni','wraith'];
const elite={oni:true,wraith:true};
techniques.push(
 ['wind','', 'Phong đao',16,2.2,'Phóng lưỡi gió xuyên mục tiêu, gây 210% sức đánh và hất lùi kẻ địch.'],
 ['water','','Thủy triều',25,6,'Dùng sóng nước gây 190% sức đánh và hồi 20% máu.'],
 ['earth','','Thổ giáp',20,7,'Dựng giáp đá trong 4 giây, giảm 75% sát thương và làm choáng kẻ địch ở gần.'],
 ['clone','','Phân thân',36,10,'Tạo một phân thân trong 6 giây. Phân thân đánh cùng bạn với 65% sức đánh.'],
 ['wood','','Thế thân',15,4,'Đổi chỗ với khúc gỗ, lướt ra sau lưng địch và miễn thương 1,5 giây.']
);
const elements=[
 [2,'Hỏa','#ff8c57'],[6,'Phong','#79f3ad'],[3,'Lôi','#89dfff'],[8,'Thổ','#e5b07d'],[7,'Thủy','#749fff']
];
const auras=['#557fb7','#5176bb','#ac3928','#137ca9','#733bb9','#883b4a','#169271','#3459b2','#99603d','#ab671e','#547857'];
const specials=[
 ['Tuyết trên cành trúc',1,'bandit',3,'snow','Giữ con đường thông suốt cho đoàn người vượt đèo. Tuyết dày làm bạn chậm bước.'],
 ['Mạch đá thức giấc',1,'seal',4,'stones','Thu bốn tinh thạch trước khi chúng hút cạn chakra. Nhảy lên để chạm những viên ở trên cao.'],
 ['Bến trăng non',3,'wolf',4,'rush','Bầy sói sắp tràn vào bến thuyền. Cứu dân làng trong 35 giây.'],
 ['Vượt lời tiên đoán',3,'tengu',3,'fate','Một quẻ xấu báo trước thất bại. Vượt trận đấu với nửa thanh máu ban đầu.'],
 ['Sải cánh song hành',2,'tengu',4,'team','Chiến đấu cùng Rin để đẩy lùi đàn thiên cẩu. Tốc độ yểm trợ của Rin tăng gấp đôi.'],
 ['Đốm lửa hòa ước',2,'bandit',5,'peace','Ngăn trận chiến giữa hai đội. Chỉ dùng thể thuật và phi tiêu để đánh bại năm kẻ giả danh.'],
 ['Hồi âm của đá',3,'seal',5,'echo','Tìm năm mảnh ký ức của người dựng làng trên các tầng gió trong 30 giây. Nhảy hai lần để lên cao.'],
 ['Đêm không chakra',4,'oni',1,'prison','Thoát khỏi kết giới phong tỏa chakra của quỷ tướng. Chỉ có thể dùng thể thuật và bình hồi phục.'],
 ['Làng trong gương',1,'bandit',4,'mirror','Tỉnh giấc trong ảo cảnh không có đồng đội. Hạ các ảo ảnh lao đến từ hai hướng.'],
 ['Lời hẹn dưới trăng',3,'wraith',1,'moon','Cùng Rin giải lời nguyền trước khi trăng lặn. Bạn có 50 giây.'],
 ['Kỳ sát hạch cuối',2,'trial',5,'next','Dẫn thế hệ sau qua năm trận đấu liên tiếp. Không được dùng bình hồi phục.']
].map(([title,zone,kind,total,rule,intro],id)=>({id,title,zone,kind,total,rule,intro,goal:kind==='seal'?'Tìm tinh thạch':kind==='trial'?'Vượt ải liên hoàn':'Hạ '+roster[kind][0].toLowerCase(),speaker:10,end:'Đã hoàn thành ngoại truyện. Tín vật của chuyến đi được ghi vào sổ nhiệm vụ.',xp:65+id*10,gold:120+id*20,gems:3}));
