(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}
function r2(n){return Math.round(n*100)/100;}
function r4(n){return Math.round(n*10000)/10000;}
function err(m){return {ok:false,error:m,lines:[{zh:'输入无效，请检查后重试。',en:'Invalid input, please check and retry.'}]};}
function L(lines,zh,en){lines.push({zh:String(zh),en:String(en)});}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var TABLE=[[20,226,238,760],[25,253,266,850],[30,286,302,960],[35,327,345,1100],[40,371,392,1250],
[45,421,446,1420],[50,481,513,1620],[55,560,595,1890],[58,615,653,2080],[60,654,697,2210],[62,698,746,2360],[65,772,832,2610]];
function interp(x,idx){if(x<=TABLE[0][0])return TABLE[0][idx];
 for(var i=1;i<TABLE.length;i++){if(x<=TABLE[i][0]){var a=TABLE[i-1],b=TABLE[i];
  return a[idx]+(b[idx]-a[idx])*(x-a[0])/(b[0]-a[0]);}}
 return TABLE[TABLE.length-1][idx];}
function compute(input){input=input||{};var hrc=num(input.hrc);
 if(!(hrc>=20&&hrc<=65))return err('out_of_range');
 var hb=interp(hrc,1),hv=interp(hrc,2),uts=interp(hrc,3),lines=[];
 L(lines,'HRC '+hrc+' ≈ HB '+Math.round(hb)+' ≈ HV '+Math.round(hv),
   'HRC '+hrc+' ≈ HB '+Math.round(hb)+' ≈ HV '+Math.round(hv));
 L(lines,'近似抗拉强度约 '+Math.round(uts)+' MPa（钢材参考）','Approximate tensile strength about '+Math.round(uts)+' MPa (steel reference)');
 return {ok:true,hb:Math.round(hb),hv:Math.round(hv),uts:Math.round(uts),lines:lines};}

var api={compute:compute,esc:esc};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
