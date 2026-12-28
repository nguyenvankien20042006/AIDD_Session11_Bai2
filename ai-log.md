# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | `Hãy làm việc trong thư mục dự án c:\AI_Driven\homework-session-11-bank\ex08\app theo kế hoạch docs/plans/reschedule.md. Chỉ làm: Task 1 và Task 2. Dừng ngay sau khi xong: Task 2 (tạo điểm dừng để mình tự kiểm). Chưa làm: tuyệt đối KHÔNG làm Task 3 (không kiểm trùng giờ, không cập nhật/lưu giờ mới vào DB) và KHÔNG làm Task 4 (không sửa src/MyBookingsView.jsx hay src/styles.css). Git: KHÔNG chạy git commit hay git push. Quy trình TDD: làm lần lượt Task 1 rồi mới sang Task 2; mỗi task viết test trước, chạy lệnh kiểm để thấy đỏ, rồi mới viết code tối thiểu để xanh.` (giao cho worker subagent `698f7bf3-f385-4fa5-ab4d-4f72799245bb`). | Làm đủ Task 1 (`tests/date.test.js`, `src/date.js`, `server/index.js`: đỏ `1 fail`, xanh `8 pass`) và Task 2 (`tests/reschedule.test.js`, `server/index.js`: đỏ `5 fail`, xanh `6 pass`), lưu đủ log đỏ/xanh vào `evidence/`, không đụng Task 3/4 và không commit/push. | Thực hiện đủ 4 việc ở điểm dừng: chạy `npm test` (`23/23 pass`), xem `git status` + `git diff --stat` so với mục "File sẽ sửa", đọc `git diff` + 2 file test đối chiếu Quy tắc 1/2, rồi mới commit `5d0c95b`. |
| 2 | `Hãy kiểm tra giao diện web của ex08/app tại http://localhost:5190/ ở điểm dừng sau Task 2 (chưa làm Task 4): tạo lịch tương lai 01/08/2099 (Họp kiểm điểm dừng Task 2), sang tab Lịch của tôi xác nhận chỉ có nút Hủy lịch, chưa có nút Đổi giờ, chụp ảnh màn hình.` (giao cho browser subagent `e28de2a4-e1ea-4227-af7c-fbbf76bf1fc4`). | Đã tạo lịch `01/08/2099 · 09:00–10:00`, xác nhận cả 3 thẻ trên `Lịch của tôi` chỉ có nút `Hủy lịch` (chưa có `Đổi giờ`), trả đường dẫn ảnh chụp. | Sao chép ảnh vào [evidence/06-my-bookings-no-reschedule-button.png](evidence/06-my-bookings-no-reschedule-button.png) và kiểm tra trực tiếp bằng mắt. Tắt server dev/backend. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm (bản gốc) | `npm test` (`node --test`) | `tests 9, pass 9, fail 0, skipped 0` | Không có | `7fa9a09` |
| Task 1 — Đỏ | `node --test tests/date.test.js` | `tests 1, pass 0, fail 1` | `SyntaxError: The requested module '../src/date.js' does not provide an export named 'isBookingNotStarted'` | Working tree trên `7fa9a09` |
| Task 1 — Xanh | `node --test tests/date.test.js` | `tests 8, pass 8, fail 0` | Không có | Working tree trên `7fa9a09` |
| Task 2 — Đỏ | `node --test tests/reschedule.test.js` | `tests 6, pass 1, fail 5` | `AssertionError: Expected values to be strictly equal: 404 !== 400/409/501` | Working tree trên `7fa9a09` |
| Task 2 — Xanh | `node --test tests/reschedule.test.js` | `tests 6, pass 6, fail 0` | Không có | Working tree trên `7fa9a09` |
| Điểm dừng (sau Task 2) | `npm test` (`node --test`) | `tests 23, pass 23, fail 0, skipped 0` | Không có | `5d0c95b` |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Chưa triển khai hàm/route trước khi viết test (TDD bước đỏ của Task 1 và Task 2) | Đỏ (`Task 1: 0/1`, `Task 2: 1/6`) | Bổ sung đúng mã tối thiểu của Task 1 và Task 2 để cả hai xanh, không chạm vào Task 3/4. |
| Tự gọi điều "chưa có" ở điểm dừng: `PATCH /api/bookings/4/reschedule` với `{"startTime":"11:00","endTime":"12:00"}` cho lịch tương lai hợp lệ `2099-08-01` | Máy chủ trả `HTTP 501 {"error":"Chưa hỗ trợ lưu giờ mới (chờ Task 3)"}` và giữ nguyên `09:00–10:00` | Ghi nhận đúng hành vi điểm dừng trong biên bản (`answers.md`) và lưu bằng chứng [evidence/05-manual-api-501-check.txt](evidence/05-manual-api-501-check.txt). |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Không thấy chỗ agent làm lệch khỏi phạm vi Task 1 và Task 2: đã kiểm `git status`, `git diff --stat`, `git diff`, và cả 2 tệp test mới (`tests/date.test.js`, `tests/reschedule.test.js`) đối chiếu với `docs/plans/reschedule.md`. Không có file Task 3/4 bị sửa, agent không tự commit, và `tests/booking-basics.test.js` nguyên vẹn.
- Lưu ý nhỏ khi tự kiểm ngoài: lần chạy thử `curl.exe` đầu tiên trên Windows PowerShell 5.1 bị tách dấu ngoặc kép JSON khiến payload lỗi; đã chuyển sang chạy script `node --input-type=module` dùng `fetch` để gọi chính xác và lưu đầu ra sạch vào `evidence/05-manual-api-501-check.txt`.

