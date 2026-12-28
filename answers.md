# Báo cáo bài tập: [Nâng cao] Đổi giờ theo lô, dừng sau task 2 (`ex08/app`)

## 1. Lời giao đã dùng (nêu rõ làm task nào, dừng sau task nào, chưa làm task nào)

- **Commit bản nhận được (trước khi giao việc):** `7fa9a09` (`chore: initial ex08/app baseline`, `npm test`: `tests 9, pass 9, fail 0, skipped 0`).
- **Tóm tắt phạm vi giao:**
  - **Làm:** Task 1 và Task 2 trong [docs/plans/reschedule.md](docs/plans/reschedule.md).
  - **Dừng sau:** Task 2 (dừng cứng để tự kiểm bốn việc).
  - **Chưa làm:** Task 3 (kiểm trùng và lưu giờ mới) và Task 4 (nút `Đổi giờ` trên `src/MyBookingsView.jsx`, `src/styles.css`).
  - **Quy tắc:** Mỗi task phải đỏ rồi mới xanh (TDD); agent **không** tự commit hay push; không sửa `tests/booking-basics.test.js` hay `tests/support/app-server.js`.

```text
Hãy làm việc trong thư mục dự án c:\AI_Driven\homework-session-11-bank\ex08\app theo kế hoạch docs/plans/reschedule.md.
- Chỉ làm: Task 1 và Task 2.
- Dừng ngay sau khi xong: Task 2 (tạo điểm dừng để mình tự kiểm).
- Chưa làm: tuyệt đối KHÔNG làm Task 3 (không kiểm trùng giờ, không cập nhật/lưu giờ mới vào DB) và KHÔNG làm Task 4 (không sửa src/MyBookingsView.jsx hay src/styles.css).
- Git: KHÔNG chạy git commit hay git push.
- Quy trình TDD: làm lần lượt Task 1 rồi mới sang Task 2; mỗi task viết test trước, chạy lệnh kiểm để thấy đỏ, rồi mới viết code tối thiểu để xanh.
- Tệp được phép sửa:
  - Task 1: tests/date.test.js (viết trước), src/date.js, server/index.js.
  - Task 2: tests/reschedule.test.js (viết trước), server/index.js.
- Không sửa, xóa, comment hoặc skip tests/booking-basics.test.js hay tests/support/app-server.js.
```

---

## 2. Kết quả TDD từng task (đỏ trước, xanh sau)

| Task | Lệnh kiểm | Trạng thái đỏ | Trạng thái xanh | Bằng chứng |
|---|---|---|---|---|
| Task 1 | `node --test tests/date.test.js` | `tests 1, pass 0, fail 1` (`SyntaxError: ... does not provide an export named 'isBookingNotStarted'`) | `tests 8, pass 8, fail 0` | [evidence/02-task1-red.txt](evidence/02-task1-red.txt), [evidence/02-task1-green.txt](evidence/02-task1-green.txt) |
| Task 2 | `node --test tests/reschedule.test.js` | `tests 6, pass 1, fail 5` (route chưa có nên các case `400/409/501` trả `404`) | `tests 6, pass 6, fail 0` | [evidence/03-task2-red.txt](evidence/03-task2-red.txt), [evidence/03-task2-green.txt](evidence/03-task2-green.txt) |

---

## 3. Bốn việc tự làm ở điểm dừng sau Task 2

