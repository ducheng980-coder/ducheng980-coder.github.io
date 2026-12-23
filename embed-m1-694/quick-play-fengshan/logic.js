(function(global){
'use strict';

var LEVELS=[{rpm:0},{rpm:300},{rpm:600},{rpm:1000}];
function speed(level){level=Math.max(0,Math.min(3,level|0));return LEVELS[level].rpm;}
function angleAfter(level,seconds){return (speed(level)/60*360*seconds)%360;}
function run(input,lang){var m=String(input||'').match(/\d+/);var lv=m?Math.min(3,+m[0]):1;
 var rpm=speed(lv);
 return lang==='en'?('Fan level '+lv+': '+rpm+' rpm, '+(rpm/60).toFixed(1)+' revolutions per second. Use the buttons below; it makes no real wind.')
  :('风扇档位 '+lv+'：'+rpm+' 转/分钟，每秒 '+(rpm/60).toFixed(1)+' 圈。用下方按钮调档，除了没有风啥都好。');}
var EXTRA={speed:speed,angleAfter:angleAfter};

var L={run:run};
if(typeof EXTRA!=='undefined'){for(var k in EXTRA)L[k]=EXTRA[k];}
global.L=L;if(typeof module!=='undefined'&&module.exports)module.exports=L;
})(typeof window!=='undefined'?window:globalThis);
