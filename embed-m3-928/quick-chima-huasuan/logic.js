const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let cm=N(i.cm);if(cm<15||cm>35)return E('请输入脚长 cm（15-35）','Enter foot length cm (15-35)');
 let cn=Math.round(cm*2);let eu=Math.round((cm+1.5)*1.5);
 let us=i.sex==='women'?Math.round((cm-22.5)*2)/2+5:Math.round((cm-24)*2)/2+6;
 return R(['脚长 '+cm+' cm','中国码约：'+cn,'欧码约：'+eu,'美码约：'+us,'服装参考：S≈165 M≈170 L≈175 XL≈180（身高cm）','说明：各品牌有差异，以品牌尺码表为准'],
 ['Foot '+cm+' cm','CN size about: '+cn,'EU size about: '+eu,'US size about: '+us,'Clothing ref: S~165 M~170 L~175 XL~180 (height cm)','Note: brands vary; follow brand size chart.'],{cn,eu,us})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
