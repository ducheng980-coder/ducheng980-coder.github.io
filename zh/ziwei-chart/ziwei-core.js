// 紫微斗数排盘核心（自研实现，传统排盘规则；无第三方代码）
// 纯本地计算，不联网、不上传。娱乐参考。
(function (root) {
  "use strict";
  var STEMS = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
  var BRANCHES = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
  var PALACES = ["命宫","兄弟","夫妻","子女","财帛","疾厄","迁移","交友","官禄","田宅","福德","父母"];
  // 纳音五行（六十甲子，每两柱一纳音）：金木水火土
  var NAYIN = ["金","火","木","土","金","火","水","土","金","木",
               "水","土","火","木","水","金","火","木","土","金",
               "火","水","土","金","木","水","土","火","木","水"];
  var BUREAU = {"水":2,"木":3,"金":4,"土":5,"火":6};
  // 生年四化：禄权科忌。两派仅戊/庚/壬化科不同。
  var SIHUA_COMMON = {
    "甲":["廉贞","破军","武曲","太阳"], "乙":["天机","天梁","紫微","太阴"],
    "丙":["天同","天机","文昌","廉贞"], "丁":["太阴","天同","天机","巨门"],
    "己":["武曲","贪狼","天梁","文曲"], "辛":["巨门","太阳","文曲","文昌"],
    "癸":["破军","巨门","太阴","贪狼"]
  };
  var SIHUA = {
    heluo: Object.assign({}, SIHUA_COMMON, {
      "戊":["贪狼","太阴","右弼","天机"], "庚":["太阳","武曲","太阴","天同"],
      "壬":["天梁","紫微","左辅","武曲"]}),
    zhongzhou: Object.assign({}, SIHUA_COMMON, {
      "戊":["贪狼","太阴","太阳","天机"], "庚":["太阳","武曲","天府","天同"],
      "壬":["天梁","紫微","天府","武曲"]})
  };
  var mod = function (n, m) { return ((n % m) + m) % m; };

  // 公历 -> 农历（浏览器/Node 内置 Intl 中国历）；返回 {year, month, day, leap}
  function solarToLunar(y, mo, d) {
    var fmt = new Intl.DateTimeFormat("zh-CN-u-ca-chinese",
      {year: "numeric", month: "long", day: "numeric", timeZone: "UTC"});
    var s = fmt.format(new Date(Date.UTC(y, mo - 1, d, 12)));
    // 例: 2000庚辰年正月1 / 2023癸卯年闰二月1
    var m = s.match(/^(\d+).*?年(闰)?(.+?)月(\d+)$/);
    if (!m) throw new Error("lunar conversion failed: " + s);
    var names = {"正":1,"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9,"十":10,"冬":11,"十一":11,"腊":12,"十二":12};
    var month = names[m[3]];
    if (!month) throw new Error("lunar month parse failed: " + s);
    return {year: parseInt(m[1], 10), month: month, day: parseInt(m[4], 10), leap: !!m[2]};
  }

  function hourBranch(hour) { return Math.floor((hour + 1) / 2) % 12; }

  // 输入: {calendar:'solar'|'lunar', year, month, day, leap, hour, minute, gender:'male'|'female', ziRule:'23'|'00'}
  function chart(input) {
    if (!input || !input.year || !input.month || !input.day ||
        input.hour === undefined || input.hour === null || !input.gender)
      throw new Error("missing input");
    var y = +input.year, mo = +input.month, d = +input.day, h = +input.hour;
    if (!(y >= 1900 && y <= 2099)) throw new Error("year out of range 1900-2099");
    if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && h >= 0 && h <= 23))
      throw new Error("date/time out of range");
    var ziRule = input.ziRule || "23";
    var lunar, solarNote = null;
    if (input.calendar === "lunar") {
      lunar = {year: y, month: mo, day: d, leap: !!input.leap};
      if (d > 30) throw new Error("lunar day out of range");
    } else {
      var dt = new Date(Date.UTC(y, mo - 1, d));
      if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d)
        throw new Error("invalid solar date");
      if (h === 23 && ziRule === "23") { // 晚子时换日
        dt = new Date(Date.UTC(y, mo - 1, d + 1));
        solarNote = "late-zi-next-day";
      }
      lunar = solarToLunar(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
    }
    // 闰月安命口径：初一至十五按本月，十六起按下月
    var effMonth = lunar.month + (lunar.leap && lunar.day >= 16 ? 1 : 0);
    if (effMonth > 12) effMonth = 1;
    var hb = hourBranch(h);
    var yearStem = mod(lunar.year - 4, 10), yearBranch = mod(lunar.year - 4, 12);
    var ming = mod(2 + (effMonth - 1) - hb, 12);       // 命宫地支
    var shen = mod(2 + (effMonth - 1) + hb, 12);       // 身宫地支
    // 宫干（五虎遁）：寅宫天干
    var yinStem = mod(yearStem % 5 * 2 + 2, 10);
    var palaceStem = function (branch) { return mod(yinStem + mod(branch - 2, 12), 10); };
    // 五行局（命宫干支纳音）
    var mingStem = palaceStem(ming);
    var gzIndex = -1;
    for (var i = 0; i < 60; i++) if (i % 10 === mingStem && i % 12 === ming) gzIndex = i;
    var element = NAYIN[Math.floor(gzIndex / 2)];
    var bureau = BUREAU[element];
    // 紫微星定位
    var q = Math.ceil(lunar.day / bureau), diff = q * bureau - lunar.day;
    var ziwei = mod(2 + (q - 1) + (diff % 2 === 0 ? diff : -diff), 12);
    var tianfu = mod(4 - ziwei, 12);
    var stars = {}; // branch -> [names]
    var put = function (branch, name) {
      branch = mod(branch, 12);
      (stars[branch] = stars[branch] || []).push(name);
    };
    // 紫微系逆排 / 天府系顺排
    put(ziwei, "紫微"); put(ziwei - 1, "天机"); put(ziwei - 3, "太阳");
    put(ziwei - 4, "武曲"); put(ziwei - 5, "天同"); put(ziwei - 8, "廉贞");
    put(tianfu, "天府"); put(tianfu + 1, "太阴"); put(tianfu + 2, "贪狼");
    put(tianfu + 3, "巨门"); put(tianfu + 4, "天相"); put(tianfu + 5, "天梁");
    put(tianfu + 6, "七杀"); put(tianfu + 10, "破军");
    // 辅星：左辅辰起正月顺、右弼戌起正月逆、文昌戌起子时逆、文曲辰起子时顺
    put(4 + (effMonth - 1), "左辅"); put(10 - (effMonth - 1), "右弼");
    put(10 - hb, "文昌"); put(4 + hb, "文曲");
    // 禄存（年干）及羊陀、魁钺
    var lucun = [2,3,5,6,5,6,8,9,11,0][yearStem];
    put(lucun, "禄存"); put(lucun + 1, "擎羊"); put(lucun - 1, "陀罗");
    var kuiyue = [[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[3,5],[3,5]][yearStem];
    put(kuiyue[0], "天魁"); put(kuiyue[1], "天钺");
    // 十二宫（命宫起逆排）
    var palaces = [];
    for (var p = 0; p < 12; p++) {
      var branch = mod(ming - p, 12);
      palaces.push({
        name: PALACES[p], branch: BRANCHES[branch], branchIndex: branch,
        stem: STEMS[palaceStem(branch)], stars: stars[branch] || [],
        isShen: branch === shen
      });
    }
    var starPalace = {};
    palaces.forEach(function (pl) {
      pl.stars.forEach(function (s) { starPalace[s] = pl.name; });
    });
    var sihua = {};
    ["heluo", "zhongzhou"].forEach(function (school) {
      sihua[school] = SIHUA[school][STEMS[yearStem]].map(function (star, idx) {
        return {star: star, type: ["化禄","化权","化科","化忌"][idx],
                palace: starPalace[star] || null};
      });
    });
    // 大限：起限=局数，阳男阴女顺行、阴男阳女逆行，每宫十年
    var yangYear = yearStem % 2 === 0;
    var forward = (yangYear && input.gender === "male") ||
                  (!yangYear && input.gender === "female");
    var daxian = palaces.map(function (pl, idx) {
      var step = forward ? mod(ming - pl.branchIndex, 12)
                         : mod(pl.branchIndex - ming, 12);
      var start = bureau + step * 10;
      return {palace: pl.name, from: start, to: start + 9};
    });
    return {
      lunar: lunar, effectiveMonth: effMonth, hourBranch: BRANCHES[hb],
      yearGanzhi: STEMS[yearStem] + BRANCHES[yearBranch],
      mingBranch: BRANCHES[ming], shenBranch: BRANCHES[shen],
      bureauName: element + ["","","二","三","四","五","六"][bureau] + "局",
      bureau: bureau, palaces: palaces, sihua: sihua, daxian: daxian,
      daxianForward: forward, note: solarNote
    };
  }
  var api = {chart: chart, solarToLunar: solarToLunar, STEMS: STEMS, BRANCHES: BRANCHES};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Ziwei = api;
})(typeof window !== "undefined" ? window : globalThis);
