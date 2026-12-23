(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;}function r2(n){return Math.round(n*100)/100;}function err(m){return{ok:false,error:m};}

function compute(i){i=i||{};var pl=num(i.palletL),pw=num(i.palletW),bl=num(i.boxL),bw=num(i.boxW),bh=num(i.boxH),mh=num(i.maxH),kg=num(i.boxKg),mk=num(i.maxKg);
 if(!(pl>0&&pw>0&&bl>0&&bw>0&&bh>0&&mh>0&&kg>0&&mk>0))return err('invalid');
 var a=Math.floor(pl/bl)*Math.floor(pw/bw),b=Math.floor(pl/bw)*Math.floor(pw/bl),per=Math.max(a,b);
 if(per<1)return err('box_too_big');
 var layersH=Math.floor(mh/bh),layersW=Math.floor(mk/(per*kg)),layers=Math.min(layersH,layersW),total=per*layers;
 return{ok:true,perLayer:per,layers:layers,total:total,totalKg:r2(total*kg),orientation:a>=b?'A':'B',display:[
 ['每层箱数','Cartons per layer',per+' 箱（朝向'+(a>=b?'A':'B')+'）',per+' cartons (orientation '+(a>=b?'A':'B')+')'],
 ['可堆层数','Layers',layers+' 层（限高'+layersH+'层/限重'+layersW+'层）',layers+' layers (height allows '+layersH+', weight allows '+layersW+')'],
 ['总箱数','Total cartons',total+' 箱',total+' cartons'],
 ['总重','Total weight',r2(total*kg)+' kg',r2(total*kg)+' kg']]};}

var api={compute:compute};if(typeof module!=='undefined'&&module.exports)module.exports=api;g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
