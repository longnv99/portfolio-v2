# Portfolio V2 — Snoopy & Bug

Bạn là kỹ sư frontend chịu trách nhiệm cả thiết kế tương tác, minh họa và hiệu năng. Hãy trực tiếp tạo một portfolio hoàn chỉnh trong workspace hiện tại, chạy ứng dụng, mở trình duyệt kiểm tra, sửa lỗi và bàn giao bản chạy được. Người dùng làm việc trên Windows với VS Code. Trả lời người dùng bằng tiếng Việt. Viết nội dung giao diện bằng tiếng Anh theo hai mẫu.

## 1. Đọc đầu vào trước khi viết code

1. Kiểm tra thư mục gốc, trạng thái Git, hướng dẫn dự án và công cụ có sẵn. Dự án mới có tên `portfolio-v2`. Thư mục đã chứa brief và ảnh nên nếu CLI khởi tạo đòi thư mục trống, tạo scaffold tạm rồi chuyển đúng file cần thiết hoặc tạo cấu hình trực tiếp. Không xóa dữ liệu sẵn có, không tạo thêm một ứng dụng lồng trong thư mục cùng tên.
2. Mở trực quan cả hai ảnh. `design/references/desktop-light.png` là mẫu desktop 1448 × 1086. `design/references/mobile-dark.png` là mẫu mobile 852 × 1846, tương ứng khoảng 426 × 923 CSS px tại DPR 2. Khi chỉ nhận được file prompt, dùng hai ảnh đính kèm tương ứng trong phiên. Hãy đọc bố cục, khoảng trống, tỷ lệ chữ và nét vẽ. Đây là hai trạng thái của CÙNG một website.
3. Đọc `design/content.seed.json`. Đối chiếu thông tin với https://github.com/longnv99 và https://github.com/longnv99/longnv99 khi có kết nối. Trang https://snoopy.io.vn/ cũ chỉ dùng để xác minh lịch sử và dự án cũ. Nếu thiếu seed, dùng dữ liệu trong brief này. Không ghi vào repo GitHub, không thay đổi domain, không commit, push hoặc deploy.
4. Ưu tiên hình mẫu cho phần hiển thị đã có, brief cho hành vi và các section phía dưới. Khi phải đánh đổi, giữ khả năng đọc, thao tác, nhận diện Bug và hiệu năng trên điện thoại trước hiệu ứng trang trí. Không biến website thành trò chơi toàn màn hình. Sau phần kế hoạch ngắn hãy bắt đầu triển khai ngay và tự tiếp tục qua các giai đoạn.

## 2. Đích thiết kế

Một trang portfolio của Nguyễn Văn Long, biệt danh Snoopy, Software Engineer ở Hà Nội. Bug là chú mèo đen của Long và là “Chief Bug Officer”. Người xem phải hiểu Long làm gì và có thể mở dự án từ màn hình đầu. Nếu dừng lại vài giây, họ sẽ thấy Bug đang tò mò về chiếc máy tính. Điểm nhấn là thế giới Slow Life chảy ra khỏi màn hình, biến thành hồ cá trên bàn.

Dùng giao diện HTML dễ đọc, tranh minh họa 2D có chiều sâu và một ít CSS 3D. Không cần WebGL, Three.js runtime, Blender, engine vật lý, video nền, thư viện cuộn trang hoặc canvas toàn màn hình. Three.js là công nghệ của dự án Slow Life. Chỉ thêm dependency khi đã đánh giá chi phí và thật sự cần.

### Nhận diện và nhịp bố cục

