/* Cửa sổ "Cách đặt hàng": mở từ mọi link có data-cach-dat, bấm ra ngoài hoặc phím Esc thì tắt */
(function () {
  const hop = document.createElement("dialog");
  hop.className = "cua-so"; hop.setAttribute("aria-labelledby", "cd-ten");
  hop.innerHTML = `<div class="cua-so-than">
    <header><h2 id="cd-ten">Cách đặt hàng</h2>
      <button class="dong" type="button" aria-label="Đóng cửa sổ"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4l14 14M18 4L4 18"/></svg></button></header>
    <ol class="buoc">
      <li><h3>Chọn món</h3><p><mark>Bấm vào cỡ cần mua</mark> để thêm vào giỏ hàng. Món chưa có trên web thì <mark>ghi vào ô ghi chú</mark>.</p></li>
      <li><h3>Gửi qua Zalo hoặc Messenger</h3><p>Bấm nút <mark>Zalo</mark> hoặc <mark>Messenger</mark> trong giỏ hàng. Giỏ hàng được <mark>sao chép sẵn</mark>, chỉ cần <mark>dán vào khung chat</mark>.</p></li>
      <li><h3>Chốt giá, nhận hàng</h3><p>Miền Đông <mark>báo giá</mark>, <mark>hẹn giao</mark> hoặc để sẵn <mark>tại cửa hàng</mark>.</p></li>
    </ol>
    <div class="hang-nut"><a class="nut" href="san-pham.html">Chọn món</a><button class="nut phu" type="button" data-mo-ds>Mở giỏ hàng</button></div>
  </div>`;
  document.body.append(hop);
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-cach-dat]")) return;
    e.preventDefault(); if (!hop.open) hop.showModal();
  });
  // Kéo chọn chữ từ trong ra ngoài thì không tắt
  let tuTrong = false;
  hop.addEventListener("pointerdown", e => { tuTrong = e.target !== hop; });
  hop.addEventListener("click", e => { if ((e.target === hop && !tuTrong) || e.target.closest(".dong, [data-mo-ds]")) hop.close(); });
  hop.querySelector("a.nut").addEventListener("click", e => { if (document.getElementById("hang")) { e.preventDefault(); hop.close(); } });
})();
