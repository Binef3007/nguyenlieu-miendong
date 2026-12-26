/*
  HÌNH MINH HỌA cho món chưa có ảnh.
  Web tự chọn hình theo tên món (bảng CHON bên dưới, xét từ trên xuống).
  Muốn chỉ định riêng: thêm  hinh: "ca-dong"  vào món đó trong du-lieu.js.
  Khi món có ảnh thật (mục anh) thì hình này tự biến mất.
*/
(function () {
  const DAU_VOI = '<path class="d" d="M32 12h40a6 6 0 0 1 0 13H46l-14 4z"/><path d="M56 25h8v13h-8z"/>';
  const HINH = {
    "tui": '<path d="M29 12h62l-3 102a3 3 0 0 1-3 3H35a3 3 0 0 1-3-3z"/><path class="k" d="M30 26h60"/><rect class="n" x="42" y="48" width="36" height="42" rx="3"/>',
    "goi-tra": '<path d="M29 12h62l-3 102a3 3 0 0 1-3 3H35a3 3 0 0 1-3-3z"/><path class="k" d="M30 26h60"/><path class="d" d="M60 46c18 10 18 34 0 46c-18-12-18-36 0-46z"/><path class="k" d="M60 58v42"/>',
    "hop-giay": '<path d="M22 36h56v81H22z"/><path class="n" d="M78 36l20-12v80l-20 13z"/><path class="d" d="M22 36l20-12h56L78 36z"/><rect class="n" x="33" y="56" width="34" height="34" rx="3"/>',
    "lon": '<path d="M28 27v79c0 6 14 11 32 11s32-5 32-11V27"/><path class="n" d="M28 46c0 6 14 11 32 11s32-5 32-11v38c0 6-14 11-32 11s-32-5-32-11z"/><ellipse class="d" cx="60" cy="27" rx="32" ry="11"/>',
    "ca-dong": '<path class="k" d="M88 42h8a9 9 0 0 1 9 9v24a13 13 0 0 1-13 13h-4"/><path d="M22 24h66v86a7 7 0 0 1-7 7H41a7 7 0 0 1-7-7V40z"/><path class="k" d="M46 50h15M46 64h9M46 78h15M46 92h9"/>',
    "ca-nap": '<path class="k" d="M88 46h8a9 9 0 0 1 9 9v22a13 13 0 0 1-13 13h-4"/><path d="M24 30h64v80a7 7 0 0 1-7 7H41a7 7 0 0 1-7-7V44z"/><rect class="d" x="20" y="18" width="72" height="12" rx="4"/><path class="k" d="M46 56h15M46 72h9M46 88h15"/>',
    "jigger": '<path d="M34 22h52L67 72H53z"/><path class="n" d="M53 72h14l14 45H39z"/>',
    "ly-dong": '<path d="M34 46h52l-6 65a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z"/><path class="n" d="M37 76h46l-3 35a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z"/><path class="k" d="M64 60h12M67 70h8"/>',
    "pheu": '<path d="M20 34l32 46v37h16V80l32-46z"/><ellipse class="n" cx="60" cy="34" rx="40" ry="10"/>',
    "pheu-loc": '<path class="k" d="M100 34h14"/><path d="M20 34l32 46v37h16V80l32-46z"/><path class="k" d="M40 54l14 20M54 52l10 26M80 54L66 74M66 52L56 78"/><ellipse class="n" cx="60" cy="34" rx="40" ry="10"/>',
    "thia-dong": '<path d="M54 74l42-52 11 9-42 52z"/><circle cx="42" cy="91" r="26"/><circle class="n" cx="42" cy="91" r="17"/>',
    "can": '<path d="M52 74h16v12H52z"/><rect class="n" x="18" y="60" width="84" height="14" rx="5"/><path d="M18 86h84l8 31H10z"/><rect class="d" x="42" y="95" width="36" height="13" rx="3"/>',
    "dong-ho": '<rect class="d" x="52" y="14" width="16" height="16" rx="3"/><circle cx="60" cy="73" r="44"/><circle class="n" cx="60" cy="73" r="32"/><path class="k" d="M60 73V52M60 73l13 9"/>',
    "nhiet-ke": '<path d="M56 60h8v52l-4 5-4-5z"/><circle cx="60" cy="38" r="28"/><circle class="n" cx="60" cy="38" r="19"/><path class="k" d="M60 38l9-9"/>',
    "binh-lac": '<path class="d" d="M50 12h20v16H50z"/><path class="n" d="M45 28h30l9 24H36z"/><path d="M34 52h52l-8 65H42z"/>',
    "thia-dai": '<path d="M57 38h6v62h-6z"/><ellipse class="n" cx="60" cy="25" rx="10" ry="15"/><path class="k" d="M57 54l6 5M57 66l6 5M57 78l6 5"/><rect class="d" x="53" y="99" width="14" height="18" rx="5"/>',
    "thia": '<path d="M56 52h8l5 65H51z"/><ellipse class="n" cx="60" cy="34" rx="17" ry="24"/>',
    "chay": '<rect x="52" y="12" width="16" height="76" rx="7"/><rect class="d" x="45" y="84" width="30" height="33" rx="6"/>',
    "ca-sua": '<path class="k" d="M84 46h11a9 9 0 0 1 9 9v26a14 14 0 0 1-14 14h-4"/><path d="M22 28h62l-3 14 5 68a7 7 0 0 1-7 7H39a7 7 0 0 1-7-7l5-66z"/><path class="n" d="M34 88h51l1 22a7 7 0 0 1-7 7H39a7 7 0 0 1-7-7z"/>',
    "cay-khuay": '<rect x="34" y="14" width="10" height="103" rx="5"/><rect class="n" x="55" y="14" width="10" height="103" rx="5"/><rect x="76" y="14" width="10" height="103" rx="5"/>',
    "may-danh-bot": '<path class="k" d="M60 66v38"/><rect x="45" y="12" width="30" height="54" rx="11"/><rect class="d" x="55" y="24" width="10" height="14" rx="5"/><ellipse class="n" cx="60" cy="108" rx="21" ry="9"/>',
    "phoi-long": '<path d="M60 80C22 62 28 12 60 12s38 50 0 68z"/><path class="k" d="M60 80C44 60 46 12 60 12s16 48 0 68zM60 12v66"/><rect class="d" x="53" y="78" width="14" height="39" rx="6"/>',
    "chawan": '<path d="M16 60c0 32 15 46 30 49v8h28v-8c15-3 30-17 30-49z"/><ellipse class="n" cx="60" cy="60" rx="44" ry="11"/>',
    "chasen": '<path d="M46 46h28c3 30 17 46 17 71H29c0-25 14-41 17-71z"/><path class="k" d="M53 50l-9 65M60 50v65M67 50l9 65"/><rect class="d" x="45" y="12" width="30" height="36" rx="5"/>',
    "kim": '<path class="k" d="M60 72v45"/><rect class="d" x="53" y="14" width="14" height="60" rx="6"/>',
    "binh-u": '<rect class="d" x="53" y="10" width="14" height="10" rx="3"/><rect class="n" x="30" y="19" width="60" height="13" rx="5"/><rect x="26" y="31" width="68" height="74" rx="8"/><rect class="n" x="32" y="105" width="56" height="12"/><path class="d" d="M52 82h16v8h-5v9h-6v-9h-5z"/><path class="k" d="M40 48v28"/>',
    "tui-loc": '<path d="M34 20h52l9 88a9 9 0 0 1-9 9H34a9 9 0 0 1-9-9z"/><path class="k" d="M33 34h54M42 48l36 54M60 48l26 38M78 48l-36 54M60 48L34 86"/>',
    "vot-vai": '<path d="M18 34c2 44 18 80 34 83c16-3 32-39 34-83z"/><ellipse class="n" cx="52" cy="34" rx="34" ry="10"/><rect class="d" x="86" y="30" width="28" height="8" rx="4"/>',
    "ray": '<path d="M12 72a34 38 0 0 0 68 0z"/><path class="k" d="M24 80l30 28M40 80l28 22M68 80l-30 28M54 80l-28 22"/><ellipse class="n" cx="46" cy="72" rx="34" ry="10"/><rect class="d" x="80" y="67" width="34" height="9" rx="4.500"/>',
    "phin": '<rect class="d" x="53" y="30" width="14" height="10" rx="4"/><rect class="n" x="32" y="40" width="56" height="12" rx="4"/><path d="M36 52h48v36H36z"/><rect class="n" x="20" y="88" width="80" height="9" rx="4"/><path d="M44 97h32v20H44z"/>',
    "hop-ba": '<path d="M22 52h76l-8 60a6 6 0 0 1-6 5H36a6 6 0 0 1-6-5z"/><rect class="d" x="14" y="44" width="92" height="13" rx="6"/>',
    "choi": '<rect x="52" y="10" width="16" height="54" rx="7"/><rect class="d" x="42" y="60" width="36" height="14" rx="3"/><path class="n" d="M42 74h36l7 43H35z"/><path class="k" d="M52 80l-3 35M60 80v35M68 80l3 35"/>',
    "chai": '<path d="M50 18h20v18c0 11 16 15 16 32v43a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6V68c0-17 16-21 16-32z"/><rect class="n" x="34" y="74" width="52" height="26"/><rect class="d" x="47" y="8" width="26" height="12" rx="3"/>',
    "binh-sot": '<path d="M53 34l5-24h4l5 24z"/><rect class="d" x="38" y="34" width="44" height="12" rx="3"/><rect x="32" y="46" width="56" height="71" rx="8"/><path class="n" d="M32 80h56v29a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8z"/>',
    "binh-bom": DAU_VOI + '<rect class="d" x="44" y="38" width="32" height="12" rx="3"/><rect x="30" y="50" width="60" height="67" rx="8"/><rect class="n" x="30" y="70" width="60" height="28"/>',
    "voi": DAU_VOI + '<rect class="d" x="42" y="38" width="36" height="13" rx="3"/><path class="n" d="M52 51h16v30H52z"/><path d="M56 81h8v36h-8z"/>',
    "gia": '<path class="d" d="M19 44h14v26H19zM41 44h14v26H41zM65 44h14v26H65zM87 44h14v26H87z"/><rect x="12" y="68" width="96" height="49" rx="5"/><path class="k" d="M37 68v49M60 68v49M83 68v49"/>',
    "khay-ngan": '<path class="n" d="M12 70l11-20h74l11 20z"/><rect x="10" y="70" width="100" height="47" rx="6"/><path class="k" d="M43 70v47M77 70v47"/>',
    "khay-inox": '<path d="M17 66h86l-6 46a6 6 0 0 1-6 5H29a6 6 0 0 1-6-5z"/><rect class="d" x="8" y="56" width="104" height="11" rx="5"/>',
    "nap": '<path class="k" d="M44 102v-9a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v9"/><rect class="n" x="8" y="101" width="104" height="16" rx="5"/>',
    "khay-cn": '<rect x="8" y="42" width="104" height="75" rx="13"/><rect class="n" x="18" y="52" width="84" height="55" rx="7"/>',
    "khay-tron": '<circle cx="60" cy="66" r="51"/><circle class="n" cx="60" cy="66" r="40"/>',
    "ke-ly": '<path class="n" d="M27 64l4-32h18l4 32zM67 64l4-32h18l4 32zM27 112l4-32h18l4 32zM67 112l4-32h18l4 32z"/><path class="k" d="M13 18v99M107 18v99M13 65h94M13 113h94"/>',
    "hop-ong-hut": '<path d="M40 14h9v50h-9zM56 8h9v56h-9zM72 14h9v50h-9z"/><rect class="n" x="26" y="54" width="68" height="63" rx="6"/>',
    "ong-dua": '<path d="M44 12h7v40h-7zM68 8h7v44h-7z"/><path d="M32 44v64c0 5 12 9 28 9s28-4 28-9V44"/><ellipse class="n" cx="60" cy="44" rx="28" ry="9"/>',
    "ro": '<path d="M16 60h88l-12 52a6 6 0 0 1-6 5H34a6 6 0 0 1-6-5z"/><path class="k" d="M20 78h80M24 96h72M40 62l6 54M60 62v54M80 62l-6 54"/><rect class="d" x="8" y="50" width="104" height="11" rx="5"/>',
    "xuc": '<path d="M10 108c0-28 10-44 28-44h36v53H20c-7 0-10-3-10-9z"/><path class="n" d="M10 108c0-28 10-44 28-44c-8 12-10 30-8 53H20c-7 0-10-3-10-9z"/><rect class="d" x="74" y="83" width="38" height="14" rx="7"/>',
    "kep": '<path d="M50 14h9c-14 34-17 64-12 103H35c-7-40 0-72 15-103zM70 14h-9c14 34 17 64 12 103h12c7-40 0-72-15-103z"/><rect class="d" x="46" y="9" width="28" height="14" rx="6"/>',
    "khuon": '<rect x="10" y="50" width="100" height="67" rx="9"/><g class="n"><circle cx="33" cy="70" r="10"/><circle cx="60" cy="70" r="10"/><circle cx="87" cy="70" r="10"/><circle cx="33" cy="97" r="10"/><circle cx="60" cy="97" r="10"/><circle cx="87" cy="97" r="10"/></g>',
    "va": '<path d="M66 90l22-78h10L76 94z"/><path d="M16 84h60a30 33 0 0 1-60 0z"/><ellipse class="n" cx="46" cy="84" rx="30" ry="8"/>',
    "muc-kem": '<circle class="n" cx="60" cy="36" r="26"/><path class="k" d="M36 36h48"/><rect x="51" y="60" width="18" height="57" rx="8"/><path class="k" d="M69 72h9a5 5 0 0 1 5 5v18"/>',
    "dao-song": '<rect class="d" x="34" y="30" width="52" height="17" rx="8"/><path d="M18 50h84v58l-7 9-7-9-7 9-7-9-7 9-7-9-7 9-7-9-7 9-7-9-7 9-7-9z"/>',
    "bao": '<path class="k" d="M34 24v18c0 13 12 21 26 21s26-8 26-21V24"/><rect class="n" x="28" y="14" width="64" height="12" rx="4"/><rect class="d" x="52" y="62" width="16" height="55" rx="8"/>',
    "kep-chanh": '<path d="M42 56l5 61h11V64zM78 56l-5 61H62V64z"/><circle cx="60" cy="38" r="28"/><circle class="n" cx="60" cy="38" r="18"/><path class="k" d="M60 20v36M44 30l32 16M76 30L44 46"/>',
    "nhip": '<path d="M55 10h10l20 107h-7L60 42 42 117h-7z"/>',
    "tam": '<path class="k" d="M36 38v79M60 30v87M84 38v79"/><g class="d"><circle cx="36" cy="29" r="10"/><circle cx="60" cy="20" r="10"/><circle cx="84" cy="29" r="10"/></g>',
    "lo-rac": '<rect x="32" y="44" width="56" height="73" rx="7"/><rect class="n" x="32" y="66" width="56" height="30"/><path class="d" d="M35 44V31a9 9 0 0 1 9-9h32a9 9 0 0 1 9 9v13z"/><path class="k" d="M50 33h.1M60 33h.1M70 33h.1"/>',
    "phoi-det": '<path class="n" d="M44 10h28a9 9 0 0 1 9 9v38a9 9 0 0 1-9 9H52c-9 0-14-10-14-26V16a6 6 0 0 1 6-6z"/><rect x="53" y="66" width="14" height="51" rx="7"/>',
    "bao-tay": '<path d="M40 106V84L22 64c-6-8 4-16 11-9l9 9V28c0-9 12-9 12 0v-9c0-9 12-9 12 0v9c0-9 12-9 12 0v10c0-8 11-8 11 0v44c0 11-5 15-7 24z"/><path class="k" d="M54 28v26M66 28v26M78 38v18"/><rect class="d" x="37" y="103" width="48" height="14" rx="4"/>',
    "khan": '<rect class="d" x="16" y="62" width="88" height="20" rx="9"/><rect class="n" x="16" y="80" width="88" height="20" rx="9"/><rect x="16" y="97" width="88" height="20" rx="9"/>',
    "cay-rua": '<rect x="55" y="66" width="10" height="51" rx="5"/><ellipse class="n" cx="60" cy="40" rx="22" ry="30"/><path class="k" d="M60 14v54M42 28l36 12M39 44l42 10M78 28L42 40M81 44L39 54"/>',
    "tham": '<rect x="6" y="66" width="108" height="51" rx="7"/><path class="k" stroke-dasharray="1 9" d="M20 80h82M20 92h82M20 104h82"/>',
    "thot": '<path d="M48 34V20a9 9 0 0 1 9-9h6a9 9 0 0 1 9 9v14h18a9 9 0 0 1 9 9v65a9 9 0 0 1-9 9H30a9 9 0 0 1-9-9V43a9 9 0 0 1 9-9z"/><circle class="n" cx="60" cy="24" r="4"/><path class="k" d="M36 52v48M60 48v56M84 52v48"/>',
    "ong-hut": '<path d="M32 117V46L20 24l10-6 13 25v74z"/><path class="n" d="M56 117V46L44 24l10-6 13 25v74z"/><path d="M80 117V46L68 24l10-6 13 25v74z"/>',
    "giay": '<ellipse cx="60" cy="101" rx="50" ry="15"/><ellipse cx="60" cy="92" rx="50" ry="15"/><ellipse class="n" cx="60" cy="83" rx="50" ry="15"/>',
    "che-ly": '<path d="M33 54h54l-7 63H40z"/><path class="n" d="M36 82h48l-4 35H40z"/><path class="d" d="M24 54c0-20 16-32 36-32s36 12 36 32z"/>',
    "chuong": '<circle class="n" cx="60" cy="50" r="8"/><path d="M20 98a40 40 0 0 1 80 0z"/><rect class="d" x="12" y="98" width="96" height="19" rx="6"/>',
    "cam-bill": '<path class="k" d="M60 12v94"/><path d="M34 62l50-6 3 32-50 6z"/><path class="k" d="M44 72l28-3M45 82l20-2"/><rect class="d" x="26" y="104" width="68" height="13" rx="6"/>',
    "thanh": '<path d="M18 72h24v34H18zM80 72h22v28H80z"/><path class="n" d="M48 72h26v45H48z"/><rect class="d" x="6" y="58" width="108" height="15" rx="5"/>'
  };

  // [có trong tên món (không dấu), hình]
  const CHON = [
    [/^tra |^luc tra/, "goi-tra"], [/^bot |^kem beo/, "tui"], [/^tran chau/, "hop-giay"], [/dong lon|ngam/, "lon"],
    [/^ca dong|^ca nhua pp/, "ca-dong"], [/^ca nhua|^ca danh kem/, "ca-nap"], [/^ca danh sua/, "ca-sua"],
    [/^ly dinh luong/, "jigger"], [/^ly dong/, "ly-dong"], [/^pheu loc/, "pheu-loc"], [/^pheu/, "pheu"], [/thia dong/, "thia-dong"],
    [/^can dien/, "can"], [/^dong ho/, "dong-ho"], [/^nhiet ke/, "nhiet-ke"], [/^binh lac/, "binh-lac"], [/barspoon/, "thia-dai"],
    [/^chay/, "chay"], [/^cay danh bot/, "cay-khuay"], [/^may danh bot/, "may-danh-bot"], [/^phoi danh/, "phoi-long"], [/chawan/, "chawan"],
    [/chasen/, "chasen"], [/^kim/, "kim"], [/^binh u/, "binh-u"], [/^tui loc/, "tui-loc"], [/^vot loc tra/, "vot-vai"], [/^vot|^ray/, "ray"],
    [/^phin/, "phin"], [/dap ba/, "hop-ba"], [/^choi/, "choi"], [/^chai/, "chai"], [/^binh sot|dung kem/, "binh-sot"],
    [/^binh bom|kem voi/, "binh-bom"], [/^voi/, "voi"], [/^gia dung/, "gia"], [/topping/, "khay-ngan"], [/^nap/, "nap"],
    [/chong truot tron/, "khay-tron"], [/chong truot|do thach/, "khay-cn"], [/dung ong hut/, "hop-ong-hut"], [/^khay/, "khay-inox"],
    [/^ke /, "ke-ly"], [/^ong dua/, "ong-dua"], [/^ro /, "ro"], [/^xuc/, "xuc"], [/^kep chanh/, "kep-chanh"], [/^kep/, "kep"],
    [/^khuon/, "khuon"], [/^va /, "va"], [/^muc kem/, "muc-kem"], [/^dao gon/, "dao-song"], [/bao dua|dao bao/, "bao"], [/^nhip/, "nhip"],
    [/^tam /, "tam"], [/^lo rac/, "lo-rac"], [/^phoi|cao kem/, "phoi-det"], [/^bao tay/, "bao-tay"], [/^khan/, "khan"], [/^cay rua/, "cay-rua"],
    [/^tham/, "tham"], [/^thia|^muong/, "thia"], [/^thot/, "thot"], [/^ong hut/, "ong-hut"], [/^giay/, "giay"], [/che mieng/, "che-ly"],
    [/^chuong/, "chuong"], [/^cay cam/, "cam-bill"], [/^thanh/, "thanh"]
  ];
  window.hinhCua = m => {
    const t = m.ten.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
    const ma = HINH[m.hinh] ? m.hinh : (CHON.find(c => c[0].test(t)) || [0, "hop-giay"])[1];
    return `<svg class="hinh" viewBox="0 0 120 120" aria-hidden="true" data-hinh="${ma}">${HINH[ma]}</svg>`;
  };
})();
