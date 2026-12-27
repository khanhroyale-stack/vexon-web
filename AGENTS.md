# Bàn giao dự án website VEXON

Cập nhật: 27/12/2026. Trả lời người dùng bằng tiếng Việt, ngắn gọn, từng bước, ít thuật ngữ.

## Mục tiêu

Thay toàn bộ web cũ ở https://vexon.vn bằng web mới (bản gốc: https://banweb.vn/demo/vexon/), giữ nguyên tên miền.
Web mới **đã chạy trên vexon.vn**. GitHub đã nối với Cloudflare: push lên `main` là web tự cập nhật sau khoảng 1 phút.

## Hiện trạng

| Phần | Trạng thái |
|---|---|
| Web | HTML/CSS/JS tĩnh, 3 ngôn ngữ, mỗi ngôn ngữ một địa chỉ: `/` (vi), `/en`, `/zh` (zh-Hant) |
| Thư mục | `D:\vexon-web` |
| GitHub | https://github.com/khanhroyale-stack/vexon-web (riêng tư), nhánh `main`, code đã push |
| Cloudflare | Worker tên `vexon` (static assets), trong tài khoản Cloudflare của người dùng |
| Tên miền | `vexon.vn` đã gắn vào Worker `vexon`; mua tại Mắt Bão, hết hạn 08/12/2027 |
| Nameserver đúng | `albert.ns.cloudflare.com`, `tina.ns.cloudflare.com` |
| Link thử | https://vexon.giakhanhlc2400.workers.dev |
| Nối GitHub với Cloudflare | Xong 16/12/2026 (Settings → Builds: nhánh `main`, Build command trống, Deploy command `npx wrangler deploy`) |
| Email @vexon.vn | Email Routing đã bật 16/12/2026, địa chỉ nhận vexoncompany68@gmail.com đã xác minh. Catch-all **chưa xác nhận** đã bật |
| Tài khoản Cloudflare | Đăng nhập bằng Gmail cá nhân của người dùng; đã bật xác minh 2 bước (27/12/2026). Chưa có người quản trị dự phòng của công ty |


## Các file cần biết

- `index.html`: trang tiếng Việt, **bản gốc**. Mỗi đoạn chữ có `data-en` / `data-zh` là bản dịch.
- `en.html`, `zh.html`: **tự tạo** từ `index.html` bằng `node tools/build-lang.mjs`. Không sửa tay.
- `tools/build-lang.mjs`: script tạo 2 trang trên (tiêu đề, mô tả, canonical, hreflang cho từng ngôn ngữ nằm trong script).
- `css/style.css`, `js/main.js`, `js/team.js` (ban lãnh đạo, 3 ngôn ngữ), `img/`: nội dung web.
- Ảnh dùng định dạng `.webp` (rộng tối đa 1200px, riêng ảnh đầu trang 1600px). `img/hero-warehouse.jpg` giữ lại cho khung xem trước khi chia sẻ link (`og:image`).
- `js/main.js` dòng 16, `FORM_KEY`: khóa Web3Forms cho form báo giá, yêu cầu của khách gửi thẳng về email đã tạo khóa. Nếu gửi lỗi, form mở ứng dụng email của khách, gửi tới vexoncompany68@gmail.com.
- `_redirects`: chuyển các link của web cũ sang phần tương ứng trên web mới.
- `sw.js`: xóa bộ nhớ đệm và gỡ service worker của web cũ khỏi máy khách từng vào. **Không xóa.**
- `wrangler.jsonc`: tên Worker, tên miền, trang 404. `name` phải là `vexon`.
- `sitemap.xml`: 3 địa chỉ ngôn ngữ.
- `.assetsignore`: danh sách file không đưa lên web (`.git`, `*.md`, `tools`, cấu hình...). Thư mục web là gốc repo, nên **thêm file nội bộ mới thì phải thêm vào đây**.

## Việc tiếp theo

