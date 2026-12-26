// Đối chiếu tên chính xác và mã nguồn, không nạp hay sửa hồ sơ người chơi.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { NGUOI, NOI_KHAC, banCungLop } = require('../game/luat/nguoi.js');
const { LANG } = require('../game/luat/lang.js');
const { BOSS, QUAI } = require('../game/luat/quai.js');
const { lang } = require('../godot/du-lieu/lang.json');
const san = require('../tai-nguyen/nhan-vat/san-50/ho-so.json');
const root = path.resolve(__dirname, '..');
const folder = path.join(root, 'tai-nguyen/nhan-vat');
const read = file => fs.readFileSync(file, 'utf8');
const index = path.join(folder, 'README.md');
const source = read(index);
const scene = read(path.join(root, 'godot/canh/buoi_hoc.gd'));
const names = read(path.join(root, 'godot/canh/san_luyen.gd'));
const option = process.argv.slice(2);
assert.ok(!option.length || (option.length === 1 && option[0] === '--ghi'),
  'Chỉ dùng --ghi để cập nhật cột tra mã sau khi kiểm dữ liệu.');

function dictionary(key) {
  const line = scene.split(/\r?\n/).find(s => s.startsWith('const ' + key + ' := '));
  assert.ok(line, 'Thiếu ' + key + ' trong buoi_hoc.gd');
  return JSON.parse(line.slice(line.indexOf('{')));
}
const roles = new Map();
function add(name, detail) {
  if (!roles.has(name)) roles.set(name, []);
  roles.get(name).push(detail);
}
for (const [id, row] of Object.entries(NGUOI)) {
  const place = LANG[row.o]?.ten ?? NOI_KHAC[row.o];
  assert.ok(place, 'Thiếu nơi của ' + id);
  add(row.ten, '`' + id + '` · ' + place);
}
for (const [kind, table] of [['Trùm', BOSS], ['Quái', QUAI]]) {
  for (const [id, row] of Object.entries(table)) {
    add(row.ten, kind + ' `' + id + '` · ' + row.chang);
  }
}
for (const [kind, table] of [['Bạn', dictionary('BAN')], ['Khách', dictionary('KHACH')]]) {
  for (const [id, [, name]] of Object.entries(table)) {
    add(name, kind + ' `' + id + '` · Buổi học');
  }
}

const godotNames = new Map([...names.matchAll(/^\s*(\d+)\s*:\s*"([^"]+)",?\s*$/gm)]
  .map(([, id, name]) => [Number(id), name]));
const byName = new Map();
const rows = /^\| (\d+) \| \[([^\]]+)\]\(([^)]+)\) \| \[PNG\]\(([^)]+)\) \|.*$/gm;
const result = source.replace(rows, (line, num, name, profile, png) => {
  const id = Number(num);
  assert.equal(id, byName.size + 1, 'Số mẫu sai hoặc trùng ở ' + num);
  assert.ok(!byName.has(name), 'Tên trùng, cần đối chiếu thủ công ' + name);
  byName.set(name, id);
  const heading = read(path.join(folder, profile)).split(/\r?\n/, 1)[0];
  assert.ok(heading.split(' · ').map(s => s.replace(/^# /, '')).includes(name),
    num + ' mở nhầm hồ sơ ' + heading);
  if (id <= 50) {
    assert.equal(godotNames.get(id), name, 'Tên trong Godot ở ' + num);
    const entry = san.find(m => m.id === id);
    assert.equal(entry?.ten, name, 'Tên sân HTML ở ' + num);
    assert.equal(path.dirname(path.join(root, entry.nguon)), path.dirname(path.join(folder, profile)),
      'Sai nguồn sân HTML ở ' + num);
  }
  const details = roles.get(name) ?? [];
  const cell = details.length ? details.join('<br>') : '—';
  return '| ' + num + ' | [' + name + '](' + profile + ') | [PNG](' + png + ') | ' + cell + ' |';
});
assert.equal(byName.size, 117, 'Kiểm lại số mẫu đã duyệt');
assert.equal(godotNames.size, 50);
assert.equal(san.length, 50);
const characters = Object.values(NGUOI);
assert.equal(new Set(characters.map(row => row.ten)).size, characters.length, 'Trùng tên trong NGUOI');
for (const row of characters) {
  assert.ok(byName.has(row.ten), 'Thiếu mẫu trong sổ cho ' + row.ten);
  const id = byName.get(row.ten);
  if (id > 50) continue;
  const place = LANG[row.o]?.ten ?? NOI_KHAC[row.o];
  const shown = san.find(m => m.id === id).lang;
  assert.ok(shown === place || 'Làng ' + shown === place, row.ten + ' · ' + shown + ' khác ' + place);
}
for (const [id, village] of Object.entries(LANG)) {
  assert.equal(lang[id]?.thay, village.thay[0], 'Tên thầy của ' + id);
  const row = [village.ten, village.thay[0], ...banCungLop(id).map(m => m.ten)].join(' | ');
  assert.ok(source.split(/\r?\n/).includes('| ' + row + ' |'), 'Rà lại bảng tên lớp ' + id);
}
if (option.length) {
  if (result !== source) fs.writeFileSync(index, result);
} else if (source !== result) {
  const before = source.split('\n');
  const after = result.split('\n');
  const i = before.findIndex((v, k) => v !== after[k]);
  throw new Error('Tra mã lệch ở dòng ' + (i + 1) + '. Cần kiểm lại ' + after[i]);
}
const hit = table => Object.values(table).filter(row => byName.has(row.ten)).length;
console.log(byName.size + ' mẫu · ' + hit(NGUOI) + ' người · ' + hit(BOSS) + ' trùm · ' +
  hit(QUAI) + ' quái · ' + godotNames.size + ' tên sân · ' + Object.keys(LANG).length + ' làng');
