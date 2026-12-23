(function(g){'use strict';
function num(v){var n=Number(v);return isFinite(n)?n:NaN;} function r2(n){return Math.round(n*100)/100;} function err(m){return {ok:false,error:m};}

function tokenize(s){var t=[],i=0;while(i<s.length){var c=s[i];
 if(/\s/.test(c)){i++;continue;}
 if(/[0-9.]/.test(c)){var j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;var v=Number(s.slice(i,j));if(!isFinite(v))throw new Error('bad_number');t.push({t:'n',v:v});i=j;continue;}
 if(/[a-zA-Z]/.test(c)){var k=i;while(k<s.length&&/[a-zA-Z]/.test(s[k]))k++;t.push({t:'id',v:s.slice(i,k).toLowerCase()});i=k;continue;}
 if('+-*/^(),'.indexOf(c)>=0){t.push({t:c});i++;continue;}
 throw new Error('bad_char_'+c);}t.push({t:'end'});return t;}
var FUNCS={sin:Math.sin,cos:Math.cos,tan:Math.tan,sqrt:Math.sqrt,log:function(v){return Math.log10(v);},ln:Math.log,abs:Math.abs,exp:Math.exp,asin:Math.asin,acos:Math.acos,atan:Math.atan};
function makeFn(expr){var toks=tokenize(String(expr)),pos=0;
 function peek(){return toks[pos];}function next(){return toks[pos++];}
 function parseExpr(x){var v=parseTerm(x);while(peek().t==='+'||peek().t==='-'){var op=next().t;var r=parseTerm(x);v=op==='+'?v+r:v-r;}return v;}
 function parseTerm(x){var v=parseFactor(x);while(peek().t==='*'||peek().t==='/'){var op=next().t;var r=parseFactor(x);v=op==='*'?v*r:v/r;}return v;}
 function parseFactor(x){var v=parseUnary(x);if(peek().t==='^'){next();v=Math.pow(v,parseFactor(x));}return v;}
 function parseUnary(x){if(peek().t==='-'){next();return -parseUnary(x);}if(peek().t==='+'){next();return parseUnary(x);}return parseAtom(x);}
 function parseAtom(x){var tk=next();
  if(tk.t==='n')return tk.v;
  if(tk.t==='('){var v=parseExpr(x);if(next().t!==')')throw new Error('missing_paren');return v;}
  if(tk.t==='id'){if(tk.v==='x')return x;if(tk.v==='pi')return Math.PI;if(tk.v==='e')return Math.E;
   if(FUNCS[tk.v]){if(next().t!=='(')throw new Error('func_needs_paren');var a=parseExpr(x);if(next().t!==')')throw new Error('missing_paren');return FUNCS[tk.v](a);}
   throw new Error('unknown_'+tk.v);}
  throw new Error('unexpected');}
 return function(x){pos=0;var v=parseExpr(x);if(peek().t!=='end')throw new Error('trailing');return v;};}
function compute(input){input=input||{};var expr=String(input.expr||'').trim();
 if(!expr)return err('empty');
 var xmin=input.xmin!=null?num(input.xmin):-10,xmax=input.xmax!=null?num(input.xmax):10;
 var steps=input.steps!=null?Math.floor(num(input.steps)):200;
 if(!(xmin<xmax)||!(steps>=2&&steps<=2000))return err('invalid_range');
 var fn;try{fn=makeFn(expr);fn(0);}catch(e){return err('parse_'+e.message);}
 var points=[],ys=[];
 for(var i=0;i<=steps;i++){var x=xmin+(xmax-xmin)*i/steps,y;
  try{y=fn(x);}catch(e){y=NaN;}
  if(!isFinite(y)){points.push({x:r2(x),y:null});}
  else{points.push({x:r2(x),y:r2(y)});ys.push(y);}}
 if(!ys.length)return err('no_finite_points');
 return {ok:true,expr:expr,points:points,ymin:r2(Math.min.apply(null,ys)),ymax:r2(Math.max.apply(null,ys)),
  atZero:isFinite(fn(0))?r2(fn(0)):null};}

var api={compute:compute}; if(typeof module!=='undefined'&&module.exports)module.exports=api; g.ToolLogic=api;})(typeof window!=='undefined'?window:globalThis);
