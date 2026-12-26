/* Giỏ hàng: dùng chung cho mọi trang. Lưu trên máy khách, không gửi đi đâu. */
(function () {
  const CH = window.CAU_HINH;
  const KHOA = "mien-dong-danh-sach";
  const TOI_DA = 999;   // số lượng lớn nhất cho mỗi món (3 chữ số)

  // ma -> { ten, co, mon }
  const HANG = new Map();
  window.DANH_MUC.forEach(n => n.phan.forEach(p => p.mon.forEach(m =>
    m.co.forEach(([ma, co]) => HANG.set(String(ma), { ten: m.ten, co, mon: m }))
  )));

  let ds = { mon: [], ghi: "" };
  try {
    const cu = JSON.parse(localStorage.getItem(KHOA));
    if (cu && Array.isArray(cu.mon)) ds = Object.assign(ds, cu);
  } catch (e) { /* trình duyệt chặn lưu trữ: vẫn dùng được trong phiên này */ }
  delete ds.quan; delete ds.noi;   // hai ô cũ đã bỏ, không gửi kèm nữa
  ds.mon = ds.mon.filter(x => x.rieng || HANG.has(x.ma));
  ds.mon.forEach(x => { x.sl = Math.min(x.sl, TOI_DA); });

  const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) {} };
  const thongTin = x => x.rieng ? { ten: x.rieng, co: "" } : HANG.get(x.ma);
  const soLuong = ma => (ds.mon.find(x => x.ma === ma) || {}).sl || 0;

  function doi(ma, sl) {
    const x = ds.mon.find(y => y.ma === ma);
    if (sl <= 0) ds.mon = ds.mon.filter(y => y.ma !== ma);
    else if (x) x.sl = Math.min(sl, TOI_DA);
    else ds.mon.push({ ma, sl: Math.min(sl, TOI_DA) });
    capNhat();
  }
  function themRieng(ten) {
    ten = ten.trim().slice(0, 120);
    if (!ten) return false;
    const co = ds.mon.find(x => x.rieng && x.rieng.toLowerCase() === ten.toLowerCase());
    if (co) co.sl = Math.min(co.sl + 1, TOI_DA);
    else ds.mon.push({ ma: "rieng-" + Date.now(), rieng: ten, sl: 1 });
    capNhat();
    return true;
  }

  function noiDung() {
    const dong = ds.mon.map((x, i) => {
      const t = thongTin(x);
      return `${i + 1}. ${t.ten}${t.co ? ", " + t.co : ""}: ${x.sl}${x.ghi ? " (" + x.ghi + ")" : ""}`;
    });
    let s = ["Nhờ Miền Đông báo giá giúp:", ...dong].join("\n");
    if (ds.ghi) s += "\nGhi chú: " + ds.ghi;
    return s;
  }

  // ---------- Khung danh sách ----------
  const hop = document.createElement("dialog");
  hop.className = "ds";
  hop.setAttribute("aria-labelledby", "ds-ten");
  hop.innerHTML = `
    <header><h2 id="ds-ten">Giỏ hàng</h2>
      <button class="dong" type="button" aria-label="Đóng giỏ hàng"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4l14 14M18 4L4 18"/></svg></button></header>
    <div class="than">
      <section class="phan-mon" aria-labelledby="ds-mon"><h3 id="ds-mon">Món đã chọn <span class="so-mon"></span></h3>
      <p class="rong">Chưa có món nào. Chọn ở trang sản phẩm hoặc ghi món cần hỏi ở ô ghi chú.</p>
      <ul class="cac-mon"></ul>
      <p class="meo-xoa">Vuốt món sang trái để xóa.</p></section>
      <div class="phan-tin"><label for="ds-ghi">Ghi chú chung cho đơn</label><input class="o" id="ds-ghi" data-truong="ghi" maxlength="300" placeholder="Món cần hỏi thêm, nơi giao…" autocomplete="off"></div>
    </div>
    <footer>
      <p role="status"></p>
      <a class="nut gui" data-kenh="Zalo" target="_blank" rel="noopener">Sao chép giỏ hàng và mở Zalo</a>
      <a class="nut phu gui" data-kenh="Messenger" target="_blank" rel="noopener">Sao chép giỏ hàng và mở Messenger</a>
      <a class="nut phu" data-lien-he="goi">Gọi cửa hàng</a>
    </footer>`;
  document.body.append(hop);
  const $ = s => hop.querySelector(s);
  const bao = $("footer p"), oGhi = $("#ds-ghi");
  $('[data-kenh="Zalo"]').href = CH.zalo;
  $('[data-kenh="Messenger"]').href = CH.messenger;

  // Thanh dưới cùng trên điện thoại: trang sản phẩm có Tìm món, các trang khác có Gọi và Zalo
  const tim = document.querySelector("main > .dau-trang #q");
  const day = document.createElement("div");
  day.className = "day-duoi";
  if (tim) day.classList.add("co-tim");
  day.innerHTML = (tim ? `<button class="nut phu" type="button" data-tim-mon><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4.5 4.5"/></svg>Tìm món</button><form class="o-tim" role="search"><input type="search" enterkeyhint="search" autocomplete="off" placeholder="Gõ tên món…" aria-label="Tìm món"><button type="button" aria-label="Đóng tìm món">×</button></form><button class="nut phu" type="button" data-bo-loc><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 5h14M6 10h8M8.5 15h3"/></svg>Bộ lọc</button>`
    : `<a class="nut phu" data-lien-he="goi">Gọi</a><a class="nut phu" data-lien-he="zalo" target="_blank" rel="noopener">Zalo</a>`) + `<button class="nut" type="button" data-mo-ds>Giỏ hàng <span class="dem" data-dem>0</span></button>`;
  document.body.append(day);

  document.querySelectorAll("[data-lien-he]").forEach(a => {
    const k = a.dataset.lienHe;
    a.href = k === "goi" ? "tel:" + CH.dienThoai : k === "email" ? "mailto:" + CH.email : CH[k];
    if (k === "email") a.textContent = CH.email;
    if (k === "goi" && /^[\d\s.]+$/.test(a.textContent)) a.textContent = CH.dienThoaiHienThi;
  });

  // Giữ nguyên dòng cũ của món còn trong giỏ, chỉ đổi số, để không mất chỗ đang gõ
  function veMon() {
    const ul = $(".cac-mon"), cu = new Map([...ul.children].map(l => [l.dataset.ma, l]));
    const moi = ds.mon.map(x => {
      const li = cu.get(x.ma) || taoMon(x), t = thongTin(x);
      li.querySelector(".sl-chinh input").value = x.sl;
      li.querySelector('[data-b="-1"]').setAttribute("aria-label", (x.sl > 1 ? "Bớt một " : "Bỏ ") + t.ten + (t.co ? ", " + t.co : ""));
      return li;
    });
    if (moi.length !== ul.children.length || moi.some((l, i) => l !== ul.children[i])) ul.replaceChildren(...moi);
    $(".rong").hidden = ds.mon.length > 0; $(".meo-xoa").hidden = !ds.mon.length;
    $(".so-mon").textContent = ds.mon.length ? ds.mon.length + " món" : "";
  }
  function taoMon(x) {
    const t = thongTin(x), li = document.createElement("li");
    li.innerHTML = `<div class="truot"><div class="anh-mon"></div><div><b></b><small></small></div><div class="sl-chinh"><button type="button" data-b="-1">−</button><input inputmode="numeric" autocomplete="off"><button type="button" data-b="1">+</button></div><button class="thung" type="button" title="Xóa khỏi giỏ"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5h14M8 5.5V3h4v2.5M5 5.5l.8 11.5h8.4L15 5.5M8.3 9v5M11.7 9v5"/></svg></button><div class="ghi-mon"><button class="mo-ghi" type="button">+ Ghi chú</button><input class="o" maxlength="120" autocomplete="off" placeholder="Ghi chú cho món này" hidden></div></div><button class="xoa" type="button">Xóa</button>`;
    const day = t.ten + (t.co ? ", " + t.co : "");
    const khung = li.querySelector(".anh-mon"), mon = t.mon || { ten: t.ten, co: [] };   // ảnh nhỏ; món khách tự ghi thì dùng hình vẽ
    if (mon.anh) { const i = new Image(); i.src = `images/hang/${mon.anh}.webp`; i.alt = ""; i.draggable = false; khung.append(i); }
    else khung.innerHTML = window.hinhCua(mon);
    li.querySelector("b").textContent = t.ten;
    li.querySelector("small").textContent = t.co;
    li.dataset.ma = x.ma;
    li.querySelector('[data-b="1"]').setAttribute("aria-label", "Thêm một " + day);
    li.querySelector(".sl-chinh input").setAttribute("aria-label", "Số lượng " + day);
    li.querySelectorAll(".xoa, .thung").forEach(b => b.setAttribute("aria-label", "Xóa " + day));
    // Ghi chú riêng của món: bấm "+ Ghi chú" thì hiện ô, để trống rồi rời ô thì ẩn lại
    const mo = li.querySelector(".mo-ghi"), g = li.querySelector(".ghi-mon input");
    const hien = co => { g.hidden = !co; mo.hidden = co; };
    mo.setAttribute("aria-label", "Ghi chú cho " + day); g.setAttribute("aria-label", "Ghi chú cho " + day);
    g.value = x.ghi || ""; hien(!!x.ghi);
    mo.addEventListener("click", () => { hien(true); g.focus(); });
    g.addEventListener("input", () => { const m = ds.mon.find(y => y.ma === x.ma); if (m) { m.ghi = g.value.trim(); luu(); } });
    g.addEventListener("blur", () => { if (!g.value.trim()) hien(false); });
    g.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) g.blur(); });
    return li;
  }
  function capNhat() {
    luu();
    veMon();
    document.querySelectorAll("[data-dem]").forEach(e => { e.textContent = ds.mon.length; });
    bao.textContent = ""; bao.className = "";
    document.dispatchEvent(new CustomEvent("ds-doi"));
  }

  $(".cac-mon").addEventListener("click", e => {
    const b = e.target.closest("[data-b]"); if (!b) return;
    const ma = b.closest("li").dataset.ma, huong = +b.dataset.b;
    doi(ma, soLuong(ma) + huong);
    const li = [...hop.querySelectorAll(".cac-mon li")].find(l => l.dataset.ma === ma);
    (li ? li.querySelector(`[data-b="${huong}"]`) : $(".dong")).focus();
  });
  $(".cac-mon").addEventListener("change", e => {
    if (!e.target.matches(".sl-chinh input")) return;
    const ma = e.target.closest("li").dataset.ma, v = e.target.value;
    doi(ma, v === "" ? soLuong(ma) : +v);
  });
  // Điện thoại: vuốt một món sang trái thì lộ ô đỏ Xóa; vuốt lại, hoặc chạm vào món, thì đóng
  const RONG_XOA = 88, ulMon = $(".cac-mon");
  let keo = null, boClick = false;
  const dongMon = ma => [...ulMon.children].find(l => l.dataset.ma === ma);
  const dongXoa = tru => ulMon.querySelectorAll(".lo-xoa").forEach(l => { if (l !== tru) l.classList.remove("lo-xoa"); });
  ulMon.addEventListener("pointerdown", e => {
    boClick = false; keo = null;
    const li = e.target.closest("li"); if (!li || e.button || e.target.closest(".xoa, .ghi-mon input")) return;
    keo = { id: e.pointerId, ma: li.dataset.ma, x: e.clientX, y: e.clientY, tu: li.classList.contains("lo-xoa") ? -RONG_XOA : 0, dang: false };
  });
  ulMon.addEventListener("pointermove", e => {
    if (!keo || e.pointerId !== keo.id) return;
    const dx = e.clientX - keo.x, li = dongMon(keo.ma); if (!li) { keo = null; return; }
    if (!keo.dang) {
      if (Math.abs(e.clientY - keo.y) > 10 && Math.abs(e.clientY - keo.y) > Math.abs(dx)) { keo = null; return; }
      if (Math.abs(dx) < 8) return;
      keo.dang = true; dongXoa(li); li.classList.add("dang-keo"); ulMon.setPointerCapture(e.pointerId);
    }
    keo.den = Math.max(-RONG_XOA - 16, Math.min(0, keo.tu + dx));
    li.querySelector(".truot").style.transform = `translateX(${keo.den}px)`;
  });
  function thaKeo(e) {
    if (!keo || e.pointerId !== keo.id) return;
    const k = keo, li = dongMon(k.ma); keo = null;
    if (!k.dang || !li) return;
    boClick = true; li.classList.remove("dang-keo"); li.querySelector(".truot").style.transform = "";
    li.classList.toggle("lo-xoa", e.type === "pointerup" ? k.den < (k.tu ? -RONG_XOA * .6 : -RONG_XOA * .4) : k.tu < 0);
  }
  ulMon.addEventListener("pointerup", thaKeo); ulMon.addEventListener("pointercancel", thaKeo);
  hop.addEventListener("click", e => {
    if (boClick) { boClick = false; e.stopPropagation(); e.preventDefault(); return; }   // vừa vuốt xong, không tính là bấm nút
    const x = e.target.closest(".xoa, .thung"); if (!x) return dongXoa();
    hoiXoa(x.closest("li").dataset.ma);
  }, true);
  function xoaMon(ma) {
    const ten = thongTin(ds.mon.find(m => m.ma === ma)).ten;
    doi(ma, 0); bao.textContent = `Đã xóa ${ten}.`; $(".dong").focus();
  }
  // Hỏi lại trước khi xóa. Bấm ra ngoài, "Giữ lại" hoặc phím Esc thì không xóa.
  const hoi = document.createElement("dialog"); let maHoi = "";
  hoi.className = "cua-so xac-nhan"; hoi.setAttribute("aria-labelledby", "xn-ten"); hoi.setAttribute("aria-describedby", "xn-mon");
  hoi.innerHTML = `<div class="cua-so-than"><h2 id="xn-ten">Xóa món này?</h2><p id="xn-mon"></p><div class="hang-nut"><button class="nut phu giu" type="button" autofocus>Giữ lại</button><button class="nut do" type="button">Xóa</button></div></div>`;
  document.body.append(hoi);
  function hoiXoa(ma) {
    const x = ds.mon.find(m => m.ma === ma), t = thongTin(x); maHoi = ma;
    hoi.querySelector("p").textContent = `${t.ten}${t.co ? ", " + t.co : ""}, số lượng ${x.sl}, sẽ được bỏ khỏi giỏ hàng.`;
    hoi.showModal();
  }
  hoi.addEventListener("click", e => {
    const xoa = e.target.closest(".do");
    if (e.target !== hoi && !xoa && !e.target.closest(".giu")) return;
    hoi.close(); if (xoa && ds.mon.some(m => m.ma === maHoi)) xoaMon(maHoi);
  });
  hoi.addEventListener("close", () => dongXoa());
  hop.addEventListener("close", () => dongXoa());
  hop.querySelectorAll("[data-truong]").forEach(o => {
    o.value = ds[o.dataset.truong] || "";
    o.addEventListener("input", () => { ds[o.dataset.truong] = o.value.trim(); luu(); });
  });

  function chepCu(s) {
    const t = document.createElement("textarea");
    t.value = s; t.style.cssText = "position:fixed;opacity:0";
    hop.append(t); t.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
    t.remove(); return ok;
  }
  hop.querySelectorAll(".gui").forEach(a => a.addEventListener("click", e => {
    if (!ds.mon.length && !ds.ghi) {
      e.preventDefault();
      bao.className = ""; bao.textContent = "Chọn món hoặc ghi chú món cần hỏi rồi gửi.";
      oGhi.focus(); return;
    }
    const s = noiDung(), kenh = a.dataset.kenh;
    const xong = () => { bao.className = "xong"; bao.textContent = `Đã sao chép. Dán vào khung chat ${kenh} để gửi.`; };
    const hong = () => { bao.className = ""; bao.textContent = "Trình duyệt không cho sao chép. Bạn chụp màn hình giỏ hàng để gửi nhé."; };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(xong, () => chepCu(s) ? xong() : hong());
    else chepCu(s) ? xong() : hong();
  }));

  function mo(vaoGhiChu) {
    if (!hop.open) hop.showModal();
    if (vaoGhiChu) oGhi.focus();
  }
  $(".dong").addEventListener("click", () => hop.close());
  hop.addEventListener("click", e => { if (e.target === hop) hop.close(); });
  document.addEventListener("click", e => { if (e.target.closest("[data-mo-ds]")) mo(false); });

  // Nút thêm; khi món đã có trong giỏ thì hiện nút giảm, ô số gõ được và nút tăng. Dùng cho cả hai trang.
  function boNut(ma, chu, ten) {
    const o = document.createElement("span"); o.className = "o-co"; o.dataset.ma = ma; o.dataset.ten = ten;
    o.innerHTML = `<button class="giam" type="button">−</button><button class="them" type="button"></button><input class="sl" inputmode="numeric" autocomplete="off"><button class="cong" type="button">+</button>`;
    o.querySelector(".them").textContent = chu;
    return o;
  }
  function veNut() {
    document.querySelectorAll(".o-co").forEach(o => {
      const n = soLuong(o.dataset.ma), [giam, them, sl, cong] = o.children;
      o.classList.toggle("co-roi", n > 0); giam.hidden = sl.hidden = cong.hidden = !n; sl.value = n || "";
      sl.setAttribute("aria-label", "Số lượng " + o.dataset.ten); cong.setAttribute("aria-label", "Thêm một " + o.dataset.ten);
      giam.setAttribute("aria-label", (n > 1 ? "Bớt một " : "Bỏ ") + o.dataset.ten);
      them.setAttribute("aria-label", `Thêm ${o.dataset.ten}` + (n ? `, đang có ${n} trong giỏ hàng` : ""));
    });
  }
  document.addEventListener("ds-doi", veNut);
  document.addEventListener("click", e => {
    const b = e.target.closest(".o-co button"); if (!b) return;
    const o = b.parentElement, ma = o.dataset.ma;
    doi(ma, soLuong(ma) + (b.className === "giam" ? -1 : 1));
    if (b.hidden) o.querySelector(".them").focus({ preventScroll: true });
  });
  // Gõ số lượng: 0 là bỏ món, để trống hoặc gõ chữ thì giữ số cũ
  // Ô số trên thẻ món và trong giỏ: bấm vào rồi gõ là số mới thay hẳn số cũ, tối đa 3 chữ số.
  // Dùng chuột: ô để readonly cho bộ gõ tiếng Việt (vd Telex của Windows) không bám vào, website tự đọc phím.
  // Dùng ngón tay: ô nhập bình thường để bàn phím điện thoại hiện lên.
  const O_SO = ".o-co .sl, .sl-chinh input";
  const laO = e => e.target.matches && e.target.matches(O_SO);
  let cham = !matchMedia("(pointer: fine)").matches;
  let moi = false, truoc = "";   // moi: chưa gõ gì từ lúc bấm vào ô; truoc: số đang có
  const vao = e => {
    if (!laO(e)) return;
    e.target.readOnly = !cham;
    e.target.setAttribute("aria-readonly", "false");
    moi = true; truoc = e.target.value; e.target.select();
  };
  document.addEventListener("pointerdown", e => {
    cham = e.pointerType !== "mouse";
    if (laO(e)) e.target.readOnly = !cham;
  }, true);
  document.addEventListener("focusin", vao);
  document.addEventListener("click", vao);
  const ghi = (o, v) => { if (o.value !== v) o.value = v; truoc = v; moi = false; };
  document.addEventListener("keydown", e => {
    if (!laO(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    const o = e.target;
    if (!o.readOnly) { if (/^(Arrow|Home|End|Backspace|Delete)/.test(e.key)) moi = false; return; }
    if (e.code === "Backspace" || e.code === "Delete") { e.preventDefault(); return ghi(o, moi ? "" : o.value.slice(0, -1)); }
    // Đọc theo vị trí phím, vì khi bật tiếng Việt e.key có thể là "Process" hoặc một chữ cái
    const hang = !e.shiftKey && /^Digit(\d)$/.exec(e.code), cum = e.key === "Process" && /^Numpad(\d)$/.exec(e.code);
    const so = /^\d$/.test(e.key) ? e.key : hang ? hang[1] : cum ? cum[1] : "";
    if (!so) return;
    e.preventDefault();
    if (moi) ghi(o, so);
    else if (o.value.length < 3) ghi(o, o.value + so);
  });
  // Bàn phím điện thoại đi qua đây
  document.addEventListener("input", e => {
    if (!laO(e)) return;
    let v = e.target.value.replace(/\D/g, "");
    if (moi && truoc && v.length > truoc.length) v = (e.data || "").replace(/\D/g, "") || v;
    ghi(e.target, v.length > 3 ? (truoc.length === 3 && !moi ? truoc : v.slice(0, 3)) : v);
  });
  // Số được ghi bằng mã nên trình duyệt không tự báo "change": lưu khi rời ô
  document.addEventListener("focusout", e => {
    if (!laO(e) || !e.target.isConnected) return;
    const ma = e.target.closest("[data-ma]").dataset.ma;
    if (soLuong(ma) && e.target.value !== String(soLuong(ma))) e.target.dispatchEvent(new Event("change", { bubbles: true }));
  });
  document.addEventListener("keydown", e => { if ((e.key === "Enter" || /^(Numpad)?Enter$/.test(e.code)) && e.target.matches(O_SO)) e.target.blur(); });
  document.addEventListener("change", e => {
    if (!e.target.matches(".o-co .sl")) return;
    const ma = e.target.parentElement.dataset.ma, v = e.target.value;
    doi(ma, v === "" ? soLuong(ma) : +v);
  });

  window.DS = { soLuong, boNut, veNut, them: ma => doi(ma, soLuong(ma) + 1), themRieng, mo, noiDung };
  capNhat();
})();
