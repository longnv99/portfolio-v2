# Portfolio V2

- Đầu vào · Đã đọc PROMPT, START-HERE, seed và xem cả hai mẫu. Thư mục mới, chưa có Git. Đã kiểm tra README profile và 5 kho dự án. Tiếp theo dựng nền tảng Next tại root, rồi so giao diện với mẫu trước khi thêm phần dưới và chuyển động.

- 1 · Nền tảng đã chạy HTTP 200 trên 127.0.0.1:3030 với Node 22.14, Next 16.5.3, TypeScript strict. Đã có font, token, header, đường dẫn tĩnh và dữ liệu. Tiếp theo chạy npm run assets, căn Hero và Selected work bằng ảnh Playwright.

- 2 · Đã tách và nén WebP, căn layout sau ba vòng chụp. Khung tranh sáng ở (558,57), tối mobile ở (2,316) CSS px. Hàng dự án bắt đầu quanh y=721/670. Ảnh so sánh trái mẫu, phải trình duyệt ở artifacts/review. Tiếp theo hoàn chỉnh các section, chi tiết, SEO và minh họa bổ sung.

- 3 · Hoàn thiện About, timeline, toolbox, GitHub, contact, footer, /work, Archive, ba trang chi tiết, metadata, sitemap, robots và 404. Đã chạy typecheck và xem ảnh toàn trang. Dữ liệu lịch lấy qua scripts/contributions.mjs. Tiếp theo animation cục bộ trên tranh, kiểm tra Enter và Mini Bug.

- 4 · Đã có tracking, mắt, đuôi, thác, dấu hỏi, Enter, thẻ dự án, bướm và các cảnh dưới. Mini Bug tải trễ, đi theo hành lang, ngủ, phản hồi và thức dậy. Đã sửa ngưỡng làm tròn ở #work và nhìn thấy Bug tại 320–1920 px. Tiếp theo chạy bộ kiểm thử production, lưu ảnh/clip và đo hiệu năng.

- 5 · Kiểm tra production ban đầu trên Chromium 161 và WebKit 27.2. Đã thử 8 chiều rộng, hai theme, route, Back, tắt JS, bàn phím, touch giả lập, Clipboard và timer. WebKit Windows Tab mặc định đến nút theme, kiểm tra skip link bằng focus và Enter. Đã dò va chạm khi cuộn, kiểm tra zoom mô phỏng. Sẽ chạy lại toàn bộ trên bản sau tối ưu.


- Cập nhật mục 8 · Thay quy tắc cũ. Đã gỡ tùy chọn motion và Mini Bug, bỏ kiểm tra giảm chuyển động ở runtime. Thêm cá, đom đóm, nhịp thở và chớp mắt. Đo nhịp bằng các đợt RAF ngắn. Đang kiểm chứng lại trên production.

- Cập nhật chuyển cảnh · Đã áp dụng 9 hiệu ứng theo từng nhóm, thứ tự intro, tranh dự án, timeline SVG, phím, wave 12 nhóm, thư và cảnh ngủ. Xem thủ công các ảnh đoạn quay ở artifacts/review/story. Đã tăng khoảng trống trong timeline để tránh giao nhau lúc chữ đang hiện.

- Cập nhật header · Đã có sticky header, safe area, hai ngưỡng, gạch chân, thanh đọc và menu. Đã sửa Back sau reload và chuyển khoảng bù neo sang scroll-margin của nội dung để focus nút không kéo trang. Đang chạy lại trên 1440, 768, 390 và 320.

- 6 · Đã xác minh lại 8 cấu hình header, 13 trường hợp chuyển động, trang khi tắt JavaScript và sự kiện ẩn/hiện tab mô phỏng. Đo lần đầu sau thay đổi, mobile đạt 89 điểm và LCP 3,69 giây. Đã tìm thấy ảnh thẻ bị ép ngang và Bug ở About bị mờ khi cuộn ngược. Đã sửa lớp tranh, thêm AVIF có WebP dự phòng. Tiếp theo xác minh ảnh, tương tác và đo lại trên production.

