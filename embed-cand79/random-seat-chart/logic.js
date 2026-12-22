(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SeatLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';
function parseApart(text){var out=[];
 String(text||'').split(/\n/).forEach(function(line){var p=line.split(/[,，]/).map(function(s){return s.trim();}).filter(Boolean);
  if(p.length>=2)out.push([p[0],p[1]]);});
 return out;}
function shuffle(a,rng){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rng()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function apartOk(grid,pairs){for(var r=0;r<grid.length;r++)for(var c=0;c<grid[r].length-1;c++){
  var a=grid[r][c],b=grid[r][c+1];if(!a||!b)continue;
  for(var k=0;k<pairs.length;k++){var p=pairs[k];
   if((p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a))return false;}}
 return true;}
function arrange(names,rows,cols,apartText,rng){
 if(!names.length||!Number.isInteger(rows)||!Number.isInteger(cols)||rows<1||cols<1||rows>20||cols>20)return{error:'invalid'};
 if(names.length>rows*cols)return{error:'too-many'};
 var pairs=parseApart(apartText);var grid=null,ok=false;
 for(var attempt=0;attempt<200;attempt++){
  var shuffled=shuffle(names,rng);grid=[];
  for(var r=0;r<rows;r++){var row=[];for(var c=0;c<cols;c++)row.push(shuffled[r*cols+c]||null);grid.push(row);}
  if(apartOk(grid,pairs)){ok=true;break;}}
 return{grid:grid,apartOk:ok};}
return{arrange:arrange,parseApart:parseApart,apartOk:apartOk};
});
