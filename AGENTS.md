# Bàn giao dự án website VEXON

Cập nhật: 16/12/2026, 12:20. Trả lời người dùng bằng tiếng Việt, ngắn gọn, từng bước, ít thuật ngữ.

## Mục tiêu

Thay toàn bộ web cũ ở https://vexon.vn bằng web mới (bản gốc: https://banweb.vn/demo/vexon/), giữ nguyên tên miền.
Web mới **đã chạy trên vexon.vn**. Việc đang làm dở: nối GitHub với Cloudflare để mỗi lần push thì web tự cập nhật.

## Hiện trạng

| Phần | Trạng thái |
|---|---|
| Web | HTML/CSS/JS tĩnh, không có bước build, 3 ngôn ngữ (vi, en, zh-Hant) |
| Thư mục | `D:\vexon-web` |
| GitHub | https://github.com/khanhroyale-stack/vexon-web (riêng tư), nhánh `main`, code đã push |
| Cloudflare | Worker tên `vexon` (static assets), trong tài khoản Cloudflare của người dùng |
| Tên miền | `vexon.vn` đã gắn vào Worker `vexon`; mua tại Mắt Bão, hết hạn 08/12/2027 |
| Nameserver đúng | `albert.ns.cloudflare.com`, `tina.ns.cloudflare.com` |
| Link thử | https://vexon.giakhanhlc2400.workers.dev |
| Nối GitHub với Cloudflare | **Chưa xác nhận** đã làm hay chưa |

Đã kiểm tra lúc 12:17 ngày 16/12/2026: vexon.vn trả về 200, nội dung HTML/CSS/JS giống code trong repo.

## Các file cần biết

- `index.html`, `css/style.css`, `js/main.js`, `js/team.js`, `img/`: nội dung web.
- `js/main.js` dòng 16, `FORM_KEY`: khóa Web3Forms cho form báo giá, yêu cầu của khách gửi thẳng về email đã tạo khóa. Nếu gửi lỗi, form mở ứng dụng email của khách, gửi tới vexoncompany68@gmail.com.
- `_redirects`: chuyển các link của web cũ sang phần tương ứng trên web mới.
- `sw.js`: xóa bộ nhớ đệm và gỡ service worker của web cũ khỏi máy khách từng vào. **Không xóa.**
- `wrangler.jsonc`: tên Worker, tên miền, trang 404. `name` phải là `vexon`.
- `.assetsignore`: danh sách file không đưa lên web (`.git`, `*.md`, cấu hình...). Thư mục web là gốc repo, nên **thêm file nội bộ mới thì phải thêm vào đây**.

## Việc tiếp theo

1. **Nối GitHub với Cloudflare** (người dùng tự bấm): Workers & Pages → `vexon` → Settings → Builds → Connect → GitHub → chỉ chọn repo `vexon-web`.
   - Production branch: `main`
   - Build command: để trống
   - Deploy command: `npx wrangler deploy`
   - Root directory và API token: để mặc định
2. **Push một commit** để chạy lần deploy đầu tiên. Xem kết quả trong Cloudflare, rồi kiểm tra vexon.vn, một link cũ (`/lien-he-bao-gia/` phải chuyển về `/#contact`) và `/wrangler.jsonc` (phải ra 404).
3. **Email @vexon.vn:** bản ghi MX đã trỏ về Cloudflare, nhưng chưa xác nhận Email Routing đã bật. Cần xác minh vexoncompany68@gmail.com làm địa chỉ nhận và bật catch-all về đó. Chưa xong thì thư gửi tới @vexon.vn có thể không đến nơi. Chưa rõ ai đang dùng currynguyen@vexon.vn.
4. **Báo bên IT của công ty:** ngày 15/12 một anh IT đã đổi nameserver về tài khoản cũ (`adelaide`/`rodney`) làm web cũ hiện lại. Chưa rõ anh ấy đã đồng ý giữ nameserver mới chưa.

Làm sau, không gấp:

- Form báo giá: đã điền khóa Web3Forms ngày 16/12/2026. Cần gửi thử một yêu cầu trên vexon.vn và xác nhận thư về vexoncompany68@gmail.com.
- `www.vexon.vn` chưa chạy. Người dùng chỉ cần `vexon.vn`.
- Chưa bật "Always Use HTTPS" (`http://vexon.vn` chưa tự chuyển sang `https://`).
- Nhờ công ty xác nhận các con số (99,8%, 85%...) và tên, ảnh đối tác Marmon được phép đăng.

## Cách cập nhật web

1. Sửa file trong `D:\vexon-web`.
2. Nếu sửa CSS hoặc JS, tăng số `?v=` tương ứng trong `index.html` (hiện tại: `style.css?v=3`, `team.js?v=3`, `main.js?v=4`).
3. Xem thử: `npx wrangler dev`, mở địa chỉ nó in ra. Kiểm tra cả 3 ngôn ngữ và màn hình điện thoại.
4. Commit và push lên `main`. Khi đã nối Cloudflare, push là **lên web thật ngay**.
5. Nếu lỗi: Cloudflare → Worker `vexon` → Deployments → chọn bản cũ → Rollback.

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
