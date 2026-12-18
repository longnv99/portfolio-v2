# Quản lý dự án

Nội dung của các trang dự án nằm trong mảng `projects` tại [content.seed.json](../design/content.seed.json). Giữ lời giới thiệu bằng tiếng Anh. Chỉ ghi vai trò, công nghệ và kết quả có thể xác thực. Không dùng ảnh minh họa thay ảnh chụp sản phẩm.

## Thêm một dự án

1. Thêm một object có `slug` duy nhất gồm chữ thường ASCII, số và dấu gạch nối, `title`, `summary`, `stack` là danh sách chuỗi không trùng, không rỗng. Không cần tạo file route.
2. Đặt `order` là số để xếp tăng dần. Mục không có số nằm cuối, giữ thứ tự nhập nếu bằng nhau. Trang chủ lấy tối đa ba mục có `featured` bằng true theo thứ tự đó. /work, sitemap, Previous, Next và đường dẫn tĩnh dùng toàn bộ danh sách. Archive chỉ là danh sách liên kết ngoài.
3. Tùy dữ liệu có thể thêm `subtitle`, `category`, `description`, `role`, `challenge`, các mảng chuỗi `features`, `decisions`, `results` và `additionalTools`. Các mục thiếu dữ liệu được bỏ qua. Dùng HTTPS cho `source` và `demo`, đặt nhãn tùy chọn bằng `demoLabel`.
4. Bìa có thể dùng `artwork` bằng lake, server hoặc terminal từ [registry](../lib/projects.ts). Muốn đổi sang hình riêng, bỏ artwork và dùng `thumbnail` gồm src, width, height và alt. Thiếu cả hai sẽ dùng bức máy tính. Ảnh đặt tại public/art, đường dẫn từ /art/, định dạng WebP, AVIF, PNG, JPEG hoặc SVG. Thêm `gallery` dưới dạng mảng ảnh chụp thực cùng cấu trúc, có thể thêm caption. Kích thước phải khớp tỉ lệ file để giữ chỗ trước khi tải. Ảnh đầu tiên được dùng cho Open Graph, dự phòng bằng bìa.
5. Chạy `node --experimental-strip-types tests/project-data.mjs`, `npm.cmd run typecheck`, `npm.cmd run build`. Sau khi mở server như [README](../README.md), chạy `node tests/static.mjs`, `node tests/projects.mjs` và xem ảnh tại artifacts/polish/projects. Nếu thay nhóm dự án nổi bật, kiểm tra các kịch bản dành riêng cho ba dự án đầu trong tests/portfolio.mjs, header.mjs và story.mjs.

## Nguồn kiểm tra ngày 18/12/2026

- [Slow Life, 79e6c81](https://github.com/longnv99/slow-life-farm/tree/79e6c81b4aad1785c07bb59f951ff984ef1ede92) gồm README, src/world/target.ts, input/browser.ts, farm/farm.ts, fishing/fishing.ts, render/batch.ts và persistence/save.ts trong src. Ảnh preview-farm.webp chụp từ [bản chơi trực tiếp](https://slow-life-farm-brown.vercel.app/) ở hiên nhà lúc tối.
- [NestJS, 99a99e8](https://github.com/longnv99/boilerplate-nestjs/tree/99a99e8ac968c5555ff61e6d5ae9ffbb8255f76c) gồm README, src/modules/auth/auth.service.ts, guards/roles.guard.ts và src/repositories/base/base.abstract.repository.ts. Không có gallery.
- [Terminal, 39157d0](https://github.com/longnv99/vibe-code-ui-cyberpunk/tree/39157d08a1d8dc1d2a2b69eca6c696d50de679e7) gồm README, index.html, cyberpunk.js và cyberpunk.css. Hai ảnh preview-systems.webp và preview-data.webp chụp từ [bản demo](https://vibe-code-ui-cyberpunk.vercel.app/). Dữ liệu biểu đồ là mô phỏng.

## Lịch GitHub

Build đọc hai file cục bộ. Chạy `node scripts/contributions.mjs` để lấy lịch công khai hoặc truyền đường dẫn tới HTML lịch đã lưu. Script từ chối ngày trùng, thiếu, bản cũ hơn hoặc lỗi mạng. Kiểm tra diff của lib/calendar.json và public/art/contributions.svg. SVG giữ nguyên năm mức do GitHub cung cấp, không suy ra số commit.

[Mẫu Actions](workflows/contributions.yml) nằm ngoài .github/workflows và chưa được kích hoạt. Khi chủ dự án cho phép, đặt bản sao vào .github/workflows để chạy thứ Hai 03:23 UTC hoặc chạy thủ công. Workflow cần quyền contents write của GitHub Actions, chỉ ghi hai file khi thay đổi và không dùng token trên client. Nhánh được bảo vệ có thể cần quy trình PR. Push của bot có thể khởi động một bản build Vercel. Nếu cập nhật thất bại, phiên bản đang phục vụ tiếp tục dùng snapshot trước đó.