- 6 · Xác minh bản AVIF. 5/5 lựa chọn mạng chỉ tải một Hero, Chromium dùng AVIF, WebKit Windows dùng WebP. Mobile 426 tối DPR 2 còn 366.631 byte tổng, JS 150.151 byte và Mini Bug riêng 5.773 byte. Đã xem ảnh trước/sau header, kiểm tra 12 lượt trang chi tiết và cả hai trình duyệt. npm test, header, story, scenes thành công. Xem ảnh ở artifacts/review/index.html. Đang đo lại chuyển động và Lighthouse trên bản này.

- 7 · Bàn giao tại http://127.0.0.1:3000/. Lint, typecheck, build, test, header, review, story, scenes, motion và network đã chạy thành công. Đã xem ảnh thật và so mẫu. Xem docs/QA.md, docs/MOTION.md, docs/ASSETS.md, README.md và artifacts/review/index.html. Lighthouse 3 lượt mỗi cấu hình cho desktop 100, LCP 0,66 giây và mobile 89, LCP 3,26 giây. Mobile còn thiếu 1 điểm Performance, LCP vượt đích 0,76 giây. Nếu tiếp tục tối ưu, xem phần render delay, chi phí JS và layout trong các báo cáo mobile-lh-*.json. Chưa đo INP hiện trường, chưa thử thiết bị thật hay Windows OFF thật. Không commit, push hoặc deploy.

- 8 · Tiếp tục tối ưu mobile. Đã giữ số đo và ảnh trước tối ưu trong artifacts/review/before-speed. So sánh trên bản thử cho thấy hạ ưu tiên ảnh Slow Life chưa đủ. Tách 4 vùng tương tác dùng cùng component React trên HTML đã dựng sẵn của Next. Hai lần đo thăm dò đạt 97, LCP 2,48–2,49 giây. Đang kiểm tra thêm cỡ 720 px, thứ tự tải module, giao diện và hồi quy trên bản mới.

- 9 · Build đã xử lý HTML hoàn chỉnh trên 5 trang nội dung. Đã kiểm tra các thẻ metadata và tải module qua node tests/static.mjs. Lighthouse 12.8.2 trên bản production sau tối ưu, 3 lượt cache trống, trung vị desktop 100 và LCP 0,493 giây, mobile 99 và LCP 2,261 giây. CLS bằng 0 cả 6 lượt. Tiếp tục kiểm chứng mạng, giao diện, tương tác và cập nhật docs/QA.md.

- 10 · Xác minh sau tối ưu ngày 18/12/2026. Đã chạy lại lint, typecheck, build, node tests/static.mjs, npm test và các bộ header, review, network, motion, story, scenes. Đã xem ảnh header trước và sau cuộn, Mini Bug, chuyển cảnh và ảnh đối chiếu. 8 cấu hình header, 12 lượt chi tiết dự án, 13 lượt chuyển động và 7 lượt đo mạng đều đạt. So với bản trước, cả 4 ảnh đầu trang không có pixel header nào vượt ngưỡng chênh RGB 27. JavaScript từ 150.151 còn 82.877 byte. Lần build cuối giữ nguyên mã băm HTML trang chủ và 3 tệp JavaScript của trang đã đo. Đã kiểm tra menu, Enter, Mini Bug và theme trên cả production 3000 và dev 3001. Cả 6 lượt Lighthouse đạt mục tiêu. Xem docs/QA.md và artifacts/review/index.html. Cần kiểm tra lại adapter với tests/static.mjs khi nâng Next. Mobile và Windows tắt hiệu ứng dùng giả lập, chưa đo INP thực địa hay FPS liên tục. Không commit, push hoặc deploy.

