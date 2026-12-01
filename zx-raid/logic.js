// 诛仙3 副本职业搭配伤害计算器 v2 — 纯计算模块（浏览器 / Node 双用，无依赖）
// 二期修正：12 人团本双小队作用范围、防御固定值减算、暴伤差值模型。计算规格见 README.md。
// 数据来自 data.js（源文件 data/zx3-data-v2.json），本模块不含任何技能数值。
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (root) { root.ZX3Logic = api; }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";

  var DEFAULT_GLOBALS = {
    battleSeconds: 300,
    baseCritRate: 30,        // % 人物面板暴击率
    baseCritDmg: 2000,       // % 自身爆伤（社区帖量级默认值，待实测）
    targetCritReduction: 400,// % 目标减爆伤（社区帖量级默认值，待实测）
    targetDefense: 200000,   // 目标防御（社区口径怪物防御约 15–25 万，可输入）
    attackBasis: 150000,     // 破防折算基准＝施法者攻击（官方口径按施法者攻击力折算）
    extraGreen: 0,           // 额外绿点（实测填写，如烈山三云龙逐击绿点）
    extraVuln: 0,            // 额外对怪增伤 %
    greenDouble: true        // 焚香绿点翻倍开关
  };
  var DEFAULT_FACTION = "仙";
  var DEFAULT_BASE_DAMAGE = 600000; // 单次基础伤害（社区算例量级，待实测）
  var DEFAULT_HITS_PER_SEC = 1;

  function num(v, fallback) {
    var n = (v === null || v === undefined || v === "") ? NaN : Number(v);
    return isFinite(n) ? n : fallback;
  }

  function normalizeGlobals(g) {
    g = g || {};
    var out = {};
    for (var k in DEFAULT_GLOBALS) {
      if (k === "greenDouble") {
        out.greenDouble = (g.greenDouble === undefined) ? DEFAULT_GLOBALS.greenDouble : !!g.greenDouble;
      } else {
        out[k] = num(g[k], DEFAULT_GLOBALS[k]);
      }
    }
    return out;
  }

  function normalizeSlot(s, factions) {
    s = s || {};
    var cls = (s.cls === undefined || s.cls === null || s.cls === "") ? null : String(s.cls);
    var faction = s.faction;
    if (!faction || (factions && factions.indexOf(faction) < 0)) faction = DEFAULT_FACTION;
    var baseDamage = num(s.baseDamage, DEFAULT_BASE_DAMAGE);
    if (baseDamage < 0) baseDamage = 0;
    var hitsPerSec = num(s.hitsPerSec, DEFAULT_HITS_PER_SEC);
    if (hitsPerSec < 0) hitsPerSec = 0;
    return { cls: cls, faction: faction, baseDamage: baseDamage, hitsPerSec: hitsPerSec };
  }

  // 解析一条 buff 记录在给定阵营下的取值（与 v1 相同）：
  // byFaction 存在且含该阵营键 → 取 byFaction[faction]；
  // byFaction 缺该阵营键时，若记录另有 value 则取 value，否则跳过（返回 null）；
  // 无 byFaction → 取 value（无 value 返回 null）。
  function resolveRecordValue(rec, faction) {
    if (rec.byFaction) {
      if (Object.prototype.hasOwnProperty.call(rec.byFaction, faction)) return rec.byFaction[faction];
      return (rec.value === undefined) ? null : rec.value;
    }
    return (rec.value === undefined) ? null : rec.value;
  }

  // 记录的生效上下文：怪物侧类别（green/purple/armorbreak）恒为全团；
  // vuln 按 scope 分流（target→全团，其余→提供者小队）；
  // 队友侧类别（skilldmg/critdmg/critrate）恒为提供者小队（汇总时仅计 scope∈{squad,unknown}）。
  function contextOf(rec) {
    if (rec.category === "green" || rec.category === "purple" || rec.category === "armorbreak") return "team";
    if (rec.category === "vuln") return rec.scope === "target" ? "team" : "squad";
    return "squad";
  }

  function computeTeam(data, state) {
    state = state || {};
    var globals = normalizeGlobals(state.globals);
    var factions = data.factions || ["仙", "魔", "佛"];
    var rawSlots = state.slots || [];
    var slots = rawSlots.map(function (s) { return normalizeSlot(s, factions); });
    var mode = state.mode || slots.length || 6;
    var squadCount = (mode === 12) ? 2 : 1;
    function squadOf(i) { return (mode === 12 && i >= 6) ? 1 : 0; }

    var caps = (data.meta && data.meta.caps) || {};
    var greenCap = (caps.green === null || caps.green === undefined) ? 900 : caps.green;
    var vulnCap = (caps.vuln === null || caps.vuln === undefined) ? 120 : caps.vuln;
    var doubleClass = (data.meta && data.meta.greenDoubleRule && data.meta.greenDoubleRule.class) || "焚香";

    // ---- 增益解析 ----
    // 同一 buff id 在同一上下文只计一次：全团上下文全队取最大值；小队上下文在该小队内取最大值。
    var byKey = {};   // key -> {rec, raw, squad(null=全团)}
    var order = [];
    var formulaById = {};
    var formulaOrder = [];
    slots.forEach(function (slot, idx) {
      if (!slot.cls) return;
      data.buffs.forEach(function (rec) {
        if (rec.class !== slot.cls) return;
        if (rec.formulaOnly) {
          if (!formulaById[rec.id]) {
            formulaById[rec.id] = {
              buffId: rec.id, class: rec.class, skill: rec.skill, category: rec.category,
              scope: rec.scope || "unknown", tier: rec.tier || "unknown",
              status: rec.status || "pending", note: rec.note || ""
            };
            formulaOrder.push(rec.id);
          }
          return;
        }
        var v = resolveRecordValue(rec, slot.faction);
        if (v === null || v === undefined) return;
        var ctx = contextOf(rec);
        var sq = (ctx === "squad") ? squadOf(idx) : null;
        var key = rec.id + "|" + (sq === null ? "team" : "squad" + sq);
        if (!byKey[key]) { byKey[key] = { rec: rec, raw: v, squad: sq }; order.push(key); }
        else if (v > byKey[key].raw) { byKey[key].raw = v; }
      });
    });

    var details = order.map(function (key) {
      var e = byKey[key];
      var coverage = (e.rec.coverage === null || e.rec.coverage === undefined) ? 1 : e.rec.coverage;
      return {
        buffId: e.rec.id,
        class: e.rec.class,
        skill: e.rec.skill,
        category: e.rec.category,
        scope: e.rec.scope || "unknown",
        tier: e.rec.tier || "unknown",
        status: e.rec.status || "pending",
        squad: e.squad, // null = 全团共享；0/1 = 对应小队
        rawValue: e.raw,
        coverage: coverage,
        effValue: e.raw * coverage,
        altValues: e.rec.altValues || null,
        note: e.rec.note || ""
      };
    });
    var formulaOnly = formulaOrder.map(function (id) { return formulaById[id]; });

    function sumWhere(fn) {
      var s = 0;
      details.forEach(function (d) { if (fn(d)) s += d.effValue; });
      return s;
    }

    // ---- 怪物侧（全团共享） ----
    var greenSum = sumWhere(function (d) { return d.category === "green"; });
    var greenRaw = greenSum + globals.extraGreen;
    var hasDoubleClass = slots.some(function (s) { return s.cls === doubleClass; });
    var greenDoubleApplied = !!(globals.greenDouble && hasDoubleClass);
    var greenDoubled = greenDoubleApplied ? greenRaw * 2 : greenRaw;
    var greenEff = Math.min(greenCap, greenDoubled);

    var purpleEff = sumWhere(function (d) { return d.category === "purple"; }); // 无已知上限

    var armorbreakPct = sumWhere(function (d) { return d.category === "armorbreak"; });
    var armorbreakValue = globals.attackBasis * armorbreakPct / 100;
    var effDefense = Math.max(0, globals.targetDefense - armorbreakValue);

    var vulnGlobalRaw = sumWhere(function (d) {
      return d.category === "vuln" && d.squad === null;
    }) + globals.extraVuln;

    // ---- 队友侧（按小队汇总，仅计 scope∈{squad, unknown}） ----
    function squadSum(s, cat) {
      return sumWhere(function (d) {
        return d.category === cat && d.squad === s && (d.scope === "squad" || d.scope === "unknown");
      });
    }
    var squads = [];
    for (var si = 0; si < squadCount; si++) {
      var skilldmg = squadSum(si, "skilldmg");
      squads.push({
        index: si,
        skilldmg: skilldmg,
        critdmg: squadSum(si, "critdmg"),
        critrate: squadSum(si, "critrate"),
        vulnSquad: sumWhere(function (d) {
          return d.category === "vuln" && d.squad === si;
        }),
        skillFactor: 1 + skilldmg / 100
      });
    }

    // ---- 逐位计算 ----
    // 结算顺序：防御固定值减算 → 暴击期望系数 → 对怪增伤乘区 → 技能增伤乘区 → ×攻击频率。
    function slotCalc(slot, sq, useBuffs) {
      var g = useBuffs ? greenEff : 0;
      var pu = useBuffs ? purpleEff : 0;
      var effDef = useBuffs ? effDefense : globals.targetDefense;
      var vulnGlobal = useBuffs ? vulnGlobalRaw : 0;
      var squad = useBuffs ? squads[sq] : { skilldmg: 0, critdmg: 0, critrate: 0, vulnSquad: 0, skillFactor: 1 };
      var vulnEff = Math.min(vulnCap, vulnGlobal + squad.vulnSquad);
      var critRate = Math.min(100, globals.baseCritRate + pu + squad.critrate);
      var critDiff = Math.max(0, globals.baseCritDmg + g + squad.critdmg - globals.targetCritReduction);
      var critFactor = (1 - critRate / 100) + (critRate / 100) * (critDiff / 100);
      var perHit = Math.max(0, slot.baseDamage - effDef);
      var vulnFactor = 1 + vulnEff / 100;
      var dps = perHit * slot.hitsPerSec * critFactor * vulnFactor * squad.skillFactor;
      return {
        vulnEff: vulnEff, vulnFactor: vulnFactor, critRate: critRate, critDiff: critDiff,
        critFactor: critFactor, skillFactor: squad.skillFactor, perHit: perHit, dps: dps
      };
    }

    var slotResults = slots.map(function (s, i) {
      var sq = squadOf(i);
      if (!s.cls) {
        return {
          index: i, class: null, faction: s.faction, squad: sq,
          baseDamage: s.baseDamage, hitsPerSec: s.hitsPerSec,
          perHit: 0, critRate: 0, critDiff: 0, critFactor: 0,
          vulnEff: 0, vulnFactor: 1, skillFactor: 1, dps: 0, share: 0
        };
      }
      var c = slotCalc(s, sq, true);
      return {
        index: i, class: s.cls, faction: s.faction, squad: sq,
        baseDamage: s.baseDamage, hitsPerSec: s.hitsPerSec,
        perHit: c.perHit, critRate: c.critRate, critDiff: c.critDiff, critFactor: c.critFactor,
        vulnEff: c.vulnEff, vulnFactor: c.vulnFactor, skillFactor: c.skillFactor,
        dps: c.dps, share: 0
      };
    });
    var teamDps = 0;
    slotResults.forEach(function (r) { teamDps += r.dps; });
    slotResults.forEach(function (r) { r.share = teamDps > 0 ? r.dps / teamDps : 0; });
    var totalDamage = teamDps * globals.battleSeconds;

    // 无增益基准：同状态但全部增益为 0（防御不被破防削减、无翻倍）时的 teamDps
    var baseTeamDps = 0;
    slots.forEach(function (s, i) {
      if (!s.cls) return;
      baseTeamDps += slotCalc(s, squadOf(i), false).dps;
    });
    var uplift = baseTeamDps !== 0 ? teamDps / baseTeamDps - 1 : null;

    // 辅助清单：已选职业在 supportNotes 中的条目（原文）
    var seenClass = {};
    slots.forEach(function (s) { if (s.cls) seenClass[s.cls] = true; });
    var supportNotes = [];
    (data.supportNotes || []).forEach(function (n) {
      if (seenClass[n.class]) supportNotes.push({ class: n.class, text: n.text });
    });

    return {
      mode: mode,
      squadCount: squadCount,
      globals: globals,
      details: details,
      formulaOnly: formulaOnly,
      squads: squads,
      greenRaw: greenRaw,
      greenDoubled: greenDoubled,
      greenDoubleApplied: greenDoubleApplied,
      hasDoubleClass: hasDoubleClass,
      greenEff: greenEff,
      greenCap: greenCap,
      purpleEff: purpleEff,
      armorbreakPct: armorbreakPct,
      armorbreakValue: armorbreakValue,
      effDefense: effDefense,
      vulnGlobalRaw: vulnGlobalRaw,
      vulnCap: vulnCap,
      slots: slotResults,
      teamDps: teamDps,
      totalDamage: totalDamage,
      baseTeamDps: baseTeamDps,
      uplift: uplift,
      supportNotes: supportNotes
    };
  }

  var COMPARE_KEYS = [
    "teamDps", "totalDamage", "baseTeamDps",
    "greenEff", "purpleEff", "armorbreakPct", "armorbreakValue", "effDefense",
    "vulnGlobalRaw"
  ];

  // 比较两个 computeTeam 结果（B − A）：pct 为相对 A 的变化百分比；
  // A 为 0 且 B 非 0 时 pct = null（无穷大，不编造）；A、B 均为 0 时 pct = 0。
  function compareResults(a, b) {
    var out = {};
    COMPARE_KEYS.forEach(function (k) {
      var av = a[k], bv = b[k];
      var diff = bv - av;
      var pct;
      if (av !== 0) pct = diff / Math.abs(av) * 100;
      else pct = (bv === 0) ? 0 : null;
      out[k] = { a: av, b: bv, diff: diff, pct: pct };
    });
    return out;
  }

  return {
    DEFAULT_GLOBALS: DEFAULT_GLOBALS,
    computeTeam: computeTeam,
    compareResults: compareResults,
    resolveRecordValue: resolveRecordValue
  };
});
