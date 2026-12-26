/* Trang chủ: phần chọn theo thương hiệu. Các ô nhóm hàng nằm trong index.html, chọn món ở trang sản phẩm. */
(function () {
  // Thương hiệu có ảnh ở trang chủ, xếp theo thứ tự muốn hiện
  const HIEU_NOI_BAT = ["Frima", "Torani", "Boduo", "Golden Farm", "Kun Han", "Kievit", "Happy Barn", "Monin", "Mlekovita", "Cozy", "Popball", "Vitlab"];

  const $ = id => document.getElementById(id);
  const tao = (the, lop, chu) => { const e = document.createElement(the); if (lop) e.className = lop; if (chu) e.textContent = chu; return e; };
  const link = (href, chu) => { const a = tao("a", "", chu); a.href = href; return a; };
  const anh = src => { const i = tao("img"); i.src = src; i.alt = ""; i.loading = "lazy"; return i; };
  const MON = window.DANH_MUC.flatMap(n => n.phan.flatMap(p => p.mon));

  // Thương hiệu
  const HIEU = window.THUONG_HIEU, dia = h => "san-pham.html?hieu=" + h.ma;
  HIEU_NOI_BAT.map(t => HIEU.find(h => h.ten === t)).filter(Boolean).forEach(h => {
    const m = MON.find(x => x.anh && window.hieuCua(x)[0] === h.ten), li = tao("li"), a = link(dia(h)), chu = tao("span", "", h.ten);
    chu.append(tao("small", "", h.so + " món")); if (m) a.append(anh(`images/hang/${m.anh}.webp`)); a.append(chu); li.append(a); $("hieu-noi").append(li);
  });
  $("moi-hieu-chu").textContent = `Xem cả ${HIEU.length} thương hiệu`;
  $("moi-hieu").append(...HIEU.map(h => { const li = tao("li"); li.append(link(dia(h), h.ten)); return li; }));
})();
