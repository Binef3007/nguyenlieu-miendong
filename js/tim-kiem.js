/* Tìm món, chịu được lỗi chính tả hay gặp. Mỗi từ được so theo bậc, bậc sau chỉ dùng khi bậc trước không ra món:
   0 đúng chữ (có dấu hoặc không dấu)     1 âm gần giống: tr/ch, s/x, y/i, c/k/q, ph/f, ng/ngh, g/gh, chữ đôi
   2 sai hỏi, ngã, sắc...                 3 sai cả dấu mũ, dấu móc
   4 âm vùng miền: d/gi/r/v, l/n, n/ng/nh và t/c/ch cuối từ, iêu/iu, ươu/ưu, uôi/ui, ao/au
   5 gõ thiếu, dư hoặc lộn chữ */
(function () {
  // Các từ khách hay dùng thay cho nhau. Thêm nhóm mới ở đây.
  const DONG_NGHIA = [
    ["syrup", "siro", "si rô", "xi rô"],
    ["thìa", "muỗng"],
    ["ly", "cốc"],
    ["cà phê", "coffee"],
    ["xốt", "sốt", "sauce"],
    ["rau câu", "thạch", "jelly"],
    ["trân châu", "hột trân châu", "boba"],
    ["kem đặc", "sữa đặc"],
    ["máy đánh trứng", "máy đánh kem"]
  ];

  const so = s => s.toLowerCase().normalize("NFC").replace(/(\d),(\d)/g, "$1.$2");
  const khongDau = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const boThanh = s => s.normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "").normalize("NFC");   // giữ â, ê, ô, ơ, ư, ă
  const tach = s => so(s).replace(/(\d)\s*x\s*(?=\d)/g, "$1 ").replace(/(\d)(?=\p{L})/gu, "$1 ").split(/[^\p{L}\p{N}.%]+/u).filter(Boolean);
  const am = s => s.normalize("NFD")
    .replace(/tch/g, "ch").replace(/tr/g, "ch").replace(/ngh/g, "ng").replace(/gh/g, "g").replace(/ph/g, "f")
    .replace(/x/g, "s").replace(/q|c(?!h)/g, "k").replace(/y/g, "i").replace(/([a-z])\1+/g, "$1").normalize("NFC");
  const vung = s => s.replace(/^(gi(?=[aeou])|[rv])/, "d").replace(/^n(?!g)/, "l").replace(/(ng|nh)$/, "n").replace(/(ch|k)$/, "t")
    .replace(/uou|ieu|uu/, "iu").replace(/uoi/, "ui").replace(/au$/, "ao").replace(/ie(?=[mp]$)/, "i");

  // Số lần gõ sai giữa hai từ (thiếu, dư, thay, đổi chỗ hai chữ kề nhau)
  function lech(a, b, toiDa) {
    if (Math.abs(a.length - b.length) > toiDa) return 99;
    let truoc2, truoc = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const nay = [i];
      for (let j = 1; j <= b.length; j++) {
        nay[j] = Math.min(truoc[j] + 1, nay[j - 1] + 1, truoc[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) nay[j] = Math.min(nay[j], truoc2[j - 2] + 1);
      }
      truoc2 = truoc; truoc = nay;
    }
    return truoc[b.length];
  }
  function ganGiong(t, w) {
    const cho = t.length < 4 ? 0 : t.length < 7 ? 1 : 2;
    if (!cho || (t.length < 5 && w.length < t.length) || (t.length < 6 && t[0] !== w[0])) return false;
    return lech(t, w, cho) <= cho || (t.length > 4 && w.length > t.length && lech(t, w.slice(0, t.length), 1) <= 1);
  }

  function dangTu(w) { const k = khongDau(w), a = am(k); return { w, k, am: am(w), thanh: am(boThanh(w)), a, v: vung(a), vd: vung(am(w)) }; }

  // Chuẩn bị từ khóa của một món
  function chuanBi(chu) {
    let g = " " + tach(chu).join(" ") + " ";
    DONG_NGHIA.forEach(n => { if (n.some(t => g.includes(" " + so(t) + " "))) g += n.map(so).join(" ") + " "; });
    const tu = g.trim().split(" ").map(dangTu), ghep = new Set();
    tu.forEach((t, i) => { for (let n = 1, s = ""; n <= 3 && tu[i + n - 1]; n++) { s += tu[i + n - 1].k; ghep.add(am(s)); } });   // "happybarn", "tran chau" viết liền
    return { tu, ghep: [...ghep] };
  }

  const dau = (w, t, tu) => w === t || (t.length >= tu && w.startsWith(t));
  function bac(t, mon, cuoi) {   // bậc khớp của một từ với một món, 9 là không khớp. Chỉ từ cuối mới được gõ dở
    const { tu } = mon, coDau = t.w !== t.k;
    if (tu.some(x => x.w === t.w || x.k === t.w)) return 0;
    const dauTu = tu.some(x => x.w.startsWith(t.w) || x.k.startsWith(t.w)); if (dauTu && cuoi) return 0;
    if (tu.some(x => dau(coDau ? x.am : x.a, t.am, 3))) return 1;
    if (coDau && tu.some(x => dau(x.thanh, t.thanh, 3))) return 2;
    if (dauTu) return 3;
    if (t.a.length > 1 && !/\d/.test(t.a) && tu.some(x => x.vd === t.vd)) return 4;
    if (t.a.length < 3 || /\d/.test(t.a)) return 9;
    if (coDau && tu.some(x => dau(x.a, t.a, 4))) return 3;
    if (tu.some(x => dau(x.v, t.v, 4))) return 4;
    return tu.some(x => ganGiong(t.a, x.a)) ? 5 : 9;
  }

  // Trả về { mon: các món khớp, gan: true nếu chỉ là món gần giống }
  function tim(q, ds) {
    const cau = tach(q).map(dangTu); if (!cau.length) return { mon: [], gan: false };
    const lien = am(cau.map(t => t.k).join("")), cuoi = cau[cau.length - 1];
    const diem = ds.map(m => {
      let d = Math.max(...cau.map(t => bac(t, m, t === cuoi)));
      if (d > 2 && lien.length > 4) {
        if (m.ghep.some(g => dau(g, lien, 5))) d = 2;
        else if (d > 5 && lien.length > 6 && m.ghep.some(g => g.length > 4 && ganGiong(lien, g))) d = 5;
      }
      return d;
    });
    const nho = Math.min(...diem); if (nho > 5) return { mon: [], gan: false };
    let mon = ds.filter((m, i) => diem[i] === nho);
    // Mới khớp phần đầu của từ (gõ "cha" ra "chai") hoặc ra quá ít món (gõ "chân" ra khuôn dấu chân): thêm món khớp trọn từ theo âm (trà, trân châu)
    if (!nho && cuoi.a.length > 1 && (mon.length < 3 || !mon.some(m => m.tu.some(x => x.w === cuoi.w || x.k === cuoi.w)))) {
      const coDau = cuoi.w !== cuoi.k;
      mon = ds.filter((m, i) => !diem[i] || (diem[i] === 1 && m.tu.some(x => (coDau ? x.am : x.a) === cuoi.am)));
    }
    return { mon, gan: nho > 0 };
  }
  window.TIM = { chuanBi, tim };
})();
