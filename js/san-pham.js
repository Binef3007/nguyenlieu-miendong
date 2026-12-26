/* Trang sản phẩm: mọi nhóm hàng nối tiếp nhau. Chọn nhóm thì trang cuộn tới nhóm đó, các nhóm khác vẫn còn.
   Chọn thương hiệu hoặc gõ tìm thì mới lọc, chỉ hiện món khớp. */
(function () {
  const DM = window.DANH_MUC, DS = window.DS, HIEU = window.THUONG_HIEU;
  const $ = id => document.getElementById(id);
  const goc = $("hang"), oTim = $("q"), ketQua = $("ket-qua");
  const khoLoc = $("loc-nha"), oNhom = $("loc-nhom"), oHieu = $("loc-hieu"), boDi = $("bo-loc");
  const RUT_GON = 24, MOI_KE = 4, NHIEU_CO = 5;   // nhóm trên 24 món: mỗi kệ hiện trước 4 món; món trên 5 cỡ: thu bớt nút cỡ
  const tao = (the, lop, chu) => { const e = document.createElement(the); if (lop) e.className = lop; if (chu) e.textContent = chu; return e; };
  const soMon = n => n.phan.reduce((t, p) => t + p.mon.length, 0);

  // ---------- Vẽ món ----------
  const nutThem = (m, ma, co) => DS.boNut(ma, co || "Thêm", m.ten + (co ? ", " + co : ""));
  const DA_VE = new Set(), DS_TIM = [];   // từ khóa của mọi món, xem js/tim-kiem.js
  const tuKhoa = (m, ...them) => [m.ten, m.ghi || "", ...window.hieuCua(m), ...m.co.map(c => c[1]), ...them].join(" | ");

  function veMon(m, nhom, phan) {
    const li = tao("li"), hop = tao("div", "hop"), thanh = tao("div", "thanh"), co = tao("div", "co");
    li.dataset.hieu = window.hieuCua(m).join("|");
    li.tim = window.TIM.chuanBi(tuKhoa(m, nhom.ma === "dung-cu" ? phan.ten : nhom.ten.includes(",") ? "" : nhom.ten));
    li.lap = DA_VE.has(m); DA_VE.add(m);   // món nằm ở hai nhóm: lần thứ hai không hiện khi tìm hoặc lọc hiệu ở mọi nhóm
    if (!li.lap) DS_TIM.push(li.tim);
    if (m.anh) {
      const img = tao("img"); img.src = `images/hang/${m.anh}.webp`; img.alt = ""; img.loading = "lazy"; hop.append(img);
      if (m.mau) { hop.classList.add("co-nhan"); hop.append(tao("span", "", "Ảnh minh họa")); }
    } else {
      hop.classList.add("chua-anh", "co-nhan"); hop.innerHTML = window.hinhCua(m); hop.append(tao("span", "", "Chưa có ảnh"));
    }
    thanh.append(tao(phan.ten ? "h4" : "h3", "tem", m.ten)); li.append(hop, thanh);
    if (m.ghi) li.append(tao("p", "ghi", m.ghi));
    m.co.forEach(([ma, ten]) => co.append(nutThem(m, String(ma), ten)));
    if (m.co.length > NHIEU_CO) {
      const an = m.co.length - NHIEU_CO + 1, b = tao("button", "them-co", `Thêm ${an} lựa chọn`); b.type = "button";
      b.setAttribute("aria-label", `Xem thêm ${an} lựa chọn của ${m.ten}`);
      co.classList.add("gon"); co.append(b);
    }
    li.append(co);
    return li;
  }

  const nutNhom = [{ ma: "", ten: "Tất cả" }, ...DM].map(n => {   // nút nhóm ở cột lọc bên trái; trên điện thoại là ô chọn
    const li = tao("li"), b = tao("button", "", n.ten); b.type = "button"; b.dataset.ma = n.ma;
    b.addEventListener("click", () => den(n.ma, ""));
    li.append(b); khoLoc.querySelector("ul").append(li);
    oNhom.append(new Option(n.ma ? n.ten : "Tất cả sản phẩm", n.ma));
    return b;
  });

  DM.forEach(n => {
    const s = tao("section", "nhom-hang"); s.dataset.nhom = n.ma;
    s.append(tao("h2", "", n.ten));
    const cacPhan = n.phan.filter(p => p.ma);
    if (cacPhan.length > 1) {   // nút nhóm nhỏ dưới tên nhóm: bấm thì cuộn tới kệ đó
      const d = tao("div", "day-nhanh"); d.setAttribute("role", "group"); d.setAttribute("aria-label", "Tới loại " + n.ten);
      cacPhan.forEach(p => { const b = tao("button", "", p.ten); b.type = "button"; b.addEventListener("click", () => den(n.ma, p.ma)); d.append(b); });
      s.append(d);
    }
    n.phan.forEach(p => {
      const k = tao("div", "phan"), u = tao("ul", "ke ke-hang"); if (p.ma) k.dataset.con = p.ma;
      if (p.ten) k.append(tao("h3", "con", p.ten));
      u.append(...[...p.mon.filter(m => m.anh), ...p.mon.filter(m => !m.anh)].map(m => veMon(m, n, p)));
      k.append(u);
      if (soMon(n) > RUT_GON && p.mon.length > MOI_KE) {
        // Bấm thì sổ hết món của kệ ra tại chỗ, bấm lần nữa thì thu gọn
        const b = tao("button", "xem-ca"); b.type = "button";
        const chu = k.chu = () => { b.textContent = k.moRong ? "Thu gọn" : `Xem thêm ${p.mon.length - MOI_KE} món ${p.ten.charAt(0).toLowerCase() + p.ten.slice(1)}`; b.setAttribute("aria-expanded", !!k.moRong); };
        b.addEventListener("click", () => {
          const cho = b.getBoundingClientRect().top;
          k.moRong = !k.moRong; chu(); loc();
          if (k.moRong) u.children[MOI_KE].querySelector(".them").focus({ preventScroll: true });
          else scrollBy({ top: b.getBoundingClientRect().top - cho, behavior: "instant" });   // thu gọn: nút vẫn nằm đúng chỗ vừa bấm
        });
        chu(); k.append(b);
      }
      s.append(k);
    });
    goc.append(s);
  });
  const khac = tao("div", "mon-khac"), nutKhac = tao("button", "", "Cửa hàng còn nhiều món khác. Ghi vào ô ghi chú để hỏi hàng"); nutKhac.type = "button";
  nutKhac.addEventListener("click", () => DS.mo(true)); khac.append(nutKhac); goc.append(khac);
  const trong = tao("div", "trong"); trong.hidden = true;
  trong.innerHTML = `<p></p><button class="nut" type="button">Thêm vào giỏ hàng để hỏi hàng</button>`;
  goc.append(trong);
  trong.querySelector("button").addEventListener("click", () => { DS.themRieng(oTim.value); DS.mo(false); });

  // ---------- Trạng thái ----------
  // hieu: thương hiệu đang lọc. nhom: nhóm đang xem, tự đổi khi cuộn, không ẩn nhóm nào.
  let nhom = "", hieu = null, giu = false;   // giu: vừa bấm chọn nhóm, chờ khách tự cuộn rồi mới đổi nhóm theo vị trí
  const cua = ma => DM.find(n => n.ma === ma);
  const khoi = ma => goc.querySelector(`.nhom-hang[data-nhom="${ma}"]`);
  const cuaHieu = (m, h) => window.hieuCua(m).includes(h.ten);
  const demMon = h => new Set(DM.flatMap(n => n.phan.flatMap(p => p.mon)).filter(m => cuaHieu(m, h))).size;
  oHieu.append(new Option("Thương hiệu", ""), ...HIEU.map(h => new Option(`${h.ten} (${demMon(h)})`, h.ma)));

  function veNhom() {
    const q = oTim.value.trim();
    nutNhom.forEach(b => b.setAttribute("aria-pressed", !q && b.dataset.ma === nhom));
    oNhom.value = q ? "" : nhom;
  }

  function loc() {
    const q = oTim.value.trim(), kq = q ? window.TIM.tim(q, DS_TIM) : null, trung = new Set(q ? kq.mon : []);
    if (q) { nhom = ""; hieu = null; }
    const dangLoc = !!(q || hieu); let dem = 0;
    goc.querySelectorAll(".nhom-hang").forEach(s => {
      let coNhom = 0;
      s.querySelectorAll(".phan").forEach(p => {
        const x = p.querySelector(".xem-ca"), gon = !dangLoc && !!x && !p.moRong; let coPhan = 0;
        p.querySelectorAll("ul > li").forEach(li => {
          const khop = !(li.lap && dangLoc) && (q ? trung.has(li.tim) : !hieu || li.dataset.hieu.split("|").includes(hieu.ten));
          if (khop) coPhan++;
          li.hidden = !khop || (gon && coPhan > MOI_KE);
        });
        if (x) x.hidden = dangLoc;
        p.hidden = !coPhan; coNhom += coPhan;
      });
      s.hidden = !coNhom; dem += coNhom;
      const nhanh = s.querySelector(".day-nhanh"); if (nhanh) nhanh.hidden = dangLoc;
    });
    khac.hidden = dangLoc; boDi.hidden = !dangLoc;
    oHieu.value = hieu ? hieu.ma : "";
    goc.classList.toggle("dang-tim", !!q);
    veNhom();
    trong.hidden = dem > 0; veDuoi();
    if (!dem) trong.querySelector("p").textContent = `Chưa thấy "${q}" trong danh mục trên web. Cửa hàng có thể vẫn có món này.`;
    ketQua.textContent = !dem ? "" : q ? kq.gan ? `Không có đúng chữ "${q}", đây là ${dem} món gần giống.` : `${dem} món khớp với "${q}".` : hieu ? `Thương hiệu ${hieu.ten}: ${dem} món.` : "Bấm cỡ cần mua, giá được báo theo đơn.";
  }

  // ---------- Cuộn tới nhóm ----------
  const duong = con => location.pathname + (hieu ? "?hieu=" + hieu.ma : "") + (nhom ? "#" + nhom + (con ? "/" + con : "") : "");
  function cheTren() {   // phần đầu trang luôn nằm trên màn hình, che mất bấy nhiêu
    const dau = document.querySelector(".dau");
    return dau.offsetHeight + (parseFloat(getComputedStyle(dau).top) || 0);
  }
  const viTri = e => Math.round(e.getBoundingClientRect().top + scrollY - cheTren());
  function cuon(e, muot) {
    const y = Math.max(0, viTri(e) - (e.classList.contains("phan") ? 14 : 0)), xa = y - scrollY;
    if (!muot || matchMedia("(prefers-reduced-motion: reduce)").matches) return scrollTo({ top: y, behavior: "instant" });
    if (Math.abs(xa) > innerHeight) scrollTo({ top: y - Math.sign(xa) * innerHeight * .6, behavior: "instant" });   // ở xa thì nhảy tới gần rồi mới lướt
    scrollTo({ top: y, behavior: "smooth" });
  }
  function toi(ma, maCon, muot) {
    nhom = ma; giu = true;
    const s = khoi(ma), k = maCon && s.querySelector(`.phan[data-con="${maCon}"]`);
    if (k && k.chu && !k.moRong) { k.moRong = true; k.chu(); loc(); }   // tới một kệ thì sổ hết món của kệ đó
    veNhom(); cuon(k ? k : s, muot);
  }
  function den(ma, maCon) {
    if (oTim.value) { oTim.value = ""; loc(); }
    if (ma && khoi(ma).hidden) { hieu = null; loc(); }   // nhóm này không có hiệu đang lọc thì bỏ lọc hiệu
    if (ma) toi(ma, maCon, true); else { nhom = ""; giu = true; veNhom(); scrollTo({ top: 0, behavior: "smooth" }); }
    history.replaceState(null, "", duong(maCon));
  }
  function chonHieu(h) {
    oTim.value = ""; hieu = h; nhom = ""; loc(); history.pushState(null, "", duong());
    if (scrollY > viTri($("cot-hang"))) cuon($("cot-hang"));
  }
  // Khách cuộn tới đâu thì tô nhóm đó
  let cho = false;
  function theo() {
    cho = false; if (giu || oTim.value.trim()) return;
    const moc = cheTren() + 60, cac = [...goc.querySelectorAll(".nhom-hang:not([hidden])")];
    const o = cac.filter(s => s.getBoundingClientRect().top <= moc).pop(), ma = o ? o.dataset.nhom : "";
    if (ma !== nhom) { nhom = ma; veNhom(); }
  }
  addEventListener("scroll", () => { if (!cho) { cho = true; requestAnimationFrame(theo); } }, { passive: true });
  ["wheel", "touchmove", "keydown", "mousedown"].forEach(t => addEventListener(t, () => { giu = false; }, { passive: true, capture: true }));

  oNhom.addEventListener("change", () => den(oNhom.value, ""));
  oHieu.addEventListener("change", () => chonHieu(HIEU.find(h => h.ma === oHieu.value) || null));
  boDi.addEventListener("click", () => chonHieu(null));

  oTim.addEventListener("input", loc);
  $("tim").addEventListener("submit", e => {
    e.preventDefault(); const q = oTim.value.trim(); oTim.blur();
    history.replaceState(null, "", q ? location.pathname + "?q=" + encodeURIComponent(q) : duong());
  });

  // ---------- Ô tìm ở thanh dưới cùng trên điện thoại: gõ ngay tại chỗ, đóng lại thì về đúng món đang xem ----------
  const duoi = document.querySelector(".day-duoi"), oDuoi = duoi.querySelector(".o-tim input"); let cu = null, nang = 0;
  function veDuoi() {
    const dangGo = document.activeElement === oDuoi;
    if (!dangGo) oDuoi.value = oTim.value;
    duoi.classList.toggle("co-loc", !!hieu);
    duoi.classList.toggle("dang-go", dangGo || !!oTim.value.trim());
  }
  function timDuoi() {
    oTim.value = oDuoi.value;
    if (oTim.value.trim()) { loc(); cuon($("cot-hang")); }
    else veCho();
  }
  function veCho() {   // hết chữ: bỏ lọc và về chỗ cũ
    oTim.value = ""; if (cu) hieu = cu.hieu;
    loc(); giu = false; if (cu) scrollTo({ top: cu.y, behavior: "instant" });
    theo(); history.replaceState(null, "", duong());
  }
  duoi.querySelector("[data-tim-mon]").addEventListener("click", () => {
    cu = { y: scrollY, hieu }; duoi.classList.add("dang-go"); oDuoi.focus({ preventScroll: true });
  });
  oDuoi.addEventListener("input", timDuoi);
  oDuoi.addEventListener("blur", () => { veDuoi(); keBan(); });
  oDuoi.form.addEventListener("submit", e => { e.preventDefault(); oDuoi.blur(); history.replaceState(null, "", oTim.value.trim() ? location.pathname + "?q=" + encodeURIComponent(oTim.value.trim()) : duong()); });
  oDuoi.nextElementSibling.addEventListener("click", () => { oDuoi.blur(); veCho(); cu = null; });
  // Bàn phím điện thoại che đáy màn hình: nâng thanh lên trên bàn phím
  function keBan() {
    const v = window.visualViewport; if (!v) return;
    nang = document.activeElement === oDuoi && v.scale < 1.05 ? Math.max(0, Math.round(duoi.getBoundingClientRect().bottom + nang - v.offsetTop - v.height)) : 0;
    duoi.style.transform = nang ? `translateY(${-nang}px)` : "";
  }
  if (window.visualViewport) ["resize", "scroll"].forEach(t => visualViewport.addEventListener(t, keBan));

  // ---------- Nút Bộ lọc ở thanh dưới cùng: mở bảng chọn nhóm và thương hiệu ngay tại chỗ ----------
  const nutLoc = duoi.querySelector("[data-bo-loc]"), bang = tao("dialog", "bang-loc");
  bang.setAttribute("aria-labelledby", "bl-ten");
  bang.innerHTML = `<div class="bang-than"><header><h2 id="bl-ten">Bộ lọc</h2><button class="dong" type="button" aria-label="Đóng bộ lọc"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4l14 14M18 4L4 18"/></svg></button></header>
    <h3>Nhóm hàng</h3><div class="cac-nhom"></div><h3><label for="bl-hieu">Thương hiệu</label></h3><select id="bl-hieu"></select><button class="bo" type="button">Bỏ lọc thương hiệu</button></div>`;
  document.body.append(bang);
  const blHieu = bang.querySelector("select"), blBo = bang.querySelector(".bo");
  const blNhom = [{ ma: "", ten: "Tất cả sản phẩm" }, ...DM].map(n => {
    const b = tao("button", "", n.ten); b.type = "button"; b.dataset.ma = n.ma;
    b.addEventListener("click", () => { bang.close(); den(n.ma, ""); });
    bang.querySelector(".cac-nhom").append(b); return b;
  });
  blHieu.append(...[...oHieu.options].map((o, i) => new Option(i ? o.text : "Tất cả thương hiệu", o.value)));
  nutLoc.addEventListener("click", () => {
    blNhom.forEach(b => b.setAttribute("aria-pressed", b.dataset.ma === nhom));
    blHieu.value = hieu ? hieu.ma : ""; blBo.hidden = !hieu; bang.showModal();
  });
  blHieu.addEventListener("change", () => { bang.close(); chonHieu(HIEU.find(h => h.ma === blHieu.value) || null); });
  blBo.addEventListener("click", () => { bang.close(); chonHieu(null); });
  bang.addEventListener("click", e => { if (e.target === bang || e.target.closest(".dong")) bang.close(); });

  // ---------- Giỏ hàng ----------
  goc.addEventListener("click", e => {
    const x = e.target.closest(".them-co"); if (x) { const co = x.parentElement; co.classList.remove("gon"); co.children[NHIEU_CO - 1].querySelector(".them").focus({ preventScroll: true }); }
  });
  DS.veNut();

  // ---------- Địa chỉ: #nhom, #nhom/nhom-nho (cuộn tới), ?hieu= và ?q= (lọc) ----------
  function docDiaChi(cuonToi) {
    const [h, c] = location.hash.slice(1).split("/"), tim = new URLSearchParams(location.search);
    hieu = HIEU.find(x => x.ma === tim.get("hieu")) || null; nhom = "";
    oTim.value = cua(h) ? "" : tim.get("q") || "";
    loc();
    if (cuonToi && cua(h) && !khoi(h).hidden) toi(h, cua(h).phan.some(p => p.ma && p.ma === c) ? c : "");
    else theo();
  }
  addEventListener("popstate", () => docDiaChi(true));
  // Tải lại trang hoặc bấm quay lại: trình duyệt tự về chỗ đang xem
  const kieu = (performance.getEntriesByType("navigation")[0] || {}).type;
  docDiaChi(kieu !== "reload" && kieu !== "back_forward");
})();
