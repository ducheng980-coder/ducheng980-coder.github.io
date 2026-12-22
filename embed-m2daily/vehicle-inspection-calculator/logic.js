(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.VehicleLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function parseDate(s){var m=String(s||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)throw new Error('date must be YYYY-MM-DD');var d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3]));if(d.getUTCFullYear()!==+m[1]||d.getUTCMonth()!==+m[2]-1||d.getUTCDate()!==+m[3])throw new Error('invalid date');return d;}
function fmt(d){return d.toISOString().slice(0,10);}
function addYears(d,y){var r=new Date(Date.UTC(d.getUTCFullYear()+y,d.getUTCMonth(),d.getUTCDate()));if(r.getUTCMonth()!==d.getUTCMonth())r=new Date(Date.UTC(d.getUTCFullYear()+y,d.getUTCMonth()+1,0));return r;}
function addMonths(d,mo){var y=d.getUTCFullYear()+Math.floor((d.getUTCMonth()+mo)/12);var m=(d.getUTCMonth()+mo)%12;var r=new Date(Date.UTC(y,m,d.getUTCDate()));if(r.getUTCMonth()!==m)r=new Date(Date.UTC(y,m+1,0));return r;}
function schedule(reg,type){var items=[];var y;
 if(type==='nonop-small'||type==='motorcycle'){[2,4].forEach(function(a){items.push({date:addYears(reg,a),action:'申领检验合格标志（免上线）',actionEn:'Claim inspection mark (no on-site test)'});});[6,8,10].forEach(function(a){items.push({date:addYears(reg,a),action:'上线检验',actionEn:'On-site inspection'});});for(y=11;y<=40;y++)items.push({date:addYears(reg,y),action:'上线检验',actionEn:'On-site inspection'});}
 else if(type==='commercial-passenger'){for(y=1;y<=5;y++)items.push({date:addYears(reg,y),action:'上线检验',actionEn:'On-site inspection'});for(var mo=66;mo<=480;mo+=6)items.push({date:addMonths(reg,mo),action:'上线检验（每 6 个月）',actionEn:'On-site inspection (every 6 months)'});}
 else if(type==='nonop-large'||type==='truck'){for(y=1;y<=10;y++)items.push({date:addYears(reg,y),action:'上线检验',actionEn:'On-site inspection'});for(var mo2=126;mo2<=480;mo2+=6)items.push({date:addMonths(reg,mo2),action:'上线检验（每 6 个月）',actionEn:'On-site inspection (every 6 months)'});}
 else throw new Error('unknown vehicle type');
 return items;}
function nextInspection(regDate,type,isNEV,todayStr){var reg=parseDate(regDate);var today=todayStr?parseDate(todayStr):new Date();today=new Date(Date.UTC(today.getUTCFullYear(),today.getUTCMonth(),today.getUTCDate()));
 if(reg>today)throw new Error('registration date is in the future');
 var items=schedule(reg,type||'nonop-small');
 var next=null;for(var i=0;i<items.length;i++){if(items[i].date>=today){next=items[i];break;}}
 if(!next)throw new Error('out of range');
 var days=Math.round((next.date-today)/86400000);
 var age=Math.floor((today-reg)/(365.2425*86400000)*10)/10;
 return{nextDate:fmt(next.date),daysRemaining:days,action:next.action,actionEn:next.actionEn,ageYears:age,isNEV:!!isNEV};}
return{nextInspection:nextInspection,run:nextInspection,schedule:schedule,parseDate:parseDate};

});
