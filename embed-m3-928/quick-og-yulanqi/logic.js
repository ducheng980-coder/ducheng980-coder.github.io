const N=(v,d=0)=>{let x=parseFloat(v);return isNaN(x)?d:x};
const F=(x,d=2)=>Number(x).toFixed(d);
const R=(zh,en,x={})=>Object.assign({ok:true,zh:zh,en:en},x);
const E=(zh,en)=>({ok:false,zh:[zh],en:[en]});
function compute(i){i=i||{};let title=String(i.title||'').trim();if(!title)return E('请输入标题','Enter a title');
 let escA=s=>String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 let tags=['<meta property="og:title" content="'+escA(title)+'">',
 '<meta property="og:description" content="'+escA(i.desc)+'">',
 '<meta property="og:url" content="'+escA(i.url)+'">',
 '<meta property="og:image" content="'+escA(i.image)+'">',
 '<meta property="og:type" content="website">',
 '<meta name="twitter:card" content="summary_large_image">'];
 let zh=['分享卡片预览','标题：'+title,'描述：'+String(i.desc||''),'链接：'+String(i.url||''),'','生成的 meta 标签：',...tags];
 let en=['Share card preview','Title: '+title,'Description: '+String(i.desc||''),'URL: '+String(i.url||''),'','Generated meta tags:',...tags];
 return R(zh,en,{tags:tags.join('\n')})}
if(typeof module!=='undefined')module.exports={compute};if(typeof window!=='undefined')window.compute=compute;