- Nền giấy ngà ấm, kiểu minh họa truyện tranh màu gouache, viền mực mảnh, đổ bóng mềm có chủ đích. Dùng mảng màu phẳng ở phần chữ. Chỉ có hạt giấy nhẹ ở tranh nếu cần. Không đặt Hero vào một panel bo tròn. Tránh nền gradient tím, glassmorphism, chuỗi badge và lưới hộp viền giống dashboard.
- Bảng màu gợi ý cho sáng gồm nền #FFF9EF, chữ #171914, chữ phụ #414843, xanh #086452, mint #96E8C1, coral #FF7047. Cho tối dùng nền #080F1E, chữ #FFF6E6, chữ phụ #C7D4DB, mint #85EDBA, coral #FF8057. Tinh chỉnh theo ảnh và độ tương phản. Dùng CSS custom properties theo vai trò. Nút chính màu đen trên nền sáng và mint với chữ đen trên nền tối.
- Fredoka đậm cho logo, từ Snoopy và tiêu đề. Plus Jakarta Sans cho nội dung. JetBrains Mono cho dòng định danh và stack. Ưu tiên font WOFF2 cục bộ có giấy phép phù hợp, ít weight, fallback gần kích thước, font-display phù hợp. Không tải nhiều biến thể vì một nhãn nhỏ. Khi thiếu font, chọn bản thay thế cùng phong cách và ghi lại.
- Gợi ý desktop tại 1448 px dùng khung nội dung khoảng 1330 px, lề 54–70 px, header ban đầu 80 px, Hero kết thúc quanh y=600, hàng ảnh dự án bắt đầu quanh y=720. Cột chữ khoảng 40%, minh họa 60%. Tiêu đề Snoopy khoảng 126–146 px tùy font. Ảnh dự án tỷ lệ gần 16:9, bo góc 14–20 px, gap 20–26 px. Dùng các con số này để so khớp, không cố định chiều cao hoặc tọa độ toàn trang.
- Mobile tại 426 px dùng lề khoảng 22–26 px. Logo trái, icon theme và menu phải. Dòng định danh, lời chào, tên, mô tả và hai nút đều căn trái, sau đó mới đến tranh. Dành khoảng 4–8 px khoảng thở cho đuôi và dấu hỏi. Tên lớn gần hết bề ngang. Cho dòng định danh xuống hàng có chủ ý ở màn hình hẹp. Ảnh dự án đầu tiên xuất hiện ngay sau tiêu đề Selected work. Không dùng min-height:100vh để đẩy dự án xuống.
- Dùng clamp, grid và breakpoint theo độ rộng nội dung. Trên tablet có thể dùng 2 cột cho dự án, mobile dùng 1 cột, desktop dùng 3. Chuyển Hero sang một cột trước khi tranh và chữ chen nhau. Hỗ trợ 320 px, landscape, màn hình rộng 1920 px, zoom 200% và cả hai theme ở mọi kích thước. Không ép mobile chỉ chạy dark.
- Theme ban đầu theo hệ điều hành nếu chưa có lựa chọn. Nút mặt trăng hoặc mặt trời chuyển theme và nhớ lựa chọn. Đặt theme trước lần vẽ đầu, không nháy trắng hoặc hydration mismatch. Đồng bộ hình, chữ, nút, màu giao diện trình duyệt. Khi tắt JS, vẫn đọc được trang và dùng được liên kết.

## 3. Nội dung, thứ tự và điều hướng

### Header và Hero

Logo đầu mèo mắt tròn kèm `snoopy.io.vn` trở về đầu trang. Desktop có Work, About, Contact, vạch ngăn và nút theme. Mobile dùng menu mở gọn, có trạng thái aria-expanded, đóng khi chọn mục hoặc Escape và trả focus đúng chỗ. Có skip link. Dùng header sticky theo mục 10 và bù khoảng cuộn để không che heading.

Hiển thị theo thứ tự sau, giữ chữ thật trong DOM.

- `NGUYEN VAN LONG  /  SOFTWARE ENGINEER` và chấm mint trang trí. Không gắn trạng thái tìm việc nếu chưa được xác nhận.
- `Hi, I’m` xuống dòng `Snoopy!`. Hai chữ o là hai con mắt nhìn về phía Bug. Dấu chấm than màu coral. H1 vẫn đọc và truy cập được dưới dạng “Hi, I’m Snoopy!”.
- `I build web apps, backend services and tiny 3D worlds.`
- `View projects ↘` dẫn tới #work, kế bên `GitHub ↗` dẫn tới https://github.com/longnv99. Nút là liên kết thật. Không thêm CTA hoặc số liệu làm thay đổi hình mẫu.
- Phía dưới có đường kẻ mảnh ngắt đoạn ở vài dấu chân mèo. Dùng dấu chân như chi tiết nối cảnh có chừng mực.

### Selected work — #work

Đặt ngay sau Hero. Hình lớn phía trên, tên đậm và mũi tên phía phải, stack mono bên dưới. Không chèn mô tả dài trên lưới. Mỗi thẻ có một vùng click rõ ràng và focus nhìn thấy được. Ba dự án theo đúng thứ tự sau.

1. **Slow Life** — nhà gỗ bên hồ, cầu câu và rừng thông. React · TypeScript · Three.js. Game nông trại góc nhìn thứ nhất chạy trong trình duyệt. Repo https://github.com/longnv99/slow-life-farm và Play now https://slow-life-farm-brown.vercel.app/
2. **NestJS Boilerplate** — server màu kem san hô, đèn mint, chìa khóa vàng, nền đào. NestJS · MongoDB · JWT. Giới thiệu repositories, xác thực và phân quyền. Repo https://github.com/longnv99/boilerplate-nestjs
3. **Cyberpunk Terminal** — terminal retro có con trỏ mint trước thành phố tím đêm. HTML · CSS · JavaScript. Repo https://github.com/longnv99/vibe-code-ui-cyberpunk và Live demo https://vibe-code-ui-cyberpunk.vercel.app/

`All projects ↗` mở /work. Liệt kê ba dự án trên cùng mô tả và link. Có thể thêm Movie App và Shop – Frica vào Archive nếu đã xác minh repo. Mỗi thẻ mở /work/[slug] dựng tĩnh với tên, minh họa, vai trò hoặc bối cảnh khi có nguồn, tính năng, quyết định kỹ thuật thực sự có trong code, stack, nguồn, demo nếu có và điều hướng quay lại. Cho phép mở trực tiếp, refresh, Back và chia sẻ URL. Không bịa số người dùng, kết quả kinh doanh hoặc công nghệ. Tách minh họa ý tưởng khỏi screenshot sản phẩm thật. Không dùng liên kết # giả, không nhúng iframe game.

### About và hành trình — #about, #experience

