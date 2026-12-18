# Kiểm chứng Portfolio V2

Ngày 18/12/2026 · Windows · [Bản production local](http://127.0.0.1:3000/). Next 16.5.3, Node 22.14. Lệnh chạy lại có trong [README](../README.md). [Thư viện ảnh và video](../artifacts/review/index.html) có thể mở trực tiếp trên máy. Các tệp bằng chứng trong [artifacts/review](../artifacts/review/) được loại trừ khỏi Git.

## Sửa lỗi đóng gói Vercel

- Trên commit `f47700c`, `next build` thành công nhưng Vercel báo thiếu `.next/server/app/_global-error.rsc`. Bộ kiểm thử `node tests/static.mjs` đã tái hiện đúng lỗi trên bản cũ. Khi dùng adapter riêng, Next.js 16.5.3 đặt RSC trong `.next/server/route-cache`.
- Đã bỏ `adapterPath`, chạy tối ưu HTML sau `next build` bằng `npm run build`. Tệp HTML trang chủ do server local trả về và 3 tệp JavaScript có cùng mã băm SHA-256 trước và sau sửa. Đã kiểm tra lại các tệp RSC, HTML, meta của 7 route (gồm cả hai trang lỗi), module và metadata qua HTTP của 5 trang. Lint, typecheck, build và npm test trên Chromium và WebKit đều thành công.
- Vercel CLI 69.4.0 gặp EPERM khi tạo liên kết tượng trưng trong cache cài đặt builder trên Windows. Trong thư mục tạm đã chạy trực tiếp `@vercel/next` 40.0.2 cùng `@vercel/build-utils` 15.14.2 với Node 26.15.1 và các gói của dự án đã cài từ lockfile. Trình đóng gói gọi `npm run build`, tạo 97 đầu ra và 29 quy tắc route, có `_global-error.rsc` cùng 3 tệp JS trùng mã băm bản local. Đây là kiểm tra builder tại máy. Chưa thực hiện deploy mới trên Vercel.
- [Lighthouse sau sửa](../artifacts/build-verification/artifacts/review/lighthouse.json) trên production local có trung vị 3 lượt mobile đạt 98 điểm, LCP 2,41 giây và desktop 100 điểm, LCP 0,49 giây. CLS bằng 0 trong cả sáu lượt. [Mạng sau sửa](../artifacts/build-verification/artifacts/review/network.json). Các bảng hiệu năng bên dưới lưu mốc trước khi thay đổi nội dung Journey và Toolbox.

### Adapter tích hợp trên Vercel

- Lần build `afa4d58` đã dùng adapter do Vercel cung cấp. Sau khi adapter chạy xong, HTML trang chủ ở `.next/output/functions/index.prerender-fallback.html` nên đọc cố định `.next/server/app/index.html` gây lỗi. Đã tái hiện bằng builder trên với `NEXT_ENABLE_ADAPTER=1` trong bản sao tạm. Trên Windows, môi trường thử nghiệm riêng dùng junction thay symlink cho các thư mục .func. Không cần thay đổi quyền máy hoặc cài thêm gói trong repo.
- Bộ tối ưu nhận diện Build Output v3 qua `.next/output/config.json` và ghi các gói React vào cây static của chính đầu ra đó. Bộ kiểm thử kiểm tra cả HTML, RSC, trang lỗi, JavaScript và Mini Bug ở đúng vị trí. Đã kiểm tra lại cả bản Next.js mặc định và bản đóng gói adapter v3 trong thư mục tạm. Kiểm tra HTTP của tests/static.mjs dùng server tại BASE_URL, mặc định là bản production local.

## Hình ảnh và nội dung

Ảnh so sánh đặt mẫu bên trái, trình duyệt bên phải. Tranh lấy riêng từ hai ảnh được cung cấp. Tên, nút, điều hướng, tiêu đề, thẻ và liên kết là HTML. Biến thể màu, phối cảnh bên dưới và Mini Bug được mô tả trong [ASSETS.md](ASSETS.md).

| Kích thước | Kết quả cuối đo bằng CSS px | Bằng chứng |
| --- | --- | --- |
| 1448 × 1086, DPR 1 | Hero (558,67), kích thước 844 × 530. Hàng CTA y=478, đường phân cách y=599, ảnh đầu tiên y=721. | [Đối chiếu sáng](../artifacts/review/desktop-light-compare.png) · [Tối](../artifacts/review/desktop-dark.png) |
| 426 × 923, DPR 2 | Hero (2,320), kích thước 422 × 265. CTA y=275, đường phân cách y=601, ảnh đầu y=674. | [Đối chiếu tối](../artifacts/review/mobile-dark-compare.png) · [Sáng](../artifacts/review/mobile-light.png) |
| Toàn trang | Đã đi qua từng section để phát hiệu ứng một lần và quay về đầu trang trước khi chụp. | [Desktop sáng](../artifacts/review/desktop-light-full.png) · [Desktop tối](../artifacts/review/desktop-dark-full.png) · [Mobile sáng](../artifacts/review/mobile-light-full.png) · [Mobile tối](../artifacts/review/mobile-dark-full.png) |

Đã căn lại tiêu đề và khoảng nghỉ, bảo vệ viền tranh dưới header. Hero desktop thấp hơn mẫu khoảng 10 px, bìa mobile đầu tiên bắt đầu thấp hơn khoảng 4 px. Nền phẳng, sai khác nhẹ về nét chữ, hạt giấy và mức nén. Đã sửa hiển thị bìa NestJS và Terminal theo tỉ lệ riêng và cảnh Bug bên sổ tay bị mờ khi cuộn ngược. Ảnh trên trang chi tiết là minh họa ý tưởng. Lịch đóng góp lưu 370 ngày từ 14/12/2025 đến 18/12/2026 theo dữ liệu công khai. Hai URL demo Slow Life và Cyberpunk Terminal trả HTTP 200 khi kiểm tra từ máy này. Không kiểm thử chức năng bên trong các ứng dụng ngoài.

[So sánh trước và sau tối ưu tốc độ](../artifacts/review/before-after.json) ở desktop 1448 px và mobile 426 px DPR 2, mỗi cỡ có cả theme sáng và tối. Không có pixel nào trong thanh đầu trang vượt ngưỡng tổng độ lệch RGB trên 27. Trên toàn bộ khung nhìn, tỷ lệ vượt ngưỡng là 0,012–0,092%. Hoạt ảnh vẫn chạy khi chụp nên các ảnh có thể khác pha.

## My journey và Snoopy’s toolbox

- [16 cấu hình production](../artifacts/review/journey/checks.json) gồm Chromium và WebKit, sáng và tối ở 320, 390, 768 và 1440 px. Đã kiểm tra thứ tự công ty, thời gian, vị trí heading, độ trễ và số phím. Ekotek ở trên cùng, TTC Solution ở dưới. Theo chiều từ dưới lên, độ trễ là 0, 95, 190 và 285 ms. Khi rời rồi quay lại, các mốc không phát lại. Lấy mẫu ngay khi danh sách nhận lớp entered để tránh bỏ lỡ hoạt ảnh ngắn trên máy bận.
- Bảy nhóm có 20 phím. Đã thử thêm 22 chiều rộng từ 320 đến 1920 px khi tắt JavaScript trên Chromium. Cả bốn vị trí và 20 phím hiển thị đủ, không tràn ngang. Đã chạy lại lint, typecheck, build, static, story, review, header, layout và motion. Các số đo mạng và Lighthouse bên dưới được lưu từ lượt tối ưu trước thay đổi nội dung này.
- [Desktop 1440](../artifacts/review/journey/chromium-1440-light.png) · [Tablet 768](../artifacts/review/journey/webkit-768-dark.png) · [Hành trình 390](../artifacts/review/journey/webkit-390-dark-section.png) · [Toolbox 390](../artifacts/review/journey/webkit-390-dark-toolbox.png) · [Toolbox 320](../artifacts/review/journey/chromium-320-light-toolbox.png).

## Header và điều hướng

- [Kết quả 8 cấu hình](../artifacts/review/header/checks.json) từ `npm.cmd run header` trên Chromium gồm 1440/768/390/320 px × sáng/tối. Kiểm tra top bằng 0, chiều rộng đủ viewport, không tràn ngang. Chiều cao thay đổi 80 → 64 hoặc 64 → 56 px. Chuỗi cuộn 12, 32, 45, 49, 42, 33, 32 px giữ đúng trạng thái ở khoảng giữa hai ngưỡng. Vị trí Work trong tài liệu lệch dưới 0,1 px khi đổi trạng thái.
- Nhấn Work, About, Contact, vào trực tiếp #work, reload giữa trang, Back/Forward sau reload, logo về đầu, mở chi tiết, quay lại, cuộn nhanh và cuộn từng bước. Đo mép trên heading so với mép dưới header, kiểm tra aria-current, độ dài thanh đọc và vị trí đáy. Đã sửa trường hợp Back sau reload sai vị trí. Menu đóng bằng chọn mục, Escape và bấm ngoài. Khi mở menu không đổi scrollY và Mini Bug không chặn điều hướng.
- [Kiểm tra bổ sung trên 3 trang chi tiết](../artifacts/review/header/projects.json) với Chromium và WebKit ở 390/1440 px, 12 trường hợp. Xác nhận Work đang active khi cuộn. Kiểm tra chớp mắt khi hover, vùng bấm từ 44 px, [giả lập phần khuyết 28 px bằng biến CSS](../artifacts/review/header/webkit-safe.png) và khoảng cách neo phía dưới.
- 44 ảnh trong [header/](../artifacts/review/header/) của bộ test chính. Xem [desktop đầu trang](../artifacts/review/header/1440-light-top.png) · [sau cuộn](../artifacts/review/header/1440-light-work.png) · [tablet](../artifacts/review/header/768-dark-about.png) · [mobile đầu trang](../artifacts/review/header/390-dark-top.png) · [sau cuộn](../artifacts/review/header/390-dark-work.png) · [menu](../artifacts/review/header/390-dark-menu.png) · [320 px](../artifacts/review/header/320-light-detail.png).

## Tải trang và phản hồi

[Network](../artifacts/review/network.json) dùng Chromium, mỗi kịch bản một context trống. Dùng transferSize của navigation và toàn bộ resource sau khi tải 1,6 giây, trước thao tác. Có chi phí ước lượng header của trình duyệt. Đơn vị KiB bằng 1.024 byte. Con số có thể khác số byte Lighthouse.

| Cấu hình | Tổng KiB | JS KiB | Hero KiB | Click Enter / theme tới RAF thứ hai, ms | Long task, ms |
| --- | ---: | ---: | ---: | ---: | --- |
| 1448 sáng DPR 1 | 244,2 | 80,9 | 58,0 | 24,6 / 36,4 | 72 |
| 426 tối DPR 2 | 284,1 | 80,9 | 70,3 | 27,0 / 35,3 | Không ghi nhận |
| 426 OS sáng, lưu tối | 284,1 | 80,9 | 70,3 | 27,3 / 35,0 | Không ghi nhận |
| 1448 OS tối, lưu sáng | 244,2 | 80,9 | 58,0 | 28,7 / 34,5 | 111 |
| 390 tối DPR 1 | 233,7 | 80,9 | 35,2 | 28,5 / 34,6 | Không ghi nhận |
| 412 tối DPR 1,75 | 252,4 | 80,9 | 53,9 | 27,2 / 34,6 | Không ghi nhận |
| 375 sáng DPR 1,5 | 238,5 | 80,9 | 52,2 | 26,3 / 34,8 | Không ghi nhận |

- Đúng một ảnh Hero và một ảnh Slow Life ban đầu trong cả 7 cấu hình, kể cả khi đã lưu theme trái với OS. Preload ưu tiên cao cho Hero và thấp cho Slow Life. Trang dùng một module React với phần phụ thuộc chung qua modulepreload. Gói Mini Bug gồm CSS, SVG và hành vi được nhập động sau load.
- Tổng JS từ 150.151 còn 82.877 byte, giảm 44,8% so với [bản trước](../artifacts/review/before-speed/network.json). Tại 426 px DPR 2 tối, tranh Hero giữ nguyên 71.952 byte và tổng tải giảm từ 366.631 còn 290.911 byte. Phần tải riêng của Mini Bug là 5.504 byte, tương đương 5,38 KiB, đã tính trong tổng JS. Chưa phân bổ CSS và hàm dùng chung giữa các cảnh.
- [Thử thêm 4 lần đổi theme](../artifacts/review/responsive-art.json) ở 412 và 375 px, giữ nguyên khung Hero trước và sau đổi theme. Xem bản 412 px trên [Chromium](../artifacts/review/chromium-412-dark.png) và [WebKit](../artifacts/review/webkit-412-dark.png), tương ứng AVIF và WebP trên máy thử này.
- Tất cả 7 ca có CLS bằng 0 trong đoạn đo và không còn animation chạy trong Hero 600 ms sau khi chuyển đến About. Ghi nhận 2 tác vụ từ 50 ms trở lên trong 7 phiên. Event Timing lớn nhất ghi nhận 32 ms với ngưỡng 16 ms. Độ trễ hai RAF chỉ là ước lượng phản hồi khi click, chưa bao gồm toàn bộ quá trình chuyển theme. Chưa có INP thực địa.

## Kiểm thử trên production

- `npm.cmd run lint`, `npm.cmd run typecheck` và `npm.cmd run build` thành công. Next dựng tĩnh 10 đầu ra. Đã xác minh HTTP 200, một H1, title, description, Open Graph và canonical theo từng đường dẫn trên cả 5 trang nội dung. Đã kiểm tra 404, sitemap.xml, robots.txt và icon. Hai demo bên ngoài chỉ kiểm tra HTTP. Có cấu hình noindex cho preview, không deploy để thử.
- [Kết quả npm test](../artifacts/review/tests.log) gồm Chromium 161 tại 320, 390, 426, 768, 1024, 1366, 1448 và 1920 px, WebKit 27.2 trên Windows tại 390 và 1448 px, mỗi kích thước có hai theme. Không ghi nhận lỗi console, hydration hoặc request lỗi ngoài 404 dự kiến trong bộ này. Node 22.14 có cảnh báo thử nghiệm khi đọc TypeScript trực tiếp trong bài kiểm tra hình học.
- Kiểm tra phím Tab, Enter, Space, Escape, skip link, touch giả lập, menu, đổi theme và reload, Back, vào chi tiết/refresh cả ba dự án, sao chép địa chỉ và chọn văn bản khi quyền clipboard bị từ chối. Khi tắt JS tại 320 px, kiểm tra menu tĩnh, header bám đỉnh, heading Work và liên kết dự án. WebKit Windows thường Tab tới nút trước, nên bài kiểm tra này còn chủ động focus skip link rồi nhấn Enter.
- [Phóng trang 200%](../artifacts/review/zoom-200.png) bằng CDP và kiểm tra reflow ở 683 × 384. Có landscape 844 × 390. Bộ quét cuộn cách 65 px tại tám viewport ghi nhận [203 lần Mini Bug](../artifacts/review/journey/layout.log) hiện và không cắt vào hộp chữ hoặc vùng bấm được kiểm tra. Đây là lấy mẫu, không thể đảm bảo mọi kích thước hoặc mọi thời điểm.
- [Video cuộn](../artifacts/review/story/scroll.webm) đi qua các dự án, About, Journey, Skills, GitHub và Contact. Kiểm tra nhóm đã hiện không phát lại khi đảo chiều. Xem [LED](../artifacts/review/story/led.png), [hành trình](../artifacts/review/story/journey.png), [lịch đóng góp](../artifacts/review/story/github.png) và [footer](../artifacts/review/story/sleeping.png). Mô phỏng `document.hidden` và sự kiện visibilitychange để kiểm tra đuôi dừng rồi tiếp tục, Mini Bug trở lại một lần và bấm được. Không đổi trạng thái hệ thống thật.
- [Video Bug](../artifacts/review/bug.webm) và ảnh [nghỉ](../artifacts/review/idle.png) · [liếc](../artifacts/review/glance.png) · [chạm Enter](../artifacts/review/press.png) · [build](../artifacts/review/build.png) · [reset](../artifacts/review/reset.png) · [đi dạo](../artifacts/review/bug-walk.png) · [được vuốt](../artifacts/review/bug-pet.png) · [nhấn ba lần](../artifacts/review/bug-puzzled.png) · [ngủ](../artifacts/review/bug-sleep.png) · [thở](../artifacts/review/bug-breathe.png). Dùng đồng hồ giả cho thời gian chờ ngủ, đo thay đổi transform của thân sau 780 ms. Có kiểm tra thức dậy, phản ứng từng dự án, giới hạn đường đi, đổi hướng, tiến chuột lại gần, resize và tải lại.
- Hai bộ kiểm tra bị timeout khi chạy nhiều trình duyệt đồng thời trong vòng phát triển. Đã chạy lại lần lượt trên cùng máy, kết quả đơn lẻ nêu trên. Chạy Lighthouse sau các trình duyệt kiểm thử để giảm ảnh hưởng tải chéo.

## Chuyển động luôn bật

[13 lần đo và số pixel thay đổi](../artifacts/review/motion/results.json) · [Từng cặp frame](../artifacts/review/motion/) · [Cách hoạt động](MOTION.md)

- Windows hiện tại trả về ClientAreaAnimation = True khi đọc bằng WPF. Không thay đổi thiết lập của máy. Trạng thái Windows OFF chỉ được mô phỏng bằng cách đặt media reducedMotion của trình duyệt thành reduce. Đã thử cả reduce và no-preference, xác nhận giá trị qua matchMedia trong test. Không có nhánh xử lý prefers-reduced-motion trong ứng dụng, không bộ chọn motion và chỉ có theme trong localStorage.
- Chromium có 8 ca thông thường ở 1448 × 860 và 426 × 923 DPR 2, hai theme và hai tùy chọn hệ điều hành. WebKit thêm 4 ca desktop sáng và mobile tối với cả hai tùy chọn. Đo cặp frame Hero với khoảng chờ 490 ms giữa các lần chụp. Số pixel khác nhau từ 6.361 đến 8.254 với ngưỡng tổng độ lệch RGB trên 27. Kiểm tra cả giá trị transform hoặc opacity của đuôi, cá, thác, gợn nước, dấu hỏi và hạt sáng. Khi Hero ra khỏi vùng nhìn thấy, không còn hoạt ảnh chạy trong tranh, Mini Bug xuất hiện và phản hồi. Khi quay lại, đuôi cử động.
- Ca thứ 13 dùng Chromium 390 px tối, reduce, CPU chậm 6 lần qua CDP và tải nhân tạo 41 ms mỗi frame trong 4 giây để thử nhánh Low. Phát hiện 6.426 pixel thay đổi. Không ép tham số chất lượng trong app. Các chế độ High, Balanced và Low đều xuất hiện trong bộ kiểm tra.
- Giới hạn kiểm chứng gồm mobile, touch, media OS và tải CPU giả lập. Chưa kiểm thử điện thoại vật lý, Safari trên iOS, máy Mac, Android, Windows tắt hiệu ứng thật hay trình đọc màn hình. Trình duyệt có thể hãm animation. Chưa đo FPS liên tục. Không có nút dừng và không tuân theo yêu cầu giảm chuyển động nên vẫn có thể gây khó chịu cho người nhạy cảm. Điểm Lighthouse không chứng minh tuân thủ toàn bộ WCAG.


## Lighthouse

[Chi tiết cả sáu lần](../artifacts/review/lighthouse.json) · Lighthouse 12.8.2, HeadlessChrome 159, server production trên loopback. Mỗi lượt dùng một profile Chrome mới, cache trống, trang chủ ở theme tối. Throttling mô phỏng. Mỗi cột dưới đây là trung vị của ba kết quả cho chính cột đó.

| Cấu hình | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop 1350 × 940, DPR 1, RTT 40 ms, 10.240 Kbps, CPU ×1 | 100 | 100 | 100 | 100 | 0,25 s | 0,49 s | 0 ms | 0 |
| Mobile 412 × 823, DPR 1,75, RTT 150 ms, 1.638,4 Kbps, CPU ×4 | 99 | 100 | 100 | 100 | 0,92 s | 2,26 s | 3 ms | 0 |

| Lượt | Điểm | LCP, ms | TBT, ms | CLS |
| --- | ---: | ---: | ---: | ---: |
| [Mobile 1](../artifacts/review/mobile-lh-1.json) | 98 | 2275 | 3 | 0 |
| [Mobile 2](../artifacts/review/mobile-lh-2.json) | 99 | 2261 | 2 | 0 |
| [Mobile 3](../artifacts/review/mobile-lh-3.json) | 99 | 2260 | 3,5 | 0 |
| [Desktop 1](../artifacts/review/desktop-lh-1.json) | 100 | 535 | 0 | 0 |
| [Desktop 2](../artifacts/review/desktop-lh-2.json) | 100 | 492 | 0 | 0 |
| [Desktop 3](../artifacts/review/desktop-lh-3.json) | 100 | 493 | 0 | 0 |

**Cả 6 lượt đều đạt mục tiêu** Performance ≥90, Accessibility ≥95, LCP ≤2,5 giây và CLS ≤0,1. [Mốc trước tối ưu](../artifacts/review/before-speed/lighthouse.json) có trung vị mobile 89 điểm, LCP 3,26 giây, TBT 202 ms. Bản mới giảm tổng byte Lighthouse mobile từ 368.439 xuống 259.714. Không suy ra INP hoặc tốc độ trên thiết bị người dùng từ các kết quả mô phỏng.

### Các thay đổi đã đo

- Giữ Next.js App Router, TypeScript và React. Chỉ xử lý trang HTML hoàn chỉnh đã đánh dấu data-static-page. Bước sau build dùng scripts/optimize-pages.mjs và scripts/static-pages.mjs để thay phần khởi động router và dữ liệu Flight nội tuyến ở các trang điều hướng bằng liên kết HTML. scripts/client.tsx khởi tạo đúng các vùng tương tác. esbuild và parse5 chỉ dùng ở bước build. Trang mới chưa đánh dấu và trang lỗi dùng cơ chế mặc định.
- Cần kiểm tra lại bước tối ưu HTML nếu đổi phiên bản Next.js, dùng Server Actions hay thêm component cần tương tác ngoài các vùng này. Bài kiểm tra `node tests/static.mjs` kiểm tra đầu ra, module, metadata trên 5 URL và đảm bảo bộ tối ưu giữ nguyên trang không đăng ký. Bản dev vẫn dùng Next mặc định. Đã thử mở menu, đổi theme, bấm Enter và vuốt Mini Bug trên dev 3001.
- Ảnh 720 px cho mobile DPR trung bình và ảnh Slow Life tối 640 px giảm thêm dữ liệu. Giữ master 844 px ở DPR 2 theo mẫu. Mỗi phép đo dùng bản đầy đủ hiệu ứng, không tắt tính năng riêng cho Lighthouse.
