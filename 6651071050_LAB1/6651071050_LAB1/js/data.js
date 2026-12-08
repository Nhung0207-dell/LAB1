/* Dữ liệu mẫu cho website Mộc Handmade (tự tạo, không lấy từ Ogani) */
const CATEGORIES = [
  { id: 'nen',   name: 'Nến & xà phòng',   img: 'images/categories/cat-1.svg' },
  { id: 'len',   name: 'Len & móc',        img: 'images/categories/cat-2.svg' },
  { id: 'decor', name: 'Gốm & trang trí',  img: 'images/categories/cat-3.svg' },
  { id: 'trangsuc', name: 'Trang sức',     img: 'images/categories/cat-4.svg' },
  { id: 'giay',  name: 'Giấy & thiệp',     img: 'images/categories/cat-5.svg' }
];

const PRODUCTS = [
  { id: 1,  name: 'Nến thơm sáp đậu nành',   cat: 'nen',   price: 189000, old: 229000, rating: 5, sold: 320, stock: 40, material: 'Sáp đậu nành, tinh dầu oải hương', size: 'Hũ thủy tinh 200g', weight: '0.3 kg',
    desc: 'Nến thơm làm thủ công từ sáp đậu nành nguyên chất, cháy sạch và lâu (khoảng 45 giờ). Hương oải hương dịu nhẹ giúp thư giãn sau một ngày dài.' },
  { id: 2,  name: 'Gấu len móc Amigurumi',   cat: 'len',   price: 249000, old: null,   rating: 5, sold: 210, stock: 15, material: 'Len cotton milk mềm, bông gòn', size: 'Cao 25 cm', weight: '0.15 kg',
    desc: 'Gấu len được móc tay từng mũi, nhồi bông gòn an toàn, thích hợp làm quà tặng sinh nhật hoặc trang trí góc học tập.' },
  { id: 3,  name: 'Túi tote vải canvas thêu',cat: 'len',   price: 159000, old: 199000, rating: 4, sold: 180, stock: 30, material: 'Vải canvas dày, chỉ thêu', size: '35 x 40 cm', weight: '0.25 kg',
    desc: 'Túi tote canvas bền đẹp với họa tiết thêu tay độc bản. Đựng vừa laptop 14 inch, sách vở và đồ dùng hằng ngày.' },
  { id: 4,  name: 'Bình gốm men xanh',       cat: 'decor', price: 329000, old: null,   rating: 5, sold: 95,  stock: 12, material: 'Gốm Bát Tràng, men lam', size: 'Cao 22 cm', weight: '0.9 kg',
    desc: 'Bình gốm nặn tay và tráng men xanh lam, mỗi chiếc có đường vân khác nhau. Rất hợp để cắm hoa khô.' },
  { id: 5,  name: 'Vòng tay hạt gỗ & đá',    cat: 'trangsuc', price: 99000, old: 129000, rating: 4, sold: 410, stock: 60, material: 'Hạt gỗ, đá tự nhiên, dây thun', size: 'Size 16 - 18 cm', weight: '0.03 kg',
    desc: 'Vòng tay phối hạt gỗ và đá màu sắc tươi vui, đeo thoải mái, có thể đặt theo size cổ tay.' },
  { id: 6,  name: 'Thiệp pop-up hoa giấy',   cat: 'giay',  price: 45000,  old: null,   rating: 5, sold: 560, stock: 100, material: 'Giấy mỹ thuật 250gsm', size: '15 x 20 cm', weight: '0.05 kg',
    desc: 'Thiệp 3D mở ra là bông hoa nổi. Dùng để tặng sinh nhật, 8/3, 20/10 hay lời cảm ơn thầy cô.' },
  { id: 7,  name: 'Đèn lồng giấy trang trí', cat: 'decor', price: 119000, old: 149000, rating: 4, sold: 140, stock: 25, material: 'Giấy dó, khung tre', size: 'Đường kính 30 cm', weight: '0.2 kg',
    desc: 'Đèn lồng khung tre bọc giấy dó, ánh sáng ấm áp, trang trí quán cà phê, phòng ngủ hay dịp Tết Trung thu.' },
  { id: 8,  name: 'Tranh thêu tay hoa cúc',  cat: 'len',   price: 279000, old: null,   rating: 5, sold: 70,  stock: 8,  material: 'Vải lanh, chỉ thêu DMC, khung gỗ', size: 'Khung tròn 20 cm', weight: '0.18 kg',
    desc: 'Tranh thêu tay hoa cúc trong khung gỗ tròn, đường kim tỉ mỉ, treo tường hoặc đặt trên kệ đều đẹp.' },
  { id: 9,  name: 'Set xà phòng thiên nhiên',cat: 'nen',   price: 135000, old: 165000, rating: 5, sold: 300, stock: 50, material: 'Dầu dừa, dầu oliu, tinh dầu', size: '3 bánh x 80g', weight: '0.27 kg',
    desc: 'Bộ 3 bánh xà phòng handmade: hoa hồng, bạc hà và chanh sả. Dịu nhẹ với da, không paraben.' },
  { id: 10, name: 'Bó hoa len bất tử',       cat: 'len',   price: 175000, old: null,   rating: 5, sold: 260, stock: 20, material: 'Len sợi mềm, dây thép bọc', size: 'Bó 5 bông, cao 30 cm', weight: '0.2 kg',
    desc: 'Bó hoa móc bằng len không bao giờ héo, là món quà ý nghĩa cho người thân và bạn bè.' },
  { id: 11, name: 'Móc khóa trái tim da',    cat: 'trangsuc', price: 59000, old: 79000, rating: 4, sold: 480, stock: 80, material: 'Da PU, khóa kim loại', size: '5 x 8 cm', weight: '0.02 kg',
    desc: 'Móc khóa da khâu tay, có thể khắc tên theo yêu cầu. Nhỏ gọn, bền đẹp.' },
  { id: 12, name: 'Giỏ mây đan tay',         cat: 'decor', price: 215000, old: null,   rating: 4, sold: 130, stock: 18, material: 'Mây tre đan', size: '30 x 28 cm', weight: '0.5 kg',
    desc: 'Giỏ mây đan thủ công của làng nghề, dùng đựng đồ, trang trí hoặc làm giỏ đi picnic.' }
];

