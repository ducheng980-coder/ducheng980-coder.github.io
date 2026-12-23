function run(input,lang){const en=lang==='en';const p=String(input||'').trim().split(/\s+/);let count=parseInt(p[p.length-1]);if(!isFinite(count))count=2;count=Math.min(10,Math.max(1,count));
 const path=p.length>1?p.slice(0,-1).join(' '):'C:\\Program Files\\Tencent\\WeChat\\WeChat.exe';
 const lines=['@echo off'];for(let i=0;i<count;i++)lines.push('start "" "'+path+'"');lines.push('exit');
 if(en)return 'Save as wechat-multi.bat and double-click to open '+count+' WeChat windows:\n'+lines.join('\n')+'\nNote: newer WeChat versions may block multiple instances; check the install path first.';
 return '另存为 wechat-multi.bat 双击运行，可打开 '+count+' 个微信窗口：\n'+lines.join('\n')+'\n注意：新版微信可能限制多开，请先确认安装路径正确。';}
const L={run};if(typeof module!=='undefined')module.exports=L;
