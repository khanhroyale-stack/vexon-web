# Bàn giao dự án website VEXON

Cập nhật: 27/12/2026. File này dành cho mọi agent làm việc trong thư mục này. Đọc hết trước khi làm gì.
Làm xong việc nào thì cập nhật file này (Hiện trạng, Việc tiếp theo, Nhật ký) trước khi kết thúc.

## Người dùng

- Trả lời bằng **tiếng Việt**, ngắn gọn, từng bước, ít thuật ngữ. Người dùng không phải lập trình viên.
- Người dùng **tự đăng nhập và tự bấm** ở GitHub, Cloudflare, Mắt Bão, Google, Web3Forms. Agent chỉ hướng dẫn và kiểm tra từ bên ngoài (curl, nslookup, trình duyệt).
- Hướng dẫn bấm thì ghi đúng tên nút trên màn hình (thường là tiếng Anh) và nói rõ chỗ nào **không được bấm**. Nhờ người dùng chụp màn hình khi không chắc. Không yêu cầu ảnh có mã QR, mã dự phòng, mật khẩu.
- **Hỏi trước khi push lên `main`**, vì push là lên web thật. Mỗi lần push cần người dùng đồng ý riêng.

## Hiện trạng

| Phần | Trạng thái |
|---|---|
| Web | https://vexon.vn đang chạy web mới. HTML/CSS/JS tĩnh, 3 ngôn ngữ, mỗi ngôn ngữ một địa chỉ: `/` (vi), `/en`, `/zh` (zh-Hant) |
| Bản gốc thiết kế | https://banweb.vn/demo/vexon/ (bản demo cũ, ngoài repo, không cập nhật được và không cần đồng bộ; vexon.vn đầy đủ hơn) |
| Thư mục | `D:\vexon-web` (Windows; có Git Bash, PowerShell, Node 24, Python, ffmpeg) |
| GitHub | https://github.com/khanhroyale-stack/vexon-web (riêng tư), nhánh `main` |
| Cloudflare | Worker `vexon` (static assets). Settings → Builds đã nối repo: nhánh `main`, Build command trống, Deploy command `npx wrangler deploy`, Root `/`. Push → deploy sau khoảng 30–60 giây |
| Link thử | https://vexon.giakhanhlc2400.workers.dev |
| Tên miền | `vexon.vn` mua tại Mắt Bão, hết hạn 08/12/2027. Gắn vào Worker `vexon` (custom domain trong `wrangler.jsonc`) |
| Nameserver đúng | `albert.ns.cloudflare.com`, `tina.ns.cloudflare.com`. DNSSEC tắt |
| HTTPS | "Always Use HTTPS" đã bật 27/12/2026 (http → https 301). **HSTS tắt, không bật** |
| SSL/TLS mode | Automatic SSL/TLS (đang chạy Full). Giữ nguyên |
| Email @vexon.vn | Cloudflare Email Routing đã bật 16/12/2026. Địa chỉ nhận vexoncompany68@gmail.com đã xác minh. MX `route1/2/3.mx.cloudflare.net`, SPF, DKIM `cf2024-1` đều có. Catch-all **chưa xác nhận** đã bật. Chỉ nhận rồi chuyển tiếp, không gửi đi được bằng @vexon.vn |
| Form báo giá | Gửi qua Web3Forms, thư về vexoncompany68@gmail.com (đã thử 16/12/2026). Lỗi thì tự mở ứng dụng email của khách |
| Thống kê | Cloudflare Web Analytics đã gắn (script beacon tự chèn). "Total requests" trong Worker là lượt tải file, không phải số người |
| www.vexon.vn | Chưa chạy (không có bản ghi). Người dùng chỉ cần `vexon.vn` |
| Tài khoản Cloudflare | Đăng nhập bằng Gmail **cá nhân** của người dùng, đã bật xác minh 2 bước (app) 27/12/2026. Chưa có người quản trị dự phòng của công ty |
| Ban lãnh đạo | 3 người: Nguyễn Việt Minh Châu (CEO), Nguyễn Thanh Phụng, Nguyễn Thị Thêm (thêm 16/12/2026) |

## Các file

