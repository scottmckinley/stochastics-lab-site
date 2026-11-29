var WB=Object.create;var z1=Object.defineProperty;var kB=Object.getOwnPropertyDescriptor;var XB=Object.getOwnPropertyNames;var DB=Object.getPrototypeOf,YB=Object.prototype.hasOwnProperty;var u=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var JB=(r,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of XB(e))!YB.call(r,n)&&n!==t&&z1(r,n,{get:()=>e[n],enumerable:!(i=kB(e,n))||i.enumerable});return r};var Y=(r,e,t)=>(t=r!=null?WB(DB(r)):{},JB(e||!r||!r.__esModule?z1(t,"default",{value:r,enumerable:!0}):t,r));var rf=u((lyr,x1)=>{"use strict";var QB=typeof Object.defineProperty=="function"?Object.defineProperty:null;x1.exports=QB});var tf=u((cyr,ef)=>{"use strict";var ZB=rf();function $B(){try{return ZB({},"x",{}),!0}catch{return!1}}ef.exports=$B});var af=u((pyr,nf)=>{"use strict";var KB=Object.defineProperty;nf.exports=KB});var nu=u((myr,uf)=>{"use strict";function zB(r){return typeof r=="number"}uf.exports=zB});var au=u((gyr,of)=>{"use strict";function xB(r){return r[0]==="-"}function sf(r){var e="",t;for(t=0;t<r;t++)e+="0";return e}function rj(r,e,t){var i=!1,n=e-r.length;return n<0||(xB(r)&&(i=!0,r=r.substr(1)),r=t?r+sf(n):sf(n)+r,i&&(r="-"+r)),r}of.exports=rj});var cf=u((qyr,lf)=>{"use strict";var ej=nu(),vf=au(),tj=String.prototype.toLowerCase,ff=String.prototype.toUpperCase;function ij(r){var e,t,i;switch(r.specifier){case"b":e=2;break;case"o":e=8;break;case"x":case"X":e=16;break;default:e=10;break}if(t=r.arg,i=parseInt(t,10),!isFinite(i)){if(!ej(t))throw new Error("invalid integer. Value: "+t);i=0}return i<0&&(r.specifier==="u"||e!==10)&&(i=4294967295+i+1),i<0?(t=(-i).toString(e),r.precision&&(t=vf(t,r.precision,r.padRight)),t="-"+t):(t=i.toString(e),!i&&!r.precision?t="":r.precision&&(t=vf(t,r.precision,r.padRight)),r.sign&&(t=r.sign+t)),e===16&&(r.alternate&&(t="0x"+t),t=r.specifier===ff.call(r.specifier)?ff.call(t):tj.call(t)),e===8&&r.alternate&&t.charAt(0)!=="0"&&(t="0"+t),t}lf.exports=ij});var mf=u((yyr,pf)=>{"use strict";function nj(r){return typeof r=="string"}pf.exports=nj});var yf=u((hyr,qf)=>{"use strict";var aj=Math.abs,uj=String.prototype.toLowerCase,gf=String.prototype.toUpperCase,_t=String.prototype.replace,sj=/e\+(\d)$/,oj=/e-(\d)$/,vj=/^(\d+)$/,fj=/^(\d+)e/,lj=/\.0$/,cj=/\.0*e/,pj=/(\..*[^0])0*e/;function mj(r,e){var t,i;switch(e.specifier){case"e":case"E":i=r.toExponential(e.precision);break;case"f":case"F":i=r.toFixed(e.precision);break;case"g":case"G":aj(r)<1e-4?(t=e.precision,t>0&&(t-=1),i=r.toExponential(t)):i=r.toPrecision(e.precision),e.alternate||(i=_t.call(i,pj,"$1e"),i=_t.call(i,cj,"e"),i=_t.call(i,lj,""));break;default:throw new Error("invalid double notation. Value: "+e.specifier)}return i=_t.call(i,sj,"e+0$1"),i=_t.call(i,oj,"e-0$1"),e.alternate&&(i=_t.call(i,vj,"$1."),i=_t.call(i,fj,"$1.e")),r>=0&&e.sign&&(i=e.sign+i),i=e.specifier===gf.call(e.specifier)?gf.call(i):uj.call(i),i}qf.exports=mj});var df=u((wyr,wf)=>{"use strict";function hf(r){var e="",t;for(t=0;t<r;t++)e+=" ";return e}function gj(r,e,t){var i=e-r.length;return i<0||(r=t?r+hf(i):hf(i)+r),r}wf.exports=gj});var Ef=u((dyr,bf)=>{"use strict";var qj=cf(),yj=mf(),hj=nu(),wj=yf(),dj=df(),bj=au(),Ej=String.fromCharCode,Nj=Array.isArray;function Fn(r){return r!==r}function Aj(r){var e={};return e.specifier=r.specifier,e.precision=r.precision===void 0?1:r.precision,e.width=r.width,e.flags=r.flags||"",e.mapping=r.mapping,e}function _j(r){var e,t,i,n,a,s,o,v,f,l;if(!Nj(r))throw new TypeError("invalid argument. First argument must be an array. Value: `"+r+"`.");for(s="",o=1,f=0;f<r.length;f++)if(i=r[f],yj(i))s+=i;else{if(e=i.precision!==void 0,i=Aj(i),!i.specifier)throw new TypeError("invalid argument. Token is missing `specifier` property. Index: `"+f+"`. Value: `"+i+"`.");for(i.mapping&&(o=i.mapping),t=i.flags,l=0;l<t.length;l++)switch(n=t.charAt(l),n){case" ":i.sign=" ";break;case"+":i.sign="+";break;case"-":i.padRight=!0,i.padZeros=!1;break;case"0":i.padZeros=t.indexOf("-")<0;break;case"#":i.alternate=!0;break;default:throw new Error("invalid flag: "+n)}if(i.width==="*"){if(i.width=parseInt(arguments[o],10),o+=1,Fn(i.width))throw new TypeError("the argument for * width at position "+o+" is not a number. Value: `"+i.width+"`.");i.width<0&&(i.padRight=!0,i.width=-i.width)}if(e&&i.precision==="*"){if(i.precision=parseInt(arguments[o],10),o+=1,Fn(i.precision))throw new TypeError("the argument for * precision at position "+o+" is not a number. Value: `"+i.precision+"`.");i.precision<0&&(i.precision=1,e=!1)}switch(i.arg=arguments[o],i.specifier){case"b":case"o":case"x":case"X":case"d":case"i":case"u":e&&(i.padZeros=!1),i.arg=qj(i);break;case"s":i.maxWidth=e?i.precision:-1,i.arg=String(i.arg);break;case"c":if(!Fn(i.arg)){if(a=parseInt(i.arg,10),a<0||a>127)throw new Error("invalid character code. Value: "+i.arg);i.arg=Fn(a)?String(i.arg):Ej(a)}break;case"e":case"E":case"f":case"F":case"g":case"G":if(e||(i.precision=6),v=parseFloat(i.arg),!isFinite(v)){if(!hj(i.arg))throw new Error("invalid floating-point number. Value: "+s);v=i.arg,i.padZeros=!1}i.arg=wj(v,i);break;default:throw new Error("invalid specifier: "+i.specifier)}i.maxWidth>=0&&i.arg.length>i.maxWidth&&(i.arg=i.arg.substring(0,i.maxWidth)),i.padZeros?i.arg=bj(i.arg,i.width||i.precision,i.padRight):i.width&&(i.arg=dj(i.arg,i.width,i.padRight)),s+=i.arg||"",o+=1}return s}bf.exports=_j});var Af=u((byr,Nf)=>{"use strict";var Tj=Ef();Nf.exports=Tj});var Tf=u((Eyr,_f)=>{"use strict";var Rn=/%(?:([1-9]\d*)\$)?([0 +\-#]*)(\*|\d+)?(?:(\.)(\*|\d+)?)?[hlL]?([%A-Za-z])/g;function Oj(r){var e={mapping:r[1]?parseInt(r[1],10):void 0,flags:r[2],width:r[3],precision:r[5],specifier:r[6]};return r[4]==="."&&r[5]===void 0&&(e.precision="1"),e}function Sj(r){var e,t,i,n;for(t=[],n=0,i=Rn.exec(r);i;)e=r.slice(n,Rn.lastIndex-i[0].length),e.length&&t.push(e),i[6]==="%"?t.push("%"):t.push(Oj(i)),n=Rn.lastIndex,i=Rn.exec(r);return e=r.slice(n),e.length&&t.push(e),t}_f.exports=Sj});var Sf=u((Nyr,Of)=>{"use strict";var Ij=Tf();Of.exports=Ij});var Lf=u((Ayr,If)=>{"use strict";function Lj(r){return typeof r=="string"}If.exports=Lj});var Pf=u((_yr,Rf)=>{"use strict";var Fj=Af(),Rj=Sf(),Pj=Lf();function Ff(r){var e,t;if(!Pj(r))throw new TypeError(Ff("invalid argument. First argument must be a string. Value: `%s`.",r));for(e=[Rj(r)],t=1;t<arguments.length;t++)e.push(arguments[t]);return Fj.apply(null,e)}Rf.exports=Ff});var k=u((Tyr,Mf)=>{"use strict";var Mj=Pf();Mf.exports=Mj});var Hf=u((Oyr,jf)=>{"use strict";var Vf=k(),Dt=Object.prototype,Cf=Dt.toString,Gf=Dt.__defineGetter__,Bf=Dt.__defineSetter__,Vj=Dt.__lookupGetter__,Cj=Dt.__lookupSetter__;function Gj(r,e,t){var i,n,a,s;if(typeof r!="object"||r===null||Cf.call(r)==="[object Array]")throw new TypeError(Vf("invalid argument. First argument must be an object. Value: `%s`.",r));if(typeof t!="object"||t===null||Cf.call(t)==="[object Array]")throw new TypeError(Vf("invalid argument. Property descriptor must be an object. Value: `%s`.",t));if(n="value"in t,n&&(Vj.call(r,e)||Cj.call(r,e)?(i=r.__proto__,r.__proto__=Dt,delete r[e],r[e]=t.value,r.__proto__=i):r[e]=t.value),a="get"in t,s="set"in t,n&&(a||s))throw new Error("invalid argument. Cannot specify one or more accessors and a value or writable attribute in the property descriptor.");return a&&Gf&&Gf.call(r,e,t.get),s&&Bf&&Bf.call(r,e,t.set),r}jf.exports=Gj});var Ti=u((Syr,Uf)=>{"use strict";var Bj=tf(),jj=af(),Hj=Hf(),uu;Bj()?uu=jj:uu=Hj;Uf.exports=uu});var kf=u((Iyr,Wf)=>{"use strict";var Uj=Ti();function Wj(r,e,t){Uj(r,e,{configurable:!1,enumerable:!1,writable:!1,value:t})}Wf.exports=Wj});var _=u((Lyr,Xf)=>{"use strict";var kj=kf();Xf.exports=kj});var Yf=u((Fyr,Df)=>{"use strict";var Xj=Ti();function Dj(r,e,t){Xj(r,e,{configurable:!1,enumerable:!1,get:t})}Df.exports=Dj});var hr=u((Ryr,Jf)=>{"use strict";var Yj=Yf();Jf.exports=Yj});var Zf=u((Pyr,Qf)=>{"use strict";var Jj=Ti();function Qj(r,e,t,i){Jj(r,e,{configurable:!1,enumerable:!1,get:t,set:i})}Qf.exports=Qj});var Or=u((Myr,$f)=>{"use strict";var Zj=Zf();$f.exports=Zj});var zf=u((Vyr,Kf)=>{"use strict";function $j(){return typeof Symbol=="function"&&typeof Symbol("foo")=="symbol"}Kf.exports=$j});var r2=u((Cyr,xf)=>{"use strict";var Kj=zf();xf.exports=Kj});var t2=u((Gyr,e2)=>{"use strict";var zj=r2(),xj=zj();function rH(){return xj&&typeof Symbol.toStringTag=="symbol"}e2.exports=rH});var Oi=u((Byr,i2)=>{"use strict";var eH=t2();i2.exports=eH});var su=u((jyr,n2)=>{"use strict";var tH=Object.prototype.toString;n2.exports=tH});var u2=u((Hyr,a2)=>{"use strict";var iH=su();function nH(r){return iH.call(r)}a2.exports=nH});var o2=u((Uyr,s2)=>{"use strict";var aH=Object.prototype.hasOwnProperty;function uH(r,e){return r==null?!1:aH.call(r,e)}s2.exports=uH});var sr=u((Wyr,v2)=>{"use strict";var sH=o2();v2.exports=sH});var l2=u((kyr,f2)=>{"use strict";var oH=typeof Symbol=="function"?Symbol:void 0;f2.exports=oH});var Pn=u((Xyr,c2)=>{"use strict";var vH=l2();c2.exports=vH});var g2=u((Dyr,m2)=>{"use strict";var p2=Pn(),fH=typeof p2=="function"?p2.toStringTag:"";m2.exports=fH});var y2=u((Yyr,q2)=>{"use strict";var lH=sr(),Si=g2(),ou=su();function cH(r){var e,t,i;if(r==null)return ou.call(r);t=r[Si],e=lH(r,Si);try{r[Si]=void 0}catch{return ou.call(r)}return i=ou.call(r),e?r[Si]=t:delete r[Si],i}q2.exports=cH});var gr=u((Jyr,h2)=>{"use strict";var pH=Oi(),mH=u2(),gH=y2(),vu;pH()?vu=gH:vu=mH;h2.exports=vu});var d2=u((Qyr,w2)=>{"use strict";var qH=gr(),fu;function yH(r){return qH(r)==="[object Array]"}Array.isArray?fu=Array.isArray:fu=yH;w2.exports=fu});var Tt=u((Zyr,b2)=>{"use strict";var hH=d2();b2.exports=hH});var N2=u(($yr,E2)=>{"use strict";var wH=Tt();function dH(r){return typeof r=="object"&&r!==null&&!wH(r)}E2.exports=dH});var Ii=u((Kyr,A2)=>{"use strict";var bH=N2();A2.exports=bH});var T2=u((zyr,_2)=>{"use strict";var EH=/./;_2.exports=EH});var lu=u((xyr,O2)=>{"use strict";function NH(r){return typeof r=="boolean"}O2.exports=NH});var I2=u((rhr,S2)=>{"use strict";var AH=Boolean;S2.exports=AH});var Yt=u((ehr,L2)=>{"use strict";var _H=I2();L2.exports=_H});var R2=u((thr,F2)=>{"use strict";var TH=Boolean.prototype.toString;F2.exports=TH});var M2=u((ihr,P2)=>{"use strict";var OH=R2();function SH(r){try{return OH.call(r),!0}catch{return!1}}P2.exports=SH});var cu=u((nhr,V2)=>{"use strict";var IH=Oi(),LH=gr(),FH=Yt(),RH=M2(),PH=IH();function MH(r){return typeof r=="object"?r instanceof FH?!0:PH?RH(r):LH(r)==="[object Boolean]":!1}V2.exports=MH});var G2=u((ahr,C2)=>{"use strict";var VH=lu(),CH=cu();function GH(r){return VH(r)||CH(r)}C2.exports=GH});var Qe=u((uhr,j2)=>{"use strict";var B2=_(),pu=G2(),BH=lu(),jH=cu();B2(pu,"isPrimitive",BH);B2(pu,"isObject",jH);j2.exports=pu});var U2=u((shr,H2)=>{"use strict";function HH(){return new Function("return this;")()}H2.exports=HH});var k2=u((ohr,W2)=>{"use strict";var UH=typeof self=="object"?self:null;W2.exports=UH});var D2=u((vhr,X2)=>{"use strict";var WH=typeof window=="object"?window:null;X2.exports=WH});var J2=u((fhr,Y2)=>{"use strict";var kH=typeof globalThis=="object"?globalThis:null;Y2.exports=kH});var z2=u((lhr,K2)=>{"use strict";var XH=Qe().isPrimitive,DH=k(),YH=U2(),Q2=k2(),Z2=D2(),$2=J2();function JH(r){if(arguments.length){if(!XH(r))throw new TypeError(DH("invalid argument. Must provide a boolean. Value: `%s`.",r));if(r)return YH()}if($2)return $2;if(Q2)return Q2;if(Z2)return Z2;throw new Error("unexpected error. Unable to resolve global object.")}K2.exports=JH});var el=u((chr,rl)=>{"use strict";var QH=z2(),x2=QH(),ZH=x2.document&&x2.document.childNodes;rl.exports=ZH});var il=u((phr,tl)=>{"use strict";var $H=Int8Array;tl.exports=$H});var al=u((mhr,nl)=>{"use strict";var KH=T2(),zH=el(),xH=il();function rU(){return typeof KH=="function"||typeof xH=="object"||typeof zH=="function"}nl.exports=rU});var mu=u((ghr,ul)=>{"use strict";function eU(){return/^\s*function\s*([^(]*)/i}ul.exports=eU});var ol=u((qhr,sl)=>{"use strict";var tU=mu(),iU=tU();sl.exports=iU});var gu=u((yhr,fl)=>{"use strict";var nU=_(),vl=mu(),aU=ol();nU(vl,"REGEXP",aU);fl.exports=vl});var cl=u((hhr,ll)=>{"use strict";var uU=Tt(),sU=k();function oU(r){if(typeof r!="function")throw new TypeError(sU("invalid argument. Must provide a function. Value: `%s`.",r));return e;function e(t){var i,n;if(!uU(t)||(i=t.length,i===0))return!1;for(n=0;n<i;n++)if(r(t[n])===!1)return!1;return!0}}ll.exports=oU});var qu=u((whr,pl)=>{"use strict";var vU=cl();pl.exports=vU});var gl=u((dhr,ml)=>{"use strict";function fU(r){return r!==null&&typeof r=="object"}ml.exports=fU});var hu=u((bhr,ql)=>{"use strict";var lU=_(),cU=qu(),yu=gl(),pU=cU(yu);lU(yu,"isObjectLikeArray",pU);ql.exports=yu});var hl=u((Ehr,yl)=>{"use strict";var mU=hu();function gU(r){return mU(r)&&(r._isBuffer||r.constructor&&typeof r.constructor.isBuffer=="function"&&r.constructor.isBuffer(r))}yl.exports=gU});var wu=u((Nhr,wl)=>{"use strict";var qU=hl();wl.exports=qU});var bl=u((Ahr,dl)=>{"use strict";var yU=gr(),hU=gu().REGEXP,wU=wu();function dU(r){var e,t,i;if(t=yU(r).slice(8,-1),(t==="Object"||t==="Error")&&r.constructor){if(i=r.constructor,typeof i.name=="string")return i.name;if(e=hU.exec(i.toString()),e)return e[1]}return wU(r)?"Buffer":t}dl.exports=dU});var Ze=u((_hr,El)=>{"use strict";var bU=bl();El.exports=bU});var Al=u((Thr,Nl)=>{"use strict";var EU=Ze();function NU(r){var e;return r===null?"null":(e=typeof r,e==="object"?EU(r).toLowerCase():e)}Nl.exports=NU});var Tl=u((Ohr,_l)=>{"use strict";var AU=Ze();function _U(r){return AU(r).toLowerCase()}_l.exports=_U});var du=u((Shr,Ol)=>{"use strict";var TU=al(),OU=Al(),SU=Tl(),IU=TU()?SU:OU;Ol.exports=IU});var Il=u((Ihr,Sl)=>{"use strict";var LU=du();function FU(r){return LU(r)==="function"}Sl.exports=FU});var fr=u((Lhr,Ll)=>{"use strict";var RU=Il();Ll.exports=RU});var Rl=u((Fhr,Fl)=>{"use strict";var PU=Object;Fl.exports=PU});var Li=u((Rhr,Pl)=>{"use strict";var MU=Rl();Pl.exports=MU});var Vl=u((Phr,Ml)=>{"use strict";var VU=Object.getPrototypeOf;Ml.exports=VU});var Gl=u((Mhr,Cl)=>{"use strict";function CU(r){return r.__proto__}Cl.exports=CU});var Hl=u((Vhr,jl)=>{"use strict";var GU=gr(),Bl=Li(),BU=Gl();function jU(r){var e=BU(r);return e||e===null?e:GU(r.constructor)==="[object Function]"?r.constructor.prototype:r instanceof Bl?Bl.prototype:null}jl.exports=jU});var Wl=u((Chr,Ul)=>{"use strict";var HU=fr(),UU=Vl(),WU=Hl(),bu;HU(Object.getPrototypeOf)?bu=UU:bu=WU;Ul.exports=bu});var Xl=u((Ghr,kl)=>{"use strict";var kU=Li(),XU=Wl();function DU(r){return r==null?null:(r=kU(r),XU(r))}kl.exports=DU});var Fi=u((Bhr,Dl)=>{"use strict";var YU=Xl();Dl.exports=YU});var Ql=u((jhr,Jl)=>{"use strict";var JU=Ii(),Yl=fr(),QU=Fi(),Mn=sr(),ZU=gr(),$U=Object.prototype;function KU(r){var e;for(e in r)if(!Mn(r,e))return!1;return!0}function zU(r){var e;return JU(r)?(e=QU(r),e?!Mn(r,"constructor")&&Mn(e,"constructor")&&Yl(e.constructor)&&ZU(e.constructor)==="[object Function]"&&Mn(e,"isPrototypeOf")&&Yl(e.isPrototypeOf)&&(e===$U||KU(r)):!0):!1}Jl.exports=zU});var Sr=u((Hhr,Zl)=>{"use strict";var xU=Ql();Zl.exports=xU});var Kl=u((Uhr,$l)=>{"use strict";function rW(r){return e;function e(){return r}}$l.exports=rW});var U=u((Whr,zl)=>{"use strict";var eW=Kl();zl.exports=eW});var r3=u((khr,xl)=>{"use strict";function tW(){}xl.exports=tW});var Ir=u((Xhr,e3)=>{"use strict";var iW=r3();e3.exports=iW});var i3=u((Dhr,t3)=>{"use strict";var nW=gr(),aW=typeof Uint32Array=="function";function uW(r){return aW&&r instanceof Uint32Array||nW(r)==="[object Uint32Array]"}t3.exports=uW});var Ot=u((Yhr,n3)=>{"use strict";var sW=i3();n3.exports=sW});var u3=u((Jhr,a3)=>{"use strict";var oW=Math.floor;a3.exports=oW});var ir=u((Qhr,s3)=>{"use strict";var vW=u3();s3.exports=vW});var v3=u((Zhr,o3)=>{"use strict";var fW=ir();function lW(r){return fW(r)===r}o3.exports=lW});var Nr=u(($hr,f3)=>{"use strict";var cW=v3();f3.exports=cW});var c3=u((Khr,l3)=>{"use strict";var pW=9007199254740991;l3.exports=pW});var m3=u((zhr,p3)=>{"use strict";var mW=Nr(),gW=c3();function qW(r){return typeof r=="object"&&r!==null&&typeof r.length=="number"&&mW(r.length)&&r.length>=0&&r.length<=gW}p3.exports=qW});var Jt=u((xhr,g3)=>{"use strict";var yW=m3();g3.exports=yW});var Eu=u((rwr,q3)=>{"use strict";function hW(r){return typeof r=="number"}q3.exports=hW});var h3=u((ewr,y3)=>{"use strict";y3.exports=Number});var Vn=u((twr,w3)=>{"use strict";var wW=h3();w3.exports=wW});var b3=u((iwr,d3)=>{"use strict";var dW=Vn(),bW=dW.prototype.toString;d3.exports=bW});var N3=u((nwr,E3)=>{"use strict";var EW=b3();function NW(r){try{return EW.call(r),!0}catch{return!1}}E3.exports=NW});var Nu=u((awr,A3)=>{"use strict";var AW=Oi(),_W=gr(),TW=Vn(),OW=N3(),SW=AW();function IW(r){return typeof r=="object"?r instanceof TW?!0:SW?OW(r):_W(r)==="[object Number]":!1}A3.exports=IW});var T3=u((uwr,_3)=>{"use strict";var LW=Eu(),FW=Nu();function RW(r){return LW(r)||FW(r)}_3.exports=RW});var Hr=u((swr,S3)=>{"use strict";var O3=_(),Au=T3(),PW=Eu(),MW=Nu();O3(Au,"isPrimitive",PW);O3(Au,"isObject",MW);S3.exports=Au});var F=u((owr,I3)=>{"use strict";var VW=Number.POSITIVE_INFINITY;I3.exports=VW});var qr=u((vwr,L3)=>{"use strict";var CW=Vn(),GW=CW.NEGATIVE_INFINITY;L3.exports=GW});var _u=u((fwr,F3)=>{"use strict";var BW=F(),jW=qr(),HW=Nr();function UW(r){return r<BW&&r>jW&&HW(r)}F3.exports=UW});var Tu=u((lwr,R3)=>{"use strict";var WW=Hr().isPrimitive,kW=_u();function XW(r){return WW(r)&&kW(r)}R3.exports=XW});var Ou=u((cwr,P3)=>{"use strict";var DW=Hr().isObject,YW=_u();function JW(r){return DW(r)&&YW(r.valueOf())}P3.exports=JW});var V3=u((pwr,M3)=>{"use strict";var QW=Tu(),ZW=Ou();function $W(r){return QW(r)||ZW(r)}M3.exports=$W});var _e=u((mwr,G3)=>{"use strict";var C3=_(),Su=V3(),KW=Tu(),zW=Ou();C3(Su,"isPrimitive",KW);C3(Su,"isObject",zW);G3.exports=Su});var Iu=u((gwr,B3)=>{"use strict";var xW=_e().isPrimitive;function rk(r){return xW(r)&&r>0}B3.exports=rk});var Lu=u((qwr,j3)=>{"use strict";var ek=_e().isObject;function tk(r){return ek(r)&&r.valueOf()>0}j3.exports=tk});var U3=u((ywr,H3)=>{"use strict";var ik=Iu(),nk=Lu();function ak(r){return ik(r)||nk(r)}H3.exports=ak});var Ru=u((hwr,k3)=>{"use strict";var W3=_(),Fu=U3(),uk=Iu(),sk=Lu();W3(Fu,"isPrimitive",uk);W3(Fu,"isObject",sk);k3.exports=Fu});var Cn=u((wwr,X3)=>{"use strict";var ok=9007199254740991;X3.exports=ok});var Qt=u((dwr,D3)=>{"use strict";var vk=4294967295;D3.exports=vk});var J3=u((bwr,Y3)=>{"use strict";var fk=typeof Uint32Array=="function"?Uint32Array:null;Y3.exports=fk});var $3=u((Ewr,Z3)=>{"use strict";var lk=Ot(),Pu=Qt(),Q3=J3();function ck(){var r,e;if(typeof Q3!="function")return!1;try{e=[1,3.14,-3.14,Pu+1,Pu+2],e=new Q3(e),r=lk(e)&&e[0]===1&&e[1]===3&&e[2]===Pu-2&&e[3]===0&&e[4]===1}catch{r=!1}return r}Z3.exports=ck});var z3=u((Nwr,K3)=>{"use strict";var pk=$3();K3.exports=pk});var rc=u((Awr,x3)=>{"use strict";var mk=typeof Uint32Array=="function"?Uint32Array:void 0;x3.exports=mk});var tc=u((_wr,ec)=>{"use strict";function gk(){throw new Error("not implemented")}ec.exports=gk});var Lr=u((Twr,ic)=>{"use strict";var qk=z3(),yk=rc(),hk=tc(),Mu;qk()?Mu=yk:Mu=hk;ic.exports=Mu});var ac=u((Owr,nc)=>{"use strict";var wk=F();function dk(r){return r===0&&1/r===wk}nc.exports=dk});var sc=u((Swr,uc)=>{"use strict";var bk=ac();uc.exports=bk});var vc=u((Iwr,oc)=>{"use strict";function Ek(r){return r!==r}oc.exports=Ek});var E=u((Lwr,fc)=>{"use strict";var Nk=vc();fc.exports=Nk});var pc=u((Fwr,cc)=>{"use strict";var Ak=sc(),lc=E(),Vu=F();function _k(r,e){return lc(r)||lc(e)?NaN:r===Vu||e===Vu?Vu:r===e&&r===0?Ak(r)?r:e:r>e?r:e}cc.exports=_k});var Fr=u((Rwr,mc)=>{"use strict";var Tk=pc();mc.exports=Tk});var yc=u((Pwr,qc)=>{"use strict";var gc=65535;function Ok(r,e){var t,i,n,a,s,o;return r>>>=0,e>>>=0,n=r>>>16>>>0,a=e>>>16>>>0,s=(r&gc)>>>0,o=(e&gc)>>>0,t=s*o>>>0,i=n*o+s*a<<16>>>0,t+i>>>0}qc.exports=Ok});var wc=u((Mwr,hc)=>{"use strict";var Sk=yc();hc.exports=Sk});var Ec=u((Vwr,bc)=>{"use strict";var dc="function";function Ik(r){return typeof r.get===dc&&typeof r.set===dc}bc.exports=Ik});var Ac=u((Cwr,Nc)=>{"use strict";var Lk=Ec();Nc.exports=Lk});var Oc=u((Gwr,Tc)=>{"use strict";var _c={float64:Fk,float32:Rk,int32:Pk,int16:Mk,int8:Vk,uint32:Ck,uint16:Gk,uint8:Bk,uint8c:jk,generic:Hk,default:Uk};function Fk(r,e){return r[e]}function Rk(r,e){return r[e]}function Pk(r,e){return r[e]}function Mk(r,e){return r[e]}function Vk(r,e){return r[e]}function Ck(r,e){return r[e]}function Gk(r,e){return r[e]}function Bk(r,e){return r[e]}function jk(r,e){return r[e]}function Hk(r,e){return r[e]}function Uk(r,e){return r[e]}function Wk(r){var e=_c[r];return typeof e=="function"?e:_c.default}Tc.exports=Wk});var Ri=u((Bwr,Sc)=>{"use strict";var kk=Oc();Sc.exports=kk});var Fc=u((jwr,Lc)=>{"use strict";var Ic={float64:Xk,float32:Dk,int32:Yk,int16:Jk,int8:Qk,uint32:Zk,uint16:$k,uint8:Kk,uint8c:zk,generic:xk,default:rX};function Xk(r,e,t){r[e]=t}function Dk(r,e,t){r[e]=t}function Yk(r,e,t){r[e]=t}function Jk(r,e,t){r[e]=t}function Qk(r,e,t){r[e]=t}function Zk(r,e,t){r[e]=t}function $k(r,e,t){r[e]=t}function Kk(r,e,t){r[e]=t}function zk(r,e,t){r[e]=t}function xk(r,e,t){r[e]=t}function rX(r,e,t){r[e]=t}function eX(r){var e=Ic[r];return typeof e=="function"?e:Ic.default}Lc.exports=eX});var Pc=u((Hwr,Rc)=>{"use strict";var tX=Fc();Rc.exports=tX});var Cc=u((Uwr,Vc)=>{"use strict";var Mc={complex128:iX,complex64:nX,default:aX};function iX(r,e){return r.get(e)}function nX(r,e){return r.get(e)}function aX(r,e){return r.get(e)}function uX(r){var e=Mc[r];return typeof e=="function"?e:Mc.default}Vc.exports=uX});var Pi=u((Wwr,Gc)=>{"use strict";var sX=Cc();Gc.exports=sX});var Hc=u((kwr,jc)=>{"use strict";var Bc={complex128:oX,complex64:vX,default:fX};function oX(r,e,t){r.set(t,e)}function vX(r,e,t){r.set(t,e)}function fX(r,e,t){r.set(t,e)}function lX(r){var e=Bc[r];return typeof e=="function"?e:Bc.default}jc.exports=lX});var Wc=u((Xwr,Uc)=>{"use strict";var cX=Hc();Uc.exports=cX});var Xc=u((Dwr,kc)=>{"use strict";var pX={Float32Array:"float32",Float64Array:"float64",Array:"generic",Int16Array:"int16",Int32Array:"int32",Int8Array:"int8",Uint16Array:"uint16",Uint32Array:"uint32",Uint8Array:"uint8",Uint8ClampedArray:"uint8c",Complex64Array:"complex64",Complex128Array:"complex128",BooleanArray:"bool"};kc.exports=pX});var Yc=u((Ywr,Dc)=>{"use strict";var mX=gr(),gX=typeof Float64Array=="function";function qX(r){return gX&&r instanceof Float64Array||mX(r)==="[object Float64Array]"}Dc.exports=qX});var Qc=u((Jwr,Jc)=>{"use strict";var yX=Yc();Jc.exports=yX});var $c=u((Qwr,Zc)=>{"use strict";var hX=typeof Float64Array=="function"?Float64Array:null;Zc.exports=hX});var xc=u((Zwr,zc)=>{"use strict";var wX=Qc(),Kc=$c();function dX(){var r,e;if(typeof Kc!="function")return!1;try{e=new Kc([1,3.14,-3.14,NaN]),r=wX(e)&&e[0]===1&&e[1]===3.14&&e[2]===-3.14&&e[3]!==e[3]}catch{r=!1}return r}zc.exports=dX});var Cu=u(($wr,r6)=>{"use strict";var bX=xc();r6.exports=bX});var t6=u((Kwr,e6)=>{"use strict";var EX=typeof Float64Array=="function"?Float64Array:void 0;e6.exports=EX});var n6=u((zwr,i6)=>{"use strict";function NX(){throw new Error("not implemented")}i6.exports=NX});var Ar=u((xwr,a6)=>{"use strict";var AX=Cu(),_X=t6(),TX=n6(),Gu;AX()?Gu=_X:Gu=TX;a6.exports=Gu});var s6=u((rdr,u6)=>{"use strict";var OX=gr(),SX=typeof Float32Array=="function";function IX(r){return SX&&r instanceof Float32Array||OX(r)==="[object Float32Array]"}u6.exports=IX});var v6=u((edr,o6)=>{"use strict";var LX=s6();o6.exports=LX});var l6=u((tdr,f6)=>{"use strict";var FX=typeof Float32Array=="function"?Float32Array:null;f6.exports=FX});var m6=u((idr,p6)=>{"use strict";var RX=v6(),PX=F(),c6=l6();function MX(){var r,e;if(typeof c6!="function")return!1;try{e=new c6([1,3.14,-3.14,5e40]),r=RX(e)&&e[0]===1&&e[1]===3.140000104904175&&e[2]===-3.140000104904175&&e[3]===PX}catch{r=!1}return r}p6.exports=MX});var q6=u((ndr,g6)=>{"use strict";var VX=m6();g6.exports=VX});var h6=u((adr,y6)=>{"use strict";var CX=typeof Float32Array=="function"?Float32Array:void 0;y6.exports=CX});var d6=u((udr,w6)=>{"use strict";function GX(){throw new Error("not implemented")}w6.exports=GX});var St=u((sdr,b6)=>{"use strict";var BX=q6(),jX=h6(),HX=d6(),Bu;BX()?Bu=jX:Bu=HX;b6.exports=Bu});var N6=u((odr,E6)=>{"use strict";var UX=gr(),WX=typeof Int32Array=="function";function kX(r){return WX&&r instanceof Int32Array||UX(r)==="[object Int32Array]"}E6.exports=kX});var _6=u((vdr,A6)=>{"use strict";var XX=N6();A6.exports=XX});var Gn=u((fdr,T6)=>{"use strict";var DX=2147483647;T6.exports=DX});var S6=u((ldr,O6)=>{"use strict";var YX=-2147483648;O6.exports=YX});var L6=u((cdr,I6)=>{"use strict";var JX=typeof Int32Array=="function"?Int32Array:null;I6.exports=JX});var P6=u((pdr,R6)=>{"use strict";var QX=_6(),ZX=Gn(),$X=S6(),F6=L6();function KX(){var r,e;if(typeof F6!="function")return!1;try{e=new F6([1,3.14,-3.14,ZX+1]),r=QX(e)&&e[0]===1&&e[1]===3&&e[2]===-3&&e[3]===$X}catch{r=!1}return r}R6.exports=KX});var V6=u((mdr,M6)=>{"use strict";var zX=P6();M6.exports=zX});var G6=u((gdr,C6)=>{"use strict";var xX=typeof Int32Array=="function"?Int32Array:void 0;C6.exports=xX});var j6=u((qdr,B6)=>{"use strict";function rD(){throw new Error("not implemented")}B6.exports=rD});var Bn=u((ydr,H6)=>{"use strict";var eD=V6(),tD=G6(),iD=j6(),ju;eD()?ju=tD:ju=iD;H6.exports=ju});var W6=u((hdr,U6)=>{"use strict";var nD=gr(),aD=typeof Uint16Array=="function";function uD(r){return aD&&r instanceof Uint16Array||nD(r)==="[object Uint16Array]"}U6.exports=uD});var X6=u((wdr,k6)=>{"use strict";var sD=W6();k6.exports=sD});var Y6=u((ddr,D6)=>{"use strict";var oD=65535;D6.exports=oD});var Q6=u((bdr,J6)=>{"use strict";var vD=typeof Uint16Array=="function"?Uint16Array:null;J6.exports=vD});var K6=u((Edr,$6)=>{"use strict";var fD=X6(),Hu=Y6(),Z6=Q6();function lD(){var r,e;if(typeof Z6!="function")return!1;try{e=[1,3.14,-3.14,Hu+1,Hu+2],e=new Z6(e),r=fD(e)&&e[0]===1&&e[1]===3&&e[2]===Hu-2&&e[3]===0&&e[4]===1}catch{r=!1}return r}$6.exports=lD});var x6=u((Ndr,z6)=>{"use strict";var cD=K6();z6.exports=cD});var e4=u((Adr,r4)=>{"use strict";var pD=typeof Uint16Array=="function"?Uint16Array:void 0;r4.exports=pD});var i4=u((_dr,t4)=>{"use strict";function mD(){throw new Error("not implemented")}t4.exports=mD});var Mi=u((Tdr,n4)=>{"use strict";var gD=x6(),qD=e4(),yD=i4(),Uu;gD()?Uu=qD:Uu=yD;n4.exports=Uu});var u4=u((Odr,a4)=>{"use strict";var hD=gr(),wD=typeof Int16Array=="function";function dD(r){return wD&&r instanceof Int16Array||hD(r)==="[object Int16Array]"}a4.exports=dD});var o4=u((Sdr,s4)=>{"use strict";var bD=u4();s4.exports=bD});var f4=u((Idr,v4)=>{"use strict";var ED=32767;v4.exports=ED});var c4=u((Ldr,l4)=>{"use strict";var ND=-32768;l4.exports=ND});var m4=u((Fdr,p4)=>{"use strict";var AD=typeof Int16Array=="function"?Int16Array:null;p4.exports=AD});var y4=u((Rdr,q4)=>{"use strict";var _D=o4(),TD=f4(),OD=c4(),g4=m4();function SD(){var r,e;if(typeof g4!="function")return!1;try{e=new g4([1,3.14,-3.14,TD+1]),r=_D(e)&&e[0]===1&&e[1]===3&&e[2]===-3&&e[3]===OD}catch{r=!1}return r}q4.exports=SD});var w4=u((Pdr,h4)=>{"use strict";var ID=y4();h4.exports=ID});var b4=u((Mdr,d4)=>{"use strict";var LD=typeof Int16Array=="function"?Int16Array:void 0;d4.exports=LD});var N4=u((Vdr,E4)=>{"use strict";function FD(){throw new Error("not implemented")}E4.exports=FD});var jn=u((Cdr,A4)=>{"use strict";var RD=w4(),PD=b4(),MD=N4(),Wu;RD()?Wu=PD:Wu=MD;A4.exports=Wu});var T4=u((Gdr,_4)=>{"use strict";var VD=gr(),CD=typeof Uint8Array=="function";function GD(r){return CD&&r instanceof Uint8Array||VD(r)==="[object Uint8Array]"}_4.exports=GD});var S4=u((Bdr,O4)=>{"use strict";var BD=T4();O4.exports=BD});var L4=u((jdr,I4)=>{"use strict";var jD=255;I4.exports=jD});var R4=u((Hdr,F4)=>{"use strict";var HD=typeof Uint8Array=="function"?Uint8Array:null;F4.exports=HD});var V4=u((Udr,M4)=>{"use strict";var UD=S4(),ku=L4(),P4=R4();function WD(){var r,e;if(typeof P4!="function")return!1;try{e=[1,3.14,-3.14,ku+1,ku+2],e=new P4(e),r=UD(e)&&e[0]===1&&e[1]===3&&e[2]===ku-2&&e[3]===0&&e[4]===1}catch{r=!1}return r}M4.exports=WD});var G4=u((Wdr,C4)=>{"use strict";var kD=V4();C4.exports=kD});var j4=u((kdr,B4)=>{"use strict";var XD=typeof Uint8Array=="function"?Uint8Array:void 0;B4.exports=XD});var U4=u((Xdr,H4)=>{"use strict";function DD(){throw new Error("not implemented")}H4.exports=DD});var It=u((Ddr,W4)=>{"use strict";var YD=G4(),JD=j4(),QD=U4(),Xu;YD()?Xu=JD:Xu=QD;W4.exports=Xu});var X4=u((Ydr,k4)=>{"use strict";var ZD=gr(),$D=typeof Uint8ClampedArray=="function";function KD(r){return $D&&r instanceof Uint8ClampedArray||ZD(r)==="[object Uint8ClampedArray]"}k4.exports=KD});var Y4=u((Jdr,D4)=>{"use strict";var zD=X4();D4.exports=zD});var Q4=u((Qdr,J4)=>{"use strict";var xD=typeof Uint8ClampedArray=="function"?Uint8ClampedArray:null;J4.exports=xD});var K4=u((Zdr,$4)=>{"use strict";var rY=Y4(),Z4=Q4();function eY(){var r,e;if(typeof Z4!="function")return!1;try{e=new Z4([-1,0,1,3.14,4.99,255,256]),r=rY(e)&&e[0]===0&&e[1]===0&&e[2]===1&&e[3]===3&&e[4]===5&&e[5]===255&&e[6]===255}catch{r=!1}return r}$4.exports=eY});var x4=u(($dr,z4)=>{"use strict";var tY=K4();z4.exports=tY});var ep=u((Kdr,rp)=>{"use strict";var iY=typeof Uint8ClampedArray=="function"?Uint8ClampedArray:void 0;rp.exports=iY});var ip=u((zdr,tp)=>{"use strict";function nY(){throw new Error("not implemented")}tp.exports=nY});var Hn=u((xdr,np)=>{"use strict";var aY=x4(),uY=ep(),sY=ip(),Du;aY()?Du=uY:Du=sY;np.exports=Du});var up=u((rbr,ap)=>{"use strict";var oY=gr(),vY=typeof Int8Array=="function";function fY(r){return vY&&r instanceof Int8Array||oY(r)==="[object Int8Array]"}ap.exports=fY});var op=u((ebr,sp)=>{"use strict";var lY=up();sp.exports=lY});var fp=u((tbr,vp)=>{"use strict";var cY=127;vp.exports=cY});var cp=u((ibr,lp)=>{"use strict";var pY=-128;lp.exports=pY});var mp=u((nbr,pp)=>{"use strict";var mY=typeof Int8Array=="function"?Int8Array:null;pp.exports=mY});var yp=u((abr,qp)=>{"use strict";var gY=op(),qY=fp(),yY=cp(),gp=mp();function hY(){var r,e;if(typeof gp!="function")return!1;try{e=new gp([1,3.14,-3.14,qY+1]),r=gY(e)&&e[0]===1&&e[1]===3&&e[2]===-3&&e[3]===yY}catch{r=!1}return r}qp.exports=hY});var wp=u((ubr,hp)=>{"use strict";var wY=yp();hp.exports=wY});var bp=u((sbr,dp)=>{"use strict";var dY=typeof Int8Array=="function"?Int8Array:void 0;dp.exports=dY});var Np=u((obr,Ep)=>{"use strict";function bY(){throw new Error("not implemented")}Ep.exports=bY});var Un=u((vbr,Ap)=>{"use strict";var EY=wp(),NY=bp(),AY=Np(),Yu;EY()?Yu=NY:Yu=AY;Ap.exports=Yu});var Ju=u((fbr,_p)=>{"use strict";var _Y=_e().isPrimitive;function TY(r){return _Y(r)&&r>=0}_p.exports=TY});var Qu=u((lbr,Tp)=>{"use strict";var OY=_e().isObject;function SY(r){return OY(r)&&r.valueOf()>=0}Tp.exports=SY});var Sp=u((cbr,Op)=>{"use strict";var IY=Ju(),LY=Qu();function FY(r){return IY(r)||LY(r)}Op.exports=FY});var Vi=u((pbr,Lp)=>{"use strict";var Ip=_(),Zu=Sp(),RY=Ju(),PY=Qu();Ip(Zu,"isPrimitive",RY);Ip(Zu,"isObject",PY);Lp.exports=Zu});var Rp=u((mbr,Fp)=>{"use strict";var MY=4294967295;Fp.exports=MY});var Mp=u((gbr,Pp)=>{"use strict";var VY=Nr(),CY=Rp();function GY(r){return typeof r=="object"&&r!==null&&typeof r.length=="number"&&VY(r.length)&&r.length>=0&&r.length<=CY}Pp.exports=GY});var Lt=u((qbr,Vp)=>{"use strict";var BY=Mp();Vp.exports=BY});var Gp=u((ybr,Cp)=>{"use strict";var jY=gr(),HY=typeof ArrayBuffer=="function";function UY(r){return HY&&r instanceof ArrayBuffer||jY(r)==="[object ArrayBuffer]"}Cp.exports=UY});var Wn=u((hbr,Bp)=>{"use strict";var WY=Gp();Bp.exports=WY});var $u=u((wbr,jp)=>{"use strict";function kY(r){return typeof r=="string"}jp.exports=kY});var Up=u((dbr,Hp)=>{"use strict";var XY=String.prototype.valueOf;Hp.exports=XY});var kp=u((bbr,Wp)=>{"use strict";var DY=Up();function YY(r){try{return DY.call(r),!0}catch{return!1}}Wp.exports=YY});var Ku=u((Ebr,Xp)=>{"use strict";var JY=Oi(),QY=gr(),ZY=kp(),$Y=JY();function KY(r){return typeof r=="object"?r instanceof String?!0:$Y?ZY(r):QY(r)==="[object String]":!1}Xp.exports=KY});var Yp=u((Nbr,Dp)=>{"use strict";var zY=$u(),xY=Ku();function rJ(r){return zY(r)||xY(r)}Dp.exports=rJ});var Ft=u((Abr,Qp)=>{"use strict";var Jp=_(),zu=Yp(),eJ=$u(),tJ=Ku();Jp(zu,"isPrimitive",eJ);Jp(zu,"isObject",tJ);Qp.exports=zu});var kn=u((_br,$p)=>{"use strict";var Zp=_(),xu=qu(),rs=Ft(),iJ=xu(rs.isPrimitive),nJ=xu(rs.isObject),es=xu(rs);Zp(es,"primitives",iJ);Zp(es,"objects",nJ);$p.exports=es});var zp=u((Tbr,Kp)=>{"use strict";var aJ=Ti();function uJ(r,e,t){aJ(r,e,{configurable:!1,enumerable:!0,writable:!1,value:t})}Kp.exports=uJ});var ts=u((Obr,xp)=>{"use strict";var sJ=zp();xp.exports=sJ});var e5=u((Sbr,r5)=>{"use strict";function oJ(){var r=""+this.re;return this.im<0?r+=" - "+-this.im:r+=" + "+this.im,r+="i",r}r5.exports=oJ});var i5=u((Ibr,t5)=>{"use strict";function vJ(){var r={};return r.type="Complex128",r.re=this.re,r.im=this.im,r}t5.exports=vJ});var o5=u((Lbr,s5)=>{"use strict";var n5=Hr().isPrimitive,a5=ts(),Zt=_(),u5=k(),fJ=e5(),lJ=i5();function $e(r,e){if(!(this instanceof $e))throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");if(!n5(r))throw new TypeError(u5("invalid argument. Real component must be a number. Value: `%s`.",r));if(!n5(e))throw new TypeError(u5("invalid argument. Imaginary component must be a number. Value: `%s`.",e));return a5(this,"re",r),a5(this,"im",e),this}Zt($e,"name","Complex128");Zt($e,"BYTES_PER_ELEMENT",8);Zt($e.prototype,"BYTES_PER_ELEMENT",8);Zt($e.prototype,"byteLength",16);Zt($e.prototype,"toString",fJ);Zt($e.prototype,"toJSON",lJ);s5.exports=$e});var is=u((Fbr,v5)=>{"use strict";var cJ=o5();v5.exports=cJ});var l5=u((Rbr,f5)=>{"use strict";var pJ=typeof Math.fround=="function"?Math.fround:null;f5.exports=pJ});var m5=u((Pbr,p5)=>{"use strict";var mJ=St(),c5=new mJ(1);function gJ(r){return c5[0]=r,c5[0]}p5.exports=gJ});var y5=u((Mbr,q5)=>{"use strict";var g5=l5(),qJ=m5(),ns;typeof g5=="function"?ns=g5:ns=qJ;q5.exports=ns});var w5=u((Vbr,h5)=>{"use strict";function yJ(){var r=""+this.re;return this.im<0?r+=" - "+-this.im:r+=" + "+this.im,r+="i",r}h5.exports=yJ});var b5=u((Cbr,d5)=>{"use strict";function hJ(){var r={};return r.type="Complex64",r.re=this.re,r.im=this.im,r}d5.exports=hJ});var O5=u((Gbr,T5)=>{"use strict";var E5=Hr().isPrimitive,N5=ts(),$t=_(),A5=y5(),_5=k(),wJ=w5(),dJ=b5();function Ke(r,e){if(!(this instanceof Ke))throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");if(!E5(r))throw new TypeError(_5("invalid argument. Real component must be a number. Value: `%s`.",r));if(!E5(e))throw new TypeError(_5("invalid argument. Imaginary component must be a number. Value: `%s`.",e));return N5(this,"re",A5(r)),N5(this,"im",A5(e)),this}$t(Ke,"name","Complex64");$t(Ke,"BYTES_PER_ELEMENT",4);$t(Ke.prototype,"BYTES_PER_ELEMENT",4);$t(Ke.prototype,"byteLength",8);$t(Ke.prototype,"toString",wJ);$t(Ke.prototype,"toJSON",dJ);T5.exports=Ke});var as=u((Bbr,S5)=>{"use strict";var bJ=O5();S5.exports=bJ});var L5=u((jbr,I5)=>{"use strict";var EJ=is(),NJ=as();function AJ(r){return r instanceof EJ||r instanceof NJ?!0:typeof r=="object"&&r!==null&&typeof r.re=="number"&&typeof r.im=="number"}I5.exports=AJ});var Te=u((Hbr,F5)=>{"use strict";var _J=L5();F5.exports=_J});var P5=u((Ubr,R5)=>{"use strict";var TJ=Nr();function OJ(r){return TJ(r/2)}R5.exports=OJ});var Xn=u((Wbr,M5)=>{"use strict";var SJ=P5();M5.exports=SJ});var C5=u((kbr,V5)=>{"use strict";var IJ=8;function LJ(r){return typeof r=="object"&&r!==null&&r.constructor.name==="Complex64Array"&&r.BYTES_PER_ELEMENT===IJ}V5.exports=LJ});var us=u((Xbr,G5)=>{"use strict";var FJ=C5();G5.exports=FJ});var j5=u((Dbr,B5)=>{"use strict";var RJ=16;function PJ(r){return typeof r=="object"&&r!==null&&r.constructor.name==="Complex128Array"&&r.BYTES_PER_ELEMENT===RJ}B5.exports=PJ});var ss=u((Ybr,H5)=>{"use strict";var MJ=j5();H5.exports=MJ});var W5=u((Jbr,U5)=>{"use strict";var VJ=sr(),Dn=Pn();function CJ(){return typeof Dn=="function"&&typeof Dn("foo")=="symbol"&&VJ(Dn,"iterator")&&typeof Dn.iterator=="symbol"}U5.exports=CJ});var Ci=u((Qbr,k5)=>{"use strict";var GJ=W5();k5.exports=GJ});var D5=u((Zbr,X5)=>{"use strict";var BJ=Ci(),jJ=BJ()?Symbol.iterator:null;X5.exports=jJ});var Yn=u(($br,Y5)=>{"use strict";var HJ=D5();Y5.exports=HJ});var Q5=u((Kbr,J5)=>{"use strict";function UJ(r){return r.re}J5.exports=UJ});var Gi=u((zbr,Z5)=>{"use strict";var WJ=Q5();Z5.exports=WJ});var K5=u((xbr,$5)=>{"use strict";function kJ(r){return r.im}$5.exports=kJ});var Bi=u((rEr,z5)=>{"use strict";var XJ=K5();z5.exports=XJ});var r7=u((eEr,x5)=>{"use strict";var DJ=St();function YJ(r,e){return new DJ(r.buffer,r.byteOffset+r.BYTES_PER_ELEMENT*e,2*(r.length-e))}x5.exports=YJ});var Jn=u((tEr,e7)=>{"use strict";var JJ=r7();e7.exports=JJ});var i7=u((iEr,t7)=>{"use strict";var QJ=Ar();function ZJ(r,e){return new QJ(r.buffer,r.byteOffset+r.BYTES_PER_ELEMENT*e,2*(r.length-e))}t7.exports=ZJ});var Qn=u((nEr,n7)=>{"use strict";var $J=i7();n7.exports=$J});var u7=u((aEr,a7)=>{"use strict";var KJ=Lt(),zJ=Te(),xJ=Gi(),rQ=Bi(),eQ=k();function tQ(r){var e,t,i;for(e=[];t=r.next(),!t.done;)if(i=t.value,KJ(i)&&i.length>=2)e.push(i[0],i[1]);else if(zJ(i))e.push(xJ(i),rQ(i));else return new TypeError(eQ("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",i));return e}a7.exports=tQ});var o7=u((uEr,s7)=>{"use strict";var iQ=Lt(),nQ=Te(),aQ=Gi(),uQ=Bi(),sQ=k();function oQ(r,e,t){var i,n,a,s;for(i=[],s=-1;n=r.next(),!n.done;)if(s+=1,a=e.call(t,n.value,s),iQ(a)&&a.length>=2)i.push(a[0],a[1]);else if(nQ(a))i.push(aQ(a),uQ(a));else return new TypeError(sQ("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",a));return i}s7.exports=oQ});var f7=u((sEr,v7)=>{"use strict";var vQ=Te(),fQ=Gi(),lQ=Bi();function cQ(r,e){var t,i,n,a;for(t=e.length,a=0,n=0;n<t;n++){if(i=e[n],!vQ(i))return null;r[a]=fQ(i),r[a+1]=lQ(i),a+=2}return r}v7.exports=cQ});var y7=u((oEr,q7)=>{"use strict";var ji=Vi().isPrimitive,os=Lt(),vs=Jt(),l7=Wn(),fs=Ii(),pQ=Tt(),mQ=kn().primitives,c7=Ft().isPrimitive,lr=fr(),Dr=Te(),Zn=Xn(),Rr=Nr(),gQ=us(),qQ=ss(),yQ=Ci(),ve=Yn(),C=_(),$n=hr(),Xr=St(),hQ=as(),S=k(),ee=Gi(),te=Bi(),wQ=ir(),dQ=Jn(),bQ=Qn(),EQ=Ri(),NQ=Pi(),p7=u7(),AQ=o7(),_Q=f7(),Ur=Xr.BYTES_PER_ELEMENT*2,m7=yQ();function J(r){return r instanceof R||typeof r=="object"&&r!==null&&(r.constructor.name==="Complex64Array"||r.constructor.name==="Complex128Array")&&typeof r._length=="number"&&typeof r._buffer=="object"}function g7(r){return r===R||r.name==="Complex128Array"}function ur(r,e){return e*=2,new hQ(r[e],r[e+1])}function R(){var r,e,t,i;if(e=arguments.length,!(this instanceof R))return e===0?new R:e===1?new R(arguments[0]):e===2?new R(arguments[0],arguments[1]):new R(arguments[0],arguments[1],arguments[2]);if(e===0)t=new Xr(0);else if(e===1)if(ji(arguments[0]))t=new Xr(arguments[0]*2);else if(vs(arguments[0]))if(t=arguments[0],i=t.length,i&&pQ(t)&&Dr(t[0])){if(t=_Q(new Xr(i*2),t),t===null){if(!Zn(i))throw new RangeError(S("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Xr(arguments[0])}}else{if(gQ(t))t=dQ(t,0);else if(qQ(t))t=bQ(t,0);else if(!Zn(i))throw new RangeError(S("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Xr(t)}else if(l7(arguments[0])){if(t=arguments[0],!Rr(t.byteLength/Ur))throw new RangeError(S("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.",Ur,t.byteLength));t=new Xr(t)}else if(fs(arguments[0])){if(t=arguments[0],m7===!1)throw new TypeError(S("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.",t));if(!lr(t[ve]))throw new TypeError(S("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=t[ve](),!lr(t.next))throw new TypeError(S("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=p7(t),t instanceof Error)throw t;t=new Xr(t)}else throw new TypeError(S("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",arguments[0]));else{if(t=arguments[0],!l7(t))throw new TypeError(S("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.",t));if(r=arguments[1],!ji(r))throw new TypeError(S("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.",r));if(!Rr(r/Ur))throw new RangeError(S("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.",Ur,r));if(e===2){if(i=t.byteLength-r,!Rr(i/Ur))throw new RangeError(S("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.",Ur,i));t=new Xr(t,r)}else{if(i=arguments[2],!ji(i))throw new TypeError(S("invalid argument. Length must be a nonnegative integer. Value: `%s`.",i));if(i*Ur>t.byteLength-r)throw new RangeError(S("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.",i*Ur));t=new Xr(t,r,i*2)}}return C(this,"_buffer",t),C(this,"_length",t.length/2),this}C(R,"BYTES_PER_ELEMENT",Ur);C(R,"name","Complex64Array");C(R,"from",function(e){var t,i,n,a,s,o,v,f,l,c,p,m;if(!lr(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!g7(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(i=arguments.length,i>1){if(n=arguments[1],!lr(n))throw new TypeError(S("invalid argument. Second argument must be a function. Value: `%s`.",n));i>2&&(t=arguments[2])}if(J(e)){if(f=e.length,n){for(a=new this(f),s=a._buffer,m=0,p=0;p<f;p++){if(c=n.call(t,e.get(p),p),Dr(c))s[m]=ee(c),s[m+1]=te(c);else if(os(c)&&c.length>=2)s[m]=c[0],s[m+1]=c[1];else throw new TypeError(S("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));m+=2}return a}return new this(e)}if(vs(e)){if(n){for(f=e.length,e.get&&e.set?v=NQ("default"):v=EQ("default"),p=0;p<f;p++)if(!Dr(v(e,p))){l=!0;break}if(l){if(!Zn(f))throw new RangeError(S("invalid argument. First argument must have a length which is a multiple of %u. Length: `%u`.",2,f));for(a=new this(f/2),s=a._buffer,p=0;p<f;p++)s[p]=n.call(t,v(e,p),p);return a}for(a=new this(f),s=a._buffer,m=0,p=0;p<f;p++){if(c=n.call(t,v(e,p),p),Dr(c))s[m]=ee(c),s[m+1]=te(c);else if(os(c)&&c.length>=2)s[m]=c[0],s[m+1]=c[1];else throw new TypeError(S("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));m+=2}return a}return new this(e)}if(fs(e)&&m7&&lr(e[ve])){if(s=e[ve](),!lr(s.next))throw new TypeError(S("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e));if(n?o=AQ(s,n,t):o=p7(s),o instanceof Error)throw o;for(f=o.length/2,a=new this(f),s=a._buffer,p=0;p<f;p++)s[p]=o[p];return a}throw new TypeError(S("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e))});C(R,"of",function(){var e,t;if(!lr(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!g7(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);return new this(e)});C(R.prototype,"at",function(e){if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Rr(e))throw new TypeError(S("invalid argument. Must provide an integer. Value: `%s`.",e));if(e<0&&(e+=this._length),!(e<0||e>=this._length))return ur(this._buffer,e)});$n(R.prototype,"buffer",function(){return this._buffer.buffer});$n(R.prototype,"byteLength",function(){return this._buffer.byteLength});$n(R.prototype,"byteOffset",function(){return this._buffer.byteOffset});C(R.prototype,"BYTES_PER_ELEMENT",R.BYTES_PER_ELEMENT);C(R.prototype,"copyWithin",function(e,t){if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return arguments.length===2?this._buffer.copyWithin(e*2,t*2):this._buffer.copyWithin(e*2,t*2,arguments[2]*2),this});C(R.prototype,"entries",function(){var e,t,i,n,a,s;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return e=this,n=this._buffer,i=this._length,s=-1,t={},C(t,"next",o),C(t,"return",v),ve&&C(t,ve,f),t;function o(){return s+=1,a||s>=i?{done:!0}:{value:[s,ur(n,s)],done:!1}}function v(l){return a=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return e.entries()}});C(R.prototype,"every",function(e,t){var i,n;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(!e.call(t,ur(i,n),n,this))return!1;return!0});C(R.prototype,"fill",function(e,t,i){var n,a,s,o,v,f;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Dr(e))throw new TypeError(S("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(n=this._buffer,a=this._length,arguments.length>1){if(!Rr(t))throw new TypeError(S("invalid argument. Second argument must be an integer. Value: `%s`.",t));if(t<0&&(t+=a,t<0&&(t=0)),arguments.length>2){if(!Rr(i))throw new TypeError(S("invalid argument. Third argument must be an integer. Value: `%s`.",i));i<0&&(i+=a,i<0&&(i=0)),i>a&&(i=a)}else i=a}else t=0,i=a;for(o=ee(e),v=te(e),f=t;f<i;f++)s=2*f,n[s]=o,n[s+1]=v;return this});C(R.prototype,"filter",function(e,t){var i,n,a,s;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=[],a=0;a<this._length;a++)s=ur(i,a),e.call(t,s,a,this)&&n.push(s);return new this.constructor(n)});C(R.prototype,"find",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=ur(i,n),e.call(t,a,n,this))return a});C(R.prototype,"findIndex",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=ur(i,n),e.call(t,a,n,this))return n;return-1});C(R.prototype,"findLast",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=ur(i,n),e.call(t,a,n,this))return a});C(R.prototype,"findLastIndex",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=ur(i,n),e.call(t,a,n,this))return n;return-1});C(R.prototype,"forEach",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)a=ur(i,n),e.call(t,a,n,this)});C(R.prototype,"get",function(e){if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!ji(e))throw new TypeError(S("invalid argument. Must provide a nonnegative integer. Value: `%s`.",e));if(!(e>=this._length))return ur(this._buffer,e)});C(R.prototype,"includes",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Dr(e))throw new TypeError(S("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!Rr(t))throw new TypeError(S("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=ee(e),s=te(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return!0;return!1});C(R.prototype,"indexOf",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Dr(e))throw new TypeError(S("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!Rr(t))throw new TypeError(S("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=ee(e),s=te(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});C(R.prototype,"join",function(e){var t,i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=",";else if(c7(e))n=e;else throw new TypeError(S("invalid argument. First argument must be a string. Value: `%s`.",e));for(t=[],i=this._buffer,a=0;a<this._length;a++)t.push(ur(i,a).toString());return t.join(n)});C(R.prototype,"keys",function(){var e,t,i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return e=this,i=this._length,a=-1,t={},C(t,"next",s),C(t,"return",o),ve&&C(t,ve,v),t;function s(){return a+=1,n||a>=i?{done:!0}:{value:a,done:!1}}function o(f){return n=!0,arguments.length?{value:f,done:!0}:{done:!0}}function v(){return e.keys()}});C(R.prototype,"lastIndexOf",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Dr(e))throw new TypeError(S("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!Rr(t))throw new TypeError(S("invalid argument. Second argument must be an integer. Value: `%s`.",t));t>=this._length?t=this._length-1:t<0&&(t+=this._length)}else t=this._length-1;for(a=ee(e),s=te(e),i=this._buffer,o=t;o>=0;o--)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});$n(R.prototype,"length",function(){return this._length});C(R.prototype,"map",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(n=this._buffer,a=new this.constructor(this._length),i=a._buffer,s=0;s<this._length;s++)if(o=e.call(t,ur(n,s),s,this),Dr(o))i[2*s]=ee(o),i[2*s+1]=te(o);else if(os(o)&&o.length===2)i[2*s]=o[0],i[2*s+1]=o[1];else throw new TypeError(S("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",o));return a});C(R.prototype,"reduce",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=0;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=ur(i,0),o=1}for(;o<a;o++)s=ur(i,o),n=e(n,s,o,this);return n});C(R.prototype,"reduceRight",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=a-1;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=ur(i,a-1),o=a-2}for(;o>=0;o--)s=ur(i,o),n=e(n,s,o,this);return n});C(R.prototype,"reverse",function(){var e,t,i,n,a,s;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,e=this._buffer,n=wQ(i/2),a=0;a<n;a++)s=i-a-1,t=e[2*a],e[2*a]=e[2*s],e[2*s]=t,t=e[2*a+1],e[2*a+1]=e[2*s+1],e[2*s+1]=t;return this});C(R.prototype,"set",function(e){var t,i,n,a,s,o,v,f,l;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,arguments.length>1){if(i=arguments[1],!ji(i))throw new TypeError(S("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.",i))}else i=0;if(Dr(e)){if(i>=this._length)throw new RangeError(S("invalid argument. Index argument is out-of-bounds. Value: `%u`.",i));i*=2,n[i]=ee(e),n[i+1]=te(e);return}if(J(e)){if(o=e._length,i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e._buffer,l=n.byteOffset+i*Ur,t.buffer===n.buffer&&t.byteOffset<l&&t.byteOffset+t.byteLength>l){for(a=new Xr(t.length),f=0;f<t.length;f++)a[f]=t[f];t=a}for(i*=2,l=0,f=0;f<o;f++)n[i]=t[l],n[i+1]=t[l+1],i+=2,l+=2;return}if(vs(e)){for(o=e.length,f=0;f<o;f++)if(!Dr(e[f])){s=!0;break}if(s){if(!Zn(o))throw new RangeError(S("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",o));if(i+o/2>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e,l=n.byteOffset+i*Ur,t.buffer===n.buffer&&t.byteOffset<l&&t.byteOffset+t.byteLength>l){for(a=new Xr(o),f=0;f<o;f++)a[f]=t[f];t=a}for(i*=2,o/=2,l=0,f=0;f<o;f++)n[i]=t[l],n[i+1]=t[l+1],i+=2,l+=2;return}if(i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");for(i*=2,f=0;f<o;f++)v=e[f],n[i]=ee(v),n[i+1]=te(v),i+=2;return}throw new TypeError(S("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.",e))});C(R.prototype,"slice",function(e,t){var i,n,a,s,o,v,f;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(o=this._buffer,v=this._length,arguments.length===0)e=0,t=v;else{if(!Rr(e))throw new TypeError(S("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=v,e<0&&(e=0)),arguments.length===1)t=v;else{if(!Rr(t))throw new TypeError(S("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=v,t<0&&(t=0)):t>v&&(t=v)}}for(e<t?i=t-e:i=0,a=new this.constructor(i),n=a._buffer,f=0;f<i;f++)s=2*(f+e),n[2*f]=o[s],n[2*f+1]=o[s+1];return a});C(R.prototype,"some",function(e,t){var i,n;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(e.call(t,ur(i,n),n,this))return!0;return!1});C(R.prototype,"sort",function(e){var t,i,n,a,s;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(ur(i,a));for(t.sort(e),a=0;a<n;a++)s=2*a,i[s]=ee(t[a]),i[s+1]=te(t[a]);return this});C(R.prototype,"subarray",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,a=this._length,arguments.length===0)e=0,t=a;else{if(!Rr(e))throw new TypeError(S("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=a,e<0&&(e=0)),arguments.length===1)t=a;else{if(!Rr(t))throw new TypeError(S("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=a,t<0&&(t=0)):t>a&&(t=a)}}return e>=a?(a=0,i=n.byteLength):e>=t?(a=0,i=n.byteOffset+e*Ur):(a=t-e,i=n.byteOffset+e*Ur),new this.constructor(n.buffer,i,a<0?0:a)});C(R.prototype,"toLocaleString",function(e,t){var i,n,a,s,o;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=[];else if(c7(e)||mQ(e))n=e;else throw new TypeError(S("invalid argument. First argument must be a string or an array of strings. Value: `%s`.",e));if(arguments.length<2)i={};else if(fs(t))i=t;else throw new TypeError(S("invalid argument. Options argument must be an object. Value: `%s`.",t));for(s=this._buffer,a=[],o=0;o<this._length;o++)a.push(ur(s,o).toLocaleString(n,i));return a.join(",")});C(R.prototype,"toReversed",function(){var e,t,i,n,a,s;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,t=new this.constructor(i),n=this._buffer,e=t._buffer,a=0;a<i;a++)s=i-a-1,e[2*a]=n[2*s],e[2*a+1]=n[2*s+1];return t});C(R.prototype,"toSorted",function(e){var t,i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!lr(e))throw new TypeError(S("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(ur(i,a));return t.sort(e),new R(t)});C(R.prototype,"toString",function(){var e,t,i;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=this._buffer,i=0;i<this._length;i++)e.push(ur(t,i).toString());return e.join(",")});C(R.prototype,"values",function(){var e,t,i,n,a,s;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return t=this,a=this._buffer,i=this._length,s=-1,e={},C(e,"next",o),C(e,"return",v),ve&&C(e,ve,f),e;function o(){return s+=1,n||s>=i?{done:!0}:{value:ur(a,s),done:!1}}function v(l){return n=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return t.values()}});C(R.prototype,"with",function(e,t){var i,n,a;if(!J(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Rr(e))throw new TypeError(S("invalid argument. First argument must be an integer. Value: `%s`.",e));if(a=this._length,e<0&&(e+=a),e<0||e>=a)throw new RangeError(S("invalid argument. Index argument is out-of-bounds. Value: `%s`.",e));if(!Dr(t))throw new TypeError(S("invalid argument. Second argument must be a complex number. Value: `%s`.",t));return n=new this.constructor(this._buffer),i=n._buffer,i[2*e]=ee(t),i[2*e+1]=te(t),n});q7.exports=R});var Kn=u((vEr,h7)=>{"use strict";var TQ=y7();h7.exports=TQ});var d7=u((fEr,w7)=>{"use strict";function OQ(r){return r.re}w7.exports=OQ});var Hi=u((lEr,b7)=>{"use strict";var SQ=d7();b7.exports=SQ});var N7=u((cEr,E7)=>{"use strict";function IQ(r){return r.im}E7.exports=IQ});var Ui=u((pEr,A7)=>{"use strict";var LQ=N7();A7.exports=LQ});var T7=u((mEr,_7)=>{"use strict";var FQ=Lt(),RQ=Te(),PQ=k(),MQ=Hi(),VQ=Ui();function CQ(r){var e,t,i;for(e=[];t=r.next(),!t.done;)if(i=t.value,FQ(i)&&i.length>=2)e.push(i[0],i[1]);else if(RQ(i))e.push(MQ(i),VQ(i));else return new TypeError(PQ("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",i));return e}_7.exports=CQ});var S7=u((gEr,O7)=>{"use strict";var GQ=Lt(),BQ=Te(),jQ=k(),HQ=Hi(),UQ=Ui();function WQ(r,e,t){var i,n,a,s;for(i=[],s=-1;n=r.next(),!n.done;)if(s+=1,a=e.call(t,n.value,s),GQ(a)&&a.length>=2)i.push(a[0],a[1]);else if(BQ(a))i.push(HQ(a),UQ(a));else return new TypeError(jQ("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",a));return i}O7.exports=WQ});var L7=u((qEr,I7)=>{"use strict";var kQ=Te(),XQ=Hi(),DQ=Ui();function YQ(r,e){var t,i,n,a;for(t=e.length,a=0,n=0;n<t;n++){if(i=e[n],!kQ(i))return null;r[a]=XQ(i),r[a+1]=DQ(i),a+=2}return r}I7.exports=YQ});var B7=u((yEr,G7)=>{"use strict";var Wi=Vi().isPrimitive,ls=Lt(),cs=Jt(),F7=Wn(),ps=Ii(),JQ=Tt(),QQ=kn().primitives,R7=Ft(),cr=fr(),Jr=Te(),zn=Xn(),Pr=Nr(),ZQ=us(),$Q=ss(),KQ=Ci(),fe=Yn(),G=_(),xn=hr(),Yr=Ar(),P7=is(),ie=Hi(),ne=Ui(),zQ=ir(),xQ=Jn(),rZ=Qn(),eZ=Ri(),tZ=Pi(),I=k(),M7=T7(),iZ=S7(),nZ=L7(),Wr=Yr.BYTES_PER_ELEMENT*2,V7=KQ();function Q(r){return r instanceof P||typeof r=="object"&&r!==null&&(r.constructor.name==="Complex64Array"||r.constructor.name==="Complex128Array")&&typeof r._length=="number"&&typeof r._buffer=="object"}function C7(r){return r===P||r.name==="Complex64Array"}function or(r,e){return e*=2,new P7(r[e],r[e+1])}function P(){var r,e,t,i;if(e=arguments.length,!(this instanceof P))return e===0?new P:e===1?new P(arguments[0]):e===2?new P(arguments[0],arguments[1]):new P(arguments[0],arguments[1],arguments[2]);if(e===0)t=new Yr(0);else if(e===1)if(Wi(arguments[0]))t=new Yr(arguments[0]*2);else if(cs(arguments[0]))if(t=arguments[0],i=t.length,i&&JQ(t)&&Jr(t[0])){if(t=nZ(new Yr(i*2),t),t===null){if(!zn(i))throw new RangeError(I("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Yr(arguments[0])}}else{if(ZQ(t))t=xQ(t,0);else if($Q(t))t=rZ(t,0);else if(!zn(i))throw new RangeError(I("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Yr(t)}else if(F7(arguments[0])){if(t=arguments[0],!Pr(t.byteLength/Wr))throw new RangeError(I("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.",Wr,t.byteLength));t=new Yr(t)}else if(ps(arguments[0])){if(t=arguments[0],V7===!1)throw new TypeError(I("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.",t));if(!cr(t[fe]))throw new TypeError(I("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=t[fe](),!cr(t.next))throw new TypeError(I("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=M7(t),t instanceof Error)throw t;t=new Yr(t)}else throw new TypeError(I("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",arguments[0]));else{if(t=arguments[0],!F7(t))throw new TypeError(I("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.",t));if(r=arguments[1],!Wi(r))throw new TypeError(I("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.",r));if(!Pr(r/Wr))throw new RangeError(I("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.",Wr,r));if(e===2){if(i=t.byteLength-r,!Pr(i/Wr))throw new RangeError(I("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.",Wr,i));t=new Yr(t,r)}else{if(i=arguments[2],!Wi(i))throw new TypeError(I("invalid argument. Length must be a nonnegative integer. Value: `%s`.",i));if(i*Wr>t.byteLength-r)throw new RangeError(I("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.",i*Wr));t=new Yr(t,r,i*2)}}return G(this,"_buffer",t),G(this,"_length",t.length/2),this}G(P,"BYTES_PER_ELEMENT",Wr);G(P,"name","Complex128Array");G(P,"from",function(e){var t,i,n,a,s,o,v,f,l,c,p,m;if(!cr(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!C7(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(i=arguments.length,i>1){if(n=arguments[1],!cr(n))throw new TypeError(I("invalid argument. Second argument must be a function. Value: `%s`.",n));i>2&&(t=arguments[2])}if(Q(e)){if(f=e.length,n){for(a=new this(f),s=a._buffer,m=0,p=0;p<f;p++){if(c=n.call(t,e.get(p),p),Jr(c))s[m]=ie(c),s[m+1]=ne(c);else if(ls(c)&&c.length>=2)s[m]=c[0],s[m+1]=c[1];else throw new TypeError(I("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));m+=2}return a}return new this(e)}if(cs(e)){if(n){for(f=e.length,e.get&&e.set?v=tZ("default"):v=eZ("default"),p=0;p<f;p++)if(!Jr(v(e,p))){l=!0;break}if(l){if(!zn(f))throw new RangeError(I("invalid argument. First argument must have a length which is a multiple of two. Length: `%u`.",f));for(a=new this(f/2),s=a._buffer,p=0;p<f;p++)s[p]=n.call(t,v(e,p),p);return a}for(a=new this(f),s=a._buffer,m=0,p=0;p<f;p++){if(c=n.call(t,v(e,p),p),Jr(c))s[m]=ie(c),s[m+1]=ne(c);else if(ls(c)&&c.length>=2)s[m]=c[0],s[m+1]=c[1];else throw new TypeError(I("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));m+=2}return a}return new this(e)}if(ps(e)&&V7&&cr(e[fe])){if(s=e[fe](),!cr(s.next))throw new TypeError(I("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e));if(n?o=iZ(s,n,t):o=M7(s),o instanceof Error)throw o;for(f=o.length/2,a=new this(f),s=a._buffer,p=0;p<f;p++)s[p]=o[p];return a}throw new TypeError(I("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e))});G(P,"of",function(){var e,t;if(!cr(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!C7(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);return new this(e)});G(P.prototype,"at",function(e){if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Pr(e))throw new TypeError(I("invalid argument. Must provide an integer. Value: `%s`.",e));if(e<0&&(e+=this._length),!(e<0||e>=this._length))return or(this._buffer,e)});xn(P.prototype,"buffer",function(){return this._buffer.buffer});xn(P.prototype,"byteLength",function(){return this._buffer.byteLength});xn(P.prototype,"byteOffset",function(){return this._buffer.byteOffset});G(P.prototype,"BYTES_PER_ELEMENT",P.BYTES_PER_ELEMENT);G(P.prototype,"copyWithin",function(e,t){if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return arguments.length===2?this._buffer.copyWithin(e*2,t*2):this._buffer.copyWithin(e*2,t*2,arguments[2]*2),this});G(P.prototype,"entries",function(){var e,t,i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return t=this,e=this._buffer,n=this._length,s=-1,o=-2,i={},G(i,"next",v),G(i,"return",f),fe&&G(i,fe,l),i;function v(){var c;return s+=1,a||s>=n?{done:!0}:(o+=2,c=new P7(e[o],e[o+1]),{value:[s,c],done:!1})}function f(c){return a=!0,arguments.length?{value:c,done:!0}:{done:!0}}function l(){return t.entries()}});G(P.prototype,"every",function(e,t){var i,n;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(!e.call(t,or(i,n),n,this))return!1;return!0});G(P.prototype,"fill",function(e,t,i){var n,a,s,o,v,f;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Jr(e))throw new TypeError(I("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(n=this._buffer,a=this._length,arguments.length>1){if(!Pr(t))throw new TypeError(I("invalid argument. Second argument must be an integer. Value: `%s`.",t));if(t<0&&(t+=a,t<0&&(t=0)),arguments.length>2){if(!Pr(i))throw new TypeError(I("invalid argument. Third argument must be an integer. Value: `%s`.",i));i<0&&(i+=a,i<0&&(i=0)),i>a&&(i=a)}else i=a}else t=0,i=a;for(o=ie(e),v=ne(e),f=t;f<i;f++)s=2*f,n[s]=o,n[s+1]=v;return this});G(P.prototype,"filter",function(e,t){var i,n,a,s;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=[],a=0;a<this._length;a++)s=or(i,a),e.call(t,s,a,this)&&n.push(s);return new this.constructor(n)});G(P.prototype,"find",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=or(i,n),e.call(t,a,n,this))return a});G(P.prototype,"findIndex",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=or(i,n),e.call(t,a,n,this))return n;return-1});G(P.prototype,"findLast",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=or(i,n),e.call(t,a,n,this))return a});G(P.prototype,"findLastIndex",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=or(i,n),e.call(t,a,n,this))return n;return-1});G(P.prototype,"forEach",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)a=or(i,n),e.call(t,a,n,this)});G(P.prototype,"get",function(e){if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Wi(e))throw new TypeError(I("invalid argument. Must provide a nonnegative integer. Value: `%s`.",e));if(!(e>=this._length))return or(this._buffer,e)});xn(P.prototype,"length",function(){return this._length});G(P.prototype,"includes",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Jr(e))throw new TypeError(I("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!Pr(t))throw new TypeError(I("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=ie(e),s=ne(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return!0;return!1});G(P.prototype,"indexOf",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Jr(e))throw new TypeError(I("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!Pr(t))throw new TypeError(I("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=ie(e),s=ne(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});G(P.prototype,"join",function(e){var t,i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=",";else if(R7(e))n=e;else throw new TypeError(I("invalid argument. First argument must be a string. Value: `%s`.",e));for(t=[],i=this._buffer,a=0;a<this._length;a++)t.push(or(i,a).toString());return t.join(n)});G(P.prototype,"keys",function(){var e,t,i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return e=this,i=this._length,a=-1,t={},G(t,"next",s),G(t,"return",o),fe&&G(t,fe,v),t;function s(){return a+=1,n||a>=i?{done:!0}:{value:a,done:!1}}function o(f){return n=!0,arguments.length?{value:f,done:!0}:{done:!0}}function v(){return e.keys()}});G(P.prototype,"lastIndexOf",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Jr(e))throw new TypeError(I("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!Pr(t))throw new TypeError(I("invalid argument. Second argument must be an integer. Value: `%s`.",t));t>=this._length?t=this._length-1:t<0&&(t+=this._length)}else t=this._length-1;for(a=ie(e),s=ne(e),i=this._buffer,o=t;o>=0;o--)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});G(P.prototype,"map",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(n=this._buffer,a=new this.constructor(this._length),i=a._buffer,s=0;s<this._length;s++)if(o=e.call(t,or(n,s),s,this),Jr(o))i[2*s]=ie(o),i[2*s+1]=ne(o);else if(ls(o)&&o.length===2)i[2*s]=o[0],i[2*s+1]=o[1];else throw new TypeError(I("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",o));return a});G(P.prototype,"reduce",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=0;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=or(i,0),o=1}for(;o<a;o++)s=or(i,o),n=e(n,s,o,this);return n});G(P.prototype,"reduceRight",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=a-1;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=or(i,a-1),o=a-2}for(;o>=0;o--)s=or(i,o),n=e(n,s,o,this);return n});G(P.prototype,"reverse",function(){var e,t,i,n,a,s;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,e=this._buffer,n=zQ(i/2),a=0;a<n;a++)s=i-a-1,t=e[2*a],e[2*a]=e[2*s],e[2*s]=t,t=e[2*a+1],e[2*a+1]=e[2*s+1],e[2*s+1]=t;return this});G(P.prototype,"set",function(e){var t,i,n,a,s,o,v,f,l;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,arguments.length>1){if(i=arguments[1],!Wi(i))throw new TypeError(I("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.",i))}else i=0;if(Jr(e)){if(i>=this._length)throw new RangeError(I("invalid argument. Index argument is out-of-bounds. Value: `%u`.",i));i*=2,n[i]=ie(e),n[i+1]=ne(e);return}if(Q(e)){if(o=e._length,i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e._buffer,l=n.byteOffset+i*Wr,t.buffer===n.buffer&&t.byteOffset<l&&t.byteOffset+t.byteLength>l){for(a=new Yr(t.length),f=0;f<t.length;f++)a[f]=t[f];t=a}for(i*=2,l=0,f=0;f<o;f++)n[i]=t[l],n[i+1]=t[l+1],i+=2,l+=2;return}if(cs(e)){for(o=e.length,f=0;f<o;f++)if(!Jr(e[f])){s=!0;break}if(s){if(!zn(o))throw new RangeError(I("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",o));if(i+o/2>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e,l=n.byteOffset+i*Wr,t.buffer===n.buffer&&t.byteOffset<l&&t.byteOffset+t.byteLength>l){for(a=new Yr(o),f=0;f<o;f++)a[f]=t[f];t=a}for(i*=2,o/=2,l=0,f=0;f<o;f++)n[i]=t[l],n[i+1]=t[l+1],i+=2,l+=2;return}if(i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");for(i*=2,f=0;f<o;f++)v=e[f],n[i]=ie(v),n[i+1]=ne(v),i+=2;return}throw new TypeError(I("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.",e))});G(P.prototype,"slice",function(e,t){var i,n,a,s,o,v,f;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(o=this._buffer,v=this._length,arguments.length===0)e=0,t=v;else{if(!Pr(e))throw new TypeError(I("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=v,e<0&&(e=0)),arguments.length===1)t=v;else{if(!Pr(t))throw new TypeError(I("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=v,t<0&&(t=0)):t>v&&(t=v)}}for(e<t?i=t-e:i=0,a=new this.constructor(i),n=a._buffer,f=0;f<i;f++)s=2*(f+e),n[2*f]=o[s],n[2*f+1]=o[s+1];return a});G(P.prototype,"some",function(e,t){var i,n;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(e.call(t,or(i,n),n,this))return!0;return!1});G(P.prototype,"sort",function(e){var t,i,n,a,s;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(or(i,a));for(t.sort(e),a=0;a<n;a++)s=2*a,i[s]=ie(t[a]),i[s+1]=ne(t[a]);return this});G(P.prototype,"subarray",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,a=this._length,arguments.length===0)e=0,t=a;else{if(!Pr(e))throw new TypeError(I("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=a,e<0&&(e=0)),arguments.length===1)t=a;else{if(!Pr(t))throw new TypeError(I("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=a,t<0&&(t=0)):t>a&&(t=a)}}return e>=a?(a=0,i=n.byteLength):e>=t?(a=0,i=n.byteOffset+e*Wr):(a=t-e,i=n.byteOffset+e*Wr),new this.constructor(n.buffer,i,a<0?0:a)});G(P.prototype,"toLocaleString",function(e,t){var i,n,a,s,o;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=[];else if(R7(e)||QQ(e))n=e;else throw new TypeError(I("invalid argument. First argument must be a string or an array of strings. Value: `%s`.",e));if(arguments.length<2)i={};else if(ps(t))i=t;else throw new TypeError(I("invalid argument. Options argument must be an object. Value: `%s`.",t));for(s=this._buffer,a=[],o=0;o<this._length;o++)a.push(or(s,o).toLocaleString(n,i));return a.join(",")});G(P.prototype,"toReversed",function(){var e,t,i,n,a,s;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,t=new this.constructor(i),n=this._buffer,e=t._buffer,a=0;a<i;a++)s=i-a-1,e[2*a]=n[2*s],e[2*a+1]=n[2*s+1];return t});G(P.prototype,"toSorted",function(e){var t,i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!cr(e))throw new TypeError(I("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(or(i,a));return t.sort(e),new P(t)});G(P.prototype,"toString",function(){var e,t,i;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=this._buffer,i=0;i<this._length;i++)e.push(or(t,i).toString());return e.join(",")});G(P.prototype,"values",function(){var e,t,i,n,a,s;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return t=this,a=this._buffer,i=this._length,s=-1,e={},G(e,"next",o),G(e,"return",v),fe&&G(e,fe,f),e;function o(){return s+=1,n||s>=i?{done:!0}:{value:or(a,s),done:!1}}function v(l){return n=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return t.values()}});G(P.prototype,"with",function(e,t){var i,n,a;if(!Q(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Pr(e))throw new TypeError(I("invalid argument. First argument must be an integer. Value: `%s`.",e));if(a=this._length,e<0&&(e+=a),e<0||e>=a)throw new RangeError(I("invalid argument. Index argument is out-of-bounds. Value: `%s`.",e));if(!Jr(t))throw new TypeError(I("invalid argument. Second argument must be a complex number. Value: `%s`.",t));return n=new this.constructor(this._buffer),i=n._buffer,i[2*e]=ie(t),i[2*e+1]=ne(t),n});G7.exports=P});var ra=u((hEr,j7)=>{"use strict";var aZ=B7();j7.exports=aZ});var U7=u((wEr,H7)=>{"use strict";var uZ=Yt();function sZ(r){var e,t;for(e=[];t=r.next(),!t.done;)e.push(uZ(t.value));return e}H7.exports=sZ});var k7=u((dEr,W7)=>{"use strict";var oZ=Yt();function vZ(r,e,t){var i,n,a;for(i=[],a=-1;n=r.next(),!n.done;)a+=1,i.push(oZ(e.call(t,n.value,a)));return i}W7.exports=vZ});var D7=u((bEr,X7)=>{"use strict";var fZ=Yt();function lZ(r,e){var t,i;for(t=e.length,i=0;i<t;i++)r[i]=fZ(e[i]);return r}X7.exports=lZ});var z7=u((EEr,K7)=>{"use strict";var ki=Vi().isPrimitive,ms=Jt(),Y7=Wn(),gs=Ii(),pr=fr(),Xi=Qe().isPrimitive,ae=_e().isPrimitive,J7=Ft().isPrimitive,cZ=kn().primitives,pZ=Ci(),le=Yn(),B=_(),ea=hr(),Oe=It(),tr=Yt(),mZ=Ri(),gZ=ir(),qZ=Pi(),j=k(),Q7=U7(),yZ=k7(),hZ=D7(),Rt=Oe.BYTES_PER_ELEMENT,Z7=pZ();function z(r){return typeof r=="object"&&r!==null&&r.constructor.name==="BooleanArray"&&r.BYTES_PER_ELEMENT===Rt}function $7(r){return r===V}function V(){var r,e,t,i,n;if(e=arguments.length,!(this instanceof V))return e===0?new V:e===1?new V(arguments[0]):e===2?new V(arguments[0],arguments[1]):new V(arguments[0],arguments[1],arguments[2]);if(e===0)t=new Oe(0);else if(e===1)if(n=arguments[0],ki(n))t=new Oe(n);else if(ms(n))t=hZ(new Oe(n.length),n);else if(Y7(n))t=new Oe(n);else if(gs(n)){if(Z7===!1)throw new TypeError(j("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.",n));if(!pr(n[le]))throw new TypeError(j("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",n));if(t=n[le](),!pr(t.next))throw new TypeError(j("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",n));t=new Oe(Q7(t))}else throw new TypeError(j("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",n));else{if(t=arguments[0],!Y7(t))throw new TypeError(j("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.",t));if(r=arguments[1],!ki(r))throw new TypeError(j("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.",r));if(e===2)t=new Oe(t,r);else{if(i=arguments[2],!ki(i))throw new TypeError(j("invalid argument. Length must be a nonnegative integer. Value: `%s`.",i));if(i*Rt>t.byteLength-r)throw new RangeError(j("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.",i*Rt));t=new Oe(t,r,i)}}return B(this,"_buffer",t),B(this,"_length",t.length),this}B(V,"BYTES_PER_ELEMENT",Rt);B(V,"name","BooleanArray");B(V,"from",function(e){var t,i,n,a,s,o,v,f,l;if(!pr(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!$7(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(i=arguments.length,i>1){if(n=arguments[1],!pr(n))throw new TypeError(j("invalid argument. Second argument must be a function. Value: `%s`.",n));i>2&&(t=arguments[2])}if(ms(e)){if(n){for(f=e.length,e.get&&e.set?v=qZ("default"):v=mZ("default"),a=new this(f),s=a._buffer,l=0;l<f;l++)s[l]=tr(n.call(t,v(e,l),l));return a}return new this(e)}if(gs(e)&&Z7&&pr(e[le])){if(s=e[le](),!pr(s.next))throw new TypeError(j("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e));for(n?o=yZ(s,n,t):o=Q7(s),f=o.length,a=new this(f),s=a._buffer,l=0;l<f;l++)s[l]=o[l];return a}throw new TypeError(j("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e))});B(V,"of",function(){var e,t;if(!pr(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!$7(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);return new this(e)});B(V.prototype,"at",function(e){var t,i;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!ae(e))throw new TypeError(j("invalid argument. Must provide an integer. Value: `%s`.",e));if(i=this._length,t=this._buffer,e<0&&(e+=i),!(e<0||e>=i))return tr(t[e])});ea(V.prototype,"buffer",function(){return this._buffer.buffer});ea(V.prototype,"byteLength",function(){return this._buffer.byteLength});ea(V.prototype,"byteOffset",function(){return this._buffer.byteOffset});B(V.prototype,"BYTES_PER_ELEMENT",V.BYTES_PER_ELEMENT);B(V.prototype,"copyWithin",function(e,t){if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return arguments.length===2?this._buffer.copyWithin(e,t):this._buffer.copyWithin(e,t,arguments[2]),this});B(V.prototype,"entries",function(){var e,t,i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return e=this,n=this._buffer,i=this._length,s=-1,t={},B(t,"next",o),B(t,"return",v),le&&B(t,le,f),t;function o(){return s+=1,a||s>=i?{done:!0}:{value:[s,tr(n[s])],done:!1}}function v(l){return a=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return e.entries()}});B(V.prototype,"every",function(e,t){var i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(!e.call(t,tr(i[n]),n,this))return!1;return!0});B(V.prototype,"fill",function(e,t,i){var n,a,s,o;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Xi(e))throw new TypeError(j("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(n=this._buffer,a=this._length,arguments.length>1){if(!ae(t))throw new TypeError(j("invalid argument. Second argument must be an integer. Value: `%s`.",t));if(t<0&&(t+=a,t<0&&(t=0)),arguments.length>2){if(!ae(i))throw new TypeError(j("invalid argument. Third argument must be an integer. Value: `%s`.",i));i<0&&(i+=a,i<0&&(i=0)),i>a&&(i=a)}else i=a}else t=0,i=a;for(e?s=1:s=0,o=t;o<i;o++)n[o]=s;return this});B(V.prototype,"filter",function(e,t){var i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=[],a=0;a<this._length;a++)s=tr(i[a]),e.call(t,s,a,this)&&n.push(s);return new this.constructor(n)});B(V.prototype,"find",function(e,t){var i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=0;a<this._length;a++)if(n=tr(i[a]),e.call(t,n,a,this))return n});B(V.prototype,"findIndex",function(e,t){var i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=0;a<this._length;a++)if(n=tr(i[a]),e.call(t,n,a,this))return a;return-1});B(V.prototype,"findLast",function(e,t){var i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=this._length-1;a>=0;a--)if(n=tr(i[a]),e.call(t,n,a,this))return n});B(V.prototype,"findLastIndex",function(e,t){var i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=this._length-1;a>=0;a--)if(n=tr(i[a]),e.call(t,n,a,this))return a;return-1});B(V.prototype,"forEach",function(e,t){var i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)e.call(t,tr(i[n]),n,this)});B(V.prototype,"get",function(e){if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!ki(e))throw new TypeError(j("invalid argument. Must provide a nonnegative integer. Value: `%s`.",e));if(!(e>=this._length))return tr(this._buffer[e])});B(V.prototype,"includes",function(e,t){var i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Xi(e))throw new TypeError(j("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(arguments.length>1){if(!ae(t))throw new TypeError(j("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(i=this._buffer,n=t;n<this._length;n++)if(e===tr(i[n]))return!0;return!1});B(V.prototype,"indexOf",function(e,t){var i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Xi(e))throw new TypeError(j("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(arguments.length>1){if(!ae(t))throw new TypeError(j("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(i=this._buffer,n=t;n<this._length;n++)if(e===tr(i[n]))return n;return-1});B(V.prototype,"join",function(e){var t,i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(arguments.length>0){if(!J7(e))throw new TypeError(j("invalid argument. First argument must be a string. Value: `%s`.",e))}else e=",";for(t=this._buffer,i=[],n=0;n<this._length;n++)t[n]?i.push("true"):i.push("false");return i.join(e)});B(V.prototype,"keys",function(){var e,t,i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return e=this,i=this._length,a=-1,t={},B(t,"next",s),B(t,"return",o),le&&B(t,le,v),t;function s(){return a+=1,n||a>=i?{done:!0}:{value:a,done:!1}}function o(f){return n=!0,arguments.length?{value:f,done:!0}:{done:!0}}function v(){return e.keys()}});B(V.prototype,"lastIndexOf",function(e,t){var i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Xi(e))throw new TypeError(j("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(arguments.length>1){if(!ae(t))throw new TypeError(j("invalid argument. Second argument must be an integer. Value: `%s`.",t));t>=this._length?t=this._length-1:t<0&&(t+=this._length)}else t=this._length-1;for(i=this._buffer,n=t;n>=0;n--)if(e===tr(i[n]))return n;return-1});ea(V.prototype,"length",function(){return this._length});B(V.prototype,"map",function(e,t){var i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError("invalid argument. First argument must be a function. Value: `%s`.",e);for(a=this._buffer,n=new this.constructor(this._length),i=n._buffer,s=0;s<this._length;s++)i[s]=tr(e.call(t,tr(a[s]),s,this));return n});B(V.prototype,"reduce",function(e,t){var i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,n=this._length,arguments.length>1)a=t,s=0;else{if(n===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");a=tr(i[0]),s=1}for(;s<n;s++)a=e(a,tr(i[s]),s,this);return a});B(V.prototype,"reduceRight",function(e,t){var i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,n=this._length,arguments.length>1)a=t,s=n-1;else{if(n===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");a=tr(i[n-1]),s=n-2}for(;s>=0;s--)a=e(a,tr(i[s]),s,this);return a});B(V.prototype,"reverse",function(){var e,t,i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(e=this._buffer,i=this._length,n=gZ(i/2),a=0;a<n;a++)s=i-a-1,t=e[a],e[a]=e[s],e[s]=t;return this});B(V.prototype,"set",function(e){var t,i,n,a,s,o,v;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(n=this._buffer,arguments.length>1){if(i=arguments[1],!ki(i))throw new TypeError(j("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.",i))}else i=0;if(ms(e)){if(s=e.length,i+s>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(z(e)?t=e._buffer:t=e,v=n.byteOffset+i*Rt,t.buffer===n.buffer&&t.byteOffset<v&&t.byteOffset+t.byteLength>v){for(a=new Oe(t.length),o=0;o<t.length;o++)a[o]=t[o];t=a}for(o=0;o<s;i++,o++)n[i]=t[o]?1:0;return}if(i>=this._length)throw new RangeError(j("invalid argument. Index argument is out-of-bounds. Value: `%u`.",i));n[i]=e?1:0});B(V.prototype,"slice",function(e,t){var i,n,a,s,o,v;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(s=this._buffer,o=this._length,arguments.length===0)e=0,t=o;else{if(!ae(e))throw new TypeError(j("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=o,e<0&&(e=0)),arguments.length===1)t=o;else{if(!ae(t))throw new TypeError(j("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=o,t<0&&(t=0)):t>o&&(t=o)}}for(e<t?i=t-e:i=0,a=new this.constructor(i),n=a._buffer,v=0;v<i;v++)n[v]=s[v+e];return a});B(V.prototype,"some",function(e,t){var i,n;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(e.call(t,tr(i[n]),n,this))return!0;return!1});B(V.prototype,"sort",function(e){var t;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(t=this._buffer,arguments.length===0)return t.sort(),this;if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));return t.sort(i),this;function i(n,a){return e(tr(n),tr(a))}});B(V.prototype,"subarray",function(e,t){var i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(n=this._buffer,a=this._length,arguments.length===0)e=0,t=a;else{if(!ae(e))throw new TypeError(j("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=a,e<0&&(e=0)),arguments.length===1)t=a;else{if(!ae(t))throw new TypeError(j("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=a,t<0&&(t=0)):t>a&&(t=a)}}return e>=a?(a=0,i=n.byteLength):e>=t?(a=0,i=n.byteOffset+e*Rt):(a=t-e,i=n.byteOffset+e*Rt),new this.constructor(n.buffer,i,a<0?0:a)});B(V.prototype,"toLocaleString",function(e,t){var i,n,a,s,o;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(arguments.length===0)n=[];else if(J7(e)||cZ(e))n=e;else throw new TypeError(j("invalid argument. First argument must be a string or an array of strings. Value: `%s`.",e));if(arguments.length<2)i={};else if(gs(t))i=t;else throw new TypeError(j("invalid argument. Options argument must be an object. Value: `%s`.",t));for(s=this._buffer,a=[],o=0;o<this._length;o++)a.push(tr(s[o]).toLocaleString(n,i));return a.join(",")});B(V.prototype,"toReversed",function(){var e,t,i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(i=this._length,t=new this.constructor(i),n=this._buffer,e=t._buffer,a=0;a<i;a++)e[a]=n[i-a-1];return t});B(V.prototype,"toSorted",function(e){var t,i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(n=this._length,i=new this.constructor(n),a=this._buffer,t=i._buffer,s=0;s<n;s++)t[s]=a[s];if(arguments.length===0)return t.sort(),i;if(!pr(e))throw new TypeError(j("invalid argument. First argument must be a function. Value: `%s`.",e));return t.sort(o),i;function o(v,f){return e(tr(v),tr(f))}});B(V.prototype,"toString",function(){var e,t,i;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(e=[],t=this._buffer,i=0;i<this._length;i++)t[i]?e.push("true"):e.push("false");return e.join(",")});B(V.prototype,"values",function(){var e,t,i,n,a,s;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return t=this,a=this._buffer,i=this._length,s=-1,e={},B(e,"next",o),B(e,"return",v),le&&B(e,le,f),e;function o(){return s+=1,n||s>=i?{done:!0}:{value:tr(a[s]),done:!1}}function v(l){return n=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return t.values()}});B(V.prototype,"with",function(e,t){var i,n,a;if(!z(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!ae(e))throw new TypeError(j("invalid argument. First argument must be an integer. Value: `%s`.",e));if(a=this._length,e<0&&(e+=a),e<0||e>=a)throw new RangeError(j("invalid argument. Index argument is out-of-bounds. Value: `%s`.",e));if(!Xi(t))throw new TypeError(j("invalid argument. Second argument must be a boolean. Value: `%s`.",t));return n=new this.constructor(this._buffer),i=n._buffer,t?i[e]=1:i[e]=0,n});K7.exports=V});var ta=u((NEr,x7)=>{"use strict";var wZ=z7();x7.exports=wZ});var e8=u((AEr,r8)=>{"use strict";var dZ=Ar(),bZ=St(),EZ=Lr(),NZ=Bn(),AZ=Mi(),_Z=jn(),TZ=It(),OZ=Hn(),SZ=Un(),IZ=Kn(),LZ=ra(),FZ=ta(),RZ=[dZ,bZ,NZ,EZ,_Z,AZ,SZ,TZ,OZ,IZ,LZ,FZ];r8.exports=RZ});var i8=u((_Er,t8)=>{"use strict";var PZ=["float64","float32","int32","uint32","int16","uint16","int8","uint8","uint8c","complex64","complex128","bool"];t8.exports=PZ});var u8=u((TEr,a8)=>{"use strict";var MZ=wu(),VZ=Tt(),CZ=Ze(),GZ=Xc(),BZ=e8(),n8=i8(),jZ=n8.length;function HZ(r){var e;if(VZ(r))return"generic";if(MZ(r))return null;for(e=0;e<jZ;e++)if(r instanceof BZ[e])return n8[e];return GZ[CZ(r)]||null}a8.exports=HZ});var o8=u((OEr,s8)=>{"use strict";var UZ=u8();s8.exports=UZ});var f8=u((SEr,v8)=>{"use strict";var WZ=Ac(),kZ=Ri(),XZ=Pc(),DZ=Pi(),YZ=Wc(),JZ=o8();function QZ(r){var e=JZ(r);return WZ(r)?{data:r,dtype:e,accessorProtocol:!0,accessors:[DZ(e),YZ(e)]}:{data:r,dtype:e,accessorProtocol:!1,accessors:[kZ(e),XZ(e)]}}v8.exports=QZ});var qs=u((IEr,l8)=>{"use strict";var ZZ=f8();l8.exports=ZZ});var ys=u((LEr,c8)=>{"use strict";function $Z(r,e,t,i,n,a,s){var o,v,f,l,c,p,m;for(o=e.data,v=n.data,l=e.accessors[0],f=n.accessors[1],c=i,p=s,m=0;m<r;m++)f(v,p,l(o,c)),c+=t,p+=a;return n}c8.exports=$Z});var g8=u((FEr,m8)=>{"use strict";var p8=qs(),KZ=ys(),hs=8;function zZ(r,e,t,i,n){var a,s,o,v,f,l;if(r<=0)return i;if(o=p8(e),v=p8(i),o.accessorProtocol||v.accessorProtocol)return t<0?a=(1-r)*t:a=0,n<0?s=(1-r)*n:s=0,KZ(r,o,t,a,v,n,s),v.data;if(t===1&&n===1){if(f=r%hs,f>0)for(l=0;l<f;l++)i[l]=e[l];if(r<hs)return i;for(l=f;l<r;l+=hs)i[l]=e[l],i[l+1]=e[l+1],i[l+2]=e[l+2],i[l+3]=e[l+3],i[l+4]=e[l+4],i[l+5]=e[l+5],i[l+6]=e[l+6],i[l+7]=e[l+7];return i}for(t<0?a=(1-r)*t:a=0,n<0?s=(1-r)*n:s=0,l=0;l<r;l++)i[s]=e[a],a+=t,s+=n;return i}m8.exports=zZ});var h8=u((REr,y8)=>{"use strict";var q8=qs(),xZ=ys(),Di=8;function r$(r,e,t,i,n,a,s){var o,v,f,l,c,p;if(r<=0)return n;if(f=q8(e),l=q8(n),f.accessorProtocol||l.accessorProtocol)return xZ(r,f,t,i,l,a,s),l.data;if(o=i,v=s,t===1&&a===1){if(c=r%Di,c>0)for(p=0;p<c;p++)n[v]=e[o],o+=t,v+=a;if(r<Di)return n;for(p=c;p<r;p+=Di)n[v]=e[o],n[v+1]=e[o+1],n[v+2]=e[o+2],n[v+3]=e[o+3],n[v+4]=e[o+4],n[v+5]=e[o+5],n[v+6]=e[o+6],n[v+7]=e[o+7],o+=Di,v+=Di;return n}for(p=0;p<r;p++)n[v]=e[o],o+=t,v+=a;return n}y8.exports=r$});var Yi=u((PEr,d8)=>{"use strict";var e$=_(),w8=g8(),t$=h8();e$(w8,"ndarray",t$);d8.exports=w8});var E8=u((MEr,b8)=>{"use strict";function i$(){}b8.exports=i$});var A8=u((VEr,N8)=>{"use strict";var n$=E8();function a$(){return n$.name==="foo"}N8.exports=a$});var T8=u((CEr,_8)=>{"use strict";var u$=A8();_8.exports=u$});var S8=u((GEr,O8)=>{"use strict";var s$=fr(),o$=T8(),v$=k(),f$=gu().REGEXP,l$=o$();function c$(r){if(s$(r)===!1)throw new TypeError(v$("invalid argument. Must provide a function. Value: `%s`.",r));return l$?r.name:f$.exec(r.toString())[1]}O8.exports=c$});var L8=u((BEr,I8)=>{"use strict";var p$=S8();I8.exports=p$});var R8=u((jEr,F8)=>{"use strict";var m$=Un(),g$=It(),q$=Hn(),y$=jn(),h$=Mi(),w$=Bn(),d$=Lr(),b$=St(),E$=Ar(),N$=[E$,b$,w$,d$,y$,h$,m$,g$,q$];F8.exports=N$});var P8=u((HEr,A$)=>{A$.exports=["Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"]});var j8=u((UEr,B8)=>{"use strict";var _$=Ze(),T$=L8(),C8=Fi(),O$=Cu(),S$=Ar(),M8=R8(),V8=P8(),ia=O$()?C8(S$):G8;ia=T$(ia)==="TypedArray"?ia:G8;function G8(){}function I$(r){var e,t;if(typeof r!="object"||r===null)return!1;if(r instanceof ia)return!0;for(t=0;t<M8.length;t++)if(r instanceof M8[t])return!0;for(;r;){for(e=_$(r),t=0;t<V8.length;t++)if(V8[t]===e)return!0;r=C8(r)}return!1}B8.exports=I$});var U8=u((WEr,H8)=>{"use strict";var L$=j8();H8.exports=L$});var k8=u((kEr,W8)=>{"use strict";var F$=Kn(),R$=ra(),P$=[R$,F$];W8.exports=P$});var X8=u((XEr,M$)=>{M$.exports=["Complex64Array","Complex128Array"]});var Q8=u((DEr,J8)=>{"use strict";var V$=Ze(),C$=Fi(),D8=k8(),Y8=X8();function G$(r){var e,t;if(typeof r!="object"||r===null)return!1;for(t=0;t<D8.length;t++)if(r instanceof D8[t])return!0;for(;r;){for(e=V$(r),t=0;t<Y8.length;t++)if(Y8[t]===e)return!0;r=C$(r)}return!1}J8.exports=G$});var $8=u((YEr,Z8)=>{"use strict";var B$=Q8();Z8.exports=B$});var z8=u((JEr,K8)=>{"use strict";var j$=ta(),H$=Ze();function U$(r){return r instanceof j$||H$(r)==="BooleanArray"}K8.exports=U$});var r9=u((QEr,x8)=>{"use strict";var W$=z8();x8.exports=W$});var t9=u((ZEr,e9)=>{"use strict";var k$=It();function X$(r,e){return new k$(r.buffer,r.byteOffset+r.BYTES_PER_ELEMENT*e,r.length-e)}e9.exports=X$});var n9=u(($Er,i9)=>{"use strict";var D$=t9();i9.exports=D$});var u9=u((KEr,a9)=>{"use strict";var Y$=sr(),na=Pn();function J$(){return typeof na=="function"&&typeof na("foo")=="symbol"&&Y$(na,"hasInstance")&&typeof na.hasInstance=="symbol"}a9.exports=J$});var ws=u((zEr,s9)=>{"use strict";var Q$=u9();s9.exports=Q$});var v9=u((xEr,o9)=>{"use strict";var Z$=ws(),$$=Z$()?Symbol.hasInstance:null;o9.exports=$$});var l9=u((rNr,f9)=>{"use strict";var K$=v9();f9.exports=K$});var p9=u((eNr,c9)=>{"use strict";var z$=ws(),x$=l9(),rK=k(),eK=z$();function tK(r,e){if(typeof e!="function"&&!(eK&&typeof e=="object"&&typeof e[x$]=="function"))throw new TypeError(rK("invalid argument. Second argument must be callable. Value: `%s`.",e));return r instanceof e}c9.exports=tK});var g9=u((tNr,m9)=>{"use strict";var iK=p9();m9.exports=iK});var y9=u((iNr,q9)=>{"use strict";var nK=Un(),aK=It(),uK=Hn(),sK=jn(),oK=Mi(),vK=Bn(),fK=Lr(),lK=St(),cK=Ar(),pK=Kn(),mK=ra(),gK=ta(),qK=[[cK,"Float64Array"],[lK,"Float32Array"],[vK,"Int32Array"],[fK,"Uint32Array"],[sK,"Int16Array"],[oK,"Uint16Array"],[nK,"Int8Array"],[aK,"Uint8Array"],[uK,"Uint8ClampedArray"],[pK,"Complex64Array"],[mK,"Complex128Array"],[gK,"BooleanArray"]];q9.exports=qK});var w9=u((nNr,h9)=>{"use strict";var yK=g9(),hK=Ze(),wK=Fi(),Kt=y9();function dK(r){var e,t;for(t=0;t<Kt.length;t++)if(yK(r,Kt[t][0]))return Kt[t][1];for(;r;){for(e=hK(r),t=0;t<Kt.length;t++)if(e===Kt[t][1])return Kt[t][1];r=wK(r)}}h9.exports=dK});var b9=u((aNr,d9)=>{"use strict";var bK=U8(),EK=$8(),NK=r9(),AK=Jn(),_K=Qn(),TK=n9(),OK=k(),SK=w9();function IK(r){var e,t,i;if(bK(r))e=r;else if(EK(r))r.BYTES_PER_ELEMENT===8?e=AK(r,0):e=_K(r,0);else if(NK(r))e=TK(r,0);else throw new TypeError(OK("invalid argument. Must provide a typed array. Value: `%s`.",r));for(t={type:SK(r),data:[]},i=0;i<e.length;i++)t.data.push(e[i]);return t}d9.exports=IK});var Mr=u((uNr,E9)=>{"use strict";var LK=b9();E9.exports=LK});var ds=u((sNr,N9)=>{"use strict";var FK=Qt(),RK=ir(),PK=FK-1;function MK(){var r=RK(1+PK*Math.random());return r>>>0}N9.exports=MK});var Ss=u((oNr,M9)=>{"use strict";var Se=_(),ze=hr(),A9=Or(),bs=sr(),VK=Sr(),CK=Jt(),_9=Ot(),GK=Qe().isPrimitive,T9=Ru().isPrimitive,F9=Cn(),R9=Qt(),Vr=Lr(),BK=Fr(),Os=wc(),zt=Yi(),jK=Mr(),Gr=k(),O9=ds(),yr=624,Es=397,S9=R9>>>0,HK=19650218,Ns=2147483648,As=2147483647,UK=1812433253,WK=1664525,kK=1566083941,XK=2636928640,DK=4022730752,YK=2567483615,_s=[0,YK>>>0],P9=1/(F9+1),JK=67108864,QK=2147483648,Ts=1,ZK=F9*P9,aa=1,ua=3,xe=2,rt=yr+3,Cr=yr+5,Ji=yr+6;function I9(r,e){var t;return e?t="option":t="argument",r.length<Ji+1?new RangeError(Gr("invalid %s. `state` array has insufficient length.",t)):r[0]!==aa?new RangeError(Gr("invalid %s. `state` array has an incompatible schema version. Expected: `%s`. Actual: `%s.`",t,aa,r[0])):r[1]!==ua?new RangeError(Gr("invalid %s. `state` array has an incompatible number of sections. Expected: `%s`. Actual: `%s`.",t,ua,r[1])):r[xe]!==yr?new RangeError(Gr("invalid %s. `state` array has an incompatible state length. Expected: `%u`. Actual: `%u`.",t,yr,r[xe])):r[rt]!==1?new RangeError(Gr("invalid %s. `state` array has an incompatible section length. Expected: `%u`. Actual: `%u`.",t,1,r[rt])):r[Cr]!==r.length-Ji?new RangeError(Gr("invalid %s. `state` array length is incompatible with seed section length. Expected: `%u`. Actual: `%u`.",t,r.length-Ji,r[Cr])):null}function L9(r,e,t){var i;for(r[0]=t>>>0,i=1;i<e;i++)t=r[i-1]>>>0,t=(t^t>>>30)>>>0,r[i]=Os(t,UK)+i>>>0;return r}function $K(r,e,t,i){var n,a,s,o;for(a=1,s=0,o=BK(e,i);o>0;o--)n=r[a-1]>>>0,n=(n^n>>>30)>>>0,n=Os(n,WK)>>>0,r[a]=(r[a]>>>0^n)+t[s]+s>>>0,a+=1,s+=1,a>=e&&(r[0]=r[e-1],a=1),s>=i&&(s=0);for(o=e-1;o>0;o--)n=r[a-1]>>>0,n=(n^n>>>30)>>>0,n=Os(n,kK)>>>0,r[a]=(r[a]>>>0^n)-a>>>0,a+=1,a>=e&&(r[0]=r[e-1],a=1);return r[0]=QK,r}function KK(r){var e,t,i,n;for(n=yr-Es,t=0;t<n;t++)e=r[t]&Ns|r[t+1]&As,r[t]=r[t+Es]^e>>>1^_s[e&Ts];for(i=yr-1;t<i;t++)e=r[t]&Ns|r[t+1]&As,r[t]=r[t-n]^e>>>1^_s[e&Ts];return e=r[i]&Ns|r[0]&As,r[i]=r[Es-1]^e>>>1^_s[e&Ts],r}function zK(r){var e,t,i,n,a,s;if(i={},arguments.length){if(!VK(r))throw new TypeError(Gr("invalid argument. Options argument must be an object. Value: `%s`.",r));if(bs(r,"copy")&&(i.copy=r.copy,!GK(r.copy)))throw new TypeError(Gr("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",r.copy));if(bs(r,"state")){if(t=r.state,i.state=!0,!_9(t))throw new TypeError(Gr("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",t));if(s=I9(t,!0),s)throw s;i.copy===!1?e=t:(e=new Vr(t.length),zt(t.length,t,1,e,1)),t=new Vr(e.buffer,e.byteOffset+(xe+1)*e.BYTES_PER_ELEMENT,yr),n=new Vr(e.buffer,e.byteOffset+(Cr+1)*e.BYTES_PER_ELEMENT,t[Cr])}if(n===void 0)if(bs(r,"seed"))if(n=r.seed,i.seed=!0,T9(n)){if(n>S9)throw new RangeError(Gr("invalid option. `%s` option must be a positive integer less than or equal to the maximum unsigned 32-bit integer. Option: `%u`.","seed",n));n>>>=0}else{if(CK(n)===!1||n.length<1)throw new TypeError(Gr("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%s`.","seed",n));if(n.length===1){if(n=n[0],!T9(n))throw new TypeError(Gr("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%s`.","seed",n));if(n>S9)throw new RangeError(Gr("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%u`.","seed",n));n>>>=0}else a=n.length,e=new Vr(Ji+a),e[0]=aa,e[1]=ua,e[xe]=yr,e[rt]=1,e[rt+1]=yr,e[Cr]=a,zt.ndarray(a,n,1,0,e,1,Cr+1),t=new Vr(e.buffer,e.byteOffset+(xe+1)*e.BYTES_PER_ELEMENT,yr),n=new Vr(e.buffer,e.byteOffset+(Cr+1)*e.BYTES_PER_ELEMENT,a),t=L9(t,yr,HK),t=$K(t,yr,n,a)}else n=O9()>>>0}else n=O9()>>>0;return t===void 0&&(e=new Vr(Ji+1),e[0]=aa,e[1]=ua,e[xe]=yr,e[rt]=1,e[rt+1]=yr,e[Cr]=1,e[Cr+1]=n,t=new Vr(e.buffer,e.byteOffset+(xe+1)*e.BYTES_PER_ELEMENT,yr),n=new Vr(e.buffer,e.byteOffset+(Cr+1)*e.BYTES_PER_ELEMENT,1),t=L9(t,yr,n)),Se(g,"NAME","mt19937"),ze(g,"seed",o),ze(g,"seedLength",v),A9(g,"state",c,p),ze(g,"stateLength",f),ze(g,"byteLength",l),Se(g,"toJSON",m),Se(g,"MIN",0),Se(g,"MAX",R9),Se(g,"normalized",q),Se(q,"NAME",g.NAME),ze(q,"seed",o),ze(q,"seedLength",v),A9(q,"state",c,p),ze(q,"stateLength",f),ze(q,"byteLength",l),Se(q,"toJSON",m),Se(q,"MIN",0),Se(q,"MAX",ZK),g;function o(){var y=e[Cr];return zt(y,n,1,new Vr(y),1)}function v(){return e[Cr]}function f(){return e.length}function l(){return e.byteLength}function c(){var y=e.length;return zt(y,e,1,new Vr(y),1)}function p(y){var h;if(!_9(y))throw new TypeError(Gr("invalid argument. Must provide a Uint32Array. Value: `%s`.",y));if(h=I9(y,!1),h)throw h;i.copy===!1?i.state&&y.length===e.length?zt(y.length,y,1,e,1):(e=y,i.state=!0):(y.length!==e.length&&(e=new Vr(y.length)),zt(y.length,y,1,e,1)),t=new Vr(e.buffer,e.byteOffset+(xe+1)*e.BYTES_PER_ELEMENT,yr),n=new Vr(e.buffer,e.byteOffset+(Cr+1)*e.BYTES_PER_ELEMENT,e[Cr])}function m(){var y={};return y.type="PRNG",y.name=g.NAME,y.state=jK(e),y.params=[],y}function g(){var y,h;return h=e[rt+1],h>=yr&&(t=KK(t),h=0),y=t[h],e[rt+1]=h+1,y^=y>>>11,y^=y<<7&XK,y^=y<<15&DK,y^=y>>>18,y>>>0}function q(){var y=g()>>>5,h=g()>>>6;return(y*JK+h)*P9}}M9.exports=zK});var C9=u((vNr,V9)=>{"use strict";var xK=Ss(),rz=ds(),ez=xK({seed:rz()});V9.exports=ez});var ce=u((fNr,B9)=>{"use strict";var tz=_(),G9=C9(),iz=Ss();tz(G9,"factory",iz);B9.exports=G9});var H9=u((lNr,j9)=>{"use strict";function nz(r){return Math.abs(r)}j9.exports=nz});var X=u((cNr,U9)=>{"use strict";var az=H9();U9.exports=az});var k9=u((pNr,W9)=>{"use strict";var uz=Math.ceil;W9.exports=uz});var D9=u((mNr,X9)=>{"use strict";var sz=k9();X9.exports=sz});var J9=u((gNr,Y9)=>{"use strict";var oz=ir(),vz=D9();function fz(r){return r<0?vz(r):oz(r)}Y9.exports=fz});var xt=u((qNr,Q9)=>{"use strict";var lz=J9();Q9.exports=lz});var et=u((yNr,Z9)=>{"use strict";var cz=1023;Z9.exports=cz});var K9=u((hNr,$9)=>{"use strict";var pz=1023;$9.exports=pz});var x9=u((wNr,z9)=>{"use strict";var mz=-1023;z9.exports=mz});var em=u((dNr,rm)=>{"use strict";var gz=-1074;rm.exports=gz});var im=u((bNr,tm)=>{"use strict";var qz=F(),yz=qr();function hz(r){return r===qz||r===yz}tm.exports=hz});var Pt=u((ENr,nm)=>{"use strict";var wz=im();nm.exports=wz});var um=u((NNr,am)=>{"use strict";var dz=2147483648;am.exports=dz});var tt=u((ANr,sm)=>{"use strict";var bz=2147483647;sm.exports=bz});var vm=u((_Nr,om)=>{"use strict";var Ez=It(),Nz=Mi(),Az={uint16:Nz,uint8:Ez};om.exports=Az});var pm=u((TNr,cm)=>{"use strict";var fm=vm(),lm;function _z(){var r,e;return r=new fm.uint16(1),r[0]=4660,e=new fm.uint8(r.buffer),e[0]===52}lm=_z();cm.exports=lm});var Mt=u((ONr,mm)=>{"use strict";var Tz=pm();mm.exports=Tz});var ym=u((SNr,qm)=>{"use strict";var Oz=Mt(),gm,Is,Ls;Oz===!0?(Is=1,Ls=0):(Is=0,Ls=1);gm={HIGH:Is,LOW:Ls};qm.exports=gm});var Fs=u((INr,bm)=>{"use strict";var Sz=Lr(),Iz=Ar(),wm=ym(),dm=new Iz(1),hm=new Sz(dm.buffer),Lz=wm.HIGH,Fz=wm.LOW;function Rz(r,e,t,i){return dm[0]=r,e[i]=hm[Lz],e[i+t]=hm[Fz],e}bm.exports=Rz});var Nm=u((LNr,Em)=>{"use strict";var Pz=Fs();function Mz(r){return Pz(r,[0,0],1,0)}Em.exports=Mz});var sa=u((FNr,_m)=>{"use strict";var Vz=_(),Am=Nm(),Cz=Fs();Vz(Am,"assign",Cz);_m.exports=Am});var Om=u((RNr,Tm)=>{"use strict";var Gz=Mt(),Rs;Gz===!0?Rs=1:Rs=0;Tm.exports=Rs});var Lm=u((PNr,Im)=>{"use strict";var Bz=Lr(),jz=Ar(),Hz=Om(),Sm=new jz(1),Uz=new Bz(Sm.buffer);function Wz(r){return Sm[0]=r,Uz[Hz]}Im.exports=Wz});var kr=u((MNr,Fm)=>{"use strict";var kz=Lm();Fm.exports=kz});var Mm=u((VNr,Pm)=>{"use strict";var Xz=Mt(),Rm,Ps,Ms;Xz===!0?(Ps=1,Ms=0):(Ps=0,Ms=1);Rm={HIGH:Ps,LOW:Ms};Pm.exports=Rm});var jm=u((CNr,Bm)=>{"use strict";var Dz=Lr(),Yz=Ar(),Cm=Mm(),Gm=new Yz(1),Vm=new Dz(Gm.buffer),Jz=Cm.HIGH,Qz=Cm.LOW;function Zz(r,e){return Vm[Jz]=r,Vm[Qz]=e,Gm[0]}Bm.exports=Zz});var Qi=u((GNr,Hm)=>{"use strict";var $z=jm();Hm.exports=$z});var Wm=u((BNr,Um)=>{"use strict";var Kz=um(),zz=tt(),xz=sa(),rx=kr(),ex=Qi(),Vs=[0,0];function tx(r,e){var t,i;return xz.assign(r,Vs,1,0),t=Vs[0],t&=zz,i=rx(e),i&=Kz,t|=i,ex(t,Vs[1])}Um.exports=tx});var oa=u((jNr,km)=>{"use strict";var ix=Wm();km.exports=ix});var it=u((HNr,Xm)=>{"use strict";var nx=22250738585072014e-324;Xm.exports=nx});var Cs=u((UNr,Dm)=>{"use strict";var ax=it(),ux=Pt(),sx=E(),ox=X(),vx=4503599627370496;function fx(r,e,t,i){return sx(r)||ux(r)?(e[i]=r,e[i+t]=0,e):r!==0&&ox(r)<ax?(e[i]=r*vx,e[i+t]=-52,e):(e[i]=r,e[i+t]=0,e)}Dm.exports=fx});var Jm=u((WNr,Ym)=>{"use strict";var lx=Cs();function cx(r){return lx(r,[0,0],1,0)}Ym.exports=cx});var $m=u((kNr,Zm)=>{"use strict";var px=_(),Qm=Jm(),mx=Cs();px(Qm,"assign",mx);Zm.exports=Qm});var Zi=u((XNr,Km)=>{"use strict";var gx=2146435072;Km.exports=gx});var xm=u((DNr,zm)=>{"use strict";var qx=kr(),yx=Zi(),hx=et();function wx(r){var e=qx(r);return e=(e&yx)>>>20,e-hx|0}zm.exports=wx});var eg=u((YNr,rg)=>{"use strict";var dx=xm();rg.exports=dx});var ig=u((JNr,tg)=>{"use strict";var bx=F(),Ex=qr(),Nx=et(),Ax=K9(),_x=x9(),Tx=em(),Ox=E(),Sx=Pt(),Ix=oa(),Lx=$m().assign,Fx=eg(),Rx=sa(),Px=Qi(),Mx=2220446049250313e-31,Vx=2148532223,Gs=[0,0],Bs=[0,0];function Cx(r,e){var t,i;return e===0||r===0||Ox(r)||Sx(r)?r:(Lx(r,Gs,1,0),r=Gs[0],e+=Gs[1],e+=Fx(r),e<Tx?Ix(0,r):e>Ax?r<0?Ex:bx:(e<=_x?(e+=52,i=Mx):i=1,Rx.assign(r,Bs,1,0),t=Bs[0],t&=Vx,t|=e+Nx<<20,i*Px(t,Bs[1])))}tg.exports=Cx});var Vt=u((QNr,ng)=>{"use strict";var Gx=ig();ng.exports=Gx});var ug=u((ZNr,ag)=>{"use strict";function Bx(r){return r===0?.16666666666666602:.16666666666666602+r*(-.0027777777777015593+r*(6613756321437934e-20+r*(-16533902205465252e-22+r*41381367970572385e-24)))}ag.exports=Bx});var og=u(($Nr,sg)=>{"use strict";var jx=Vt(),Hx=ug();function Ux(r,e,t){var i,n,a,s;return i=r-e,n=i*i,a=i-n*Hx(n),s=1-(e-i*a/(2-a)-r),jx(s,t)}sg.exports=Ux});var mg=u((KNr,pg)=>{"use strict";var Wx=E(),vg=xt(),kx=qr(),fg=F(),Xx=og(),Dx=.6931471803691238,Yx=19082149292705877e-26,lg=1.4426950408889634,Jx=709.782712893384,Qx=-745.1332191019411,cg=1/(1<<28),Zx=-cg;function $x(r){var e,t,i;return Wx(r)||r===fg?r:r===kx?0:r>Jx?fg:r<Qx?0:r>Zx&&r<cg?1+r:(r<0?i=vg(lg*r-.5):i=vg(lg*r+.5),e=r-i*Dx,t=i*Yx,Xx(e,t,i))}pg.exports=$x});var H=u((zNr,gg)=>{"use strict";var Kx=mg();gg.exports=Kx});var yg=u((xNr,qg)=>{"use strict";var zx=Math.sqrt;qg.exports=zx});var W=u((rAr,hg)=>{"use strict";var xx=yg();hg.exports=xx});var dg=u((eAr,wg)=>{"use strict";var rrr=Mt(),js;rrr===!0?js=1:js=0;wg.exports=js});var Eg=u((tAr,bg)=>{"use strict";var err=Lr(),trr=Ar(),irr=dg(),Hs=new trr(1),nrr=new err(Hs.buffer);function arr(r,e){return Hs[0]=r,nrr[irr]=e>>>0,Hs[0]}bg.exports=arr});var ri=u((iAr,Ng)=>{"use strict";var urr=Eg();Ng.exports=urr});var _g=u((nAr,Ag)=>{"use strict";function srr(r){return r===0?.3999999999940942:.3999999999940942+r*(.22222198432149784+r*.15313837699209373)}Ag.exports=srr});var Og=u((aAr,Tg)=>{"use strict";function orr(r){return r===0?.6666666666666735:.6666666666666735+r*(.2857142874366239+r*(.1818357216161805+r*.14798198605116586))}Tg.exports=orr});var Fg=u((uAr,Lg)=>{"use strict";var Sg=kr(),vrr=ri(),frr=E(),lrr=et(),crr=qr(),prr=_g(),mrr=Og(),va=.6931471803691238,fa=19082149292705877e-26,grr=0x40000000000000,qrr=.3333333333333333,Ig=1048575,yrr=2146435072,hrr=1048576,wrr=1072693248;function drr(r){var e,t,i,n,a,s,o,v,f,l,c,p;return r===0?crr:frr(r)||r<0?NaN:(t=Sg(r),a=0,t<hrr&&(a-=54,r*=grr,t=Sg(r)),t>=yrr?r+r:(a+=(t>>20)-lrr|0,t&=Ig,v=t+614244&1048576|0,r=vrr(r,t|v^wrr),a+=v>>20|0,o=r-1,(Ig&2+t)<3?o===0?a===0?0:a*va+a*fa:(s=o*o*(.5-qrr*o),a===0?o-s:a*va-(s-a*fa-o)):(l=o/(2+o),p=l*l,v=t-398458|0,c=p*p,f=440401-t|0,n=c*prr(c),i=p*mrr(c),v|=f,s=i+n,v>0?(e=.5*o*o,a===0?o-(e-l*(e+s)):a*va-(e-(l*(e+s)+a*fa)-o)):a===0?o-l*(o-s):a*va-(l*(o-s)-a*fa-o))))}Lg.exports=drr});var M=u((sAr,Rg)=>{"use strict";var brr=Fg();Rg.exports=brr});var Cg=u((oAr,Vg)=>{"use strict";var Err=W(),Pg=H(),Nrr=M(),Mg=.00991256303526217;function Arr(r,e){var t,i,n;for(i=Pg(-.5*e*e),t=[],t.push(Mg/i),t.push(e),n=2;n<r;n++)t[n]=Err(-2*Nrr(Mg/t[n-1]+i)),i=Pg(-.5*t[n]*t[n]);return t.push(0),t}Vg.exports=Arr});var Bg=u((vAr,Gg)=>{"use strict";function _rr(r){var e,t;for(e=[],t=0;t<r.length-1;t++)e.push(r[t+1]/r[t]);return e}Gg.exports=_rr});var Ug=u((fAr,Hg)=>{"use strict";var jg=M();function Trr(r,e,t){var i,n;do i=jg(r())/e,n=jg(r());while(-2*n<i*i);return t?i-e:e-i}Hg.exports=Trr});var Dg=u((lAr,Xg)=>{"use strict";var Orr=X(),Wg=H(),Srr=Cg(),Irr=Bg(),Lrr=Ug(),Frr=128,kg=3.442619855899,Ct=Srr(Frr,kg),Rrr=Irr(Ct),Prr=127;function Mrr(r,e){return t;function t(){for(var i,n,a,s,o,v,f;;){if(o=2*r()-1,v=e()&Prr,Orr(o)<Rrr[v])return o*Ct[v];if(v===0)return Lrr(r,kg,o<0);if(s=o*Ct[v],a=s*s,f=v+1,i=Wg(-.5*(Ct[v]*Ct[v]-a)),n=Wg(-.5*(Ct[f]*Ct[f]-a)),n+r()*(i-n)<1)return s}}}Xg.exports=Mrr});var Ws=u((cAr,Qg)=>{"use strict";var nt=_(),la=hr(),Yg=Or(),Vrr=fr(),Crr=Sr(),Grr=Qe().isPrimitive,ca=sr(),Brr=Ot(),Us=ce().factory,Jg=U(),jrr=Ir(),Hrr=ir(),Urr=Qt(),Wrr=Mr(),$i=k(),krr=Dg();function Xrr(r){var e,t,i,n;if(n={copy:!0},arguments.length){if(!Crr(r))throw new TypeError($i("invalid argument. Must provide an object. Value: `%s`.",r));if(ca(r,"copy")&&(n.copy=r.copy,!Grr(r.copy)))throw new TypeError($i("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",r.copy));if(ca(r,"prng")){if(!Vrr(r.prng))throw new TypeError($i("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else if(ca(r,"state")){if(n.state=r.state,!Brr(r.state))throw new TypeError($i("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",r.state))}else if(ca(r,"seed")&&(n.seed=r.seed,r.seed===void 0))throw new TypeError($i("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%s`.","seed",r.seed))}return n.state===void 0?e===void 0?(t=Us(n),e=t.normalized):(t=Us({seed:Hrr(1+Urr*e()),copy:n.copy}),n.seed=null):(t=Us(n),e=t.normalized),i=krr(e,t),nt(i,"NAME","improved-ziggurat"),n.seed===null?(nt(i,"seed",null),nt(i,"seedLength",null)):(la(i,"seed",a),la(i,"seedLength",s)),r&&r.prng?(Yg(i,"state",Jg(null),jrr),nt(i,"stateLength",null),nt(i,"byteLength",null),nt(i,"toJSON",Jg(null))):(Yg(i,"state",f,l),la(i,"stateLength",o),la(i,"byteLength",v),nt(i,"toJSON",c)),nt(i,"PRNG",e),i;function a(){return t.seed}function s(){return t.seedLength}function o(){return t.stateLength}function v(){return t.byteLength}function f(){return t.state}function l(p){t.state=p}function c(){var p={};return p.type="PRNG",p.name=i.NAME,p.state=Wrr(t.state),p.params=[],p}}Qg.exports=Xrr});var $g=u((pAr,Zg)=>{"use strict";var Drr=Ws(),Yrr=Drr();Zg.exports=Yrr});var Ki=u((mAr,zg)=>{"use strict";var Jrr=_(),Kg=$g(),Qrr=Ws();Jrr(Kg,"factory",Qrr);zg.exports=Kg});var ks=u((gAr,xg)=>{"use strict";var Zrr=Hr().isPrimitive;function $rr(r){return Zrr(r)&&r>0}xg.exports=$rr});var Xs=u((qAr,rq)=>{"use strict";var Krr=Hr().isObject;function zrr(r){return Krr(r)&&r.valueOf()>0}rq.exports=zrr});var tq=u((yAr,eq)=>{"use strict";var xrr=ks(),rer=Xs();function eer(r){return xrr(r)||rer(r)}eq.exports=eer});var at=u((hAr,nq)=>{"use strict";var iq=_(),Ds=tq(),ter=ks(),ier=Xs();iq(Ds,"isPrimitive",ter);iq(Ds,"isObject",ier);nq.exports=Ds});var Ys=u((wAr,aq)=>{"use strict";var ner=Hr().isPrimitive,aer=E();function uer(r){return ner(r)&&aer(r)}aq.exports=uer});var Js=u((dAr,uq)=>{"use strict";var ser=Hr().isObject,oer=E();function ver(r){return ser(r)&&oer(r.valueOf())}uq.exports=ver});var oq=u((bAr,sq)=>{"use strict";var fer=Ys(),ler=Js();function cer(r){return fer(r)||ler(r)}sq.exports=cer});var ei=u((EAr,fq)=>{"use strict";var vq=_(),Qs=oq(),per=Ys(),mer=Js();vq(Qs,"isPrimitive",per);vq(Qs,"isObject",mer);fq.exports=Qs});var pq=u((NAr,cq)=>{"use strict";var ger=Hr().isPrimitive,qer=at().isPrimitive,lq=k(),yer=ei();function her(r,e){return!ger(r)||yer(r)?new TypeError(lq("invalid argument. First argument must be a number and not NaN. Value: `%s`.",r)):qer(e)?null:new TypeError(lq("invalid argument. Second argument must be a positive number. Value: `%s`.",e))}cq.exports=her});var gq=u((AAr,mq)=>{"use strict";function wer(r,e,t){return e+t*r()}mq.exports=wer});var Zs=u((_Ar,Nq)=>{"use strict";var ut=_(),pa=hr(),qq=Or(),yq=Sr(),hq=fr(),wq=sr(),dq=U(),der=Ir(),ti=Ki().factory,bq=E(),ber=Mr(),ma=k(),Eer=pq(),Eq=gq();function Ner(){var r,e,t,i,n,a,s;if(arguments.length===0)e=ti();else if(arguments.length===1){if(t=arguments[0],!yq(t))throw new TypeError(ma("invalid argument. Options argument must be an object. Value: `%s`.",t));if(wq(t,"prng")){if(!hq(t.prng))throw new TypeError(ma("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));e=ti({prng:t.prng})}else e=ti(t)}else{if(s=arguments[0],r=arguments[1],a=Eer(s,r),a)throw a;if(arguments.length>2){if(t=arguments[2],!yq(t))throw new TypeError(ma("invalid argument. Options argument must be an object. Value: `%s`.",t));if(wq(t,"prng")){if(!hq(t.prng))throw new TypeError(ma("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));e=ti({prng:t.prng})}else e=ti(t)}else e=ti()}return s===void 0?n=q:n=g,i=e.PRNG,ut(n,"NAME","normal"),t&&t.prng?(ut(n,"seed",null),ut(n,"seedLength",null),qq(n,"state",dq(null),der),ut(n,"stateLength",null),ut(n,"byteLength",null),ut(n,"toJSON",dq(null))):(pa(n,"seed",o),pa(n,"seedLength",v),qq(n,"state",c,p),pa(n,"stateLength",f),pa(n,"byteLength",l),ut(n,"toJSON",m)),ut(n,"PRNG",i),n;function o(){return i.seed}function v(){return i.seedLength}function f(){return i.stateLength}function l(){return i.byteLength}function c(){return i.state}function p(y){i.state=y}function m(){var y={};return y.type="PRNG",y.name=n.NAME,y.state=ber(i.state),s===void 0?y.params=[]:y.params=[s,r],y}function g(){return Eq(e,s,r)}function q(y,h){return bq(y)||bq(h)||h<=0?NaN:Eq(e,y,h)}}Nq.exports=Ner});var _q=u((TAr,Aq)=>{"use strict";var Aer=Zs(),_er=Aer();Aq.exports=_er});var Sq=u((OAr,Oq)=>{"use strict";var Ter=_(),Tq=_q(),Oer=Zs();Ter(Tq,"factory",Oer);Oq.exports=Tq});var Lq=u((SAr,Iq)=>{"use strict";var Ser=ir();function Ier(r){return Ser(r)===r&&r>0}Iq.exports=Ier});var Rq=u((IAr,Fq)=>{"use strict";var Ler=Lq();Fq.exports=Ler});var Mq=u((LAr,Pq)=>{"use strict";function Fer(r){return r>=0&&r<=1}Pq.exports=Fer});var Cq=u((FAr,Vq)=>{"use strict";var Rer=Mq();Vq.exports=Rer});var $s=u((RAr,Gq)=>{"use strict";var Per=Hr().isPrimitive;function Mer(r){return Per(r)&&r>=0&&r<=1}Gq.exports=Mer});var Ks=u((PAr,Bq)=>{"use strict";var Ver=Hr().isObject;function Cer(r){return Ver(r)&&r.valueOf()>=0&&r.valueOf()<=1}Bq.exports=Cer});var Hq=u((MAr,jq)=>{"use strict";var Ger=$s(),Ber=Ks();function jer(r){return Ger(r)||Ber(r)}jq.exports=jer});var kq=u((VAr,Wq)=>{"use strict";var Uq=_(),zs=Hq(),Her=$s(),Uer=Ks();Uq(zs,"isPrimitive",Her);Uq(zs,"isObject",Uer);Wq.exports=zs});var Yq=u((CAr,Dq)=>{"use strict";var Wer=Ru().isPrimitive,ker=kq().isPrimitive,Xq=k();function Xer(r,e){return Wer(r)?ker(e)?null:new TypeError(Xq("invalid argument. Second argument must be a probability. Value: `%s`.",e)):new TypeError(Xq("invalid argument. First argument must be a positive integer. Value: `%s`.",e))}Dq.exports=Xer});var Qq=u((GAr,Jq)=>{"use strict";function Der(r,e,t){var i=0,n;for(n=0;n<e;n++)r()<=t&&(i+=1);return i}Jq.exports=Der});var $q=u((BAr,Zq)=>{"use strict";var Yer=E();function Jer(r){return r===0||Yer(r)?r:r<0?-1:1}Zq.exports=Jer});var Gt=u((jAr,Kq)=>{"use strict";var Qer=$q();Kq.exports=Qer});var ry=u((HAr,xq)=>{"use strict";var zq=Xn();function Zer(r){return r>0?zq(r-1):zq(r+1)}xq.exports=Zer});var ga=u((UAr,ey)=>{"use strict";var $er=ry();ey.exports=$er});var iy=u((WAr,ty)=>{"use strict";var Ker=Mt(),xs;Ker===!0?xs=0:xs=1;ty.exports=xs});var ay=u((kAr,ny)=>{"use strict";var zer=Lr(),xer=Ar(),rtr=iy(),ro=new xer(1),etr=new zer(ro.buffer);function ttr(r,e){return ro[0]=r,etr[rtr]=e>>>0,ro[0]}ny.exports=ttr});var ii=u((XAr,uy)=>{"use strict";var itr=ay();uy.exports=itr});var oy=u((DAr,sy)=>{"use strict";function ntr(r){return r|0}sy.exports=ntr});var eo=u((YAr,vy)=>{"use strict";var atr=oy();vy.exports=atr});var cy=u((JAr,ly)=>{"use strict";var fy=ga(),utr=oa(),str=qr(),qa=F();function otr(r,e){return e===str?qa:e===qa?0:e>0?fy(e)?r:0:fy(e)?utr(qa,r):qa}ly.exports=otr});var my=u((QAr,py)=>{"use strict";var vtr=tt(),ftr=kr(),ltr=1072693247,ya=1e300,ha=1e-300;function ctr(r,e){var t,i;return i=ftr(r),t=i&vtr,t<=ltr?e<0?ya*ya:ha*ha:e>0?ya*ya:ha*ha}py.exports=ctr});var yy=u((ZAr,qy)=>{"use strict";var ptr=X(),gy=F();function mtr(r,e){return r===-1?(r-r)/(r-r):r===1?1:ptr(r)<1==(e===gy)?0:gy}qy.exports=mtr});var to=u(($Ar,hy)=>{"use strict";var gtr=20;hy.exports=gtr});var dy=u((KAr,wy)=>{"use strict";function qtr(r){return r===0?.5999999999999946:.5999999999999946+r*(.4285714285785502+r*(.33333332981837743+r*(.272728123808534+r*(.23066074577556175+r*.20697501780033842))))}wy.exports=qtr});var Ay=u((zAr,Ny)=>{"use strict";var ytr=kr(),wa=ii(),by=ri(),htr=et(),wtr=to(),dtr=dy(),btr=1048575,Ey=1048576,Etr=1072693248,Ntr=536870912,Atr=524288,_tr=9007199254740992,Ttr=.9617966939259756,Otr=.9617967009544373,Str=-7028461650952758e-24,Itr=[1,1.5],Ltr=[0,.5849624872207642],Ftr=[0,1350039202129749e-23];function Rtr(r,e,t){var i,n,a,s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T,N,L;return T=0,t<Ey&&(e*=_tr,T-=53,t=ytr(e)),T+=(t>>wtr)-htr|0,N=t&btr|0,t=N|Etr|0,N<=235662?L=0:N<767610?L=1:(L=0,T+=1,t-=Ey),e=by(e,t),l=Itr[L],O=e-l,w=1/(e+l),n=O*w,s=wa(n,0),i=(t>>1|Ntr)+Atr,i+=L<<18,v=by(0,i),f=e-(v-l),o=w*(O-s*v-s*f),a=n*n,d=a*a*dtr(a),d+=o*(s+n),a=s*s,v=3+a+d,v=wa(v,0),f=d-(v-3-a),O=s*v,w=o*v+f*n,p=O+w,p=wa(p,0),m=w-(p-O),g=Otr*p,q=Str*p+m*Ttr+Ftr[L],c=Ltr[L],b=T,y=g+q+c+b,y=wa(y,0),h=q-(y-b-c-g),r[0]=y,r[1]=h,r}Ny.exports=Rtr});var Ty=u((xAr,_y)=>{"use strict";function Ptr(r){return r===0?.5:.5+r*(-.3333333333333333+r*.25)}_y.exports=Ptr});var Sy=u((r_r,Oy)=>{"use strict";var Mtr=ii(),Vtr=Ty(),Ctr=1.4426950408889634,Gtr=1.4426950216293335,Btr=19259629911266175e-24;function jtr(r,e){var t,i,n,a,s,o;return n=e-1,a=n*n*Vtr(n),s=Gtr*n,o=n*Btr-a*Ctr,i=s+o,i=Mtr(i,0),t=o-(i-s),r[0]=i,r[1]=t,r}Oy.exports=jtr});var Ly=u((e_r,Iy)=>{"use strict";var Htr=.6931471805599453;Iy.exports=Htr});var io=u((t_r,Fy)=>{"use strict";var Utr=1048575;Fy.exports=Utr});var Py=u((i_r,Ry)=>{"use strict";function Wtr(r){return r===0?.16666666666666602:.16666666666666602+r*(-.0027777777777015593+r*(6613756321437934e-20+r*(-16533902205465252e-22+r*41381367970572385e-24)))}Ry.exports=Wtr});var Hy=u((n_r,jy)=>{"use strict";var ktr=kr(),My=ri(),Xtr=ii(),Dtr=eo(),Ytr=Vt(),Jtr=Ly(),Vy=et(),Cy=tt(),Gy=io(),zi=to(),Qtr=Py(),By=1048576,Ztr=1071644672,$tr=.6931471824645996,Ktr=-1904654299957768e-24;function ztr(r,e,t){var i,n,a,s,o,v,f,l,c,p,m;return p=r&Cy|0,m=(p>>zi)-Vy|0,c=0,p>Ztr&&(c=r+(By>>m+1)>>>0,m=((c&Cy)>>zi)-Vy|0,i=(c&~(Gy>>m))>>>0,a=My(0,i),c=(c&Gy|By)>>zi-m>>>0,r<0&&(c=-c),e-=a),a=t+e,a=Xtr(a,0),o=a*$tr,v=(t-(a-e))*Jtr+a*Ktr,l=o+v,f=v-(l-o),a=l*l,n=l-a*Qtr(a),s=l*n/(n-2)-(f+l*f),l=1-(s-l),r=ktr(l),r=Dtr(r),r+=c<<zi>>>0,r>>zi<=0?l=Ytr(l,c):l=My(l,r),l}jy.exports=ztr});var Ky=u((a_r,$y)=>{"use strict";var Uy=E(),Wy=ga(),ky=Pt(),xtr=Nr(),Xy=W(),rir=X(),no=sa(),eir=ii(),Dy=eo(),tir=qr(),iir=F(),ao=tt(),nir=cy(),air=my(),uir=yy(),sir=Ay(),oir=Sy(),vir=Hy(),fir=1072693247,lir=1105199104,cir=1139802112,Yy=1083179008,pir=1072693248,mir=1083231232,gir=3230714880,Jy=31,st=1e300,ot=1e-300,qir=8008566259537294e-32,Ie=[0,0],Qy=[0,0];function Zy(r,e){var t,i,n,a,s,o,v,f,l,c,p,m,g,q,y,h;if(Uy(r)||Uy(e))return NaN;if(no.assign(e,Ie,1,0),o=Ie[0],v=Ie[1],v===0){if(e===0)return 1;if(e===1)return r;if(e===-1)return 1/r;if(e===.5)return Xy(r);if(e===-.5)return 1/Xy(r);if(e===2)return r*r;if(e===3)return r*r*r;if(e===4)return r*=r,r*r;if(ky(e))return uir(r,e)}if(no.assign(r,Ie,1,0),a=Ie[0],s=Ie[1],s===0){if(a===0)return nir(r,e);if(r===1)return 1;if(r===-1&&Wy(e))return-1;if(ky(r))return r===tir?Zy(-0,-e):e<0?0:iir}if(r<0&&xtr(e)===!1)return(r-r)/(r-r);if(n=rir(r),t=a&ao|0,i=o&ao|0,f=a>>>Jy|0,l=o>>>Jy|0,f&&Wy(e)?f=-1:f=1,i>lir){if(i>cir)return air(r,e);if(t<fir)return l===1?f*st*st:f*ot*ot;if(t>pir)return l===0?f*st*st:f*ot*ot;g=oir(Qy,n)}else g=sir(Qy,n,t);if(c=eir(e,0),m=(e-c)*g[0]+e*g[1],p=c*g[0],q=m+p,no.assign(q,Ie,1,0),y=Dy(Ie[0]),h=Dy(Ie[1]),y>=Yy){if((y-Yy|h)!==0||m+qir>q-p)return f*st*st}else if((y&ao)>=mir&&((y-gir|h)!==0||m<=q-p))return f*ot*ot;return q=vir(y,p,m),f*q}$y.exports=Zy});var Z=u((u_r,zy)=>{"use strict";var yir=Ky();zy.exports=yir});var rh=u((s_r,xy)=>{"use strict";var hir=Z(),wir=1/12,dir=1/360,bir=1/1260;function Eir(r){var e;switch(r){case 0:return .08106146679532726;case 1:return .04134069595540929;case 2:return .02767792568499834;case 3:return .02079067210376509;case 4:return .01664469118982119;case 5:return .01387612882307075;case 6:return .01189670994589177;case 7:return .01041126526197209;case 8:return .009255462182712733;case 9:return .00833056343336287;default:return r+=1,e=hir(r,2),(wir-(dir-bir/e)/e)/r}}xy.exports=Eir});var th=u((o_r,eh)=>{"use strict";var uo=ir(),Nir=Gt(),Air=W(),so=X(),da=M(),ba=rh(),_ir=1/6;function Tir(r,e,t){var i,n,a,s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T,N,L,$,rr,er,ar;for(T=uo((e+1)*t),f=e-T+1,N=1-t,L=t/N,l=(e+1)*L,s=e*t*N,a=Air(s),y=1.15+2.53*a,q=-.0873+.0248*y+.01*t,h=e*t+.5,i=(2.83+5.1/y)*a,g=.92-4.2/y,n=.86*g,d=(T+.5)*da((T+1)/(L*f)),d+=ba(T)+ba(e-T);;){if(er=r(),er<=n)return rr=er/g-.43,L=rr*(2*q/(.5-so(rr))+y)+h,uo(L);if(er>=g?rr=r()-.5:(rr=er/g-.93,rr=Nir(rr)*.5-rr,er=g*r()),c=.5-so(rr),w=uo(rr*(2*q/c+y)+h),!(w<0||w>e))if(er=er*i/(q/(c*c)+y),p=so(w-T),p>15){if(er=da(er),o=p/s,v=(p/3+.625)*p,v+=_ir,v/=s,o*=v+.5,$=-(p*p)/(2*s),er<$-o||er<=$+o&&(m=e-w+1,ar=d+(e+1)*da(f/m),ar+=(w+.5)*da(m*L/(w+1)),ar+=-(ba(w)+ba(e-w)),er<=ar))return w}else{if(b=1,T<w)for(O=T;O<=w;O++)b*=l/O-L;else if(T>w)for(O=w;O<=T;O++)er*=l/O-L;if(er<=b)return w}}}eh.exports=Tir});var ah=u((v_r,nh)=>{"use strict";var Oir=Qq(),Sir=th();function ih(r,e,t){return t>.5?e-ih(r,e,1-t):e*t<10?Oir(r,e,t):Sir(r,e,t)}nh.exports=ih});var oo=u((f_r,ph)=>{"use strict";var Le=_(),Ea=hr(),uh=Or(),sh=Sr(),oh=fr(),vh=sr(),fh=U(),Iir=Ir(),lh=E(),Lir=Rq(),Fir=Cq(),Na=ce().factory,Rir=Mr(),Aa=k(),Pir=Yq(),ch=ah();function Mir(){var r,e,t,i,n,a;if(arguments.length===0)e=Na();else if(arguments.length===1){if(r=arguments[0],!sh(r))throw new TypeError(Aa("invalid argument. Options argument must be an object. Value: `%s`.",r));if(vh(r,"prng")){if(!oh(r.prng))throw new TypeError(Aa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=Na(r)}else{if(n=arguments[0],a=arguments[1],i=Pir(n,a),i)throw i;if(arguments.length>2){if(r=arguments[2],!sh(r))throw new TypeError(Aa("invalid argument. Options argument must be an object. Value: `%s`.",r));if(vh(r,"prng")){if(!oh(r.prng))throw new TypeError(Aa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=Na(r)}else e=Na()}return n===void 0?t=g:t=m,Le(t,"NAME","binomial"),r&&r.prng?(Le(t,"seed",null),Le(t,"seedLength",null),uh(t,"state",fh(null),Iir),Le(t,"stateLength",null),Le(t,"byteLength",null),Le(t,"toJSON",fh(null)),Le(t,"PRNG",e)):(Ea(t,"seed",s),Ea(t,"seedLength",o),uh(t,"state",l,c),Ea(t,"stateLength",v),Ea(t,"byteLength",f),Le(t,"toJSON",p),Le(t,"PRNG",e),e=e.normalized),t;function s(){return e.seed}function o(){return e.seedLength}function v(){return e.stateLength}function f(){return e.byteLength}function l(){return e.state}function c(q){e.state=q}function p(){var q={};return q.type="PRNG",q.name=t.NAME,q.state=Rir(e.state),n===void 0?q.params=[]:q.params=[n,a],q}function m(){return ch(e,n,a)}function g(q,y){return lh(q)||lh(y)||!Lir(q)||!Fir(y)?NaN:ch(e,q,y)}}ph.exports=Mir});var gh=u((l_r,mh)=>{"use strict";var Vir=oo(),Cir=Vir();mh.exports=Cir});var hh=u((c_r,yh)=>{"use strict";var Gir=_(),qh=gh(),Bir=oo();Gir(qh,"factory",Bir);yh.exports=qh});var dh=u((p_r,wh)=>{"use strict";var jir=ir();function Hir(r){return jir(r)===r&&r>=0}wh.exports=Hir});var Qr=u((m_r,bh)=>{"use strict";var Uir=dh();bh.exports=Uir});var Nh=u((g_r,Eh)=>{"use strict";var vo=Vi().isPrimitive,xi=k();function Wir(r,e,t){return vo(r)?vo(e)?vo(t)?t>r?new RangeError(xi("invalid argument. Third argument must be less than or equal to the first argument. Value: `%u`.",t)):e>r?new RangeError(xi("invalid argument. Second argument must be less than or equal to the first argument. Value: `%u`.",e)):null:new TypeError(xi("invalid argument. Third argument must be a nonnegative integer. Value: `%s`.",t)):new TypeError(xi("invalid argument. Second argument must be a nonnegative integer. Value: `%s`.",e)):new TypeError(xi("invalid argument. First argument must be a nonnegative integer. Value: `%s`.",r))}Eh.exports=Wir});var _h=u((q_r,Ah)=>{"use strict";var kir=qr();function Xir(r){return r===0&&1/r===kir}Ah.exports=Xir});var fo=u((y_r,Th)=>{"use strict";var Dir=_h();Th.exports=Dir});var Sh=u((h_r,Oh)=>{"use strict";function Yir(r){return r===0?.0416666666666666:.0416666666666666+r*(-.001388888888887411+r*2480158728947673e-20)}Oh.exports=Yir});var Lh=u((w_r,Ih)=>{"use strict";function Jir(r){return r===0?-27557314351390663e-23:-27557314351390663e-23+r*(2087572321298175e-24+r*-11359647557788195e-27)}Ih.exports=Jir});var Rh=u((d_r,Fh)=>{"use strict";var Qir=Sh(),Zir=Lh();function $ir(r,e){var t,i,n,a;return a=r*r,n=a*a,i=a*Qir(a),i+=n*n*Zir(a),t=.5*a,n=1-t,n+(1-n-t+(a*i-r*e))}Fh.exports=$ir});var lo=u((b_r,Ph)=>{"use strict";var Kir=Rh();Ph.exports=Kir});var Ch=u((E_r,Vh)=>{"use strict";var Mh=-.16666666666666632,zir=.00833333333332249,xir=-.0001984126982985795,rnr=27557313707070068e-22,enr=-25050760253406863e-24,tnr=158969099521155e-24;function inr(r,e){var t,i,n,a;return a=r*r,n=a*a,t=zir+a*(xir+a*rnr)+a*n*(enr+a*tnr),i=a*r,e===0?r+i*(Mh+a*t):r-(a*(.5*e-i*t)-e-i*Mh)}Vh.exports=inr});var co=u((N_r,Gh)=>{"use strict";var nnr=Ch();Gh.exports=nnr});var jh=u((A_r,Bh)=>{"use strict";var anr=Mt(),po;anr===!0?po=0:po=1;Bh.exports=po});var Wh=u((__r,Uh)=>{"use strict";var unr=Lr(),snr=Ar(),onr=jh(),Hh=new snr(1),vnr=new unr(Hh.buffer);function fnr(r){return Hh[0]=r,vnr[onr]}Uh.exports=fnr});var Xh=u((T_r,kh)=>{"use strict";var lnr=Wh();kh.exports=lnr});var Yh=u((O_r,Dh)=>{"use strict";function cnr(r,e){var t,i;for(t=[],i=0;i<e;i++)t.push(r);return t}Dh.exports=cnr});var Qh=u((S_r,Jh)=>{"use strict";var pnr=Yh();Jh.exports=pnr});var $h=u((I_r,Zh)=>{"use strict";var mnr=Qh();function gnr(r){return mnr(0,r)}Zh.exports=gnr});var zh=u((L_r,Kh)=>{"use strict";var qnr=$h();Kh.exports=qnr});var iw=u((F_r,tw)=>{"use strict";var ynr=ir(),_a=Vt(),Sa=zh(),rw=[10680707,7228996,1387004,2578385,16069853,12639074,9804092,4427841,16666979,11263675,12935607,2387514,4345298,14681673,3074569,13734428,16653803,1880361,10960616,8533493,3062596,8710556,7349940,6258241,3772886,3769171,3798172,8675211,12450088,3874808,9961438,366607,15675153,9132554,7151469,3571407,2607881,12013382,4155038,6285869,7677882,13102053,15825725,473591,9065106,15363067,6271263,9264392,5636912,4652155,7056368,13614112,10155062,1944035,9527646,15080200,6658437,6231200,6832269,16767104,5075751,3212806,1398474,7579849,6349435,12618859],hnr=[1.570796251296997,7549789415861596e-23,5390302529957765e-30,3282003415807913e-37,1270655753080676e-44,12293330898111133e-52,27337005381646456e-60,21674168387780482e-67],mo=16777216,go=5960464477539063e-23,Ta=Sa(20),xh=Sa(20),Oa=Sa(20),wr=Sa(20);function ew(r,e,t,i,n,a,s,o,v){var f,l,c,p,m,g,q,y,h;for(p=a,h=i[t],y=t,m=0;y>0;m++)l=go*h|0,wr[m]=h-mo*l|0,h=i[y-1]+l,y-=1;if(h=_a(h,n),h-=8*ynr(h*.125),q=h|0,h-=q,c=0,n>0?(m=wr[t-1]>>24-n,q+=m,wr[t-1]-=m<<24-n,c=wr[t-1]>>23-n):n===0?c=wr[t-1]>>23:h>=.5&&(c=2),c>0){for(q+=1,f=0,m=0;m<t;m++)y=wr[m],f===0?y!==0&&(f=1,wr[m]=16777216-y):wr[m]=16777215-y;if(n>0)switch(n){case 1:wr[t-1]&=8388607;break;case 2:wr[t-1]&=4194303;break}c===2&&(h=1-h,f!==0&&(h-=_a(1,n)))}if(h===0){for(y=0,m=t-1;m>=a;m--)y|=wr[m];if(y===0){for(g=1;wr[a-g]===0;g++);for(m=t+1;m<=t+g;m++){for(v[o+m]=rw[s+m],l=0,y=0;y<=o;y++)l+=r[y]*v[o+(m-y)];i[m]=l}return t+=g,ew(r,e,t,i,n,a,s,o,v)}for(t-=1,n-=24;wr[t]===0;)t-=1,n-=24}else h=_a(h,-n),h>=mo?(l=go*h|0,wr[t]=h-mo*l|0,t+=1,n+=24,wr[t]=l):wr[t]=h|0;for(l=_a(1,n),m=t;m>=0;m--)i[m]=l*wr[m],l*=go;for(m=t;m>=0;m--){for(l=0,g=0;g<=p&&g<=t-m;g++)l+=hnr[g]*i[m+g];Oa[t-m]=l}for(l=0,m=t;m>=0;m--)l+=Oa[m];for(c===0?e[0]=l:e[0]=-l,l=Oa[0]-l,m=1;m<=t;m++)l+=Oa[m];return c===0?e[1]=l:e[1]=-l,q&7}function wnr(r,e,t,i){var n,a,s,o,v,f,l,c,p;for(a=4,o=i-1,s=(t-3)/24|0,s<0&&(s=0),f=t-24*(s+1),c=s-o,p=o+a,l=0;l<=p;l++)c<0?Ta[l]=0:Ta[l]=rw[c],c+=1;for(l=0;l<=a;l++){for(n=0,c=0;c<=o;c++)n+=r[c]*Ta[o+(l-c)];xh[l]=n}return v=a,ew(r,e,v,xh,f,a,s,o,Ta)}tw.exports=wnr});var aw=u((R_r,nw)=>{"use strict";var dnr=Math.round;nw.exports=dnr});var qo=u((P_r,uw)=>{"use strict";var bnr=aw();uw.exports=bnr});var fw=u((M_r,vw)=>{"use strict";var Enr=qo(),sw=kr(),Nnr=.6366197723675814,Anr=1.5707963267341256,_nr=6077100506506192e-26,Tnr=6077100506303966e-26,Onr=20222662487959506e-37,Snr=20222662487111665e-37,Inr=84784276603689e-45,ow=2047;function Lnr(r,e,t){var i,n,a,s,o,v,f;return n=Enr(r*Nnr),s=r-n*Anr,o=n*_nr,f=e>>20|0,t[0]=s-o,i=sw(t[0]),v=f-(i>>20&ow),v>16&&(a=s,o=n*Tnr,s=a-o,o=n*Onr-(a-s-o),t[0]=s-o,i=sw(t[0]),v=f-(i>>20&ow),v>49&&(a=s,o=n*Snr,s=a-o,o=n*Inr-(a-s-o),t[0]=s-o)),t[1]=s-t[0]-o,n}vw.exports=Lnr});var cw=u((V_r,lw)=>{"use strict";var Fnr=tt(),Rnr=Zi(),Pnr=io(),Mnr=kr(),Vnr=Xh(),Cnr=Qi(),Gnr=iw(),Ia=fw(),Bnr=0,jnr=16777216,vt=1.5707963267341256,Bt=6077100506506192e-26,La=2*Bt,Fa=3*Bt,Ra=4*Bt,Hnr=598523,Unr=1072243195,Wnr=1073928572,knr=1074752122,Xnr=1074977148,Dnr=1075183036,Ynr=1075388923,Jnr=1075594811,Qnr=1094263291,rn=[0,0,0],en=[0,0];function Znr(r,e){var t,i,n,a,s,o,v,f;if(n=Mnr(r)|0,a=n&Fnr|0,a<=Unr)return e[0]=r,e[1]=0,0;if(a<=knr)return(a&Pnr)===Hnr?Ia(r,a,e):a<=Wnr?n>0?(f=r-vt,e[0]=f-Bt,e[1]=f-e[0]-Bt,1):(f=r+vt,e[0]=f+Bt,e[1]=f-e[0]+Bt,-1):n>0?(f=r-2*vt,e[0]=f-La,e[1]=f-e[0]-La,2):(f=r+2*vt,e[0]=f+La,e[1]=f-e[0]+La,-2);if(a<=Jnr)return a<=Dnr?a===Xnr?Ia(r,a,e):n>0?(f=r-3*vt,e[0]=f-Fa,e[1]=f-e[0]-Fa,3):(f=r+3*vt,e[0]=f+Fa,e[1]=f-e[0]+Fa,-3):a===Ynr?Ia(r,a,e):n>0?(f=r-4*vt,e[0]=f-Ra,e[1]=f-e[0]-Ra,4):(f=r+4*vt,e[0]=f+Ra,e[1]=f-e[0]+Ra,-4);if(a<Qnr)return Ia(r,a,e);if(a>=Rnr)return e[0]=NaN,e[1]=NaN,0;for(t=Vnr(r),i=(a>>20)-1046,f=Cnr(a-(i<<20|0),t),o=0;o<2;o++)rn[o]=f|0,f=(f-rn[o])*jnr;for(rn[2]=f,s=3;rn[s-1]===Bnr;)s-=1;return v=Gnr(rn,en,i,s,1),n<0?(e[0]=-en[0],e[1]=-en[1],-v):(e[0]=en[0],e[1]=en[1],v)}lw.exports=Znr});var yo=u((C_r,pw)=>{"use strict";var $nr=cw();pw.exports=$nr});var qw=u((G_r,gw)=>{"use strict";var Knr=tt(),znr=Zi(),xnr=kr(),mw=lo(),ho=co(),rar=yo(),ear=1072243195,tar=1045430272,Fe=[0,0];function iar(r){var e,t;if(e=xnr(r),e&=Knr,e<=ear)return e<tar?r:ho(r,0);if(e>=znr)return NaN;switch(t=rar(r,Fe),t&3){case 0:return ho(Fe[0],Fe[1]);case 1:return mw(Fe[0],Fe[1]);case 2:return-ho(Fe[0],Fe[1]);default:return-mw(Fe[0],Fe[1])}}gw.exports=iar});var ni=u((B_r,yw)=>{"use strict";var nar=qw();yw.exports=nar});var Re=u((j_r,hw)=>{"use strict";var aar=3.141592653589793;hw.exports=aar});var tn=u((H_r,ww)=>{"use strict";var uar=2.5066282746310007;ww.exports=uar});var bw=u((U_r,dw)=>{"use strict";function sar(r){return r===0?.08333333333334822:.08333333333334822+r*(.0034722222160545866+r*(-.0026813261780578124+r*(-.00022954996161337813+r*.0007873113957930937)))}dw.exports=sar});var Aw=u((W_r,Nw)=>{"use strict";var oar=tn(),Ew=Z(),far=H(),lar=bw(),car=143.01608;function par(r){var e,t,i;return e=1/r,e=1+e*lar(e),t=far(r),r>car?(i=Ew(r,.5*r-.25),t=i*(i/t)):t=Ew(r,r-.5)/t,oar*t*e}Nw.exports=par});var Tw=u((k_r,_w)=>{"use strict";var mar=.5772156649015329;_w.exports=mar});var Sw=u((X_r,Ow)=>{"use strict";var gar=Tw();function qar(r,e){return e/((1+gar*r)*r)}Ow.exports=qar});var Lw=u((D_r,Iw)=>{"use strict";function yar(r){var e,t,i;return r===0?1:(r<0?e=-r:e=r,e<=1?(t=1+r*(.4942148268014971+r*(.20744822764843598+r*(.04763678004571372+r*(.010421379756176158+r*(.0011913514700658638+r*(.00016011952247675185+r*0)))))),i=1+r*(.0714304917030273+r*(-.23459179571824335+r*(.035823639860549865+r*(.011813978522206043+r*(-.004456419138517973+r*(.0005396055804933034+r*-23158187332412014e-21))))))):(r=1/r,t=0+r*(.00016011952247675185+r*(.0011913514700658638+r*(.010421379756176158+r*(.04763678004571372+r*(.20744822764843598+r*(.4942148268014971+r*1)))))),i=-23158187332412014e-21+r*(.0005396055804933034+r*(-.004456419138517973+r*(.011813978522206043+r*(.035823639860549865+r*(-.23459179571824335+r*(.0714304917030273+r*1))))))),t/i)}Iw.exports=yar});var Bw=u((Y_r,Gw)=>{"use strict";var har=E(),war=Nr(),dar=fo(),Fw=X(),bar=ir(),Ear=ni(),Rw=F(),Pw=qr(),Mw=Re(),Vw=Aw(),Cw=Sw(),Nar=Lw();function Aar(r){var e,t,i,n;if(war(r)&&r<0||r===Pw||har(r))return NaN;if(r===0)return dar(r)?Pw:Rw;if(r>171.61447887182297)return Rw;if(r<-170.5674972726612)return 0;if(t=Fw(r),t>33)return r>=0?Vw(r):(i=bar(t),(i&1)===0?e=-1:e=1,n=t-i,n>.5&&(i+=1,n=t-i),n=t*Ear(Mw*n),e*Mw/(Fw(n)*Vw(t)));for(n=1;r>=3;)r-=1,n*=r;for(;r<0;){if(r>-1e-9)return Cw(r,n);n/=r,r+=1}for(;r<2;){if(r<1e-9)return Cw(r,n);n/=r,r+=1}return r===2?n:(r-=2,n*Nar(r))}Gw.exports=Aar});var Zr=u((J_r,jw)=>{"use strict";var _ar=Bw();jw.exports=_ar});var nn=u((Q_r,Hw)=>{"use strict";var Tar=170;Hw.exports=Tar});var Uw=u((Z_r,Oar)=>{Oar.exports=[1,1,2,6,24,120,720,5040,40320,362880,3628800,39916800,479001600,6227020800,87178291200,1307674368e3,20922789888e3,355687428096e3,6402373705728e3,121645100408832e3,243290200817664e4,5109094217170944e4,11240007277776077e5,2585201673888498e7,6204484017332394e8,15511210043330986e9,40329146112660565e10,10888869450418352e12,30488834461171387e13,8841761993739702e15,26525285981219107e16,8222838654177922e18,2631308369336935e20,8683317618811886e21,29523279903960416e22,10333147966386145e24,37199332678990125e25,13763753091226346e27,5230226174666011e29,20397882081197444e30,8159152832478977e32,3345252661316381e34,140500611775288e37,6041526306337383e37,2658271574788449e39,11962222086548019e40,5502622159812089e42,25862324151116818e43,12413915592536073e45,6082818640342675e47,30414093201713376e48,15511187532873822e50,8065817517094388e52,42748832840600255e53,2308436973392414e56,12696403353658276e57,7109985878048635e59,40526919504877214e60,23505613312828785e62,13868311854568984e64,832098711274139e67,5075802138772248e68,3146997326038794e70,198260831540444e73,12688693218588417e73,8247650592082472e75,5443449390774431e77,3647111091818868e79,24800355424368305e80,1711224524281413e83,11978571669969892e84,8504785885678623e86,61234458376886085e87,44701154615126844e89,3307885441519386e92,248091408113954e95,18854947016660504e95,14518309202828587e97,11324281178206297e99,8946182130782976e101,7156945704626381e103,5797126020747368e105,4753643337012842e107,3945523969720659e109,3314240134565353e111,281710411438055e114,24227095383672734e114,2107757298379528e117,18548264225739844e118,1650795516090846e121,14857159644817615e122,1352001527678403e125,12438414054641308e126,11567725070816416e128,1087366156656743e131,1032997848823906e133,9916779348709496e134,9619275968248212e136,9426890448883248e138,9332621544394415e140,9332621544394415e142,942594775983836e145,9614466715035127e146,990290071648618e149,10299016745145628e150,1081396758240291e153,11462805637347084e154,1226520203196138e157,1324641819451829e159,14438595832024937e160,1588245541522743e163,17629525510902446e164,1974506857221074e167,22311927486598138e168,25435597334721877e170,2925093693493016e173,3393108684451898e175,3969937160808721e177,4684525849754291e179,5574585761207606e181,6689502913449127e183,8094298525273444e185,9875044200833601e187,1214630436702533e190,1506141741511141e192,1882677176888926e194,2372173242880047e196,30126600184576594e197,3856204823625804e200,4974504222477287e202,6466855489220474e204,847158069087882e207,11182486511960043e208,14872707060906857e210,19929427461615188e212,26904727073180504e214,3659042881952549e217,5012888748274992e219,6917786472619489e221,9615723196941089e223,13462012475717526e225,1898143759076171e228,2695364137888163e230,3854370717180073e232,55502938327393044e233,8047926057471992e236,11749972043909107e238,1727245890454639e241,25563239178728654e242,380892263763057e246,5713383956445855e247,862720977423324e250,13113358856834524e251,20063439050956823e253,30897696138473508e255,4789142901463394e258,7471062926282894e260,11729568794264145e262,1853271869493735e265,29467022724950384e266,47147236359920616e268,7590705053947219e271,12296942187394494e273,20044015765453026e275,3287218585534296e278,5423910666131589e280,9003691705778438e282,1503616514864999e285,25260757449731984e286,4269068009004705e289,7257415615307999e291]});var kw=u(($_r,Ww)=>{"use strict";var Sar=E(),Iar=Nr(),Lar=Zr(),Far=F(),Rar=nn(),Par=Uw();function Mar(r){return Sar(r)?NaN:Iar(r)?r<0?NaN:r<=Rar?Par[r]:Far:Lar(r+1)}Ww.exports=Mar});var Pa=u((K_r,Xw)=>{"use strict";var Var=kw();Xw.exports=Var});var Yw=u((z_r,Dw)=>{"use strict";var ft=Pa();function Car(r,e,t,i){var n,a,s;for(i<t?(n=ft(t)*ft(e+t-i)/(ft(e+t)*ft(t-i)),s=0):(n=ft(e)*ft(i)/(ft(i-t)*ft(e+t)),s=i-t),a=r();a>n;)a-=n,n*=(e-s)*(i-s)/((s+1)*(t-i+1+s)),s+=1;return s}Dw.exports=Car});var Qw=u((x_r,Jw)=>{"use strict";var Ma=Yw();function Gar(r,e,t,i){var n,a,s,o;return i>e/2?(s=e-i,2*t<=e?(n=t,a=e-t,o=Ma(r,n,a,s),t-o):(a=t,n=e-t,o=Ma(r,n,a,s),i-e+t+o)):(s=i,2*t<=e?(n=t,a=e-t,o=Ma(r,n,a,s),o):(n=e-t,a=t,o=Ma(r,n,a,s),i-o))}Jw.exports=Gar});var bo=u((rTr,td)=>{"use strict";var Pe=_(),Va=hr(),Zw=Or(),$w=Sr(),Kw=fr(),zw=sr(),xw=U(),Bar=Ir(),Ca=ce().factory,wo=Qr(),rd=F(),jar=Mr(),Ga=k(),Har=Nh(),ed=Qw();function Uar(){var r,e,t,i,n,a,s;if(arguments.length===0)e=Ca();else if(arguments.length===1){if(r=arguments[0],!$w(r))throw new TypeError(Ga("invalid argument. Options argument must be an object. Value: `%s`.",r));if(zw(r,"prng")){if(!Kw(r.prng))throw new TypeError(Ga("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=Ca(r)}else{if(n=arguments[0],a=arguments[1],s=arguments[2],i=Har(n,a,s),i)throw i;if(arguments.length>3){if(r=arguments[3],!$w(r))throw new TypeError(Ga("invalid argument. Options argument must be an object. Value: `%s`.",r));if(zw(r,"prng")){if(!Kw(r.prng))throw new TypeError(Ga("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=Ca(r)}else e=Ca()}return n===void 0?t=q:t=g,Pe(t,"NAME","hypergeometric"),r&&r.prng?(Pe(t,"seed",null),Pe(t,"seedLength",null),Zw(t,"state",xw(null),Bar),Pe(t,"stateLength",null),Pe(t,"byteLength",null),Pe(t,"toJSON",xw(null)),Pe(t,"PRNG",e)):(Va(t,"seed",o),Va(t,"seedLength",v),Zw(t,"state",c,p),Va(t,"stateLength",f),Va(t,"byteLength",l),Pe(t,"toJSON",m),Pe(t,"PRNG",e),e=e.normalized),t;function o(){return e.seed}function v(){return e.seedLength}function f(){return e.stateLength}function l(){return e.byteLength}function c(){return e.state}function p(y){e.state=y}function m(){var y={};return y.type="PRNG",y.name=t.NAME,y.state=jar(e.state),n===void 0?y.params=[]:y.params=[n,a,s],y}function g(){return ed(e,n,a,s)}function q(y,h,b){return y===rd||h===rd||!wo(y)||!wo(h)||!wo(b)||b>y?NaN:ed(e,y,h,b)}}td.exports=Uar});var nd=u((eTr,id)=>{"use strict";var War=bo(),kar=War();id.exports=kar});var sd=u((tTr,ud)=>{"use strict";var Xar=_(),ad=nd(),Dar=bo();Xar(ad,"factory",Dar);ud.exports=ad});var vd=u((iTr,od)=>{"use strict";var Yar=H();function Jar(r,e){for(var t=r(),i=1;t>Yar(-e);)i+=1,t*=r();return i-1}od.exports=Jar});var ld=u((nTr,fd)=>{"use strict";var Qar=ir();function Zar(r){return Qar(r)===r&&r<0}fd.exports=Zar});var pd=u((aTr,cd)=>{"use strict";var $ar=ld();cd.exports=$ar});var qd=u((uTr,gd)=>{"use strict";var Kar=kr(),Eo=lo(),md=co(),zar=yo(),xar=tt(),r0r=Zi(),Me=[0,0],e0r=1072243195,t0r=1044381696;function i0r(r){var e,t;if(e=Kar(r),e&=xar,e<=e0r)return e<t0r?1:Eo(r,0);if(e>=r0r)return NaN;switch(t=zar(r,Me),t&3){case 0:return Eo(Me[0],Me[1]);case 1:return-md(Me[0],Me[1]);case 2:return-Eo(Me[0],Me[1]);default:return md(Me[0],Me[1])}}gd.exports=i0r});var Ba=u((sTr,yd)=>{"use strict";var n0r=qd();yd.exports=n0r});var dd=u((oTr,wd)=>{"use strict";var a0r=E(),u0r=Pt(),hd=Ba(),No=ni(),s0r=X(),an=oa(),un=Re();function o0r(r){var e,t;return a0r(r)?NaN:u0r(r)?NaN:(t=r%2,e=s0r(t),e===0||e===1?an(0,t):e<.25?No(un*t):e<.75?(e=.5-e,an(hd(un*e),t)):e<1.25?(t=an(1,t)-t,No(un*t)):e<1.75?(e-=1.5,-an(hd(un*e),t)):(t-=an(2,t),No(un*t)))}wd.exports=o0r});var Ed=u((vTr,bd)=>{"use strict";var v0r=dd();bd.exports=v0r});var Ad=u((fTr,Nd)=>{"use strict";function f0r(r){return r===0?.06735230105312927:.06735230105312927+r*(.007385550860814029+r*(.0011927076318336207+r*(.00022086279071390839+r*25214456545125733e-21)))}Nd.exports=f0r});var Td=u((lTr,_d)=>{"use strict";function l0r(r){return r===0?.020580808432516733:.020580808432516733+r*(.0028905138367341563+r*(.0005100697921535113+r*(.00010801156724758394+r*44864094961891516e-21)))}_d.exports=l0r});var Sd=u((cTr,Od)=>{"use strict";function c0r(r){return r===0?1.3920053346762105:1.3920053346762105+r*(.7219355475671381+r*(.17193386563280308+r*(.01864591917156529+r*(.0007779424963818936+r*7326684307446256e-21))))}Od.exports=c0r});var Ld=u((pTr,Id)=>{"use strict";function p0r(r){return r===0?.21498241596060885:.21498241596060885+r*(.325778796408931+r*(.14635047265246445+r*(.02664227030336386+r*(.0018402845140733772+r*3194753265841009e-20))))}Id.exports=p0r});var Rd=u((mTr,Fd)=>{"use strict";function m0r(r){return r===0?-.032788541075985965:-.032788541075985965+r*(.006100538702462913+r*(-.0014034646998923284+r*.00031563207090362595))}Fd.exports=m0r});var Md=u((gTr,Pd)=>{"use strict";function g0r(r){return r===0?.01797067508118204:.01797067508118204+r*(-.0036845201678113826+r*(.000881081882437654+r*-.00031275416837512086))}Pd.exports=g0r});var Cd=u((qTr,Vd)=>{"use strict";function q0r(r){return r===0?-.010314224129834144:-.010314224129834144+r*(.0022596478090061247+r*(-.0005385953053567405+r*.0003355291926355191))}Vd.exports=q0r});var Bd=u((yTr,Gd)=>{"use strict";function y0r(r){return r===0?.6328270640250934:.6328270640250934+r*(1.4549225013723477+r*(.9777175279633727+r*(.22896372806469245+r*.013381091853678766)))}Gd.exports=y0r});var Hd=u((hTr,jd)=>{"use strict";function h0r(r){return r===0?2.4559779371304113:2.4559779371304113+r*(2.128489763798934+r*(.7692851504566728+r*(.10422264559336913+r*.003217092422824239)))}jd.exports=h0r});var Wd=u((wTr,Ud)=>{"use strict";function w0r(r){return r===0?.08333333333333297:.08333333333333297+r*(-.0027777777772877554+r*(.0007936505586430196+r*(-.00059518755745034+r*(.0008363399189962821+r*-.0016309293409657527))))}Ud.exports=w0r});var Dd=u((dTr,Xd)=>{"use strict";var d0r=E(),b0r=Pt(),E0r=X(),ai=M(),N0r=xt(),A0r=Ed(),_0r=Re(),Ao=F(),T0r=Ad(),O0r=Td(),S0r=Sd(),I0r=Ld(),L0r=Rd(),F0r=Md(),R0r=Cd(),P0r=Bd(),M0r=Hd(),V0r=Wd(),C0r=.07721566490153287,G0r=.3224670334241136,B0r=1,j0r=-.07721566490153287,H0r=.48383612272381005,U0r=-.1475877229945939,W0r=.06462494023913339,k0r=-.07721566490153287,X0r=1,D0r=.4189385332046727,ja=1.4616321449683622,Y0r=4503599627370496,J0r=72057594037927940,Q0r=13877787807814457e-33,kd=1.4616321449683622,Z0r=-.12148629053584961,$0r=-3638676997039505e-33;function K0r(r){var e,t,i,n,a,s,o,v,f,l,c,p,m;if(d0r(r)||b0r(r))return r;if(r===0)return Ao;if(r<0?(e=!0,r=-r):e=!1,r<Q0r)return-ai(r);if(e){if(r>=Y0r||(f=A0r(r),f===0))return Ao;t=ai(_0r/E0r(f*r))}if(r===1||r===2)return 0;if(r<2)switch(r<=.9?(m=-ai(r),r>=ja-1+.27?(c=1-r,i=0):r>=ja-1-.27?(c=r-(kd-1),i=1):(c=r,i=2)):(m=0,r>=ja+.27?(c=2-r,i=0):r>=ja-.27?(c=r-kd,i=1):(c=r-1,i=2)),i){case 0:p=c*c,s=C0r+p*T0r(p),a=p*(G0r+p*O0r(p)),o=c*s+a,m+=o-.5*c;break;case 1:p=c*c,l=p*c,s=H0r+l*L0r(l),a=U0r+l*F0r(l),n=W0r+l*R0r(l),o=p*s-($0r-l*(a+c*n)),m+=Z0r+o;break;case 2:s=c*(k0r+c*P0r(c)),a=X0r+c*M0r(c),m+=-.5*c+s/a;break}else if(r<8)switch(i=N0r(r),c=r-i,o=c*(j0r+c*I0r(c)),v=B0r+c*S0r(c),m=.5*c+o/v,p=1,i){case 7:p*=c+6;case 6:p*=c+5;case 5:p*=c+4;case 4:p*=c+3;case 3:p*=c+2,m+=ai(p)}else r<J0r?(f=ai(r),p=1/r,c=p*p,l=D0r+p*V0r(c),m=(r-.5)*(f-1)+l):m=r*(ai(r)-1);return e&&(m=t-m),m}Xd.exports=K0r});var pe=u((bTr,Yd)=>{"use strict";var z0r=Dd();Yd.exports=z0r});var Qd=u((ETr,Jd)=>{"use strict";var x0r=pd(),rur=pe();function eur(r){return x0r(r)?NaN:rur(r+1)}Jd.exports=eur});var ui=u((NTr,Zd)=>{"use strict";var tur=Qd();Zd.exports=tur});var Ha=u((ATr,$d)=>{"use strict";var iur=.9189385332046728;$d.exports=iur});var rb=u((_Tr,xd)=>{"use strict";var nur=ui(),Kd=ir(),aur=Gt(),uur=W(),zd=X(),Ua=M(),sur=Ha(),our=1/12,vur=1/360;function fur(r,e){var t,i,n,a,s,o,v,f,l,c;for(t=uur(e),v=2.53*t+.931,o=.02483*v-.059,i=1.1328/(v-3.4)+1.1239,s=-3.6224/(v-2)+.9277,n=.86*s;;){if(c=r(),c<=n)return l=c/s-.43,l*=2*o/(.5-zd(l))+v,l+=e+.445,Kd(l);if(c>=s?l=r()-.5:(l=c/s-.93,l=aur(l)*.5-l,c=s*r()),a=.5-zd(l),(a>=.013||a>=c)&&(f=Kd((2*o/a+v)*l+e+.445),c*=i/(o/(a*a)+v),l=(f+.5)*Ua(e/f),l+=-e-sur+f,l-=(our-vur/(f*f))/f,f>=10&&l>=Ua(c*t)||(l=f*Ua(e)-e-nur(f),f>=0&&f<=9&&l>=Ua(c))))return f}}xd.exports=fur});var tb=u((TTr,eb)=>{"use strict";var lur=vd(),cur=rb();function pur(r,e){return e<30?lur(r,e):cur(r,e)}eb.exports=pur});var _o=u((OTr,vb)=>{"use strict";var Ve=_(),Wa=hr(),ib=Or(),mur=at().isPrimitive,nb=Sr(),ab=fr(),ub=sr(),sb=U(),gur=Ir(),ka=ce().factory,qur=E(),yur=Mr(),Xa=k(),ob=tb();function hur(){var r,e,t,i;if(arguments.length===0)t=ka();else if(arguments.length===1&&nb(arguments[0]))if(e=arguments[0],ub(e,"prng")){if(!ab(e.prng))throw new TypeError(Xa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=ka(e);else{if(r=arguments[0],!mur(r))throw new TypeError(Xa("invalid argument. First argument must be a positive number. Value: `%s`.",r));if(arguments.length>1){if(e=arguments[1],!nb(e))throw new TypeError(Xa("invalid argument. Options argument must be an object. Value: `%s`.",e));if(ub(e,"prng")){if(!ab(e.prng))throw new TypeError(Xa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=ka(e)}else t=ka()}return r===void 0?i=p:i=c,Ve(i,"NAME","poisson"),e&&e.prng?(Ve(i,"seed",null),Ve(i,"seedLength",null),ib(i,"state",sb(null),gur),Ve(i,"stateLength",null),Ve(i,"byteLength",null),Ve(i,"toJSON",sb(null)),Ve(i,"PRNG",t)):(Wa(i,"seed",n),Wa(i,"seedLength",a),ib(i,"state",v,f),Wa(i,"stateLength",s),Wa(i,"byteLength",o),Ve(i,"toJSON",l),Ve(i,"PRNG",t),t=t.normalized),i;function n(){return t.seed}function a(){return t.seedLength}function s(){return t.stateLength}function o(){return t.byteLength}function v(){return t.state}function f(m){t.state=m}function l(){var m={};return m.type="PRNG",m.name=i.NAME,m.state=yur(t.state),r===void 0?m.params=[]:m.params=[r],m}function c(){return ob(t,r)}function p(m){return qur(m)||m<=0?NaN:ob(t,m)}}vb.exports=hur});var lb=u((STr,fb)=>{"use strict";var wur=_o(),dur=wur();fb.exports=dur});var mb=u((ITr,pb)=>{"use strict";var bur=_(),cb=lb(),Eur=_o();bur(cb,"factory",Eur);pb.exports=cb});var qb=u((LTr,gb)=>{"use strict";var Nur=fr(),Aur=Nur(Object.assign);gb.exports=Aur});var hb=u((FTr,yb)=>{"use strict";var _ur=Object.assign;yb.exports=_ur});var Da=u((RTr,wb)=>{"use strict";function Tur(r){return Object.keys(Object(r))}wb.exports=Tur});var bb=u((PTr,db)=>{"use strict";var Our=Da();function Sur(){return(Our(arguments)||"").length!==2}function Iur(){return Sur(1,2)}db.exports=Iur});var Nb=u((MTr,Eb)=>{"use strict";var Lur=typeof Object.keys<"u";Eb.exports=Lur});var To=u((VTr,Ab)=>{"use strict";var Fur=gr();function Rur(r){return Fur(r)==="[object Arguments]"}Ab.exports=Rur});var Ob=u((CTr,Tb)=>{"use strict";var Pur=To(),_b;function Mur(){return Pur(arguments)}_b=Mur();Tb.exports=_b});var Oo=u((GTr,Sb)=>{"use strict";var Vur=Object.prototype.propertyIsEnumerable;Sb.exports=Vur});var Fb=u((BTr,Lb)=>{"use strict";var Cur=Oo(),Ib;function Gur(){return!Cur.call("beep","0")}Ib=Gur();Lb.exports=Ib});var Pb=u((jTr,Rb)=>{"use strict";var Bur=Ft(),jur=ei().isPrimitive,Hur=_e().isPrimitive,Uur=Oo(),Wur=Fb();function kur(r,e){var t;return r==null?!1:(t=Uur.call(r,e),!t&&Wur&&Bur(r)?(e=+e,!jur(e)&&Hur(e)&&e>=0&&e<r.length):t)}Rb.exports=kur});var sn=u((HTr,Mb)=>{"use strict";var Xur=Pb();Mb.exports=Xur});var Cb=u((UTr,Vb)=>{"use strict";var Dur=sr(),Yur=sn(),Jur=Tt(),Qur=Nr(),Zur=Qt();function $ur(r){return r!==null&&typeof r=="object"&&!Jur(r)&&typeof r.length=="number"&&Qur(r.length)&&r.length>=0&&r.length<=Zur&&Dur(r,"callee")&&!Yur(r,"callee")}Vb.exports=$ur});var Io=u((WTr,Gb)=>{"use strict";var Kur=Ob(),zur=To(),xur=Cb(),So;Kur?So=zur:So=xur;Gb.exports=So});var Hb=u((kTr,jb)=>{"use strict";var rsr=Io(),Bb=Da(),esr=Array.prototype.slice;function tsr(r){return rsr(r)?Bb(esr.call(r)):Bb(r)}jb.exports=tsr});var Wb=u((XTr,Ub)=>{"use strict";var isr=sn(),nsr=Ir(),asr=isr(nsr,"prototype");Ub.exports=asr});var Xb=u((DTr,kb)=>{"use strict";var usr=sn(),ssr={toString:null},osr=!usr(ssr,"toString");kb.exports=osr});var Qb=u((YTr,Jb)=>{"use strict";var Db=ei(),vsr=Jt(),fsr=Ft().isPrimitive,lsr=_e().isPrimitive,Yb=k();function csr(r,e,t){var i,n;if(!vsr(r)&&!fsr(r))throw new TypeError(Yb("invalid argument. First argument must be an array-like object. Value: `%s`.",r));if(i=r.length,i===0)return-1;if(arguments.length===3){if(!lsr(t))throw new TypeError(Yb("invalid argument. Third argument must be an integer. Value: `%s`.",t));if(t>=0){if(t>=i)return-1;n=t}else n=i+t,n<0&&(n=0)}else n=0;if(Db(e)){for(;n<i;n++)if(Db(r[n]))return n}else for(;n<i;n++)if(r[n]===e)return n;return-1}Jb.exports=csr});var $b=u((JTr,Zb)=>{"use strict";var psr=Qb();Zb.exports=psr});var Lo=u((QTr,Kb)=>{"use strict";function msr(r){return r.constructor&&r.constructor.prototype===r}Kb.exports=msr});var zb=u((ZTr,gsr)=>{gsr.exports=["console","external","frame","frameElement","frames","innerHeight","innerWidth","outerHeight","outerWidth","pageXOffset","pageYOffset","parent","scrollLeft","scrollTop","scrollX","scrollY","self","webkitIndexedDB","webkitStorageInfo","window"]});var rE=u(($Tr,xb)=>{"use strict";var qsr=typeof window>"u"?void 0:window;xb.exports=qsr});var nE=u((KTr,iE)=>{"use strict";var ysr=sr(),hsr=$b(),eE=du(),wsr=Lo(),dsr=zb(),si=rE(),tE;function bsr(){var r;if(eE(si)==="undefined")return!1;for(r in si)try{hsr(dsr,r)===-1&&ysr(si,r)&&si[r]!==null&&eE(si[r])==="object"&&wsr(si[r])}catch{return!0}return!1}tE=bsr();iE.exports=tE});var uE=u((zTr,aE)=>{"use strict";var Esr=typeof window<"u";aE.exports=Esr});var vE=u((xTr,oE)=>{"use strict";var Nsr=nE(),sE=Lo(),Asr=uE();function _sr(r){if(Asr===!1&&!Nsr)return sE(r);try{return sE(r)}catch{return!1}}oE.exports=_sr});var fE=u((rOr,Tsr)=>{Tsr.exports=["toString","toLocaleString","valueOf","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","constructor"]});var pE=u((eOr,cE)=>{"use strict";var Osr=hu(),Fo=sr(),Ssr=Io(),Isr=Wb(),Lsr=Xb(),Fsr=vE(),lE=fE();function Rsr(r){var e,t,i,n,a,s,o;if(n=[],Ssr(r)){for(o=0;o<r.length;o++)n.push(o.toString());return n}if(typeof r=="string"){if(r.length>0&&!Fo(r,"0"))for(o=0;o<r.length;o++)n.push(o.toString())}else{if(i=typeof r=="function",i===!1&&!Osr(r))return n;t=Isr&&i}for(a in r)!(t&&a==="prototype")&&Fo(r,a)&&n.push(String(a));if(Lsr)for(e=Fsr(r),o=0;o<lE.length;o++)s=lE[o],!(e&&s==="constructor")&&Fo(r,s)&&n.push(String(s));return n}cE.exports=Rsr});var gE=u((tOr,mE)=>{"use strict";var Psr=bb(),Msr=Nb(),Vsr=Da(),Csr=Hb(),Gsr=pE(),Ya;Msr?Psr()?Ya=Csr:Ya=Vsr:Ya=Gsr;mE.exports=Ya});var yE=u((iOr,qE)=>{"use strict";var Bsr=gE();qE.exports=Bsr});var wE=u((nOr,hE)=>{"use strict";var jsr=typeof Object.getOwnPropertySymbols<"u";hE.exports=jsr});var EE=u((aOr,bE)=>{"use strict";var dE=Li(),Hsr=dE.getOwnPropertySymbols;function Usr(r){return Hsr(dE(r))}bE.exports=Usr});var AE=u((uOr,NE)=>{"use strict";function Wsr(){return[]}NE.exports=Wsr});var TE=u((sOr,_E)=>{"use strict";var ksr=wE(),Xsr=EE(),Dsr=AE(),Ro;ksr?Ro=Xsr:Ro=Dsr;_E.exports=Ro});var SE=u((oOr,OE)=>{"use strict";var Ysr=yE(),Jsr=TE(),Qsr=sn();function Zsr(r){var e,t,i;for(e=Ysr(r),t=Jsr(r),i=0;i<t.length;i++)Qsr(r,t[i])&&e.push(t[i]);return e}OE.exports=Zsr});var LE=u((vOr,IE)=>{"use strict";var $sr=SE();IE.exports=$sr});var PE=u((fOr,RE)=>{"use strict";var Ksr=LE(),FE=Li(),zsr=k();function xsr(r){var e,t,i,n,a,s,o;if(r==null)throw new TypeError(zsr("invalid argument. First argument must be a non-null object. Value: `%s`.",r));for(a=FE(r),s=1;s<arguments.length;s++)if(e=arguments[s],e!=null)for(t=Ksr(FE(e)),n=t.length,o=0;o<n;o++)i=t[o],a[i]=e[i];return a}RE.exports=xsr});var Ja=u((lOr,ME)=>{"use strict";var ror=qb(),eor=hb(),tor=PE(),Po;ror?Po=eor:Po=tor;ME.exports=Po});var BE=u((cOr,GE)=>{"use strict";var VE=at().isPrimitive,CE=k();function ior(r,e){return VE(r)?VE(e)?null:new TypeError(CE("invalid argument. Second argument must be a positive number. Value: `%s`.",e)):new TypeError(CE("invalid argument. First argument must be a positive number. Value: `%s`.",r))}GE.exports=ior});var kE=u((pOr,WE)=>{"use strict";var jE=M(),HE=W(),nor=Z(),UE=1/3;function aor(r,e,t){var i,n,a,s,o,v,f,l,c,p;for(t<1?(v=t+1-UE,o=1/HE(9*v),l=nor(r(),1/t)):(v=t-UE,o=1/HE(9*v),l=1),i=!0;i;){do f=e(),p=1+o*f;while(p<=0);p*=p*p,n=f*f,a=1-.331*n*n,s=.5*n+v*(1-p+jE(p)),c=r(),(c<a||jE(c)<s)&&(i=!1)}return v*p*l}WE.exports=aor});var YE=u((mOr,DE)=>{"use strict";var Mo=Z(),XE=M();function uor(r,e,t){var i,n,a,s,o,v,f,l;for(a=t-1,o=Mo(a+a,.5),i=!0;i===!0;)s=e(),f=.5*(1+s/o),f>=0&&f<=1&&(v=r(),n=Mo(s,4),l=8*t-12,l=1-n/l,v<=l?i=!1:(l+=.5*Mo(n/(8*t-8),2),v<l&&(l=a*XE(4*f*(1-f)),l+=s*s/2,l>=XE(v)&&(i=!1))));return f}DE.exports=uor});var QE=u((gOr,JE)=>{"use strict";var sor=Z(),Qa=M();function oor(r,e,t,i){var n,a,s,o,v,f,l,c,p,m,g;for(o=t-1,v=i-1,f=o+v,l=f*Qa(f),s=o/f,n=.5/sor(f,.5),a=!0;a===!0;)c=e(),m=s+c*n,m>=0&&m<=1&&(p=r(),g=o*Qa(m/o),g+=v*Qa((1-m)/v),g+=l+.5*c*c,g>=Qa(p)&&(a=!1));return m}JE.exports=oor});var KE=u((qOr,$E)=>{"use strict";var Vo=H(),ZE=Z(),Co=M();function vor(r,e,t){for(var i,n,a,s,o,v,f;;)if(s=r(),o=r(),v=ZE(s,1/e),f=ZE(o,1/t),a=v+f,a<=1)return a>0?v/a:(i=Co(s)/e,n=Co(o)/t,i>n?(n-=i,i=0):(i-=n,n=0),Vo(i-Co(Vo(i)+Vo(n))))}$E.exports=vor});var rN=u((yOr,xE)=>{"use strict";var zE=kE(),lor=YE(),cor=QE(),por=KE();function mor(r,e,t,i){var n,a;return t===i&&t>1.5?lor(r,e,t):t>1&&i>1?cor(r,e,t,i):t<1&&i<1?por(r,t,i):(n=zE(r,e,t),a=zE(r,e,i),n/(n+a))}xE.exports=mor});var Ho=u((hOr,fN)=>{"use strict";var Ce=_(),Za=hr(),eN=Or(),tN=Sr(),iN=Qe().isPrimitive,nN=fr(),oi=sr(),aN=U(),gor=Ir(),uN=Ki().factory,$a=ce().factory,sN=E(),Go=Yi(),Bo=Lr(),jo=Ot(),oN=Ja(),qor=Mr(),Ge=k(),yor=BE(),vN=rN();function hor(){var r,e,t,i,n,a,s,o,v;if(o=!0,arguments.length===0)n={copy:!1},a=$a(n);else if(arguments.length===1){if(n=arguments[0],!tN(n))throw new TypeError(Ge("invalid argument. Options argument must be an object. Value: `%s`.",n));if(oi(n,"copy")&&!iN(n.copy))throw new TypeError(Ge("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(oi(n,"prng")){if(!nN(n.prng))throw new TypeError(Ge("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(oi(n,"state")&&!jo(n.state))throw new TypeError(Ge("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=oN({},n),n.copy===!1?o=!1:n.state&&(n.state=Go(n.state.length,n.state,1,new Bo(n.state.length),1)),n.copy=!1,a=$a(n)}}else{if(t=arguments[0],i=arguments[1],v=yor(t,i),v)throw v;if(arguments.length>2){if(n=arguments[2],!tN(n))throw new TypeError(Ge("invalid argument. Options argument must be an object. Value: `%s`.",n));if(oi(n,"copy")&&!iN(n.copy))throw new TypeError(Ge("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(oi(n,"prng")){if(!nN(n.prng))throw new TypeError(Ge("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(oi(n,"state")&&!jo(n.state))throw new TypeError(Ge("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=oN({},n),n.copy===!1?o=!1:n.state&&(n.state=Go(n.state.length,n.state,1,new Bo(n.state.length),1)),n.copy=!1,a=$a(n)}}else n={copy:!1},a=$a(n)}return n&&n.prng?e=uN({prng:n.prng}):(n.state?r=n.state:(r=a.state,a.state=r),e=uN({state:r,copy:!1})),t===void 0?s=h:s=y,Ce(s,"NAME","beta"),n&&n.prng?(Ce(s,"seed",null),Ce(s,"seedLength",null),eN(s,"state",aN(null),gor),Ce(s,"stateLength",null),Ce(s,"byteLength",null),Ce(s,"toJSON",aN(null)),Ce(s,"PRNG",a)):(Za(s,"seed",f),Za(s,"seedLength",l),eN(s,"state",m,g),Za(s,"stateLength",c),Za(s,"byteLength",p),Ce(s,"toJSON",q),Ce(s,"PRNG",a),a=a.normalized),s;function f(){return a.seed}function l(){return a.seedLength}function c(){return a.stateLength}function p(){return a.byteLength}function m(){return a.state}function g(b){if(!jo(b))throw new TypeError(Ge("invalid argument. Must provide a Uint32Array. Value: `%s`.",b));o&&(b=Go(b.length,b,1,new Bo(b.length),1)),a.state=b}function q(){var b={};return b.type="PRNG",b.name=s.NAME,b.state=qor(a.state),t===void 0?b.params=[]:b.params=[t,i],b}function y(){return vN(a,e,t,i)}function h(b,d){return sN(b)||sN(d)||b<=0||d<=0?NaN:vN(a,e,b,d)}}fN.exports=hor});var cN=u((wOr,lN)=>{"use strict";var wor=Ho(),dor=wor();lN.exports=dor});var gN=u((dOr,mN)=>{"use strict";var bor=_(),pN=cN(),Eor=Ho();bor(pN,"factory",Eor);mN.exports=pN});var yN=u((bOr,qN)=>{"use strict";var Nor=M();function Aor(r,e){return-Nor(1-r())/e}qN.exports=Aor});var Uo=u((EOr,AN)=>{"use strict";var Be=_(),Ka=hr(),hN=Or(),_or=at().isPrimitive,wN=Sr(),dN=fr(),bN=sr(),EN=U(),Tor=Ir(),za=ce().factory,Oor=E(),Sor=Mr(),xa=k(),NN=yN();function Ior(){var r,e,t,i;if(arguments.length===0)t=za();else if(arguments.length===1&&wN(arguments[0]))if(e=arguments[0],bN(e,"prng")){if(!dN(e.prng))throw new TypeError(xa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=za(e);else{if(r=arguments[0],!_or(r))throw new TypeError(xa("invalid argument. First argument must be a positive number. Value: `%s`.",r));if(arguments.length>1){if(e=arguments[1],!wN(e))throw new TypeError(xa("invalid argument. Options argument must be an object. Value: `%s`.",e));if(bN(e,"prng")){if(!dN(e.prng))throw new TypeError(xa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=za(e)}else t=za()}return r===void 0?i=p:i=c,Be(i,"NAME","exponential"),e&&e.prng?(Be(i,"seed",null),Be(i,"seedLength",null),hN(i,"state",EN(null),Tor),Be(i,"stateLength",null),Be(i,"byteLength",null),Be(i,"toJSON",EN(null)),Be(i,"PRNG",t)):(Ka(i,"seed",n),Ka(i,"seedLength",a),hN(i,"state",v,f),Ka(i,"stateLength",s),Ka(i,"byteLength",o),Be(i,"toJSON",l),Be(i,"PRNG",t),t=t.normalized),i;function n(){return t.seed}function a(){return t.seedLength}function s(){return t.stateLength}function o(){return t.byteLength}function v(){return t.state}function f(m){t.state=m}function l(){var m={};return m.type="PRNG",m.name=i.NAME,m.state=Sor(t.state),r===void 0?m.params=[]:m.params=[r],m}function c(){return NN(t,r)}function p(m){return Oor(m)||m<=0?NaN:NN(t,m)}}AN.exports=Ior});var TN=u((NOr,_N)=>{"use strict";var Lor=Uo(),For=Lor();_N.exports=For});var IN=u((AOr,SN)=>{"use strict";var Ror=_(),ON=TN(),Por=Uo();Ror(ON,"factory",Por);SN.exports=ON});var PN=u((_Or,RN)=>{"use strict";var LN=at().isPrimitive,FN=k();function Mor(r,e){return LN(r)?LN(e)?null:new TypeError(FN("invalid argument. Second argument must be a positive number. Value: `%s`.",e)):new TypeError(FN("invalid argument. First argument must be a positive number. Value: `%s`.",r))}RN.exports=Mor});var CN=u((TOr,VN)=>{"use strict";var MN=M();function Vor(r,e,t,i,n){var a,s,o,v,f,l,c;for(a=!0;a;){do f=e(),c=1+n*f;while(c<=0);c*=c*c,s=f*f,o=1-.331*s*s,v=.5*s+i*(1-c+MN(c)),l=r(),(l<o||MN(l)<v)&&(a=!1)}return 1/t*i*c}VN.exports=Vor});var Yo=u((OOr,YN)=>{"use strict";var je=_(),r0=hr(),GN=Or(),BN=Sr(),Wo=Ot(),jN=Qe().isPrimitive,HN=fr(),vi=sr(),UN=U(),Cor=Ir(),WN=Ki().factory,e0=ce().factory,kN=E(),ko=W(),XN=Z(),Xo=Yi(),Do=Lr(),Gor=Mr(),DN=Ja(),He=k(),Bor=PN(),t0=CN(),i0=1/3;function jor(){var r,e,t,i,n,a,s,o,v,f,l;if(o=!0,arguments.length===0)n={copy:!1},a=e0(n);else if(arguments.length===1){if(n=arguments[0],!BN(n))throw new TypeError(He("invalid argument. Options argument must be an object. Value: `%s`.",n));if(vi(n,"copy")&&!jN(n.copy))throw new TypeError(He("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(vi(n,"prng")){if(!HN(n.prng))throw new TypeError(He("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(vi(n,"state")&&!Wo(n.state))throw new TypeError(He("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=DN({},n),n.copy===!1?o=!1:n.state&&(n.state=Xo(n.state.length,n.state,1,new Do(n.state.length),1)),n.copy=!1,a=e0(n)}}else{if(e=arguments[0],i=arguments[1],v=Bor(e,i),v)throw v;if(arguments.length>2){if(n=arguments[2],!BN(n))throw new TypeError(He("invalid argument. Options argument must be an object. Value: `%s`.",n));if(vi(n,"copy")&&!jN(n.copy))throw new TypeError(He("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(vi(n,"prng")){if(!HN(n.prng))throw new TypeError(He("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(vi(n,"state")&&!Wo(n.state))throw new TypeError(He("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=DN({},n),n.copy===!1?o=!1:n.state&&(n.state=Xo(n.state.length,n.state,1,new Do(n.state.length),1)),n.copy=!1,a=e0(n)}}else n={copy:!1},a=e0(n)}return n&&n.prng?t=WN({prng:n.prng}):(n.state?r=n.state:(r=a.state,a.state=r),t=WN({state:r,copy:!1})),e===void 0?s=O:(e>=1?(s=b,l=e-i0):(s=d,l=e+1-i0),f=1/ko(9*l)),je(s,"NAME","gamma"),n&&n.prng?(je(s,"seed",null),je(s,"seedLength",null),GN(s,"state",UN(null),Cor),je(s,"stateLength",null),je(s,"byteLength",null),je(s,"toJSON",UN(null)),je(s,"PRNG",a)):(r0(s,"seed",c),r0(s,"seedLength",p),GN(s,"state",q,y),r0(s,"stateLength",m),r0(s,"byteLength",g),je(s,"toJSON",h),je(s,"PRNG",a),a=a.normalized),s;function c(){return a.seed}function p(){return a.seedLength}function m(){return a.stateLength}function g(){return a.byteLength}function q(){return a.state}function y(w){if(!Wo(w))throw new TypeError(He("invalid argument. Must provide a Uint32Array. Value: `%s`.",w));o&&(w=Xo(w.length,w,1,new Do(w.length),1)),a.state=w}function h(){var w={};return w.type="PRNG",w.name=s.NAME,w.state=Gor(a.state),e===void 0?w.params=[]:w.params=[e,i],w}function b(){return t0(a,t,i,l,f)}function d(){return t0(a,t,i,l,f)*XN(a(),1/e)}function O(w,T){var N,L;return kN(w)||kN(T)||w<=0||T<=0?NaN:w<1?(L=w+1-i0,N=1/ko(9*L),t0(a,t,T,L,N)*XN(a(),1/w)):(L=w-i0,N=1/ko(9*L),t0(a,t,T,L,N))}}YN.exports=jor});var QN=u((SOr,JN)=>{"use strict";var Hor=Yo(),Uor=Hor();JN.exports=Uor});var Jo=u((IOr,$N)=>{"use strict";var Wor=_(),ZN=QN(),kor=Yo();Wor(ZN,"factory",kor);$N.exports=ZN});var Qo=u((LOr,tA)=>{"use strict";var lt=_(),n0=hr(),KN=Or(),Xor=at().isPrimitive,zN=Sr(),xN=fr(),rA=sr(),eA=U(),Dor=Ir(),Yor=E(),fi=Jo().factory,Jor=Mr(),a0=k();function Qor(){var r,e,t,i,n;if(arguments.length===0)r=fi();else if(arguments.length===1&&zN(arguments[0]))if(t=arguments[0],rA(t,"prng")){if(!xN(t.prng))throw new TypeError(a0("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));r=fi({prng:t.prng})}else r=fi(t);else{if(n=arguments[0],!Xor(n))throw new TypeError(a0("invalid argument. First argument must be a positive number. Value: `%s`.",n));if(arguments.length>1){if(t=arguments[1],!zN(t))throw new TypeError(a0("invalid argument. Options argument must be an object. Value: `%s`.",t));if(rA(t,"prng")){if(!xN(t.prng))throw new TypeError(a0("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));r=fi(n/2,.5,{prng:t.prng})}else r=fi(n/2,.5,t)}else r=fi(n/2,.5)}return n===void 0?i=m:i=p,e=r.PRNG,lt(i,"NAME","chisquare"),t&&t.prng?(lt(i,"seed",null),lt(i,"seedLength",null),KN(i,"state",eA(null),Dor),lt(i,"stateLength",null),lt(i,"byteLength",null),lt(i,"toJSON",eA(null))):(n0(i,"seed",a),n0(i,"seedLength",s),KN(i,"state",f,l),n0(i,"stateLength",o),n0(i,"byteLength",v),lt(i,"toJSON",c)),lt(i,"PRNG",e),i;function a(){return e.seed}function s(){return e.seedLength}function o(){return e.stateLength}function v(){return e.byteLength}function f(){return e.state}function l(g){e.state=g}function c(){var g={};return g.type="PRNG",g.name=i.NAME,g.state=Jor(e.state),n===void 0?g.params=[]:g.params=[n],g}function p(){return r()}function m(g){return Yor(g)||g<=0?NaN:r(g/2,.5)}}tA.exports=Qor});var nA=u((FOr,iA)=>{"use strict";var Zor=Qo(),$or=Zor();iA.exports=$or});var sA=u((ROr,uA)=>{"use strict";var Kor=_(),aA=nA(),zor=Qo();Kor(aA,"factory",zor);uA.exports=aA});var zo=u((POr,qA)=>{"use strict";var ct=_(),u0=hr(),oA=Or(),li=sr(),vA=at().isPrimitive,fA=Sr(),Zo=Ot(),lA=Qe().isPrimitive,xor=E(),cA=fr(),pA=U(),rvr=Ir(),s0=sA().factory,ci=Ki().factory,$o=Yi(),Ko=Lr(),mA=Ja(),evr=Mr(),me=k(),gA=W();function tvr(){var r,e,t,i,n,a,s,o;if(s=!0,arguments.length===0)n={copy:!1},t=ci(n);else if(arguments.length===1)if(fA(arguments[0])){if(n=arguments[0],li(n,"copy")&&!lA(n.copy))throw new TypeError(me("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(li(n,"prng")){if(!cA(n.prng))throw new TypeError(me("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));t=ci({prng:n.prng})}else{if(li(n,"state")&&!Zo(n.state))throw new TypeError(me("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=mA({},n),n.copy===!1?s=!1:n.state&&(n.state=$o(n.state.length,n.state,1,new Ko(n.state.length),1)),n.copy=!1,t=ci(n)}}else{if(o=arguments[0],!vA(o))throw new TypeError(me("invalid argument. First argument must be a positive number or an options object. Value: `%s`.",o));n={copy:!1},t=ci(n)}else{if(o=arguments[0],!vA(o))throw new TypeError(me("invalid argument. First argument must be a positive number. Value: `%s`.",o));if(n=arguments[1],!fA(n))throw new TypeError(me("invalid argument. Options argument must be an object. Value: `%s`.",n));if(li(n,"copy")&&!lA(n.copy))throw new TypeError(me("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(li(n,"prng")){if(!cA(n.prng))throw new TypeError(me("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));t=ci({prng:n.prng})}else{if(li(n,"state")&&!Zo(n.state))throw new TypeError(me("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=mA({},n),n.copy===!1?s=!1:n.state&&(n.state=$o(n.state.length,n.state,1,new Ko(n.state.length),1)),n.copy=!1,t=ci(n)}}return n&&n.prng?o===void 0?r=s0({prng:n.prng}):r=s0(o,{prng:n.prng}):(n.state?e=n.state:(e=t.state,t.state=e),o===void 0?r=s0({state:e,copy:!1}):r=s0(o,{state:e,copy:!1})),o===void 0?a=y:a=q,i=t.PRNG,ct(a,"NAME","t"),n&&n.prng?(ct(a,"seed",null),ct(a,"seedLength",null),oA(a,"state",pA(null),rvr),ct(a,"stateLength",null),ct(a,"byteLength",null),ct(a,"toJSON",pA(null))):(u0(a,"seed",v),u0(a,"seedLength",f),oA(a,"state",p,m),u0(a,"stateLength",l),u0(a,"byteLength",c),ct(a,"toJSON",g)),ct(a,"PRNG",i),a;function v(){return i.seed}function f(){return i.seedLength}function l(){return i.stateLength}function c(){return i.byteLength}function p(){return i.state}function m(h){if(!Zo(h))throw new TypeError(me("invalid argument. Must provide a Uint32Array. Value: `%s`.",h));s&&(h=$o(h.length,h,1,new Ko(h.length),1)),i.state=h}function g(){var h={};return h.type="PRNG",h.name=a.NAME,h.state=evr(i.state),o===void 0?h.params=[]:h.params=[o],h}function q(){return t()/gA(r()/o)}function y(h){return xor(h)||h<=0?NaN:t()/gA(r(h)/h)}}qA.exports=tvr});var hA=u((MOr,yA)=>{"use strict";var ivr=zo(),nvr=ivr();yA.exports=nvr});var bA=u((VOr,dA)=>{"use strict";var avr=_(),wA=hA(),uvr=zo();avr(wA,"factory",uvr);dA.exports=wA});var _A=u((COr,AA)=>{"use strict";var EA=Hr().isPrimitive,xo=k(),NA=ei();function svr(r,e){return!EA(r)||NA(r)?new TypeError(xo("invalid argument. First argument must be a number and not NaN. Value: `%s`.",r)):!EA(e)||NA(e)?new TypeError(xo("invalid argument. Second argument must be a number and not NaN. Value: `%s`.",e)):r>=e?new RangeError(xo("invalid argument. Minimum support must be less than maximum support. Value: `[%f, %f]`.",r,e)):null}AA.exports=svr});var OA=u((GOr,TA)=>{"use strict";function ovr(r,e,t){var i=r();return t*i+(1-i)*e}TA.exports=ovr});var rv=u((BOr,VA)=>{"use strict";var Ue=_(),o0=hr(),SA=Or(),IA=Sr(),LA=fr(),FA=sr(),RA=U(),vvr=Ir(),v0=ce().factory,PA=E(),fvr=Mr(),f0=k(),lvr=_A(),MA=OA();function cvr(){var r,e,t,i,n,a;if(arguments.length===0)e=v0();else if(arguments.length===1){if(r=arguments[0],!IA(r))throw new TypeError(f0("invalid argument. Options argument must be an object. Value: `%s`.",r));if(FA(r,"prng")){if(!LA(r.prng))throw new TypeError(f0("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=v0(r)}else{if(n=arguments[0],a=arguments[1],i=lvr(n,a),i)throw i;if(arguments.length>2){if(r=arguments[2],!IA(r))throw new TypeError(f0("invalid argument. Options argument must be an object. Value: `%s`.",r));if(FA(r,"prng")){if(!LA(r.prng))throw new TypeError(f0("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=v0(r)}else e=v0()}return n===void 0?t=g:t=m,Ue(t,"NAME","uniform"),r&&r.prng?(Ue(t,"seed",null),Ue(t,"seedLength",null),SA(t,"state",RA(null),vvr),Ue(t,"stateLength",null),Ue(t,"byteLength",null),Ue(t,"toJSON",RA(null)),Ue(t,"PRNG",e)):(o0(t,"seed",s),o0(t,"seedLength",o),SA(t,"state",l,c),o0(t,"stateLength",v),o0(t,"byteLength",f),Ue(t,"toJSON",p),Ue(t,"PRNG",e),e=e.normalized),t;function s(){return e.seed}function o(){return e.seedLength}function v(){return e.stateLength}function f(){return e.byteLength}function l(){return e.state}function c(q){e.state=q}function p(){var q={};return q.type="PRNG",q.name=t.NAME,q.state=fvr(e.state),n===void 0?q.params=[]:q.params=[n,a],q}function m(){return MA(e,n,a)}function g(q,y){return PA(q)||PA(y)||q>=y?NaN:MA(e,q,y)}}VA.exports=cvr});var GA=u((jOr,CA)=>{"use strict";var pvr=rv(),mvr=pvr();CA.exports=mvr});var HA=u((HOr,jA)=>{"use strict";var gvr=_(),BA=GA(),qvr=rv();gvr(BA,"factory",qvr);jA.exports=BA});var XA=u((UOr,kA)=>{"use strict";var UA=_e().isPrimitive,ev=k(),WA=ei();function yvr(r,e){return!UA(r)||WA(r)?new TypeError(ev("invalid argument. First argument must be an integer and not NaN. Value: `%s`.",r)):!UA(e)||WA(e)?new TypeError(ev("invalid argument. Second argument must be an integer and not NaN. Value: `%s`.",e)):r>e?new RangeError(ev("invalid argument. Minimum support must be less than or equal to maximum support. Value: `[%d, %d]`.",r,e)):null}kA.exports=yvr});var JA=u((WOr,YA)=>{"use strict";var tv=Cn(),pi=ir();function DA(r,e,t){var i,n,a,s,o,v,f,l,c;if(a=t-e,a===0)return e;if(f=r.MIN,l=r.MAX,n=l-f,n===a)return r()-f+e;if(n<a)for(s=0;;){for(a===tv?(s=pi(a/(n+1)),a%(n+1)===n&&(s+=1)):s=pi((a+1)/(n+1)),i=0,v=1;v<=s;){if(i+=(r()-f)*v,v*n===a-v+1)return i;v*=n+1}if(c=DA(r,0,pi(a/v)),!(c>tv/v)&&(c*=v,i+=c,!(i>a)))return i+e}for(n===tv?(o=pi(n/(a+1)),n%(a+1)===a&&(o+=1)):o=pi((n+1)/(a+1));;)if(i=r()-f,i=pi(i/o),i<=a)return i+e}YA.exports=DA});var iv=u((kOr,e_)=>{"use strict";var We=_(),l0=hr(),QA=Or(),ZA=Sr(),$A=fr(),KA=sr(),zA=U(),hvr=Ir(),c0=ce().factory,xA=E(),mi=Nr(),wvr=Mr(),pt=k(),dvr=XA(),r_=JA();function bvr(){var r,e,t,i,n,a;if(arguments.length===0)e=c0();else if(arguments.length===1){if(r=arguments[0],!ZA(r))throw new TypeError(pt("invalid argument. Options argument must be an object. Value: `%s`.",r));if(KA(r,"prng")){if(!$A(r.prng))throw new TypeError(pt("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));if(e=r.prng,!mi(e.MIN))throw new TypeError(pt("invalid option. `%s` option must have a `MIN` property specifying the minimum possible pseudorandom integer value.","prng"));if(!mi(e.MAX))throw new TypeError(pt("invalid option. `%s` option must have a `MAX` property specifying the maximum possible pseudorandom integer value.","prng"))}else e=c0(r)}else{if(n=arguments[0],a=arguments[1],i=dvr(n,a),i)throw i;if(arguments.length>2){if(r=arguments[2],!ZA(r))throw new TypeError(pt("invalid argument. Options argument must be an object. Value: `%s`.",r));if(KA(r,"prng")){if(!$A(r.prng))throw new TypeError(pt("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));if(e=r.prng,!mi(e.MIN))throw new TypeError(pt("invalid option. `%s` option must have a `MIN` property specifying the minimum possible pseudorandom integer value.","prng"));if(!mi(e.MAX))throw new TypeError(pt("invalid option. `%s` option must have a `MAX` property specifying the maximum possible pseudorandom integer value.","prng"))}else e=c0(r)}else e=c0()}return n===void 0?t=g:t=m,We(t,"NAME","discrete-uniform"),r&&r.prng?(We(t,"seed",null),We(t,"seedLength",null),QA(t,"state",zA(null),hvr),We(t,"stateLength",null),We(t,"byteLength",null),We(t,"toJSON",zA(null)),We(t,"PRNG",e)):(l0(t,"seed",s),l0(t,"seedLength",o),QA(t,"state",l,c),l0(t,"stateLength",v),l0(t,"byteLength",f),We(t,"toJSON",p),We(t,"PRNG",e)),t;function s(){return e.seed}function o(){return e.seedLength}function v(){return e.stateLength}function f(){return e.byteLength}function l(){return e.state}function c(q){e.state=q}function p(){var q={};return q.type="PRNG",q.name=t.NAME,q.state=wvr(e.state),n===void 0?q.params=[]:q.params=[n,a],q}function m(){return r_(e,n,a)}function g(q,y){return xA(q)||xA(y)||!mi(q)||!mi(y)||q>y?NaN:r_(e,q,y)}}e_.exports=bvr});var i_=u((XOr,t_)=>{"use strict";var Evr=iv(),Nvr=Evr();t_.exports=Nvr});var u_=u((DOr,a_)=>{"use strict";var Avr=_(),n_=i_(),_vr=iv();Avr(n_,"factory",_vr);a_.exports=n_});var o_=u((YOr,s_)=>{"use strict";function Tvr(r){return r===0?-.3250421072470015:-.3250421072470015+r*(-.02848174957559851+r*(-.005770270296489442+r*-23763016656650163e-21))}s_.exports=Tvr});var f_=u((JOr,v_)=>{"use strict";function Ovr(r){return r===0?.39791722395915535:.39791722395915535+r*(.0650222499887673+r*(.005081306281875766+r*(.00013249473800432164+r*-3960228278775368e-21)))}v_.exports=Ovr});var c_=u((QOr,l_)=>{"use strict";function Svr(r){return r===0?.41485611868374833:.41485611868374833+r*(-.3722078760357013+r*(.31834661990116175+r*(-.11089469428239668+r*(.035478304325618236+r*-.002166375594868791))))}l_.exports=Svr});var m_=u((ZOr,p_)=>{"use strict";function Ivr(r){return r===0?.10642088040084423:.10642088040084423+r*(.540397917702171+r*(.07182865441419627+r*(.12617121980876164+r*(.01363708391202905+r*.011984499846799107))))}p_.exports=Ivr});var q_=u(($Or,g_)=>{"use strict";function Lvr(r){return r===0?-.6938585727071818:-.6938585727071818+r*(-10.558626225323291+r*(-62.375332450326006+r*(-162.39666946257347+r*(-184.60509290671104+r*(-81.2874355063066+r*-9.814329344169145)))))}g_.exports=Lvr});var h_=u((KOr,y_)=>{"use strict";function Fvr(r){return r===0?19.651271667439257:19.651271667439257+r*(137.65775414351904+r*(434.56587747522923+r*(645.3872717332679+r*(429.00814002756783+r*(108.63500554177944+r*(6.570249770319282+r*-.0604244152148581))))))}y_.exports=Fvr});var d_=u((zOr,w_)=>{"use strict";function Rvr(r){return r===0?-.799283237680523:-.799283237680523+r*(-17.757954917754752+r*(-160.63638485582192+r*(-637.5664433683896+r*(-1025.0951316110772+r*-483.5191916086514))))}w_.exports=Rvr});var E_=u((xOr,b_)=>{"use strict";function Pvr(r){return r===0?30.33806074348246:30.33806074348246+r*(325.7925129965739+r*(1536.729586084437+r*(3199.8582195085955+r*(2553.0504064331644+r*(474.52854120695537+r*-22.44095244658582)))))}b_.exports=Pvr});var T_=u((rSr,__)=>{"use strict";var Mvr=E(),N_=H(),Vvr=ii(),Cvr=F(),Gvr=qr(),Bvr=o_(),jvr=f_(),Hvr=c_(),Uvr=m_(),Wvr=q_(),kvr=h_(),Xvr=d_(),Dvr=E_(),p0=1e-300,Yvr=13877787807814457e-33,A_=.8450629115104675,Jvr=.12837916709551256,Qvr=1,Zvr=-.0023621185607526594,$vr=1,Kvr=-.009864944034847148,zvr=1,xvr=-.0098649429247001,r1r=1;function e1r(r){var e,t,i,n,a,s,o,v;if(Mvr(r))return NaN;if(r===Cvr)return 0;if(r===Gvr)return 2;if(r===0)return 1;if(r<0?(e=!0,t=-r):(e=!1,t=r),t<.84375)return t<Yvr?1-r:(i=r*r,n=Jvr+i*Bvr(i),a=Qvr+i*jvr(i),s=n/a,r<.25?1-(r+r*s):(n=r*s,n+=r-.5,.5-n));if(t<1.25)return a=t-1,o=Zvr+a*Hvr(a),v=$vr+a*Uvr(a),e?1+A_+o/v:1-A_-o/v;if(t<28){if(a=1/(t*t),t<2.857142857142857)n=Kvr+a*Wvr(a),a=zvr+a*kvr(a);else{if(r<-6)return 2-p0;n=xvr+a*Xvr(a),a=r1r+a*Dvr(a)}return i=Vvr(t,0),n=N_(-(i*i)-.5625)*N_((i-t)*(i+t)+n/a),e?2-n/t:n/t}return e?2-p0:p0*p0}__.exports=e1r});var on=u((eSr,O_)=>{"use strict";var t1r=T_();O_.exports=t1r});var I_=u((tSr,S_)=>{"use strict";var i1r=on(),n1r=W(),nv=E();function a1r(r,e,t){var i,n;return nv(r)||nv(e)||nv(t)||t<0?NaN:t===0?r<e?0:1:(i=t*n1r(2),n=r-e,.5*i1r(-n/i))}S_.exports=a1r});var R_=u((iSr,F_)=>{"use strict";var L_=E();function u1r(r,e){return L_(r)||L_(e)?NaN:r<e?0:1}F_.exports=u1r});var V_=u((nSr,M_)=>{"use strict";var s1r=U(),P_=E();function o1r(r){if(P_(r))return s1r(NaN);return e;function e(t){return P_(t)?NaN:t<r?0:1}}M_.exports=o1r});var m0=u((aSr,G_)=>{"use strict";var v1r=_(),C_=R_(),f1r=V_();v1r(C_,"factory",f1r);G_.exports=C_});var j_=u((uSr,B_)=>{"use strict";var l1r=U(),c1r=m0().factory,av=E(),p1r=W(),m1r=on();function g1r(r,e){var t;if(av(r)||av(e)||e<0)return l1r(NaN);if(e===0)return c1r(r);return t=e*p1r(2),i;function i(n){var a;return av(n)?NaN:(a=n-r,.5*m1r(-a/t))}}B_.exports=g1r});var W_=u((sSr,U_)=>{"use strict";var q1r=_(),H_=I_(),y1r=j_();q1r(H_,"factory",y1r);U_.exports=H_});var X_=u((oSr,k_)=>{"use strict";var h1r=.34657359027997264;k_.exports=h1r});var Y_=u((vSr,D_)=>{"use strict";function w1r(r){return r===0?-.03333333333333313:-.03333333333333313+r*(.0015873015872548146+r*(-793650757867488e-19+r*(4008217827329362e-21+r*-20109921818362437e-23)))}D_.exports=w1r});var z_=u((fSr,K_)=>{"use strict";var d1r=E(),J_=kr(),uv=ri(),b1r=Qi(),Q_=F(),E1r=qr(),Z_=et(),N1r=X_(),A1r=Y_(),_1r=709.782712893384,sv=.6931471803691238,ov=19082149292705877e-26,$_=1.4426950408889634,T1r=38.816242111356935,O1r=1.0397207708399179;function S1r(r){var e,t,i,n,a,s,o,v,f,l,c,p,m;if(r===Q_||d1r(r))return r;if(r===E1r)return-1;if(r===0)return r;if(r<0?(i=!0,v=-r):(i=!1,v=r),v>=T1r){if(i)return-1;if(v>=_1r)return Q_}if(s=J_(v)|0,v>N1r)v<O1r?i?(n=r+sv,a=-ov,m=-1):(n=r-sv,a=ov,m=1):(i?m=$_*r-.5:m=$_*r+.5,m|=0,c=m,n=r-c*sv,a=c*ov),r=n-a,l=n-r-a;else{if(s<1016070144)return r;m=0}return e=.5*r,f=r*e,o=1+f*A1r(f),c=3-o*e,p=f*((o-c)/(6-r*c)),m===0?r-(r*p-f):(t=b1r(Z_+m<<20,0),p=r*(p-l)-l,p-=f,m===-1?.5*(r-p)-.5:m===1?r<-.25?-2*(p-(r+.5)):1+2*(r-p):m<=-2||m>56?(v=1-(p-r),m===1024?(n=J_(v)+(m<<20)|0,v=uv(v,n)):v*=t,v-1):(c=1,m<20?(n=1072693248-(2097152>>m)|0,c=uv(c,n),v=c-(p-r)):(n=Z_-m<<20|0,c=uv(c,n),v=r-(p+c),v+=1),v*=t,v))}K_.exports=S1r});var jt=u((lSr,x_)=>{"use strict";var I1r=z_();x_.exports=I1r});var eT=u((cSr,rT)=>{"use strict";function L1r(r){return r===0?.6666666666666735:.6666666666666735+r*(.3999999999940942+r*(.2857142874366239+r*(.22222198432149784+r*(.1818357216161805+r*(.15313837699209373+r*.14798198605116586)))))}rT.exports=L1r});var uT=u((pSr,aT)=>{"use strict";var F1r=E(),tT=kr(),iT=ri(),R1r=F(),P1r=qr(),nT=et(),M1r=eT(),vv=.6931471803691238,fv=19082149292705877e-26,V1r=.41421356237309503,C1r=-.2928932188134525,G1r=1862645149230957e-24,B1r=5551115123125783e-32,j1r=9007199254740992,H1r=.6666666666666666;function U1r(r){var e,t,i,n,a,s,o,v,f,l;if(r<-1||F1r(r))return NaN;if(r===-1)return P1r;if(r===R1r||r===0)return r;if(r<0?i=-r:i=r,l=1,i<V1r){if(i<G1r)return i<B1r?r:r-r*r*.5;r>C1r&&(l=0,n=r,t=1)}return l!==0&&(i<j1r?(f=1+r,t=tT(f),l=(t>>20)-nT,l>0?a=1-(f-r):a=r-(f-1),a/=f):(f=r,t=tT(f),l=(t>>20)-nT,a=0),t&=1048575,t<434334?f=iT(f,t|1072693248):(l+=1,f=iT(f,t|1071644672),t=1048576-t>>2),n=f-1),e=.5*n*n,t===0?n===0?(a+=l*fv,l*vv+a):(v=e*(1-H1r*n),l*vv-(v-(l*fv+a)-n)):(s=n/(2+n),o=s*s,v=o*M1r(o),l===0?n-(e-s*(e+v)):l*vv-(e-(s*(e+v)+(l*fv+a))-n))}aT.exports=U1r});var dr=u((mSr,sT)=>{"use strict";var W1r=uT();sT.exports=W1r});var lv=u((gSr,oT)=>{"use strict";var k1r=.7853981633974483;oT.exports=k1r});var fT=u((qSr,vT)=>{"use strict";function X1r(r){var e,t,i;return r===0?.16666666666666713:(r<0?e=-r:e=r,e<=1?(t=-8.198089802484825+r*(19.562619833175948+r*(-16.262479672107002+r*(5.444622390564711+r*(-.6019598008014124+r*.004253011369004428)))),i=-49.18853881490881+r*(139.51056146574857+r*(-147.1791292232726+r*(70.49610280856842+r*(-14.740913729888538+r*1))))):(r=1/r,t=.004253011369004428+r*(-.6019598008014124+r*(5.444622390564711+r*(-16.262479672107002+r*(19.562619833175948+r*-8.198089802484825)))),i=1+r*(-14.740913729888538+r*(70.49610280856842+r*(-147.1791292232726+r*(139.51056146574857+r*-49.18853881490881))))),t/i)}vT.exports=X1r});var cT=u((ySr,lT)=>{"use strict";function D1r(r){var e,t,i;return r===0?.08333333333333809:(r<0?e=-r:e=r,e<=1?(t=28.536655482610616+r*(-25.56901049652825+r*(6.968710824104713+r*(-.5634242780008963+r*.002967721961301243))),i=342.43986579130785+r*(-383.8770957603691+r*(147.0656354026815+r*(-21.947795316429207+r*1)))):(r=1/r,t=.002967721961301243+r*(-.5634242780008963+r*(6.968710824104713+r*(-25.56901049652825+r*28.536655482610616))),i=1+r*(-21.947795316429207+r*(147.0656354026815+r*(-383.8770957603691+r*342.43986579130785)))),t/i)}lT.exports=D1r});var gT=u((hSr,mT)=>{"use strict";var Y1r=E(),J1r=W(),pT=lv(),Q1r=fT(),Z1r=cT(),$1r=6123233995736766e-32;function K1r(r){var e,t,i,n,a;if(Y1r(r))return NaN;if(r>0?i=r:(e=!0,i=-r),i>1)return NaN;if(i>.625)t=1-i,n=t*Z1r(t),t=J1r(t+t),a=pT-t,t=t*n-$1r,a-=t,a+=pT;else{if(i<1e-8)return r;t=i*i,a=t*Q1r(t),a=i*a+i}return e?-a:a}mT.exports=K1r});var g0=u((wSr,qT)=>{"use strict";var z1r=gT();qT.exports=z1r});var mt=u((dSr,yT)=>{"use strict";var x1r=2.718281828459045;yT.exports=x1r});var ue=u((bSr,hT)=>{"use strict";var rfr=2220446049250313e-31;hT.exports=rfr});var dT=u((ESr,wT)=>{"use strict";function efr(r){var e,t,i;return r===0?1/0:(r<0?e=-r:e=r,e<=1?(t=709811.662581658+r*(679979.8474157227+r*(293136.7857211597+r*(74887.54032914672+r*(12555.290582413863+r*(1443.4299244417066+r*(115.24194596137347+r*(6.309239205732627+r*(.22668404630224365+r*(.004826466289237662+r*4624429436045379e-20))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=4624429436045379e-20+r*(.004826466289237662+r*(.22668404630224365+r*(6.309239205732627+r*(115.24194596137347+r*(1443.4299244417066+r*(12555.290582413863+r*(74887.54032914672+r*(293136.7857211597+r*(679979.8474157227+r*709811.662581658))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}wT.exports=efr});var NT=u((NSr,ET)=>{"use strict";var bT=E(),tfr=dr(),ifr=W(),nfr=X(),afr=H(),cv=Z(),ufr=mt(),pv=ue(),mv=dT(),gv=10.900511;function sfr(r,e){var t,i,n,a,s,o,v;return bT(r)||bT(e)?NaN:r<0||e<0?NaN:e===1?1/r:r===1?1/e:(v=r+e,v<pv?(s=v/r,s/=e,s):v===r&&e<pv?1/e:v===e&&r<pv?1/r:(r<e&&(o=e,e=r,r=o),i=r+gv-.5,n=e+gv-.5,a=v+gv-.5,s=mv(r)*(mv(e)/mv(v)),t=r-.5-e,nfr(e*t)<a*100&&r>100?s*=afr(t*tfr(-e/a)):s*=cv(i/a,t),a>1e10?s*=cv(i/a*(n/a),e):s*=cv(i*n/(a*a),e),s*=ifr(ufr/n),s))}ET.exports=sfr});var vn=u((ASr,AT)=>{"use strict";var ofr=NT();AT.exports=ofr});var OT=u((_Sr,TT)=>{"use strict";var vfr=fo(),_T=E(),qv=qr();function ffr(r,e){return _T(r)||_T(e)?NaN:r===qv||e===qv?qv:r===e&&r===0?vfr(r)?r:e:r<e?r:e}TT.exports=ffr});var Br=u((TSr,ST)=>{"use strict";var lfr=OT();ST.exports=lfr});var ke=u((OSr,IT)=>{"use strict";var cfr=17976931348623157e292;IT.exports=cfr});var q0=u((SSr,LT)=>{"use strict";var pfr=1.5707963267948966;LT.exports=pfr});var RT=u((ISr,FT)=>{"use strict";function mfr(r){var e,t,i;return r===0?1/0:(r<0?e=-r:e=r,e<=1?(t=3847467039331777e-5+r*(3685766504351951e-5+r*(1588920245372942e-5+r*(4059208354298835e-6+r*(6805476611834733e-7+r*(7823975500312005e-8+r*(6246580776401795e-9+r*(341986.3488721347+r*(12287.194511824551+r*(261.61404416416684+r*2.5066282746310007))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=2.5066282746310007+r*(261.61404416416684+r*(12287.194511824551+r*(341986.3488721347+r*(6246580776401795e-9+r*(7823975500312005e-8+r*(6805476611834733e-7+r*(4059208354298835e-6+r*(1588920245372942e-5+r*(3685766504351951e-5+r*3847467039331777e-5))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}FT.exports=mfr});var MT=u((LSr,PT)=>{"use strict";var gfr=RT();PT.exports=gfr});var CT=u((FSr,VT)=>{"use strict";var qfr=MT();VT.exports=qfr});var Ht=u((RSr,GT)=>{"use strict";var yfr=10.900511;GT.exports=yfr});var YT=u((PSr,DT)=>{"use strict";var BT=CT(),hfr=Zr(),wfr=dr(),jT=X(),HT=H(),UT=Z(),WT=ue(),dfr=mt(),bfr=Ht(),kT=nn(),Efr=4269068009004705e289;function XT(r,e){var t,i,n;return r<WT?e>=kT?(i=XT(e,kT-e),i*=r,i*=Efr,1/i):1/(r*hfr(r+e)):(n=r+bfr-.5,r+e===r?jT(e/n)<WT?t=HT(-e):t=1:(jT(e)<10?t=HT((.5-r)*wfr(e/n)):t=UT(n/(n+e),r-.5),t*=BT(r)/BT(r+e)),t*=UT(dfr/(n+e),e),t)}DT.exports=XT});var zT=u((MSr,KT)=>{"use strict";var Nfr=X(),JT=ir(),QT=Zr(),ZT=Pa(),$T=nn(),Afr=YT();function _fr(r,e){var t,i,n;if(r<=0||r+e<=0)return QT(r)/QT(r+e);if(i=JT(e),i===e){if(n=JT(r),n===r&&r<=$T&&r+e<=$T)return ZT(n-1)/ZT(i+n-1);if(Nfr(e)<20){if(e===0)return 1;if(e<0){for(r-=1,t=r,e+=1;e!==0;)r-=1,t*=r,e+=1;return t}for(t=1/r,e-=1;e!==0;)r+=1,t/=r,e-=1;return t}}return Afr(r,e)}KT.exports=_fr});var y0=u((VSr,xT)=>{"use strict";var Tfr=zT();xT.exports=Tfr});var ge=u((CSr,rO)=>{"use strict";var Ofr=709.782712893384;rO.exports=Ofr});var tO=u((GSr,eO)=>{"use strict";var Sfr=14901161193847656e-24;eO.exports=Sfr});var nO=u((BSr,iO)=>{"use strict";var Ifr=eval;iO.exports=Ifr});var uO=u((jSr,aO)=>{"use strict";var Lfr=nO();function Ffr(){var r;try{Lfr('"use strict"; (function* () {})'),r=!0}catch{r=!1}return r}aO.exports=Ffr});var yv=u((HSr,sO)=>{"use strict";var Rfr=uO();sO.exports=Rfr});var vO=u((USr,oO)=>{"use strict";var h0=X(),Pfr=ue(),Mfr=1e6;function Vfr(r,e){var t,i,n,a,s,o;if(o={},arguments.length>1&&(o=e),i=o.tolerance||Pfr,a=o.maxTerms||Mfr,s=o.initialValue||0,t=typeof r.next=="function",t===!0){for(n of r)if(s+=n,h0(i*s)>=h0(n)||--a===0)break}else do n=r(),s+=n;while(h0(i*s)<h0(n)&&--a);return s}oO.exports=Vfr});var cO=u((WSr,lO)=>{"use strict";var fO=X(),Cfr=ue(),Gfr=1e6;function Bfr(r,e){var t,i,n,a,s;s={},arguments.length>1&&(s=e),t=s.tolerance||Cfr,n=s.maxTerms||Gfr,a=s.initialValue||0;do i=r(),a+=i;while(fO(t*a)<fO(i)&&--n);return a}lO.exports=Bfr});var gi=u((kSr,pO)=>{"use strict";var jfr=yv(),Hfr=vO(),Ufr=cO(),hv;jfr()?hv=Hfr:hv=Ufr;pO.exports=hv});var gO=u((XSr,mO)=>{"use strict";function Wfr(r,e){var t=1,i=r,n=e;return a;function a(){var s=t;return t*=i/n,i-=1,s}}mO.exports=Wfr});var yO=u((DSr,qO)=>{"use strict";var kfr=gi(),Xfr=gO();function Dfr(r,e){var t,i;return i=Xfr(r,e),t=kfr(i),t}qO.exports=Dfr});var wO=u((YSr,hO)=>{"use strict";var Yfr=H();function Jfr(r,e){var t,i,n,a;if(n=Yfr(-e),i=n,i!==0)for(t=i,a=1;a<r;++a)t/=a,t*=e,i+=t;return i}hO.exports=Jfr});var EO=u((JSr,bO)=>{"use strict";var Qfr=on(),dO=W(),Zfr=H(),$fr=Re();function Kfr(r,e){var t,i,n,a,s;if(a=Qfr(dO(e)),a!==0&&r>1){for(i=Zfr(-e)/dO($fr*e),i*=e,t=.5,i/=t,n=i,s=2;s<r;++s)i/=s-t,i*=e,n+=i;a+=n}return a}bO.exports=Kfr});var gt=u((QSr,NO)=>{"use strict";var zfr=-708.3964185322641;NO.exports=zfr});var OO=u((ZSr,TO)=>{"use strict";var qi=H(),w0=Z(),xfr=M(),AO=ge(),_O=gt();function r2r(r,e){var t,i;return i=r*xfr(e),e>=1?i<AO&&-e>_O?t=w0(e,r)*qi(-e):r>=1?t=w0(e/qi(e/r),r):t=qi(i-e):i>_O?t=w0(e,r)*qi(-e):e/r<AO?t=w0(e/qi(e/r),r):t=qi(i-e),t}TO.exports=r2r});var wv=u(($Sr,SO)=>{"use strict";function e2r(r,e){var t,i;if(i=r.length,i<2||e===0)return i===0?0:r[0];for(i-=1,t=r[i]*e+r[i-1],i-=2;i>=0;)t=t*e+r[i],i-=1;return t}SO.exports=e2r});var LO=u((KSr,IO)=>{"use strict";var t2r=Function;IO.exports=t2r});var RO=u((zSr,FO)=>{"use strict";var i2r=LO();FO.exports=i2r});var MO=u((xSr,PO)=>{"use strict";var n2r=RO(),a2r=wv();function u2r(r){var e,t,i,n;if(r.length>500)return a;if(e="return function evalpoly(x){",t=r.length,t===0)e+="return 0.0;";else if(t===1)e+="return "+r[0]+";";else{for(e+="if(x===0.0){return "+r[0]+";}",e+="return "+r[0],i=t-1,n=1;n<t;n++)e+="+x*",n<i&&(e+="("),e+=r[n];for(n=0;n<i-1;n++)e+=")";e+=";"}return e+="}",e+="//# sourceURL=evalpoly.factory.js",new n2r(e)();function a(s){return a2r(r,s)}}PO.exports=u2r});var Xe=u((rIr,CO)=>{"use strict";var s2r=_(),VO=wv(),o2r=MO();s2r(VO,"factory",o2r);CO.exports=VO});var BO=u((eIr,GO)=>{"use strict";function v2r(r){var e=-r,t=-1,i=0;return n;function n(){return t*=e,i+=1,t/i}}GO.exports=v2r});var HO=u((tIr,jO)=>{"use strict";var f2r=X(),l2r=M(),c2r=ue(),p2r=gi(),m2r=BO();function g2r(r){var e,t;return r<=-1?NaN:(t=f2r(r),t>.95?l2r(1+r)-r:t<c2r?-r*r/2:(e={initialValue:-r},p2r(m2r(r),e)))}jO.exports=g2r});var dv=u((iIr,UO)=>{"use strict";var q2r=HO();UO.exports=q2r});var fn=u((nIr,WO)=>{"use strict";var y2r=6.283185307179586;WO.exports=y2r});var XO=u((aIr,kO)=>{"use strict";function h2r(r){return r===0?-.3333333333333333:-.3333333333333333+r*(.08333333333333333+r*(-.014814814814814815+r*(.0011574074074074073+r*(.0003527336860670194+r*(-.0001787551440329218+r*(3919263178522438e-20+r*(-21854485106799924e-22+r*(-185406221071516e-20+r*(8296711340953087e-22+r*(-17665952736826078e-23+r*(6707853543401498e-24+r*(10261809784240309e-24+r*(-4382036018453353e-24+r*914769958223679e-24)))))))))))))}kO.exports=h2r});var YO=u((uIr,DO)=>{"use strict";function w2r(r){return r===0?-.001851851851851852:-.001851851851851852+r*(-.003472222222222222+r*(.0026455026455026454+r*(-.0009902263374485596+r*(.00020576131687242798+r*(-4018775720164609e-22+r*(-18098550334489977e-21+r*(764916091608111e-20+r*(-16120900894563446e-22+r*(4647127802807434e-24+r*(1378633446915721e-22+r*(-5752545603517705e-23+r*11951628599778148e-24)))))))))))}DO.exports=w2r});var QO=u((sIr,JO)=>{"use strict";function d2r(r){return r===0?.004133597883597883:.004133597883597883+r*(-.0026813271604938273+r*(.0007716049382716049+r*(20093878600823047e-22+r*(-.00010736653226365161+r*(52923448829120125e-21+r*(-12760635188618728e-21+r*(3423578734096138e-23+r*(13721957309062932e-22+r*(-6298992138380055e-22+r*14280614206064242e-23)))))))))}JO.exports=d2r});var $O=u((oIr,ZO)=>{"use strict";function b2r(r){return r===0?.0006494341563786008:.0006494341563786008+r*(.00022947209362139917+r*(-.0004691894943952557+r*(.00026772063206283885+r*(-7561801671883977e-20+r*(-2396505113867297e-22+r*(11082654115347302e-21+r*(-56749528269915965e-22+r*14230900732435883e-22)))))))}ZO.exports=b2r});var zO=u((vIr,KO)=>{"use strict";function E2r(r){return r===0?-.0008618882909167117:-.0008618882909167117+r*(.0007840392217200666+r*(-.0002990724803031902+r*(-14638452578843418e-22+r*(6641498215465122e-20+r*(-3968365047179435e-20+r*11375726970678419e-21)))))}KO.exports=E2r});var rS=u((fIr,xO)=>{"use strict";function N2r(r){return r===0?-.00033679855336635813:-.00033679855336635813+r*(-6972813758365858e-20+r*(.0002772753244959392+r*(-.00019932570516188847+r*(6797780477937208e-20+r*(1419062920643967e-22+r*(-13594048189768693e-21+r*(8018470256334202e-21+r*-2291481176508095e-21)))))))}xO.exports=N2r});var tS=u((lIr,eS)=>{"use strict";function A2r(r){return r===0?.0005313079364639922:.0005313079364639922+r*(-.0005921664373536939+r*(.0002708782096718045+r*(7902353232660328e-22+r*(-8153969367561969e-20+r*(561168275310625e-19+r*-18329116582843375e-21)))))}eS.exports=A2r});var nS=u((cIr,iS)=>{"use strict";function _2r(r){return r===0?.00034436760689237765:.00034436760689237765+r*(5171790908260592e-20+r*(-.00033493161081142234+r*(.0002812695154763237+r*-.00010976582244684731)))}iS.exports=_2r});var uS=u((pIr,aS)=>{"use strict";function T2r(r){return r===0?-.0006526239185953094:-.0006526239185953094+r*(.0008394987206720873+r*-.000438297098541721)}aS.exports=T2r});var oS=u((mIr,sS)=>{"use strict";var O2r=Xe(),S2r=dv(),I2r=on(),bv=W(),L2r=H(),F2r=fn(),R2r=XO(),P2r=YO(),M2r=QO(),V2r=$O(),C2r=zO(),G2r=rS(),B2r=tS(),j2r=nS(),H2r=uS(),se=[0,0,0,0,0,0,0,0,0,0];function U2r(r,e){var t,i,n,a,s;return i=(e-r)/r,n=-S2r(i),a=r*n,s=bv(2*n),e<r&&(s=-s),se[0]=R2r(s),se[1]=P2r(s),se[2]=M2r(s),se[3]=V2r(s),se[4]=C2r(s),se[5]=G2r(s),se[6]=B2r(s),se[7]=j2r(s),se[8]=H2r(s),se[9]=-.0005967612901927463,t=O2r(se,1/r),t*=L2r(-a)/bv(F2r*r),e<r&&(t=-t),t+=I2r(bv(a))/2,t}sS.exports=U2r});var fS=u((gIr,vS)=>{"use strict";function W2r(r,e){var t=1,i=r,n=e;return a;function a(){var s=t;return i+=1,t*=n/i,s}}vS.exports=W2r});var Ev=u((qIr,lS)=>{"use strict";var k2r=gi(),X2r=fS();function D2r(r,e,t){var i,n;return t=t||0,n=X2r(r,e),i=k2r(n,{initialValue:t}),i}lS.exports=D2r});var pS=u((yIr,cS)=>{"use strict";function Y2r(r){var e,t,i;return r===0?1/0:(r<0?e=-r:e=r,e<=1?(t=709811.662581658+r*(679979.8474157227+r*(293136.7857211597+r*(74887.54032914672+r*(12555.290582413863+r*(1443.4299244417066+r*(115.24194596137347+r*(6.309239205732627+r*(.22668404630224365+r*(.004826466289237662+r*4624429436045379e-20))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=4624429436045379e-20+r*(.004826466289237662+r*(.22668404630224365+r*(6.309239205732627+r*(115.24194596137347+r*(1443.4299244417066+r*(12555.290582413863+r*(74887.54032914672+r*(293136.7857211597+r*(679979.8474157227+r*709811.662581658))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}cS.exports=Y2r});var gS=u((hIr,mS)=>{"use strict";var J2r=pS();mS.exports=J2r});var yi=u((wIr,qS)=>{"use strict";var Q2r=gS();qS.exports=Q2r});var wS=u((dIr,hS)=>{"use strict";var Z2r=yi(),$2r=pe(),K2r=Zr(),z2r=dv(),x2r=W(),rlr=X(),qt=H(),ln=Z(),Nv=Fr(),Av=Br(),yS=M(),elr=ke(),d0=ge(),cn=gt(),_v=Ht(),tlr=mt();function ilr(r,e){var t,i,n,a,s,o,v;return n=r+_v-.5,v=(e-r-_v+.5)/n,r<1?e<=cn||r<1/elr?qt(r*yS(e)-e-$2r(r)):ln(e,r)*qt(-e)/K2r(r):(rlr(v*v*r)<=100&&r>150?(t=r*z2r(v)+e*(.5-_v)/n,t=qt(t)):(a=r*yS(e/n),s=r-e,Av(a,s)<=cn||Nv(a,s)>=d0?(i=s/r,Av(a,s)/2>cn&&Nv(a,s)/2<d0?(o=ln(e/n,r/2)*qt(s/2),t=o*o):Av(a,s)/4>cn&&Nv(a,s)/4<d0&&e>r?(o=ln(e/n,r/4)*qt(s/4),t=o*o,t*=t):i>cn&&i<d0?t=ln(e*qt(i)/n,r):t=qt(a+s)):t=ln(e/n,r)*qt(s)),t*=x2r(n/tlr)/Z2r(r),t)}hS.exports=ilr});var ES=u((bIr,bS)=>{"use strict";var Tv=E(),nlr=Pt(),dS=X(),alr=jt(),ulr=M(),slr=Z(),olr=xt();function vlr(r,e){var t,i;if(Tv(r)||Tv(e))return NaN;if(e===0)return 0;if(r===0)return-1;if(r<0&&e%2===0&&(r=-r),r>0){if((dS(e*(r-1))<.5||dS(e)<.2)&&(i=ulr(r)*e,i<.5))return alr(i)}else if(olr(e)!==e)return NaN;return t=slr(r,e)-1,nlr(t)||Tv(t)?NaN:t}bS.exports=vlr});var AS=u((EIr,NS)=>{"use strict";var flr=ES();NS.exports=flr});var TS=u((NIr,_S)=>{"use strict";function llr(r){var e,t,i;return r===0?-.01803556856784494:(r<0?e=-r:e=r,e<=1?(t=-.01803556856784494+r*(.02512664961998968+r*(.049410315156753225+r*(.0172491608709614+r*(-.0002594535632054381+r*(-.0005410098692152044+r*(-3245886498259485e-20+r*0)))))),i=1+r*(1.962029871977952+r*(1.4801966942423133+r*(.5413914320717209+r*(.09885042511280101+r*(.008213096746488934+r*(.00022493629192211576+r*-22335276320861708e-23))))))):(r=1/r,t=0+r*(-3245886498259485e-20+r*(-.0005410098692152044+r*(-.0002594535632054381+r*(.0172491608709614+r*(.049410315156753225+r*(.02512664961998968+r*-.01803556856784494)))))),i=-22335276320861708e-23+r*(.00022493629192211576+r*(.008213096746488934+r*(.09885042511280101+r*(.5413914320717209+r*(1.4801966942423133+r*(1.962029871977952+r*1))))))),t/i)}_S.exports=llr});var SS=u((AIr,OS)=>{"use strict";function clr(r){var e,t,i;return r===0?.04906224540690395:(r<0?e=-r:e=r,e<=1?(t=.04906224540690395+r*(-.09691175301595212+r*(-.4149833583594954+r*(-.4065671242119384+r*(-.1584135863906922+r*(-.024014982064857155+r*-.0010034668769627955))))),i=1+r*(3.0234982984646304+r*(3.4873958536072385+r*(1.9141558827442668+r*(.5071377386143635+r*(.05770397226904519+r*.001957681026011072)))))):(r=1/r,t=-.0010034668769627955+r*(-.024014982064857155+r*(-.1584135863906922+r*(-.4065671242119384+r*(-.4149833583594954+r*(-.09691175301595212+r*.04906224540690395))))),i=.001957681026011072+r*(.05770397226904519+r*(.5071377386143635+r*(1.9141558827442668+r*(3.4873958536072385+r*(3.0234982984646304+r*1)))))),t/i)}OS.exports=clr});var LS=u((_Ir,IS)=>{"use strict";function plr(r){var e,t,i;return r===0?-.029232972183027003:(r<0?e=-r:e=r,e<=1?(t=-.029232972183027003+r*(.14421626775719232+r*(-.14244039073863127+r*(.05428096940550536+r*(-.008505359768683364+r*(.0004311713426792973+r*0))))),i=1+r*(-1.5016935605448505+r*(.846973248876495+r*(-.22009515181499575+r*(.02558279715597587+r*(-.0010066679553914337+r*-8271935218912905e-22)))))):(r=1/r,t=0+r*(.0004311713426792973+r*(-.008505359768683364+r*(.05428096940550536+r*(-.14244039073863127+r*(.14421626775719232+r*-.029232972183027003))))),i=-8271935218912905e-22+r*(-.0010066679553914337+r*(.02558279715597587+r*(-.22009515181499575+r*(.846973248876495+r*(-1.5016935605448505+r*1)))))),t/i)}IS.exports=plr});var RS=u((TIr,FS)=>{"use strict";var Ov=M(),mlr=ue(),glr=TS(),qlr=SS(),ylr=LS(),hlr=.15896368026733398,wlr=.5281534194946289,dlr=.45201730728149414;function blr(r,e,t){var i,n,a,s;if(r<mlr)return-Ov(r);if(e===0||t===0)return 0;if(n=0,r>2){if(r>=3){do r-=1,t-=1,n+=Ov(r);while(r>=3);t=r-2}return a=t*(r+1),s=glr(t),n+=a*hlr+a*s,n}return r<1&&(n+=-Ov(r),t=e,e=r,r+=1),r<=1.5?(a=qlr(e),i=e*t,n+=i*wlr+i*a,n):(a=t*e,s=ylr(-t),n+=a*dlr+a*s,n)}FS.exports=blr});var GS=u((OIr,CS)=>{"use strict";var PS=Zr(),MS=jt(),Elr=dr(),Nlr=E(),VS=RS();function Alr(r){return Nlr(r)?NaN:r<0?r<-.5?PS(1+r)-1:MS(-Elr(r)+VS(r+2,r+1,r)):r<2?MS(VS(r+1,r,r-1)):PS(1+r)-1}CS.exports=Alr});var jS=u((SIr,BS)=>{"use strict";var _lr=GS();BS.exports=_lr});var US=u((IIr,HS)=>{"use strict";function Tlr(r,e){var t,i,n,a;return t=-e,e=-e,i=r+1,n=1,s;function s(){return a=t/i,t*=e,n+=1,t/=n,i+=1,a}}HS.exports=Tlr});var kS=u((LIr,WS)=>{"use strict";var Olr=AS(),Slr=gi(),Ilr=jS(),Llr=US();function Flr(r,e,t){var i,n,a,s,o;return n=Ilr(r),a=(n+1)/r,s=Olr(e,r),n-=s,n/=r,o=Llr(r,e),s+=1,i=t?a:0,n=-s*Slr(o,{initialValue:(i-n)/s}),t&&(n=-n),[n,a]}WS.exports=Flr});var pn=u((FIr,XS)=>{"use strict";var Rlr=11754943508222875e-54;XS.exports=Rlr});var YS=u((RIr,DS)=>{"use strict";var b0=X(),qe=pn(),Plr=ue(),Mlr=1e6;function Vlr(r,e,t){var i,n,a,s,o,v,f;if(i=typeof r.next=="function",f=i?r.next().value:r(),s=f[1],a=f[0],s===0&&(s=qe),o=s,v=0,i===!0)do f=r.next().value,f&&(v=f[1]+f[0]*v,v===0&&(v=qe),o=f[1]+f[0]/o,o===0&&(o=qe),v=1/v,n=o*v,s*=n);while(b0(n-1)>e&&--t);else do f=r(),f&&(v=f[1]+f[0]*v,v===0&&(v=qe),o=f[1]+f[0]/o,o===0&&(o=qe),v=1/v,n=o*v,s*=n);while(f&&b0(n-1)>e&&--t);return a/s}function Clr(r,e,t){var i,n,a,s,o,v;if(i=typeof r.next=="function",v=i?r.next().value:r(),a=v[1],a===0&&(a=qe),s=a,o=0,i===!0)do v=r.next().value,v&&(o=v[1]+v[0]*o,o===0&&(o=qe),s=v[1]+v[0]/s,s===0&&(s=qe),o=1/o,n=s*o,a*=n);while(v&&b0(n-1)>e&&--t);else do v=r(),v&&(o=v[1]+v[0]*o,o===0&&(o=qe),s=v[1]+v[0]/s,s===0&&(s=qe),o=1/o,n=s*o,a*=n);while(v&&b0(n-1)>e&&--t);return a}function Glr(r,e){var t,i,n;return i={},arguments.length>1&&(i=e),t=i.maxIter||Mlr,n=i.tolerance||Plr,i.keep?Clr(r,n,t):Vlr(r,n,t)}DS.exports=Glr});var ZS=u((PIr,QS)=>{"use strict";var JS=X(),Blr=ue(),hi=pn(),jlr=1e6;function Hlr(r,e,t){var i,n,a,s,o,v;v=r(),o=v[1],n=v[0],o===0&&(o=hi),a=o,s=0;do v=r(),v&&(s=v[1]+v[0]*s,s===0&&(s=hi),a=v[1]+v[0]/a,a===0&&(a=hi),s=1/s,i=a*s,o*=i);while(v&&JS(i-1)>e&&--t);return n/o}function Ulr(r,e,t){var i,n,a,s,o;o=r(),s=o[1],s===0&&(s=hi),n=s,a=0;do o=r(),o&&(a=o[1]+o[0]*a,a===0&&(a=hi),n=o[1]+o[0]/n,n===0&&(n=hi),a=1/a,i=n*a,s*=i);while(o&&JS(i-1)>e&&--t);return s}function Wlr(r,e){var t,i,n;return i={},arguments.length>1&&(i=e),n=i.tolerance||Blr,t=i.maxIter||jlr,i.keep?Ulr(r,n,t):Hlr(r,n,t)}QS.exports=Wlr});var Iv=u((MIr,$S)=>{"use strict";var klr=yv(),Xlr=YS(),Dlr=ZS(),Sv;klr()?Sv=Xlr:Sv=Dlr;$S.exports=Sv});var zS=u((VIr,KS)=>{"use strict";function Ylr(r,e){var t=e-r+1,i=r,n=0;return a;function a(){return n+=1,t+=2,[n*(i-n),t]}}KS.exports=Ylr});var Lv=u((CIr,xS)=>{"use strict";var Jlr=Iv(),Qlr=zS();function Zlr(r,e){var t=Qlr(r,e);return 1/(e-r+1+Jlr(t))}xS.exports=Zlr});var iI=u((GIr,tI)=>{"use strict";var $lr=ir(),mn=Zr(),Fv=X(),rI=Z(),Klr=M(),zlr=tO(),eI=ke(),xlr=ge(),r3r=yO(),e3r=wO(),t3r=EO(),Rv=OO(),i3r=oS(),n3r=Ev(),Pv=wS(),a3r=kS(),u3r=Lv();function s3r(r,e,t,i){var n,a,s,o,v,f,l,c,p,m,g,q,y,h;switch(l=0,c=i,f=e<30&&e<=r+1&&r<xlr,f?(y=$lr(e),p=y===e,s=p?!1:Fv(y-e)===.5):(p=!1,s=!1),p&&r>.6?(c=!c,a=0):s&&r>.2?(c=!c,a=1):r<zlr&&e>1?a=6:r>1e3&&(e<r||Fv(e-50)/r<1)?(c=!c,a=7):r<.5?-.4/Klr(r)<e?a=2:a=3:r<1.1?r*.75<e?a=2:a=3:(v=!1,t&&e>20&&(m=Fv((r-e)/e),e>200?20/e>m*m&&(v=!0):m<.4&&(v=!0)),v?a=5:r-1/(3*r)<e?a=2:(a=4,c=!c)),a){case 0:l=e3r(e,r),t===!1&&(l*=mn(e));break;case 1:l=t3r(e,r),t===!1&&(l*=mn(e));break;case 2:l=t?Pv(e,r):Rv(e,r),l!==0&&(o=0,n=!1,c&&(o=t?1:mn(e),t||l>=1||eI*l>o?(o/=l,t||e<1||eI/e>o?(o*=-e,n=!0):o=0):o=0),l*=n3r(e,r,o)/e,n&&(c=!1,l=-l));break;case 3:c=!c,g=a3r(e,r,c),l=g[0],h=g[1],c=!1,t&&(l/=h);break;case 4:l=t?Pv(e,r):Rv(e,r),l!==0&&(l*=u3r(e,r));break;case 5:l=i3r(e,r),r>=e&&(c=!c);break;case 6:l=t?rI(r,e)/mn(e+1):rI(r,e)/e,l*=1-e*r/(e+1);break;case 7:l=t?Pv(e,r):Rv(e,r),l/=r,l!==0&&(l*=r3r(e,r));break}return t&&l>1&&(l=1),c&&(q=t?1:mn(e),l=q-l),l}tI.exports=s3r});var sI=u((BIr,uI)=>{"use strict";var o3r=pe(),v3r=H(),ye=M(),f3r=tn(),l3r=ge(),c3r=F(),p3r=nn(),nI=iI(),aI=Ev(),m3r=Lv();function g3r(r,e,t,i){var n,a,s,o;return r<0||e<=0?NaN:(n=t===void 0?!0:t,s=i,e>=p3r&&!n?(s&&e*4<r?(o=e*ye(r)-r,o+=ye(m3r(e,r))):!s&&e>4*r?(o=e*ye(r)-r,a=0,o+=ye(aI(e,r,a)/e)):(o=nI(r,e,!0,s),o===0?s?(o=1+1/(12*e)+1/(288*e*e),o=ye(o)-e+(e-.5)*ye(e),o+=ye(f3r)):(o=e*ye(r)-r,a=0,o+=ye(aI(e,r,a)/e)):o=ye(o)+o3r(e)),o>l3r?c3r:v3r(o)):nI(r,e,n,s))}uI.exports=g3r});var Ut=u((jIr,oI)=>{"use strict";var q3r=sI();oI.exports=q3r});var cI=u((HIr,lI)=>{"use strict";var wi=H(),E0=Z(),y3r=M(),vI=ge(),fI=gt();function h3r(r,e){var t,i;return i=r*y3r(e),e>=1?i<vI&&-e>fI?t=E0(e,r)*wi(-e):r>=1?t=E0(e/wi(e/r),r):t=wi(i-e):i>fI?t=E0(e,r)*wi(-e):e/r<vI?t=E0(e/wi(e/r),r):t=wi(i-e),t}lI.exports=h3r});var gI=u((UIr,mI)=>{"use strict";var w3r=yi(),d3r=pe(),b3r=Zr(),E3r=dr(),N3r=W(),A3r=X(),yt=H(),gn=Z(),Mv=Fr(),Vv=Br(),pI=M(),N0=ge(),qn=gt(),Cv=Ht(),_3r=mt();function T3r(r,e){var t,i,n,a,s,o,v;return n=r+Cv-.5,v=(e-r-Cv+.5)/n,r<1?e<=qn?yt(r*pI(e)-e-d3r(r)):gn(e,r)*yt(-e)/b3r(r):(A3r(v*v*r)<=100&&r>150?(t=r*(E3r(v)-v)+e*(.5-Cv)/n,t=yt(t)):(a=r*pI(e/n),s=r-e,Vv(a,s)<=qn||Mv(a,s)>=N0?(i=s/r,Vv(a,s)/2>qn&&Mv(a,s)/2<N0?(o=gn(e/n,r/2)*yt(s/2),t=o*o):Vv(a,s)/4>qn&&Mv(a,s)/4<N0&&e>r?(o=gn(e/n,r/4)*yt(s/4),t=o*o,t*=t):i>qn&&i<N0?t=gn(e*yt(i)/n,r):t=yt(a+s)):t=gn(e/n,r)*yt(s)),t*=N3r(n/_3r)/w3r(r),t)}mI.exports=T3r});var dI=u((WIr,wI)=>{"use strict";var O3r=y0(),qI=Pa(),S3r=Ut(),I3r=dr(),A0=X(),yI=Z(),L3r=M(),F3r=it(),hI=ue(),R3r=cI(),P3r=gI(),ht=new Array(30);function M3r(r,e,t,i,n,a,s){var o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T,N,L;if(p=e-1,N=r+p/2,i<.35?y=I3r(-i):y=L3r(t),L=-N*y,b=P3r(e,L),b<=F3r)return n;for(s?(o=b/O3r(r,e),o/=yI(N,e)):o=R3r(e,L)/yI(N,e),o*=a,ht[0]=1,d=S3r(L,e,!0,!0),d/=b,l=n+o*d,f=1,m=y/2,m*=m,g=1,h=4*N*N,c=e,w=1;w<ht.length;++w){for(f+=2,ht[w]=0,q=e-w,v=3,O=1;O<w;++O)q=O*e-w,ht[w]+=q*ht[w-O]/qI(v),v+=2;if(ht[w]/=w,ht[w]+=p/qI(f),d=(c*(c+1)*d+(L+c+1)*g)/h,g*=m,c+=2,T=o*ht[w]*d,l+=T,T>1){if(A0(T)<A0(hI*l))break}else if(A0(T/hI)<A0(l))break}return l}wI.exports=M3r});var EI=u((kIr,bI)=>{"use strict";function V3r(r,e,t){var i,n;if(t===0)return 1;for(i=1,n=0;n<t;n++)i*=(r+n)/(e+n);return i}bI.exports=V3r});var _I=u((XIr,AI)=>{"use strict";var NI=X(),C3r=Fr();function G3r(r,e){return C3r(NI(r),NI(e))}AI.exports=G3r});var OI=u((DIr,TI)=>{"use strict";var B3r=_I();TI.exports=B3r});var LI=u((YIr,II)=>{"use strict";var SI=X(),j3r=Br();function H3r(r,e){return j3r(SI(r),SI(e))}II.exports=H3r});var RI=u((JIr,FI)=>{"use strict";var U3r=LI();FI.exports=U3r});var T0=u((QIr,VI)=>{"use strict";var Gv=yi(),W3r=OI(),k3r=RI(),PI=jt(),wt=dr(),MI=W(),_0=X(),he=H(),we=Z(),X3r=Br(),$r=M(),de=ge(),di=gt(),Bv=Ht(),D3r=mt();function Y3r(r,e,t,i,n){var a,s,o,v,f,l,c,p,m,g,q,y,h,b;if(!n)return we(t,r)*we(i,e);if(h=r+e,v=r+Bv-.5,f=e+Bv-.5,l=h+Bv-.5,a=Gv(h),a/=Gv(r)*Gv(e),a*=MI(f/D3r),a*=MI(v/l),c=(t*e-i*v)/v,p=(i*r-t*f)/f,k3r(c,p)<.2)if(c*p>0||X3r(r,e)<1)_0(c)<.1?a*=he(r*wt(c)):a*=we(t*l/v,r),_0(p)<.1?a*=he(e*wt(p)):a*=we(i*l/f,e);else if(W3r(c,p)<.5)s=r<e,o=e/r,s&&o*p<.1||!s&&c/o>.1?(m=PI(o*wt(p)),m=c+m+m*c,m=r*wt(m),a*=he(m)):(m=PI(wt(c)/o),m=p+m+m*p,m=e*wt(m),a*=he(m));else if(_0(c)<_0(p))if(b=r*wt(c)+e*$r(i*l/f),b<=di||b>=de){if(b+=$r(a),b>=de)return NaN;a=he(b)}else a*=he(b);else if(b=e*wt(p)+r*$r(t*l/v),b<=di||b>=de){if(b+=$r(a),b>=de)return NaN;a=he(b)}else a*=he(b);else if(q=t*l/v,y=i*l/f,c=r*$r(q),p=e*$r(y),c>=de||c<=di||p>=de||p<=di)if(r<e)if(g=we(y,e/r),m=r*($r(q)+$r(g)),m<de&&m>di)a*=we(g*q,r);else{if(p+=c+$r(a),p>=de)return NaN;a=he(p)}else if(g=we(q,r/e),m=($r(g)+$r(y))*e,m<de&&m>di)a*=we(g*y,e);else{if(p+=c+$r(a),p>=de)return NaN;a=he(p)}else a*=we(q,r)*we(y,e);return a}VI.exports=Y3r});var GI=u((ZIr,CI)=>{"use strict";var J3r=Iv(),Q3r=T0(),Z3r={keep:!0,maxIter:1e3};function $3r(r,e,t,i){var n=0;return a;function a(){var s,o,v;return o=(r+n-1)*(r+e+n-1)*n*(e-n)*t*t,s=r+2*n-1,o/=s*s,v=n,v+=n*(e-n)*t/(r+2*n-1),v+=(r+n)*(r*i-e*t+1+n*(2-t))/(r+2*n+1),n+=1,[o,v]}}function K3r(r,e,t,i,n,a){var s,o,v;return s=Q3r(r,e,t,i,n),a&&(a[1]=s),s===0?s:(v=$3r(r,e,t,i),o=J3r(v,Z3r),s/o)}CI.exports=K3r});var jI=u(($Ir,BI)=>{"use strict";function z3r(r,e){var t=0,i;if(r===0)return e;if(e===0)return r;for(;(r&1)===0&&(e&1)===0;)r>>>=1,e>>>=1,t+=1;for(;(r&1)===0;)r>>>=1;for(;e;){for(;(e&1)===0;)e>>>=1;r>e&&(i=e,e=r,r=i),e-=r}return r<<t}BI.exports=z3r});var UI=u((KIr,HI)=>{"use strict";function x3r(r,e){var t=1,i;if(r===0)return e;if(e===0)return r;for(;r%2===0&&e%2===0;)r/=2,e/=2,t*=2;for(;r%2===0;)r/=2;for(;e;){for(;e%2===0;)e/=2;r>e&&(i=e,e=r,r=i),e-=r}return t*r}HI.exports=x3r});var QI=u((zIr,JI)=>{"use strict";var WI=E(),kI=Nr(),XI=F(),DI=qr(),YI=Gn(),rcr=jI(),ecr=UI();function tcr(r,e){return WI(r)||WI(e)?NaN:r===XI||e===XI||r===DI||e===DI?NaN:kI(r)&&kI(e)?(r<0&&(r=-r),e<0&&(e=-e),r<=YI&&e<=YI?rcr(r,e):ecr(r,e)):NaN}JI.exports=tcr});var $I=u((xIr,ZI)=>{"use strict";var icr=QI();ZI.exports=icr});var rL=u((rLr,xI)=>{"use strict";var ncr=Cn(),acr=F(),KI=Nr(),zI=E(),ucr=ga(),scr=ir(),ocr=$I();function jv(r,e){var t,i,n,a,s,o,v;if(zI(r)||zI(e))return NaN;if(!KI(r)||!KI(e))return NaN;if(e<0||(i=1,r<0&&(r=-r+e-1,ucr(e)&&(i*=-1)),e>r))return 0;if(e===0||e===r)return i;if(e===1||e===r-1)return i*r;for(r-e<e&&(e=r-e),v=scr(ncr/r),t=1,s=1;s<=e&&!(t>v);s++)t*=r,t/=s,r-=1;return s>e?i*t:(n=jv(r,e-s+1),n===acr?i*n:(a=jv(e,e-s+1),o=ocr(n,a),n/=o,a/=o,t/=a,i*t*n))}xI.exports=jv});var tL=u((eLr,eL)=>{"use strict";var vcr=rL();eL.exports=vcr});var aL=u((tLr,nL)=>{"use strict";var iL=tL(),Wt=ir(),yn=Z(),fcr=it();function lcr(r,e,t,i){var n,a,s,o,v;if(a=yn(t,r),a>fcr)for(o=a,v=Wt(r-1);v>e;v--)o*=(v+1)*i/((r-v)*t),a+=o;else if(s=Wt(r*t),s<=e+1&&(s=Wt(e+2)),a=yn(t,s)*yn(i,r-s),a*=iL(Wt(r),Wt(s)),a===0)for(v=s-1;v>e;v--)a+=yn(t,v)*yn(i,r-v),a*=iL(Wt(r),Wt(v));else{for(o=a,n=a,v=s-1;v>e;v--)o*=(v+1)*i/((r-v)*t),a+=o;for(o=n,v=s+1;v<=r;v++)o*=(r-v+1)*t/(v*i),a+=o}return a}nL.exports=lcr});var sL=u((iLr,uL)=>{"use strict";var ccr=T0();function pcr(r,e,t,i,n,a,s){var o,v,f,l;if(o=ccr(r,e,t,i,a),s&&(s[1]=o),o/=r,o===0)return o;for(f=1,v=1,l=0;l<n-1;++l)v*=(r+e+l)*t/(r+l+1),f+=v;return o*=f,o}uL.exports=pcr});var cL=u((nLr,lL)=>{"use strict";var Hv=yi(),mcr=gi(),gcr=dr(),qcr=W(),Uv=H(),O0=Z(),hn=M(),ycr=it(),oL=ge(),vL=gt(),Wv=Ht(),hcr=mt(),fL={maxTerms:100};function wcr(r,e,t,i){var n=1-e,a=1;return s;function s(){var o=i/r;return r+=1,i*=n*t/a,a+=1,n+=1,o}}function dcr(r,e,t,i,n,a,s){var o,v,f,l,c,p,m,g;return n?(m=r+e,v=r+Wv-.5,f=e+Wv-.5,l=m+Wv-.5,o=Hv(m)/(Hv(r)*Hv(e)),c=hn(l/f)*(e-.5),p=hn(t*l/v)*r,c>vL&&c<oL&&p>vL&&p<oL?(r*e<f*10?o*=Uv((e-.5)*gcr(r/f)):o*=O0(l/f,e-.5),o*=O0(t*l/v,r),o*=qcr(v/hcr),a&&(a[1]=o*O0(s,e))):(o=hn(o)+c+p+(hn(v)-1)/2,a&&(a[1]=Uv(o+e*hn(s))),o=Uv(o))):o=O0(t,r),o<ycr?i:(g=wcr(r,e,t,o),fL.initialValue=i,mcr(g,fL))}lL.exports=dcr});var Dv=u((aLr,wL)=>{"use strict";var bcr=E(),Ecr=jt(),S0=ir(),pL=dr(),mL=g0(),Kr=vn(),kv=W(),Ncr=H(),wn=Z(),Acr=Fr(),gL=Br(),I0=ke(),qL=it(),_cr=Gn(),Tcr=q0(),hL=Re(),dt=dI(),Xv=EI(),Ocr=T0(),yL=GI(),Scr=aL(),dn=sL(),be=cL(),Icr=1/hL;function Lcr(r,e,t,i,n,a,s,o){var v,f,l,c,p,m,g,q,y,h,b,d;if(d=1-r,g=o,q=o+s,a[q]=-1,bcr(r)||r<0||r>1)return a[g]=NaN,a[q]=NaN,a;if(i){if(e<0||t<0)return a[g]=NaN,a[q]=NaN,a;if(e===0){if(t===0)return a[g]=NaN,a[q]=NaN,a;if(t>0)return a[g]=n?0:1,a}else if(t===0&&e>0)return a[g]=n?1:0,a}else if(e<=0||t<=0)return a[g]=NaN,a[q]=NaN,a;return r===0?(e===1?a[q]=1:a[q]=e<1?I0/2:qL*2,n?(a[g]=i?1:Kr(e,t),a):(a[g]=0,a)):r===1?(t===1?a[q]=1:a[q]=t<1?I0/2:qL*2,n?a[g]=0:a[g]=i?1:Kr(e,t),a):e===.5&&t===.5?(a[q]=Icr*kv(d*r),b=mL(kv(n?d:r)),b/=Tcr,i||(b*=hL),a[g]=b,a):(e===1&&(m=t,t=e,e=m,m=d,d=r,r=m,n=!n),t===1?e===1?(a[g]=n?d:r,a[q]=1,a):(a[q]=e*wn(r,e-1),d<.5?b=n?-Ecr(e*pL(-d)):Ncr(e*pL(-d)):b=n?-(wn(r,e)-1):wn(r,e),i||(b/=e),a[g]=b,a):(gL(e,t)<=1?(r>.5&&(m=t,t=e,e=m,m=d,d=r,r=m,n=!n),Acr(e,t)<=1?e>=gL(.2,t)||wn(r,e)<=.9?n?(l=-(i?1:Kr(e,t)),n=!1,l=-be(e,t,r,l,i,a,d)):l=be(e,t,r,0,i,a,d):(m=t,t=e,e=m,m=d,d=r,r=m,n=!n,d>=.3?n?(l=-(i?1:Kr(e,t)),n=!1,l=-be(e,t,r,l,i,a,d)):l=be(e,t,r,0,i,a,d):(i?f=1:f=Xv(e+t,e,20),l=dn(e,t,r,d,20,i,a),n?(l-=i?1:Kr(e,t),n=!1,l=-dt(e+20,t,r,d,l,f,i)):l=dt(e+20,t,r,d,l,f,i))):t<=1||r<.1&&wn(t*r,e)<=.7?n?(l=-(i?1:Kr(e,t)),n=!1,l=-be(e,t,r,l,i,a,d)):l=be(e,t,r,0,i,a,d):(m=t,t=e,e=m,m=d,d=r,r=m,n=!n,d>=.3?n?(l=-(i?1:Kr(e,t)),n=!1,l=-be(e,t,r,l,i,a,d)):l=be(e,t,r,0,i,a,d):e>=15?n?(l=-(i?1:Kr(e,t)),n=!1,l=-dt(e,t,r,d,l,1,i)):l=dt(e,t,r,d,0,1,i):(i?f=1:f=Xv(e+t,e,20),l=dn(e,t,r,d,20,i,a),n?(l-=i?1:Kr(e,t),n=!1,l=-dt(e+20,t,r,d,l,f,i)):l=dt(e+20,t,r,d,l,f,i)))):(e<t?v=e-(e+t)*r:v=(e+t)*d-t,v<0&&(m=t,t=e,e=m,m=d,d=r,r=m,n=!n),t<40?S0(e)===e&&S0(t)===t&&e<_cr-100?(y=e-1,h=t+y,l=Scr(h,y,r,d),i||(l*=Kr(e,t))):t*r<=.7?n?(l=-(i?1:Kr(e,t)),n=!1,l=-be(e,t,r,l,i,a,d)):l=be(e,t,r,0,i,a,d):e>15?(h=S0(t),h===t&&(h-=1),c=t-h,i?f=1:f=Xv(e+c,c,h),l=dn(c,e,d,r,h,i),l=dt(e,c,r,d,l,1,i),l/=f):i?(h=S0(t),c=t-h,c<=0&&(h-=1,c+=1),l=dn(c,e,d,r,h,i),l+=dn(e,c,r,d,20,i),n&&(l-=1),l=dt(e+20,c,r,d,l,1,i),n&&(l=-l,n=!1)):l=yL(e,t,r,d,i,a):l=yL(e,t,r,d,i,a)),a[q]<0&&(a[q]=Ocr(e,t,r,d,!0)),p=d*r,a[q]!==0&&(I0*p<a[q]?a[q]=I0/2:a[q]/=p),a[g]=n?(i?1:Kr(e,t))-l:l,a))}wL.exports=Lcr});var bL=u((uLr,dL)=>{"use strict";var Fcr=Dv();function Rcr(r,e,t,i,n){return Fcr(r,e,t,i,n,[0,0],1,0)}dL.exports=Rcr});var Yv=u((sLr,NL)=>{"use strict";var Pcr=_(),EL=bL(),Mcr=Dv();Pcr(EL,"assign",Mcr);NL.exports=EL});var _L=u((oLr,AL)=>{"use strict";var Vcr=Yv().assign;function Ccr(r,e,t,i,n){var a=[0,0];return i=i!==!1,n=n===!0,Vcr(r,e,t,i,n,a,1,0),a[0]}AL.exports=Ccr});var bt=u((vLr,TL)=>{"use strict";var Gcr=_L();TL.exports=Gcr});var LL=u((fLr,IL)=>{"use strict";var OL=bt(),SL=E(),Bcr=Z();function jcr(r,e){var t,i,n;return SL(r)||SL(e)||e<=0?NaN:r===0?.5:(t=Bcr(r,2),e>2*t?(n=t/(e+t),i=OL(n,.5,e/2,!0,!0)/2):(n=e/(e+t),i=OL(n,e/2,.5,!0,!1)/2),r>0?1-i:i)}IL.exports=jcr});var ML=u((lLr,PL)=>{"use strict";var Hcr=U(),FL=bt(),RL=E(),Ucr=Z();function Wcr(r){if(RL(r)||r<=0)return Hcr(NaN);return e;function e(t){var i,n,a;return RL(t)?NaN:t===0?.5:(i=Ucr(t,2),r>2*i?(a=i/(r+i),n=FL(a,.5,r/2,!0,!0)/2):(a=r/(r+i),n=FL(a,r/2,.5,!0,!1)/2),t>0?1-n:n)}}PL.exports=Wcr});var GL=u((cLr,CL)=>{"use strict";var kcr=_(),VL=LL(),Xcr=ML();kcr(VL,"factory",Xcr);CL.exports=VL});var HL=u((pLr,jL)=>{"use strict";var BL=[1276642195630063e-46,-3401102254316749e-45,1025680058010471e-43,-35475981581010704e-43,14292273559424982e-41,-6831888753985767e-39,39628370610464347e-38,-2868042435334643e-35,2683181998482699e-33,-3399615005417722e-31,6221098041892606e-29,-1809129475572494e-26,981082564692473e-23,-1384948176067564e-20,.16663894804518634],Dcr=BL.length;function Ycr(r){var e,t,i,n,a;if(r<-1.1||r>1.1)return NaN;for(i=0,n=0,e=2*r,a=0;a<Dcr;a++)t=i,i=n,n=e*i-t+BL[a];return(n-t)*.5}jL.exports=Ycr});var WL=u((mLr,UL)=>{"use strict";var Jcr=Z(),Qcr=HL(),Zcr=9490626562425156e-8,$cr=3745194030963158e291;function Kcr(r){return r<10?NaN:r>=$cr?0:r<Zcr?Qcr(2*Jcr(10/r,2)-1)/r:1/(r*12)}UL.exports=Kcr});var YL=u((gLr,DL)=>{"use strict";var zcr=pe(),kL=dr(),Jv=Zr(),xcr=Fr(),r6r=Br(),L0=M(),e6r=Ha(),t6r=qr(),XL=F(),bn=WL();function i6r(r,e){var t,i,n;return i=r6r(r,e),n=xcr(r,e),i<0?NaN:i===0?XL:n===XL?t6r:i>=10?(t=bn(i)+bn(n)-bn(i+n),-.5*L0(n)+e6r+t+(i-.5)*L0(i/(i+n))+n*kL(-i/(i+n))):n>=10?(t=bn(n)-bn(i+n),zcr(i)+t+i-i*L0(i+n)+(n-.5)*kL(-i/(i+n))):L0(Jv(i)*(Jv(n)/Jv(i+n)))}DL.exports=i6r});var F0=u((qLr,JL)=>{"use strict";var n6r=YL();JL.exports=n6r});var xL=u((yLr,zL)=>{"use strict";var QL=Nr(),ZL=E(),a6r=F0(),u6r=X(),$L=M(),KL=qr();function Qv(r,e){return ZL(r)||ZL(e)?NaN:!QL(r)||!QL(e)?NaN:r<0?Qv(-r+e-1,e):e<0?KL:e===0?0:e===1?$L(u6r(r)):r<e?KL:r-e<2?Qv(r,r-e):-$L(r+1)-a6r(r-e+1,e+1)}zL.exports=Qv});var Zv=u((hLr,rF)=>{"use strict";var s6r=xL();rF.exports=s6r});var iF=u((wLr,tF)=>{"use strict";var eF=Qr(),o6r=Zv(),$v=E(),v6r=dr(),f6r=H(),l6r=M(),c6r=F();function p6r(r,e,t){var i;return $v(r)||$v(e)||$v(t)||t<0||t>1||!eF(e)||e===c6r?NaN:eF(r)?r>e?0:t===0?r===0?1:0:t===1?r===e?1:0:(i=o6r(e,r),i+=r*l6r(t)+(e-r)*v6r(-t),f6r(i)):0}tF.exports=p6r});var uF=u((dLr,aF)=>{"use strict";var nF=E();function m6r(r,e){return nF(r)||nF(e)?NaN:r===e?1:0}aF.exports=m6r});var vF=u((bLr,oF)=>{"use strict";var g6r=U(),sF=E();function q6r(r){if(sF(r))return g6r(NaN);return e;function e(t){return sF(t)?NaN:t===r?1:0}}oF.exports=q6r});var Kv=u((ELr,lF)=>{"use strict";var y6r=_(),fF=uF(),h6r=vF();y6r(fF,"factory",h6r);lF.exports=fF});var gF=u((NLr,mF)=>{"use strict";var cF=Qr(),w6r=U(),d6r=Zv(),pF=Kv().factory,zv=E(),b6r=dr(),E6r=H(),N6r=M(),A6r=F();function _6r(r,e){if(zv(r)||zv(e)||!cF(r)||r===A6r||e<0||e>1)return w6r(NaN);if(e===0||r===0)return pF(0);if(e===1)return pF(r);return t;function t(i){var n;return zv(i)?NaN:cF(i)?i>r?0:(n=d6r(r,i),n+=i*N6r(e)+(r-i)*b6r(-e),E6r(n)):0}}mF.exports=_6r});var hF=u((ALr,yF)=>{"use strict";var T6r=_(),qF=iF(),O6r=gF();T6r(qF,"factory",O6r);yF.exports=qF});var dF=u((_Lr,wF)=>{"use strict";var S6r=Qr(),I6r=bt(),xv=E(),L6r=ir(),F6r=F();function R6r(r,e,t){return xv(r)||xv(e)||xv(t)||t<0||t>1||!S6r(e)||e===F6r?NaN:r<0?0:r>=e?1:(r=L6r(r+1e-7),I6r(t,r+1,e-r,!0,!0))}wF.exports=R6r});var EF=u((TLr,bF)=>{"use strict";var P6r=Qr(),M6r=U(),V6r=bt(),r1=E(),C6r=ir(),G6r=F();function B6r(r,e){if(r1(r)||r1(e)||e<0||e>1||!P6r(r)||r===G6r)return M6r(NaN);return t;function t(i){return r1(i)?NaN:i<0?0:i>=r?1:(i=C6r(i+1e-7),V6r(e,i+1,r-i,!0,!0))}}bF.exports=B6r});var _F=u((OLr,AF)=>{"use strict";var j6r=_(),NF=dF(),H6r=EF();j6r(NF,"factory",H6r);AF.exports=NF});var SF=u((SLr,OF)=>{"use strict";var R0=Qr(),P0=E(),U6r=H(),De=ui(),W6r=Fr(),k6r=Br(),TF=F();function X6r(r,e,t,i){var n,a,s,o,v;return P0(r)||P0(e)||P0(t)||P0(i)||!R0(e)||!R0(t)||!R0(i)||e===TF||t===TF||t>e||i>e?NaN:(v=W6r(0,i+t-e),o=k6r(t,i),R0(r)&&v<=r&&r<=o?(a=De(i)+De(t)+De(e-i)+De(e-t),n=De(e)+De(r)+De(i-r),n+=De(t-r)+De(e-t+r-i),s=a-n,U6r(s)):0)}OF.exports=X6r});var FF=u((ILr,LF)=>{"use strict";var M0=Qr(),V0=E(),D6r=U(),Y6r=H(),Ye=ui(),J6r=Fr(),Q6r=Br(),IF=F();function Z6r(r,e,t){var i,n;if(V0(r)||V0(e)||V0(t)||!M0(r)||!M0(e)||!M0(t)||r===IF||e===IF||e>r||t>r)return D6r(NaN);return n=J6r(0,t+e-r),i=Q6r(e,t),a;function a(s){var o,v,f;return V0(s)?NaN:M0(s)&&n<=s&&s<=i?(v=Ye(t)+Ye(e)+Ye(r-t)+Ye(r-e),o=Ye(r)+Ye(s)+Ye(t-s),o+=Ye(e-s)+Ye(r-e+s-t),f=v-o,Y6r(f)):0}}LF.exports=Z6r});var C0=u((LLr,PF)=>{"use strict";var $6r=_(),RF=SF(),K6r=FF();$6r(RF,"factory",K6r);PF.exports=RF});var e1=u((FLr,MF)=>{"use strict";function z6r(r){var e,t,i;for(e=r.length,t=0,i=0;i<e;i++)t+=r[i];return t}MF.exports=z6r});var BF=u((RLr,GF)=>{"use strict";var t1=Qr(),G0=E(),x6r=xt(),r4r=Fr(),VF=Br(),e4r=C0(),CF=F(),t4r=Ar(),i4r=e1();function n4r(r,e,t,i){var n,a,s,o,v;if(G0(r)||G0(e)||G0(t)||G0(i)||!t1(e)||!t1(t)||!t1(i)||e===CF||t===CF||t>e||i>e)return NaN;if(r=x6r(r),r<r4r(0,i+t-e))return 0;if(r>=VF(i,t))return 1;for(a=new t4r(r+1),a[r]=e4r(r,e,t,i),v=r-1;v>=0;v--)s=(v+1)*(e-t-(i-v-1)),n=(t-v)*(i-v),a[v]=s/n*a[v+1];return o=i4r(a),VF(o,1)}GF.exports=n4r});var WF=u((PLr,UF)=>{"use strict";var i1=Qr(),B0=E(),a4r=U(),u4r=xt(),s4r=Fr(),jF=Br(),o4r=C0(),HF=F(),v4r=Ar(),f4r=e1();function l4r(r,e,t){if(B0(r)||B0(e)||B0(t)||!i1(r)||!i1(e)||!i1(t)||r===HF||e===HF||e>r||t>r)return a4r(NaN);return i;function i(n){var a,s,o,v,f;if(B0(n))return NaN;if(n=u4r(n),n<s4r(0,t+e-r))return 0;if(n>=jF(t,e))return 1;for(s=new v4r(n+1),s[n]=o4r(n,r,e,t),f=n-1;f>=0;f--)o=(f+1)*(r-e-(t-f-1)),a=(e-f)*(t-f),s[f]=o/a*s[f+1];return v=f4r(s),jF(v,1)}}UF.exports=l4r});var DF=u((MLr,XF)=>{"use strict";var c4r=_(),kF=BF(),p4r=WF();c4r(kF,"factory",p4r);XF.exports=kF});var QF=u((VLr,JF)=>{"use strict";var m4r=Qr(),g4r=ui(),YF=E(),q4r=H(),y4r=M(),h4r=F();function w4r(r,e){var t;return YF(r)||YF(e)||e<0?NaN:e===0?r===0?1:0:m4r(r)&&r!==h4r?(t=r*y4r(e)-e-g4r(r),q4r(t)):0}JF.exports=w4r});var KF=u((CLr,$F)=>{"use strict";var d4r=Qr(),b4r=U(),E4r=ui(),N4r=Kv().factory,ZF=E(),A4r=H(),_4r=M(),T4r=F();function O4r(r){if(ZF(r)||r<0)return b4r(NaN);if(r===0)return N4r(0);return e;function e(t){var i;return ZF(t)?NaN:d4r(t)&&t!==T4r?(i=t*_4r(r)-r-E4r(t),A4r(i)):0}}$F.exports=O4r});var rR=u((GLr,xF)=>{"use strict";var S4r=_(),zF=QF(),I4r=KF();S4r(zF,"factory",I4r);xF.exports=zF});var iR=u((BLr,tR)=>{"use strict";var L4r=Ut(),eR=E(),F4r=ir(),R4r=F();function P4r(r,e){return eR(r)||eR(e)||e<0?NaN:r<0?0:e===0||r===R4r?1:L4r(e,F4r(r)+1,!0,!0)}tR.exports=P4r});var uR=u((jLr,aR)=>{"use strict";var M4r=U(),V4r=m0().factory,C4r=Ut(),nR=E(),G4r=ir(),B4r=F();function j4r(r){if(nR(r)||r<0)return M4r(NaN);if(r===0)return V4r(0);return e;function e(t){return nR(t)?NaN:t<0?0:t===B4r?1:C4r(r,G4r(t)+1,!0,!0)}}aR.exports=j4r});var vR=u((HLr,oR)=>{"use strict";var H4r=_(),sR=iR(),U4r=uR();H4r(sR,"factory",U4r);oR.exports=sR});var cR=u((ULr,lR)=>{"use strict";var W4r=H(),fR=Z(),k4r=W(),X4r=fn(),D4r=F(),n1=E();function Y4r(r,e,t){var i,n,a;return n1(r)||n1(e)||n1(t)||t<0?NaN:t===0?r===e?D4r:0:(i=fR(t,2),n=1/k4r(i*X4r),a=-1/(2*i),n*W4r(a*fR(r-e,2)))}lR.exports=Y4r});var gR=u((WLr,mR)=>{"use strict";var J4r=F(),pR=E();function Q4r(r,e){return pR(r)||pR(e)?NaN:r===e?J4r:0}mR.exports=Q4r});var hR=u((kLr,yR)=>{"use strict";var Z4r=U(),$4r=F(),qR=E();function K4r(r){if(qR(r))return Z4r(NaN);return e;function e(t){return qR(t)?NaN:t===r?$4r:0}}yR.exports=K4r});var a1=u((XLr,dR)=>{"use strict";var z4r=_(),wR=gR(),x4r=hR();z4r(wR,"factory",x4r);dR.exports=wR});var NR=u((DLr,ER)=>{"use strict";var rpr=U(),epr=a1().factory,u1=E(),tpr=W(),ipr=H(),bR=Z(),npr=fn();function apr(r,e){var t,i,n;if(u1(r)||u1(e)||e<0)return rpr(NaN);if(e===0)return epr(r);return t=bR(e,2),i=1/tpr(t*npr),n=-1/(2*t),a;function a(s){return u1(s)?NaN:i*ipr(n*bR(s-r,2))}}ER.exports=apr});var TR=u((YLr,_R)=>{"use strict";var upr=_(),AR=cR(),spr=NR();upr(AR,"factory",spr);_R.exports=AR});var SR=u((JLr,OR)=>{"use strict";function opr(r){var e,t,i;return r===0?-.0005087819496582806:(r<0?e=-r:e=r,e<=1?(t=-.0005087819496582806+r*(-.008368748197417368+r*(.03348066254097446+r*(-.012692614766297404+r*(-.03656379714117627+r*(.02198786811111689+r*(.008226878746769157+r*(-.005387729650712429+r*(0+r*0)))))))),i=1+r*(-.9700050433032906+r*(-1.5657455823417585+r*(1.5622155839842302+r*(.662328840472003+r*(-.7122890234154284+r*(-.05273963823400997+r*(.07952836873415717+r*(-.0023339375937419+r*.0008862163904564247))))))))):(r=1/r,t=0+r*(0+r*(-.005387729650712429+r*(.008226878746769157+r*(.02198786811111689+r*(-.03656379714117627+r*(-.012692614766297404+r*(.03348066254097446+r*(-.008368748197417368+r*-.0005087819496582806)))))))),i=.0008862163904564247+r*(-.0023339375937419+r*(.07952836873415717+r*(-.05273963823400997+r*(-.7122890234154284+r*(.662328840472003+r*(1.5622155839842302+r*(-1.5657455823417585+r*(-.9700050433032906+r*1))))))))),t/i)}OR.exports=opr});var LR=u((QLr,IR)=>{"use strict";function vpr(r){var e,t,i;return r===0?-.20243350835593876:(r<0?e=-r:e=r,e<=1?(t=-.20243350835593876+r*(.10526468069939171+r*(8.3705032834312+r*(17.644729840837403+r*(-18.851064805871424+r*(-44.6382324441787+r*(17.445385985570866+r*(21.12946554483405+r*-3.6719225470772936))))))),i=1+r*(6.242641248542475+r*(3.971343795334387+r*(-28.66081804998+r*(-20.14326346804852+r*(48.560921310873994+r*(10.826866735546016+r*(-22.643693341313973+r*1.7211476576120028)))))))):(r=1/r,t=-3.6719225470772936+r*(21.12946554483405+r*(17.445385985570866+r*(-44.6382324441787+r*(-18.851064805871424+r*(17.644729840837403+r*(8.3705032834312+r*(.10526468069939171+r*-.20243350835593876))))))),i=1.7211476576120028+r*(-22.643693341313973+r*(10.826866735546016+r*(48.560921310873994+r*(-20.14326346804852+r*(-28.66081804998+r*(3.971343795334387+r*(6.242641248542475+r*1)))))))),t/i)}IR.exports=vpr});var RR=u((ZLr,FR)=>{"use strict";function fpr(r){var e,t,i;return r===0?-.1311027816799519:(r<0?e=-r:e=r,e<=1?(t=-.1311027816799519+r*(-.16379404719331705+r*(.11703015634199525+r*(.38707973897260434+r*(.3377855389120359+r*(.14286953440815717+r*(.029015791000532906+r*(.0021455899538880526+r*(-6794655751811263e-22+r*(28522533178221704e-24+r*-681149956853777e-24))))))))),i=1+r*(3.4662540724256723+r*(5.381683457070069+r*(4.778465929458438+r*(2.5930192162362027+r*(.848854343457902+r*(.15226433829533179+r*(.011059242293464892+r*(0+r*(0+r*0)))))))))):(r=1/r,t=-681149956853777e-24+r*(28522533178221704e-24+r*(-6794655751811263e-22+r*(.0021455899538880526+r*(.029015791000532906+r*(.14286953440815717+r*(.3377855389120359+r*(.38707973897260434+r*(.11703015634199525+r*(-.16379404719331705+r*-.1311027816799519))))))))),i=0+r*(0+r*(0+r*(.011059242293464892+r*(.15226433829533179+r*(.848854343457902+r*(2.5930192162362027+r*(4.778465929458438+r*(5.381683457070069+r*(3.4662540724256723+r*1)))))))))),t/i)}FR.exports=fpr});var MR=u(($Lr,PR)=>{"use strict";function lpr(r){var e,t,i;return r===0?-.0350353787183178:(r<0?e=-r:e=r,e<=1?(t=-.0350353787183178+r*(-.0022242652921344794+r*(.018557330651423107+r*(.009508047013259196+r*(.0018712349281955923+r*(.00015754461742496055+r*(460469890584318e-20+r*(-2304047769118826e-25+r*26633922742578204e-28))))))),i=1+r*(1.3653349817554064+r*(.7620591645536234+r*(.22009110576413124+r*(.03415891436709477+r*(.00263861676657016+r*(7646752923027944e-20+r*(0+r*0)))))))):(r=1/r,t=26633922742578204e-28+r*(-2304047769118826e-25+r*(460469890584318e-20+r*(.00015754461742496055+r*(.0018712349281955923+r*(.009508047013259196+r*(.018557330651423107+r*(-.0022242652921344794+r*-.0350353787183178))))))),i=0+r*(0+r*(7646752923027944e-20+r*(.00263861676657016+r*(.03415891436709477+r*(.22009110576413124+r*(.7620591645536234+r*(1.3653349817554064+r*1)))))))),t/i)}PR.exports=lpr});var CR=u((KLr,VR)=>{"use strict";function cpr(r){var e,t,i;return r===0?-.016743100507663373:(r<0?e=-r:e=r,e<=1?(t=-.016743100507663373+r*(-.0011295143874558028+r*(.001056288621524929+r*(.00020938631748758808+r*(14962478375834237e-21+r*(44969678992770644e-23+r*(4625961635228786e-24+r*(-2811287356288318e-29+r*9905570997331033e-32))))))),i=1+r*(.5914293448864175+r*(.1381518657490833+r*(.016074608709367652+r*(.0009640118070051656+r*(27533547476472603e-21+r*(282243172016108e-21+r*(0+r*0)))))))):(r=1/r,t=9905570997331033e-32+r*(-2811287356288318e-29+r*(4625961635228786e-24+r*(44969678992770644e-23+r*(14962478375834237e-21+r*(.00020938631748758808+r*(.001056288621524929+r*(-.0011295143874558028+r*-.016743100507663373))))))),i=0+r*(0+r*(282243172016108e-21+r*(27533547476472603e-21+r*(.0009640118070051656+r*(.016074608709367652+r*(.1381518657490833+r*(.5914293448864175+r*1)))))))),t/i)}VR.exports=cpr});var HR=u((zLr,jR)=>{"use strict";var ppr=E(),GR=W(),BR=M(),mpr=F(),gpr=qr(),qpr=SR(),ypr=LR(),hpr=RR(),wpr=MR(),dpr=CR(),bpr=.08913147449493408,Epr=2.249481201171875,Npr=.807220458984375,Apr=.9399557113647461,_pr=.9836282730102539;function Tpr(r){var e,t,i,n,a,s;return ppr(r)?NaN:r===1?mpr:r===-1?gpr:r===0?r:r>1||r<-1?NaN:(r<0?(e=-1,t=-r):(e=1,t=r),n=1-t,t<=.5?(a=t*(t+10),s=qpr(t),e*(a*bpr+a*s)):n>=.25?(a=GR(-2*BR(n)),n-=.25,s=ypr(n),e*(a/(Epr+s))):(n=GR(-BR(n)),n<3?(i=n-1.125,s=hpr(i),e*(Npr*n+s*n)):n<6?(i=n-3,s=wpr(i),e*(Apr*n+s*n)):(i=n-6,s=dpr(i),e*(_pr*n+s*n))))}jR.exports=Tpr});var s1=u((xLr,UR)=>{"use strict";var Opr=HR();UR.exports=Opr});var kR=u((rFr,WR)=>{"use strict";var Spr=s1(),o1=E(),Ipr=W();function Lpr(r,e,t){var i,n;return o1(e)||o1(t)||o1(r)||t<0||r<0||r>1?NaN:t===0?e:(i=e,n=t*Ipr(2),i+n*Spr(2*r-1))}WR.exports=Lpr});var DR=u((eFr,XR)=>{"use strict";var Fpr=E();function Rpr(r,e){return Fpr(r)||r<0||r>1?NaN:e}XR.exports=Rpr});var QR=u((tFr,JR)=>{"use strict";var Ppr=U(),YR=E();function Mpr(r){if(YR(r))return Ppr(NaN);return e;function e(t){return YR(t)||t<0||t>1?NaN:r}}JR.exports=Mpr});var v1=u((iFr,$R)=>{"use strict";var Vpr=_(),ZR=DR(),Cpr=QR();Vpr(ZR,"factory",Cpr);$R.exports=ZR});var zR=u((nFr,KR)=>{"use strict";var Gpr=U(),Bpr=v1().factory,jpr=s1(),f1=E(),Hpr=W();function Upr(r,e){var t,i;if(f1(r)||f1(e)||e<0)return Gpr(NaN);return e===0&&Bpr(r),t=r,i=e*Hpr(2),n;function n(a){return f1(a)||a<0||a>1?NaN:t+i*jpr(2*a-1)}}KR.exports=Upr});var eP=u((aFr,rP)=>{"use strict";var Wpr=_(),xR=kR(),kpr=zR();Wpr(xR,"factory",kpr);rP.exports=xR});var nP=u((uFr,iP)=>{"use strict";var Xpr=F0(),l1=E(),Dpr=dr(),Ypr=H(),Jpr=M(),tP=F();function Qpr(r,e,t){var i;return l1(r)||l1(e)||l1(t)||e<=0||t<=0?NaN:r<0||r>1?0:r===0?e<1?tP:e>1?0:t:r===1?t<1?tP:t>1?0:e:(i=(e-1)*Jpr(r),i+=(t-1)*Dpr(-r),i-=Xpr(e,t),Ypr(i))}iP.exports=Qpr});var sP=u((sFr,uP)=>{"use strict";var Zpr=U(),$pr=F0(),c1=E(),Kpr=dr(),zpr=H(),xpr=M(),aP=F();function r5r(r,e){var t;if(c1(r)||c1(e)||r<=0||e<=0)return Zpr(NaN);return t=$pr(r,e),i;function i(n){var a;return c1(n)?NaN:n<0||n>1?0:n===0?r<1?aP:r>1?0:e:n===1?e<1?aP:e>1?0:r:(a=-t,a+=(r-1)*xpr(n),a+=(e-1)*Kpr(-n),zpr(a))}}uP.exports=r5r});var fP=u((oFr,vP)=>{"use strict";var e5r=_(),oP=nP(),t5r=sP();e5r(oP,"factory",t5r);vP.exports=oP});var cP=u((vFr,lP)=>{"use strict";var i5r=bt(),p1=E();function n5r(r,e,t){return p1(r)||p1(e)||p1(t)||e<=0||t<=0?NaN:r<=0?0:r>=1?1:i5r(r,e,t)}lP.exports=n5r});var mP=u((fFr,pP)=>{"use strict";var a5r=U(),u5r=bt(),m1=E();function s5r(r,e){if(m1(r)||m1(e)||r<=0||e<=0)return a5r(NaN);return t;function t(i){return m1(i)?NaN:i<=0?0:i>=1?1:u5r(i,r,e)}}pP.exports=s5r});var yP=u((lFr,qP)=>{"use strict";var o5r=_(),gP=cP(),v5r=mP();o5r(gP,"factory",v5r);qP.exports=gP});var wP=u((cFr,hP)=>{"use strict";function f5r(r){var e,t,i;return r===0?-.0005087819496582806:(r<0?e=-r:e=r,e<=1?(t=-.0005087819496582806+r*(-.008368748197417368+r*(.03348066254097446+r*(-.012692614766297404+r*(-.03656379714117627+r*(.02198786811111689+r*(.008226878746769157+r*(-.005387729650712429+r*(0+r*0)))))))),i=1+r*(-.9700050433032906+r*(-1.5657455823417585+r*(1.5622155839842302+r*(.662328840472003+r*(-.7122890234154284+r*(-.05273963823400997+r*(.07952836873415717+r*(-.0023339375937419+r*.0008862163904564247))))))))):(r=1/r,t=0+r*(0+r*(-.005387729650712429+r*(.008226878746769157+r*(.02198786811111689+r*(-.03656379714117627+r*(-.012692614766297404+r*(.03348066254097446+r*(-.008368748197417368+r*-.0005087819496582806)))))))),i=.0008862163904564247+r*(-.0023339375937419+r*(.07952836873415717+r*(-.05273963823400997+r*(-.7122890234154284+r*(.662328840472003+r*(1.5622155839842302+r*(-1.5657455823417585+r*(-.9700050433032906+r*1))))))))),t/i)}hP.exports=f5r});var bP=u((pFr,dP)=>{"use strict";function l5r(r){var e,t,i;return r===0?-.20243350835593876:(r<0?e=-r:e=r,e<=1?(t=-.20243350835593876+r*(.10526468069939171+r*(8.3705032834312+r*(17.644729840837403+r*(-18.851064805871424+r*(-44.6382324441787+r*(17.445385985570866+r*(21.12946554483405+r*-3.6719225470772936))))))),i=1+r*(6.242641248542475+r*(3.971343795334387+r*(-28.66081804998+r*(-20.14326346804852+r*(48.560921310873994+r*(10.826866735546016+r*(-22.643693341313973+r*1.7211476576120028)))))))):(r=1/r,t=-3.6719225470772936+r*(21.12946554483405+r*(17.445385985570866+r*(-44.6382324441787+r*(-18.851064805871424+r*(17.644729840837403+r*(8.3705032834312+r*(.10526468069939171+r*-.20243350835593876))))))),i=1.7211476576120028+r*(-22.643693341313973+r*(10.826866735546016+r*(48.560921310873994+r*(-20.14326346804852+r*(-28.66081804998+r*(3.971343795334387+r*(6.242641248542475+r*1)))))))),t/i)}dP.exports=l5r});var NP=u((mFr,EP)=>{"use strict";function c5r(r){var e,t,i;return r===0?-.1311027816799519:(r<0?e=-r:e=r,e<=1?(t=-.1311027816799519+r*(-.16379404719331705+r*(.11703015634199525+r*(.38707973897260434+r*(.3377855389120359+r*(.14286953440815717+r*(.029015791000532906+r*(.0021455899538880526+r*(-6794655751811263e-22+r*(28522533178221704e-24+r*-681149956853777e-24))))))))),i=1+r*(3.4662540724256723+r*(5.381683457070069+r*(4.778465929458438+r*(2.5930192162362027+r*(.848854343457902+r*(.15226433829533179+r*(.011059242293464892+r*(0+r*(0+r*0)))))))))):(r=1/r,t=-681149956853777e-24+r*(28522533178221704e-24+r*(-6794655751811263e-22+r*(.0021455899538880526+r*(.029015791000532906+r*(.14286953440815717+r*(.3377855389120359+r*(.38707973897260434+r*(.11703015634199525+r*(-.16379404719331705+r*-.1311027816799519))))))))),i=0+r*(0+r*(0+r*(.011059242293464892+r*(.15226433829533179+r*(.848854343457902+r*(2.5930192162362027+r*(4.778465929458438+r*(5.381683457070069+r*(3.4662540724256723+r*1)))))))))),t/i)}EP.exports=c5r});var _P=u((gFr,AP)=>{"use strict";function p5r(r){var e,t,i;return r===0?-.0350353787183178:(r<0?e=-r:e=r,e<=1?(t=-.0350353787183178+r*(-.0022242652921344794+r*(.018557330651423107+r*(.009508047013259196+r*(.0018712349281955923+r*(.00015754461742496055+r*(460469890584318e-20+r*(-2304047769118826e-25+r*26633922742578204e-28))))))),i=1+r*(1.3653349817554064+r*(.7620591645536234+r*(.22009110576413124+r*(.03415891436709477+r*(.00263861676657016+r*(7646752923027944e-20+r*(0+r*0)))))))):(r=1/r,t=26633922742578204e-28+r*(-2304047769118826e-25+r*(460469890584318e-20+r*(.00015754461742496055+r*(.0018712349281955923+r*(.009508047013259196+r*(.018557330651423107+r*(-.0022242652921344794+r*-.0350353787183178))))))),i=0+r*(0+r*(7646752923027944e-20+r*(.00263861676657016+r*(.03415891436709477+r*(.22009110576413124+r*(.7620591645536234+r*(1.3653349817554064+r*1)))))))),t/i)}AP.exports=p5r});var OP=u((qFr,TP)=>{"use strict";function m5r(r){var e,t,i;return r===0?-.016743100507663373:(r<0?e=-r:e=r,e<=1?(t=-.016743100507663373+r*(-.0011295143874558028+r*(.001056288621524929+r*(.00020938631748758808+r*(14962478375834237e-21+r*(44969678992770644e-23+r*(4625961635228786e-24+r*(-2811287356288318e-29+r*9905570997331033e-32))))))),i=1+r*(.5914293448864175+r*(.1381518657490833+r*(.016074608709367652+r*(.0009640118070051656+r*(27533547476472603e-21+r*(282243172016108e-21+r*(0+r*0)))))))):(r=1/r,t=9905570997331033e-32+r*(-2811287356288318e-29+r*(4625961635228786e-24+r*(44969678992770644e-23+r*(14962478375834237e-21+r*(.00020938631748758808+r*(.001056288621524929+r*(-.0011295143874558028+r*-.016743100507663373))))))),i=0+r*(0+r*(282243172016108e-21+r*(27533547476472603e-21+r*(.0009640118070051656+r*(.016074608709367652+r*(.1381518657490833+r*(.5914293448864175+r*1)))))))),t/i)}TP.exports=m5r});var FP=u((yFr,LP)=>{"use strict";var g5r=E(),SP=W(),IP=M(),q5r=F(),y5r=qr(),h5r=wP(),w5r=bP(),d5r=NP(),b5r=_P(),E5r=OP(),N5r=.08913147449493408,A5r=2.249481201171875,_5r=.807220458984375,T5r=.9399557113647461,O5r=.9836282730102539;function S5r(r){var e,t,i,n,a;return g5r(r)?NaN:r===0?q5r:r===2?y5r:r===1?0:r>2||r<0?NaN:(r>1?(e=-1,i=2-r):(e=1,i=r),r=1-i,r<=.5?(n=r*(r+10),a=h5r(r),e*(n*N5r+n*a)):i>=.25?(n=SP(-2*IP(i)),i-=.25,a=w5r(i),e*(n/(A5r+a))):(i=SP(-IP(i)),i<3?(t=i-1.125,a=d5r(t),e*(_5r*i+a*i)):i<6?(t=i-3,a=b5r(t),e*(T5r*i+a*i)):(t=i-6,a=E5r(t),e*(O5r*i+a*i))))}LP.exports=S5r});var bi=u((hFr,RP)=>{"use strict";var I5r=FP();RP.exports=I5r});var CP=u((wFr,VP)=>{"use strict";var L5r=E(),PP=g0(),F5r=W(),MP=lv(),R5r=6123233995736766e-32;function P5r(r){var e;return L5r(r)?NaN:r<-1||r>1?NaN:r>.5?2*PP(F5r(.5-.5*r)):(e=MP-PP(r),e+=R5r,e+=MP,e)}VP.exports=P5r});var BP=u((dFr,GP)=>{"use strict";var M5r=CP();GP.exports=M5r});var j0=u((bFr,jP)=>{"use strict";var V5r=1.4142135623730951;jP.exports=V5r});var UP=u((EFr,HP)=>{"use strict";function C5r(r){return r===0?.16666666666666666:.16666666666666666+r*.16666666666666666}HP.exports=C5r});var kP=u((NFr,WP)=>{"use strict";function G5r(r){return r===0?.058333333333333334:.058333333333333334+r*(.06666666666666667+r*.008333333333333333)}WP.exports=G5r});var DP=u((AFr,XP)=>{"use strict";function B5r(r){return r===0?.0251984126984127:.0251984126984127+r*(.026785714285714284+r*(.0017857142857142857+r*.0001984126984126984))}XP.exports=B5r});var JP=u((_Fr,YP)=>{"use strict";function j5r(r){return r===0?.012039792768959435:.012039792768959435+r*(.010559964726631394+r*(-.0011078042328042327+r*(.0003747795414462081+r*27557319223985893e-22)))}YP.exports=j5r});var ZP=u((TFr,QP)=>{"use strict";function H5r(r){return r===0?.003837005972422639:.003837005972422639+r*(.00610392115600449+r*(-.0016095979637646305+r*(.0005945867404200738+r*(-6270542728876062e-20+r*2505210838544172e-23))))}QP.exports=H5r});var KP=u((OFr,$P)=>{"use strict";function U5r(r){return r===0?.0032177478835464946:.0032177478835464946+r*(.0010898206731540065+r*(-.0012579159844784845+r*(.0006908420797309686+r*(-.00016376804137220805+r*(154012654012654e-19+r*16059043836821613e-26)))))}$P.exports=U5r});var xP=u((SFr,zP)=>{"use strict";function W5r(r){return r===0?.001743826229834001:.001743826229834001+r*(3353097688001788e-20+r*(-.0007624513544032393+r*(.0006451304695145635+r*(-.000249472580470431+r*(49255746366361444e-21+r*(-39851014346715405e-22+r*7647163731819816e-28))))))}zP.exports=W5r});var eM=u((IFr,rM)=>{"use strict";function k5r(r){return r===0?.0009647274732138864:.0009647274732138864+r*(-.0003110108632631878+r*(-.00036307660358786886+r*(.0005140660578834113+r*(-.00029133414466938067+r*(9086710793521991e-20+r*(-15303004486655377e-21+r*(10914179173496788e-22+r*28114572543455206e-31)))))))}rM.exports=k5r});var iM=u((LFr,tM)=>{"use strict";function X5r(r){return r===0?.0005422926281312969:.0005422926281312969+r*(-.0003694266780000966+r*(-.00010230378073700413+r*(.00035764655430568635+r*(-.00028690924218514614+r*(.00012645437628698076+r*(-33202652391372056e-21+r*(4890304529197534e-21+r*(-3123956959982987e-22+r*822063524662433e-32))))))))}tM.exports=X5r});var aM=u((FFr,nM)=>{"use strict";var D5r=y0(),Y5r=Xe(),J5r=W(),Q5r=Re(),Z5r=UP(),$5r=kP(),K5r=DP(),z5r=JP(),x5r=ZP(),r7r=KP(),e7r=xP(),t7r=eM(),i7r=iM(),n7r=0,Ee=[1,0,0,0,0,0,0,0,0,0];function a7r(r,e){var t,i;return i=D5r(r/2,.5)*J5r(r*Q5r)*(e-.5),t=1/r,Ee[1]=Z5r(t),Ee[2]=$5r(t),Ee[3]=K5r(t),Ee[4]=z5r(t),Ee[5]=x5r(t),Ee[6]=r7r(t),Ee[7]=e7r(t),Ee[8]=t7r(t),Ee[9]=i7r(t),n7r+i*Y5r(Ee,i*i)}nM.exports=a7r});var oM=u((RFr,sM)=>{"use strict";var u7r=y0(),s7r=Xe(),uM=W(),o7r=Z(),v7r=Re(),Et=[0,0,0,0,0,0,0];function f7r(r,e){var t,i,n,a,s,o,v,f;return f=u7r(r/2,.5)*uM(r*v7r)*e,a=r+2,s=r+4,o=r+6,Et[0]=1,Et[1]=-(r+1)/(2*a),a*=r+2,Et[2]=-r*(r+1)*(r+3)/(8*a*s),a*=r+2,Et[3]=-r*(r+1)*(r+5)*((3*r+7)*r-2)/(48*a*s*o),a*=r+2,s*=r+4,Et[4]=-r*(r+1)*(r+7)*(((((15*r+154)*r+465)*r+286)*r-336)*r+64)/(384*a*s*o*(r+8)),a*=r+2,Et[5]=-r*(r+1)*(r+3)*(r+9)*((((((35*r+452)*r+1573)*r+600)*r-2020)*r+928)*r-128)/(1280*a*s*o*(r+8)*(r+10)),a*=r+2,s*=r+4,o*=r+6,Et[6]=-r*(r+1)*(r+11)*(((((((((((945*r+31506)*r+425858)*r+2980236)*r+11266745)*r+20675018)*r+7747124)*r-22574632)*r-8565600)*r+18108416)*r-7099392)*r+884736)/(46080*a*s*o*(r+8)*(r+10)*(r+12)),v=uM(r),n=o7r(v*f,1/r),i=n*n,t=s7r(Et,i),t*=v,t/=n,-t}sM.exports=f7r});var pM=u((PFr,cM)=>{"use strict";var vM=bi(),l7r=jt(),fM=W(),c7r=Z(),p7r=q0(),lM=j0();function m7r(r,e){var t,i,n,a,s,o,v;return r>1e20?-vM(2*e)*lM:(t=1/(r-.5),i=48/(t*t),n=((20700*t/i-98)*t-16)*t+96.36,a=((94.5/(i+n)-3)/i+1)*fM(t*p7r)*r,v=c7r(a*2*e,2/r),v>.05+t?(o=-vM(2*e)*lM,v=o*o,r<5&&(n+=.3*(r-4.5)*(o+.6)),n+=(((.05*a*o-5)*o-7)*o-2)*o+i,v=(((((.4*v+6.3)*v+36)*v+94.5)/n-v-3)/i+1)*o,v=l7r(t*v*v)):v=((1/(((r+6)/(r*v)-.089*a-.822)*(r+2)*3)+.5/(r+4))*v-1)*(r+1)/(r+2)+1/v,s=fM(r*v),-s)}cM.exports=m7r});var NM=u((MFr,EM)=>{"use strict";var mM=bi(),gM=ir(),g1=Vt(),qM=qo(),g7r=BP(),H0=W(),q7r=X(),yM=Ba(),y7r=Z(),h7r=ni(),hM=j0(),wM=Re(),dM=aM(),U0=oM(),q1=pM(),bM=268435456,w7r=1/3,d7r=106/3,b7r=.8549879733383485;function E7r(r,e,t){var i,n,a,s,o,v,f,l,c,p,m,g,q,y,h,b;if(o=0,e>t?(f=t,t=e,e=f,s=!0):s=!1,gM(r)===r&&r<20)switch(n=g1(1,d7r),gM(r)){case 1:e===.5?o=0:o=-yM(wM*e)/h7r(wM*e);break;case 2:o=(2*e-1)/H0(2*e*t);break;case 4:v=4*e*t,a=H0(v),q=4*yM(g7r(a)/3)/a,y=H0(q-4),o=e-.5<0?-y:y;break;case 6:if(e<1e-150)return(s?-1:1)*q1(r,e);h=4*(e-e*e),b=y7r(h,w7r),g=6*(1+b7r*(1/b-1));do c=g*g,p=c*c,m=g*p,l=g,g=2*(8*h*m-270*c+2187)/(5*(4*h*p-216*g-243));while(q7r((g-l)/g)>n);g=H0(g-r),o=e-.5<0?-g:g;break;default:r>bM?o=mM(2*e)*hM:r<3?(i=.2742-r*.0242143,e>i?o=dM(r,e):o=U0(r,e)):(i=g1(1,qM(r/-.654)),e>i?o=q1(r,e):o=U0(r,e))}else r>bM?o=-mM(2*e)*hM:r<3?(i=.2742-r*.0242143,e>i?o=dM(r,e):o=U0(r,e)):(i=g1(1,qM(r/-.654)),e>i?o=q1(r,e):o=U0(r,e));return s?-o:o}EM.exports=E7r});var _M=u((VFr,AM)=>{"use strict";var N7r=NM();function A7r(r,e,t){var i,n,a,s;return n=e/2,a=1-n,i=r*2,s=N7r(i,n,a),t&&(t.value=s*s/(i+s*s)),i/(i+s*s)}AM.exports=A7r});var SM=u((CFr,OM)=>{"use strict";var W0=Xe(),_7r=bi(),TM=W(),T7r=H(),Je=j0(),nr=[0,0,0,0,0,0,0],En=[0,0,0,0];function O7r(r,e,t){var i,n,a,s,o,v,f;return i=_7r(2*t),i/=-TM(r/2),En[0]=i,v=e-r,s=v*v,o=s*v,nr[0]=-v*Je/2,nr[1]=(1-2*v)/8,nr[2]=-(v*Je/48),nr[3]=-1/192,nr[4]=-v*Je/3840,nr[5]=0,nr[6]=0,En[1]=W0(nr,i),nr[0]=v*Je*(3*v-2)/12,nr[1]=(20*s-12*v+1)/128,nr[2]=v*Je*(20*v-1)/960,nr[3]=(16*s+30*v-15)/4608,nr[4]=v*Je*(21*v+32)/53760,nr[5]=(-(32*s)+63)/368640,nr[6]=-v*Je*(120*v+17)/25804480,En[2]=W0(nr,i),nr[0]=v*Je*(-75*s+80*v-16)/480,nr[1]=(-1080*o+868*s-90*v-45)/9216,nr[2]=v*Je*(-1190*s+84*v+373)/53760,nr[3]=(-2240*o-2508*s+2100*v-165)/368640,nr[4]=0,nr[5]=0,nr[6]=0,En[3]=W0(nr,i),a=W0(En,1/r),n=a*a,f=-T7r(-n/2),n===0?.5:(1+a*TM((1+f)/n))/2}OM.exports=O7r});var y1=u((GFr,LM)=>{"use strict";var IM=M(),S7r=ke(),k0=S7r/4;function I7r(r,e){return t;function t(i){var n,a,s;return s=1-i,s===0?[-k0,-k0]:i===0?[-k0,-k0]:(a=IM(i)+e*IM(s)+r,n=1/i-e/s,[a,n])}}LM.exports=I7r});var w1=u((BFr,RM)=>{"use strict";var FM=Gt(),X0=X(),L7r=Vt(),h1=ke();function F7r(r,e,t,i,n,a){var s,o,v,f,l,c,p,m,g,q;g=0,s=0,l=e,f=L7r(1,1-n),p=h1,o=h1,v=h1,c=a;do{if(s=g,v=o,o=p,m=r(l),g=m[0],q=m[1],c-=1,g===0)break;if(q===0?(s===0&&(l===t?e=i:e=t,s=r(e),p=e-l),FM(s)*FM(g)<0?p<0?p=(l-t)/2:p=(l-i)/2:p<0?p=(l-i)/2:p=(l-t)/2):p=g/q,X0(p*2)>X0(v)&&(p=p>0?(l-t)/2:(l-i)/2),e=l,l-=p,l<=t){if(p=.5*(e-t),l=e-p,l===t||l===i)break}else if(l>=i&&(p=.5*(e-i),l=e-p,l===t||l===i))break;p>0?i=e:t=e}while(c&&X0(l*f)<X0(p));return l}RM.exports=F7r});var MM=u((jFr,PM)=>{"use strict";function R7r(r){return r===0?-1:-1+r*(-5+r*5)}PM.exports=R7r});var CM=u((HFr,VM)=>{"use strict";function P7r(r){return r===0?1:1+r*(21+r*(-69+r*46))}VM.exports=P7r});var BM=u((UFr,GM)=>{"use strict";function M7r(r){return r===0?7:7+r*(-2+r*(33+r*(-62+r*31)))}GM.exports=M7r});var HM=u((WFr,jM)=>{"use strict";function V7r(r){return r===0?25:25+r*(-52+r*(-17+r*(88+r*(-115+r*46))))}jM.exports=V7r});var WM=u((kFr,UM)=>{"use strict";function C7r(r){return r===0?7:7+r*(12+r*(-78+r*52))}UM.exports=C7r});var XM=u((XFr,kM)=>{"use strict";function G7r(r){return r===0?-7:-7+r*(2+r*(183+r*(-370+r*185)))}kM.exports=G7r});var YM=u((DFr,DM)=>{"use strict";function B7r(r){return r===0?-533:-533+r*(776+r*(-1835+r*(10240+r*(-13525+r*5410))))}DM.exports=B7r});var QM=u((YFr,JM)=>{"use strict";function j7r(r){return r===0?-1579:-1579+r*(3747+r*(-3372+r*(-15821+r*(45588+r*(-45213+r*15071)))))}JM.exports=j7r});var $M=u((JFr,ZM)=>{"use strict";function H7r(r){return r===0?449:449+r*(-1259+r*(-769+r*(6686+r*(-9260+r*3704))))}ZM.exports=H7r});var zM=u((QFr,KM)=>{"use strict";function U7r(r){return r===0?63149:63149+r*(-151557+r*(140052+r*(-727469+r*(2239932+r*(-2251437+r*750479)))))}KM.exports=U7r});var rV=u((ZFr,xM)=>{"use strict";function W7r(r){return r===0?29233:29233+r*(-78755+r*(105222+r*(146879+r*(-1602610+r*(3195183+r*(-2554139+r*729754))))))}xM.exports=W7r});var tV=u(($Fr,eV)=>{"use strict";function k7r(r){return r===0?1:1+r*(-13+r*13)}eV.exports=k7r});var nV=u((KFr,iV)=>{"use strict";function X7r(r){return r===0?1:1+r*(21+r*(-69+r*46))}iV.exports=X7r});var sV=u((zFr,uV)=>{"use strict";var Ei=Xe(),D7r=bi(),Y7r=X(),J7r=H(),aV=M(),Q7r=W(),Z7r=ni(),$7r=Ba(),K7r=y1(),z7r=w1(),x7r=MM(),r8r=CM(),e8r=BM(),t8r=HM(),i8r=WM(),n8r=XM(),a8r=YM(),u8r=QM(),s8r=$M(),o8r=zM(),v8r=rV(),f8r=tV(),l8r=nV(),D=[0,0,0,0,0,0],Nn=[0,0,0,0];function c8r(r,e,t){var i,n,a,s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T;return o=D7r(2*r)/-Q7r(e/2),O=Z7r(t),d=$7r(t),Nn[0]=o,h=O*O,b=d*d,q=O*d,g=q*q,m=g*q,p=g*g,c=g*m,l=m*m,f=p*m,D[0]=(2*h-1)/(3*q),D[1]=-x7r(h)/(36*g),D[2]=r8r(h)/(1620*m),D[3]=e8r(h)/(6480*p),D[4]=t8r(h)/(90720*c),D[5]=0,Nn[1]=Ei(D,o),D[0]=-i8r(h)/(405*m),D[1]=n8r(h)/(2592*p),D[2]=-a8r(h)/(204120*c),D[3]=-u8r(h)/(2099520*l),D[4]=0,D[5]=0,Nn[2]=Ei(D,o),D[0]=s8r(h)/(102060*c),D[1]=-o8r(h)/(20995200*l),D[2]=v8r(h)/(36741600*f),D[3]=0,D[4]=0,D[5]=0,Nn[3]=Ei(D,o),v=Ei(Nn,1/e),a=d/O,a*=a,y=-(v*v)/(2*h)+aV(h)+b*aV(b)/h,Y7r(v)<.7?(D[0]=h,D[1]=q,D[2]=(1-2*h)/3,D[3]=f8r(h)/(36*q),D[4]=l8r(h)/(270*g),D[5]=0,T=Ei(D,v)):(w=J7r(y),D[0]=w,D[1]=a,D[2]=0,D[3]=3*a*(3*a+1)/6,D[4]=4*a*(4*a+1)*(4*a+2)/24,D[5]=5*a*(5*a+1)*(5*a+2)*(5*a+3)/120,T=Ei(D,w),(T-h)*v<0&&(T=1-T)),v<0?(n=0,i=h):(n=h,i=1),(T<n||T>i)&&(T=(n+i)/2),s=K7r(-y,a),T=z7r(s,T,n,i,32,100),T}uV.exports=c8r});var vV=u((xFr,oV)=>{var An=1e3,_n=An*60,Tn=_n*60,On=Tn*24,p8r=On*365.25;oV.exports=function(r,e){e=e||{};var t=typeof r;if(t==="string"&&r.length>0)return m8r(r);if(t==="number"&&isNaN(r)===!1)return e.long?q8r(r):g8r(r);throw new Error("val is not a non-empty string or a valid number. val="+JSON.stringify(r))};function m8r(r){if(r=String(r),!(r.length>100)){var e=/^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(r);if(e){var t=parseFloat(e[1]),i=(e[2]||"ms").toLowerCase();switch(i){case"years":case"year":case"yrs":case"yr":case"y":return t*p8r;case"days":case"day":case"d":return t*On;case"hours":case"hour":case"hrs":case"hr":case"h":return t*Tn;case"minutes":case"minute":case"mins":case"min":case"m":return t*_n;case"seconds":case"second":case"secs":case"sec":case"s":return t*An;case"milliseconds":case"millisecond":case"msecs":case"msec":case"ms":return t;default:return}}}}function g8r(r){return r>=On?Math.round(r/On)+"d":r>=Tn?Math.round(r/Tn)+"h":r>=_n?Math.round(r/_n)+"m":r>=An?Math.round(r/An)+"s":r+"ms"}function q8r(r){return D0(r,On,"day")||D0(r,Tn,"hour")||D0(r,_n,"minute")||D0(r,An,"second")||r+" ms"}function D0(r,e,t){if(!(r<e))return r<e*1.5?Math.floor(r/e)+" "+t:Math.ceil(r/e)+" "+t+"s"}});var lV=u((x,fV)=>{x=fV.exports=b1.debug=b1.default=b1;x.coerce=b8r;x.disable=w8r;x.enable=h8r;x.enabled=d8r;x.humanize=vV();x.names=[];x.skips=[];x.formatters={};var d1;function y8r(r){var e=0,t;for(t in r)e=(e<<5)-e+r.charCodeAt(t),e|=0;return x.colors[Math.abs(e)%x.colors.length]}function b1(r){function e(){if(e.enabled){var t=e,i=+new Date,n=i-(d1||i);t.diff=n,t.prev=d1,t.curr=i,d1=i;for(var a=new Array(arguments.length),s=0;s<a.length;s++)a[s]=arguments[s];a[0]=x.coerce(a[0]),typeof a[0]!="string"&&a.unshift("%O");var o=0;a[0]=a[0].replace(/%([a-zA-Z%])/g,function(f,l){if(f==="%%")return f;o++;var c=x.formatters[l];if(typeof c=="function"){var p=a[o];f=c.call(t,p),a.splice(o,1),o--}return f}),x.formatArgs.call(t,a);var v=e.log||x.log||console.log.bind(console);v.apply(t,a)}}return e.namespace=r,e.enabled=x.enabled(r),e.useColors=x.useColors(),e.color=y8r(r),typeof x.init=="function"&&x.init(e),e}function h8r(r){x.save(r),x.names=[],x.skips=[];for(var e=(typeof r=="string"?r:"").split(/[\s,]+/),t=e.length,i=0;i<t;i++)e[i]&&(r=e[i].replace(/\*/g,".*?"),r[0]==="-"?x.skips.push(new RegExp("^"+r.substr(1)+"$")):x.names.push(new RegExp("^"+r+"$")))}function w8r(){x.enable("")}function d8r(r){var e,t;for(e=0,t=x.skips.length;e<t;e++)if(x.skips[e].test(r))return!1;for(e=0,t=x.names.length;e<t;e++)if(x.names[e].test(r))return!0;return!1}function b8r(r){return r instanceof Error?r.stack||r.message:r}});var E1=u((_r,pV)=>{_r=pV.exports=lV();_r.log=A8r;_r.formatArgs=N8r;_r.save=_8r;_r.load=cV;_r.useColors=E8r;_r.storage=typeof chrome<"u"&&typeof chrome.storage<"u"?chrome.storage.local:T8r();_r.colors=["lightseagreen","forestgreen","goldenrod","dodgerblue","darkorchid","crimson"];function E8r(){return typeof window<"u"&&window.process&&window.process.type==="renderer"?!0:typeof document<"u"&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||typeof window<"u"&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)&&parseInt(RegExp.$1,10)>=31||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)}_r.formatters.j=function(r){try{return JSON.stringify(r)}catch(e){return"[UnexpectedJSONParseError]: "+e.message}};function N8r(r){var e=this.useColors;if(r[0]=(e?"%c":"")+this.namespace+(e?" %c":" ")+r[0]+(e?"%c ":" ")+"+"+_r.humanize(this.diff),!!e){var t="color: "+this.color;r.splice(1,0,t,"color: inherit");var i=0,n=0;r[0].replace(/%[a-zA-Z%]/g,function(a){a!=="%%"&&(i++,a==="%c"&&(n=i))}),r.splice(n,0,t)}}function A8r(){return typeof console=="object"&&console.log&&Function.prototype.apply.call(console.log,console,arguments)}function _8r(r){try{r==null?_r.storage.removeItem("debug"):_r.storage.debug=r}catch{}}function cV(){var r;try{r=_r.storage.debug}catch{}return!r&&typeof process<"u"&&"env"in process&&(r=process.env.DEBUG),r}_r.enable(cV());function T8r(){try{return window.localStorage}catch{}}});var Sn=u((rRr,mV)=>{"use strict";var O8r=34028234663852886e22;mV.exports=O8r});var wV=u((eRr,hV)=>{"use strict";var S8r=E1(),gV=Ut(),I8r=X(),L8r=H(),qV=M(),F8r=Sn(),yV=S8r("gammaincinv:higher_newton");function R8r(r,e,t,i,n,a,s,o){var v,f,l,c,p,m,g,q,y,h,b,d,O,w;w=r,b=1,d=1,m=e*e,f=r;do{if(w=r,g=w*w,t===0){if(v=(1-e)*qV(w)+w+a,v>qV(F8r))return yV("Warning: overflow problems in one or more steps of the computation. The initial approximation to the root is returned."),f;O=L8r(v)}else O=-s*w;o?(q=gV(w,e,!0,!1),l=-O*(q-i)):(y=gV(w,e,!0,!0),l=O*(y-n)),O=l,i>1e-120||d>1?(c=.5*(w-e+1)/w,p=(2*g-4*w*e+4*w+2*m-3*e+1)/g,p/=6,r=w+O*(1+O*(c+O*p))):r=w+O,b=I8r(w/r-1),d+=1,w=r,w<0&&(w=f,d=100)}while(b>2e-14&&d<35);return(b>2e-14||d>99)&&yV("Warning: the number of iterations in the Newton method reached the upper limit N=35. The last value obtained for the root is given as output."),h=w||0,h}hV.exports=R8r});var bV=u((tRr,dV)=>{"use strict";function P8r(r){return r===0?0:0+r*(1+r*(1+r*(1.5+r*(2.6666666666666665+r*(5.208333333333333+r*10.8)))))}dV.exports=P8r});var NV=u((iRr,EV)=>{"use strict";function M8r(r){return r===0?1:1+r*(1+r*(.3333333333333333+r*(.027777777777777776+r*(-.003703703703703704+r*(.0002314814814814815+r*5878894767783657e-20)))))}EV.exports=M8r});var N1=u((nRr,_V)=>{"use strict";var V8r=X(),C8r=H(),AV=M(),G8r=Xe(),B8r=bV(),j8r=NV(),H8r=1e-8,U8r=.08333333333333333,W8r=.008333333333333333,Ni=[1,0,0,0,0,0];function k8r(r){var e,t,i,n,a,s,o,v,f;if(f=r*r*.5,r===0?a=0:r<-1?(v=C8r(-1-f),a=B8r(v)):r<1?(v=r,a=j8r(v)):(v=11+f,s=AV(v),a=v+s,v=1/v,e=s*s,t=e*s,i=t*s,n=i*s,Ni[1]=(2-s)*.5,Ni[2]=(-9*s+6+2*e)/6,Ni[3]=-(3*t+36*s-22*e-12)*U8r,Ni[4]=(60+350*e-300*s-125*t+12*i)/60,Ni[5]=-(-120-274*i+900*s-1700*e+1125*t+20*n)*W8r,a+=s*v*G8r(Ni,v)),v=1,r>-3.5&&r<-.03||r>.03&&r<40){v=1,o=a;do a=o*(f+AV(o))/(o-1),v=V8r(o/a-1),o=a;while(v>H8r)}return a}_V.exports=k8r});var OV=u((aRr,TV)=>{"use strict";var X8r=[1.9963790515900766,-.0017971032528832887,13129285796384672e-21,-2340875228178749e-22,72291210671127e-22,-3280997607821e-22,19875070901e-21,-1509214183e-21,1375340084e-22,-145728923e-22,17532367e-22,-2351465e-22,346551e-22,-55471e-22,9548e-22,-1748e-22,332e-22,-58e-22];function D8r(r,e){var t,i,n,a,s;i=0,n=0,t=e+e,s=r;do a=n,n=i,i=t*n-a+X8r[s],s-=1;while(s>=0);return(i-a)/2}TV.exports=D8r});var IV=u((uRr,SV)=>{"use strict";function Y8r(r){return r===0?.025721014990011306:.025721014990011306+r*(.08247596616699963+r*(-.0025328157302663564+r*(.0006099292666946337+r*(-.00033543297638406+r*.000250505279903))))}SV.exports=Y8r});var FV=u((sRr,LV)=>{"use strict";function J8r(r){return r===0?.08333333333333333:.08333333333333333+r*(-.002777777777777778+r*(.0007936507936507937+r*-.0005952380952380953))}LV.exports=J8r});var PV=u((oRr,RV)=>{"use strict";var A1=pe(),Y0=M(),_1=Ha(),Q8r=pn(),Z8r=Sn(),$8r=OV(),K8r=IV(),z8r=FV(),x8r=.30865217988013566;function r9r(r){var e;return r<Q8r?Z8r:r<1?A1(r+1)-(r+.5)*Y0(r)+r-_1:r<2?A1(r)-(r-.5)*Y0(r)+r-_1:r<3?A1(r-1)-(r-.5)*Y0(r)+r-_1+Y0(r-1):r<12?(e=18/(r*r)-1,$8r(17,e)/(12*r)):(e=1/(r*r),r<1e3?K8r(e)/(x8r+e)/r:z8r(e)/r)}RV.exports=r9r});var CV=u((vRr,VV)=>{"use strict";var MV=H(),e9r=Zr(),t9r=M(),i9r=Sn(),n9r=tn(),a9r=PV();function u9r(r){return r>=3?MV(a9r(r)):r>0?e9r(r)/(MV(-r+(r-.5)*t9r(r))*n9r):i9r}VV.exports=u9r});var BV=u((fRr,GV)=>{"use strict";function s9r(r){var e,t,i;return r===0?-.3333333333438:(r<0?e=-r:e=r,e<=1?(t=-.3333333333438+r*(-.2070740359969+r*(-.05041806657154+r*(-.004923635739372+r*-4293658292782e-17))),i=1+r*(.7045554412463+r*(.2118190062224+r*(.03048648397436+r*.001605037988091)))):(r=1/r,t=-4293658292782e-17+r*(-.004923635739372+r*(-.05041806657154+r*(-.2070740359969+r*-.3333333333438))),i=.001605037988091+r*(.03048648397436+r*(.2118190062224+r*(.7045554412463+r*1)))),t/i)}GV.exports=s9r});var HV=u((lRr,jV)=>{"use strict";var o9r=X(),v9r=M(),f9r=N1(),l9r=BV();function c9r(r){var e;return o9r(r)<1?l9r(r):(e=f9r(r),v9r(r/(e-1))/r)}jV.exports=c9r});var WV=u((cRr,UV)=>{"use strict";function p9r(r){var e,t,i;return r===0?-.0172847633523:(r<0?e=-r:e=r,e<=1?(t=-.0172847633523+r*(-.0159372646475+r*(-.00464910887221+r*(-.00060683488776+r*-614830384279e-17))),i=1+r*(.764050615669+r*(.297143406325+r*(.0579490176079+r*.00574558524851)))):(r=1/r,t=-614830384279e-17+r*(-.00060683488776+r*(-.00464910887221+r*(-.0159372646475+r*-.0172847633523))),i=.00574558524851+r*(.0579490176079+r*(.297143406325+r*(.764050615669+r*1)))),t/i)}UV.exports=p9r});var XV=u((pRr,kV)=>{"use strict";function m9r(r){var e,t,i;return r===0?-.0172839517431:(r<0?e=-r:e=r,e<=1?(t=-.0172839517431+r*(-.0146362417966+r*(-.00357406772616+r*(-.000391032032692+r*249634036069e-17))),i=1+r*(.690560400696+r*(.249962384741+r*(.0443843438769+r*.00424073217211)))):(r=1/r,t=249634036069e-17+r*(-.000391032032692+r*(-.00357406772616+r*(-.0146362417966+r*-.0172839517431))),i=.00424073217211+r*(.0443843438769+r*(.249962384741+r*(.690560400696+r*1)))),t/i)}kV.exports=m9r});var YV=u((mRr,DV)=>{"use strict";function g9r(r){var e,t,i;return r===0?.99994466948:(r<0?e=-r:e=r,e<=1?(t=.99994466948+r*(104.649839762+r*(857.204033806+r*(731.901559577+r*45.5174411671))),i=1+r*(104.526456943+r*(823.313447808+r*(3119.93802124+r*3970.03311219)))):(r=1/r,t=45.5174411671+r*(731.901559577+r*(857.204033806+r*(104.649839762+r*.99994466948))),i=3970.03311219+r*(3119.93802124+r*(823.313447808+r*(104.526456943+r*1)))),t/i)}DV.exports=g9r});var QV=u((gRr,JV)=>{"use strict";var q9r=M(),y9r=WV(),h9r=XV(),w9r=YV();function d9r(r){var e,t;return r<-5?(t=r*r,e=q9r(-r),(12-t-6*(e*e))/(12*t*r)):r<-2?y9r(r):r<2?h9r(r):r<1e3?(t=1/r,w9r(r)/(-12*r)):-1/(12*r)}JV.exports=d9r});var $V=u((qRr,ZV)=>{"use strict";function b9r(r){var e,t,i;return r===0?.0495346498136:(r<0?e=-r:e=r,e<=1?(t=.0495346498136+r*(.0299521337141+r*(.00688296911516+r*(.000512634846317+r*-201411722031e-16))),i=1+r*(.759803615283+r*(.261547111595+r*(.0464854522477+r*.00403751193496)))):(r=1/r,t=-201411722031e-16+r*(.000512634846317+r*(.00688296911516+r*(.0299521337141+r*.0495346498136))),i=.00403751193496+r*(.0464854522477+r*(.261547111595+r*(.759803615283+r*1)))),t/i)}ZV.exports=b9r});var zV=u((yRr,KV)=>{"use strict";function E9r(r){var e,t,i;return r===0?.00452313583942:(r<0?e=-r:e=r,e<=1?(t=.00452313583942+r*(.00120744920113+r*(-789724156582e-16+r*(-504476066942e-16+r*-535770949796e-17))),i=1+r*(.912203410349+r*(.405368773071+r*(.0901638932349+r*.00948935714996)))):(r=1/r,t=-535770949796e-17+r*(-504476066942e-16+r*(-789724156582e-16+r*(.00120744920113+r*.00452313583942))),i=.00948935714996+r*(.0901638932349+r*(.405368773071+r*(.912203410349+r*1)))),t/i)}KV.exports=E9r});var rC=u((hRr,xV)=>{"use strict";function N9r(r){var e,t,i;return r===0?.00439937562904:(r<0?e=-r:e=r,e<=1?(t=.00439937562904+r*(.000487225670639+r*(-.000128470657374+r*(529110969589e-17+r*15716677175e-17))),i=1+r*(.794435257415+r*(.333094721709+r*(.0703527806143+r*.00806110846078)))):(r=1/r,t=15716677175e-17+r*(529110969589e-17+r*(-.000128470657374+r*(.000487225670639+r*.00439937562904))),i=.00806110846078+r*(.0703527806143+r*(.333094721709+r*(.794435257415+r*1)))),t/i)}xV.exports=N9r});var tC=u((wRr,eC)=>{"use strict";function A9r(r){var e,t,i;return r===0?-.0011481191232:(r<0?e=-r:e=r,e<=1?(t=-.0011481191232+r*(-.112850923276+r*(1.51623048511+r*(-.218472031183+r*.0730002451555))),i=1+r*(14.2482206905+r*(69.7360396285+r*(218.938950816+r*277.067027185)))):(r=1/r,t=.0730002451555+r*(-.218472031183+r*(1.51623048511+r*(-.112850923276+r*-.0011481191232))),i=277.067027185+r*(218.938950816+r*(69.7360396285+r*(14.2482206905+r*1)))),t/i)}eC.exports=A9r});var nC=u((dRr,iC)=>{"use strict";function _9r(r){var e,t,i;return r===0?-.000145727889667:(r<0?e=-r:e=r,e<=1?(t=-.000145727889667+r*(-.290806748131+r*(-13.308504545+r*(199.722374056+r*-11.4311378756))),i=1+r*(139.612587808+r*(2189.01116348+r*(7115.24019009+r*45574.6081453)))):(r=1/r,t=-11.4311378756+r*(199.722374056+r*(-13.308504545+r*(-.290806748131+r*-.000145727889667))),i=45574.6081453+r*(7115.24019009+r*(2189.01116348+r*(139.612587808+r*1)))),t/i)}iC.exports=_9r});var sC=u((bRr,uC)=>{"use strict";var aC=M(),T9r=$V(),O9r=zV(),S9r=rC(),I9r=tC(),L9r=nC();function F9r(r){var e,t;return r<-8?(e=r*r,t=aC(-r)/r,(-30+r*t*(6*e*t*t-12+e))/(12*r*e*e)):r<-4?T9r(r)/(r*r):r<-2?O9r(r):r<2?S9r(r):r<10?(e=1/r,I9r(e)/(r*r)):r<100?(e=1/r,L9r(e)/(r*r)):-aC(r)/(12*r*r*r)}uC.exports=F9r});var qC=u((ERr,gC)=>{"use strict";var R9r=E1(),oC=Xe(),oe=pe(),P9r=bi(),vC=Zr(),J0=W(),fC=X(),Ai=H(),M9r=Br(),V9r=Z(),zr=M(),C9r=tn(),G9r=Sn(),B9r=fn(),j9r=wV(),lC=N1(),cC=CV(),H9r=HV(),U9r=QV(),W9r=sC(),k9r=R9r("gammaincinv:compute"),Nt=.5,T1=.3333333333333333,X9r=.25,pC=.2,mC=.16666666666666666,D9r=.08333333333333333,Y9r=.041666666666666664,xr=[0,0,0,0,0];function J9r(r,e,t){var i,n,a,s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T,N,L,$,rr,er,ar,jr,Tr,A,K,Xt,K0,z0,x0,K1,br,vr,ru,Er,Ae,re,eu,tu,iu;if(e<Nt?(s=!0,o=e,eu=-1):(s=!1,o=t,eu=1),Er=0,fC(r-1)<1e-4&&(Ae=0,s?e<.001?(K0=e*e,Tr=K0*e,Xt=Tr*e,T=Xt*e,w=T*e,N=e+K0*Nt+Tr*T1+Xt*X9r+T*pC+w*mC):N=-zr(1-e):N=-zr(t),r===1?(Er=2,x0=N):(a=oe(r),Er=1)),t<1e-30&&r<Nt&&(Ae=0,N=-zr(t*vC(r))+(r-1)*zr(-zr(t*vC(r))),Er=1,a=oe(r)),r>1&&r<500&&e<1e-80){for(Ae=0,v=1/r,i=1/(r+1),N=(oe(r+1)+zr(e))*v,N=Ai(N),y=N,ru=0;ru<10;ru++)N=y*Ai(N*v)*V9r(1-N*i,v);Er=1,a=oe(r)}if(f=1/r*(zr(e)+oe(r+1)),f<zr(pC*(1+r))&&Er===0&&(re=Ai(f),Ae=0,L=r*r,z0=L*r,A=z0*r,h=r+1,m=h*h,p=h*m,c=m*m,b=r+2,l=b*b,d=r+3,xr[0]=1,xr[1]=1/h,xr[2]=Nt*(3*r+5)/(m*b),xr[3]=T1*(31+8*L+33*r)/(p*b*d),xr[4]=Y9r*(2888+1179*z0+125*A+3971*L+5661*r)/(c*l*d*(r+4)),N=re*oC(xr,re),a=oe(r),Er=1),r<10&&Er===0&&(g=J0(r)/(cC(r)*C9r),q=M9r(.02,g),t<q&&(Ae=0,br=1-r,ar=br*br,jr=ar*br,O=J0(-2/r*zr(t/g)),N=r*lC(O),vr=zr(N),N>5?($=vr*vr,rr=$*vr,er=rr*vr,re=1/N,xr[0]=vr-1,xr[1]=(3*br-2*br*vr+$-2*vr+2)*Nt,xr[2]=(24*br*vr-11*ar-24*br-6*$+12*vr-12-9*br*$+6*ar*vr+2*rr)*mC,xr[3]=(-12*jr*vr+8.04*br*$-114*ar*vr+(72+36*$)+(3*er-72*vr+162)*(br-168*br*vr)-(12*rr+25*jr)-(22*br*rr+36*ar*$+120*ar))*D9r,xr[4]=0,N=N-vr+br*re*oC(xr,re)):(re=1/N,$=vr*vr,K1=vr-1,tu=vr-br*re*K1,tu<N&&(N-=tu)),a=oe(r),Er=1)),fC(o-Nt)<1e-5&&Er===0&&(Ae=0,v=1/r,N=r-T1+(.019753086419753086+.007211444248481286*v)*v,a=oe(r),Er=1),r<1&&Er===0&&(Ae=0,s?N=Ai(1/r*(zr(o)+oe(r+1))):N=Ai(1/r*(zr(1-o)+oe(r+1))),a=oe(r),Er=1),Er===0)if(Ae=1,v=1/r,re=P9r(2*o),O=eu*re/J0(r*Nt),re<G9r)O+=(H9r(O)+(U9r(O)+W9r(O)*v)*v)*v,N=r*lC(O),iu=O,K=-J0(r/B9r)*Ai(-Nt*r*iu*iu)/cC(r),n=1/K;else return k9r("Warning: Overflow problems in one or more steps of the computation."),NaN;return Er<2&&(x0=j9r(N,r,Ae,e,t,a,n,s)),x0}gC.exports=J9r});var bC=u((NRr,dC)=>{"use strict";var yC=E(),Q9r=pn(),hC=F(),wC=qC();function Z9r(r,e,t){return yC(r)||yC(e)?NaN:e<Q9r?NaN:r>1||r<0?NaN:t===!0?r===0?hC:r===1?0:wC(e,1-r,r):r===0?0:r===1?hC:wC(e,r,1-r)}dC.exports=Z9r});var Q0=u((ARr,EC)=>{"use strict";var $9r=bC();EC.exports=$9r});var AC=u((_Rr,NC)=>{"use strict";var K9r=5e-324;NC.exports=K9r});var SC=u((TRr,OC)=>{"use strict";var _C=Q0(),TC=M(),z9r=W(),x9r=AC(),rmr=y1(),emr=w1();function tmr(r,e,t,i){var n,a,s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T,N,L,$,rr,er,ar,jr,Tr,A,K,Xt;return t<i?v=_C(t,e,!0):v=_C(i,e,!1),v/=r,h=e/r,A=z9r(1+h),w=A*A,T=w*A,N=w*w,L=T*w,$=T*T,rr=N*T,er=N*N,ar=L*N,l=L*L,Tr=v-h,b=Tr*Tr,d=b*Tr,O=b*b,jr=A+1,c=jr*jr,p=jr*c,m=c*c,g=(A+2)*(A-1)/(3*A),g+=(T+9*w+21*A+5)*Tr/(36*w*jr),g-=(N-13*T+69*w+167*A+46)*b/(1620*c*T),g-=(7*L+21*N+70*T+26*w-93*A-31)*d/(6480*p*N),g-=(75*$+202*L+188*N-888*T-1345*w+118*A+138)*O/(272160*m*L),q=(28*N+131*T+402*w+581*A+208)*(A-1)/(1620*jr*T),q-=(35*$-154*L-623*N-1636*T-3983*w-3514*A-925)*Tr/(12960*c*N),q-=(2132*rr+7915*$+16821*L+35066*N+87490*T+141183*w+95993*A+21640)*b/(816480*L*p),q-=(11053*er+53308*rr+117010*$+163924*L+116188*N-258428*T-677042*w-481940*A-105497)*d/(14696640*m*$),y=-((3592*rr+8375*$-1323*L-29198*N-89578*T-154413*w-116063*A-29632)*(A-1))/(816480*L*c),y-=(442043*ar+2054169*er+3803094*rr+3470754*$+2141568*L-2393568*N-19904934*T-34714674*w-23128299*A-5253353)*Tr/(146966400*$*p),y-=(116932*l+819281*ar+2378172*er+4341330*rr+6806004*$+10622748*L+18739500*N+30651894*T+30869976*w+15431867*A+2919016)*b/(146966400*m*rr),f=v+g/r+q/(r*r)+y/(r*r*r),f<=0&&(f=x9r),K=f-h*TC(f)+(1+h)*TC(1+h)-h,n=1/(1+h),s=f<h?n:0,o=f<h?1:n,Xt=(s+o)/2,a=rmr(K,h),emr(a,Xt,s,o,32,100)}OC.exports=tmr});var LC=u((ORr,IC)=>{"use strict";var mr=X(),imr=Vt(),O1=Gt(),nmr=Fr(),S1=ke();function amr(r,e,t,i,n,a){var s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w;d=0,o=!1,c=e,l=imr(1,1-n),g=nmr(1e7*e,1e7),p=0,v=g,f=g,m=a;do{if(p=d,f=v,v=g,b=r(c),d=b[0],O=b[1],w=b[2],m-=1,d===0)break;if(O===0?(p===0&&(c===t?e=i:e=t,p=r(e),g=e-c),O1(p)*O1(d)<0?g<0?g=(c-t)/2:g=(c-i)/2:g<0?g=(c-i)/2:g=(c-t)/2):w===0?g=d/O:(q=2*d,h=2*O-d*(w/O),mr(h)<1&&mr(q)>=mr(h)*S1?g=d/O:g=q/h,g*O/d<0&&(g=d/O,mr(g)>2*mr(e)&&(g=(g<0?-1:1)*2*mr(e)))),s=mr(g/f),s>.8&&s<2&&(g=g>0?(c-t)/2:(c-i)/2,mr(g)>c&&(g=O1(g)*c),f=g*3),e=c,c-=g,c<t){if(mr(t)<1&&mr(c)>1&&S1/mr(c)<mr(t)?y=1e3:y=c/t,mr(y)<1&&(y=1/y),!o&&y>0&&y<3)g=.99*(e-t),c=e-g,o=!0;else if(g=(e-t)/2,c=e-g,c===t||c===i)break}else if(c>i){if(mr(i)<1&&mr(c)>1&&S1/mr(c)<mr(i)?y=1e3:y=c/i,mr(y)<1&&(y=1/y),!o&&y>0&&y<3)g=.99*(e-i),c=e-g,o=!0;else if(g=(e-i)/2,c=e-g,c===t||c===i)break}g>0?i=e:t=e}while(m&&mr(c*l)<mr(g));return c}IC.exports=amr});var RC=u((SRr,FC)=>{"use strict";var umr=Yv().assign,smr=X(),omr=ke(),I1=it();function vmr(r,e,t,i){return n;function n(a){var s,o,v,f,l;return l=1-a,s=[0,0],umr(a,r,e,!0,i,s,1,0),f=s[0]-t,o=s[1],i&&(o=-o),l===0&&(l=I1*64),a===0&&(a=I1*64),v=o*(-(l*r)+(e-2)*a+1),smr(v)<l*a*omr&&(v/=l*a),i&&(v=-v),o===0&&(o=(i?-1:1)*I1*64),[f,o,v]}}FC.exports=vmr});var WC=u((IRr,UC)=>{"use strict";var fmr=Xe(),PC=bt(),L1=jt(),MC=dr(),lmr=g0(),_i=vn(),VC=W(),cmr=X(),CC=H(),Ne=Z(),GC=ni(),pmr=Fr(),mmr=Br(),BC=M(),F1=it(),jC=q0(),HC=ue(),gmr=_M(),qmr=SM(),ymr=sV(),hmr=SC(),wmr=LC(),dmr=RC(),bmr=32,Emr=1e3,kt=[0,0,0,0,0];function Nmr(r,e,t,i){var n,a,s,o,v,f,l,c,p,m,g,q,y,h,b,d,O,w,T,N,L,$,rr,er,ar,jr,Tr,A,K;if(a=!1,i===0)return[1,0];if(t===0)return[0,1];if(r===1){if(e===1)return[t,1-t];q=e,e=r,r=q,q=i,i=t,t=q,a=!0}if(A=0,o=0,f=1,r===.5){if(e===.5)return A=GC(t*jC),A*=A,K=GC(i*jC),K*=K,[A,K];e>.5&&(q=e,e=r,r=q,q=i,i=t,t=q,a=!a)}if(e===.5&&r>=.5&&t!==1)L={},A=gmr(r,t,L),K=L.value;else{if(e===1)return t<i?r>1?(A=Ne(t,1/r),K=-L1(BC(t)/r)):(A=Ne(t,1/r),K=1-A):(A=CC(MC(-i)/r),K=-L1(MC(-i)/r)),a&&(q=K,K=A,A=q),[A,K];if(r+e>5)t>.5&&(q=e,e=r,r=q,q=i,i=t,t=q,a=!a),p=mmr(r,e),c=pmr(r,e),VC(p)>c-p&&p>5?(A=qmr(r,e,t),K=1-A):(ar=r+e,v=lmr(VC(r/ar)),s=p/ar,s>=.2&&s<=.8&&ar>=10?(g=Ne(t,1/r),g<.0025&&r+e<200?A=g*Ne(r*_i(r,e),1/r):A=ymr(t,ar,v),K=1-A):(r<e&&(q=e,e=r,r=q,q=i,i=t,t=q,a=!a),m=0,e<2&&(m=_i(r,e)),m===0?K=1:(K=Ne(e*i*m,1/e),A=1-K)),K>1e-5&&(A=hmr(r,e,t,i),K=1-A));else if(r<1&&e<1){if(N=(1-r)/(2-r-e),d=PC(N,r,e)-t,cmr(d)/t<HC*3)return a?[1-N,N]:[N,1-N];d<0&&(q=e,e=r,r=q,q=i,i=t,t=q,a=!a,N=1-N),T=Ne(r*t*_i(r,e),1/r),A=T/(1+T),K=1/(1+T),A>N&&(A=N),f=N}else r>1&&e>1?(N=(r-1)/(r+e-2),y=(e-1)/(r+e-2),w=PC(N,r,e)-t,w<0&&(q=e,e=r,r=q,q=i,i=t,t=q,q=y,y=N,N=q,a=!a),O=BC(t*r*_i(r,e))/r,A=CC(O),K=A<.9?1-A:-L1(O),e<r&&A<.2&&(h=r-1,b=e-1,$=r*r,rr=r*$,er=e*e,kt[0]=0,kt[1]=1,kt[2]=b/h,h*=h,kt[3]=b*(3*r*e+5*e+$-r-4)/(2*(r+2)*h),h*=r+1,kt[4]=b*(33*r*er+31*er+8*$*er-30*r*e-47*e+11*$*e+6*rr*e+18+4*r-rr+$*$-10*$),kt[4]/=3*(r+3)*(r+2)*h,A=fmr(kt,A)),A>N&&(A=N),f=N):(e<r&&(q=e,e=r,r=q,q=i,i=t,t=q,a=!a),Ne(t,1/r)<.5?(A=Ne(t*r*_i(r,e),1/r),A===0&&(A=F1),K=1-A):(K=Ne(1-Ne(t,e*_i(r,e)),1/e),K===0&&(K=F1),A=1-K))}return A>.5&&(q=e,e=r,r=q,q=i,i=t,t=q,q=K,K=A,A=q,a=!a,jr=1-f,Tr=1-o,o=jr,f=Tr),o===0&&(a?(o=HC,A<o&&(A=o)):o=F1,A<o&&(A=o)),n=bmr,A<1e-50&&(r<1||e<1)&&(n*=3,n/=2),l=dmr(r,e,t<i?t:i,t>=i),A=wmr(l,A,o,f,n,Emr),A===o&&(A=0),a?[1-A,A]:[A,1-A]}UC.exports=Nmr});var Z0=u((LRr,kC)=>{"use strict";var Amr=WC();kC.exports=Amr});var YC=u((FRr,DC)=>{"use strict";var R1=E(),XC=Z0();function _mr(r,e,t,i){return R1(r)||R1(e)||R1(t)?NaN:e<=0||t<=0?NaN:r<0||r>1?NaN:i?XC(e,t,1-r,r)[0]:XC(e,t,r,1-r)[0]}DC.exports=_mr});var P1=u((RRr,JC)=>{"use strict";var Tmr=YC();JC.exports=Tmr});var ZC=u((PRr,QC)=>{"use strict";var Omr=P1(),M1=E();function Smr(r,e,t){return M1(r)||M1(e)||M1(t)||e<=0||t<=0||r<0||r>1?NaN:Omr(r,e,t)}QC.exports=Smr});var KC=u((MRr,$C)=>{"use strict";var Imr=U(),Lmr=P1(),V1=E();function Fmr(r,e){if(V1(r)||V1(e)||r<=0||e<=0)return Imr(NaN);return t;function t(i){return V1(i)||i<0||i>1?NaN:Lmr(i,r,e)}}$C.exports=Fmr});var rG=u((VRr,xC)=>{"use strict";var Rmr=_(),zC=ZC(),Pmr=KC();Rmr(zC,"factory",Pmr);xC.exports=zC});var iG=u((CRr,tG)=>{"use strict";var eG=E(),Mmr=H(),Vmr=F();function Cmr(r,e){var t;return eG(r)||eG(e)||e<0||e===Vmr?NaN:r<0?0:(t=1/e,Mmr(-r/t)/t)}tG.exports=Cmr});var uG=u((GRr,aG)=>{"use strict";var Gmr=U(),nG=E(),Bmr=H(),jmr=F();function Hmr(r){var e;if(nG(r)||r<0||r===jmr)return Gmr(NaN);return e=1/r,t;function t(i){return nG(i)?NaN:i<0?0:Bmr(-i/e)/e}}aG.exports=Hmr});var vG=u((BRr,oG)=>{"use strict";var Umr=_(),sG=iG(),Wmr=uG();Umr(sG,"factory",Wmr);oG.exports=sG});var lG=u((jRr,fG)=>{"use strict";var kmr=E(),Xmr=H(),Dmr=F();function Ymr(r,e){return kmr(e)||e<0||e===Dmr?NaN:r<0?0:1-Xmr(-e*r)}fG.exports=Ymr});var pG=u((HRr,cG)=>{"use strict";var Jmr=U(),Qmr=E(),Zmr=H(),$mr=F();function Kmr(r){if(Qmr(r)||r<0||r===$mr)return Jmr(NaN);return e;function e(t){return t<0?0:1-Zmr(-r*t)}}cG.exports=Kmr});var qG=u((URr,gG)=>{"use strict";var zmr=_(),mG=lG(),xmr=pG();zmr(mG,"factory",xmr);gG.exports=mG});var wG=u((WRr,hG)=>{"use strict";var yG=E(),rgr=M(),egr=F();function tgr(r,e){return yG(e)||e<0||e===egr||yG(r)||r<0||r>1?NaN:-rgr(1-r)/e}hG.exports=tgr});var EG=u((kRr,bG)=>{"use strict";var igr=U(),dG=E(),ngr=M(),agr=F();function ugr(r){if(r<0||r===agr||dG(r))return igr(NaN);return e;function e(t){return dG(t)||t<0||t>1?NaN:-ngr(1-t)/r}}bG.exports=ugr});var _G=u((XRr,AG)=>{"use strict";var sgr=_(),NG=wG(),ogr=EG();sgr(NG,"factory",ogr);AG.exports=NG});var SG=u((DRr,OG)=>{"use strict";var vgr=yi(),fgr=pe(),lgr=Zr(),cgr=dr(),pgr=W(),mgr=X(),At=H(),In=Z(),C1=Fr(),G1=Br(),TG=M(),$0=ge(),Ln=gt(),B1=Ht(),ggr=mt();function qgr(r,e){var t,i,n,a,s,o,v;return n=r+B1-.5,v=(e-r-B1+.5)/n,r<1?e<=Ln?At(r*TG(e)-e-fgr(r)):In(e,r)*At(-e)/lgr(r):(mgr(v*v*r)<=100&&r>150?(t=r*(cgr(v)-v)+e*(.5-B1)/n,t=At(t)):(a=r*TG(e/n),s=r-e,G1(a,s)<=Ln||C1(a,s)>=$0?(i=s/r,G1(a,s)/2>Ln&&C1(a,s)/2<$0?(o=In(e/n,r/2)*At(s/2),t=o*o):G1(a,s)/4>Ln&&C1(a,s)/4<$0&&e>r?(o=In(e/n,r/4)*At(s/4),t=o*o,t*=t):i>Ln&&i<$0?t=In(e*At(i)/n,r):t=At(a+s)):t=In(e/n,r)*At(s)),t*=pgr(n/ggr)/vgr(r),t)}OG.exports=qgr});var j1=u((YRr,FG)=>{"use strict";var ygr=pe(),hgr=H(),IG=M(),LG=F(),wgr=ke(),dgr=SG();function bgr(r,e){var t;return r<=0?NaN:e<0?NaN:e===0?r>1?0:r===1?1:LG:(t=dgr(r,e),e<1&&wgr*e<t?LG:(t===0?(t=r*IG(e)-e-ygr(r)-IG(e),t=hgr(t)):t/=e,t))}FG.exports=bgr});var MG=u((JRr,PG)=>{"use strict";var H1=E(),RG=F(),Egr=j1();function Ngr(r,e,t){return H1(r)||H1(e)||H1(t)||e<0||t<=0?NaN:r<0||r===RG?0:e===0?r===0?RG:0:Egr(e,r*t)*t}PG.exports=Ngr});var CG=u((QRr,VG)=>{"use strict";var Agr=U(),_gr=a1().factory,U1=E(),Tgr=F(),Ogr=j1();function Sgr(r,e){if(U1(r)||U1(e)||r<0||e<=0)return Agr(NaN);if(r===0)return _gr(0);return t;function t(i){return U1(i)?NaN:i<0||i===Tgr?0:Ogr(r,i*e)*e}}VG.exports=Sgr});var jG=u((ZRr,BG)=>{"use strict";var Igr=_(),GG=MG(),Lgr=CG();Igr(GG,"factory",Lgr);BG.exports=GG});var UG=u(($Rr,HG)=>{"use strict";var Fgr=Ut(),W1=E(),Rgr=F();function Pgr(r,e,t){return W1(r)||W1(e)||W1(t)||e<0||t<=0?NaN:e===0?r<0?0:1:r<=0?0:r===Rgr?1:Fgr(r*t,e)}HG.exports=Pgr});var XG=u((KRr,kG)=>{"use strict";var Mgr=U(),Vgr=m0().factory,Cgr=Ut(),WG=E(),Ggr=F();function Bgr(r,e){if(WG(r)||WG(e)||r<0||e<=0)return Mgr(NaN);if(r===0)return Vgr(0);return t;function t(i){return i<=0?0:i===Ggr?1:Cgr(i*e,r)}}kG.exports=Bgr});var JG=u((zRr,YG)=>{"use strict";var jgr=_(),DG=UG(),Hgr=XG();jgr(DG,"factory",Hgr);YG.exports=DG});var ZG=u((xRr,QG)=>{"use strict";var k1=E(),Ugr=Q0();function Wgr(r,e,t){return k1(e)||k1(t)||k1(r)||e<0||t<=0||r<0||r>1?NaN:e===0?0:1/t*Ugr(r,e)}QG.exports=Wgr});var KG=u((rPr,$G)=>{"use strict";var kgr=U(),Xgr=Q0(),Dgr=v1().factory,X1=E();function Ygr(r,e){if(X1(r)||X1(e)||r<0||e<=0)return kgr(NaN);if(r===0)return Dgr(0);return t;function t(i){return X1(i)||i<0||i>1?NaN:1/e*Xgr(i,r)}}$G.exports=Ygr});var rB=u((ePr,xG)=>{"use strict";var Jgr=_(),zG=ZG(),Qgr=KG();Jgr(zG,"factory",Qgr);xG.exports=zG});var nB=u((tPr,iB)=>{"use strict";var eB=E(),Zgr=vn(),$gr=W(),tB=Z();function Kgr(r,e){var t;return eB(r)||eB(e)||e<=0?NaN:(t=$gr(e)*Zgr(e/2,.5),tB(e/(e+tB(r,2)),(1+e)/2)/t)}iB.exports=Kgr});var oB=u((iPr,sB)=>{"use strict";var zgr=U(),aB=E(),xgr=vn(),rqr=W(),uB=Z();function eqr(r){var e,t;if(aB(r)||r<=0)return zgr(NaN);return t=rqr(r)*xgr(r/2,.5),e=(1+r)/2,i;function i(n){return aB(n)?NaN:uB(r/(r+uB(n,2)),e)/t}}sB.exports=eqr});var lB=u((nPr,fB)=>{"use strict";var tqr=_(),vB=nB(),iqr=oB();tqr(vB,"factory",iqr);fB.exports=vB});var mB=u((aPr,pB)=>{"use strict";var nqr=Z0(),cB=E(),aqr=Gt(),uqr=W();function sqr(r,e){var t,i;return cB(e)||cB(r)||e<=0||r<0||r>1?NaN:(t=r>.5?1-r:r,i=nqr(e/2,.5,2*t,1-2*t),aqr(r-.5)*uqr(e*i[1]/i[0]))}pB.exports=sqr});var yB=u((uPr,qB)=>{"use strict";var oqr=U(),vqr=Z0(),gB=E(),fqr=Gt(),lqr=W();function cqr(r){if(gB(r)||r<=0)return oqr(NaN);return e;function e(t){var i,n;return gB(t)||t<0||t>1?NaN:(i=t>.5?1-t:t,n=vqr(r/2,.5,2*i,1-2*i),fqr(t-.5)*lqr(r*n[1]/n[0]))}}qB.exports=cqr});var dB=u((sPr,wB)=>{"use strict";var pqr=_(),hB=mB(),mqr=yB();pqr(hB,"factory",mqr);wB.exports=hB});var EB=u((oPr,bB)=>{"use strict";var D1=E();function gqr(r,e,t){return D1(r)||D1(e)||D1(t)||e>=t?NaN:r<e||r>t?0:1/(t-e)}bB.exports=gqr});var AB=u((vPr,NB)=>{"use strict";var qqr=U(),Y1=E();function yqr(r,e){if(Y1(r)||Y1(e)||r>=e)return qqr(NaN);return t;function t(i){return Y1(i)?NaN:i<r||i>e?0:1/(e-r)}}NB.exports=yqr});var OB=u((fPr,TB)=>{"use strict";var hqr=_(),_B=EB(),wqr=AB();hqr(_B,"factory",wqr);TB.exports=_B});var IB=u((lPr,SB)=>{"use strict";var J1=E();function dqr(r,e,t){return J1(r)||J1(e)||J1(t)||e>=t?NaN:r<e?0:r>=t?1:(r-e)/(t-e)}SB.exports=dqr});var FB=u((cPr,LB)=>{"use strict";var bqr=U(),Q1=E();function Eqr(r,e){if(Q1(r)||Q1(e)||r>=e)return bqr(NaN);return t;function t(i){return Q1(i)?NaN:i<r?0:i>=e?1:(i-r)/(e-r)}}LB.exports=Eqr});var MB=u((pPr,PB)=>{"use strict";var Nqr=_(),RB=IB(),Aqr=FB();Nqr(RB,"factory",Aqr);PB.exports=RB});var CB=u((mPr,VB)=>{"use strict";var Z1=E();function _qr(r,e,t){return Z1(e)||Z1(t)||e>=t?NaN:Z1(r)||r<0||r>1?NaN:e+r*(t-e)}VB.exports=_qr});var BB=u((gPr,GB)=>{"use strict";var Tqr=U(),$1=E();function Oqr(r,e){if($1(r)||$1(e)||r>=e)return Tqr(NaN);return t;function t(i){return $1(i)||i<0||i>1?NaN:r+i*(e-r)}}GB.exports=Oqr});var UB=u((qPr,HB)=>{"use strict";var Sqr=_(),jB=CB(),Iqr=BB();Sqr(jB,"factory",Iqr);HB.exports=jB});var Lqr=Y(Sq()),Fqr=Y(hh()),Rqr=Y(sd()),Pqr=Y(mb()),Mqr=Y(gN()),Vqr=Y(IN()),Cqr=Y(Jo()),Gqr=Y(bA()),Bqr=Y(HA()),jqr=Y(u_()),Hqr=Y(W_()),Uqr=Y(GL()),Wqr=Y(hF()),kqr=Y(_F()),Xqr=Y(C0()),Dqr=Y(DF()),Yqr=Y(rR()),Jqr=Y(vR()),Qqr=Y(TR()),Zqr=Y(eP()),$qr=Y(fP()),Kqr=Y(yP()),zqr=Y(rG()),xqr=Y(vG()),ryr=Y(qG()),eyr=Y(_G()),tyr=Y(jG()),iyr=Y(JG()),nyr=Y(rB()),ayr=Y(lB()),uyr=Y(dB()),syr=Y(OB()),oyr=Y(MB()),vyr=Y(UB());var export_dbeta=$qr.default;var export_dbinom=Wqr.default;var export_dexp=xqr.default;var export_dgamma=tyr.default;var export_dhyper=Xqr.default;var export_dnorm=Qqr.default;var export_dpois=Yqr.default;var export_dt=ayr.default;var export_dunif=syr.default;var export_pbeta=Kqr.default;var export_pbinom=kqr.default;var export_pexp=ryr.default;var export_pgamma=iyr.default;var export_phyper=Dqr.default;var export_pnorm=Hqr.default;var export_ppois=Jqr.default;var export_pt=Uqr.default;var export_punif=oyr.default;var export_qbeta=zqr.default;var export_qexp=eyr.default;var export_qgamma=nyr.default;var export_qnorm=Zqr.default;var export_qt=uyr.default;var export_qunif=vyr.default;var export_rbeta=Mqr.default;var export_rbinom=Fqr.default;var export_rdunif=jqr.default;var export_rexp=Vqr.default;var export_rgamma=Cqr.default;var export_rhyper=Rqr.default;var export_rnorm=Lqr.default;var export_rpois=Pqr.default;var export_rt=Gqr.default;var export_runif=Bqr.default;export{export_dbeta as dbeta,export_dbinom as dbinom,export_dexp as dexp,export_dgamma as dgamma,export_dhyper as dhyper,export_dnorm as dnorm,export_dpois as dpois,export_dt as dt,export_dunif as dunif,export_pbeta as pbeta,export_pbinom as pbinom,export_pexp as pexp,export_pgamma as pgamma,export_phyper as phyper,export_pnorm as pnorm,export_ppois as ppois,export_pt as pt,export_punif as punif,export_qbeta as qbeta,export_qexp as qexp,export_qgamma as qgamma,export_qnorm as qnorm,export_qt as qt,export_qunif as qunif,export_rbeta as rbeta,export_rbinom as rbinom,export_rdunif as rdunif,export_rexp as rexp,export_rgamma as rgamma,export_rhyper as rhyper,export_rnorm as rnorm,export_rpois as rpois,export_rt as rt,export_runif as runif};
/*! Bundled license information:

@stdlib/utils-define-property/lib/define_property.js:
@stdlib/utils-define-property/lib/has_define_property_support.js:
@stdlib/regexp-function-name/lib/main.js:
@stdlib/regexp-function-name/lib/index.js:
@stdlib/complex-float32-real/lib/main.js:
@stdlib/complex-float32-real/lib/index.js:
@stdlib/complex-float32-imag/lib/main.js:
@stdlib/complex-float32-imag/lib/index.js:
@stdlib/strided-base-reinterpret-complex64/lib/main.js:
@stdlib/strided-base-reinterpret-complex64/lib/index.js:
@stdlib/strided-base-reinterpret-complex128/lib/main.js:
@stdlib/strided-base-reinterpret-complex128/lib/index.js:
@stdlib/math-base-special-abs/lib/main.js:
@stdlib/array-base-filled/lib/main.js:
@stdlib/array-base-filled/lib/index.js:
@stdlib/array-base-zeros/lib/main.js:
@stdlib/array-base-zeros/lib/index.js:
@stdlib/random-base-beta/lib/standard_gamma.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2021 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/utils-define-property/lib/builtin.js:
@stdlib/utils-define-property/lib/polyfill.js:
@stdlib/utils-define-property/lib/index.js:
@stdlib/utils-define-nonenumerable-read-only-property/lib/main.js:
@stdlib/utils-define-nonenumerable-read-only-property/lib/index.js:
@stdlib/utils-define-nonenumerable-read-only-accessor/lib/main.js:
@stdlib/utils-define-nonenumerable-read-only-accessor/lib/index.js:
@stdlib/utils-define-nonenumerable-read-write-accessor/lib/main.js:
@stdlib/utils-define-nonenumerable-read-write-accessor/lib/index.js:
@stdlib/assert-has-symbol-support/lib/main.js:
@stdlib/assert-has-symbol-support/lib/index.js:
@stdlib/assert-has-tostringtag-support/lib/main.js:
@stdlib/assert-has-tostringtag-support/lib/index.js:
@stdlib/utils-native-class/lib/tostring.js:
@stdlib/utils-native-class/lib/main.js:
@stdlib/assert-has-own-property/lib/main.js:
@stdlib/assert-has-own-property/lib/index.js:
@stdlib/symbol-ctor/lib/main.js:
@stdlib/symbol-ctor/lib/index.js:
@stdlib/utils-native-class/lib/tostringtag.js:
@stdlib/utils-native-class/lib/polyfill.js:
@stdlib/utils-native-class/lib/index.js:
@stdlib/assert-is-array/lib/main.js:
@stdlib/assert-is-array/lib/index.js:
@stdlib/assert-is-object/lib/main.js:
@stdlib/assert-is-object/lib/index.js:
@stdlib/utils-type-of/lib/fixtures/re.js:
@stdlib/assert-is-boolean/lib/primitive.js:
@stdlib/assert-is-boolean/lib/tostring.js:
@stdlib/assert-is-boolean/lib/try2serialize.js:
@stdlib/assert-is-boolean/lib/object.js:
@stdlib/assert-is-boolean/lib/main.js:
@stdlib/assert-is-boolean/lib/index.js:
@stdlib/utils-global/lib/codegen.js:
@stdlib/utils-global/lib/self.js:
@stdlib/utils-global/lib/window.js:
@stdlib/utils-type-of/lib/fixtures/nodelist.js:
@stdlib/utils-type-of/lib/fixtures/typedarray.js:
@stdlib/utils-type-of/lib/check.js:
@stdlib/regexp-function-name/lib/regexp.js:
@stdlib/assert-tools-array-function/lib/main.js:
@stdlib/assert-tools-array-function/lib/index.js:
@stdlib/assert-is-object-like/lib/main.js:
@stdlib/assert-is-object-like/lib/index.js:
@stdlib/assert-is-buffer/lib/main.js:
@stdlib/assert-is-buffer/lib/index.js:
@stdlib/utils-constructor-name/lib/main.js:
@stdlib/utils-constructor-name/lib/index.js:
@stdlib/utils-type-of/lib/main.js:
@stdlib/utils-type-of/lib/polyfill.js:
@stdlib/utils-type-of/lib/index.js:
@stdlib/assert-is-function/lib/main.js:
@stdlib/assert-is-function/lib/index.js:
@stdlib/utils-get-prototype-of/lib/native.js:
@stdlib/utils-get-prototype-of/lib/proto.js:
@stdlib/utils-get-prototype-of/lib/polyfill.js:
@stdlib/utils-get-prototype-of/lib/detect.js:
@stdlib/utils-get-prototype-of/lib/main.js:
@stdlib/utils-get-prototype-of/lib/index.js:
@stdlib/assert-is-plain-object/lib/main.js:
@stdlib/assert-is-plain-object/lib/index.js:
@stdlib/utils-constant-function/lib/main.js:
@stdlib/utils-constant-function/lib/index.js:
@stdlib/utils-noop/lib/main.js:
@stdlib/utils-noop/lib/index.js:
@stdlib/assert-is-uint32array/lib/main.js:
@stdlib/assert-is-uint32array/lib/index.js:
@stdlib/math-base-special-floor/lib/main.js:
@stdlib/math-base-special-floor/lib/index.js:
@stdlib/math-base-assert-is-integer/lib/main.js:
@stdlib/math-base-assert-is-integer/lib/index.js:
@stdlib/constants-array-max-typed-array-length/lib/index.js:
@stdlib/assert-is-collection/lib/main.js:
@stdlib/assert-is-collection/lib/index.js:
@stdlib/assert-is-number/lib/primitive.js:
@stdlib/number-ctor/lib/main.js:
@stdlib/number-ctor/lib/index.js:
@stdlib/assert-is-number/lib/tostring.js:
@stdlib/assert-is-number/lib/try2serialize.js:
@stdlib/assert-is-number/lib/object.js:
@stdlib/assert-is-number/lib/main.js:
@stdlib/assert-is-number/lib/index.js:
@stdlib/constants-float64-pinf/lib/index.js:
@stdlib/constants-float64-ninf/lib/index.js:
@stdlib/assert-is-integer/lib/integer.js:
@stdlib/assert-is-integer/lib/primitive.js:
@stdlib/assert-is-integer/lib/object.js:
@stdlib/assert-is-integer/lib/main.js:
@stdlib/assert-is-integer/lib/index.js:
@stdlib/assert-is-positive-integer/lib/primitive.js:
@stdlib/assert-is-positive-integer/lib/object.js:
@stdlib/assert-is-positive-integer/lib/main.js:
@stdlib/assert-is-positive-integer/lib/index.js:
@stdlib/constants-float64-max-safe-integer/lib/index.js:
@stdlib/constants-uint32-max/lib/index.js:
@stdlib/assert-has-uint32array-support/lib/uint32array.js:
@stdlib/assert-has-uint32array-support/lib/main.js:
@stdlib/assert-has-uint32array-support/lib/index.js:
@stdlib/array-uint32/lib/main.js:
@stdlib/array-uint32/lib/polyfill.js:
@stdlib/array-uint32/lib/index.js:
@stdlib/math-base-assert-is-positive-zero/lib/main.js:
@stdlib/math-base-assert-is-positive-zero/lib/index.js:
@stdlib/math-base-assert-is-nan/lib/main.js:
@stdlib/math-base-assert-is-nan/lib/index.js:
@stdlib/math-base-special-max/lib/main.js:
@stdlib/math-base-special-max/lib/index.js:
@stdlib/number-uint32-base-mul/lib/main.js:
@stdlib/number-uint32-base-mul/lib/index.js:
@stdlib/assert-is-float64array/lib/main.js:
@stdlib/assert-is-float64array/lib/index.js:
@stdlib/assert-has-float64array-support/lib/float64array.js:
@stdlib/assert-has-float64array-support/lib/main.js:
@stdlib/assert-has-float64array-support/lib/index.js:
@stdlib/array-float64/lib/main.js:
@stdlib/array-float64/lib/polyfill.js:
@stdlib/array-float64/lib/index.js:
@stdlib/assert-is-float32array/lib/main.js:
@stdlib/assert-is-float32array/lib/index.js:
@stdlib/assert-has-float32array-support/lib/float32array.js:
@stdlib/assert-has-float32array-support/lib/main.js:
@stdlib/assert-has-float32array-support/lib/index.js:
@stdlib/array-float32/lib/main.js:
@stdlib/array-float32/lib/polyfill.js:
@stdlib/array-float32/lib/index.js:
@stdlib/assert-is-int32array/lib/main.js:
@stdlib/assert-is-int32array/lib/index.js:
@stdlib/constants-int32-max/lib/index.js:
@stdlib/constants-int32-min/lib/index.js:
@stdlib/assert-has-int32array-support/lib/int32array.js:
@stdlib/assert-has-int32array-support/lib/main.js:
@stdlib/assert-has-int32array-support/lib/index.js:
@stdlib/array-int32/lib/main.js:
@stdlib/array-int32/lib/polyfill.js:
@stdlib/array-int32/lib/index.js:
@stdlib/assert-is-uint16array/lib/main.js:
@stdlib/assert-is-uint16array/lib/index.js:
@stdlib/constants-uint16-max/lib/index.js:
@stdlib/assert-has-uint16array-support/lib/uint16array.js:
@stdlib/assert-has-uint16array-support/lib/main.js:
@stdlib/assert-has-uint16array-support/lib/index.js:
@stdlib/array-uint16/lib/main.js:
@stdlib/array-uint16/lib/polyfill.js:
@stdlib/array-uint16/lib/index.js:
@stdlib/assert-is-int16array/lib/main.js:
@stdlib/assert-is-int16array/lib/index.js:
@stdlib/constants-int16-max/lib/index.js:
@stdlib/constants-int16-min/lib/index.js:
@stdlib/assert-has-int16array-support/lib/int16array.js:
@stdlib/assert-has-int16array-support/lib/main.js:
@stdlib/assert-has-int16array-support/lib/index.js:
@stdlib/array-int16/lib/main.js:
@stdlib/array-int16/lib/polyfill.js:
@stdlib/array-int16/lib/index.js:
@stdlib/assert-is-uint8array/lib/main.js:
@stdlib/assert-is-uint8array/lib/index.js:
@stdlib/constants-uint8-max/lib/index.js:
@stdlib/assert-has-uint8array-support/lib/uint8array.js:
@stdlib/assert-has-uint8array-support/lib/main.js:
@stdlib/assert-has-uint8array-support/lib/index.js:
@stdlib/array-uint8/lib/main.js:
@stdlib/array-uint8/lib/polyfill.js:
@stdlib/array-uint8/lib/index.js:
@stdlib/assert-is-uint8clampedarray/lib/main.js:
@stdlib/assert-is-uint8clampedarray/lib/index.js:
@stdlib/assert-has-uint8clampedarray-support/lib/uint8clampedarray.js:
@stdlib/assert-has-uint8clampedarray-support/lib/main.js:
@stdlib/assert-has-uint8clampedarray-support/lib/index.js:
@stdlib/array-uint8c/lib/main.js:
@stdlib/array-uint8c/lib/polyfill.js:
@stdlib/array-uint8c/lib/index.js:
@stdlib/assert-is-int8array/lib/main.js:
@stdlib/assert-is-int8array/lib/index.js:
@stdlib/constants-int8-max/lib/index.js:
@stdlib/constants-int8-min/lib/index.js:
@stdlib/assert-has-int8array-support/lib/int8array.js:
@stdlib/assert-has-int8array-support/lib/main.js:
@stdlib/assert-has-int8array-support/lib/index.js:
@stdlib/array-int8/lib/main.js:
@stdlib/array-int8/lib/polyfill.js:
@stdlib/array-int8/lib/index.js:
@stdlib/assert-is-nonnegative-integer/lib/primitive.js:
@stdlib/assert-is-nonnegative-integer/lib/object.js:
@stdlib/assert-is-nonnegative-integer/lib/main.js:
@stdlib/assert-is-nonnegative-integer/lib/index.js:
@stdlib/constants-array-max-array-length/lib/index.js:
@stdlib/assert-is-array-like-object/lib/main.js:
@stdlib/assert-is-array-like-object/lib/index.js:
@stdlib/assert-is-arraybuffer/lib/main.js:
@stdlib/assert-is-arraybuffer/lib/index.js:
@stdlib/assert-is-string/lib/primitive.js:
@stdlib/assert-is-string/lib/valueof.js:
@stdlib/assert-is-string/lib/try2valueof.js:
@stdlib/assert-is-string/lib/object.js:
@stdlib/assert-is-string/lib/main.js:
@stdlib/assert-is-string/lib/index.js:
@stdlib/assert-is-string-array/lib/index.js:
@stdlib/utils-define-read-only-property/lib/main.js:
@stdlib/utils-define-read-only-property/lib/index.js:
@stdlib/complex-float64-ctor/lib/tostring.js:
@stdlib/complex-float64-ctor/lib/tojson.js:
@stdlib/complex-float64-ctor/lib/main.js:
@stdlib/complex-float64-ctor/lib/index.js:
@stdlib/number-float64-base-to-float32/lib/main.js:
@stdlib/number-float64-base-to-float32/lib/polyfill.js:
@stdlib/number-float64-base-to-float32/lib/index.js:
@stdlib/complex-float32-ctor/lib/tostring.js:
@stdlib/complex-float32-ctor/lib/tojson.js:
@stdlib/complex-float32-ctor/lib/main.js:
@stdlib/complex-float32-ctor/lib/index.js:
@stdlib/assert-is-complex-like/lib/main.js:
@stdlib/assert-is-complex-like/lib/index.js:
@stdlib/math-base-assert-is-even/lib/main.js:
@stdlib/math-base-assert-is-even/lib/index.js:
@stdlib/assert-has-iterator-symbol-support/lib/main.js:
@stdlib/assert-has-iterator-symbol-support/lib/index.js:
@stdlib/symbol-iterator/lib/main.js:
@stdlib/symbol-iterator/lib/index.js:
@stdlib/array-complex64/lib/from_iterator.js:
@stdlib/array-complex64/lib/from_iterator_map.js:
@stdlib/array-complex64/lib/from_array.js:
@stdlib/array-complex64/lib/main.js:
@stdlib/array-complex64/lib/index.js:
@stdlib/complex-float64-real/lib/main.js:
@stdlib/complex-float64-real/lib/index.js:
@stdlib/complex-float64-imag/lib/main.js:
@stdlib/complex-float64-imag/lib/index.js:
@stdlib/array-complex128/lib/from_iterator.js:
@stdlib/array-complex128/lib/from_iterator_map.js:
@stdlib/array-complex128/lib/from_array.js:
@stdlib/array-complex128/lib/index.js:
@stdlib/array-dtype/lib/main.js:
@stdlib/array-dtype/lib/index.js:
@stdlib/blas-base-gcopy/lib/main.js:
@stdlib/blas-base-gcopy/lib/ndarray.js:
@stdlib/blas-base-gcopy/lib/index.js:
@stdlib/assert-has-function-name-support/lib/foo.js:
@stdlib/assert-has-function-name-support/lib/main.js:
@stdlib/assert-has-function-name-support/lib/index.js:
@stdlib/utils-function-name/lib/main.js:
@stdlib/utils-function-name/lib/index.js:
@stdlib/assert-is-typed-array/lib/ctors.js:
@stdlib/assert-is-typed-array/lib/main.js:
@stdlib/assert-is-typed-array/lib/index.js:
@stdlib/assert-is-complex-typed-array/lib/ctors.js:
@stdlib/assert-is-complex-typed-array/lib/main.js:
@stdlib/assert-is-complex-typed-array/lib/index.js:
@stdlib/assert-instance-of/lib/main.js:
@stdlib/assert-instance-of/lib/index.js:
@stdlib/array-to-json/lib/type.js:
@stdlib/array-to-json/lib/index.js:
@stdlib/random-base-mt19937/lib/rand_uint32.js:
@stdlib/random-base-mt19937/lib/main.js:
@stdlib/random-base-mt19937/lib/index.js:
@stdlib/math-base-special-abs/lib/index.js:
@stdlib/math-base-special-ceil/lib/main.js:
@stdlib/math-base-special-ceil/lib/index.js:
@stdlib/math-base-special-trunc/lib/main.js:
@stdlib/math-base-special-trunc/lib/index.js:
@stdlib/constants-float64-exponent-bias/lib/index.js:
@stdlib/constants-float64-max-base2-exponent/lib/index.js:
@stdlib/constants-float64-max-base2-exponent-subnormal/lib/index.js:
@stdlib/constants-float64-min-base2-exponent-subnormal/lib/index.js:
@stdlib/math-base-assert-is-infinite/lib/main.js:
@stdlib/math-base-assert-is-infinite/lib/index.js:
@stdlib/assert-is-little-endian/lib/ctors.js:
@stdlib/assert-is-little-endian/lib/main.js:
@stdlib/assert-is-little-endian/lib/index.js:
@stdlib/number-float64-base-to-words/lib/indices.js:
@stdlib/number-float64-base-to-words/lib/assign.js:
@stdlib/number-float64-base-to-words/lib/main.js:
@stdlib/number-float64-base-to-words/lib/index.js:
@stdlib/number-float64-base-get-high-word/lib/high.js:
@stdlib/number-float64-base-get-high-word/lib/main.js:
@stdlib/number-float64-base-get-high-word/lib/index.js:
@stdlib/number-float64-base-from-words/lib/indices.js:
@stdlib/number-float64-base-from-words/lib/main.js:
@stdlib/number-float64-base-from-words/lib/index.js:
@stdlib/math-base-special-copysign/lib/main.js:
@stdlib/math-base-special-copysign/lib/index.js:
@stdlib/constants-float64-smallest-normal/lib/index.js:
@stdlib/number-float64-base-normalize/lib/assign.js:
@stdlib/number-float64-base-normalize/lib/main.js:
@stdlib/number-float64-base-normalize/lib/index.js:
@stdlib/constants-float64-high-word-exponent-mask/lib/index.js:
@stdlib/number-float64-base-exponent/lib/main.js:
@stdlib/number-float64-base-exponent/lib/index.js:
@stdlib/math-base-special-ldexp/lib/main.js:
@stdlib/math-base-special-ldexp/lib/index.js:
@stdlib/math-base-special-exp/lib/index.js:
@stdlib/math-base-special-sqrt/lib/main.js:
@stdlib/math-base-special-sqrt/lib/index.js:
@stdlib/number-float64-base-set-high-word/lib/high.js:
@stdlib/number-float64-base-set-high-word/lib/main.js:
@stdlib/number-float64-base-set-high-word/lib/index.js:
@stdlib/math-base-special-ln/lib/index.js:
@stdlib/random-base-improved-ziggurat/lib/coords_array.js:
@stdlib/random-base-improved-ziggurat/lib/ratio_array.js:
@stdlib/random-base-improved-ziggurat/lib/sample_tail.js:
@stdlib/random-base-improved-ziggurat/lib/improved_ziggurat.js:
@stdlib/random-base-improved-ziggurat/lib/factory.js:
@stdlib/random-base-improved-ziggurat/lib/main.js:
@stdlib/random-base-improved-ziggurat/lib/index.js:
@stdlib/assert-is-positive-number/lib/primitive.js:
@stdlib/assert-is-positive-number/lib/object.js:
@stdlib/assert-is-positive-number/lib/main.js:
@stdlib/assert-is-positive-number/lib/index.js:
@stdlib/assert-is-nan/lib/primitive.js:
@stdlib/assert-is-nan/lib/object.js:
@stdlib/assert-is-nan/lib/main.js:
@stdlib/assert-is-nan/lib/index.js:
@stdlib/random-base-normal/lib/validate.js:
@stdlib/random-base-normal/lib/normal.js:
@stdlib/random-base-normal/lib/factory.js:
@stdlib/random-base-normal/lib/main.js:
@stdlib/random-base-normal/lib/index.js:
@stdlib/math-base-assert-is-positive-integer/lib/main.js:
@stdlib/math-base-assert-is-positive-integer/lib/index.js:
@stdlib/math-base-assert-is-probability/lib/main.js:
@stdlib/math-base-assert-is-probability/lib/index.js:
@stdlib/assert-is-probability/lib/primitive.js:
@stdlib/assert-is-probability/lib/object.js:
@stdlib/assert-is-probability/lib/main.js:
@stdlib/assert-is-probability/lib/index.js:
@stdlib/random-base-binomial/lib/validate.js:
@stdlib/random-base-binomial/lib/sample1.js:
@stdlib/math-base-special-signum/lib/main.js:
@stdlib/math-base-special-signum/lib/index.js:
@stdlib/math-base-assert-is-odd/lib/main.js:
@stdlib/math-base-assert-is-odd/lib/index.js:
@stdlib/number-float64-base-set-low-word/lib/low.js:
@stdlib/number-float64-base-set-low-word/lib/main.js:
@stdlib/number-float64-base-set-low-word/lib/index.js:
@stdlib/number-uint32-base-to-int32/lib/main.js:
@stdlib/number-uint32-base-to-int32/lib/index.js:
@stdlib/math-base-special-pow/lib/y_is_infinite.js:
@stdlib/constants-float64-ln-two/lib/index.js:
@stdlib/constants-float64-high-word-significand-mask/lib/index.js:
@stdlib/math-base-special-pow/lib/index.js:
@stdlib/random-base-binomial/lib/correction.js:
@stdlib/random-base-binomial/lib/sample2.js:
@stdlib/random-base-binomial/lib/binomial.js:
@stdlib/random-base-binomial/lib/factory.js:
@stdlib/random-base-binomial/lib/main.js:
@stdlib/random-base-binomial/lib/index.js:
@stdlib/math-base-assert-is-nonnegative-integer/lib/main.js:
@stdlib/math-base-assert-is-nonnegative-integer/lib/index.js:
@stdlib/random-base-hypergeometric/lib/validate.js:
@stdlib/math-base-assert-is-negative-zero/lib/main.js:
@stdlib/math-base-assert-is-negative-zero/lib/index.js:
@stdlib/math-base-special-kernel-cos/lib/index.js:
@stdlib/math-base-special-kernel-sin/lib/index.js:
@stdlib/number-float64-base-get-low-word/lib/low.js:
@stdlib/number-float64-base-get-low-word/lib/main.js:
@stdlib/number-float64-base-get-low-word/lib/index.js:
@stdlib/math-base-special-round/lib/main.js:
@stdlib/math-base-special-round/lib/index.js:
@stdlib/math-base-special-rempio2/lib/index.js:
@stdlib/math-base-special-sin/lib/index.js:
@stdlib/constants-float64-pi/lib/index.js:
@stdlib/constants-float64-sqrt-two-pi/lib/index.js:
@stdlib/constants-float64-eulergamma/lib/index.js:
@stdlib/math-base-special-gamma/lib/index.js:
@stdlib/math-base-special-factorial/lib/main.js:
@stdlib/math-base-special-factorial/lib/index.js:
@stdlib/random-base-hypergeometric/lib/hin.js:
@stdlib/random-base-hypergeometric/lib/hypergeometric.js:
@stdlib/random-base-hypergeometric/lib/factory.js:
@stdlib/random-base-hypergeometric/lib/main.js:
@stdlib/random-base-hypergeometric/lib/index.js:
@stdlib/random-base-poisson/lib/knuth.js:
@stdlib/math-base-assert-is-negative-integer/lib/main.js:
@stdlib/math-base-assert-is-negative-integer/lib/index.js:
@stdlib/math-base-special-cos/lib/index.js:
@stdlib/math-base-special-sinpi/lib/main.js:
@stdlib/math-base-special-sinpi/lib/index.js:
@stdlib/math-base-special-gammaln/lib/index.js:
@stdlib/math-base-special-factorialln/lib/main.js:
@stdlib/math-base-special-factorialln/lib/index.js:
@stdlib/constants-float64-ln-sqrt-two-pi/lib/index.js:
@stdlib/random-base-poisson/lib/rejection.js:
@stdlib/random-base-poisson/lib/poisson.js:
@stdlib/random-base-poisson/lib/factory.js:
@stdlib/random-base-poisson/lib/main.js:
@stdlib/random-base-poisson/lib/index.js:
@stdlib/utils-keys/lib/builtin.js:
@stdlib/utils-keys/lib/has_arguments_bug.js:
@stdlib/utils-keys/lib/has_builtin.js:
@stdlib/assert-is-arguments/lib/main.js:
@stdlib/assert-is-arguments/lib/detect.js:
@stdlib/assert-is-enumerable-property/lib/native.js:
@stdlib/assert-is-enumerable-property/lib/has_string_enumerability_bug.js:
@stdlib/assert-is-enumerable-property/lib/main.js:
@stdlib/assert-is-enumerable-property/lib/index.js:
@stdlib/assert-is-arguments/lib/polyfill.js:
@stdlib/assert-is-arguments/lib/index.js:
@stdlib/utils-keys/lib/builtin_wrapper.js:
@stdlib/utils-keys/lib/has_enumerable_prototype_bug.js:
@stdlib/utils-keys/lib/has_non_enumerable_properties_bug.js:
@stdlib/utils-index-of/lib/main.js:
@stdlib/utils-index-of/lib/index.js:
@stdlib/utils-keys/lib/is_constructor_prototype.js:
@stdlib/utils-keys/lib/window.js:
@stdlib/utils-keys/lib/has_automation_equality_bug.js:
@stdlib/utils-keys/lib/has_window.js:
@stdlib/utils-keys/lib/is_constructor_prototype_wrapper.js:
@stdlib/utils-keys/lib/polyfill.js:
@stdlib/utils-keys/lib/main.js:
@stdlib/utils-keys/lib/index.js:
@stdlib/utils-property-symbols/lib/has_builtin.js:
@stdlib/utils-property-symbols/lib/builtin.js:
@stdlib/utils-property-symbols/lib/polyfill.js:
@stdlib/utils-property-symbols/lib/index.js:
@stdlib/utils-enumerable-properties/lib/main.js:
@stdlib/utils-enumerable-properties/lib/index.js:
@stdlib/random-base-beta/lib/validate.js:
@stdlib/random-base-beta/lib/sample1.js:
@stdlib/random-base-beta/lib/sample2.js:
@stdlib/random-base-beta/lib/sample3.js:
@stdlib/random-base-beta/lib/beta.js:
@stdlib/random-base-beta/lib/factory.js:
@stdlib/random-base-beta/lib/main.js:
@stdlib/random-base-beta/lib/index.js:
@stdlib/random-base-exponential/lib/exponential.js:
@stdlib/random-base-exponential/lib/factory.js:
@stdlib/random-base-exponential/lib/main.js:
@stdlib/random-base-exponential/lib/index.js:
@stdlib/random-base-gamma/lib/validate.js:
@stdlib/random-base-gamma/lib/gamma.js:
@stdlib/random-base-gamma/lib/factory.js:
@stdlib/random-base-gamma/lib/main.js:
@stdlib/random-base-gamma/lib/index.js:
@stdlib/random-base-chisquare/lib/factory.js:
@stdlib/random-base-chisquare/lib/main.js:
@stdlib/random-base-chisquare/lib/index.js:
@stdlib/random-base-t/lib/factory.js:
@stdlib/random-base-t/lib/main.js:
@stdlib/random-base-t/lib/index.js:
@stdlib/random-base-uniform/lib/validate.js:
@stdlib/random-base-uniform/lib/uniform.js:
@stdlib/random-base-uniform/lib/factory.js:
@stdlib/random-base-uniform/lib/main.js:
@stdlib/random-base-uniform/lib/index.js:
@stdlib/random-base-discrete-uniform/lib/validate.js:
@stdlib/random-base-discrete-uniform/lib/factory.js:
@stdlib/random-base-discrete-uniform/lib/main.js:
@stdlib/random-base-discrete-uniform/lib/index.js:
@stdlib/math-base-special-erfc/lib/index.js:
@stdlib/stats-base-dists-normal-cdf/lib/main.js:
@stdlib/stats-base-dists-degenerate-cdf/lib/main.js:
@stdlib/stats-base-dists-degenerate-cdf/lib/factory.js:
@stdlib/stats-base-dists-degenerate-cdf/lib/index.js:
@stdlib/stats-base-dists-normal-cdf/lib/factory.js:
@stdlib/stats-base-dists-normal-cdf/lib/index.js:
@stdlib/constants-float64-half-ln-two/lib/index.js:
@stdlib/math-base-special-expm1/lib/index.js:
@stdlib/math-base-special-log1p/lib/index.js:
@stdlib/constants-float64-fourth-pi/lib/index.js:
@stdlib/math-base-special-asin/lib/index.js:
@stdlib/constants-float64-e/lib/index.js:
@stdlib/constants-float64-eps/lib/index.js:
@stdlib/math-base-special-beta/lib/index.js:
@stdlib/math-base-special-min/lib/main.js:
@stdlib/math-base-special-min/lib/index.js:
@stdlib/constants-float64-max/lib/index.js:
@stdlib/constants-float64-half-pi/lib/index.js:
@stdlib/math-base-special-gamma-lanczos-sum/lib/index.js:
@stdlib/constants-float64-gamma-lanczos-g/lib/index.js:
@stdlib/math-base-special-gamma-delta-ratio/lib/index.js:
@stdlib/constants-float64-max-ln/lib/index.js:
@stdlib/constants-float64-sqrt-eps/lib/index.js:
@stdlib/utils-eval/lib/index.js:
@stdlib/assert-has-generator-support/lib/main.js:
@stdlib/assert-has-generator-support/lib/index.js:
@stdlib/math-base-tools-sum-series/lib/generators.js:
@stdlib/math-base-tools-sum-series/lib/basic.js:
@stdlib/math-base-tools-sum-series/lib/index.js:
@stdlib/constants-float64-min-ln/lib/index.js:
@stdlib/math-base-tools-evalpoly/lib/main.js:
@stdlib/math-base-tools-evalpoly/lib/factory.js:
@stdlib/math-base-tools-evalpoly/lib/index.js:
@stdlib/constants-float64-two-pi/lib/index.js:
@stdlib/math-base-special-gamma-lanczos-sum-expg-scaled/lib/index.js:
@stdlib/math-base-special-powm1/lib/index.js:
@stdlib/math-base-special-gamma1pm1/lib/index.js:
@stdlib/constants-float32-smallest-normal/lib/index.js:
@stdlib/math-base-tools-continued-fraction/lib/generators.js:
@stdlib/math-base-tools-continued-fraction/lib/basic.js:
@stdlib/math-base-tools-continued-fraction/lib/index.js:
@stdlib/math-base-special-gammainc/lib/index.js:
@stdlib/math-base-special-maxabs/lib/main.js:
@stdlib/math-base-special-maxabs/lib/index.js:
@stdlib/math-base-special-minabs/lib/main.js:
@stdlib/math-base-special-minabs/lib/index.js:
@stdlib/math-base-special-gcd/lib/bitwise_binary_gcd.js:
@stdlib/math-base-special-gcd/lib/binary_gcd.js:
@stdlib/math-base-special-gcd/lib/main.js:
@stdlib/math-base-special-gcd/lib/index.js:
@stdlib/math-base-special-binomcoef/lib/main.js:
@stdlib/math-base-special-binomcoef/lib/index.js:
@stdlib/math-base-special-kernel-betainc/lib/main.js:
@stdlib/math-base-special-kernel-betainc/lib/index.js:
@stdlib/math-base-special-betainc/lib/main.js:
@stdlib/math-base-special-betainc/lib/index.js:
@stdlib/stats-base-dists-t-cdf/lib/main.js:
@stdlib/stats-base-dists-t-cdf/lib/factory.js:
@stdlib/stats-base-dists-t-cdf/lib/index.js:
@stdlib/math-base-special-betaln/lib/index.js:
@stdlib/math-base-special-binomcoefln/lib/main.js:
@stdlib/math-base-special-binomcoefln/lib/index.js:
@stdlib/stats-base-dists-binomial-pmf/lib/main.js:
@stdlib/stats-base-dists-degenerate-pmf/lib/main.js:
@stdlib/stats-base-dists-degenerate-pmf/lib/factory.js:
@stdlib/stats-base-dists-degenerate-pmf/lib/index.js:
@stdlib/stats-base-dists-binomial-pmf/lib/factory.js:
@stdlib/stats-base-dists-binomial-pmf/lib/index.js:
@stdlib/stats-base-dists-binomial-cdf/lib/main.js:
@stdlib/stats-base-dists-binomial-cdf/lib/factory.js:
@stdlib/stats-base-dists-binomial-cdf/lib/index.js:
@stdlib/stats-base-dists-hypergeometric-pmf/lib/main.js:
@stdlib/stats-base-dists-hypergeometric-pmf/lib/factory.js:
@stdlib/stats-base-dists-hypergeometric-pmf/lib/index.js:
@stdlib/stats-base-dists-hypergeometric-cdf/lib/sum.js:
@stdlib/stats-base-dists-hypergeometric-cdf/lib/main.js:
@stdlib/stats-base-dists-hypergeometric-cdf/lib/factory.js:
@stdlib/stats-base-dists-hypergeometric-cdf/lib/index.js:
@stdlib/stats-base-dists-poisson-pmf/lib/main.js:
@stdlib/stats-base-dists-poisson-pmf/lib/factory.js:
@stdlib/stats-base-dists-poisson-pmf/lib/index.js:
@stdlib/stats-base-dists-poisson-cdf/lib/main.js:
@stdlib/stats-base-dists-poisson-cdf/lib/factory.js:
@stdlib/stats-base-dists-poisson-cdf/lib/index.js:
@stdlib/stats-base-dists-normal-pdf/lib/main.js:
@stdlib/stats-base-dists-degenerate-pdf/lib/main.js:
@stdlib/stats-base-dists-degenerate-pdf/lib/factory.js:
@stdlib/stats-base-dists-degenerate-pdf/lib/index.js:
@stdlib/stats-base-dists-normal-pdf/lib/factory.js:
@stdlib/stats-base-dists-normal-pdf/lib/index.js:
@stdlib/math-base-special-erfinv/lib/index.js:
@stdlib/stats-base-dists-normal-quantile/lib/main.js:
@stdlib/stats-base-dists-degenerate-quantile/lib/main.js:
@stdlib/stats-base-dists-degenerate-quantile/lib/factory.js:
@stdlib/stats-base-dists-degenerate-quantile/lib/index.js:
@stdlib/stats-base-dists-normal-quantile/lib/factory.js:
@stdlib/stats-base-dists-normal-quantile/lib/index.js:
@stdlib/stats-base-dists-beta-pdf/lib/main.js:
@stdlib/stats-base-dists-beta-pdf/lib/factory.js:
@stdlib/stats-base-dists-beta-pdf/lib/index.js:
@stdlib/stats-base-dists-beta-cdf/lib/main.js:
@stdlib/stats-base-dists-beta-cdf/lib/factory.js:
@stdlib/stats-base-dists-beta-cdf/lib/index.js:
@stdlib/math-base-special-erfcinv/lib/index.js:
@stdlib/math-base-special-acos/lib/index.js:
@stdlib/constants-float64-sqrt-two/lib/index.js:
@stdlib/constants-float32-max/lib/index.js:
@stdlib/math-base-special-gammaincinv/lib/higher_newton.js:
@stdlib/math-base-special-gammaincinv/lib/lambdaeta.js:
@stdlib/math-base-special-gammaincinv/lib/chepolsum.js:
@stdlib/math-base-special-gammaincinv/lib/stirling.js:
@stdlib/math-base-special-gammaincinv/lib/gamstar.js:
@stdlib/math-base-special-gammaincinv/lib/eps1.js:
@stdlib/math-base-special-gammaincinv/lib/eps2.js:
@stdlib/math-base-special-gammaincinv/lib/eps3.js:
@stdlib/math-base-special-gammaincinv/lib/compute.js:
@stdlib/math-base-special-gammaincinv/lib/main.js:
@stdlib/math-base-special-gammaincinv/lib/index.js:
@stdlib/constants-float64-smallest-subnormal/lib/index.js:
@stdlib/math-base-special-kernel-betaincinv/lib/index.js:
@stdlib/math-base-special-betaincinv/lib/main.js:
@stdlib/math-base-special-betaincinv/lib/index.js:
@stdlib/stats-base-dists-beta-quantile/lib/main.js:
@stdlib/stats-base-dists-beta-quantile/lib/factory.js:
@stdlib/stats-base-dists-beta-quantile/lib/index.js:
@stdlib/stats-base-dists-exponential-pdf/lib/main.js:
@stdlib/stats-base-dists-exponential-pdf/lib/factory.js:
@stdlib/stats-base-dists-exponential-pdf/lib/index.js:
@stdlib/stats-base-dists-exponential-cdf/lib/main.js:
@stdlib/stats-base-dists-exponential-cdf/lib/factory.js:
@stdlib/stats-base-dists-exponential-cdf/lib/index.js:
@stdlib/stats-base-dists-exponential-quantile/lib/main.js:
@stdlib/stats-base-dists-exponential-quantile/lib/factory.js:
@stdlib/stats-base-dists-exponential-quantile/lib/index.js:
@stdlib/stats-base-dists-gamma-pdf/lib/main.js:
@stdlib/stats-base-dists-gamma-pdf/lib/factory.js:
@stdlib/stats-base-dists-gamma-pdf/lib/index.js:
@stdlib/stats-base-dists-gamma-cdf/lib/main.js:
@stdlib/stats-base-dists-gamma-cdf/lib/factory.js:
@stdlib/stats-base-dists-gamma-cdf/lib/index.js:
@stdlib/stats-base-dists-gamma-quantile/lib/main.js:
@stdlib/stats-base-dists-gamma-quantile/lib/factory.js:
@stdlib/stats-base-dists-gamma-quantile/lib/index.js:
@stdlib/stats-base-dists-t-pdf/lib/main.js:
@stdlib/stats-base-dists-t-pdf/lib/factory.js:
@stdlib/stats-base-dists-t-pdf/lib/index.js:
@stdlib/stats-base-dists-t-quantile/lib/main.js:
@stdlib/stats-base-dists-t-quantile/lib/factory.js:
@stdlib/stats-base-dists-t-quantile/lib/index.js:
@stdlib/stats-base-dists-uniform-pdf/lib/main.js:
@stdlib/stats-base-dists-uniform-pdf/lib/factory.js:
@stdlib/stats-base-dists-uniform-pdf/lib/index.js:
@stdlib/stats-base-dists-uniform-cdf/lib/main.js:
@stdlib/stats-base-dists-uniform-cdf/lib/factory.js:
@stdlib/stats-base-dists-uniform-cdf/lib/index.js:
@stdlib/stats-base-dists-uniform-quantile/lib/main.js:
@stdlib/stats-base-dists-uniform-quantile/lib/factory.js:
@stdlib/stats-base-dists-uniform-quantile/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/string-base-format-interpolate/lib/is_number.js:
@stdlib/string-base-format-interpolate/lib/zero_pad.js:
@stdlib/string-base-format-interpolate/lib/format_integer.js:
@stdlib/string-base-format-interpolate/lib/is_string.js:
@stdlib/string-base-format-interpolate/lib/format_double.js:
@stdlib/string-base-format-interpolate/lib/space_pad.js:
@stdlib/string-base-format-interpolate/lib/main.js:
@stdlib/string-base-format-interpolate/lib/index.js:
@stdlib/string-base-format-tokenize/lib/main.js:
@stdlib/string-base-format-tokenize/lib/index.js:
@stdlib/string-format/lib/is_string.js:
@stdlib/string-format/lib/main.js:
@stdlib/string-format/lib/index.js:
@stdlib/boolean-ctor/lib/main.js:
@stdlib/boolean-ctor/lib/index.js:
@stdlib/utils-global/lib/global_this.js:
@stdlib/utils-global/lib/browser.js:
@stdlib/object-ctor/lib/main.js:
@stdlib/object-ctor/lib/index.js:
@stdlib/array-base-assert-is-accessor-array/lib/main.js:
@stdlib/array-base-assert-is-accessor-array/lib/index.js:
@stdlib/array-base-getter/lib/main.js:
@stdlib/array-base-getter/lib/index.js:
@stdlib/array-base-setter/lib/main.js:
@stdlib/array-base-setter/lib/index.js:
@stdlib/array-base-accessor-getter/lib/main.js:
@stdlib/array-base-accessor-getter/lib/index.js:
@stdlib/array-base-accessor-setter/lib/main.js:
@stdlib/array-base-accessor-setter/lib/index.js:
@stdlib/array-base-arraylike2object/lib/main.js:
@stdlib/array-base-arraylike2object/lib/index.js:
@stdlib/blas-base-gcopy/lib/accessors.js:
@stdlib/constants-float64-high-word-sign-mask/lib/index.js:
@stdlib/constants-float64-high-word-abs-mask/lib/index.js:
@stdlib/math-base-special-exp/lib/polyval_p.js:
@stdlib/math-base-special-ln/lib/polyval_p.js:
@stdlib/math-base-special-ln/lib/polyval_q.js:
@stdlib/math-base-special-kernel-cos/lib/polyval_c13.js:
@stdlib/math-base-special-kernel-cos/lib/polyval_c46.js:
@stdlib/math-base-special-erfc/lib/polyval_pp.js:
@stdlib/math-base-special-erfc/lib/polyval_qq.js:
@stdlib/math-base-special-erfc/lib/polyval_pa.js:
@stdlib/math-base-special-erfc/lib/polyval_qa.js:
@stdlib/math-base-special-erfc/lib/polyval_ra.js:
@stdlib/math-base-special-erfc/lib/polyval_sa.js:
@stdlib/math-base-special-erfc/lib/polyval_rb.js:
@stdlib/math-base-special-erfc/lib/polyval_sb.js:
@stdlib/math-base-special-expm1/lib/polyval_q.js:
@stdlib/math-base-special-log1p/lib/polyval_lp.js:
@stdlib/math-base-special-asin/lib/rational_pq.js:
@stdlib/math-base-special-asin/lib/rational_rs.js:
@stdlib/function-ctor/lib/main.js:
@stdlib/function-ctor/lib/index.js:
@stdlib/math-base-special-gammainc/lib/polyval_c0.js:
@stdlib/math-base-special-gammainc/lib/polyval_c1.js:
@stdlib/math-base-special-gammainc/lib/polyval_c2.js:
@stdlib/math-base-special-gammainc/lib/polyval_c3.js:
@stdlib/math-base-special-gammainc/lib/polyval_c4.js:
@stdlib/math-base-special-gammainc/lib/polyval_c5.js:
@stdlib/math-base-special-gammainc/lib/polyval_c6.js:
@stdlib/math-base-special-gammainc/lib/polyval_c7.js:
@stdlib/math-base-special-gammainc/lib/polyval_c8.js:
@stdlib/math-base-special-gamma-lanczos-sum-expg-scaled/lib/rational_pq.js:
@stdlib/math-base-special-erfinv/lib/rational_p1q1.js:
@stdlib/math-base-special-erfinv/lib/rational_p2q2.js:
@stdlib/math-base-special-erfinv/lib/rational_p3q3.js:
@stdlib/math-base-special-erfinv/lib/rational_p4q4.js:
@stdlib/math-base-special-erfinv/lib/rational_p5q5.js:
@stdlib/math-base-special-erfcinv/lib/rational_p1q1.js:
@stdlib/math-base-special-erfcinv/lib/rational_p2q2.js:
@stdlib/math-base-special-erfcinv/lib/rational_p3q3.js:
@stdlib/math-base-special-erfcinv/lib/rational_p4q4.js:
@stdlib/math-base-special-erfcinv/lib/rational_p5q5.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co14.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co15.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co16.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co17.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co18.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co19.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co20.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co21.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co22.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co1.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co2.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co3.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co4.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co5.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co6.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co7.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co8.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co9.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co10.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co11.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co12.js:
@stdlib/math-base-special-kernel-betaincinv/lib/polyval_co13.js:
@stdlib/math-base-special-gammaincinv/lib/polyval_ak1.js:
@stdlib/math-base-special-gammaincinv/lib/polyval_ak2.js:
@stdlib/math-base-special-gammaincinv/lib/polyval_c.js:
@stdlib/math-base-special-gammaincinv/lib/polyval_d.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak0bk0.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak1bk1.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak2bk2.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak3bk3.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak4bk4.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak5bk5.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak6bk6.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak7bk7.js:
@stdlib/math-base-special-gammaincinv/lib/rational_ak8bk8.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2022 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/array-dtype/lib/ctor2dtype.js:
@stdlib/array-base-assert-is-complex64array/lib/main.js:
@stdlib/array-base-assert-is-complex64array/lib/index.js:
@stdlib/array-base-assert-is-complex128array/lib/main.js:
@stdlib/array-base-assert-is-complex128array/lib/index.js:
@stdlib/array-complex128/lib/main.js:
@stdlib/array-bool/lib/from_iterator.js:
@stdlib/array-bool/lib/from_iterator_map.js:
@stdlib/array-bool/lib/from_array.js:
@stdlib/array-bool/lib/main.js:
@stdlib/array-bool/lib/index.js:
@stdlib/array-dtype/lib/ctors.js:
@stdlib/array-dtype/lib/dtypes.js:
@stdlib/assert-is-booleanarray/lib/main.js:
@stdlib/assert-is-booleanarray/lib/index.js:
@stdlib/strided-base-reinterpret-boolean/lib/main.js:
@stdlib/strided-base-reinterpret-boolean/lib/index.js:
@stdlib/array-to-json/lib/ctors.js:
@stdlib/array-to-json/lib/main.js:
@stdlib/constants-float64-num-high-word-significand-bits/lib/index.js:
@stdlib/math-base-special-pow/lib/polyval_l.js:
@stdlib/math-base-special-pow/lib/polyval_w.js:
@stdlib/math-base-special-pow/lib/polyval_p.js:
@stdlib/math-base-special-gamma/lib/polyval_s.js:
@stdlib/math-base-special-gamma/lib/rational_pq.js:
@stdlib/math-base-special-gammaln/lib/polyval_a1.js:
@stdlib/math-base-special-gammaln/lib/polyval_a2.js:
@stdlib/math-base-special-gammaln/lib/polyval_r.js:
@stdlib/math-base-special-gammaln/lib/polyval_s.js:
@stdlib/math-base-special-gammaln/lib/polyval_t1.js:
@stdlib/math-base-special-gammaln/lib/polyval_t2.js:
@stdlib/math-base-special-gammaln/lib/polyval_t3.js:
@stdlib/math-base-special-gammaln/lib/polyval_u.js:
@stdlib/math-base-special-gammaln/lib/polyval_v.js:
@stdlib/math-base-special-gammaln/lib/polyval_w.js:
@stdlib/math-base-special-beta/lib/lanczos_sum_expg_scaled.js:
@stdlib/math-base-special-gamma-lanczos-sum/lib/rational_pq.js:
@stdlib/math-base-special-gamma1pm1/lib/rational_p1q1.js:
@stdlib/math-base-special-gamma1pm1/lib/rational_p2q2.js:
@stdlib/math-base-special-gamma1pm1/lib/rational_p3q3.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2024 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/assert-has-has-instance-symbol-support/lib/main.js:
@stdlib/assert-has-has-instance-symbol-support/lib/index.js:
@stdlib/symbol-has-instance/lib/main.js:
@stdlib/symbol-has-instance/lib/index.js:
@stdlib/constants-float64-max-nth-factorial/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2025 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/random-base-mt19937/lib/factory.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C code and copyright notice are from the [source implementation][mt19937]. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1997 - 2002, Makoto Matsumoto and Takuji Nishimura,
  * All rights reserved.
  *
  * Redistribution and use in source and binary forms, with or without
  * modification, are permitted provided that the following conditions
  * are met:
  *
  *   1. Redistributions of source code must retain the above copyright
  *      notice, this list of conditions and the following disclaimer.
  *
  *   2. Redistributions in binary form must reproduce the above copyright
  *      notice, this list of conditions and the following disclaimer in the
  *      documentation and/or other materials provided with the distribution.
  *
  *   3. The names of its contributors may not be used to endorse or promote
  *      products derived from this software without specific prior written
  *      permission.
  *
  * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
  * "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
  * LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
  * A PARTICULAR PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
  * CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
  * EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
  * PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
  * PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF
  * LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
  * NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
  * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
  * ```
  *
  * [mt19937]: http://www.math.sci.hiroshima-u.ac.jp/~m-mat/MT/MT2002/CODES/mt19937ar.c
  *)

@stdlib/math-base-special-exp/lib/expmulti.js:
@stdlib/math-base-special-exp/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyrights, licenses, and long comment were part of the original implementation available as part of [Go]{@link https://github.com/golang/go/blob/cb07765045aed5104a3df31507564ac99e6ddce8/src/math/exp.go}, which in turn was based on an implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_exp.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (c) 2009 The Go Authors. All rights reserved.
  *
  * Redistribution and use in source and binary forms, with or without
  * modification, are permitted provided that the following conditions are
  * met:
  *
  *    * Redistributions of source code must retain the above copyright
  * notice, this list of conditions and the following disclaimer.
  *    * Redistributions in binary form must reproduce the above
  * copyright notice, this list of conditions and the following disclaimer
  * in the documentation and/or other materials provided with the
  * distribution.
  *    * Neither the name of Google Inc. nor the names of its
  * contributors may be used to endorse or promote products derived from
  * this software without specific prior written permission.
  *
  * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
  * "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
  * LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
  * A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
  * OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
  * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
  * LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
  * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
  * THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
  * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
  * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
  * ```
  *
  * ```text
  * Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-ln/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_log.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-pow/lib/x_is_zero.js:
@stdlib/math-base-special-pow/lib/y_is_huge.js:
@stdlib/math-base-special-pow/lib/log2ax.js:
@stdlib/math-base-special-pow/lib/logx.js:
@stdlib/math-base-special-pow/lib/pow2.js:
@stdlib/math-base-special-pow/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_pow.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-kernel-cos/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/k_cos.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-kernel-sin/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/k_sin.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-rempio2/lib/kernel_rempio2.js:
@stdlib/math-base-special-rempio2/lib/rempio2_medium.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/k_rem_pio2.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-rempio2/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright and license were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/e_rem_pio2.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  *
  * Optimized by Bruce D. Evans.
  * ```
  *)

@stdlib/math-base-special-sin/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_sin.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-gamma/lib/stirling_approximation.js:
@stdlib/math-base-special-gamma/lib/small_approximation.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C code, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier
  *
  * Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
  *
  * Stephen L. Moshier
  * moshier@na-net.ornl.gov
  * ```
  *)

@stdlib/math-base-special-gamma/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C code, long comment, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier
  *
  * Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
  *
  * Stephen L. Moshier
  * moshier@na-net.ornl.gov
  * ```
  *)

@stdlib/math-base-special-cos/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_cos.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-gammaln/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/e_lgamma_r.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/object-assign/lib/has_object_assign.js:
@stdlib/object-assign/lib/builtin.js:
@stdlib/object-assign/lib/polyfill.js:
@stdlib/object-assign/lib/index.js:
@stdlib/math-base-special-log1pmx/lib/index.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2023 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)

@stdlib/random-base-discrete-uniform/lib/discrete_uniform.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{http://www.boost.org/doc/libs/1_65_1/doc/html/boost/random/uniform_int_distribution.html}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  * (C) Copyright Steven Watanabe 2011.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-erfc/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FreeBSD]{@link https://svnweb.freebsd.org/base/release/9.3.0/lib/msun/src/s_erf.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-expm1/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FDLIBM]{@link http://www.netlib.org/fdlibm/s_expm1.c} and [FreeBSD]{@link https://svnweb.freebsd.org/base/release/12.2.0/lib/msun/src/s_expm1.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-log1p/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The following copyright, license, and long comment were part of the original implementation available as part of [FDLIBM]{@link http://www.netlib.org/fdlibm/s_log1p.c}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
  *
  * Developed at SunPro, a Sun Microsystems, Inc. business.
  * Permission to use, copy, modify, and distribute this
  * software is freely granted, provided that this notice
  * is preserved.
  * ```
  *)

@stdlib/math-base-special-asin/lib/main.js:
@stdlib/math-base-special-acos/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C code, long comment, copyright, license, and constants are from [Cephes]{@link http://www.netlib.org/cephes}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * Copyright 1984, 1995, 2000 by Stephen L. Moshier
  *
  * Some software in this archive may be from the book _Methods and Programs for Mathematical Functions_ (Prentice-Hall or Simon & Schuster International, 1989) or from the Cephes Mathematical Library, a commercial product. In either event, it is copyrighted by the author. What you see here may be used freely but it comes with no support or guarantee.
  *
  * Stephen L. Moshier
  * moshier@na-net.ornl.gov
  * ```
  *)

@stdlib/math-base-special-beta/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gamma-lanczos-sum/lib/main.js:
@stdlib/math-base-special-gamma-lanczos-sum-expg-scaled/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/lanczos.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gamma-delta-ratio/lib/gamma_delta_ratio_lanczos.js:
@stdlib/math-base-special-gamma-delta-ratio/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006-7, 2013-14.
  * Copyright Paul A. Bristow 2007, 2013-14.
  * Copyright Nikhar Agrawal 2013-14.
  * Copyright Christopher Kormanyos 2013-14.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gammainc/lib/tgamma_i_large_x_series.js:
@stdlib/math-base-special-gammainc/lib/tgamma_i_large_x.js:
@stdlib/math-base-special-gammainc/lib/igamma_final.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2025 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  * (C) Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gammainc/lib/finite_gamma_q.js:
@stdlib/math-base-special-gammainc/lib/finite_half_gamma_q.js:
@stdlib/math-base-special-gammainc/lib/full_igamma_prefix.js:
@stdlib/math-base-special-gammainc/lib/igamma_temme_large.js:
@stdlib/math-base-special-gammainc/lib/lower_incomplete_gamma_series.js:
@stdlib/math-base-special-gammainc/lib/lower_gamma_series.js:
@stdlib/math-base-special-gammainc/lib/small_gamma2_series.js:
@stdlib/math-base-special-gammainc/lib/tgamma_small_upper_part.js:
@stdlib/math-base-special-gammainc/lib/upper_incomplete_gamma_fract.js:
@stdlib/math-base-special-gammainc/lib/upper_gamma_fraction.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  * (C) Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-log1pmx/lib/log1p_series.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2023 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_83_0/boost/math/special_functions/log1p.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2005-2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  *)

@stdlib/math-base-special-log1pmx/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2023 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_83_0/boost/math/special_functions/log1p.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2005-2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gammainc/lib/regularised_gamma_prefix.js:
@stdlib/math-base-special-kernel-betainc/lib/regularized_gamma_prefix.js:
@stdlib/stats-base-dists-gamma-pdf/lib/regularised_gamma_prefix.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006-7, 2013-14.
  * Copyright Paul A. Bristow 2007, 2013-14.
  * Copyright Nikhar Agrawal 2013-14.
  * Copyright Christopher Kormanyos 2013-14.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-powm1/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/powm1.hpp}. The implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gamma1pm1/lib/lgamma_small_imp.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/detail/lgamma_small.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006-7, 2013-14.
  * (C) Copyright Paul A. Bristow 2007, 2013-14.
  * (C) Copyright Nikhar Agrawal 2013-14.
  * (C) Copyright Christopher Kormanyos 2013-14.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gamma1pm1/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_85_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006-7, 2013-14.
  * (C) Copyright Paul A. Bristow 2007, 2013-14.
  * (C) Copyright Nikhar Agrawal 2013-14.
  * (C) Copyright Christopher Kormanyos 2013-14.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-gammainc/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link https://www.boost.org/doc/libs/1_88_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006-7, 2013-14.
  * (C) Copyright Paul A. Bristow 2007, 2013-14.
  * (C) Copyright Nikhar Agrawal 2013-14.
  * (C) Christopher Kormanyos 2013-14.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betainc/lib/full_igamma_prefix.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_37_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  * (C) Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betainc/lib/beta_small_b_large_a_series.js:
@stdlib/math-base-special-kernel-betainc/lib/ibeta_fraction2.js:
@stdlib/math-base-special-kernel-betainc/lib/binomial_ccdf.js:
@stdlib/math-base-special-kernel-betainc/lib/ibeta_a_step.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betainc/lib/rising_factorial_ratio.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_37_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betainc/lib/ibeta_power_terms.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betainc/lib/ibeta_series.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betainc/lib/assign.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/beta.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  * (C) Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-betaln/lib/dceval.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The code is adapted from the Fortran routine from the FNLIB library of the [SLATEC Common Mathematical Library]{@link https://netlib.org/slatec/fnlib/dcsevl.f}.
  *
  * The original code was developed by W. Fullerton of Los Alamos Scientific Laboratory, a governmental institution, and is therefore public domain.
  *)

@stdlib/math-base-special-betaln/lib/gamma_correction.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The code is adapted from the Fortran routine from the FNLIB library of the [SLATEC Common Mathematical Library]{@link https://netlib.org/fn/d9lgmc.f}.
  *
  * The original code was developed by W. Fullerton of Los Alamos Scientific Laboratory, a governmental institution, and is therefore public domain.
  *)

@stdlib/math-base-special-betaln/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The code is adapted from the Fortran routine from the FNLIB library of the [SLATEC Common Mathematical Library]{@link https://www.netlib.org/slatec/fnlib/albeta.f}.
  *
  * The original code was developed by W. Fullerton of Los Alamos Scientific Laboratory, a governmental institution, and is therefore public domain.
  *)

@stdlib/math-base-special-erfinv/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_48_0/boost/math/special_functions/detail/erf_inv.hpp}. This implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-erfcinv/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_81_0/boost/math/special_functions/detail/erf_inv.hpp}. This implementation follows the original, but has been modified for JavaScript.
  *
  * ```text
  * (C) Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betaincinv/lib/inverse_students_t_body_series.js:
@stdlib/math-base-special-kernel-betaincinv/lib/inverse_students_t.js:
@stdlib/math-base-special-kernel-betaincinv/lib/find_ibeta_inv_from_t_dist.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006.
  * Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betaincinv/lib/inverse_students_t_tail_series.js:
@stdlib/math-base-special-kernel-betaincinv/lib/inverse_students_t_hill.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_61_0/boost/math/special_functions/detail/t_distribution_inv.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006.
  * Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betaincinv/lib/temme1.js:
@stdlib/math-base-special-kernel-betaincinv/lib/temme2.js:
@stdlib/math-base-special-kernel-betaincinv/lib/temme3.js:
@stdlib/math-base-special-kernel-betaincinv/lib/ibeta_roots.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_64_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006.
  * Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betaincinv/lib/root_finder.js:
@stdlib/math-base-special-kernel-betaincinv/lib/main.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/special_functions/detail/ibeta_inverse.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006.
  * Copyright Paul A. Bristow 2007.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/math-base-special-kernel-betaincinv/lib/newton_raphson.js:
@stdlib/math-base-special-kernel-betaincinv/lib/halley_iterate.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_62_0/boost/math/tools/roots.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)

@stdlib/stats-base-dists-gamma-pdf/lib/gamma_p_derivative.js:
  (**
  * @license Apache-2.0
  *
  * Copyright (c) 2018 The Stdlib Authors.
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *    http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *
  *
  * ## Notice
  *
  * The original C++ code and copyright notice are from the [Boost library]{@link http://www.boost.org/doc/libs/1_58_0/boost/math/special_functions/gamma.hpp}. The implementation has been modified for JavaScript.
  *
  * ```text
  * Copyright John Maddock 2006-7, 2013-14.
  * Copyright Paul A. Bristow 2007, 2013-14.
  * Copyright Nikhar Agrawal 2013-14.
  * Copyright Christopher Kormanyos 2013-14.
  *
  * Use, modification and distribution are subject to the
  * Boost Software License, Version 1.0. (See accompanying file
  * LICENSE_1_0.txt or copy at http://www.boost.org/LICENSE_1_0.txt)
  * ```
  *)
*/