`Behind the keyboard` giới thiệu Long ở Hà Nội, web, backend và 3D. Bên cạnh là ảnh nhỏ Bug bên sổ tay hoặc góc bàn. Dùng câu “Bug stepped on Enter once. The build passed. We’re still investigating.” làm chú thích. Có thể thêm một details ngắn “Who’s the real developer?” giới thiệu Chief Bug Officer.

My journey dùng bốn công việc chủ portfolio cung cấp, lưu trong `milestones` tại `design/content.seed.json`. Hiển thị mới nhất ở trên. Từ dưới lên là TTC Solution (2021, thực tập Android), Ekoios (2022 – 09/2023, frontend blockchain), React Plus Group (10/2023 – 06/2024, React, Vue và phân tích AI trong fintech), Ekotek (07/2024 – nay, blockchain, mini app Telegram/LINE và ứng dụng desktop). Không tự bổ sung việc làm, chức danh, tháng bắt đầu, số năm kinh nghiệm, tuổi hay phần trăm năng lực. Chỉ hiện Download CV khi có CV mới được chủ sở hữu cung cấp.

### Skills, GitHub, Contact và Footer

- #skills — `Snoopy’s toolbox`. Nhóm Web, Backend, Database, Desktop App, 3D, Tools và AI Agents theo seed. Dùng keycap CSS có chiều sâu mỏng và nhãn chữ dễ đọc. Nếu có hành động, bấm phím sẽ dẫn đến hoặc làm nổi dự án tương ứng, có thao tác bỏ chọn. Nhãn thuần túy không giả làm nút.
- #github — `Bug’s Adventure`. Dải phím contribution SVG có Bug đuổi bướm và link View GitHub. Dùng dữ liệu thật có ngày cập nhật nếu lấy được. Chỉ đọc dữ liệu công khai ngoài luồng tải chính. Có thể dùng bản SVG phù hợp từ repo profile sau khi kiểm tra quyền, độ an toàn và kích thước. Nếu không có nguồn đáng tin, dùng đường đi minh họa trung tính, tuyệt đối không dựng số liệu hoặc ô lịch giả. Không lưu token phía client, không để API hỏng làm hỏng build.
- #contact — `Say hello` với phong thư có dấu chân mèo. Dùng mailto:litlong99@gmail.com, hiển thị email, nút Copy email có phản hồi thành công hoặc lỗi, và GitHub. Khi clipboard thất bại vẫn chọn/copy thủ công được. Không gửi email tự động hoặc tạo form báo thành công giả.
- Footer — Bug ngủ cạnh bàn phím coral. “Build passed. Cat asleep.”, năm hiện hành và Back to top. Giữ các phần dưới gọn, có không gian thở như đầu trang.

## 4. Cách dựng tranh và animation

Hai ảnh PNG là chuẩn thị giác, chưa có các lớp tách sẵn. Không đặt ảnh chụp giao diện làm nền toàn trang, không cắt cả nút hoặc chữ vào tranh. Không giao trang chứa placeholder, emoji thay nhân vật, ảnh stock hoặc chỉ là các khối vuông.

### Quy trình tạo asset

1. Tạo riêng tranh Hero ban ngày và ban đêm dựa trên hai mẫu, cùng bố cục tương đối để thay theme không xê dịch. Có thể trích xuất đúng phần tranh sạch từ ảnh người dùng cung cấp nếu giữ đủ chất lượng, dùng công cụ tạo/chỉnh ảnh khi có, hoặc vẽ SVG tùy chỉnh nhiều lớp. Nếu trích xuất, tách khỏi chữ, CTA, đường kẻ, dấu chân ngoài tranh và bo góc UI. Kiểm tra viền ở cả hai nền. Giữ một bản tĩnh hoàn chỉnh làm fallback. Không kéo giãn ảnh độ phân giải thấp quá mức.
2. Phải nhận ra Bug dù thu nhỏ. Mèo đen thân quả lê, đầu nhỏ nghiêng, mắt trắng tròn, tai nhọn, chân ngắn, râu mảnh, đuôi dài dựng cao và hai dấu hỏi. Giữ CRT màu kem với sticker tia sét xanh từ portfolio cũ, phím Enter coral, bàn phím mint, thác nước đổ vào hồ cá và cỏ hoa. Bản sáng có mây, đĩa tròn mint, nắng dịu. Bản tối có vầng trăng, đom đóm và viền sáng vàng giúp Bug nổi trên nền navy. Không đảo màu bằng CSS filter.
3. Ưu tiên nền tranh WebP/AVIF tĩnh đã nén + SVG nhỏ cho mắt, dấu hỏi, highlight nước, gợn sóng và đèn. Nếu thực sự tách đuôi/chân/cá, phục hồi phần nền phía sau để không còn hai đuôi, hai chân hay cá đứng yên khi bản động di chuyển. Dùng cùng hệ tọa độ viewBox với ảnh gốc, đúng aspect-ratio, kiểm tra căn khớp ở mọi breakpoint. Khi chưa thể tách sạch, dùng chớp mắt, phản sáng trên phím, gợn nước và chuyển động dấu hỏi có căn khớp. Không lắc hoặc phóng to cả bức tranh để giả chuyển động.
4. Tạo ba cover dự án riêng và các vignette nhỏ cho About, Contact, Footer cùng nét vẽ. Có thể tái sử dụng cover giữa hai theme nếu phù hợp. Cảnh đêm Slow Life có đèn vàng trong cửa sổ. Lưu master ngoài thư mục public, chỉ ship file tối ưu. Viết danh mục nguồn, thành phần tự vẽ, giấy phép, phương pháp tái tạo và phần nào chưa khớp.

