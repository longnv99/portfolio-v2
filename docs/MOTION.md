# Chuyển động và điều hướng

Các mục 7–10 trong [brief](../PROMPT.md) áp dụng cho cả hai theme. Website luôn có chuyển động khi hiển thị trong trình duyệt hỗ trợ. Không đọc tùy chọn giảm chuyển động của hệ điều hành, không menu tắt, không ẩn Bug theo lựa chọn, không lưu mức hoạt ảnh. Chỉ lưu `theme`. Không dùng thư viện animation bên ngoài.

## Khởi tạo trên HTML tĩnh

Trên production, `scripts/client.tsx` dùng hydrateRoot cho bốn vùng trên trang chủ gồm điều hướng, Hero, email và Activity. Work và trang chi tiết chỉ khởi tạo điều hướng với Activity. Các vùng bọc dùng display: contents nên không thêm hộp vào grid hoặc flex. Vẫn dùng chung component React với bản dev. CSS chuyển động đầu trang bắt đầu từ HTML. Chỉ tải module của Mini Bug khi đường phân cách nằm gần viewport. Module này chứa cả kiểu dáng và SVG riêng. Xem [cách build](../README.md) và [đo lượng dữ liệu](QA.md).

## Từ trang đầu đến footer

Tranh nền có kích thước cố định theo tỉ lệ, nội dung HTML và liên kết có sẵn từ server. CSS tại `app/story.css` xử lý phần mở đầu, bắt đầu ở trạng thái đọc được. Header và tên định danh hiện trong 200 ms đầu, lời chào từ 100 ms, tên và mắt từ 200 ms. Mô tả cùng hai CTA theo sau từ 300–460 ms. Các lớp chi tiết `components/HeroArt.tsx` gắn sau hai nhịp vẽ. CRT sáng, mắt chớp, nước chảy và dấu hỏi nhô lên theo thời gian tương đối từ khi lớp này sẵn sàng. Máy chậm có thể bắt đầu các chi tiết muộn hơn 1,2 giây. Không khóa tương tác hoặc cuộn.

Hai tranh sáng tối có các mặt nạ riêng trên khung 844 × 530. `app/motion.css` chỉ chuyển động những phần nhỏ. Đuôi, chân, phím, cá, dòng nước và đồng tử có mốc riêng. Hướng mắt giới hạn theo khoảng cách, bỏ tracking khi rời Hero. Nút Enter kích hoạt bằng chuột, chạm, Enter hoặc Space. Một chu kỳ 1.780 ms không xếp hàng. Chuyển theme chờ ảnh mới giải mã trước khi đổi lớp. Màu hệ điều hành chỉ chọn theme ban đầu nếu chưa có lựa chọn.

`lib/entrance.ts` dùng IntersectionObserver với threshold 0 theo phần tử. Khi phần tử chạm viewport, đánh dấu `entered` và thêm vào WeakSet. Cuộn qua rất nhanh sẽ kết thúc các hoạt ảnh xuất hiện của phần tử đó. Quay lại vẫn thấy nội dung. Các hiệu ứng Web Animations API không ghi đè CSS sau khi chạy xong. Khi JavaScript bị tắt, nội dung, tranh, liên kết và menu tĩnh vẫn dùng được.

| Hiệu ứng | Ứng dụng |
| --- | --- |
| FadeIn, FadeUp | Chú thích, liên kết, heading và mốc nghề nghiệp. Dịch lên 20 px khi dùng FadeUp. |
| SlideLeft, SlideRight | Hình và chữ của About đi vào từ hai phía 22 px. Bug nhô từ sau sổ tay. |
| ScaleIn | Bìa dự án từ 0,97 đến 1 trong 610 ms, nắp thư và nhóm đóng góp. |
| StaggerChildren | Hàm staggerChildren cho đoạn văn và biểu đồ. Nhịp thường 80 ms, lịch 64 ms theo 12 nhóm. |
| DrawPath | SVG dùng pathLength bằng 1, nét tự vẽ 700 ms cho gạch chân và 480 ms cho đường nối mốc. |
| PopIn | Keycap đi theo hàng lệch 95 ms, từng phím cách 70 ms, vượt nhẹ đến 1,025 rồi trở về 1. |
| TextReveal | Lời mời liên hệ và tiêu đề trang dự án hiện theo vùng cắt nhỏ. |

