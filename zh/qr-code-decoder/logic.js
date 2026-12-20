(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.QrLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function unescapeWifi(s) { return String(s || '').replace(/\\([;,:\\"])/g, '$1'); }
  function parseWifi(text) {
    var body = text.slice(5); // after WIFI:
    var fields = {};
    // split on unescaped ;
    var parts = body.split(/(?<!\\);/);
    parts.forEach(function (p) {
      var idx = p.indexOf(':');
      if (idx > 0) fields[p.slice(0, idx).toUpperCase()] = unescapeWifi(p.slice(idx + 1));
    });
    return { ssid: fields.S || '', security: fields.T || '', password: fields.P || '', hidden: /^true$/i.test(fields.H || '') };
  }
  function parseVcard(text) {
    var f = { name: '', phone: '', email: '', org: '', title: '' };
    text.split(/\r?\n/).forEach(function (line) {
      var idx = line.indexOf(':'); if (idx < 0) return;
      var key = line.slice(0, idx).split(';')[0].toUpperCase();
      var val = line.slice(idx + 1).trim();
      if (key === 'FN') f.name = val;
      else if (key === 'TEL' && !f.phone) f.phone = val;
      else if (key === 'EMAIL' && !f.email) f.email = val;
      else if (key === 'ORG') f.org = val;
      else if (key === 'TITLE') f.title = val;
    });
    return f;
  }
  function parseQrContent(text) {
    var raw = String(text == null ? '' : text);
    var t = raw.trim();
    if (/^WIFI:/i.test(t)) return { type: 'wifi', raw: raw, fields: parseWifi(t) };
    if (/^BEGIN:VCARD/i.test(t)) return { type: 'vcard', raw: raw, fields: parseVcard(t) };
    if (/^tel:/i.test(t)) return { type: 'phone', raw: raw, fields: { phone: t.slice(4).trim() } };
    if (/^https?:\/\/\S+$/i.test(t) || /^www\.\S+\.\S+$/i.test(t)) {
      return { type: 'url', raw: raw, fields: { url: /^www\./i.test(t) ? 'https://' + t : t } };
    }
    if (/^\+?[\d][\d\s\-()]{5,}\d$/.test(t)) return { type: 'phone', raw: raw, fields: { phone: t.replace(/[\s\-()]/g, '') } };
    return { type: 'text', raw: raw, fields: { text: raw } };
  }
  return { parseQrContent: parseQrContent };
});