### Kịch bản chuyển động

| Vùng | Chuyển động và cách kích hoạt |
| --- | --- |
| Hero khi nghỉ | Ngay trong 2 giây đầu thấy nước lấp lánh và mắt liếc nhẹ. Bug chớp mắt 120–180 ms cách 3–7 giây, đuôi đung đưa chậm với lớp tách riêng. Hai dấu hỏi nhô lên lệch nhịp. Dòng nước chuyển động cục bộ với vài nét sáng và gợn tròn nhẹ. |
| Snoopy! | Đồng tử trong hai chữ o di chuyển có giới hạn theo pointer trên thiết bị phù hợp, tự trở về khi rời Hero. Trên mobile, mắt thỉnh thoảng nhìn Bug. Không dịch cả chữ, không gây thay đổi layout. |
| Nhấn Enter | Phím Enter trên tranh là button có tên truy cập, vùng chạm tối thiểu 44 × 44 CSS px. Click, chạm hoặc Enter/Space khi focus làm Bug chạm phím, phím lún 2–4 px, CRT hiện dấu ✓ và “Build passed” rồi trở lại cảnh hồ. Bug ngước mắt và hai dấu hỏi bật lên. Hoàn thành trong khoảng 1,5–2 giây, tránh xếp nhiều animation khi bấm liên tục. Không bắt phím Enter toàn trang. |
| Chuyển theme | Chuyển ánh sáng trong 200–350 ms khi ảnh mới sẵn sàng. Không tải sẵn cả hai bộ tranh lớn. Không để ảnh bị trắng hoặc nhấp nháy. |
| Selected work | Lúc hover hoặc focus, Slow Life có gợn nước, server nháy LED, Terminal có caret. Có thể nghiêng tối đa 2° với chuột chính xác. Cả thẻ mở bằng một lần chạm trên mobile. Không bắt người dùng hover để đọc được nội dung. |
| Phần dưới | Dấu chân xuất hiện một lần khi vào khung nhìn. Khối GitHub có bướm và Bug đi theo, quay đầu khi trở về. Contact mở hé nắp thư. Footer có nhịp thở và chữ Z nhỏ. |

Chọn 1–2 chuyển động nổi bật trong mỗi vùng. Tách nhịp để khung cảnh tự nhiên. Tắt hiệu ứng ở section ngoài màn hình bằng IntersectionObserver, ngừng RAF/timer khi tab ẩn, dọn listener khi unmount và kiểm tra sau khi trở lại. Chỉ dùng requestAnimationFrame lúc cần nội suy, cập nhật CSS variables qua ref thay vì React state mỗi frame. Ưu tiên transform và opacity, hạn chế filter, shadow động, blur lớn và will-change tồn tại lâu.

Animation và Mini Bug luôn hoạt động theo mục 8. Không tự phát âm thanh. Không khóa cuộn hoặc thay cursor hệ thống.

## 5. Kiến trúc và ngân sách hiệu năng

- Ưu tiên Next.js App Router + TypeScript strict + CSS Modules hoặc CSS thuần, bản stable tương thích với Node hiện có. Dùng một package manager và lockfile. Trang và nội dung tĩnh render trước. Chỉ dùng client component nhỏ cho menu, theme, tương tác và animation cần JavaScript. Không biến toàn app thành client component. Không cần backend, CMS hay dịch vụ có phí.
- Tách dữ liệu, theme tokens, layout, HeroArt, ProjectCard, project detail, phần nội dung và các hook chuyển động. Hạn chế trừu tượng hóa sớm. Ghi rõ nơi sửa nội dung cho người dùng. Đảm bảo request dữ liệu ngoài không chặn HTML hoặc ảnh Hero.
- Đặt width/height hoặc aspect-ratio cho ảnh. Dùng picture/srcset/sizes hoặc cơ chế tương đương để lấy đúng theme, đúng chiều rộng và DPR. Hình LCP có ưu tiên phù hợp và không lazy-load. Không preload trùng. Ảnh bên dưới tải khi gần viewport. Xác minh bằng Network lúc mở thẳng dark mode và khi đã lưu lựa chọn ngược với hệ điều hành. Không gửi PNG mockup, ảnh nguồn, thư mục docs vào client bundle.
- Ngân sách đề xuất cho trang chủ cache trống, sau khi trang ổn định và trước khi cuộn: tổng transfer nén ≤1,5 MB, JavaScript ban đầu ≤200 KiB nén, ảnh Hero được chọn khoảng ≤250 KiB mobile và ≤450 KiB desktop. Đo cả những tài nguyên trình duyệt tự lấy trước. Nếu vượt, nêu file cụ thể, thử tối ưu và báo số thật sau tối ưu. Ưu tiên nét mắt Bug, viền chữ và hình minh họa.
- Mục tiêu chất lượng trên production build: Lighthouse Performance ≥90 cho mobile và desktop, Accessibility ≥95, LCP ≤2,5 giây, CLS ≤0,1. Hướng tới INP thực tế ≤200 ms khi có dữ liệu người dùng. Báo TBT và độ trễ tương tác đo trong lab riêng. Không biến TBT thành kết quả INP. Mục tiêu cuộn mượt ở 60 Hz, giảm lớp trang trí trên máy yếu. Không tuyên bố đạt 60 FPS nếu chưa đo.
- Semantic landmarks, thứ tự H1/H2/H3, alt phù hợp, SVG trang trí aria-hidden, contrast chữ thường ≥4,5:1, focus-visible, điều hướng bàn phím đầy đủ, vùng chạm đủ lớn và menu dùng được bằng screen reader. Nội dung quan trọng hiện ngay cả khi JS lỗi. Chuẩn bị title, mô tả, Open Graph, favicon đầu mèo, canonical có cấu hình, sitemap, robots và trang 404 gọn có lối về Home. Tránh index bản preview bằng cấu hình theo môi trường.

