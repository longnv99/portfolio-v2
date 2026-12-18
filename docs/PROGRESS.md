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

### 19 · Visual Polish 01 — lưới và chữ
- Đã đo production 1b65a1e trước khi sửa, ba lần mỗi cấu hình. Trung vị desktop/mobile Performance 100/99, LCP 490/2261 ms, TBT 0/4,5 ms, CLS 0. JS 82.980 B. Không thay dependency.
- app/{base,home,story,sections}.css dùng khoảng (710,1000] và lề liên tục, giới hạn cỡ chữ bằng clamp. Đã xem ảnh tests/polish.mjs trước/sau tại năm khổ trong artifacts/polish/{before,layout}.
- tests/layout.mjs bổ sung kiểm tra dải 755–769, các chiều rộng 320–2560 và mô phỏng reflow. Đã qua các điểm kiểm tra va chạm ở tám kích thước trên dev. Header và kiểm tra production được đối chiếu lại ở bước cuối. Zoom trình duyệt thật chưa thử.
- Tiếp theo dự kiến 8–12 phút cho bốn cảnh và các tương tác.

### 20 · Visual Polish 02 — xưởng vẽ và tương tác
- design/workshop.png, scripts/{art,workshop}.mjs, public/art, components/{Drawings,Cat,Below,Activity,CopyEmail}, app/{layout,sections,story,motion,workshop}, lib/{content,entrance,workshop}, design/content.seed.json. Bốn lát AVIF/WebP dùng chung nền trong suốt, lá, bút, giấy, tem, bánh răng, màn hình và mèo có lớp riêng. Phím công nghệ phản hồi chạm, focus và phím mũi tên. Thêm thanh chọn tuần và phản hồi khi sao chép thành công.
- scripts/contributions.mjs kiểm tra lịch, làm mới 370 ngày từ GitHub với 17 ngày có hoạt động, thay đổi một mức so với bản đầu. Mẫu docs/workflows/contributions.yml chưa kích hoạt. Không có token client.
- Đã chạy typecheck, build, tests/polish.mjs scenes và tests/workshop.mjs production. Ảnh so sánh đạt cả hai theme với hai tùy chọn motion. Đã chỉnh trán mèo và vị trí phong bì sau khi xem ảnh. Lượt header dev trùng lúc Fast Refresh lỗi tại 320 dark, đang chạy lại ở production. Cần xử lý việc Bug xuất hiện hai lần cạnh thư trong lúc bàn giao cảnh.
- Dự kiến 5–8 phút cho hành vi Mini Bug.

### 21 · Visual Polish 03 — tính cách và đường đi
- lib/{behaviour,paths}.ts và components/mini.css dùng lại tuyến đi, bộ hẹn giờ và tư thế sẵn có. Thêm mức ưu tiên và hồi chiêu cho tò mò, liếm chân, vươn vai, chơi, nhìn, thức dậy. Chớp mắt 3–8 s, giật tai 5–14 s, đi ít hơn, giữ giấc ngủ 24,5 s. Vuốt ngang có tim, cuộn dọc do trình duyệt xử lý. app/workshop.css chỉ cho một Bug nghịch thư tại một thời điểm.
- tests/geometry.mjs, tests/personality.mjs và story đều đạt. Đã xem các frame 1440 và 390 trong artifacts/polish/bug. Kiểm tra phóng to qua CDP và xoay viewport. Header production của giai đoạn trước đạt cả tám cấu hình, không tái hiện lỗi ở dev. Chưa kiểm thử máy cảm ứng vật lý.
- Tiếp theo dự kiến 3–5 phút cho chuyển theme, trạng thái hover, focus và xem lại các chuyển động.

### 22 · Visual Polish 04 — chuyển động, theme và phản hồi
- app/{layout,motion,workshop}, components/Controls.tsx, lib/{behaviour,entrance}.ts thêm chuyển màu chữ/nền, xoay icon, phản hồi tiêu đề, mũi tên và liên kết khi focus. Gộp listener xóa độ nghiêng và chỉ preload hình Hero ở đầu trang. Không thay chế độ motion luôn bật.
- Build production, tests/{theme,personality,polish,network}.mjs đạt. Quan sát được 6 và 17 màu nền trung gian trên desktop/mobile trong lượt này, hộp tên không đổi, chỉ tải đúng một Hero. Đã xem ảnh trong artifacts/polish/{motion,theme}. Chạy lại toàn bộ motion trên bản cuối.
- Tiếp theo dự kiến 6–10 phút để viết case study có nguồn và đưa ảnh thật vào trang dự án.