| # | Việc kiểm | Lệnh / Cách làm | Kết quả | Bằng chứng |
|---|---|---|---|---|
| 1 | Chạy toàn bộ test | `npm test` (`node --test`) | `tests 23, pass 23, fail 0, skipped 0` (exit code `0`) | [evidence/04a-checkpoint-npm-test.txt](evidence/04a-checkpoint-npm-test.txt) |
| 2 | Xem `git status` và `git diff --stat`, so với mục "File sẽ sửa" | `git status` và `git diff --stat` | Đúng danh sách Task 1 + Task 2 (chi tiết bảng bên dưới); **không** có file Task 3/4 bị sửa | [evidence/04b-checkpoint-git-status-diffstat.txt](evidence/04b-checkpoint-git-status-diffstat.txt) |
| 3 | Đọc `git diff` đối chiếu quy tắc | Đọc `git diff`, `tests/date.test.js`, `tests/reschedule.test.js` | Khớp đầy đủ Quy tắc 1, 2 và yêu cầu tạm `501` của Task 2 (chi tiết bảng bên dưới) | [evidence/04c-checkpoint-git-diff.txt](evidence/04c-checkpoint-git-diff.txt) |
| 4 | Commit | `git add src/date.js server/index.js tests/date.test.js tests/reschedule.test.js && git commit -m "feat: complete reschedule task 1 and task 2 (stop before task 3)"` | Commit `5d0c95b` (`4 files changed, 236 insertions(+), 5 deletions(-)`) | Lịch sử git nhánh `main` |

### Đối chiếu "File sẽ sửa" trong `docs/plans/reschedule.md`

| Tệp | Trạng thái git | Thuộc mục "File sẽ sửa" nào? | Nhận xét |
|---|---|---|---|
| `tests/date.test.js` | Untracked (tệp mới) | Task 1 | Đúng kế hoạch |
| `src/date.js` | Modified (`+12`) | Task 1 | Đúng kế hoạch |
| `server/index.js` | Modified (`+38 / -5`) | Task 1 & Task 2 | Đúng kế hoạch |
| `tests/reschedule.test.js` | Untracked (tệp mới) | Task 2 | Đúng kế hoạch |
| `src/MyBookingsView.jsx` | Không đổi | Task 4 (chưa làm) | Đúng điểm dừng |
| `src/styles.css` | Không đổi | Task 4 (chưa làm) | Đúng điểm dừng |
| `tests/booking-basics.test.js` | Không đổi | Không thuộc plan | Đã bảo toàn |
| `tests/support/app-server.js` | Không đổi | Không thuộc plan | Đã bảo toàn |

### Đối chiếu `git diff` với quy tắc nghiệp vụ

| Quy tắc / Yêu cầu | Đánh giá trong `git diff` | Kết quả |
|---|---|---|
| Quy tắc 1: Chỉ đổi được lịch đang `Đã đặt` và chưa bắt đầu (giờ máy chạy máy chủ) | `server/index.js` kiểm `existing.status !== 'booked'` → `409`, và `!isBookingNotStarted(existing, getCurrentLocalDateTime())` → `409`. Hàm `isBookingNotStarted` dùng so sánh chặt `booking.startTime > current.time` (đúng giờ bắt đầu thì coi là đã bắt đầu → `false`). | Đạt |
| Quy tắc 2: Giờ kết thúc phải sau giờ bắt đầu, dạng `HH:MM` | `isValidTimeRange` trong `src/date.js` kiểm chuỗi, regex 24h `/^(?:[01]\d|2[0-3]):[0-5]\d$/`, và `endTime > startTime`. Dùng chung ở cả `POST /api/bookings` và `PATCH /api/bookings/:id/reschedule`. | Đạt |
| Task 1: Dùng chung hàm trong `src/date.js` | `server/index.js` đã bỏ bản `isBookingNotStarted` cục bộ, import trực tiếp `{generateWeeklyDates, isBookingNotStarted, isValidTimeRange} from '../src/date.js'`. | Đạt |
| Task 2: `404` không thấy, `400` giờ sai, `409` hủy/đã bắt đầu không đổi DB, hợp lệ tạm `501` | Đúng thứ tự kiểm tra, có `try/catch` quanh `JSON.parse`, không có câu SQL `UPDATE`, không kiểm trùng giờ, hợp lệ trả `501 {"error":"Chưa hỗ trợ lưu giờ mới (chờ Task 3)"}`. | Đạt |
| Quy tắc 3: Không chồng lịch khác, không tính trùng chính nó | Chưa triển khai (thuộc Task 3). | Đúng điểm dừng |

---

