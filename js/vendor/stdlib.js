var yS=Object.create;var h0=Object.defineProperty;var qS=Object.getOwnPropertyDescriptor;var wS=Object.getOwnPropertyNames;var bS=Object.getPrototypeOf,dS=Object.prototype.hasOwnProperty;var u=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ES=(r,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of wS(e))!dS.call(r,n)&&n!==t&&h0(r,n,{get:()=>e[n],enumerable:!(i=qS(e,n))||i.enumerable});return r};var Tr=(r,e,t)=>(t=r!=null?yS(bS(r)):{},ES(e||!r||!r.__esModule?h0(t,"default",{value:r,enumerable:!0}):t,r));var q0=u((Fur,y0)=>{"use strict";var _S=typeof Object.defineProperty=="function"?Object.defineProperty:null;y0.exports=_S});var b0=u((Rur,w0)=>{"use strict";var AS=q0();function TS(){try{return AS({},"x",{}),!0}catch{return!1}}w0.exports=TS});var E0=u((Mur,d0)=>{"use strict";var NS=Object.defineProperty;d0.exports=NS});var Ta=u((Vur,_0)=>{"use strict";function OS(r){return typeof r=="number"}_0.exports=OS});var Na=u((Cur,T0)=>{"use strict";function SS(r){return r[0]==="-"}function A0(r){var e="",t;for(t=0;t<r;t++)e+="0";return e}function IS(r,e,t){var i=!1,n=e-r.length;return n<0||(SS(r)&&(i=!0,r=r.substr(1)),r=t?r+A0(n):A0(n)+r,i&&(r="-"+r)),r}T0.exports=IS});var I0=u((Gur,S0)=>{"use strict";var LS=Ta(),N0=Na(),PS=String.prototype.toLowerCase,O0=String.prototype.toUpperCase;function FS(r){var e,t,i;switch(r.specifier){case"b":e=2;break;case"o":e=8;break;case"x":case"X":e=16;break;default:e=10;break}if(t=r.arg,i=parseInt(t,10),!isFinite(i)){if(!LS(t))throw new Error("invalid integer. Value: "+t);i=0}return i<0&&(r.specifier==="u"||e!==10)&&(i=4294967295+i+1),i<0?(t=(-i).toString(e),r.precision&&(t=N0(t,r.precision,r.padRight)),t="-"+t):(t=i.toString(e),!i&&!r.precision?t="":r.precision&&(t=N0(t,r.precision,r.padRight)),r.sign&&(t=r.sign+t)),e===16&&(r.alternate&&(t="0x"+t),t=r.specifier===O0.call(r.specifier)?O0.call(t):PS.call(t)),e===8&&r.alternate&&t.charAt(0)!=="0"&&(t="0"+t),t}S0.exports=FS});var P0=u((Bur,L0)=>{"use strict";function RS(r){return typeof r=="string"}L0.exports=RS});var M0=u((jur,R0)=>{"use strict";var MS=Math.abs,VS=String.prototype.toLowerCase,F0=String.prototype.toUpperCase,Ue=String.prototype.replace,CS=/e\+(\d)$/,GS=/e-(\d)$/,BS=/^(\d+)$/,jS=/^(\d+)e/,HS=/\.0$/,US=/\.0*e/,xS=/(\..*[^0])0*e/;function WS(r,e){var t,i;switch(e.specifier){case"e":case"E":i=r.toExponential(e.precision);break;case"f":case"F":i=r.toFixed(e.precision);break;case"g":case"G":MS(r)<1e-4?(t=e.precision,t>0&&(t-=1),i=r.toExponential(t)):i=r.toPrecision(e.precision),e.alternate||(i=Ue.call(i,xS,"$1e"),i=Ue.call(i,US,"e"),i=Ue.call(i,HS,""));break;default:throw new Error("invalid double notation. Value: "+e.specifier)}return i=Ue.call(i,CS,"e+0$1"),i=Ue.call(i,GS,"e-0$1"),e.alternate&&(i=Ue.call(i,BS,"$1."),i=Ue.call(i,jS,"$1.e")),r>=0&&e.sign&&(i=e.sign+i),i=e.specifier===F0.call(e.specifier)?F0.call(i):VS.call(i),i}R0.exports=WS});var G0=u((Hur,C0)=>{"use strict";function V0(r){var e="",t;for(t=0;t<r;t++)e+=" ";return e}function kS(r,e,t){var i=e-r.length;return i<0||(r=t?r+V0(i):V0(i)+r),r}C0.exports=kS});var j0=u((Uur,B0)=>{"use strict";var XS=I0(),DS=P0(),YS=Ta(),JS=M0(),QS=G0(),ZS=Na(),KS=String.fromCharCode,$S=Array.isArray;function Oi(r){return r!==r}function zS(r){var e={};return e.specifier=r.specifier,e.precision=r.precision===void 0?1:r.precision,e.width=r.width,e.flags=r.flags||"",e.mapping=r.mapping,e}function rI(r){var e,t,i,n,a,s,o,f,l,v;if(!$S(r))throw new TypeError("invalid argument. First argument must be an array. Value: `"+r+"`.");for(s="",o=1,l=0;l<r.length;l++)if(i=r[l],DS(i))s+=i;else{if(e=i.precision!==void 0,i=zS(i),!i.specifier)throw new TypeError("invalid argument. Token is missing `specifier` property. Index: `"+l+"`. Value: `"+i+"`.");for(i.mapping&&(o=i.mapping),t=i.flags,v=0;v<t.length;v++)switch(n=t.charAt(v),n){case" ":i.sign=" ";break;case"+":i.sign="+";break;case"-":i.padRight=!0,i.padZeros=!1;break;case"0":i.padZeros=t.indexOf("-")<0;break;case"#":i.alternate=!0;break;default:throw new Error("invalid flag: "+n)}if(i.width==="*"){if(i.width=parseInt(arguments[o],10),o+=1,Oi(i.width))throw new TypeError("the argument for * width at position "+o+" is not a number. Value: `"+i.width+"`.");i.width<0&&(i.padRight=!0,i.width=-i.width)}if(e&&i.precision==="*"){if(i.precision=parseInt(arguments[o],10),o+=1,Oi(i.precision))throw new TypeError("the argument for * precision at position "+o+" is not a number. Value: `"+i.precision+"`.");i.precision<0&&(i.precision=1,e=!1)}switch(i.arg=arguments[o],i.specifier){case"b":case"o":case"x":case"X":case"d":case"i":case"u":e&&(i.padZeros=!1),i.arg=XS(i);break;case"s":i.maxWidth=e?i.precision:-1,i.arg=String(i.arg);break;case"c":if(!Oi(i.arg)){if(a=parseInt(i.arg,10),a<0||a>127)throw new Error("invalid character code. Value: "+i.arg);i.arg=Oi(a)?String(i.arg):KS(a)}break;case"e":case"E":case"f":case"F":case"g":case"G":if(e||(i.precision=6),f=parseFloat(i.arg),!isFinite(f)){if(!YS(i.arg))throw new Error("invalid floating-point number. Value: "+s);f=i.arg,i.padZeros=!1}i.arg=JS(f,i);break;default:throw new Error("invalid specifier: "+i.specifier)}i.maxWidth>=0&&i.arg.length>i.maxWidth&&(i.arg=i.arg.substring(0,i.maxWidth)),i.padZeros?i.arg=ZS(i.arg,i.width||i.precision,i.padRight):i.width&&(i.arg=QS(i.arg,i.width,i.padRight)),s+=i.arg||"",o+=1}return s}B0.exports=rI});var U0=u((xur,H0)=>{"use strict";var eI=j0();H0.exports=eI});var W0=u((Wur,x0)=>{"use strict";var Si=/%(?:([1-9]\d*)\$)?([0 +\-#]*)(\*|\d+)?(?:(\.)(\*|\d+)?)?[hlL]?([%A-Za-z])/g;function tI(r){var e={mapping:r[1]?parseInt(r[1],10):void 0,flags:r[2],width:r[3],precision:r[5],specifier:r[6]};return r[4]==="."&&r[5]===void 0&&(e.precision="1"),e}function iI(r){var e,t,i,n;for(t=[],n=0,i=Si.exec(r);i;)e=r.slice(n,Si.lastIndex-i[0].length),e.length&&t.push(e),i[6]==="%"?t.push("%"):t.push(tI(i)),n=Si.lastIndex,i=Si.exec(r);return e=r.slice(n),e.length&&t.push(e),t}x0.exports=iI});var X0=u((kur,k0)=>{"use strict";var nI=W0();k0.exports=nI});var Y0=u((Xur,D0)=>{"use strict";function aI(r){return typeof r=="string"}D0.exports=aI});var Z0=u((Dur,Q0)=>{"use strict";var uI=U0(),sI=X0(),oI=Y0();function J0(r){var e,t;if(!oI(r))throw new TypeError(J0("invalid argument. First argument must be a string. Value: `%s`.",r));for(e=[sI(r)],t=1;t<arguments.length;t++)e.push(arguments[t]);return uI.apply(null,e)}Q0.exports=J0});var R=u((Yur,K0)=>{"use strict";var fI=Z0();K0.exports=fI});var nf=u((Jur,tf)=>{"use strict";var $0=R(),tt=Object.prototype,z0=tt.toString,rf=tt.__defineGetter__,ef=tt.__defineSetter__,vI=tt.__lookupGetter__,lI=tt.__lookupSetter__;function cI(r,e,t){var i,n,a,s;if(typeof r!="object"||r===null||z0.call(r)==="[object Array]")throw new TypeError($0("invalid argument. First argument must be an object. Value: `%s`.",r));if(typeof t!="object"||t===null||z0.call(t)==="[object Array]")throw new TypeError($0("invalid argument. Property descriptor must be an object. Value: `%s`.",t));if(n="value"in t,n&&(vI.call(r,e)||lI.call(r,e)?(i=r.__proto__,r.__proto__=tt,delete r[e],r[e]=t.value,r.__proto__=i):r[e]=t.value),a="get"in t,s="set"in t,n&&(a||s))throw new Error("invalid argument. Cannot specify one or more accessors and a value or writable attribute in the property descriptor.");return a&&rf&&rf.call(r,e,t.get),s&&ef&&ef.call(r,e,t.set),r}tf.exports=cI});var Rt=u((Qur,af)=>{"use strict";var pI=b0(),mI=E0(),gI=nf(),Oa;pI()?Oa=mI:Oa=gI;af.exports=Oa});var sf=u((Zur,uf)=>{"use strict";var hI=Rt();function yI(r,e,t){hI(r,e,{configurable:!1,enumerable:!1,writable:!1,value:t})}uf.exports=yI});var A=u((Kur,of)=>{"use strict";var qI=sf();of.exports=qI});var vf=u(($ur,ff)=>{"use strict";var wI=Rt();function bI(r,e,t){wI(r,e,{configurable:!1,enumerable:!1,get:t})}ff.exports=bI});var nr=u((zur,lf)=>{"use strict";var dI=vf();lf.exports=dI});var pf=u((rsr,cf)=>{"use strict";var EI=Rt();function _I(r,e,t,i){EI(r,e,{configurable:!1,enumerable:!1,get:t,set:i})}cf.exports=_I});var fr=u((esr,mf)=>{"use strict";var AI=pf();mf.exports=AI});var hf=u((tsr,gf)=>{"use strict";function TI(){return typeof Symbol=="function"&&typeof Symbol("foo")=="symbol"}gf.exports=TI});var qf=u((isr,yf)=>{"use strict";var NI=hf();yf.exports=NI});var bf=u((nsr,wf)=>{"use strict";var OI=qf(),SI=OI();function II(){return SI&&typeof Symbol.toStringTag=="symbol"}wf.exports=II});var Mt=u((asr,df)=>{"use strict";var LI=bf();df.exports=LI});var Sa=u((usr,Ef)=>{"use strict";var PI=Object.prototype.toString;Ef.exports=PI});var Af=u((ssr,_f)=>{"use strict";var FI=Sa();function RI(r){return FI.call(r)}_f.exports=RI});var Nf=u((osr,Tf)=>{"use strict";var MI=Object.prototype.hasOwnProperty;function VI(r,e){return r==null?!1:MI.call(r,e)}Tf.exports=VI});var X=u((fsr,Of)=>{"use strict";var CI=Nf();Of.exports=CI});var If=u((vsr,Sf)=>{"use strict";var GI=typeof Symbol=="function"?Symbol:void 0;Sf.exports=GI});var Ii=u((lsr,Lf)=>{"use strict";var BI=If();Lf.exports=BI});var Rf=u((csr,Ff)=>{"use strict";var Pf=Ii(),jI=typeof Pf=="function"?Pf.toStringTag:"";Ff.exports=jI});var Vf=u((psr,Mf)=>{"use strict";var HI=X(),Vt=Rf(),Ia=Sa();function UI(r){var e,t,i;if(r==null)return Ia.call(r);t=r[Vt],e=HI(r,Vt);try{r[Vt]=void 0}catch{return Ia.call(r)}return i=Ia.call(r),e?r[Vt]=t:delete r[Vt],i}Mf.exports=UI});var er=u((msr,Cf)=>{"use strict";var xI=Mt(),WI=Af(),kI=Vf(),La;xI()?La=kI:La=WI;Cf.exports=La});var Bf=u((gsr,Gf)=>{"use strict";var XI=er(),Pa;function DI(r){return XI(r)==="[object Array]"}Array.isArray?Pa=Array.isArray:Pa=DI;Gf.exports=Pa});var xe=u((hsr,jf)=>{"use strict";var YI=Bf();jf.exports=YI});var Uf=u((ysr,Hf)=>{"use strict";var JI=xe();function QI(r){return typeof r=="object"&&r!==null&&!JI(r)}Hf.exports=QI});var Ct=u((qsr,xf)=>{"use strict";var ZI=Uf();xf.exports=ZI});var kf=u((wsr,Wf)=>{"use strict";var KI=/./;Wf.exports=KI});var Fa=u((bsr,Xf)=>{"use strict";function $I(r){return typeof r=="boolean"}Xf.exports=$I});var Yf=u((dsr,Df)=>{"use strict";var zI=Boolean;Df.exports=zI});var it=u((Esr,Jf)=>{"use strict";var rL=Yf();Jf.exports=rL});var Zf=u((_sr,Qf)=>{"use strict";var eL=Boolean.prototype.toString;Qf.exports=eL});var $f=u((Asr,Kf)=>{"use strict";var tL=Zf();function iL(r){try{return tL.call(r),!0}catch{return!1}}Kf.exports=iL});var Ra=u((Tsr,zf)=>{"use strict";var nL=Mt(),aL=er(),uL=it(),sL=$f(),oL=nL();function fL(r){return typeof r=="object"?r instanceof uL?!0:oL?sL(r):aL(r)==="[object Boolean]":!1}zf.exports=fL});var ev=u((Nsr,rv)=>{"use strict";var vL=Fa(),lL=Ra();function cL(r){return vL(r)||lL(r)}rv.exports=cL});var he=u((Osr,iv)=>{"use strict";var tv=A(),Ma=ev(),pL=Fa(),mL=Ra();tv(Ma,"isPrimitive",pL);tv(Ma,"isObject",mL);iv.exports=Ma});var av=u((Ssr,nv)=>{"use strict";function gL(){return new Function("return this;")()}nv.exports=gL});var sv=u((Isr,uv)=>{"use strict";var hL=typeof self=="object"?self:null;uv.exports=hL});var fv=u((Lsr,ov)=>{"use strict";var yL=typeof window=="object"?window:null;ov.exports=yL});var lv=u((Psr,vv)=>{"use strict";var qL=typeof globalThis=="object"?globalThis:null;vv.exports=qL});var hv=u((Fsr,gv)=>{"use strict";var wL=he().isPrimitive,bL=R(),dL=av(),cv=sv(),pv=fv(),mv=lv();function EL(r){if(arguments.length){if(!wL(r))throw new TypeError(bL("invalid argument. Must provide a boolean. Value: `%s`.",r));if(r)return dL()}if(mv)return mv;if(cv)return cv;if(pv)return pv;throw new Error("unexpected error. Unable to resolve global object.")}gv.exports=EL});var wv=u((Rsr,qv)=>{"use strict";var _L=hv(),yv=_L(),AL=yv.document&&yv.document.childNodes;qv.exports=AL});var dv=u((Msr,bv)=>{"use strict";var TL=Int8Array;bv.exports=TL});var _v=u((Vsr,Ev)=>{"use strict";var NL=kf(),OL=wv(),SL=dv();function IL(){return typeof NL=="function"||typeof SL=="object"||typeof OL=="function"}Ev.exports=IL});var Va=u((Csr,Av)=>{"use strict";function LL(){return/^\s*function\s*([^(]*)/i}Av.exports=LL});var Nv=u((Gsr,Tv)=>{"use strict";var PL=Va(),FL=PL();Tv.exports=FL});var Ca=u((Bsr,Sv)=>{"use strict";var RL=A(),Ov=Va(),ML=Nv();RL(Ov,"REGEXP",ML);Sv.exports=Ov});var Lv=u((jsr,Iv)=>{"use strict";var VL=xe(),CL=R();function GL(r){if(typeof r!="function")throw new TypeError(CL("invalid argument. Must provide a function. Value: `%s`.",r));return e;function e(t){var i,n;if(!VL(t)||(i=t.length,i===0))return!1;for(n=0;n<i;n++)if(r(t[n])===!1)return!1;return!0}}Iv.exports=GL});var Ga=u((Hsr,Pv)=>{"use strict";var BL=Lv();Pv.exports=BL});var Rv=u((Usr,Fv)=>{"use strict";function jL(r){return r!==null&&typeof r=="object"}Fv.exports=jL});var ja=u((xsr,Mv)=>{"use strict";var HL=A(),UL=Ga(),Ba=Rv(),xL=UL(Ba);HL(Ba,"isObjectLikeArray",xL);Mv.exports=Ba});var Cv=u((Wsr,Vv)=>{"use strict";var WL=ja();function kL(r){return WL(r)&&(r._isBuffer||r.constructor&&typeof r.constructor.isBuffer=="function"&&r.constructor.isBuffer(r))}Vv.exports=kL});var Ha=u((ksr,Gv)=>{"use strict";var XL=Cv();Gv.exports=XL});var jv=u((Xsr,Bv)=>{"use strict";var DL=er(),YL=Ca().REGEXP,JL=Ha();function QL(r){var e,t,i;if(t=DL(r).slice(8,-1),(t==="Object"||t==="Error")&&r.constructor){if(i=r.constructor,typeof i.name=="string")return i.name;if(e=YL.exec(i.toString()),e)return e[1]}return JL(r)?"Buffer":t}Bv.exports=QL});var ye=u((Dsr,Hv)=>{"use strict";var ZL=jv();Hv.exports=ZL});var xv=u((Ysr,Uv)=>{"use strict";var KL=ye();function $L(r){var e;return r===null?"null":(e=typeof r,e==="object"?KL(r).toLowerCase():e)}Uv.exports=$L});var kv=u((Jsr,Wv)=>{"use strict";var zL=ye();function rP(r){return zL(r).toLowerCase()}Wv.exports=rP});var Ua=u((Qsr,Xv)=>{"use strict";var eP=_v(),tP=xv(),iP=kv(),nP=eP()?iP:tP;Xv.exports=nP});var Yv=u((Zsr,Dv)=>{"use strict";var aP=Ua();function uP(r){return aP(r)==="function"}Dv.exports=uP});var Z=u((Ksr,Jv)=>{"use strict";var sP=Yv();Jv.exports=sP});var Zv=u(($sr,Qv)=>{"use strict";var oP=Object;Qv.exports=oP});var Gt=u((zsr,Kv)=>{"use strict";var fP=Zv();Kv.exports=fP});var zv=u((ror,$v)=>{"use strict";var vP=Object.getPrototypeOf;$v.exports=vP});var el=u((eor,rl)=>{"use strict";function lP(r){return r.__proto__}rl.exports=lP});var nl=u((tor,il)=>{"use strict";var cP=er(),tl=Gt(),pP=el();function mP(r){var e=pP(r);return e||e===null?e:cP(r.constructor)==="[object Function]"?r.constructor.prototype:r instanceof tl?tl.prototype:null}il.exports=mP});var ul=u((ior,al)=>{"use strict";var gP=Z(),hP=zv(),yP=nl(),xa;gP(Object.getPrototypeOf)?xa=hP:xa=yP;al.exports=xa});var ol=u((nor,sl)=>{"use strict";var qP=Gt(),wP=ul();function bP(r){return r==null?null:(r=qP(r),wP(r))}sl.exports=bP});var Bt=u((aor,fl)=>{"use strict";var dP=ol();fl.exports=dP});var cl=u((uor,ll)=>{"use strict";var EP=Ct(),vl=Z(),_P=Bt(),Li=X(),AP=er(),TP=Object.prototype;function NP(r){var e;for(e in r)if(!Li(r,e))return!1;return!0}function OP(r){var e;return EP(r)?(e=_P(r),e?!Li(r,"constructor")&&Li(e,"constructor")&&vl(e.constructor)&&AP(e.constructor)==="[object Function]"&&Li(e,"isPrototypeOf")&&vl(e.isPrototypeOf)&&(e===TP||NP(r)):!0):!1}ll.exports=OP});var vr=u((sor,pl)=>{"use strict";var SP=cl();pl.exports=SP});var gl=u((oor,ml)=>{"use strict";function IP(r){return e;function e(){return r}}ml.exports=IP});var ur=u((vor,hl)=>{"use strict";var LP=gl();hl.exports=LP});var ql=u((lor,yl)=>{"use strict";function PP(){}yl.exports=PP});var lr=u((cor,wl)=>{"use strict";var FP=ql();wl.exports=FP});var dl=u((por,bl)=>{"use strict";var RP=er(),MP=typeof Uint32Array=="function";function VP(r){return MP&&r instanceof Uint32Array||RP(r)==="[object Uint32Array]"}bl.exports=VP});var We=u((mor,El)=>{"use strict";var CP=dl();El.exports=CP});var Al=u((gor,_l)=>{"use strict";var GP=Math.floor;_l.exports=GP});var D=u((hor,Tl)=>{"use strict";var BP=Al();Tl.exports=BP});var Ol=u((yor,Nl)=>{"use strict";var jP=D();function HP(r){return jP(r)===r}Nl.exports=HP});var cr=u((qor,Sl)=>{"use strict";var UP=Ol();Sl.exports=UP});var Ll=u((wor,Il)=>{"use strict";var xP=9007199254740991;Il.exports=xP});var Fl=u((bor,Pl)=>{"use strict";var WP=cr(),kP=Ll();function XP(r){return typeof r=="object"&&r!==null&&typeof r.length=="number"&&WP(r.length)&&r.length>=0&&r.length<=kP}Pl.exports=XP});var nt=u((dor,Rl)=>{"use strict";var DP=Fl();Rl.exports=DP});var Wa=u((Eor,Ml)=>{"use strict";function YP(r){return typeof r=="number"}Ml.exports=YP});var Cl=u((_or,Vl)=>{"use strict";Vl.exports=Number});var Pi=u((Aor,Gl)=>{"use strict";var JP=Cl();Gl.exports=JP});var jl=u((Tor,Bl)=>{"use strict";var QP=Pi(),ZP=QP.prototype.toString;Bl.exports=ZP});var Ul=u((Nor,Hl)=>{"use strict";var KP=jl();function $P(r){try{return KP.call(r),!0}catch{return!1}}Hl.exports=$P});var ka=u((Oor,xl)=>{"use strict";var zP=Mt(),rF=er(),eF=Pi(),tF=Ul(),iF=zP();function nF(r){return typeof r=="object"?r instanceof eF?!0:iF?tF(r):rF(r)==="[object Number]":!1}xl.exports=nF});var kl=u((Sor,Wl)=>{"use strict";var aF=Wa(),uF=ka();function sF(r){return aF(r)||uF(r)}Wl.exports=sF});var br=u((Ior,Dl)=>{"use strict";var Xl=A(),Xa=kl(),oF=Wa(),fF=ka();Xl(Xa,"isPrimitive",oF);Xl(Xa,"isObject",fF);Dl.exports=Xa});var Y=u((Lor,Yl)=>{"use strict";var vF=Number.POSITIVE_INFINITY;Yl.exports=vF});var or=u((Por,Jl)=>{"use strict";var lF=Pi(),cF=lF.NEGATIVE_INFINITY;Jl.exports=cF});var Da=u((For,Ql)=>{"use strict";var pF=Y(),mF=or(),gF=cr();function hF(r){return r<pF&&r>mF&&gF(r)}Ql.exports=hF});var Ya=u((Ror,Zl)=>{"use strict";var yF=br().isPrimitive,qF=Da();function wF(r){return yF(r)&&qF(r)}Zl.exports=wF});var Ja=u((Mor,Kl)=>{"use strict";var bF=br().isObject,dF=Da();function EF(r){return bF(r)&&dF(r.valueOf())}Kl.exports=EF});var zl=u((Vor,$l)=>{"use strict";var _F=Ya(),AF=Ja();function TF(r){return _F(r)||AF(r)}$l.exports=TF});var Kr=u((Cor,e1)=>{"use strict";var r1=A(),Qa=zl(),NF=Ya(),OF=Ja();r1(Qa,"isPrimitive",NF);r1(Qa,"isObject",OF);e1.exports=Qa});var Za=u((Gor,t1)=>{"use strict";var SF=Kr().isPrimitive;function IF(r){return SF(r)&&r>0}t1.exports=IF});var Ka=u((Bor,i1)=>{"use strict";var LF=Kr().isObject;function PF(r){return LF(r)&&r.valueOf()>0}i1.exports=PF});var a1=u((jor,n1)=>{"use strict";var FF=Za(),RF=Ka();function MF(r){return FF(r)||RF(r)}n1.exports=MF});var za=u((Hor,s1)=>{"use strict";var u1=A(),$a=a1(),VF=Za(),CF=Ka();u1($a,"isPrimitive",VF);u1($a,"isObject",CF);s1.exports=$a});var Fi=u((Uor,o1)=>{"use strict";var GF=9007199254740991;o1.exports=GF});var at=u((xor,f1)=>{"use strict";var BF=4294967295;f1.exports=BF});var l1=u((Wor,v1)=>{"use strict";var jF=typeof Uint32Array=="function"?Uint32Array:null;v1.exports=jF});var m1=u((kor,p1)=>{"use strict";var HF=We(),ru=at(),c1=l1();function UF(){var r,e;if(typeof c1!="function")return!1;try{e=[1,3.14,-3.14,ru+1,ru+2],e=new c1(e),r=HF(e)&&e[0]===1&&e[1]===3&&e[2]===ru-2&&e[3]===0&&e[4]===1}catch{r=!1}return r}p1.exports=UF});var h1=u((Xor,g1)=>{"use strict";var xF=m1();g1.exports=xF});var q1=u((Dor,y1)=>{"use strict";var WF=typeof Uint32Array=="function"?Uint32Array:void 0;y1.exports=WF});var b1=u((Yor,w1)=>{"use strict";function kF(){throw new Error("not implemented")}w1.exports=kF});var pr=u((Jor,d1)=>{"use strict";var XF=h1(),DF=q1(),YF=b1(),eu;XF()?eu=DF:eu=YF;d1.exports=eu});var _1=u((Qor,E1)=>{"use strict";var JF=Y();function QF(r){return r===0&&1/r===JF}E1.exports=QF});var T1=u((Zor,A1)=>{"use strict";var ZF=_1();A1.exports=ZF});var O1=u((Kor,N1)=>{"use strict";function KF(r){return r!==r}N1.exports=KF});var F=u(($or,S1)=>{"use strict";var $F=O1();S1.exports=$F});var P1=u((zor,L1)=>{"use strict";var zF=T1(),I1=F(),tu=Y();function rR(r,e){return I1(r)||I1(e)?NaN:r===tu||e===tu?tu:r===e&&r===0?zF(r)?r:e:r>e?r:e}L1.exports=rR});var ut=u((r0r,F1)=>{"use strict";var eR=P1();F1.exports=eR});var V1=u((e0r,M1)=>{"use strict";var R1=65535;function tR(r,e){var t,i,n,a,s,o;return r>>>=0,e>>>=0,n=r>>>16>>>0,a=e>>>16>>>0,s=(r&R1)>>>0,o=(e&R1)>>>0,t=s*o>>>0,i=n*o+s*a<<16>>>0,t+i>>>0}M1.exports=tR});var G1=u((t0r,C1)=>{"use strict";var iR=V1();C1.exports=iR});var H1=u((i0r,j1)=>{"use strict";var B1="function";function nR(r){return typeof r.get===B1&&typeof r.set===B1}j1.exports=nR});var x1=u((n0r,U1)=>{"use strict";var aR=H1();U1.exports=aR});var X1=u((a0r,k1)=>{"use strict";var W1={float64:uR,float32:sR,int32:oR,int16:fR,int8:vR,uint32:lR,uint16:cR,uint8:pR,uint8c:mR,generic:gR,default:hR};function uR(r,e){return r[e]}function sR(r,e){return r[e]}function oR(r,e){return r[e]}function fR(r,e){return r[e]}function vR(r,e){return r[e]}function lR(r,e){return r[e]}function cR(r,e){return r[e]}function pR(r,e){return r[e]}function mR(r,e){return r[e]}function gR(r,e){return r[e]}function hR(r,e){return r[e]}function yR(r){var e=W1[r];return typeof e=="function"?e:W1.default}k1.exports=yR});var jt=u((u0r,D1)=>{"use strict";var qR=X1();D1.exports=qR});var Q1=u((s0r,J1)=>{"use strict";var Y1={float64:wR,float32:bR,int32:dR,int16:ER,int8:_R,uint32:AR,uint16:TR,uint8:NR,uint8c:OR,generic:SR,default:IR};function wR(r,e,t){r[e]=t}function bR(r,e,t){r[e]=t}function dR(r,e,t){r[e]=t}function ER(r,e,t){r[e]=t}function _R(r,e,t){r[e]=t}function AR(r,e,t){r[e]=t}function TR(r,e,t){r[e]=t}function NR(r,e,t){r[e]=t}function OR(r,e,t){r[e]=t}function SR(r,e,t){r[e]=t}function IR(r,e,t){r[e]=t}function LR(r){var e=Y1[r];return typeof e=="function"?e:Y1.default}J1.exports=LR});var K1=u((o0r,Z1)=>{"use strict";var PR=Q1();Z1.exports=PR});var rc=u((f0r,z1)=>{"use strict";var $1={complex128:FR,complex64:RR,default:MR};function FR(r,e){return r.get(e)}function RR(r,e){return r.get(e)}function MR(r,e){return r.get(e)}function VR(r){var e=$1[r];return typeof e=="function"?e:$1.default}z1.exports=VR});var Ht=u((v0r,ec)=>{"use strict";var CR=rc();ec.exports=CR});var nc=u((l0r,ic)=>{"use strict";var tc={complex128:GR,complex64:BR,default:jR};function GR(r,e,t){r.set(t,e)}function BR(r,e,t){r.set(t,e)}function jR(r,e,t){r.set(t,e)}function HR(r){var e=tc[r];return typeof e=="function"?e:tc.default}ic.exports=HR});var uc=u((c0r,ac)=>{"use strict";var UR=nc();ac.exports=UR});var oc=u((p0r,sc)=>{"use strict";var xR={Float32Array:"float32",Float64Array:"float64",Array:"generic",Int16Array:"int16",Int32Array:"int32",Int8Array:"int8",Uint16Array:"uint16",Uint32Array:"uint32",Uint8Array:"uint8",Uint8ClampedArray:"uint8c",Complex64Array:"complex64",Complex128Array:"complex128",BooleanArray:"bool"};sc.exports=xR});var vc=u((m0r,fc)=>{"use strict";var WR=er(),kR=typeof Float64Array=="function";function XR(r){return kR&&r instanceof Float64Array||WR(r)==="[object Float64Array]"}fc.exports=XR});var cc=u((g0r,lc)=>{"use strict";var DR=vc();lc.exports=DR});var mc=u((h0r,pc)=>{"use strict";var YR=typeof Float64Array=="function"?Float64Array:null;pc.exports=YR});var yc=u((y0r,hc)=>{"use strict";var JR=cc(),gc=mc();function QR(){var r,e;if(typeof gc!="function")return!1;try{e=new gc([1,3.14,-3.14,NaN]),r=JR(e)&&e[0]===1&&e[1]===3.14&&e[2]===-3.14&&e[3]!==e[3]}catch{r=!1}return r}hc.exports=QR});var iu=u((q0r,qc)=>{"use strict";var ZR=yc();qc.exports=ZR});var bc=u((w0r,wc)=>{"use strict";var KR=typeof Float64Array=="function"?Float64Array:void 0;wc.exports=KR});var Ec=u((b0r,dc)=>{"use strict";function $R(){throw new Error("not implemented")}dc.exports=$R});var dr=u((d0r,_c)=>{"use strict";var zR=iu(),rM=bc(),eM=Ec(),nu;zR()?nu=rM:nu=eM;_c.exports=nu});var Tc=u((E0r,Ac)=>{"use strict";var tM=er(),iM=typeof Float32Array=="function";function nM(r){return iM&&r instanceof Float32Array||tM(r)==="[object Float32Array]"}Ac.exports=nM});var Oc=u((_0r,Nc)=>{"use strict";var aM=Tc();Nc.exports=aM});var Ic=u((A0r,Sc)=>{"use strict";var uM=typeof Float32Array=="function"?Float32Array:null;Sc.exports=uM});var Fc=u((T0r,Pc)=>{"use strict";var sM=Oc(),oM=Y(),Lc=Ic();function fM(){var r,e;if(typeof Lc!="function")return!1;try{e=new Lc([1,3.14,-3.14,5e40]),r=sM(e)&&e[0]===1&&e[1]===3.140000104904175&&e[2]===-3.140000104904175&&e[3]===oM}catch{r=!1}return r}Pc.exports=fM});var Mc=u((N0r,Rc)=>{"use strict";var vM=Fc();Rc.exports=vM});var Cc=u((O0r,Vc)=>{"use strict";var lM=typeof Float32Array=="function"?Float32Array:void 0;Vc.exports=lM});var Bc=u((S0r,Gc)=>{"use strict";function cM(){throw new Error("not implemented")}Gc.exports=cM});var ke=u((I0r,jc)=>{"use strict";var pM=Mc(),mM=Cc(),gM=Bc(),au;pM()?au=mM:au=gM;jc.exports=au});var Uc=u((L0r,Hc)=>{"use strict";var hM=er(),yM=typeof Int32Array=="function";function qM(r){return yM&&r instanceof Int32Array||hM(r)==="[object Int32Array]"}Hc.exports=qM});var Wc=u((P0r,xc)=>{"use strict";var wM=Uc();xc.exports=wM});var Ri=u((F0r,kc)=>{"use strict";var bM=2147483647;kc.exports=bM});var Dc=u((R0r,Xc)=>{"use strict";var dM=-2147483648;Xc.exports=dM});var Jc=u((M0r,Yc)=>{"use strict";var EM=typeof Int32Array=="function"?Int32Array:null;Yc.exports=EM});var Kc=u((V0r,Zc)=>{"use strict";var _M=Wc(),AM=Ri(),TM=Dc(),Qc=Jc();function NM(){var r,e;if(typeof Qc!="function")return!1;try{e=new Qc([1,3.14,-3.14,AM+1]),r=_M(e)&&e[0]===1&&e[1]===3&&e[2]===-3&&e[3]===TM}catch{r=!1}return r}Zc.exports=NM});var zc=u((C0r,$c)=>{"use strict";var OM=Kc();$c.exports=OM});var ep=u((G0r,rp)=>{"use strict";var SM=typeof Int32Array=="function"?Int32Array:void 0;rp.exports=SM});var ip=u((B0r,tp)=>{"use strict";function IM(){throw new Error("not implemented")}tp.exports=IM});var Mi=u((j0r,np)=>{"use strict";var LM=zc(),PM=ep(),FM=ip(),uu;LM()?uu=PM:uu=FM;np.exports=uu});var up=u((H0r,ap)=>{"use strict";var RM=er(),MM=typeof Uint16Array=="function";function VM(r){return MM&&r instanceof Uint16Array||RM(r)==="[object Uint16Array]"}ap.exports=VM});var op=u((U0r,sp)=>{"use strict";var CM=up();sp.exports=CM});var vp=u((x0r,fp)=>{"use strict";var GM=65535;fp.exports=GM});var cp=u((W0r,lp)=>{"use strict";var BM=typeof Uint16Array=="function"?Uint16Array:null;lp.exports=BM});var gp=u((k0r,mp)=>{"use strict";var jM=op(),su=vp(),pp=cp();function HM(){var r,e;if(typeof pp!="function")return!1;try{e=[1,3.14,-3.14,su+1,su+2],e=new pp(e),r=jM(e)&&e[0]===1&&e[1]===3&&e[2]===su-2&&e[3]===0&&e[4]===1}catch{r=!1}return r}mp.exports=HM});var yp=u((X0r,hp)=>{"use strict";var UM=gp();hp.exports=UM});var wp=u((D0r,qp)=>{"use strict";var xM=typeof Uint16Array=="function"?Uint16Array:void 0;qp.exports=xM});var dp=u((Y0r,bp)=>{"use strict";function WM(){throw new Error("not implemented")}bp.exports=WM});var Ut=u((J0r,Ep)=>{"use strict";var kM=yp(),XM=wp(),DM=dp(),ou;kM()?ou=XM:ou=DM;Ep.exports=ou});var Ap=u((Q0r,_p)=>{"use strict";var YM=er(),JM=typeof Int16Array=="function";function QM(r){return JM&&r instanceof Int16Array||YM(r)==="[object Int16Array]"}_p.exports=QM});var Np=u((Z0r,Tp)=>{"use strict";var ZM=Ap();Tp.exports=ZM});var Sp=u((K0r,Op)=>{"use strict";var KM=32767;Op.exports=KM});var Lp=u(($0r,Ip)=>{"use strict";var $M=-32768;Ip.exports=$M});var Fp=u((z0r,Pp)=>{"use strict";var zM=typeof Int16Array=="function"?Int16Array:null;Pp.exports=zM});var Vp=u((rfr,Mp)=>{"use strict";var rV=Np(),eV=Sp(),tV=Lp(),Rp=Fp();function iV(){var r,e;if(typeof Rp!="function")return!1;try{e=new Rp([1,3.14,-3.14,eV+1]),r=rV(e)&&e[0]===1&&e[1]===3&&e[2]===-3&&e[3]===tV}catch{r=!1}return r}Mp.exports=iV});var Gp=u((efr,Cp)=>{"use strict";var nV=Vp();Cp.exports=nV});var jp=u((tfr,Bp)=>{"use strict";var aV=typeof Int16Array=="function"?Int16Array:void 0;Bp.exports=aV});var Up=u((ifr,Hp)=>{"use strict";function uV(){throw new Error("not implemented")}Hp.exports=uV});var Vi=u((nfr,xp)=>{"use strict";var sV=Gp(),oV=jp(),fV=Up(),fu;sV()?fu=oV:fu=fV;xp.exports=fu});var kp=u((afr,Wp)=>{"use strict";var vV=er(),lV=typeof Uint8Array=="function";function cV(r){return lV&&r instanceof Uint8Array||vV(r)==="[object Uint8Array]"}Wp.exports=cV});var Dp=u((ufr,Xp)=>{"use strict";var pV=kp();Xp.exports=pV});var Jp=u((sfr,Yp)=>{"use strict";var mV=255;Yp.exports=mV});var Zp=u((ofr,Qp)=>{"use strict";var gV=typeof Uint8Array=="function"?Uint8Array:null;Qp.exports=gV});var zp=u((ffr,$p)=>{"use strict";var hV=Dp(),vu=Jp(),Kp=Zp();function yV(){var r,e;if(typeof Kp!="function")return!1;try{e=[1,3.14,-3.14,vu+1,vu+2],e=new Kp(e),r=hV(e)&&e[0]===1&&e[1]===3&&e[2]===vu-2&&e[3]===0&&e[4]===1}catch{r=!1}return r}$p.exports=yV});var e2=u((vfr,r2)=>{"use strict";var qV=zp();r2.exports=qV});var i2=u((lfr,t2)=>{"use strict";var wV=typeof Uint8Array=="function"?Uint8Array:void 0;t2.exports=wV});var a2=u((cfr,n2)=>{"use strict";function bV(){throw new Error("not implemented")}n2.exports=bV});var Xe=u((pfr,u2)=>{"use strict";var dV=e2(),EV=i2(),_V=a2(),lu;dV()?lu=EV:lu=_V;u2.exports=lu});var o2=u((mfr,s2)=>{"use strict";var AV=er(),TV=typeof Uint8ClampedArray=="function";function NV(r){return TV&&r instanceof Uint8ClampedArray||AV(r)==="[object Uint8ClampedArray]"}s2.exports=NV});var v2=u((gfr,f2)=>{"use strict";var OV=o2();f2.exports=OV});var c2=u((hfr,l2)=>{"use strict";var SV=typeof Uint8ClampedArray=="function"?Uint8ClampedArray:null;l2.exports=SV});var g2=u((yfr,m2)=>{"use strict";var IV=v2(),p2=c2();function LV(){var r,e;if(typeof p2!="function")return!1;try{e=new p2([-1,0,1,3.14,4.99,255,256]),r=IV(e)&&e[0]===0&&e[1]===0&&e[2]===1&&e[3]===3&&e[4]===5&&e[5]===255&&e[6]===255}catch{r=!1}return r}m2.exports=LV});var y2=u((qfr,h2)=>{"use strict";var PV=g2();h2.exports=PV});var w2=u((wfr,q2)=>{"use strict";var FV=typeof Uint8ClampedArray=="function"?Uint8ClampedArray:void 0;q2.exports=FV});var d2=u((bfr,b2)=>{"use strict";function RV(){throw new Error("not implemented")}b2.exports=RV});var Ci=u((dfr,E2)=>{"use strict";var MV=y2(),VV=w2(),CV=d2(),cu;MV()?cu=VV:cu=CV;E2.exports=cu});var A2=u((Efr,_2)=>{"use strict";var GV=er(),BV=typeof Int8Array=="function";function jV(r){return BV&&r instanceof Int8Array||GV(r)==="[object Int8Array]"}_2.exports=jV});var N2=u((_fr,T2)=>{"use strict";var HV=A2();T2.exports=HV});var S2=u((Afr,O2)=>{"use strict";var UV=127;O2.exports=UV});var L2=u((Tfr,I2)=>{"use strict";var xV=-128;I2.exports=xV});var F2=u((Nfr,P2)=>{"use strict";var WV=typeof Int8Array=="function"?Int8Array:null;P2.exports=WV});var V2=u((Ofr,M2)=>{"use strict";var kV=N2(),XV=S2(),DV=L2(),R2=F2();function YV(){var r,e;if(typeof R2!="function")return!1;try{e=new R2([1,3.14,-3.14,XV+1]),r=kV(e)&&e[0]===1&&e[1]===3&&e[2]===-3&&e[3]===DV}catch{r=!1}return r}M2.exports=YV});var G2=u((Sfr,C2)=>{"use strict";var JV=V2();C2.exports=JV});var j2=u((Ifr,B2)=>{"use strict";var QV=typeof Int8Array=="function"?Int8Array:void 0;B2.exports=QV});var U2=u((Lfr,H2)=>{"use strict";function ZV(){throw new Error("not implemented")}H2.exports=ZV});var Gi=u((Pfr,x2)=>{"use strict";var KV=G2(),$V=j2(),zV=U2(),pu;KV()?pu=$V:pu=zV;x2.exports=pu});var mu=u((Ffr,W2)=>{"use strict";var rC=Kr().isPrimitive;function eC(r){return rC(r)&&r>=0}W2.exports=eC});var gu=u((Rfr,k2)=>{"use strict";var tC=Kr().isObject;function iC(r){return tC(r)&&r.valueOf()>=0}k2.exports=iC});var D2=u((Mfr,X2)=>{"use strict";var nC=mu(),aC=gu();function uC(r){return nC(r)||aC(r)}X2.exports=uC});var xt=u((Vfr,J2)=>{"use strict";var Y2=A(),hu=D2(),sC=mu(),oC=gu();Y2(hu,"isPrimitive",sC);Y2(hu,"isObject",oC);J2.exports=hu});var Z2=u((Cfr,Q2)=>{"use strict";var fC=4294967295;Q2.exports=fC});var $2=u((Gfr,K2)=>{"use strict";var vC=cr(),lC=Z2();function cC(r){return typeof r=="object"&&r!==null&&typeof r.length=="number"&&vC(r.length)&&r.length>=0&&r.length<=lC}K2.exports=cC});var De=u((Bfr,z2)=>{"use strict";var pC=$2();z2.exports=pC});var em=u((jfr,rm)=>{"use strict";var mC=er(),gC=typeof ArrayBuffer=="function";function hC(r){return gC&&r instanceof ArrayBuffer||mC(r)==="[object ArrayBuffer]"}rm.exports=hC});var Bi=u((Hfr,tm)=>{"use strict";var yC=em();tm.exports=yC});var yu=u((Ufr,im)=>{"use strict";function qC(r){return typeof r=="string"}im.exports=qC});var am=u((xfr,nm)=>{"use strict";var wC=String.prototype.valueOf;nm.exports=wC});var sm=u((Wfr,um)=>{"use strict";var bC=am();function dC(r){try{return bC.call(r),!0}catch{return!1}}um.exports=dC});var qu=u((kfr,om)=>{"use strict";var EC=Mt(),_C=er(),AC=sm(),TC=EC();function NC(r){return typeof r=="object"?r instanceof String?!0:TC?AC(r):_C(r)==="[object String]":!1}om.exports=NC});var vm=u((Xfr,fm)=>{"use strict";var OC=yu(),SC=qu();function IC(r){return OC(r)||SC(r)}fm.exports=IC});var Ye=u((Dfr,cm)=>{"use strict";var lm=A(),wu=vm(),LC=yu(),PC=qu();lm(wu,"isPrimitive",LC);lm(wu,"isObject",PC);cm.exports=wu});var ji=u((Yfr,mm)=>{"use strict";var pm=A(),bu=Ga(),du=Ye(),FC=bu(du.isPrimitive),RC=bu(du.isObject),Eu=bu(du);pm(Eu,"primitives",FC);pm(Eu,"objects",RC);mm.exports=Eu});var hm=u((Jfr,gm)=>{"use strict";var MC=Rt();function VC(r,e,t){MC(r,e,{configurable:!1,enumerable:!0,writable:!1,value:t})}gm.exports=VC});var _u=u((Qfr,ym)=>{"use strict";var CC=hm();ym.exports=CC});var wm=u((Zfr,qm)=>{"use strict";function GC(){var r=""+this.re;return this.im<0?r+=" - "+-this.im:r+=" + "+this.im,r+="i",r}qm.exports=GC});var dm=u((Kfr,bm)=>{"use strict";function BC(){var r={};return r.type="Complex128",r.re=this.re,r.im=this.im,r}bm.exports=BC});var Nm=u(($fr,Tm)=>{"use strict";var Em=br().isPrimitive,_m=_u(),st=A(),Am=R(),jC=wm(),HC=dm();function qe(r,e){if(!(this instanceof qe))throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");if(!Em(r))throw new TypeError(Am("invalid argument. Real component must be a number. Value: `%s`.",r));if(!Em(e))throw new TypeError(Am("invalid argument. Imaginary component must be a number. Value: `%s`.",e));return _m(this,"re",r),_m(this,"im",e),this}st(qe,"name","Complex128");st(qe,"BYTES_PER_ELEMENT",8);st(qe.prototype,"BYTES_PER_ELEMENT",8);st(qe.prototype,"byteLength",16);st(qe.prototype,"toString",jC);st(qe.prototype,"toJSON",HC);Tm.exports=qe});var Au=u((zfr,Om)=>{"use strict";var UC=Nm();Om.exports=UC});var Im=u((rvr,Sm)=>{"use strict";var xC=typeof Math.fround=="function"?Math.fround:null;Sm.exports=xC});var Fm=u((evr,Pm)=>{"use strict";var WC=ke(),Lm=new WC(1);function kC(r){return Lm[0]=r,Lm[0]}Pm.exports=kC});var Vm=u((tvr,Mm)=>{"use strict";var Rm=Im(),XC=Fm(),Tu;typeof Rm=="function"?Tu=Rm:Tu=XC;Mm.exports=Tu});var Gm=u((ivr,Cm)=>{"use strict";function DC(){var r=""+this.re;return this.im<0?r+=" - "+-this.im:r+=" + "+this.im,r+="i",r}Cm.exports=DC});var jm=u((nvr,Bm)=>{"use strict";function YC(){var r={};return r.type="Complex64",r.re=this.re,r.im=this.im,r}Bm.exports=YC});var Xm=u((avr,km)=>{"use strict";var Hm=br().isPrimitive,Um=_u(),ot=A(),xm=Vm(),Wm=R(),JC=Gm(),QC=jm();function we(r,e){if(!(this instanceof we))throw new TypeError("invalid invocation. Constructor must be called with the `new` keyword.");if(!Hm(r))throw new TypeError(Wm("invalid argument. Real component must be a number. Value: `%s`.",r));if(!Hm(e))throw new TypeError(Wm("invalid argument. Imaginary component must be a number. Value: `%s`.",e));return Um(this,"re",xm(r)),Um(this,"im",xm(e)),this}ot(we,"name","Complex64");ot(we,"BYTES_PER_ELEMENT",4);ot(we.prototype,"BYTES_PER_ELEMENT",4);ot(we.prototype,"byteLength",8);ot(we.prototype,"toString",JC);ot(we.prototype,"toJSON",QC);km.exports=we});var Nu=u((uvr,Dm)=>{"use strict";var ZC=Xm();Dm.exports=ZC});var Jm=u((svr,Ym)=>{"use strict";var KC=Au(),$C=Nu();function zC(r){return r instanceof KC||r instanceof $C?!0:typeof r=="object"&&r!==null&&typeof r.re=="number"&&typeof r.im=="number"}Ym.exports=zC});var $r=u((ovr,Qm)=>{"use strict";var rG=Jm();Qm.exports=rG});var Km=u((fvr,Zm)=>{"use strict";var eG=cr();function tG(r){return eG(r/2)}Zm.exports=tG});var Hi=u((vvr,$m)=>{"use strict";var iG=Km();$m.exports=iG});var r3=u((lvr,zm)=>{"use strict";var nG=8;function aG(r){return typeof r=="object"&&r!==null&&r.constructor.name==="Complex64Array"&&r.BYTES_PER_ELEMENT===nG}zm.exports=aG});var Ou=u((cvr,e3)=>{"use strict";var uG=r3();e3.exports=uG});var i3=u((pvr,t3)=>{"use strict";var sG=16;function oG(r){return typeof r=="object"&&r!==null&&r.constructor.name==="Complex128Array"&&r.BYTES_PER_ELEMENT===sG}t3.exports=oG});var Su=u((mvr,n3)=>{"use strict";var fG=i3();n3.exports=fG});var u3=u((gvr,a3)=>{"use strict";var vG=X(),Ui=Ii();function lG(){return typeof Ui=="function"&&typeof Ui("foo")=="symbol"&&vG(Ui,"iterator")&&typeof Ui.iterator=="symbol"}a3.exports=lG});var Wt=u((hvr,s3)=>{"use strict";var cG=u3();s3.exports=cG});var f3=u((yvr,o3)=>{"use strict";var pG=Wt(),mG=pG()?Symbol.iterator:null;o3.exports=mG});var xi=u((qvr,v3)=>{"use strict";var gG=f3();v3.exports=gG});var c3=u((wvr,l3)=>{"use strict";function hG(r){return r.re}l3.exports=hG});var kt=u((bvr,p3)=>{"use strict";var yG=c3();p3.exports=yG});var g3=u((dvr,m3)=>{"use strict";function qG(r){return r.im}m3.exports=qG});var Xt=u((Evr,h3)=>{"use strict";var wG=g3();h3.exports=wG});var q3=u((_vr,y3)=>{"use strict";var bG=ke();function dG(r,e){return new bG(r.buffer,r.byteOffset+r.BYTES_PER_ELEMENT*e,2*(r.length-e))}y3.exports=dG});var Wi=u((Avr,w3)=>{"use strict";var EG=q3();w3.exports=EG});var d3=u((Tvr,b3)=>{"use strict";var _G=dr();function AG(r,e){return new _G(r.buffer,r.byteOffset+r.BYTES_PER_ELEMENT*e,2*(r.length-e))}b3.exports=AG});var ki=u((Nvr,E3)=>{"use strict";var TG=d3();E3.exports=TG});var A3=u((Ovr,_3)=>{"use strict";var NG=De(),OG=$r(),SG=kt(),IG=Xt(),LG=R();function PG(r){var e,t,i;for(e=[];t=r.next(),!t.done;)if(i=t.value,NG(i)&&i.length>=2)e.push(i[0],i[1]);else if(OG(i))e.push(SG(i),IG(i));else return new TypeError(LG("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",i));return e}_3.exports=PG});var N3=u((Svr,T3)=>{"use strict";var FG=De(),RG=$r(),MG=kt(),VG=Xt(),CG=R();function GG(r,e,t){var i,n,a,s;for(i=[],s=-1;n=r.next(),!n.done;)if(s+=1,a=e.call(t,n.value,s),FG(a)&&a.length>=2)i.push(a[0],a[1]);else if(RG(a))i.push(MG(a),VG(a));else return new TypeError(CG("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",a));return i}T3.exports=GG});var S3=u((Ivr,O3)=>{"use strict";var BG=$r(),jG=kt(),HG=Xt();function UG(r,e){var t,i,n,a;for(t=e.length,a=0,n=0;n<t;n++){if(i=e[n],!BG(i))return null;r[a]=jG(i),r[a+1]=HG(i),a+=2}return r}O3.exports=UG});var V3=u((Lvr,M3)=>{"use strict";var Dt=xt().isPrimitive,Iu=De(),Lu=nt(),I3=Bi(),Pu=Ct(),xG=xe(),WG=ji().primitives,L3=Ye().isPrimitive,K=Z(),Or=$r(),Xi=Hi(),mr=cr(),kG=Ou(),XG=Su(),DG=Wt(),jr=xi(),S=A(),Di=nr(),Nr=ke(),YG=Nu(),E=R(),Fr=kt(),Rr=Xt(),JG=D(),QG=Wi(),ZG=ki(),KG=jt(),$G=Ht(),P3=A3(),zG=N3(),rB=S3(),Er=Nr.BYTES_PER_ELEMENT*2,F3=DG();function M(r){return r instanceof T||typeof r=="object"&&r!==null&&(r.constructor.name==="Complex64Array"||r.constructor.name==="Complex128Array")&&typeof r._length=="number"&&typeof r._buffer=="object"}function R3(r){return r===T||r.name==="Complex128Array"}function k(r,e){return e*=2,new YG(r[e],r[e+1])}function T(){var r,e,t,i;if(e=arguments.length,!(this instanceof T))return e===0?new T:e===1?new T(arguments[0]):e===2?new T(arguments[0],arguments[1]):new T(arguments[0],arguments[1],arguments[2]);if(e===0)t=new Nr(0);else if(e===1)if(Dt(arguments[0]))t=new Nr(arguments[0]*2);else if(Lu(arguments[0]))if(t=arguments[0],i=t.length,i&&xG(t)&&Or(t[0])){if(t=rB(new Nr(i*2),t),t===null){if(!Xi(i))throw new RangeError(E("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Nr(arguments[0])}}else{if(kG(t))t=QG(t,0);else if(XG(t))t=ZG(t,0);else if(!Xi(i))throw new RangeError(E("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Nr(t)}else if(I3(arguments[0])){if(t=arguments[0],!mr(t.byteLength/Er))throw new RangeError(E("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.",Er,t.byteLength));t=new Nr(t)}else if(Pu(arguments[0])){if(t=arguments[0],F3===!1)throw new TypeError(E("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.",t));if(!K(t[jr]))throw new TypeError(E("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=t[jr](),!K(t.next))throw new TypeError(E("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=P3(t),t instanceof Error)throw t;t=new Nr(t)}else throw new TypeError(E("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",arguments[0]));else{if(t=arguments[0],!I3(t))throw new TypeError(E("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.",t));if(r=arguments[1],!Dt(r))throw new TypeError(E("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.",r));if(!mr(r/Er))throw new RangeError(E("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.",Er,r));if(e===2){if(i=t.byteLength-r,!mr(i/Er))throw new RangeError(E("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.",Er,i));t=new Nr(t,r)}else{if(i=arguments[2],!Dt(i))throw new TypeError(E("invalid argument. Length must be a nonnegative integer. Value: `%s`.",i));if(i*Er>t.byteLength-r)throw new RangeError(E("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.",i*Er));t=new Nr(t,r,i*2)}}return S(this,"_buffer",t),S(this,"_length",t.length/2),this}S(T,"BYTES_PER_ELEMENT",Er);S(T,"name","Complex64Array");S(T,"from",function(e){var t,i,n,a,s,o,f,l,v,c,m,p;if(!K(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!R3(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(i=arguments.length,i>1){if(n=arguments[1],!K(n))throw new TypeError(E("invalid argument. Second argument must be a function. Value: `%s`.",n));i>2&&(t=arguments[2])}if(M(e)){if(l=e.length,n){for(a=new this(l),s=a._buffer,p=0,m=0;m<l;m++){if(c=n.call(t,e.get(m),m),Or(c))s[p]=Fr(c),s[p+1]=Rr(c);else if(Iu(c)&&c.length>=2)s[p]=c[0],s[p+1]=c[1];else throw new TypeError(E("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));p+=2}return a}return new this(e)}if(Lu(e)){if(n){for(l=e.length,e.get&&e.set?f=$G("default"):f=KG("default"),m=0;m<l;m++)if(!Or(f(e,m))){v=!0;break}if(v){if(!Xi(l))throw new RangeError(E("invalid argument. First argument must have a length which is a multiple of %u. Length: `%u`.",2,l));for(a=new this(l/2),s=a._buffer,m=0;m<l;m++)s[m]=n.call(t,f(e,m),m);return a}for(a=new this(l),s=a._buffer,p=0,m=0;m<l;m++){if(c=n.call(t,f(e,m),m),Or(c))s[p]=Fr(c),s[p+1]=Rr(c);else if(Iu(c)&&c.length>=2)s[p]=c[0],s[p+1]=c[1];else throw new TypeError(E("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));p+=2}return a}return new this(e)}if(Pu(e)&&F3&&K(e[jr])){if(s=e[jr](),!K(s.next))throw new TypeError(E("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e));if(n?o=zG(s,n,t):o=P3(s),o instanceof Error)throw o;for(l=o.length/2,a=new this(l),s=a._buffer,m=0;m<l;m++)s[m]=o[m];return a}throw new TypeError(E("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e))});S(T,"of",function(){var e,t;if(!K(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!R3(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);return new this(e)});S(T.prototype,"at",function(e){if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!mr(e))throw new TypeError(E("invalid argument. Must provide an integer. Value: `%s`.",e));if(e<0&&(e+=this._length),!(e<0||e>=this._length))return k(this._buffer,e)});Di(T.prototype,"buffer",function(){return this._buffer.buffer});Di(T.prototype,"byteLength",function(){return this._buffer.byteLength});Di(T.prototype,"byteOffset",function(){return this._buffer.byteOffset});S(T.prototype,"BYTES_PER_ELEMENT",T.BYTES_PER_ELEMENT);S(T.prototype,"copyWithin",function(e,t){if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return arguments.length===2?this._buffer.copyWithin(e*2,t*2):this._buffer.copyWithin(e*2,t*2,arguments[2]*2),this});S(T.prototype,"entries",function(){var e,t,i,n,a,s;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return e=this,n=this._buffer,i=this._length,s=-1,t={},S(t,"next",o),S(t,"return",f),jr&&S(t,jr,l),t;function o(){return s+=1,a||s>=i?{done:!0}:{value:[s,k(n,s)],done:!1}}function f(v){return a=!0,arguments.length?{value:v,done:!0}:{done:!0}}function l(){return e.entries()}});S(T.prototype,"every",function(e,t){var i,n;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(!e.call(t,k(i,n),n,this))return!1;return!0});S(T.prototype,"fill",function(e,t,i){var n,a,s,o,f,l;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Or(e))throw new TypeError(E("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(n=this._buffer,a=this._length,arguments.length>1){if(!mr(t))throw new TypeError(E("invalid argument. Second argument must be an integer. Value: `%s`.",t));if(t<0&&(t+=a,t<0&&(t=0)),arguments.length>2){if(!mr(i))throw new TypeError(E("invalid argument. Third argument must be an integer. Value: `%s`.",i));i<0&&(i+=a,i<0&&(i=0)),i>a&&(i=a)}else i=a}else t=0,i=a;for(o=Fr(e),f=Rr(e),l=t;l<i;l++)s=2*l,n[s]=o,n[s+1]=f;return this});S(T.prototype,"filter",function(e,t){var i,n,a,s;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=[],a=0;a<this._length;a++)s=k(i,a),e.call(t,s,a,this)&&n.push(s);return new this.constructor(n)});S(T.prototype,"find",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=k(i,n),e.call(t,a,n,this))return a});S(T.prototype,"findIndex",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=k(i,n),e.call(t,a,n,this))return n;return-1});S(T.prototype,"findLast",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=k(i,n),e.call(t,a,n,this))return a});S(T.prototype,"findLastIndex",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=k(i,n),e.call(t,a,n,this))return n;return-1});S(T.prototype,"forEach",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)a=k(i,n),e.call(t,a,n,this)});S(T.prototype,"get",function(e){if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Dt(e))throw new TypeError(E("invalid argument. Must provide a nonnegative integer. Value: `%s`.",e));if(!(e>=this._length))return k(this._buffer,e)});S(T.prototype,"includes",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Or(e))throw new TypeError(E("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!mr(t))throw new TypeError(E("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=Fr(e),s=Rr(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return!0;return!1});S(T.prototype,"indexOf",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Or(e))throw new TypeError(E("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!mr(t))throw new TypeError(E("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=Fr(e),s=Rr(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});S(T.prototype,"join",function(e){var t,i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=",";else if(L3(e))n=e;else throw new TypeError(E("invalid argument. First argument must be a string. Value: `%s`.",e));for(t=[],i=this._buffer,a=0;a<this._length;a++)t.push(k(i,a).toString());return t.join(n)});S(T.prototype,"keys",function(){var e,t,i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return e=this,i=this._length,a=-1,t={},S(t,"next",s),S(t,"return",o),jr&&S(t,jr,f),t;function s(){return a+=1,n||a>=i?{done:!0}:{value:a,done:!1}}function o(l){return n=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return e.keys()}});S(T.prototype,"lastIndexOf",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Or(e))throw new TypeError(E("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!mr(t))throw new TypeError(E("invalid argument. Second argument must be an integer. Value: `%s`.",t));t>=this._length?t=this._length-1:t<0&&(t+=this._length)}else t=this._length-1;for(a=Fr(e),s=Rr(e),i=this._buffer,o=t;o>=0;o--)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});Di(T.prototype,"length",function(){return this._length});S(T.prototype,"map",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(n=this._buffer,a=new this.constructor(this._length),i=a._buffer,s=0;s<this._length;s++)if(o=e.call(t,k(n,s),s,this),Or(o))i[2*s]=Fr(o),i[2*s+1]=Rr(o);else if(Iu(o)&&o.length===2)i[2*s]=o[0],i[2*s+1]=o[1];else throw new TypeError(E("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",o));return a});S(T.prototype,"reduce",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=0;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=k(i,0),o=1}for(;o<a;o++)s=k(i,o),n=e(n,s,o,this);return n});S(T.prototype,"reduceRight",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=a-1;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=k(i,a-1),o=a-2}for(;o>=0;o--)s=k(i,o),n=e(n,s,o,this);return n});S(T.prototype,"reverse",function(){var e,t,i,n,a,s;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,e=this._buffer,n=JG(i/2),a=0;a<n;a++)s=i-a-1,t=e[2*a],e[2*a]=e[2*s],e[2*s]=t,t=e[2*a+1],e[2*a+1]=e[2*s+1],e[2*s+1]=t;return this});S(T.prototype,"set",function(e){var t,i,n,a,s,o,f,l,v;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,arguments.length>1){if(i=arguments[1],!Dt(i))throw new TypeError(E("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.",i))}else i=0;if(Or(e)){if(i>=this._length)throw new RangeError(E("invalid argument. Index argument is out-of-bounds. Value: `%u`.",i));i*=2,n[i]=Fr(e),n[i+1]=Rr(e);return}if(M(e)){if(o=e._length,i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e._buffer,v=n.byteOffset+i*Er,t.buffer===n.buffer&&t.byteOffset<v&&t.byteOffset+t.byteLength>v){for(a=new Nr(t.length),l=0;l<t.length;l++)a[l]=t[l];t=a}for(i*=2,v=0,l=0;l<o;l++)n[i]=t[v],n[i+1]=t[v+1],i+=2,v+=2;return}if(Lu(e)){for(o=e.length,l=0;l<o;l++)if(!Or(e[l])){s=!0;break}if(s){if(!Xi(o))throw new RangeError(E("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",o));if(i+o/2>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e,v=n.byteOffset+i*Er,t.buffer===n.buffer&&t.byteOffset<v&&t.byteOffset+t.byteLength>v){for(a=new Nr(o),l=0;l<o;l++)a[l]=t[l];t=a}for(i*=2,o/=2,v=0,l=0;l<o;l++)n[i]=t[v],n[i+1]=t[v+1],i+=2,v+=2;return}if(i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");for(i*=2,l=0;l<o;l++)f=e[l],n[i]=Fr(f),n[i+1]=Rr(f),i+=2;return}throw new TypeError(E("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.",e))});S(T.prototype,"slice",function(e,t){var i,n,a,s,o,f,l;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(o=this._buffer,f=this._length,arguments.length===0)e=0,t=f;else{if(!mr(e))throw new TypeError(E("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=f,e<0&&(e=0)),arguments.length===1)t=f;else{if(!mr(t))throw new TypeError(E("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=f,t<0&&(t=0)):t>f&&(t=f)}}for(e<t?i=t-e:i=0,a=new this.constructor(i),n=a._buffer,l=0;l<i;l++)s=2*(l+e),n[2*l]=o[s],n[2*l+1]=o[s+1];return a});S(T.prototype,"some",function(e,t){var i,n;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(e.call(t,k(i,n),n,this))return!0;return!1});S(T.prototype,"sort",function(e){var t,i,n,a,s;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(k(i,a));for(t.sort(e),a=0;a<n;a++)s=2*a,i[s]=Fr(t[a]),i[s+1]=Rr(t[a]);return this});S(T.prototype,"subarray",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,a=this._length,arguments.length===0)e=0,t=a;else{if(!mr(e))throw new TypeError(E("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=a,e<0&&(e=0)),arguments.length===1)t=a;else{if(!mr(t))throw new TypeError(E("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=a,t<0&&(t=0)):t>a&&(t=a)}}return e>=a?(a=0,i=n.byteLength):e>=t?(a=0,i=n.byteOffset+e*Er):(a=t-e,i=n.byteOffset+e*Er),new this.constructor(n.buffer,i,a<0?0:a)});S(T.prototype,"toLocaleString",function(e,t){var i,n,a,s,o;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=[];else if(L3(e)||WG(e))n=e;else throw new TypeError(E("invalid argument. First argument must be a string or an array of strings. Value: `%s`.",e));if(arguments.length<2)i={};else if(Pu(t))i=t;else throw new TypeError(E("invalid argument. Options argument must be an object. Value: `%s`.",t));for(s=this._buffer,a=[],o=0;o<this._length;o++)a.push(k(s,o).toLocaleString(n,i));return a.join(",")});S(T.prototype,"toReversed",function(){var e,t,i,n,a,s;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,t=new this.constructor(i),n=this._buffer,e=t._buffer,a=0;a<i;a++)s=i-a-1,e[2*a]=n[2*s],e[2*a+1]=n[2*s+1];return t});S(T.prototype,"toSorted",function(e){var t,i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!K(e))throw new TypeError(E("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(k(i,a));return t.sort(e),new T(t)});S(T.prototype,"toString",function(){var e,t,i;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=this._buffer,i=0;i<this._length;i++)e.push(k(t,i).toString());return e.join(",")});S(T.prototype,"values",function(){var e,t,i,n,a,s;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return t=this,a=this._buffer,i=this._length,s=-1,e={},S(e,"next",o),S(e,"return",f),jr&&S(e,jr,l),e;function o(){return s+=1,n||s>=i?{done:!0}:{value:k(a,s),done:!1}}function f(v){return n=!0,arguments.length?{value:v,done:!0}:{done:!0}}function l(){return t.values()}});S(T.prototype,"with",function(e,t){var i,n,a;if(!M(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!mr(e))throw new TypeError(E("invalid argument. First argument must be an integer. Value: `%s`.",e));if(a=this._length,e<0&&(e+=a),e<0||e>=a)throw new RangeError(E("invalid argument. Index argument is out-of-bounds. Value: `%s`.",e));if(!Or(t))throw new TypeError(E("invalid argument. Second argument must be a complex number. Value: `%s`.",t));return n=new this.constructor(this._buffer),i=n._buffer,i[2*e]=Fr(t),i[2*e+1]=Rr(t),n});M3.exports=T});var Yi=u((Pvr,C3)=>{"use strict";var eB=V3();C3.exports=eB});var B3=u((Fvr,G3)=>{"use strict";function tB(r){return r.re}G3.exports=tB});var Yt=u((Rvr,j3)=>{"use strict";var iB=B3();j3.exports=iB});var U3=u((Mvr,H3)=>{"use strict";function nB(r){return r.im}H3.exports=nB});var Jt=u((Vvr,x3)=>{"use strict";var aB=U3();x3.exports=aB});var k3=u((Cvr,W3)=>{"use strict";var uB=De(),sB=$r(),oB=R(),fB=Yt(),vB=Jt();function lB(r){var e,t,i;for(e=[];t=r.next(),!t.done;)if(i=t.value,uB(i)&&i.length>=2)e.push(i[0],i[1]);else if(sB(i))e.push(fB(i),vB(i));else return new TypeError(oB("invalid argument. An iterator must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",i));return e}W3.exports=lB});var D3=u((Gvr,X3)=>{"use strict";var cB=De(),pB=$r(),mB=R(),gB=Yt(),hB=Jt();function yB(r,e,t){var i,n,a,s;for(i=[],s=-1;n=r.next(),!n.done;)if(s+=1,a=e.call(t,n.value,s),cB(a)&&a.length>=2)i.push(a[0],a[1]);else if(pB(a))i.push(gB(a),hB(a));else return new TypeError(mB("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",a));return i}X3.exports=yB});var J3=u((Bvr,Y3)=>{"use strict";var qB=$r(),wB=Yt(),bB=Jt();function dB(r,e){var t,i,n,a;for(t=e.length,a=0,n=0;n<t;n++){if(i=e[n],!qB(i))return null;r[a]=wB(i),r[a+1]=bB(i),a+=2}return r}Y3.exports=dB});var t6=u((jvr,e6)=>{"use strict";var Qt=xt().isPrimitive,Fu=De(),Ru=nt(),Q3=Bi(),Mu=Ct(),EB=xe(),_B=ji().primitives,Z3=Ye(),$=Z(),Ir=$r(),Ji=Hi(),gr=cr(),AB=Ou(),TB=Su(),NB=Wt(),Hr=xi(),I=A(),Qi=nr(),Sr=dr(),K3=Au(),Mr=Yt(),Vr=Jt(),OB=D(),SB=Wi(),IB=ki(),LB=jt(),PB=Ht(),_=R(),$3=k3(),FB=D3(),RB=J3(),_r=Sr.BYTES_PER_ELEMENT*2,z3=NB();function V(r){return r instanceof N||typeof r=="object"&&r!==null&&(r.constructor.name==="Complex64Array"||r.constructor.name==="Complex128Array")&&typeof r._length=="number"&&typeof r._buffer=="object"}function r6(r){return r===N||r.name==="Complex64Array"}function J(r,e){return e*=2,new K3(r[e],r[e+1])}function N(){var r,e,t,i;if(e=arguments.length,!(this instanceof N))return e===0?new N:e===1?new N(arguments[0]):e===2?new N(arguments[0],arguments[1]):new N(arguments[0],arguments[1],arguments[2]);if(e===0)t=new Sr(0);else if(e===1)if(Qt(arguments[0]))t=new Sr(arguments[0]*2);else if(Ru(arguments[0]))if(t=arguments[0],i=t.length,i&&EB(t)&&Ir(t[0])){if(t=RB(new Sr(i*2),t),t===null){if(!Ji(i))throw new RangeError(_("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Sr(arguments[0])}}else{if(AB(t))t=SB(t,0);else if(TB(t))t=IB(t,0);else if(!Ji(i))throw new RangeError(_("invalid argument. Array-like object and typed array arguments must have a length which is a multiple of two. Length: `%u`.",i));t=new Sr(t)}else if(Q3(arguments[0])){if(t=arguments[0],!gr(t.byteLength/_r))throw new RangeError(_("invalid argument. ArrayBuffer byte length must be a multiple of %u. Byte length: `%u`.",_r,t.byteLength));t=new Sr(t)}else if(Mu(arguments[0])){if(t=arguments[0],z3===!1)throw new TypeError(_("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.",t));if(!$(t[Hr]))throw new TypeError(_("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=t[Hr](),!$(t.next))throw new TypeError(_("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",t));if(t=$3(t),t instanceof Error)throw t;t=new Sr(t)}else throw new TypeError(_("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",arguments[0]));else{if(t=arguments[0],!Q3(t))throw new TypeError(_("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.",t));if(r=arguments[1],!Qt(r))throw new TypeError(_("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.",r));if(!gr(r/_r))throw new RangeError(_("invalid argument. Byte offset must be a multiple of %u. Value: `%u`.",_r,r));if(e===2){if(i=t.byteLength-r,!gr(i/_r))throw new RangeError(_("invalid arguments. ArrayBuffer view byte length must be a multiple of %u. View byte length: `%u`.",_r,i));t=new Sr(t,r)}else{if(i=arguments[2],!Qt(i))throw new TypeError(_("invalid argument. Length must be a nonnegative integer. Value: `%s`.",i));if(i*_r>t.byteLength-r)throw new RangeError(_("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.",i*_r));t=new Sr(t,r,i*2)}}return I(this,"_buffer",t),I(this,"_length",t.length/2),this}I(N,"BYTES_PER_ELEMENT",_r);I(N,"name","Complex128Array");I(N,"from",function(e){var t,i,n,a,s,o,f,l,v,c,m,p;if(!$(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!r6(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(i=arguments.length,i>1){if(n=arguments[1],!$(n))throw new TypeError(_("invalid argument. Second argument must be a function. Value: `%s`.",n));i>2&&(t=arguments[2])}if(V(e)){if(l=e.length,n){for(a=new this(l),s=a._buffer,p=0,m=0;m<l;m++){if(c=n.call(t,e.get(m),m),Ir(c))s[p]=Mr(c),s[p+1]=Vr(c);else if(Fu(c)&&c.length>=2)s[p]=c[0],s[p+1]=c[1];else throw new TypeError(_("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));p+=2}return a}return new this(e)}if(Ru(e)){if(n){for(l=e.length,e.get&&e.set?f=PB("default"):f=LB("default"),m=0;m<l;m++)if(!Ir(f(e,m))){v=!0;break}if(v){if(!Ji(l))throw new RangeError(_("invalid argument. First argument must have a length which is a multiple of two. Length: `%u`.",l));for(a=new this(l/2),s=a._buffer,m=0;m<l;m++)s[m]=n.call(t,f(e,m),m);return a}for(a=new this(l),s=a._buffer,p=0,m=0;m<l;m++){if(c=n.call(t,f(e,m),m),Ir(c))s[p]=Mr(c),s[p+1]=Vr(c);else if(Fu(c)&&c.length>=2)s[p]=c[0],s[p+1]=c[1];else throw new TypeError(_("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",c));p+=2}return a}return new this(e)}if(Mu(e)&&z3&&$(e[Hr])){if(s=e[Hr](),!$(s.next))throw new TypeError(_("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e));if(n?o=FB(s,n,t):o=$3(s),o instanceof Error)throw o;for(l=o.length/2,a=new this(l),s=a._buffer,m=0;m<l;m++)s[m]=o[m];return a}throw new TypeError(_("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e))});I(N,"of",function(){var e,t;if(!$(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!r6(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);return new this(e)});I(N.prototype,"at",function(e){if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!gr(e))throw new TypeError(_("invalid argument. Must provide an integer. Value: `%s`.",e));if(e<0&&(e+=this._length),!(e<0||e>=this._length))return J(this._buffer,e)});Qi(N.prototype,"buffer",function(){return this._buffer.buffer});Qi(N.prototype,"byteLength",function(){return this._buffer.byteLength});Qi(N.prototype,"byteOffset",function(){return this._buffer.byteOffset});I(N.prototype,"BYTES_PER_ELEMENT",N.BYTES_PER_ELEMENT);I(N.prototype,"copyWithin",function(e,t){if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return arguments.length===2?this._buffer.copyWithin(e*2,t*2):this._buffer.copyWithin(e*2,t*2,arguments[2]*2),this});I(N.prototype,"entries",function(){var e,t,i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return t=this,e=this._buffer,n=this._length,s=-1,o=-2,i={},I(i,"next",f),I(i,"return",l),Hr&&I(i,Hr,v),i;function f(){var c;return s+=1,a||s>=n?{done:!0}:(o+=2,c=new K3(e[o],e[o+1]),{value:[s,c],done:!1})}function l(c){return a=!0,arguments.length?{value:c,done:!0}:{done:!0}}function v(){return t.entries()}});I(N.prototype,"every",function(e,t){var i,n;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(!e.call(t,J(i,n),n,this))return!1;return!0});I(N.prototype,"fill",function(e,t,i){var n,a,s,o,f,l;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Ir(e))throw new TypeError(_("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(n=this._buffer,a=this._length,arguments.length>1){if(!gr(t))throw new TypeError(_("invalid argument. Second argument must be an integer. Value: `%s`.",t));if(t<0&&(t+=a,t<0&&(t=0)),arguments.length>2){if(!gr(i))throw new TypeError(_("invalid argument. Third argument must be an integer. Value: `%s`.",i));i<0&&(i+=a,i<0&&(i=0)),i>a&&(i=a)}else i=a}else t=0,i=a;for(o=Mr(e),f=Vr(e),l=t;l<i;l++)s=2*l,n[s]=o,n[s+1]=f;return this});I(N.prototype,"filter",function(e,t){var i,n,a,s;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=[],a=0;a<this._length;a++)s=J(i,a),e.call(t,s,a,this)&&n.push(s);return new this.constructor(n)});I(N.prototype,"find",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=J(i,n),e.call(t,a,n,this))return a});I(N.prototype,"findIndex",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(a=J(i,n),e.call(t,a,n,this))return n;return-1});I(N.prototype,"findLast",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=J(i,n),e.call(t,a,n,this))return a});I(N.prototype,"findLastIndex",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length-1;n>=0;n--)if(a=J(i,n),e.call(t,a,n,this))return n;return-1});I(N.prototype,"forEach",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)a=J(i,n),e.call(t,a,n,this)});I(N.prototype,"get",function(e){if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Qt(e))throw new TypeError(_("invalid argument. Must provide a nonnegative integer. Value: `%s`.",e));if(!(e>=this._length))return J(this._buffer,e)});Qi(N.prototype,"length",function(){return this._length});I(N.prototype,"includes",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Ir(e))throw new TypeError(_("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!gr(t))throw new TypeError(_("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=Mr(e),s=Vr(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return!0;return!1});I(N.prototype,"indexOf",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Ir(e))throw new TypeError(_("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!gr(t))throw new TypeError(_("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(a=Mr(e),s=Vr(e),i=this._buffer,o=t;o<this._length;o++)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});I(N.prototype,"join",function(e){var t,i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=",";else if(Z3(e))n=e;else throw new TypeError(_("invalid argument. First argument must be a string. Value: `%s`.",e));for(t=[],i=this._buffer,a=0;a<this._length;a++)t.push(J(i,a).toString());return t.join(n)});I(N.prototype,"keys",function(){var e,t,i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return e=this,i=this._length,a=-1,t={},I(t,"next",s),I(t,"return",o),Hr&&I(t,Hr,f),t;function s(){return a+=1,n||a>=i?{done:!0}:{value:a,done:!1}}function o(l){return n=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return e.keys()}});I(N.prototype,"lastIndexOf",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!Ir(e))throw new TypeError(_("invalid argument. First argument must be a complex number. Value: `%s`.",e));if(arguments.length>1){if(!gr(t))throw new TypeError(_("invalid argument. Second argument must be an integer. Value: `%s`.",t));t>=this._length?t=this._length-1:t<0&&(t+=this._length)}else t=this._length-1;for(a=Mr(e),s=Vr(e),i=this._buffer,o=t;o>=0;o--)if(n=2*o,a===i[n]&&s===i[n+1])return o;return-1});I(N.prototype,"map",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(n=this._buffer,a=new this.constructor(this._length),i=a._buffer,s=0;s<this._length;s++)if(o=e.call(t,J(n,s),s,this),Ir(o))i[2*s]=Mr(o),i[2*s+1]=Vr(o);else if(Fu(o)&&o.length===2)i[2*s]=o[0],i[2*s+1]=o[1];else throw new TypeError(_("invalid argument. Callback must return either a two-element array containing real and imaginary components or a complex number. Value: `%s`.",o));return a});I(N.prototype,"reduce",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=0;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=J(i,0),o=1}for(;o<a;o++)s=J(i,o),n=e(n,s,o,this);return n});I(N.prototype,"reduceRight",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,a=this._length,arguments.length>1)n=t,o=a-1;else{if(a===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");n=J(i,a-1),o=a-2}for(;o>=0;o--)s=J(i,o),n=e(n,s,o,this);return n});I(N.prototype,"reverse",function(){var e,t,i,n,a,s;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,e=this._buffer,n=OB(i/2),a=0;a<n;a++)s=i-a-1,t=e[2*a],e[2*a]=e[2*s],e[2*s]=t,t=e[2*a+1],e[2*a+1]=e[2*s+1],e[2*s+1]=t;return this});I(N.prototype,"set",function(e){var t,i,n,a,s,o,f,l,v;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,arguments.length>1){if(i=arguments[1],!Qt(i))throw new TypeError(_("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.",i))}else i=0;if(Ir(e)){if(i>=this._length)throw new RangeError(_("invalid argument. Index argument is out-of-bounds. Value: `%u`.",i));i*=2,n[i]=Mr(e),n[i+1]=Vr(e);return}if(V(e)){if(o=e._length,i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e._buffer,v=n.byteOffset+i*_r,t.buffer===n.buffer&&t.byteOffset<v&&t.byteOffset+t.byteLength>v){for(a=new Sr(t.length),l=0;l<t.length;l++)a[l]=t[l];t=a}for(i*=2,v=0,l=0;l<o;l++)n[i]=t[v],n[i+1]=t[v+1],i+=2,v+=2;return}if(Ru(e)){for(o=e.length,l=0;l<o;l++)if(!Ir(e[l])){s=!0;break}if(s){if(!Ji(o))throw new RangeError(_("invalid argument. Array-like object arguments must have a length which is a multiple of two. Length: `%u`.",o));if(i+o/2>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(t=e,v=n.byteOffset+i*_r,t.buffer===n.buffer&&t.byteOffset<v&&t.byteOffset+t.byteLength>v){for(a=new Sr(o),l=0;l<o;l++)a[l]=t[l];t=a}for(i*=2,o/=2,v=0,l=0;l<o;l++)n[i]=t[v],n[i+1]=t[v+1],i+=2,v+=2;return}if(i+o>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");for(i*=2,l=0;l<o;l++)f=e[l],n[i]=Mr(f),n[i+1]=Vr(f),i+=2;return}throw new TypeError(_("invalid argument. First argument must be either a complex number, an array-like object, or a complex number array. Value: `%s`.",e))});I(N.prototype,"slice",function(e,t){var i,n,a,s,o,f,l;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(o=this._buffer,f=this._length,arguments.length===0)e=0,t=f;else{if(!gr(e))throw new TypeError(_("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=f,e<0&&(e=0)),arguments.length===1)t=f;else{if(!gr(t))throw new TypeError(_("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=f,t<0&&(t=0)):t>f&&(t=f)}}for(e<t?i=t-e:i=0,a=new this.constructor(i),n=a._buffer,l=0;l<i;l++)s=2*(l+e),n[2*l]=o[s],n[2*l+1]=o[s+1];return a});I(N.prototype,"some",function(e,t){var i,n;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(e.call(t,J(i,n),n,this))return!0;return!1});I(N.prototype,"sort",function(e){var t,i,n,a,s;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(J(i,a));for(t.sort(e),a=0;a<n;a++)s=2*a,i[s]=Mr(t[a]),i[s+1]=Vr(t[a]);return this});I(N.prototype,"subarray",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(n=this._buffer,a=this._length,arguments.length===0)e=0,t=a;else{if(!gr(e))throw new TypeError(_("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=a,e<0&&(e=0)),arguments.length===1)t=a;else{if(!gr(t))throw new TypeError(_("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=a,t<0&&(t=0)):t>a&&(t=a)}}return e>=a?(a=0,i=n.byteLength):e>=t?(a=0,i=n.byteOffset+e*_r):(a=t-e,i=n.byteOffset+e*_r),new this.constructor(n.buffer,i,a<0?0:a)});I(N.prototype,"toLocaleString",function(e,t){var i,n,a,s,o;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(arguments.length===0)n=[];else if(Z3(e)||_B(e))n=e;else throw new TypeError(_("invalid argument. First argument must be a string or an array of strings. Value: `%s`.",e));if(arguments.length<2)i={};else if(Mu(t))i=t;else throw new TypeError(_("invalid argument. Options argument must be an object. Value: `%s`.",t));for(s=this._buffer,a=[],o=0;o<this._length;o++)a.push(J(s,o).toLocaleString(n,i));return a.join(",")});I(N.prototype,"toReversed",function(){var e,t,i,n,a,s;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(i=this._length,t=new this.constructor(i),n=this._buffer,e=t._buffer,a=0;a<i;a++)s=i-a-1,e[2*a]=n[2*s],e[2*a+1]=n[2*s+1];return t});I(N.prototype,"toSorted",function(e){var t,i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!$(e))throw new TypeError(_("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=this._length,t=[],a=0;a<n;a++)t.push(J(i,a));return t.sort(e),new N(t)});I(N.prototype,"toString",function(){var e,t,i;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");for(e=[],t=this._buffer,i=0;i<this._length;i++)e.push(J(t,i).toString());return e.join(",")});I(N.prototype,"values",function(){var e,t,i,n,a,s;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");return t=this,a=this._buffer,i=this._length,s=-1,e={},I(e,"next",o),I(e,"return",f),Hr&&I(e,Hr,l),e;function o(){return s+=1,n||s>=i?{done:!0}:{value:J(a,s),done:!1}}function f(v){return n=!0,arguments.length?{value:v,done:!0}:{done:!0}}function l(){return t.values()}});I(N.prototype,"with",function(e,t){var i,n,a;if(!V(this))throw new TypeError("invalid invocation. `this` is not a complex number array.");if(!gr(e))throw new TypeError(_("invalid argument. First argument must be an integer. Value: `%s`.",e));if(a=this._length,e<0&&(e+=a),e<0||e>=a)throw new RangeError(_("invalid argument. Index argument is out-of-bounds. Value: `%s`.",e));if(!Ir(t))throw new TypeError(_("invalid argument. Second argument must be a complex number. Value: `%s`.",t));return n=new this.constructor(this._buffer),i=n._buffer,i[2*e]=Mr(t),i[2*e+1]=Vr(t),n});e6.exports=N});var Zi=u((Hvr,i6)=>{"use strict";var MB=t6();i6.exports=MB});var a6=u((Uvr,n6)=>{"use strict";var VB=it();function CB(r){var e,t;for(e=[];t=r.next(),!t.done;)e.push(VB(t.value));return e}n6.exports=CB});var s6=u((xvr,u6)=>{"use strict";var GB=it();function BB(r,e,t){var i,n,a;for(i=[],a=-1;n=r.next(),!n.done;)a+=1,i.push(GB(e.call(t,n.value,a)));return i}u6.exports=BB});var f6=u((Wvr,o6)=>{"use strict";var jB=it();function HB(r,e){var t,i;for(t=e.length,i=0;i<t;i++)r[i]=jB(e[i]);return r}o6.exports=HB});var h6=u((kvr,g6)=>{"use strict";var Zt=xt().isPrimitive,Vu=nt(),v6=Bi(),Cu=Ct(),z=Z(),Kt=he().isPrimitive,Cr=Kr().isPrimitive,l6=Ye().isPrimitive,UB=ji().primitives,xB=Wt(),Ur=xi(),L=A(),Ki=nr(),zr=Xe(),j=it(),WB=jt(),kB=D(),XB=Ht(),P=R(),c6=a6(),DB=s6(),YB=f6(),Je=zr.BYTES_PER_ELEMENT,p6=xB();function C(r){return typeof r=="object"&&r!==null&&r.constructor.name==="BooleanArray"&&r.BYTES_PER_ELEMENT===Je}function m6(r){return r===O}function O(){var r,e,t,i,n;if(e=arguments.length,!(this instanceof O))return e===0?new O:e===1?new O(arguments[0]):e===2?new O(arguments[0],arguments[1]):new O(arguments[0],arguments[1],arguments[2]);if(e===0)t=new zr(0);else if(e===1)if(n=arguments[0],Zt(n))t=new zr(n);else if(Vu(n))t=YB(new zr(n.length),n);else if(v6(n))t=new zr(n);else if(Cu(n)){if(p6===!1)throw new TypeError(P("invalid argument. Environment lacks Symbol.iterator support. Must provide a length, ArrayBuffer, typed array, or array-like object. Value: `%s`.",n));if(!z(n[Ur]))throw new TypeError(P("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",n));if(t=n[Ur](),!z(t.next))throw new TypeError(P("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",n));t=new zr(c6(t))}else throw new TypeError(P("invalid argument. Must provide a length, ArrayBuffer, typed array, array-like object, or an iterable. Value: `%s`.",n));else{if(t=arguments[0],!v6(t))throw new TypeError(P("invalid argument. First argument must be an ArrayBuffer. Value: `%s`.",t));if(r=arguments[1],!Zt(r))throw new TypeError(P("invalid argument. Byte offset must be a nonnegative integer. Value: `%s`.",r));if(e===2)t=new zr(t,r);else{if(i=arguments[2],!Zt(i))throw new TypeError(P("invalid argument. Length must be a nonnegative integer. Value: `%s`.",i));if(i*Je>t.byteLength-r)throw new RangeError(P("invalid arguments. ArrayBuffer has insufficient capacity. Either decrease the array length or provide a bigger buffer. Minimum capacity: `%u`.",i*Je));t=new zr(t,r,i)}}return L(this,"_buffer",t),L(this,"_length",t.length),this}L(O,"BYTES_PER_ELEMENT",Je);L(O,"name","BooleanArray");L(O,"from",function(e){var t,i,n,a,s,o,f,l,v;if(!z(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!m6(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(i=arguments.length,i>1){if(n=arguments[1],!z(n))throw new TypeError(P("invalid argument. Second argument must be a function. Value: `%s`.",n));i>2&&(t=arguments[2])}if(Vu(e)){if(n){for(l=e.length,e.get&&e.set?f=XB("default"):f=WB("default"),a=new this(l),s=a._buffer,v=0;v<l;v++)s[v]=j(n.call(t,f(e,v),v));return a}return new this(e)}if(Cu(e)&&p6&&z(e[Ur])){if(s=e[Ur](),!z(s.next))throw new TypeError(P("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e));for(n?o=DB(s,n,t):o=c6(s),l=o.length,a=new this(l),s=a._buffer,v=0;v<l;v++)s[v]=o[v];return a}throw new TypeError(P("invalid argument. First argument must be an array-like object or an iterable. Value: `%s`.",e))});L(O,"of",function(){var e,t;if(!z(this))throw new TypeError("invalid invocation. `this` context must be a constructor.");if(!m6(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(e=[],t=0;t<arguments.length;t++)e.push(arguments[t]);return new this(e)});L(O.prototype,"at",function(e){var t,i;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Cr(e))throw new TypeError(P("invalid argument. Must provide an integer. Value: `%s`.",e));if(i=this._length,t=this._buffer,e<0&&(e+=i),!(e<0||e>=i))return j(t[e])});Ki(O.prototype,"buffer",function(){return this._buffer.buffer});Ki(O.prototype,"byteLength",function(){return this._buffer.byteLength});Ki(O.prototype,"byteOffset",function(){return this._buffer.byteOffset});L(O.prototype,"BYTES_PER_ELEMENT",O.BYTES_PER_ELEMENT);L(O.prototype,"copyWithin",function(e,t){if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return arguments.length===2?this._buffer.copyWithin(e,t):this._buffer.copyWithin(e,t,arguments[2]),this});L(O.prototype,"entries",function(){var e,t,i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return e=this,n=this._buffer,i=this._length,s=-1,t={},L(t,"next",o),L(t,"return",f),Ur&&L(t,Ur,l),t;function o(){return s+=1,a||s>=i?{done:!0}:{value:[s,j(n[s])],done:!1}}function f(v){return a=!0,arguments.length?{value:v,done:!0}:{done:!0}}function l(){return e.entries()}});L(O.prototype,"every",function(e,t){var i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(!e.call(t,j(i[n]),n,this))return!1;return!0});L(O.prototype,"fill",function(e,t,i){var n,a,s,o;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Kt(e))throw new TypeError(P("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(n=this._buffer,a=this._length,arguments.length>1){if(!Cr(t))throw new TypeError(P("invalid argument. Second argument must be an integer. Value: `%s`.",t));if(t<0&&(t+=a,t<0&&(t=0)),arguments.length>2){if(!Cr(i))throw new TypeError(P("invalid argument. Third argument must be an integer. Value: `%s`.",i));i<0&&(i+=a,i<0&&(i=0)),i>a&&(i=a)}else i=a}else t=0,i=a;for(e?s=1:s=0,o=t;o<i;o++)n[o]=s;return this});L(O.prototype,"filter",function(e,t){var i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=[],a=0;a<this._length;a++)s=j(i[a]),e.call(t,s,a,this)&&n.push(s);return new this.constructor(n)});L(O.prototype,"find",function(e,t){var i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=0;a<this._length;a++)if(n=j(i[a]),e.call(t,n,a,this))return n});L(O.prototype,"findIndex",function(e,t){var i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=0;a<this._length;a++)if(n=j(i[a]),e.call(t,n,a,this))return a;return-1});L(O.prototype,"findLast",function(e,t){var i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=this._length-1;a>=0;a--)if(n=j(i[a]),e.call(t,n,a,this))return n});L(O.prototype,"findLastIndex",function(e,t){var i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,a=this._length-1;a>=0;a--)if(n=j(i[a]),e.call(t,n,a,this))return a;return-1});L(O.prototype,"forEach",function(e,t){var i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)e.call(t,j(i[n]),n,this)});L(O.prototype,"get",function(e){if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Zt(e))throw new TypeError(P("invalid argument. Must provide a nonnegative integer. Value: `%s`.",e));if(!(e>=this._length))return j(this._buffer[e])});L(O.prototype,"includes",function(e,t){var i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Kt(e))throw new TypeError(P("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(arguments.length>1){if(!Cr(t))throw new TypeError(P("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(i=this._buffer,n=t;n<this._length;n++)if(e===j(i[n]))return!0;return!1});L(O.prototype,"indexOf",function(e,t){var i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Kt(e))throw new TypeError(P("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(arguments.length>1){if(!Cr(t))throw new TypeError(P("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0&&(t+=this._length,t<0&&(t=0))}else t=0;for(i=this._buffer,n=t;n<this._length;n++)if(e===j(i[n]))return n;return-1});L(O.prototype,"join",function(e){var t,i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(arguments.length>0){if(!l6(e))throw new TypeError(P("invalid argument. First argument must be a string. Value: `%s`.",e))}else e=",";for(t=this._buffer,i=[],n=0;n<this._length;n++)t[n]?i.push("true"):i.push("false");return i.join(e)});L(O.prototype,"keys",function(){var e,t,i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return e=this,i=this._length,a=-1,t={},L(t,"next",s),L(t,"return",o),Ur&&L(t,Ur,f),t;function s(){return a+=1,n||a>=i?{done:!0}:{value:a,done:!1}}function o(l){return n=!0,arguments.length?{value:l,done:!0}:{done:!0}}function f(){return e.keys()}});L(O.prototype,"lastIndexOf",function(e,t){var i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Kt(e))throw new TypeError(P("invalid argument. First argument must be a boolean. Value: `%s`.",e));if(arguments.length>1){if(!Cr(t))throw new TypeError(P("invalid argument. Second argument must be an integer. Value: `%s`.",t));t>=this._length?t=this._length-1:t<0&&(t+=this._length)}else t=this._length-1;for(i=this._buffer,n=t;n>=0;n--)if(e===j(i[n]))return n;return-1});Ki(O.prototype,"length",function(){return this._length});L(O.prototype,"map",function(e,t){var i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError("invalid argument. First argument must be a function. Value: `%s`.",e);for(a=this._buffer,n=new this.constructor(this._length),i=n._buffer,s=0;s<this._length;s++)i[s]=j(e.call(t,j(a[s]),s,this));return n});L(O.prototype,"reduce",function(e,t){var i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,n=this._length,arguments.length>1)a=t,s=0;else{if(n===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");a=j(i[0]),s=1}for(;s<n;s++)a=e(a,j(i[s]),s,this);return a});L(O.prototype,"reduceRight",function(e,t){var i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));if(i=this._buffer,n=this._length,arguments.length>1)a=t,s=n-1;else{if(n===0)throw new Error("invalid operation. If not provided an initial value, an array must contain at least one element.");a=j(i[n-1]),s=n-2}for(;s>=0;s--)a=e(a,j(i[s]),s,this);return a});L(O.prototype,"reverse",function(){var e,t,i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(e=this._buffer,i=this._length,n=kB(i/2),a=0;a<n;a++)s=i-a-1,t=e[a],e[a]=e[s],e[s]=t;return this});L(O.prototype,"set",function(e){var t,i,n,a,s,o,f;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(n=this._buffer,arguments.length>1){if(i=arguments[1],!Zt(i))throw new TypeError(P("invalid argument. Index argument must be a nonnegative integer. Value: `%s`.",i))}else i=0;if(Vu(e)){if(s=e.length,i+s>this._length)throw new RangeError("invalid arguments. Target array lacks sufficient storage to accommodate source values.");if(C(e)?t=e._buffer:t=e,f=n.byteOffset+i*Je,t.buffer===n.buffer&&t.byteOffset<f&&t.byteOffset+t.byteLength>f){for(a=new zr(t.length),o=0;o<t.length;o++)a[o]=t[o];t=a}for(o=0;o<s;i++,o++)n[i]=t[o]?1:0;return}if(i>=this._length)throw new RangeError(P("invalid argument. Index argument is out-of-bounds. Value: `%u`.",i));n[i]=e?1:0});L(O.prototype,"slice",function(e,t){var i,n,a,s,o,f;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(s=this._buffer,o=this._length,arguments.length===0)e=0,t=o;else{if(!Cr(e))throw new TypeError(P("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=o,e<0&&(e=0)),arguments.length===1)t=o;else{if(!Cr(t))throw new TypeError(P("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=o,t<0&&(t=0)):t>o&&(t=o)}}for(e<t?i=t-e:i=0,a=new this.constructor(i),n=a._buffer,f=0;f<i;f++)n[f]=s[f+e];return a});L(O.prototype,"some",function(e,t){var i,n;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));for(i=this._buffer,n=0;n<this._length;n++)if(e.call(t,j(i[n]),n,this))return!0;return!1});L(O.prototype,"sort",function(e){var t;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(t=this._buffer,arguments.length===0)return t.sort(),this;if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));return t.sort(i),this;function i(n,a){return e(j(n),j(a))}});L(O.prototype,"subarray",function(e,t){var i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(n=this._buffer,a=this._length,arguments.length===0)e=0,t=a;else{if(!Cr(e))throw new TypeError(P("invalid argument. First argument must be an integer. Value: `%s`.",e));if(e<0&&(e+=a,e<0&&(e=0)),arguments.length===1)t=a;else{if(!Cr(t))throw new TypeError(P("invalid argument. Second argument must be an integer. Value: `%s`.",t));t<0?(t+=a,t<0&&(t=0)):t>a&&(t=a)}}return e>=a?(a=0,i=n.byteLength):e>=t?(a=0,i=n.byteOffset+e*Je):(a=t-e,i=n.byteOffset+e*Je),new this.constructor(n.buffer,i,a<0?0:a)});L(O.prototype,"toLocaleString",function(e,t){var i,n,a,s,o;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(arguments.length===0)n=[];else if(l6(e)||UB(e))n=e;else throw new TypeError(P("invalid argument. First argument must be a string or an array of strings. Value: `%s`.",e));if(arguments.length<2)i={};else if(Cu(t))i=t;else throw new TypeError(P("invalid argument. Options argument must be an object. Value: `%s`.",t));for(s=this._buffer,a=[],o=0;o<this._length;o++)a.push(j(s[o]).toLocaleString(n,i));return a.join(",")});L(O.prototype,"toReversed",function(){var e,t,i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(i=this._length,t=new this.constructor(i),n=this._buffer,e=t._buffer,a=0;a<i;a++)e[a]=n[i-a-1];return t});L(O.prototype,"toSorted",function(e){var t,i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(n=this._length,i=new this.constructor(n),a=this._buffer,t=i._buffer,s=0;s<n;s++)t[s]=a[s];if(arguments.length===0)return t.sort(),i;if(!z(e))throw new TypeError(P("invalid argument. First argument must be a function. Value: `%s`.",e));return t.sort(o),i;function o(f,l){return e(j(f),j(l))}});L(O.prototype,"toString",function(){var e,t,i;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");for(e=[],t=this._buffer,i=0;i<this._length;i++)t[i]?e.push("true"):e.push("false");return e.join(",")});L(O.prototype,"values",function(){var e,t,i,n,a,s;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");return t=this,a=this._buffer,i=this._length,s=-1,e={},L(e,"next",o),L(e,"return",f),Ur&&L(e,Ur,l),e;function o(){return s+=1,n||s>=i?{done:!0}:{value:j(a[s]),done:!1}}function f(v){return n=!0,arguments.length?{value:v,done:!0}:{done:!0}}function l(){return t.values()}});L(O.prototype,"with",function(e,t){var i,n,a;if(!C(this))throw new TypeError("invalid invocation. `this` is not a boolean array.");if(!Cr(e))throw new TypeError(P("invalid argument. First argument must be an integer. Value: `%s`.",e));if(a=this._length,e<0&&(e+=a),e<0||e>=a)throw new RangeError(P("invalid argument. Index argument is out-of-bounds. Value: `%s`.",e));if(!Kt(t))throw new TypeError(P("invalid argument. Second argument must be a boolean. Value: `%s`.",t));return n=new this.constructor(this._buffer),i=n._buffer,t?i[e]=1:i[e]=0,n});g6.exports=O});var $i=u((Xvr,y6)=>{"use strict";var JB=h6();y6.exports=JB});var w6=u((Dvr,q6)=>{"use strict";var QB=dr(),ZB=ke(),KB=pr(),$B=Mi(),zB=Ut(),rj=Vi(),ej=Xe(),tj=Ci(),ij=Gi(),nj=Yi(),aj=Zi(),uj=$i(),sj=[QB,ZB,$B,KB,rj,zB,ij,ej,tj,nj,aj,uj];q6.exports=sj});var d6=u((Yvr,b6)=>{"use strict";var oj=["float64","float32","int32","uint32","int16","uint16","int8","uint8","uint8c","complex64","complex128","bool"];b6.exports=oj});var A6=u((Jvr,_6)=>{"use strict";var fj=Ha(),vj=xe(),lj=ye(),cj=oc(),pj=w6(),E6=d6(),mj=E6.length;function gj(r){var e;if(vj(r))return"generic";if(fj(r))return null;for(e=0;e<mj;e++)if(r instanceof pj[e])return E6[e];return cj[lj(r)]||null}_6.exports=gj});var N6=u((Qvr,T6)=>{"use strict";var hj=A6();T6.exports=hj});var S6=u((Zvr,O6)=>{"use strict";var yj=x1(),qj=jt(),wj=K1(),bj=Ht(),dj=uc(),Ej=N6();function _j(r){var e=Ej(r);return yj(r)?{data:r,dtype:e,accessorProtocol:!0,accessors:[bj(e),dj(e)]}:{data:r,dtype:e,accessorProtocol:!1,accessors:[qj(e),wj(e)]}}O6.exports=_j});var Gu=u((Kvr,I6)=>{"use strict";var Aj=S6();I6.exports=Aj});var Bu=u(($vr,L6)=>{"use strict";function Tj(r,e,t,i,n,a,s){var o,f,l,v,c,m,p;for(o=e.data,f=n.data,v=e.accessors[0],l=n.accessors[1],c=i,m=s,p=0;p<r;p++)l(f,m,v(o,c)),c+=t,m+=a;return n}L6.exports=Tj});var R6=u((zvr,F6)=>{"use strict";var P6=Gu(),Nj=Bu(),ju=8;function Oj(r,e,t,i,n){var a,s,o,f,l,v;if(r<=0)return i;if(o=P6(e),f=P6(i),o.accessorProtocol||f.accessorProtocol)return t<0?a=(1-r)*t:a=0,n<0?s=(1-r)*n:s=0,Nj(r,o,t,a,f,n,s),f.data;if(t===1&&n===1){if(l=r%ju,l>0)for(v=0;v<l;v++)i[v]=e[v];if(r<ju)return i;for(v=l;v<r;v+=ju)i[v]=e[v],i[v+1]=e[v+1],i[v+2]=e[v+2],i[v+3]=e[v+3],i[v+4]=e[v+4],i[v+5]=e[v+5],i[v+6]=e[v+6],i[v+7]=e[v+7];return i}for(t<0?a=(1-r)*t:a=0,n<0?s=(1-r)*n:s=0,v=0;v<r;v++)i[s]=e[a],a+=t,s+=n;return i}F6.exports=Oj});var C6=u((rlr,V6)=>{"use strict";var M6=Gu(),Sj=Bu(),$t=8;function Ij(r,e,t,i,n,a,s){var o,f,l,v,c,m;if(r<=0)return n;if(l=M6(e),v=M6(n),l.accessorProtocol||v.accessorProtocol)return Sj(r,l,t,i,v,a,s),v.data;if(o=i,f=s,t===1&&a===1){if(c=r%$t,c>0)for(m=0;m<c;m++)n[f]=e[o],o+=t,f+=a;if(r<$t)return n;for(m=c;m<r;m+=$t)n[f]=e[o],n[f+1]=e[o+1],n[f+2]=e[o+2],n[f+3]=e[o+3],n[f+4]=e[o+4],n[f+5]=e[o+5],n[f+6]=e[o+6],n[f+7]=e[o+7],o+=$t,f+=$t;return n}for(m=0;m<r;m++)n[f]=e[o],o+=t,f+=a;return n}V6.exports=Ij});var zt=u((elr,B6)=>{"use strict";var Lj=A(),G6=R6(),Pj=C6();Lj(G6,"ndarray",Pj);B6.exports=G6});var H6=u((tlr,j6)=>{"use strict";function Fj(){}j6.exports=Fj});var x6=u((ilr,U6)=>{"use strict";var Rj=H6();function Mj(){return Rj.name==="foo"}U6.exports=Mj});var k6=u((nlr,W6)=>{"use strict";var Vj=x6();W6.exports=Vj});var D6=u((alr,X6)=>{"use strict";var Cj=Z(),Gj=k6(),Bj=R(),jj=Ca().REGEXP,Hj=Gj();function Uj(r){if(Cj(r)===!1)throw new TypeError(Bj("invalid argument. Must provide a function. Value: `%s`.",r));return Hj?r.name:jj.exec(r.toString())[1]}X6.exports=Uj});var J6=u((ulr,Y6)=>{"use strict";var xj=D6();Y6.exports=xj});var Z6=u((slr,Q6)=>{"use strict";var Wj=Gi(),kj=Xe(),Xj=Ci(),Dj=Vi(),Yj=Ut(),Jj=Mi(),Qj=pr(),Zj=ke(),Kj=dr(),$j=[Kj,Zj,Jj,Qj,Dj,Yj,Wj,kj,Xj];Q6.exports=$j});var K6=u((olr,zj)=>{zj.exports=["Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"]});var ig=u((flr,tg)=>{"use strict";var rH=ye(),eH=J6(),rg=Bt(),tH=iu(),iH=dr(),$6=Z6(),z6=K6(),zi=tH()?rg(iH):eg;zi=eH(zi)==="TypedArray"?zi:eg;function eg(){}function nH(r){var e,t;if(typeof r!="object"||r===null)return!1;if(r instanceof zi)return!0;for(t=0;t<$6.length;t++)if(r instanceof $6[t])return!0;for(;r;){for(e=rH(r),t=0;t<z6.length;t++)if(z6[t]===e)return!0;r=rg(r)}return!1}tg.exports=nH});var ag=u((vlr,ng)=>{"use strict";var aH=ig();ng.exports=aH});var sg=u((llr,ug)=>{"use strict";var uH=Yi(),sH=Zi(),oH=[sH,uH];ug.exports=oH});var og=u((clr,fH)=>{fH.exports=["Complex64Array","Complex128Array"]});var cg=u((plr,lg)=>{"use strict";var vH=ye(),lH=Bt(),fg=sg(),vg=og();function cH(r){var e,t;if(typeof r!="object"||r===null)return!1;for(t=0;t<fg.length;t++)if(r instanceof fg[t])return!0;for(;r;){for(e=vH(r),t=0;t<vg.length;t++)if(vg[t]===e)return!0;r=lH(r)}return!1}lg.exports=cH});var mg=u((mlr,pg)=>{"use strict";var pH=cg();pg.exports=pH});var hg=u((glr,gg)=>{"use strict";var mH=$i(),gH=ye();function hH(r){return r instanceof mH||gH(r)==="BooleanArray"}gg.exports=hH});var qg=u((hlr,yg)=>{"use strict";var yH=hg();yg.exports=yH});var bg=u((ylr,wg)=>{"use strict";var qH=Xe();function wH(r,e){return new qH(r.buffer,r.byteOffset+r.BYTES_PER_ELEMENT*e,r.length-e)}wg.exports=wH});var Eg=u((qlr,dg)=>{"use strict";var bH=bg();dg.exports=bH});var Ag=u((wlr,_g)=>{"use strict";var dH=X(),rn=Ii();function EH(){return typeof rn=="function"&&typeof rn("foo")=="symbol"&&dH(rn,"hasInstance")&&typeof rn.hasInstance=="symbol"}_g.exports=EH});var Hu=u((blr,Tg)=>{"use strict";var _H=Ag();Tg.exports=_H});var Og=u((dlr,Ng)=>{"use strict";var AH=Hu(),TH=AH()?Symbol.hasInstance:null;Ng.exports=TH});var Ig=u((Elr,Sg)=>{"use strict";var NH=Og();Sg.exports=NH});var Pg=u((_lr,Lg)=>{"use strict";var OH=Hu(),SH=Ig(),IH=R(),LH=OH();function PH(r,e){if(typeof e!="function"&&!(LH&&typeof e=="object"&&typeof e[SH]=="function"))throw new TypeError(IH("invalid argument. Second argument must be callable. Value: `%s`.",e));return r instanceof e}Lg.exports=PH});var Rg=u((Alr,Fg)=>{"use strict";var FH=Pg();Fg.exports=FH});var Vg=u((Tlr,Mg)=>{"use strict";var RH=Gi(),MH=Xe(),VH=Ci(),CH=Vi(),GH=Ut(),BH=Mi(),jH=pr(),HH=ke(),UH=dr(),xH=Yi(),WH=Zi(),kH=$i(),XH=[[UH,"Float64Array"],[HH,"Float32Array"],[BH,"Int32Array"],[jH,"Uint32Array"],[CH,"Int16Array"],[GH,"Uint16Array"],[RH,"Int8Array"],[MH,"Uint8Array"],[VH,"Uint8ClampedArray"],[xH,"Complex64Array"],[WH,"Complex128Array"],[kH,"BooleanArray"]];Mg.exports=XH});var Gg=u((Nlr,Cg)=>{"use strict";var DH=Rg(),YH=ye(),JH=Bt(),ft=Vg();function QH(r){var e,t;for(t=0;t<ft.length;t++)if(DH(r,ft[t][0]))return ft[t][1];for(;r;){for(e=YH(r),t=0;t<ft.length;t++)if(e===ft[t][1])return ft[t][1];r=JH(r)}}Cg.exports=QH});var jg=u((Olr,Bg)=>{"use strict";var ZH=ag(),KH=mg(),$H=qg(),zH=Wi(),rU=ki(),eU=Eg(),tU=R(),iU=Gg();function nU(r){var e,t,i;if(ZH(r))e=r;else if(KH(r))r.BYTES_PER_ELEMENT===8?e=zH(r,0):e=rU(r,0);else if($H(r))e=eU(r,0);else throw new TypeError(tU("invalid argument. Must provide a typed array. Value: `%s`.",r));for(t={type:iU(r),data:[]},i=0;i<e.length;i++)t.data.push(e[i]);return t}Bg.exports=nU});var hr=u((Slr,Hg)=>{"use strict";var aU=jg();Hg.exports=aU});var Uu=u((Ilr,Ug)=>{"use strict";var uU=at(),sU=D(),oU=uU-1;function fU(){var r=sU(1+oU*Math.random());return r>>>0}Ug.exports=fU});var Qu=u((Llr,$g)=>{"use strict";var re=A(),be=nr(),xg=fr(),xu=X(),vU=vr(),lU=nt(),Wg=We(),cU=he().isPrimitive,kg=za().isPrimitive,Qg=Fi(),Zg=at(),yr=pr(),pU=ut(),Ju=G1(),vt=zt(),mU=hr(),wr=R(),Xg=Uu(),tr=624,Wu=397,Dg=Zg>>>0,gU=19650218,ku=2147483648,Xu=2147483647,hU=1812433253,yU=1664525,qU=1566083941,wU=2636928640,bU=4022730752,dU=2567483615,Du=[0,dU>>>0],Kg=1/(Qg+1),EU=67108864,_U=2147483648,Yu=1,AU=Qg*Kg,en=1,tn=3,de=2,Ee=tr+3,qr=tr+5,ri=tr+6;function Yg(r,e){var t;return e?t="option":t="argument",r.length<ri+1?new RangeError(wr("invalid %s. `state` array has insufficient length.",t)):r[0]!==en?new RangeError(wr("invalid %s. `state` array has an incompatible schema version. Expected: `%s`. Actual: `%s.`",t,en,r[0])):r[1]!==tn?new RangeError(wr("invalid %s. `state` array has an incompatible number of sections. Expected: `%s`. Actual: `%s`.",t,tn,r[1])):r[de]!==tr?new RangeError(wr("invalid %s. `state` array has an incompatible state length. Expected: `%u`. Actual: `%u`.",t,tr,r[de])):r[Ee]!==1?new RangeError(wr("invalid %s. `state` array has an incompatible section length. Expected: `%u`. Actual: `%u`.",t,1,r[Ee])):r[qr]!==r.length-ri?new RangeError(wr("invalid %s. `state` array length is incompatible with seed section length. Expected: `%u`. Actual: `%u`.",t,r.length-ri,r[qr])):null}function Jg(r,e,t){var i;for(r[0]=t>>>0,i=1;i<e;i++)t=r[i-1]>>>0,t=(t^t>>>30)>>>0,r[i]=Ju(t,hU)+i>>>0;return r}function TU(r,e,t,i){var n,a,s,o;for(a=1,s=0,o=pU(e,i);o>0;o--)n=r[a-1]>>>0,n=(n^n>>>30)>>>0,n=Ju(n,yU)>>>0,r[a]=(r[a]>>>0^n)+t[s]+s>>>0,a+=1,s+=1,a>=e&&(r[0]=r[e-1],a=1),s>=i&&(s=0);for(o=e-1;o>0;o--)n=r[a-1]>>>0,n=(n^n>>>30)>>>0,n=Ju(n,qU)>>>0,r[a]=(r[a]>>>0^n)-a>>>0,a+=1,a>=e&&(r[0]=r[e-1],a=1);return r[0]=_U,r}function NU(r){var e,t,i,n;for(n=tr-Wu,t=0;t<n;t++)e=r[t]&ku|r[t+1]&Xu,r[t]=r[t+Wu]^e>>>1^Du[e&Yu];for(i=tr-1;t<i;t++)e=r[t]&ku|r[t+1]&Xu,r[t]=r[t-n]^e>>>1^Du[e&Yu];return e=r[i]&ku|r[0]&Xu,r[i]=r[Wu-1]^e>>>1^Du[e&Yu],r}function OU(r){var e,t,i,n,a,s;if(i={},arguments.length){if(!vU(r))throw new TypeError(wr("invalid argument. Options argument must be an object. Value: `%s`.",r));if(xu(r,"copy")&&(i.copy=r.copy,!cU(r.copy)))throw new TypeError(wr("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",r.copy));if(xu(r,"state")){if(t=r.state,i.state=!0,!Wg(t))throw new TypeError(wr("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",t));if(s=Yg(t,!0),s)throw s;i.copy===!1?e=t:(e=new yr(t.length),vt(t.length,t,1,e,1)),t=new yr(e.buffer,e.byteOffset+(de+1)*e.BYTES_PER_ELEMENT,tr),n=new yr(e.buffer,e.byteOffset+(qr+1)*e.BYTES_PER_ELEMENT,t[qr])}if(n===void 0)if(xu(r,"seed"))if(n=r.seed,i.seed=!0,kg(n)){if(n>Dg)throw new RangeError(wr("invalid option. `%s` option must be a positive integer less than or equal to the maximum unsigned 32-bit integer. Option: `%u`.","seed",n));n>>>=0}else{if(lU(n)===!1||n.length<1)throw new TypeError(wr("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%s`.","seed",n));if(n.length===1){if(n=n[0],!kg(n))throw new TypeError(wr("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%s`.","seed",n));if(n>Dg)throw new RangeError(wr("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%u`.","seed",n));n>>>=0}else a=n.length,e=new yr(ri+a),e[0]=en,e[1]=tn,e[de]=tr,e[Ee]=1,e[Ee+1]=tr,e[qr]=a,vt.ndarray(a,n,1,0,e,1,qr+1),t=new yr(e.buffer,e.byteOffset+(de+1)*e.BYTES_PER_ELEMENT,tr),n=new yr(e.buffer,e.byteOffset+(qr+1)*e.BYTES_PER_ELEMENT,a),t=Jg(t,tr,gU),t=TU(t,tr,n,a)}else n=Xg()>>>0}else n=Xg()>>>0;return t===void 0&&(e=new yr(ri+1),e[0]=en,e[1]=tn,e[de]=tr,e[Ee]=1,e[Ee+1]=tr,e[qr]=1,e[qr+1]=n,t=new yr(e.buffer,e.byteOffset+(de+1)*e.BYTES_PER_ELEMENT,tr),n=new yr(e.buffer,e.byteOffset+(qr+1)*e.BYTES_PER_ELEMENT,1),t=Jg(t,tr,n)),re(y,"NAME","mt19937"),be(y,"seed",o),be(y,"seedLength",f),xg(y,"state",c,m),be(y,"stateLength",l),be(y,"byteLength",v),re(y,"toJSON",p),re(y,"MIN",0),re(y,"MAX",Zg),re(y,"normalized",h),re(h,"NAME",y.NAME),be(h,"seed",o),be(h,"seedLength",f),xg(h,"state",c,m),be(h,"stateLength",l),be(h,"byteLength",v),re(h,"toJSON",p),re(h,"MIN",0),re(h,"MAX",AU),y;function o(){var g=e[qr];return vt(g,n,1,new yr(g),1)}function f(){return e[qr]}function l(){return e.length}function v(){return e.byteLength}function c(){var g=e.length;return vt(g,e,1,new yr(g),1)}function m(g){var q;if(!Wg(g))throw new TypeError(wr("invalid argument. Must provide a Uint32Array. Value: `%s`.",g));if(q=Yg(g,!1),q)throw q;i.copy===!1?i.state&&g.length===e.length?vt(g.length,g,1,e,1):(e=g,i.state=!0):(g.length!==e.length&&(e=new yr(g.length)),vt(g.length,g,1,e,1)),t=new yr(e.buffer,e.byteOffset+(de+1)*e.BYTES_PER_ELEMENT,tr),n=new yr(e.buffer,e.byteOffset+(qr+1)*e.BYTES_PER_ELEMENT,e[qr])}function p(){var g={};return g.type="PRNG",g.name=y.NAME,g.state=mU(e),g.params=[],g}function y(){var g,q;return q=e[Ee+1],q>=tr&&(t=NU(t),q=0),g=t[q],e[Ee+1]=q+1,g^=g>>>11,g^=g<<7&wU,g^=g<<15&bU,g^=g>>>18,g>>>0}function h(){var g=y()>>>5,q=y()>>>6;return(g*EU+q)*Kg}}$g.exports=OU});var rh=u((Plr,zg)=>{"use strict";var SU=Qu(),IU=Uu(),LU=SU({seed:IU()});zg.exports=LU});var xr=u((Flr,th)=>{"use strict";var PU=A(),eh=rh(),FU=Qu();PU(eh,"factory",FU);th.exports=eh});var nh=u((Rlr,ih)=>{"use strict";function RU(r){return Math.abs(r)}ih.exports=RU});var H=u((Mlr,ah)=>{"use strict";var MU=nh();ah.exports=MU});var sh=u((Vlr,uh)=>{"use strict";var VU=Math.ceil;uh.exports=VU});var fh=u((Clr,oh)=>{"use strict";var CU=sh();oh.exports=CU});var lh=u((Glr,vh)=>{"use strict";var GU=D(),BU=fh();function jU(r){return r<0?BU(r):GU(r)}vh.exports=jU});var nn=u((Blr,ch)=>{"use strict";var HU=lh();ch.exports=HU});var _e=u((jlr,ph)=>{"use strict";var UU=1023;ph.exports=UU});var gh=u((Hlr,mh)=>{"use strict";var xU=1023;mh.exports=xU});var yh=u((Ulr,hh)=>{"use strict";var WU=-1023;hh.exports=WU});var wh=u((xlr,qh)=>{"use strict";var kU=-1074;qh.exports=kU});var dh=u((Wlr,bh)=>{"use strict";var XU=Y(),DU=or();function YU(r){return r===XU||r===DU}bh.exports=YU});var Qe=u((klr,Eh)=>{"use strict";var JU=dh();Eh.exports=JU});var Ah=u((Xlr,_h)=>{"use strict";var QU=2147483648;_h.exports=QU});var Ae=u((Dlr,Th)=>{"use strict";var ZU=2147483647;Th.exports=ZU});var Oh=u((Ylr,Nh)=>{"use strict";var KU=Xe(),$U=Ut(),zU={uint16:$U,uint8:KU};Nh.exports=zU});var Ph=u((Jlr,Lh)=>{"use strict";var Sh=Oh(),Ih;function rx(){var r,e;return r=new Sh.uint16(1),r[0]=4660,e=new Sh.uint8(r.buffer),e[0]===52}Ih=rx();Lh.exports=Ih});var Ze=u((Qlr,Fh)=>{"use strict";var ex=Ph();Fh.exports=ex});var Vh=u((Zlr,Mh)=>{"use strict";var tx=Ze(),Rh,Zu,Ku;tx===!0?(Zu=1,Ku=0):(Zu=0,Ku=1);Rh={HIGH:Zu,LOW:Ku};Mh.exports=Rh});var $u=u((Klr,jh)=>{"use strict";var ix=pr(),nx=dr(),Gh=Vh(),Bh=new nx(1),Ch=new ix(Bh.buffer),ax=Gh.HIGH,ux=Gh.LOW;function sx(r,e,t,i){return Bh[0]=r,e[i]=Ch[ax],e[i+t]=Ch[ux],e}jh.exports=sx});var Uh=u(($lr,Hh)=>{"use strict";var ox=$u();function fx(r){return ox(r,[0,0],1,0)}Hh.exports=fx});var an=u((zlr,Wh)=>{"use strict";var vx=A(),xh=Uh(),lx=$u();vx(xh,"assign",lx);Wh.exports=xh});var Xh=u((r1r,kh)=>{"use strict";var cx=Ze(),zu;cx===!0?zu=1:zu=0;kh.exports=zu});var Jh=u((e1r,Yh)=>{"use strict";var px=pr(),mx=dr(),gx=Xh(),Dh=new mx(1),hx=new px(Dh.buffer);function yx(r){return Dh[0]=r,hx[gx]}Yh.exports=yx});var Ar=u((t1r,Qh)=>{"use strict";var qx=Jh();Qh.exports=qx});var $h=u((i1r,Kh)=>{"use strict";var wx=Ze(),Zh,rs,es;wx===!0?(rs=1,es=0):(rs=0,es=1);Zh={HIGH:rs,LOW:es};Kh.exports=Zh});var i4=u((n1r,t4)=>{"use strict";var bx=pr(),dx=dr(),r4=$h(),e4=new dx(1),zh=new bx(e4.buffer),Ex=r4.HIGH,_x=r4.LOW;function Ax(r,e){return zh[Ex]=r,zh[_x]=e,e4[0]}t4.exports=Ax});var ei=u((a1r,n4)=>{"use strict";var Tx=i4();n4.exports=Tx});var u4=u((u1r,a4)=>{"use strict";var Nx=Ah(),Ox=Ae(),Sx=an(),Ix=Ar(),Lx=ei(),ts=[0,0];function Px(r,e){var t,i;return Sx.assign(r,ts,1,0),t=ts[0],t&=Ox,i=Ix(e),i&=Nx,t|=i,Lx(t,ts[1])}a4.exports=Px});var un=u((s1r,s4)=>{"use strict";var Fx=u4();s4.exports=Fx});var lt=u((o1r,o4)=>{"use strict";var Rx=22250738585072014e-324;o4.exports=Rx});var is=u((f1r,f4)=>{"use strict";var Mx=lt(),Vx=Qe(),Cx=F(),Gx=H(),Bx=4503599627370496;function jx(r,e,t,i){return Cx(r)||Vx(r)?(e[i]=r,e[i+t]=0,e):r!==0&&Gx(r)<Mx?(e[i]=r*Bx,e[i+t]=-52,e):(e[i]=r,e[i+t]=0,e)}f4.exports=jx});var l4=u((v1r,v4)=>{"use strict";var Hx=is();function Ux(r){return Hx(r,[0,0],1,0)}v4.exports=Ux});var m4=u((l1r,p4)=>{"use strict";var xx=A(),c4=l4(),Wx=is();xx(c4,"assign",Wx);p4.exports=c4});var ti=u((c1r,g4)=>{"use strict";var kx=2146435072;g4.exports=kx});var y4=u((p1r,h4)=>{"use strict";var Xx=Ar(),Dx=ti(),Yx=_e();function Jx(r){var e=Xx(r);return e=(e&Dx)>>>20,e-Yx|0}h4.exports=Jx});var w4=u((m1r,q4)=>{"use strict";var Qx=y4();q4.exports=Qx});var d4=u((g1r,b4)=>{"use strict";var Zx=Y(),Kx=or(),$x=_e(),zx=gh(),rW=yh(),eW=wh(),tW=F(),iW=Qe(),nW=un(),aW=m4().assign,uW=w4(),sW=an(),oW=ei(),fW=2220446049250313e-31,vW=2148532223,ns=[0,0],as=[0,0];function lW(r,e){var t,i;return e===0||r===0||tW(r)||iW(r)?r:(aW(r,ns,1,0),r=ns[0],e+=ns[1],e+=uW(r),e<eW?nW(0,r):e>zx?r<0?Kx:Zx:(e<=rW?(e+=52,i=fW):i=1,sW.assign(r,as,1,0),t=as[0],t&=vW,t|=e+$x<<20,i*oW(t,as[1])))}b4.exports=lW});var sn=u((h1r,E4)=>{"use strict";var cW=d4();E4.exports=cW});var A4=u((y1r,_4)=>{"use strict";function pW(r){return r===0?.16666666666666602:.16666666666666602+r*(-.0027777777777015593+r*(6613756321437934e-20+r*(-16533902205465252e-22+r*41381367970572385e-24)))}_4.exports=pW});var N4=u((q1r,T4)=>{"use strict";var mW=sn(),gW=A4();function hW(r,e,t){var i,n,a,s;return i=r-e,n=i*i,a=i-n*gW(n),s=1-(e-i*a/(2-a)-r),mW(s,t)}T4.exports=hW});var F4=u((w1r,P4)=>{"use strict";var yW=F(),O4=nn(),qW=or(),S4=Y(),wW=N4(),bW=.6931471803691238,dW=19082149292705877e-26,I4=1.4426950408889634,EW=709.782712893384,_W=-745.1332191019411,L4=1/(1<<28),AW=-L4;function TW(r){var e,t,i;return yW(r)||r===S4?r:r===qW?0:r>EW?S4:r<_W?0:r>AW&&r<L4?1+r:(r<0?i=O4(I4*r-.5):i=O4(I4*r+.5),e=r-i*bW,t=i*dW,wW(e,t,i))}P4.exports=TW});var rr=u((b1r,R4)=>{"use strict";var NW=F4();R4.exports=NW});var V4=u((d1r,M4)=>{"use strict";var OW=Math.sqrt;M4.exports=OW});var ir=u((E1r,C4)=>{"use strict";var SW=V4();C4.exports=SW});var B4=u((_1r,G4)=>{"use strict";var IW=Ze(),us;IW===!0?us=1:us=0;G4.exports=us});var H4=u((A1r,j4)=>{"use strict";var LW=pr(),PW=dr(),FW=B4(),ss=new PW(1),RW=new LW(ss.buffer);function MW(r,e){return ss[0]=r,RW[FW]=e>>>0,ss[0]}j4.exports=MW});var ct=u((T1r,U4)=>{"use strict";var VW=H4();U4.exports=VW});var W4=u((N1r,x4)=>{"use strict";function CW(r){return r===0?.3999999999940942:.3999999999940942+r*(.22222198432149784+r*.15313837699209373)}x4.exports=CW});var X4=u((O1r,k4)=>{"use strict";function GW(r){return r===0?.6666666666666735:.6666666666666735+r*(.2857142874366239+r*(.1818357216161805+r*.14798198605116586))}k4.exports=GW});var Q4=u((S1r,J4)=>{"use strict";var D4=Ar(),BW=ct(),jW=F(),HW=_e(),UW=or(),xW=W4(),WW=X4(),on=.6931471803691238,fn=19082149292705877e-26,kW=0x40000000000000,XW=.3333333333333333,Y4=1048575,DW=2146435072,YW=1048576,JW=1072693248;function QW(r){var e,t,i,n,a,s,o,f,l,v,c,m;return r===0?UW:jW(r)||r<0?NaN:(t=D4(r),a=0,t<YW&&(a-=54,r*=kW,t=D4(r)),t>=DW?r+r:(a+=(t>>20)-HW|0,t&=Y4,f=t+614244&1048576|0,r=BW(r,t|f^JW),a+=f>>20|0,o=r-1,(Y4&2+t)<3?o===0?a===0?0:a*on+a*fn:(s=o*o*(.5-XW*o),a===0?o-s:a*on-(s-a*fn-o)):(v=o/(2+o),m=v*v,f=t-398458|0,c=m*m,l=440401-t|0,n=c*xW(c),i=m*WW(c),f|=l,s=i+n,f>0?(e=.5*o*o,a===0?o-(e-v*(e+s)):a*on-(e-(v*(e+s)+a*fn)-o)):a===0?o-v*(o-s):a*on-(v*(o-s)-a*fn-o))))}J4.exports=QW});var U=u((I1r,Z4)=>{"use strict";var ZW=Q4();Z4.exports=ZW});var r5=u((L1r,z4)=>{"use strict";var KW=ir(),K4=rr(),$W=U(),$4=.00991256303526217;function zW(r,e){var t,i,n;for(i=K4(-.5*e*e),t=[],t.push($4/i),t.push(e),n=2;n<r;n++)t[n]=KW(-2*$W($4/t[n-1]+i)),i=K4(-.5*t[n]*t[n]);return t.push(0),t}z4.exports=zW});var t5=u((P1r,e5)=>{"use strict";function rk(r){var e,t;for(e=[],t=0;t<r.length-1;t++)e.push(r[t+1]/r[t]);return e}e5.exports=rk});var a5=u((F1r,n5)=>{"use strict";var i5=U();function ek(r,e,t){var i,n;do i=i5(r())/e,n=i5(r());while(-2*n<i*i);return t?i-e:e-i}n5.exports=ek});var f5=u((R1r,o5)=>{"use strict";var tk=H(),u5=rr(),ik=r5(),nk=t5(),ak=a5(),uk=128,s5=3.442619855899,Ke=ik(uk,s5),sk=nk(Ke),ok=127;function fk(r,e){return t;function t(){for(var i,n,a,s,o,f,l;;){if(o=2*r()-1,f=e()&ok,tk(o)<sk[f])return o*Ke[f];if(f===0)return ak(r,s5,o<0);if(s=o*Ke[f],a=s*s,l=f+1,i=u5(-.5*(Ke[f]*Ke[f]-a)),n=u5(-.5*(Ke[l]*Ke[l]-a)),n+r()*(i-n)<1)return s}}}o5.exports=fk});var fs=u((M1r,c5)=>{"use strict";var Te=A(),vn=nr(),v5=fr(),vk=Z(),lk=vr(),ck=he().isPrimitive,ln=X(),pk=We(),os=xr().factory,l5=ur(),mk=lr(),gk=D(),hk=at(),yk=hr(),ii=R(),qk=f5();function wk(r){var e,t,i,n;if(n={copy:!0},arguments.length){if(!lk(r))throw new TypeError(ii("invalid argument. Must provide an object. Value: `%s`.",r));if(ln(r,"copy")&&(n.copy=r.copy,!ck(r.copy)))throw new TypeError(ii("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",r.copy));if(ln(r,"prng")){if(!vk(r.prng))throw new TypeError(ii("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else if(ln(r,"state")){if(n.state=r.state,!pk(r.state))throw new TypeError(ii("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",r.state))}else if(ln(r,"seed")&&(n.seed=r.seed,r.seed===void 0))throw new TypeError(ii("invalid option. `%s` option must be either a positive integer less than or equal to the maximum unsigned 32-bit integer or an array-like object containing integer values less than or equal to the maximum unsigned 32-bit integer. Option: `%s`.","seed",r.seed))}return n.state===void 0?e===void 0?(t=os(n),e=t.normalized):(t=os({seed:gk(1+hk*e()),copy:n.copy}),n.seed=null):(t=os(n),e=t.normalized),i=qk(e,t),Te(i,"NAME","improved-ziggurat"),n.seed===null?(Te(i,"seed",null),Te(i,"seedLength",null)):(vn(i,"seed",a),vn(i,"seedLength",s)),r&&r.prng?(v5(i,"state",l5(null),mk),Te(i,"stateLength",null),Te(i,"byteLength",null),Te(i,"toJSON",l5(null))):(v5(i,"state",l,v),vn(i,"stateLength",o),vn(i,"byteLength",f),Te(i,"toJSON",c)),Te(i,"PRNG",e),i;function a(){return t.seed}function s(){return t.seedLength}function o(){return t.stateLength}function f(){return t.byteLength}function l(){return t.state}function v(m){t.state=m}function c(){var m={};return m.type="PRNG",m.name=i.NAME,m.state=yk(t.state),m.params=[],m}}c5.exports=wk});var m5=u((V1r,p5)=>{"use strict";var bk=fs(),dk=bk();p5.exports=dk});var ni=u((C1r,h5)=>{"use strict";var Ek=A(),g5=m5(),_k=fs();Ek(g5,"factory",_k);h5.exports=g5});var vs=u((G1r,y5)=>{"use strict";var Ak=br().isPrimitive;function Tk(r){return Ak(r)&&r>0}y5.exports=Tk});var ls=u((B1r,q5)=>{"use strict";var Nk=br().isObject;function Ok(r){return Nk(r)&&r.valueOf()>0}q5.exports=Ok});var b5=u((j1r,w5)=>{"use strict";var Sk=vs(),Ik=ls();function Lk(r){return Sk(r)||Ik(r)}w5.exports=Lk});var Ne=u((H1r,E5)=>{"use strict";var d5=A(),cs=b5(),Pk=vs(),Fk=ls();d5(cs,"isPrimitive",Pk);d5(cs,"isObject",Fk);E5.exports=cs});var ps=u((U1r,_5)=>{"use strict";var Rk=br().isPrimitive,Mk=F();function Vk(r){return Rk(r)&&Mk(r)}_5.exports=Vk});var ms=u((x1r,A5)=>{"use strict";var Ck=br().isObject,Gk=F();function Bk(r){return Ck(r)&&Gk(r.valueOf())}A5.exports=Bk});var N5=u((W1r,T5)=>{"use strict";var jk=ps(),Hk=ms();function Uk(r){return jk(r)||Hk(r)}T5.exports=Uk});var pt=u((k1r,S5)=>{"use strict";var O5=A(),gs=N5(),xk=ps(),Wk=ms();O5(gs,"isPrimitive",xk);O5(gs,"isObject",Wk);S5.exports=gs});var P5=u((X1r,L5)=>{"use strict";var kk=br().isPrimitive,Xk=Ne().isPrimitive,I5=R(),Dk=pt();function Yk(r,e){return!kk(r)||Dk(r)?new TypeError(I5("invalid argument. First argument must be a number and not NaN. Value: `%s`.",r)):Xk(e)?null:new TypeError(I5("invalid argument. Second argument must be a positive number. Value: `%s`.",e))}L5.exports=Yk});var R5=u((D1r,F5)=>{"use strict";function Jk(r,e,t){return e+t*r()}F5.exports=Jk});var hs=u((Y1r,U5)=>{"use strict";var Oe=A(),cn=nr(),M5=fr(),V5=vr(),C5=Z(),G5=X(),B5=ur(),Qk=lr(),mt=ni().factory,j5=F(),Zk=hr(),pn=R(),Kk=P5(),H5=R5();function $k(){var r,e,t,i,n,a,s;if(arguments.length===0)e=mt();else if(arguments.length===1){if(t=arguments[0],!V5(t))throw new TypeError(pn("invalid argument. Options argument must be an object. Value: `%s`.",t));if(G5(t,"prng")){if(!C5(t.prng))throw new TypeError(pn("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));e=mt({prng:t.prng})}else e=mt(t)}else{if(s=arguments[0],r=arguments[1],a=Kk(s,r),a)throw a;if(arguments.length>2){if(t=arguments[2],!V5(t))throw new TypeError(pn("invalid argument. Options argument must be an object. Value: `%s`.",t));if(G5(t,"prng")){if(!C5(t.prng))throw new TypeError(pn("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));e=mt({prng:t.prng})}else e=mt(t)}else e=mt()}return s===void 0?n=h:n=y,i=e.PRNG,Oe(n,"NAME","normal"),t&&t.prng?(Oe(n,"seed",null),Oe(n,"seedLength",null),M5(n,"state",B5(null),Qk),Oe(n,"stateLength",null),Oe(n,"byteLength",null),Oe(n,"toJSON",B5(null))):(cn(n,"seed",o),cn(n,"seedLength",f),M5(n,"state",c,m),cn(n,"stateLength",l),cn(n,"byteLength",v),Oe(n,"toJSON",p)),Oe(n,"PRNG",i),n;function o(){return i.seed}function f(){return i.seedLength}function l(){return i.stateLength}function v(){return i.byteLength}function c(){return i.state}function m(g){i.state=g}function p(){var g={};return g.type="PRNG",g.name=n.NAME,g.state=Zk(i.state),s===void 0?g.params=[]:g.params=[s,r],g}function y(){return H5(e,s,r)}function h(g,q){return j5(g)||j5(q)||q<=0?NaN:H5(e,g,q)}}U5.exports=$k});var W5=u((J1r,x5)=>{"use strict";var zk=hs(),rX=zk();x5.exports=rX});var D5=u((Q1r,X5)=>{"use strict";var eX=A(),k5=W5(),tX=hs();eX(k5,"factory",tX);X5.exports=k5});var J5=u((Z1r,Y5)=>{"use strict";var iX=D();function nX(r){return iX(r)===r&&r>0}Y5.exports=nX});var Z5=u((K1r,Q5)=>{"use strict";var aX=J5();Q5.exports=aX});var $5=u(($1r,K5)=>{"use strict";function uX(r){return r>=0&&r<=1}K5.exports=uX});var r8=u((z1r,z5)=>{"use strict";var sX=$5();z5.exports=sX});var ys=u((rcr,e8)=>{"use strict";var oX=br().isPrimitive;function fX(r){return oX(r)&&r>=0&&r<=1}e8.exports=fX});var qs=u((ecr,t8)=>{"use strict";var vX=br().isObject;function lX(r){return vX(r)&&r.valueOf()>=0&&r.valueOf()<=1}t8.exports=lX});var n8=u((tcr,i8)=>{"use strict";var cX=ys(),pX=qs();function mX(r){return cX(r)||pX(r)}i8.exports=mX});var s8=u((icr,u8)=>{"use strict";var a8=A(),ws=n8(),gX=ys(),hX=qs();a8(ws,"isPrimitive",gX);a8(ws,"isObject",hX);u8.exports=ws});var v8=u((ncr,f8)=>{"use strict";var yX=za().isPrimitive,qX=s8().isPrimitive,o8=R();function wX(r,e){return yX(r)?qX(e)?null:new TypeError(o8("invalid argument. Second argument must be a probability. Value: `%s`.",e)):new TypeError(o8("invalid argument. First argument must be a positive integer. Value: `%s`.",e))}f8.exports=wX});var c8=u((acr,l8)=>{"use strict";function bX(r,e,t){var i=0,n;for(n=0;n<e;n++)r()<=t&&(i+=1);return i}l8.exports=bX});var m8=u((ucr,p8)=>{"use strict";var dX=F();function EX(r){return r===0||dX(r)?r:r<0?-1:1}p8.exports=EX});var bs=u((scr,g8)=>{"use strict";var _X=m8();g8.exports=_X});var q8=u((ocr,y8)=>{"use strict";var h8=Hi();function AX(r){return r>0?h8(r-1):h8(r+1)}y8.exports=AX});var mn=u((fcr,w8)=>{"use strict";var TX=q8();w8.exports=TX});var d8=u((vcr,b8)=>{"use strict";var NX=Ze(),ds;NX===!0?ds=0:ds=1;b8.exports=ds});var _8=u((lcr,E8)=>{"use strict";var OX=pr(),SX=dr(),IX=d8(),Es=new SX(1),LX=new OX(Es.buffer);function PX(r,e){return Es[0]=r,LX[IX]=e>>>0,Es[0]}E8.exports=PX});var gt=u((ccr,A8)=>{"use strict";var FX=_8();A8.exports=FX});var N8=u((pcr,T8)=>{"use strict";function RX(r){return r|0}T8.exports=RX});var _s=u((mcr,O8)=>{"use strict";var MX=N8();O8.exports=MX});var L8=u((gcr,I8)=>{"use strict";var S8=mn(),VX=un(),CX=or(),gn=Y();function GX(r,e){return e===CX?gn:e===gn?0:e>0?S8(e)?r:0:S8(e)?VX(gn,r):gn}I8.exports=GX});var F8=u((hcr,P8)=>{"use strict";var BX=Ae(),jX=Ar(),HX=1072693247,hn=1e300,yn=1e-300;function UX(r,e){var t,i;return i=jX(r),t=i&BX,t<=HX?e<0?hn*hn:yn*yn:e>0?hn*hn:yn*yn}P8.exports=UX});var V8=u((ycr,M8)=>{"use strict";var xX=H(),R8=Y();function WX(r,e){return r===-1?(r-r)/(r-r):r===1?1:xX(r)<1==(e===R8)?0:R8}M8.exports=WX});var As=u((qcr,C8)=>{"use strict";var kX=20;C8.exports=kX});var B8=u((wcr,G8)=>{"use strict";function XX(r){return r===0?.5999999999999946:.5999999999999946+r*(.4285714285785502+r*(.33333332981837743+r*(.272728123808534+r*(.23066074577556175+r*.20697501780033842))))}G8.exports=XX});var x8=u((bcr,U8)=>{"use strict";var DX=Ar(),qn=gt(),j8=ct(),YX=_e(),JX=As(),QX=B8(),ZX=1048575,H8=1048576,KX=1072693248,$X=536870912,zX=524288,rD=9007199254740992,eD=.9617966939259756,tD=.9617967009544373,iD=-7028461650952758e-24,nD=[1,1.5],aD=[0,.5849624872207642],uD=[0,1350039202129749e-23];function sD(r,e,t){var i,n,a,s,o,f,l,v,c,m,p,y,h,g,q,b,w,x,d,B,Q,G;return B=0,t<H8&&(e*=rD,B-=53,t=DX(e)),B+=(t>>JX)-YX|0,Q=t&ZX|0,t=Q|KX|0,Q<=235662?G=0:Q<767610?G=1:(G=0,B+=1,t-=H8),e=j8(e,t),v=nD[G],x=e-v,d=1/(e+v),n=x*d,s=qn(n,0),i=(t>>1|$X)+zX,i+=G<<18,f=j8(0,i),l=e-(f-v),o=d*(x-s*f-s*l),a=n*n,w=a*a*QX(a),w+=o*(s+n),a=s*s,f=3+a+w,f=qn(f,0),l=w-(f-3-a),x=s*f,d=o*f+l*n,m=x+d,m=qn(m,0),p=d-(m-x),y=tD*m,h=iD*m+p*eD+uD[G],c=aD[G],b=B,g=y+h+c+b,g=qn(g,0),q=h-(g-b-c-y),r[0]=g,r[1]=q,r}U8.exports=sD});var k8=u((dcr,W8)=>{"use strict";function oD(r){return r===0?.5:.5+r*(-.3333333333333333+r*.25)}W8.exports=oD});var D8=u((Ecr,X8)=>{"use strict";var fD=gt(),vD=k8(),lD=1.4426950408889634,cD=1.4426950216293335,pD=19259629911266175e-24;function mD(r,e){var t,i,n,a,s,o;return n=e-1,a=n*n*vD(n),s=cD*n,o=n*pD-a*lD,i=s+o,i=fD(i,0),t=o-(i-s),r[0]=i,r[1]=t,r}X8.exports=mD});var J8=u((_cr,Y8)=>{"use strict";var gD=.6931471805599453;Y8.exports=gD});var Ts=u((Acr,Q8)=>{"use strict";var hD=1048575;Q8.exports=hD});var K8=u((Tcr,Z8)=>{"use strict";function yD(r){return r===0?.16666666666666602:.16666666666666602+r*(-.0027777777777015593+r*(6613756321437934e-20+r*(-16533902205465252e-22+r*41381367970572385e-24)))}Z8.exports=yD});var ny=u((Ncr,iy)=>{"use strict";var qD=Ar(),$8=ct(),wD=gt(),bD=_s(),dD=sn(),ED=J8(),z8=_e(),ry=Ae(),ey=Ts(),ai=As(),_D=K8(),ty=1048576,AD=1071644672,TD=.6931471824645996,ND=-1904654299957768e-24;function OD(r,e,t){var i,n,a,s,o,f,l,v,c,m,p;return m=r&ry|0,p=(m>>ai)-z8|0,c=0,m>AD&&(c=r+(ty>>p+1)>>>0,p=((c&ry)>>ai)-z8|0,i=(c&~(ey>>p))>>>0,a=$8(0,i),c=(c&ey|ty)>>ai-p>>>0,r<0&&(c=-c),e-=a),a=t+e,a=wD(a,0),o=a*TD,f=(t-(a-e))*ED+a*ND,v=o+f,l=f-(v-o),a=v*v,n=v-a*_D(a),s=v*n/(n-2)-(l+v*l),v=1-(s-v),r=qD(v),r=bD(r),r+=c<<ai>>>0,r>>ai<=0?v=dD(v,c):v=$8(v,r),v}iy.exports=OD});var gy=u((Ocr,my)=>{"use strict";var ay=F(),uy=mn(),sy=Qe(),SD=cr(),oy=ir(),ID=H(),Ns=an(),LD=gt(),fy=_s(),PD=or(),FD=Y(),Os=Ae(),RD=L8(),MD=F8(),VD=V8(),CD=x8(),GD=D8(),BD=ny(),jD=1072693247,HD=1105199104,UD=1139802112,vy=1083179008,xD=1072693248,WD=1083231232,kD=3230714880,ly=31,Se=1e300,Ie=1e-300,XD=8008566259537294e-32,ee=[0,0],cy=[0,0];function py(r,e){var t,i,n,a,s,o,f,l,v,c,m,p,y,h,g,q;if(ay(r)||ay(e))return NaN;if(Ns.assign(e,ee,1,0),o=ee[0],f=ee[1],f===0){if(e===0)return 1;if(e===1)return r;if(e===-1)return 1/r;if(e===.5)return oy(r);if(e===-.5)return 1/oy(r);if(e===2)return r*r;if(e===3)return r*r*r;if(e===4)return r*=r,r*r;if(sy(e))return VD(r,e)}if(Ns.assign(r,ee,1,0),a=ee[0],s=ee[1],s===0){if(a===0)return RD(r,e);if(r===1)return 1;if(r===-1&&uy(e))return-1;if(sy(r))return r===PD?py(-0,-e):e<0?0:FD}if(r<0&&SD(e)===!1)return(r-r)/(r-r);if(n=ID(r),t=a&Os|0,i=o&Os|0,l=a>>>ly|0,v=o>>>ly|0,l&&uy(e)?l=-1:l=1,i>HD){if(i>UD)return MD(r,e);if(t<jD)return v===1?l*Se*Se:l*Ie*Ie;if(t>xD)return v===0?l*Se*Se:l*Ie*Ie;y=GD(cy,n)}else y=CD(cy,n,t);if(c=LD(e,0),p=(e-c)*y[0]+e*y[1],m=c*y[0],h=p+m,Ns.assign(h,ee,1,0),g=fy(ee[0]),q=fy(ee[1]),g>=vy){if((g-vy|q)!==0||p+XD>h-m)return l*Se*Se}else if((g&Os)>=WD&&((g-kD|q)!==0||p<=h-m))return l*Ie*Ie;return h=BD(g,m,p),l*h}my.exports=py});var W=u((Scr,hy)=>{"use strict";var DD=gy();hy.exports=DD});var qy=u((Icr,yy)=>{"use strict";var YD=W(),JD=1/12,QD=1/360,ZD=1/1260;function KD(r){var e;switch(r){case 0:return .08106146679532726;case 1:return .04134069595540929;case 2:return .02767792568499834;case 3:return .02079067210376509;case 4:return .01664469118982119;case 5:return .01387612882307075;case 6:return .01189670994589177;case 7:return .01041126526197209;case 8:return .009255462182712733;case 9:return .00833056343336287;default:return r+=1,e=YD(r,2),(JD-(QD-ZD/e)/e)/r}}yy.exports=KD});var by=u((Lcr,wy)=>{"use strict";var Ss=D(),$D=bs(),zD=ir(),Is=H(),wn=U(),bn=qy(),rY=1/6;function eY(r,e,t){var i,n,a,s,o,f,l,v,c,m,p,y,h,g,q,b,w,x,d,B,Q,G,Aa,Br,sr,Ni;for(B=Ss((e+1)*t),l=e-B+1,Q=1-t,G=t/Q,v=(e+1)*G,s=e*t*Q,a=zD(s),g=1.15+2.53*a,h=-.0873+.0248*g+.01*t,q=e*t+.5,i=(2.83+5.1/g)*a,y=.92-4.2/g,n=.86*y,w=(B+.5)*wn((B+1)/(G*l)),w+=bn(B)+bn(e-B);;){if(sr=r(),sr<=n)return Br=sr/y-.43,G=Br*(2*h/(.5-Is(Br))+g)+q,Ss(G);if(sr>=y?Br=r()-.5:(Br=sr/y-.93,Br=$D(Br)*.5-Br,sr=y*r()),c=.5-Is(Br),d=Ss(Br*(2*h/c+g)+q),!(d<0||d>e))if(sr=sr*i/(h/(c*c)+g),m=Is(d-B),m>15){if(sr=wn(sr),o=m/s,f=(m/3+.625)*m,f+=rY,f/=s,o*=f+.5,Aa=-(m*m)/(2*s),sr<Aa-o||sr<=Aa+o&&(p=e-d+1,Ni=w+(e+1)*wn(l/p),Ni+=(d+.5)*wn(p*G/(d+1)),Ni+=-(bn(d)+bn(e-d)),sr<=Ni))return d}else{if(b=1,B<d)for(x=B;x<=d;x++)b*=v/x-G;else if(B>d)for(x=d;x<=B;x++)sr*=v/x-G;if(sr<=b)return d}}}wy.exports=eY});var _y=u((Pcr,Ey)=>{"use strict";var tY=c8(),iY=by();function dy(r,e,t){return t>.5?e-dy(r,e,1-t):e*t<10?tY(r,e,t):iY(r,e,t)}Ey.exports=dy});var Ls=u((Fcr,Py)=>{"use strict";var te=A(),dn=nr(),Ay=fr(),Ty=vr(),Ny=Z(),Oy=X(),Sy=ur(),nY=lr(),Iy=F(),aY=Z5(),uY=r8(),En=xr().factory,sY=hr(),_n=R(),oY=v8(),Ly=_y();function fY(){var r,e,t,i,n,a;if(arguments.length===0)e=En();else if(arguments.length===1){if(r=arguments[0],!Ty(r))throw new TypeError(_n("invalid argument. Options argument must be an object. Value: `%s`.",r));if(Oy(r,"prng")){if(!Ny(r.prng))throw new TypeError(_n("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=En(r)}else{if(n=arguments[0],a=arguments[1],i=oY(n,a),i)throw i;if(arguments.length>2){if(r=arguments[2],!Ty(r))throw new TypeError(_n("invalid argument. Options argument must be an object. Value: `%s`.",r));if(Oy(r,"prng")){if(!Ny(r.prng))throw new TypeError(_n("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=En(r)}else e=En()}return n===void 0?t=y:t=p,te(t,"NAME","binomial"),r&&r.prng?(te(t,"seed",null),te(t,"seedLength",null),Ay(t,"state",Sy(null),nY),te(t,"stateLength",null),te(t,"byteLength",null),te(t,"toJSON",Sy(null)),te(t,"PRNG",e)):(dn(t,"seed",s),dn(t,"seedLength",o),Ay(t,"state",v,c),dn(t,"stateLength",f),dn(t,"byteLength",l),te(t,"toJSON",m),te(t,"PRNG",e),e=e.normalized),t;function s(){return e.seed}function o(){return e.seedLength}function f(){return e.stateLength}function l(){return e.byteLength}function v(){return e.state}function c(h){e.state=h}function m(){var h={};return h.type="PRNG",h.name=t.NAME,h.state=sY(e.state),n===void 0?h.params=[]:h.params=[n,a],h}function p(){return Ly(e,n,a)}function y(h,g){return Iy(h)||Iy(g)||!aY(h)||!uY(g)?NaN:Ly(e,h,g)}}Py.exports=fY});var Ry=u((Rcr,Fy)=>{"use strict";var vY=Ls(),lY=vY();Fy.exports=lY});var Cy=u((Mcr,Vy)=>{"use strict";var cY=A(),My=Ry(),pY=Ls();cY(My,"factory",pY);Vy.exports=My});var By=u((Vcr,Gy)=>{"use strict";var mY=D();function gY(r){return mY(r)===r&&r>=0}Gy.exports=gY});var Hy=u((Ccr,jy)=>{"use strict";var hY=By();jy.exports=hY});var xy=u((Gcr,Uy)=>{"use strict";var Ps=xt().isPrimitive,ui=R();function yY(r,e,t){return Ps(r)?Ps(e)?Ps(t)?t>r?new RangeError(ui("invalid argument. Third argument must be less than or equal to the first argument. Value: `%u`.",t)):e>r?new RangeError(ui("invalid argument. Second argument must be less than or equal to the first argument. Value: `%u`.",e)):null:new TypeError(ui("invalid argument. Third argument must be a nonnegative integer. Value: `%s`.",t)):new TypeError(ui("invalid argument. Second argument must be a nonnegative integer. Value: `%s`.",e)):new TypeError(ui("invalid argument. First argument must be a nonnegative integer. Value: `%s`.",r))}Uy.exports=yY});var ky=u((Bcr,Wy)=>{"use strict";var qY=or();function wY(r){return r===0&&1/r===qY}Wy.exports=wY});var Fs=u((jcr,Xy)=>{"use strict";var bY=ky();Xy.exports=bY});var Yy=u((Hcr,Dy)=>{"use strict";function dY(r){return r===0?.0416666666666666:.0416666666666666+r*(-.001388888888887411+r*2480158728947673e-20)}Dy.exports=dY});var Qy=u((Ucr,Jy)=>{"use strict";function EY(r){return r===0?-27557314351390663e-23:-27557314351390663e-23+r*(2087572321298175e-24+r*-11359647557788195e-27)}Jy.exports=EY});var Ky=u((xcr,Zy)=>{"use strict";var _Y=Yy(),AY=Qy();function TY(r,e){var t,i,n,a;return a=r*r,n=a*a,i=a*_Y(a),i+=n*n*AY(a),t=.5*a,n=1-t,n+(1-n-t+(a*i-r*e))}Zy.exports=TY});var Rs=u((Wcr,$y)=>{"use strict";var NY=Ky();$y.exports=NY});var e7=u((kcr,r7)=>{"use strict";var zy=-.16666666666666632,OY=.00833333333332249,SY=-.0001984126982985795,IY=27557313707070068e-22,LY=-25050760253406863e-24,PY=158969099521155e-24;function FY(r,e){var t,i,n,a;return a=r*r,n=a*a,t=OY+a*(SY+a*IY)+a*n*(LY+a*PY),i=a*r,e===0?r+i*(zy+a*t):r-(a*(.5*e-i*t)-e-i*zy)}r7.exports=FY});var Ms=u((Xcr,t7)=>{"use strict";var RY=e7();t7.exports=RY});var n7=u((Dcr,i7)=>{"use strict";var MY=Ze(),Vs;MY===!0?Vs=0:Vs=1;i7.exports=Vs});var s7=u((Ycr,u7)=>{"use strict";var VY=pr(),CY=dr(),GY=n7(),a7=new CY(1),BY=new VY(a7.buffer);function jY(r){return a7[0]=r,BY[GY]}u7.exports=jY});var f7=u((Jcr,o7)=>{"use strict";var HY=s7();o7.exports=HY});var l7=u((Qcr,v7)=>{"use strict";function UY(r,e){var t,i;for(t=[],i=0;i<e;i++)t.push(r);return t}v7.exports=UY});var p7=u((Zcr,c7)=>{"use strict";var xY=l7();c7.exports=xY});var g7=u((Kcr,m7)=>{"use strict";var WY=p7();function kY(r){return WY(0,r)}m7.exports=kY});var y7=u(($cr,h7)=>{"use strict";var XY=g7();h7.exports=XY});var E7=u((zcr,d7)=>{"use strict";var DY=D(),An=sn(),On=y7(),w7=[10680707,7228996,1387004,2578385,16069853,12639074,9804092,4427841,16666979,11263675,12935607,2387514,4345298,14681673,3074569,13734428,16653803,1880361,10960616,8533493,3062596,8710556,7349940,6258241,3772886,3769171,3798172,8675211,12450088,3874808,9961438,366607,15675153,9132554,7151469,3571407,2607881,12013382,4155038,6285869,7677882,13102053,15825725,473591,9065106,15363067,6271263,9264392,5636912,4652155,7056368,13614112,10155062,1944035,9527646,15080200,6658437,6231200,6832269,16767104,5075751,3212806,1398474,7579849,6349435,12618859],YY=[1.570796251296997,7549789415861596e-23,5390302529957765e-30,3282003415807913e-37,1270655753080676e-44,12293330898111133e-52,27337005381646456e-60,21674168387780482e-67],Cs=16777216,Gs=5960464477539063e-23,Tn=On(20),q7=On(20),Nn=On(20),ar=On(20);function b7(r,e,t,i,n,a,s,o,f){var l,v,c,m,p,y,h,g,q;for(m=a,q=i[t],g=t,p=0;g>0;p++)v=Gs*q|0,ar[p]=q-Cs*v|0,q=i[g-1]+v,g-=1;if(q=An(q,n),q-=8*DY(q*.125),h=q|0,q-=h,c=0,n>0?(p=ar[t-1]>>24-n,h+=p,ar[t-1]-=p<<24-n,c=ar[t-1]>>23-n):n===0?c=ar[t-1]>>23:q>=.5&&(c=2),c>0){for(h+=1,l=0,p=0;p<t;p++)g=ar[p],l===0?g!==0&&(l=1,ar[p]=16777216-g):ar[p]=16777215-g;if(n>0)switch(n){case 1:ar[t-1]&=8388607;break;case 2:ar[t-1]&=4194303;break}c===2&&(q=1-q,l!==0&&(q-=An(1,n)))}if(q===0){for(g=0,p=t-1;p>=a;p--)g|=ar[p];if(g===0){for(y=1;ar[a-y]===0;y++);for(p=t+1;p<=t+y;p++){for(f[o+p]=w7[s+p],v=0,g=0;g<=o;g++)v+=r[g]*f[o+(p-g)];i[p]=v}return t+=y,b7(r,e,t,i,n,a,s,o,f)}for(t-=1,n-=24;ar[t]===0;)t-=1,n-=24}else q=An(q,-n),q>=Cs?(v=Gs*q|0,ar[t]=q-Cs*v|0,t+=1,n+=24,ar[t]=v):ar[t]=q|0;for(v=An(1,n),p=t;p>=0;p--)i[p]=v*ar[p],v*=Gs;for(p=t;p>=0;p--){for(v=0,y=0;y<=m&&y<=t-p;y++)v+=YY[y]*i[p+y];Nn[t-p]=v}for(v=0,p=t;p>=0;p--)v+=Nn[p];for(c===0?e[0]=v:e[0]=-v,v=Nn[0]-v,p=1;p<=t;p++)v+=Nn[p];return c===0?e[1]=v:e[1]=-v,h&7}function JY(r,e,t,i){var n,a,s,o,f,l,v,c,m;for(a=4,o=i-1,s=(t-3)/24|0,s<0&&(s=0),l=t-24*(s+1),c=s-o,m=o+a,v=0;v<=m;v++)c<0?Tn[v]=0:Tn[v]=w7[c],c+=1;for(v=0;v<=a;v++){for(n=0,c=0;c<=o;c++)n+=r[c]*Tn[o+(v-c)];q7[v]=n}return f=a,b7(r,e,f,q7,l,a,s,o,Tn)}d7.exports=JY});var A7=u((rpr,_7)=>{"use strict";var QY=Math.round;_7.exports=QY});var N7=u((epr,T7)=>{"use strict";var ZY=A7();T7.exports=ZY});var L7=u((tpr,I7)=>{"use strict";var KY=N7(),O7=Ar(),$Y=.6366197723675814,zY=1.5707963267341256,rJ=6077100506506192e-26,eJ=6077100506303966e-26,tJ=20222662487959506e-37,iJ=20222662487111665e-37,nJ=84784276603689e-45,S7=2047;function aJ(r,e,t){var i,n,a,s,o,f,l;return n=KY(r*$Y),s=r-n*zY,o=n*rJ,l=e>>20|0,t[0]=s-o,i=O7(t[0]),f=l-(i>>20&S7),f>16&&(a=s,o=n*eJ,s=a-o,o=n*tJ-(a-s-o),t[0]=s-o,i=O7(t[0]),f=l-(i>>20&S7),f>49&&(a=s,o=n*iJ,s=a-o,o=n*nJ-(a-s-o),t[0]=s-o)),t[1]=s-t[0]-o,n}I7.exports=aJ});var F7=u((ipr,P7)=>{"use strict";var uJ=Ae(),sJ=ti(),oJ=Ts(),fJ=Ar(),vJ=f7(),lJ=ei(),cJ=E7(),Sn=L7(),pJ=0,mJ=16777216,Le=1.5707963267341256,$e=6077100506506192e-26,In=2*$e,Ln=3*$e,Pn=4*$e,gJ=598523,hJ=1072243195,yJ=1073928572,qJ=1074752122,wJ=1074977148,bJ=1075183036,dJ=1075388923,EJ=1075594811,_J=1094263291,si=[0,0,0],oi=[0,0];function AJ(r,e){var t,i,n,a,s,o,f,l;if(n=fJ(r)|0,a=n&uJ|0,a<=hJ)return e[0]=r,e[1]=0,0;if(a<=qJ)return(a&oJ)===gJ?Sn(r,a,e):a<=yJ?n>0?(l=r-Le,e[0]=l-$e,e[1]=l-e[0]-$e,1):(l=r+Le,e[0]=l+$e,e[1]=l-e[0]+$e,-1):n>0?(l=r-2*Le,e[0]=l-In,e[1]=l-e[0]-In,2):(l=r+2*Le,e[0]=l+In,e[1]=l-e[0]+In,-2);if(a<=EJ)return a<=bJ?a===wJ?Sn(r,a,e):n>0?(l=r-3*Le,e[0]=l-Ln,e[1]=l-e[0]-Ln,3):(l=r+3*Le,e[0]=l+Ln,e[1]=l-e[0]+Ln,-3):a===dJ?Sn(r,a,e):n>0?(l=r-4*Le,e[0]=l-Pn,e[1]=l-e[0]-Pn,4):(l=r+4*Le,e[0]=l+Pn,e[1]=l-e[0]+Pn,-4);if(a<_J)return Sn(r,a,e);if(a>=sJ)return e[0]=NaN,e[1]=NaN,0;for(t=vJ(r),i=(a>>20)-1046,l=lJ(a-(i<<20|0),t),o=0;o<2;o++)si[o]=l|0,l=(l-si[o])*mJ;for(si[2]=l,s=3;si[s-1]===pJ;)s-=1;return f=cJ(si,oi,i,s,1),n<0?(e[0]=-oi[0],e[1]=-oi[1],-f):(e[0]=oi[0],e[1]=oi[1],f)}P7.exports=AJ});var Bs=u((npr,R7)=>{"use strict";var TJ=F7();R7.exports=TJ});var C7=u((apr,V7)=>{"use strict";var NJ=Ae(),OJ=ti(),SJ=Ar(),M7=Rs(),js=Ms(),IJ=Bs(),LJ=1072243195,PJ=1045430272,ie=[0,0];function FJ(r){var e,t;if(e=SJ(r),e&=NJ,e<=LJ)return e<PJ?r:js(r,0);if(e>=OJ)return NaN;switch(t=IJ(r,ie),t&3){case 0:return js(ie[0],ie[1]);case 1:return M7(ie[0],ie[1]);case 2:return-js(ie[0],ie[1]);default:return-M7(ie[0],ie[1])}}V7.exports=FJ});var Hs=u((upr,G7)=>{"use strict";var RJ=C7();G7.exports=RJ});var ht=u((spr,B7)=>{"use strict";var MJ=3.141592653589793;B7.exports=MJ});var Us=u((opr,j7)=>{"use strict";var VJ=2.5066282746310007;j7.exports=VJ});var U7=u((fpr,H7)=>{"use strict";function CJ(r){return r===0?.08333333333334822:.08333333333334822+r*(.0034722222160545866+r*(-.0026813261780578124+r*(-.00022954996161337813+r*.0007873113957930937)))}H7.exports=CJ});var k7=u((vpr,W7)=>{"use strict";var GJ=Us(),x7=W(),BJ=rr(),jJ=U7(),HJ=143.01608;function UJ(r){var e,t,i;return e=1/r,e=1+e*jJ(e),t=BJ(r),r>HJ?(i=x7(r,.5*r-.25),t=i*(i/t)):t=x7(r,r-.5)/t,GJ*t*e}W7.exports=UJ});var D7=u((lpr,X7)=>{"use strict";var xJ=.5772156649015329;X7.exports=xJ});var J7=u((cpr,Y7)=>{"use strict";var WJ=D7();function kJ(r,e){return e/((1+WJ*r)*r)}Y7.exports=kJ});var Z7=u((ppr,Q7)=>{"use strict";function XJ(r){var e,t,i;return r===0?1:(r<0?e=-r:e=r,e<=1?(t=1+r*(.4942148268014971+r*(.20744822764843598+r*(.04763678004571372+r*(.010421379756176158+r*(.0011913514700658638+r*(.00016011952247675185+r*0)))))),i=1+r*(.0714304917030273+r*(-.23459179571824335+r*(.035823639860549865+r*(.011813978522206043+r*(-.004456419138517973+r*(.0005396055804933034+r*-23158187332412014e-21))))))):(r=1/r,t=0+r*(.00016011952247675185+r*(.0011913514700658638+r*(.010421379756176158+r*(.04763678004571372+r*(.20744822764843598+r*(.4942148268014971+r*1)))))),i=-23158187332412014e-21+r*(.0005396055804933034+r*(-.004456419138517973+r*(.011813978522206043+r*(.035823639860549865+r*(-.23459179571824335+r*(.0714304917030273+r*1))))))),t/i)}Q7.exports=XJ});var n9=u((mpr,i9)=>{"use strict";var DJ=F(),YJ=cr(),JJ=Fs(),K7=H(),QJ=D(),ZJ=Hs(),$7=Y(),z7=or(),r9=ht(),e9=k7(),t9=J7(),KJ=Z7();function $J(r){var e,t,i,n;if(YJ(r)&&r<0||r===z7||DJ(r))return NaN;if(r===0)return JJ(r)?z7:$7;if(r>171.61447887182297)return $7;if(r<-170.5674972726612)return 0;if(t=K7(r),t>33)return r>=0?e9(r):(i=QJ(t),(i&1)===0?e=-1:e=1,n=t-i,n>.5&&(i+=1,n=t-i),n=t*ZJ(r9*n),e*r9/(K7(n)*e9(t)));for(n=1;r>=3;)r-=1,n*=r;for(;r<0;){if(r>-1e-9)return t9(r,n);n/=r,r+=1}for(;r<2;){if(r<1e-9)return t9(r,n);n/=r,r+=1}return r===2?n:(r-=2,n*KJ(r))}i9.exports=$J});var Pe=u((gpr,a9)=>{"use strict";var zJ=n9();a9.exports=zJ});var fi=u((hpr,u9)=>{"use strict";var rQ=170;u9.exports=rQ});var s9=u((ypr,eQ)=>{eQ.exports=[1,1,2,6,24,120,720,5040,40320,362880,3628800,39916800,479001600,6227020800,87178291200,1307674368e3,20922789888e3,355687428096e3,6402373705728e3,121645100408832e3,243290200817664e4,5109094217170944e4,11240007277776077e5,2585201673888498e7,6204484017332394e8,15511210043330986e9,40329146112660565e10,10888869450418352e12,30488834461171387e13,8841761993739702e15,26525285981219107e16,8222838654177922e18,2631308369336935e20,8683317618811886e21,29523279903960416e22,10333147966386145e24,37199332678990125e25,13763753091226346e27,5230226174666011e29,20397882081197444e30,8159152832478977e32,3345252661316381e34,140500611775288e37,6041526306337383e37,2658271574788449e39,11962222086548019e40,5502622159812089e42,25862324151116818e43,12413915592536073e45,6082818640342675e47,30414093201713376e48,15511187532873822e50,8065817517094388e52,42748832840600255e53,2308436973392414e56,12696403353658276e57,7109985878048635e59,40526919504877214e60,23505613312828785e62,13868311854568984e64,832098711274139e67,5075802138772248e68,3146997326038794e70,198260831540444e73,12688693218588417e73,8247650592082472e75,5443449390774431e77,3647111091818868e79,24800355424368305e80,1711224524281413e83,11978571669969892e84,8504785885678623e86,61234458376886085e87,44701154615126844e89,3307885441519386e92,248091408113954e95,18854947016660504e95,14518309202828587e97,11324281178206297e99,8946182130782976e101,7156945704626381e103,5797126020747368e105,4753643337012842e107,3945523969720659e109,3314240134565353e111,281710411438055e114,24227095383672734e114,2107757298379528e117,18548264225739844e118,1650795516090846e121,14857159644817615e122,1352001527678403e125,12438414054641308e126,11567725070816416e128,1087366156656743e131,1032997848823906e133,9916779348709496e134,9619275968248212e136,9426890448883248e138,9332621544394415e140,9332621544394415e142,942594775983836e145,9614466715035127e146,990290071648618e149,10299016745145628e150,1081396758240291e153,11462805637347084e154,1226520203196138e157,1324641819451829e159,14438595832024937e160,1588245541522743e163,17629525510902446e164,1974506857221074e167,22311927486598138e168,25435597334721877e170,2925093693493016e173,3393108684451898e175,3969937160808721e177,4684525849754291e179,5574585761207606e181,6689502913449127e183,8094298525273444e185,9875044200833601e187,1214630436702533e190,1506141741511141e192,1882677176888926e194,2372173242880047e196,30126600184576594e197,3856204823625804e200,4974504222477287e202,6466855489220474e204,847158069087882e207,11182486511960043e208,14872707060906857e210,19929427461615188e212,26904727073180504e214,3659042881952549e217,5012888748274992e219,6917786472619489e221,9615723196941089e223,13462012475717526e225,1898143759076171e228,2695364137888163e230,3854370717180073e232,55502938327393044e233,8047926057471992e236,11749972043909107e238,1727245890454639e241,25563239178728654e242,380892263763057e246,5713383956445855e247,862720977423324e250,13113358856834524e251,20063439050956823e253,30897696138473508e255,4789142901463394e258,7471062926282894e260,11729568794264145e262,1853271869493735e265,29467022724950384e266,47147236359920616e268,7590705053947219e271,12296942187394494e273,20044015765453026e275,3287218585534296e278,5423910666131589e280,9003691705778438e282,1503616514864999e285,25260757449731984e286,4269068009004705e289,7257415615307999e291]});var f9=u((qpr,o9)=>{"use strict";var tQ=F(),iQ=cr(),nQ=Pe(),aQ=Y(),uQ=fi(),sQ=s9();function oQ(r){return tQ(r)?NaN:iQ(r)?r<0?NaN:r<=uQ?sQ[r]:aQ:nQ(r+1)}o9.exports=oQ});var Fn=u((wpr,v9)=>{"use strict";var fQ=f9();v9.exports=fQ});var c9=u((bpr,l9)=>{"use strict";var Fe=Fn();function vQ(r,e,t,i){var n,a,s;for(i<t?(n=Fe(t)*Fe(e+t-i)/(Fe(e+t)*Fe(t-i)),s=0):(n=Fe(e)*Fe(i)/(Fe(i-t)*Fe(e+t)),s=i-t),a=r();a>n;)a-=n,n*=(e-s)*(i-s)/((s+1)*(t-i+1+s)),s+=1;return s}l9.exports=vQ});var m9=u((dpr,p9)=>{"use strict";var Rn=c9();function lQ(r,e,t,i){var n,a,s,o;return i>e/2?(s=e-i,2*t<=e?(n=t,a=e-t,o=Rn(r,n,a,s),t-o):(a=t,n=e-t,o=Rn(r,n,a,s),i-e+t+o)):(s=i,2*t<=e?(n=t,a=e-t,o=Rn(r,n,a,s),o):(n=e-t,a=t,o=Rn(r,n,a,s),i-o))}p9.exports=lQ});var Ws=u((Epr,E9)=>{"use strict";var ne=A(),Mn=nr(),g9=fr(),h9=vr(),y9=Z(),q9=X(),w9=ur(),cQ=lr(),Vn=xr().factory,xs=Hy(),b9=Y(),pQ=hr(),Cn=R(),mQ=xy(),d9=m9();function gQ(){var r,e,t,i,n,a,s;if(arguments.length===0)e=Vn();else if(arguments.length===1){if(r=arguments[0],!h9(r))throw new TypeError(Cn("invalid argument. Options argument must be an object. Value: `%s`.",r));if(q9(r,"prng")){if(!y9(r.prng))throw new TypeError(Cn("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=Vn(r)}else{if(n=arguments[0],a=arguments[1],s=arguments[2],i=mQ(n,a,s),i)throw i;if(arguments.length>3){if(r=arguments[3],!h9(r))throw new TypeError(Cn("invalid argument. Options argument must be an object. Value: `%s`.",r));if(q9(r,"prng")){if(!y9(r.prng))throw new TypeError(Cn("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=Vn(r)}else e=Vn()}return n===void 0?t=h:t=y,ne(t,"NAME","hypergeometric"),r&&r.prng?(ne(t,"seed",null),ne(t,"seedLength",null),g9(t,"state",w9(null),cQ),ne(t,"stateLength",null),ne(t,"byteLength",null),ne(t,"toJSON",w9(null)),ne(t,"PRNG",e)):(Mn(t,"seed",o),Mn(t,"seedLength",f),g9(t,"state",c,m),Mn(t,"stateLength",l),Mn(t,"byteLength",v),ne(t,"toJSON",p),ne(t,"PRNG",e),e=e.normalized),t;function o(){return e.seed}function f(){return e.seedLength}function l(){return e.stateLength}function v(){return e.byteLength}function c(){return e.state}function m(g){e.state=g}function p(){var g={};return g.type="PRNG",g.name=t.NAME,g.state=pQ(e.state),n===void 0?g.params=[]:g.params=[n,a,s],g}function y(){return d9(e,n,a,s)}function h(g,q,b){return g===b9||q===b9||!xs(g)||!xs(q)||!xs(b)||b>g?NaN:d9(e,g,q,b)}}E9.exports=gQ});var A9=u((_pr,_9)=>{"use strict";var hQ=Ws(),yQ=hQ();_9.exports=yQ});var O9=u((Apr,N9)=>{"use strict";var qQ=A(),T9=A9(),wQ=Ws();qQ(T9,"factory",wQ);N9.exports=T9});var I9=u((Tpr,S9)=>{"use strict";var bQ=rr();function dQ(r,e){for(var t=r(),i=1;t>bQ(-e);)i+=1,t*=r();return i-1}S9.exports=dQ});var P9=u((Npr,L9)=>{"use strict";var EQ=D();function _Q(r){return EQ(r)===r&&r<0}L9.exports=_Q});var R9=u((Opr,F9)=>{"use strict";var AQ=P9();F9.exports=AQ});var C9=u((Spr,V9)=>{"use strict";var TQ=Ar(),ks=Rs(),M9=Ms(),NQ=Bs(),OQ=Ae(),SQ=ti(),ae=[0,0],IQ=1072243195,LQ=1044381696;function PQ(r){var e,t;if(e=TQ(r),e&=OQ,e<=IQ)return e<LQ?1:ks(r,0);if(e>=SQ)return NaN;switch(t=NQ(r,ae),t&3){case 0:return ks(ae[0],ae[1]);case 1:return-M9(ae[0],ae[1]);case 2:return-ks(ae[0],ae[1]);default:return M9(ae[0],ae[1])}}V9.exports=PQ});var B9=u((Ipr,G9)=>{"use strict";var FQ=C9();G9.exports=FQ});var U9=u((Lpr,H9)=>{"use strict";var RQ=F(),MQ=Qe(),j9=B9(),Xs=Hs(),VQ=H(),vi=un(),li=ht();function CQ(r){var e,t;return RQ(r)?NaN:MQ(r)?NaN:(t=r%2,e=VQ(t),e===0||e===1?vi(0,t):e<.25?Xs(li*t):e<.75?(e=.5-e,vi(j9(li*e),t)):e<1.25?(t=vi(1,t)-t,Xs(li*t)):e<1.75?(e-=1.5,-vi(j9(li*e),t)):(t-=vi(2,t),Xs(li*t)))}H9.exports=CQ});var W9=u((Ppr,x9)=>{"use strict";var GQ=U9();x9.exports=GQ});var X9=u((Fpr,k9)=>{"use strict";function BQ(r){return r===0?.06735230105312927:.06735230105312927+r*(.007385550860814029+r*(.0011927076318336207+r*(.00022086279071390839+r*25214456545125733e-21)))}k9.exports=BQ});var Y9=u((Rpr,D9)=>{"use strict";function jQ(r){return r===0?.020580808432516733:.020580808432516733+r*(.0028905138367341563+r*(.0005100697921535113+r*(.00010801156724758394+r*44864094961891516e-21)))}D9.exports=jQ});var Q9=u((Mpr,J9)=>{"use strict";function HQ(r){return r===0?1.3920053346762105:1.3920053346762105+r*(.7219355475671381+r*(.17193386563280308+r*(.01864591917156529+r*(.0007779424963818936+r*7326684307446256e-21))))}J9.exports=HQ});var K9=u((Vpr,Z9)=>{"use strict";function UQ(r){return r===0?.21498241596060885:.21498241596060885+r*(.325778796408931+r*(.14635047265246445+r*(.02664227030336386+r*(.0018402845140733772+r*3194753265841009e-20))))}Z9.exports=UQ});var z9=u((Cpr,$9)=>{"use strict";function xQ(r){return r===0?-.032788541075985965:-.032788541075985965+r*(.006100538702462913+r*(-.0014034646998923284+r*.00031563207090362595))}$9.exports=xQ});var eq=u((Gpr,rq)=>{"use strict";function WQ(r){return r===0?.01797067508118204:.01797067508118204+r*(-.0036845201678113826+r*(.000881081882437654+r*-.00031275416837512086))}rq.exports=WQ});var iq=u((Bpr,tq)=>{"use strict";function kQ(r){return r===0?-.010314224129834144:-.010314224129834144+r*(.0022596478090061247+r*(-.0005385953053567405+r*.0003355291926355191))}tq.exports=kQ});var aq=u((jpr,nq)=>{"use strict";function XQ(r){return r===0?.6328270640250934:.6328270640250934+r*(1.4549225013723477+r*(.9777175279633727+r*(.22896372806469245+r*.013381091853678766)))}nq.exports=XQ});var sq=u((Hpr,uq)=>{"use strict";function DQ(r){return r===0?2.4559779371304113:2.4559779371304113+r*(2.128489763798934+r*(.7692851504566728+r*(.10422264559336913+r*.003217092422824239)))}uq.exports=DQ});var fq=u((Upr,oq)=>{"use strict";function YQ(r){return r===0?.08333333333333297:.08333333333333297+r*(-.0027777777772877554+r*(.0007936505586430196+r*(-.00059518755745034+r*(.0008363399189962821+r*-.0016309293409657527))))}oq.exports=YQ});var cq=u((xpr,lq)=>{"use strict";var JQ=F(),QQ=Qe(),ZQ=H(),yt=U(),KQ=nn(),$Q=W9(),zQ=ht(),Ds=Y(),rZ=X9(),eZ=Y9(),tZ=Q9(),iZ=K9(),nZ=z9(),aZ=eq(),uZ=iq(),sZ=aq(),oZ=sq(),fZ=fq(),vZ=.07721566490153287,lZ=.3224670334241136,cZ=1,pZ=-.07721566490153287,mZ=.48383612272381005,gZ=-.1475877229945939,hZ=.06462494023913339,yZ=-.07721566490153287,qZ=1,wZ=.4189385332046727,Gn=1.4616321449683622,bZ=4503599627370496,dZ=72057594037927940,EZ=13877787807814457e-33,vq=1.4616321449683622,_Z=-.12148629053584961,AZ=-3638676997039505e-33;function TZ(r){var e,t,i,n,a,s,o,f,l,v,c,m,p;if(JQ(r)||QQ(r))return r;if(r===0)return Ds;if(r<0?(e=!0,r=-r):e=!1,r<EZ)return-yt(r);if(e){if(r>=bZ||(l=$Q(r),l===0))return Ds;t=yt(zQ/ZQ(l*r))}if(r===1||r===2)return 0;if(r<2)switch(r<=.9?(p=-yt(r),r>=Gn-1+.27?(c=1-r,i=0):r>=Gn-1-.27?(c=r-(vq-1),i=1):(c=r,i=2)):(p=0,r>=Gn+.27?(c=2-r,i=0):r>=Gn-.27?(c=r-vq,i=1):(c=r-1,i=2)),i){case 0:m=c*c,s=vZ+m*rZ(m),a=m*(lZ+m*eZ(m)),o=c*s+a,p+=o-.5*c;break;case 1:m=c*c,v=m*c,s=mZ+v*nZ(v),a=gZ+v*aZ(v),n=hZ+v*uZ(v),o=m*s-(AZ-v*(a+c*n)),p+=_Z+o;break;case 2:s=c*(yZ+c*sZ(c)),a=qZ+c*oZ(c),p+=-.5*c+s/a;break}else if(r<8)switch(i=KQ(r),c=r-i,o=c*(pZ+c*iZ(c)),f=cZ+c*tZ(c),p=.5*c+o/f,m=1,i){case 7:m*=c+6;case 6:m*=c+5;case 5:m*=c+4;case 4:m*=c+3;case 3:m*=c+2,p+=yt(m)}else r<dZ?(l=yt(r),m=1/r,c=m*m,v=wZ+m*fZ(c),p=(r-.5)*(l-1)+v):p=r*(yt(r)-1);return e&&(p=t-p),p}lq.exports=TZ});var ci=u((Wpr,pq)=>{"use strict";var NZ=cq();pq.exports=NZ});var gq=u((kpr,mq)=>{"use strict";var OZ=R9(),SZ=ci();function IZ(r){return OZ(r)?NaN:SZ(r+1)}mq.exports=IZ});var yq=u((Xpr,hq)=>{"use strict";var LZ=gq();hq.exports=LZ});var wq=u((Dpr,qq)=>{"use strict";var PZ=.9189385332046728;qq.exports=PZ});var _q=u((Ypr,Eq)=>{"use strict";var FZ=yq(),bq=D(),RZ=bs(),MZ=ir(),dq=H(),Bn=U(),VZ=wq(),CZ=1/12,GZ=1/360;function BZ(r,e){var t,i,n,a,s,o,f,l,v,c;for(t=MZ(e),f=2.53*t+.931,o=.02483*f-.059,i=1.1328/(f-3.4)+1.1239,s=-3.6224/(f-2)+.9277,n=.86*s;;){if(c=r(),c<=n)return v=c/s-.43,v*=2*o/(.5-dq(v))+f,v+=e+.445,bq(v);if(c>=s?v=r()-.5:(v=c/s-.93,v=RZ(v)*.5-v,c=s*r()),a=.5-dq(v),(a>=.013||a>=c)&&(l=bq((2*o/a+f)*v+e+.445),c*=i/(o/(a*a)+f),v=(l+.5)*Bn(e/l),v+=-e-VZ+l,v-=(CZ-GZ/(l*l))/l,l>=10&&v>=Bn(c*t)||(v=l*Bn(e)-e-FZ(l),l>=0&&l<=9&&v>=Bn(c))))return l}}Eq.exports=BZ});var Tq=u((Jpr,Aq)=>{"use strict";var jZ=I9(),HZ=_q();function UZ(r,e){return e<30?jZ(r,e):HZ(r,e)}Aq.exports=UZ});var Ys=u((Qpr,Fq)=>{"use strict";var ue=A(),jn=nr(),Nq=fr(),xZ=Ne().isPrimitive,Oq=vr(),Sq=Z(),Iq=X(),Lq=ur(),WZ=lr(),Hn=xr().factory,kZ=F(),XZ=hr(),Un=R(),Pq=Tq();function DZ(){var r,e,t,i;if(arguments.length===0)t=Hn();else if(arguments.length===1&&Oq(arguments[0]))if(e=arguments[0],Iq(e,"prng")){if(!Sq(e.prng))throw new TypeError(Un("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=Hn(e);else{if(r=arguments[0],!xZ(r))throw new TypeError(Un("invalid argument. First argument must be a positive number. Value: `%s`.",r));if(arguments.length>1){if(e=arguments[1],!Oq(e))throw new TypeError(Un("invalid argument. Options argument must be an object. Value: `%s`.",e));if(Iq(e,"prng")){if(!Sq(e.prng))throw new TypeError(Un("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=Hn(e)}else t=Hn()}return r===void 0?i=m:i=c,ue(i,"NAME","poisson"),e&&e.prng?(ue(i,"seed",null),ue(i,"seedLength",null),Nq(i,"state",Lq(null),WZ),ue(i,"stateLength",null),ue(i,"byteLength",null),ue(i,"toJSON",Lq(null)),ue(i,"PRNG",t)):(jn(i,"seed",n),jn(i,"seedLength",a),Nq(i,"state",f,l),jn(i,"stateLength",s),jn(i,"byteLength",o),ue(i,"toJSON",v),ue(i,"PRNG",t),t=t.normalized),i;function n(){return t.seed}function a(){return t.seedLength}function s(){return t.stateLength}function o(){return t.byteLength}function f(){return t.state}function l(p){t.state=p}function v(){var p={};return p.type="PRNG",p.name=i.NAME,p.state=XZ(t.state),r===void 0?p.params=[]:p.params=[r],p}function c(){return Pq(t,r)}function m(p){return kZ(p)||p<=0?NaN:Pq(t,p)}}Fq.exports=DZ});var Mq=u((Zpr,Rq)=>{"use strict";var YZ=Ys(),JZ=YZ();Rq.exports=JZ});var Gq=u((Kpr,Cq)=>{"use strict";var QZ=A(),Vq=Mq(),ZZ=Ys();QZ(Vq,"factory",ZZ);Cq.exports=Vq});var jq=u(($pr,Bq)=>{"use strict";var KZ=Z(),$Z=KZ(Object.assign);Bq.exports=$Z});var Uq=u((zpr,Hq)=>{"use strict";var zZ=Object.assign;Hq.exports=zZ});var xn=u((r2r,xq)=>{"use strict";function rK(r){return Object.keys(Object(r))}xq.exports=rK});var kq=u((e2r,Wq)=>{"use strict";var eK=xn();function tK(){return(eK(arguments)||"").length!==2}function iK(){return tK(1,2)}Wq.exports=iK});var Dq=u((t2r,Xq)=>{"use strict";var nK=typeof Object.keys<"u";Xq.exports=nK});var Js=u((i2r,Yq)=>{"use strict";var aK=er();function uK(r){return aK(r)==="[object Arguments]"}Yq.exports=uK});var Zq=u((n2r,Qq)=>{"use strict";var sK=Js(),Jq;function oK(){return sK(arguments)}Jq=oK();Qq.exports=Jq});var Qs=u((a2r,Kq)=>{"use strict";var fK=Object.prototype.propertyIsEnumerable;Kq.exports=fK});var rw=u((u2r,zq)=>{"use strict";var vK=Qs(),$q;function lK(){return!vK.call("beep","0")}$q=lK();zq.exports=$q});var tw=u((s2r,ew)=>{"use strict";var cK=Ye(),pK=pt().isPrimitive,mK=Kr().isPrimitive,gK=Qs(),hK=rw();function yK(r,e){var t;return r==null?!1:(t=gK.call(r,e),!t&&hK&&cK(r)?(e=+e,!pK(e)&&mK(e)&&e>=0&&e<r.length):t)}ew.exports=yK});var pi=u((o2r,iw)=>{"use strict";var qK=tw();iw.exports=qK});var aw=u((f2r,nw)=>{"use strict";var wK=X(),bK=pi(),dK=xe(),EK=cr(),_K=at();function AK(r){return r!==null&&typeof r=="object"&&!dK(r)&&typeof r.length=="number"&&EK(r.length)&&r.length>=0&&r.length<=_K&&wK(r,"callee")&&!bK(r,"callee")}nw.exports=AK});var Ks=u((v2r,uw)=>{"use strict";var TK=Zq(),NK=Js(),OK=aw(),Zs;TK?Zs=NK:Zs=OK;uw.exports=Zs});var fw=u((l2r,ow)=>{"use strict";var SK=Ks(),sw=xn(),IK=Array.prototype.slice;function LK(r){return SK(r)?sw(IK.call(r)):sw(r)}ow.exports=LK});var lw=u((c2r,vw)=>{"use strict";var PK=pi(),FK=lr(),RK=PK(FK,"prototype");vw.exports=RK});var pw=u((p2r,cw)=>{"use strict";var MK=pi(),VK={toString:null},CK=!MK(VK,"toString");cw.exports=CK});var yw=u((m2r,hw)=>{"use strict";var mw=pt(),GK=nt(),BK=Ye().isPrimitive,jK=Kr().isPrimitive,gw=R();function HK(r,e,t){var i,n;if(!GK(r)&&!BK(r))throw new TypeError(gw("invalid argument. First argument must be an array-like object. Value: `%s`.",r));if(i=r.length,i===0)return-1;if(arguments.length===3){if(!jK(t))throw new TypeError(gw("invalid argument. Third argument must be an integer. Value: `%s`.",t));if(t>=0){if(t>=i)return-1;n=t}else n=i+t,n<0&&(n=0)}else n=0;if(mw(e)){for(;n<i;n++)if(mw(r[n]))return n}else for(;n<i;n++)if(r[n]===e)return n;return-1}hw.exports=HK});var ww=u((g2r,qw)=>{"use strict";var UK=yw();qw.exports=UK});var $s=u((h2r,bw)=>{"use strict";function xK(r){return r.constructor&&r.constructor.prototype===r}bw.exports=xK});var dw=u((y2r,WK)=>{WK.exports=["console","external","frame","frameElement","frames","innerHeight","innerWidth","outerHeight","outerWidth","pageXOffset","pageYOffset","parent","scrollLeft","scrollTop","scrollX","scrollY","self","webkitIndexedDB","webkitStorageInfo","window"]});var _w=u((q2r,Ew)=>{"use strict";var kK=typeof window>"u"?void 0:window;Ew.exports=kK});var Ow=u((w2r,Nw)=>{"use strict";var XK=X(),DK=ww(),Aw=Ua(),YK=$s(),JK=dw(),qt=_w(),Tw;function QK(){var r;if(Aw(qt)==="undefined")return!1;for(r in qt)try{DK(JK,r)===-1&&XK(qt,r)&&qt[r]!==null&&Aw(qt[r])==="object"&&YK(qt[r])}catch{return!0}return!1}Tw=QK();Nw.exports=Tw});var Iw=u((b2r,Sw)=>{"use strict";var ZK=typeof window<"u";Sw.exports=ZK});var Fw=u((d2r,Pw)=>{"use strict";var KK=Ow(),Lw=$s(),$K=Iw();function zK(r){if($K===!1&&!KK)return Lw(r);try{return Lw(r)}catch{return!1}}Pw.exports=zK});var Rw=u((E2r,r$)=>{r$.exports=["toString","toLocaleString","valueOf","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","constructor"]});var Cw=u((_2r,Vw)=>{"use strict";var e$=ja(),zs=X(),t$=Ks(),i$=lw(),n$=pw(),a$=Fw(),Mw=Rw();function u$(r){var e,t,i,n,a,s,o;if(n=[],t$(r)){for(o=0;o<r.length;o++)n.push(o.toString());return n}if(typeof r=="string"){if(r.length>0&&!zs(r,"0"))for(o=0;o<r.length;o++)n.push(o.toString())}else{if(i=typeof r=="function",i===!1&&!e$(r))return n;t=i$&&i}for(a in r)!(t&&a==="prototype")&&zs(r,a)&&n.push(String(a));if(n$)for(e=a$(r),o=0;o<Mw.length;o++)s=Mw[o],!(e&&s==="constructor")&&zs(r,s)&&n.push(String(s));return n}Vw.exports=u$});var Bw=u((A2r,Gw)=>{"use strict";var s$=kq(),o$=Dq(),f$=xn(),v$=fw(),l$=Cw(),Wn;o$?s$()?Wn=v$:Wn=f$:Wn=l$;Gw.exports=Wn});var Hw=u((T2r,jw)=>{"use strict";var c$=Bw();jw.exports=c$});var xw=u((N2r,Uw)=>{"use strict";var p$=typeof Object.getOwnPropertySymbols<"u";Uw.exports=p$});var Xw=u((O2r,kw)=>{"use strict";var Ww=Gt(),m$=Ww.getOwnPropertySymbols;function g$(r){return m$(Ww(r))}kw.exports=g$});var Yw=u((S2r,Dw)=>{"use strict";function h$(){return[]}Dw.exports=h$});var Qw=u((I2r,Jw)=>{"use strict";var y$=xw(),q$=Xw(),w$=Yw(),ro;y$?ro=q$:ro=w$;Jw.exports=ro});var Kw=u((L2r,Zw)=>{"use strict";var b$=Hw(),d$=Qw(),E$=pi();function _$(r){var e,t,i;for(e=b$(r),t=d$(r),i=0;i<t.length;i++)E$(r,t[i])&&e.push(t[i]);return e}Zw.exports=_$});var zw=u((P2r,$w)=>{"use strict";var A$=Kw();$w.exports=A$});var tb=u((F2r,eb)=>{"use strict";var T$=zw(),rb=Gt(),N$=R();function O$(r){var e,t,i,n,a,s,o;if(r==null)throw new TypeError(N$("invalid argument. First argument must be a non-null object. Value: `%s`.",r));for(a=rb(r),s=1;s<arguments.length;s++)if(e=arguments[s],e!=null)for(t=T$(rb(e)),n=t.length,o=0;o<n;o++)i=t[o],a[i]=e[i];return a}eb.exports=O$});var kn=u((R2r,ib)=>{"use strict";var S$=jq(),I$=Uq(),L$=tb(),eo;S$?eo=I$:eo=L$;ib.exports=eo});var sb=u((M2r,ub)=>{"use strict";var nb=Ne().isPrimitive,ab=R();function P$(r,e){return nb(r)?nb(e)?null:new TypeError(ab("invalid argument. Second argument must be a positive number. Value: `%s`.",e)):new TypeError(ab("invalid argument. First argument must be a positive number. Value: `%s`.",r))}ub.exports=P$});var cb=u((V2r,lb)=>{"use strict";var ob=U(),fb=ir(),F$=W(),vb=1/3;function R$(r,e,t){var i,n,a,s,o,f,l,v,c,m;for(t<1?(f=t+1-vb,o=1/fb(9*f),v=F$(r(),1/t)):(f=t-vb,o=1/fb(9*f),v=1),i=!0;i;){do l=e(),m=1+o*l;while(m<=0);m*=m*m,n=l*l,a=1-.331*n*n,s=.5*n+f*(1-m+ob(m)),c=r(),(c<a||ob(c)<s)&&(i=!1)}return f*m*v}lb.exports=R$});var gb=u((C2r,mb)=>{"use strict";var to=W(),pb=U();function M$(r,e,t){var i,n,a,s,o,f,l,v;for(a=t-1,o=to(a+a,.5),i=!0;i===!0;)s=e(),l=.5*(1+s/o),l>=0&&l<=1&&(f=r(),n=to(s,4),v=8*t-12,v=1-n/v,f<=v?i=!1:(v+=.5*to(n/(8*t-8),2),f<v&&(v=a*pb(4*l*(1-l)),v+=s*s/2,v>=pb(f)&&(i=!1))));return l}mb.exports=M$});var yb=u((G2r,hb)=>{"use strict";var V$=W(),Xn=U();function C$(r,e,t,i){var n,a,s,o,f,l,v,c,m,p,y;for(o=t-1,f=i-1,l=o+f,v=l*Xn(l),s=o/l,n=.5/V$(l,.5),a=!0;a===!0;)c=e(),p=s+c*n,p>=0&&p<=1&&(m=r(),y=o*Xn(p/o),y+=f*Xn((1-p)/f),y+=v+.5*c*c,y>=Xn(m)&&(a=!1));return p}hb.exports=C$});var bb=u((B2r,wb)=>{"use strict";var io=rr(),qb=W(),no=U();function G$(r,e,t){for(var i,n,a,s,o,f,l;;)if(s=r(),o=r(),f=qb(s,1/e),l=qb(o,1/t),a=f+l,a<=1)return a>0?f/a:(i=no(s)/e,n=no(o)/t,i>n?(n-=i,i=0):(i-=n,n=0),io(i-no(io(i)+io(n))))}wb.exports=G$});var _b=u((j2r,Eb)=>{"use strict";var db=cb(),B$=gb(),j$=yb(),H$=bb();function U$(r,e,t,i){var n,a;return t===i&&t>1.5?B$(r,e,t):t>1&&i>1?j$(r,e,t,i):t<1&&i<1?H$(r,t,i):(n=db(r,e,t),a=db(r,e,i),n/(n+a))}Eb.exports=U$});var oo=u((H2r,Rb)=>{"use strict";var se=A(),Dn=nr(),Ab=fr(),Tb=vr(),Nb=he().isPrimitive,Ob=Z(),wt=X(),Sb=ur(),x$=lr(),Ib=ni().factory,Yn=xr().factory,Lb=F(),ao=zt(),uo=pr(),so=We(),Pb=kn(),W$=hr(),oe=R(),k$=sb(),Fb=_b();function X$(){var r,e,t,i,n,a,s,o,f;if(o=!0,arguments.length===0)n={copy:!1},a=Yn(n);else if(arguments.length===1){if(n=arguments[0],!Tb(n))throw new TypeError(oe("invalid argument. Options argument must be an object. Value: `%s`.",n));if(wt(n,"copy")&&!Nb(n.copy))throw new TypeError(oe("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(wt(n,"prng")){if(!Ob(n.prng))throw new TypeError(oe("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(wt(n,"state")&&!so(n.state))throw new TypeError(oe("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=Pb({},n),n.copy===!1?o=!1:n.state&&(n.state=ao(n.state.length,n.state,1,new uo(n.state.length),1)),n.copy=!1,a=Yn(n)}}else{if(t=arguments[0],i=arguments[1],f=k$(t,i),f)throw f;if(arguments.length>2){if(n=arguments[2],!Tb(n))throw new TypeError(oe("invalid argument. Options argument must be an object. Value: `%s`.",n));if(wt(n,"copy")&&!Nb(n.copy))throw new TypeError(oe("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(wt(n,"prng")){if(!Ob(n.prng))throw new TypeError(oe("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(wt(n,"state")&&!so(n.state))throw new TypeError(oe("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=Pb({},n),n.copy===!1?o=!1:n.state&&(n.state=ao(n.state.length,n.state,1,new uo(n.state.length),1)),n.copy=!1,a=Yn(n)}}else n={copy:!1},a=Yn(n)}return n&&n.prng?e=Ib({prng:n.prng}):(n.state?r=n.state:(r=a.state,a.state=r),e=Ib({state:r,copy:!1})),t===void 0?s=q:s=g,se(s,"NAME","beta"),n&&n.prng?(se(s,"seed",null),se(s,"seedLength",null),Ab(s,"state",Sb(null),x$),se(s,"stateLength",null),se(s,"byteLength",null),se(s,"toJSON",Sb(null)),se(s,"PRNG",a)):(Dn(s,"seed",l),Dn(s,"seedLength",v),Ab(s,"state",p,y),Dn(s,"stateLength",c),Dn(s,"byteLength",m),se(s,"toJSON",h),se(s,"PRNG",a),a=a.normalized),s;function l(){return a.seed}function v(){return a.seedLength}function c(){return a.stateLength}function m(){return a.byteLength}function p(){return a.state}function y(b){if(!so(b))throw new TypeError(oe("invalid argument. Must provide a Uint32Array. Value: `%s`.",b));o&&(b=ao(b.length,b,1,new uo(b.length),1)),a.state=b}function h(){var b={};return b.type="PRNG",b.name=s.NAME,b.state=W$(a.state),t===void 0?b.params=[]:b.params=[t,i],b}function g(){return Fb(a,e,t,i)}function q(b,w){return Lb(b)||Lb(w)||b<=0||w<=0?NaN:Fb(a,e,b,w)}}Rb.exports=X$});var Vb=u((U2r,Mb)=>{"use strict";var D$=oo(),Y$=D$();Mb.exports=Y$});var Bb=u((x2r,Gb)=>{"use strict";var J$=A(),Cb=Vb(),Q$=oo();J$(Cb,"factory",Q$);Gb.exports=Cb});var Hb=u((W2r,jb)=>{"use strict";var Z$=U();function K$(r,e){return-Z$(1-r())/e}jb.exports=K$});var fo=u((k2r,Yb)=>{"use strict";var fe=A(),Jn=nr(),Ub=fr(),$$=Ne().isPrimitive,xb=vr(),Wb=Z(),kb=X(),Xb=ur(),z$=lr(),Qn=xr().factory,rz=F(),ez=hr(),Zn=R(),Db=Hb();function tz(){var r,e,t,i;if(arguments.length===0)t=Qn();else if(arguments.length===1&&xb(arguments[0]))if(e=arguments[0],kb(e,"prng")){if(!Wb(e.prng))throw new TypeError(Zn("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=Qn(e);else{if(r=arguments[0],!$$(r))throw new TypeError(Zn("invalid argument. First argument must be a positive number. Value: `%s`.",r));if(arguments.length>1){if(e=arguments[1],!xb(e))throw new TypeError(Zn("invalid argument. Options argument must be an object. Value: `%s`.",e));if(kb(e,"prng")){if(!Wb(e.prng))throw new TypeError(Zn("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",e.prng));t=e.prng}else t=Qn(e)}else t=Qn()}return r===void 0?i=m:i=c,fe(i,"NAME","exponential"),e&&e.prng?(fe(i,"seed",null),fe(i,"seedLength",null),Ub(i,"state",Xb(null),z$),fe(i,"stateLength",null),fe(i,"byteLength",null),fe(i,"toJSON",Xb(null)),fe(i,"PRNG",t)):(Jn(i,"seed",n),Jn(i,"seedLength",a),Ub(i,"state",f,l),Jn(i,"stateLength",s),Jn(i,"byteLength",o),fe(i,"toJSON",v),fe(i,"PRNG",t),t=t.normalized),i;function n(){return t.seed}function a(){return t.seedLength}function s(){return t.stateLength}function o(){return t.byteLength}function f(){return t.state}function l(p){t.state=p}function v(){var p={};return p.type="PRNG",p.name=i.NAME,p.state=ez(t.state),r===void 0?p.params=[]:p.params=[r],p}function c(){return Db(t,r)}function m(p){return rz(p)||p<=0?NaN:Db(t,p)}}Yb.exports=tz});var Qb=u((X2r,Jb)=>{"use strict";var iz=fo(),nz=iz();Jb.exports=nz});var $b=u((D2r,Kb)=>{"use strict";var az=A(),Zb=Qb(),uz=fo();az(Zb,"factory",uz);Kb.exports=Zb});var td=u((Y2r,ed)=>{"use strict";var zb=Ne().isPrimitive,rd=R();function sz(r,e){return zb(r)?zb(e)?null:new TypeError(rd("invalid argument. Second argument must be a positive number. Value: `%s`.",e)):new TypeError(rd("invalid argument. First argument must be a positive number. Value: `%s`.",r))}ed.exports=sz});var ad=u((J2r,nd)=>{"use strict";var id=U();function oz(r,e,t,i,n){var a,s,o,f,l,v,c;for(a=!0;a;){do l=e(),c=1+n*l;while(c<=0);c*=c*c,s=l*l,o=1-.331*s*s,f=.5*s+i*(1-c+id(c)),v=r(),(v<o||id(v)<f)&&(a=!1)}return 1/t*i*c}nd.exports=oz});var mo=u((Q2r,gd)=>{"use strict";var ve=A(),Kn=nr(),ud=fr(),sd=vr(),vo=We(),od=he().isPrimitive,fd=Z(),bt=X(),vd=ur(),fz=lr(),ld=ni().factory,$n=xr().factory,cd=F(),lo=ir(),pd=W(),co=zt(),po=pr(),vz=hr(),md=kn(),le=R(),lz=td(),zn=ad(),ra=1/3;function cz(){var r,e,t,i,n,a,s,o,f,l,v;if(o=!0,arguments.length===0)n={copy:!1},a=$n(n);else if(arguments.length===1){if(n=arguments[0],!sd(n))throw new TypeError(le("invalid argument. Options argument must be an object. Value: `%s`.",n));if(bt(n,"copy")&&!od(n.copy))throw new TypeError(le("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(bt(n,"prng")){if(!fd(n.prng))throw new TypeError(le("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(bt(n,"state")&&!vo(n.state))throw new TypeError(le("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=md({},n),n.copy===!1?o=!1:n.state&&(n.state=co(n.state.length,n.state,1,new po(n.state.length),1)),n.copy=!1,a=$n(n)}}else{if(e=arguments[0],i=arguments[1],f=lz(e,i),f)throw f;if(arguments.length>2){if(n=arguments[2],!sd(n))throw new TypeError(le("invalid argument. Options argument must be an object. Value: `%s`.",n));if(bt(n,"copy")&&!od(n.copy))throw new TypeError(le("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(bt(n,"prng")){if(!fd(n.prng))throw new TypeError(le("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));a=n.prng}else{if(bt(n,"state")&&!vo(n.state))throw new TypeError(le("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=md({},n),n.copy===!1?o=!1:n.state&&(n.state=co(n.state.length,n.state,1,new po(n.state.length),1)),n.copy=!1,a=$n(n)}}else n={copy:!1},a=$n(n)}return n&&n.prng?t=ld({prng:n.prng}):(n.state?r=n.state:(r=a.state,a.state=r),t=ld({state:r,copy:!1})),e===void 0?s=x:(e>=1?(s=b,v=e-ra):(s=w,v=e+1-ra),l=1/lo(9*v)),ve(s,"NAME","gamma"),n&&n.prng?(ve(s,"seed",null),ve(s,"seedLength",null),ud(s,"state",vd(null),fz),ve(s,"stateLength",null),ve(s,"byteLength",null),ve(s,"toJSON",vd(null)),ve(s,"PRNG",a)):(Kn(s,"seed",c),Kn(s,"seedLength",m),ud(s,"state",h,g),Kn(s,"stateLength",p),Kn(s,"byteLength",y),ve(s,"toJSON",q),ve(s,"PRNG",a),a=a.normalized),s;function c(){return a.seed}function m(){return a.seedLength}function p(){return a.stateLength}function y(){return a.byteLength}function h(){return a.state}function g(d){if(!vo(d))throw new TypeError(le("invalid argument. Must provide a Uint32Array. Value: `%s`.",d));o&&(d=co(d.length,d,1,new po(d.length),1)),a.state=d}function q(){var d={};return d.type="PRNG",d.name=s.NAME,d.state=vz(a.state),e===void 0?d.params=[]:d.params=[e,i],d}function b(){return zn(a,t,i,v,l)}function w(){return zn(a,t,i,v,l)*pd(a(),1/e)}function x(d,B){var Q,G;return cd(d)||cd(B)||d<=0||B<=0?NaN:d<1?(G=d+1-ra,Q=1/lo(9*G),zn(a,t,B,G,Q)*pd(a(),1/d)):(G=d-ra,Q=1/lo(9*G),zn(a,t,B,G,Q))}}gd.exports=cz});var yd=u((Z2r,hd)=>{"use strict";var pz=mo(),mz=pz();hd.exports=mz});var go=u((K2r,wd)=>{"use strict";var gz=A(),qd=yd(),hz=mo();gz(qd,"factory",hz);wd.exports=qd});var ho=u(($2r,Td)=>{"use strict";var Re=A(),ea=nr(),bd=fr(),yz=Ne().isPrimitive,dd=vr(),Ed=Z(),_d=X(),Ad=ur(),qz=lr(),wz=F(),dt=go().factory,bz=hr(),ta=R();function dz(){var r,e,t,i,n;if(arguments.length===0)r=dt();else if(arguments.length===1&&dd(arguments[0]))if(t=arguments[0],_d(t,"prng")){if(!Ed(t.prng))throw new TypeError(ta("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));r=dt({prng:t.prng})}else r=dt(t);else{if(n=arguments[0],!yz(n))throw new TypeError(ta("invalid argument. First argument must be a positive number. Value: `%s`.",n));if(arguments.length>1){if(t=arguments[1],!dd(t))throw new TypeError(ta("invalid argument. Options argument must be an object. Value: `%s`.",t));if(_d(t,"prng")){if(!Ed(t.prng))throw new TypeError(ta("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",t.prng));r=dt(n/2,.5,{prng:t.prng})}else r=dt(n/2,.5,t)}else r=dt(n/2,.5)}return n===void 0?i=p:i=m,e=r.PRNG,Re(i,"NAME","chisquare"),t&&t.prng?(Re(i,"seed",null),Re(i,"seedLength",null),bd(i,"state",Ad(null),qz),Re(i,"stateLength",null),Re(i,"byteLength",null),Re(i,"toJSON",Ad(null))):(ea(i,"seed",a),ea(i,"seedLength",s),bd(i,"state",l,v),ea(i,"stateLength",o),ea(i,"byteLength",f),Re(i,"toJSON",c)),Re(i,"PRNG",e),i;function a(){return e.seed}function s(){return e.seedLength}function o(){return e.stateLength}function f(){return e.byteLength}function l(){return e.state}function v(y){e.state=y}function c(){var y={};return y.type="PRNG",y.name=i.NAME,y.state=bz(e.state),n===void 0?y.params=[]:y.params=[n],y}function m(){return r()}function p(y){return wz(y)||y<=0?NaN:r(y/2,.5)}}Td.exports=dz});var Od=u((z2r,Nd)=>{"use strict";var Ez=ho(),_z=Ez();Nd.exports=_z});var Ld=u((rmr,Id)=>{"use strict";var Az=A(),Sd=Od(),Tz=ho();Az(Sd,"factory",Tz);Id.exports=Sd});var bo=u((emr,jd)=>{"use strict";var Me=A(),ia=nr(),Pd=fr(),Et=X(),Fd=Ne().isPrimitive,Rd=vr(),yo=We(),Md=he().isPrimitive,Nz=F(),Vd=Z(),Cd=ur(),Oz=lr(),na=Ld().factory,_t=ni().factory,qo=zt(),wo=pr(),Gd=kn(),Sz=hr(),Wr=R(),Bd=ir();function Iz(){var r,e,t,i,n,a,s,o;if(s=!0,arguments.length===0)n={copy:!1},t=_t(n);else if(arguments.length===1)if(Rd(arguments[0])){if(n=arguments[0],Et(n,"copy")&&!Md(n.copy))throw new TypeError(Wr("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(Et(n,"prng")){if(!Vd(n.prng))throw new TypeError(Wr("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));t=_t({prng:n.prng})}else{if(Et(n,"state")&&!yo(n.state))throw new TypeError(Wr("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=Gd({},n),n.copy===!1?s=!1:n.state&&(n.state=qo(n.state.length,n.state,1,new wo(n.state.length),1)),n.copy=!1,t=_t(n)}}else{if(o=arguments[0],!Fd(o))throw new TypeError(Wr("invalid argument. First argument must be a positive number or an options object. Value: `%s`.",o));n={copy:!1},t=_t(n)}else{if(o=arguments[0],!Fd(o))throw new TypeError(Wr("invalid argument. First argument must be a positive number. Value: `%s`.",o));if(n=arguments[1],!Rd(n))throw new TypeError(Wr("invalid argument. Options argument must be an object. Value: `%s`.",n));if(Et(n,"copy")&&!Md(n.copy))throw new TypeError(Wr("invalid option. `%s` option must be a boolean. Option: `%s`.","copy",n.copy));if(Et(n,"prng")){if(!Vd(n.prng))throw new TypeError(Wr("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",n.prng));t=_t({prng:n.prng})}else{if(Et(n,"state")&&!yo(n.state))throw new TypeError(Wr("invalid option. `%s` option must be a Uint32Array. Option: `%s`.","state",n.state));n=Gd({},n),n.copy===!1?s=!1:n.state&&(n.state=qo(n.state.length,n.state,1,new wo(n.state.length),1)),n.copy=!1,t=_t(n)}}return n&&n.prng?o===void 0?r=na({prng:n.prng}):r=na(o,{prng:n.prng}):(n.state?e=n.state:(e=t.state,t.state=e),o===void 0?r=na({state:e,copy:!1}):r=na(o,{state:e,copy:!1})),o===void 0?a=g:a=h,i=t.PRNG,Me(a,"NAME","t"),n&&n.prng?(Me(a,"seed",null),Me(a,"seedLength",null),Pd(a,"state",Cd(null),Oz),Me(a,"stateLength",null),Me(a,"byteLength",null),Me(a,"toJSON",Cd(null))):(ia(a,"seed",f),ia(a,"seedLength",l),Pd(a,"state",m,p),ia(a,"stateLength",v),ia(a,"byteLength",c),Me(a,"toJSON",y)),Me(a,"PRNG",i),a;function f(){return i.seed}function l(){return i.seedLength}function v(){return i.stateLength}function c(){return i.byteLength}function m(){return i.state}function p(q){if(!yo(q))throw new TypeError(Wr("invalid argument. Must provide a Uint32Array. Value: `%s`.",q));s&&(q=qo(q.length,q,1,new wo(q.length),1)),i.state=q}function y(){var q={};return q.type="PRNG",q.name=a.NAME,q.state=Sz(i.state),o===void 0?q.params=[]:q.params=[o],q}function h(){return t()/Bd(r()/o)}function g(q){return Nz(q)||q<=0?NaN:t()/Bd(r(q)/q)}}jd.exports=Iz});var Ud=u((tmr,Hd)=>{"use strict";var Lz=bo(),Pz=Lz();Hd.exports=Pz});var kd=u((imr,Wd)=>{"use strict";var Fz=A(),xd=Ud(),Rz=bo();Fz(xd,"factory",Rz);Wd.exports=xd});var Jd=u((nmr,Yd)=>{"use strict";var Xd=br().isPrimitive,Eo=R(),Dd=pt();function Mz(r,e){return!Xd(r)||Dd(r)?new TypeError(Eo("invalid argument. First argument must be a number and not NaN. Value: `%s`.",r)):!Xd(e)||Dd(e)?new TypeError(Eo("invalid argument. Second argument must be a number and not NaN. Value: `%s`.",e)):r>=e?new RangeError(Eo("invalid argument. Minimum support must be less than maximum support. Value: `[%f, %f]`.",r,e)):null}Yd.exports=Mz});var Zd=u((amr,Qd)=>{"use strict";function Vz(r,e,t){var i=r();return t*i+(1-i)*e}Qd.exports=Vz});var _o=u((umr,nE)=>{"use strict";var ce=A(),aa=nr(),Kd=fr(),$d=vr(),zd=Z(),rE=X(),eE=ur(),Cz=lr(),ua=xr().factory,tE=F(),Gz=hr(),sa=R(),Bz=Jd(),iE=Zd();function jz(){var r,e,t,i,n,a;if(arguments.length===0)e=ua();else if(arguments.length===1){if(r=arguments[0],!$d(r))throw new TypeError(sa("invalid argument. Options argument must be an object. Value: `%s`.",r));if(rE(r,"prng")){if(!zd(r.prng))throw new TypeError(sa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=ua(r)}else{if(n=arguments[0],a=arguments[1],i=Bz(n,a),i)throw i;if(arguments.length>2){if(r=arguments[2],!$d(r))throw new TypeError(sa("invalid argument. Options argument must be an object. Value: `%s`.",r));if(rE(r,"prng")){if(!zd(r.prng))throw new TypeError(sa("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));e=r.prng}else e=ua(r)}else e=ua()}return n===void 0?t=y:t=p,ce(t,"NAME","uniform"),r&&r.prng?(ce(t,"seed",null),ce(t,"seedLength",null),Kd(t,"state",eE(null),Cz),ce(t,"stateLength",null),ce(t,"byteLength",null),ce(t,"toJSON",eE(null)),ce(t,"PRNG",e)):(aa(t,"seed",s),aa(t,"seedLength",o),Kd(t,"state",v,c),aa(t,"stateLength",f),aa(t,"byteLength",l),ce(t,"toJSON",m),ce(t,"PRNG",e),e=e.normalized),t;function s(){return e.seed}function o(){return e.seedLength}function f(){return e.stateLength}function l(){return e.byteLength}function v(){return e.state}function c(h){e.state=h}function m(){var h={};return h.type="PRNG",h.name=t.NAME,h.state=Gz(e.state),n===void 0?h.params=[]:h.params=[n,a],h}function p(){return iE(e,n,a)}function y(h,g){return tE(h)||tE(g)||h>=g?NaN:iE(e,h,g)}}nE.exports=jz});var uE=u((smr,aE)=>{"use strict";var Hz=_o(),Uz=Hz();aE.exports=Uz});var fE=u((omr,oE)=>{"use strict";var xz=A(),sE=uE(),Wz=_o();xz(sE,"factory",Wz);oE.exports=sE});var pE=u((fmr,cE)=>{"use strict";var vE=Kr().isPrimitive,Ao=R(),lE=pt();function kz(r,e){return!vE(r)||lE(r)?new TypeError(Ao("invalid argument. First argument must be an integer and not NaN. Value: `%s`.",r)):!vE(e)||lE(e)?new TypeError(Ao("invalid argument. Second argument must be an integer and not NaN. Value: `%s`.",e)):r>e?new RangeError(Ao("invalid argument. Minimum support must be less than or equal to maximum support. Value: `[%d, %d]`.",r,e)):null}cE.exports=kz});var hE=u((vmr,gE)=>{"use strict";var To=Fi(),At=D();function mE(r,e,t){var i,n,a,s,o,f,l,v,c;if(a=t-e,a===0)return e;if(l=r.MIN,v=r.MAX,n=v-l,n===a)return r()-l+e;if(n<a)for(s=0;;){for(a===To?(s=At(a/(n+1)),a%(n+1)===n&&(s+=1)):s=At((a+1)/(n+1)),i=0,f=1;f<=s;){if(i+=(r()-l)*f,f*n===a-f+1)return i;f*=n+1}if(c=mE(r,0,At(a/f)),!(c>To/f)&&(c*=f,i+=c,!(i>a)))return i+e}for(n===To?(o=At(n/(a+1)),n%(a+1)===a&&(o+=1)):o=At((n+1)/(a+1));;)if(i=r()-l,i=At(i/o),i<=a)return i+e}gE.exports=mE});var No=u((lmr,AE)=>{"use strict";var pe=A(),oa=nr(),yE=fr(),qE=vr(),wE=Z(),bE=X(),dE=ur(),Xz=lr(),fa=xr().factory,EE=F(),Tt=cr(),Dz=hr(),Ve=R(),Yz=pE(),_E=hE();function Jz(){var r,e,t,i,n,a;if(arguments.length===0)e=fa();else if(arguments.length===1){if(r=arguments[0],!qE(r))throw new TypeError(Ve("invalid argument. Options argument must be an object. Value: `%s`.",r));if(bE(r,"prng")){if(!wE(r.prng))throw new TypeError(Ve("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));if(e=r.prng,!Tt(e.MIN))throw new TypeError(Ve("invalid option. `%s` option must have a `MIN` property specifying the minimum possible pseudorandom integer value.","prng"));if(!Tt(e.MAX))throw new TypeError(Ve("invalid option. `%s` option must have a `MAX` property specifying the maximum possible pseudorandom integer value.","prng"))}else e=fa(r)}else{if(n=arguments[0],a=arguments[1],i=Yz(n,a),i)throw i;if(arguments.length>2){if(r=arguments[2],!qE(r))throw new TypeError(Ve("invalid argument. Options argument must be an object. Value: `%s`.",r));if(bE(r,"prng")){if(!wE(r.prng))throw new TypeError(Ve("invalid option. `%s` option must be a pseudorandom number generator function. Option: `%s`.","prng",r.prng));if(e=r.prng,!Tt(e.MIN))throw new TypeError(Ve("invalid option. `%s` option must have a `MIN` property specifying the minimum possible pseudorandom integer value.","prng"));if(!Tt(e.MAX))throw new TypeError(Ve("invalid option. `%s` option must have a `MAX` property specifying the maximum possible pseudorandom integer value.","prng"))}else e=fa(r)}else e=fa()}return n===void 0?t=y:t=p,pe(t,"NAME","discrete-uniform"),r&&r.prng?(pe(t,"seed",null),pe(t,"seedLength",null),yE(t,"state",dE(null),Xz),pe(t,"stateLength",null),pe(t,"byteLength",null),pe(t,"toJSON",dE(null)),pe(t,"PRNG",e)):(oa(t,"seed",s),oa(t,"seedLength",o),yE(t,"state",v,c),oa(t,"stateLength",f),oa(t,"byteLength",l),pe(t,"toJSON",m),pe(t,"PRNG",e)),t;function s(){return e.seed}function o(){return e.seedLength}function f(){return e.stateLength}function l(){return e.byteLength}function v(){return e.state}function c(h){e.state=h}function m(){var h={};return h.type="PRNG",h.name=t.NAME,h.state=Dz(e.state),n===void 0?h.params=[]:h.params=[n,a],h}function p(){return _E(e,n,a)}function y(h,g){return EE(h)||EE(g)||!Tt(h)||!Tt(g)||h>g?NaN:_E(e,h,g)}}AE.exports=Jz});var NE=u((cmr,TE)=>{"use strict";var Qz=No(),Zz=Qz();TE.exports=Zz});var IE=u((pmr,SE)=>{"use strict";var Kz=A(),OE=NE(),$z=No();Kz(OE,"factory",$z);SE.exports=OE});var PE=u((mmr,LE)=>{"use strict";function zz(r){return r===0?-.3250421072470015:-.3250421072470015+r*(-.02848174957559851+r*(-.005770270296489442+r*-23763016656650163e-21))}LE.exports=zz});var RE=u((gmr,FE)=>{"use strict";function rrr(r){return r===0?.39791722395915535:.39791722395915535+r*(.0650222499887673+r*(.005081306281875766+r*(.00013249473800432164+r*-3960228278775368e-21)))}FE.exports=rrr});var VE=u((hmr,ME)=>{"use strict";function err(r){return r===0?.41485611868374833:.41485611868374833+r*(-.3722078760357013+r*(.31834661990116175+r*(-.11089469428239668+r*(.035478304325618236+r*-.002166375594868791))))}ME.exports=err});var GE=u((ymr,CE)=>{"use strict";function trr(r){return r===0?.10642088040084423:.10642088040084423+r*(.540397917702171+r*(.07182865441419627+r*(.12617121980876164+r*(.01363708391202905+r*.011984499846799107))))}CE.exports=trr});var jE=u((qmr,BE)=>{"use strict";function irr(r){return r===0?-.6938585727071818:-.6938585727071818+r*(-10.558626225323291+r*(-62.375332450326006+r*(-162.39666946257347+r*(-184.60509290671104+r*(-81.2874355063066+r*-9.814329344169145)))))}BE.exports=irr});var UE=u((wmr,HE)=>{"use strict";function nrr(r){return r===0?19.651271667439257:19.651271667439257+r*(137.65775414351904+r*(434.56587747522923+r*(645.3872717332679+r*(429.00814002756783+r*(108.63500554177944+r*(6.570249770319282+r*-.0604244152148581))))))}HE.exports=nrr});var WE=u((bmr,xE)=>{"use strict";function arr(r){return r===0?-.799283237680523:-.799283237680523+r*(-17.757954917754752+r*(-160.63638485582192+r*(-637.5664433683896+r*(-1025.0951316110772+r*-483.5191916086514))))}xE.exports=arr});var XE=u((dmr,kE)=>{"use strict";function urr(r){return r===0?30.33806074348246:30.33806074348246+r*(325.7925129965739+r*(1536.729586084437+r*(3199.8582195085955+r*(2553.0504064331644+r*(474.52854120695537+r*-22.44095244658582)))))}kE.exports=urr});var QE=u((Emr,JE)=>{"use strict";var srr=F(),DE=rr(),orr=gt(),frr=Y(),vrr=or(),lrr=PE(),crr=RE(),prr=VE(),mrr=GE(),grr=jE(),hrr=UE(),yrr=WE(),qrr=XE(),va=1e-300,wrr=13877787807814457e-33,YE=.8450629115104675,brr=.12837916709551256,drr=1,Err=-.0023621185607526594,_rr=1,Arr=-.009864944034847148,Trr=1,Nrr=-.0098649429247001,Orr=1;function Srr(r){var e,t,i,n,a,s,o,f;if(srr(r))return NaN;if(r===frr)return 0;if(r===vrr)return 2;if(r===0)return 1;if(r<0?(e=!0,t=-r):(e=!1,t=r),t<.84375)return t<wrr?1-r:(i=r*r,n=brr+i*lrr(i),a=drr+i*crr(i),s=n/a,r<.25?1-(r+r*s):(n=r*s,n+=r-.5,.5-n));if(t<1.25)return a=t-1,o=Err+a*prr(a),f=_rr+a*mrr(a),e?1+YE+o/f:1-YE-o/f;if(t<28){if(a=1/(t*t),t<2.857142857142857)n=Arr+a*grr(a),a=Trr+a*hrr(a);else{if(r<-6)return 2-va;n=Nrr+a*yrr(a),a=Orr+a*qrr(a)}return i=orr(t,0),n=DE(-(i*i)-.5625)*DE((i-t)*(i+t)+n/a),e?2-n/t:n/t}return e?2-va:va*va}JE.exports=Srr});var mi=u((_mr,ZE)=>{"use strict";var Irr=QE();ZE.exports=Irr});var $E=u((Amr,KE)=>{"use strict";var Lrr=mi(),Prr=ir(),Oo=F();function Frr(r,e,t){var i,n;return Oo(r)||Oo(e)||Oo(t)||t<0?NaN:t===0?r<e?0:1:(i=t*Prr(2),n=r-e,.5*Lrr(-n/i))}KE.exports=Frr});var e_=u((Tmr,r_)=>{"use strict";var zE=F();function Rrr(r,e){return zE(r)||zE(e)?NaN:r<e?0:1}r_.exports=Rrr});var n_=u((Nmr,i_)=>{"use strict";var Mrr=ur(),t_=F();function Vrr(r){if(t_(r))return Mrr(NaN);return e;function e(t){return t_(t)?NaN:t<r?0:1}}i_.exports=Vrr});var s_=u((Omr,u_)=>{"use strict";var Crr=A(),a_=e_(),Grr=n_();Crr(a_,"factory",Grr);u_.exports=a_});var f_=u((Smr,o_)=>{"use strict";var Brr=ur(),jrr=s_().factory,So=F(),Hrr=ir(),Urr=mi();function xrr(r,e){var t;if(So(r)||So(e)||e<0)return Brr(NaN);if(e===0)return jrr(r);return t=e*Hrr(2),i;function i(n){var a;return So(n)?NaN:(a=n-r,.5*Urr(-a/t))}}o_.exports=xrr});var c_=u((Imr,l_)=>{"use strict";var Wrr=A(),v_=$E(),krr=f_();Wrr(v_,"factory",krr);l_.exports=v_});var m_=u((Lmr,p_)=>{"use strict";var Xrr=.34657359027997264;p_.exports=Xrr});var h_=u((Pmr,g_)=>{"use strict";function Drr(r){return r===0?-.03333333333333313:-.03333333333333313+r*(.0015873015872548146+r*(-793650757867488e-19+r*(4008217827329362e-21+r*-20109921818362437e-23)))}g_.exports=Drr});var E_=u((Fmr,d_)=>{"use strict";var Yrr=F(),y_=Ar(),Io=ct(),Jrr=ei(),q_=Y(),Qrr=or(),w_=_e(),Zrr=m_(),Krr=h_(),$rr=709.782712893384,Lo=.6931471803691238,Po=19082149292705877e-26,b_=1.4426950408889634,zrr=38.816242111356935,rer=1.0397207708399179;function eer(r){var e,t,i,n,a,s,o,f,l,v,c,m,p;if(r===q_||Yrr(r))return r;if(r===Qrr)return-1;if(r===0)return r;if(r<0?(i=!0,f=-r):(i=!1,f=r),f>=zrr){if(i)return-1;if(f>=$rr)return q_}if(s=y_(f)|0,f>Zrr)f<rer?i?(n=r+Lo,a=-Po,p=-1):(n=r-Lo,a=Po,p=1):(i?p=b_*r-.5:p=b_*r+.5,p|=0,c=p,n=r-c*Lo,a=c*Po),r=n-a,v=n-r-a;else{if(s<1016070144)return r;p=0}return e=.5*r,l=r*e,o=1+l*Krr(l),c=3-o*e,m=l*((o-c)/(6-r*c)),p===0?r-(r*m-l):(t=Jrr(w_+p<<20,0),m=r*(m-v)-v,m-=l,p===-1?.5*(r-m)-.5:p===1?r<-.25?-2*(m-(r+.5)):1+2*(r-m):p<=-2||p>56?(f=1-(m-r),p===1024?(n=y_(f)+(p<<20)|0,f=Io(f,n)):f*=t,f-1):(c=1,p<20?(n=1072693248-(2097152>>p)|0,c=Io(c,n),f=c-(m-r)):(n=w_-p<<20|0,c=Io(c,n),f=r-(m+c),f+=1),f*=t,f))}d_.exports=eer});var gi=u((Rmr,__)=>{"use strict";var ter=E_();__.exports=ter});var T_=u((Mmr,A_)=>{"use strict";function ier(r){return r===0?.6666666666666735:.6666666666666735+r*(.3999999999940942+r*(.2857142874366239+r*(.22222198432149784+r*(.1818357216161805+r*(.15313837699209373+r*.14798198605116586)))))}A_.exports=ier});var L_=u((Vmr,I_)=>{"use strict";var ner=F(),N_=Ar(),O_=ct(),aer=Y(),uer=or(),S_=_e(),ser=T_(),Fo=.6931471803691238,Ro=19082149292705877e-26,oer=.41421356237309503,fer=-.2928932188134525,ver=1862645149230957e-24,ler=5551115123125783e-32,cer=9007199254740992,per=.6666666666666666;function mer(r){var e,t,i,n,a,s,o,f,l,v;if(r<-1||ner(r))return NaN;if(r===-1)return uer;if(r===aer||r===0)return r;if(r<0?i=-r:i=r,v=1,i<oer){if(i<ver)return i<ler?r:r-r*r*.5;r>fer&&(v=0,n=r,t=1)}return v!==0&&(i<cer?(l=1+r,t=N_(l),v=(t>>20)-S_,v>0?a=1-(l-r):a=r-(l-1),a/=l):(l=r,t=N_(l),v=(t>>20)-S_,a=0),t&=1048575,t<434334?l=O_(l,t|1072693248):(v+=1,l=O_(l,t|1071644672),t=1048576-t>>2),n=l-1),e=.5*n*n,t===0?n===0?(a+=v*Ro,v*Fo+a):(f=e*(1-per*n),v*Fo-(f-(v*Ro+a)-n)):(s=n/(2+n),o=s*s,f=o*ser(o),v===0?n-(e-s*(e+f)):v*Fo-(e-(s*(e+f)+(v*Ro+a))-n))}I_.exports=mer});var me=u((Cmr,P_)=>{"use strict";var ger=L_();P_.exports=ger});var R_=u((Gmr,F_)=>{"use strict";var her=.7853981633974483;F_.exports=her});var V_=u((Bmr,M_)=>{"use strict";function yer(r){var e,t,i;return r===0?.16666666666666713:(r<0?e=-r:e=r,e<=1?(t=-8.198089802484825+r*(19.562619833175948+r*(-16.262479672107002+r*(5.444622390564711+r*(-.6019598008014124+r*.004253011369004428)))),i=-49.18853881490881+r*(139.51056146574857+r*(-147.1791292232726+r*(70.49610280856842+r*(-14.740913729888538+r*1))))):(r=1/r,t=.004253011369004428+r*(-.6019598008014124+r*(5.444622390564711+r*(-16.262479672107002+r*(19.562619833175948+r*-8.198089802484825)))),i=1+r*(-14.740913729888538+r*(70.49610280856842+r*(-147.1791292232726+r*(139.51056146574857+r*-49.18853881490881))))),t/i)}M_.exports=yer});var G_=u((jmr,C_)=>{"use strict";function qer(r){var e,t,i;return r===0?.08333333333333809:(r<0?e=-r:e=r,e<=1?(t=28.536655482610616+r*(-25.56901049652825+r*(6.968710824104713+r*(-.5634242780008963+r*.002967721961301243))),i=342.43986579130785+r*(-383.8770957603691+r*(147.0656354026815+r*(-21.947795316429207+r*1)))):(r=1/r,t=.002967721961301243+r*(-.5634242780008963+r*(6.968710824104713+r*(-25.56901049652825+r*28.536655482610616))),i=1+r*(-21.947795316429207+r*(147.0656354026815+r*(-383.8770957603691+r*342.43986579130785)))),t/i)}C_.exports=qer});var H_=u((Hmr,j_)=>{"use strict";var wer=F(),ber=ir(),B_=R_(),der=V_(),Eer=G_(),_er=6123233995736766e-32;function Aer(r){var e,t,i,n,a;if(wer(r))return NaN;if(r>0?i=r:(e=!0,i=-r),i>1)return NaN;if(i>.625)t=1-i,n=t*Eer(t),t=ber(t+t),a=B_-t,t=t*n-_er,a-=t,a+=B_;else{if(i<1e-8)return r;t=i*i,a=t*der(t),a=i*a+i}return e?-a:a}j_.exports=Aer});var x_=u((Umr,U_)=>{"use strict";var Ter=H_();U_.exports=Ter});var ze=u((xmr,W_)=>{"use strict";var Ner=2.718281828459045;W_.exports=Ner});var kr=u((Wmr,k_)=>{"use strict";var Oer=2220446049250313e-31;k_.exports=Oer});var D_=u((kmr,X_)=>{"use strict";function Ser(r){var e,t,i;return r===0?1/0:(r<0?e=-r:e=r,e<=1?(t=709811.662581658+r*(679979.8474157227+r*(293136.7857211597+r*(74887.54032914672+r*(12555.290582413863+r*(1443.4299244417066+r*(115.24194596137347+r*(6.309239205732627+r*(.22668404630224365+r*(.004826466289237662+r*4624429436045379e-20))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=4624429436045379e-20+r*(.004826466289237662+r*(.22668404630224365+r*(6.309239205732627+r*(115.24194596137347+r*(1443.4299244417066+r*(12555.290582413863+r*(74887.54032914672+r*(293136.7857211597+r*(679979.8474157227+r*709811.662581658))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}X_.exports=Ser});var Q_=u((Xmr,J_)=>{"use strict";var Y_=F(),Ier=me(),Ler=ir(),Per=H(),Fer=rr(),Mo=W(),Rer=ze(),Vo=kr(),Co=D_(),Go=10.900511;function Mer(r,e){var t,i,n,a,s,o,f;return Y_(r)||Y_(e)?NaN:r<0||e<0?NaN:e===1?1/r:r===1?1/e:(f=r+e,f<Vo?(s=f/r,s/=e,s):f===r&&e<Vo?1/e:f===e&&r<Vo?1/r:(r<e&&(o=e,e=r,r=o),i=r+Go-.5,n=e+Go-.5,a=f+Go-.5,s=Co(r)*(Co(e)/Co(f)),t=r-.5-e,Per(e*t)<a*100&&r>100?s*=Fer(t*Ier(-e/a)):s*=Mo(i/a,t),a>1e10?s*=Mo(i/a*(n/a),e):s*=Mo(i*n/(a*a),e),s*=Ler(Rer/n),s))}J_.exports=Mer});var K_=u((Dmr,Z_)=>{"use strict";var Ver=Q_();Z_.exports=Ver});var rA=u((Ymr,z_)=>{"use strict";var Cer=Fs(),$_=F(),Bo=or();function Ger(r,e){return $_(r)||$_(e)?NaN:r===Bo||e===Bo?Bo:r===e&&r===0?Cer(r)?r:e:r<e?r:e}z_.exports=Ger});var Nt=u((Jmr,eA)=>{"use strict";var Ber=rA();eA.exports=Ber});var la=u((Qmr,tA)=>{"use strict";var jer=17976931348623157e292;tA.exports=jer});var nA=u((Zmr,iA)=>{"use strict";var Her=1.5707963267948966;iA.exports=Her});var uA=u((Kmr,aA)=>{"use strict";function Uer(r){var e,t,i;return r===0?1/0:(r<0?e=-r:e=r,e<=1?(t=3847467039331777e-5+r*(3685766504351951e-5+r*(1588920245372942e-5+r*(4059208354298835e-6+r*(6805476611834733e-7+r*(7823975500312005e-8+r*(6246580776401795e-9+r*(341986.3488721347+r*(12287.194511824551+r*(261.61404416416684+r*2.5066282746310007))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=2.5066282746310007+r*(261.61404416416684+r*(12287.194511824551+r*(341986.3488721347+r*(6246580776401795e-9+r*(7823975500312005e-8+r*(6805476611834733e-7+r*(4059208354298835e-6+r*(1588920245372942e-5+r*(3685766504351951e-5+r*3847467039331777e-5))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}aA.exports=Uer});var oA=u(($mr,sA)=>{"use strict";var xer=uA();sA.exports=xer});var vA=u((zmr,fA)=>{"use strict";var Wer=oA();fA.exports=Wer});var Ot=u((r3r,lA)=>{"use strict";var ker=10.900511;lA.exports=ker});var bA=u((e3r,wA)=>{"use strict";var cA=vA(),Xer=Pe(),Der=me(),pA=H(),mA=rr(),gA=W(),hA=kr(),Yer=ze(),Jer=Ot(),yA=fi(),Qer=4269068009004705e289;function qA(r,e){var t,i,n;return r<hA?e>=yA?(i=qA(e,yA-e),i*=r,i*=Qer,1/i):1/(r*Xer(r+e)):(n=r+Jer-.5,r+e===r?pA(e/n)<hA?t=mA(-e):t=1:(pA(e)<10?t=mA((.5-r)*Der(e/n)):t=gA(n/(n+e),r-.5),t*=cA(r)/cA(r+e)),t*=gA(Yer/(n+e),e),t)}wA.exports=qA});var NA=u((t3r,TA)=>{"use strict";var Zer=H(),dA=D(),EA=Pe(),_A=Fn(),AA=fi(),Ker=bA();function $er(r,e){var t,i,n;if(r<=0||r+e<=0)return EA(r)/EA(r+e);if(i=dA(e),i===e){if(n=dA(r),n===r&&r<=AA&&r+e<=AA)return _A(n-1)/_A(i+n-1);if(Zer(e)<20){if(e===0)return 1;if(e<0){for(r-=1,t=r,e+=1;e!==0;)r-=1,t*=r,e+=1;return t}for(t=1/r,e-=1;e!==0;)r+=1,t/=r,e-=1;return t}}return Ker(r,e)}TA.exports=$er});var SA=u((i3r,OA)=>{"use strict";var zer=NA();OA.exports=zer});var ge=u((n3r,IA)=>{"use strict";var rtr=709.782712893384;IA.exports=rtr});var PA=u((a3r,LA)=>{"use strict";var etr=14901161193847656e-24;LA.exports=etr});var RA=u((u3r,FA)=>{"use strict";var ttr=eval;FA.exports=ttr});var VA=u((s3r,MA)=>{"use strict";var itr=RA();function ntr(){var r;try{itr('"use strict"; (function* () {})'),r=!0}catch{r=!1}return r}MA.exports=ntr});var jo=u((o3r,CA)=>{"use strict";var atr=VA();CA.exports=atr});var BA=u((f3r,GA)=>{"use strict";var ca=H(),utr=kr(),str=1e6;function otr(r,e){var t,i,n,a,s,o;if(o={},arguments.length>1&&(o=e),i=o.tolerance||utr,a=o.maxTerms||str,s=o.initialValue||0,t=typeof r.next=="function",t===!0){for(n of r)if(s+=n,ca(i*s)>=ca(n)||--a===0)break}else do n=r(),s+=n;while(ca(i*s)<ca(n)&&--a);return s}GA.exports=otr});var UA=u((v3r,HA)=>{"use strict";var jA=H(),ftr=kr(),vtr=1e6;function ltr(r,e){var t,i,n,a,s;s={},arguments.length>1&&(s=e),t=s.tolerance||ftr,n=s.maxTerms||vtr,a=s.initialValue||0;do i=r(),a+=i;while(jA(t*a)<jA(i)&&--n);return a}HA.exports=ltr});var St=u((l3r,xA)=>{"use strict";var ctr=jo(),ptr=BA(),mtr=UA(),Ho;ctr()?Ho=ptr:Ho=mtr;xA.exports=Ho});var kA=u((c3r,WA)=>{"use strict";function gtr(r,e){var t=1,i=r,n=e;return a;function a(){var s=t;return t*=i/n,i-=1,s}}WA.exports=gtr});var DA=u((p3r,XA)=>{"use strict";var htr=St(),ytr=kA();function qtr(r,e){var t,i;return i=ytr(r,e),t=htr(i),t}XA.exports=qtr});var JA=u((m3r,YA)=>{"use strict";var wtr=rr();function btr(r,e){var t,i,n,a;if(n=wtr(-e),i=n,i!==0)for(t=i,a=1;a<r;++a)t/=a,t*=e,i+=t;return i}YA.exports=btr});var KA=u((g3r,ZA)=>{"use strict";var dtr=mi(),QA=ir(),Etr=rr(),_tr=ht();function Atr(r,e){var t,i,n,a,s;if(a=dtr(QA(e)),a!==0&&r>1){for(i=Etr(-e)/QA(_tr*e),i*=e,t=.5,i/=t,n=i,s=2;s<r;++s)i/=s-t,i*=e,n+=i;a+=n}return a}ZA.exports=Atr});var rt=u((h3r,$A)=>{"use strict";var Ttr=-708.3964185322641;$A.exports=Ttr});var tT=u((y3r,eT)=>{"use strict";var It=rr(),pa=W(),Ntr=U(),zA=ge(),rT=rt();function Otr(r,e){var t,i;return i=r*Ntr(e),e>=1?i<zA&&-e>rT?t=pa(e,r)*It(-e):r>=1?t=pa(e/It(e/r),r):t=It(i-e):i>rT?t=pa(e,r)*It(-e):e/r<zA?t=pa(e/It(e/r),r):t=It(i-e),t}eT.exports=Otr});var Uo=u((q3r,iT)=>{"use strict";function Str(r,e){var t,i;if(i=r.length,i<2||e===0)return i===0?0:r[0];for(i-=1,t=r[i]*e+r[i-1],i-=2;i>=0;)t=t*e+r[i],i-=1;return t}iT.exports=Str});var aT=u((w3r,nT)=>{"use strict";var Itr=Function;nT.exports=Itr});var sT=u((b3r,uT)=>{"use strict";var Ltr=aT();uT.exports=Ltr});var fT=u((d3r,oT)=>{"use strict";var Ptr=sT(),Ftr=Uo();function Rtr(r){var e,t,i,n;if(r.length>500)return a;if(e="return function evalpoly(x){",t=r.length,t===0)e+="return 0.0;";else if(t===1)e+="return "+r[0]+";";else{for(e+="if(x===0.0){return "+r[0]+";}",e+="return "+r[0],i=t-1,n=1;n<t;n++)e+="+x*",n<i&&(e+="("),e+=r[n];for(n=0;n<i-1;n++)e+=")";e+=";"}return e+="}",e+="//# sourceURL=evalpoly.factory.js",new Ptr(e)();function a(s){return Ftr(r,s)}}oT.exports=Rtr});var cT=u((E3r,lT)=>{"use strict";var Mtr=A(),vT=Uo(),Vtr=fT();Mtr(vT,"factory",Vtr);lT.exports=vT});var mT=u((_3r,pT)=>{"use strict";function Ctr(r){var e=-r,t=-1,i=0;return n;function n(){return t*=e,i+=1,t/i}}pT.exports=Ctr});var hT=u((A3r,gT)=>{"use strict";var Gtr=H(),Btr=U(),jtr=kr(),Htr=St(),Utr=mT();function xtr(r){var e,t;return r<=-1?NaN:(t=Gtr(r),t>.95?Btr(1+r)-r:t<jtr?-r*r/2:(e={initialValue:-r},Htr(Utr(r),e)))}gT.exports=xtr});var xo=u((T3r,yT)=>{"use strict";var Wtr=hT();yT.exports=Wtr});var wT=u((N3r,qT)=>{"use strict";var ktr=6.283185307179586;qT.exports=ktr});var dT=u((O3r,bT)=>{"use strict";function Xtr(r){return r===0?-.3333333333333333:-.3333333333333333+r*(.08333333333333333+r*(-.014814814814814815+r*(.0011574074074074073+r*(.0003527336860670194+r*(-.0001787551440329218+r*(3919263178522438e-20+r*(-21854485106799924e-22+r*(-185406221071516e-20+r*(8296711340953087e-22+r*(-17665952736826078e-23+r*(6707853543401498e-24+r*(10261809784240309e-24+r*(-4382036018453353e-24+r*914769958223679e-24)))))))))))))}bT.exports=Xtr});var _T=u((S3r,ET)=>{"use strict";function Dtr(r){return r===0?-.001851851851851852:-.001851851851851852+r*(-.003472222222222222+r*(.0026455026455026454+r*(-.0009902263374485596+r*(.00020576131687242798+r*(-4018775720164609e-22+r*(-18098550334489977e-21+r*(764916091608111e-20+r*(-16120900894563446e-22+r*(4647127802807434e-24+r*(1378633446915721e-22+r*(-5752545603517705e-23+r*11951628599778148e-24)))))))))))}ET.exports=Dtr});var TT=u((I3r,AT)=>{"use strict";function Ytr(r){return r===0?.004133597883597883:.004133597883597883+r*(-.0026813271604938273+r*(.0007716049382716049+r*(20093878600823047e-22+r*(-.00010736653226365161+r*(52923448829120125e-21+r*(-12760635188618728e-21+r*(3423578734096138e-23+r*(13721957309062932e-22+r*(-6298992138380055e-22+r*14280614206064242e-23)))))))))}AT.exports=Ytr});var OT=u((L3r,NT)=>{"use strict";function Jtr(r){return r===0?.0006494341563786008:.0006494341563786008+r*(.00022947209362139917+r*(-.0004691894943952557+r*(.00026772063206283885+r*(-7561801671883977e-20+r*(-2396505113867297e-22+r*(11082654115347302e-21+r*(-56749528269915965e-22+r*14230900732435883e-22)))))))}NT.exports=Jtr});var IT=u((P3r,ST)=>{"use strict";function Qtr(r){return r===0?-.0008618882909167117:-.0008618882909167117+r*(.0007840392217200666+r*(-.0002990724803031902+r*(-14638452578843418e-22+r*(6641498215465122e-20+r*(-3968365047179435e-20+r*11375726970678419e-21)))))}ST.exports=Qtr});var PT=u((F3r,LT)=>{"use strict";function Ztr(r){return r===0?-.00033679855336635813:-.00033679855336635813+r*(-6972813758365858e-20+r*(.0002772753244959392+r*(-.00019932570516188847+r*(6797780477937208e-20+r*(1419062920643967e-22+r*(-13594048189768693e-21+r*(8018470256334202e-21+r*-2291481176508095e-21)))))))}LT.exports=Ztr});var RT=u((R3r,FT)=>{"use strict";function Ktr(r){return r===0?.0005313079364639922:.0005313079364639922+r*(-.0005921664373536939+r*(.0002708782096718045+r*(7902353232660328e-22+r*(-8153969367561969e-20+r*(561168275310625e-19+r*-18329116582843375e-21)))))}FT.exports=Ktr});var VT=u((M3r,MT)=>{"use strict";function $tr(r){return r===0?.00034436760689237765:.00034436760689237765+r*(5171790908260592e-20+r*(-.00033493161081142234+r*(.0002812695154763237+r*-.00010976582244684731)))}MT.exports=$tr});var GT=u((V3r,CT)=>{"use strict";function ztr(r){return r===0?-.0006526239185953094:-.0006526239185953094+r*(.0008394987206720873+r*-.000438297098541721)}CT.exports=ztr});var jT=u((C3r,BT)=>{"use strict";var rir=cT(),eir=xo(),tir=mi(),Wo=ir(),iir=rr(),nir=wT(),air=dT(),uir=_T(),sir=TT(),oir=OT(),fir=IT(),vir=PT(),lir=RT(),cir=VT(),pir=GT(),Gr=[0,0,0,0,0,0,0,0,0,0];function mir(r,e){var t,i,n,a,s;return i=(e-r)/r,n=-eir(i),a=r*n,s=Wo(2*n),e<r&&(s=-s),Gr[0]=air(s),Gr[1]=uir(s),Gr[2]=sir(s),Gr[3]=oir(s),Gr[4]=fir(s),Gr[5]=vir(s),Gr[6]=lir(s),Gr[7]=cir(s),Gr[8]=pir(s),Gr[9]=-.0005967612901927463,t=rir(Gr,1/r),t*=iir(-a)/Wo(nir*r),e<r&&(t=-t),t+=tir(Wo(a))/2,t}BT.exports=mir});var UT=u((G3r,HT)=>{"use strict";function gir(r,e){var t=1,i=r,n=e;return a;function a(){var s=t;return i+=1,t*=n/i,s}}HT.exports=gir});var ko=u((B3r,xT)=>{"use strict";var hir=St(),yir=UT();function qir(r,e,t){var i,n;return t=t||0,n=yir(r,e),i=hir(n,{initialValue:t}),i}xT.exports=qir});var kT=u((j3r,WT)=>{"use strict";function wir(r){var e,t,i;return r===0?1/0:(r<0?e=-r:e=r,e<=1?(t=709811.662581658+r*(679979.8474157227+r*(293136.7857211597+r*(74887.54032914672+r*(12555.290582413863+r*(1443.4299244417066+r*(115.24194596137347+r*(6.309239205732627+r*(.22668404630224365+r*(.004826466289237662+r*4624429436045379e-20))))))))),i=0+r*(362880+r*(1026576+r*(1172700+r*(723680+r*(269325+r*(63273+r*(9450+r*(870+r*(45+r*1)))))))))):(r=1/r,t=4624429436045379e-20+r*(.004826466289237662+r*(.22668404630224365+r*(6.309239205732627+r*(115.24194596137347+r*(1443.4299244417066+r*(12555.290582413863+r*(74887.54032914672+r*(293136.7857211597+r*(679979.8474157227+r*709811.662581658))))))))),i=1+r*(45+r*(870+r*(9450+r*(63273+r*(269325+r*(723680+r*(1172700+r*(1026576+r*(362880+r*0)))))))))),t/i)}WT.exports=wir});var DT=u((H3r,XT)=>{"use strict";var bir=kT();XT.exports=bir});var hi=u((U3r,YT)=>{"use strict";var dir=DT();YT.exports=dir});var ZT=u((x3r,QT)=>{"use strict";var Eir=hi(),_ir=ci(),Air=Pe(),Tir=xo(),Nir=ir(),Oir=H(),Ce=rr(),yi=W(),Xo=ut(),Do=Nt(),JT=U(),Sir=la(),ma=ge(),qi=rt(),Yo=Ot(),Iir=ze();function Lir(r,e){var t,i,n,a,s,o,f;return n=r+Yo-.5,f=(e-r-Yo+.5)/n,r<1?e<=qi||r<1/Sir?Ce(r*JT(e)-e-_ir(r)):yi(e,r)*Ce(-e)/Air(r):(Oir(f*f*r)<=100&&r>150?(t=r*Tir(f)+e*(.5-Yo)/n,t=Ce(t)):(a=r*JT(e/n),s=r-e,Do(a,s)<=qi||Xo(a,s)>=ma?(i=s/r,Do(a,s)/2>qi&&Xo(a,s)/2<ma?(o=yi(e/n,r/2)*Ce(s/2),t=o*o):Do(a,s)/4>qi&&Xo(a,s)/4<ma&&e>r?(o=yi(e/n,r/4)*Ce(s/4),t=o*o,t*=t):i>qi&&i<ma?t=yi(e*Ce(i)/n,r):t=Ce(a+s)):t=yi(e/n,r)*Ce(s)),t*=Nir(n/Iir)/Eir(r),t)}QT.exports=Lir});var zT=u((W3r,$T)=>{"use strict";var Jo=F(),Pir=Qe(),KT=H(),Fir=gi(),Rir=U(),Mir=W(),Vir=nn();function Cir(r,e){var t,i;if(Jo(r)||Jo(e))return NaN;if(e===0)return 0;if(r===0)return-1;if(r<0&&e%2===0&&(r=-r),r>0){if((KT(e*(r-1))<.5||KT(e)<.2)&&(i=Rir(r)*e,i<.5))return Fir(i)}else if(Vir(e)!==e)return NaN;return t=Mir(r,e)-1,Pir(t)||Jo(t)?NaN:t}$T.exports=Cir});var eN=u((k3r,rN)=>{"use strict";var Gir=zT();rN.exports=Gir});var iN=u((X3r,tN)=>{"use strict";function Bir(r){var e,t,i;return r===0?-.01803556856784494:(r<0?e=-r:e=r,e<=1?(t=-.01803556856784494+r*(.02512664961998968+r*(.049410315156753225+r*(.0172491608709614+r*(-.0002594535632054381+r*(-.0005410098692152044+r*(-3245886498259485e-20+r*0)))))),i=1+r*(1.962029871977952+r*(1.4801966942423133+r*(.5413914320717209+r*(.09885042511280101+r*(.008213096746488934+r*(.00022493629192211576+r*-22335276320861708e-23))))))):(r=1/r,t=0+r*(-3245886498259485e-20+r*(-.0005410098692152044+r*(-.0002594535632054381+r*(.0172491608709614+r*(.049410315156753225+r*(.02512664961998968+r*-.01803556856784494)))))),i=-22335276320861708e-23+r*(.00022493629192211576+r*(.008213096746488934+r*(.09885042511280101+r*(.5413914320717209+r*(1.4801966942423133+r*(1.962029871977952+r*1))))))),t/i)}tN.exports=Bir});var aN=u((D3r,nN)=>{"use strict";function jir(r){var e,t,i;return r===0?.04906224540690395:(r<0?e=-r:e=r,e<=1?(t=.04906224540690395+r*(-.09691175301595212+r*(-.4149833583594954+r*(-.4065671242119384+r*(-.1584135863906922+r*(-.024014982064857155+r*-.0010034668769627955))))),i=1+r*(3.0234982984646304+r*(3.4873958536072385+r*(1.9141558827442668+r*(.5071377386143635+r*(.05770397226904519+r*.001957681026011072)))))):(r=1/r,t=-.0010034668769627955+r*(-.024014982064857155+r*(-.1584135863906922+r*(-.4065671242119384+r*(-.4149833583594954+r*(-.09691175301595212+r*.04906224540690395))))),i=.001957681026011072+r*(.05770397226904519+r*(.5071377386143635+r*(1.9141558827442668+r*(3.4873958536072385+r*(3.0234982984646304+r*1)))))),t/i)}nN.exports=jir});var sN=u((Y3r,uN)=>{"use strict";function Hir(r){var e,t,i;return r===0?-.029232972183027003:(r<0?e=-r:e=r,e<=1?(t=-.029232972183027003+r*(.14421626775719232+r*(-.14244039073863127+r*(.05428096940550536+r*(-.008505359768683364+r*(.0004311713426792973+r*0))))),i=1+r*(-1.5016935605448505+r*(.846973248876495+r*(-.22009515181499575+r*(.02558279715597587+r*(-.0010066679553914337+r*-8271935218912905e-22)))))):(r=1/r,t=0+r*(.0004311713426792973+r*(-.008505359768683364+r*(.05428096940550536+r*(-.14244039073863127+r*(.14421626775719232+r*-.029232972183027003))))),i=-8271935218912905e-22+r*(-.0010066679553914337+r*(.02558279715597587+r*(-.22009515181499575+r*(.846973248876495+r*(-1.5016935605448505+r*1)))))),t/i)}uN.exports=Hir});var fN=u((J3r,oN)=>{"use strict";var Qo=U(),Uir=kr(),xir=iN(),Wir=aN(),kir=sN(),Xir=.15896368026733398,Dir=.5281534194946289,Yir=.45201730728149414;function Jir(r,e,t){var i,n,a,s;if(r<Uir)return-Qo(r);if(e===0||t===0)return 0;if(n=0,r>2){if(r>=3){do r-=1,t-=1,n+=Qo(r);while(r>=3);t=r-2}return a=t*(r+1),s=xir(t),n+=a*Xir+a*s,n}return r<1&&(n+=-Qo(r),t=e,e=r,r+=1),r<=1.5?(a=Wir(e),i=e*t,n+=i*Dir+i*a,n):(a=t*e,s=kir(-t),n+=a*Yir+a*s,n)}oN.exports=Jir});var mN=u((Q3r,pN)=>{"use strict";var vN=Pe(),lN=gi(),Qir=me(),Zir=F(),cN=fN();function Kir(r){return Zir(r)?NaN:r<0?r<-.5?vN(1+r)-1:lN(-Qir(r)+cN(r+2,r+1,r)):r<2?lN(cN(r+1,r,r-1)):vN(1+r)-1}pN.exports=Kir});var hN=u((Z3r,gN)=>{"use strict";var $ir=mN();gN.exports=$ir});var qN=u((K3r,yN)=>{"use strict";function zir(r,e){var t,i,n,a;return t=-e,e=-e,i=r+1,n=1,s;function s(){return a=t/i,t*=e,n+=1,t/=n,i+=1,a}}yN.exports=zir});var bN=u(($3r,wN)=>{"use strict";var rnr=eN(),enr=St(),tnr=hN(),inr=qN();function nnr(r,e,t){var i,n,a,s,o;return n=tnr(r),a=(n+1)/r,s=rnr(e,r),n-=s,n/=r,o=inr(r,e),s+=1,i=t?a:0,n=-s*enr(o,{initialValue:(i-n)/s}),t&&(n=-n),[n,a]}wN.exports=nnr});var Zo=u((z3r,dN)=>{"use strict";var anr=11754943508222875e-54;dN.exports=anr});var _N=u((r6r,EN)=>{"use strict";var ga=H(),Xr=Zo(),unr=kr(),snr=1e6;function onr(r,e,t){var i,n,a,s,o,f,l;if(i=typeof r.next=="function",l=i?r.next().value:r(),s=l[1],a=l[0],s===0&&(s=Xr),o=s,f=0,i===!0)do l=r.next().value,l&&(f=l[1]+l[0]*f,f===0&&(f=Xr),o=l[1]+l[0]/o,o===0&&(o=Xr),f=1/f,n=o*f,s*=n);while(ga(n-1)>e&&--t);else do l=r(),l&&(f=l[1]+l[0]*f,f===0&&(f=Xr),o=l[1]+l[0]/o,o===0&&(o=Xr),f=1/f,n=o*f,s*=n);while(l&&ga(n-1)>e&&--t);return a/s}function fnr(r,e,t){var i,n,a,s,o,f;if(i=typeof r.next=="function",f=i?r.next().value:r(),a=f[1],a===0&&(a=Xr),s=a,o=0,i===!0)do f=r.next().value,f&&(o=f[1]+f[0]*o,o===0&&(o=Xr),s=f[1]+f[0]/s,s===0&&(s=Xr),o=1/o,n=s*o,a*=n);while(f&&ga(n-1)>e&&--t);else do f=r(),f&&(o=f[1]+f[0]*o,o===0&&(o=Xr),s=f[1]+f[0]/s,s===0&&(s=Xr),o=1/o,n=s*o,a*=n);while(f&&ga(n-1)>e&&--t);return a}function vnr(r,e){var t,i,n;return i={},arguments.length>1&&(i=e),t=i.maxIter||snr,n=i.tolerance||unr,i.keep?fnr(r,n,t):onr(r,n,t)}EN.exports=vnr});var NN=u((e6r,TN)=>{"use strict";var AN=H(),lnr=kr(),Lt=Zo(),cnr=1e6;function pnr(r,e,t){var i,n,a,s,o,f;f=r(),o=f[1],n=f[0],o===0&&(o=Lt),a=o,s=0;do f=r(),f&&(s=f[1]+f[0]*s,s===0&&(s=Lt),a=f[1]+f[0]/a,a===0&&(a=Lt),s=1/s,i=a*s,o*=i);while(f&&AN(i-1)>e&&--t);return n/o}function mnr(r,e,t){var i,n,a,s,o;o=r(),s=o[1],s===0&&(s=Lt),n=s,a=0;do o=r(),o&&(a=o[1]+o[0]*a,a===0&&(a=Lt),n=o[1]+o[0]/n,n===0&&(n=Lt),a=1/a,i=n*a,s*=i);while(o&&AN(i-1)>e&&--t);return s}function gnr(r,e){var t,i,n;return i={},arguments.length>1&&(i=e),n=i.tolerance||lnr,t=i.maxIter||cnr,i.keep?mnr(r,n,t):pnr(r,n,t)}TN.exports=gnr});var $o=u((t6r,ON)=>{"use strict";var hnr=jo(),ynr=_N(),qnr=NN(),Ko;hnr()?Ko=ynr:Ko=qnr;ON.exports=Ko});var IN=u((i6r,SN)=>{"use strict";function wnr(r,e){var t=e-r+1,i=r,n=0;return a;function a(){return n+=1,t+=2,[n*(i-n),t]}}SN.exports=wnr});var zo=u((n6r,LN)=>{"use strict";var bnr=$o(),dnr=IN();function Enr(r,e){var t=dnr(r,e);return 1/(e-r+1+bnr(t))}LN.exports=Enr});var MN=u((a6r,RN)=>{"use strict";var _nr=D(),wi=Pe(),r0=H(),PN=W(),Anr=U(),Tnr=PA(),FN=la(),Nnr=ge(),Onr=DA(),Snr=JA(),Inr=KA(),e0=tT(),Lnr=jT(),Pnr=ko(),t0=ZT(),Fnr=bN(),Rnr=zo();function Mnr(r,e,t,i){var n,a,s,o,f,l,v,c,m,p,y,h,g,q;switch(v=0,c=i,l=e<30&&e<=r+1&&r<Nnr,l?(g=_nr(e),m=g===e,s=m?!1:r0(g-e)===.5):(m=!1,s=!1),m&&r>.6?(c=!c,a=0):s&&r>.2?(c=!c,a=1):r<Tnr&&e>1?a=6:r>1e3&&(e<r||r0(e-50)/r<1)?(c=!c,a=7):r<.5?-.4/Anr(r)<e?a=2:a=3:r<1.1?r*.75<e?a=2:a=3:(f=!1,t&&e>20&&(p=r0((r-e)/e),e>200?20/e>p*p&&(f=!0):p<.4&&(f=!0)),f?a=5:r-1/(3*r)<e?a=2:(a=4,c=!c)),a){case 0:v=Snr(e,r),t===!1&&(v*=wi(e));break;case 1:v=Inr(e,r),t===!1&&(v*=wi(e));break;case 2:v=t?t0(e,r):e0(e,r),v!==0&&(o=0,n=!1,c&&(o=t?1:wi(e),t||v>=1||FN*v>o?(o/=v,t||e<1||FN/e>o?(o*=-e,n=!0):o=0):o=0),v*=Pnr(e,r,o)/e,n&&(c=!1,v=-v));break;case 3:c=!c,y=Fnr(e,r,c),v=y[0],q=y[1],c=!1,t&&(v/=q);break;case 4:v=t?t0(e,r):e0(e,r),v!==0&&(v*=Rnr(e,r));break;case 5:v=Lnr(e,r),r>=e&&(c=!c);break;case 6:v=t?PN(r,e)/wi(e+1):PN(r,e)/e,v*=1-e*r/(e+1);break;case 7:v=t?t0(e,r):e0(e,r),v/=r,v!==0&&(v*=Onr(e,r));break}return t&&v>1&&(v=1),c&&(h=t?1:wi(e),v=h-v),v}RN.exports=Mnr});var BN=u((u6r,GN)=>{"use strict";var Vnr=ci(),Cnr=rr(),Dr=U(),Gnr=Us(),Bnr=ge(),jnr=Y(),Hnr=fi(),VN=MN(),CN=ko(),Unr=zo();function xnr(r,e,t,i){var n,a,s,o;return r<0||e<=0?NaN:(n=t===void 0?!0:t,s=i,e>=Hnr&&!n?(s&&e*4<r?(o=e*Dr(r)-r,o+=Dr(Unr(e,r))):!s&&e>4*r?(o=e*Dr(r)-r,a=0,o+=Dr(CN(e,r,a)/e)):(o=VN(r,e,!0,s),o===0?s?(o=1+1/(12*e)+1/(288*e*e),o=Dr(o)-e+(e-.5)*Dr(e),o+=Dr(Gnr)):(o=e*Dr(r)-r,a=0,o+=Dr(CN(e,r,a)/e)):o=Dr(o)+Vnr(e)),o>Bnr?jnr:Cnr(o)):VN(r,e,n,s))}GN.exports=xnr});var HN=u((s6r,jN)=>{"use strict";var Wnr=BN();jN.exports=Wnr});var kN=u((o6r,WN)=>{"use strict";var Pt=rr(),ha=W(),knr=U(),UN=ge(),xN=rt();function Xnr(r,e){var t,i;return i=r*knr(e),e>=1?i<UN&&-e>xN?t=ha(e,r)*Pt(-e):r>=1?t=ha(e/Pt(e/r),r):t=Pt(i-e):i>xN?t=ha(e,r)*Pt(-e):e/r<UN?t=ha(e/Pt(e/r),r):t=Pt(i-e),t}WN.exports=Xnr});var YN=u((f6r,DN)=>{"use strict";var Dnr=hi(),Ynr=ci(),Jnr=Pe(),Qnr=me(),Znr=ir(),Knr=H(),Ge=rr(),bi=W(),i0=ut(),n0=Nt(),XN=U(),ya=ge(),di=rt(),a0=Ot(),$nr=ze();function znr(r,e){var t,i,n,a,s,o,f;return n=r+a0-.5,f=(e-r-a0+.5)/n,r<1?e<=di?Ge(r*XN(e)-e-Ynr(r)):bi(e,r)*Ge(-e)/Jnr(r):(Knr(f*f*r)<=100&&r>150?(t=r*(Qnr(f)-f)+e*(.5-a0)/n,t=Ge(t)):(a=r*XN(e/n),s=r-e,n0(a,s)<=di||i0(a,s)>=ya?(i=s/r,n0(a,s)/2>di&&i0(a,s)/2<ya?(o=bi(e/n,r/2)*Ge(s/2),t=o*o):n0(a,s)/4>di&&i0(a,s)/4<ya&&e>r?(o=bi(e/n,r/4)*Ge(s/4),t=o*o,t*=t):i>di&&i<ya?t=bi(e*Ge(i)/n,r):t=Ge(a+s)):t=bi(e/n,r)*Ge(s)),t*=Znr(n/$nr)/Dnr(r),t)}DN.exports=znr});var $N=u((v6r,KN)=>{"use strict";var rar=SA(),JN=Fn(),ear=HN(),tar=me(),qa=H(),QN=W(),iar=U(),nar=lt(),ZN=kr(),aar=kN(),uar=YN(),Be=new Array(30);function sar(r,e,t,i,n,a,s){var o,f,l,v,c,m,p,y,h,g,q,b,w,x,d,B,Q,G;if(m=e-1,Q=r+m/2,i<.35?g=tar(-i):g=iar(t),G=-Q*g,b=uar(e,G),b<=nar)return n;for(s?(o=b/rar(r,e),o/=QN(Q,e)):o=aar(e,G)/QN(Q,e),o*=a,Be[0]=1,w=ear(G,e,!0,!0),w/=b,v=n+o*w,l=1,p=g/2,p*=p,y=1,q=4*Q*Q,c=e,d=1;d<Be.length;++d){for(l+=2,Be[d]=0,h=e-d,f=3,x=1;x<d;++x)h=x*e-d,Be[d]+=h*Be[d-x]/JN(f),f+=2;if(Be[d]/=d,Be[d]+=m/JN(l),w=(c*(c+1)*w+(G+c+1)*y)/q,y*=p,c+=2,B=o*Be[d]*w,v+=B,B>1){if(qa(B)<qa(ZN*v))break}else if(qa(B/ZN)<qa(v))break}return v}KN.exports=sar});var rO=u((l6r,zN)=>{"use strict";function oar(r,e,t){var i,n;if(t===0)return 1;for(i=1,n=0;n<t;n++)i*=(r+n)/(e+n);return i}zN.exports=oar});var iO=u((c6r,tO)=>{"use strict";var eO=H(),far=ut();function lar(r,e){return far(eO(r),eO(e))}tO.exports=lar});var aO=u((p6r,nO)=>{"use strict";var car=iO();nO.exports=car});var oO=u((m6r,sO)=>{"use strict";var uO=H(),par=Nt();function mar(r,e){return par(uO(r),uO(e))}sO.exports=mar});var vO=u((g6r,fO)=>{"use strict";var gar=oO();fO.exports=gar});var ba=u((h6r,pO)=>{"use strict";var u0=hi(),har=aO(),yar=vO(),lO=gi(),je=me(),cO=ir(),wa=H(),Yr=rr(),Jr=W(),qar=Nt(),Lr=U(),Qr=ge(),Ft=rt(),s0=Ot(),war=ze();function bar(r,e,t,i,n){var a,s,o,f,l,v,c,m,p,y,h,g,q,b;if(!n)return Jr(t,r)*Jr(i,e);if(q=r+e,f=r+s0-.5,l=e+s0-.5,v=q+s0-.5,a=u0(q),a/=u0(r)*u0(e),a*=cO(l/war),a*=cO(f/v),c=(t*e-i*f)/f,m=(i*r-t*l)/l,yar(c,m)<.2)if(c*m>0||qar(r,e)<1)wa(c)<.1?a*=Yr(r*je(c)):a*=Jr(t*v/f,r),wa(m)<.1?a*=Yr(e*je(m)):a*=Jr(i*v/l,e);else if(har(c,m)<.5)s=r<e,o=e/r,s&&o*m<.1||!s&&c/o>.1?(p=lO(o*je(m)),p=c+p+p*c,p=r*je(p),a*=Yr(p)):(p=lO(je(c)/o),p=m+p+p*m,p=e*je(p),a*=Yr(p));else if(wa(c)<wa(m))if(b=r*je(c)+e*Lr(i*v/l),b<=Ft||b>=Qr){if(b+=Lr(a),b>=Qr)return NaN;a=Yr(b)}else a*=Yr(b);else if(b=e*je(m)+r*Lr(t*v/f),b<=Ft||b>=Qr){if(b+=Lr(a),b>=Qr)return NaN;a=Yr(b)}else a*=Yr(b);else if(h=t*v/f,g=i*v/l,c=r*Lr(h),m=e*Lr(g),c>=Qr||c<=Ft||m>=Qr||m<=Ft)if(r<e)if(y=Jr(g,e/r),p=r*(Lr(h)+Lr(y)),p<Qr&&p>Ft)a*=Jr(y*h,r);else{if(m+=c+Lr(a),m>=Qr)return NaN;a=Yr(m)}else if(y=Jr(h,r/e),p=(Lr(y)+Lr(g))*e,p<Qr&&p>Ft)a*=Jr(y*g,e);else{if(m+=c+Lr(a),m>=Qr)return NaN;a=Yr(m)}else a*=Jr(h,r)*Jr(g,e);return a}pO.exports=bar});var gO=u((y6r,mO)=>{"use strict";var dar=$o(),Ear=ba(),_ar={keep:!0,maxIter:1e3};function Aar(r,e,t,i){var n=0;return a;function a(){var s,o,f;return o=(r+n-1)*(r+e+n-1)*n*(e-n)*t*t,s=r+2*n-1,o/=s*s,f=n,f+=n*(e-n)*t/(r+2*n-1),f+=(r+n)*(r*i-e*t+1+n*(2-t))/(r+2*n+1),n+=1,[o,f]}}function Tar(r,e,t,i,n,a){var s,o,f;return s=Ear(r,e,t,i,n),a&&(a[1]=s),s===0?s:(f=Aar(r,e,t,i),o=dar(f,_ar),s/o)}mO.exports=Tar});var yO=u((q6r,hO)=>{"use strict";function Nar(r,e){var t=0,i;if(r===0)return e;if(e===0)return r;for(;(r&1)===0&&(e&1)===0;)r>>>=1,e>>>=1,t+=1;for(;(r&1)===0;)r>>>=1;for(;e;){for(;(e&1)===0;)e>>>=1;r>e&&(i=e,e=r,r=i),e-=r}return r<<t}hO.exports=Nar});var wO=u((w6r,qO)=>{"use strict";function Oar(r,e){var t=1,i;if(r===0)return e;if(e===0)return r;for(;r%2===0&&e%2===0;)r/=2,e/=2,t*=2;for(;r%2===0;)r/=2;for(;e;){for(;e%2===0;)e/=2;r>e&&(i=e,e=r,r=i),e-=r}return t*r}qO.exports=Oar});var NO=u((b6r,TO)=>{"use strict";var bO=F(),dO=cr(),EO=Y(),_O=or(),AO=Ri(),Sar=yO(),Iar=wO();function Lar(r,e){return bO(r)||bO(e)?NaN:r===EO||e===EO||r===_O||e===_O?NaN:dO(r)&&dO(e)?(r<0&&(r=-r),e<0&&(e=-e),r<=AO&&e<=AO?Sar(r,e):Iar(r,e)):NaN}TO.exports=Lar});var SO=u((d6r,OO)=>{"use strict";var Par=NO();OO.exports=Par});var FO=u((E6r,PO)=>{"use strict";var Far=Fi(),Rar=Y(),IO=cr(),LO=F(),Mar=mn(),Var=D(),Car=SO();function o0(r,e){var t,i,n,a,s,o,f;if(LO(r)||LO(e))return NaN;if(!IO(r)||!IO(e))return NaN;if(e<0||(i=1,r<0&&(r=-r+e-1,Mar(e)&&(i*=-1)),e>r))return 0;if(e===0||e===r)return i;if(e===1||e===r-1)return i*r;for(r-e<e&&(e=r-e),f=Var(Far/r),t=1,s=1;s<=e&&!(t>f);s++)t*=r,t/=s,r-=1;return s>e?i*t:(n=o0(r,e-s+1),n===Rar?i*n:(a=o0(e,e-s+1),o=Car(n,a),n/=o,a/=o,t/=a,i*t*n))}PO.exports=o0});var MO=u((_6r,RO)=>{"use strict";var Gar=FO();RO.exports=Gar});var GO=u((A6r,CO)=>{"use strict";var VO=MO(),et=D(),Ei=W(),Bar=lt();function jar(r,e,t,i){var n,a,s,o,f;if(a=Ei(t,r),a>Bar)for(o=a,f=et(r-1);f>e;f--)o*=(f+1)*i/((r-f)*t),a+=o;else if(s=et(r*t),s<=e+1&&(s=et(e+2)),a=Ei(t,s)*Ei(i,r-s),a*=VO(et(r),et(s)),a===0)for(f=s-1;f>e;f--)a+=Ei(t,f)*Ei(i,r-f),a*=VO(et(r),et(f));else{for(o=a,n=a,f=s-1;f>e;f--)o*=(f+1)*i/((r-f)*t),a+=o;for(o=n,f=s+1;f<=r;f++)o*=(r-f+1)*t/(f*i),a+=o}return a}CO.exports=jar});var jO=u((T6r,BO)=>{"use strict";var Har=ba();function Uar(r,e,t,i,n,a,s){var o,f,l,v;if(o=Har(r,e,t,i,a),s&&(s[1]=o),o/=r,o===0)return o;for(l=1,f=1,v=0;v<n-1;++v)f*=(r+e+v)*t/(r+v+1),l+=f;return o*=l,o}BO.exports=Uar});var kO=u((N6r,WO)=>{"use strict";var f0=hi(),xar=St(),War=me(),kar=ir(),v0=rr(),da=W(),_i=U(),Xar=lt(),HO=ge(),UO=rt(),l0=Ot(),Dar=ze(),xO={maxTerms:100};function Yar(r,e,t,i){var n=1-e,a=1;return s;function s(){var o=i/r;return r+=1,i*=n*t/a,a+=1,n+=1,o}}function Jar(r,e,t,i,n,a,s){var o,f,l,v,c,m,p,y;return n?(p=r+e,f=r+l0-.5,l=e+l0-.5,v=p+l0-.5,o=f0(p)/(f0(r)*f0(e)),c=_i(v/l)*(e-.5),m=_i(t*v/f)*r,c>UO&&c<HO&&m>UO&&m<HO?(r*e<l*10?o*=v0((e-.5)*War(r/l)):o*=da(v/l,e-.5),o*=da(t*v/f,r),o*=kar(f/Dar),a&&(a[1]=o*da(s,e))):(o=_i(o)+c+m+(_i(f)-1)/2,a&&(a[1]=v0(o+e*_i(s))),o=v0(o))):o=da(t,r),o<Xar?i:(y=Yar(r,e,t,o),xO.initialValue=i,xar(y,xO))}WO.exports=Jar});var m0=u((O6r,KO)=>{"use strict";var Qar=F(),Zar=gi(),Ea=D(),XO=me(),DO=x_(),Pr=K_(),c0=ir(),Kar=rr(),Ai=W(),$ar=ut(),YO=Nt(),_a=la(),JO=lt(),zar=Ri(),rur=nA(),ZO=ht(),He=$N(),p0=rO(),eur=ba(),QO=gO(),tur=GO(),Ti=jO(),Zr=kO(),iur=1/ZO;function nur(r,e,t,i,n,a,s,o){var f,l,v,c,m,p,y,h,g,q,b,w;if(w=1-r,y=o,h=o+s,a[h]=-1,Qar(r)||r<0||r>1)return a[y]=NaN,a[h]=NaN,a;if(i){if(e<0||t<0)return a[y]=NaN,a[h]=NaN,a;if(e===0){if(t===0)return a[y]=NaN,a[h]=NaN,a;if(t>0)return a[y]=n?0:1,a}else if(t===0&&e>0)return a[y]=n?1:0,a}else if(e<=0||t<=0)return a[y]=NaN,a[h]=NaN,a;return r===0?(e===1?a[h]=1:a[h]=e<1?_a/2:JO*2,n?(a[y]=i?1:Pr(e,t),a):(a[y]=0,a)):r===1?(t===1?a[h]=1:a[h]=t<1?_a/2:JO*2,n?a[y]=0:a[y]=i?1:Pr(e,t),a):e===.5&&t===.5?(a[h]=iur*c0(w*r),b=DO(c0(n?w:r)),b/=rur,i||(b*=ZO),a[y]=b,a):(e===1&&(p=t,t=e,e=p,p=w,w=r,r=p,n=!n),t===1?e===1?(a[y]=n?w:r,a[h]=1,a):(a[h]=e*Ai(r,e-1),w<.5?b=n?-Zar(e*XO(-w)):Kar(e*XO(-w)):b=n?-(Ai(r,e)-1):Ai(r,e),i||(b/=e),a[y]=b,a):(YO(e,t)<=1?(r>.5&&(p=t,t=e,e=p,p=w,w=r,r=p,n=!n),$ar(e,t)<=1?e>=YO(.2,t)||Ai(r,e)<=.9?n?(v=-(i?1:Pr(e,t)),n=!1,v=-Zr(e,t,r,v,i,a,w)):v=Zr(e,t,r,0,i,a,w):(p=t,t=e,e=p,p=w,w=r,r=p,n=!n,w>=.3?n?(v=-(i?1:Pr(e,t)),n=!1,v=-Zr(e,t,r,v,i,a,w)):v=Zr(e,t,r,0,i,a,w):(i?l=1:l=p0(e+t,e,20),v=Ti(e,t,r,w,20,i,a),n?(v-=i?1:Pr(e,t),n=!1,v=-He(e+20,t,r,w,v,l,i)):v=He(e+20,t,r,w,v,l,i))):t<=1||r<.1&&Ai(t*r,e)<=.7?n?(v=-(i?1:Pr(e,t)),n=!1,v=-Zr(e,t,r,v,i,a,w)):v=Zr(e,t,r,0,i,a,w):(p=t,t=e,e=p,p=w,w=r,r=p,n=!n,w>=.3?n?(v=-(i?1:Pr(e,t)),n=!1,v=-Zr(e,t,r,v,i,a,w)):v=Zr(e,t,r,0,i,a,w):e>=15?n?(v=-(i?1:Pr(e,t)),n=!1,v=-He(e,t,r,w,v,1,i)):v=He(e,t,r,w,0,1,i):(i?l=1:l=p0(e+t,e,20),v=Ti(e,t,r,w,20,i,a),n?(v-=i?1:Pr(e,t),n=!1,v=-He(e+20,t,r,w,v,l,i)):v=He(e+20,t,r,w,v,l,i)))):(e<t?f=e-(e+t)*r:f=(e+t)*w-t,f<0&&(p=t,t=e,e=p,p=w,w=r,r=p,n=!n),t<40?Ea(e)===e&&Ea(t)===t&&e<zar-100?(g=e-1,q=t+g,v=tur(q,g,r,w),i||(v*=Pr(e,t))):t*r<=.7?n?(v=-(i?1:Pr(e,t)),n=!1,v=-Zr(e,t,r,v,i,a,w)):v=Zr(e,t,r,0,i,a,w):e>15?(q=Ea(t),q===t&&(q-=1),c=t-q,i?l=1:l=p0(e+c,c,q),v=Ti(c,e,w,r,q,i),v=He(e,c,r,w,v,1,i),v/=l):i?(q=Ea(t),c=t-q,c<=0&&(q-=1,c+=1),v=Ti(c,e,w,r,q,i),v+=Ti(e,c,r,w,20,i),n&&(v-=1),v=He(e+20,c,r,w,v,1,i),n&&(v=-v,n=!1)):v=QO(e,t,r,w,i,a):v=QO(e,t,r,w,i,a)),a[h]<0&&(a[h]=eur(e,t,r,w,!0)),m=w*r,a[h]!==0&&(_a*m<a[h]?a[h]=_a/2:a[h]/=m),a[y]=n?(i?1:Pr(e,t))-v:v,a))}KO.exports=nur});var zO=u((S6r,$O)=>{"use strict";var aur=m0();function uur(r,e,t,i,n){return aur(r,e,t,i,n,[0,0],1,0)}$O.exports=uur});var tS=u((I6r,eS)=>{"use strict";var sur=A(),rS=zO(),our=m0();sur(rS,"assign",our);eS.exports=rS});var nS=u((L6r,iS)=>{"use strict";var fur=tS().assign;function vur(r,e,t,i,n){var a=[0,0];return i=i!==!1,n=n===!0,fur(r,e,t,i,n,a,1,0),a[0]}iS.exports=vur});var g0=u((P6r,aS)=>{"use strict";var lur=nS();aS.exports=lur});var fS=u((F6r,oS)=>{"use strict";var uS=g0(),sS=F(),cur=W();function pur(r,e){var t,i,n;return sS(r)||sS(e)||e<=0?NaN:r===0?.5:(t=cur(r,2),e>2*t?(n=t/(e+t),i=uS(n,.5,e/2,!0,!0)/2):(n=e/(e+t),i=uS(n,e/2,.5,!0,!1)/2),r>0?1-i:i)}oS.exports=pur});var pS=u((R6r,cS)=>{"use strict";var mur=ur(),vS=g0(),lS=F(),gur=W();function hur(r){if(lS(r)||r<=0)return mur(NaN);return e;function e(t){var i,n,a;return lS(t)?NaN:t===0?.5:(i=gur(t,2),r>2*i?(a=i/(r+i),n=vS(a,.5,r/2,!0,!0)/2):(a=r/(r+i),n=vS(a,r/2,.5,!0,!1)/2),t>0?1-n:n)}}cS.exports=hur});var hS=u((M6r,gS)=>{"use strict";var yur=A(),mS=fS(),qur=pS();yur(mS,"factory",qur);gS.exports=mS});var wur=Tr(D5()),bur=Tr(Cy()),dur=Tr(O9()),Eur=Tr(Gq()),_ur=Tr(Bb()),Aur=Tr($b()),Tur=Tr(go()),Nur=Tr(kd()),Our=Tr(fE()),Sur=Tr(IE()),Iur=Tr(c_()),Lur=Tr(hS());var export_pnorm=Iur.default;var export_pt=Lur.default;var export_rbeta=_ur.default;var export_rbinom=bur.default;var export_rdunif=Sur.default;var export_rexp=Aur.default;var export_rgamma=Tur.default;var export_rhyper=dur.default;var export_rnorm=wur.default;var export_rpois=Eur.default;var export_rt=Nur.default;var export_runif=Our.default;export{export_pnorm as pnorm,export_pt as pt,export_rbeta as rbeta,export_rbinom as rbinom,export_rdunif as rdunif,export_rexp as rexp,export_rgamma as rgamma,export_rhyper as rhyper,export_rnorm as rnorm,export_rpois as rpois,export_rt as rt,export_runif as runif};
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
*/
