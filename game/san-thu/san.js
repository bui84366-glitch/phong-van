// Sân tập dùng nhân vật mẫu. Chỉ kỷ lục từng bài được lưu, tách hẳn bản chơi cũ.
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const ctx = $('#canh').getContext('2d');
  const san = { rong:1366, cao:768, bac:[{a:0,b:1366,y:552,day:true}], vach:[], cay:[], nuoc:[] };
  const bai = [
    ['Sân học viện', 'Mộc nhân', 'Liên hoàn quyền', 'Giữ J hoặc nút kiếm để áp sát và đánh.'],
    ['Rừng trúc', 'Cáo rừng', 'Phản công', 'Khi cáo vồ, bấm K để né hoặc 1 để thế thân.'],
    ['Đêm trăng đỏ', 'Hắc Vân', 'Đối đầu Hắc Vân', 'Né đòn đỏ. Dùng Cầu Lửa khi ở xa.']
  ];
  const o = ['the-than','phan-than','bien-than','cau-lua','loc-la'];
  const icon = ['secret','clone','portrait','fire','dash'];
  const kyLuc = 'phong-van-san-thu-1';
  const giay = n => n.toFixed(1).replace('.', ',') + ' giây';
  const ketQua = bai.map((_,i) => {
    try {
      const t = Number(localStorage.getItem(kyLuc + i));
      return Number.isFinite(t) && t > 0 ? t : null;
    } catch { return null; }
  });
  const nut = o.map((id,i) => {
    const el = document.createElement('button');
    const ten = Thuat.THUAT[id].ten;
    el.dataset.nut = String(i+1);
    el.setAttribute('aria-label',ten);
    el.title = ten + ' (' + (i+1) + ')';
    el.innerHTML = '<img alt="" src="../../bo-tai-nguyen/hinh/icons/'+icon[i]+'.png"><span>'+ten+'</span><small>'+(i+1)+'</small><i hidden></i>';
    $('#thuat').append(el);
    return el;
  });

  // Phát các tệp hiệu ứng có sẵn khi có sự kiện thực sự trong trận.
  const am = new Map();
  let coTieng = false;
  function phat(ma) {
    if (!coTieng || !ma) return;
    if (!am.has(ma)) am.set(ma, new Audio('../../tai-nguyen/am-thanh/tieng/'+ma+'.wav'));
    const a = am.get(ma);
    a.volume = .52;
    a.currentTime = 0;
    a.play().catch(() => {});
  }
  function im() { for (const a of am.values()) a.pause(); }
  $('#tieng').onclick = () => {
    coTieng = !coTieng;
    $('#tieng').setAttribute('aria-pressed', String(coTieng));
    $('#tieng').textContent = coTieng ? 'Tắt âm thanh' : 'Bật âm thanh';
    if (coTieng) phat('chon'); else im();
  };
  $('#rong').hidden = !document.fullscreenEnabled;
  $('#rong').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { nhac('Không mở được toàn màn hình'); }
  };

  let w, q, so, mucTieu, batDau, xong, daTai = false, tinDen = 0, ketThuc = 0;
  let bam = {}, du = 0, truoc = 0;
  const giu = new Map();
  const dangChoi = () => daTai && $('#man').hidden && !xong;
  function nhaHet() {
    resetCan(); giu.clear(); bam = {}; du = 0;
    document.querySelectorAll('.giu').forEach(el => el.classList.remove('giu'));
  }
  async function vao(i) {
    $('#tuyChon').hidden = true;
    nhaHet();
    im();
    daTai = false;
    $('#man').hidden = $('#tin').hidden = true;
    $('#tai').hidden = false;
    $('#tai').textContent = 'Đang mở sân tập…';
    so = i; batDau = null; xong = false; ketThuc = 0;
    const thuat = Object.fromEntries(o.map(id => [id,1]));
    w = Tran.tao({ san, sm:20000, x:555, y:552, thuat, o, he:['hoa'], hat:5, com:3 });
    const ma = ['moc-nhan','cao-rung','hac-van'][i];
    q = i === 2 ? Tran.themBoss(w,ma,955,552,1) :
      Tran.them(w,{...Quai.QUAI[ma],ma,sm:20000,bac:i ? 'dau-dan':'tinh-anh',x:i ? 905:760,y:552});
    q.ten = bai[i][1];
    w.p.muc = q.id;
    mucTieu = i === 2 ? Math.ceil(q.max * .1) : q.max;
    $('#chon span').textContent = bai[i][0];
    $('#viec strong').textContent = 'Bài '+(i+1)+' · '+bai[i][2];
    nut.forEach((el,j)=>el.classList.toggle('chon',j===0));
    try {
      await VeSan.sanSang(w);
      VeSan.ve(ctx,w,[],0);
      capNhat();
      daTai = true;
      $('#tai').hidden = true;
    } catch (e) {
      console.error(e);
      $('#tai').textContent = 'Thiếu tài nguyên. Hãy mở từ thư mục gốc Phong Vân và tải lại.';
    }
  }

  function bang(tua, html, ds) {
    $('#tuyChon').hidden = true;
    nhaHet();
    im();
    $('#tua').textContent = tua;
    $('#noiDung').innerHTML = html;
    $('footer').replaceChildren();
    for (const [ten,lam] of ds) {
      const b = document.createElement('button');
      b.textContent = ten; b.onclick = lam; $('footer').append(b);
    }
    $('#man').hidden = false;
    $('footer button').focus({preventScroll:true});
  }
  function tiep() { $('#man').hidden = true; truoc = 0; }
  function chonSan() {
    bang('Chọn bài tập',bai.map(([noi,ten],i) =>
      '<button class="lua">'+(i+1)+' · '+ten+'<span>'+(ketQua[i] ? '★ '+giay(ketQua[i]) : noi)+'</span></button>'
    ).join('')+'<p>Chọn một bài để bắt đầu lại từ đầu.</p>',[[xong?'Xem kết quả':'Quay lại',xong?ketBang:tiep]]);
    document.querySelectorAll('.lua').forEach((el,i) => el.onclick = () => vao(i));
  }
  function tamDung() {
    bang('Tạm dừng','<p>'+bai[so][0]+' · '+bai[so][1]+'</p>',[
      ['Tiếp tục',tiep],['Tập lại',()=>vao(so)],['Đổi sân',chonSan]
    ]);
    $('#tuyChon').hidden = false;
  }
  function cachChoi() {
    const ds = [
      ['A / D · W','Di chuyển · Nhảy'],['J · K','Giữ để đánh liên tục · Lướt né'],
      ['1 · Thế Thân','Đổi chỗ ngay trước khi trúng đòn'],
      ['2 · Phân Thân','Tạo ảo ảnh để nhử đối thủ'],
      ['3 · Biến Thân','Ẩn mình, tăng lực đánh đầu tiên'],
      ['4 · 5','Phóng Cầu Lửa · Đá Gió Lốc Lá'],
      ['H · Giữ R','Ăn cơm hồi máu · Đứng yên nạp chakra']
    ];
    bang('Cách chơi',ds.map(([a,b])=>'<div class="dong"><b>'+a+'</b>'+b+'</div>').join('')+
      '<p>'+bai[so][3]+' Chạm đôi cần để né. Giữ thanh xanh dương để nạp. Chạm tên sân để đổi bài.</p>',[['Đã hiểu',tiep]]);
  }
  $('#giup').onclick = cachChoi;
  $('#chon').onclick = chonSan;
  $('#dung').onclick = tamDung;
  function ketBang() {
    const thang = w.p.hp > 0;
    const t = w.t - batDau;
    let loi = '';
    if (thang && (!ketQua[so] || t < ketQua[so])) {
      ketQua[so] = t;
      try { localStorage.setItem(kyLuc+so,String(t)); } catch { loi = '<p>Chỉ giữ kỷ lục trong phiên này.</p>'; }
    }
    const mota = !thang ? 'Chờ đối thủ ra dấu rồi lướt né hoặc dùng Thế Thân.' :
      so === 2 ? 'Đã rút 10% máu Hắc Vân. Đây là bài tập đối kháng.' : 'Bạn đã hạ '+q.ten+'.';
    const ds = [['Tập lại',()=>vao(so)],['Đổi sân',chonSan]];
    if (thang && so < 2) ds.unshift(['Bài tiếp theo',()=>vao(so+1)]);
    bang(thang ? 'Hoàn thành bài '+(so+1) : 'Bạn đã gục', '<p>'+mota+'</p><p>'+giay(t)+' · '+(q.max-q.hp)+' sát thương</p>'+
      (ketQua[so]?'<p>★ Nhanh nhất · '+giay(ketQua[so])+'</p>':'')+loi,ds);
    if (thang) phat('chuong');
  }

  // Lệnh bấm một lần được giữ tới bước mô phỏng kế tiếp, cả khi nhả rất nhanh.
  const phim = {a:'trai',arrowleft:'trai',d:'phai',arrowright:'phai',w:'nhay',arrowup:'nhay',
    ' ':'nhay',j:'danh',k:'ne',r:'nap',h:'com',1:'1',2:'2',3:'3',4:'4',5:'5'};
  function an(key, n) {
    if (!dangChoi()) return;
    if (batDau === null) batDau = w.t;
    if (n === 'com' && (w.p.hp === w.p.hpMax || !w.p.com)) nhac(!w.p.com ? 'Đã hết cơm nắm' : 'Máu đã đầy');
    giu.set(key,n);
    if (/^[1-5]$/.test(n)) {
      bam.o = Number(n)-1;
      nut.forEach((el,j)=>el.classList.toggle('chon',j===bam.o));
    }
    else bam[n] = true;
    $('[data-nut="'+n+'"]')?.classList.add('giu');
  }
  function nha(key) {
    const n = giu.get(key);
    giu.delete(key);
    if (n && ![...giu.values()].includes(n)) $('[data-nut="'+n+'"]')?.classList.remove('giu');
  }
  for (const b of document.querySelectorAll('[data-nut]')) {
    b.onpointerdown = e => {
      if (e.button !== 0) return;
      e.preventDefault(); b.setPointerCapture(e.pointerId); an(e.pointerId,b.dataset.nut);
    };
    b.onlostpointercapture = b.onpointercancel = b.onpointerup = e => nha(e.pointerId);
    b.onclick = e => { if (!e.detail && e.pointerType !== 'touch') { an('click',b.dataset.nut); nha('click'); } };
  }
  const can = $('#can');
  let ngon = null;
  function resetCan() {
    ngon = null; giu.delete('can'); can.firstChild.style.transform = '';
  }
  function keo(e) {
    if (ngon !== e.pointerId) return;
    const r = can.getBoundingClientRect();
    const d = matchMedia('(orientation:portrait)').matches ? e.clientY-r.top : e.clientX-r.left;
    const x = Math.max(-64, Math.min(64, d/r.width*160-80));
    can.firstChild.style.transform = 'translateX('+x+'rem)';
    if (Math.abs(x)<12) giu.delete('can');
    else an('can', x>0?'phai':'trai');
  }
  let lanCham = -Infinity;
  can.onpointerdown = e => {
    if (ngon !== null) return;
    ngon = e.pointerId; can.setPointerCapture(ngon); keo(e);
    if (e.timeStamp-lanCham < 300) {
      an('doi','ne'); nha('doi'); lanCham = -Infinity;
    } else lanCham = e.timeStamp;
  };
  can.onpointermove = keo;
  can.onlostpointercapture = e => { if (ngon === e.pointerId) resetCan(); };
  $('#canh').onpointerdown = e => {
    if (!dangChoi()) return;
    const r = e.target.getBoundingClientRect();
    const u = (e.clientX-r.left)/r.width, v = (e.clientY-r.top)/r.height;
    const doc = matchMedia('(orientation:portrait)').matches;
    const x = (doc?v:u)*1366, y = (doc?1-u:v)*768;
    if (Math.abs(x-q.x)<90 && y>q.y-170 && y<q.y+30) { an('cham','danh'); nha('cham'); }
  };
  window.addEventListener('keydown',e => {
    if (e.ctrlKey || e.altKey || e.metaKey || !daTai) return;
    const k = e.key.toLowerCase();
    if (k === 'escape' && !e.repeat && !xong) return $('#man').hidden ? tamDung() : tiep();
    if (!phim[k] || !dangChoi()) return;
    e.preventDefault();
    if (!e.repeat) an(k,phim[k]);
  });
  window.addEventListener('keyup',e=>nha(e.key.toLowerCase()));
  window.addEventListener('blur',nhaHet);
  document.addEventListener('visibilitychange',()=>{ if (document.hidden && dangChoi()) tamDung(); });

  function nhac(text) {
    $('#tin').textContent = text; $('#tin').hidden = false; tinDen = w.t + 1.25;
  }
  const hieu = {luot:'ne',nhay:'nhay',an:'ban-tay',the:'khoi',bao:'canh-bao','bi-danh':'va-dap',
    'hong-an':'thieu',hoi:'hoi',nap:'suc',ha:'ha'};
  function xuLy(e) {
    if (e.k === 'trung') phat(so===0 ? 'go-moc' : e.id==='cau-lua' ? 'va-dap' : e.id==='loc-la' ? 'da' : 'dam');
    else if (e.k === 'ra') phat({'cau-lua':'hoa','loc-la':'luot-gio','phan-than':'hien','bien-than':'khoi'}[e.id]);
    else phat(hieu[e.k]);
    const tin = {'hong-an':'Bị ngắt ấn','cho-hoi':'Thuật đang hồi','thieu-ck':'Đứng yên và giữ R để nạp chakra',
      the:'Thế thân thành công!',hut:'Đánh hụt',hoi:'Hồi máu'};
    if (tin[e.k]) nhac(tin[e.k]);
    if (e.k==='ra') nhac(Thuat.THUAT[e.id].ten);
  }
  function capNhat() {
    const p = w.p;
    for (const [ten,n,max] of [['mau',p.hp,p.hpMax],['ck',p.ck,p.ckMax]]) {
      $('.'+ten+' i').style.transform = 'scaleX('+n/max+')';
      $('.'+ten+' span').textContent = Math.floor(n)+' / '+max;
    }
    const sat = Math.min(mucTieu,q.max-q.hp);
    $('#muc').textContent = (so===2 ? 'Rút 10% máu' : 'Hạ '+q.ten)+' · '+sat+' / '+mucTieu;
    if (w.t >= tinDen) $('#tin').hidden = true;
    $('[data-nut=com] b').textContent = p.com;
    function hoi(el,t) {
      const i = el.querySelector('i');
      i.hidden = !t;
      if (t) i.textContent = t>=1 ? Math.ceil(t) : t.toFixed(1);
    }
    nut.forEach((el,i)=>hoi(el,p.hoi[o[i]]));
    can.classList.toggle('hoi',p.neCd>0);
    hoi($('[data-nut=com]'),p.comCd);
  }
  function frame(ms) {
    const dt = truoc ? Math.min((ms-truoc)/1000,.15) : 0;
    truoc = ms;
    if (dangChoi() && batDau === null) {
      VeSan.ve(ctx,w,[],ms/1000);
    } else if (dangChoi()) {
      du += dt;
      const ev = [];
      while (du >= DiChuyen.DT) {
        du -= DiChuyen.DT;
        const ds = new Set(giu.values());
        const input = {...bam, x:Number(ds.has('phai'))-Number(ds.has('trai')),
          giuNhay:ds.has('nhay'),giu:ds.has('danh'),nap:ds.has('nap')};
        bam = {};
        ev.push(...Tran.buoc(w,input));
        if (!w.p.hp || q.max-q.hp >= mucTieu) {
          xong = true; ketThuc = ms + 680; nhaHet(); break;
        }
      }
      ev.forEach(xuLy);
      VeSan.ve(ctx,w,ev,w.t);
      if (ev.length || xong || Math.floor(ms/80)!==Math.floor((ms-dt*1000)/80)) capNhat();
    } else if (xong && ketThuc) {
      VeSan.ve(ctx,w,[],w.t+Math.max(0,.68-(ketThuc-ms)/1000));
      if (ms>=ketThuc) { ketThuc = 0; ketBang(); }
    }
    requestAnimationFrame(frame);
  }
  vao(0);
  requestAnimationFrame(frame);
})();
