(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PaceLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

var MI_KM=1.609344;
function parseTime(s){s=String(s||'').trim();var p=s.split(':').map(Number);if(p.length<2||p.length>3||p.some(function(x){return !isFinite(x)||x<0;}))throw new Error('time format invalid');
 if(p.length===2)return p[0]*60+p[1];return p[0]*3600+p[1]*60+p[2];}
function toKm(dist,unit){dist=Number(dist);if(!isFinite(dist)||dist<=0)throw new Error('distance must be positive');return unit==='mi'?dist*MI_KM:dist;}
function paceFrom(dist,timeSec,unit){timeSec=Number(timeSec);if(!isFinite(timeSec)||timeSec<=0)throw new Error('time must be positive');return timeSec/toKm(dist,unit);}
function timeFromPace(paceSecPerKm,dist,unit){paceSecPerKm=Number(paceSecPerKm);if(!isFinite(paceSecPerKm)||paceSecPerKm<=0)throw new Error('pace must be positive');return paceSecPerKm*toKm(dist,unit);}
function predictions(paceSecPerKm){return[{label:'5K',km:5},{label:'10K',km:10},{label:'半马 Half',km:21.0975},{label:'全马 Full',km:42.195}].map(function(d){return{label:d.label,km:d.km,seconds:timeFromPace(paceSecPerKm,d.km,'km')};});}
function pad(n){return String(n).padStart(2,'0');}
function formatTime(sec){sec=Math.round(sec);var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;return h>0?h+':'+pad(m)+':'+pad(s):m+':'+pad(s);}
function formatPace(sec){sec=Math.round(sec);return Math.floor(sec/60)+':'+pad(sec%60);}
return{parseTime:parseTime,paceFrom:paceFrom,timeFromPace:timeFromPace,predictions:predictions,formatTime:formatTime,formatPace:formatPace,run:paceFrom,MI_KM:MI_KM};

});