const POSTS = [
  { id: 1, title: 'Cách chăm sóc tranh thêu tay để bền màu', date: '12/10/2026', cat: 'Mẹo hay', img: 'images/blog/blog-1.svg',
    summary: 'Treo tránh ánh nắng trực tiếp, lau bụi bằng cọ mềm và tuyệt đối không giặt máy.',
    body: ['Tranh thêu tay làm từ chỉ cotton và vải lanh nên rất nhạy cảm với ánh nắng và độ ẩm. Bạn nên treo tranh ở nơi thoáng mát, tránh cửa sổ hướng tây.', 'Khi bụi bám, dùng cọ lông mềm quét nhẹ theo chiều chỉ. Nếu bị bẩn, thấm nước ấm pha ít xà phòng trung tính rồi để khô tự nhiên.', 'Cuối cùng hãy kiểm tra khung gỗ sau mỗi mùa mưa để tránh mối mọt.'] },
  { id: 2, title: 'Làm xà phòng handmade tại nhà trong 5 bước', date: '03/10/2026', cat: 'Hướng dẫn', img: 'images/blog/blog-2.svg',
    summary: 'Chỉ với dầu dừa, dầu oliu và tinh dầu bạn đã có bánh xà phòng thơm mát.',
    body: ['Chuẩn bị dầu dừa, dầu oliu, xút và nước cất theo đúng tỉ lệ, đeo găng tay và kính bảo hộ.', 'Hòa xút với nước, trộn đều với hỗn hợp dầu đến khi sánh nhẹ rồi thêm tinh dầu.', 'Đổ khuôn, ủ ấm 24 giờ và để xà phòng "ngấu" khoảng 4 tuần trước khi sử dụng.'] },
  { id: 3, title: 'Gợi ý quà tặng handmade cho dịp 20/11', date: '28/09/2026', cat: 'Quà tặng', img: 'images/blog/blog-3.svg',
    summary: 'Thiệp pop-up, bó hoa len và nến thơm là bộ ba quà tặng thầy cô được yêu thích.',
    body: ['Quà handmade thể hiện tấm lòng nên luôn có giá trị đặc biệt. Bạn có thể kết hợp một thiệp pop-up với bó hoa len để tạo thành set quà trọn vẹn.', 'Nếu ngân sách khoảng 200.000đ, nến thơm sáp đậu nành là lựa chọn an toàn, sang trọng và dễ dùng.'] },
  { id: 4, title: 'Len cotton hay len sữa: nên chọn loại nào?', date: '20/09/2026', cat: 'Mẹo hay', img: 'images/blog/blog-4.svg',
    summary: 'So sánh độ mềm, độ co giãn và giá thành để chọn đúng loại len cho từng sản phẩm.',
    body: ['Len cotton thấm hút tốt, hợp làm túi, khăn lau hay đồ dùng nhà bếp. Len sữa mềm mịn nên phù hợp làm thú bông và đồ cho em bé.', 'Khi mới học móc, bạn nên chọn len sợi trung bình (size 4) vì dễ nhìn mũi và ít bị tuột.'] },
  { id: 5, title: 'Trang trí góc làm việc với đèn lồng giấy', date: '11/09/2026', cat: 'Trang trí', img: 'images/blog/blog-5.svg',
    summary: 'Ánh sáng vàng ấm từ đèn lồng giúp góc học tập trở nên dễ chịu hơn rất nhiều.',
    body: ['Đặt đèn lồng ở góc bàn hoặc treo trên kệ sách để tạo điểm nhấn. Kết hợp với cây xanh mini và gốm men để căn phòng có phong cách Nhật - Việt.', 'Hãy chọn bóng LED nhiệt độ màu 2700K để vừa sáng vừa an toàn cho giấy dó.'] },
  { id: 6, title: 'Câu chuyện làng nghề đan mây tre Phú Vinh', date: '01/09/2026', cat: 'Câu chuyện', img: 'images/blog/blog-6.svg',
    summary: 'Những nghệ nhân lớn tuổi vẫn giữ nhịp đan quen thuộc để tạo ra từng chiếc giỏ mây.',
    body: ['Làng nghề Phú Vinh có hơn 300 năm lịch sử. Mỗi chiếc giỏ phải qua các công đoạn chẻ tre, vót nan, phơi khô, nhuộm và đan thủ công.', 'Mộc Handmade hợp tác trực tiếp với các hộ gia đình trong làng để sản phẩm đến tay bạn với giá công bằng.'] }
];

const COUPONS = { 'MOC10': 0.10, 'HANDMADE20': 0.20 };
