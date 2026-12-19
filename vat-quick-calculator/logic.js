(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.VatLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
  // amount: number >=0; rate: percent number, e.g. 13 means 13%; inclusive: true if amount includes tax
  function calcVat(amount, rate, inclusive) {
    var a = Number(amount), r = Number(rate);
    if (!isFinite(a) || a < 0) throw new Error('amount must be a non-negative number');
    if (!isFinite(r) || r < 0 || r > 100) throw new Error('rate must be between 0 and 100 (percent)');
    var excl, incl;
    if (inclusive) { incl = round2(a); excl = round2(a / (1 + r / 100)); }
    else { excl = round2(a); incl = round2(a * (1 + r / 100)); }
    var tax = round2(incl - excl);
    return { exclusive: excl, tax: tax, inclusive: incl, rate: r };
  }
  var DIGITS = ['零','壹','贰','叁','肆','伍','陆','柒','捌','玖'];
  var UNITS = ['','拾','佰','仟'];
  var BIG = ['','万','亿','兆'];
  function sectionToChinese(sec) {
    var s = '', zero = false;
    for (var i = 0; i < 4; i++) {
      var d = sec % 10; sec = Math.floor(sec / 10);
      if (d === 0) { if (s) zero = true; }
      else { s = DIGITS[d] + UNITS[i] + (zero ? '零' : '') + s; zero = false; }
    }
    return s;
  }
  function amountToChineseUppercase(amount) {
    var n = Number(amount);
    if (!isFinite(n) || n < 0) throw new Error('amount must be a non-negative number');
    n = round2(n);
    if (n === 0) return '零元整';
    var intPart = Math.floor(n);
    var cents = Math.round((n - intPart) * 100);
    var jiao = Math.floor(cents / 10), fen = cents % 10;
    var intStr = '';
    if (intPart === 0) intStr = '零';
    else {
      var sections = [], tmp = intPart;
      while (tmp > 0) { sections.push(tmp % 10000); tmp = Math.floor(tmp / 10000); }
      for (var i = sections.length - 1; i >= 0; i--) {
        if (sections[i] === 0) {
          if (intStr && !intStr.endsWith('零') && i > 0) intStr += '零';
        } else {
          // add leading zero if this section <1000 and not the highest
          if (i < sections.length - 1 && sections[i] < 1000 && intStr && !intStr.endsWith('零')) intStr += '零';
          intStr += sectionToChinese(sections[i]) + BIG[i];
        }
      }
      intStr = intStr.replace(/零+$/, '');
    }
    var out = intStr + '元';
    if (jiao === 0 && fen === 0) out += '整';
    else {
      if (jiao > 0) out += DIGITS[jiao] + '角';
      else if (fen > 0) out += '零';
      if (fen > 0) out += DIGITS[fen] + '分';
      else out += '整';
    }
    return out;
  }
  return { calcVat: calcVat, amountToChineseUppercase: amountToChineseUppercase, PRESET_RATES: [13, 9, 6, 3, 1] };
});
