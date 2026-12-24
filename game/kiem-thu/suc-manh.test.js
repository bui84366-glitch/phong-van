// Kiểm hệ thống sức mạnh và nhịp chơi. Chạy: node game/kiem-thu/suc-manh.test.js
const { test } = require('node:test'), a = require('node:assert');
const M = require('../luat/suc-manh.js');

test('Học viện và 21 chặng chính cộng lại khoảng 185 giờ, hơn 6 tháng nếu chơi 1 giờ mỗi ngày', () => {
  a.equal(M.CHANG.length, 22);
  const gio = M.CHANG.reduce((t, c) => t + c.gio, 0);
  a.ok(gio >= 180 && gio <= 200, 'đang là ' + gio);
});
test('Học viện dài khoảng 7 giờ, tức một tuần', () => {
  a.equal(M.CHANG[0].id, 'HV'); a.equal(M.CHANG[0].gio, 7);
});
test('sức mạnh cuối chặng luôn tăng, từ 20 nghìn tới 1 tỷ', () => {
  for (let i = 1; i < 22; i++) a.ok(M.CHANG[i].sm > M.CHANG[i - 1].sm * 1.4 && M.CHANG[i].sm < M.CHANG[i - 1].sm * 2.7, M.CHANG[i].id);
  a.equal(M.CHANG[0].sm, 20e3); a.equal(M.CHANG[21].sm, 1e9);
});
test('bốn hạn của đường phản làng rơi đúng cuối P05, P11, P13, P17', () => {
  const sm = id => M.CHANG.find(c => c.id === id).sm;
  a.deepEqual(['P05', 'P11', 'P13', 'P17'].map(sm), [170e3, 460e3, 1.3e6, 3.9e6]);
});
test('truyện chỉ là một phần, hơn ba phần tư sức mạnh đến từ quái, việc và boss như NRO', () => {
  for (const c of M.CHANG) { const d = M.diem(c.id), goc = M.CHANG[M.CHANG.indexOf(c) - 1]?.sm || 1000; a.ok(d.truyen * M.NHIP.buocTruyen <= .22 * (c.sm - goc), c.id); a.ok(d.quai * M.NHIP.quaiMoiGio * c.gio >= .45 * (c.sm - goc), c.id); }
});
test('giá cộng một chỉ số tăng đều theo số lần đã cộng', () => {
  a.equal(M.gia(0), 20); a.equal(M.gia(1), 30); a.equal(M.gia(10), 120);
  a.equal(M.giaNhieu(0, 3), 20 + 30 + 40); a.equal(M.giaNhieu(5, 2), 70 + 80);
});
test('tính nhanh được số lần cộng tối đa, không bao giờ quá tiền', () => {
  for (const [n, t] of [[0, 19], [0, 20], [0, 89], [0, 90], [7, 5e3], [300, 1e6], [0, 3e8]]) {
    const k = M.toiDa(n, t);
    a.ok(M.giaNhieu(n, k) <= t); a.ok(M.giaNhieu(n, k + 1) > t);
  }
});
test('chỉ số mở dần theo chặng để người mới không bị ngợp', () => {
  a.deepEqual(M.dangMo('HV'), ['hp', 'ck', 'sd']); a.deepEqual(M.dangMo('P01'), ['hp', 'ck', 'sd']);
  a.deepEqual(M.dangMo('P02'), ['hp', 'ck', 'sd', 'yc']);
  a.deepEqual(M.dangMo('P04'), ['hp', 'ck', 'sd', 'yc', 'nt']);
});
test('người chuẩn ở 1.000 sức mạnh có đúng chỉ số gốc, ở 1 tỷ thì gấp hàng trăm lần', () => {
  a.deepEqual(M.chuan(1000), { hp: 100, ck: 80, sd: 10, yc: 10, nt: 10 });
  const c = M.chuan(1e9); a.ok(c.hp > 5e4 && c.sd > 5e3 && c.nt > 3e3);
});
test('chỉ số tính từ số lần cộng', () => {
  a.deepEqual(M.chiSo({ hp: 3, ck: 2, sd: 1 }), { hp: 130, ck: 90, sd: 11, yc: 10, nt: 10 });
});
test('quái thường gục sau khoảng 4 đòn, trùm sau khoảng 200 đòn của người chuẩn', () => {
  for (const sm of [1000, 15e3, 1e6, 1e9]) {
    const c = M.chuan(sm), don = b => M.quai(sm, b).hp / c.sd;
    a.ok(Math.abs(don('thuong') - 4) < .6, 'thường ' + don('thuong')); a.ok(Math.abs(don('dau-dan') - 30) < 2); a.ok(Math.abs(don('thuoc-ha') - 60) < 3); a.ok(Math.abs(don('trum') - 200) < 5);
    a.ok(c.hp / M.quai(sm, 'thuong').sat > 12 && c.hp / M.quai(sm, 'trum').sat < 8);
  }
});
test('đủ tổ ba người thì trùm dai hơn nhưng mỗi người đánh ít đòn hơn', () => {
  const mot = M.quai(1e6, 'trum', 1).hp, ba = M.quai(1e6, 'trum', 3).hp;
  a.ok(ba > mot * 2 && ba < mot * 3);
});
test('yếu một nửa sức mạnh thì trận khó khoảng gấp đôi, không bị khóa cửa', () => {
  const sm = 1e6, q = M.quai(sm, 'trum'), kho = s => (q.hp / M.chuan(s).sd) * (q.sat / M.chuan(s).hp);
  const ti = kho(sm / 2) / kho(sm); a.ok(ti > 1.7 && ti < 2.4, 'tỉ lệ ' + ti);
});
test('đánh quái quá yếu gần như không được điểm', () => {
  a.equal(M.heSoDiem(1000, 1000), 1); a.equal(M.heSoDiem(3000, 1000), 1);
  a.ok(M.heSoDiem(30000, 1000) <= .1); a.ok(M.heSoDiem(1e9, 1000) >= .02);
});
test('chơi đúng nhịp thì tới cuối mỗi chặng đạt đúng mức sức mạnh gợi ý', () => {
  let sm = 1000;
  for (const c of M.CHANG) { const d = M.diem(c.id); sm += d.quai * M.NHIP.quaiMoiGio * c.gio + d.truyen * M.NHIP.buocTruyen + d.viec * M.NHIP.viecMoiGio * c.gio + d.trum; a.ok(Math.abs(sm / c.sm - 1) < .02, c.id + ' ' + sm); }
});
test('sang chặng mới, hạ một con quái luôn được nhiều điểm hơn chặng cũ', () => {
  for (let i = 1; i < 22; i++) a.ok(M.diem(M.CHANG[i].id).quai > M.diem(M.CHANG[i - 1].id).quai, M.CHANG[i].id);
});
test('tháng đầu, mỗi giờ chơi cộng được ít nhất 7 lần chỉ số', () => {
  let sm = 1000, gio = 0;
  for (const c of M.CHANG) for (let h = 0; h < c.gio && gio < 30; h++, gio++) {
    const them = (c.sm - (M.CHANG[M.CHANG.indexOf(c) - 1]?.sm || 1000)) / c.gio, lan = M.soLanCong(sm + them) - M.soLanCong(sm);
    a.ok(lan >= 7, `giờ ${gio + 1}: ${lan}`); sm += them;
  }
});
test('ăn no thì luyện đủ điểm trong một giờ, đói thì được ít hơn tới khi ăn mì', () => {
  a.equal(M.heSoNo(0), 1); a.equal(M.heSoNo(59), 1); a.equal(M.heSoNo(61), .6);
});
test('gục thì chỉ mất một ít tiềm năng chưa cộng, học viên không mất', () => {
  a.equal(M.matKhiGuc({ hang: 'hoc-vien', tn: 5000, sm: 3000 }), 0);
  const S = { hang: 'ha-nhan', tn: 5000, sm: 26e3 }; const m = M.matKhiGuc(S); a.ok(m > 0 && m <= S.tn * .05);
  a.equal(M.matKhiGuc({ hang: 'ha-nhan', tn: 0, sm: 26e3 }), 0);
});
test('ghi số lớn cho dễ đọc', () => {
  a.equal(M.so(950), '950'); a.equal(M.so(15000), '15.000'); a.equal(M.so(1.3e6), '1,3 triệu'); a.equal(M.so(62e6), '62 triệu'); a.equal(M.so(1e9), '1 tỷ');
});
