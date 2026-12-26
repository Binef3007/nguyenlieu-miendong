/* Lập danh sách thương hiệu từ du-lieu.js, rồi đưa món ghi trong "cung" vào thêm nhóm đó */
(function () {
  const ma = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-");
  const dem = new Map();
  window.hieuCua = m => [].concat(m.hieu || []);
  window.DANH_MUC.forEach(n => n.phan.forEach(p => p.mon.forEach(m =>
    window.hieuCua(m).forEach(h => dem.set(h, (dem.get(h) || 0) + 1)))));
  window.THUONG_HIEU = [...dem].map(([ten, so]) => ({ ten, so, ma: ma(ten) })).sort((a, b) => a.ten.localeCompare(b.ten, "vi"));
  const mon = new Map();
  window.DANH_MUC.forEach(n => n.phan.forEach(p => p.mon.forEach(m => mon.set(String(m.co[0][0]), m))));
  window.DANH_MUC.forEach(n => n.phan.forEach(p => (p.cung || []).forEach(k => { if (mon.has(k)) p.mon.push(mon.get(k)); })));
})();
