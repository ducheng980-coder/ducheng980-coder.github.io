const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let P=N(i.principal),years=N(i.years);if(P<=0||years<=0)return E('请输入本金与期限','Enter principal and term');
 let n=Math.round(years*12),r=N(i.rate)/100/12;let rows=[],balance=P,totalInterest=0;
 let monthly=r>0?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n;
 for(let m=1;m<=n;m++){let interest=balance*r;let principalPart,pay;
  if(i.type==='principal'){principalPart=P/n;pay=principalPart+interest}else{pay=monthly;principalPart=pay-interest}
  balance-=principalPart;totalInterest+=interest;
  rows.push({month:m,pay,principal:principalPart,interest,balance:Math.max(0,balance)})}
 let headZh='期数\t月供\t本金\t利息\t剩余本金',headEn='Month\tPayment\tPrincipal\tInterest\tBalance';
 let line=rw=>[rw.month,F(rw.pay),F(rw.principal),F(rw.interest),F(rw.balance)].join('\t');
 let zh=['总期数：'+n,'首月月供：'+F(rows[0].pay),'总利息：'+F(totalInterest),'还款总额：'+F(P+totalInterest),headZh,...rows.map(line)];
 let en=['Payments: '+n,'First payment: '+F(rows[0].pay),'Total interest: '+F(totalInterest),'Total repaid: '+F(P+totalInterest),headEn,...rows.map(line)];
 return R(zh,en,{rows,totalInterest,monthly:rows[0].pay})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
