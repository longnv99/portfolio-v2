# Danh mục tài nguyên

## Tranh và đồ họa

| Tệp | Nguồn và cách dựng |
| --- | --- |
| `public/art/hero-{light,dark}*.{avif,webp}` | Tách theo brief từ hai PNG người dùng cung cấp trong `design/references`. Cắt vùng 844 × 530 bắt đầu tại (558,57) hoặc (4,633). Loại chữ, chân mèo ngoài cảnh, đường kẻ và nền nối với biên. AVIF và WebP dự phòng 844, 720 hoặc 500 px tùy viewport và DPR. Tranh tĩnh đầy đủ là lớp cơ sở. |
| `slow-life`, `slow-life-night`, `nestjs-boilerplate`, `cyberpunk-terminal` dạng AVIF/WebP | Tách riêng từng tranh dự án cùng nguồn. Bo góc bằng CSS. Slow Life có cảnh sáng và chiều tối, hai dự án kia dùng chung bìa. Đây là minh họa ý tưởng. |
| `components/HeroArt.tsx` | Nét SVG tự vẽ cho mắt, nước và CRT. Cắt lớp bằng clipPath theo từng tranh cho đuôi, dấu hỏi, phím và chân, che phần nền ở đuôi và dấu hỏi. Không tạo chuyển động cả bức tranh. Khi thay master cần căn lại các path. |
| `app/icon.svg`, `components/{Icons,Cat,Drawings}.tsx` | Logo mèo, dấu chân, Mini Bug, sổ tay, bàn phím, phong thư và hình học SVG vẽ trong dự án. Dấu GitHub dùng để nhận diện liên kết GitHub. Tên và nhãn hiệu thuộc chủ sở hữu tương ứng. |
| `public/art/contributions.svg` | Script dựng từ mức đóng góp từng ngày trên [lịch công khai](https://github.com/users/longnv99/contributions), giữ nguyên thứ tự tuần và ngày. Chỉ ghi số và đường SVG nội bộ, không nhúng HTML từ bên ngoài. |

Dùng `npm.cmd run assets` để trích lại tranh từ chính hai PNG đầu vào với Sharp. Script tạo AVIF chất lượng 57 cho Hero và 56 cho bìa, kèm WebP dự phòng. Ở màn hình rộng tối đa 480 px có DPR dưới 2, bản trung gian dùng Hero 720 px chất lượng 54 và Slow Life tối 640 px chất lượng 52. Hero nhỏ 500 px được ưu tiên trên màn hình tối đa 520 px và DPR tối đa 1,25. Giữ ngưỡng của lib/art.ts và app/home.css đồng bộ. CSS image-set, HTML picture và preload có type để chọn đúng định dạng. WebP dùng cho Open Graph. Hai file mẫu là master, không nằm trong public. Các quyền đối với hình do người dùng cung cấp giữ nguyên, dự án không cấp lại giấy phép cho các ảnh đó. Không dùng ảnh stock, tranh giao diện nguyên trang, mã SVG từ hồ sơ GitHub hay runtime Three.js.

Khác biệt còn lại gồm chất hạt của nền, hình chữ và độ dày nét sau nén. Nền trang là màu phẳng. Ảnh gốc dưới 850 px ngang nên độ chi tiết trên màn hình desktop DPR cao có giới hạn. Phần dưới và Mini Bug dùng nét vector riêng. Cá dùng lớp cắt riêng trên nền nước phục hồi cục bộ, kết hợp gợn và phản sáng.

## Font

Fredoka Variable, Plus Jakarta Sans Variable và JetBrains Mono Medium từ các gói Fontsource được khóa trong package-lock.json. Giấy phép SIL OFL 1.1 ở `public/fonts/*-LICENSE.txt`. Dùng tập con Latin cho nội dung tiếng Anh và dấu câu. Nếu cần thêm tiếng Việt, lấy thêm glyph từ bộ font hỗ trợ đầy đủ và đổi fallback. Các WOFF2 tối ưu đã có trong repo làm việc. Để tái tạo, cài FontTools có Brotli và chạy `./scripts/fonts.ps1` từ root. Người dùng chạy ứng dụng không cần FontTools.

## Đối chiếu nội dung

- [GitHub](https://github.com/longnv99) và [README profile](https://github.com/longnv99/longnv99) cho thông tin Long và Bug. [Portfolio cũ](https://snoopy.io.vn/) là nguồn đối chiếu cho hai dự án Archive.
- Bốn công việc ở My journey và phần bổ sung cho Toolbox do chủ portfolio cung cấp trực tiếp. Xem `milestones` và `skills` trong [dữ liệu nội dung](../design/content.seed.json). Thời điểm bắt đầu tại Ekoios chỉ ghi năm 2022.
- [Slow Life](https://github.com/longnv99/slow-life-farm), [NestJS Boilerplate](https://github.com/longnv99/boilerplate-nestjs) và [Cyberpunk Terminal](https://github.com/longnv99/vibe-code-ui-cyberpunk) cho tính năng và cách xây dựng. Liên kết demo lấy từ seed.
- [Movie App](https://github.com/longnv99/reactjs-movie-app) và [Shop – Frica](https://github.com/longnv99/reactjs-web-ecommerce) có README công khai. Không có CV mới trong đầu vào.


## Bốn cảnh bổ sung

Dùng ImageGen tích hợp tạo một atlas RGBA tại [design/workshop.png](../design/workshop.png). `node scripts/workshop.mjs` trích bốn cặp AVIF/WebP có tên notebook, toolbox, mail, computer trong [public/art](../public/art). Khi thay atlas, giữ kích thước 1536 × 1024 hoặc chỉnh vùng cắt cùng clip-path của từng lớp. components/Drawings.tsx đặt các chi tiết SVG độc lập. Bug dùng chung components/Cat.tsx. Ảnh gallery chụp trực tiếp, có [nguồn riêng](PROJECTS.md).

<details>
<summary>Prompt tạo atlas</summary>

```text
Use case: illustration-story. Create a single transparent landscape 3:2 sprite atlas for a cozy hand drawn portfolio. Exactly four isolated spot vignettes, evenly centered in a precise invisible two by two grid. Keep a clear transparent gutter along both horizontal and vertical center lines. Absolutely no overlaps or cropped edges. Each scene is about 41% canvas width, with a generous margin on every side, on alpha transparency. Match this art direction: beautifully detailed 1990s Japanese picture book watercolor with warm dark sepia uneven ink contour, tactile grain, colored pencil shading, cream highlights, mint green, terracotta, apricot and deep charcoal, warm soft sunlight from upper left. Eye level slightly from above. No frames or panels. No characters, animals, people, text, typography, letters, watermarks or logos. No background, floor or desk, only delicate small painted contact shadows.
UPPER LEFT: open, wide cream sketchbook with mint binding, pages almost horizontal, a loosely drawn miniature vintage computer sketch on one page and a paw doodle and scribbles on the other. A single little terracotta pot with green leaves just to the far left behind the book. Mint ribbon bookmark. Leave space immediately above the book for layering a character later. No pencil.
UPPER RIGHT: open mint green vintage metal toolbox with brass latch, filled with a few chunky screwdriver handles, wrench, gear wheel and coiled dark cable and two loose computer keycaps beside it.
LOWER LEFT: a large, simple warm orange open envelope tilted very slightly, seen from the front, triangular flap up BEHIND, empty for sliding a letter into later. A deep coral wax seal on front embossed with a tiny cream paw print. No other objects.
LOWER RIGHT: a cute chunky retro beige CRT computer with rounded corners, amber power LED, tiny glowing mint command prompt on a dark green screen, small chunky keyboard with mint keys and a single orange key, coiled computer cable. Nothing else.
```
</details>
