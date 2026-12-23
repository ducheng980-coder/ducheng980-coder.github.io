const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let GAMES=[["原神 Genshin Impact", [8, 16, 6]], ["黑神话悟空 Black Myth Wukong", [16, 32, 8]], ["艾尔登法环 Elden Ring", [12, 16, 3]], ["赛博朋克2077 Cyberpunk 2077", [12, 16, 6]], ["英雄联盟 League of Legends", [4, 8, 1]], ["CS2", [8, 16, 2]], ["Valorant", [4, 8, 1]], ["永劫无间 Naraka", [16, 16, 6]], ["绝地求生 PUBG", [8, 16, 3]], ["我的世界 Minecraft", [4, 8, 2]], ["GTA5", [8, 16, 2]], ["巫师3 Witcher 3", [8, 16, 4]], ["守望先锋2 Overwatch 2", [8, 16, 2]], ["Apex 英雄 Apex Legends", [8, 16, 3]], ["三角洲行动 Delta Force", [16, 32, 6]]];
 let ram=N(i.ram),vram=N(i.vram);if(ram<=0||vram<=0)return E('请输入内存与显存','Enter RAM and VRAM');
 let rows=GAMES.map(g=>{let[mn,rec,vr]=g[1];let lvl=ram>=rec&&vram>=vr?'推荐':ram>=mn?'最低可玩':'不足';
  let lvlEn=ram>=rec&&vram>=vr?'Recommended':ram>=mn?'Minimum':'Below minimum';
  return{zh:g[0]+'：'+lvl+'（最低内存'+mn+'G/推荐'+rec+'G/显存约'+vr+'G）',en:g[0]+': '+lvlEn+' (min RAM '+mn+'G / rec '+rec+'G / VRAM ~'+vr+'G)'}});
 return R([...rows.map(r=>r.zh),'说明：参考值，以游戏官方配置为准'],[...rows.map(r=>r.en),'Note: reference values; check official requirements.'],{count:rows.length})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
