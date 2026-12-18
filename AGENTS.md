<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->


## Portfolio V2 — yêu cầu của chủ dự án

Đọc PROMPT.md, đặc biệt mục 8 thay thế các quy tắc motion cũ. Animation và Mini Bug luôn được bật. Không đưa lại menu điều khiển, lựa chọn lưu trữ hay logic vô hiệu hóa theo hệ điều hành. Chỉ điều chỉnh độ phức tạp theo nhịp frame thực tế, dừng xử lý ngoài viewport và khi tab ẩn rồi tiếp tục. Mini Bug ngủ vẫn thở. Kiểm tra nhiều frame bằng npm.cmd run motion, gồm cả hai giá trị prefers-reduced-motion. Xem docs/MOTION.md, docs/PROGRESS.md và docs/QA.md. Không commit, push hay deploy nếu chưa được yêu cầu.

Mục 9 và 10 trong PROMPT.md mô tả chuyển cảnh và header sticky. Giữ nội dung chính hiện ngay, không để các cảnh của Bug chạy chồng lên nhau. Chạy npm.cmd run story và npm.cmd run header khi chỉnh layout, điều hướng hoặc motion. Ghi kết quả và giới hạn thực tế vào docs/QA.md.
