(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

var DATA=[
{symbol:'—',zh:'直线度',en:'Straightness',cat:'form',zoneZh:'两平行直线之间',zoneEn:'Between two parallel lines',datum:false},
{symbol:'⏥',zh:'平面度',en:'Flatness',cat:'form',zoneZh:'两平行平面之间',zoneEn:'Between two parallel planes',datum:false},
{symbol:'○',zh:'圆度',en:'Circularity',cat:'form',zoneZh:'两同心圆之间',zoneEn:'Between two concentric circles',datum:false},
{symbol:'⌭',zh:'圆柱度',en:'Cylindricity',cat:'form',zoneZh:'两同轴圆柱面之间',zoneEn:'Between two coaxial cylinders',datum:false},
{symbol:'⌒',zh:'线轮廓度',en:'Profile of a line',cat:'profile',zoneZh:'包络理想轮廓的两等距曲线之间',zoneEn:'Between two equidistant curves',datum:true},
{symbol:'⌓',zh:'面轮廓度',en:'Profile of a surface',cat:'profile',zoneZh:'包络理想轮廓面的两等距曲面之间',zoneEn:'Between two equidistant surfaces',datum:true},
{symbol:'∥',zh:'平行度',en:'Parallelism',cat:'orientation',zoneZh:'平行于基准的两平行平面/直线之间',zoneEn:'Parallel to datum',datum:true},
{symbol:'⊥',zh:'垂直度',en:'Perpendicularity',cat:'orientation',zoneZh:'垂直于基准的两平行平面/直线之间',zoneEn:'Perpendicular to datum',datum:true},
{symbol:'∠',zh:'倾斜度',en:'Angularity',cat:'orientation',zoneZh:'与基准成理论角度的两平行平面/直线之间',zoneEn:'At theoretical angle to datum',datum:true},
{symbol:'◎',zh:'同轴度',en:'Coaxiality / Concentricity',cat:'location',zoneZh:'直径为公差值、轴线与基准同轴的圆柱面内',zoneEn:'Cylinder coaxial with datum',datum:true},
{symbol:'⌯',zh:'对称度',en:'Symmetry',cat:'location',zoneZh:'对称于基准中心平面的两平行平面之间',zoneEn:'Symmetric about datum plane',datum:true},
{symbol:'⌖',zh:'位置度',en:'Position',cat:'location',zoneZh:'直径为公差值的圆/圆柱面内',zoneEn:'Within circle/cylinder of tolerance diameter',datum:true},
{symbol:'↗',zh:'圆跳动',en:'Circular runout',cat:'runout',zoneZh:'任一测量截面内两同心圆之间',zoneEn:'Between concentric circles per section',datum:true},
{symbol:'↗↗',zh:'全跳动',en:'Total runout',cat:'runout',zoneZh:'两同轴圆柱面/平行平面之间',zoneEn:'Between coaxial cylinders/parallel planes',datum:true}];
function compute(input){input=input||{};var q=String(input.query||'').trim().toLowerCase(),cat=String(input.category||'').trim();
 var rows=DATA.filter(function(r){return (!cat||r.cat===cat)&&(!q||r.zh.indexOf(q)>=0||r.en.toLowerCase().indexOf(q)>=0||r.symbol===q||r.cat.indexOf(q)>=0);});
 return {ok:true,count:rows.length,total:DATA.length,rows:rows};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
