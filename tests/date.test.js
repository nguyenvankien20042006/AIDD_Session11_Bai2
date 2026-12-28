import assert from 'node:assert/strict';
import {test} from 'node:test';
import {isBookingNotStarted, isValidTimeRange} from '../src/date.js';

test('isBookingNotStarted: ngày tương lai trả về true dù giờ bắt đầu sớm hơn giờ hiện tại', () => {
  assert.equal(
    isBookingNotStarted({date: '2099-03-03', startTime: '08:00'}, {date: '2099-03-02', time: '18:00'}),
    true,
  );
});

test('isBookingNotStarted: cùng ngày và giờ bắt đầu sau giờ hiện tại trả về true', () => {
  assert.equal(
    isBookingNotStarted({date: '2099-03-02', startTime: '09:01'}, {date: '2099-03-02', time: '09:00'}),
    true,
  );
});

test('isBookingNotStarted: cùng ngày và đúng giờ bắt đầu trả về false', () => {
  assert.equal(
    isBookingNotStarted({date: '2099-03-02', startTime: '09:00'}, {date: '2099-03-02', time: '09:00'}),
    false,
  );
});

test('isBookingNotStarted: cùng ngày nhưng giờ bắt đầu đã qua trả về false', () => {
  assert.equal(
    isBookingNotStarted({date: '2099-03-02', startTime: '08:59'}, {date: '2099-03-02', time: '09:00'}),
    false,
  );
});

test('isBookingNotStarted: ngày đã qua trả về false dù giờ bắt đầu lớn hơn giờ hiện tại', () => {
  assert.equal(
    isBookingNotStarted({date: '2099-03-01', startTime: '23:59'}, {date: '2099-03-02', time: '00:01'}),
    false,
  );
});

test('isValidTimeRange: chấp nhận định dạng 24h HH:MM hợp lệ và endTime > startTime', () => {
  assert.equal(isValidTimeRange('09:00', '10:00'), true);
  assert.equal(isValidTimeRange('00:00', '23:59'), true);
  assert.equal(isValidTimeRange('08:30', '08:31'), true);
});

test('isValidTimeRange: từ chối khi endTime bằng hoặc trước startTime', () => {
  assert.equal(isValidTimeRange('10:00', '10:00'), false);
  assert.equal(isValidTimeRange('11:00', '10:00'), false);
});

test('isValidTimeRange: từ chối định dạng sai hoặc ngoài 24h hoặc không phải chuỗi', () => {
  assert.equal(isValidTimeRange('9:00', '10:00'), false);
  assert.equal(isValidTimeRange('09:00', '24:00'), false);
  assert.equal(isValidTimeRange('09:60', '10:00'), false);
  assert.equal(isValidTimeRange('09:00:00', '10:00:00'), false);
  assert.equal(isValidTimeRange('ab:cd', '10:00'), false);
  assert.equal(isValidTimeRange('', '10:00'), false);
  assert.equal(isValidTimeRange(null, '10:00'), false);
  assert.equal(isValidTimeRange('09:00', undefined), false);
  assert.equal(isValidTimeRange(900, 1000), false);
});
