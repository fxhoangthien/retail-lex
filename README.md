# retail-lex

Giao diện mới của retail-lex.vercel.app: nội dung giữ nguyên, trang tĩnh, không cần build. Mở `index.html` là chạy.

- `index.html`: giao diện và sơ đồ 3D
- `data.js`: nội dung 19 sản phẩm và 5 dịch vụ (EN, VI)
- `img/`: ảnh minh hoạ

## Chạy trên server

Lần đầu:

```bash
git clone -b ui-redesign https://github.com/fxhoangthien/retail-lex.git /opt/retail-lex
bash /opt/retail-lex/deploy.sh 8084
```

Cập nhật sau mỗi lần push:

```bash
bash /opt/retail-lex/deploy.sh 8084
```

Script tự `git pull` rồi chạy trang ở cổng riêng, không sửa các web khác trên server.

## Còn thiếu trước khi ra mắt

- Form liên hệ chưa nối với máy chủ.
- Ảnh là ảnh minh hoạ, cần thay hoặc kiểm tra quyền sử dụng. `aisle`, `floor`, `belt` trích từ video của Intel (CC BY 4.0, giữ dòng ghi nguồn ở chân trang); các ảnh còn lại từ bộ mẫu Start Bootstrap.