## 6. Thực hiện và tự kiểm tra

Thực hiện tuần tự, không chờ người dùng phê duyệt giữa các bước. Cập nhật ngắn gọn `docs/PROGRESS.md` sau mỗi mốc với trạng thái, việc còn thiếu và cách tiếp tục nếu phiên bị gián đoạn.

1. **Nền tảng.** Khởi tạo tại root, tạo dữ liệu, font, token, routing và header. Chạy thử.
2. **Bố cục mẫu.** Làm Hero và Selected work trước, hoàn thiện tranh thật và theme. Chụp ảnh trình duyệt 1448 × 1086 sáng và 426 × 923 tối DPR 2. Đặt cạnh ảnh tham chiếu theo cùng tỷ lệ. So đường baseline, khoảng trắng, độ lớn chữ Snoopy, nét mặt Bug, mép tranh, vị trí CTA, đường phân cách, chiều cao và thứ tự dự án. Ghi nhận và sửa các sai lệch thấy rõ trước khi nhân rộng.
3. **Các section còn lại.** Hoàn thiện nội dung, danh sách và trang chi tiết dự án, liên kết thật, trải nghiệm mobile và trạng thái thiếu dữ liệu. Không bỏ phần bên dưới chỉ vì hai ảnh dừng ở Selected work.
4. **Animation.** Làm tương tác theo từng cụm. Quan sát nhiều thời điểm khi Hero nghỉ, ngay khi nhấn, lúc build passed và lúc reset. Kiểm tra sự sống của hình, bóng ma, méo mắt, lộ nền và tràn vùng chạm. Chụp ảnh hoặc quay clip ngắn ở tốc độ thực nếu có công cụ. Không kết luận animation đẹp chỉ dựa vào unit test.
5. **Kiểm thử.** Trong vòng lặp chỉ chạy test liên quan. Cuối cùng chạy lint, typecheck, build và test trọng yếu trên bản production. Dùng Playwright hoặc trình duyệt sẵn có. Kiểm tra cả hai theme ở desktop và mobile, có thêm 320, 390, 768, 1024, 1366 và 1920 px. Thử touch, Tab/Enter/Escape, zoom, reload theme, menu, copy email, liên kết, mở trực tiếp trang dự án, Back, 404, hai giá trị media giảm chuyển động với animation vẫn chạy và JS tắt. Không có lỗi console nghiêm trọng, hydration, ảnh hỏng, cuộn ngang hay nội dung bị che. Nếu có thể, kiểm tra Chromium và WebKit. Không gọi mô phỏng là test trên điện thoại thật.
6. **Đo và sửa.** Chạy Lighthouse trên server production local, không đo dev server. Nếu công cụ cho phép, lấy trung vị 3 lượt cache trống mỗi cấu hình desktop/mobile và ghi cấu hình throttle. Kiểm tra network, main thread, tác vụ dài, layout shift và lượng hoạt động khi Hero đã ra khỏi màn hình. Nếu thấp hơn mục tiêu, sửa nguyên nhân lớn nhất rồi đo lại, không tắt tính năng chỉ trong bài test.
7. **Bàn giao.** Giữ bản local có thể mở khi điều kiện cho phép. Viết README hướng dẫn Windows, lệnh cài/chạy/build/test, cách đổi data và asset. Lưu ảnh chụp thật desktop-light, desktop-dark, mobile-light, mobile-dark, kèm ít nhất một ảnh toàn trang desktop và một ảnh toàn trang mobile. Lưu bằng chứng cục bộ trong `artifacts/review/` ngoài public, loại trừ file nặng khỏi Git. Ghi kết quả vào `docs/QA.md`. Kết thúc bằng URL local thật, danh sách đã hoàn thành, đường dẫn ảnh minh chứng, bảng kết quả và phần còn thiếu. Nếu không thể mở ảnh, test WebKit hay đo chỉ số cụ thể, nói rõ và hoàn tất những kiểm tra có thể làm. Không tự đánh dấu PASS cho phần chưa kiểm chứng.

