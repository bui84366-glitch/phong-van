// Bảng trong tài liệu lấy thẳng từ luật, để tài liệu không nói khác mã. Ghi lại các bảng: node game/kiem-thu/bang.js
const fs = require('node:fs'), path = require('node:path');
const M = require('../luat/suc-manh.js'), Q = require('../luat/quai.js'), T = require('../luat/thuat.js'), D = require('../luat/di-chuyen.js');
const bang = (dau, dong) => ['| ' + dau.join(' | ') + ' |', '|' + '---|'.repeat(dau.length), ...dong.map(d => '| ' + d.join(' | ') + ' |')].join('\n');
const giay = x => String(x).replace('.', ',') + ' giây', dem = x => x.dem ? ' (đêm)' : '';

function chang() {
  return bang(['Chặng', 'Sức mạnh', 'Quái, con đầu đàn in đậm', 'Trùm', 'Thuật mở thêm'], M.CHANG.map(c => {
    const t = Object.values(T.THUAT).filter(x => x.mo === c.id), he = t.filter(x => x.nhom in T.HE), toc = t.filter(x => x.nhom === 'toc');
    return [`**${c.id}** ${c.ten}`, M.so(c.sm),
      Q.cuaChang(c.id).map(q => (q.bac === 'dau-dan' ? `**${q.ten}**` : q.ten) + dem(q)).join(', '),
      Object.values(Q.BOSS).filter(b => b.chang === c.id).map(b => b.ten + dem(b)).join(', '),
      [...t.filter(x => !he.includes(x) && !toc.includes(x)).map(x => x.ten), he.length && 'mỗi hệ một thuật', toc.length && 'mỗi gia tộc một thuật'].filter(Boolean).join(', ') || 'Không có'];
  }));
}
const kieu = () => bang(['Kiểu', 'Mấy loài', 'Cách đánh', 'Giơ tay báo trước'], Object.entries(Q.KIEU).map(([k, cach]) => ['`' + k + '`', Object.values(Q.QUAI).filter(q => q.kieu === k).length, cach, giay(D.DI[k].bao)]));

const BANG = { chang: { tep: 'HANH-TRINH.md', lam: chang }, kieu: { tep: 'he-thong/DANH-NHAU.md', lam: kieu } };
const moc = ten => [`<!-- BANG:${ten} -->\n`, `\n<!-- /BANG:${ten} -->`];
function lay(chu, ten) { const [d, c] = moc(ten), i = chu.indexOf(d), j = chu.indexOf(c); return i < 0 || j < 0 ? null : chu.slice(i + d.length, j); }
module.exports = { BANG, lay };

if (require.main === module) for (const [ten, { tep, lam }] of Object.entries(BANG)) {
  const p = path.join(__dirname, '..', tep), chu = fs.readFileSync(p, 'utf8').replace(/\r/g, ''), cu = lay(chu, ten), [d, c] = moc(ten);
  if (cu === null) throw Error(tep + ' thiếu chỗ đặt bảng ' + ten);
  fs.writeFileSync(p, chu.replace(d + cu + c, () => d + lam() + c)); console.log(cu === lam() ? 'giữ nguyên' : 'đã ghi', tep, ten);
}
