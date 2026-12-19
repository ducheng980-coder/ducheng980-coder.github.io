(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WatermarkLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // Returns grid anchor points (centers) for tiled watermark.
  // First point at (gapX/2, gapY/2), stepping by gap, while inside [0,w) x [0,h).
  function tilePositions(w, h, gapX, gapY) {
    w = Number(w); h = Number(h); gapX = Number(gapX); gapY = Number(gapY);
    if (!isFinite(w) || !isFinite(h) || w <= 0 || h <= 0) throw new Error('width/height must be positive');
    if (!isFinite(gapX) || !isFinite(gapY) || gapX <= 0 || gapY <= 0) throw new Error('gapX/gapY must be positive');
    var pts = [];
    for (var y = gapY / 2; y < h; y += gapY) {
      for (var x = gapX / 2; x < w; x += gapX) pts.push({ x: x, y: y });
    }
    if (pts.length === 0) pts.push({ x: w / 2, y: h / 2 });
    return pts;
  }
  function clampOpacity(v) {
    var n = Number(v);
    if (!isFinite(n)) return 0.35;
    return Math.min(1, Math.max(0.05, n));
  }
  return { tilePositions: tilePositions, clampOpacity: clampOpacity };
});