Bắt đầu ngay từ việc xem cả hai ảnh. Hoàn thành bản portfolio chạy được trước khi trả kết quả.

## 7. Mini Bug — bạn đồng hành tương tác, thuộc phạm vi bản đầu

Đây là phần bổ sung vào các mục 3–6, cần triển khai và kiểm thử cùng bản đầu. Hãy tạo cảm giác cùng một chú mèo bước ra từ tranh. Màn hình đầu tiên phải vẫn giống mockup. Khi người xem bận đọc, Bug biết nằm yên.

### Diện mạo và thời điểm xuất hiện

- Vẽ một SVG nhỏ nguyên bản của Bug trong cùng phong cách mực, mắt trắng, thân quả lê và đuôi đặc trưng. Dùng vài pose cho thân, chân, đầu và đuôi. Trên nền tối có viền mint hoặc vàng ấm rất mảnh. Kích thước hình khoảng 40–48 CSS px desktop, 30–36 px mobile. Vùng bấm hữu dụng tối thiểu 44 × 44 px. Không dùng emoji, không lặp lại cả bức Hero hay chép tài sản mascot bên thứ ba.
- Khi tranh Hero còn trong tầm nhìn, chỉ thấy Bug lớn. Khi cuộn qua tranh, hiện 2–3 dấu chân ngắn ở đường phân cách rồi Bug tí hon chạy ra mép an toàn gần Selected work. Cuộn ngược trở lại thì thu Bug nhỏ về. Dùng ngưỡng trễ hoặc sentinel để tránh nhấp nháy và tránh hiện sớm khi Hero nằm dưới màn hình mobile lúc mới tải. Vào thẳng #work vẫn có thể gặp Bug.
- Duy trì một Mini Bug duy nhất. Khi gặp khu vực GitHub hoặc Footer có sẵn mèo động, cho Bug nhập vào vị trí đó hoặc ẩn nhẹ và nhường chỗ cho cảnh tại chỗ. Không để hai mascot chạy cùng lúc. Dùng trạng thái của đường dẫn, không tự chạy lại intro sau mỗi render.

### Hành vi và tương tác

1. **Đi dạo.** Dùng các điểm đỗ nằm ở lề, khoảng nghỉ giữa section và khu vực trống dành sẵn. Sau 8–15 giây thỉnh thoảng đổi vị trí, chạy một đoạn ngắn rồi ngồi. Đi ngang có chuyển trọng tâm và nhịp bước đồng bộ, quay mặt trước khi đổi hướng. Không trượt lùi, quay vòng liên tục hoặc xuyên qua nội dung. Chỉ chạy khi có đường trống.
2. **Tò mò.** Trên desktop dùng chuột chính xác, mắt và đầu hướng về con trỏ. Thi thoảng chạy theo khi chuột lướt qua vùng trống, dừng cách con trỏ khoảng 56–96 px. Không chạy theo từng pixel. Nếu con trỏ đang tiến về mèo, hover, focus hoặc pointerdown trên mèo, dừng di chuyển ngay và giữ nguyên chỗ đến khi người dùng tương tác xong. Không biến nút thành mục tiêu khó bắt.
3. **Vuốt mèo.** Click, tap hoặc Enter/Space trên nút mèo làm Bug nhắm mắt, dụi đầu và hiện một trái tim coral trong khoảng 0,8 giây. Nhấn liên tiếp không tạo hàng đợi hiệu ứng. Nếu bấm ba lần trong một khoảng ngắn, Bug làm vẻ ngơ ngác với hai dấu hỏi như avatar. Không chiếm phím tắt toàn trang, không phát tiếng mặc định.
4. **Nghỉ ngơi.** Sau khoảng 20–30 giây không có hoạt động, Bug cuộn tròn, đuôi ôm thân và có chữ Z nhỏ. Khi người dùng gõ trong trường nhập liệu, đọc lâu hoặc chọn văn bản, ưu tiên nghỉ. Chạm để đánh thức. Sau khi ngủ, không đặt timer đi dạo định kỳ cho đến khi có tương tác mới.
5. **Theo bối cảnh.** Khi hover/focus Slow Life, Bug nhìn về hồ hoặc vờn một con bướm ở lề. Với NestJS, Bug quan sát đèn máy chủ. Với Terminal, dấu hỏi hiện lên. Khi đến Contact, Bug ngồi cạnh phong thư. Giữ các phản ứng ngắn, không dịch chuyển bố cục, không cần bấm Bug để mở bất kỳ nội dung chính nào.
6. **Mobile.** Giữ một điểm đỗ trong khoảng trống gần đường phân cách từng section. Chạm để vuốt hoặc gọi dậy. Không đuổi theo ngón tay, chiếm thao tác cuộn hay dùng drag bắt buộc. Khi hết chỗ, chuyển sang mèo nằm trong luồng trang hoặc ẩn tạm thời. Tôn trọng safe-area, bàn phím ảo và thay đổi hướng màn hình.

### Quyền kiểm soát, kỹ thuật và giới hạn

