function num(v){let n=Number(v);return isFinite(n)&&n>0?n:0}
function compute(input){input=input||{};let bed=num(input.bed),nursing=num(input.nursing),food=num(input.food),other=num(input.other),months=Math.max(0,Math.round(num(input.months)||12)),oneTime=num(input.oneTime),deposit=num(input.deposit);
 let monthly=bed+nursing+food+other;
 if(monthly===0)return{ok:false,error:'empty',monthly:0,annual:0,total:0,message:'请输入费用 / Enter costs'};
 let annual=monthly*12,total=monthly*months+oneTime;
 return{ok:true,monthly,annual,months,periodCost:monthly*months,oneTime,deposit,total,totalWithDeposit:total+deposit,breakdown:{bed,nursing,food,other},shares:{bed:+(bed/monthly*100).toFixed(1),nursing:+(nursing/monthly*100).toFixed(1),food:+(food/monthly*100).toFixed(1),other:+(other/monthly*100).toFixed(1)}}}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
