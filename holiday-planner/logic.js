(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HolidayLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // Only Gregorian fixed statutory days are built in. Lunar festivals and
  // adjusted working days (调休) are NOT guessed here; users add their own.
  var FIXED = [
    { month: 1, day: 1, nameZh: '元旦', nameEn: "New Year's Day" },
    { month: 5, day: 1, nameZh: '劳动节', nameEn: 'Labour Day' },
    { month: 10, day: 1, nameZh: '国庆节', nameEn: 'National Day' },
    { month: 10, day: 2, nameZh: '国庆节', nameEn: 'National Day' },
    { month: 10, day: 3, nameZh: '国庆节', nameEn: 'National Day' }
  ];
  function pad(n) { return String(n).padStart(2, '0'); }
  function toKey(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function parseDate(v) {
    if (v instanceof Date) {
      if (isNaN(v)) throw new Error('invalid date');
      return new Date(Date.UTC(v.getFullYear(), v.getMonth(), v.getDate()));
    }
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v).trim());
    if (!m) throw new Error('date must be YYYY-MM-DD: ' + v);
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    if (toKey(d) !== String(v).trim()) throw new Error('invalid date: ' + v);
    return d;
  }
  function fixedHolidaysForYear(year) {
    return FIXED.map(function (f) {
      return { date: year + '-' + pad(f.month) + '-' + pad(f.day), nameZh: f.nameZh, nameEn: f.nameEn, source: 'fixed' };
    });
  }
  function normalizeHolidays(holidays) {
    var map = {};
    (holidays || []).forEach(function (h) {
      if (typeof h === 'string') map[toKey(parseDate(h))] = { date: toKey(parseDate(h)), nameZh: '', nameEn: '', source: 'custom' };
      else if (h && h.date) { var k = toKey(parseDate(h.date)); map[k] = { date: k, nameZh: h.nameZh || h.name || '', nameEn: h.nameEn || '', source: h.source || 'custom' }; }
    });
    return map;
  }
  // Inclusive range. holidays: array of 'YYYY-MM-DD' or {date,nameZh,nameEn}
  function countDays(start, end, holidays) {
    var s = parseDate(start), e = parseDate(end);
    if (e < s) throw new Error('end date must not be before start date');
    var map = normalizeHolidays(holidays);
    var total = 0, weekendDays = 0, weekdays = 0, holidayDays = 0, holidayOnWeekday = 0;
    var holidaysInRange = [];
    for (var d = new Date(s); d <= e; d.setUTCDate(d.getUTCDate() + 1)) {
      total++;
      var dow = d.getUTCDay();
      var isWeekend = dow === 0 || dow === 6;
      if (isWeekend) weekendDays++; else weekdays++;
      var key = toKey(d);
      if (map[key]) {
        holidayDays++;
        if (!isWeekend) holidayOnWeekday++;
        holidaysInRange.push(map[key]);
      }
    }
    return {
      total: total, weekendDays: weekendDays, weekdays: weekdays,
      holidayDays: holidayDays, workingDays: weekdays - holidayOnWeekday,
      holidaysInRange: holidaysInRange
    };
  }
  function builtinHolidaysBetween(start, end) {
    var s = parseDate(start), e = parseDate(end), out = [];
    for (var y = s.getUTCFullYear(); y <= e.getUTCFullYear(); y++) out = out.concat(fixedHolidaysForYear(y));
    return out;
  }
  return { countDays: countDays, fixedHolidaysForYear: fixedHolidaysForYear, builtinHolidaysBetween: builtinHolidaysBetween, FIXED: FIXED };
});