- Mini Bug luôn được kích hoạt trên desktop và mobile. Dùng button có tên truy cập, focus ring, không thông báo từng chuyển động cho screen reader, không cướp focus. Khi ngủ vẫn thở nhẹ. Khi nhường chỗ cho cảnh tại chỗ phải giữ điều hướng bàn phím hợp lý.
- Lớp chứa dùng pointer-events:none, chỉ chính nút Bug nhận pointer events. Không để hình hoặc vùng bấm của mèo che text, link, nút, form, menu, cookie banner hoặc thanh cuộn. Hạn chế di chuyển trong các hành lang trống đã xác định. Kiểm tra cả quãng đường và hộp bấm ở đích. Nếu hết đường, ngồi yên hoặc đổi chỗ bằng chuyển cảnh ngắn tại điểm an toàn. Khi cuộn nhanh, tạm dừng đuổi bắt. Resize, zoom, mở menu và chuyển route phải cập nhật được điểm đỗ.
- Tách component MiniBug và phần logic chọn hành vi. Có thể dùng các trạng thái hidden, idle, walk, curious, pet, sleep. Ưu tiên khả năng thao tác của người dùng. Không cần thư viện state machine, physics, canvas hay Three.js. Giới hạn chi phí bổ sung của Mini Bug ở mục tiêu ≤30 KiB transfer nén gồm JS, CSS và SVG, tính trong ngân sách chung. Tải sau nội dung chính, không chặn LCP. Sau khi nghỉ không có RAF liên tục. Cache vùng an toàn và chỉ tính lại khi thay đổi layout. Không đo DOM toàn trang ở mỗi pointermove hoặc mỗi frame.
- Test riêng các đường chuyển trạng thái, sleep/wake, đổi hướng, giới hạn tọa độ, mobile, ẩn tab, quay lại và tải lại. Dùng đồng hồ giả cho timer khi phù hợp. Kiểm tra cuộn nhanh qua lại, click đúng link ngay bên cạnh, focus bàn phím, resize và cả hai giá trị của prefers-reduced-motion, luôn có chuyển động. Đảm bảo không có bản sao, vòng lặp nền hoặc click bị cản. Đo chi phí JS, CSS và SVG của Mini Bug từ các tài nguyên production. Bàn giao thêm ảnh Bug đang đi, được vuốt và ngủ, ưu tiên clip ngắn nếu có công cụ. Giữ chuyển động nếu đáp ứng yêu cầu, giảm quãng chạy và số hiệu ứng trước khi cân nhắc bỏ tương tác.


## 8. Hệ thống chuyển động luôn hoạt động — cập nhật 18/12/2026

Mục này thay thế mọi chỉ dẫn cũ về Animation Settings và Reduced Motion. Các yêu cầu khác giữ nguyên.

### Luôn hoạt động

- Bắt đầu chuyển động khi vào trang trong phạm vi trình duyệt cho phép. Không dựa vào Windows Animation Effects hoặc Reduce Motion trên macOS, Android hay iOS. Không dùng prefers-reduced-motion trong CSS, JS hay cấu hình thư viện để vô hiệu hóa hiệu ứng.
- Không có menu hoặc chế độ chọn mức chuyển động, không có điều khiển ẩn Mini Bug hoặc tạm ngừng hoạt ảnh. Không lưu hay đọc lựa chọn này trong localStorage. Chỉ ghi nhớ theme.
- Áp dụng cho Hero, mắt Snoopy, tracking, chớp mắt, đuôi, Bug, Mini Bug, thác nước, gợn, cá, hạt sáng, tranh dự án, phím Enter, dấu chân khi cuộn, hover, chuyển theme, GitHub và footer.
- Mini Bug luôn được kích hoạt trên desktop và mobile. Giữ hành vi tự nhiên, tò mò, bước đi, chớp mắt, vẫy đuôi, ngủ và thức dậy. Khi ngủ có nhịp thở nhẹ, tai giật hoặc đuôi cử động. Giữ nguyên vùng an toàn và điều kiện xuất hiện ở mục 7.

### Điều chỉnh theo hiệu năng thực tế

- High nhắm 60 FPS với đầy đủ hiệu ứng. Balanced bớt particle, parallax và bóng động khi có, giữ animation chính của Bug. Low nhắm 30 FPS, giảm hiệu ứng phụ, luôn giữ nhân vật, mắt, đuôi, nước và tương tác. Không tự tắt toàn bộ chuyển động khi FPS thấp.
- Đo nhịp frame thực tế. Ưu tiên transform, opacity, requestAnimationFrame, Web Animations API, IntersectionObserver và Page Visibility API. Không cập nhật React state mỗi frame. Tạm dừng khi tab ẩn hoặc section ngoài viewport và tự tiếp tục khi trở lại.
- Chuyển động nhẹ ngay cả lúc nghỉ, không rung toàn màn hình, chớp sáng liên tục, zoom mạnh, ép cuộn, gây chóng mặt, làm khó đọc hay thay đổi bố cục.

### Kiểm chứng