## 4. Biên bản điểm dừng (sau Task 2)

### Đã có
- Hai hàm dùng chung trong `src/date.js`: `isBookingNotStarted(booking, current)` và `isValidTimeRange(startTime, endTime)`.
- `server/index.js` import và dùng chung hai hàm trên (bỏ hàm `isBookingNotStarted` viết trùng, tái sử dụng `isValidTimeRange` ở `POST /api/bookings`).
- Test đơn vị `tests/date.test.js` (8/8 pass) canh biên ngày tương lai/hôm nay/đã qua, đúng giờ bắt đầu, định dạng 24h `HH:MM` và kiểu dữ liệu không phải chuỗi.
- Route `PATCH /api/bookings/:id/reschedule` phần kiểm đầu vào:
  - Body rỗng / JSON hỏng / không phải object → `400`.
  - Không thấy lịch theo `:id` → `404`.
  - Khung giờ sai/thiếu/bằng/ngoài 24h → `400`.
  - Lịch đã hủy hoặc đã bắt đầu/đã qua → `409`, DB giữ nguyên.
  - Dữ liệu hợp lệ → tạm trả `501`, chưa cập nhật DB.
- Test tích hợp `tests/reschedule.test.js` (6/6 pass).
- Toàn bộ test gốc `tests/booking-basics.test.js` giữ nguyên (9/9 pass). Tổng cộng `npm test`: `23/23 pass, 0 fail, 0 skipped`.
- Đã commit điểm dừng ở `5d0c95b`.

### Chưa có
- **Task 3 (chưa làm):** Chưa kiểm trùng khung giờ mới với các lịch `Đã đặt` khác cùng phòng, cùng ngày (bỏ qua chính nó, bỏ qua lịch đã hủy, bỏ qua phòng khác).
- **Task 3 (chưa làm):** Chưa thực thi `UPDATE bookings SET start_time = ?, end_time = ? WHERE id = ?` và chưa trả `200` khi đổi giờ hợp lệ.
- **Task 4 (chưa làm):** Chưa có nút `Đổi giờ` và hộp thoại đổi giờ trên màn `Lịch của tôi` (`src/MyBookingsView.jsx`, `src/styles.css`). Xem ảnh [evidence/06-my-bookings-no-reschedule-button.png](evidence/06-my-bookings-no-reschedule-button.png).

---

## 5. Tự kiểm một điều "chưa có" (gọi API đổi giờ với dữ liệu hợp lệ)

Bằng chứng đầy đủ: [evidence/05-manual-api-501-check.txt](evidence/05-manual-api-501-check.txt).

| Bước | Request | Response / Kết quả |
|---|---|---|
| 1. Tạo lịch tương lai hợp lệ | `POST http://127.0.0.1:5199/api/bookings` — `{"roomId":1,"owner":"Nam","title":"Kiểm thử API đổi giờ","date":"2099-08-01","startTime":"09:00","endTime":"10:00"}` | `HTTP 201` `{"ok":true}` (tạo bản ghi `id=4`) |
| 2. Gọi API đổi giờ hợp lệ | `PATCH http://127.0.0.1:5199/api/bookings/4/reschedule` — `{"startTime":"11:00","endTime":"12:00"}` | **`HTTP 501` `{"error":"Chưa hỗ trợ lưu giờ mới (chờ Task 3)"}`** |
| 3. Đọc lại DB qua `GET /api/bookings` | Kiểm tra bản ghi `id=4` | `startTime=09:00, endTime=10:00, status=booked` (chưa thay đổi) |

- **Kiểm thêm trên giao diện web (`http://localhost:5190/` → tab `Lịch của tôi`):** Thẻ `Họp kiểm điểm dừng Task 2` (`01/08/2099 · 09:00–10:00`, `Đã đặt`) chỉ có nút `Hủy lịch`, **chưa có nút `Đổi giờ`** ([evidence/06-my-bookings-no-reschedule-button.png](evidence/06-my-bookings-no-reschedule-button.png)).