## 5. Giải thích bằng lời của mình

- Test nào canh quy tắc, nó gửi gì và mong gì?
  - `tests/date.test.js`:
    - Canh Quy tắc 1 (`isBookingNotStarted`): kiểm ngày tương lai (`true`), cùng ngày sau giờ hiện tại (`true`), cùng ngày **đúng** giờ bắt đầu (`false`), cùng ngày đã qua giờ (`false`), ngày đã qua (`false`).
    - Canh Quy tắc 2 (`isValidTimeRange`): chấp nhận 24h `HH:MM` với `endTime > startTime`; từ chối bằng/trước, thiếu số 0 (`9:00`), `24:00`, `09:60`, `09:00:00`, chữ, rỗng, `null`, `undefined`, số.
  - `tests/reschedule.test.js`:
    - Gửi body rỗng hoặc chuỗi không phải object → mong `400`.
    - Gửi ID `999999` không tồn tại → mong `404`.
    - Gửi 9 bộ giờ sai/thiếu/bằng/ngoài 24h → mong `400` và DB giữ nguyên `09:00–10:00`.
    - Gửi giờ hợp lệ cho lịch đã hủy hoặc lịch đã bắt đầu/đã qua → mong `409` và DB giữ nguyên trạng thái lẫn khung giờ.
    - Gửi giờ hợp lệ cho lịch tương lai `Đã đặt` (`13:00–14:30`) → mong `501` và DB giữ nguyên `09:00–10:00`.
- Bộ test còn chưa canh điều gì?
  - Chưa canh Quy tắc 3 (chồng giờ lịch khác cùng phòng/ngày trả `409`, trùng chính giờ cũ / trùng lịch đã hủy / khác phòng trả `200`, lưu giờ mới vào DB) — thuộc **Task 3**.
  - Chưa canh giao diện nút `Đổi giờ` và hộp thoại trên màn `Lịch của tôi` — thuộc **Task 4**.
  - Chưa canh trường hợp gửi JSON sai cú pháp dạng raw string (do `app.api` luôn `JSON.stringify`), dù code `server/index.js` đã có `try/catch` trả `400`.
  - Chưa canh test tự động cho trường hợp `POST /api/bookings` gửi `startTime: '9:00'` sau khi đổi sang dùng `isValidTimeRange`.
