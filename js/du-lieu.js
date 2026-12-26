/*
  DANH MỤC HÀNG
  -------------
  Mỗi món là một dòng:  { ten, hieu, co: [[ma, "cỡ hoặc vị"], ...], anh, ghi }
    ten : tên món
    co  : các lựa chọn. Món chỉ có một loại thì để nhãn là "".
    anh : tên file trong images/hang (không cần đuôi .webp). Bỏ trống nếu chưa có ảnh.
    ghi : ghi chú ngắn, không bắt buộc.
    mau : true nếu ảnh chỉ là mẫu cùng loại, chưa phải ảnh chụp món ở cửa hàng. Web sẽ ghi "Ảnh minh họa".
          Khi đã thay bằng ảnh thật thì xóa chữ  mau: true  đi.
    hinh: tên hình minh họa khi chưa có ảnh, không bắt buộc. Bình thường web tự chọn theo tên món (xem js/hinh.js).
    hieu: thương hiệu, không bắt buộc. Nhiều hiệu thì viết ["Scarlett", "Unitech"].
          Danh sách thương hiệu trên web tự lập từ mục này.
  Nhóm nhiều món thì chia nhỏ trong "phan": [{ ma, ten, mon: [...] }]. Nút lọc và số món trên web tự lập từ đó.
  Muốn một món hiện thêm ở nhóm khác thì ghi mã của món vào "cung" của nhóm đó, ví dụ  cung: ["matcha-cozy"].
  "ma" không được trùng nhau. Mã số của dụng cụ là số thứ tự trong catalogue 4 trang trên Facebook.
*/
window.DANH_MUC = [
  {
    ma: "sua-bot", ten: "Sữa, kem béo và bột", anh: "bot-kem", hoi: true,
    phan: [
      { ma: "sua", ten: "Sữa và kem đặc", mon: [
        { ten: "Sữa tươi Happy Barn 3,8%", hieu: "Happy Barn", anh: "happy-barn", co: [["happy-barn", "Hộp 1 lít"]] },
        { ten: "Sữa tươi Mlekovita 3,5%", hieu: "Mlekovita", anh: "mlekovita", co: [["mlekovita", "Hộp 1 lít"]] },
        { ten: "Sữa tươi Western 3,8%", hieu: "Western", anh: "western", co: [["western", "Hộp 1 lít"]] },
        { ten: "Kem đặc có đường La Rosée", hieu: "La Rosée", anh: "la-rosee", co: [["la-rosee", "Lon 1 kg"]] }
      ] },
      { ma: "kem-beo", ten: "Kem béo", mon: [
        { ten: "Kem béo Frima Hàn Quốc", hieu: "Frima", anh: "frima-1kg", co: [["frima-1", "Túi 1 kg"], ["frima-25", "Bao 25 kg"]] },
        { ten: "Kem béo Kievit Vana Blanca 35C", hieu: "Kievit", anh: "vana-blanca", co: [["vana-blanca", "Túi 1 kg"]] },
        { ten: "Bột kem béo thực vật Luave MT35", hieu: "Luave", anh: "luave", co: [["luave-mt35", ""]] }
      ] },
      { ma: "bot", ten: "Bột pha và rau câu", mon: [
        { ten: "Bột matcha Cozy Barista", hieu: "Cozy", anh: "matcha-cozy", co: [["matcha-cozy", ""]] },
        { ten: "Bột matcha Xanh", hieu: "Xanh", anh: "matcha-xanh", co: [["matcha-xanh", ""]] },
        { ten: "Bột rau câu Con Cá Dẻo 3D", hieu: "Con Cá Dẻo", anh: "ca-deo", co: [["rau-cau-ca-deo", ""]] },
        { ten: "Bột rau câu Sóc Vàng", hieu: "Sóc Vàng", anh: "soc-vang", co: [["rau-cau-soc-vang", ""]] },
        { ten: "Bột chanh tươi Naita", hieu: "Naita", anh: "bot-chanh", co: [["bot-chanh", ""]] }
      ] }
    ]
  },
  {
    ma: "syrup", ten: "Syrup và sinh tố", anh: "syrup", hoi: true,
    phan: [{ mon: [
      { ten: "Syrup Torani", hieu: "Torani", anh: "torani", co: [["torani-dao", "Đào"], ["torani-vai", "Vải"], ["torani-dau", "Dâu"], ["torani-blue", "Blue Curaçao"], ["torani-khac", "Vị khác"]] },
      { ten: "Syrup Monin", hieu: "Monin", anh: "monin", co: [["monin", "Hỏi vị đang có"]] },
      { ten: "Sinh tố trái cây đóng chai", hieu: "Golden Farm", anh: "golden-farm", co: [["st-oi", "Ổi hồng"], ["st-chanh-day", "Chanh dây"], ["st-vai", "Vải"], ["st-kiwi", "Kiwi"], ["st-dau-tam", "Dâu tằm"], ["st-mam-xoi", "Mâm xôi"], ["st-khac", "Vị khác"]] }
    ] }]
  },
  {
    ma: "tra", ten: "Trà", anh: "tra", hoi: true,
    phan: [{ mon: [
      { ten: "Lục trà lài", hieu: "Hoàng Gia", anh: "luc-tra-lai", co: [["luc-tra-lai", ""]] },
      { ten: "Trà gạo rang Novia", hieu: "Novia", anh: "novia", co: [["novia-gao-rang", ""]] },
      { ten: "Trà đen", anh: "tra-den", mau: true, co: [["tra-den", ""]] }
    ], cung: ["matcha-cozy", "matcha-xanh"] }]
  },
  {
    ma: "mut", ten: "Mứt", anh: "mut", hoi: true,
    phan: [{ mon: [
      { ten: "Mứt Boduo", hieu: "Boduo", anh: "mut-dau", co: [["boduo-dau", "Dâu tây"], ["boduo-dua-luoi", "Dưa lưới"], ["boduo-xoai", "Xoài"]] },
      { ten: "Mứt cherry Boduo", hieu: "Boduo", anh: "mut-cherry", ghi: "Anh đào", co: [["mut-anh-dao", "Hũ 900 g"]] },
      { ten: "Mứt nho xanh Boduo", hieu: "Boduo", anh: "mut-nho-xanh", co: [["mut-nho-xanh", "Hũ 900 g"]] }
    ] }]
  },
  {
    ma: "topping", ten: "Topping", anh: "topping", hoi: true,
    phan: [
      { ma: "tran-chau", ten: "Trân châu", mon: [
        { ten: "Trân châu tươi Kun Han caramel", hieu: "Kun Han", anh: "kunhan-caramel", co: [["kunhan-caramel-1", "Hộp 1 kg"], ["kunhan-caramel-3", "Hộp 3 kg"]] },
        { ten: "Trân châu tươi Kun Han oolong", hieu: "Kun Han", anh: "kunhan-oolong", co: [["kunhan-oolong", "Hộp 1 kg"]] },
        { ten: "Trân châu", anh: "mh-tran-chau", co: [["mh-tran-chau", ""]] }
      ] },
      { ma: "trai-cay", ten: "Trái cây ngâm", mon: [
        { ten: "Đào ngâm Countree", hieu: "Countree", anh: "dao-countree", co: [["dao-countree", "Lon"]] },
        { ten: "Đào ngâm Boddob", hieu: "Boddob", anh: "dao-boddob", co: [["dao-boddob", "Lon"]] },
        { ten: "Nhãn ngâm đường Mochi", hieu: "Mochi", anh: "nhan-lon", co: [["nhan-lon", "Lon"]] }
      ] },
      { ma: "hat", ten: "Hạt thủy tinh, hạt nổ", mon: [
        { ten: "Hạt thủy tinh Popball", hieu: "Popball", anh: "popball", co: [["pop-dao", "Đào"], ["pop-viet-quat", "Việt quất"], ["pop-dau", "Dâu"], ["pop-sua-chua", "Sữa chua"]] },
        { ten: "Hạt nổ đóng lon ShuangFu", hieu: "ShuangFu", anh: "no-dau-do", co: [["no-dau-do", "Đậu đỏ"], ["no-yen-mach", "Yến mạch"], ["no-socola", "Sô cô la"], ["no-nep-cam", "Nếp cẩm"]] }
      ] },
      { ma: "xot", ten: "Đường đen và xốt", mon: [
        { ten: "Siro đường đen Tomoxi", hieu: "Tomoxi", anh: "mh-duong-den", co: [["mh-duong-den", ""]] },
        { ten: "Xốt mì cay", anh: "mh-mi-cay", co: [["mh-mi-cay", ""]] }
      ] }
    ]
  },
  {
    ma: "dung-cu", ten: "Dụng cụ pha chế", anh: "dung-cu",
    phan: [
      { ma: "dong-do", ten: "Đong và đo", mon: [
        { ten: "Ca đong Vitlab", hieu: "Vitlab", anh: "vitlab", co: [[23, "50 ml"], [24, "100 ml"], [25, "250 ml"], [26, "500 ml"], [27, "1 lít"], [28, "2 lít"], [29, "3 lít"], [30, "5 lít"]] },
        { ten: "Ca đong nhựa PP vạch đen", anh: "dc-31", mau: true, ghi: "Mẫu mới", co: [[31, "100 ml"], [32, "250 ml"], [33, "500 ml"], [34, "1 lít"], [35, "2 lít"]] },
        { ten: "Ca đong nhựa PC chịu nhiệt", anh: "dc-38", mau: true, co: [[38, "2,4 lít"], [39, "3,5 lít"], [40, "5 lít"]] },
        { ten: "Ca nhựa nắp trắng", anh: "dc-36", mau: true, co: [[36, "2,5 lít"], [37, "3,5 lít"]] },
        { ten: "Ly định lượng inox", anh: "dc-125", mau: true, co: [[125, "15-30 ml"], [126, "20-40 ml"]] },
        { ten: "Ly định lượng nhựa", anh: "dc-127", mau: true, co: [[127, "20-40 ml"]] },
        { ten: "Ly đong cà phê inox có vạch", anh: "dc-128", mau: true, co: [[128, "100 ml"]] },
        { ten: "Phễu đong nhựa", anh: "dc-139", mau: true, co: [[139, "100 ml"]] },
        { ten: "Bộ thìa đong", anh: "dc-21", mau: true, co: [[21, "Inox, 4 thìa"], [22, "Nhựa màu, 5 thìa"]] },
        { ten: "Thìa đong bột loại dày", anh: "dc-164", mau: true, co: [[164, ""]] },
        { ten: "Cân điện tử B05", anh: "dc-198", co: [[198, ""]] },
        { ten: "Cân điện tử Time Scale MSK 07", hieu: "Time Scale", anh: "can-msk07", ghi: "Màu đen", co: [[199, "5 kg"]] },
        { ten: "Cân điện tử chống nước C136", anh: "dc-200", ghi: "Dùng sạc và pin", co: [[200, "5 kg"]] },
        { ten: "Đồng hồ bấm giờ", anh: "dc-65", mau: true, co: [[65, "Đen"], [66, "Trắng"]] },
        { ten: "Nhiệt kế", anh: "dc-131", co: [[131, "Điện tử TP300"], [132, "Điện tử"], [133, "Cơ W5100, 20 cm"]] }
      ] },
      { ma: "lac-danh", ten: "Lắc, khuấy và đánh bọt", mon: [
        { ten: "Bình lắc Boston inox 1 đáy", anh: "dc-10", mau: true, co: [[10, "750/600 ml"]] },
        { ten: "Bình lắc inox", anh: "dc-11", mau: true, co: [[11, "350 ml"], [12, "550 ml"], [13, "750 ml"]] },
        { ten: "Bình lắc nhựa", anh: "dc-14", mau: true, co: [[14, "350 ml"], [15, "530 ml"], [16, "700 ml"], [130, "Nắp rời"]] },
        { ten: "Thìa barspoon 2 đầu", anh: "dc-163", mau: true, co: [[163, "32 cm"]] },
        { ten: "Chày bar", anh: "dc-53", mau: true, co: [[53, "Dài 24,5 cm"], [54, "Ngắn 20 cm"]] },
        { ten: "Ca đánh sữa inox vạch nổi", anh: "dc-43", mau: true, co: [[43, "350 ml"], [42, "600 ml"]] },
        { ten: "Ca đánh kem có nắp", anh: "dc-41", mau: true, co: [[41, "2,5 lít"]] },
        { ten: "Cây đánh bọt cà phê", anh: "dc-46", mau: true, co: [[46, "Nhựa, túi 20 cây"], [47, "Thân inox, túi 20 cây"]] },
        { ten: "Máy đánh bọt cà phê sạc điện 2 đầu", anh: "dc-201", mau: true, co: [[201, ""]] },
        { ten: "Máy đánh bọt sạc pin QN 07", hieu: "QN", anh: "dc-202", mau: true, ghi: "Mẫu mới", co: [[202, ""]] },
        { ten: "Máy đánh trứng cầm tay Scarlett HE133", hieu: "Scarlett", anh: "scarlett", co: [[203, ""]] },
        { ten: "Máy đánh trứng cầm tay Unitech HU3110", hieu: "Unitech", anh: "unitech", co: [[204, ""]] },
        { ten: "Phới đánh trứng inox", anh: "dc-146", mau: true, co: [[146, "25 cm"], [147, "30 cm"], [148, "40 cm"]] },
        { ten: "Bộ chawan đánh matcha 4 món", anh: "dc-3", mau: true, ghi: "Màu xanh lá", co: [[3, ""]] },
        { ten: "Chổi chasen đánh matcha", anh: "chasen-2", mau: true, co: [[55, ""]] },
        { ten: "Kim vẽ latte", anh: "dc-83", mau: true, co: [[83, ""]] }
      ] },
      { ma: "u-loc", ten: "Ủ, lọc trà và cà phê", mon: [
        { ten: "Bình ủ trà", anh: "dc-194", mau: true, co: [[194, "6 lít"], [195, "8 lít"], [196, "10 lít"], [197, "12 lít"]] },
        { ten: "Túi lọc trà không nút", anh: "dc-172", mau: true, ghi: "Túi 10 cái", co: [[172, "Số 4, 20 × 30 cm"], [173, "Số 5, 25 × 35 cm"], [174, "Số 6, 30 × 40 cm"]] },
        { ten: "Vợt lọc trà cỡ trung", anh: "dc-175", mau: true, co: [[175, "Vòng inox 18,5 cm"], [176, "Túi vải"]] },
        { ten: "Phễu lọc trà inox", anh: "dc-142", mau: true, co: [[142, "14,5 cm"], [141, "2 lớp inox 304, 30 cm"]] },
        { ten: "Vợt lọc chanh đáy tròn", anh: "dc-184", mau: true, co: [[184, "8 cm"], [185, "10 cm"], [186, "12 cm"], [187, "16 cm"]] },
        { ten: "Rây lọc inox 2 tai", anh: "dc-188", mau: true, co: [[188, "20 cm"], [189, "25 cm"]] },
        { ten: "Rây lọc mịn tay cầm nhựa", anh: "dc-190", mau: true, co: [[190, "200"]] },
        { ten: "Phin nhôm", anh: "dc-144", mau: true, co: [[144, "250 g"], [145, "500 g"]] },
        { ten: "Phin cá nhân không chữ", anh: "dc-143", mau: true, co: [[143, ""]] },
        { ten: "Khay đập bã cà phê inox sâu", anh: "dc-101", mau: true, co: [[101, "15 cm"]] },
        { ten: "Chổi quét bột cà phê", anh: "dc-57", mau: true, co: [[57, ""]] },
        { ten: "Chổi vệ sinh máy cà phê", anh: "dc-59", mau: true, co: [[59, ""]] }
      ] },
      { ma: "chai-voi", ten: "Chai, bình và vòi bơm", mon: [
        { ten: "Chai siro tròn vạch nổi", anh: "dc-50", mau: true, co: [[50, "360 ml"], [51, "480 ml"], [52, "680 ml"], [49, "1 lít"]] },
        { ten: "Bình sốt vuông QN", hieu: "QN", anh: "dc-20", mau: true, ghi: "Mẫu mới", co: [[20, "600 ml"], [19, "1 lít"]] },
        { ten: "Bình bơm nhựa trong", anh: "dc-17", mau: true, co: [[17, "1,6 lít"]] },
        { ten: "Bình bơm mứt vòi 10 cc", anh: "dc-18", mau: true, co: [[18, ""]] },
        { ten: "Bình nhựa đựng kem có lò xo", anh: "dc-9", mau: true, co: [[9, ""]] },
        { ten: "Bình đựng nước Lock&Lock", hieu: "Lock&Lock", anh: "locklock", co: [[4, "900 ml"], [6, "1 lít"], [5, "1,5 lít"], [7, "2,1 lít"], [8, "2,6 lít"]] },
        { ten: "Vòi siro Monin đa dụng", anh: "dc-181", mau: true, ghi: "Không logo", co: [[181, ""]] },
        { ten: "Vòi bơm Torani", hieu: "Torani", anh: "dc-182", mau: true, ghi: "Màu đen, mẫu mới", co: [[182, ""]] },
        { ten: "Vòi bơm đường", anh: "dc-180", mau: true, co: [[180, ""]] },
        { ten: "Vòi bơm sữa đặc 10 cc có khóa", anh: "dc-183", mau: true, co: [[183, ""]] },
        { ten: "Hộp đựng sữa đặc kèm vòi", anh: "dc-76", mau: true, co: [[76, "1,5 lít"]] },
        { ten: "Giá đựng bình bơm siro", anh: "dc-69", mau: true, co: [[69, "4 ngăn"]] }
      ] },
      { ma: "hop-khay", ten: "Hộp, khay và kệ", mon: [
        { ten: "Hộp nhựa đựng topping", anh: "dc-81", mau: true, co: [[81, "5 ngăn"], [82, "6 ngăn"]] },
        { ten: "Khay inox topping nắp nhựa", anh: "dc-113", mau: true, co: [[113, "6 ngăn"], [114, "8 ngăn"]] },
        { ten: "Khay inox cao 10 cm", anh: "dc-103", mau: true, co: [[103, "1/2"], [104, "1/3"], [105, "1/4"], [106, "1/6"], [107, "1/9"]] },
        { ten: "Nắp khay inox", anh: "dc-108", mau: true, co: [[108, "1/2"], [109, "1/3"], [110, "1/4"], [111, "1/6"], [112, "1/9"]] },
        { ten: "Khay inox cạn", anh: "dc-122", mau: true, co: [[122, "33 × 19 cm"]] },
        { ten: "Hộp thực phẩm Lock Pack", hieu: "Lock Pack", anh: "lock-pack", co: [[77, "750 ml"], [78, "1,1 lít"], [79, "1,7 lít"], [80, "2,6 lít"]] },
        { ten: "Hộp thực phẩm khô Matsu Lock", hieu: "Matsu Lock", anh: "matsu", ghi: "Không kèm vòi", co: [[74, "1,6 lít"]] },
        { ten: "Khay chống trượt chữ nhật Cherry", hieu: "Cherry", anh: "dc-95", mau: true, co: [[95, "26 × 36 cm"], [96, "30 × 40 cm"], [97, "36 × 46 cm"]] },
        { ten: "Khay chống trượt tròn Cherry", hieu: "Cherry", anh: "dc-98", mau: true, co: [[98, "30 cm"], [99, "35 cm"], [100, "40 cm"]] },
        { ten: "Kệ úp ly cốc", anh: "dc-85", mau: true, co: [[85, "2 ngăn đứng"], [86, "4 ngăn đứng"], [87, "4 ngăn xoay"]] },
        { ten: "Kệ nhựa nghiêng đựng ly", anh: "dc-84", mau: true, co: [[84, "4 ngăn"]] },
        { ten: "Khay đựng ống hút chữ nhật", anh: "dc-102", mau: true, co: [[102, ""]] },
        { ten: "Ống đũa inox trơn", anh: "dc-137", mau: true, co: [[137, "10 × 15 cm"]] },
        { ten: "Rổ inox sâu", anh: "dc-152", mau: true, co: [[152, "26 cm"], [153, "30 cm"]] },
        { ten: "Rổ lưới inox chữ nhật", anh: "dc-154", mau: true, co: [[154, "21 × 29 cm"], [155, "27 × 37 cm"]] }
      ] },
      { ma: "da-topping", ten: "Đá, topping và trang trí", mon: [
        { ten: "Xúc đá inox", anh: "dc-191", mau: true, ghi: "Hộp 12 cái", co: [[191, "Nhỏ, số 5"], [192, "Trung, số 4"], [193, "Lớn, số 3"]] },
        { ten: "Kẹp đá 19 cm loại mỏng", anh: "dc-90", mau: true, ghi: "Bó 5 cái", co: [[90, ""]] },
        { ten: "Khuôn đá bi", anh: "dc-119", mau: true, co: [[119, "63 viên, 2,5 cm"], [118, "20 viên, 3,5 cm"], [120, "33 viên"]] },
        { ten: "Vợt múc topping cán dài", anh: "dc-179", mau: true, co: [[179, "Nhỏ, 27 cm"]] },
        { ten: "Vá inox KU1500", anh: "dc-178", mau: true, co: [[178, "Vá liền, 25 cm"], [177, "Vá lỗ, 25 cm"]] },
        { ten: "Múc kem inox dạng bóp", anh: "dc-129", mau: true, co: [[129, "Nhỏ, 24 × 5 cm"]] },
        { ten: "Khay nhựa đổ thạch", anh: "dc-115", mau: true, co: [[115, "Nhỏ"], [116, "Trung"], [117, "Lớn"]] },
        { ten: "Dao gợn sóng cắt thạch", anh: "dc-62", mau: true, co: [[62, ""]] },
        { ten: "Dụng cụ bào dừa cán inox", anh: "dc-68", mau: true, co: [[68, ""]] },
        { ten: "Kẹp chanh", anh: "dc-88", mau: true, co: [[88, "Cao cấp, cỡ nhỏ"], [89, "Inox 21 cm"]] },
        { ten: "Kẹp gắp thức ăn oval", anh: "dc-91", mau: true, co: [[91, "13 cm, loại dày"], [92, "18 cm"], [93, "24 cm"]] },
        { ten: "Nhíp decor", anh: "dc-134", mau: true, co: [[134, "Thẳng 20 cm"], [135, "Thẳng 25 cm"], [136, "Cong 20 cm"]] },
        { ten: "Tăm trang trí", anh: "dc-156", mau: true, co: [[156, "Đầu nút thắt"], [157, "Đầu trái tim"], [158, "Đầu xoắn tròn"]] },
        { ten: "Lọ rắc cacao nắp đục", anh: "dc-123", mau: true, ghi: "Hộp 10 cái", co: [[123, "Nhỏ, 6 × 8 cm"], [124, "Trung, 7 × 9 cm"]] }
      ] },
      { ma: "lam-banh", ten: "Làm bánh", mon: [
        { ten: "Phới silicon", anh: "dc-149", mau: true, co: [[149, "Vét kem 28 cm"], [151, "42 cm"]] },
        { ten: "Chổi quét", anh: "dc-56", mau: true, co: [[56, "Silicon 21 cm"], [58, "Cán nhựa vàng 2,5 cm"]] },
        { ten: "Phễu rót bột làm bánh", anh: "dc-140", mau: true, co: [[140, "10 mm"]] },
        { ten: "Khuôn silicon dấu chân thú cưng", anh: "dc-121", mau: true, co: [[121, "10 ô"]] },
        { ten: "Cây cào kem", anh: "dc-45", mau: true, ghi: "Màu trắng", co: [[45, "18 cm"]] }
      ] },
      { ma: "quay-ve-sinh", ten: "Quầy và vệ sinh", mon: [
        { ten: "Bao tay nitrile size S, M, L", anh: "dc-1", mau: true, co: [[1, "Đen"], [2, "Trắng"]] },
        { ten: "Khăn lau microfiber", anh: "dc-94", mau: true, ghi: "Xám, dương, nâu, lá", co: [[94, "30 × 30 cm"]] },
        { ten: "Cây rửa ly cốc 7 màu", anh: "dc-48", mau: true, co: [[48, ""]] },
        { ten: "Thảm bar", anh: "dc-161", mau: true, co: [[161, "8 × 60 cm"], [159, "30 × 45 cm"], [160, "30 × 60 cm"]] },
        { ten: "Thìa cà phê inox", anh: "dc-165", mau: true, co: [[165, "Dài 18 cm, bó 10"], [166, "Ngắn 13,5 cm, bó 10"], [167, "19,5 cm"], [168, "Nhọn 23,7 cm"]] },
        { ten: "Muỗng cà phê kiểu Thái M73", anh: "dc-169", mau: true, ghi: "Đen hoặc màu", co: [[169, "Túi 10 cái"]] },
        { ten: "Thớt tre kháng khuẩn", anh: "dc-170", mau: true, co: [[170, "20 × 30 cm"], [171, "24 × 34 cm"]] },
        { ten: "Dao Kiwi đen cán trung", hieu: "Kiwi", anh: "dao-kiwi", co: [[63, "25 × 3,5 cm"], [64, "28 × 3,8 cm"]] },
        { ten: "Dao bào 3 lưỡi cán xanh", anh: "dc-61", mau: true, co: [[61, ""]] },
        { ten: "Ống hút nóng", anh: "dc-138", mau: true, co: [[138, "Bịch 25 túi"]] },
        { ten: "Giấy chống tràn 14 cm", anh: "dc-71", mau: true, co: [[71, "Túi 500 tờ"]] },
        { ten: "Dụng cụ che miệng ly", anh: "dc-67", mau: true, co: [[67, ""]] },
        { ten: "Chuông phục vụ nhỏ", anh: "dc-60", mau: true, co: [[60, ""]] },
        { ten: "Cây cắm hóa đơn", anh: "dc-44", mau: true, co: [[44, ""]] },
        { ten: "Thanh kẹp bill", anh: "dc-162", mau: true, co: [[162, "60 cm"]] },
        { ten: "Ghế cao Duy Tân 812", hieu: "Duy Tân", anh: "ghe-812", co: [[72, ""]] }
      ] }
    ]
  }
];