- `index.html`: trang tiếng Việt, **bản gốc**. Mỗi đoạn chữ có `data-en` / `data-zh` là bản dịch; ô nhập có `data-ph-en` / `data-ph-zh`.
- `en.html`, `zh.html`: **tự tạo** từ `index.html` bằng `node tools/build-lang.mjs`. Không sửa tay. Đầu file có dòng ghi chú "Generated from index.html".
- `tools/build-lang.mjs`: script tạo 2 trang trên. Tiêu đề, mô tả, canonical, og:* của `/en`, `/zh` nằm trong script. Script báo lỗi nếu `index.html` đổi cấu trúc chỗ nó cần thay (html lang, canonical, og:url, og:locale, nút ngôn ngữ).
- `js/main.js`: đổi ngôn ngữ, thẻ ban lãnh đạo + khung hồ sơ, lọc Fastener, form báo giá (`FORM_KEY` = khóa Web3Forms), menu. Ngôn ngữ lấy từ `<html lang>`. Trên trang `/`: link cũ `?lang=en|zh` và khách từng chọn ngôn ngữ (localStorage `vexon-lang`) được chuyển sang `/en`, `/zh`.
- `js/team.js`: dữ liệu ban lãnh đạo 3 ngôn ngữ (`window.VX_TEAM`). Ảnh: `img/team/<id>.webp`, khung 3:4 (864×1152).
- `css/style.css`: toàn bộ giao diện. Ban lãnh đạo: 3 cột trên máy tính, xếp ngang ảnh + chữ ở ≤980px, dọc ở ≤640px.
- `img/`: ảnh `.webp`, rộng tối đa 1200px (ảnh nền đầu trang 1600px). `img/hero-warehouse.jpg` giữ lại cho `og:image` (khung xem trước khi chia sẻ link). `img/brand/`: logo, favicon, QR WhatsApp.
- `_redirects`: link web cũ → phần tương ứng trên web mới, và `/en/*` → `/en`, `/zh/*` → `/zh`.
- `sitemap.xml`: 3 địa chỉ ngôn ngữ kèm hreflang. `robots.txt` cho phép tất cả.
- `404.html`: trang không tìm thấy (`not_found_handling: 404-page`).
- `sw.js`: gỡ service worker và bộ nhớ đệm của web cũ khỏi máy khách từng vào. **Không xóa.**
- `wrangler.jsonc`: `name` phải là `vexon`; custom domain `vexon.vn`; `assets.directory` là gốc repo.
- `.assetsignore`: file **không** đưa lên web (`.git`, `*.md`, `tools`, cấu hình...). Thư mục web là gốc repo, nên **thêm file hay thư mục nội bộ mới thì phải thêm vào đây**, rồi kiểm tra nó ra 404 trên web.

## Cách web chạy trên Cloudflare (điều cần biết trước khi sửa link)

- `_redirects` **luôn được áp dụng trước**, kể cả khi có file trùng đường dẫn. Vì vậy trang tiếng Anh đặt ở `/en` (file `en.html`), không đặt ở `/en/`: quy tắc `/en/* /en 301` (cho link web cũ) sẽ làm `/en/` lặp vô hạn.
- `html_handling` mặc định `auto-trailing-slash`: `/en` phục vụ `en.html`; `/en.html` tự chuyển 307 về `/en`.
- Mọi trang đều ở gốc, nên đường dẫn tương đối `img/...`, `css/...` dùng được cho cả 3 trang.
- Cache: HTML/CSS/JS trả `max-age=0, must-revalidate`, nhưng vẫn tăng `?v=` khi sửa CSS/JS cho chắc. Ngay sau deploy có thể có vài giây trả bản cũ.

## Cách cập nhật web

