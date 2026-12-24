// Kiểm đường ninja: hạng, kỳ thi, trưởng làng, phản làng, Sharingan, hệ thứ hai, cứu người, biến hình.
const { test } = require('node:test'), a = require('node:assert');
const H = require('../luat/hang.js'), M = require('../luat/suc-manh.js'), N = require('../luat/nguoi.js');

test('năm hạng theo phim, lên hạng phải thi hoặc được bầu', () => {
  a.deepEqual(Object.values(H.HANG).map(h => h.ten), ['Học viên', 'Hạ nhẫn', 'Trung nhẫn', 'Thượng nhẫn', 'Trưởng làng']);
});
test('kỳ thi Trung nhẫn mở 12 giờ và 20 giờ mỗi ngày', () => {
  a.equal(H.gioThiKe(9), 12); a.equal(H.gioThiKe(12.5), 20); a.equal(H.gioThiKe(21), 36);
});
test('thiếu người thì thí sinh máy vào cho đủ 16, càng vào sâu càng mạnh hơn mình', () => {
  a.equal(H.soThiSinhMay(5), 11); a.equal(H.soThiSinhMay(16), 0); a.equal(H.soThiSinhMay(20), 12);
  const s = [1, 2, 3, 4].map(v => H.doiThuMay(1e5, v)); a.ok(s[0] >= 1.1e5); for (let i = 1; i < 4; i++) a.ok(s[i] > s[i - 1]); a.ok(s[3] >= 1.5e5);
});
test('chia năm hạng sức mạnh như đại hội NRO, hạng nào cũng có người chơi ở đó', () => {
  a.equal(H.HANG_DAU.length, 5); for (const c of M.CHANG) a.ok(H.hangDau(c.sm), c.id);
});
test('năm cửa Sharingan, trễ cửa nào thì mắt dừng ở đó mãi mãi', () => {
  const S = { sm: 150e3, hang: 'ha-nhan' };
  a.equal(H.quaCua(S, 'bo-lang').ok, true); a.equal(S.phan, true); S.sm = 400e3; a.equal(H.quaCua(S, 'an-nguyen').ok, true); a.equal(H.mat(S).cap, 1);
  S.sm = 1.4e6; const k = H.quaCua(S, 'trang-do'); a.equal(k.ok, false); a.equal(S.matDung, true); a.equal(H.mat(S).cap, 1);
  S.sm = 1.0e6; a.equal(H.quaCua(S, 'trang-do').ok, false, 'đã trễ thì không quay lại được');
});
test('qua đủ năm cửa đúng hạn thì có mắt Vạn Hoa', () => {
  const S = { sm: 100e3, hang: 'ha-nhan' };
  for (const [c, sm] of [['bo-lang', 160e3], ['an-nguyen', 450e3], ['trang-do', 1.2e6], ['nguoi-anh', 3.8e6], ['van-hoa', 5e6]]) { S.sm = sm; a.equal(H.quaCua(S, c).ok, true, c); }
  a.equal(H.mat(S).cap, 4); a.equal(H.mat(S).ten, 'Mắt Vạn Hoa');
});
test('không nhảy cóc cửa, học viên không phản làng được', () => {
  a.equal(H.quaCua({ sm: 200e3, hang: 'ha-nhan' }, 'an-nguyen').ok, false); a.equal(H.quaCua({ sm: 5e3, hang: 'hoc-vien' }, 'bo-lang').ok, false);
});
test('Sharingan mạnh vượt trội nhưng hút chakra liên tục và dùng quá thì mờ mắt', () => {
  const c = H.MAT.map(m => m.cong), h = H.MAT.map(m => m.hao); for (let i = 1; i < c.length; i++) { a.ok(c[i] > c[i - 1]); a.ok(h[i] > h[i - 1]); }
  a.ok(c[3] >= 60); a.equal(H.moMat(0), 1); a.ok(H.moMat(30) < 1); a.ok(H.moMat(500) >= .5);
});
test('ấn nguyền mười người chịu chỉ một người qua ngay lần đầu, bậc hai chỉ kẻ phản làng', () => {
  a.equal(H.BIEN_HINH['an-nguyen-2'].phan, true); a.ok(H.BIEN_HINH['an-nguyen-1'].gia.length > 10);
});
test('biến hình nào cũng có cái giá, có giới hạn thời gian và nguồn phim', () => {
  for (const [id, b] of Object.entries(H.BIEN_HINH)) { a.ok(b.cong > 0 && b.giay > 0 && b.gia.length > 10 && /[NS]\d/.test(b.phim), id); }
});
test('hệ thứ hai cũng năm bước, tổng công sức không nhẹ hơn năm cửa Sharingan', () => {
  a.equal(H.HE_HAI.length, 5); a.ok(H.congSuc(H.HE_HAI) >= H.congSuc(H.CUA));
});
test('mỗi người cứu được tốn công hơn cả năm cửa Sharingan cộng lại, có hạn và mở một tính năng riêng', () => {
  const ds = Object.entries(H.CUU); a.ok(ds.length >= 8); a.equal(new Set(ds.map(([, c]) => c.mo)).size, ds.length);
  for (const [id, c] of ds) { a.equal(c.buoc.length, 5, id); a.ok(H.congSuc(c.buoc) > H.congSuc(H.CUA), id); a.ok(M.CHANG.some(x => x.id === c.chang), id); }
});
test('bị hạ khi đang phản làng thì rơi một món đồ, thợ săn Ám Bộ được thưởng nhiều hơn', () => {
  a.equal(H.haKePhan({ do: ['ao', 'quan'], thuong: 1000 }, false, () => .6).roi, 'quan'); a.equal(H.haKePhan({ do: [], thuong: 1000 }, false, () => .6).roi, null);
  a.ok(H.haKePhan({ do: [], thuong: 1000 }, true, () => 0).tien > H.haKePhan({ do: [], thuong: 1000 }, false, () => 0).tien);
});
test('bầu trưởng làng: mỗi người một phiếu, phải là Thượng nhẫn, không làm quá hai mùa liền', () => {
  const ung = [{ ten: 'An', hang: 'thuong-nhan', mua: 0 }, { ten: 'Bình', hang: 'trung-nhan', mua: 0 }, { ten: 'Chi', hang: 'thuong-nhan', mua: 2 }, { ten: 'Dũng', hang: 'thuong-nhan', mua: 1 }];
  a.equal(H.bau(ung, { u: 'Bình', v: 'Chi', w: 'An', x: 'An', y: 'Dũng' }), 'An'); a.equal(H.bau([], {}), null);
});
test('trễ hạn vẫn bỏ làng được, chỉ là không còn đường lấy mắt', () => {
  const S = { sm: 500e3, hang: 'ha-nhan' }, k = H.boLang(S); a.equal(k.ok, true); a.equal(S.phan, true); a.equal(k.conMat, false); a.equal(H.mat(S), null);
  a.equal(H.boLang({ sm: 5e3, hang: 'hoc-vien' }).ok, false);
});
test('muốn về làng phải được trưởng làng tha, về rồi vẫn giữ mắt', () => {
  const S = { sm: 160e3, hang: 'ha-nhan' }; H.quaCua(S, 'bo-lang'); S.sm = 300e3; H.quaCua(S, 'an-nguyen');
  a.equal(H.veLang(S, false).ok, false); a.equal(S.phan, true); a.equal(H.veLang(S, true).ok, true); a.equal(S.phan, false); a.equal(H.mat(S).cap, 1);
  a.equal(H.quaCua(S, 'trang-do').ok, false, 'đã về làng thì không đi tiếp đường mắt');
});
test('tự luyện lúc tắt game dừng ở hạn gần nhất, để không lỡ cửa vì đi ngủ', () => {
  const S = { sm: 150e3, hang: 'ha-nhan' }; a.equal(H.hanKe(S), Infinity); H.quaCua(S, 'bo-lang'); a.equal(H.hanKe(S), 460e3); H.cuuBuoc(S, 'bang-nhi'); a.equal(H.hanKe(S), H.hanCuu('bang-nhi'));
});
test('hai dạng cùng lúc thì dạng mạnh tính đủ, dạng kia tính một phần ba', () => { a.equal(H.gop([60, 30]), 70); a.equal(H.gop([30, 60]), 70); a.equal(H.gop([]), 0); a.equal(H.gop([40]), 40); });
test('cứu người đi từng bước, đủ năm bước thì mở tính năng', () => {
  const S = { sm: 150e3, hang: 'ha-nhan' }; for (let i = 1; i <= 5; i++) { const k = H.cuuBuoc(S, 'bang-nhi'); a.equal(k.ok, true); a.equal(k.xong, i === 5); }
  a.equal(H.daCuu(S, 'bang-nhi'), true); a.equal(H.cuuBuoc(S, 'bang-nhi').ok, false);
});
test('quá hạn thì người đó ra đi như phim, không làm lại được', () => {
  const S = { sm: 150e3, hang: 'ha-nhan' }; H.cuuBuoc(S, 'bang-nhi'); S.sm = 1e6; a.equal(H.cuuBuoc(S, 'bang-nhi').ok, false); S.sm = 150e3; a.equal(H.cuuBuoc(S, 'bang-nhi').ok, false); a.equal(H.daCuu(S, 'bang-nhi'), false);
});
test('chuỗi cứu người mở sớm hơn hạn ít nhất hai chặng, người được cứu có tên trong bảng nhân vật', () => {
  const vt = id => M.CHANG.findIndex(c => c.id === id); for (const [id, c] of Object.entries(H.CUU)) { a.ok(vt(c.chang) - vt(c.tu) >= 1, id); a.ok(N.NGUOI[id], id); }
});
test('hệ thứ hai cũng đi từng bước, xong năm bước mới được chọn', () => {
  const S = { sm: 2e6, hang: 'trung-nhan', he: ['hoa'] }; a.equal(H.themHe(S, 'phong').ok, false); for (let i = 0; i < 5; i++) a.equal(H.heBuoc(S).ok, true);
  a.equal(H.themHe(S, 'hoa').ok, false, 'trùng hệ cũ'); a.equal(H.themHe(S, 'phong').ok, true); a.deepEqual(S.he, ['hoa', 'phong']); a.equal(H.themHe(S, 'tho').ok, false, 'hệ thứ ba phải cướp tim');
});
test('hệ thứ ba lấy bằng trái tim, gục một lần là mất', () => {
  const S = { sm: 2e6, hang: 'trung-nhan', he: ['hoa'] };
  a.equal(H.gheoTim(S, 'loi').ok, false); a.deepEqual(H.heDangCo(S), ['hoa']);
  for (let i = 0; i < 5; i++) H.heBuoc(S);
  a.equal(H.gheoTim(S, 'loi').ok, false);
  a.equal(H.themHe(S, 'phong').ok, true);
  a.equal(H.gheoTim(S, 'loi').ok, true);
  for (const he of ['loi', 'phong', 'hoa']) a.equal(H.gheoTim(S, he).ok, false);
  a.deepEqual(H.heDangCo(S), ['hoa', 'phong', 'loi']);
  H.gucMatTim(S); a.deepEqual(H.heDangCo(S), ['hoa', 'phong']);
});
test('trạng thái cũ đã ghép tim sớm không thể học trùng hệ', () => {
  const S = { he: ['hoa'], tim: ['loi'], heHai: 5 };
  a.equal(H.themHe(S, 'loi').ok, false); a.deepEqual(H.heDangCo(S), ['hoa', 'loi']);
});
test('đúng món bị rơi rời túi, không thể rơi lần nữa', () => {
  const p = { do: ['ao', 'quan', 'giay'], thuong: 100 };
  a.equal(H.haKePhan(p, false, () => .5).roi, 'quan'); a.deepEqual(p.do, ['ao', 'giay']);
  a.equal(H.haKePhan(p, false, () => .5).roi, 'giay');
  a.equal(H.haKePhan(p, false, () => .5).roi, 'ao');
  a.equal(H.haKePhan(p, false, () => .5).roi, null); a.deepEqual(p.do, []);
});
test('hạ một kẻ phản làng rồi thì tiền thưởng của hắn về không, để không rủ nhau hạ đi hạ lại', () => {
  const p = { do: ['ao'], thuong: 1000 }; a.ok(H.haKePhan(p, false, () => 0).tien > 0); a.equal(H.haKePhan(p, false, () => 0).tien, 0);
});