### 23 · Visual Polish 05 — nội dung và trang dự án
- Đã đọc README và source ở cả ba repo. Cập nhật About bằng tiếng Anh, case study, gallery tùy dữ liệu, Previous/Next và CTA trong design/content.seed.json, app/work, app/sections.css, components/{Below,ProjectCard,ProjectLinks}, lib/{content,projects,entrance}. Ba WebP preview trong public/art là ảnh chụp demo, không có ảnh giả cho backend.
- Typecheck và tests/polish.mjs content đạt năm chiều rộng × hai theme. Ảnh toàn trang chụp sớm có khoảng trống do lazy load, đã sửa script cuộn tới gallery và chờ decode. Kiểm tra chi tiết bổ sung bằng tests/projects.mjs. Chưa gán vai trò hay kết quả định lượng khi không có nguồn.
- Dự kiến 5–7 phút cho kiểm tra schema và build với fixture.

### 24 · Visual Polish 06 — model và build tĩnh
- lib/{projects,content}, app/{page,work}, components/{ProjectCard,ProjectLinks,mini.css}, lib/behaviour.ts, package.json và tests/{layout,project-data,projects}.mjs. Schema kiểm tra khóa, URL, ảnh và trường tùy chọn, tách artwork khỏi slug, giới hạn ba featured. README, docs/{PROJECTS,MOTION,ASSETS} hướng dẫn vận hành.
- Đã đọc scripts/static-pages.mjs, scripts/client.tsx, scripts/optimize-pages.mjs và next.config.ts. Không thêm vùng hydrate. Lint, typecheck và kiểm tra model đạt. Chạy build có bốn featured trong bản sao riêng, static kiểm tra các trang, projects xác nhận thứ tự, ảnh dự phòng, điều hướng và keyboard ở 320, 768, 1440. Đã khôi phục file dữ liệu ba dự án của bản sao. Không thêm fixture vào repo.
- Còn phải đo lại tốc độ. Trình duyệt đã nạp một số ảnh lazy quá sớm. Dự kiến 8–12 phút cho tối ưu, build, kiểm thử tổng thể và báo cáo.

### 25 · Visual Polish 07 — nghiệm thu local
- components/Activity.tsx, app/{workshop,home}.css, tests/{layout,network,calendar}.mjs và docs/QA.md. Đã giới hạn tải sớm tranh phụ bằng IntersectionObserver, chừa chỗ theo tỉ lệ, sửa lề Toolbox để không khuất dưới header và căn dòng nghề nghiệp trên tablet. Xem lại screenshot và kiểm tra cả 30 cặp trước/sau trong artifacts/polish/index.html.
- Đạt lint, typecheck, build, start, test, story, header, motion, scenes, network, review, measure, interactions, polish, static, calendar. Đã kiểm tra lại CSS cuối bằng 152 cấu hình và 208 vị trí Mini Bug, không tràn hoặc va chạm trong mẫu. Builder Vercel tại máy tạo Build Output v3, các JS có SHA-256 trùng bản Next mặc định. Chưa chạy workflow hay deploy.
- Media reduce và no-preference vẫn có nhiều frame khác nhau, kể cả khi giả lập CPU yếu. Lighthouse trung vị desktop 100, mobile 97, LCP 0,58 s và 2,43 s, CLS 0. Mobile có một lượt 2,64 s. JS 83,1 KiB. Xem docs/QA.md cho giới hạn trình duyệt, khả năng tiếp cận, thiết bị giả lập và dung lượng.
- Không còn giai đoạn lập trình trong đề xuất. Nếu chuẩn bị phát hành, nên dành thêm 15–30 phút cho thao tác trên điện thoại thật. Không commit, push hoặc deploy.
