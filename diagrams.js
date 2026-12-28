/* One diagram per product and service, drawn in code. Canvas is 380 units wide.
   Text is 'English|Tiếng Việt'. b = box, t = free text, l = line, row / flow = evenly spaced boxes. */
const diagram = (() => {
let L, h, s;
const tr = x => { const p = x.split('|'); return p[L] === undefined ? p[0] : p[L]; };
const b = (x, y, w, ht, tx, c = '', sub) => { h += `<div class="b ${c}" style="--x:${x};--y:${y};--w:${w};--t:${ht}"><span>${tr(tx)}${sub ? `<small>${tr(sub)}</small>` : ''}</span></div>`; };
const t = (x, y, w, tx, c = '') => b(x, y, w, 16, tx, 't ' + c);
const l = (d, c = 'a') => { s += `<path d="${d}" class="${c}"/>`; };
const n = (x, y, i) => b(x - 9, y - 9, 18, 18, String(i), 'nm');
const row = (y, ht, a, c = '', x = 10, w = 360, g = 8) => { const k = (w - g * (a.length - 1)) / a.length; a.forEach((v, i) => b(x + i * (k + g), y, k, ht, v, c)); return a.map((_, i) => x + i * (k + g) + k / 2); };
const flow = (y, ht, a, c = '', x = 10, w = 360, g = 18) => { const m = row(y, ht, a, c, x, w, g), k = (w - g * (a.length - 1)) / a.length; m.slice(1).forEach(q => l(`M${q - k / 2 - g + 1} ${y + ht / 2}H${q - k / 2 - 2}`)); return m; };
const down = (xs, y1, y2, c) => xs.forEach(x => l(`M${x} ${y1}V${y2}`, c));

const D = {
commerce: [402, () => {
  const m = row(0, 34, ['Web|Web', 'App|Ứng dụng'], 'g', 10, 236); b(254, 0, 116, 34, 'New channel|Kênh bán mới', 'd'); down([...m, 312], 36, 56);
  b(0, 58, 380, 178, 'Lex-Commerce', 'f o1');
  flow(86, 46, ['Catalogue|Danh mục', 'Cart|Giỏ hàng', 'Payment|Thanh toán', 'Order|Đơn hàng'], 'o', 12, 356, 16);
  b(12, 160, 176, 62, 'Promotions & offers|Khuyến mãi & ưu đãi', '', 'Discounts, vouchers, gifts by customer group|Giảm giá, mã, quà theo nhóm khách'); l('M144 158V135');
  b(204, 160, 164, 62, 'Payment & delivery|Thanh toán & vận chuyển', '', 'Multiple methods|Nhiều phương thức'); l('M236 158V135');
  l('M95 238V262', 'a2'); l('M285 238V262', 'a2');
  b(0, 264, 380, 72, 'Shared data|Dữ liệu dùng chung', 'f'); row(290, 34, ['Products|Sản phẩm', 'Stock|Tồn kho', 'Pricing|Giá', 'Orders|Đơn hàng'], 'g', 12, 356);
  l('M190 338V362', 'a2'); b(70, 364, 240, 36, 'Physical stores|Cửa hàng', 'k'); }],
loyalty: [404, () => {
  b(120, 0, 140, 50, 'Purchase|Mua hàng', 'g', 'In store or online|Cửa hàng, trực tuyến');
  b(246, 112, 134, 66, 'Earn points|Tích điểm', 'g', 'Earning & redemption rules|Quy tắc tích, đổi quà');
  b(120, 238, 140, 50, 'Member tier|Xét hạng', 'g', 'Flexible tier rules|Quy tắc linh hoạt');
  b(0, 112, 134, 66, 'Matched offers|Ưu đãi phù hợp', 'g', 'By behaviour & value|Theo hành vi, giá trị');
  l('M262 25C300 25 313 60 313 108', 'a ol'); l('M313 180C313 230 300 263 264 263', 'a ol'); l('M118 263C80 263 67 230 67 182', 'a ol'); l('M67 110C67 60 80 25 116 25', 'a ol');
  b(142, 100, 96, 90, 'One member record|Một hồ sơ thành viên', 'o');
  b(0, 306, 184, 98, 'Customer app|Ứng dụng khách hàng', 'tp', 'Member wallet, transactions, offers, notifications|Ví thành viên, lịch sử giao dịch, ưu đãi, thông báo');
  b(196, 306, 184, 98, 'Programme performance|Hiệu quả chương trình', 'tp', 'Enrolment, repeat purchase, lifetime value|Tỷ lệ tham gia, tần suất mua lại, giá trị vòng đời'); }],
customer: [412, () => {
  const m = row(0, 42, ['Sales|Bán hàng', 'Membership|Thành viên', 'Service|Dịch vụ', 'Digital|Tương tác số'], 'g'); m.forEach(x => l(`M${x} 44V54H190V70`, 'p')); l('M190 56V72');
  b(60, 74, 260, 30, 'Deduplicate & merge records|Chuẩn hoá trùng lặp & hợp nhất', ''); l('M190 106V122');
  b(0, 124, 380, 120, '360° customer profile|Hồ sơ khách hàng 360°', 'f o1');
  row(152, 36, ['Identity|Định danh', 'Transactions|Giao dịch', 'Interactions|Tương tác', 'Service|Dịch vụ'], 'o', 10, 360, 6);
  b(10, 196, 360, 36, 'Data quality & consent record|Chất lượng dữ liệu & lưu vết sự đồng ý', '');
  down([92, 288], 246, 266);
  b(0, 268, 184, 144, 'Segments|Phân khúc', 'f'); [['Behaviour|Hành vi'], ['Value|Giá trị'], ['Lifecycle|Vòng đời']].forEach((v, i) => b(10, 296 + i * 38, 164, 30, v[0], 'g'));
  b(196, 268, 184, 144, 'Automated journeys|Hành trình tự động', 'f'); [['On sign-up|Khi đăng ký'], ['On purchase|Khi mua hàng'], ['On cart abandonment|Khi bỏ giỏ']].forEach((v, i) => b(206, 296 + i * 38, 164, 30, v[0], 'g')); }],
aishopping: [420, () => {
  t(0, 0, 380, 'What the assistant may use|Nguồn trợ lý được phép dùng', 'lf bd');
  const m = row(22, 42, ['Product data|Dữ liệu sản phẩm', 'Customer profile|Hồ sơ khách hàng', 'Policies & rules|Chính sách, quy định'], 'g'); down(m, 66, 84);
  b(0, 86, 380, 268, 'Lex-AIShopping', 'f o1');
  b(130, 114, 238, 38, 'Needs, budget, preferences|Nhu cầu, ngân sách, sở thích', 'k bl');
  b(12, 162, 250, 38, 'Suggests suitable products|Gợi ý sản phẩm phù hợp', 'o bl');
  b(12, 210, 356, 132, 'Compare to decide|So sánh để quyết định', 'f');
  ['Specifications|Thông số', 'Price|Giá', 'Availability|Tồn kho'].forEach((v, i) => { const y = 240 + i * 32; t(24, y + 4, 110, v, 'lf'); [150, 262].forEach((x, k) => { b(x, y, 96, 24, '', 'g'); l(`M${x + 12} ${y + 12}h${[[62, 44], [40, 58], [54, 30]][i][k]}`, k ? 'br' : 'br ob'); }); });
  l('M190 356V376'); b(60, 378, 260, 40, 'Purchase decision|Quyết định mua', 'g'); }],
pricing: [420, () => {
  b(0, 0, 380, 252, 'Price sensitivity|Độ nhạy giá', 'f');
  s += '<rect x="34" y="34" width="66" height="182" class="ha"/><rect x="286" y="34" width="76" height="182" class="ha"/>';
  l('M34 30V216H366', 'p'); l('M40 60C120 78 230 140 360 200', 'p gy'); l('M60 206C120 60 180 44 214 44C262 44 310 110 356 196', 'p ol');
  l('M214 44V216', 'p da'); s += '<circle cx="214" cy="44" r="6" class="dt"/>';
  t(222, 28, 130, 'Proposed price|Giá đề xuất', 'lf bd or'); t(226, 122, 62, 'Demand|Nhu cầu', 'lf'); t(118, 152, 92, 'Margin|Biên lợi nhuận', 'lf or');
  t(30, 222, 90, 'Limit|Ngưỡng', ''); t(156, 222, 116, 'Selling price|Giá bán', 'bd'); t(284, 222, 90, 'Limit|Ngưỡng', '');
  l('M190 254V274');
  flow(276, 56, ['Propose|Đề xuất', 'Simulate|Mô phỏng', 'Approve|Phê duyệt', 'Apply|Áp dụng'], 'o');
  down([145, 235], 334, 352, 'p'); b(56, 352, 130, 68, 'Impact|Tác động', 'tp', 'On revenue and margin|Lên doanh thu, biên lợi nhuận'); b(196, 352, 130, 68, 'Control|Kiểm soát', 'tp', 'Thresholds, price history|Ngưỡng duyệt, lịch sử giá'); }],
insight: [420, () => {
  const m = row(0, 46, ['Sales|Bán hàng', 'Customers|Khách hàng', 'Stock|Tồn kho', 'Offers|Khuyến mãi', 'Stores|Cửa hàng'], 'g', 0, 380, 6); down(m, 48, 68);
  b(0, 70, 380, 44, 'Central analytics layer|Lớp phân tích tập trung', 'o', 'One metric definition across sources|Chuẩn hoá chỉ số giữa các nguồn');
  down([60, 190, 320], 116, 138);
  [['Leadership|Lãnh đạo', 'Whole company|Toàn doanh nghiệp'], ['Regional manager|Quản lý vùng', 'Compare stores|So sánh cửa hàng'], ['Store manager|Quản lý cửa hàng', 'Slow or low stock|Hàng chậm, sắp hết']].forEach((v, i) => { const x = i * 130; b(x, 140, 120, 152, v[0], 'f', v[1]);
    if (!i) { l('M14 276L38 252L60 262L84 226L106 214', 'p ol th'); l('M14 280H106', 'p gy'); }
    if (i === 1) [38, 58, 26, 48].forEach((q, k) => { s += `<rect x="${x + 16 + k * 24}" y="${278 - q}" width="16" height="${q}" class="${k === 1 ? 'fo' : 'fg'}"/>`; });
    if (i === 2) [78, 54, 30].forEach((q, k) => { s += `<rect x="${x + 14}" y="${222 + k * 20}" width="92" height="10" class="fg"/><rect x="${x + 14}" y="${222 + k * 20}" width="${q}" height="10" class="${k === 2 ? 'fo' : 'fk'}"/>`; }); });
  l('M190 294V314'); b(0, 316, 380, 46, 'Self-service reporting|Báo cáo tự phục vụ', '', 'Users build their own reports and charts|Người dùng tự tạo báo cáo và biểu đồ');
  b(0, 378, 380, 40, 'Every figure traces back to source data|Mọi con số đều truy vết về dữ liệu gốc', 'd'); }],
pos: [424, () => {
  b(0, 0, 380, 214, 'Lex-POS', 'f o1');
  b(12, 28, 170, 174, 'Receipt|Hoá đơn', 'f'); [0, 1, 2].forEach(i => { l(`M24 ${66 + i * 20}h${[84, 66, 92][i]}`, 'br'); l(`M146 ${66 + i * 20}h24`, 'br'); }); l('M24 122H170', 'p da'); 
  b(22, 132, 150, 60, 'Synced centrally|Đồng bộ tập trung', 'g', 'Price, stock, member|Giá, tồn kho, thành viên');
  t(194, 28, 174, 'Payment|Thanh toán', 'lf bd');
  [['Cash|Tiền mặt'], ['Card|Thẻ'], ['Transfer|Chuyển khoản'], ['E-wallet|Ví điện tử']].forEach((v, i) => b(194 + (i % 2) * 89, 52 + (i >> 1) * 77, 83, 71, v[0], 'o'));
  down([90, 290], 216, 236);
  b(0, 238, 184, 92, 'Online|Có kết nối', 'tp', 'Stock updates with every transaction|Tồn kho cập nhật theo từng giao dịch');
  b(196, 238, 184, 92, 'Connection lost|Mất kết nối', 'tp d', 'Keep selling, sync again later|Vẫn bán tại quầy, đồng bộ lại khi có mạng');
  t(0, 346, 380, 'Shift control|Quản lý ca bán', 'lf bd'); flow(368, 54, ['Open shift|Mở ca', 'Count cash|Kiểm kê tiền', 'Print receipts|In hoá đơn', 'Reconcile|Đối soát'], 'g'); }],
cart: [420, () => {
  b(0, 0, 380, 236, '', 'f'); s += [22, 78, 134].map(y => `<rect x="70" y="${y}" width="170" height="26" class="fg"/>` + [0, 1, 2, 3, 4].map(i => `<path d="M${98 + i * 28} ${y}v26" class="wl"/>`).join('')).join('') + '<rect x="286" y="120" width="70" height="38" class="fk"/>';
  l('M36 236V62H250V120H52V176H262V100H321V116', 'p ol th'); l('M321 160V206H262V234', 'a ol th');
  n(150, 62, 1); n(150, 120, 2); n(321, 139, 3); n(290, 206, 4);
  t(42, 214, 60, 'Enter|Vào', 'lf'); t(196, 214, 62, 'Exit|Ra', ''); t(262, 24, 110, 'Shelves|Kệ hàng', 'lf'); 
  [['Scan at the shelf|Quét tại kệ', 'Details and price|Xem thông tin, giá'], ['On-the-spot suggestions|Gợi ý tại chỗ', 'Based on the basket|Theo giỏ hàng hiện tại'], ['Self-checkout|Tự thanh toán', 'Electronic receipt|Kèm hoá đơn điện tử'], ['Exit check|Đối chiếu khi rời', 'Cart verification|Kiểm tra giỏ hàng']].forEach((v, i) => { const x = (i % 2) * 194, y = 248 + (i >> 1) * 58; b(x, y, 186, 50, v[0], 'lf pn', v[1]); n(x + 16, y + 25, i + 1); });
  t(0, 366, 380, 'Connected data|Dữ liệu kết nối', 'lf bd'); row(386, 34, ['Store stock|Tồn kho cửa hàng', 'Products|Sản phẩm', 'Loyalty|Thành viên'], 'g', 0, 380); }],
store: [420, () => {
  b(0, 0, 380, 230, '', 'f');
  s += '<path d="M14 14L30 150L150 60Z" class="cone"/><path d="M366 14L250 90L350 190Z" class="cone"/><path d="M14 216L70 150L150 216Z" class="cone"/>';
  s += [0, 1, 2, 3, 4, 5].map(i => `<rect x="${52 + i * 30}" y="44" width="27" height="22" class="${i === 2 ? 'gap' : 'fk'}"/><rect x="${52 + i * 30}" y="100" width="27" height="22" class="${i === 4 ? 'gap' : 'fk'}"/>`).join('') + '<rect x="318" y="104" width="44" height="26" class="fk"/>';
  s += [0, 1, 2, 3].map(i => `<circle cx="${304 - i * 22}" cy="${146 + i * 6}" r="7" class="dt"/>`).join('') + [[96, 196], [126, 182], [160, 200]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" class="fgd"/>`).join('');
  [[14, 14], [366, 14], [14, 216]].forEach(p => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="8" class="fk"/><circle cx="${p[0]}" cy="${p[1]}" r="3" class="fw"/>`; });
  t(52, 74, 180, 'Empty shelf area|Khoảng trống trên kệ', 'lf'); t(226, 178, 146, 'Checkout queue|Hàng chờ thanh toán', ''); t(180, 206, 120, 'Visitors|Lượt khách', 'lf'); t(256, 20, 86, 'Camera|Camera', 'rt');
  down([62, 190, 318], 232, 250);
  [['Queue|Hàng chờ', 'Length, wait by hour|Độ dài, thời gian chờ'], ['Shelf|Kệ hàng', 'Areas to replenish|Khu vực cần bổ sung'], ['Footfall|Lưu lượng', 'By hour and zone|Theo giờ, khu vực']].forEach((v, i) => b(i * 129, 252, 122, 66, v[0], 'g', v[1]));
  down([62, 190, 318], 320, 338, 'a'); b(0, 340, 380, 36, 'Real-time alerts, report per shift|Cảnh báo thời gian thực, báo cáo theo ca', 'o');
  row(386, 34, ['Store manager|Quản lý cửa hàng', 'Regional manager|Quản lý vùng'], '', 0, 380); }],
mrp: [420, () => {
  const m = row(0, 42, ['Sales|Bán hàng', 'Stock|Tồn kho', 'Lead time|Thời gian giao', 'Season|Mùa vụ'], 'g', 0, 380); down(m, 44, 62);
  b(0, 64, 380, 200, 'Forecast by product, store, week|Dự báo theo sản phẩm, cửa hàng, tuần', 'f o1');
  l('M22 100V240H366', 'p'); l('M22 186H366', 'p da'); l('M22 118L108 206V122L196 210V118L240 160', 'p th'); l('M240 160L284 204V122L360 192', 'p ol th da'); l('M240 100V240', 'p gy');
  t(26, 242, 206, 'Actual|Thực tế', ''); t(244, 242, 122, 'Forecast|Dự báo', 'or'); t(116, 94, 120, 'New stock arrives|Hàng về', 'lf');
  t(28, 222, 200, 'Dashed line: reorder level|Nét đứt: mức cần đặt hàng', 'lf');
  l('M190 266V284'); b(0, 286, 380, 34, 'Supply plan, adjustable by the team|Kế hoạch cung ứng, đội ngũ điều chỉnh được', 'o'); down([60, 190, 320], 322, 340);
  [['Purchase|Đặt hàng', 'Quantity, delivery schedule|Số lượng, lịch giao'], ['Balance|Điều chuyển', 'Warehouse ↔ store|Kho ↔ cửa hàng'], ['Warn|Cảnh báo', 'Stockout or excess|Thiếu hàng, tồn dư']].forEach((v, i) => b(i * 130, 342, 120, 76, v[0], 'g', v[1])); }],
b2b: [424, () => {
  b(0, 0, 112, 48, 'Store, dealer, franchise|Cửa hàng, đại lý, nhượng quyền', 'k'); b(134, 0, 112, 48, 'Lex-B2B', 'o'); b(268, 0, 112, 48, 'Supplier, DC|Nhà cung cấp, TT phân phối', 'k');
  l('M56 50V344', 'p da gy'); l('M190 50V344', 'p da ol'); l('M324 50V344', 'p da gy');
  const g = (y, x1, x2, v, i) => { l(`M${x1} ${y + 22}H${x2}`, 'a ol'); t(Math.min(x1, x2) - 2, y - 2, 134, v, 'bgw'); n(x1, y + 22, i); };
  g(62, 186, 62, 'Contract price list|Giá theo hợp đồng', 1); g(110, 60, 184, 'Order, recurring order|Đặt hàng, đơn định kỳ', 2);
  b(140, 156, 100, 44, 'Approval by limit|Duyệt theo hạn mức', '');
  g(208, 194, 318, 'Confirmed order|Đơn đã duyệt', 3); l('M324 276H62', 'a ol'); t(112, 254, 156, 'Delivery|Giao hàng', 'bgw'); n(324, 276, 4);
  g(296, 60, 184, 'Goods receipt|Phiếu nhận hàng', 5);
  t(0, 350, 380, 'One status from placement to receipt|Một trạng thái từ lúc đặt đến khi nhận', 'lf bd'); flow(372, 50, ['Placed|Đã đặt', 'Approved|Đã duyệt', 'Shipping|Đang giao', 'Reconciled|Đã đối chiếu'], 'g', 0, 380); }],
oms: [420, () => {
  const m = row(0, 32, ['Web|Web', 'App|Ứng dụng', 'POS|POS', 'Partners|Đối tác'], 'g', 0, 380); down(m, 34, 52);
  b(0, 54, 380, 40, 'One order queue|Một hàng đợi đơn thống nhất', 'o'); l('M190 96V112');
  b(0, 114, 380, 76, 'Routing rules|Quy tắc điều phối', 'f'); row(140, 40, ['Distance|Khoảng cách', 'Stock|Tồn kho', 'Promised time|Giờ giao cam kết'], '', 10, 360);
  down([60, 190, 320], 192, 212); [['Warehouse|Kho'], ['Store|Cửa hàng'], ['Fulfilment point|Điểm xuất hàng']].forEach((v, i) => b(i * 130, 214, 120, 40, v[0], 'k'));
  [60, 190, 320].forEach(x => l(`M${x} 256V266H190V280`, 'p')); l('M190 266V282'); b(90, 284, 200, 38, 'Deliver to customer|Giao tới khách hàng', 'o');
  l('M290 303H352V348', 'a da'); b(196, 350, 184, 70, 'Exceptions|Ngoại lệ', 'tp d', 'Exchange, return, cancel, failed delivery|Đổi, trả, huỷ, giao không thành công');
  l('M90 303H40V348', 'a'); b(0, 350, 184, 70, 'Status tracking|Theo dõi trạng thái', 'tp', 'For internal teams and customers|Cho nội bộ và cho khách hàng'); }],
ims: [424, () => {
  b(125, 0, 130, 38, 'Warehouse|Kho', 'k'); b(0, 176, 116, 38, 'Store|Cửa hàng', 'k'); b(264, 176, 116, 38, 'Online|Trực tuyến', 'k');
  b(110, 82, 160, 66, 'Reference stock record|Dữ liệu tồn kho chuẩn', 'o', 'Real time|Thời gian thực');
  l('M190 40V80', 'a2'); l('M118 176L142 150', 'a2'); l('M262 176L238 150', 'a2'); l('M123 19H58V174', 'a2 da'); l('M118 195H262', 'a2 da');
  t(0, 82, 104, 'Transfer|Điều chuyển', 'bgw'); t(136, 187, 108, 'Transfer|Điều chuyển', 'bgw'); t(196, 50, 180, 'Receipts, issues|Nhập, xuất', 'lf'); t(268, 152, 112, 'Sales|Bán hàng', '');
  t(0, 230, 380, 'Stock count|Kiểm kê định kỳ', 'lf bd'); flow(252, 44, ['Plan|Kế hoạch', 'Count|Kiểm đếm', 'Variance|Chênh lệch', 'Adjust|Xử lý'], 'g', 0, 380);
  t(0, 312, 380, 'Inventory reporting|Báo cáo tồn kho', 'lf bd');
  [['Ageing|Tuổi hàng'], ['Turnover|Luân chuyển'], ['Stockout risk|Nguy cơ thiếu hàng']].forEach((v, i) => { const x = i * 130; b(x, 334, 120, 90, v[0], 'f');
    [[14, 24, 34, 18], [30, 22, 34, 28], [34, 26, 16, 8]][i].forEach((q, k) => { s += `<rect x="${x + 16 + k * 24}" y="${414 - q}" width="16" height="${q}" class="${(i === 2 && k === 3) || (i === 0 && k === 2) || (i === 1 && k === 2) ? 'fo' : 'fg'}"/>`; }); }); }],
wms: [420, () => {
  b(0, 0, 380, 226, 'Warehouse map|Bản đồ kho', 'f');
  s += [0, 1, 2, 3].map(i => `<rect x="${106 + i * 44}" y="36" width="24" height="136" class="fg"/>` + [1, 2, 3].map(k => `<path d="M${106 + i * 44} ${36 + k * 34}h24" class="wl"/>`).join('')).join('');
  s += [[106, 70], [150, 104], [194, 36], [238, 138]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="24" height="34" class="fo"/>`).join('');
  b(8, 92, 68, 52, 'Receive|Nhận hàng', 'k'); b(300, 92, 72, 52, 'Pack & ship|Đóng gói, xuất', 'k');
  l('M78 118H94V26H140V186H184V26H228V186H276V118H296', 'a ol th');
  n(42, 82, 1); n(106, 53, 2); n(184, 150, 3); n(336, 82, 4); t(90, 200, 200, 'Optimised pick route|Lộ trình lấy hàng tối ưu', 'or bd');
  [['Receiving & inspection|Nhận & kiểm phẩm', 'Match to order|Đối chiếu theo đơn'], ['Put-away|Xếp theo vị trí', 'Suggested location|Gợi ý vị trí lưu trữ'], ['Picking|Lấy hàng', 'Per order or batch|Theo đơn hoặc theo lô'], ['Packing & shipping|Đóng gói & xuất hàng', 'Hand over to carrier|Bàn giao vận chuyển']].forEach((v, i) => { const x = (i % 2) * 194, y = 238 + (i >> 1) * 68; b(x, y, 186, 60, v[0], 'lf pn', v[1]); n(x + 16, y + 30, i + 1); });
  b(0, 378, 380, 40, 'Guided on handhelds, workload in real time|Hướng dẫn trên máy cầm tay, tiến độ thời gian thực', 'o'); }],
connect: [420, () => {
  t(0, 0, 380, 'Sensors in each store|Cảm biến tại từng cửa hàng', 'lf bd');
  [['Temperature|Nhiệt độ', 'Chillers, cold rooms|Tủ mát, kho lạnh', 'M0 26L24 24L48 27L72 25L96 22L120 14L144 5L168 3', 1], ['Power|Điện', 'By meter, time window|Theo đồng hồ, khung giờ', 'M0 22L24 26L48 20L72 25L96 21L120 26L144 20L168 24', 0], ['Water|Nước', 'Abnormal consumption|Tiêu thụ bất thường', 'M0 28L24 27L48 28L72 26L96 27L120 26L144 28L168 27', 0]].forEach((v, i) => { const y = 22 + i * 62; b(0, y, 380, 54, '', 'f'); b(4, y + 4, 172, 46, v[0], 't lf bd', v[1]);
    s += `<g transform="translate(192 ${y + 11})"><path d="M0 11H176" class="p da"/><path d="${v[2]}" class="p th ${v[3] ? 'ol' : ''}"/>${v[3] ? '<circle cx="168" cy="3" r="5" class="dt"/>' : ''}</g>`; });
  b(0, 208, 380, 54, '', 'f'); b(4, 212, 130, 46, 'Equipment|Thiết bị', 't lf bd'); row(218, 34, ['Running|Hoạt động', 'Overloaded|Quá tải', 'Offline|Mất kết nối'], 'g', 92, 280, 6);
  l('M190 264V284'); b(0, 286, 380, 42, 'Over the store threshold|Vượt ngưỡng của cửa hàng', 'o'); down([60, 190, 320], 330, 348);
  [['Alert|Cảnh báo', 'Responsible person|Người phụ trách'], ['Log|Nhật ký', 'Incident history|Lịch sử sự cố'], ['Maintain|Bảo trì', 'Proactive plan|Kế hoạch chủ động']].forEach((v, i) => b(i * 130, 350, 120, 68, v[0], 'g', v[1])); }],
compliance: [424, () => {
  row(0, 34, ['Shift|Ca làm việc', 'Store|Cửa hàng', 'Region|Quản lý vùng'], 'g', 0, 380); [62, 190, 318].forEach(x => l(`M${x} 36V44H92`, 'p')); l('M92 44V54');
  b(0, 56, 184, 154, 'Role-based checklist|Checklist theo vai trò', 'f'); [0, 1, 2, 3].forEach(i => { const y = 94 + i * 28, bad = i === 2; s += `<rect x="14" y="${y}" width="16" height="16" class="${bad ? 'gap' : 'bx'}"/>`; l(bad ? `M18 ${y + 4}l8 8m0-8l-8 8` : `M17 ${y + 8}l4 4l7-8`, bad ? 'p ol th' : 'p th'); l(`M42 ${y + 8}h${[112, 90, 122, 76][i]}`, bad ? 'br ob' : 'br'); });
  l('M186 158H208', 'a ol'); b(210, 56, 170, 154, 'Evidence|Bằng chứng', 'f o1'); ['Photos|Hình ảnh', 'Notes|Ghi chú', 'Severity|Mức độ vi phạm'].forEach((v, i) => b(220, 86 + i * 40, 150, 32, v, i === 2 ? 'o' : 'g'));
  l('M295 212V221H62V244', 'a'); t(72, 226, 200, 'Corrective action|Khắc phục', 'lf bd'); flow(246, 56, ['Confirm|Xác nhận', 'Deadline|Hạn hoàn thành', 'Assign|Giao việc'].reverse(), 'o', 0, 380);
  l('M320 304V316H60V304', 'a da'); t(100, 318, 180, 'Followed until closed|Theo dõi đến khi xong', '');
  b(0, 344, 380, 80, 'Compliance score|Điểm tuân thủ', 'f'); ['Store|Cửa hàng', 'Region|Vùng'].forEach((v, i) => b(12 + i * 92, 374, 84, 36, v, 'g')); l('M206 406L246 396L286 400L326 378L364 364', 'p ol th'); t(204, 350, 110, 'Trend|Xu hướng', 'lf'); }],
trainer: [424, () => {
  b(0, 0, 380, 88, 'Library by role|Thư viện theo vai trò', 'f'); row(30, 46, ['SOPs|Quy trình chuẩn', 'Products|Sản phẩm', 'Skills|Nghiệp vụ'], 'g', 12, 356);
  l('M95 90V110'); b(0, 112, 190, 212, 'Onboarding path|Lộ trình hội nhập', 'f o1');
  l('M26 156V288', 'p ol th'); ['Lessons|Bài học', 'Clear targets|Mục tiêu rõ ràng', 'Quick quiz|Kiểm tra nhanh', 'Internal certificate|Chứng nhận nội bộ'].forEach((v, i) => { n(26, 156 + i * 44, i + 1); b(42, 137 + i * 44, 142, 38, v, 't lf'); });
  l('M192 218H212', 'a ol'); b(214, 112, 166, 212, 'Manager view|Quản lý nhìn thấy', 'f');
  [118, 118, 66, 34].forEach((q, i) => { const y = 154 + i * 30; s += `<circle cx="233" cy="${y}" r="7" class="fgd"/><rect x="248" y="${y - 5}" width="118" height="10" class="fg"/><rect x="248" y="${y - 5}" width="${q}" height="10" class="${i > 1 ? 'fo' : 'fk'}"/>`; });
  s += '<rect x="226" y="270" width="12" height="12" class="fk"/><rect x="226" y="294" width="12" height="12" class="fo"/>'; t(244, 268, 130, 'Completed|Đã hoàn thành', 'lf'); t(244, 292, 130, 'Needs support|Cần hỗ trợ thêm', 'lf');
  down([95, 297], 326, 346); b(0, 348, 184, 76, 'In-shift learning|Học tập theo ca', 'tp', 'Short content on a store device|Nội dung ngắn trên thiết bị tại cửa hàng'); b(196, 348, 184, 76, 'Assign training|Phân công đào tạo', 'tp', 'To the people who need it|Đúng người cần học'); }],
boa: [424, () => {
  row(0, 38, ['Sales|Doanh số', 'Stock|Tồn kho', 'Orders|Đơn hàng'], 'g', 0, 380); down([62, 190, 318], 40, 58);
  b(0, 60, 380, 34, 'Access granted by the business|Quyền truy cập do doanh nghiệp cấp', 'k'); l('M190 96V114');
  b(0, 116, 380, 146, 'Lex-BOA', 'f o1');
  [['Report & draft|Tổng hợp & soạn thảo', 'Daily, weekly reports|Báo cáo ngày, tuần'], ['Look up figures|Tra cứu số liệu', 'Natural language|Ngôn ngữ tự nhiên'], ['Workflow tasks|Tác vụ quy trình', 'Verify, remind|Kiểm tra, nhắc việc']].forEach((v, i) => b(10 + i * 122, 146, 116, 104, v[0], 'o', v[1]));
  l('M190 264V284'); b(90, 286, 200, 44, 'Human approval|Con người duyệt', ''); l('M190 332V352', 'a'); b(90, 354, 200, 34, 'Used in daily work|Đưa vào sử dụng', 'g');
  b(0, 292, 74, 32, 'Adjust|Chỉnh lại', 'd'); l('M88 308H77', 'a'); l('M37 290V265', 'a da');
  t(0, 404, 380, 'Every run is logged|Mọi tác vụ đều lưu nhật ký', 'bd'); l('M0 398H380', 'p da'); }],
employee: [420, () => {
  b(0, 0, 380, 38, 'Company leadership|Lãnh đạo doanh nghiệp', 'k'); l('M95 40V62', 'a ol'); l('M285 62V40', 'a ol');
  b(0, 64, 184, 114, 'Internal updates|Bản tin nội bộ', 'f'); ['Store|Cửa hàng', 'Region|Vùng', 'Role|Vai trò'].forEach((v, i) => b(10, 92 + i * 27, 164, 23, v, 'g'));
  b(196, 64, 184, 114, 'Feedback|Phản hồi', 'f'); ['Short surveys|Khảo sát nhanh', 'Suggestion inbox|Hộp thư góp ý', 'Anonymous questions|Câu hỏi ẩn danh'].forEach((v, i) => b(206, 92 + i * 27, 164, 23, v, 'g'));
  l('M95 180V202', 'a ol'); l('M285 202V180', 'a ol'); b(0, 204, 380, 60, 'Store teams, on personal devices|Đội ngũ cửa hàng, trên thiết bị cá nhân', 'o', 'Recognise colleagues, share achievements|Vinh danh đồng nghiệp, chia sẻ thành tích');
  l('M190 266V286'); b(0, 288, 380, 132, 'Engagement by store|Mức độ gắn kết theo cửa hàng', 'f');
  l('M16 336L74 330L132 334L190 326L248 330', 'p th'); l('M16 344L74 350L132 362L190 382L248 400', 'p ol th'); s += '<circle cx="248" cy="400" r="6" class="dt"/>'; l('M16 410H262', 'p gy');
  b(266, 326, 104, 84, 'Early warning|Phát hiện sớm', '', 'Before people leave|Trước khi nhân viên rời đi'); }],

'ai-solutions-ai-agents': [420, () => {
  b(0, 0, 380, 206, 'Opportunities|Cơ hội ứng dụng AI', 'f'); s += '<rect x="200" y="32" width="160" height="70" class="cone"/>'; l('M34 28V172H364', 'p'); l('M198 32V172M34 102H360', 'p da gy');
  s += [[80, 140], [130, 76], [240, 146], [306, 124], [150, 152]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" class="fgd"/>`).join('') + '<circle cx="312" cy="58" r="9" class="dt"/>';
  t(204, 48, 98, 'Start here|Điểm bắt đầu', 'rt bd or'); t(120, 180, 250, 'Feasibility →|Tính khả thi →', 'rt'); t(40, 28, 120, '↑ Impact|↑ Tác động', 'lf');
  l('M190 208V226'); b(0, 228, 380, 84, 'Design for control|Thiết kế có kiểm soát', 'f o1'); row(256, 44, ['Permitted data|Dữ liệu được phép', 'Approval path|Quy trình duyệt', 'Agent limits|Giới hạn tác nhân'], 'g', 10, 360);
  l('M60 314V332'); flow(334, 46, ['Pilot|Chạy thử', 'Measure|Đo lường', 'Scale|Mở rộng'], 'o', 0, 380, 22); l('M190 382V398H60V384', 'a da'); t(200, 392, 180, 'Not validated: adjust|Chưa đạt: điều chỉnh', 'lf'); }],
'it-consulting-digital-transformation': [420, () => {
  b(0, 0, 380, 82, 'Current state|Hiện trạng', 'f'); row(28, 42, ['Processes|Quy trình', 'Systems|Hệ thống', 'Data|Dữ liệu', 'Resources|Nguồn lực'], 'g', 10, 360); l('M190 84V102');
  b(0, 104, 380, 192, 'Roadmap by business value|Lộ trình theo giá trị kinh doanh', 'f o1'); [130, 246].forEach(x => l(`M${x} 134V284`, 'p da gy'));
  ['Phase 1|Giai đoạn 1', 'Phase 2|Giai đoạn 2', 'Phase 3|Giai đoạn 3'].forEach((v, i) => t(12 + i * 118, 132, 112, v, 'bd'));
  b(14, 156, 150, 34, 'Priority one|Ưu tiên cao nhất', 'o'); b(104, 200, 170, 34, 'Next initiative|Hạng mục kế tiếp', 'k'); b(216, 244, 152, 34, 'Extension|Mở rộng', 'g');
  l('M190 298V316'); flow(318, 46, ['Select solution|Chọn giải pháp', 'Track progress|Theo sát tiến độ', 'In operation|Vào vận hành'], 'g', 0, 380);
  b(0, 380, 380, 38, 'Change management: training, communication, handover|Quản trị thay đổi: đào tạo, truyền thông, chuyển giao', 'd'); }],
'business-intelligence-data-analytics': [420, () => {
  const m = row(0, 40, ['Sales|Doanh số', 'Customers|Khách hàng', 'Stock|Tồn kho', 'Operations|Vận hành'], 'g', 0, 380); m.forEach(x => l(`M${x} 42V54H190V66`, 'p')); l('M190 54V70');
  b(0, 72, 380, 48, 'Shared metric definitions|Bộ chỉ số thống nhất', 'o', 'Agreed before any report is built|Định nghĩa trước khi xây dựng báo cáo'); l('M190 122V140');
  t(0, 142, 380, 'Each role sees what its decisions need|Mỗi vai trò thấy đúng thông tin cần', 'bd');
  b(110, 164, 160, 38, 'Leadership|Lãnh đạo', 'k'); l('M190 204V214M60 224V214H320V224M190 214V224', 'p'); [['Region|Vùng'], ['Region|Vùng'], ['Region|Vùng']].forEach((v, i) => b(10 + i * 130, 224, 100, 32, v[0], ''));
  [60, 190, 320].forEach(x => { l(`M${x} 258V266M${x - 26} 276V266H${x + 26}V276`, 'p'); [x - 48, x + 4].forEach(q => b(q, 276, 44, 34, 'Store|Cửa hàng', 'g sm')); });
  l('M190 314V332'); b(0, 334, 380, 86, 'Governed self-service|Tự phục vụ có kiểm soát', 'f o1'); row(362, 46, ['Shared data model|Mô hình dữ liệu chung', 'Access control|Phân quyền', 'Data quality|Chất lượng dữ liệu'], 'g', 10, 360); }],
'data-engineering-data-platform': [420, () => {
  const m = row(0, 42, ['Sales|Bán hàng', 'Warehouse|Kho', 'Online|Kênh online', 'Devices|Thiết bị'], 'g', 0, 312, 6); down(m, 44, 64);
  b(0, 66, 312, 72, 'Data pipelines|Luồng dữ liệu', 'f'); row(92, 36, ['Batch|Theo lô', 'Real time|Thời gian thực'], '', 10, 292); down([80, 232], 140, 160);
  b(0, 162, 312, 128, 'Unified data platform|Nền tảng dữ liệu hợp nhất', 'f o1'); flow(192, 48, ['Standardise|Chuẩn hoá', 'Model|Mô hình hoá', 'Warehouse|Kho dữ liệu'], 'o', 10, 292, 16); t(10, 256, 292, 'Explicit quality rules|Quy tắc kiểm soát chất lượng', '');
  down([48, 156, 264], 292, 312); row(314, 48, ['Reporting|Báo cáo', 'AI|AI', 'Operations|Vận hành'], 'k', 0, 312);
  b(326, 0, 54, 362, 'Access control, quality, full lineage|Phân quyền, chất lượng, truy vết nguồn gốc', 'd vt');
  b(0, 378, 380, 40, 'Monitored flows, alerts on failure|Giám sát luồng dữ liệu, cảnh báo khi có lỗi', 'g'); }],
'it-outsourcing-dedicated-development-team': [420, () => {
  const team = (x, k, c) => { for (let i = 0; i < k; i++) { const q = x + (i % 3) * 38, y = 50 + (i / 3 | 0) * 44; s += `<circle cx="${q}" cy="${y}" r="7" class="${c}"/><path d="M${q - 12} ${y + 23}a12 13 0 0 1 24 0z" class="${c}"/>`; } };
  b(0, 0, 178, 134, 'In-house IT team|Đội IT nội bộ', 'f'); team(52, 3, 'fk'); b(202, 0, 178, 134, 'Dedicated team|Đội chuyên trách', 'f o1'); team(254, 6, 'dt'); t(8, 96, 162, 'Owns the direction|Làm chủ hệ thống', ''); l('M180 66H200', 'a2 ol');
  l('M89 136V156'); l('M291 136V156'); b(0, 158, 380, 78, 'Work as one team|Làm việc như một đội', 'f'); row(184, 40, ['Shared process|Chung quy trình', 'Shared tools|Chung công cụ', 'Same hours|Chung lịch làm'], 'g', 10, 360);
  l('M190 238V258'); flow(260, 48, ['Develop|Phát triển', 'Test|Kiểm thử', 'Report|Báo cáo tiến độ'], 'o', 0, 380, 20); l('M320 310V322H60V310', 'a da'); t(100, 314, 180, 'Repeat each phase|Lặp lại theo giai đoạn', 'bgw');
  l('M190 332V346'); b(0, 348, 380, 72, 'Complete handover|Chuyển giao đầy đủ', 'f'); row(374, 36, ['Source code|Mã nguồn', 'Documents|Tài liệu', 'Training|Đào tạo'], 'k', 10, 360); }],

core: [392, () => {
  [['Store network|Chuỗi cửa hàng'], ['Distribution centre|Trung tâm phân phối'], ['Digital commerce|Thương mại điện tử']].forEach((v, i) => b(i * 130, 0, 120, 52, v[0], 'k')); down([60, 190, 320], 54, 78, 'a2');
  b(0, 80, 380, 122, 'Core Retail', 'f o1'); [['Products|Sản phẩm'], ['Stock|Tồn kho'], ['Customers|Khách hàng'], ['Transactions|Giao dịch']].forEach((v, i) => b(10 + (i % 2) * 184, 108 + (i >> 1) * 45, 176, 38, v[0], 'o')); down([60, 190, 320], 204, 228, 'a2');
  [['Customer Experience|Trải nghiệm khách hàng', '06 products|06 sản phẩm'], ['Store & Operation|Cửa hàng & Vận hành', '10 products|10 sản phẩm'], ['Agent & Foundation|Tác nhân & Nền tảng', '03 products|03 sản phẩm']].forEach((v, i) => b(i * 130, 230, 120, 84, v[0], '', v[1])); 
  flow(344, 46, ['Standardise data|Chuẩn hoá dữ liệu', 'Deploy by phase|Triển khai từng giai đoạn', 'Measure value|Đo lường giá trị'], 'g', 0, 380); }],
map: [400, () => {
  b(130, 0, 120, 36, 'Core Retail', 'o'); l('M190 38V50M60 62V50H320V62M190 50V62', 'p');
  [['Customer Experience|Trải nghiệm khách hàng', 'Commerce Loyalty Customer AIShopping Pricing Insight'], ['Store & Operation|Cửa hàng & Vận hành', 'POS Cart Store MRP B2B OMS IMS WMS Connect Compliance'], ['Agent & Foundation|Tác nhân & Nền tảng', 'Trainer BOA Employee']].forEach((v, i) => { b(i * 130, 62, 120, 42, v[0], 'k'); v[1].split(' ').forEach((p, k) => b(i * 130, 110 + k * 29, 120, 24, 'Lex-' + p, 'g')); }); }],
steps: [340, () => { [['Digital transformation consulting|Tư vấn chuyển đổi số'], ['Data platform|Nền tảng dữ liệu'], ['Analytics|Phân tích thông minh'], ['AI development|Phát triển AI'], ['Engineering capacity|Mở rộng đội ngũ kỹ thuật']].forEach((v, i) => { b(i * 38, 268 - i * 58, 228, 44, v[0], i === 4 ? 'o' : i ? 'g' : 'k'); if (i) l(`M${i * 38 + 19} ${268 - (i - 1) * 58 - 2}V${268 - i * 58 + 47}`, 'a'); }); t(0, 318, 200, 'Strategy|Chiến lược', 'lf bd'); t(200, 14, 180, 'Operations|Vận hành', 'rt bd'); }],
phase: [300, () => { [['Assess|Đánh giá'], ['Design|Thiết kế'], ['Pilot|Triển khai thử'], ['Scale|Mở rộng']].forEach((v, i) => { const y = i * 76; b(0, y, 170, 52, v[0], i === 3 ? 'o' : 'k'); b(204, y, 176, 52, 'Verifiable result|Kết quả kiểm chứng được', 'g'); l(`M172 ${y + 26}H202`); if (i < 3) l(`M292 ${y + 54}V${y + 64}H85V${y + 74}`, 'a da'); }); }]
};
return (k, lang) => { L = lang === 'en' ? 0 : 1; h = s = ''; const [H, f] = D[k]; f(); return `<div class="dg"><div style="--h:${H}"><svg viewBox="0 0 380 ${H}" aria-hidden="true">${s}</svg>${h}</div></div>`; };
})();