- 11 · My journey. Thay các mốc học tập và dòng Now bằng bốn công việc chủ portfolio cung cấp trong design/content.seed.json. Ekotek nằm trên cùng. Đã kiểm tra trên dev ở 320, 390, 768 và 1440 px, chỉnh cách ngắt chức danh và khép các khoảng hở trên đường nối. Kiểm tra tiếp bản production và thứ tự hoạt ảnh từ TTC Solution lên Ekotek.

- 12 · Toolbox. Giữ các kỹ năng cũ và thêm Vue, Express, MySQL, C#, Avalonia, Claude, Codex, GLM (Z.ai) và MiniMax. Đã điều chỉnh kích thước nhãn, số hàng phím theo độ rộng cột. Đã build lại production, kiểm tra đầu ra tĩnh và bổ sung kiểm thử 4 mốc cùng 7 nhóm kỹ năng vào tests/story.mjs. Đang xác minh hiển thị và chuyển động.

- 13 · Bản production tại http://127.0.0.1:3000/#experience. Lint, typecheck, build, kiểm tra 5 trang tĩnh, story, header, review, layout và motion đã đạt. Xem ảnh trong artifacts/review/index.html#journey và số đo trong docs/QA.md. 16 cấu hình Chromium/WebKit có đủ 4 mốc và 7 nhóm với 20 phím. Đã kiểm tra 22 chiều rộng khi tắt JS, 203 vị trí Mini Bug và 13 lượt chuyển động. Cập nhật PROMPT.md, README.md, docs/ASSETS.md và docs/MOTION.md. Chưa commit, push hoặc deploy.

- 14 · Theo yêu cầu của chủ dự án, khởi tạo Git trên nhánh main và cấu hình origin tới https://github.com/longnv99/portfolio-v2.git cho lần push đầu. Đã kiểm tra danh sách 96 tệp, bao gồm mã nguồn, dữ liệu, hai mẫu thiết kế, tài nguyên, bộ kiểm thử và tài liệu. Thư mục artifacts chứa bằng chứng kiểm thử cục bộ được loại khỏi Git. Không thực hiện deploy.

- 15 · Khắc phục lỗi đóng gói Vercel của f47700c. Thêm kiểm tra tệp đầu ra trong tests/static.mjs, xác nhận lỗi thiếu _global-error.rsc trên bản cũ. Bỏ adapterPath. Sau next build, scripts/optimize-pages.mjs chỉ ghi HTML đã chọn và module phía trình duyệt. Đã qua 7 route, 5 kiểm tra HTTP và đối chiếu mã băm HTML trang chủ cùng 3 tệp JavaScript trước và sau sửa. Kiểm tra thêm bằng Vercel CLI trong bản sao tạm.

- 16 · Đã chạy lint, typecheck, build, npm test, kiểm tra 7 route trên đĩa và 5 trang HTTP, 7 cấu hình mạng và 6 lượt Lighthouse. Trung vị Performance mobile 98, desktop 100. Vercel CLI bị EPERM khi cài bằng symlink. Chạy trực tiếp builder @vercel/next 40.0.2 trên Node 26.15.1 thành công với 97 đầu ra và 29 quy tắc route. Có đủ _global-error.rsc và ba bundle JS. Xem docs/QA.md. Bản sửa đang ở local, chưa commit, push hoặc deploy.

- 17 · Theo yêu cầu của chủ dự án, đưa bản sửa đóng gói Vercel lên nhánh main của longnv99/portfolio-v2. Bản sửa gồm bước tối ưu HTML sau next build, kiểm thử các tệp prerender và tài liệu. Phần tích hợp GitHub của Vercel sẽ xử lý lần build trên máy chủ.

- 18 · Sau khi push afa4d58, Vercel bật adapter tích hợp và tạo Build Output v3. Đã tái hiện thiếu .next/server/app/index.html, chuyển bộ tối ưu sang đọc HTML và ghi bundle trong cây .next/output khi có cấu hình v3. Đã kiểm tra đầu ra ở cả hai chế độ, bổ sung kiểm thử cho các gói JavaScript và trang lỗi. Tiếp tục theo dõi build tự động của bản sửa.