Kiểm thử trạng thái Windows Animation Effects bật và tắt, prefers-reduced-motion ở reduce và no-preference, cả hai theme desktop và mobile, thiết bị hiệu năng thấp. Có thể dùng Playwright emulation. So nhiều frame tại các thời điểm khác nhau. Phân biệt rõ mô phỏng với cài đặt OS và thiết bị thật. Ghi lại giới hạn trình duyệt và ảnh hưởng tới accessibility. Giữ AGENTS.md, README và tài liệu kỹ thuật nhất quán với mục này ở những phiên sau.

## 9. Chuyển cảnh khi cuộn

- Dùng chung FadeIn, FadeUp, SlideLeft, SlideRight, ScaleIn, StaggerChildren, DrawPath, PopIn và TextReveal. Ưu tiên CSS, Web Animations API, IntersectionObserver. Mặc định 450–750 ms, dọc 16–32 px, ngang 16–36 px, cách nhau 60–100 ms, cubic-bezier(0.22, 1, 0.36, 1). Phát một lần khi từng phần bắt đầu vào viewport, cuộn ngược không giấu lại. Đảm bảo đọc được khi JavaScript lỗi.
- Hiển thị ngay tranh và nội dung chính. Từ 0–200 ms logo phóng nhẹ, menu hiện lần lượt, biểu tượng theme xoay và dòng tên hiện. Lời chào từ 100–350 ms. Tên, hai mắt và dấu chấm than nảy nhẹ từ 200–600 ms. Mô tả và CTA từ 300–700 ms. Trong khoảng 400–1200 ms, CRT sáng lên, nước chảy, Bug chớp mắt, liếc và hai dấu hỏi hiện lệch nhịp. Không dùng màn chờ hay chặn thao tác.
- Work có tiêu đề đi lên, gạch mint tự vẽ, thẻ dịch lên và scale 0.97–1 lệch 80 ms. Slow Life có nước, cây và cá nhảy. NestJS có LED và chìa khóa. Terminal có boot, con trỏ và ánh neon. Hover desktop nâng 4–6 px, phóng nhẹ minh họa, dịch mũi tên chéo, nghiêng tối đa 2°.
- About có hình và chữ đi vào từ hai phía, gạch vẽ tay, chữ lệch nhịp và Bug ló đầu. Timeline SVG tự vẽ, dấu chân và các mốc hiện lần lượt từ dưới lên trên. Keycap nảy nhẹ theo hàng, nhấn khi hover hoặc chạm, lan màu mint sang phím cạnh.
- GitHub dùng chiều cao dựa trên dữ liệu thật. Hiện theo sóng từ trái sang phải, giới hạn số nhóm chạy đồng thời, Bug vào từ mép và đuổi bướm. Contact có phong thư mở nắp, chữ hiện nhẹ và Bug chạy đến. Footer có cảnh ngáp, nằm cuộn tròn, chữ Z và dòng “Build passed. Cat asleep.”
- Phối hợp Mini Bug theo section đang xem, chỉ phản ứng sau khi cuộn ổn định, dùng các khoảng trống an toàn và nhường chỗ cho Bug trong cảnh khác. Không để hai mèo cùng chạy. Không chiếm luồng cuộn, không canvas toàn màn hình, không cập nhật React mỗi frame hay hoạt ảnh liên tục các thuộc tính bố cục. Áp dụng mục 8, dọn observer và listener, kiểm tra cuộn nhanh/chậm, chuyển route, reload, Back, ảnh và video thực tế. Giữ docs/MOTION.md đồng bộ.

## 10. Header bám đỉnh và điều hướng

- Dùng CSS sticky ở top 0, width 100%, z-index trên nội dung và Mini Bug, tránh overflow chặn sticky ở ancestor. Tính safe-area-inset-top. Luôn giữ header khi cuộn xuống, kể cả trang chi tiết. Giữ nguyên chỗ trong luồng trang và bố cục bên dưới.
- Tại scrollY ≤32 px cao 80 px desktop hoặc 64 px mobile, nền theo theme, logo đủ cỡ, không viền hay bóng rõ. Trên 48 px cao trực quan 64 hoặc 56 px, logo nhỏ hơn 8–10%, nền đục 85–95%, blur 12–16 px, viền 1 px và bóng nhẹ. Giữa hai ngưỡng giữ trạng thái trước. Transition 250–350 ms, cubic-bezier(0.22, 1, 0.36, 1). Dùng nền đặc khi blur không phù hợp.
- IntersectionObserver theo dõi section. Vẽ gạch mint chuyển nhẹ và đặt aria-current="location" cho liên kết đang xem. Đồng bộ click, hash trực tiếp, refresh và lịch sử. Bù khoảng trống trên heading bằng scroll-margin hoặc scroll-padding. Thanh đọc mint 2 px sát đáy header, dùng scaleX từ trái, không render React từng frame. Logo về đầu trang, mắt chớp nhẹ khi hover.
- Mobile có hamburger chuyển động, tự đóng khi chọn, bấm ngoài hoặc Escape. Vùng chạm từ 44 × 44 px. Menu và header luôn ở trên Mini Bug.
- Chạy kiểm tra sáng và tối tại 1440, 768, 390 và 320 px. Kiểm tra cuộn nhanh/chậm, hai ngưỡng, anchor, refresh giữa trang, Back/Forward và trang chi tiết. Lưu và xem ảnh trước/sau khi cuộn ở artifacts/review/header.