Thời lượng mặc định 570 ms, đường cong cubic-bezier(0.22, 1, 0.36, 1). Hover chuột nâng thẻ 5 px và nghiêng tối đa 1,8°. Vùng bấm không nghiêng. Mặt hồ, cây, cá, LED, chìa khóa và terminal hoạt động khi thẻ hiện. My journey hiển thị Ekotek ở trên cùng và TTC Solution dưới cùng. Khi danh sách vào viewport, revealJourney duyệt ngược các mốc, đưa từng dấu chân và nội dung đi lên cách nhau 95 ms. Nét SVG khởi đầu từ dưới và nối lên mốc tiếp theo. HTML vẫn theo thứ tự mới nhất trước. Toolbox có bảy nhóm phím và hiệu ứng lan màu mint. Dải GitHub dùng dữ liệu lưu cục bộ. Bướm bay vào trước màn rượt đuổi. Lá thư nhô ra khỏi phong bì, Bug ghé qua rồi chuyển sang cảnh ngáp, cuộn tròn và ngủ cạnh bàn phím.

## Mini Bug

`components/Activity.tsx` tải component sau sự kiện load khi gần đường phân cách đầu tiên. `lib/paths.ts` đo các đoạn trống trong hệ tọa độ trang, trừ khoảng trống cho header, mép màn hình và hộp bấm 48 px. ResizeObserver cập nhật khi bố cục đổi. `lib/behaviour.ts` giữ một nút duy nhất. Thay đổi pose qua data attribute và CSS. Đi bộ dùng Web Animations API trên trục ngang và quay đầu trước khi đổi hướng. Mỗi chuyển động có đích nằm trọn trên cùng đoạn trống.

- Đến Work, dấu chân xuất hiện và Bug tiến ra. Khi cuộn, dừng đuổi bắt và chờ khoảng 155 ms cho section ổn định. Hành vi phụ thuộc `data-section`. Gần About, GitHub hoặc footer, nhường chỗ cho nhân vật tại đó. Khi Mini Bug đang hiện, các mèo minh họa đứng yên.
- Sau 19,5–35,5 giây, Bug có thể đổi chỗ khi còn thức. Trên desktop, Bug đi theo chuột có giới hạn, dừng khi người xem tiến lại gần hoặc focus. Mobile không đuổi ngón tay. Chạm và bàn phím dùng cùng lệnh vuốt. Một lần tạo tim trong 820 ms, ba lần trong 1,5 giây tạo dấu hỏi. Khi ngủ sau 24,5 giây nghỉ, Bug vẫn thở. Không đặt lịch đi dạo khi ngủ.
- Hệ thống vẫn được kích hoạt khi tạm nhường chỗ cho menu, cảnh khác, tab ẩn, phóng to bằng cử chỉ hoặc khi không có khoảng trống an toàn. Khi trở lại, kiểm tra điểm đỗ trước khi hiện. Khi không có chỗ, ưu tiên khả năng đọc và bấm liên kết.

## Điều hướng

`app/layout.tsx` đặt header trực tiếp dưới body. Không có ancestor tạo vùng cuộn khác. `app/header.css` dùng sticky, z-index 8 và safe area ở đỉnh. Tại 760 px trở xuống, chiều cao 64/56 px. Các màn hình còn lại dùng 80/64 px. Đây là chiều cao chưa cộng safe area. Nếu tắt JS trên mobile, hai hàng tĩnh dùng 94 px cho logo và các liên kết.

`lib/navigation.ts` thu gọn khi vượt 48 px và mở rộng khi về 32 px trở xuống. Khoảng trống bù đúng phần thu gọn, chỉ dịch lớp nền và nội dung trong 300 ms. Logo thu về 91%, mắt chớp khi hover hoặc focus. Nền 92%, blur 13 px, viền 1 px và bóng nhẹ. Dùng nền đặc trên mức Low hoặc khi thiếu backdrop-filter. Thanh tiến trình 2 px dùng scaleX từ trái. Không cập nhật React khi cuộn.

IntersectionObserver, vị trí section được đo sẵn và ResizeObserver giữ liên kết hiện tại đồng bộ. Work bao gồm toàn bộ /work. About bao gồm hành trình, kỹ năng và GitHub. Cuối trang thuộc Contact. `aria-current="location"` đi kèm gạch tay mint. Scroll margin bằng chiều cao thu gọn cộng 12 px và safe area. Điều chỉnh lịch sử cho neo section cụ thể sau Back/Forward, không ép cuộn khi đọc. Menu đóng sau khi chọn, bấm ngoài, chuyển focus ra ngoài, qua breakpoint hoặc Escape. Escape trả focus về nút mở.

## Điều chỉnh theo khả năng máy