1. Làm trên nhánh riêng (`git switch -c <tên-việc>`), không sửa thẳng `main`.
2. Sửa file. Chữ trên trang: sửa trong `index.html` (cả `data-en`, `data-zh`), **không** sửa `en.html`, `zh.html`.
3. Sửa CSS/JS thì tăng `?v=` tương ứng trong `index.html`. Hiện tại: `style.css?v=7`, `team.js?v=3`, `main.js?v=5`.
4. Ảnh mới: chuyển sang `.webp`, ví dụ `ffmpeg -i a.jpg -vf scale=1200:-2 -c:v libwebp -quality 80 -map_metadata -1 a.webp`. Ảnh người: 864×1152.
5. Chạy `node tools/build-lang.mjs` (phải báo `164 texts translated` hoặc số mới nếu thêm chữ).
6. Xem thử: `npx wrangler dev` (mặc định http://127.0.0.1:8787, chạy cả `_redirects`). Kiểm tra `/`, `/en`, `/zh`, máy tính và điện thoại (390px), nút VI · EN · 繁中, khung hồ sơ ban lãnh đạo, ảnh không lỗi, console không có lỗi.
7. Kiểm tra cấu hình: `npx wrangler deploy --dry-run` (không đẩy lên). Dòng "Read N files" đếm cả `.git` trước khi lọc, không phải lỗi.
8. Hỏi người dùng → merge vào `main` (`git merge --ff-only`) → `git push origin main`.
9. Kiểm tra web thật: chờ `https://vexon.vn/` có số `?v=` mới, so file trên web với file trong repo, thử link cũ (`/lien-he-bao-gia/` → `/#quote-form`, `/en/request-quote/` → `/en#quote-form`) và file nội bộ (`/AGENTS.md`, `/wrangler.jsonc`, `/tools/build-lang.mjs` phải ra 404).
10. Nếu lỗi: Cloudflare → Worker `vexon` → **Deployments** → chọn bản cũ → **Rollback**.

Dọn trước khi commit: Playwright tạo thư mục `.playwright-mcp/` ngay trong repo, xóa đi. `.wrangler/` đã nằm trong `.gitignore`.

## Lỗi hay gặp

- **Web cũ hiện lại:** kiểm tra nameserver trước, đừng đoán do bộ nhớ đệm: `nslookup -type=NS vexon.vn b.dns-servers.vn`. Ra `adelaide`/`rodney` là có người đổi lại ở Mắt Bão (ngày 15/12/2026 một anh IT công ty đã làm vậy). Báo người dùng, không phải lỗi code.
- **Popup GitHub chọn tài khoản:** máy lưu 2 tài khoản GitHub (`khanhroyale-stack` và `khanhroyale`) và Antigravity bật `git.autofetch`. Chọn `khanhroyale-stack`. Có thể sửa hẳn bằng `git -C D:\vexon-web config credential.username khanhroyale-stack`, nhưng chưa làm vì người dùng chưa đồng ý.
- **Form hiện "Sắp xong!" và mở mailto:** gửi qua Web3Forms bị lỗi, thường do tab mở từ trước khi deploy (code cũ) hoặc tiện ích chặn. Thử cửa sổ ẩn danh. Kiểm tra khóa bằng một yêu cầu POST tới `https://api.web3forms.com/submit` từ trang vexon.vn, ghi rõ "[KIỂM TRA]" vì thư sẽ về hộp thư công ty.
- **Push bị từ chối (non-fast-forward):** `git pull --rebase origin main` rồi push lại. Không dùng `--force`.
- Cảnh báo "LF will be replaced by CRLF" khi commit là bình thường.

## Việc tiếp theo

1. **Email @vexon.vn:** xác nhận Catch-all đang Active, gửi về vexoncompany68@gmail.com, rồi gửi thử tới `test@vexon.vn`. Chưa rõ ai đang dùng currynguyen@vexon.vn (có thể tài khoản Cloudflare cũ từng chuyển tiếp địa chỉ này).
2. **Báo bên IT của công ty:** giữ nguyên nameserver `albert`/`tina`; hỏi trước đây có những địa chỉ @vexon.vn nào.
3. **Google Search Console** (tạm dừng 27/12/2026: chờ công ty có tài khoản Google riêng, không dùng Gmail cá nhân): thêm tài sản kiểu Miền `vexon.vn`, xác minh bằng **thêm** một bản ghi TXT (cho người dùng xem trước khi thêm), rồi gửi `https://vexon.vn/sitemap.xml`. Tên miền có sẵn TXT `google-site-verification=...` của ai đó từ trước, chưa rõ của ai, **không xóa**.
4. **Người quản trị dự phòng** cho tài khoản Cloudflare (người của công ty, dùng nút Invite), hoặc đổi email đăng nhập sang email công ty (phải bàn với công ty trước).
5. **Hồ sơ Nguyễn Thị Thêm:** dòng nhỏ trên tên đang là "Điều hành & chiến lược" (trùng CEO). Người dùng chưa chốt có đổi thành "Logistics & chuỗi cung ứng" không. Bản tiếng Anh, tiếng Trung và câu tóm tắt do Claude soạn, nên nhờ chị Thêm đọc lại.

6. **Kết quả rà soát web 27/12/2026, chờ công ty:** xác nhận hoặc bỏ các con số (99.8%, 100%, -30%, 85%, 4 SDGs, ±0.2%, "phản hồi trong 2 giờ"); thay email Gmail trên web bằng địa chỉ @vexon.vn chuyển tiếp về Gmail (người dùng tạo trong Email Routing trước); chốt khách chính (VEXON bán ốc vít hay chỉ đóng gói và vận chuyển) để chỉnh tiêu đề; bổ sung bằng chứng (khách hàng, chứng chỉ, kho, thời gian giao). Trang dài trên điện thoại: chưa chuyển phần ESG/lộ trình vì thanh "Báo giá" dưới màn hình đã nhảy thẳng tới form; người dùng muốn thì chuyển xuống dưới form và sửa thứ tự menu cho khớp. Tốc độ đã tốt (ảnh lớn nhất hiện sau khoảng 1,1 giây), không cần làm.

Làm sau, không gấp:

- Nhờ công ty xác nhận các con số (99,8%, 85%...) và việc đăng tên, ảnh đối tác Marmon.
- Thêm nội dung khi công ty gửi tài liệu thật: trang riêng cho từng dịch vụ, tin tức, dự án, chứng chỉ. **Không tự viết thông tin về công ty.**
- Web3Forms gói miễn phí có thể giới hạn số lượt gửi mỗi tháng; chưa kiểm tra. Chưa rõ khóa được tạo bằng tài khoản Web3Forms nào.

## Nhật ký

- **16/12/2026:** đưa code lên GitHub (ghép với commit README có sẵn trên GitHub). Nối GitHub với Cloudflare, deploy tự động đầu tiên thành công. Bật Email Routing. Thêm Nguyễn Thị Thêm vào ban lãnh đạo (3 cột). Điền khóa Web3Forms, người dùng xác nhận nhận được thư.
- **27/12/2026:** bật xác minh 2 bước Cloudflare (người dùng tự làm). Bật Always Use HTTPS. Tách trang `/en`, `/zh` có sẵn chữ cho Google (hreflang, sitemap, `_redirects` mới), nút ngôn ngữ thành link. Chuyển ảnh sang WebP (3,4 MB → 1,6 MB). Search Console tạm dừng. Rà soát web (improve-website): các nút báo giá và link báo giá cũ giờ trỏ thẳng tới form `#quote-form` (trước là `#contact`, trên điện thoại form nằm dưới hơn một màn hình); giữ chỗ cho ảnh mascot để trang không bị nhảy khi cuộn tới form. Nút "Liên hệ" vẫn trỏ `#contact`. Nới vùng bấm cho nút và link nhỏ trên màn hình cảm ứng (`@media (pointer:coarse)` cuối `style.css`), máy tính không đổi. Bỏ khoảng trắng thừa ở chân trang (`.footer` không còn `margin-top`; khung icon SVG ẩn đặt `width:0;height:0`). Sửa nút lên đầu trang và logo chỉ cuộn được một chút: bỏ `id="top"` khỏi header (header dính đầu màn hình nên trình duyệt coi như đã tới); `#top` không có phần tử nào thì trình duyệt tự về đầu trang. **Không đặt lại `id="top"` cho header.**

## Nguyên tắc

- Không hỏi, không nhập, không lưu mật khẩu, mã 2 bước, mã dự phòng.
- Không đổi nameserver, DNS hay DNSSEC nếu người dùng chưa yêu cầu. Thêm bản ghi mới cũng phải cho người dùng xem trước. Không xóa bản ghi MX, TXT, DKIM.
- Không bật HSTS. Không đổi chế độ SSL/TLS.
- Không tạo Worker mới, không đổi tên Worker `vexon`, không đổi `name` trong `wrangler.jsonc`.
- Hỏi trước khi push lên `main`. Không dùng `git push --force`. Mỗi lúc chỉ một agent push lên `main`.
- Không dùng Gmail cá nhân của người dùng làm email nhận thư hay tài khoản của công ty.
- Gửi thử form hay email thì ghi rõ "[KIỂM TRA]" vì thư về hộp thư thật của công ty.
- Không tự viết số liệu, thành tích, đối tác hay tiểu sử cho công ty. Bản dịch do agent soạn phải báo người dùng để nhờ người trong cuộc đọc lại.
