# Portfolio V2 · Snoopy & Bug

Portfolio của Nguyễn Văn Long. Next.js App Router dựng sẵn các trang bằng TypeScript strict. Chữ, liên kết và nội dung dự án hiển thị được khi tắt JavaScript. Không có cơ sở dữ liệu, khóa dịch vụ hoặc API chạy trong trang.

## Chạy trên Windows

Mở PowerShell ở thư mục có `package.json`. Dự án đã chạy với Node 22.14 và npm 11.6. Các lệnh dùng đuôi .cmd để tránh vấn đề execution policy với npm.ps1.

```powershell
npm.cmd ci
npm.cmd run dev -- -H 127.0.0.1 -p 3030
```

Mở [bản phát triển](http://127.0.0.1:3030/). Dùng Ctrl+C để dừng. Để chạy [bản production](http://127.0.0.1:3000/) khi cổng 3000 trống, dùng các lệnh sau.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
npm.cmd run start -- -H 127.0.0.1 -p 3000
```

## Kiểm tra

Giữ server production đang chạy. Mở terminal khác. Cần Chrome cục bộ cho Lighthouse và tải trình duyệt Playwright lần đầu trên máy mới.

```powershell
npx.cmd playwright install --only-shell chromium webkit
npm.cmd test
npm.cmd run review
npm.cmd run polish
npm.cmd run interactions
npm.cmd run scenes
npm.cmd run motion
npm.cmd run story
npm.cmd run header
node tests/static.mjs
node tests/calendar.mjs
npm.cmd run network
npm.cmd run measure
```

- `test` kiểm tra giới hạn đường đi, bàn phím, giao diện, điều hướng, copy, trạng thái mèo và dò vùng bấm khi cuộn. Node 22.14 có thể báo thử nghiệm khi đọc TypeScript của bài kiểm tra hình học.
- `review` chụp bốn trạng thái và ảnh toàn trang. Tên kết thúc bằng `-compare.png` đặt mẫu bên trái và ảnh thật bên phải ở cùng tỉ lệ. `scenes` lưu clip và ảnh tương tác.
- `motion` so sánh frame thực tế, `story` quay cảnh khi cuộn và mô phỏng đổi trạng thái hiển thị của tab. `header` kiểm tra ngưỡng, vị trí, menu, lịch sử và ảnh trước/sau ở bốn kích thước.
- `network` kiểm tra các lựa chọn theme, tài nguyên khi chưa cuộn và độ trễ tương tác trong lab. `measure` chạy Lighthouse ba lượt mỗi cấu hình. Nên đo riêng khi máy rảnh. Có thể dùng `node tests/measure.mjs 1` để chẩn đoán nhanh.
- Nếu dùng cổng khác, đặt `$env:BASE_URL='http://127.0.0.1:3100/'` trước khi kiểm tra. Kết quả tại `artifacts/review/`. Xem [QA](docs/QA.md), [nguồn tài nguyên](docs/ASSETS.md) và [tiến độ](docs/PROGRESS.md).

## Cách bản production tải trang

Dùng `npm.cmd run build` trên Windows hoặc `npm run build` trên Vercel. Lệnh này chạy `next build` trước, sau đó chạy `node scripts/optimize-pages.mjs`. Bản Next.js thông thường ghi trang vào `.next/server/app` và JavaScript vào `.next/static/portfolio`. Khi adapter tích hợp của Vercel đã tạo `.next/output/config.json`, bước tối ưu xử lý HTML trong `.next/output/functions` và ghi JavaScript vào `.next/output/static/_next/static/portfolio`. Nếu chỉ gọi `next build`, trang vẫn dùng JavaScript mặc định của Next.js.

Bộ tối ưu đọc danh sách trang tĩnh từ `.next/prerender-manifest.json`. Trên năm trang nội dung có `data-static-page`, `scripts/static-pages.mjs` thay phần khởi động router và dữ liệu Flight nội tuyến bằng module React nhỏ hơn. Trình duyệt chuyển trang qua liên kết HTML. Các tệp RSC, metadata và trang lỗi được giữ nguyên. Bản dev vẫn dùng cơ chế mặc định của Next.

Giữ adapter do nền tảng cung cấp nếu có. Không đăng ký bộ tối ưu HTML bằng `adapterPath`. Với Next.js 16.5.3, cấu hình đó chuyển dữ liệu vào `.next/server/route-cache` và khiến trình đóng gói Vercel không tìm thấy `.next/server/app/_global-error.rsc`.

- `parse5` xác định vị trí thẻ trong HTML, `esbuild` đóng gói các component đang dùng. Hai gói chỉ cần lúc build. Không bỏ devDependencies khi cài trên máy build.
- Thêm một vùng tương tác vào trang đã tối ưu cần đăng ký cả trong `scripts/client.tsx` và danh sách vùng trong bộ xử lý. Khởi tạo lại đúng props của bản render server. Với một trang mới cần Server Actions, router phía client hay thành phần động chưa đăng ký, để trang đó dùng cơ chế mặc định bằng cách bỏ thuộc tính `data-static-page` trên trang đó.
- Sau khi nâng Next, kiểm tra lại các tệp đầu ra, trang lỗi, cấu trúc HTML và tệp module bằng `node tests/static.mjs` trên production rồi chạy các bài kiểm thử tương tác. Dữ liệu của Next có thể thay đổi giữa các phiên bản. Xem [kiểm chứng hiệu năng](docs/QA.md).

## Chỉnh nội dung

- `design/content.seed.json` chứa thông tin cá nhân, timeline, kỹ năng, dự án, nguồn và demo. `lib/projects.ts` kiểm tra schema và chọn minh họa. `milestones` lưu cả bốn vị trí theo thứ tự mới nhất trước, `skills` chứa các nhóm phím của Toolbox. Câu chuyện về Bug nằm trong `components/Below.tsx`.
- [Thêm dự án, đổi bìa, cập nhật lịch GitHub](docs/PROJECTS.md). [Thêm chuyển động và hành vi](docs/MOTION.md). `npm.cmd run polish` chụp năm chiều rộng ở hai theme. `npm.cmd run interactions` kiểm tra thao tác, gallery, theme, bàn phím, va chạm khi phóng to và nhiều frame. Nếu dùng cổng khác, đặt `$env:BASE_URL='http://127.0.0.1:3030/'` tương ứng với server production.
- `app/base.css` chứa màu, font và bố cục menu. `app/header.css` và `lib/navigation.ts` xử lý sticky, đường gạch chân và thanh tiến trình. `lib/entrance.ts` và `app/story.css` quản lý chuyển cảnh. `app/home.css`, `app/sections.css` và `app/motion.css` lần lượt quản lý Hero và lưới, phần dưới, chuyển động. `components/HeroArt.tsx` dùng tọa độ 844 × 530 cho từng tranh.
- `components/Cat.tsx` chứa hình gốc SVG. Sửa điểm đỗ trong `lib/paths.ts`, hành vi trong `lib/behaviour.ts`, pose trong `components/mini.css`. Khi thay khoảng cách section, chạy lại `node tests/layout.mjs`.
- Nhấn phím Enter màu coral trong tranh hoặc Tab đến phím rồi Enter/Space. Cuộn đến Work để gặp Mini Bug. Vuốt bằng click hoặc chạm, bấm ba lần để thấy dấu hỏi. Sau 24,5 giây nghỉ, mèo ngủ. Chỉ lựa chọn theme được lưu. Animation và Mini Bug luôn hoạt động dù hệ điều hành yêu cầu giảm chuyển động. Xem [cơ chế điều chỉnh và giới hạn tiếp cận](docs/MOTION.md).
- Để cập nhật lịch đóng góp, chạy `node scripts/contributions.mjs` trên máy có mạng, kiểm tra `lib/calendar.json` và `public/art/contributions.svg`, sau đó build lại. Nếu GitHub đổi cấu trúc, script báo lỗi và giữ bản cũ khi dữ liệu không đủ.
- Mặc định canonical là https://snoopy.io.vn. Cấu hình `SITE_URL` khi build nếu thay domain. Đặt `NO_INDEX=1` khi build bản xem thử. `VERCEL_ENV=preview` cũng kích hoạt noindex và chặn robot. Không có bước deploy tự động.