`lib/motion.ts` lấy mẫu requestAnimationFrame trong khoảng 900 ms, kết thúc sau 1.800 ms nếu quá ít frame. Đo khi mở trang và khi quay lại tab. Các sự kiện pageshow, scrollend, resize, pointerdown hoặc keydown có thể đo lại sau ít nhất 12 giây. Không có vòng lặp JS đo liên tục khi nghỉ.

| Nhịp lấy mẫu | Cách xử lý |
| --- | --- |
| Từ 53 FPS | High nhắm 60 FPS. Đủ chi tiết, bảy đốm sáng. |
| Từ 36 đến dưới 53 | Balanced còn ba đốm sáng, bỏ bóng động của phím Enter. Không có lớp parallax toàn trang. |
| Dưới 36 | Low còn một đốm, bỏ lấp lánh phụ, cây và lớp boot bổ sung, bỏ tilt và blur. Giảm nhịp nước, đuôi và bước chân về khoảng 30 thay đổi/giây. Giữ mắt, cá, nhân vật, thao tác và nội dung. |

Đây là mục tiêu điều chỉnh độ phức tạp. Nhịp màn hình và lịch kết xuất do trình duyệt quyết định. `data-visible` theo từng cảnh và `data-away` theo Page Visibility tạm dừng CSS. Các hiệu ứng WAAPI có xử lý riêng khi đổi tab. Hủy timer, listener, observer, RAF và hành trình đang chạy khi tháo component. Kiểm tra bằng `npm.cmd run motion`, `npm.cmd run story`, `npm.cmd run scenes` và `npm.cmd run header`.

## Giới hạn tiếp cận

Theo yêu cầu, chuyển động kéo dài ngay cả khi người xem đã chọn giảm chuyển động ở cấp hệ điều hành. Điều này có thể gây mất tập trung hoặc khó chịu cho người nhạy cảm với chuyển động. Trang không có điều khiển dừng hoặc ẩn nên vẫn có rủi ro về khả năng tiếp cận. Không dùng chớp toàn màn hình, âm thanh tự phát, hiệu ứng camera mạnh hoặc ép cuộn. Người dùng vẫn có thể đọc và dùng bàn phím trong khi hoạt ảnh chạy. Điểm kiểm tra tự động không xác nhận tuân thủ WCAG. Trình duyệt có thể hạn chế, bỏ frame hoặc ngừng tác vụ khi tiết kiệm pin, tab nền hay thiếu tài nguyên.


## Thêm chuyển động

1. Gắn lớp vẽ vào component server. Dùng transform-origin theo tọa độ SVG hoặc theo phần trăm hộp đã có tỉ lệ. Giữ nội dung hiện ngay cả khi không có JS. Đăng ký vùng với observer của components/Activity.tsx để data-visible dừng CSS ngoài màn hình. Các chi tiết giấy, lá, bút và hộp dụng cụ nằm trong app/workshop.css.
2. Nếu có chuyển cảnh một lần, thêm selector vào presets trong lib/entrance.ts. Đặt hiệu ứng trên phần tử con riêng để tránh ghi đè transform môi trường. Kiểm tra với npm.cmd run story và npm.cmd run motion. Mức low được giảm lớp phụ, không tắt chuyển động nhân vật và nước.
3. Với Mini Bug, thêm tên và bộ thời lượng, hồi chiêu, ưu tiên theo mili giây và mức số vào gestures trong lib/behaviour.ts. Gọi act trong personality hoặc từ một sự kiện có AbortSignal. Chỉ chạy khi đứng yên. Khi hết thời gian, rest đưa Bug về tư thế nghỉ. Click, đi, ngủ và đổi vùng được phép ngắt cử chỉ. Dùng selector data-gesture trong components/mini.css. Không tạo vòng lặp vẽ thứ hai.
4. Nếu thêm nơi đỗ, đo hàng trống trong lib/paths.ts. Giữ vùng bấm 48 px, chừa lề an toàn và khoảng hở khi có thanh điều hướng. Khi thu phóng bằng pinch, Mini Bug nhường chỗ cho nội dung và trở lại khi tỉ lệ trở về 1. Hero, sổ tay, lịch và footer có Bug riêng theo cảnh. Chạy node tests/personality.mjs, node tests/layout.mjs và npm.cmd run scenes.
5. lib/workshop.ts gắn sự kiện cho các phím công cụ và bộ chọn tuần. Dùng phím mũi tên, Home, End để chuyển lựa chọn, Enter hoặc Space để kích hoạt công cụ, Escape để bỏ chọn. Vạch trên lịch chỉ đánh dấu tuần đang xem và không thay đổi mức đóng góp.