1. **Email @vexon.vn:** xác nhận Catch-all đang Active, gửi về vexoncompany68@gmail.com, rồi gửi thử tới `test@vexon.vn`. Chưa rõ ai đang dùng currynguyen@vexon.vn.
2. **Báo bên IT của công ty:** ngày 15/12 một anh IT đã đổi nameserver về tài khoản cũ (`adelaide`/`rodney`) làm web cũ hiện lại. Chưa rõ anh ấy đã đồng ý giữ nameserver mới chưa.
3. **Google Search Console:** thêm `vexon.vn`, gửi `https://vexon.vn/sitemap.xml`. Tên miền có sẵn TXT `google-site-verification=...` của ai đó từ trước, chưa rõ của ai.
4. **Người quản trị dự phòng** cho tài khoản Cloudflare (người của công ty).
5. **Hồ sơ Nguyễn Thị Thêm:** dòng nhỏ trên tên đang là "Điều hành & chiến lược" (trùng CEO). Người dùng chưa chốt có đổi thành "Logistics & chuỗi cung ứng" không. Bản tiếng Anh, tiếng Trung và câu tóm tắt do Claude soạn, nên nhờ chị Thêm đọc lại.

Đã xong: form báo giá gửi qua Web3Forms (khóa ở `js/main.js`, đã thử 16/12/2026, thư về vexoncompany68@gmail.com); thêm Nguyễn Thị Thêm vào ban lãnh đạo; tách trang `/en`, `/zh`; chuyển ảnh sang WebP.

Làm sau, không gấp:

- `www.vexon.vn` chưa chạy. Người dùng chỉ cần `vexon.vn`.
- "Always Use HTTPS": người dùng đã được hướng dẫn bật ngày 27/12/2026 (SSL/TLS → Edge Certificates). Không bật HSTS.
- Nhờ công ty xác nhận các con số (99,8%, 85%...) và tên, ảnh đối tác Marmon được phép đăng.
- Thêm nội dung (trang riêng cho từng dịch vụ, tin tức, dự án) khi công ty gửi tài liệu.

## Cách cập nhật web

1. Sửa file trong `D:\vexon-web`. Chữ trên trang: sửa trong `index.html` (cả `data-en`, `data-zh`), **không** sửa `en.html`, `zh.html`.
2. Nếu sửa CSS hoặc JS, tăng số `?v=` tương ứng trong `index.html` (hiện tại: `style.css?v=4`, `team.js?v=3`, `main.js?v=5`).
3. Chạy `node tools/build-lang.mjs` để tạo lại `en.html`, `zh.html`. Ảnh mới: chuyển sang `.webp` (ví dụ `ffmpeg -i a.jpg -vf scale=1200:-2 -c:v libwebp -quality 80 a.webp`).
4. Xem thử: `npx wrangler dev`, mở địa chỉ nó in ra. Kiểm tra `/`, `/en`, `/zh` và màn hình điện thoại.
5. Commit và push lên `main`. Khi đã nối Cloudflare, push là **lên web thật ngay**.
6. Nếu lỗi: Cloudflare → Worker `vexon` → Deployments → chọn bản cũ → Rollback.

## Khi web cũ hiện lại

Kiểm tra nameserver trước, đừng vội đoán do bộ nhớ đệm:

```
nslookup -type=NS vexon.vn b.dns-servers.vn
```

Nếu ra `adelaide`/`rodney` thì có người đã đổi lại ở Mắt Bão. Báo người dùng, không phải lỗi của code.

## Nguyên tắc

- Người dùng tự đăng nhập và tự bấm ở GitHub, Cloudflare, Mắt Bão. Không hỏi, không nhập, không lưu mật khẩu.
- Không đổi nameserver, DNS hay DNSSEC (đang tắt, giữ nguyên) nếu người dùng chưa yêu cầu.
- Không tạo Worker mới, không đổi tên Worker `vexon`.
- Hỏi trước khi push lên `main`. Không dùng `git push --force`.
- Không dùng Gmail cá nhân của người dùng làm email nhận thư của công ty.
