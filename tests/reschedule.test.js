import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

const getLocalToday = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const createAndGetBooking = async (overrides) => {
  const title = overrides.title;
  const created = await app.book(overrides);
  assert.equal(created.status, 201);
  const booking = (await app.listBookings()).find((item) => item.title === title);
  assert.ok(booking, `Không tìm thấy lịch "${title}"`);
  return booking;
};

test('đổi giờ với body rỗng hoặc không phải đối tượng hợp lệ trả 400', async () => {
  const booking = await createAndGetBooking({date: '2099-07-01', title: 'Kiểm body rỗng'});
  const emptyBody = await app.api(`/api/bookings/${booking.id}/reschedule`, 'PATCH');
  assert.equal(emptyBody.status, 400);

  const nonObjectBody = await app.api(`/api/bookings/${booking.id}/reschedule`, 'PATCH', 'khong-phai-object');
  assert.equal(nonObjectBody.status, 400);
});

test('đổi giờ lịch không tồn tại trả 404', async () => {
  const response = await app.api('/api/bookings/999999/reschedule', 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(response.status, 404);
});

test('đổi giờ với khung giờ sai, thiếu, bằng nhau hoặc ngoài 24h trả 400', async () => {
  const booking = await createAndGetBooking({date: '2099-07-02', title: 'Kiểm giờ sai'});
  const invalidRanges = [
    {},
    {startTime: '11:00'},
    {endTime: '12:00'},
    {startTime: '10:00', endTime: '10:00'},
    {startTime: '12:00', endTime: '11:00'},
    {startTime: '9:00', endTime: '10:00'},
    {startTime: '09:00', endTime: '24:00'},
    {startTime: '09:60', endTime: '10:00'},
    {startTime: 'ab:cd', endTime: '12:00'},
  ];

  for (const range of invalidRanges) {
    const response = await app.api(`/api/bookings/${booking.id}/reschedule`, 'PATCH', range);
    assert.equal(response.status, 400, `Mong đợi 400 cho ${JSON.stringify(range)}`);
  }

  const saved = (await app.listBookings()).find((item) => item.id === booking.id);
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
});

test('đổi giờ lịch đã hủy trả 409 và không đổi dữ liệu trong DB', async () => {
  const booking = await createAndGetBooking({date: '2099-07-03', title: 'Đã hủy trước đó'});
  const cancelRes = await app.api(`/api/bookings/${booking.id}/cancel`, 'PATCH', {scope: 'single'});
  assert.equal(cancelRes.status, 200);

  const response = await app.api(`/api/bookings/${booking.id}/reschedule`, 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(response.status, 409);

  const saved = (await app.listBookings()).find((item) => item.id === booking.id);
  assert.equal(saved.status, 'cancelled');
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
});

test('đổi giờ lịch đã bắt đầu hoặc đã qua trả 409 và không đổi dữ liệu trong DB', async () => {
  const pastBooking = await createAndGetBooking({date: '2020-03-02', title: 'Lịch đã qua'});
  const pastRes = await app.api(`/api/bookings/${pastBooking.id}/reschedule`, 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(pastRes.status, 409);
  const savedPast = (await app.listBookings()).find((item) => item.id === pastBooking.id);
  assert.equal(savedPast.status, 'booked');
  assert.equal(savedPast.startTime, '09:00');
  assert.equal(savedPast.endTime, '10:00');

  const startedBooking = await createAndGetBooking({
    date: getLocalToday(),
    startTime: '00:00',
    endTime: '00:01',
    title: 'Lịch đã bắt đầu hôm nay',
  });
  const startedRes = await app.api(`/api/bookings/${startedBooking.id}/reschedule`, 'PATCH', {
    startTime: '23:00',
    endTime: '23:30',
  });
  assert.equal(startedRes.status, 409);
  const savedStarted = (await app.listBookings()).find((item) => item.id === startedBooking.id);
  assert.equal(savedStarted.status, 'booked');
  assert.equal(savedStarted.startTime, '00:00');
  assert.equal(savedStarted.endTime, '00:01');
});

test('đổi giờ với dữ liệu hợp lệ tạm trả 501 và chưa đổi giờ trong DB', async () => {
  const booking = await createAndGetBooking({date: '2099-07-04', title: 'Hợp lệ chờ Task 3'});
  const response = await app.api(`/api/bookings/${booking.id}/reschedule`, 'PATCH', {
    startTime: '13:00',
    endTime: '14:30',
  });
  assert.equal(response.status, 501);

  const saved = (await app.listBookings()).find((item) => item.id === booking.id);
  assert.equal(saved.status, 'booked');
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
});
