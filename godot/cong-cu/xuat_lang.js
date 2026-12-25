// Xuất làng và gia tộc cho màn tạo nhân vật. Chạy: node godot/cong-cu/xuat_lang.js
// Tên gia tộc hiện trong game là tên riêng của Phong Vân, mã giữ như bộ luật.
const fs = require('fs'), path = require('path');
const { LANG, VAI, TOC } = require('../../game/luat/lang.js');
const TEN = { hyuga: 'Minh Nguyệt', nara: 'Ảnh Sơn', akimichi: 'Đại Lực', inuzuka: 'Lang Nha', yamanaka: 'Tâm Hoa', aburame: 'Trùng Vân', kazekage: 'Sa Thuẫn', roi: 'Mộc Ngẫu', quat: 'Quạt Gió',
  hozuki: 'Thủy Thân', yuki: 'Băng Hoa', kaguya: 'Bạch Cốt', yotsuki: 'Lôi Quyền', chinoike: 'Xích Tuyền', kiem: 'Kiếm Mây', kamizuru: 'Kim Phong', no: 'Hỏa Thạch', tsuchikage: 'Trọng Nham' };
const lang = {}, toc = {};
for (const [k, v] of Object.entries(LANG)) lang[k] = { ten: v.ten, mau: v.mau, thay: v.thay[0] };
for (const [k, v] of Object.entries(TOC)) {
  if (!TEN[k]) throw Error('Thiếu tên cho ' + k);
  toc[k] = { ten: TEN[k], lang: v.lang, vai: VAI[v.vai], loi: v.loi, gia: v.gia };
}
fs.writeFileSync(path.join(__dirname, '../du-lieu/lang.json'), JSON.stringify({ lang, toc }, null, 1) + '\n');
