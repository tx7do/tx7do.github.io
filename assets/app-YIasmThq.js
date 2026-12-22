const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/go_rust_hybrid_architecture.html-B_Rlqq42.js","assets/console-online-C1F69Doz.js","assets/go_wind_admin_ai_module.html-Ci-3btSO.js","assets/dashboard-QiVseJUK.js","assets/go_wind_admin_audit_compliance.html-Be8PIGjD.js","assets/online-sessions-D6c6BXYI.js","assets/go_wind_admin_authentication.html-BcCpb9hU.js","assets/go_wind_admin_multi_tenant_isolation.html-BRfDt6nk.js","assets/tenants-CpoQ-JnL.js","assets/go_wind_admin_plan_billing.html-BXttX80t.js","assets/rushwind_admin_contract_driven.html-DQ_ShDL_.js","assets/redoc-DXdiiiEo.js","assets/rushwind_admin_intro.html-BGGVieQ6.js"])))=>i.map(i=>d[i]);
/**
* @vue/shared v3.5.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ys(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Tt={},On=[],Oe=()=>{},Li=()=>!1,Ta=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),_o=t=>t.startsWith("onUpdate:"),Kt=Object.assign,xs=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},nc=Object.prototype.hasOwnProperty,vt=(t,e)=>nc.call(t,e),ot=Array.isArray,Gn=t=>Aa(t)==="[object Map]",Oi=t=>Aa(t)==="[object Set]",ir=t=>Aa(t)==="[object Date]",pt=t=>typeof t=="function",Ot=t=>typeof t=="string",ge=t=>typeof t=="symbol",ht=t=>t!==null&&typeof t=="object",Gi=t=>(ht(t)||pt(t))&&pt(t.then)&&pt(t.catch),Bi=Object.prototype.toString,Aa=t=>Bi.call(t),ac=t=>Aa(t).slice(8,-1),Wi=t=>Aa(t)==="[object Object]",mo=t=>Ot(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,fn=ys(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ho=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},oc=/-\w/g,$t=ho(t=>t.replace(oc,e=>e.slice(1).toUpperCase())),sc=/\B([A-Z])/g,ln=ho(t=>t.replace(sc,"-$1").toLowerCase()),ya=ho(t=>t.charAt(0).toUpperCase()+t.slice(1)),Bo=ho(t=>t?`on${ya(t)}`:""),Le=(t,e)=>!Object.is(t,e),Wo=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},Vi=(t,e,n,a=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:a,value:n})},rc=t=>{const e=parseFloat(t);return isNaN(e)?t:e},ic=t=>{const e=Ot(t)?Number(t):NaN;return isNaN(e)?t:e};let lr;const fo=()=>lr||(lr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function jn(t){if(ot(t)){const e={};for(let n=0;n<t.length;n++){const a=t[n],o=Ot(a)?dc(a):jn(a);if(o)for(const s in o)e[s]=o[s]}return e}else if(Ot(t)||ht(t))return t}const lc=/;(?![^(]*\))/g,pc=/:([^]+)/,cc=/\/\*[^]*?\*\//g;function dc(t){const e={};return t.replace(cc,"").split(lc).forEach(n=>{if(n){const a=n.split(pc);a.length>1&&(e[a[0].trim()]=a[1].trim())}}),e}function se(t){let e="";if(Ot(t))e=t;else if(ot(t))for(let n=0;n<t.length;n++){const a=se(t[n]);a&&(e+=a+" ")}else if(ht(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}function Vo(t){if(!t)return null;let{class:e,style:n}=t;return e&&!Ot(e)&&(t.class=se(e)),n&&(t.style=jn(n)),t}const uc="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",gc=ys(uc);function Mi(t){return!!t||t===""}function _c(t,e){if(t.length!==e.length)return!1;let n=!0;for(let a=0;n&&a<t.length;a++)n=Ps(t[a],e[a]);return n}function Ps(t,e){if(t===e)return!0;let n=ir(t),a=ir(e);if(n||a)return n&&a?t.getTime()===e.getTime():!1;if(n=ge(t),a=ge(e),n||a)return t===e;if(n=ot(t),a=ot(e),n||a)return n&&a?_c(t,e):!1;if(n=ht(t),a=ht(e),n||a){if(!n||!a)return!1;const o=Object.keys(t).length,s=Object.keys(e).length;if(o!==s)return!1;for(const i in t){const l=t.hasOwnProperty(i),p=e.hasOwnProperty(i);if(l&&!p||!l&&p||!Ps(t[i],e[i]))return!1}}return String(t)===String(e)}const Fi=t=>!!(t&&t.__v_isRef===!0),mt=t=>Ot(t)?t:t==null?"":ot(t)||ht(t)&&(t.toString===Bi||!pt(t.toString))?Fi(t)?mt(t.value):JSON.stringify(t,Ni,2):String(t),Ni=(t,e)=>Fi(e)?Ni(t,e.value):Gn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[a,o],s)=>(n[Mo(a,s)+" =>"]=o,n),{})}:Oi(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>Mo(n))}:ge(e)?Mo(e):ht(e)&&!ot(e)&&!Wi(e)?String(e):e,Mo=(t,e="")=>{var n;return ge(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Jt;class mc{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Jt,!e&&Jt&&(this.index=(Jt.scopes||(Jt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].pause();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].resume();for(e=0,n=this.effects.length;e<n;e++)this.effects[e].resume()}}run(e){if(this._active){const n=Jt;try{return Jt=this,e()}finally{Jt=n}}}on(){++this._on===1&&(this.prevScope=Jt,Jt=this)}off(){this._on>0&&--this._on===0&&(Jt=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let n,a;for(n=0,a=this.effects.length;n<a;n++)this.effects[n].stop();for(this.effects.length=0,n=0,a=this.cleanups.length;n<a;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,a=this.scopes.length;n<a;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function Ki(){return Jt}function hc(t,e=!1){Jt&&Jt.cleanups.push(t)}let Rt;const Fo=new WeakSet;class Hi{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Jt&&Jt.active&&Jt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Fo.has(this)&&(Fo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Zi(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,pr(this),Ui(this);const e=Rt,n=ke;Rt=this,ke=!0;try{return this.fn()}finally{ji(this),Rt=e,ke=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Is(e);this.deps=this.depsTail=void 0,pr(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Fo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){rs(this)&&this.run()}get dirty(){return rs(this)}}let qi=0,sa,ra;function Zi(t,e=!1){if(t.flags|=8,e){t.next=ra,ra=t;return}t.next=sa,sa=t}function Rs(){qi++}function ws(){if(--qi>0)return;if(ra){let e=ra;for(ra=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;sa;){let e=sa;for(sa=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(a){t||(t=a)}e=n}}if(t)throw t}function Ui(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ji(t){let e,n=t.depsTail,a=n;for(;a;){const o=a.prevDep;a.version===-1?(a===n&&(n=o),Is(a),fc(a)):e=a,a.dep.activeLink=a.prevActiveLink,a.prevActiveLink=void 0,a=o}t.deps=e,t.depsTail=n}function rs(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&($i(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function $i(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===ga)||(t.globalVersion=ga,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!rs(t))))return;t.flags|=2;const e=t.dep,n=Rt,a=ke;Rt=t,ke=!0;try{Ui(t);const o=t.fn(t._value);(e.version===0||Le(o,t._value))&&(t.flags|=128,t._value=o,e.version++)}catch(o){throw e.version++,o}finally{Rt=n,ke=a,ji(t),t.flags&=-3}}function Is(t,e=!1){const{dep:n,prevSub:a,nextSub:o}=t;if(a&&(a.nextSub=o,t.prevSub=void 0),o&&(o.prevSub=a,t.nextSub=void 0),n.subs===t&&(n.subs=a,!a&&n.computed)){n.computed.flags&=-5;for(let s=n.computed.deps;s;s=s.nextDep)Is(s,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function fc(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let ke=!0;const zi=[];function Qe(){zi.push(ke),ke=!1}function Je(){const t=zi.pop();ke=t===void 0?!0:t}function pr(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Rt;Rt=void 0;try{e()}finally{Rt=n}}}let ga=0;class vc{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class vo{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Rt||!ke||Rt===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Rt)n=this.activeLink=new vc(Rt,this),Rt.deps?(n.prevDep=Rt.depsTail,Rt.depsTail.nextDep=n,Rt.depsTail=n):Rt.deps=Rt.depsTail=n,Qi(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const a=n.nextDep;a.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=a),n.prevDep=Rt.depsTail,n.nextDep=void 0,Rt.depsTail.nextDep=n,Rt.depsTail=n,Rt.deps===n&&(Rt.deps=a)}return n}trigger(e){this.version++,ga++,this.notify(e)}notify(e){Rs();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{ws()}}}function Qi(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let a=e.deps;a;a=a.nextDep)Qi(a)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const eo=new WeakMap,vn=Symbol(""),is=Symbol(""),_a=Symbol("");function Xt(t,e,n){if(ke&&Rt){let a=eo.get(t);a||eo.set(t,a=new Map);let o=a.get(n);o||(a.set(n,o=new vo),o.map=a,o.key=n),o.track()}}function Ue(t,e,n,a,o,s){const i=eo.get(t);if(!i){ga++;return}const l=p=>{p&&p.trigger()};if(Rs(),e==="clear")i.forEach(l);else{const p=ot(t),c=p&&mo(n);if(p&&n==="length"){const d=Number(a);i.forEach((u,g)=>{(g==="length"||g===_a||!ge(g)&&g>=d)&&l(u)})}else switch((n!==void 0||i.has(void 0))&&l(i.get(n)),c&&l(i.get(_a)),e){case"add":p?c&&l(i.get("length")):(l(i.get(vn)),Gn(t)&&l(i.get(is)));break;case"delete":p||(l(i.get(vn)),Gn(t)&&l(i.get(is)));break;case"set":Gn(t)&&l(i.get(vn));break}}ws()}function bc(t,e){const n=eo.get(t);return n&&n.get(e)}function Pn(t){const e=ut(t);return e===t?e:(Xt(e,"iterate",_a),ue(t)?e:e.map(Ae))}function bo(t){return Xt(t=ut(t),"iterate",_a),t}function Ce(t,e){return Xe(t)?Kn(on(t)?Ae(e):e):Ae(e)}const Ec={__proto__:null,[Symbol.iterator](){return No(this,Symbol.iterator,t=>Ce(this,t))},concat(...t){return Pn(this).concat(...t.map(e=>ot(e)?Pn(e):e))},entries(){return No(this,"entries",t=>(t[1]=Ce(this,t[1]),t))},every(t,e){return Me(this,"every",t,e,void 0,arguments)},filter(t,e){return Me(this,"filter",t,e,n=>n.map(a=>Ce(this,a)),arguments)},find(t,e){return Me(this,"find",t,e,n=>Ce(this,n),arguments)},findIndex(t,e){return Me(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Me(this,"findLast",t,e,n=>Ce(this,n),arguments)},findLastIndex(t,e){return Me(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Me(this,"forEach",t,e,void 0,arguments)},includes(...t){return Ko(this,"includes",t)},indexOf(...t){return Ko(this,"indexOf",t)},join(t){return Pn(this).join(t)},lastIndexOf(...t){return Ko(this,"lastIndexOf",t)},map(t,e){return Me(this,"map",t,e,void 0,arguments)},pop(){return Jn(this,"pop")},push(...t){return Jn(this,"push",t)},reduce(t,...e){return cr(this,"reduce",t,e)},reduceRight(t,...e){return cr(this,"reduceRight",t,e)},shift(){return Jn(this,"shift")},some(t,e){return Me(this,"some",t,e,void 0,arguments)},splice(...t){return Jn(this,"splice",t)},toReversed(){return Pn(this).toReversed()},toSorted(t){return Pn(this).toSorted(t)},toSpliced(...t){return Pn(this).toSpliced(...t)},unshift(...t){return Jn(this,"unshift",t)},values(){return No(this,"values",t=>Ce(this,t))}};function No(t,e,n){const a=bo(t),o=a[e]();return a!==t&&!ue(t)&&(o._next=o.next,o.next=()=>{const s=o._next();return s.done||(s.value=n(s.value)),s}),o}const kc=Array.prototype;function Me(t,e,n,a,o,s){const i=bo(t),l=i!==t&&!ue(t),p=i[e];if(p!==kc[e]){const u=p.apply(t,s);return l?Ae(u):u}let c=n;i!==t&&(l?c=function(u,g){return n.call(this,Ce(t,u),g,t)}:n.length>2&&(c=function(u,g){return n.call(this,u,g,t)}));const d=p.call(i,c,a);return l&&o?o(d):d}function cr(t,e,n,a){const o=bo(t),s=o!==t&&!ue(t);let i=n,l=!1;o!==t&&(s?(l=a.length===0,i=function(c,d,u){return l&&(l=!1,c=Ce(t,c)),n.call(this,c,Ce(t,d),u,t)}):n.length>3&&(i=function(c,d,u){return n.call(this,c,d,u,t)}));const p=o[e](i,...a);return l?Ce(t,p):p}function Ko(t,e,n){const a=ut(t);Xt(a,"iterate",_a);const o=a[e](...n);return(o===-1||o===!1)&&To(n[0])?(n[0]=ut(n[0]),a[e](...n)):o}function Jn(t,e,n=[]){Qe(),Rs();const a=ut(t)[e].apply(t,n);return ws(),Je(),a}const Tc=ys("__proto__,__v_isRef,__isVue"),Ji=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(ge));function Ac(t){ge(t)||(t=String(t));const e=ut(this);return Xt(e,"has",t),e.hasOwnProperty(t)}class Xi{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,a){if(n==="__v_skip")return e.__v_skip;const o=this._isReadonly,s=this._isShallow;if(n==="__v_isReactive")return!o;if(n==="__v_isReadonly")return o;if(n==="__v_isShallow")return s;if(n==="__v_raw")return a===(o?s?ol:al:s?nl:el).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(a)?e:void 0;const i=ot(e);if(!o){let p;if(i&&(p=Ec[n]))return p;if(n==="hasOwnProperty")return Ac}const l=Reflect.get(e,n,Gt(e)?e:a);if((ge(n)?Ji.has(n):Tc(n))||(o||Xt(e,"get",n),s))return l;if(Gt(l)){const p=i&&mo(n)?l:l.value;return o&&ht(p)?Nn(p):p}return ht(l)?o?Nn(l):Tn(l):l}}class Yi extends Xi{constructor(e=!1){super(!1,e)}set(e,n,a,o){let s=e[n];const i=ot(e)&&mo(n);if(!this._isShallow){const c=Xe(s);if(!ue(a)&&!Xe(a)&&(s=ut(s),a=ut(a)),!i&&Gt(s)&&!Gt(a))return c||(s.value=a),!0}const l=i?Number(n)<e.length:vt(e,n),p=Reflect.set(e,n,a,Gt(e)?e:o);return e===ut(o)&&(l?Le(a,s)&&Ue(e,"set",n,a):Ue(e,"add",n,a)),p}deleteProperty(e,n){const a=vt(e,n);e[n];const o=Reflect.deleteProperty(e,n);return o&&a&&Ue(e,"delete",n,void 0),o}has(e,n){const a=Reflect.has(e,n);return(!ge(n)||!Ji.has(n))&&Xt(e,"has",n),a}ownKeys(e){return Xt(e,"iterate",ot(e)?"length":vn),Reflect.ownKeys(e)}}class tl extends Xi{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const yc=new Yi,xc=new tl,Pc=new Yi(!0),Rc=new tl(!0),ls=t=>t,Wa=t=>Reflect.getPrototypeOf(t);function wc(t,e,n){return function(...a){const o=this.__v_raw,s=ut(o),i=Gn(s),l=t==="entries"||t===Symbol.iterator&&i,p=t==="keys"&&i,c=o[t](...a),d=n?ls:e?Kn:Ae;return!e&&Xt(s,"iterate",p?is:vn),Kt(Object.create(c),{next(){const{value:u,done:g}=c.next();return g?{value:u,done:g}:{value:l?[d(u[0]),d(u[1])]:d(u),done:g}}})}}function Va(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Ic(t,e){const n={get(o){const s=this.__v_raw,i=ut(s),l=ut(o);t||(Le(o,l)&&Xt(i,"get",o),Xt(i,"get",l));const{has:p}=Wa(i),c=e?ls:t?Kn:Ae;if(p.call(i,o))return c(s.get(o));if(p.call(i,l))return c(s.get(l));s!==i&&s.get(o)},get size(){const o=this.__v_raw;return!t&&Xt(ut(o),"iterate",vn),o.size},has(o){const s=this.__v_raw,i=ut(s),l=ut(o);return t||(Le(o,l)&&Xt(i,"has",o),Xt(i,"has",l)),o===l?s.has(o):s.has(o)||s.has(l)},forEach(o,s){const i=this,l=i.__v_raw,p=ut(l),c=e?ls:t?Kn:Ae;return!t&&Xt(p,"iterate",vn),l.forEach((d,u)=>o.call(s,c(d),c(u),i))}};return Kt(n,t?{add:Va("add"),set:Va("set"),delete:Va("delete"),clear:Va("clear")}:{add(o){const s=ut(this),i=Wa(s),l=ut(o),p=!e&&!ue(o)&&!Xe(o)?l:o;return i.has.call(s,p)||Le(o,p)&&i.has.call(s,o)||Le(l,p)&&i.has.call(s,l)||(s.add(p),Ue(s,"add",p,p)),this},set(o,s){!e&&!ue(s)&&!Xe(s)&&(s=ut(s));const i=ut(this),{has:l,get:p}=Wa(i);let c=l.call(i,o);c||(o=ut(o),c=l.call(i,o));const d=p.call(i,o);return i.set(o,s),c?Le(s,d)&&Ue(i,"set",o,s):Ue(i,"add",o,s),this},delete(o){const s=ut(this),{has:i,get:l}=Wa(s);let p=i.call(s,o);p||(o=ut(o),p=i.call(s,o)),l&&l.call(s,o);const c=s.delete(o);return p&&Ue(s,"delete",o,void 0),c},clear(){const o=ut(this),s=o.size!==0,i=o.clear();return s&&Ue(o,"clear",void 0,void 0),i}}),["keys","values","entries",Symbol.iterator].forEach(o=>{n[o]=wc(o,t,e)}),n}function Eo(t,e){const n=Ic(t,e);return(a,o,s)=>o==="__v_isReactive"?!t:o==="__v_isReadonly"?t:o==="__v_raw"?a:Reflect.get(vt(n,o)&&o in a?n:a,o,s)}const Dc={get:Eo(!1,!1)},Sc={get:Eo(!1,!0)},Cc={get:Eo(!0,!1)},Lc={get:Eo(!0,!0)},el=new WeakMap,nl=new WeakMap,al=new WeakMap,ol=new WeakMap;function Oc(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Gc(t){return t.__v_skip||!Object.isExtensible(t)?0:Oc(ac(t))}function Tn(t){return Xe(t)?t:ko(t,!1,yc,Dc,el)}function sl(t){return ko(t,!1,Pc,Sc,nl)}function Nn(t){return ko(t,!0,xc,Cc,al)}function Bc(t){return ko(t,!0,Rc,Lc,ol)}function ko(t,e,n,a,o){if(!ht(t)||t.__v_raw&&!(e&&t.__v_isReactive))return t;const s=Gc(t);if(s===0)return t;const i=o.get(t);if(i)return i;const l=new Proxy(t,s===2?a:n);return o.set(t,l),l}function on(t){return Xe(t)?on(t.__v_raw):!!(t&&t.__v_isReactive)}function Xe(t){return!!(t&&t.__v_isReadonly)}function ue(t){return!!(t&&t.__v_isShallow)}function To(t){return t?!!t.__v_raw:!1}function ut(t){const e=t&&t.__v_raw;return e?ut(e):t}function Wc(t){return!vt(t,"__v_skip")&&Object.isExtensible(t)&&Vi(t,"__v_skip",!0),t}const Ae=t=>ht(t)?Tn(t):t,Kn=t=>ht(t)?Nn(t):t;function Gt(t){return t?t.__v_isRef===!0:!1}function zt(t){return rl(t,!1)}function Et(t){return rl(t,!0)}function rl(t,e){return Gt(t)?t:new Vc(t,e)}class Vc{constructor(e,n){this.dep=new vo,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:ut(e),this._value=n?e:Ae(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,a=this.__v_isShallow||ue(e)||Xe(e);e=a?e:ut(e),Le(e,n)&&(this._rawValue=e,this._value=a?e:Ae(e),this.dep.trigger())}}function H(t){return Gt(t)?t.value:t}function At(t){return pt(t)?t():H(t)}const Mc={get:(t,e,n)=>e==="__v_raw"?t:H(Reflect.get(t,e,n)),set:(t,e,n,a)=>{const o=t[e];return Gt(o)&&!Gt(n)?(o.value=n,!0):Reflect.set(t,e,n,a)}};function il(t){return on(t)?t:new Proxy(t,Mc)}class Fc{constructor(e){this.__v_isRef=!0,this._value=void 0;const n=this.dep=new vo,{get:a,set:o}=e(n.track.bind(n),n.trigger.bind(n));this._get=a,this._set=o}get value(){return this._value=this._get()}set value(e){this._set(e)}}function ll(t){return new Fc(t)}function pl(t){const e=ot(t)?new Array(t.length):{};for(const n in t)e[n]=dl(t,n);return e}class Nc{constructor(e,n,a){this._object=e,this._defaultValue=a,this.__v_isRef=!0,this._value=void 0,this._key=ge(n)?n:String(n),this._raw=ut(e);let o=!0,s=e;if(!ot(e)||ge(this._key)||!mo(this._key))do o=!To(s)||ue(s);while(o&&(s=s.__v_raw));this._shallow=o}get value(){let e=this._object[this._key];return this._shallow&&(e=H(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&Gt(this._raw[this._key])){const n=this._object[this._key];if(Gt(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return bc(this._raw,this._key)}}class Kc{constructor(e){this._getter=e,this.__v_isRef=!0,this.__v_isReadonly=!0,this._value=void 0}get value(){return this._value=this._getter()}}function cl(t,e,n){return Gt(t)?t:pt(t)?new Kc(t):ht(t)&&arguments.length>1?dl(t,e,n):zt(t)}function dl(t,e,n){return new Nc(t,e,n)}class Hc{constructor(e,n,a){this.fn=e,this.setter=n,this._value=void 0,this.dep=new vo(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ga-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=a}notify(){if(this.flags|=16,!(this.flags&8)&&Rt!==this)return Zi(this,!0),!0}get value(){const e=this.dep.track();return $i(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function qc(t,e,n=!1){let a,o;return pt(t)?a=t:(a=t.get,o=t.set),new Hc(a,o,n)}const Ma={},no=new WeakMap;let gn;function Zc(t,e=!1,n=gn){if(n){let a=no.get(n);a||no.set(n,a=[]),a.push(t)}}function Uc(t,e,n=Tt){const{immediate:a,deep:o,once:s,scheduler:i,augmentJob:l,call:p}=n,c=E=>o?E:ue(E)||o===!1||o===0?je(E,1):je(E);let d,u,g,m,v=!1,b=!1;if(Gt(t)?(u=()=>t.value,v=ue(t)):on(t)?(u=()=>c(t),v=!0):ot(t)?(b=!0,v=t.some(E=>on(E)||ue(E)),u=()=>t.map(E=>{if(Gt(E))return E.value;if(on(E))return c(E);if(pt(E))return p?p(E,2):E()})):pt(t)?e?u=p?()=>p(t,2):t:u=()=>{if(g){Qe();try{g()}finally{Je()}}const E=gn;gn=d;try{return p?p(t,3,[m]):t(m)}finally{gn=E}}:u=Oe,e&&o){const E=u,M=o===!0?1/0:o;u=()=>je(E(),M)}const T=Ki(),I=()=>{d.stop(),T&&T.active&&xs(T.effects,d)};if(s&&e){const E=e;e=(...M)=>{E(...M),I()}}let y=b?new Array(t.length).fill(Ma):Ma;const h=E=>{if(!(!(d.flags&1)||!d.dirty&&!E))if(e){const M=d.run();if(o||v||(b?M.some((X,W)=>Le(X,y[W])):Le(M,y))){g&&g();const X=gn;gn=d;try{const W=[M,y===Ma?void 0:b&&y[0]===Ma?[]:y,m];y=M,p?p(e,3,W):e(...W)}finally{gn=X}}}else d.run()};return l&&l(h),d=new Hi(u),d.scheduler=i?()=>i(h,!1):h,m=E=>Zc(E,!1,d),g=d.onStop=()=>{const E=no.get(d);if(E){if(p)p(E,4);else for(const M of E)M();no.delete(d)}},e?a?h(!0):y=d.run():i?i(h.bind(null,!0),!0):d.run(),I.pause=d.pause.bind(d),I.resume=d.resume.bind(d),I.stop=I,I}function je(t,e=1/0,n){if(e<=0||!ht(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Gt(t))je(t.value,e,n);else if(ot(t))for(let a=0;a<t.length;a++)je(t[a],e,n);else if(Oi(t)||Gn(t))t.forEach(a=>{je(a,e,n)});else if(Wi(t)){for(const a in t)je(t[a],e,n);for(const a of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,a)&&je(t[a],e,n)}return t}/**
* @vue/runtime-core v3.5.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function xa(t,e,n,a){try{return a?t(...a):t()}catch(o){Pa(o,e,n)}}function ye(t,e,n,a){if(pt(t)){const o=xa(t,e,n,a);return o&&Gi(o)&&o.catch(s=>{Pa(s,e,n)}),o}if(ot(t)){const o=[];for(let s=0;s<t.length;s++)o.push(ye(t[s],e,n,a));return o}}function Pa(t,e,n,a=!0){const o=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:i}=e&&e.appContext.config||Tt;if(e){let l=e.parent;const p=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const d=l.ec;if(d){for(let u=0;u<d.length;u++)if(d[u](t,p,c)===!1)return}l=l.parent}if(s){Qe(),xa(s,null,10,[t,p,c]),Je();return}}jc(t,n,o,a,i)}function jc(t,e,n,a=!0,o=!1){if(o)throw t;console.error(t)}const oe=[];let Ie=-1;const Bn=[];let nn=null,Dn=0;const ul=Promise.resolve();let ao=null;function Ra(t){const e=ao||ul;return t?e.then(this?t.bind(this):t):e}function $c(t){let e=Ie+1,n=oe.length;for(;e<n;){const a=e+n>>>1,o=oe[a],s=ma(o);s<t||s===t&&o.flags&2?e=a+1:n=a}return e}function Ds(t){if(!(t.flags&1)){const e=ma(t),n=oe[oe.length-1];!n||!(t.flags&2)&&e>=ma(n)?oe.push(t):oe.splice($c(e),0,t),t.flags|=1,gl()}}function gl(){ao||(ao=ul.then(_l))}function zc(t){ot(t)?Bn.push(...t):nn&&t.id===-1?nn.splice(Dn+1,0,t):t.flags&1||(Bn.push(t),t.flags|=1),gl()}function dr(t,e,n=Ie+1){for(;n<oe.length;n++){const a=oe[n];if(a&&a.flags&2){if(t&&a.id!==t.uid)continue;oe.splice(n,1),n--,a.flags&4&&(a.flags&=-2),a(),a.flags&4||(a.flags&=-2)}}}function oo(t){if(Bn.length){const e=[...new Set(Bn)].sort((n,a)=>ma(n)-ma(a));if(Bn.length=0,nn){nn.push(...e);return}for(nn=e,Dn=0;Dn<nn.length;Dn++){const n=nn[Dn];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}nn=null,Dn=0}}const ma=t=>t.id==null?t.flags&2?-1:1/0:t.id;function _l(t){try{for(Ie=0;Ie<oe.length;Ie++){const e=oe[Ie];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),xa(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Ie<oe.length;Ie++){const e=oe[Ie];e&&(e.flags&=-2)}Ie=-1,oe.length=0,oo(),ao=null,(oe.length||Bn.length)&&_l()}}let jt=null,ml=null;function so(t){const e=jt;return jt=t,ml=t&&t.type.__scopeId||null,e}function kt(t,e=jt,n){if(!e||t._n)return t;const a=(...o)=>{a._d&&po(-1);const s=so(e);let i;try{i=t(...o)}finally{so(s),a._d&&po(1)}return i};return a._n=!0,a._c=!0,a._d=!0,a}function ro(t,e){if(jt===null)return t;const n=Po(jt),a=t.dirs||(t.dirs=[]);for(let o=0;o<e.length;o++){let[s,i,l,p=Tt]=e[o];s&&(pt(s)&&(s={mounted:s,updated:s}),s.deep&&je(i),a.push({dir:s,instance:n,value:i,oldValue:void 0,arg:l,modifiers:p}))}return t}function De(t,e,n,a){const o=t.dirs,s=e&&e.dirs;for(let i=0;i<o.length;i++){const l=o[i];s&&(l.oldValue=s[i].value);let p=l.dir[a];p&&(Qe(),ye(p,n,8,[t.el,l,t,e]),Je())}}function sn(t,e){if(Ut){let n=Ut.provides;const a=Ut.parent&&Ut.parent.provides;a===n&&(n=Ut.provides=Object.create(a)),n[t]=e}}function Qt(t,e,n=!1){const a=We();if(a||En){let o=En?En._context.provides:a?a.parent==null||a.ce?a.vnode.appContext&&a.vnode.appContext.provides:a.parent.provides:void 0;if(o&&t in o)return o[t];if(arguments.length>1)return n&&pt(e)?e.call(a&&a.proxy):e}}function hl(){return!!(We()||En)}const Qc=Symbol.for("v-scx"),Jc=()=>Qt(Qc);function Xc(t,e){return Ss(t,null,e)}function Yt(t,e,n){return Ss(t,e,n)}function Ss(t,e,n=Tt){const{immediate:a,deep:o,flush:s,once:i}=n,l=Kt({},n),p=e&&a||!e&&s!=="post";let c;if(Hn){if(s==="sync"){const m=Jc();c=m.__watcherHandles||(m.__watcherHandles=[])}else if(!p){const m=()=>{};return m.stop=Oe,m.resume=Oe,m.pause=Oe,m}}const d=Ut;l.call=(m,v,b)=>ye(m,d,v,b);let u=!1;s==="post"?l.scheduler=m=>{ie(m,d&&d.suspense)}:s!=="sync"&&(u=!0,l.scheduler=(m,v)=>{v?m():Ds(m)}),l.augmentJob=m=>{e&&(m.flags|=4),u&&(m.flags|=2,d&&(m.id=d.uid,m.i=d))};const g=Uc(t,e,l);return Hn&&(c?c.push(g):p&&g()),g}function Yc(t,e,n){const a=this.proxy,o=Ot(t)?t.includes(".")?fl(a,t):()=>a[t]:t.bind(a,a);let s;pt(e)?s=e:(s=e.handler,n=e);const i=Ia(this),l=Ss(o,s.bind(a),n);return i(),l}function fl(t,e){const n=e.split(".");return()=>{let a=t;for(let o=0;o<n.length&&a;o++)a=a[n[o]];return a}}const td=Symbol("_vte"),vl=t=>t.__isTeleport,Se=Symbol("_leaveCb"),Xn=Symbol("_enterCb");function ed(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return re(()=>{t.isMounted=!0}),Ls(()=>{t.isUnmounting=!0}),t}const _e=[Function,Array],bl={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:_e,onEnter:_e,onAfterEnter:_e,onEnterCancelled:_e,onBeforeLeave:_e,onLeave:_e,onAfterLeave:_e,onLeaveCancelled:_e,onBeforeAppear:_e,onAppear:_e,onAfterAppear:_e,onAppearCancelled:_e},El=t=>{const e=t.subTree;return e.component?El(e.component):e},nd={name:"BaseTransition",props:bl,setup(t,{slots:e}){const n=We(),a=ed();return()=>{const o=e.default&&Al(e.default(),!0);if(!o||!o.length)return;const s=kl(o),i=ut(t),{mode:l}=i;if(a.isLeaving)return Ho(s);const p=ur(s);if(!p)return Ho(s);let c=ps(p,i,a,n,u=>c=u);p.type!==Zt&&ha(p,c);let d=n.subTree&&ur(n.subTree);if(d&&d.type!==Zt&&!mn(d,p)&&El(n).type!==Zt){let u=ps(d,i,a,n);if(ha(d,u),l==="out-in"&&p.type!==Zt)return a.isLeaving=!0,u.afterLeave=()=>{a.isLeaving=!1,n.job.flags&8||n.update(),delete u.afterLeave,d=void 0},Ho(s);l==="in-out"&&p.type!==Zt?u.delayLeave=(g,m,v)=>{const b=Tl(a,d);b[String(d.key)]=d,g[Se]=()=>{m(),g[Se]=void 0,delete c.delayedLeave,d=void 0},c.delayedLeave=()=>{v(),delete c.delayedLeave,d=void 0}}:d=void 0}else d&&(d=void 0);return s}}};function kl(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==Zt){e=n;break}}return e}const ad=nd;function Tl(t,e){const{leavingVNodes:n}=t;let a=n.get(e.type);return a||(a=Object.create(null),n.set(e.type,a)),a}function ps(t,e,n,a,o){const{appear:s,mode:i,persisted:l=!1,onBeforeEnter:p,onEnter:c,onAfterEnter:d,onEnterCancelled:u,onBeforeLeave:g,onLeave:m,onAfterLeave:v,onLeaveCancelled:b,onBeforeAppear:T,onAppear:I,onAfterAppear:y,onAppearCancelled:h}=e,E=String(t.key),M=Tl(n,t),X=(D,L)=>{D&&ye(D,a,9,L)},W=(D,L)=>{const F=L[1];X(D,L),ot(D)?D.every(A=>A.length<=1)&&F():D.length<=1&&F()},x={mode:i,persisted:l,beforeEnter(D){let L=p;if(!n.isMounted)if(s)L=T||p;else return;D[Se]&&D[Se](!0);const F=M[E];F&&mn(t,F)&&F.el[Se]&&F.el[Se](),X(L,[D])},enter(D){if(M[E]===t)return;let L=c,F=d,A=u;if(!n.isMounted)if(s)L=I||c,F=y||d,A=h||u;else return;let B=!1;D[Xn]=q=>{B||(B=!0,q?X(A,[D]):X(F,[D]),x.delayedLeave&&x.delayedLeave(),D[Xn]=void 0)};const V=D[Xn].bind(null,!1);L?W(L,[D,V]):V()},leave(D,L){const F=String(t.key);if(D[Xn]&&D[Xn](!0),n.isUnmounting)return L();X(g,[D]);let A=!1;D[Se]=V=>{A||(A=!0,L(),V?X(b,[D]):X(v,[D]),D[Se]=void 0,M[F]===t&&delete M[F])};const B=D[Se].bind(null,!1);M[F]=t,m?W(m,[D,B]):B()},clone(D){const L=ps(D,e,n,a,o);return o&&o(L),L}};return x}function Ho(t){if(wa(t))return t=rn(t),t.children=null,t}function ur(t){if(!wa(t))return vl(t.type)&&t.children?kl(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&pt(n.default))return n.default()}}function ha(t,e){t.shapeFlag&6&&t.component?(t.transition=e,ha(t.component.subTree,e)):t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Al(t,e=!1,n){let a=[],o=0;for(let s=0;s<t.length;s++){let i=t[s];const l=n==null?i.key:String(n)+String(i.key!=null?i.key:s);i.type===bt?(i.patchFlag&128&&o++,a=a.concat(Al(i.children,e,l))):(e||i.type!==Zt)&&a.push(l!=null?rn(i,{key:l}):i)}if(o>1)for(let s=0;s<a.length;s++)a[s].patchFlag=-2;return a}function dt(t,e){return pt(t)?Kt({name:t.name},e,{setup:t}):t}function od(){const t=We();return t?(t.appContext.config.idPrefix||"v")+"-"+t.ids[0]+t.ids[1]++:""}function Cs(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function gr(t){const e=We(),n=Et(null);if(e){const o=e.refs===Tt?e.refs={}:e.refs;Object.defineProperty(o,t,{enumerable:!0,get:()=>n.value,set:s=>n.value=s})}return n}function _r(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const io=new WeakMap;function Wn(t,e,n,a,o=!1){if(ot(t)){t.forEach((b,T)=>Wn(b,e&&(ot(e)?e[T]:e),n,a,o));return}if(bn(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&Wn(t,e,n,a.component.subTree);return}const s=a.shapeFlag&4?Po(a.component):a.el,i=o?null:s,{i:l,r:p}=t,c=e&&e.r,d=l.refs===Tt?l.refs={}:l.refs,u=l.setupState,g=ut(u),m=u===Tt?Li:b=>_r(d,b)?!1:vt(g,b),v=(b,T)=>!(T&&_r(d,T));if(c!=null&&c!==p){if(mr(e),Ot(c))d[c]=null,m(c)&&(u[c]=null);else if(Gt(c)){const b=e;v(c,b.k)&&(c.value=null),b.k&&(d[b.k]=null)}}if(pt(p))xa(p,l,12,[i,d]);else{const b=Ot(p),T=Gt(p);if(b||T){const I=()=>{if(t.f){const y=b?m(p)?u[p]:d[p]:v()||!t.k?p.value:d[t.k];if(o)ot(y)&&xs(y,s);else if(ot(y))y.includes(s)||y.push(s);else if(b)d[p]=[s],m(p)&&(u[p]=d[p]);else{const h=[s];v(p,t.k)&&(p.value=h),t.k&&(d[t.k]=h)}}else b?(d[p]=i,m(p)&&(u[p]=i)):T&&(v(p,t.k)&&(p.value=i),t.k&&(d[t.k]=i))};if(i){const y=()=>{I(),io.delete(t)};y.id=-1,io.set(t,y),ie(y,n)}else mr(t),I()}}}function mr(t){const e=io.get(t);e&&(e.flags|=8,io.delete(t))}let hr=!1;const Rn=()=>{hr||(console.error("Hydration completed but contains mismatches."),hr=!0)},sd=t=>t.namespaceURI.includes("svg")&&t.tagName!=="foreignObject",rd=t=>t.namespaceURI.includes("MathML"),Fa=t=>{if(t.nodeType===1){if(sd(t))return"svg";if(rd(t))return"mathml"}},Cn=t=>t.nodeType===8;function id(t){const{mt:e,p:n,o:{patchProp:a,createText:o,nextSibling:s,parentNode:i,remove:l,insert:p,createComment:c}}=t,d=(h,E)=>{if(!E.hasChildNodes()){n(null,h,E),oo(),E._vnode=h;return}u(E.firstChild,h,null,null,null),oo(),E._vnode=h},u=(h,E,M,X,W,x=!1)=>{x=x||!!E.dynamicChildren;const D=Cn(h)&&h.data==="[",L=()=>b(h,E,M,X,W,D),{type:F,ref:A,shapeFlag:B,patchFlag:V}=E;let q=h.nodeType;E.el=h,V===-2&&(x=!1,E.dynamicChildren=null);let P=null;switch(F){case kn:q!==3?E.children===""?(p(E.el=o(""),i(h),h),P=h):P=L():(h.data!==E.children&&(Rn(),h.data=E.children),P=s(h));break;case Zt:y(h)?(P=s(h),I(E.el=h.content.firstChild,h,M)):q!==8||D?P=L():P=s(h);break;case la:if(D&&(h=s(h),q=h.nodeType),q===1||q===3){P=h;const Y=!E.children.length;for(let Z=0;Z<E.staticCount;Z++)Y&&(E.children+=P.nodeType===1?P.outerHTML:P.data),Z===E.staticCount-1&&(E.anchor=P),P=s(P);return D?s(P):P}else L();break;case bt:D?P=v(h,E,M,X,W,x):P=L();break;default:if(B&1)(q!==1||E.type.toLowerCase()!==h.tagName.toLowerCase())&&!y(h)?P=L():P=g(h,E,M,X,W,x);else if(B&6){E.slotScopeIds=W;const Y=i(h);if(D?P=T(h):Cn(h)&&h.data==="teleport start"?P=T(h,h.data,"teleport end"):P=s(h),e(E,Y,null,M,X,Fa(Y),x),bn(E)&&!E.type.__asyncResolved){let Z;D?(Z=it(bt),Z.anchor=P?P.previousSibling:Y.lastChild):Z=h.nodeType===3?Ge(""):it("div"),Z.el=h,E.component.subTree=Z}}else B&64?q!==8?P=L():P=E.type.hydrate(h,E,M,X,W,x,t,m):B&128&&(P=E.type.hydrate(h,E,M,X,Fa(i(h)),W,x,t,u))}return A!=null&&Wn(A,null,X,E),P},g=(h,E,M,X,W,x)=>{x=x||!!E.dynamicChildren;const{type:D,props:L,patchFlag:F,shapeFlag:A,dirs:B,transition:V}=E,q=D==="input"||D==="option";if(q||F!==-1){B&&De(E,null,M,"created");let P=!1;if(y(h)){P=Nl(null,V)&&M&&M.vnode.props&&M.vnode.props.appear;const Z=h.content.firstChild;if(P){const st=Z.getAttribute("class");st&&(Z.$cls=st),V.beforeEnter(Z)}I(Z,h,M),E.el=h=Z}if(A&16&&!(L&&(L.innerHTML||L.textContent))){let Z=m(h.firstChild,E,h,M,X,W,x);for(;Z;){Na(h,1)||Rn();const st=Z;Z=Z.nextSibling,l(st)}}else if(A&8){let Z=E.children;Z[0]===`
`&&(h.tagName==="PRE"||h.tagName==="TEXTAREA")&&(Z=Z.slice(1));const{textContent:st}=h;st!==Z&&st!==Z.replace(/\r\n|\r/g,`
`)&&(Na(h,0)||Rn(),h.textContent=E.children)}if(L){if(q||!x||F&48){const Z=h.tagName.includes("-");for(const st in L)(q&&(st.endsWith("value")||st==="indeterminate")||Ta(st)&&!fn(st)||st[0]==="."||Z&&!fn(st))&&a(h,st,null,L[st],void 0,M)}else if(L.onClick)a(h,"onClick",null,L.onClick,void 0,M);else if(F&4&&on(L.style))for(const Z in L.style)L.style[Z]}let Y;(Y=L&&L.onVnodeBeforeMount)&&me(Y,M,E),B&&De(E,null,M,"beforeMount"),((Y=L&&L.onVnodeMounted)||B||P)&&Ul(()=>{Y&&me(Y,M,E),P&&V.enter(h),B&&De(E,null,M,"mounted")},X)}return h.nextSibling},m=(h,E,M,X,W,x,D)=>{D=D||!!E.dynamicChildren;const L=E.children,F=L.length;for(let A=0;A<F;A++){const B=D?L[A]:L[A]=fe(L[A]),V=B.type===kn;h?(V&&!D&&A+1<F&&fe(L[A+1]).type===kn&&(p(o(h.data.slice(B.children.length)),M,s(h)),h.data=B.children),h=u(h,B,X,W,x,D)):V&&!B.children?p(B.el=o(""),M):(Na(M,1)||Rn(),n(null,B,M,null,X,W,Fa(M),x))}return h},v=(h,E,M,X,W,x)=>{const{slotScopeIds:D}=E;D&&(W=W?W.concat(D):D);const L=i(h),F=m(s(h),E,L,M,X,W,x);return F&&Cn(F)&&F.data==="]"?s(E.anchor=F):(Rn(),p(E.anchor=c("]"),L,F),F)},b=(h,E,M,X,W,x)=>{if(Na(h.parentElement,1)||Rn(),E.el=null,x){const F=T(h);for(;;){const A=s(h);if(A&&A!==F)l(A);else break}}const D=s(h),L=i(h);return l(h),n(null,E,L,D,M,X,Fa(L),W),M&&(M.vnode.el=E.el,Cl(M,E.el)),D},T=(h,E="[",M="]")=>{let X=0;for(;h;)if(h=s(h),h&&Cn(h)&&(h.data===E&&X++,h.data===M)){if(X===0)return s(h);X--}return h},I=(h,E,M)=>{const X=E.parentNode;X&&X.replaceChild(h,E);let W=M;for(;W;)W.vnode.el===E&&(W.vnode.el=W.subTree.el=h),W=W.parent},y=h=>h.nodeType===1&&h.tagName==="TEMPLATE";return[d,u]}const fr="data-allow-mismatch",ld={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function Na(t,e){if(e===0||e===1)for(;t&&!t.hasAttribute(fr);)t=t.parentElement;const n=t&&t.getAttribute(fr);if(n==null)return!1;if(n==="")return!0;{const a=n.split(",");return e===0&&a.includes("children")?!0:a.includes(ld[e])}}fo().requestIdleCallback;fo().cancelIdleCallback;function pd(t,e){if(Cn(t)&&t.data==="["){let n=1,a=t.nextSibling;for(;a;){if(a.nodeType===1){if(e(a)===!1)break}else if(Cn(a))if(a.data==="]"){if(--n===0)break}else a.data==="["&&n++;a=a.nextSibling}}else e(t)}const bn=t=>!!t.type.__asyncLoader;function cd(t){pt(t)&&(t={loader:t});const{loader:e,loadingComponent:n,errorComponent:a,delay:o=200,hydrate:s,timeout:i,suspensible:l=!0,onError:p}=t;let c=null,d,u=0;const g=()=>(u++,c=null,m()),m=()=>{let v;return c||(v=c=e().catch(b=>{if(b=b instanceof Error?b:new Error(String(b)),p)return new Promise((T,I)=>{p(b,()=>T(g()),()=>I(b),u+1)});throw b}).then(b=>v!==c&&c?c:(b&&(b.__esModule||b[Symbol.toStringTag]==="Module")&&(b=b.default),d=b,b)))};return dt({name:"AsyncComponentWrapper",__asyncLoader:m,__asyncHydrate(v,b,T){let I=!1;(b.bu||(b.bu=[])).push(()=>I=!0);const y=()=>{I||T()},h=s?()=>{const E=s(y,M=>pd(v,M));E&&(b.bum||(b.bum=[])).push(E)}:y;d?h():m().then(()=>!b.isUnmounted&&h())},get __asyncResolved(){return d},setup(){const v=Ut;if(Cs(v),d)return()=>Ka(d,v);const b=h=>{c=null,Pa(h,v,13,!a)};if(l&&v.suspense||Hn)return m().then(h=>()=>Ka(h,v)).catch(h=>(b(h),()=>a?it(a,{error:h}):null));const T=zt(!1),I=zt(),y=zt(!!o);return o&&setTimeout(()=>{y.value=!1},o),i!=null&&setTimeout(()=>{if(!T.value&&!I.value){const h=new Error(`Async component timed out after ${i}ms.`);b(h),I.value=h}},i),m().then(()=>{T.value=!0,v.parent&&wa(v.parent.vnode)&&v.parent.update()}).catch(h=>{b(h),I.value=h}),()=>{if(T.value&&d)return Ka(d,v);if(I.value&&a)return it(a,{error:I.value});if(n&&!y.value)return Ka(n,v)}}})}function Ka(t,e){const{ref:n,props:a,children:o,ce:s}=e.vnode,i=it(t,a,o);return i.ref=n,i.ce=s,delete e.vnode.ce,i}const wa=t=>t.type.__isKeepAlive;function dd(t,e){yl(t,"a",e)}function ud(t,e){yl(t,"da",e)}function yl(t,e,n=Ut){const a=t.__wdc||(t.__wdc=()=>{let o=n;for(;o;){if(o.isDeactivated)return;o=o.parent}return t()});if(Ao(e,a,n),n){let o=n.parent;for(;o&&o.parent;)wa(o.parent.vnode)&&gd(a,e,n,o),o=o.parent}}function gd(t,e,n,a){const o=Ao(e,t,a,!0);yo(()=>{xs(a[e],o)},n)}function Ao(t,e,n=Ut,a=!1){if(n){const o=n[t]||(n[t]=[]),s=e.__weh||(e.__weh=(...i)=>{Qe();const l=Ia(n),p=ye(e,n,t,i);return l(),Je(),p});return a?o.unshift(s):o.push(s),s}}const Ye=t=>(e,n=Ut)=>{(!Hn||t==="sp")&&Ao(t,(...a)=>e(...a),n)},_d=Ye("bm"),re=Ye("m"),md=Ye("bu"),hd=Ye("u"),Ls=Ye("bum"),yo=Ye("um"),fd=Ye("sp"),vd=Ye("rtg"),bd=Ye("rtc");function Ed(t,e=Ut){Ao("ec",t,e)}const kd="components";function xl(t,e){return Ad(kd,t,!0,e)||t}const Td=Symbol.for("v-ndc");function Ad(t,e,n=!0,a=!1){const o=jt||Ut;if(o){const s=o.type;{const l=su(s,!1);if(l&&(l===e||l===$t(e)||l===ya($t(e))))return s}const i=vr(o[t]||s[t],e)||vr(o.appContext[t],e);return!i&&a?s:i}}function vr(t,e){return t&&(t[e]||t[$t(e)]||t[ya($t(e))])}function xe(t,e,n,a){let o;const s=n,i=ot(t);if(i||Ot(t)){const l=i&&on(t);let p=!1,c=!1;l&&(p=!ue(t),c=Xe(t),t=bo(t)),o=new Array(t.length);for(let d=0,u=t.length;d<u;d++)o[d]=e(p?c?Kn(Ae(t[d])):Ae(t[d]):t[d],d,void 0,s)}else if(typeof t=="number"){o=new Array(t);for(let l=0;l<t;l++)o[l]=e(l+1,l,void 0,s)}else if(ht(t))if(t[Symbol.iterator])o=Array.from(t,(l,p)=>e(l,p,void 0,s));else{const l=Object.keys(t);o=new Array(l.length);for(let p=0,c=l.length;p<c;p++){const d=l[p];o[p]=e(t[d],d,p,s)}}else o=[];return o}function yd(t,e){for(let n=0;n<e.length;n++){const a=e[n];if(ot(a))for(let o=0;o<a.length;o++)t[a[o].name]=a[o].fn;else a&&(t[a.name]=a.key?(...o)=>{const s=a.fn(...o);return s&&(s.key=a.key),s}:a.fn)}return t}function It(t,e,n={},a,o){if(jt.ce||jt.parent&&bn(jt.parent)&&jt.parent.ce){const c=Object.keys(n).length>0;return e!=="default"&&(n.name=e),N(),yt(bt,null,[it("slot",n,a&&a())],c?-2:64)}let s=t[e];s&&s._c&&(s._d=!1),N();const i=s&&Pl(s(n)),l=n.key||i&&i.key,p=yt(bt,{key:(l&&!ge(l)?l:`_${e}`)+(!i&&a?"_fb":"")},i||(a?a():[]),i&&t._===1?64:-2);return p.scopeId&&(p.slotScopeIds=[p.scopeId+"-s"]),s&&s._c&&(s._d=!0),p}function Pl(t){return t.some(e=>va(e)?!(e.type===Zt||e.type===bt&&!Pl(e.children)):!0)?t:null}const cs=t=>t?zl(t)?Po(t):cs(t.parent):null,ia=Kt(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>cs(t.parent),$root:t=>cs(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>wl(t),$forceUpdate:t=>t.f||(t.f=()=>{Ds(t.update)}),$nextTick:t=>t.n||(t.n=Ra.bind(t.proxy)),$watch:t=>Yc.bind(t)}),qo=(t,e)=>t!==Tt&&!t.__isScriptSetup&&vt(t,e),xd={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:a,data:o,props:s,accessCache:i,type:l,appContext:p}=t;if(e[0]!=="$"){const g=i[e];if(g!==void 0)switch(g){case 1:return a[e];case 2:return o[e];case 4:return n[e];case 3:return s[e]}else{if(qo(a,e))return i[e]=1,a[e];if(o!==Tt&&vt(o,e))return i[e]=2,o[e];if(vt(s,e))return i[e]=3,s[e];if(n!==Tt&&vt(n,e))return i[e]=4,n[e];ds&&(i[e]=0)}}const c=ia[e];let d,u;if(c)return e==="$attrs"&&Xt(t.attrs,"get",""),c(t);if((d=l.__cssModules)&&(d=d[e]))return d;if(n!==Tt&&vt(n,e))return i[e]=4,n[e];if(u=p.config.globalProperties,vt(u,e))return u[e]},set({_:t},e,n){const{data:a,setupState:o,ctx:s}=t;return qo(o,e)?(o[e]=n,!0):a!==Tt&&vt(a,e)?(a[e]=n,!0):vt(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(s[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:a,appContext:o,props:s,type:i}},l){let p;return!!(n[l]||t!==Tt&&l[0]!=="$"&&vt(t,l)||qo(e,l)||vt(s,l)||vt(a,l)||vt(ia,l)||vt(o.config.globalProperties,l)||(p=i.__cssModules)&&p[l])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:vt(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function br(t){return ot(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let ds=!0;function Pd(t){const e=wl(t),n=t.proxy,a=t.ctx;ds=!1,e.beforeCreate&&Er(e.beforeCreate,t,"bc");const{data:o,computed:s,methods:i,watch:l,provide:p,inject:c,created:d,beforeMount:u,mounted:g,beforeUpdate:m,updated:v,activated:b,deactivated:T,beforeDestroy:I,beforeUnmount:y,destroyed:h,unmounted:E,render:M,renderTracked:X,renderTriggered:W,errorCaptured:x,serverPrefetch:D,expose:L,inheritAttrs:F,components:A,directives:B,filters:V}=e;if(c&&Rd(c,a,null),i)for(const Y in i){const Z=i[Y];pt(Z)&&(a[Y]=Z.bind(n))}if(o){const Y=o.call(n,n);ht(Y)&&(t.data=Tn(Y))}if(ds=!0,s)for(const Y in s){const Z=s[Y],st=pt(Z)?Z.bind(n,n):pt(Z.get)?Z.get.bind(n,n):Oe,St=!pt(Z)&&pt(Z.set)?Z.set.bind(n):Oe,Vt=G({get:st,set:St});Object.defineProperty(a,Y,{enumerable:!0,configurable:!0,get:()=>Vt.value,set:Bt=>Vt.value=Bt})}if(l)for(const Y in l)Rl(l[Y],a,n,Y);if(p){const Y=pt(p)?p.call(n):p;Reflect.ownKeys(Y).forEach(Z=>{sn(Z,Y[Z])})}d&&Er(d,t,"c");function P(Y,Z){ot(Z)?Z.forEach(st=>Y(st.bind(n))):Z&&Y(Z.bind(n))}if(P(_d,u),P(re,g),P(md,m),P(hd,v),P(dd,b),P(ud,T),P(Ed,x),P(bd,X),P(vd,W),P(Ls,y),P(yo,E),P(fd,D),ot(L))if(L.length){const Y=t.exposed||(t.exposed={});L.forEach(Z=>{Object.defineProperty(Y,Z,{get:()=>n[Z],set:st=>n[Z]=st,enumerable:!0})})}else t.exposed||(t.exposed={});M&&t.render===Oe&&(t.render=M),F!=null&&(t.inheritAttrs=F),A&&(t.components=A),B&&(t.directives=B),D&&Cs(t)}function Rd(t,e,n=Oe){ot(t)&&(t=us(t));for(const a in t){const o=t[a];let s;ht(o)?"default"in o?s=Qt(o.from||a,o.default,!0):s=Qt(o.from||a):s=Qt(o),Gt(s)?Object.defineProperty(e,a,{enumerable:!0,configurable:!0,get:()=>s.value,set:i=>s.value=i}):e[a]=s}}function Er(t,e,n){ye(ot(t)?t.map(a=>a.bind(e.proxy)):t.bind(e.proxy),e,n)}function Rl(t,e,n,a){let o=a.includes(".")?fl(n,a):()=>n[a];if(Ot(t)){const s=e[t];pt(s)&&Yt(o,s)}else if(pt(t))Yt(o,t.bind(n));else if(ht(t))if(ot(t))t.forEach(s=>Rl(s,e,n,a));else{const s=pt(t.handler)?t.handler.bind(n):e[t.handler];pt(s)&&Yt(o,s,t)}}function wl(t){const e=t.type,{mixins:n,extends:a}=e,{mixins:o,optionsCache:s,config:{optionMergeStrategies:i}}=t.appContext,l=s.get(e);let p;return l?p=l:!o.length&&!n&&!a?p=e:(p={},o.length&&o.forEach(c=>lo(p,c,i,!0)),lo(p,e,i)),ht(e)&&s.set(e,p),p}function lo(t,e,n,a=!1){const{mixins:o,extends:s}=e;s&&lo(t,s,n,!0),o&&o.forEach(i=>lo(t,i,n,!0));for(const i in e)if(!(a&&i==="expose")){const l=wd[i]||n&&n[i];t[i]=l?l(t[i],e[i]):e[i]}return t}const wd={data:kr,props:Tr,emits:Tr,methods:aa,computed:aa,beforeCreate:ne,created:ne,beforeMount:ne,mounted:ne,beforeUpdate:ne,updated:ne,beforeDestroy:ne,beforeUnmount:ne,destroyed:ne,unmounted:ne,activated:ne,deactivated:ne,errorCaptured:ne,serverPrefetch:ne,components:aa,directives:aa,watch:Dd,provide:kr,inject:Id};function kr(t,e){return e?t?function(){return Kt(pt(t)?t.call(this,this):t,pt(e)?e.call(this,this):e)}:e:t}function Id(t,e){return aa(us(t),us(e))}function us(t){if(ot(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function ne(t,e){return t?[...new Set([].concat(t,e))]:e}function aa(t,e){return t?Kt(Object.create(null),t,e):e}function Tr(t,e){return t?ot(t)&&ot(e)?[...new Set([...t,...e])]:Kt(Object.create(null),br(t),br(e??{})):e}function Dd(t,e){if(!t)return e;if(!e)return t;const n=Kt(Object.create(null),t);for(const a in e)n[a]=ne(t[a],e[a]);return n}function Il(){return{app:null,config:{isNativeTag:Li,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Sd=0;function Cd(t,e){return function(a,o=null){pt(a)||(a=Kt({},a)),o!=null&&!ht(o)&&(o=null);const s=Il(),i=new WeakSet,l=[];let p=!1;const c=s.app={_uid:Sd++,_component:a,_props:o,_container:null,_context:s,_instance:null,version:iu,get config(){return s.config},set config(d){},use(d,...u){return i.has(d)||(d&&pt(d.install)?(i.add(d),d.install(c,...u)):pt(d)&&(i.add(d),d(c,...u))),c},mixin(d){return s.mixins.includes(d)||s.mixins.push(d),c},component(d,u){return u?(s.components[d]=u,c):s.components[d]},directive(d,u){return u?(s.directives[d]=u,c):s.directives[d]},mount(d,u,g){if(!p){const m=c._ceVNode||it(a,o);return m.appContext=s,g===!0?g="svg":g===!1&&(g=void 0),u&&e?e(m,d):t(m,d,g),p=!0,c._container=d,d.__vue_app__=c,Po(m.component)}},onUnmount(d){l.push(d)},unmount(){p&&(ye(l,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(d,u){return s.provides[d]=u,c},runWithContext(d){const u=En;En=c;try{return d()}finally{En=u}}};return c}}let En=null;const Ld=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${$t(e)}Modifiers`]||t[`${ln(e)}Modifiers`];function Od(t,e,...n){if(t.isUnmounted)return;const a=t.vnode.props||Tt;let o=n;const s=e.startsWith("update:"),i=s&&Ld(a,e.slice(7));i&&(i.trim&&(o=n.map(d=>Ot(d)?d.trim():d)),i.number&&(o=n.map(rc)));let l,p=a[l=Bo(e)]||a[l=Bo($t(e))];!p&&s&&(p=a[l=Bo(ln(e))]),p&&ye(p,t,6,o);const c=a[l+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[l])return;t.emitted[l]=!0,ye(c,t,6,o)}}const Gd=new WeakMap;function Dl(t,e,n=!1){const a=n?Gd:e.emitsCache,o=a.get(t);if(o!==void 0)return o;const s=t.emits;let i={},l=!1;if(!pt(t)){const p=c=>{const d=Dl(c,e,!0);d&&(l=!0,Kt(i,d))};!n&&e.mixins.length&&e.mixins.forEach(p),t.extends&&p(t.extends),t.mixins&&t.mixins.forEach(p)}return!s&&!l?(ht(t)&&a.set(t,null),null):(ot(s)?s.forEach(p=>i[p]=null):Kt(i,s),ht(t)&&a.set(t,i),i)}function xo(t,e){return!t||!Ta(e)?!1:(e=e.slice(2).replace(/Once$/,""),vt(t,e[0].toLowerCase()+e.slice(1))||vt(t,ln(e))||vt(t,e))}function Zo(t){const{type:e,vnode:n,proxy:a,withProxy:o,propsOptions:[s],slots:i,attrs:l,emit:p,render:c,renderCache:d,props:u,data:g,setupState:m,ctx:v,inheritAttrs:b}=t,T=so(t);let I,y;try{if(n.shapeFlag&4){const E=o||a,M=E;I=fe(c.call(M,E,d,u,m,g,v)),y=l}else{const E=e;I=fe(E.length>1?E(u,{attrs:l,slots:i,emit:p}):E(u,null)),y=e.props?l:Bd(l)}}catch(E){pa.length=0,Pa(E,t,1),I=it(Zt)}let h=I;if(y&&b!==!1){const E=Object.keys(y),{shapeFlag:M}=h;E.length&&M&7&&(s&&E.some(_o)&&(y=Wd(y,s)),h=rn(h,y,!1,!0))}return n.dirs&&(h=rn(h,null,!1,!0),h.dirs=h.dirs?h.dirs.concat(n.dirs):n.dirs),n.transition&&ha(h,n.transition),I=h,so(T),I}const Bd=t=>{let e;for(const n in t)(n==="class"||n==="style"||Ta(n))&&((e||(e={}))[n]=t[n]);return e},Wd=(t,e)=>{const n={};for(const a in t)(!_o(a)||!(a.slice(9)in e))&&(n[a]=t[a]);return n};function Vd(t,e,n){const{props:a,children:o,component:s}=t,{props:i,children:l,patchFlag:p}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&p>=0){if(p&1024)return!0;if(p&16)return a?Ar(a,i,c):!!i;if(p&8){const d=e.dynamicProps;for(let u=0;u<d.length;u++){const g=d[u];if(Sl(i,a,g)&&!xo(c,g))return!0}}}else return(o||l)&&(!l||!l.$stable)?!0:a===i?!1:a?i?Ar(a,i,c):!0:!!i;return!1}function Ar(t,e,n){const a=Object.keys(e);if(a.length!==Object.keys(t).length)return!0;for(let o=0;o<a.length;o++){const s=a[o];if(Sl(e,t,s)&&!xo(n,s))return!0}return!1}function Sl(t,e,n){const a=t[n],o=e[n];return n==="style"&&ht(a)&&ht(o)?!Ps(a,o):a!==o}function Cl({vnode:t,parent:e,suspense:n},a){for(;e;){const o=e.subTree;if(o.suspense&&o.suspense.activeBranch===t&&(o.suspense.vnode.el=o.el=a,t=o),o===t)(t=e.vnode).el=a,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=a)}const Ll={},Ol=()=>Object.create(Ll),Gl=t=>Object.getPrototypeOf(t)===Ll;function Md(t,e,n,a=!1){const o={},s=Ol();t.propsDefaults=Object.create(null),Bl(t,e,o,s);for(const i in t.propsOptions[0])i in o||(o[i]=void 0);n?t.props=a?o:sl(o):t.type.props?t.props=o:t.props=s,t.attrs=s}function Fd(t,e,n,a){const{props:o,attrs:s,vnode:{patchFlag:i}}=t,l=ut(o),[p]=t.propsOptions;let c=!1;if((a||i>0)&&!(i&16)){if(i&8){const d=t.vnode.dynamicProps;for(let u=0;u<d.length;u++){let g=d[u];if(xo(t.emitsOptions,g))continue;const m=e[g];if(p)if(vt(s,g))m!==s[g]&&(s[g]=m,c=!0);else{const v=$t(g);o[v]=gs(p,l,v,m,t,!1)}else m!==s[g]&&(s[g]=m,c=!0)}}}else{Bl(t,e,o,s)&&(c=!0);let d;for(const u in l)(!e||!vt(e,u)&&((d=ln(u))===u||!vt(e,d)))&&(p?n&&(n[u]!==void 0||n[d]!==void 0)&&(o[u]=gs(p,l,u,void 0,t,!0)):delete o[u]);if(s!==l)for(const u in s)(!e||!vt(e,u))&&(delete s[u],c=!0)}c&&Ue(t.attrs,"set","")}function Bl(t,e,n,a){const[o,s]=t.propsOptions;let i=!1,l;if(e)for(let p in e){if(fn(p))continue;const c=e[p];let d;o&&vt(o,d=$t(p))?!s||!s.includes(d)?n[d]=c:(l||(l={}))[d]=c:xo(t.emitsOptions,p)||(!(p in a)||c!==a[p])&&(a[p]=c,i=!0)}if(s){const p=ut(n),c=l||Tt;for(let d=0;d<s.length;d++){const u=s[d];n[u]=gs(o,p,u,c[u],t,!vt(c,u))}}return i}function gs(t,e,n,a,o,s){const i=t[n];if(i!=null){const l=vt(i,"default");if(l&&a===void 0){const p=i.default;if(i.type!==Function&&!i.skipFactory&&pt(p)){const{propsDefaults:c}=o;if(n in c)a=c[n];else{const d=Ia(o);a=c[n]=p.call(null,e),d()}}else a=p;o.ce&&o.ce._setProp(n,a)}i[0]&&(s&&!l?a=!1:i[1]&&(a===""||a===ln(n))&&(a=!0))}return a}const Nd=new WeakMap;function Wl(t,e,n=!1){const a=n?Nd:e.propsCache,o=a.get(t);if(o)return o;const s=t.props,i={},l=[];let p=!1;if(!pt(t)){const d=u=>{p=!0;const[g,m]=Wl(u,e,!0);Kt(i,g),m&&l.push(...m)};!n&&e.mixins.length&&e.mixins.forEach(d),t.extends&&d(t.extends),t.mixins&&t.mixins.forEach(d)}if(!s&&!p)return ht(t)&&a.set(t,On),On;if(ot(s))for(let d=0;d<s.length;d++){const u=$t(s[d]);yr(u)&&(i[u]=Tt)}else if(s)for(const d in s){const u=$t(d);if(yr(u)){const g=s[d],m=i[u]=ot(g)||pt(g)?{type:g}:Kt({},g),v=m.type;let b=!1,T=!0;if(ot(v))for(let I=0;I<v.length;++I){const y=v[I],h=pt(y)&&y.name;if(h==="Boolean"){b=!0;break}else h==="String"&&(T=!1)}else b=pt(v)&&v.name==="Boolean";m[0]=b,m[1]=T,(b||vt(m,"default"))&&l.push(u)}}const c=[i,l];return ht(t)&&a.set(t,c),c}function yr(t){return t[0]!=="$"&&!fn(t)}const Os=t=>t==="_"||t==="_ctx"||t==="$stable",Gs=t=>ot(t)?t.map(fe):[fe(t)],Kd=(t,e,n)=>{if(e._n)return e;const a=kt((...o)=>Gs(e(...o)),n);return a._c=!1,a},Vl=(t,e,n)=>{const a=t._ctx;for(const o in t){if(Os(o))continue;const s=t[o];if(pt(s))e[o]=Kd(o,s,a);else if(s!=null){const i=Gs(s);e[o]=()=>i}}},Ml=(t,e)=>{const n=Gs(e);t.slots.default=()=>n},Fl=(t,e,n)=>{for(const a in e)(n||!Os(a))&&(t[a]=e[a])},Hd=(t,e,n)=>{const a=t.slots=Ol();if(t.vnode.shapeFlag&32){const o=e._;o?(Fl(a,e,n),n&&Vi(a,"_",o,!0)):Vl(e,a)}else e&&Ml(t,e)},qd=(t,e,n)=>{const{vnode:a,slots:o}=t;let s=!0,i=Tt;if(a.shapeFlag&32){const l=e._;l?n&&l===1?s=!1:Fl(o,e,n):(s=!e.$stable,Vl(e,o)),i=e}else e&&(Ml(t,e),i={default:1});if(s)for(const l in o)!Os(l)&&i[l]==null&&delete o[l]},ie=Ul;function Zd(t){return Ud(t,id)}function Ud(t,e){const n=fo();n.__VUE__=!0;const{insert:a,remove:o,patchProp:s,createElement:i,createText:l,createComment:p,setText:c,setElementText:d,parentNode:u,nextSibling:g,setScopeId:m=Oe,insertStaticContent:v}=t,b=(_,f,k,S=null,R=null,C=null,$=void 0,U=null,K=!!f.dynamicChildren)=>{if(_===f)return;_&&!mn(_,f)&&(S=w(_),Bt(_,R,C,!0),_=null),f.patchFlag===-2&&(K=!1,f.dynamicChildren=null);const{type:O,ref:rt,shapeFlag:J}=f;switch(O){case kn:T(_,f,k,S);break;case Zt:I(_,f,k,S);break;case la:_==null&&y(f,k,S,$);break;case bt:A(_,f,k,S,R,C,$,U,K);break;default:J&1?M(_,f,k,S,R,C,$,U,K):J&6?B(_,f,k,S,R,C,$,U,K):(J&64||J&128)&&O.process(_,f,k,S,R,C,$,U,K,et)}rt!=null&&R?Wn(rt,_&&_.ref,C,f||_,!f):rt==null&&_&&_.ref!=null&&Wn(_.ref,null,C,_,!0)},T=(_,f,k,S)=>{if(_==null)a(f.el=l(f.children),k,S);else{const R=f.el=_.el;f.children!==_.children&&c(R,f.children)}},I=(_,f,k,S)=>{_==null?a(f.el=p(f.children||""),k,S):f.el=_.el},y=(_,f,k,S)=>{[_.el,_.anchor]=v(_.children,f,k,S,_.el,_.anchor)},h=({el:_,anchor:f},k,S)=>{let R;for(;_&&_!==f;)R=g(_),a(_,k,S),_=R;a(f,k,S)},E=({el:_,anchor:f})=>{let k;for(;_&&_!==f;)k=g(_),o(_),_=k;o(f)},M=(_,f,k,S,R,C,$,U,K)=>{if(f.type==="svg"?$="svg":f.type==="math"&&($="mathml"),_==null)X(f,k,S,R,C,$,U,K);else{const O=_.el&&_.el._isVueCE?_.el:null;try{O&&O._beginPatch(),D(_,f,R,C,$,U,K)}finally{O&&O._endPatch()}}},X=(_,f,k,S,R,C,$,U)=>{let K,O;const{props:rt,shapeFlag:J,transition:at,dirs:lt}=_;if(K=_.el=i(_.type,C,rt&&rt.is,rt),J&8?d(K,_.children):J&16&&x(_.children,K,null,S,R,Uo(_,C),$,U),lt&&De(_,null,S,"created"),W(K,_,_.scopeId,$,S),rt){for(const xt in rt)xt!=="value"&&!fn(xt)&&s(K,xt,null,rt[xt],C,S);"value"in rt&&s(K,"value",null,rt.value,C),(O=rt.onVnodeBeforeMount)&&me(O,S,_)}lt&&De(_,null,S,"beforeMount");const gt=Nl(R,at);gt&&at.beforeEnter(K),a(K,f,k),((O=rt&&rt.onVnodeMounted)||gt||lt)&&ie(()=>{try{O&&me(O,S,_),gt&&at.enter(K),lt&&De(_,null,S,"mounted")}finally{}},R)},W=(_,f,k,S,R)=>{if(k&&m(_,k),S)for(let C=0;C<S.length;C++)m(_,S[C]);if(R){let C=R.subTree;if(f===C||Zl(C.type)&&(C.ssContent===f||C.ssFallback===f)){const $=R.vnode;W(_,$,$.scopeId,$.slotScopeIds,R.parent)}}},x=(_,f,k,S,R,C,$,U,K=0)=>{for(let O=K;O<_.length;O++){const rt=_[O]=U?Ze(_[O]):fe(_[O]);b(null,rt,f,k,S,R,C,$,U)}},D=(_,f,k,S,R,C,$)=>{const U=f.el=_.el;let{patchFlag:K,dynamicChildren:O,dirs:rt}=f;K|=_.patchFlag&16;const J=_.props||Tt,at=f.props||Tt;let lt;if(k&&pn(k,!1),(lt=at.onVnodeBeforeUpdate)&&me(lt,k,f,_),rt&&De(f,_,k,"beforeUpdate"),k&&pn(k,!0),(J.innerHTML&&at.innerHTML==null||J.textContent&&at.textContent==null)&&d(U,""),O?L(_.dynamicChildren,O,U,k,S,Uo(f,R),C):$||Z(_,f,U,null,k,S,Uo(f,R),C,!1),K>0){if(K&16)F(U,J,at,k,R);else if(K&2&&J.class!==at.class&&s(U,"class",null,at.class,R),K&4&&s(U,"style",J.style,at.style,R),K&8){const gt=f.dynamicProps;for(let xt=0;xt<gt.length;xt++){const Pt=gt[xt],Wt=J[Pt],Ft=at[Pt];(Ft!==Wt||Pt==="value")&&s(U,Pt,Wt,Ft,R,k)}}K&1&&_.children!==f.children&&d(U,f.children)}else!$&&O==null&&F(U,J,at,k,R);((lt=at.onVnodeUpdated)||rt)&&ie(()=>{lt&&me(lt,k,f,_),rt&&De(f,_,k,"updated")},S)},L=(_,f,k,S,R,C,$)=>{for(let U=0;U<f.length;U++){const K=_[U],O=f[U],rt=K.el&&(K.type===bt||!mn(K,O)||K.shapeFlag&198)?u(K.el):k;b(K,O,rt,null,S,R,C,$,!0)}},F=(_,f,k,S,R)=>{if(f!==k){if(f!==Tt)for(const C in f)!fn(C)&&!(C in k)&&s(_,C,f[C],null,R,S);for(const C in k){if(fn(C))continue;const $=k[C],U=f[C];$!==U&&C!=="value"&&s(_,C,U,$,R,S)}"value"in k&&s(_,"value",f.value,k.value,R)}},A=(_,f,k,S,R,C,$,U,K)=>{const O=f.el=_?_.el:l(""),rt=f.anchor=_?_.anchor:l("");let{patchFlag:J,dynamicChildren:at,slotScopeIds:lt}=f;lt&&(U=U?U.concat(lt):lt),_==null?(a(O,k,S),a(rt,k,S),x(f.children||[],k,rt,R,C,$,U,K)):J>0&&J&64&&at&&_.dynamicChildren&&_.dynamicChildren.length===at.length?(L(_.dynamicChildren,at,k,R,C,$,U),(f.key!=null||R&&f===R.subTree)&&Kl(_,f,!0)):Z(_,f,k,rt,R,C,$,U,K)},B=(_,f,k,S,R,C,$,U,K)=>{f.slotScopeIds=U,_==null?f.shapeFlag&512?R.ctx.activate(f,k,S,$,K):V(f,k,S,R,C,$,K):q(_,f,K)},V=(_,f,k,S,R,C,$)=>{const U=_.component=tu(_,S,R);if(wa(_)&&(U.ctx.renderer=et),eu(U,!1,$),U.asyncDep){if(R&&R.registerDep(U,P,$),!_.el){const K=U.subTree=it(Zt);I(null,K,f,k),_.placeholder=K.el}}else P(U,_,f,k,R,C,$)},q=(_,f,k)=>{const S=f.component=_.component;if(Vd(_,f,k))if(S.asyncDep&&!S.asyncResolved){Y(S,f,k);return}else S.next=f,S.update();else f.el=_.el,S.vnode=f},P=(_,f,k,S,R,C,$)=>{const U=()=>{if(_.isMounted){let{next:J,bu:at,u:lt,parent:gt,vnode:xt}=_;{const le=Hl(_);if(le){J&&(J.el=xt.el,Y(_,J,$)),le.asyncDep.then(()=>{ie(()=>{_.isUnmounted||O()},R)});return}}let Pt=J,Wt;pn(_,!1),J?(J.el=xt.el,Y(_,J,$)):J=xt,at&&Wo(at),(Wt=J.props&&J.props.onVnodeBeforeUpdate)&&me(Wt,gt,J,xt),pn(_,!0);const Ft=Zo(_),be=_.subTree;_.subTree=Ft,b(be,Ft,u(be.el),w(be),_,R,C),J.el=Ft.el,Pt===null&&Cl(_,Ft.el),lt&&ie(lt,R),(Wt=J.props&&J.props.onVnodeUpdated)&&ie(()=>me(Wt,gt,J,xt),R)}else{let J;const{el:at,props:lt}=f,{bm:gt,m:xt,parent:Pt,root:Wt,type:Ft}=_,be=bn(f);if(pn(_,!1),gt&&Wo(gt),!be&&(J=lt&&lt.onVnodeBeforeMount)&&me(J,Pt,f),pn(_,!0),at&&_t){const le=()=>{_.subTree=Zo(_),_t(at,_.subTree,_,R,null)};be&&Ft.__asyncHydrate?Ft.__asyncHydrate(at,_,le):le()}else{Wt.ce&&Wt.ce._hasShadowRoot()&&Wt.ce._injectChildStyle(Ft,_.parent?_.parent.type:void 0);const le=_.subTree=Zo(_);b(null,le,k,S,_,R,C),f.el=le.el}if(xt&&ie(xt,R),!be&&(J=lt&&lt.onVnodeMounted)){const le=f;ie(()=>me(J,Pt,le),R)}(f.shapeFlag&256||Pt&&bn(Pt.vnode)&&Pt.vnode.shapeFlag&256)&&_.a&&ie(_.a,R),_.isMounted=!0,f=k=S=null}};_.scope.on();const K=_.effect=new Hi(U);_.scope.off();const O=_.update=K.run.bind(K),rt=_.job=K.runIfDirty.bind(K);rt.i=_,rt.id=_.uid,K.scheduler=()=>Ds(rt),pn(_,!0),O()},Y=(_,f,k)=>{f.component=_;const S=_.vnode.props;_.vnode=f,_.next=null,Fd(_,f.props,S,k),qd(_,f.children,k),Qe(),dr(_),Je()},Z=(_,f,k,S,R,C,$,U,K=!1)=>{const O=_&&_.children,rt=_?_.shapeFlag:0,J=f.children,{patchFlag:at,shapeFlag:lt}=f;if(at>0){if(at&128){St(O,J,k,S,R,C,$,U,K);return}else if(at&256){st(O,J,k,S,R,C,$,U,K);return}}lt&8?(rt&16&&qt(O,R,C),J!==O&&d(k,J)):rt&16?lt&16?St(O,J,k,S,R,C,$,U,K):qt(O,R,C,!0):(rt&8&&d(k,""),lt&16&&x(J,k,S,R,C,$,U,K))},st=(_,f,k,S,R,C,$,U,K)=>{_=_||On,f=f||On;const O=_.length,rt=f.length,J=Math.min(O,rt);let at;for(at=0;at<J;at++){const lt=f[at]=K?Ze(f[at]):fe(f[at]);b(_[at],lt,k,null,R,C,$,U,K)}O>rt?qt(_,R,C,!0,!1,J):x(f,k,S,R,C,$,U,K,J)},St=(_,f,k,S,R,C,$,U,K)=>{let O=0;const rt=f.length;let J=_.length-1,at=rt-1;for(;O<=J&&O<=at;){const lt=_[O],gt=f[O]=K?Ze(f[O]):fe(f[O]);if(mn(lt,gt))b(lt,gt,k,null,R,C,$,U,K);else break;O++}for(;O<=J&&O<=at;){const lt=_[J],gt=f[at]=K?Ze(f[at]):fe(f[at]);if(mn(lt,gt))b(lt,gt,k,null,R,C,$,U,K);else break;J--,at--}if(O>J){if(O<=at){const lt=at+1,gt=lt<rt?f[lt].el:S;for(;O<=at;)b(null,f[O]=K?Ze(f[O]):fe(f[O]),k,gt,R,C,$,U,K),O++}}else if(O>at)for(;O<=J;)Bt(_[O],R,C,!0),O++;else{const lt=O,gt=O,xt=new Map;for(O=gt;O<=at;O++){const pe=f[O]=K?Ze(f[O]):fe(f[O]);pe.key!=null&&xt.set(pe.key,O)}let Pt,Wt=0;const Ft=at-gt+1;let be=!1,le=0;const Qn=new Array(Ft);for(O=0;O<Ft;O++)Qn[O]=0;for(O=lt;O<=J;O++){const pe=_[O];if(Wt>=Ft){Bt(pe,R,C,!0);continue}let we;if(pe.key!=null)we=xt.get(pe.key);else for(Pt=gt;Pt<=at;Pt++)if(Qn[Pt-gt]===0&&mn(pe,f[Pt])){we=Pt;break}we===void 0?Bt(pe,R,C,!0):(Qn[we-gt]=O+1,we>=le?le=we:be=!0,b(pe,f[we],k,null,R,C,$,U,K),Wt++)}const or=be?jd(Qn):On;for(Pt=or.length-1,O=Ft-1;O>=0;O--){const pe=gt+O,we=f[pe],sr=f[pe+1],rr=pe+1<rt?sr.el||ql(sr):S;Qn[O]===0?b(null,we,k,rr,R,C,$,U,K):be&&(Pt<0||O!==or[Pt]?Vt(we,k,rr,2):Pt--)}}},Vt=(_,f,k,S,R=null)=>{const{el:C,type:$,transition:U,children:K,shapeFlag:O}=_;if(O&6){Vt(_.component.subTree,f,k,S);return}if(O&128){_.suspense.move(f,k,S);return}if(O&64){$.move(_,f,k,et);return}if($===bt){a(C,f,k);for(let J=0;J<K.length;J++)Vt(K[J],f,k,S);a(_.anchor,f,k);return}if($===la){h(_,f,k);return}if(S!==2&&O&1&&U)if(S===0)U.beforeEnter(C),a(C,f,k),ie(()=>U.enter(C),R);else{const{leave:J,delayLeave:at,afterLeave:lt}=U,gt=()=>{_.ctx.isUnmounted?o(C):a(C,f,k)},xt=()=>{C._isLeaving&&C[Se](!0),J(C,()=>{gt(),lt&&lt()})};at?at(C,gt,xt):xt()}else a(C,f,k)},Bt=(_,f,k,S=!1,R=!1)=>{const{type:C,props:$,ref:U,children:K,dynamicChildren:O,shapeFlag:rt,patchFlag:J,dirs:at,cacheIndex:lt,memo:gt}=_;if(J===-2&&(R=!1),U!=null&&(Qe(),Wn(U,null,k,_,!0),Je()),lt!=null&&(f.renderCache[lt]=void 0),rt&256){f.ctx.deactivate(_);return}const xt=rt&1&&at,Pt=!bn(_);let Wt;if(Pt&&(Wt=$&&$.onVnodeBeforeUnmount)&&me(Wt,f,_),rt&6)Mt(_.component,k,S);else{if(rt&128){_.suspense.unmount(k,S);return}xt&&De(_,null,f,"beforeUnmount"),rt&64?_.type.remove(_,f,k,et,S):O&&!O.hasOnce&&(C!==bt||J>0&&J&64)?qt(O,f,k,!1,!0):(C===bt&&J&384||!R&&rt&16)&&qt(K,f,k),S&&ee(_)}const Ft=gt!=null&&lt==null;(Pt&&(Wt=$&&$.onVnodeUnmounted)||xt||Ft)&&ie(()=>{Wt&&me(Wt,f,_),xt&&De(_,null,f,"unmounted"),Ft&&(_.el=null)},k)},ee=_=>{const{type:f,el:k,anchor:S,transition:R}=_;if(f===bt){ve(k,S);return}if(f===la){E(_);return}const C=()=>{o(k),R&&!R.persisted&&R.afterLeave&&R.afterLeave()};if(_.shapeFlag&1&&R&&!R.persisted){const{leave:$,delayLeave:U}=R,K=()=>$(k,C);U?U(_.el,C,K):K()}else C()},ve=(_,f)=>{let k;for(;_!==f;)k=g(_),o(_),_=k;o(f)},Mt=(_,f,k)=>{const{bum:S,scope:R,job:C,subTree:$,um:U,m:K,a:O}=_;xr(K),xr(O),S&&Wo(S),R.stop(),C&&(C.flags|=8,Bt($,_,f,k)),U&&ie(U,f),ie(()=>{_.isUnmounted=!0},f)},qt=(_,f,k,S=!1,R=!1,C=0)=>{for(let $=C;$<_.length;$++)Bt(_[$],f,k,S,R)},w=_=>{if(_.shapeFlag&6)return w(_.component.subTree);if(_.shapeFlag&128)return _.suspense.next();const f=g(_.anchor||_.el),k=f&&f[td];return k?g(k):f};let z=!1;const j=(_,f,k)=>{let S;_==null?f._vnode&&(Bt(f._vnode,null,null,!0),S=f._vnode.component):b(f._vnode||null,_,f,null,null,null,k),f._vnode=_,z||(z=!0,dr(S),oo(),z=!1)},et={p:b,um:Bt,m:Vt,r:ee,mt:V,mc:x,pc:Z,pbc:L,n:w,o:t};let ct,_t;return e&&([ct,_t]=e(et)),{render:j,hydrate:ct,createApp:Cd(j,ct)}}function Uo({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function pn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function Nl(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Kl(t,e,n=!1){const a=t.children,o=e.children;if(ot(a)&&ot(o))for(let s=0;s<a.length;s++){const i=a[s];let l=o[s];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=o[s]=Ze(o[s]),l.el=i.el),!n&&l.patchFlag!==-2&&Kl(i,l)),l.type===kn&&(l.patchFlag===-1&&(l=o[s]=Ze(l)),l.el=i.el),l.type===Zt&&!l.el&&(l.el=i.el)}}function jd(t){const e=t.slice(),n=[0];let a,o,s,i,l;const p=t.length;for(a=0;a<p;a++){const c=t[a];if(c!==0){if(o=n[n.length-1],t[o]<c){e[a]=o,n.push(a);continue}for(s=0,i=n.length-1;s<i;)l=s+i>>1,t[n[l]]<c?s=l+1:i=l;c<t[n[s]]&&(s>0&&(e[a]=n[s-1]),n[s]=a)}}for(s=n.length,i=n[s-1];s-- >0;)n[s]=i,i=e[i];return n}function Hl(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Hl(e)}function xr(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function ql(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?ql(e.subTree):null}const Zl=t=>t.__isSuspense;function Ul(t,e){e&&e.pendingBranch?ot(t)?e.effects.push(...t):e.effects.push(t):zc(t)}const bt=Symbol.for("v-fgt"),kn=Symbol.for("v-txt"),Zt=Symbol.for("v-cmt"),la=Symbol.for("v-stc"),pa=[];let de=null;function N(t=!1){pa.push(de=t?null:[])}function $d(){pa.pop(),de=pa[pa.length-1]||null}let fa=1;function po(t,e=!1){fa+=t,t<0&&de&&e&&(de.hasOnce=!0)}function jl(t){return t.dynamicChildren=fa>0?de||On:null,$d(),fa>0&&de&&de.push(t),t}function tt(t,e,n,a,o,s){return jl(nt(t,e,n,a,o,s,!0))}function yt(t,e,n,a,o){return jl(it(t,e,n,a,o,!0))}function va(t){return t?t.__v_isVNode===!0:!1}function mn(t,e){return t.type===e.type&&t.key===e.key}const $l=({key:t})=>t??null,Qa=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Ot(t)||Gt(t)||pt(t)?{i:jt,r:t,k:e,f:!!n}:t:null);function nt(t,e=null,n=null,a=0,o=null,s=t===bt?0:1,i=!1,l=!1){const p={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&$l(e),ref:e&&Qa(e),scopeId:ml,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:a,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:jt};return l?(Bs(p,n),s&128&&t.normalize(p)):n&&(p.shapeFlag|=Ot(n)?8:16),fa>0&&!i&&de&&(p.patchFlag>0||s&6)&&p.patchFlag!==32&&de.push(p),p}const it=zd;function zd(t,e=null,n=null,a=0,o=null,s=!1){if((!t||t===Td)&&(t=Zt),va(t)){const l=rn(t,e,!0);return n&&Bs(l,n),fa>0&&!s&&de&&(l.shapeFlag&6?de[de.indexOf(t)]=l:de.push(l)),l.patchFlag=-2,l}if(ru(t)&&(t=t.__vccOpts),e){e=Ja(e);let{class:l,style:p}=e;l&&!Ot(l)&&(e.class=se(l)),ht(p)&&(To(p)&&!ot(p)&&(p=Kt({},p)),e.style=jn(p))}const i=Ot(t)?1:Zl(t)?128:vl(t)?64:ht(t)?4:pt(t)?2:0;return nt(t,e,n,a,o,i,s,!0)}function Ja(t){return t?To(t)||Gl(t)?Kt({},t):t:null}function rn(t,e,n=!1,a=!1){const{props:o,ref:s,patchFlag:i,children:l,transition:p}=t,c=e?Jd(o||{},e):o,d={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&$l(c),ref:e&&e.ref?n&&s?ot(s)?s.concat(Qa(e)):[s,Qa(e)]:Qa(e):s,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:l,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==bt?i===-1?16:i|16:i,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:p,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&rn(t.ssContent),ssFallback:t.ssFallback&&rn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return p&&a&&ha(d,p.clone(d)),d}function Ge(t=" ",e=0){return it(kn,null,t,e)}function Qd(t,e){const n=it(la,null,t);return n.staticCount=e,n}function wt(t="",e=!1){return e?(N(),yt(Zt,null,t)):it(Zt,null,t)}function fe(t){return t==null||typeof t=="boolean"?it(Zt):ot(t)?it(bt,null,t.slice()):va(t)?Ze(t):it(kn,null,String(t))}function Ze(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:rn(t)}function Bs(t,e){let n=0;const{shapeFlag:a}=t;if(e==null)e=null;else if(ot(e))n=16;else if(typeof e=="object")if(a&65){const o=e.default;o&&(o._c&&(o._d=!1),Bs(t,o()),o._c&&(o._d=!0));return}else{n=32;const o=e._;!o&&!Gl(e)?e._ctx=jt:o===3&&jt&&(jt.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else pt(e)?(e={default:e,_ctx:jt},n=32):(e=String(e),a&64?(n=16,e=[Ge(e)]):n=8);t.children=e,t.shapeFlag|=n}function Jd(...t){const e={};for(let n=0;n<t.length;n++){const a=t[n];for(const o in a)if(o==="class")e.class!==a.class&&(e.class=se([e.class,a.class]));else if(o==="style")e.style=jn([e.style,a.style]);else if(Ta(o)){const s=e[o],i=a[o];i&&s!==i&&!(ot(s)&&s.includes(i))?e[o]=s?[].concat(s,i):i:i==null&&s==null&&!_o(o)&&(e[o]=i)}else o!==""&&(e[o]=a[o])}return e}function me(t,e,n,a=null){ye(t,e,7,[n,a])}const Xd=Il();let Yd=0;function tu(t,e,n){const a=t.type,o=(e?e.appContext:t.appContext)||Xd,s={uid:Yd++,vnode:t,type:a,parent:e,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new mc(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(o.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Wl(a,o),emitsOptions:Dl(a,o),emit:null,emitted:null,propsDefaults:Tt,inheritAttrs:a.inheritAttrs,ctx:Tt,data:Tt,props:Tt,attrs:Tt,slots:Tt,refs:Tt,setupState:Tt,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Od.bind(null,s),t.ce&&t.ce(s),s}let Ut=null;const We=()=>Ut||jt;let co,_s;{const t=fo(),e=(n,a)=>{let o;return(o=t[n])||(o=t[n]=[]),o.push(a),s=>{o.length>1?o.forEach(i=>i(s)):o[0](s)}};co=e("__VUE_INSTANCE_SETTERS__",n=>Ut=n),_s=e("__VUE_SSR_SETTERS__",n=>Hn=n)}const Ia=t=>{const e=Ut;return co(t),t.scope.on(),()=>{t.scope.off(),co(e)}},Pr=()=>{Ut&&Ut.scope.off(),co(null)};function zl(t){return t.vnode.shapeFlag&4}let Hn=!1;function eu(t,e=!1,n=!1){e&&_s(e);const{props:a,children:o}=t.vnode,s=zl(t);Md(t,a,s,e),Hd(t,o,n||e);const i=s?nu(t,e):void 0;return e&&_s(!1),i}function nu(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,xd);const{setup:a}=n;if(a){Qe();const o=t.setupContext=a.length>1?ou(t):null,s=Ia(t),i=xa(a,t,0,[t.props,o]),l=Gi(i);if(Je(),s(),(l||t.sp)&&!bn(t)&&Cs(t),l){if(i.then(Pr,Pr),e)return i.then(p=>{Rr(t,p)}).catch(p=>{Pa(p,t,0)});t.asyncDep=i}else Rr(t,i)}else Ql(t)}function Rr(t,e,n){pt(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:ht(e)&&(t.setupState=il(e)),Ql(t)}function Ql(t,e,n){const a=t.type;t.render||(t.render=a.render||Oe);{const o=Ia(t);Qe();try{Pd(t)}finally{Je(),o()}}}const au={get(t,e){return Xt(t,"get",""),t[e]}};function ou(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,au),slots:t.slots,emit:t.emit,expose:e}}function Po(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(il(Wc(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in ia)return ia[n](t)},has(e,n){return n in e||n in ia}})):t.proxy}function su(t,e=!0){return pt(t)?t.displayName||t.name:t.name||e&&t.__name}function ru(t){return pt(t)&&"__vccOpts"in t}const G=(t,e)=>qc(t,e,Hn);function Q(t,e,n){try{po(-1);const a=arguments.length;return a===2?ht(e)&&!ot(e)?va(e)?it(t,null,[e]):it(t,e):it(t,null,e):(a>3?n=Array.prototype.slice.call(arguments,2):a===3&&va(n)&&(n=[n]),it(t,e,n))}finally{po(1)}}const iu="3.5.31";/**
* @vue/runtime-dom v3.5.31
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ms;const wr=typeof window<"u"&&window.trustedTypes;if(wr)try{ms=wr.createPolicy("vue",{createHTML:t=>t})}catch{}const Jl=ms?t=>ms.createHTML(t):t=>t,lu="http://www.w3.org/2000/svg",pu="http://www.w3.org/1998/Math/MathML",qe=typeof document<"u"?document:null,Ir=qe&&qe.createElement("template"),cu={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,a)=>{const o=e==="svg"?qe.createElementNS(lu,t):e==="mathml"?qe.createElementNS(pu,t):n?qe.createElement(t,{is:n}):qe.createElement(t);return t==="select"&&a&&a.multiple!=null&&o.setAttribute("multiple",a.multiple),o},createText:t=>qe.createTextNode(t),createComment:t=>qe.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>qe.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,a,o,s){const i=n?n.previousSibling:e.lastChild;if(o&&(o===s||o.nextSibling))for(;e.insertBefore(o.cloneNode(!0),n),!(o===s||!(o=o.nextSibling)););else{Ir.innerHTML=Jl(a==="svg"?`<svg>${t}</svg>`:a==="mathml"?`<math>${t}</math>`:t);const l=Ir.content;if(a==="svg"||a==="mathml"){const p=l.firstChild;for(;p.firstChild;)l.appendChild(p.firstChild);l.removeChild(p)}e.insertBefore(l,n)}return[i?i.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},tn="transition",Yn="animation",ba=Symbol("_vtc"),Xl={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},du=Kt({},bl,Xl),uu=t=>(t.displayName="Transition",t.props=du,t),Ws=uu((t,{slots:e})=>Q(ad,gu(t),e)),cn=(t,e=[])=>{ot(t)?t.forEach(n=>n(...e)):t&&t(...e)},Dr=t=>t?ot(t)?t.some(e=>e.length>1):t.length>1:!1;function gu(t){const e={};for(const A in t)A in Xl||(e[A]=t[A]);if(t.css===!1)return e;const{name:n="v",type:a,duration:o,enterFromClass:s=`${n}-enter-from`,enterActiveClass:i=`${n}-enter-active`,enterToClass:l=`${n}-enter-to`,appearFromClass:p=s,appearActiveClass:c=i,appearToClass:d=l,leaveFromClass:u=`${n}-leave-from`,leaveActiveClass:g=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=t,v=_u(o),b=v&&v[0],T=v&&v[1],{onBeforeEnter:I,onEnter:y,onEnterCancelled:h,onLeave:E,onLeaveCancelled:M,onBeforeAppear:X=I,onAppear:W=y,onAppearCancelled:x=h}=e,D=(A,B,V,q)=>{A._enterCancelled=q,dn(A,B?d:l),dn(A,B?c:i),V&&V()},L=(A,B)=>{A._isLeaving=!1,dn(A,u),dn(A,m),dn(A,g),B&&B()},F=A=>(B,V)=>{const q=A?W:y,P=()=>D(B,A,V);cn(q,[B,P]),Sr(()=>{dn(B,A?p:s),Fe(B,A?d:l),Dr(q)||Cr(B,a,b,P)})};return Kt(e,{onBeforeEnter(A){cn(I,[A]),Fe(A,s),Fe(A,i)},onBeforeAppear(A){cn(X,[A]),Fe(A,p),Fe(A,c)},onEnter:F(!1),onAppear:F(!0),onLeave(A,B){A._isLeaving=!0;const V=()=>L(A,B);Fe(A,u),A._enterCancelled?(Fe(A,g),Gr(A)):(Gr(A),Fe(A,g)),Sr(()=>{A._isLeaving&&(dn(A,u),Fe(A,m),Dr(E)||Cr(A,a,T,V))}),cn(E,[A,V])},onEnterCancelled(A){D(A,!1,void 0,!0),cn(h,[A])},onAppearCancelled(A){D(A,!0,void 0,!0),cn(x,[A])},onLeaveCancelled(A){L(A),cn(M,[A])}})}function _u(t){if(t==null)return null;if(ht(t))return[jo(t.enter),jo(t.leave)];{const e=jo(t);return[e,e]}}function jo(t){return ic(t)}function Fe(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[ba]||(t[ba]=new Set)).add(e)}function dn(t,e){e.split(/\s+/).forEach(a=>a&&t.classList.remove(a));const n=t[ba];n&&(n.delete(e),n.size||(t[ba]=void 0))}function Sr(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let mu=0;function Cr(t,e,n,a){const o=t._endId=++mu,s=()=>{o===t._endId&&a()};if(n!=null)return setTimeout(s,n);const{type:i,timeout:l,propCount:p}=hu(t,e);if(!i)return a();const c=i+"end";let d=0;const u=()=>{t.removeEventListener(c,g),s()},g=m=>{m.target===t&&++d>=p&&u()};setTimeout(()=>{d<p&&u()},l+1),t.addEventListener(c,g)}function hu(t,e){const n=window.getComputedStyle(t),a=v=>(n[v]||"").split(", "),o=a(`${tn}Delay`),s=a(`${tn}Duration`),i=Lr(o,s),l=a(`${Yn}Delay`),p=a(`${Yn}Duration`),c=Lr(l,p);let d=null,u=0,g=0;e===tn?i>0&&(d=tn,u=i,g=s.length):e===Yn?c>0&&(d=Yn,u=c,g=p.length):(u=Math.max(i,c),d=u>0?i>c?tn:Yn:null,g=d?d===tn?s.length:p.length:0);const m=d===tn&&/\b(?:transform|all)(?:,|$)/.test(a(`${tn}Property`).toString());return{type:d,timeout:u,propCount:g,hasTransform:m}}function Lr(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,a)=>Or(n)+Or(t[a])))}function Or(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function Gr(t){return(t?t.ownerDocument:document).body.offsetHeight}function fu(t,e,n){const a=t[ba];a&&(e=(e?[e,...a]:[...a]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const uo=Symbol("_vod"),Yl=Symbol("_vsh"),go={name:"show",beforeMount(t,{value:e},{transition:n}){t[uo]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):ta(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:a}){!e!=!n&&(a?e?(a.beforeEnter(t),ta(t,!0),a.enter(t)):a.leave(t,()=>{ta(t,!1)}):ta(t,e))},beforeUnmount(t,{value:e}){ta(t,e)}};function ta(t,e){t.style.display=e?t[uo]:"none",t[Yl]=!e}const vu=Symbol(""),bu=/(?:^|;)\s*display\s*:/;function Eu(t,e,n){const a=t.style,o=Ot(n);let s=!1;if(n&&!o){if(e)if(Ot(e))for(const i of e.split(";")){const l=i.slice(0,i.indexOf(":")).trim();n[l]==null&&Xa(a,l,"")}else for(const i in e)n[i]==null&&Xa(a,i,"");for(const i in n)i==="display"&&(s=!0),Xa(a,i,n[i])}else if(o){if(e!==n){const i=a[vu];i&&(n+=";"+i),a.cssText=n,s=bu.test(n)}}else e&&t.removeAttribute("style");uo in t&&(t[uo]=s?a.display:"",t[Yl]&&(a.display="none"))}const Br=/\s*!important$/;function Xa(t,e,n){if(ot(n))n.forEach(a=>Xa(t,e,a));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const a=ku(t,e);Br.test(n)?t.setProperty(ln(a),n.replace(Br,""),"important"):t[a]=n}}const Wr=["Webkit","Moz","ms"],$o={};function ku(t,e){const n=$o[e];if(n)return n;let a=$t(e);if(a!=="filter"&&a in t)return $o[e]=a;a=ya(a);for(let o=0;o<Wr.length;o++){const s=Wr[o]+a;if(s in t)return $o[e]=s}return e}const Vr="http://www.w3.org/1999/xlink";function Mr(t,e,n,a,o,s=gc(e)){a&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Vr,e.slice(6,e.length)):t.setAttributeNS(Vr,e,n):n==null||s&&!Mi(n)?t.removeAttribute(e):t.setAttribute(e,s?"":ge(n)?String(n):n)}function Fr(t,e,n,a,o){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?Jl(n):n);return}const s=t.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const l=s==="OPTION"?t.getAttribute("value")||"":t.value,p=n==null?t.type==="checkbox"?"on":"":String(n);(l!==p||!("_value"in t))&&(t.value=p),n==null&&t.removeAttribute(e),t._value=n;return}let i=!1;if(n===""||n==null){const l=typeof t[e];l==="boolean"?n=Mi(n):n==null&&l==="string"?(n="",i=!0):l==="number"&&(n=0,i=!0)}try{t[e]=n}catch{}i&&t.removeAttribute(o||e)}function Tu(t,e,n,a){t.addEventListener(e,n,a)}function Au(t,e,n,a){t.removeEventListener(e,n,a)}const Nr=Symbol("_vei");function yu(t,e,n,a,o=null){const s=t[Nr]||(t[Nr]={}),i=s[e];if(a&&i)i.value=a;else{const[l,p]=xu(e);if(a){const c=s[e]=wu(a,o);Tu(t,l,c,p)}else i&&(Au(t,l,i,p),s[e]=void 0)}}const Kr=/(?:Once|Passive|Capture)$/;function xu(t){let e;if(Kr.test(t)){e={};let a;for(;a=t.match(Kr);)t=t.slice(0,t.length-a[0].length),e[a[0].toLowerCase()]=!0}return[t[2]===":"?t.slice(3):ln(t.slice(2)),e]}let zo=0;const Pu=Promise.resolve(),Ru=()=>zo||(Pu.then(()=>zo=0),zo=Date.now());function wu(t,e){const n=a=>{if(!a._vts)a._vts=Date.now();else if(a._vts<=n.attached)return;ye(Iu(a,n.value),e,5,[a])};return n.value=t,n.attached=Ru(),n}function Iu(t,e){if(ot(e)){const n=t.stopImmediatePropagation;return t.stopImmediatePropagation=()=>{n.call(t),t._stopped=!0},e.map(a=>o=>!o._stopped&&a&&a(o))}else return e}const Hr=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Du=(t,e,n,a,o,s)=>{const i=o==="svg";e==="class"?fu(t,a,i):e==="style"?Eu(t,n,a):Ta(e)?_o(e)||yu(t,e,n,a,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Su(t,e,a,i))?(Fr(t,e,a),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Mr(t,e,a,i,s,e!=="value")):t._isVueCE&&(Cu(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ot(a)))?Fr(t,$t(e),a,s,e):(e==="true-value"?t._trueValue=a:e==="false-value"&&(t._falseValue=a),Mr(t,e,a,i))};function Su(t,e,n,a){if(a)return!!(e==="innerHTML"||e==="textContent"||e in t&&Hr(e)&&pt(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const o=t.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return Hr(e)&&Ot(n)?!1:e in t}function Cu(t,e){const n=t._def.props;if(!n)return!1;const a=$t(e);return Array.isArray(n)?n.some(o=>$t(o)===a):Object.keys(n).some(o=>$t(o)===a)}const Lu={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ou=(t,e)=>{const n=t._withKeys||(t._withKeys={}),a=e.join(".");return n[a]||(n[a]=o=>{if(!("key"in o))return;const s=ln(o.key);if(e.some(i=>i===s||Lu[i]===s))return t(o)})},Gu=Kt({patchProp:Du},cu);let Qo,qr=!1;function Bu(){return Qo=qr?Qo:Zd(Gu),qr=!0,Qo}const Wu=(...t)=>{const e=Bu().createApp(...t),{mount:n}=e;return e.mount=a=>{const o=Mu(a);if(o)return n(o,!0,Vu(o))},e};function Vu(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Mu(t){return Ot(t)?document.querySelector(t):t}var Da=t=>/^[a-z][a-z0-9+.-]*:/.test(t)||t.startsWith("//"),Fu=/.md((\?|#).*)?$/,Nu=(t,e="/")=>Da(t)||t.startsWith("/")&&!t.startsWith(e)&&!Fu.test(t),Sa=t=>/^(https?:)?\/\//.test(t),Zr=t=>{if(!t||t.endsWith("/"))return t;let e=t.replace(/(^|\/)README.md$/i,"$1index.html");return e.endsWith(".md")?e=`${e.substring(0,e.length-3)}.html`:e.endsWith(".html")||(e=`${e}.html`),e.endsWith("/index.html")&&(e=e.substring(0,e.length-10)),e},Ku="http://.",Hu=(t,e)=>{if(!t.startsWith("/")&&e){const n=e.slice(0,e.lastIndexOf("/"));return Zr(new URL(`${n}/${t}`,Ku).pathname)}return Zr(t)},qu=(t,e)=>{const n=Object.keys(t).sort((a,o)=>{const s=o.split("/").length-a.split("/").length;return s!==0?s:o.length-a.length});for(const a of n)if(e.startsWith(a))return a;return"/"},Zu=/(#|\?)/,tp=t=>{const[e,...n]=t.split(Zu);return{pathname:e,hashAndQueries:n.join("")}},Uu=["link","meta","script","style","noscript","template"],ju=["title","base"],$u=([t,e,n])=>ju.includes(t)?t:Uu.includes(t)?t==="meta"&&e.name?`${t}.${e.name}`:t==="template"&&e.id?`${t}.${e.id}`:JSON.stringify([t,Object.entries(e).map(([a,o])=>typeof o=="boolean"?o?[a,""]:null:[a,o]).filter(a=>a!=null).sort(([a],[o])=>a.localeCompare(o)),n]):null,zu=t=>{const e=new Set,n=[];return t.forEach(a=>{const o=$u(a);o&&!e.has(o)&&(e.add(o),n.push(a))}),n},Qu=t=>t.endsWith("/")||t.endsWith(".html")?t:`${t}/`,ep=t=>t.endsWith("/")?t.slice(0,-1):t,np=t=>t.startsWith("/")?t.slice(1):t,Ju=t=>typeof t=="function",Vs=t=>Object.prototype.toString.call(t)==="[object Object]",Te=t=>typeof t=="string";const Xu="modulepreload",Yu=function(t){return"/"+t},Ur={},r=function(e,n,a){let o=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),l=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));o=Promise.allSettled(n.map(p=>{if(p=Yu(p),p in Ur)return;Ur[p]=!0;const c=p.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${d}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":Xu,c||(u.as="script"),u.crossOrigin="",u.href=p,l&&u.setAttribute("nonce",l),document.head.appendChild(u),c)return new Promise((g,m)=>{u.addEventListener("load",g),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${p}`)))})}))}function s(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return o.then(i=>{for(const l of i||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})},tg=JSON.parse("{}"),eg=Object.fromEntries([["/",{loader:()=>r(()=>import("./index.html-BzIPilpF.js"),[]),meta:{title:"TX7DO"}}],["/get-started.html",{loader:()=>r(()=>import("./get-started.html-CJZ4sZeP.js"),[]),meta:{title:"新手导览"}}],["/posts/5_anti_inflammatory_medicine.html",{loader:()=>r(()=>import("./5_anti_inflammatory_medicine.html-DiGqtqLe.js"),[]),meta:{_blog:{title:"5大类“抗发炎食物”",author:"",date:"2020-01-01T00:00:00.000Z",category:["健康养生"],tag:["健康养生"],excerpt:`
<p>天气变化大总觉得特别容易感冒，尤其在冷冷的冬天医背将茶喝下肚全身就暖活了起来，不过并不是所有时候都可以喝姜茶，喝错时间还可能让喉咙越喝越痛。所以说到底该吃什么才能提高免疫力，减少感冒呢？</p>
<h2>1. 维生素C</h2>
<p>维生素C能够增强免疫系统，因为是水溶性维生素，需要不断透过饮食补充。可以吃：菠菜、芭乐、奇异果、木瓜、彩椒。</p>
<h2>2. 姜辣素</h2>
<p>姜中的姜辣素能够减缓发炎、促进血液循环、加速新陈代谢。不过要注意如果已经在感冒中，喉咙红肿疼痛，此时就不要再吃姜来刺激喉咙。(也就是重感冒不要喝姜茶！)</p>
<h2>3. 花青素</h2>
<p>花青素能够加强泌尿系统、减少发炎症状。可以吃：蓝莓、葡萄、黑梅、蔓越莓、茄子。</p>`},title:"5大类“抗发炎食物”"}}],["/posts/9_fastapi_resources_you_need_to_know.html",{loader:()=>r(()=>import("./9_fastapi_resources_you_need_to_know.html-tgCmP1_8.js"),[]),meta:{_blog:{title:"9 个 FastAPI 的必知资源",author:"",date:"2020-01-01T00:00:00.000Z",category:["Python编程"],tag:["fastapi"],excerpt:`
<p>FastAPI 是 Python 开发人员最新、最流行的 API 框架之一。我们的工程师一次又一次需要将一个或多个第三方库与我们的 API 结合使用，以附加额外的功能和特性来丰富我们的项目。</p>
<p>在今天的这篇文章中，我想与您分享一些对于常规 FastAPI 从业者非常有用的资源。我已经在自己的项目中使用了其中的大部分，并且还包括我计划在不久的将来使用的一些。</p>
<p>那么让我们深入看看吧！</p>
<h2>FastAPI-pagination</h2>
<p>该库允许您从 API 路由发送简单的分页响应。这在main.py中的几行代码中使用非常方便，而不是自己编写整个分页逻辑。</p>`},title:"9 个 FastAPI 的必知资源"}}],["/posts/about_live_and_death.html",{loader:()=>r(()=>import("./about_live_and_death.html-C8G3FtQc.js"),[]),meta:{_blog:{title:"生与死",author:"",date:"2020-01-01T00:00:00.000Z",category:["随笔日志"],tag:["随笔日志"],excerpt:`
<p>迄今为止（2023年5月22日），我看过了太多的天灾人祸，太多的死亡：</p>
<ul>
<li>1998年，夏季，大水灾；</li>
<li>2008年，1月10日，大雪灾；</li>
<li>2008年，5月12日，汶川大地震；</li>
<li>2014年，3月8日，马航MH370空难；</li>
<li>2014年，4月16日，韩国世越号沉默事故；</li>
<li>2015年，6月1日，东方之星号客轮翻沉实践；</li>
<li>2022年，3月21日，东方航空5735空难；</li>
<li>2022年，10月29日，韩国梨泰院踩踏事故；</li>
<li>2023年，2月11日，土耳其和叙利亚大地震；</li>
</ul>`},title:"生与死"}}],["/posts/admin_permission.html",{loader:()=>r(()=>import("./admin_permission.html-D61TXMT0.js"),[]),meta:{_blog:{title:"后台权限系统",author:"",date:"2020-01-01T00:00:00.000Z",category:["产品设计"],tag:["产品设计"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://www.woshipm.com/pd/4091148.html" target="_blank" rel="noopener noreferrer">后台权限管理设计思路：三种模型分析</a></li>
<li><a href="https://www.woshipm.com/pd/5790063.html" target="_blank" rel="noopener noreferrer">关于系统后台的用户权限设计与思考</a></li>
</ul>
`},title:"后台权限系统"}}],["/posts/ai-coding-copilot-not-autopilot.html",{loader:()=>r(()=>import("./ai-coding-copilot-not-autopilot.html-CJ-lkd_O.js"),[]),meta:{_blog:{title:"代码没有「自动驾驶」：AI 编程宣传正在重演智驾的剧本",author:"",date:"2026-11-04T00:00:00.000Z",category:["编程技术"],tag:["AI","软件工程","工程文化"],excerpt:`
<h2>前言：一场静悄悄的改名潮</h2>
<p>2025 年春天，中国汽车行业发生了一件耐人寻味的事：几乎所有车企，在同一时间，把宣传物料里的「智能驾驶」四个字撤了下来，换成了「辅助驾驶」。</p>
<p>华为的「高阶智能驾驶系统」变成了「智能辅助驾驶」，小米、理想、蔚来、小鹏连夜修改官网和发布会话术。曾经满天飞的「L2.9」「准 L3」「零接管」「想撞都难」，仿佛一夜之间从中文互联网蒸发了。</p>
<p>这不是企业的良心发现，而是血的教训加上监管的雷霆。2025 年 3 月 29 日，一辆处于 NOA 智能辅助驾驶状态的小米 SU7 在安徽德上高速发生严重事故，三名年轻人遇难，举国哗然。4 月，工信部召开智能网联汽车产品准入推进会，明确要求车企「不得进行夸大和虚假宣传」。公安交管部门随后公开表态：目前市场上销售的汽车搭载的「智驾」系统，都不具备自动驾驶功能，驾驶人才是责任主体。9 月，《智能网联汽车 组合驾驶辅助系统安全要求》强制性国家标准公开征求意见——「组合驾驶辅助」，连标准命名都在去「智」化。</p>`},title:"代码没有「自动驾驶」：AI 编程宣传正在重演智驾的剧本"}}],["/posts/ai-coding-two-business-models.html",{loader:()=>r(()=>import("./ai-coding-two-business-models.html-3RDyjpMD.js"),[]),meta:{_blog:{title:"补全如水，代理如刀：AI 编程的两本账与两种未来",author:"",date:"2026-12-03T00:00:00.000Z",category:["编程技术"],tag:["AI","软件工程","商业模式","工程文化"],excerpt:`
<h2>引言：平权的体感，为什么在消失</h2>
<p>2023 年，AI 编程给世界的承诺是一句极简的话：一个人，一台电脑，每月二十美元，就能拥有过去一支团队的能力。「技术平权」这四个字被印在无数发布会的 PPT 上，也被写进无数创业者的商业计划书。</p>
<p>三年过去，重度使用者发现了一件尴尬的事：账单越来越厚，能做的事情却没有想象中多。写一个贪吃蛇几乎不花钱，维护一个真实项目却像在给算力公司交房租。</p>
<p>这不是工具变差了。这是<strong>成本结构终于浮出了水面</strong>。</p>
<p>上一篇文章《代码没有「自动驾驶」》谈的是风险结构——AI 编程会在哪里翻车。这一篇谈成本结构——<strong>谁会为 AI 编程付钱，付多少，凭什么付</strong>。风险决定这个行业会不会爆雷，成本决定爆雷之后谁能活下来。风险是刹车，成本是油箱，两样都没有的车，跑不远。</p>`},title:"补全如水，代理如刀：AI 编程的两本账与两种未来"}}],["/posts/ai-death-spiral-and-the-clearing.html",{loader:()=>r(()=>import("./ai-death-spiral-and-the-clearing.html-BpOBQSft.js"),[]),meta:{_blog:{title:"六十分的智能，九十分的账单：AI 死亡螺旋与出清推演",author:"",date:"2026-12-11T00:00:00.000Z",category:["编程技术"],tag:["AI","商业模式","宏观经济"],excerpt:`
<h2>引言：一个不体面的愿望</h2>
<p>「只有 AI 崩盘，才会有正向的发展。」</p>
<p>这句话在 2026 年的冬天说出来，已经不算狠话——它只是把三年来摆在明面上的账，算到了底。说这话的也不全是空头。不少人真心盼着 AI 变好，只是看不出眼下这条路通向哪里：这个行业在用「增长」放大亏损，用「融资」推迟清算，用「叙事」掩盖账本。</p>
<p>这是 AI 系列的第三篇。《代码没有「自动驾驶」》谈的是风险结构——AI 编程会在哪里翻车；《补全如水，代理如刀》谈的是成本结构——谁为 AI 编程付钱、付多少、凭什么付。这一篇算最大的一本账：整个 AI 产业的账。这本账最终会摊到每一个上班族、每一张房贷合同、每一份应届生的简历上。</p>`},title:"六十分的智能，九十分的账单：AI 死亡螺旋与出清推演"}}],["/posts/ai-era-crisis-and-opportunity-for-engineers.html",{loader:()=>r(()=>import("./ai-era-crisis-and-opportunity-for-engineers.html-BaNRytMs.js"),[]),meta:{_blog:{title:"AI 时代的危与机：当潮水退去，技术人如何自处",author:"",date:"2026-10-24T00:00:00.000Z",category:["编程技术"],tag:["AI","GoWind","软件工程","架构设计","Go-Kratos"],excerpt:`
<h2>前言：狂热之下，所有人都该冷静想想退路</h2>
<p>过去两年，软件行业经历了一场罕见的集体狂热。Vibe Coding 成了流行词：一句话生成一个应用，一个周末上线一个产品，「不需要懂代码」的叙事铺天盖地。大模型公司估值一路水涨船高，算力订单排到几年之后，投资圈的逻辑从「这个项目能赚钱吗」变成了「这个故事够不够大」。</p>
<p>与此同时，另一群人的担忧也在发酵：AI 泡沫是不是在重演 2000 年的互联网狂剧？靠 Prompt 堆出来的系统，两年后谁来维护？当「能跑就行」成为团队默认的交付标准，技术债以从未有过的速度累积，会以什么方式清算？</p>
<p>本文不打算做预言家。2027 年泡沫会不会正式破裂，没人能给出确定答案。但<strong>把「如果破裂」当作一场思想实验推演一遍，是非常值得的</strong>——因为它的价值不在于预测是否应验，而在于：无论泡沫破不破、什么时候破，推演中暴露的问题今天就已经真实存在，推演中给出的答案今天就已经开始有效。</p>`},title:"AI 时代的危与机：当潮水退去，技术人如何自处"}}],["/posts/ai-prototype-is-not-the-game.html",{loader:()=>r(()=>import("./ai-prototype-is-not-the-game.html-Bxh_tRf5.js"),[]),meta:{_blog:{title:"原型不是游戏，流水不是留存：AI 也能做游戏的幻觉",author:"",date:"2026-12-21T00:00:00.000Z",category:["编程技术"],tag:["AI","游戏开发","Vibe Coding","商业模式"],excerpt:`
<h2>引言：十二月里的两条新闻</h2>
<p>2026 年 12 月初，Valve 宣布取消原定 2027 年 2 月举办的 Steam 新品节（Next Fest），最早 2027 年 6 月恢复。官方说法很客气：待审的游戏和相关内容出现了「大幅增长」，他们需要时间改进审核流程，抱歉「明知这会打乱许多开发者的发布计划」。</p>
<p>往前推一个月，2026 年 11 月 11 日，Epic 的「AI MegaJam」开跑：四天时间，在 Unreal Engine 或 UEFN 里做一款能玩的游戏，总奖金池 6.5 万美元，最好作品最高另有 5 万美元续作资助。活动的口号，Epic 原文写的是：<code>Vibe your way to $50k</code>。用 Vibe Coding 做游戏，一路做到五万美元。</p>`},title:"原型不是游戏，流水不是留存：AI 也能做游戏的幻觉"}}],["/posts/ai-token-is-not-cotton.html",{loader:()=>r(()=>import("./ai-token-is-not-cotton.html-BEShW0Qk.js"),[]),meta:{_blog:{title:"棉花织进布里，Token 没有：Vibe Coding 不是珍妮纺织机",author:"",date:"2026-12-18T00:00:00.000Z",category:["编程技术"],tag:["AI","软件工程","商业模式","Vibe Coding"],excerpt:`
<h2>引言：这个类比的两副面孔</h2>
<p>「AI 编程，特别是 Vibe Coding，就是当代的珍妮纺织机。」</p>
<p>这个类比这两年被反复引用，最主流的版本谈的不是钱，是人。CSDN 创始人蒋涛 2026 年 5 月的专栏《硅基时间》把问题直接问成了标题：「今天的程序员，会不会成为新的纺织女工？」珍妮机让纺纱效率提升几十倍，可工厂主没让工人少干多拿，反而要求她们看管更多的纱锭；技能在标准化操作里退化，工匠变成了机器附庸。V2EX 上热帖的标题更直白：「咱们这一辈，真可能是最后一代人类程序员了」。英文论坛是同款叙事：珍妮机问世后手工纺纱工大批失业，工人冲进工厂砸机器。AI 就是那台新机器，程序员就是那批新纺纱工。</p>`},title:"棉花织进布里，Token 没有：Vibe Coding 不是珍妮纺织机"}}],["/posts/architecture-evolution-core-cms-shop.html",{loader:()=>r(()=>import("./architecture-evolution-core-cms-shop.html-DSCRJYeq.js"),[]),meta:{_blog:{title:"技术复盘：基于 go-wind-cms 的官网+商城双业务渐进拆分实战",author:"",date:"2026-06-18T00:00:00.000Z",category:["Go编程"],tag:["Golang","架构"],excerpt:`
<h2>一、项目原始架构与初期设计取舍</h2>
<h3>1.1 初始架构：go-wind-cms 原生三层设计</h3>
<p>项目初期，我们直接引入 <a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">go-wind-cms</a> 作为技术底座。其原生的目录结构完美契合了我们定下的<strong>硬性分层规范</strong>：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">backend/app/</span>
<span class="line">├── admin/service/   <span class="token comment"># Admin-BFF：管理后台聚合层</span></span>
<span class="line">├── app/service/     <span class="token comment"># App-BFF：前台应用聚合层</span></span>
<span class="line">└── core/service/    <span class="token comment"># Core大包：核心业务服务</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"技术复盘：基于 go-wind-cms 的官网+商城双业务渐进拆分实战"}}],["/posts/asio_post_and_dispatch.html",{loader:()=>r(()=>import("./asio_post_and_dispatch.html-CZEFHWNJ.js"),[]),meta:{_blog:{title:"ASIO的post和dispatch方法",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["ASIO"],excerpt:`
<p>关于这两个方法，我去网上找了一大堆资料，都没有讲清楚是怎么一回事。还是读了ASIO的源代码这才理解。</p>
<p>要提到这两个方法，不得不提一下Windows的两个API：<code>SendMessage</code>和<code>PostMessage</code>。</p>
<p><code>io_context::post</code>跟<code>PostMessage</code>的行为差不多，投递完消息立即返回，Handler的执行跟它没有半毛钱的关系。</p>
<p><code>io_context::dispatch</code>可以认为是<code>SendMessage</code>的超集，<code>SendMessage</code>是阻塞的，必须要在消息处理完成之后才返回，当<code>io_context::dispatch</code>在<code>io_context</code>的工作线程中被调用的时候，<code>io_context::dispatch</code>的行为和<code>SendMessage</code>是一致的，必须要在Handler调用完成之后才返回。但是，如果不是io_context的工作线程中调用，则执行了<code>io_context::post</code>一样的行为：将Handler投递到<code>io_context</code>的事件队列中去。</p>`},title:"ASIO的post和dispatch方法"}}],["/posts/asio_timer.html",{loader:()=>r(()=>import("./asio_timer.html-CGfbhB4_.js"),[]),meta:{_blog:{title:"ASIO 定时器完全指南：类型解析、API 用法与实战示例",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["ASIO"],excerpt:`
<p>ASIO（Boost.Asio 或独立的 Asio）作为高性能异步 IO 库，提供了灵活且高效的定时器组件，适用于网络编程、异步任务调度、定时触发等场景。本文将系统梳理 ASIO 定时器的核心类型、底层实现、核心 API、实战示例及常见问题，帮助开发者快速掌握其使用方法。</p>
<h2>一、ASIO 定时器核心类型解析</h2>
<p>ASIO 提供 4 种常用定时器，均基于底层模板类实现，核心差异在于 <strong>时钟类型</strong>（决定精度、是否受系统时间影响）和 <strong>适用场景</strong>。先纠正一个常见误区：<code>high_resolution_timer</code> 并非 <code>system_timer</code>，二者是 <code>basic_waitable_timer</code> 的不同时钟特例化，属于并列关系。</p>`},title:"ASIO 定时器完全指南：类型解析、API 用法与实战示例"}}],["/posts/automated_backups_with_%20cron_and_rclone.html",{loader:()=>r(()=>import("./automated_backups_with_ cron_and_rclone.html-CDltYjIK.js"),[]),meta:{_blog:{title:"使用 cron 和 RClone 实现自动备份文件",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["cron","rclone"],excerpt:`
<p>本文将向您展示如何在 Linux 操作系统中使用 RClone 和 cron 来自动进行文件备份。</p>
<p>现在是星期五下午 6 点，我需要将一些工作和学校文件备份到 Google 云端硬盘。是的，我使用 git 进行编码项目，但这种工作最好保存在 Google Drive 中。所以我想知道是否有一种更快、简单、自动化的方法来备份到 Google Drive，有趣的是，我发现了 RClone。</p>
<p>在本文中您将了解到：</p>
<ul>
<li>什么是 RClone？</li>
<li>什么是 cron？</li>
<li>RClone 和 cron 的基本用法</li>
<li>如何在每周五下午 6:30 自动备份文件</li>
<li>Cron日志记录</li>
<li>如何卸载 RClone</li>
</ul>`},title:"使用 cron 和 RClone 实现自动备份文件"}}],["/posts/bloc_a_reactive_approach_using_rxdart_streams.html",{loader:()=>r(()=>import("./bloc_a_reactive_approach_using_rxdart_streams.html-Y_4ZIhk-.js"),[]),meta:{_blog:{title:"Flutter 使用 RxDart & Streams 实现 BLoC模式",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["flutter","RxDart"],excerpt:`
<p><img src="/assets/images/flutter/rxdart_bloc.png" alt=""></p>
<p>我将从本系列的第一部分开始构建一个简单的简短应用程序实现，该实现可以从 API 获取最新的技术新闻。在开始之前，我将简要介绍一些关键术语及其含义。</p>
<h2>什么是反应式编程？</h2>
<p>响应式编程基本上是 <strong>使用异步可观察流进行编程</strong>。在 Dart 中，流提供异步数据序列。</p>
<p><a href="https://pub.dev/packages/rxdart" target="_blank" rel="noopener noreferrer">RxDart</a> 是基于 Dart 的反应式编程实现。如果您来自 Android 开发领域，RxJava + RxAndroid、Coroutines 可能非常适合您。Dart 编程语言中已经实现了类似的概念。RxDart 是 Dart 语言的 ReactiveX 支持的反应式函数式编程库。Dart 已经有一个很好的用于处理 Streams 的包，但 RxDart 用新功能对其进行了扩展。</p>`},title:"Flutter 使用 RxDart & Streams 实现 BLoC模式"}}],["/posts/build_system.html",{loader:()=>r(()=>import("./build_system.html-DiqZ716D.js"),[]),meta:{_blog:{title:"构建系统",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Make","CMake","Ninja"],excerpt:`
<h2>Make</h2>
<ul>
<li>官方网站：<a href="https://www.gnu.org/software/make/" target="_blank" rel="noopener noreferrer">https://www.gnu.org/software/make/</a></li>
<li>开源代码库：<a href="https://github.com/gitGNU/gnu_make" target="_blank" rel="noopener noreferrer">https://github.com/gitGNU/gnu_make</a></li>
<li>开发语言：C</li>
</ul>`},title:"构建系统"}}],["/posts/cache_pattern.html",{loader:()=>r(()=>import("./cache_pattern.html-ojhiAdjU.js"),[]),meta:{_blog:{title:"5种服务端缓存设计模式",author:"",date:"2020-01-01T00:00:00.000Z",category:["设计模式"],tag:["设计模式","Cache Aside Pattern","缓存设计模式"],excerpt:`
<h2>Cache Aside Pattern</h2>
<p>Cache Aside Pattern是最经典的缓存 + 数据库读写的模式。</p>
<ol>
<li>读的时候，先读缓存，缓存没有的话，那么就读数据库，然后取出数据后放入缓存，同时返回响应</li>
<li>更新的时候，先更新缓存，然后再更新数据库（缓存和数据库双写）</li>
</ol>
<p>最大的缺点就是需要应用程序侧来编排读写流程。</p>
<h3>读取的步骤</h3>
<ol>
<li>先从缓存中读取数据；</li>
<li>如果缓存数据不存在，那么从数据库中读取数据；</li>
<li>写入缓存。</li>
</ol>`},title:"5种服务端缓存设计模式"}}],["/posts/car_drive.html",{loader:()=>r(()=>import("./car_drive.html-DoJcJESP.js"),[]),meta:{_blog:{title:"汽车驱动",author:"",date:"2020-01-01T00:00:00.000Z",category:["汽车"],tag:["汽车"],excerpt:`
<h2>两轮驱动（Two-Wheel Drive，2WD）</h2>
<p>两轮驱动，即是由发动机通过变速箱等直接驱动前轮或者后轮，使汽车前进。</p>
<ul>
<li><strong>前轮驱动（Front-Wheel Drive）</strong> - 发动机驱动前面一对车轮</li>
<li><strong>后轮驱动（Rear-Wheel Drive）</strong> - 发动机驱动后面一对车轮</li>
</ul>
<h2>四轮驱动（4-Wheel Drive，4WD）</h2>
<p>四轮驱动，是指汽车前后轮都有动力，可按行驶路面状态不同而将发动机输出扭矩按不同比例分布在前后所有的轮子上，以提高汽车的行驶能力。一般用<code>4X4</code>或<code>4WD</code>来表示。</p>`},title:"汽车驱动"}}],["/posts/cdc_for_postgresql_using_go_golang.html",{loader:()=>r(()=>import("./cdc_for_postgresql_using_go_golang.html-DmfwaL-x.js"),[]),meta:{_blog:{title:"使用 Go (Golang) 为 postgresql 实施 更改数据捕获 (CDC)",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["go","CDC","PostgreSQL"],excerpt:`
<h2>Change Data Capture介绍</h2>
<p>变更数据捕获 (CDC) 是一种用于跟踪对数据库中的数据所做的更改的技术，使您能够跟踪数据的演变。在 PostgreSQL 中，CDC 是使用逻辑复制（Logical Replication）功能实现的，它可以选择性地复制对特定表或列所做的更改。</p>
<p>Golang 是一种编程语言，近年来因其速度和简单性而受到欢迎。它也非常适合处理数据库，因为它内置了对 SQL 数据库的支持以及许多用于处理这些数据库的强大库。</p>
<p>在 PostgreSQL 中使用 Golang 和 CDC 是一个强大的组合，因为它允许您轻松地实时捕获和处理对数据库所做的更改。以下是开始在 PostgreSQL 中使用 Golang 和 CDC 需要遵循的基本步骤：</p>`},title:"使用 Go (Golang) 为 postgresql 实施 更改数据捕获 (CDC)"}}],["/posts/centos_install_golang.html",{loader:()=>r(()=>import("./centos_install_golang.html-D2_TKq4v.js"),[]),meta:{_blog:{title:"Centos 安装 Golang",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["go","Centos"],excerpt:`
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">vim</span> install_golang.sh</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Centos 安装 Golang"}}],["/posts/clear_docker_junk_file.html",{loader:()=>r(()=>import("./clear_docker_junk_file.html-uIj8ki8P.js"),[]),meta:{_blog:{title:"清除Docker产生的垃圾文件",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["docker"],excerpt:`
<p>通过命令<code>df -h</code>查看磁盘空间占用，发现Docker的overlay对磁盘的占用极高。</p>
<p>通过<code>docker system prune -a</code>命令清除掉Docker的无用镜像、缓存、挂载数据，也并没有太多的改善。</p>
<p>通过<code>du -h --max-depth=1</code>或者<code>du -sh *</code>命令查看大文件的占用情况。</p>
<h2>参考资料</h2>
<ul>
<li><a href="https://hhbbz.github.io/2018/03/28/Docker%E5%AE%B9%E5%99%A8%E5%8D%A0%E7%94%A8%E7%A3%81%E7%9B%98%E5%86%85%E5%AD%98%E8%BF%87%E5%A4%A7%E7%9A%84%E9%97%AE%E9%A2%98%E6%8E%92%E6%9F%A5/" target="_blank" rel="noopener noreferrer">Docker容器占用磁盘内存过大的问题排查</a></li>
<li><a href="https://blog.csdn.net/weixin_41945228/article/details/104331479" target="_blank" rel="noopener noreferrer">Docker 容器磁盘占用100%(/var/lib/docker/overlay2空间占用很大)</a></li>
</ul>`},title:"清除Docker产生的垃圾文件"}}],["/posts/clear_kdevtmpfsi_kinsing.html",{loader:()=>r(()=>import("./clear_kdevtmpfsi_kinsing.html-e-6azalu.js"),[]),meta:{_blog:{title:"实用教程：kdevtmpfsi + kinsing挖矿病毒一键清理脚本（含Docker容器查杀）",author:"",date:"202026-04-17",category:["运维技术"],tag:["杀毒"],excerpt:`
<p>在Linux服务器运维过程中，kdevtmpfsi与kinsing挖矿病毒是极为常见且隐蔽的恶意程序，一旦入侵会疯狂占用服务器CPU、内存资源，导致服务卡顿、宕机，甚至窃取服务器敏感信息，给个人和企业带来巨大损失。本文将详细解析一款高效的一键清理脚本，涵盖病毒进程查杀、文件删除、自启清理及Docker容器内病毒查杀，帮助运维人员快速摆脱病毒困扰，同时提供后续防护建议，从根源减少病毒再次入侵的可能。</p>
<h2>一、挖矿病毒kdevtmpfsi + kinsing 危害解析</h2>
<p>kdevtmpfsi与kinsing通常成对出现，kinsing作为守护进程，负责监控kdevtmpfsi挖矿进程，一旦kdevtmpfsi被杀死，kinsing会立即重启该进程，形成“不死循环”，难以彻底清理。其主要危害体现在三个方面：</p>`},title:"实用教程：kdevtmpfsi + kinsing挖矿病毒一键清理脚本（含Docker容器查杀）"}}],["/posts/clion_switch_h_cpp.html",{loader:()=>r(()=>import("./clion_switch_h_cpp.html-DrhqHlv3.js"),[]),meta:{_blog:{title:"CLion 在头文件和源文件之间切换",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["CLion"],excerpt:`
<p>该快捷方式在键盘图中称为“相关符号”。</p>
<h2>MAC</h2>
<p>Ctrl + Cmd + Up</p>
<h2>Windows、Linux</h2>
<p>Ctrl + Alt + Home</p>
`},title:"CLion 在头文件和源文件之间切换"}}],["/posts/cloud_phone.html",{loader:()=>r(()=>import("./cloud_phone.html-DMH1rpI_.js"),[]),meta:{_blog:{title:"云手机",author:"",date:"2020-01-01T00:00:00.000Z",category:["架构设计"],tag:["云手机"],excerpt:`
<ul>
<li>Waydroid只能单开一个Android实例，所以要批量部署，可能需要部署多个宿主Ubuntu；</li>
<li>Redroid基于Docker部署，一个宿主可以部署多个。</li>
</ul>
<h2>虚拟手机开源方案</h2>
<ul>
<li><a href="https://github.com/remote-android/redroid-doc" target="_blank" rel="noopener noreferrer">ReDroid (Remote anDroid)</a> Docker + AnBox</li>
<li><a href="https://waydro.id/" target="_blank" rel="noopener noreferrer">Waydroid</a> LXC + AnBox</li>
<li><a href="https://www.android-x86.org/" target="_blank" rel="noopener noreferrer">Android-x86</a></li>
<li><a href="https://blissos.org/index.html#download" target="_blank" rel="noopener noreferrer">BlissOS</a></li>
</ul>`},title:"云手机"}}],["/posts/cmake_lib_gtest.html",{loader:()=>r(()=>import("./cmake_lib_gtest.html-D5UcNTQ5.js"),[]),meta:{_blog:{title:"使用CMake编译库，并使用GoogleTest测试库",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["GoogleTest"],excerpt:`
<h2>安装依赖</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">sudo</span> <span class="token function">apt-get</span> <span class="token function">install</span> libgtest-dev</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"使用CMake编译库，并使用GoogleTest测试库"}}],["/posts/cocos2dx_tile_map.html",{loader:()=>r(()=>import("./cocos2dx_tile_map.html-BmAgo4gH.js"),[]),meta:{_blog:{title:"Cococs2dx 瓦片地图",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Cococs2dx"],excerpt:`
<h2>渲染方式</h2>
<ul>
<li>Rectangle/Orthogonal：正交，正常矩形瓦片</li>
<li>Isometric：等距瓦片，45度</li>
<li>Hexagon：六边形</li>
</ul>
<h2>参考资料</h2>
<ul>
<li><a href="https://www.kodeco.com/2684-cocos2d-x-tile-map-tutorial-part-1" target="_blank" rel="noopener noreferrer">Cocos2D-X Tile Map Tutorial: Part 1</a></li>
<li><a href="https://www.kodeco.com/2683-cocos2d-x-tile-map-tutorial-part-2" target="_blank" rel="noopener noreferrer">Cocos2D-X Tile Map Tutorial: Part 2</a></li>
<li><a href="https://gamedevelopment.tutsplus.com/tutorials/introduction-to-tiled-map-editor-a-platform-agnostic-tool-for-level-maps--gamedev-2838" target="_blank" rel="noopener noreferrer">Introduction to Tiled Map Editor: A Platform-Agnostic Tool for Level Maps</a></li>
<li><a href="https://forum.cocos.org/t/topic/87840" target="_blank" rel="noopener noreferrer">笔记：TileMap坐标转换</a></li>
<li><a href="https://www.gcores.com/articles/164744" target="_blank" rel="noopener noreferrer">韩版《传奇2》源码分析与 Unity 重制（四）服务端地图对象管理</a></li>
</ul>`},title:"Cococs2dx 瓦片地图"}}],["/posts/cocos_creator_problem.html",{loader:()=>r(()=>import("./cocos_creator_problem.html-DejBVAu_.js"),[]),meta:{_blog:{title:"Cocos Creator问题集",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Cocos Creator"],excerpt:`
<h2>小程序真机无法显示ttf字体</h2>
<p>根据论坛里面说的是，主要的原因是因为字体的<code>font-family</code>名字里面带有空格。</p>
<p>需要使用字体修改工具<a href="https://www.high-logic.com/font-editor/fontcreator" target="_blank" rel="noopener noreferrer">High-Logic FontCreator</a>来修改<code>font-family</code>名，修改之后，确实生效了。</p>
<ol>
<li>打开<code>FontCreator</code>，将<code>ttf文件</code>拖到FontCreator打开。</li>
<li>菜单项选择：<code>Font</code> -&gt; <code>Properties</code>，打开<code>Font Properties</code>弹窗。</li>
<li>在弹窗里面看到有几个子标签页，其中Identification标签页里面的 Font Family即为字体的英文名，自行修改成自己需要的值。</li>
<li>在Custom标签页里面，可以看到列表里面的第一列是语言ID，第二列是Name ID，简体中文系统上，找到行 <code>Chinese-People's Republic of China  Font Family</code>，</li>
<li>繁体中文或者其他语言的系统下，应该是修改对应的行，没有的也可以Add添加新的行，这个我没有测试，猜测是这样。</li>
<li>修改完毕后点击OK保存。</li>
<li>菜单项选择：<code>File</code> -&gt; <code>Export Font As...</code> -&gt; <code>Export as Desktop Font(ttf/otf)</code>，弹出<code>Export as Desktop Font(ttf/otf)</code>窗口。</li>
<li>在弹出窗口中将Outline Format项，通过下拉选择TrueType，不建议选CFF（测试时这个选项可能Identification标签页里面字体名不生效）。</li>
<li>底部三个按钮点击<code>Export</code>即可。最终保存文件窗口自己选择文件格式。</li>
</ol>`},title:"Cocos Creator问题集"}}],["/posts/code_special_comment.html",{loader:()=>r(()=>import("./code_special_comment.html-C70YCl28.js"),[]),meta:{_blog:{title:"代码特殊注释完整规范：IDE 支持、使用示例与团队协作指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["代码注释","IDE"],excerpt:`
<h2>一、完整注释表格</h2>
<table>
<thead>
<tr>
<th>注释名</th>
<th>核心作用说明</th>
<th>适用场景细分</th>
<th>VSC</th>
<th>VS</th>
<th>JetBrains</th>
<th>优先级建议</th>
</tr>
</thead>
<tbody>
<tr>
<td>TODO</td>
<td>功能未实现（尚未启动开发）</td>
<td>新需求、未动工的模块 / 接口</td>
<td>[x]</td>
<td>[x]</td>
<td>[x]</td>
<td>中 - 高</td>
</tr>
<tr>
<td>TODO:HIGH/MID/LOW</td>
<td>带优先级的未实现功能</td>
<td>需区分紧急程度（如 HIGH = 迭代必做，LOW = 后续优化）</td>
<td>[]</td>
<td>[]</td>
<td>[x]</td>
<td>自定义</td>
</tr>
<tr>
<td>UNDONE</td>
<td>功能未完成（已开发部分，待收尾）</td>
<td>开发中被打断、需补充细节 / 边界处理的功能</td>
<td>[]</td>
<td>[x]</td>
<td>[]</td>
<td>中</td>
</tr>
<tr>
<td>FIXME</td>
<td>已发现明确 Bug，需修复</td>
<td>可复现、定位清晰的缺陷（含潜在风险未复现的问题）</td>
<td>[]</td>
<td>[]</td>
<td>[x]</td>
<td>高</td>
</tr>
<tr>
<td>FIXME:URGENT</td>
<td>紧急 Bug 修复</td>
<td>线上故障、阻塞测试的核心流程缺陷</td>
<td>[]</td>
<td>[]</td>
<td>[x]</td>
<td>最高</td>
</tr>
<tr>
<td>BUG</td>
<td>已确认的具体缺陷</td>
<td>区别于 FIXME：更侧重 “已复现 + 影响范围明确” 的 Bug（如 “用户 ID&gt;1000 时查询失败”）</td>
<td>[]</td>
<td>[]</td>
<td>[]</td>
<td>高</td>
</tr>
<tr>
<td>HACK</td>
<td>临时解决方案 / 取巧实现</td>
<td>功能可用，但代码不优雅（如硬编码、规避框架限制），待重构</td>
<td>[]</td>
<td>[x]</td>
<td>[]</td>
<td>中</td>
</tr>
<tr>
<td>XXX</td>
<td>待优化问题（设计 / 实现不规范）</td>
<td>非紧急缺陷，如命名不规范、冗余代码、逻辑可简化（优先级低于 HACK/FIXME）</td>
<td>[]</td>
<td>[]</td>
<td>[]</td>
<td>低 - 中</td>
</tr>
<tr>
<td>UnresolvedMergeConflict</td>
<td>未解决的代码合并冲突</td>
<td>Git 合并分支时产生的冲突，需手动对比处理</td>
<td>[]</td>
<td>[x]</td>
<td>[]</td>
<td>最高</td>
</tr>
<tr>
<td>NOTE</td>
<td>重要说明 / 备注</td>
<td>记录设计思路、依赖条件、使用限制（如 “依赖第三方 SDK v2.3.0，升级需改签名”）</td>
<td>[]</td>
<td>[]</td>
<td>[x]</td>
<td>-</td>
</tr>
<tr>
<td>DEPRECATED</td>
<td>已废弃的代码 / 接口</td>
<td>不建议继续使用，后续版本会删除（需标注替代方案）</td>
<td>[]</td>
<td>[]</td>
<td>[x]</td>
<td>-</td>
</tr>
<tr>
<td>REVIEW</td>
<td>需代码审查 / 复核</td>
<td>复杂逻辑、高风险模块（如权限控制、支付流程），需团队复核</td>
<td>[]</td>
<td>[]</td>
<td>[]</td>
<td>中</td>
</tr>
<tr>
<td>OPTIMIZE</td>
<td>性能 / 结构优化</td>
<td>代码可运行，但效率低（如 O (n²) 循环）或结构混乱，需重构</td>
<td>[]</td>
<td>[]</td>
<td>[]</td>
<td>低 - 中</td>
</tr>
</tbody>
</table>`},title:"代码特殊注释完整规范：IDE 支持、使用示例与团队协作指南"}}],["/posts/compute_trc20_address.html",{loader:()=>r(()=>import("./compute_trc20_address.html-ePpKhQ6_.js"),[]),meta:{_blog:{title:"计算TRC20地址",author:"",date:"2020-01-01T00:00:00.000Z",category:["Python编程"],tag:["Python","TRC20"],excerpt:`
<h2>Python</h2>
<h3>使用tronpy软件包</h3>
<div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py"><pre><code><span class="line"><span class="token keyword">from</span> tronpy<span class="token punctuation">.</span>keys <span class="token keyword">import</span> PrivateKey</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 指定私钥（请替换为你实际的私钥）</span></span>
<span class="line">private_key_hex <span class="token operator">=</span> <span class="token string">"your_private_key_hex_string"</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 将十六进制私钥转换为PrivateKey对象</span></span>
<span class="line">private_key <span class="token operator">=</span> PrivateKey<span class="token punctuation">(</span><span class="token builtin">bytes</span><span class="token punctuation">.</span>fromhex<span class="token punctuation">(</span>private_key_hex<span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 从私钥派生公钥</span></span>
<span class="line">public_key <span class="token operator">=</span> private_key<span class="token punctuation">.</span>public_key</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 从公钥生成TRC地址</span></span>
<span class="line">address <span class="token operator">=</span> public_key<span class="token punctuation">.</span>to_base58check_address<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"私钥 (十六进制):"</span><span class="token punctuation">,</span> private_key_hex<span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"公钥 (十六进制):"</span><span class="token punctuation">,</span> public_key<span class="token punctuation">.</span><span class="token builtin">hex</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">"TRC地址:"</span><span class="token punctuation">,</span> address<span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">print</span><span class="token punctuation">(</span><span class="token string">'\\n'</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"计算TRC20地址"}}],["/posts/cpp_embed_python_protobuf_sigsegv_error.html",{loader:()=>r(()=>import("./cpp_embed_python_protobuf_sigsegv_error.html-DjmAP691.js"),[]),meta:{_blog:{title:"关于C++嵌入Python引用protobuf引起的一个SIGSEGV错误的解决过程",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","Python"],excerpt:`
<p>首先，我的应用场景是这样的，我是一个C++为宿主的程序，内嵌了Python，我C++里边有引用C++版的protobuf动态链接库。Python里边也有用到Python版的Protobuf。两者都用了同一版本的protobuf: 3.13.0。</p>
<p>因为我是插件式的系统，我单独测试Python脚本系统插件的时候，一切都是完美的。然后，我将插件集成到主程序里边去，就完犊子了。只要我在Python中import到protobuf的协议，主程序就会以SIGSEGV信号崩掉。</p>
<p>最终堆栈挂在了<code>_message.cpython-35m-x86_64-linux-gnu.so</code>的<code>google::protobuf::DescriptorPool::FindFileByName()</code>这里：</p>`},title:"关于C++嵌入Python引用protobuf引起的一个SIGSEGV错误的解决过程"}}],["/posts/cpp_ide.html",{loader:()=>r(()=>import("./cpp_ide.html-BVwP2ZeW.js"),[]),meta:{_blog:{title:"C++ IDE：最适合 C++ 初学者的 IDE 是什么？",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","IDE"],excerpt:`
<p>C++ 创建于 1985 年，是一种流行的编程语言，已经使用了 30 多年。这种面向对象的编程语言设计有多种功能设施，包括编译功能。它最初是为系统编程而构建的，但如今它已成为软件开发行业许多项目的绝佳选择。它可用于创建高性能应用程序，例如桌面应用程序、游戏和服务器。</p>
<p>C++ 作为 C 语言的扩展而构建，采用类进行设计，使其代码可重用。C++ 编程语言支持多种操作系统和集成开发环境 (IDE)。作为想要构建令人印象深刻的软件应用程序的初学者，您可能正在寻找 C++ 的最佳 IDE 来轻松构建和启动您的产品。使用本指南为初学者找到最好的 C++ IDE。</p>
<h2>什么是 IDE？</h2>`},title:"C++ IDE：最适合 C++ 初学者的 IDE 是什么？"}}],["/posts/cpp_type_cast_4.html",{loader:()=>r(()=>import("./cpp_type_cast_4.html-CD8AwESw.js"),[]),meta:{_blog:{title:"C++ 类型转换：旧风格与四种新风格详解",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","类型转换"],excerpt:`
<p>在 C++ 编程中，类型转换是连接不同数据类型的重要手段。C++ 同时支持兼容 C 语言的旧风格强制转型，以及针对特定场景设计的四种新风格强制转型，后者在可读性、安全性和规范性上更具优势。本文将详细解析各类转换的语法、用途及核心差异。</p>
<h2>一、旧风格（C-style）强制转型</h2>
<p>C 风格强制转型包含两种语法形式，本质功能完全一致，仅括号位置不同：</p>
<ul>
<li>格式 1：<code>(T) expression</code>（将表达式转换为 <code>T</code> 类型）</li>
<li>格式 2：<code>T(expression)</code>（函数式语法，效果同上）</li>
</ul>`},title:"C++ 类型转换：旧风格与四种新风格详解"}}],["/posts/cqrs_pattern_with_kafka_streams_part_1.html",{loader:()=>r(()=>import("./cqrs_pattern_with_kafka_streams_part_1.html-C2BoMMMK.js"),[]),meta:{_blog:{title:"Kafka Streams 实现 CQRS 模式 — 第 1 部分",author:"",date:"2020-01-01T00:00:00.000Z",category:["架构设计"],tag:["CQRS","Kafka Streams"],excerpt:`
<p>CQRS 代表：<strong>命令查询职责分离(Command Query Responsibility Segregation)</strong>。它提倡分离“命令(Command)”和“查询(Query)”的“职责(Responsibility)”。在本文中，我将尝试回答以下问题：</p>
<ul>
<li>什么是 CQRS？</li>
<li>为什么 Kafka Streams 是实现 CQRS 很自然的选择？</li>
<li>如何使用 Kafka Streams 实现 CQRS 模式？</li>
</ul>
<h2>案例研究：在线订购系统</h2>
<p>让我们从一个经典示例开始：零售在线订购系统。它有两个主要用例：</p>`},title:"Kafka Streams 实现 CQRS 模式 — 第 1 部分"}}],["/posts/create_container_images_with_bazel.html",{loader:()=>r(()=>import("./create_container_images_with_bazel.html-DVianadV.js"),[]),meta:{_blog:{title:"使用 Bazel 创建Go应用程序的Docker容器镜像",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Bazel","Docker","Go"],excerpt:`
<p>如果你知道<a href="https://bazel.build/" target="_blank" rel="noopener noreferrer">Bazel</a>，你就会知道它有多棒：它快速可靠。当您在使用多种服务的项目中工作时，甚至可能使用不同的语言，拥有一个快速可靠的构建系统，更重要的是，生成<a href="https://bazel.build/faq.html#why-would-i-want-to-use-bazel" target="_blank" rel="noopener noreferrer">确定性构建</a>是关键。</p>
<p>但是，您可能不知道使用它<code>bazel</code>来构建容器镜像是多么容易。您将从使用<code>bazel</code>应用到您的镜像构建过程中获得所有好处。另外，您不必处理丑陋的<code>Dockerfiles</code>。</p>`},title:"使用 Bazel 创建Go应用程序的Docker容器镜像"}}],["/posts/crontab.html",{loader:()=>r(()=>import("./crontab.html-C5xrJ7Mk.js"),[]),meta:{_blog:{title:"crontab",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["crontab"],excerpt:`
<h2>什么是cron表达式？</h2>
<p>cron表达式是一个具有时间含义的字符串，一般用于定义定时任务的执行时间。</p>
<h2>cron表达式的格式</h2>
<p>cron使用6-7位制的格式：</p>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line">{秒数} {分钟} {小时} {日期} {月份} {星期} {年份（可为空）}</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"crontab"}}],["/posts/customer_retention_rate.html",{loader:()=>r(()=>import("./customer_retention_rate.html-p48XbgfC.js"),[]),meta:{_blog:{title:"客户留存率",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["客户留存率"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://www.zendesk.hk/blog/calculate-customer-retention-rate/" target="_blank" rel="noopener noreferrer">甚麼是客戶保留率？ 如何計算客戶保留率？</a></li>
<li><a href="https://www.zesmob.com/blog/42434.html" target="_blank" rel="noopener noreferrer">APP用户留存率计算公式和预估方法</a></li>
<li><a href="http://www.gupowang.com/article/view/5099" target="_blank" rel="noopener noreferrer">用户留存|教你统计日留存、周留存、月留存率更准确的方法</a></li>
<li><a href="https://www.adjust.com/zh/blog/what-makes-a-good-retention-rate/#%E4%B8%8D%E5%90%8C%E5%A4%A9%E6%95%B0%E5%92%8C%E8%A1%8C%E4%B8%9A%E7%9A%84%E7%95%99%E5%AD%98%E7%8E%87%E8%AF%A6%E8%A7%A3" target="_blank" rel="noopener noreferrer">出色的应用留存率是如何炼成的？</a></li>
<li><a href="https://zhuanlan.zhihu.com/p/34835494" target="_blank" rel="noopener noreferrer">关于游戏的留存</a></li>
<li><a href="https://www.facebook.com/fbgaminghome/blog/instant-games-strategies-for-player-retention" target="_blank" rel="noopener noreferrer">小游戏玩家留存策略</a></li>
<li><a href="https://zh.mistplay.com/resources/mobile-game-retention-metrics" target="_blank" rel="noopener noreferrer">6 个重要的移动游戏留存指标及计算方法</a></li>
<li><a href="https://zhuanlan.zhihu.com/p/28080379" target="_blank" rel="noopener noreferrer">App的留存率多少才合格？行业App留存参考</a></li>
<li><a href="https://news.16p.com/872554.html" target="_blank" rel="noopener noreferrer">微信小游戏大盘留存数据：益智、模拟品类次留高于40%</a></li>
<li><a href="https://developers.weixin.qq.com/community/develop/doc/000c0600674528cfcd9ce904b5140d?highLine=%25E6%2590%259E%25E5%25AF%25B9%25E8%25B1%25A1%25E4%25B8%258D%25E5%25A6%2582%25E8%2580%2583%25E6%25B8%2585%25E5%258D%258E%25E6%259E%2597%25E5%2598%2589%25E9%25B2%25A4txt%25E7%2599%25BE%25E5%25BA%25A6%25E4%25BA%2591_%25E3%2580%2590%25E2%2596%258A%25EF%25BC%25B1%25EF%25BC%2591%25EF%25BC%2590%25E2%2592%2588%25E2%2592%258D%25EF%25BC%2599%25E2%2592%258C%25E2%2592%2589%25D0%25B1%25E2%2596%258A%25E3%2580%2591" target="_blank" rel="noopener noreferrer">留存：4 大策略提升 2 类留存官方</a></li>
<li><a href="https://www.thinkingdata.cn/thinking/blog/knowledge/833.html" target="_blank" rel="noopener noreferrer">如何提升网赚游戏的用户留存率，我们总结出了可复用的分析方法</a></li>
</ul>`},title:"客户留存率"}}],["/posts/deploy_efk.html",{loader:()=>r(()=>import("./deploy_efk.html-nNpPyFvt.js"),[]),meta:{_blog:{title:"部署EFK",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["EFK"],excerpt:`
<ul>
<li>ElasticSearch</li>
<li>Fluentd</li>
<li>Kibana</li>
</ul>
<h2>Docker Run</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">docker</span> network create app-tier <span class="token parameter variable">--driver</span> bridge</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"部署EFK"}}],["/posts/deploy_rust_desk_server.html",{loader:()=>r(()=>import("./deploy_rust_desk_server.html-Byt6z3b2.js"),[]),meta:{_blog:{title:"部署RustDesk服务器",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["RustDesk"],excerpt:`
<p>两个可执行程序：</p>
<ul>
<li><code>hbbs</code> - RustDesk ID注册服务器，是管各个客户端 ID 的，每个客户端都有一个唯一的 ID 。</li>
<li><code>hbbr</code> - RustDesk中继服务器，是负责检测、中转各个客户端连接和数据传输。</li>
</ul>
<p>端口占用情况：</p>
<ul>
<li>TCP(21115, 21116, 21117, 21118, 21119)</li>
<li>UDP(21116)</li>
</ul>
<p>进程占用端口情况：</p>
<ul>
<li><code>hbbs</code> - 21115(tcp), 21116(tcp/udp), 21118(tcp)</li>
<li><code>hbbr</code> - 21117(tcp), 21119(tcp)</li>
</ul>`},title:"部署RustDesk服务器"}}],["/posts/develop_docker_deploy.html",{loader:()=>r(()=>import("./develop_docker_deploy.html-BXK4QYuC.js"),[]),meta:{_blog:{title:"本地部署Docker开发环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<hr>
<ul>
<li>
<p>Bash的换行符为 <code>\\</code></p>
</li>
<li>
<p>CMD的换行符为 <code>^</code></p>
</li>
<li>
<p>Powershell的换行符为 <code>\`</code></p>
</li>
</ul>
<p>参数简析：</p>
<ul>
<li>-p 宿主机端口:容器端口</li>
</ul>
<p>需要设置Host：</p>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line"># Added by Docker Desktop</span>
<span class="line">192.168.1.6 host.docker.internal</span>
<span class="line">192.168.1.6 gateway.docker.internal</span>
<span class="line"># To allow the same kube context to work on the host and the container:</span>
<span class="line">192.168.1.6 kubernetes.docker.internal</span>
<span class="line"># End of section</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"本地部署Docker开发环境"}}],["/posts/develop_jitsi_meet.html",{loader:()=>r(()=>import("./develop_jitsi_meet.html-Z8vF1VSZ.js"),[]),meta:{_blog:{title:"部署Jitsi Meet",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Jitsi Meet"],excerpt:`
<h2>Jitsi项目组成</h2>
<ul>
<li><strong>Jitsi Meet</strong>，与WebRTC兼容的JavaScript应用程序，使用Jitsi Videobridge提供高质量、可扩展的视频会议。基于React和React Native构建</li>
<li><strong>Jitsi Videobridge（JVB）</strong> - 与WebRTC兼容的服务器，用于在会议参与者之间路由视频流。</li>
<li><strong>Jitsi Conference Focus (jicofo)</strong> - 用于Jitsi会议的服务器端焦点组件，用于管理媒体会话，并充当每个参与者和视频桥之间的负载平衡器。</li>
<li><strong>Jitsi Gateway to SIP (jigasi)</strong> - 允许常规SIP客户端加入Jitsi会议的服务器端应用程序</li>
<li><strong>Jitsi Broadcasting Infrastructure (jibri)</strong> - 用于录制和/或流式传输Jitsi会议的一组工具，通过启动虚拟帧缓冲区中呈现的Chrome实例，并使用ffmpeg捕获和编码输出来工作</li>
</ul>`},title:"部署Jitsi Meet"}}],["/posts/docker_deploy_simple_traefik_microservice_gateway.html",{loader:()=>r(()=>import("./docker_deploy_simple_traefik_microservice_gateway.html-16dg9kr7.js"),[]),meta:{_blog:{title:"Docker简单部署Traefik微服务网关",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Traefik","Docker"],excerpt:`
<h2>什么是Traefik?</h2>
<p>Traefik 是一款开源的反向代理与负载均衡工具，它监听后端的变化并自动更新服务配置。Traefik 最大的优点是能够与常见的微服务系统直接整合，可以实现自动化动态配置。目前支持 Docker、Swarm,Marathon、Mesos、Kubernetes、Consul、Etcd、Zookeeper、BoltDB 和 Rest API 等后端模型。</p>
<h2>什么是微服务网关?</h2>
<p>微服务网关是整个微服务API请求的入口，可以实现过滤Api接口。并且可以实现用户的验证登录、解决跨域、日志拦截、权限控制、限流、熔断、负载均衡、黑名单与白名单机制等。</p>`},title:"Docker简单部署Traefik微服务网关"}}],["/posts/docker_deploy_swagger.html",{loader:()=>r(()=>import("./docker_deploy_swagger.html-CnjQmEMn.js"),[]),meta:{_blog:{title:"用Docker轻松搭建Swagger环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Swagger","Docker"],excerpt:`
<h2>概要</h2>
<p>我将介绍如何构建运行在 Docker 上的 Swagger 环境。</p>
<h2>成果</h2>
<h3>Swagger Editor</h3>
<p>网页的左侧是编辑器，右侧是Swagger UI，可以实时查看notation和查看定义文档。
如果将稍后描述的示例复制并粘贴到左侧，结果将显示在右侧，所以请尝试一下。</p>
<p><img src="/assets/images/swagger/swagger_editor.png" alt="swagger_editor"></p>
<h3>Swagger UI</h3>
<p><img src="/assets/images/swagger/swagger_ui.png" alt="swagger_ui"></p>`},title:"用Docker轻松搭建Swagger环境"}}],["/posts/docker_hub_registry_mirrors.html",{loader:()=>r(()=>import("./docker_hub_registry_mirrors.html-BsgmPRHX.js"),[]),meta:{_blog:{title:"Docker Hub 镜像源",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker Hub","Docker"],excerpt:`
<table>
<thead>
<tr>
<th>提供商</th>
<th>公共镜像</th>
<th>私有镜像</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://sf.163.com/help/documents/56918246390157312" target="_blank" rel="noopener noreferrer">网易云</a></td>
<td>http://hub-mirror.c.163.com</td>
<td></td>
</tr>
<tr>
<td><a href="https://cloud.baidu.com/doc/CCE/s/Yjxppt74z" target="_blank" rel="noopener noreferrer">百度云</a></td>
<td>https://mirror.baidubce.com</td>
<td></td>
</tr>
<tr>
<td><a href="https://cloud.tencent.com/document/product/1141/50332" target="_blank" rel="noopener noreferrer">腾讯云</a></td>
<td>https://ccr.ccs.tencentyun.com</td>
<td></td>
</tr>
<tr>
<td><a href="https://dockerproxy.com/docs" target="_blank" rel="noopener noreferrer">Docker Proxy</a></td>
<td>https://dockerproxy.com</td>
<td></td>
</tr>
<tr>
<td><a href="https://support.huaweicloud.com/topic/85789-1-H" target="_blank" rel="noopener noreferrer">华为云</a></td>
<td>https://05f073ad3c0010ea0f4bc00b7105ec20.mirror.swr.myhuaweicloud.com</td>
<td>https://{你的ID}.mirror.swr.myhuaweicloud.com</td>
</tr>
<tr>
<td><a href="https://cr.console.aliyun.com/" target="_blank" rel="noopener noreferrer">阿里云</a></td>
<td>https://1nj0zren.mirror.aliyuncs.com</td>
<td>http://{你的ID}.mirror.aliyuncs.com</td>
</tr>
<tr>
<td><a href="https://www.daocloud.io/mirror" target="_blank" rel="noopener noreferrer">DaoCloud</a></td>
<td><s>http://f1361db2.m.daocloud.io</s></td>
<td></td>
</tr>
<tr>
<td><a href="https://kirk-enterprise.github.io/hub-docs/#/user-guide/mirror" target="_blank" rel="noopener noreferrer">七牛云</a></td>
<td><s>https://reg-mirror.qiniu.com</s></td>
<td></td>
</tr>
<tr>
<td><a href="https://github.com/Azure/container-service-for-azure-china/blob/master/aks/README.md#22-container-registry-proxy" target="_blank" rel="noopener noreferrer">Azure</a></td>
<td><s>https://dockerhub.azk8s.cn</s></td>
<td></td>
</tr>
<tr>
<td><a href="https://docker-cn.com/registry-mirror" target="_blank" rel="noopener noreferrer">Docker中国区官方</a></td>
<td><s>https://registry.docker-cn.com</s></td>
<td></td>
</tr>
<tr>
<td><a href="https://mirrors.ustc.edu.cn/help/dockerhub.html" target="_blank" rel="noopener noreferrer">中国科学技术大学</a>（适用于校园网）</td>
<td><s>http://docker.mirrors.ustc.edu.cn</s></td>
<td></td>
</tr>
</tbody>
</table>`},title:"Docker Hub 镜像源"}}],["/posts/docker_inner_install_software.html",{loader:()=>r(()=>import("./docker_inner_install_software.html-BVbUIUGi.js"),[]),meta:{_blog:{title:"Docker内部安装软件",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">docker</span> <span class="token builtin class-name">exec</span> <span class="token parameter variable">-it</span> <span class="token punctuation">{</span>容器名<span class="token punctuation">}</span> <span class="token string">"apt update"</span></span>
<span class="line"><span class="token function">docker</span> <span class="token builtin class-name">exec</span> <span class="token parameter variable">-it</span> <span class="token punctuation">{</span>容器名<span class="token punctuation">}</span> <span class="token string">"apt install {软件名}"</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Docker内部安装软件"}}],["/posts/docker_install_vim.html",{loader:()=>r(()=>import("./docker_install_vim.html-kNR_HA6V.js"),[]),meta:{_blog:{title:"Docker 容器中安装VIM",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker","VIM"],excerpt:`
<p>Docker的容器当中一般是没有安装任何编辑器的,vi和vim神马的都没有.如果想要在容器中使用编辑器,需要自己去安装.<br>
但是,在 Docker 中执行：<code>apt-get update</code>报错:</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">E: List directory /var/lib/apt/lists/partial is missing. - Acquire <span class="token punctuation">(</span><span class="token number">13</span>: Permission denied<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Docker 容器中安装VIM"}}],["/posts/docker_no_proxy_solution.html",{loader:()=>r(()=>import("./docker_no_proxy_solution.html-wLi8N5sj.js"),[]),meta:{_blog:{title:"Docker在国内没有代理的解决方案",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<p>Docker的国内代理都失效了，不抱怨，只讲如何解决问题。</p>
<p>简单来说，就是把本地的镜像导出来，然后打成压缩包，再拷贝到服务器上去，然后再导入。</p>
<h2>导出镜像</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">docker</span> save bitnami/minio:latest <span class="token parameter variable">-o</span> minio.tar</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Docker在国内没有代理的解决方案"}}],["/posts/docker_port_bind_forbidden.html",{loader:()=>r(()=>import("./docker_port_bind_forbidden.html-C9cutCFy.js"),[]),meta:{_blog:{title:"Windows11 启动 Docker 提示端口被占用 无法启动",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<p>今天Windows11升级重启了,我启动RabbitMQ,然后提示端口被占用,而无法启动Docker.
提示信息如下:</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">listen tcp <span class="token number">0.0</span>.0.0:1883: bind: An attempt was made to access a socket <span class="token keyword">in</span> a way forbidden by its access permissions.</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Windows11 启动 Docker 提示端口被占用 无法启动"}}],["/posts/docker_postgresql_install_extension.html",{loader:()=>r(()=>import("./docker_postgresql_install_extension.html-E92meMtA.js"),[]),meta:{_blog:{title:"为Docker容器运行的PostgreSQL安装插件",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker","PostgreSQL"],excerpt:`
<h2>准备</h2>
<p>查看PostgreSQL的版本号（有些插件带大版本号）：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">SELECT version<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"为Docker容器运行的PostgreSQL安装插件"}}],["/posts/docker_prune.html",{loader:()=>r(()=>import("./docker_prune.html-R_3r1Fr-.js"),[]),meta:{_blog:{title:"Docker修剪未使用对象",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<p>Docker 采用保守的方法来清理未使用的对象，例如镜像(Image)、容器(Container)、数据卷(volume)和网络(Network)。也就是说，除非您明确告诉 Docker 这样做，否则每个对象都永远不会被删除。结果导致了 Docker 最终使用了大量的磁盘空间。对于每种类型的对象，Docker 都提供了一个 prune（删除）命令。此外，您可以一次清理多个对象类型。本主题介绍如何使用每个命令。</p>
<h2>镜像(Image)修剪</h2>
<p><code>docker image prune</code>该命令可以清理未使用的镜像。默认情况下，该命令仅删除挂起的镜像。挂起的镜像是没有标签且不被其他容器引用的镜像。要删除挂起的镜像，只需要键入：<code>docker image prune</code></p>`},title:"Docker修剪未使用对象"}}],["/posts/docker_publish_static_website.html",{loader:()=>r(()=>import("./docker_publish_static_website.html-Bc2F9WgY.js"),[]),meta:{_blog:{title:"使用Docker发布静态网站",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<h2>创建Dockerfile</h2>
<h2>注册Docker Hub账号</h2>
`},title:"使用Docker发布静态网站"}}],["/posts/docker_release_disk.html",{loader:()=>r(()=>import("./docker_release_disk.html-CSt-HkDw.js"),[]),meta:{_blog:{title:"Docker清理磁盘空间",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker"],excerpt:`
<p>在日常运维当中，Docker会产生一些运行时的临时文件，我们需要定时的清理掉他们，不然将会对磁盘造成极大的压力。</p>
<h2>探查命令</h2>
<p>查看整个Docker系统的磁盘占用情况：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">docker</span> system <span class="token function">df</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Docker清理磁盘空间"}}],["/posts/docx_add_pinyin.html",{loader:()=>r(()=>import("./docx_add_pinyin.html-Dne57-KF.js"),[]),meta:{_blog:{title:"如何在Word文档中批量添加汉字注音",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Word","VBA","Go"],excerpt:`
<p>所谓的汉字注音，就是给汉字上方加注拼音。</p>
<p><img src="/assets/images/office/pinyin.jpeg" alt="汉字注音"></p>
<p>在Office里面，这个功能叫做 <strong>“拼音指南”（Phonetic Guide）</strong>。</p>
<p><img src="/assets/images/office/pinyinzhinan.jpeg" alt="拼音指南"></p>
<p>拼音指南一次只能够处理最多30个字，一篇文章不可能只有30个字，上百个字是很正常的，人工处理就会很累。所以，需要做到自动化，做到自动化有两种方式可以做到：</p>`},title:"如何在Word文档中批量添加汉字注音"}}],["/posts/doris4_quantitative_trading.html",{loader:()=>r(()=>import("./doris4_quantitative_trading.html-mWFf6KmQ.js"),[]),meta:{_blog:{title:"Apache Doris 4.x 在量化交易中的完整应用实践",author:"",date:"2026-04-01T00:00:00.000Z",category:["量化开发"],tag:["Doris","量化交易"],excerpt:`
<h2>前言</h2>
<p>在量化交易场景中，<strong>实时行情接入、多维度 K 线聚合、技术指标计算、策略回测与绩效监控</strong>是核心能力诉求。Apache Doris 4.x 凭借高性能 OLAP 引擎、实时物化视图、标准 SQL 兼容、Kafka 实时接入等特性，成为量化投研与实盘交易的理想存储计算引擎。</p>
<p>本文基于 Doris 4.x 构建<strong>一站式量化交易数据平台</strong>，覆盖分钟级行情存储、实时聚合、技术指标、策略选股、AI 辅助决策、回测复盘全流程，可直接用于生产环境部署。</p>
<h2>一、整体架构设计</h2>
<p>本方案采用分层量化数仓架构，兼顾实时性、查询性能与投研易用性：</p>`},title:"Apache Doris 4.x 在量化交易中的完整应用实践"}}],["/posts/efficient_communication_between_parent_and_child_widgets_in_flutter.html",{loader:()=>r(()=>import("./efficient_communication_between_parent_and_child_widgets_in_flutter.html-Ol7fAFsN.js"),[]),meta:{_blog:{title:"Flutter中父子Widget之间如何进行高效通信",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","Widget"],excerpt:`
<p>Flutter 的 widget系统 允许 父widget 和 子widget 之间无缝通信。了解如何双向调用方法可以显著增强应用的架构和性能。在本文中，我们将探讨如何从 父widget 调用 子widget 的方法，反之亦然。</p>
<h2>从父部件调用子部件的方法</h2>
<p>在 Flutter 中，可以使用属于子<code>State</code>类型的全局键<code>GlobalKey</code>来从父级调用子Widget中定义的方法。</p>
<p>例如：假设我们有一个名为<code>ChildWidget</code>的子窗口小部件</p>
<div class="language-dart line-numbers-mode" data-highlighter="prismjs" data-ext="dart"><pre><code><span class="line"><span class="token keyword">class</span> <span class="token class-name">ChildWidget</span> <span class="token keyword">extends</span> <span class="token class-name">StatefulWidget</span> <span class="token punctuation">{</span></span>
<span class="line">  <span class="token keyword">const</span> <span class="token class-name">ChildWidget</span><span class="token punctuation">(</span><span class="token punctuation">{</span><span class="token keyword">super</span><span class="token punctuation">.</span>key<span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">  <span class="token metadata function">@override</span></span>
<span class="line">  <span class="token class-name">State</span><span class="token generics"><span class="token punctuation">&lt;</span><span class="token class-name">ChildWidget</span><span class="token punctuation">&gt;</span></span> <span class="token function">createState</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=</span><span class="token operator">&gt;</span> <span class="token class-name">ChildWidgetState</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">ChildWidgetState</span> <span class="token keyword">extends</span> <span class="token class-name">State</span><span class="token generics"><span class="token punctuation">&lt;</span><span class="token class-name">ChildWidget</span><span class="token punctuation">&gt;</span></span> <span class="token punctuation">{</span></span>
<span class="line">  int value <span class="token operator">=</span> <span class="token number">0</span><span class="token punctuation">;</span></span>
<span class="line"></span>
<span class="line">  <span class="token metadata function">@override</span></span>
<span class="line">  <span class="token class-name">Widget</span> <span class="token function">build</span><span class="token punctuation">(</span><span class="token class-name">BuildContext</span> context<span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">return</span> <span class="token class-name">Card</span><span class="token punctuation">(</span></span>
<span class="line">      elevation<span class="token punctuation">:</span> <span class="token number">10</span><span class="token punctuation">,</span></span>
<span class="line">      child<span class="token punctuation">:</span> <span class="token class-name">Container</span><span class="token punctuation">(</span></span>
<span class="line">        height<span class="token punctuation">:</span> <span class="token number">200</span><span class="token punctuation">,</span></span>
<span class="line">        decoration<span class="token punctuation">:</span> <span class="token class-name">BoxDecoration</span><span class="token punctuation">(</span></span>
<span class="line">          borderRadius<span class="token punctuation">:</span> <span class="token class-name">BorderRadius</span><span class="token punctuation">.</span><span class="token function">circular</span><span class="token punctuation">(</span><span class="token number">10</span><span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">          color<span class="token punctuation">:</span> <span class="token class-name">Colors</span><span class="token punctuation">.</span>green<span class="token punctuation">,</span></span>
<span class="line">        <span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">        child<span class="token punctuation">:</span> <span class="token class-name">Column</span><span class="token punctuation">(</span></span>
<span class="line">          children<span class="token punctuation">:</span> <span class="token punctuation">[</span></span>
<span class="line">            <span class="token keyword">const</span> <span class="token class-name">Text</span><span class="token punctuation">(</span></span>
<span class="line">              <span class="token string-literal"><span class="token string">"Child Widget"</span></span><span class="token punctuation">,</span></span>
<span class="line">              style<span class="token punctuation">:</span> <span class="token class-name">DemoTextStyle</span><span class="token punctuation">.</span>headline1<span class="token punctuation">,</span></span>
<span class="line">            <span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">            <span class="token class-name">ElevatedButton</span><span class="token punctuation">(</span>onPressed<span class="token punctuation">:</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span><span class="token punctuation">}</span><span class="token punctuation">,</span> child<span class="token punctuation">:</span> <span class="token keyword">const</span> <span class="token class-name">Text</span><span class="token punctuation">(</span><span class="token string-literal"><span class="token string">"Call Parent"</span></span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">            <span class="token class-name">Center</span><span class="token punctuation">(</span></span>
<span class="line">              child<span class="token punctuation">:</span> <span class="token class-name">Text</span><span class="token punctuation">(</span></span>
<span class="line">                <span class="token string-literal"><span class="token string">'Child value:  </span><span class="token interpolation"><span class="token punctuation">$</span><span class="token expression">value</span></span><span class="token string">'</span></span><span class="token punctuation">,</span></span>
<span class="line">                style<span class="token punctuation">:</span> <span class="token class-name">DemoTextStyle</span><span class="token punctuation">.</span><span class="token function">copyWith</span><span class="token punctuation">(</span></span>
<span class="line">                    fontSize<span class="token punctuation">:</span> <span class="token number">18</span><span class="token punctuation">,</span> fontWeight<span class="token punctuation">:</span> <span class="token class-name">FontWeight</span><span class="token punctuation">.</span>normal<span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">              <span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">            <span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">          <span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">      <span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">  <span class="token keyword">void</span> <span class="token function">changeValue</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token function">setState</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">      value<span class="token operator">++</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">  <span class="token keyword">void</span> <span class="token function">changeValueDynamic</span><span class="token punctuation">(</span>int val<span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token function">setState</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">      value <span class="token operator">=</span> val<span class="token punctuation">;</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Flutter中父子Widget之间如何进行高效通信"}}],["/posts/entgo_code_generate_tools.html",{loader:()=>r(()=>import("./entgo_code_generate_tools.html-DHmMqmCp.js"),[]),meta:{_blog:{title:"Ent代码生成工具链",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Go","Ent","SQL"],excerpt:`
<p>Ent是Facebook开源的一个GO语言的ORM框架。它提供了一系列的工具，可以做到：</p>
<ol>
<li>SQL生成schema；</li>
<li>schema生成protobuf的message；</li>
<li>schema生成gPRC的service。</li>
</ol>
<h2>创建go项目</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">go mod init entimport-example</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Ent代码生成工具链"}}],["/posts/entgo_soft_delete.html",{loader:()=>r(()=>import("./entgo_soft_delete.html-CL7e_JDz.js"),[]),meta:{_blog:{title:"Entgo 实现 软删除（Soft Delete）",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Go","Ent","SQL"],excerpt:`
<p>我们在开发程序的过程中，会遇到一个常见的需求——删除表中的数据。</p>
<p>但是有时候，业务需求要求不能永久删除数据库中的数据。比如一些敏感信息，我们需要留着以方便做历史追踪。
这个时候，我们便会用到软删除。</p>
<p>Entgo本身是不直接支持的，但是，要实现也并不是很难的事情。</p>
<h2>什么是软删除？</h2>
<p><strong>软删除（Soft Delete）</strong> 是相对于 <strong>硬删除（Hard Delete）</strong> 来说的，它又可以叫做 <strong>逻辑删除</strong> 或者 <strong>标记删除</strong>。</p>`},title:"Entgo 实现 软删除（Soft Delete）"}}],["/posts/excel_7_style.html",{loader:()=>r(()=>import("./excel_7_style.html-Bgen21vb.js"),[]),meta:{_blog:{title:"Excel表格七种配色组合",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Excel","配色"],excerpt:`
<p><img src="/assets/images/excel/excel_style_title.jpg" alt="excel_style_title.jpg"></p>
<p><img src="/assets/images/excel/excel_style_1.jpg" alt="excel_style_1.jpg"></p>
<p><img src="/assets/images/excel/excel_style_2.jpg" alt="excel_style_2.jpg"></p>
<p><img src="/assets/images/excel/excel_style_3.jpg" alt="excel_style_3.jpg"></p>`},title:"Excel表格七种配色组合"}}],["/posts/execel_transfer_column_number_letter.html",{loader:()=>r(()=>import("./execel_transfer_column_number_letter.html-CSHfwMhX.js"),[]),meta:{_blog:{title:"Excel列数和列字母的转换",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Excel","TypeScript","C#","Go"],excerpt:`
<h2>TypeScript版</h2>
<div class="language-typescript line-numbers-mode" data-highlighter="prismjs" data-ext="ts"><pre><code><span class="line"><span class="token comment">// 列数 -&gt; 列字母</span></span>
<span class="line"><span class="token keyword">function</span> <span class="token function">ColumnNumberToName</span><span class="token punctuation">(</span>num<span class="token operator">:</span> <span class="token builtin">number</span><span class="token punctuation">)</span><span class="token operator">:</span> <span class="token builtin">string</span> <span class="token punctuation">{</span></span>
<span class="line">  <span class="token keyword">if</span> <span class="token punctuation">(</span>num <span class="token operator">&lt;</span> <span class="token number">1</span> <span class="token operator">||</span> num <span class="token operator">&gt;</span> <span class="token number">16384</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">return</span> <span class="token string">''</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">  <span class="token keyword">if</span> <span class="token punctuation">(</span>num <span class="token operator">&gt;</span> <span class="token number">26</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">const</span> digit1 <span class="token operator">=</span> String<span class="token punctuation">.</span><span class="token function">fromCharCode</span><span class="token punctuation">(</span><span class="token punctuation">(</span>num <span class="token operator">-</span> <span class="token number">1</span><span class="token punctuation">)</span> <span class="token operator">/</span> <span class="token number">26</span> <span class="token operator">+</span> <span class="token number">64</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">const</span> digit2 <span class="token operator">=</span> String<span class="token punctuation">.</span><span class="token function">fromCharCode</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token punctuation">(</span>num <span class="token operator">-</span> <span class="token number">1</span><span class="token punctuation">)</span> <span class="token operator">%</span> <span class="token number">26</span><span class="token punctuation">)</span> <span class="token operator">+</span> <span class="token number">65</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">return</span> digit1 <span class="token operator">+</span> digit2</span>
<span class="line">  <span class="token punctuation">}</span> <span class="token keyword">else</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">return</span> String<span class="token punctuation">.</span><span class="token function">fromCharCode</span><span class="token punctuation">(</span>num <span class="token operator">+</span> <span class="token number">64</span><span class="token punctuation">)</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token comment">// 列字母 -&gt; 列数</span></span>
<span class="line"><span class="token keyword">function</span> <span class="token function">ColumnNameToNumber</span><span class="token punctuation">(</span>name<span class="token operator">:</span> <span class="token builtin">string</span><span class="token punctuation">)</span><span class="token operator">:</span> <span class="token builtin">number</span> <span class="token punctuation">{</span></span>
<span class="line">  <span class="token keyword">let</span> num <span class="token operator">=</span> <span class="token number">0</span></span>
<span class="line">  <span class="token keyword">if</span> <span class="token punctuation">(</span>name<span class="token punctuation">.</span>length <span class="token operator">==</span> <span class="token number">1</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    num <span class="token operator">=</span> <span class="token function">Number</span><span class="token punctuation">(</span>name<span class="token punctuation">[</span><span class="token number">0</span><span class="token punctuation">]</span><span class="token punctuation">.</span><span class="token function">charCodeAt</span><span class="token punctuation">(</span><span class="token number">0</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token operator">-</span> <span class="token number">64</span></span>
<span class="line">  <span class="token punctuation">}</span> <span class="token keyword">else</span> <span class="token keyword">if</span> <span class="token punctuation">(</span>name<span class="token punctuation">.</span>length <span class="token operator">==</span> <span class="token number">2</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    num <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token function">Number</span><span class="token punctuation">(</span>name<span class="token punctuation">[</span><span class="token number">0</span><span class="token punctuation">]</span><span class="token punctuation">.</span><span class="token function">charCodeAt</span><span class="token punctuation">(</span><span class="token number">0</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token operator">-</span> <span class="token number">64</span><span class="token punctuation">)</span> <span class="token operator">*</span> <span class="token number">26</span> <span class="token operator">+</span> <span class="token function">Number</span><span class="token punctuation">(</span>name<span class="token punctuation">[</span><span class="token number">1</span><span class="token punctuation">]</span><span class="token punctuation">.</span><span class="token function">charCodeAt</span><span class="token punctuation">(</span><span class="token number">0</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token operator">-</span> <span class="token number">64</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line">  <span class="token keyword">return</span> num</span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token function">ColumnNumberToName</span><span class="token punctuation">(</span><span class="token number">1</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token function">ColumnNumberToName</span><span class="token punctuation">(</span><span class="token number">26</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token function">ColumnNumberToName</span><span class="token punctuation">(</span><span class="token number">27</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token function">ColumnNameToNumber</span><span class="token punctuation">(</span><span class="token string">'A'</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token function">ColumnNameToNumber</span><span class="token punctuation">(</span><span class="token string">'Z'</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token builtin">console</span><span class="token punctuation">.</span><span class="token function">log</span><span class="token punctuation">(</span><span class="token function">ColumnNameToNumber</span><span class="token punctuation">(</span><span class="token string">'AA'</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Excel列数和列字母的转换"}}],["/posts/exploring_sealed_classes_in_flutter.html",{loader:()=>r(()=>import("./exploring_sealed_classes_in_flutter.html-C6nXP2_S.js"),[]),meta:{_blog:{title:"探索 Flutter 中的 Sealed Class",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","Sealed Class"],excerpt:`
<p><code>Dart 3</code> 在 <code>Flutter</code> 中引入了 <code>密封类(Sealed Class)</code>。如果您来自于类似 <code>Kotlin</code> 这样的现代编程语言，您可能已经知道它们有多么强大。如果没有，在本文结束时您将了解到关于密封类的全部内容。</p>
<blockquote>
<p>密封类(Sealed Class)是一项强大的功能，使开发人员能够创建受限制的类层次结构。与常规类不同，密封类只能在同一文件中扩展，这使得它们成为表示有限相关类集的绝佳选择。</p>
</blockquote>
<h2>了解密封类</h2>`},title:"探索 Flutter 中的 Sealed Class"}}],["/posts/extract_wechat_applet_resources.html",{loader:()=>r(()=>import("./extract_wechat_applet_resources.html-B5Jlr-Fg.js"),[]),meta:{_blog:{title:"如何获取微信小程序的资源",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["微信小程序"],excerpt:`
<p>之前，都是找的Andriod的文件，但是，这很麻烦，因为需要Root，不然无法访问。找到文件，拷贝也是一件很麻烦的事情。</p>
<p>现在，电脑版的微信也是可以使用小程序的，所以，从电脑上去寻找小程序的资源就变得切实可行。</p>
<h2>小程序所在的位置</h2>
<p>首先，它有两个路径：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">C:<span class="token punctuation">\\</span>Users<span class="token punctuation">\\</span><span class="token punctuation">{</span>Windows用户名<span class="token punctuation">}</span><span class="token punctuation">\\</span>Documents<span class="token punctuation">\\</span>WeChat Files<span class="token punctuation">\\</span>Applet<span class="token punctuation">\\</span><span class="token punctuation">{</span>小程序ID<span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"如何获取微信小程序的资源"}}],["/posts/face_recognition.html",{loader:()=>r(()=>import("./face_recognition.html-gfhtnn0P.js"),[]),meta:{_blog:{title:"Python 人脸识别",author:"",date:"2020-01-01T00:00:00.000Z",category:["Python编程"],tag:["人脸识别"],excerpt:`
<h2>人脸识别十大关键技术</h2>
<h3>1. <strong>人脸检测(Face Detection)</strong></h3>
<p>“人脸检测”的作用就是要检测出图像中人脸所在位置。人脸检测算法的原理简单来说是一个“扫描”加“判定”的过程。即首先在整个图像范围内扫描，再逐个判定候选区域是否是人脸的过程。因此人脸检测算法的计算速度会跟图像尺寸大小以及图像内容相关。在实际算法时，我们可以通过设置“输入图像尺寸”、或“最小脸尺寸限制”、“人脸数量上限”的方式来加速算法。</p>
<h3>2. <strong>人脸配准(Face Alignment)</strong></h3>
<p>“人脸配准”所实现的目的是定位出人脸上五官关键点坐标。当前效果的较好的一些人脸配准技术基本通过深度学习框架实现。这些方法都是基于人脸检测的坐标框，按某种事先设定规则将人脸区域抠取出来，缩放到固定尺寸，然后进行关键点位置的计算。另外，相对于人脸检测，或者是后面将提到的人脸特征提取的过程，人脸配准算法的计算耗时都要少很多。</p>`},title:"Python 人脸识别"}}],["/posts/firefly_roc_rk3588s_pc.html",{loader:()=>r(()=>import("./firefly_roc_rk3588s_pc.html-0h6OgsLm.js"),[]),meta:{_blog:{title:"Firefly ROC-RK3588S-PC",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["RK3588S"],excerpt:`
<p>默认安装的是Android系统，我们不需要，我们需要一个Ubuntu Desktop。</p>
<h2>安装工具</h2>
<ul>
<li>安装RK USB驱动 DriverAssistant</li>
<li>安装运行 RKDevTool</li>
<li>下载固件：Ubuntu、Debian、Buildroot……</li>
</ul>
<h2>开发板进入到Loader模式</h2>
<ol>
<li>先断开电源；</li>
<li>USB线一端插入到OTG口，另外一端插入到电脑；</li>
<li>按住<code>RECOVERY 键</code>（需要注意，为了防止误触，它的按钮被隐藏在侧面，手指头探下，将黑色的按钮往白色的按钮基座抠）；</li>
<li>接通电源；</li>
<li><code>RECOVERY 键</code>持续摁住大约2秒。</li>
</ol>`},title:"Firefly ROC-RK3588S-PC"}}],["/posts/fix_build_bug_android_studio_upgrade_to_ladybug.html",{loader:()=>r(()=>import("./fix_build_bug_android_studio_upgrade_to_ladybug.html-gDYUXf9g.js"),[]),meta:{_blog:{title:"解决 Flutter 项目更新至 Android Studio Ladybug (2024.2.1) 后出现的问题",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","Android Studio"],excerpt:`
<p>升级到Android Studio Ladybug | 2024.2.1后，我在 Flutter 项目中遇到了一些问题。幸运的是，我通过修改一些配置文件找到了一个简单的解决方案。如果您面临类似的挑战，请按照以下步骤让您的项目重回正轨。</p>
<p>修改<code>settings.gradle</code>：</p>
<div class="language-gradle line-numbers-mode" data-highlighter="prismjs" data-ext="gradle"><pre><code><span class="line">id <span class="token interpolation-string"><span class="token string">"com.android.application"</span></span> version <span class="token interpolation-string"><span class="token string">"8.3.2"</span></span> <span class="token keyword">apply</span> <span class="token boolean">false</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"解决 Flutter 项目更新至 Android Studio Ladybug (2024.2.1) 后出现的问题"}}],["/posts/fix_flutter_ios_build_errors.html",{loader:()=>r(()=>import("./fix_flutter_ios_build_errors.html-DzKG_4c5.js"),[]),meta:{_blog:{title:"修复Flutter一些iOS编译错误",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","iOS"],excerpt:`
<h2>Сocoapods trunk URL couldn’t be downloaded</h2>
<p>逐行运行此命令</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">gem uninstall cocoapods </span>
<span class="line">arch <span class="token parameter variable">-x86_64</span> brew <span class="token function">install</span> cocoapods </span>
<span class="line">arch <span class="token parameter variable">-x86_64</span> brew reinstall cocoapods </span>
<span class="line"><span class="token builtin class-name">cd</span> ios </span>
<span class="line">pod cache clean <span class="token parameter variable">--all</span> </span>
<span class="line">pod <span class="token function">install</span> （如果m1 macOS 运行这个“arch <span class="token parameter variable">-x86_64</span> pod install”）</span>
<span class="line">pod update</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"修复Flutter一些iOS编译错误"}}],["/posts/flutter_getx_is_not_a_good_choose.html",{loader:()=>r(()=>import("./flutter_getx_is_not_a_good_choose.html-DcP6WHX5.js"),[]),meta:{_blog:{title:"刚进入Flutter吗？适合初学者食用，GetX是否适合你呢？",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","GetX"],excerpt:`
<p>是否使用 GetX？</p>
<p><img src="/assets/images/flutter/flutter_getx_dont_try_at_beginning.png" alt=""></p>
<p>看到有许多人在讨论 GetX 如何如何，通常很多人是刚进入 Flutter 的初学者，一眼望去，有许多状态管理可以选择，感觉无从下手，所以提出自己的询问，我觉得这些人做得很好，他们在决定投入之前，会先尝试一下询问社群。</p>
<p>在这里，我先给出个我的意见：</p>
<blockquote>
<p>不建议你使用，尤其在专业以及大型的产品上更不应该使用，而且它也无法帮助你的职业发展。</p>
</blockquote>`},title:"刚进入Flutter吗？适合初学者食用，GetX是否适合你呢？"}}],["/posts/flutter_newbie.html",{loader:()=>r(()=>import("./flutter_newbie.html-CJBeJqYZ.js"),[]),meta:{_blog:{title:"Flutter学习实录",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter"],excerpt:`
<h2>数字格式化</h2>
<p>可以使用<code>intl</code>实现该功能。</p>
<p>首先安装库：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">flutter pub <span class="token function">add</span> intl</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Flutter学习实录"}}],["/posts/flutter_ohos.html",{loader:()=>r(()=>import("./flutter_ohos.html-D8o69Jy4.js"),[]),meta:{_blog:{title:"搭建Flutter的鸿蒙开发环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","鸿蒙"],excerpt:`
<h2>安装鸿蒙开发环境</h2>
<p>首先，需要下载安装两个东西：<code>DevEco Studio</code>和<code>command-line-tools</code>，在这个<a href="https://developer.huawei.com/consumer/cn/download/" target="_blank" rel="noopener noreferrer">网址</a>去下载。</p>
<p><code>DevEco Studio</code>是Jetbrains定制的IDE，使用起来和Android Studio也差不太多。</p>
<p>安装好之后，然后通过内置的SDK管理器去下载SDK，进入SDK管理器的路径是：<code>File -&gt; Settings -&gt; OpenHarony SDK</code>。找一个合适的版本下载。默认本地安装路径：<code>C:\\Users\\{用户名}\\AppData\\Local\\OpenHarmony\\Sdk</code>。</p>`},title:"搭建Flutter的鸿蒙开发环境"}}],["/posts/flutter_source_list.html",{loader:()=>r(()=>import("./flutter_source_list.html-C4-TVcQW.js"),[]),meta:{_blog:{title:"Flutter切换源",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter"],excerpt:`
<h2>国内镜像列表</h2>
<table>
<thead>
<tr>
<th>提供商</th>
<th>PUB_HOSTED_URL</th>
<th>FLUTTER_STORAGE_BASE_URL</th>
</tr>
</thead>
<tbody>
<tr>
<td>上海交大</td>
<td>https://mirror.sjtu.edu.cn/dart-pub</td>
<td>https://mirror.sjtu.edu.cn</td>
</tr>
<tr>
<td>清华大学</td>
<td>https://mirrors.tuna.tsinghua.edu.cn/dart-pub</td>
<td>https://mirrors.tuna.tsinghua.edu.cn/flutter</td>
</tr>
<tr>
<td>OpenTUNA</td>
<td>https://opentuna.cn/dart-pub</td>
<td>https://opentuna.cn/flutter</td>
</tr>
<tr>
<td>CNNIC</td>
<td>http://mirrors.cnnic.cn/dart-pub</td>
<td>http://mirrors.cnnic.cn/flutter</td>
</tr>
<tr>
<td>Flutter中国（七牛云）</td>
<td>https://pub.flutter-io.cn</td>
<td>https://storage.flutter-io.cn</td>
</tr>
<tr>
<td>腾讯云</td>
<td>https://mirrors.cloud.tencent.com/dart-pub</td>
<td>https://mirrors.cloud.tencent.com/flutter</td>
</tr>
</tbody>
</table>`},title:"Flutter切换源"}}],["/posts/flutter_use_sealed_class_made_class_stronger.html",{loader:()=>r(()=>import("./flutter_use_sealed_class_made_class_stronger.html-PjaIe36S.js"),[]),meta:{_blog:{title:"Flutter使用Sealed Class让状态类更强大",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","Sealed Class"],excerpt:`
<p>记得之前在写Kotlin的时候，对于Kotlin所提供的<code>Sealed Class</code>的功能感到惊喜，我还给Sealed Class封上了enum 2.0的称号，它拥有Class的特性，可以将状态封装起来，使用<code>when</code>语法的时候，还可以详尽列出所有的子项，而在Flutter当中，其实也有<code>sealed class</code>可以用，在Dart 3.0中，也已经将sealed class加入到了Dart的武器库。</p>
<h2>enum</h2>
<p>假如，我们现在要实现一个 收音机 功能，我们可以使用enum声明其状态，代码如下：</p>`},title:"Flutter使用Sealed Class让状态类更强大"}}],["/posts/font_rendering.html",{loader:()=>r(()=>import("./font_rendering.html-B-SmITOZ.js"),[]),meta:{_blog:{title:"字体渲染",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["字体渲染"],excerpt:`
<h2>位图字体(Bitmap Font)</h2>
<p>最简单的文本渲染方式是：<code>点阵字体 (Dot-matrix-fonts)</code> 也叫<code>位图字体 (Bitmap-fonts)</code>。</p>
<p>位图字体通过将所需的独特字形光栅化为单个纹理（称为 <a href="https://en.wikipedia.org/wiki/Texture_atlas" target="_blank" rel="noopener noreferrer">纹理图集(Texture atlas)</a>），使用的时候再找到对应的字符的 UV，再绘制文本。</p>
<p><img src="/assets/images/font_rendering/bitmap_font_sampling.png" alt="位图字体(Bitmap Font)"></p>`},title:"字体渲染"}}],["/posts/futures.html",{loader:()=>r(()=>import("./futures.html-pdR5-Wn6.js"),[]),meta:{_blog:{title:"期货相关",author:"",date:"2020-01-01T00:00:00.000Z",category:["量化开发"],tag:["期货","Futures"],excerpt:`
<h2>期货合约（Futures Contract）</h2>
<p>期货合约（英语：futures
contract），简称期货（英语：futures），是一种跨越时间的交易方式，金融衍生工具的一种。买卖双方透过签订合约，同意按指定的时间、价格与其他交易条件，交收指定数量的现货。通常期货集中在期货交易所，以标准化合约进行买卖，但亦有部分期货合约可透过柜台交易进行买卖，称为场外交易合约。交易的资产通常是商品或金融工具。双方同意购买和出售资产的预定价格被称为远期价格。未来的指定时间 -
即交付和付款发生时 - 称为交货日期。因为它是标的资产的函数，期货合约是衍生工具。</p>
<h2>期货的基本制度</h2>`},title:"期货相关"}}],["/posts/gaode_geofence.html",{loader:()=>r(()=>import("./gaode_geofence.html-BLbXbCpL.js"),[]),meta:{_blog:{title:"使用高德地图实现地理围栏",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["地理围栏"],excerpt:`
<h2>什么是地理围栏(Geo-fencing)?</h2>
<p>地理围栏（Geo-fencing）是LBS的一种新应用，就是用一个虚拟的栅栏围出一个虚拟地理边界。当手机进入、离开某个特定地理区域，或在该区域内活动时，手机可以接收自动通知和警告。有了地理围栏技术，位置社交网站就可以帮助用户在进入某一地区时自动登记。</p>
<h2>地理坐标系</h2>
<p>我们通常用经纬度来表示一个地理位置，但是由于一些原因，我们从不同渠道得到的经纬度信息可能并不是在同一个坐标系下。</p>
<ul>
<li>高德地图、腾讯地图以及谷歌中国区地图使用的是<strong>GCJ-02</strong>坐标系</li>
<li>百度地图使用的是<strong>BD-09</strong>坐标系</li>
<li>底层接口(HTML5 Geolocation或ios、安卓API)通过GPS设备获取的坐标使用的是<strong>WGS-84</strong>坐标系</li>
</ul>`},title:"使用高德地图实现地理围栏"}}],["/posts/geo_db.html",{loader:()=>r(()=>import("./geo_db.html-D3YujNZw.js"),[]),meta:{_blog:{title:"地理空间搜索",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["GEO"],excerpt:`
<h2>Redis</h2>
<p>Redis 3.2.0版本开始，提供了<code>GEO</code>系列命令，可以用搜索、索引地理位置信息。</p>
<h3>索引地理位置信息</h3>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">GEOADD Sicily <span class="token number">13.361389</span> <span class="token number">38.115556</span> <span class="token string">"Palermo"</span> <span class="token number">15.087269</span> <span class="token number">37.502669</span> <span class="token string">"Catania"</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"地理空间搜索"}}],["/posts/git_set_proxy.html",{loader:()=>r(()=>import("./git_set_proxy.html-DQdqCymz.js"),[]),meta:{_blog:{title:"Git设置网络代理",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Git"],excerpt:`
<h2>设置HTTP代理</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">git</span> config <span class="token parameter variable">--global</span> http.proxy http://127.0.0.1:1080</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Git设置网络代理"}}],["/posts/git_submodule.html",{loader:()=>r(()=>import("./git_submodule.html-CPP7EAOO.js"),[]),meta:{_blog:{title:"git submodule",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Git"],excerpt:`
<h2>添加子模块</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">git</span> submodule <span class="token function">add</span> <span class="token operator">&lt;</span>url<span class="token operator">&gt;</span> <span class="token operator">&lt;</span>path<span class="token operator">&gt;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"git submodule"}}],["/posts/go-wind-admin-ai-cli-crud.html",{loader:()=>r(()=>import("./go-wind-admin-ai-cli-crud.html-DUN61Yiv.js"),[]),meta:{_blog:{title:"AI 协同开发Go中后台：让 AI 调 CLI，别让 AI 手写 CRUD",author:"",date:"2026-12-16T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","代码生成","AI 编程"],excerpt:`
<p>「照着语言管理模块，给我加一个支付渠道管理。」这句话丢给 AI，大概率能换回二十几个文件、几万字符的代码，编译能过，界面能跑。看起来效率很高，实际是把一件该由工具完成的事，用最贵的方式重做了一遍：每行代码都是模型现场采样的，token 逐个计费，约定逐条赌它记得住。而这批代码里的九成——双层 proto、ent schema、仓储、服务骨架、三个前端的页面与路由——本来就是生成器一条命令的确定性输出。</p>
<p>先说结论：业务判断归 AI，结构归生成器。这篇文章不打算停留在分工口号上——工具链为 Agent 准备了什么、调用契约长什么样、幻觉在哪里被拦、哪些动作是禁区，每一条都拿仓库文档原文和真实命令来证明。</p>`},title:"AI 协同开发Go中后台：让 AI 调 CLI，别让 AI 手写 CRUD"}}],["/posts/go-wind-admin-ai-infra.html",{loader:()=>r(()=>import("./go-wind-admin-ai-infra.html-Wq7SZ5i6.js"),[]),meta:{_blog:{title:"GoWind Admin 拆解：AI 能力层——工具循环、pgvector 知识库与机器凭证",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","AI Agent","pgvector","RAG"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>Agent 编排引擎之下、大模型之上，还横着一批「看不见的能力件」——工具怎么循环调用、知识怎么被检索、token 怎么被计量、Agent 怎么安全地对外开放？这层基础设施的工程决策长什么样？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">GoWind Admin</a> 的 AI Agent 模块，画布和引擎已经拆过两篇了。但引擎只是「编排」——真正让 Agent 能干活的，是引擎下面这一层：<strong>工具调用循环</strong>（function calling 多轮协议）、<strong>知识库 RAG</strong>（pgvector 向量检索）、<strong>用量计量与配额</strong>（AI_TOKENS 五个闸口）、<strong>AK/SK 机器凭证</strong>（对外开放的鉴权面）。这篇把这几块基础设施一次拆完。</p>`},title:"GoWind Admin 拆解：AI 能力层——工具循环、pgvector 知识库与机器凭证"}}],["/posts/go-wind-admin-ai-query-nl2sql.html",{loader:()=>r(()=>import("./go-wind-admin-ai-query-nl2sql.html-CrbjbkC9.js"),[]),meta:{_blog:{title:"GoWind Admin 拆解：智能问数——从一句自然语言到一张可信图表",author:"",date:"2026-12-03T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","AI","LLM","数据安全"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>让大模型把用户的自然语言翻译成直接跑在生产库上的 SQL，怎么保证它只读、限表、限租户、限量，还能听懂「那只看 admin 的」这种追问，最后把结果变成图表和一句话结论？</strong></p>
</blockquote>
<p>「智能问数」在风行的 AI 助手菜单里：用户输入「统计每个角色的用户数量」，系统生成 SQL、在生产库上执行，返回表格、柱状图和一句引用了具体数字的结论。这件事的工程本质不是「让模型写对 SQL」——而是<strong>假设模型一定会写错、会幻觉、会被提示注入</strong>，然后让执行路径上的每一道闸门都只信任确定性代码。</p>`},title:"GoWind Admin 拆解：智能问数——从一句自然语言到一张可信图表"}}],["/posts/go-wind-admin-bi-dashboard-designer.html",{loader:()=>r(()=>import("./go-wind-admin-bi-dashboard-designer.html-DM-UHT19.js"),[]),meta:{_blog:{title:"GoWind Admin 拆解：BI 大屏设计器——可序列化 schema、resolver 取数与版本快照",author:"",date:"2026-11-12T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","BI","大屏","数据可视化"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>把可视化设计器接进中后台时，schema 如何同时约束设计器与渲染器、取数如何不焊死在图表组件里、整份覆盖保存又怎样避免互相踩踏？</strong></p>
</blockquote>
<p>BI 模块的产品形态可以压缩成一句话：一块可拖拽的仪表盘/大屏、一份描述它的 JSON，以及围绕这份 JSON 的存取与版本管理。真正难的不是把 ECharts 画出来，而是三条边界：</p>
<ul>
<li><strong>schema 与运行时</strong>：JSON 里不能有函数，取数与事件必须从外部注入；</li>
<li><strong>内核与宿主</strong>：图型、布局、主题、撤销栈归组件库，持久化、权限、租户归中后台；</li>
<li><strong>保存与并发</strong>：整份覆盖保存天然会互相踩踏，版本号与快照要把这条路收窄。</li>
</ul>`},title:"GoWind Admin 拆解：BI 大屏设计器——可序列化 schema、resolver 取数与版本快照"}}],["/posts/go-wind-admin-classified-protection-checklist.html",{loader:()=>r(()=>import("./go-wind-admin-classified-protection-checklist.html-qtfKg00w.js"),[]),meta:{_blog:{title:"等保 2.0 测评倒计时：开发能用开源脚手架过关吗？",author:"",date:"2026-12-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","等保2.0","安全合规"],excerpt:`
<p>差距测评表发下来的时候，通常离现场测评只剩几周。「安全计算环境」一栏里归开发的条目往往还空着一半：口令复杂度、登录失败处理、双因子、审计留存、备份恢复。</p>
<p>这些功能有个共同点：平时没人想起，真要补，又得同时动中间件、ORM、定时任务和前端。我拿手头这套 Go 脚手架（GoWind Admin，go-kratos）按国标条款逐条对了一遍，下面是对照结果——哪些开箱就有，哪些要自己配，哪些不归它管。</p>
<h2>一、先看这些活归谁</h2>
<p>等保 2.0（《网络安全等级保护基本要求》GB/T 22239-2019）的技术要求分五个层面，外加管理要求：</p>
<table>
<thead>
<tr>
<th>层面</th>
<th>典型内容</th>
<th>归谁</th>
</tr>
</thead>
<tbody>
<tr>
<td>安全物理环境</td>
<td>机房出入、防火防水、温湿度控制</td>
<td>机房与运维</td>
</tr>
<tr>
<td>安全通信网络 / 安全区域边界</td>
<td>网络架构、边界防护、访问控制设备</td>
<td>网络与安全设备</td>
</tr>
<tr>
<td><strong>安全计算环境</strong></td>
<td><strong>身份鉴别、访问控制、安全审计、数据完整性与保密性、备份恢复</strong></td>
<td><strong>应用 + 数据库 + 主机</strong></td>
</tr>
<tr>
<td>安全管理中心</td>
<td>系统管理、审计管理、安全管理、集中管控</td>
<td>运维平台</td>
</tr>
<tr>
<td>安全管理制度 / 人员 / 建设 / 运维</td>
<td>制度文件、岗位设置、应急预案</td>
<td>管理层与安全管理员</td>
</tr>
</tbody>
</table>`},title:"等保 2.0 测评倒计时：开发能用开源脚手架过关吗？"}}],["/posts/go-wind-admin-crud-codegen-roi.html",{loader:()=>r(()=>import("./go-wind-admin-crud-codegen-roi.html-vb_sWuQ1.js"),[]),meta:{_blog:{title:"使用全栈代码生成器，我们如何将Go中后台 CRUD 开发效率提升 300%",author:"",date:"2026-12-16T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind Toolkit","代码生成","GoWind"],excerpt:`
<p>先把丑话说在前面：300% 这个数，仓库里没有任何 benchmark 撑腰，是团队复盘出来的口径——同一个熟练工程师做标准单表 CRUD（后端加三端前端），以前约 3 人日，现在约 0.75 人日。同样的人、同样的工作日，产出从 1 个模块变成 4 个，按 (3 ÷ 0.75 − 1) × 100% 计，提升 300%。</p>
<p>哪部分是数出来的、哪部分是估的，下文分开摆。代码量在仓库里用 wc -l 逐行数过，每条附路径，可以核对；时间账的假设全部摊在第三节。你按自己团队的倍率重算，倍率打对折，结论还在。</p>
<h2>一、先算清：一个标准 CRUD 模块到底有多少活</h2>`},title:"使用全栈代码生成器，我们如何将Go中后台 CRUD 开发效率提升 300%"}}],["/posts/go-wind-admin-local-ollama-pgvector-rag.html",{loader:()=>r(()=>import("./go-wind-admin-local-ollama-pgvector-rag.html-CO-q9dvh.js"),[]),meta:{_blog:{title:"把本地 Ollama 接进 Go 后台：三条自检命令和七个坑",author:"",date:"2026-12-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Ollama","pgvector","RAG","AI Agent"],excerpt:`
<p>内网项目做 AI，条件通常是固定的：数据不能出域，没有 GPU 集群，能给一台带独显的机器。需求也不复杂，一般是知识库问答、可视化编排的 Agent 流程、自然语言问数这三样。</p>
<p>这篇以 go-kratos 后端 GoWind Admin 为样本，把「本地 Ollama + pgvector」从零接起来的步骤、代码位置和会撞上的坑写下来。端点行为的数据来自一台测试机的实测，脚手架一侧的步骤对着代码逐行核对过。</p>
<h2>一、要准备什么</h2>
<table>
<thead>
<tr>
<th>组件</th>
<th>选型</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>推理</td>
<td>Ollama</td>
<td>单文件分发，自带 OpenAI 兼容端点</td>
</tr>
<tr>
<td>向量库</td>
<td>PostgreSQL + pgvector</td>
<td>复用业务库，不另起一套向量数据库</td>
</tr>
<tr>
<td>对话 / 知识库 / 编排 / 问数</td>
<td>脚手架内置</td>
<td>提供商是数据库里的一行，不是配置文件里的一段</td>
</tr>
<tr>
<td>硬件</td>
<td>一块能装下模型的显卡</td>
<td>本文实测用的是笔记本显卡</td>
</tr>
</tbody>
</table>`},title:"把本地 Ollama 接进 Go 后台：三条自检命令和七个坑"}}],["/posts/go-wind-admin-notify-39-channels.html",{loader:()=>r(()=>import("./go-wind-admin-notify-39-channels.html-DoMHHbdk.js"),[]),meta:{_blog:{title:"GoWind Admin 拆解：一个 Sender 接口接 39 个通知渠道",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","通知系统","设计模式"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>通知渠道从"邮件/短信/Webhook"老三样扩到 39 种（钉钉、飞书、Slack、Telegram、Bark、极光、Twilio、PagerDuty……），代码量为什么没有翻 13 倍——配置面是怎么设计的？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">GoWind Admin</a> 的通知渠道扩展（1.4.0）把接入渠道数从 3 种推到 39 种，但真正值得拆的不是"接了多少平台"，而是这条扩展曲线背后的三个设计决策：<strong>投递能力下沉为独立库</strong>（管"怎么发"）、<strong>schema 驱动的注册表</strong>（新渠道 = 一份声明 + 一份 builder）、<strong>配置存储从多列切到整包 JSON</strong>（39 种渠道共用一个 settings 列）。加上敏感字段的"加密落库 / 回显脱敏 / 留空不修改"三段闭环，这一套组合是可以直接搬走的通知渠道扩展方案。</p>`},title:"GoWind Admin 拆解：一个 Sender 接口接 39 个通知渠道"}}],["/posts/go-wind-admin-print-designer.html",{loader:()=>r(()=>import("./go-wind-admin-print-designer.html-CPH_R-01.js"),[]),meta:{_blog:{title:"GoWind Admin 拆解：打印模板设计器——从画布到服务端 PDF 的完整打印链路",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","打印","前端组件","chromedp"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>运营在画布上拖出一个用户工牌模板，到业务列表页勾选 50 行一键出 PDF——中间的模板怎么存、字段怎么绑、预览怎么保真、批量怎么合并、服务端怎么出 PDF？把这套打印功能的每个环节拆开看。</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">GoWind Admin</a> 的打印模板模块是一条完整的链路：<strong>画布设计模板 → 模板入库 → 列表页按资源匹配 → 内核渲染 HTML → 浏览器打印或服务端 PDF</strong>。三端（react / vue-element / vue-vben）共用同一套设计器内核与同一个行打印定式，后端只存模板、只出一件事（PrintToPDF）。这篇按链路顺序拆，每一段都给真实的数据结构与代码。</p>`},title:"GoWind Admin 拆解：打印模板设计器——从画布到服务端 PDF 的完整打印链路"}}],["/posts/go-wind-admin-three-frontends-one-contract.html",{loader:()=>r(()=>import("./go-wind-admin-three-frontends-one-contract.html-C-FrhMdc.js"),[]),meta:{_blog:{title:"一套 Go 后端，三套前端：为什么这么干，代价是什么",author:"",date:"2026-12-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Vue3","React","Protobuf"],excerpt:`
<p>这个项目被问得最多的问题是：为什么要写三套前端，维护得过来吗？</p>
<p>答案不复杂。三套是给不同技术栈团队的三个并列选项，不是让谁同时维护三套；能养得起三套，前提是接口契约只有一份。契约一份、实现三份，多出来的两份是照着第一份翻译的，不是重新设计。</p>
<h2>一、前端技术栈经常是「输入」，不是「选择」</h2>
<p>中后台和私有化交付里，用什么前端框架往往不是开发团队能拍板的事。招标文件里写死了 Vue，甲方的维护团队只会 React，要接手的存量系统是另一套壳。后端只有一套 Go，前端的诉求却有 N 种。</p>
<p>常见的应对有两种：只支持一种，把另一半潜在用户挡在门外；或者让每个团队拿到脚手架后自己改一遍。这个项目选了第三条，后端一套，前端三个并列实现，每个团队只取顺手的那一套。</p>`},title:"一套 Go 后端，三套前端：为什么这么干，代价是什么"}}],["/posts/go-wind-agent-engine-parallel-subgraph-approval.html",{loader:()=>r(()=>import("./go-wind-agent-engine-parallel-subgraph-approval.html-wzMYRszR.js"),[]),meta:{_blog:{title:"GoWind 拆解：AI Agent 编排引擎——波次并行、子图递归与人工审批",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","AI Agent","工作流引擎","Go-Kratos"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一张 Agent 编排图（选节点、连分支、配审批）从点击「运行」到跑完出轨迹，执行引擎的每一步在做什么——图怎么校验、并行怎么并发且可复现、循环怎么保证终止、子图怎么递归防爆炸、审批怎么挂起恢复、定时怎么无人值守？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">GoWind Admin</a> 的 AI Agent 模块有一套自研图执行引擎（<code>ai_agent_engine.go</code>）：画布上编排的每个应用都是一张图，引擎负责把它<strong>确定性地</strong>跑完——同样的图、同样的输入，trace 与 SSE 帧序完全可复现。人工审批（挂起-恢复）这半边在 <a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的同族引擎里落地，两处实现互相印证了同一组机制。这篇按「图从进来到跑出去」的顺序拆：准入校验 → 执行模型 → 终止性 → 递归 → 沙箱 → 版本化 → 挂起恢复 → 无人值守。</p>`},title:"GoWind 拆解：AI Agent 编排引擎——波次并行、子图递归与人工审批"}}],["/posts/go-wind-ai-development-framework-scaffold-value.html",{loader:()=>r(()=>import("./go-wind-ai-development-framework-scaffold-value.html-Ck_zpKoU.js"),[]),meta:{_blog:{title:"AI重构软件开发范式：框架与脚手架为何仍是生产级开发的刚需？",author:"",date:"2026-05-31T00:00:00.000Z",category:["GoWind风行"],tag:["Vue3","React","Protobuf","GoWind","AI"],excerpt:`
<h2>前言</h2>
<p>大模型技术高速迭代，正在深层次重塑软件开发的作业模式。当前编码类大模型已成熟支持单文件编写、批量CRUD生成、业务逻辑拼装等能力，部分低复杂度业务模块，甚至可全程交由AI独立完成开发与交付。</p>
<p>行业内随之滋生出一种极具迷惑性的论调：<strong>AI普及编码之后，开发框架与脚手架的价值将会彻底消亡。未来开发者仅依靠Prompt即可完成全流程开发，标准化工程基建终将沦为时代冗余产物</strong>。</p>
<p>站在生产级微服务、企业级中后台项目的落地视角来看，该观点存在根本性认知误区，其混淆了<strong>碎片化代码生成</strong>与<strong>系统化工程交付</strong>两个完全不同的概念。直白来说：<strong>会写代码不等于能搭建生产级系统</strong>，这也是当下绝大多数开发者对AI编码最大的认知盲区。</p>`},title:"AI重构软件开发范式：框架与脚手架为何仍是生产级开发的刚需？"}}],["/posts/go-wind-cdc-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-cdc-overview-and-positioning.html-iKZ09BVF.js"),[]),meta:{_blog:{title:"GoWind CDC：面向政企交付的轻量数据管道——老库搬家、实时对接、合规脱敏",author:"",date:"2026-12-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","CDC","数据同步"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>B 端项目交付里绕不开的三件事——老库迁移、跨系统实时同步、数据出库脱敏，不想为凑齐它们再架一套「JVM 运行时 + 消息队列」的全家桶，一套轻量数据管道能把这些做扎实到什么程度？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind CDC（川汇）的作者。本文按数据交付的动线介绍能力，全部配图来自实际运行界面。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-cdc/dashboard.png" alt="CDC 运营大盘：同步任务、延迟与告警一屏总览"></p>`},title:"GoWind CDC：面向政企交付的轻量数据管道——老库搬家、实时对接、合规脱敏"}}],["/posts/go-wind-cms-flutter-tech-guide.html",{loader:()=>r(()=>import("./go-wind-cms-flutter-tech-guide.html-Cgm5xN2f.js"),[]),meta:{_blog:{title:"基于 Flutter 的 Headless CMS 全平台前端架构：技术解析与二次开发导引",author:"",date:"2026-06-07T00:00:00.000Z",category:["GoWind风行"],tag:["Flutter","Dart","CMS","GoWind"],excerpt:`
<blockquote>
<p>本文面向希望基于此项目进行二次开发的 Flutter 工程师，从技术栈选型、核心架构设计、关键模块实现到二开实践路径，提供一份完整的技术地图。</p>
</blockquote>
<hr>
<h2>一、技术栈总览</h2>
<p>本项目是一个 <strong>Flutter 全平台</strong> CMS 内容展示前端，一套 Dart 代码同时编译为 iOS、Android、Web、macOS、Windows 等多端应用：</p>
<table>
<thead>
<tr>
<th>层面</th>
<th>技术</th>
<th>版本</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>框架</td>
<td>Flutter</td>
<td>3.x (Dart 3.12+)</td>
<td>全平台 UI 框架</td>
</tr>
<tr>
<td>语言</td>
<td>Dart</td>
<td>3.x</td>
<td>类型安全 + 空安全</td>
</tr>
<tr>
<td>状态管理</td>
<td>flutter_bloc + Cubit</td>
<td>9.x</td>
<td>响应式状态（Cubit 模式）</td>
</tr>
<tr>
<td>服务定位</td>
<td>GetIt</td>
<td>9.x</td>
<td>轻量 IoC 容器（单例管理）</td>
</tr>
<tr>
<td>路由</td>
<td>GoRouter</td>
<td>17.x</td>
<td>声明式路由 + ShellRoute</td>
</tr>
<tr>
<td>国际化</td>
<td>flutter_intl (intl)</td>
<td>0.21.x</td>
<td>ARB 翻译文件 + 代码生成</td>
</tr>
<tr>
<td>HTTP 客户端</td>
<td>Dio + Retrofit</td>
<td>5.x / 4.x</td>
<td>REST 通信 + 类型安全客户端</td>
</tr>
<tr>
<td>API 代码生成</td>
<td>swagger_parser</td>
<td>1.43.x</td>
<td>OpenAPI → Dart 模型 + 客户端</td>
</tr>
<tr>
<td>数据缓存</td>
<td>cached_query</td>
<td>3.x</td>
<td>Query/Mutation 缓存管理</td>
</tr>
<tr>
<td>响应式适配</td>
<td>flutter_screenutil</td>
<td>5.x</td>
<td>手机端设计稿适配（Web 端禁用）</td>
</tr>
<tr>
<td>Markdown</td>
<td>flutter_markdown</td>
<td>0.7.x</td>
<td>内容解析</td>
</tr>
<tr>
<td>HTML 渲染</td>
<td>flutter_widget_from_html</td>
<td>0.17.x</td>
<td>富文本渲染</td>
</tr>
<tr>
<td>加密</td>
<td>encrypt + crypto</td>
<td>5.x / 3.x</td>
<td>AES 加密（Token 持久化）</td>
</tr>
<tr>
<td>JWT</td>
<td>jose</td>
<td>0.3.x</td>
<td>JWT Token 解析</td>
</tr>
<tr>
<td>图片缓存</td>
<td>cached_network_image</td>
<td>3.x</td>
<td>网络图片缓存</td>
</tr>
<tr>
<td>骨架屏</td>
<td>shimmer</td>
<td>3.x</td>
<td>加载占位动画</td>
</tr>
<tr>
<td>环境变量</td>
<td>flutter_dotenv</td>
<td>6.x</td>
<td>.env 文件管理</td>
</tr>
<tr>
<td>日志</td>
<td>logger</td>
<td>2.x</td>
<td>结构化日志</td>
</tr>
</tbody>
</table>`},title:"基于 Flutter 的 Headless CMS 全平台前端架构：技术解析与二次开发导引"}}],["/posts/go-wind-cms-flutter-theme-kernel.html",{loader:()=>r(()=>import("./go-wind-cms-flutter-theme-kernel.html-D9i6sBqk.js"),[]),meta:{_blog:{title:"GoWind CMS 拆解：Flutter 设计系统内核——双态 token、四档断点与自适应壳层",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Flutter","GoWind","CMS","设计系统","响应式"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个内容型 Flutter 应用要让「观感」由内核说了算——色值怎么定、字号怎么钉、断点怎么分、栅格列数怎么算、导航壳怎么保证跨断点不丢状态？把这套设计系统内核的三层结构逐层拆开。</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的 Flutter C 端（内容消费 App）有一套完整的设计系统内核：<code>lib/src/core/themes/</code> 承载主题（色、形、字、体、壳五件套），<code>lib/src/core/layout/</code> 承载响应式结构（四档断点 + 栅格反推 + 自适应壳层）。它的架构是清晰的三层模型——<strong>价值层</strong>（色值唯一事实源）、<strong>语义层</strong>（页面只许取语义 token）、<strong>结构层</strong>（断点管宏观、栅格反推管密度、单壳双态管导航），每层都配了把设计约束钉进 CI 的测试。实机观感先看四屏——首页、探索、详情、我的：</p>`},title:"GoWind CMS 拆解：Flutter 设计系统内核——双态 token、四档断点与自适应壳层"}}],["/posts/go-wind-cms-microservice-why-choose-kratos.html",{loader:()=>r(()=>import("./go-wind-cms-microservice-why-choose-kratos.html-9GvzRFi-.js"),[]),meta:{_blog:{title:"go-wind-cms 微服务架构设计：为什么基于 Kratos？",author:"",date:"2026-04-09T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在内容管理系统（CMS）向微服务、云原生升级的浪潮中，技术框架的选型直接决定架构的稳定性、扩展性与开发效率。作为基于 Go 语言打造的企业级 Headless CMS，go-wind-cms 摒弃了传统单体架构的局限，采用微服务架构设计，而其核心技术底座，选择了由 B 站开源、社区共建的 Kratos 微服务框架。</p>
<p>很多开发者会疑惑：Go 语言生态中不乏 Go-Zero、Go-Micro 等优秀微服务框架，go-wind-cms 为何独选 Kratos？答案并非单一维度的技术偏好，而是 Kratos 的设计理念、核心特性与 go-wind-cms 的业务场景、产品定位高度契合——从标准化治理到可观测性，从生态协同到业务适配，Kratos 为 go-wind-cms 提供了“开箱即用、可扩展、易维护”的微服务解决方案，完美解决了 CMS 微服务化过程中的核心痛点。</p>`},title:"go-wind-cms 微服务架构设计：为什么基于 Kratos？"}}],["/posts/go-wind-cms-multilevel-review-trail.html",{loader:()=>r(()=>import("./go-wind-cms-multilevel-review-trail.html-DVpbdphh.js"),[]),meta:{_blog:{title:"GoWind CMS 拆解：发布审批——多级推进、逐级角色与全程留痕",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","CMS","审批流","内容治理","Golang"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一篇文章从「提交审核」到「正式发布」，审批流怎么推进（第几级了）、谁有权批（每级什么角色）、每一次动作如何留痕（谁在何时批了什么）、以及怎么保证不被 Update 接口绕过去？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的发布审批是内容域的最后一道闸：文章提交后进入审核中，审批人逐级推进（级数与每级角色都是租户可配的），末级通过才置 PUBLISHED；每一次 SUBMIT/APPROVE/REJECT 都落 <code>sys_review_logs</code> 表留痕，审核中的内容被 Update 接口封死了直改状态的后门。页面（page）走同款语义。这篇按审批流的四个组成部分拆：<strong>状态机、推进、授权、留痕与闸门</strong>。</p>`},title:"GoWind CMS 拆解：发布审批——多级推进、逐级角色与全程留痕"}}],["/posts/go-wind-cms-nextjs-tech-guide.html",{loader:()=>r(()=>import("./go-wind-cms-nextjs-tech-guide.html-CYlvJaVp.js"),[]),meta:{_blog:{title:"基于 Next.js 的 Headless CMS 前端架构：技术解析与二次开发导引",author:"",date:"2026-06-03T00:00:00.000Z",category:["GoWind风行"],tag:["React","React.js","CMS","GoWind"],excerpt:`
<blockquote>
<p>本文面向希望基于此项目进行二次开发的前端工程师，从技术栈选型、核心架构设计、关键模块实现到二开实践路径，提供一份完整的技术地图。</p>
</blockquote>
<hr>
<h2>一、技术栈总览</h2>
<p>本项目是一个<strong>静态导出型</strong> CMS 内容展示前端，采用以下核心技术栈：</p>
<table>
<thead>
<tr>
<th>层面</th>
<th>技术</th>
<th>版本</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>框架</td>
<td>Next.js (App Router)</td>
<td>16.x</td>
<td>静态导出、路由、SSG</td>
</tr>
<tr>
<td>UI 库</td>
<td>React</td>
<td>19.x</td>
<td>视图层</td>
</tr>
<tr>
<td>语言</td>
<td>TypeScript</td>
<td>5.x</td>
<td>类型安全</td>
</tr>
<tr>
<td>样式</td>
<td>Tailwind CSS</td>
<td>4.x</td>
<td>原子化 CSS</td>
</tr>
<tr>
<td>组件库</td>
<td>shadcn/ui (Radix UI)</td>
<td>最新</td>
<td>无障碍 UI 原语</td>
</tr>
<tr>
<td>状态管理</td>
<td>Zustand</td>
<td>5.x</td>
<td>轻量响应式 Store</td>
</tr>
<tr>
<td>数据层</td>
<td>TanStack React Query</td>
<td>5.x</td>
<td>服务端状态管理</td>
</tr>
<tr>
<td>国际化</td>
<td>next-intl</td>
<td>4.x</td>
<td>多语言路由与翻译</td>
</tr>
<tr>
<td>HTTP 客户端</td>
<td>Axios</td>
<td>1.x</td>
<td>REST 通信</td>
</tr>
<tr>
<td>代码高亮</td>
<td>Shiki</td>
<td>4.x</td>
<td>双主题语法着色</td>
</tr>
<tr>
<td>Markdown</td>
<td>marked</td>
<td>17.x</td>
<td>内容解析</td>
</tr>
<tr>
<td>数学公式</td>
<td>KaTeX</td>
<td>0.16.x</td>
<td>LaTeX 渲染</td>
</tr>
<tr>
<td>流程图</td>
<td>Mermaid</td>
<td>11.x</td>
<td>图表渲染</td>
</tr>
<tr>
<td>富文本编辑</td>
<td>Tiptap</td>
<td>3.x</td>
<td>评论编辑器</td>
</tr>
<tr>
<td>实时通信</td>
<td>SSE (fetch-event-source)</td>
<td>2.x</td>
<td>服务端推送</td>
</tr>
</tbody>
</table>`},title:"基于 Next.js 的 Headless CMS 前端架构：技术解析与二次开发导引"}}],["/posts/go-wind-cms-nl2sql-four-guards.html",{loader:()=>r(()=>import("./go-wind-cms-nl2sql-four-guards.html-Bn6q7rjZ.js"),[]),meta:{_blog:{title:"GoWind CMS 拆解：给 NL2SQL 上四把锁——智能问数的安全边界",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","AI","LLM","数据安全"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>让大模型把自然语言翻译成 SQL 直接在公司数据库上执行，怎么才能不把生产库拖垮、不把别人的数据泄露出去？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的智能问数（NL2SQL）功能允许用户输入"最近 30 天哪个分类的文章评论最多"，系统让模型生成 SQL、在库上执行、再把结果喂回模型生成自然语言结论。这件事的工程本质不是"让模型写对 SQL"——<strong>是假设模型一定会写错、会幻觉、会被提示注入的前提下，如何在执行路径上保证它只能造成无害的错误</strong>。</p>`},title:"GoWind CMS 拆解：给 NL2SQL 上四把锁——智能问数的安全边界"}}],["/posts/go-wind-cms-nuxt-tech-guide.html",{loader:()=>r(()=>import("./go-wind-cms-nuxt-tech-guide.html-DiU8MD3K.js"),[]),meta:{_blog:{title:"基于 Nuxt 4 的现代 Headless CMS 前端：架构深度解析与二次开发指南",author:"",date:"2026-06-03T00:00:00.000Z",category:["GoWind风行"],tag:["Vue","Nuxt","CMS","GoWind"],excerpt:`
<blockquote>
<p>本文面向希望基于此项目进行二次开发的前端工程师，系统性地讲解项目的技术选型、架构设计与模块划分，并提供扩展开发的实操指引。</p>
</blockquote>
<hr>
<h2>一、项目概览</h2>
<p>本项目是一个<strong>面向内容管理的现代前端应用</strong>，使用 Nuxt 4（Vue 3）构建，支持 SSR/SSG 双模式部署，提供文章、分类、标签、评论等完整的内容管理功能，并内置多语言（中英文）和暗色模式支持。</p>
<h3>核心特性一览</h3>
<table>
<thead>
<tr>
<th>特性</th>
<th>技术方案</th>
</tr>
</thead>
<tbody>
<tr>
<td>框架</td>
<td>Nuxt 4（Vue 3.5+）</td>
</tr>
<tr>
<td>样式</td>
<td>Tailwind CSS v4 + CSS 变量主题系统</td>
</tr>
<tr>
<td>UI 组件库</td>
<td>shadcn-vue（基于 Reka UI）</td>
</tr>
<tr>
<td>状态管理</td>
<td>Pinia + 持久化插件</td>
</tr>
<tr>
<td>数据请求</td>
<td>Axios + TanStack Vue Query</td>
</tr>
<tr>
<td>国际化</td>
<td>@nuxtjs/i18n（prefix 路由策略）</td>
</tr>
<tr>
<td>内容渲染</td>
<td>marked + Shiki + KaTeX + Mermaid</td>
</tr>
<tr>
<td>富文本编辑</td>
<td>Tiptap</td>
</tr>
<tr>
<td>API 协议</td>
<td>Protobuf 生成 TypeScript HTTP 客户端</td>
</tr>
<tr>
<td>部署</td>
<td>SSG 静态生成 + SPA fallback</td>
</tr>
</tbody>
</table>`},title:"基于 Nuxt 4 的现代 Headless CMS 前端：架构深度解析与二次开发指南"}}],["/posts/go-wind-cms-search-highlight-suggest-synonym.html",{loader:()=>r(()=>import("./go-wind-cms-search-highlight-suggest-synonym.html-06AM-NHO.js"),[]),meta:{_blog:{title:"GoWind CMS 拆解：搜索三板斧——高亮、联想、同义词",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","OpenSearch","搜索","CMS"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>接了 OpenSearch 之后，「能搜到」与「搜得好」之间还差哪三步——以及为什么同义词偏偏放查询侧而不是索引侧？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的搜索底座早就有了：帖子标题/摘要/正文建 OpenSearch 索引，租户隔离过滤，smartcn 中文分词。但「有搜索引擎」和「搜索体验」之间隔着三件事——用户看不见命中原因（没有高亮）、输一半就要自己猜完整词（没有联想）、换个说法就搜不到（没有同义词）。10 月底的 <code>42a73c29</code> 一次把三件补齐，这篇逐件拆，重点讲第四节的选型：同义词为什么放查询侧。</p>`},title:"GoWind CMS 拆解：搜索三板斧——高亮、联想、同义词"}}],["/posts/go-wind-cms-social-distribution-engine.html",{loader:()=>r(()=>import("./go-wind-cms-social-distribution-engine.html-DC59Ca3D.js"),[]),meta:{_blog:{title:"GoWind CMS 拆解：社交分发引擎——10 平台适配器、状态闸门与自愈定时任务",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","分布式任务","CMS"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>"把这篇文章一键发到 10 个平台、明早 9 点准时发、失败自动重试、发布后还能回拉互动数据"——这句话拆成工程问题，一共有几层？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的社交分发功能连接 10 个平台（Bluesky / Mastodon / DEV.to / Telegram / WordPress / 微信公众号 / Nostr / 微博 / LinkedIn / 博客园），支持内容一键分发、定时发布、改期重排、失败重试、互动统计回拉，并把这些能力以 MCP 工具的形式暴露给 AI 代理。这篇文章拆它的五层：<strong>平台适配器、凭据生命周期、发布状态机、定时自愈、统计回拉</strong>——每一层都有可以直接迁移的工程决策。</p>`},title:"GoWind CMS 拆解：社交分发引擎——10 平台适配器、状态闸门与自愈定时任务"}}],["/posts/go-wind-cms-taro-tech-guide.html",{loader:()=>r(()=>import("./go-wind-cms-taro-tech-guide.html-Db32rNDj.js"),[]),meta:{_blog:{title:"基于 Taro 的 Headless CMS 多端前端架构：技术解析与二次开发导引",author:"",date:"2026-06-04T00:00:00.000Z",category:["GoWind风行"],tag:["Taro","React","CMS","GoWind"],excerpt:`
<blockquote>
<p>本文面向希望基于此项目进行二次开发的前端工程师，从技术栈选型、核心架构设计、关键模块实现到二开实践路径，提供一份完整的技术地图。</p>
</blockquote>
<hr>
<h2>一、技术栈总览</h2>
<p>本项目是一个 <strong>Taro 多端</strong> CMS 内容展示前端，一套代码同时编译为 H5、微信/支付宝/抖音小程序等多端应用：</p>
<table>
<thead>
<tr>
<th>层面</th>
<th>技术</th>
<th>版本</th>
<th>用途</th>
</tr>
</thead>
<tbody>
<tr>
<td>框架</td>
<td>Taro</td>
<td>4.1.x</td>
<td>多端统一框架</td>
</tr>
<tr>
<td>UI 库</td>
<td>React</td>
<td>18.x</td>
<td>视图层</td>
</tr>
<tr>
<td>语言</td>
<td>TypeScript</td>
<td>5.x</td>
<td>类型安全</td>
</tr>
<tr>
<td>构建</td>
<td>Vite</td>
<td>4.x</td>
<td>编译打包</td>
</tr>
<tr>
<td>样式</td>
<td>Tailwind CSS</td>
<td>3.x</td>
<td>原子化 CSS</td>
</tr>
<tr>
<td>小程序适配</td>
<td>weapp-tailwindcss</td>
<td>4.x</td>
<td>小程序端 Tailwind rem→rpx 转换</td>
</tr>
<tr>
<td>状态管理</td>
<td>Zustand</td>
<td>5.x</td>
<td>轻量响应式 Store（Context 模式）</td>
</tr>
<tr>
<td>数据层</td>
<td>TanStack React Query</td>
<td>5.x</td>
<td>服务端状态管理</td>
</tr>
<tr>
<td>国际化</td>
<td>i18next + react-i18next</td>
<td>25.x / 16.x</td>
<td>多语言翻译</td>
</tr>
<tr>
<td>HTTP 客户端</td>
<td>Axios</td>
<td>1.x</td>
<td>REST 通信</td>
</tr>
<tr>
<td>代码高亮</td>
<td>highlight.js</td>
<td>11.x</td>
<td>语法着色</td>
</tr>
<tr>
<td>Markdown</td>
<td>marked</td>
<td>17.x</td>
<td>内容解析</td>
</tr>
<tr>
<td>数学公式</td>
<td>KaTeX</td>
<td>0.16.x</td>
<td>LaTeX 渲染</td>
</tr>
<tr>
<td>流程图</td>
<td>Mermaid</td>
<td>11.x</td>
<td>图表渲染</td>
</tr>
<tr>
<td>实时通信</td>
<td>SSE (fetch-event-source)</td>
<td>2.x</td>
<td>服务端推送</td>
</tr>
</tbody>
</table>`},title:"基于 Taro 的 Headless CMS 多端前端架构：技术解析与二次开发导引"}}],["/posts/go-wind-cms-yjs-collab-backend.html",{loader:()=>r(()=>import("./go-wind-cms-yjs-collab-backend.html-Dz_0HBLL.js"),[]),meta:{_blog:{title:"GoWind CMS 拆解：在 Go 里给 TipTap 搭一套 Yjs 协同后端",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","CRDT","协同编辑","CMS"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>两个人同时编辑同一篇富文本，从浏览器到 Go 服务端再到数据库，中间要处理哪些协议、锁、持久化与竞态？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 的帖子/页面编辑页支持多人同编：在线光标、无冲突合并、断线恢复、离线内容回流。后端没有用任何现成的协同 SaaS，而是在 Go 侧搭了一套 Yjs 兼容的 WebSocket 服务（<code>COLLAB_ADDR</code>，默认 <code>:6602</code>），与 TipTap 的 Collaboration 扩展直连。这个功能的实现从 v1 到 v2.5 演进了三版（编辑锁 → 持久化自愈 → 服务端权威种子化），每一版解决一类问题，踩过的坑都留在了代码注释里——这篇按演进顺序拆。</p>`},title:"GoWind CMS 拆解：在 Go 里给 TipTap 搭一套 Yjs 协同后端"}}],["/posts/go-wind-crm-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-crm-overview-and-positioning.html-CCJquoaV.js"),[]),meta:{_blog:{title:"GoWind CRM：私有化部署的 B2B 销售 CRM——线索、客户、商机、报价、合同、回款六环闭环",author:"",date:"2026-12-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","CRM","销售"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>销售数据不敢放公有云 SaaS，通用表格工具又管不住「从线索到回款」的全流程——一套私有化部署的 B2B 销售 CRM，能把销售过程管到多细？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind CRM 的作者。本文按销售业务的动线介绍能力，全部配图来自实际运行界面。</p>
</blockquote>
<hr>
<h2>一、定位：数据留在自己机房的销售 CRM</h2>
<p>B2B 销售团队用公有云 CRM，最纠结的从来不是功能，而是<strong>客户名单、报价、合同金额这些最敏感的经营数据存在别人的服务器上</strong>。政企供应商、金融行业服务商、大型客户的乙方，很多从合规第一条就被挡在 SaaS 门外。</p>`},title:"GoWind CRM：私有化部署的 B2B 销售 CRM——线索、客户、商机、报价、合同、回款六环闭环"}}],["/posts/go-wind-erp-consistency-levels.html",{loader:()=>r(()=>import("./go-wind-erp-consistency-levels.html-BQLYpHyY.js"),[]),meta:{_blog:{title:"GoWind ERP 拆解：一个 ERP 里的三种一致性等级",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","ERP","数据一致性"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>"审批完的采购单自动生成应付、收货自动回写库存、低库存自动起草补货单"——同一句"数据全打通"，为什么有的链路用硬事务、有的用软失败、有的用事务后 defer？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-erp" target="_blank" rel="noopener noreferrer">GoWind ERP</a>（采购/库存/财务三大模块）的 README 把"单据驱动单据"当核心卖点，而代码里真正值得学的是它对<strong>一致性等级的分层</strong>：不同链路按"失败的代价"选了三种不同的机制——硬同事务、软失败人工补、单体 SAGA 缝。这篇文章把这三种机制各拆到底，再补一刀贯穿全库的并发武器：SQL 条件更新。</p>`},title:"GoWind ERP 拆解：一个 ERP 里的三种一致性等级"}}],["/posts/go-wind-flow-engine-designer.html",{loader:()=>r(()=>import("./go-wind-flow-engine-designer.html-3kQ6Xgqr.js"),[]),meta:{_blog:{title:"GoWind Flow 拆解：一个 Go 工作流引擎与它的双模式设计器",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","工作流引擎","BPMN","前端组件"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>对标 Flowable/Camunda 常用子集的 Go 工作流底座，引擎侧靠什么保证「流转正确」与「崩溃可恢复」，设计器侧为什么要在 BPMN 画布之外再做一个钉钉式审批树——两个模式怎么共存？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-flow" target="_blank" rel="noopener noreferrer">GoWind Flow</a> 是 go-wind 生态的工作流底座，从 go-wind-oa / go-wind-im 的审批流引擎提取、泛化而来：Go 写的 BPMN 2.0 兼容引擎 + npm 发布的前端设计器三包（core/vue/react）。它的架构主张写在 README 第一段——<strong>引擎管流转，脚本管「流转之外的所有逻辑」</strong>。10 月底引擎 M0-M2 收官、前端包发布 npm，11 月初在 go-wind-oa 宿主接入实测中修掉了两类「静默失效」缺陷。这篇从引擎、存储、设计器三层拆。</p>`},title:"GoWind Flow 拆解：一个 Go 工作流引擎与它的双模式设计器"}}],["/posts/go-wind-iam-build-or_thirdparty-decision.html",{loader:()=>r(()=>import("./go-wind-iam-build-or_thirdparty-decision.html-D5AadboJ.js"),[]),meta:{_blog:{title:"选择第三方IAM还是自建权限体系？中小型后台系统权限架构决策指南",author:"",date:"2026-05-31T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","IAM","JWT","Casbin","OPA","GoWind"],excerpt:`
<p>搭建后台管理系统、业务中台时，几乎所有开发团队都会遇到同一个问题：<strong>究竟是直接接入成熟的第三方IAM（身份与访问管理）系统，还是结合业务场景自建认证授权体系？</strong></p>
<p>尤其对于基于 Go 语言开发的中小型后台（例如 go-wind-admin 这类通用管理框架），这道选择题没有绝对标准答案，核心取决于<strong>系统规模、业务场景、维护成本、长期演进规划</strong>。本文结合实战经验，拆解两种方案的优劣、适用场景、落地风险，同时提供从单体到微服务的平滑演进方案，帮助团队做出最合适的技术决策。</p>
<h2>一、认清两种方案的本质区别</h2>`},title:"选择第三方IAM还是自建权限体系？中小型后台系统权限架构决策指南"}}],["/posts/go-wind-iam-unified-auth-center.html",{loader:()=>r(()=>import("./go-wind-iam-unified-auth-center.html-tLMVxw0l.js"),[]),meta:{_blog:{title:"GoWind IAM 拆解：统一认证中心——协议端点、授权语义与双服务拆分",author:"",date:"2026-12-20T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IAM","OIDC","认证授权","安全"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>让 Grafana / GitLab / Jenkins 零适配接入同一个单点登录，一个自建 IAM 要把哪些协议语义做对？认证中心的安全底线又靠什么守住？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-iam" target="_blank" rel="noopener noreferrer">go-wind-iam</a> 是 go-wind 家族的独立统一认证中心：严格按 OIDC 规范实现授权码 + PKCE，第三方系统靠 Discovery 自动发现、零适配接入；同时内建租户/组织/用户/角色/权限/接入应用的完整领域模型。真正值得拆的不是功能清单，而是三组设计决策：<strong>业务上</strong>怎么把身份、授权、认证、接入四个域各归各位；<strong>技术上</strong>怎么把协议面做对（强制 PKCE、refresh 一次性轮换、并发双花的原子防护）；以及<strong>三轮安全审计</strong>把哪些「看起来没问题」的隐含假设修成了显式契约。本文所有代码摘自仓库 HEAD，路径均可直接定位。</p>`},title:"GoWind IAM 拆解：统一认证中心——协议端点、授权语义与双服务拆分"}}],["/posts/go-wind-id-type-int64-finalization.html",{loader:()=>r(()=>import("./go-wind-id-type-int64-finalization.html-BV0Ji70u.js"),[]),meta:{_blog:{title:"GoWind 拆解：全链 ID 类型体系——int64 定版与前端字符串化契约",author:"",date:"2026-11-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","Protobuf","ent","数据库"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个实体主键的类型怎么在五层（proto / ent / SQL / Go / 前端）之间保持一致，「ID 是 64 位有符号整数」这条口径如何穿透到 TypeScript 与 Dart，而「容量、计数」这类同样是无符号语义的字段又怎么和 ID 划清界限？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">GoWind Admin</a> 与 <a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">GoWind CMS</a> 采用同一套全链 ID 口径：<strong>ID 一律 64 位有符号整数（int64），在 proto3 JSON 下序列化为字符串，前端全链以 string 承载</strong>。这套口径同时定死了三件事：哪些字段是 ID、ID 在线上的形态、前端见到的类型。这篇把这三件事拆开，逐层给出真实定义与边界处的语义陷阱。</p>`},title:"GoWind 拆解：全链 ID 类型体系——int64 定版与前端字符串化契约"}}],["/posts/go-wind-im-capability-audio-video.html",{loader:()=>r(()=>import("./go-wind-im-capability-audio-video.html-e1mIzt6k.js"),[]),meta:{_blog:{title:"GoWind IM 能力：音视频——通话、会议、直播与录制",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","IM","音视频"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>工作里的音视频场景——找人对齐、拉会、群内宣讲、会议留档——在风信里怎么做？</strong></p>
</blockquote>
<hr>
<h2>一、1v1 通话</h2>
<ul>
<li>呼叫、接听、占线自动回拒、前后摄切换、弱网自动降码率、断线重连有可视提示；</li>
<li><strong>对方没接？45 秒后可录语音留言</strong>，自动转为语音消息进会话——「打不通就留言」不用再发一条解释；</li>
<li><strong>通话中可以转移</strong>：把正在通的电话带房转给同事，第三方确认后接入，你退出；</li>
<li>每次通话自动落通话记录：接通时长、未接、取消，就在会话里。</li>
</ul>`},title:"GoWind IM 能力：音视频——通话、会议、直播与录制"}}],["/posts/go-wind-im-capability-business-ai.html",{loader:()=>r(()=>import("./go-wind-im-capability-business-ai.html-g-nvt6M-.js"),[]),meta:{_blog:{title:"GoWind IM 能力：连接业务与 AI——CRM、ERP、开放集成与智能客服",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","IM","CRM","ERP","AI"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>IM 之外，销售、库存、业务系统对接、AI 客服这些「往深里走」的需求，风信覆盖到什么程度？</strong></p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-im/12_crm.png" alt="CRM"></p>
<hr>
<h2>一、CRM：销售在 IM 里跟单</h2>
<p>线索、客户档案、联系人、<strong>商机六阶段漏斗（拖拽推进）</strong>、跟进记录；客户 360 视图把工单、访客、邮件往来聚在一个时间线里；<strong>赢单一键生成 ERP 销售订单草稿</strong>——成交不用再手工录一遍。支持 CSV 批量导入。</p>`},title:"GoWind IM 能力：连接业务与 AI——CRM、ERP、开放集成与智能客服"}}],["/posts/go-wind-im-capability-messaging.html",{loader:()=>r(()=>import("./go-wind-im-capability-messaging.html-CVxk445n.js"),[]),meta:{_blog:{title:"GoWind IM 能力：沟通——从两个人到一万人的消息场景",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","IM","消息系统"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>日常沟通里的每一件事——私聊、大群通知、跨部门广播、敏感沟通、离线触达——在风信里分别怎么做？</strong></p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-im/02_messages.png" alt="消息列表"></p>
<hr>
<h2>一、点对点与群组</h2>
<ul>
<li><strong>私聊</strong>：文本、图片、文件、语音（可调速）、位置、名片、代码块，引用回复、逐条/合并转发、收藏后再次发送；撤回有服务端时间窗口，撤了就是撤了；</li>
<li><strong>定时发送</strong>：凌晨要发的审批结果、跨时区要发的晨报，提前写好到点自动投递；</li>
<li><strong>群管理</strong>：全员禁言、成员禁言与平级保护、群欢迎语、群黑名单、临时群人走自动回收、成员一键导出；</li>
<li><strong>话题回复</strong>：长按「回复到话题」，讨论归进话题不刷屏主会话——旧版本客户端看到的是普通引用气泡，不升级也能用。</li>
</ul>`},title:"GoWind IM 能力：沟通——从两个人到一万人的消息场景"}}],["/posts/go-wind-im-capability-office.html",{loader:()=>r(()=>import("./go-wind-im-capability-office.html-DPfdXkIq.js"),[]),meta:{_blog:{title:"GoWind IM 能力：办公协同——审批、考勤、公告、日历、看板与知识库",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","IM","OA","协作文档","知识库"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>办公室里的日常——请假报销、打卡、发公告、订会议室、管项目、沉淀知识——在风信里怎么做？</strong></p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-im/08_oa.png" alt="OA 审批"></p>
<hr>
<h2>一、审批：六类开箱即用，流程自己画</h2>
<p>请假、报销、出差、加班、转正、离职六类申请<strong>装好就能用</strong>；流程不满意？<strong>可视化流程设计器</strong>自己拖——审批人、条件分支、抄送，画完即生效。所有待办汇聚在待办中心，手机上审批和电脑上审批是同一份状态。数据库变更这类技术操作也能走同一条审批轨留痕。</p>`},title:"GoWind IM 能力：办公协同——审批、考勤、公告、日历、看板与知识库"}}],["/posts/go-wind-im-devops-into-im.html",{loader:()=>r(()=>import("./go-wind-im-devops-into-im.html-DFqX9COA.js"),[]),meta:{_blog:{title:"GoWind IM 场景：把代码评审、CI 构建和告警搬进自己的 IM 群",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IM","研发效能","DevOps"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>研发信息散在 GitLab、Jenkins、Alertmanager 各自的界面里，团队聚集的地方却是 IM 群——能不能让评审单、构建结果、线上告警全部以卡片形态流进群聊，且全程不出内网？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM 的作者。这篇写的是研发协同域（Professional 档功能），并如实标注边界：平台是研发工具的<strong>协同与度量层</strong>，不替代 GitLab/Jenkins 本身。</p>
</blockquote>`},title:"GoWind IM 场景：把代码评审、CI 构建和告警搬进自己的 IM 群"}}],["/posts/go-wind-im-embed-into-your-app.html",{loader:()=>r(()=>import("./go-wind-im-embed-into-your-app.html-DR28pT4V.js"),[]),meta:{_blog:{title:"GoWind IM 场景：给自家 App 内嵌 IM 能力——SDK 思路与平台思路的接入面对比",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IM","Flutter","开放平台"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>产品要长出聊天、音视频、AI 客服能力，「接一个消息 SDK」和「部署一个自有 IM 平台」两种思路怎么选？平台思路下有哪些现成的接入路径？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM 的作者。先把丑话说在前面：<strong>如果需求只是「能发消息」，请直接用云服务 SDK，别部署平台。</strong></p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-im/03_chat.png" alt="聊天与富媒体消息"></p>`},title:"GoWind IM 场景：给自家 App 内嵌 IM 能力——SDK 思路与平台思路的接入面对比"}}],["/posts/go-wind-im-for-agency-delivery.html",{loader:()=>r(()=>import("./go-wind-im-for-agency-delivery.html-BQrDY88w.js"),[]),meta:{_blog:{title:"GoWind IM 场景：乙方怎么用一套 IM 平台交付多个客户——档位、租户与离线交付",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IM","私有化部署"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>集成商每个客户项目都要「IM + 审批 + 文件 + 消息通知」，从零开发必亏、用公有云客户不接受。一套可按档裁剪、离线激活、租户隔离的私有化平台，交付模型长什么样？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM 的作者。这篇面向乙方/集成商视角，写的都是交付流水线的真实机制。</p>
</blockquote>
<hr>
<h2>一、乙方的真实账本</h2>
<p>给客户做项目时，IM 相关需求几乎必然出现：站内信、审批通知、文件传输、客户沟通。三条传统路各有死穴：</p>`},title:"GoWind IM 场景：乙方怎么用一套 IM 平台交付多个客户——档位、租户与离线交付"}}],["/posts/go-wind-im-quick-private-deploy.html",{loader:()=>r(()=>import("./go-wind-im-quick-private-deploy.html-CHX57vv6.js"),[]),meta:{_blog:{title:"GoWind IM 私有化快速部署：研发型企业自己的协同底座",author:"",date:"2026-11-23T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","IM","私有化部署","研发协同"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一家研发型企业，想把自用 IM 部署在自己的机房或私有云里，从拿到安装包到全员用起来，路径到底有多短？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM 的作者。文中步骤与口径均来自实际的部署与交付流程，不虚标时间、不夸大容量。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-im/01_login.png" alt="客户端登录"></p>`},title:"GoWind IM 私有化快速部署：研发型企业自己的协同底座"}}],["/posts/go-wind-im-replace-wecom-private.html",{loader:()=>r(()=>import("./go-wind-im-replace-wecom-private.html-CA3VRBzu.js"),[]),meta:{_blog:{title:"GoWind IM 场景：替换钉钉/企业微信做私有化办公——覆盖什么、留什么、怎么迁",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IM","OA","私有化部署"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>想把办公协同从钉钉/企业微信搬到自己的服务器上，哪些能力有对应替代、哪些能力注定要放弃，迁移路径实际怎么走？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM 的作者。这篇如实列出覆盖面与缺口——第三节的「不覆盖清单」和覆盖清单同样重要。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-im/08_oa.png" alt="OA 审批"></p>`},title:"GoWind IM 场景：替换钉钉/企业微信做私有化办公——覆盖什么、留什么、怎么迁"}}],["/posts/go-wind-im-selection-open-source-vs-cloud.html",{loader:()=>r(()=>import("./go-wind-im-selection-open-source-vs-cloud.html-CWhKXrX3.js"),[]),meta:{_blog:{title:"GoWind IM 选型：自建 IM 的三条路——云服务、开源引擎与私有化整体交付",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IM","私有化部署","选型"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>当一家公司决定「IM 要在自己手里」，摆在桌面上的路线其实有三条——接云服务、拿开源引擎自己搭、买一套私有化整体交付的平台。三条路分别适合谁，各自的真实代价是什么？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM（风信）的作者。这篇选型文以「帮你选对」为目标：每条路线我都写清它的最佳适用场景——包括不适合 GoWind IM 的那些。竞品信息只写到商业模式与公开事实层面，具体功能与报价以各家官网为准（成文日期 2026-11-22）。</p>
</blockquote>`},title:"GoWind IM 选型：自建 IM 的三条路——云服务、开源引擎与私有化整体交付"}}],["/posts/go-wind-im-tco-license-vs-cloud.html",{loader:()=>r(()=>import("./go-wind-im-tco-license-vs-cloud.html-WX1bsQ7o.js"),[]),meta:{_blog:{title:"GoWind IM 选型：私有化 IM 的成本账——按量云服务与一次性授权的三年 TCO",author:"",date:"2026-11-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","IM","私有化部署","选型"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>私有化部署 IM 和按量计费的云服务，账到底应该怎么算？什么规模之下云服务必然占优，什么规模之下一次性授权开始划算，隐性成本各藏在哪？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IM 的作者。这篇不报价格——GoWind IM 与各云厂商的具体单价都以商务报价/官网为准，本文给的是<strong>算账框架与决策阈值</strong>。文中所有数字都是结构示例，不是报价。</p>
</blockquote>
<hr>
`},title:"GoWind IM 选型：私有化 IM 的成本账——按量云服务与一次性授权的三年 TCO"}}],["/posts/go-wind-iot-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-iot-overview-and-positioning.html-CJ8LIJxi.js"),[]),meta:{_blog:{title:"GoWind IoT（风行物联网）：从设备接入到告警运维的设备管理平台",author:"",date:"2026-11-23T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","IoT","物联网"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>手上有设备要联网管理——接入、监控、告警、远程升级、视频查看这一整套，一个私有化平台能覆盖到什么程度？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind IoT 的作者。本文只讲平台做了什么、你能用它做什么，文末会如实列出它不覆盖的部分。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-iot/overview.png" alt="总览驾驶舱"></p>`},title:"GoWind IoT（风行物联网）：从设备接入到告警运维的设备管理平台"}}],["/posts/go-wind-kanban-lexorank-realtime.html",{loader:()=>r(()=>import("./go-wind-kanban-lexorank-realtime.html-BHNpwEU4.js"),[]),meta:{_blog:{title:"GoWind Kanban 拆解：看板拖拽背后——LexoRank、乐观锁与尽力而为广播",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","实时协作","算法"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>把一张卡片从"进行中"拖到"已完成"的第三行，要让所有在线用户的屏幕一致地变化——排序、并发、同步这三件事分别怎么解？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-kanban" target="_blank" rel="noopener noreferrer">GoWind Kanban</a>（风行看板）的实时协作没有用 CRDT、没有用协同算法库，是"服务端权威排序 + 乐观锁 + 尽力而为广播 + 差量兜底"的四层务实组合。这篇拆这四层，外加一条 WebSocket 准入的安全演进线。</p>`},title:"GoWind Kanban 拆解：看板拖拽背后——LexoRank、乐观锁与尽力而为广播"}}],["/posts/go-wind-ledger-balance-consistency.html",{loader:()=>r(()=>import("./go-wind-ledger-balance-consistency.html-Cy5wLyG_.js"),[]),meta:{_blog:{title:"GoWind Ledger 拆解：单式记账的余额一致性——confirm、补偿，以及没进事务的那些缝隙",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","记账","数据一致性"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>记账 App 的"账户余额"到底是算出来的还是存出来的？选了"存出来的"，删除、修改、确认这些操作要付出什么代价？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-ledger" target="_blank" rel="noopener noreferrer">GoWind Ledger</a>（风行记账，单式记账：支出/收入/转账/调整四类流水）的核心设计是<strong>冗余余额列</strong>——账户表上存 <code>balance</code>，流水增删改时手工维护它。这篇拆它的余额维护机制（confirm 确认流、RefundBalance 补偿、copy-then-delete 更新），也如实拆它的三条裂缝——<strong>一条没能回滚的调整流水、两段没进事务的余额操作</strong>。设计取舍与已知缺陷放在一起讲，比只讲光鲜面有用得多。</p>`},title:"GoWind Ledger 拆解：单式记账的余额一致性——confirm、补偿，以及没进事务的那些缝隙"}}],["/posts/go-wind-mes-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-mes-overview-and-positioning.html-BQ76406F.js"),[]),meta:{_blog:{title:"GoWind MES：中小工厂开箱即用的轻量 MES——排产、报工、批次追溯、质量、设备五域闭环",author:"",date:"2026-12-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","MES","制造执行"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>中小制造工厂想上 MES，又怕「重实施、用不起、跑不起来」——一套开箱即用的轻量 MES，能把计划、执行、质量、设备四条线做实到什么程度？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind MES 的作者。本文按生产管理的动线介绍能力，全部配图来自实际运行界面。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-mes/dashboard.png" alt="车间看板：工单状态、设备状态与质量告警一屏总览"></p>`},title:"GoWind MES：中小工厂开箱即用的轻量 MES——排产、报工、批次追溯、质量、设备五域闭环"}}],["/posts/go-wind-oa-workflow-engine.html",{loader:()=>r(()=>import("./go-wind-oa-workflow-engine.html-niOsHsc7.js"),[]),meta:{_blog:{title:"GoWind OA 拆解：用 3000 行 Go 写一个够用的审批工作流引擎",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","工作流","审批流"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>不引入 Camunda/Flowable，自己写一个支持条件分支、并行会签、子流程、回退环的审批引擎，核心复杂度到底在哪几处？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-oa" target="_blank" rel="noopener noreferrer">GoWind OA</a>（协同办公：审批流转、请假报销、考勤）内置了一个自研的轻量级工作流引擎——约 3000 行核心 Go 代码（不含生成物），7 张表，28 个图模型单测 + service 层集成测试，配一篇 358 行的设计文档。它不追求 BPMN 兼容，只追求"把审批这件事的边界情况全部想清楚"。这篇按引擎的六个机制拆：图契约、编译期校验、运行期推进、会签或签、寻人与委托、业务挂钩——每一段都有真实的取舍可讲。</p>`},title:"GoWind OA 拆解：用 3000 行 Go 写一个够用的审批工作流引擎"}}],["/posts/go-wind-ops-architecture-deep-dive.html",{loader:()=>r(()=>import("./go-wind-ops-architecture-deep-dive.html-DRBux2Gw.js"),[]),meta:{_blog:{title:"GoWind Ops 深度拆解：纯出站 Agent + MQTT 信令，把「管机器、跑项目、发脚本、构建分发」做扎实",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","MQTT","运维平台"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>当你点下「分发到 20 台机器」，从浏览器到目标机磁盘落定，中间经过了哪些服务、哪些协议、哪些状态机与哪些防呆设计？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-ops" target="_blank" rel="noopener noreferrer">GoWind Ops</a> 是一个多节点运维平台，Go 后端（Kratos 微服务 + Ent + PostgreSQL/Redis/MinIO）+ React 19 管理台。它不做大而全的 K8s 替代品，聚焦四件事：<strong>管机器、跑项目、发脚本、构建分发</strong>，组织权限、审计日志、数据字典作为系统底座内置。</p>`},title:"GoWind Ops 深度拆解：纯出站 Agent + MQTT 信令，把「管机器、跑项目、发脚本、构建分发」做扎实"}}],["/posts/go-wind-ops-multi-replica-coordination.html",{loader:()=>r(()=>import("./go-wind-ops-multi-replica-coordination.html-BoWH9p-D.js"),[]),meta:{_blog:{title:"GoWind Ops 拆解：不引入分布式锁的多副本协调",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","分布式","运维平台"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>core 服务水平扩到多副本之后，定时任务、指令回执、构建触发、告警外呼，靠什么保证不重复执行——而又不引入 Redlock、etcd concurrency、ZooKeeper 分布式锁里的任何一种？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-ops" target="_blank" rel="noopener noreferrer">GoWind Ops</a> 的 core 是唯一连库的领域服务，天然想水平扩：多副本分摊 MQTT 信令、多副本跑定时调度。但多副本立刻带来一组经典问题——同一分钟的双 cron 触发、同一指令的重复回执、同一配置的并发构建。常见的答案是上一把分布式锁，GoWind Ops 的选择是把协调拆散进它已经在用的三个层：<strong>MQTT broker 的投递语义、数据库条件更新、Redis 原子操作</strong>。全仓找不到 redsync / etcd concurrency / 抢占式锁服务里的任何一种"锁服务"。</p>`},title:"GoWind Ops 拆解：不引入分布式锁的多副本协调"}}],["/posts/go-wind-ops-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-ops-overview-and-positioning.html-Bfs6YBLK.js"),[]),meta:{_blog:{title:"GoWind Ops：开箱即用的多节点运维平台——管机器、跑项目、发脚本、构建分发",author:"",date:"2026-11-23T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","Ops","运维"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>中小团队管着一堆服务器和自部署项目，不想攒一堆零散脚本，一套自建运维平台能把哪些事做扎实？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind Ops 的作者。本文按日常运维动线介绍能力，全部配图来自实际运行界面。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-ops/dashboard.png" alt="运维大盘"></p>`},title:"GoWind Ops：开箱即用的多节点运维平台——管机器、跑项目、发脚本、构建分发"}}],["/posts/go-wind-sdp-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-sdp-overview-and-positioning.html-D_fZKxhV.js"),[]),meta:{_blog:{title:"GoWind SDP：私有化部署的零信任安全网关——异地组网、服务隐身、动态准入、微隔离",author:"",date:"2026-12-22T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","SDP","零信任"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>员工在外要访问内网系统、IoT 设备在远端要回传数据，又不想把内网服务暴露到公网——一套私有化部署的零信任组网产品，能把「连得上」和「进不来」同时做到什么程度？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind SDP 的作者。本文按安全接入的动线介绍能力，全部配图来自实际运行界面。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-sdp/dashboard.png" alt="SDP 安全大盘：网络、成员、链路与安全事件一屏总览"></p>`},title:"GoWind SDP：私有化部署的零信任安全网关——异地组网、服务隐身、动态准入、微隔离"}}],["/posts/go-wind-shop-architecture-deep-dive.html",{loader:()=>r(()=>import("./go-wind-shop-architecture-deep-dive.html-BF-hoqg5.js"),[]),meta:{_blog:{title:"GoWind Shop 架构剖析:一个 REST 请求穿越三服务 BFF 的七环链路",author:"",date:"2026-08-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","Vue","Shop"],excerpt:`
<h2>这篇在讲什么</h2>
<p>大多数微服务架构的文章停在"我们用了 BFF 模式"这种结论性描述,不讲 BFF 具体怎么装配、一个请求实际穿过了哪些代码、依赖图是怎么织起来的。这篇文章反过来:用一条真实的 <code>POST /admin/v1/mall/brands</code> 请求,把它从 HTTP 入站到 Ent 落库的每一个环节用代码钉死,再把支撑这条链路的 Wire 依赖注入和运行时配置逐行拆解。</p>
<p>文中所有代码和配置都来自一个真实仓库 go-wind-shop(GitHub: <a href="https://github.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">https://github.com/tx7do/go-wind-shop</a>, Gitee: <a href="https://gitee.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">https://gitee.com/tx7do/go-wind-shop</a>),标注了文件路径可核对。读完你会清楚三件事:这条链路怎么走、它由哪些配置决定、依赖图怎么从代码生成。</p>`},title:"GoWind Shop 架构剖析:一个 REST 请求穿越三服务 BFF 的七环链路"}}],["/posts/go-wind-shop-internationalization-and-going-global.html",{loader:()=>r(()=>import("./go-wind-shop-internationalization-and-going-global.html-BiKwzeCH.js"),[]),meta:{_blog:{title:"GoWind Shop 出海实战:多语言商品内容怎么存、怎么录、怎么按 locale 取",author:"",date:"2026-08-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","Vue","Shop"],excerpt:`
<h2>一个常见误解</h2>
<p>很多团队对"国际化"的理解停留在前端字符串翻译——<code>zh.json</code>/<code>en.json</code> 切换一下 <code>t('hello')</code> 就完事。但对电商而言,真正的难点不在 UI 文案,而在<strong>商品内容的多语言化</strong>。</p>
<p>一件商品的中文名、英文名、商品描述、类目路径——这些是入库的业务数据,不是 UI 文案。你不能把它们塞进 <code>zh.json</code>,因为:</p>
<ul>
<li>不同语言的商品描述要分别审核、分别上下架。</li>
<li>同一件商品的"主数据"(SKU、价格、库存、类目归属)是语言无关的,只有"展示文案"按语言分叉。</li>
<li>后台编辑时,运营要在同一界面同时维护所有语言版本,而不是切来切去。</li>
<li>店铺前台要能按 URL 里的 locale 一次性取到对应语言版本,而不是取全量再前端过滤。</li>
</ul>`},title:"GoWind Shop 出海实战:多语言商品内容怎么存、怎么录、怎么按 locale 取"}}],["/posts/go-wind-shop-order-timeout.html",{loader:()=>r(()=>import("./go-wind-shop-order-timeout.html-Cxs8FG8R.js"),[]),meta:{_blog:{title:"GoWind Shop 拆解：订单超时关单——一个事务里的四联动",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","电商","订单系统"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>用户下单后 30 分钟没付款，系统要收回什么、按什么顺序收、怎么防重防并发？"超时关单"这个电商标配功能，值得写 450 行吗？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">GoWind Shop</a> 的未支付订单 30 分钟自动过期（<code>ExpireOrderByTimeout</code>，约 150 行核心逻辑），是全仓库把"事务边界设计"体现得最完整的一条链路：<strong>释放库存、状态推进、孤儿支付清理、优惠券返还四件事在一个数据库事务里完成</strong>，外层有延迟任务的投递去重与幂等闸门。拆它之前先看它的对照面——下单事务，因为超时收回的每一样东西，都是下单时锁定的。</p>`},title:"GoWind Shop 拆解：订单超时关单——一个事务里的四联动"}}],["/posts/go-wind-shop-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-shop-overview-and-positioning.html-m3pwUjD-.js"),[]),meta:{_blog:{title:"GoWind Shop:一个 proto 文件如何生成后端、前端、文档、校验六路代码",author:"",date:"2026-08-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","Vue","Shop"],excerpt:`
<h2>为什么再聊"契约驱动"</h2>
<p>"契约驱动(contract-driven)"这个词被用滥了。大多数项目里它的实际含义是:后端写完接口,用 Swagger 注解生成一份文档,前端照着文档手写 fetch。文档和实现谁是事实源?没人说得清。接口改了文档没改,文档改了实现没改,前后端各自演进直到某天线上 404。</p>
<p>这篇文章不讲概念,讲一个<strong>可运行的工程闭环</strong>:以 <code>.proto</code> 为唯一事实源,一次 <code>buf generate</code> 同时产出六路产物——后端 gRPC 桩、后端 HTTP 桩、错误码 helper、请求校验器、PII 脱敏器、OpenAPI 文档,以及给前端的 TypeScript 客户端。文中所有配置和代码都来自一个真实仓库 go-wind-shop(GitHub: <a href="https://github.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">https://github.com/tx7do/go-wind-shop</a>, Gitee: <a href="https://gitee.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">https://gitee.com/tx7do/go-wind-shop</a>),你可以逐行核对。</p>`},title:"GoWind Shop:一个 proto 文件如何生成后端、前端、文档、校验六路代码"}}],["/posts/go-wind-shop-security-and-production-readiness.html",{loader:()=>r(()=>import("./go-wind-shop-security-and-production-readiness.html-r1yVEMRR.js"),[]),meta:{_blog:{title:"GoWind Shop 安全设计:JWT 鉴权、Ent 行级隔离、防篡改审计与四个真实漏洞修复",author:"",date:"2026-08-11T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","Vue","Shop"],excerpt:`
<h2>为什么写这篇</h2>
<p>安全这件事,讲概念的多(纵深防御、最小权限、fail-closed),讲工程落地的少。一篇好的安全文章应该能回答:<strong>这些概念具体落在哪几行代码里、它们怎么串成一条链、出过什么洞、怎么修的。</strong></p>
<p>这篇文章拆解一个真实仓库 go-wind-shop(GitHub: <a href="https://github.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">https://github.com/tx7do/go-wind-shop</a>, Gitee: <a href="https://gitee.com/tx7do/go-wind-shop" target="_blank" rel="noopener noreferrer">https://gitee.com/tx7do/go-wind-shop</a>)的安全实现。它不讲"应该做什么",讲"实际做了什么、实际踩过什么坑、实际怎么修的"。文中会引用四个真实的 git commit,每个都是一个被修的安全洞——从漏洞存在、到发现、到修复代码,完整还原。</p>`},title:"GoWind Shop 安全设计:JWT 鉴权、Ent 行级隔离、防篡改审计与四个真实漏洞修复"}}],["/posts/go-wind-shortplay-architecture-deep-dive.html",{loader:()=>r(()=>import("./go-wind-shortplay-architecture-deep-dive.html-Bqlk_tvs.js"),[]),meta:{_blog:{title:"GoWind ShortPlay 深度拆解：三服务 BFF + Core，一条请求的完整工程链路",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Flutter","短视频"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一次上下滑、一次发布、一次审核驳回，在 GoWind ShortPlay 里分别走过了哪些代码、哪些状态与哪些取舍？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-shortplay" target="_blank" rel="noopener noreferrer">GoWind ShortPlay</a> 是一个短视频社区的完整实现：上下滑沉浸式 Feed、拍摄发布、互动社区、后台审核闭环。后端 Go 1.26 + Kratos v2.9 + Ent v0.14 + PostgreSQL/Redis/MinIO，前端 React 19 管理台 + Flutter 跨平台 App，与 <a href="https://github.com/tx7do/go-wind-cms" target="_blank" rel="noopener noreferrer">go-wind-cms</a> 同构——同一套基座，换一个业务域长出一个新产品。</p>`},title:"GoWind ShortPlay 深度拆解：三服务 BFF + Core，一条请求的完整工程链路"}}],["/posts/go-wind-shortplay-ent-multi-tenant-isolation.html",{loader:()=>r(()=>import("./go-wind-shortplay-ent-multi-tenant-isolation.html-BTrfUoMh.js"),[]),meta:{_blog:{title:"GoWind ShortPlay 拆解：Ent privacy/viewer 多租户隔离——从中间件到 SQL 的零信任链",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Ent","多租户"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一条 SQL 都没手写的情况下，租户 A 的用户为什么绝不可能查到租户 B 的视频——连"漏一次"的机会都没有？</strong></p>
</blockquote>
<p>多租户隔离最常见的死法是<strong>应用层 WHERE</strong>：每个仓储方法都记得写 <code>tenant_id = ?</code>，直到某天一个新同事写的接口忘了——于是租户 B 拉到了租户 A 的数据，没有任何报错。<a href="https://github.com/tx7do/go-wind-shortplay" target="_blank" rel="noopener noreferrer">GoWind ShortPlay</a> 不信任任何人的记性：它把隔离下沉到 ORM 层（Ent 的 privacy 机制），<strong>查询根本到不了 SQL 就被拦下补条件或直接拒绝</strong>。全仓 51 张业务表的 schema 里没有一行手写的租户过滤代码，隔离却无处不在。</p>`},title:"GoWind ShortPlay 拆解：Ent privacy/viewer 多租户隔离——从中间件到 SQL 的零信任链"}}],["/posts/go-wind-shortplay-flutter-immersive-feed.html",{loader:()=>r(()=>import("./go-wind-shortplay-flutter-immersive-feed.html-Dluva8ZF.js"),[]),meta:{_blog:{title:"GoWind ShortPlay 拆解：Flutter 沉浸式 Feed 的播放器工程——生命周期、手势状态机与游客降级",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Flutter","GoWind","短视频","移动端"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个"上下滑短视频"App，把抖音的手感做对，Flutter 端到底要处理哪些细节？</strong></p>
</blockquote>
<p>上下滑短视频 App 的代码量错觉很强：看起来就是"一个 PageView + 一个播放器"，但 <a href="https://github.com/tx7do/go-wind-shortplay" target="_blank" rel="noopener noreferrer">GoWind ShortPlay</a> 的 Flutter 端（BLoC + media_kit，一套代码 iOS/Android/Windows 同源）真正下功夫的全是看不见的地方——<strong>页面切换时播放器状态的精确交接、单击秒响应与双击点赞并存的判定、游客刷得动但互动要登录的静默降级</strong>。这篇拆 Flutter 端三个最值得学的板块：播放器生命周期、手势状态机、401 游客降级。</p>`},title:"GoWind ShortPlay 拆解：Flutter 沉浸式 Feed 的播放器工程——生命周期、手势状态机与游客降级"}}],["/posts/go-wind-shortplay-rule-based-recommendation-loop.html",{loader:()=>r(()=>import("./go-wind-shortplay-rule-based-recommendation-loop.html-Cimwthlb.js"),[]),meta:{_blog:{title:"GoWind ShortPlay 拆解：不用模型的推荐闭环——埋点回流、三路召回与已看去重",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind","Flutter","推荐系统"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>没有算法团队、没有特征平台、没有模型服务，一个短视频 Feed 的"推荐"要怎么做才不是自欺欺人？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-shortplay" target="_blank" rel="noopener noreferrer">GoWind ShortPlay</a> 的 Feed 有一套完整的推荐链路：Flutter 播放器实时上报观看行为 → core 防刷入库 → 三路召回 + 热度加权排序 → 已看去重 → 召回理由随内容回传。全程一个模型都没有，但<strong>闭环的每一环都是真的</strong>——埋的是真数据、算的是真信号、去重是真去重。</p>`},title:"GoWind ShortPlay 拆解：不用模型的推荐闭环——埋点回流、三路召回与已看去重"}}],["/posts/go-wind-toolkit-backend-full-code-generation.html",{loader:()=>r(()=>import("./go-wind-toolkit-backend-full-code-generation.html--hRfioxw.js"),[]),meta:{_blog:{title:"GoWind Toolkit Go后端代码生成 完整全流程实战",author:"",date:"2026-06-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","GoWind Toolkit","代码生成","GoWind"],excerpt:`
<h2>前言</h2>
<p>做Go微服务开发，大部分开发者每天都在做无用功：新建项目、搭建目录、手写实体类、反复写DAO、Service、Proto文件，还有枯燥的CRUD基础代码。不仅浪费时间，团队每个人编码风格不一样，还会导致项目结构混乱、维护成本飙升。</p>
<p><strong>go-wind-toolkit</strong> 完美解决CRUD重复开发的痛点！一站式搞定项目创建、数据库导入、业务分包、全自动代码生成，直接产出可直接运行的 gRPC + BFF 完整后端项目。这篇图文手把手带你从零上手，一篇吃透后端全部生成功能。</p>
<h2>一、整体流程速览</h2>
<p>后端代码生成全程只需要4步，单体、微服务项目全部通用，新手也能轻松上手：</p>`},title:"GoWind Toolkit Go后端代码生成 完整全流程实战"}}],["/posts/go-wind-toolkit-frontend-full-code-generation.html",{loader:()=>r(()=>import("./go-wind-toolkit-frontend-full-code-generation.html-B14tr9Lp.js"),[]),meta:{_blog:{title:"GoWind Toolkit 前端代码生成｜Vue3(ElementPlus/Vben)、React(AntDesign)全自动一键生成教程",author:"",date:"2026-06-01T00:00:00.000Z",category:["GoWind风行"],tag:["Vue3","React","Element Plus","Ant Design","GoWind Toolkit","代码生成","GoWind"],excerpt:`
<h2>前言</h2>
<p>开发中后台管理系统，最耗费精力的不是业务开发，而是重复机械的CRUD工作：编写数据列表、封装接口、写搜索条件、制作新增编辑弹窗、配置路由菜单。</p>
<p>很多代码生成工具需要人工反复微调字段、配置页面功能，依然繁琐。而 <strong>go-wind-toolkit</strong> 前端生成器主打全自动模式，依托 OpenAPI 元数据自动解析生成页面，几乎零人工介入。</p>
<p>工具内置三套主流开发模板：<strong>Vue3 ElementPlus、Vue3 Vben Admin、React AntDesign</strong>。全程无需精细化手动配置，导入文件即可一键产出完整可用的后台CRUD项目。</p>`},title:"GoWind Toolkit 前端代码生成｜Vue3(ElementPlus/Vben)、React(AntDesign)全自动一键生成教程"}}],["/posts/go-wind-trade-overview-and-positioning.html",{loader:()=>r(()=>import("./go-wind-trade-overview-and-positioning.html-CNE0C66F.js"),[]),meta:{_blog:{title:"GoWind Trade（风帆）：从询盘到收款的外贸全流程一体化平台",author:"",date:"2026-11-23T00:00:00.000Z",category:["GoWind风行"],tag:["GoWind","Trade","外贸"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>外贸公司的业务链路——询盘、客户、报价、订单、出运、单证、收款、退佣——一套私有化系统里能不能完整跑通？</strong></p>
</blockquote>
<blockquote>
<p><strong>利益相关声明</strong>：我是 GoWind Trade 的作者。本文按业务流程逐一介绍平台能力，配图为实际运行界面。</p>
</blockquote>
<p><img src="https://tx7do.github.io/assets/images/go-wind-trade/workspace.png" alt="工作台"></p>`},title:"GoWind Trade（风帆）：从询盘到收款的外贸全流程一体化平台"}}],["/posts/go-wind-uba-architecture-overview.html",{loader:()=>r(()=>import("./go-wind-uba-architecture-overview.html-BpUQb2zx.js"),[]),meta:{_blog:{title:"Go Wind UBA 拆解系列 - 架构总览：三服务、数据流与契约优先",author:"",date:"2026-07-02T00:00:00.000Z",category:["GoWind风行"],tag:["UBA","大数据分析","Golang","GoWind"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>当一个用户行为从浏览器发出，到最终在 Vue 看板上变成一条留存曲线，中间经过了哪些服务、哪些代码、哪些取舍？</strong></p>
</blockquote>
<h2>一、先看全貌：四个角色的接力</h2>
<p>GoWind UBA 不是单体，也不是"微服务为了微服务"。它把用户行为分析的链路切成职责清晰的三段服务，外加一个采集 SDK：</p>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line">SDK 上报 ──HTTP──▶ Collector ──Publish──▶ Kafka ──▶ Core ──▶ OLAP</span>
<span class="line">                                                       │</span>
<span class="line">                  Vue 看板 ◀──HTTP/SSE── Admin ◀──gRPC──┘</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Go Wind UBA 拆解系列 - 架构总览：三服务、数据流与契约优先"}}],["/posts/go-wind-uba-clickhouse-doris-parity.html",{loader:()=>r(()=>import("./go-wind-uba-clickhouse-doris-parity.html-D3FUYcrP.js"),[]),meta:{_blog:{title:"GoWind UBA 拆解：把 Doris UNIQUE KEY 翻译成 ClickHouse——读数正确性对齐实录",author:"",date:"2026-10-22T00:00:00.000Z",category:["GoWind风行"],tag:["ClickHouse","Doris","GoWind","OLAP","数据架构"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一套围绕 Doris <code>UNIQUE KEY</code> 模型建起来的行为分析系统（upsert 去重、随时可查的聚合结果），要支持 ClickHouse 二选一部署，需要翻译的到底是什么——建几张表就够了吗？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/go-wind-uba" target="_blank" rel="noopener noreferrer">GoWind UBA</a> 的 OLAP 层原本只跑 Doris。为了适配"已有 ClickHouse 集群、不想再养一套 Doris"的部署环境，项目做了第二个引擎实现：<code>backend/sql/clickhouse/</code> 的全套 DDL、<code>internal/data/clickhouse/</code> 的 13 个同名仓储文件、<code>uba-ingest ch-etl</code> 回算工具。CHANGELOG 里那句"ClickHouse 引擎的读数正确性（事件去重 / FINAL 读 / 派生表按天回算）已与 Doris 对齐"，背后是四幕真实的语义翻译——<strong>每一段 DDL 注释都是一次数据丢失模式的防御记录</strong>。</p>`},title:"GoWind UBA 拆解：把 Doris UNIQUE KEY 翻译成 ClickHouse——读数正确性对齐实录"}}],["/posts/go-wind-uba-multi-tenant-security.html",{loader:()=>r(()=>import("./go-wind-uba-multi-tenant-security.html-DSXMd0f3.js"),[]),meta:{_blog:{title:"Go Wind UBA 拆解系列 - 多租户与安全：两套隔离机制的边界",author:"",date:"2026-07-02T00:00:00.000Z",category:["GoWind风行"],tag:["UBA","大数据分析","Golang","GoWind"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个 SaaS 级 UBA 平台，怎么保证租户 A 绝对看不到租户 B 的数据？</strong> 答案藏在两层完全不同的机制里——而它们的边界差异，恰恰是最值得讲的部分。</p>
</blockquote>
<h2>一、两套机制，一个真相</h2>
<p>先说结论：GoWind UBA 的多租户隔离<strong>不是一套统一机制，而是两套独立的、设计哲学迥异的机制</strong>：</p>
<table>
<thead>
<tr>
<th>数据层</th>
<th>隔离机制</th>
<th>哲学</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>关系层（PostgreSQL + ent）</strong></td>
<td><code>TenantPrivacy</code> 行级隐私策略</td>
<td><strong>fail-closed</strong>（缺上下文直接拒绝）</td>
</tr>
<tr>
<td><strong>OLAP 层（ClickHouse/Doris）</strong></td>
<td>手工拼 <code>tenant_id = ?</code> 条件</td>
<td><strong>opt-in</strong>（请求带 appId 才裁剪）</td>
</tr>
</tbody>
</table>`},title:"Go Wind UBA 拆解系列 - 多租户与安全：两套隔离机制的边界"}}],["/posts/go-wind-uba-olap-sql-deep-dive.html",{loader:()=>r(()=>import("./go-wind-uba-olap-sql-deep-dive.html-BQmt_2ph.js"),[]),meta:{_blog:{title:"Go Wind UBA 拆解系列 - OLAP 与 SQL 硬核：25 个分析模型怎么落地",author:"",date:"2026-07-02T00:00:00.000Z",category:["GoWind风行"],tag:["UBA","大数据分析","Golang","GoWind"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>25 个分析模型（漏斗 / 留存 / LTV / 归因 / 路径……）在 ClickHouse 和 Doris 上，到底是用什么 SQL 写出来的？双引擎又是怎么做到"一份业务模型，两份实现"的？</strong></p>
</blockquote>
<h2>一、为什么是双引擎？</h2>
<p>先说结论：GoWind UBA 支持 <strong>ClickHouse 和 Apache Doris 二选一</strong>，部署时按需选其一，运行时通过一个开关切换。这是一个很有意思的工程选择——为什么不让用户自己写 SQL，而要维护两份？</p>`},title:"Go Wind UBA 拆解系列 - OLAP 与 SQL 硬核：25 个分析模型怎么落地"}}],["/posts/go-wind-uba-sdk-and-collector.html",{loader:()=>r(()=>import("./go-wind-uba-sdk-and-collector.html-JD4wxmMm.js"),[]),meta:{_blog:{title:"Go Wind UBA 拆解系列 - SDK 与采集层：从浏览器到 Kafka",author:"",date:"2026-07-02T00:00:00.000Z",category:["GoWind风行"],tag:["UBA","大数据分析","Golang","GoWind"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个埋点事件，从用户在浏览器里点了一下，到最终被 Kafka 接住，中间的 SDK 和 Collector 做了多少你看不见的工程？</strong> 答案是：比你想象的多得多。</p>
</blockquote>
<h2>一、为什么"采集"这件事很难</h2>
<p>很多人以为埋点 SDK 就是 <code>fetch('/report', { body: event })</code>。这在 demo 里成立，在生产里不成立。真实的采集层要回答这些问题：</p>
<ul>
<li><strong>页面随时可能关闭</strong>——用户点完就关 tab，残留事件怎么办？</li>
<li><strong>网络随时可能抖动</strong>——一次失败就丢数据？还是重试？重试几次？退避多久？</li>
<li><strong>服务端可能限流</strong>——429 要重试，但 401（鉴权失败）不该重试，怎么区分？</li>
<li><strong>批量还是单条</strong>——单条上报开销大，批量要攒多久、攒多少？</li>
<li><strong>客户端环境千差万别</strong>——浏览器的 sendBeacon、Unity WebGL 不能用 HttpClient、小程序没有 localStorage……</li>
<li><strong>凭证放哪</strong>——放 Header 还是 body？前者标准但不支持 sendBeacon。</li>
</ul>`},title:"Go Wind UBA 拆解系列 - SDK 与采集层：从浏览器到 Kafka"}}],["/posts/go-wind-uba-user-behavior-full-link-analysis.html",{loader:()=>r(()=>import("./go-wind-uba-user-behavior-full-link-analysis.html-DtPocXNV.js"),[]),meta:{_blog:{title:"从埋点到决策：Go Wind UBA 帮你一站式搞定用户行为全链路分析",author:"",date:"2026-04-09T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","UBA"],excerpt:`
<p>在数字化时代，用户行为数据早已成为企业突破增长瓶颈、优化产品体验、防范业务风险的核心资产。无论是互联网产品的迭代优化、营销活动的精准落地，还是企业内部的安全管控，都离不开对用户行为的深度洞察。然而，传统用户行为分析流程中，埋点繁琐、数据割裂、分析滞后、决策脱节等痛点，往往让企业陷入“数据多而无用”的困境——花费大量精力采集数据，最终却无法将数据转化为可落地的业务决策。</p>
<p>Go Wind UBA（User Behavior Analytics，用户行为分析）的出现，正是为了破解这一行业痛点。作为基于Go语言研发的一站式用户行为全链路分析工具，它以“埋点轻量化、数据一体化、分析智能化、决策场景化”为核心，打通从数据采集（埋点）、数据处理、智能分析到决策落地的全流程，让企业无需搭建复杂的技术架构，就能快速挖掘用户行为背后的价值，实现“数据驱动业务”的核心目标。</p>`},title:"从埋点到决策：Go Wind UBA 帮你一站式搞定用户行为全链路分析"}}],["/posts/go_algorithm_search.html",{loader:()=>r(()=>import("./go_algorithm_search.html-BCymQpHz.js"),[]),meta:{_blog:{title:"搜索算法实现 - Golang版",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","算法"],excerpt:`
<hr>
<h2>算法列表</h2>
<ul>
<li>[X] <a href="#SequentialSearch">顺序查找（Sequential Search）</a></li>
<li>[X] <a href="#BinarySearch">二叉树查找（Binary Search）</a></li>
<li>[X] <a href="#TernarySearch">三叉树查找（Ternary Search）</a></li>
<li>[X] <a href="#InterpolationSearch">插值查找（Interpolation Search）</a></li>
<li>[X] <a href="#FibonacciSearch">斐波那契查找（Fibonacci Search）</a></li>
<li>[X] <a href="#ExponentialSearch">指数查找（Exponential Search）</a></li>
<li>[X] <a href="#TreeTableSearch">树表查找（Tree table lookup）</a></li>
<li>[X] <a href="#BlockingSearch">分块查找（Blocking Search）</a></li>
<li>[ ] <a href="#HashSearch">哈希查找（Hash Search）</a></li>
</ul>`},title:"搜索算法实现 - Golang版"}}],["/posts/go_algorithm_sort.html",{loader:()=>r(()=>import("./go_algorithm_sort.html-SofQd_s-.js"),[]),meta:{_blog:{title:"排序算法实现 - Golang版",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","算法"],excerpt:`
<hr>
<h2>算法列表</h2>
<ul>
<li>[X] <a href="#BubbleSort">冒泡排序（Bubble Sort）</a></li>
<li>[X] <a href="#CocktailSort">鸡尾酒排序（Cocktail Sort）</a></li>
<li>[X] <a href="#SelectionSort">选择排序（Selection Sort）</a></li>
<li>[X] <a href="#InsertionSort">插入排序（Insertion Sort）</a></li>
<li>[X] <a href="#MergeSort">归并排序（Merge Sort）</a></li>
<li>[X] <a href="#InPlaceMergeSort">原地归并排序（In-place Merge Sort）</a></li>
<li>[X] <a href="#HeapSort">堆排序（Heap Sort）</a></li>
<li>[X] <a href="#QuickSort">快速排序（Quick Sort）</a></li>
<li>[X] <a href="#ShellSort">希尔排序（Shell Sort）</a></li>
<li>[X] <a href="#CountingSort">计数排序（Counting Sort）</a></li>
<li>[X] <a href="#RadixSort">基数排序（Radix Sort）</a></li>
<li>[X] <a href="#BucketSort">桶排序（Bucket Sort）</a></li>
<li>[X] <a href="#BinaryTreeSort">二叉排序树排序（Binary Tree Sort）</a></li>
<li>[X] <a href="#PigeonholeSort">鸽巢排序（Pigeonhole Sort）</a></li>
<li>[X] <a href="#GnomeSort">侏儒排序（Gnome Sort）</a></li>
<li>[ ] <a href="#BlockSort">块排序（Block Sort）</a></li>
</ul>`},title:"排序算法实现 - Golang版"}}],["/posts/go_event_loop.html",{loader:()=>r(()=>import("./go_event_loop.html-CRQXWSaj.js"),[]),meta:{_blog:{title:"Go单协程事件调度器：游戏后端的无锁有序与响应时间掌控",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","算法"],excerpt:`
<p>在游戏后端架构设计中，<strong>单协程（单线程）事件调度器（Event Loop）</strong> 是实现 “<strong>绝对消息顺序</strong>” 与 “<strong>无锁状态管理</strong>” 的核心方案。</p>
<p>相较于多线程模型所面临的锁竞争、竞态条件、数据一致性等复杂问题，单协程调度器通过 完全串行化执行 所有核心逻辑，从根本上规避了并发安全风险——这一特性对于对状态准确性要求极高的游戏场景（如玩家血量、金币、技能释放结果、战斗胜负判定）具有决定性意义。</p>
<p>然而，串行执行也带来了严苛的约束：<strong>任何一个事件的处理延迟，都会直接放大为全服玩家的体验损耗</strong>。因此，单协程调度器的核心设计目标，是在保证逻辑有序性的前提下，<strong>极致控制响应时间，守住系统稳定性红线</strong>。</p>`},title:"Go单协程事件调度器：游戏后端的无锁有序与响应时间掌控"}}],["/posts/go_inheritance.html",{loader:()=>r(()=>import("./go_inheritance.html-CNOFlOrV.js"),[]),meta:{_blog:{title:"Go 接口与代码复用：替代继承的设计哲学",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang"],excerpt:`
<h2>一、前言</h2>
<p>Go 是 Google 设计的类 C 静态类型语言，兼顾底层性能与开发效率。它并非传统意义上的面向对象（OOP）语言 —— 没有 class 关键字，也不支持传统的 “继承” 语法，但通过 <strong>接口的隐式实现</strong> 和 <strong>结构体组合（嵌入）</strong>，Go 能灵活实现 OOP 的核心特性（多态、代码复用），且设计更简洁、无继承带来的耦合问题。
与 C++ 相比，Go 的设计哲学是 “<strong>组合优于继承</strong>”：用接口实现多态，用结构体嵌入实现代码复用，既避免了继承的复杂语法，又解决了多重继承的歧义问题。本文将通过类比 C++ 的接口 / 继承逻辑，详解 Go 如何实现类似效果。</p>`},title:"Go 接口与代码复用：替代继承的设计哲学"}}],["/posts/go_kratos_beginners_guide_implementing_ent_crud_operations_in_go_kratos_with_go_crud.html",{loader:()=>r(()=>import("./go_kratos_beginners_guide_implementing_ent_crud_operations_in_go_kratos_with_go_crud.html-BODtUmzI.js"),[]),meta:{_blog:{title:"初学者友好：Go-Kratos 集成 go-crud，Ent ORM CRUD 无需重复编码，轻松上手",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>对于刚接触 Go 微服务开发的初学者来说，直接上手 “框架 + ORM” 的组合常显复杂。而 <code>kratos-ent-example</code> 项目已为我们搭建好了 <code>Go-Kratos</code> 与 <code>Ent</code> 的基础集成框架，本文将基于该项目，聚焦如何快速接入 <code>go-curd</code> 工具简化 CRUD（增删改查）操作，全程以 step-by-step 的方式讲解，新手也能轻松跟随实操。</p>
<p>先明确核心工具关系：<code>kratos-ent-example</code>是 “基础骨架”（已整合 Kratos 与 Ent），<code>go-curd</code>是 “效率工具”（封装重复 CRUD 逻辑），我们的核心目标是 “在现有骨架上装工具，让数据操作更简单”。</p>`},title:"初学者友好：Go-Kratos 集成 go-crud，Ent ORM CRUD 无需重复编码，轻松上手"}}],["/posts/go_kratos_beginners_guide_implementing_gorm_crud_operations_in_go_kratos_with_go_crud.html",{loader:()=>r(()=>import("./go_kratos_beginners_guide_implementing_gorm_crud_operations_in_go_kratos_with_go_crud.html-sSkpWZ8n.js"),[]),meta:{_blog:{title:"初学者友好：Go-Kratos 集成 go-crud，GORM ORM CRUD 无需重复编码，轻松上手",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>对于刚接触Go微服务开发的初学者来说，直接上手“框架+ORM”的组合常显复杂。而kratos-gorm-example项目已为我们搭建好了Go-Kratos与GORM的基础集成框架，本文将基于该项目，聚焦如何快速接入go-curd工具简化CRUD（增删改查）操作，全程以step-by-step的方式讲解，新手也能轻松跟随实操。</p>
<p>先明确核心工具关系：<code>kratos-gorm-example</code>是“基础骨架”（已整合Kratos与GORM），<code>go-curd</code>是“效率工具”（封装重复CRUD逻辑），我们的核心目标是“在现有骨架上装工具，让数据操作更简单”。</p>`},title:"初学者友好：Go-Kratos 集成 go-crud，GORM ORM CRUD 无需重复编码，轻松上手"}}],["/posts/go_proxy.html",{loader:()=>r(()=>import("./go_proxy.html-738tnJ8s.js"),[]),meta:{_blog:{title:"Golang设置网络代理",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang"],excerpt:`
<h2>打开模块支持</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">go <span class="token function">env</span> <span class="token parameter variable">-w</span> <span class="token assign-left variable">GO111MODULE</span><span class="token operator">=</span>on</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Golang设置网络代理"}}],["/posts/go_rust_hybrid_architecture.html",{loader:()=>r(()=>import("./go_rust_hybrid_architecture.html-B_Rlqq42.js"),__vite__mapDeps([0,1])),meta:{_blog:{title:"Go 写业务，Rust 扛底盘：一套可落地的混合架构",author:"",date:"2026-10-01T00:00:00.000Z",category:["架构设计"],tag:["Go","Rust","微服务","架构设计"],excerpt:`
<blockquote>
<p>"Go 还是 Rust"吵了十年，大多停留在语言层面互喷，产不出架构决策。工程上更有价值的问法是三段论：**两者的成本模型差在哪？边界应该画在哪？用什么方式接起来？**本文按这三段展开：先把 Go 的 GC 税与 Rust 的优势边界算成账（含"怎么量自己系统里的这笔税"），再给出"变化频率 × 延迟敏感度"的切分准则，然后把四种集成模式（进程边界 / sidecar / FFI / WASM）按集成成本排序逐一拆解——每种都给到代价清单与适用判据，最后落到一个真实样本：用 Rust 实现的中后台平台（<a href="https://gitee.com/tx7do/rushwind-admin" target="_blank" rel="noopener noreferrer">RushWind Admin</a>）与 Go 业务服务如何共享同一份 proto 契约协同。反例与不适用场景一并摆出来，量化表述尽量给可核对的量级与出处。</p>
</blockquote>`},title:"Go 写业务，Rust 扛底盘：一套可落地的混合架构"}}],["/posts/go_webrtc.html",{loader:()=>r(()=>import("./go_webrtc.html-Dvamm3Wu.js"),[]),meta:{_blog:{title:"Golang WebRTC",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","WebRTC"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://dev.to/piterweb/golang-webrtc-how-to-use-pion-remote-controller-1j00" target="_blank" rel="noopener noreferrer">Golang WebRTC. How to use Pion 🌐Remote Controller</a></li>
<li><a href="https://medium.com/securemeeting/getting-web-development-right-webrtc-tutorial-golang-and-react-2c87a6eaf3ff" target="_blank" rel="noopener noreferrer">Getting Web Development Right: WebRTC Tutorial — Golang and React.</a></li>
<li><a href="https://medium.com/@ramezemadaiesec/from-zero-to-fully-functional-video-conference-app-using-go-and-webrtc-7d073c9287da" target="_blank" rel="noopener noreferrer">From zero to fully functional video conference app using Go and webRTC</a></li>
</ul>`},title:"Golang WebRTC"}}],["/posts/go_wind_admin_access_key.html",{loader:()=>r(()=>import("./go_wind_admin_access_key.html-DfFGwhLI.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：AK/SK 机器凭证",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Security"],excerpt:`
<blockquote>
<p>管理系统的账号是人用的。但当监控平台要拉数据、CI 流水线要触发任务、第三方系统要对接时，团队最常见的做法是把管理员账号密码写进对方的配置文件——这是一次凭据泄漏事故的预约：密码改一轮就得通知所有对接方、那个人还有正常登录和会话、泄漏了都不知道从哪漏的。风行（GoWind Admin）提供 AK/SK 机器凭证体系：给"系统对系统"的调用发独立身份，人机分治、各自设防。</p>
</blockquote>
<h2>一、模型：机器是机器，人是人</h2>
<p>AK/SK（Access Key / Secret Key）与云厂商开放 API 的凭证同构，任何对接过 AWS/阿里云 API 的开发者零学习成本：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：AK/SK 机器凭证"}}],["/posts/go_wind_admin_ai_module.html",{loader:()=>r(()=>import("./go_wind_admin_ai_module.html-Ci-3btSO.js"),__vite__mapDeps([2,3])),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：AI 模块",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","AI"],excerpt:`
<blockquote>
<p>当"接个大模型"成为每个管理系统的标配需求，多数团队的选择是在业务代码里散落一堆 SDK 调用：密钥写死在配置文件、用量没人记账、租户之间无隔离、换一家模型供应商就要发版。风行（GoWind Admin）把 AI 当作<strong>平台的一等公民模块</strong>来做：提供商是数据不是配置、对话走流式推送、用量进配额体系、知识库 RAG 开箱即用，甚至自然语言问数也带四重安全护栏。本文带你完整过一遍这套 AI 能力的设计与实践。</p>
</blockquote>
<h2>一、能力全景：五个子域，一张图看懂</h2>
<table>
<thead>
<tr>
<th>能力</th>
<th>入口</th>
<th>一句话说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>模型提供商</td>
<td>管理页「AI 提供商」</td>
<td>一行 = 一个 OpenAI 兼容端点（云端 API 或本地 Ollama）；api_key 加密落库</td>
</tr>
<tr>
<td>流式对话</td>
<td>分析页 → AI 助手</td>
<td>SSE 实时推送增量 token；同步响应携带完整回复</td>
</tr>
<tr>
<td>知识库 RAG</td>
<td>管理页「知识库」</td>
<td>文档切片 → 向量化（pgvector）→ 检索注入对话上下文</td>
</tr>
<tr>
<td>智能问数</td>
<td>AI 助手 → 智能问数</td>
<td>自然语言 → 只读 SQL → 结果表格 + 自然语言结论</td>
</tr>
<tr>
<td>用量配额</td>
<td>套餐配额 <code>AI_TOKENS</code></td>
<td>每次调用记账，月度配额超限拒绝</td>
</tr>
<tr>
<td>安全与异常洞察</td>
<td>分析页卡片</td>
<td>规则预筛审计明细，LLM 只写总评</td>
</tr>
</tbody>
</table>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：AI 模块"}}],["/posts/go_wind_admin_api_management.html",{loader:()=>r(()=>import("./go_wind_admin_api_management.html-Dm7cuacf.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：API管理",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>开门见山，<a href="https://go-kratos.dev/" target="_blank" rel="noopener noreferrer">Kratos</a>内置的RPC是<a href="https://grpc.io/" target="_blank" rel="noopener noreferrer">gRPC</a>，而gRPC是基于<a href="https://protobuf.dev/" target="_blank" rel="noopener noreferrer">Protobuf</a>作为 <strong>接口规范的描述语言（IDL，Interface Description Language）</strong>。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：API管理"}}],["/posts/go_wind_admin_audit_compliance.html",{loader:()=>r(()=>import("./go_wind_admin_audit_compliance.html-Be8PIGjD.js"),__vite__mapDeps([4,5,3])),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：六类审计日志与等保合规",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Security"],excerpt:`
<blockquote>
<p>接到等保测评或客户安全问卷的那天，很多管理系统的团队才发现：登录有没有记录？操作可不可追溯？数据被谁改过能查到吗？口令策略符合要求吗？——这些能力补起来往往要动中间件、改 ORM、加表，动静不小。风行（GoWind Admin）把六类审计日志、身份鉴别三件套、留存归档做成了平台内置能力，开箱即得。本文盘点这套审计与合规体系。</p>
</blockquote>
<h2>一、六类审计日志：两层采集，各司其职</h2>
<table>
<thead>
<tr>
<th>日志</th>
<th>记什么</th>
<th>采集层</th>
</tr>
</thead>
<tbody>
<tr>
<td>登录审计</td>
<td>登录尝试：成败、IP、归属地、失败原因</td>
<td>transport 中间件</td>
</tr>
<tr>
<td>操作审计</td>
<td>谁对哪个资源做了什么写操作（resource_type / action）</td>
<td>transport 中间件</td>
</tr>
<tr>
<td>API 审计</td>
<td>每次 API 调用的 method/path/耗时/IP</td>
<td>transport 中间件</td>
</tr>
<tr>
<td>数据访问审计</td>
<td>SQL 级：sql_text（<strong>词法脱敏后</strong>）、SHA256 指纹、影响行数、时延</td>
<td>数据库驱动包装器</td>
</tr>
<tr>
<td>权限变更审计</td>
<td>权限对象的 grant/revoke/assign 变更</td>
<td>transport 中间件</td>
</tr>
<tr>
<td>策略评估日志</td>
<td>每次 authz 判定的策略匹配过程与请求号</td>
<td>authz 引擎包装器</td>
</tr>
</tbody>
</table>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：六类审计日志与等保合规"}}],["/posts/go_wind_admin_authentication.html",{loader:()=>r(()=>import("./go_wind_admin_authentication.html-BcCpb9hU.js"),__vite__mapDeps([6,5])),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：认证与会话管理实战",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","Security"],excerpt:`
<blockquote>
<p>登录是管理系统被攻击最多的面：撞库、爆破、凭证枚举、会话劫持。很多项目的登录只有"验密码、发 token"两步，其余全靠运气。风行（GoWind Admin）把认证做成了<strong>纵深防御的完整链路</strong>：限流、验证码、登录策略、防枚举、MFA、令牌轮换、会话吊销层层设卡。本文拆解这条链路的设计与取舍。</p>
</blockquote>
<h2>一、登录链路：十一道闸门按序把关</h2>
<p>一次 <code>POST /admin/v1/login</code> 背后的完整链路（按执行顺序）：</p>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line"> 1 限流预检      IP + 用户名双维度 Redis 计数，锁定中直接 400（被封锁 IP 连用户表都不查）</span>
<span class="line"> 2 图形验证码    Header 携带，Redis verify-and-delete（单次有效）</span>
<span class="line"> 3 租户解析      tenant_code 空=平台登录；非 ON 租户统一文案拒绝</span>
<span class="line"> 4 登录策略·全局段  IP / 时间窗 / 设备黑名单（白名单反向约束）</span>
<span class="line"> 5 标识符反查    输入含 @ 走邮箱、纯数字走手机号，反查真实用户名</span>
<span class="line"> 6 凭证校验      AES 解密入参 → bcrypt 比对；用户不存在也跑一次假 bcrypt（恒定时间防枚举）</span>
<span class="line"> 7 纵深校验      凭证行租户必须等于用户行租户</span>
<span class="line"> 8 登录策略·用户段  定向到具体用户的策略条目</span>
<span class="line"> 9 授权丰富      角色链 → 权限码 → 管理员旗标 → 数据范围/字段黑名单进令牌</span>
<span class="line">10 MFA 闸门      绑有 TOTP 则不发令牌，签发一次性挑战走二次验证</span>
<span class="line">11 签发          access + refresh 双令牌（jti 关联，Redis 令牌对缓存）</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：认证与会话管理实战"}}],["/posts/go_wind_admin_backend_access_control.html",{loader:()=>r(()=>import("./go_wind_admin_backend_access_control.html-DW20mxZY.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：后端权限控制",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>后端的权限控制主要分为两种：</p>
<ul>
<li>API权限控制；</li>
<li>数据权限控制。</li>
</ul>
<p>在本文，我们不讨论数据权限的控制，主要讲API的权限控制。</p>
<p>在GO的世界里面，我们能够使用到的解决方案有：</p>
<ul>
<li><a href="https://casbin.org/" target="_blank" rel="noopener noreferrer">Casbin</a></li>
<li><a href="https://www.openpolicyagent.org/" target="_blank" rel="noopener noreferrer">Open Policy Agent(OPA)</a></li>
<li><a href="https://research.google/pubs/zanzibar-googles-consistent-global-authorization-system/" target="_blank" rel="noopener noreferrer">Zanzibar</a></li>
</ul>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：后端权限控制"}}],["/posts/go_wind_admin_backend_project_struct.html",{loader:()=>r(()=>import("./go_wind_admin_backend_project_struct.html-B5kNUhBM.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：后端项目结构说明",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line">├─.docker</span>
<span class="line">│  └─compose</span>
<span class="line">├─api</span>
<span class="line">│  ├─gen</span>
<span class="line">│  │  └─go</span>
<span class="line">│  │      ├─admin</span>
<span class="line">│  │      │  └─service</span>
<span class="line">│  │      │      └─v1</span>
<span class="line">│  │      ├─file</span>
<span class="line">│  │      │  └─service</span>
<span class="line">│  │      │      └─v1</span>
<span class="line">│  │      ├─system</span>
<span class="line">│  │      │  └─service</span>
<span class="line">│  │      │      └─v1</span>
<span class="line">│  │      └─user</span>
<span class="line">│  │          └─service</span>
<span class="line">│  │              └─v1</span>
<span class="line">│  └─protos</span>
<span class="line">│      ├─admin</span>
<span class="line">│      │  └─service</span>
<span class="line">│      │      └─v1</span>
<span class="line">│      ├─file</span>
<span class="line">│      │  └─service</span>
<span class="line">│      │      └─v1</span>
<span class="line">│      ├─system</span>
<span class="line">│      │  └─service</span>
<span class="line">│      │      └─v1</span>
<span class="line">│      └─user</span>
<span class="line">│          └─service</span>
<span class="line">│              └─v1</span>
<span class="line">├─app</span>
<span class="line">│  └─admin</span>
<span class="line">│      └─service</span>
<span class="line">│          ├─cmd</span>
<span class="line">│          │  └─server</span>
<span class="line">│          │      └─assets</span>
<span class="line">│          ├─configs</span>
<span class="line">│          └─internal</span>
<span class="line">│              ├─data</span>
<span class="line">│              │  └─ent</span>
<span class="line">│              ├─server</span>
<span class="line">│              └─service</span>
<span class="line">├─pkg</span>
<span class="line">├─script</span>
<span class="line">└─sql</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：后端项目结构说明"}}],["/posts/go_wind_admin_bootstrap.html",{loader:()=>r(()=>import("./go_wind_admin_bootstrap.html-BVac9eDl.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：kratos-bootstrap 入门教程（类比 Spring Boot）",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>kratos-bootstrap 是 GoWind Admin 底层核心的应用引导框架，承担着类似 Java 生态中 Spring Boot 的角色 —— 通过标准化初始化流程、统一配置管理、简化组件集成，为开发者屏蔽基础设施搭建的复杂性。借助它，开发者无需重复编写微服务启动、配置加载、中间件注册等样板代码，可直接聚焦业务逻辑开发。本文将详细讲解如何在 GoWind Admin 中通过 kratos-bootstrap 完成应用初始化、配置管理、组件集成等关键操作，并对比 Spring 等主流框架的设计理念，帮助开发者快速上手。</p>
<h2>一、kratos-bootstrap 在 GoWind Admin 中的角色：类比 Spring Boot 的「基础设施引擎」</h2>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：kratos-bootstrap 入门教程（类比 Spring Boot）"}}],["/posts/go_wind_admin_casbin.html",{loader:()=>r(()=>import("./go_wind_admin_casbin.html-DttAoHiH.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：Casbin集成指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>GoWind Admin（风行）作为开箱即用的企业级前后端一体中后台框架，致力于解决中后台系统开发中的通用问题，而权限管理作为中后台系统的核心安全能力，是框架设计的重中之重。Casbin 作为一款功能强大、灵活易用的开源访问控制框架，能够完美适配 GoWind Admin 的权限管理需求。本文将详细讲解 Casbin 的核心原理、配置规则，并完整呈现其在 GoWind Admin 中的集成流程与最佳实践。</p>
<h2>一、Casbin 简介：企业级权限管理的优选方案</h2>
<p>Casbin（<a href="https://github.com/casbin/casbin" target="_blank" rel="noopener noreferrer">https://github.com/casbin/casbin</a>）是一款专注于访问控制的开源库，核心目标是帮助复杂系统解决权限管理的灵活性与安全性难题，也是国内开源项目中的优秀代表。其最大优势在于采用<strong>元模型设计思想</strong>，不局限于固定的权限模型，而是支持 ACL（访问控制列表）、RBAC（基于角色访问控制）、ABAC（基于属性访问控制）、RESTful 等多种经典访问控制模型，同时允许开发者根据业务需求自定义权限规则，具备极强的扩展性。
凭借卓越的设计与稳定性，Casbin 已获得全球众多企业的认可：Intel、IBM、腾讯云、VMware、RedHat、T-Mobile 等企业将其用于开源项目，Cisco、Verizon 等企业在闭源系统中采用。项目由北京大学罗杨博士于 2017 年 4 月发起，罗杨博士长期深耕云计算访问控制领域，发表数十篇相关学术论文，并在 ICWS、IEEE CLOUD、ICICS 等顶级学术会议宣讲研究成果，Casbin 正是其学术研究与工程实践结合的核心产物。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：Casbin集成指南"}}],["/posts/go_wind_admin_clickhouse.html",{loader:()=>r(()=>import("./go_wind_admin_clickhouse.html-Td4zC03N.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：ClickHouse集成指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>ClickHouse 是一款由俄罗斯搜索引擎公司 <strong>Yandex</strong> 开发的开源列式存储数据库，专为<strong>海量数据实时分析</strong>设计。它以<strong>极致的查询性能</strong>和<strong>高吞吐写入能力</strong>著称，尤其擅长处理PB 级别的结构化数据，并能在毫秒到秒级内完成复杂的聚合分析（如多维度统计、漏斗计算、用户行为分析等），是大数据分析、数据仓库、实时报表等场景的核心工具。</p>
<h2>ClickHouse 的核心概念</h2>
<table>
<thead>
<tr>
<th>概念</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>表（Table）</td>
<td>类似关系型数据库的表，存储结构化数据，但底层按列存储。</td>
</tr>
<tr>
<td>引擎（Engine）</td>
<td>决定表的存储方式、查询特性和分布式行为，是 ClickHouse 的核心设计。例如：<br>- <code>MergeTree</code> 系列：最常用，支持索引、分区、副本，适合海量数据存储；<br>- <code>Log</code> 系列：轻量无索引，适合临时小表；<br>- <code>Distributed</code>：分布式表，用于管理集群分片。</td>
</tr>
<tr>
<td>分区（Partition）</td>
<td>按规则（如时间、地区）将表数据拆分，查询时可快速过滤分区，减少扫描范围（如按 “日期” 分区，查询 “2023 年 10 月数据” 仅需扫描对应分区）。</td>
</tr>
<tr>
<td>主键（Primary Key）</td>
<td>用于排序和快速查找，不同于关系型数据库的唯一约束，ClickHouse 主键允许重复，主要作用是优化查询性能。</td>
</tr>
<tr>
<td>跳数索引（Skip Index）</td>
<td>辅助索引，用于快速判断某一范围内是否存在符合条件的数据（如 “数值是否在 100-200 之间”），进一步减少扫描量。</td>
</tr>
<tr>
<td>分片（Shard）</td>
<td>集群中数据的物理拆分单位，每个分片存储表的一部分数据，分布在不同节点，实现并行处理。</td>
</tr>
<tr>
<td>副本（Replica）</td>
<td>同一分片的冗余备份，用于故障恢复和负载均衡（查询可分散到不同副本），保证数据不丢失。</td>
</tr>
</tbody>
</table>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：ClickHouse集成指南"}}],["/posts/go_wind_admin_code_gen.html",{loader:()=>r(()=>import("./go_wind_admin_code_gen.html-oC2vizi6.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：代码生成工具集",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>我们为<a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">go-wind-admin</a>这个项目打造了一个代码生成工具集。</p>
<ul>
<li>cfgexp 用于将服务本地配置导入到远程配置系统，支持：Etd、Consul、Nacos……</li>
<li>sql2orm 用于把数据库的表结构导入，并且生成为ORM代码，支持：ENT、GORM……</li>
<li>sql2proto 用于把数据的表结构导入，并且生成gRPC、REST的Protobuf代码。</li>
<li>sql2kratos 用于把数据的表结构导入，并且生成一整套的Kratos服务代码。</li>
</ul>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：代码生成工具集"}}],["/posts/go_wind_admin_deploy_docker_image.html",{loader:()=>r(()=>import("./go_wind_admin_deploy_docker_image.html-C1bD36sD.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：如何进行Docker部署后端",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>Docker 部署具备环境一致性、可移植性强、部署高效等优势，是企业级应用落地的优选方案。风行·GoWind Admin 后端已将所有Docker部署相关操作封装至 Makefile 中，实现极简部署体验。本文将详细介绍两种核心部署方式、服务增减时的配置调整方法，助力开发者快速完成后端服务的容器化部署。</p>
<h2>一、部署前提</h2>
<ul>
<li>本地环境已安装 Docker（建议版本 20.10+）及 Docker Compose（建议版本 2.10+），可通过 <code>docker -v\`\`、docker compose version</code> 命令验证安装。</li>
<li>已获取 GoWind Admin 项目源码，进入后端项目根目录（即 <code>backend</code> 目录），所有部署命令均在此目录执行（特殊说明除外）。</li>
<li>确保部署环境网络通畅，可正常拉取 Docker Hub 公共镜像（如 postgres、redis 等依赖组件）。</li>
</ul>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：如何进行Docker部署后端"}}],["/posts/go_wind_admin_development_environment_preparation.html",{loader:()=>r(()=>import("./go_wind_admin_development_environment_preparation.html-DfzeFNik.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：如何搭建开发环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>开发环境的稳定与规范是高效开发的基础。风行·GoWind Admin 作为前后端一体的企业级中后台框架，需搭建适配的前端、后端开发环境以保障开发流程顺畅。本文将详细拆解前端、后端开发环境的搭建步骤，涵盖工具安装、插件配置、网络代理设置等核心内容，适配 Windows/macOS 主流系统，助力开发者快速完成环境初始化。</p>
<h2>一、前端开发环境搭建</h2>
<p>前端基于 Vue + TypeScript 技术栈，需安装代码管理、开发IDE、运行环境及依赖管理工具，同时配置 Protobuf 相关插件以支持接口定义解析。</p>
<h3>1. 必备开发工具清单</h3>
<p>以下工具为前端开发核心依赖，确保代码拉取、项目编译、依赖管理等流程正常运行：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：如何搭建开发环境"}}],["/posts/go_wind_admin_elasticsearch.html",{loader:()=>r(()=>import("./go_wind_admin_elasticsearch.html-DqUMhIBO.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：ElasticSearch集成指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>ElasticSearch（简称 ES）是 Elastic 技术栈的核心组件，一款开源分布式全文搜索引擎，基于 Lucene 引擎构建，兼具实时数据存储、检索与分析能力。其分布式架构天然支持水平扩展，能轻松应对海量数据场景，凭借高吞吐、低延迟、高可用的特性，广泛应用于中后台系统的日志分析、全文检索、业务监控、数据可视化等核心模块。</p>
<p>GoWind Admin（风行）作为企业级前后端一体中后台框架，已对 ElasticSearch SDK 进行封装，提供标准化配置、依赖注入、通用 CRUD 封装等能力，开发者可快速集成 ES 实现数据检索与分析需求。本指南将从核心概念、环境部署、框架集成、实战示例四个维度，完整讲解 ES 与 GoWind Admin 的集成过程。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：ElasticSearch集成指南"}}],["/posts/go_wind_admin_excel_import_export.html",{loader:()=>r(()=>import("./go_wind_admin_excel_import_export.html-Bq9LD-rs.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：Excel 导入导出",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<blockquote>
<p>"这个列表能导出 Excel 吗？""能不能批量导入？"——做管理系统交付的两个必问题。很多开源脚手架的答案是"请自行实现"，于是一个导出按钮在几十个列表页被复制粘贴几十遍，格式五花八门。风行（GoWind Admin）把导入导出做成了<strong>统一的封装 + 全面的铺面</strong>：管理页批量挂上导入导出能力，体验一致、代码零重复。</p>
</blockquote>
<h2>一、导出：一个按钮组件铺满全站</h2>
<p>列表页工具栏的「导出」按钮来自统一的 <code>TableExportButton</code> 封装：当前搜索条件、当前列结构一键导出为 <code>.xlsx</code>，文件即点即得。这个封装已经铺满了三端的主要列表页：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：Excel 导入导出"}}],["/posts/go_wind_admin_frontend_access_control.html",{loader:()=>r(()=>import("./go_wind_admin_frontend_access_control.html-JSDQIyyG.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：前端权限控制",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台系统中，前端权限控制是保障数据安全、规范用户操作边界的核心能力。风行·GoWind Admin 前端权限控制核心聚焦于<strong>功能权限管控</strong>，根据控制粒度的不同，分为「页面级权限」和「按钮级权限」两大模块，覆盖从“页面访问”到“操作执行”的全链路权限管控需求。本文将详细拆解两种权限的实现原理、启用方式、核心代码及最佳实践，助力开发者快速落地权限管控方案。</p>
<h2>一、页面级权限：管控页面访问边界</h2>
<p>页面级权限的核心目标是控制用户能否访问特定页面，主要通过「菜单隐藏」和「路由拦截」两种手段实现——未授权用户既无法在侧边栏看到目标菜单，也无法通过直接输入URL跳过菜单访问页面，进而实现对用户访问“财务报表”“人事管理”等核心页面的精准管控。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：前端权限控制"}}],["/posts/go_wind_admin_gow.html",{loader:()=>r(()=>import("./go_wind_admin_gow.html-lf4ctB11.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：极速搭建微服务应用",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台系统开发中，开发者常常面临两大痛点：一是微服务架构搭建繁琐，从项目初始化到多服务协同需要大量手动配置；二是前后端协同成本高，接口定义、数据模型同步往往耗时费力。而 <strong>GoWind Admin</strong>（简称「风行」）的出现，正是为了解决这些问题 —— 它基于 <code>gow</code> CLI 工具，提供了一套开箱即用的企业级前后端一体中后台框架，让开发者能以极低成本快速搭建微服务体系。</p>
<h2>什么是 GoWind Admin？</h2>
<p>GoWind Admin 是一套聚焦企业级中后台场景的微服务开发框架，基于 Go 语言生态（依托 <a href="https://go-kratos.dev/" target="_blank" rel="noopener noreferrer">go-kratos</a> 微服务框架）打造，整合了前后端开发所需的核心工具链。其核心优势在于「<strong>一键生成</strong>」与「<strong>高度可配置</strong>」：通过 <code>gow</code> 命令行工具，开发者可以快速初始化项目、创建微服务、生成接口与数据层代码，无需从零搭建架构，极大缩短开发周期。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：极速搭建微服务应用"}}],["/posts/go_wind_admin_impl_new_service_with_ent.html",{loader:()=>r(()=>import("./go_wind_admin_impl_new_service_with_ent.html-B-VZ9wVF.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：基于 Ent 从零实现新服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>本文将指导开发者在 GoWind Admin 企业级前后端一体中后台框架中，从零开始构建一个完整的 gRPC 服务。我们所指的 “服务” 即 gRPC 中的 service，通常包含特定数据集的 CRUD（增删改查）操作，遵循框架规范实现高可维护性与可扩展性。</p>
<h2>前置准备</h2>
<p>在开始前，请确保已完成以下环境准备：</p>
<h3>开发环境</h3>
<ul>
<li>Go 1.19+（推荐 1.21+，支持最新语言特性）</li>
<li>Git（版本控制）</li>
<li>Protobuf 编译器（<code>protoc</code>，用于编译 proto 文件）</li>
</ul>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：基于 Ent 从零实现新服务"}}],["/posts/go_wind_admin_impl_new_service_with_gorm.html",{loader:()=>r(()=>import("./go_wind_admin_impl_new_service_with_gorm.html-PJkhtrDG.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：基于 GORM 从零实现新服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>本文将指导开发者在 GoWind Admin 企业级前后端一体中后台框架中，从零开始构建一个完整的 gRPC 服务。我们所指的 “服务” 即 gRPC 中的 service，通常包含特定数据集的 CRUD（增删改查）操作，遵循框架规范实现高可维护性与可扩展性。</p>
<h2>前置准备</h2>
<p>在开始前，请确保已完成以下环境准备：</p>
<h3>开发环境</h3>
<ul>
<li>Go 1.19+（推荐 1.21+，支持最新语言特性）</li>
<li>Git（版本控制）</li>
<li>Protobuf 编译器（<code>protoc</code>，用于编译 proto 文件）</li>
</ul>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：基于 GORM 从零实现新服务"}}],["/posts/go_wind_admin_in_depth_analysis_of_the_tech_stack_why_choose_the_golang_vue3_combination.html",{loader:()=>r(()=>import("./go_wind_admin_in_depth_analysis_of_the_tech_stack_why_choose_the_golang_vue3_combination.html-ut0CY1lQ.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：为什么选 Golang+Vue3 这套组合？",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>企业级 Admin 系统的技术选型，既要兼顾<strong>高性能</strong>与<strong>稳定性</strong>，也要平衡<strong>开发效率</strong>与<strong>可扩展性</strong>。go-wind-admin 作为开箱即用的全栈 Admin 解决方案，最终选定 <strong>Golang 生态（后端）</strong> + <strong>Vue3 生态（前端）</strong> 的技术组合，并非偶然 —— 而是精准匹配企业级管理系统核心需求的必然选择。本文将深度拆解这套技术栈的选型逻辑，以及它如何为项目赋能。</p>
<h2>一、后端技术栈：Golang 生态的 “精准狙击”</h2>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：为什么选 Golang+Vue3 这套组合？"}}],["/posts/go_wind_admin_influxdb.html",{loader:()=>r(()=>import("./go_wind_admin_influxdb.html-CI3e0XPS.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：InfluxDB集成指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>InfluxDB 是一款采用 Go 语言开发的开源分布式时序数据库，专为时间序列数据的高效存储、查询与分析设计，由 InfluxData 公司主导开发。其核心优势在于高频写入性能、时序数据索引优化及原生聚合分析能力，广泛应用于 IoT 设备监控、系统性能指标采集、日志时序分析、金融行情跟踪等场景。在企业级中后台系统中，InfluxDB 可快速对接 GoWind Admin 框架，为实时监控面板、历史数据追溯、趋势预测分析等功能提供稳定的数据存储支撑。</p>
<h2>一、InfluxDB 核心概念深度解析</h2>
<p>InfluxDB 的数据模型与传统关系型数据库存在显著差异，理解以下核心概念是实现高效集成的基础。可通过与 MySQL 概念的类比快速建立认知：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：InfluxDB集成指南"}}],["/posts/go_wind_admin_internal_message.html",{loader:()=>r(()=>import("./go_wind_admin_internal_message.html-QYWQ-TCY.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：站内信",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级后台管理系统中，站内信是核心沟通组件之一，承担着系统通知、用户互动、业务提醒等关键场景需求。基于 Go 语言微服务框架 <a href="https://github.com/go-kratos/kratos" target="_blank" rel="noopener noreferrer">Kratos</a> 构建的 <a href="https://github.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">Go Wind Admin</a>，将站内信模块封装为「开箱即用」的标准化组件，无需从零开发即可快速集成，大幅降低开发成本。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：站内信"}}],["/posts/go_wind_admin_intro.html",{loader:()=>r(()=>import("./go_wind_admin_intro.html-D6bxxWx6.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：介绍",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>风行（GoWind Admin）是一款开箱即用的企业级Golang全栈中后台管理框架，品牌slogan：<code>让中后台开发如风般自由</code>。</p>
<p>系统后端基于GO微服务框架<a href="https://go-kratos.dev/" target="_blank" rel="noopener noreferrer">go-kratos</a>，前端基于Vue微服务框架<a href="https://doc.vben.pro/" target="_blank" rel="noopener noreferrer">Vben Admin</a>，兼顾微服务的扩展性与单体部署的便捷性。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：介绍"}}],["/posts/go_wind_admin_jwt.html",{loader:()=>r(()=>import("./go_wind_admin_jwt.html-BeZ0gicH.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：JWT 集成指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台系统开发中，身份认证与授权是核心安全能力。JWT（JSON Web Token）凭借其无状态、轻量化、跨平台的特性，成为分布式系统中身份校验的优选方案。GoWind Admin 作为企业级前后端一体中后台框架，已将 JWT 核心逻辑封装至 <a href="https://github.com/tx7do/kratos-authn" target="_blank" rel="noopener noreferrer">github.com/tx7do/kratos-authn</a> 组件中，彻底简化了底层引擎初始化、策略加载、签名验证等重复开发工作。开发者只需遵循以下标准化步骤，即可快速完成 JWT 集成，无缝对接框架的 OPA 权限管控体系，构建安全可靠的身份认证链路。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：JWT 集成指南"}}],["/posts/go_wind_admin_layer_desigin.html",{loader:()=>r(()=>import("./go_wind_admin_layer_desigin.html-DShcPqUi.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：分层设计的取舍之道（从 “简单粗暴” 到依赖倒置）",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在后端开发领域，分层设计是破解系统复杂度、提升可维护性的“核心心法”。对于 GoWind Admin 这类企业级中后台框架而言，API 层、Service 层（业务逻辑层）与 Data 层（数据访问层）的交互模式，直接决定了框架的灵活性、开发效率与长期演进能力。其中，Service 层与 Data 层的耦合程度，更是架构设计的“关键胜负手”。​</p>
<p>本文将聚焦 GoWind Admin 的实际开发场景，深入剖析“Service 层直接引用 Data 层 Repo”（简单粗暴方案）、“基于依赖倒置的接口解耦”（工程化方案）以及“新增 biz 层的进阶方案”三种核心模式，拆解分层设计的取舍逻辑——架构设计没有“最优解”，只有“最适配当前场景的解”，尤其对于需要兼顾“开箱即用效率”与“企业级扩展需求”的中后台框架而言，平衡感至关重要。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：分层设计的取舍之道（从 “简单粗暴” 到依赖倒置）"}}],["/posts/go_wind_admin_list_query_rule.html",{loader:()=>r(()=>import("./go_wind_admin_list_query_rule.html-yP4BBgkv.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：列表查询规则指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台系统中，列表查询是贯穿“数据管理、业务审核、统计分析”的核心高频场景——从用户列表的多条件筛选，到订单数据的时间区间查询，再到报表的排序分页，其易用性与灵活性直接决定研发效率与业务操作体验。风行·GoWind Admin 作为开箱即用的 Go 语言后台管理系统，以“降低开发成本、提升研发效率”为核心设计理念，针对性打造了一套“配置化、高兼容、可扩展”的列表查询规则，让开发者无需关注底层 SQL 实现，仅通过简单配置即可完成复杂查询需求。</p>
<h2>一、核心设计理念：声明式语法与 Go 生态适配</h2>
<p>GoWind Admin 列表查询规则的设计，深度借鉴了 Python 生态中 Django ORM、SQLAlchemy 等优秀框架的“声明式语法”核心思想——通过贴近自然语言的配置方式屏蔽底层数据访问细节，让开发者聚焦业务逻辑而非 SQL 拼接。但不同于简单照搬，我们基于 Go 语言“强类型、高性能”的特性做了全链路适配，最终实现“简洁直观”与“原生兼容”的平衡：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：列表查询规则指南"}}],["/posts/go_wind_admin_makefile.html",{loader:()=>r(()=>import("./go_wind_admin_makefile.html-D6QtV8AB.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：Makefile 在后端开发中的应用与 Windows 环境配置",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台框架的开发过程中，高效的工程化管理是提升团队协作效率、保障开发流程规范的核心。GoWind Admin（风行）作为一款基于 Go 微服务框架 go-kratos 和 Vue 前端框架 Vben Admin 的全栈解决方案，其后端工程化体系中，Makefile 扮演了至关重要的角色 —— 它通过统一的命令集简化了复杂的构建流程，实现了环境初始化、依赖管理、代码生成、服务部署等操作的自动化，让开发者能够聚焦业务逻辑而非繁琐的工具链配置。本文将系统介绍 Windows 环境下 make 工具的安装方法、Makefile 的分层设计逻辑，以及核心命令的实战应用。</p>
<h2>一、Makefile 在 GoWind Admin 后端开发中的核心价值</h2>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：Makefile 在后端开发中的应用与 Windows 环境配置"}}],["/posts/go_wind_admin_mongodb.html",{loader:()=>r(()=>import("./go_wind_admin_mongodb.html-ChBqmMIh.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：MongoDB集成指南（从部署到实战全攻略）",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>MongoDB 是一款开源的文档型 NoSQL 数据库，以<strong>灵活的 Schema 设计</strong>、<strong>原生 JSON/BSON 支持</strong>、<strong>高可扩展性</strong>和<strong>高性能查询</strong>著称，非常适合处理中后台系统中的非结构化 / 半结构化数据（如用户行为日志、动态表单配置、多维度报表、个性化配置等）。</p>
<p>GoWind Admin（风行）是面向企业级场景的前后端一体中后台框架，本文将从「环境部署→配置集成→模型设计→仓储实现→最佳实践」全流程讲解如何在 GoWind Admin 中优雅集成 MongoDB，覆盖开发、部署、调优全环节。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：MongoDB集成指南（从部署到实战全攻略）"}}],["/posts/go_wind_admin_multi_tenant_isolation.html",{loader:()=>r(()=>import("./go_wind_admin_multi_tenant_isolation.html-BRfDt6nk.js"),__vite__mapDeps([7,8])),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：多租户与行级数据隔离",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<blockquote>
<p>SaaS 化的第一道坎就是数据隔离：租户 A 的运营人员绝不能看到租户 B 的一行数据——这不是"前端藏好按钮"能解决的事，而是要从 HTTP 入口一路压实到 SQL 的 WHERE 子句。多数自研方案的做法是在每个查询里手写 <code>tenant_id</code> 条件，写漏一处就是一次数据泄露事故。风行（GoWind Admin）把租户隔离做成了<strong>编译进数据访问层的默认行为</strong>：查询自动注入租户谓词、跨租户变更必扑空、伪造租户 ID 直接被覆盖，配合 HTTP 层的 Api 表闸门形成纵深防御。本文拆解这套隔离体系的三道防线与覆盖边界。</p>
</blockquote>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：多租户与行级数据隔离"}}],["/posts/go_wind_admin_notification_domain.html",{loader:()=>r(()=>import("./go_wind_admin_notification_domain.html-5U93KMb2.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：通知域实战",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<blockquote>
<p>大多数管理系统的"通知"长成这样：站内信是一张表、邮件发送散落在某个 service 里、Webhook 是临时加的一段 curl——三个互不相认的半成品。想回答"这条通知发了没有、为什么失败"时，只能翻日志。风行（GoWind Admin）把通知做成了一个完整的域：<strong>业务代码一个入口发通知，路由规则决定走哪个渠道，投递台账记录每一次的成败与原因</strong>。本文拆解这套统一投递体系。</p>
</blockquote>
<h2>一、痛点对话：两个互不相认的半个域</h2>
<p>风行在设计通知域之前，面对的正是多数项目的现状：</p>
<ul>
<li><strong>站内信</strong>成熟，但只能站内投递；</li>
<li><strong>通知渠道</strong>（SMTP 邮箱配置）能发站外，但没有调度层——谁在什么时候该发什么，没人管。</li>
</ul>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：通知域实战"}}],["/posts/go_wind_admin_opa.html",{loader:()=>r(()=>import("./go_wind_admin_opa.html-D4q3rH8c.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：OPA 集成指南：从原理到实践",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>Open Policy Agent（简称 OPA）是一款开源的通用策略引擎，核心价值在于实现“策略即代码”（Policy as Code），将分散在各系统中的权限控制、资源访问规则等策略逻辑抽离出来，进行统一管理、版本控制与执行。如今，OPA 已成为云原生生态中策略管控的事实标准，被 Netflix、Cloudflare、Pinterest、Chef 等巨头广泛应用——从内部 API 权限管控、Kubernetes 集群资源调度，到终端产品的 IAM 功能实现，均能看到其身影。</p>
<p>OPA 由 Styra 公司于 2016 年开源，2018 年加入 CNCF（云原生计算基金会）成为沙箱项目，2021 年 2 月正式毕业，其快速晋升的背后，是社区的高度活跃与行业对统一策略管控需求的迫切性。本文将从 OPA 核心原理、Rego 语言入门，逐步深入到 GoWind Admin 企业级中后台框架的完整集成流程，帮助开发者快速落地权限管控能力。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：OPA 集成指南：从原理到实践"}}],["/posts/go_wind_admin_plan_billing.html",{loader:()=>r(()=>import("./go_wind_admin_plan_billing.html-BXttX80t.js"),__vite__mapDeps([9,8])),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：套餐与计费管控",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind","SaaS"],excerpt:`
<blockquote>
<p>把一套管理系统卖给多家客户（SaaS 化），光有租户隔离还不够——你得回答这三个商业问题：**免费版能用哪些功能？套餐到期了怎么办？用量怎么计量？**多数项目在接第一单时才想起这些，然后用手写 SQL 改库、人工停账号的方式勉强运转。风行（GoWind Admin）把套餐体系做成了平台原生的三层结构：套餐目录、模块白名单、配额计量，配合三档到期处置策略全自动执行。本文拆解这套 SaaS 化运营能力。</p>
</blockquote>
<h2>一、三层模型：目录、白名单、配额</h2>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line">配置面    sys_plans（套餐目录：版本 / 到期策略 / 描述）</span>
<span class="line">          sys_plan_modules（套餐 → 功能模块白名单）</span>
<span class="line">          sys_plan_quotas（套餐 → 配额）</span>
<span class="line">                      │ 管理页维护（租户管理 → 套餐管理 / 配额管理）</span>
<span class="line">                      ▼</span>
<span class="line">绑定面    sys_tenants.plan（套餐外键）+ expired_at（到期时间）</span>
<span class="line">                      ▼</span>
<span class="line">执行面    模块白名单 → HTTP 租户闸门（fail-closed）</span>
<span class="line">          到期处置   → 三档策略全自动执行</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：套餐与计费管控"}}],["/posts/go_wind_admin_quick_start_guide_from_environment_setup_to_service_launch_windows_macos_linux_universal.html",{loader:()=>r(()=>import("./go_wind_admin_quick_start_guide_from_environment_setup_to_service_launch_windows_macos_linux_universal.html-1Hz09N08.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：5 分钟快速启动",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>go-wind-admin 作为开箱即用的企业级 Admin 全栈解决方案，核心优势之一是通过 <code>backend/script</code> 目录的 <strong>自动化脚本</strong> 降低跨系统部署门槛。本文以 “脚本驱动 + 实操验证” 为核心，优化步骤连贯性与细节提示，补充用户高频踩坑点，帮你更顺畅地完成从环境到服务的全流程搭建。</p>
<p><strong>前置检查清单（启动前必看）</strong></p>
<p>避免因基础条件缺失导致流程中断，启动前确认以下事项：</p>
<ol>
<li>操作系统权限：Windows 需 管理员身份 打开 PowerShell；Linux/macOS 需拥有 <code>sudo</code> 权限（执行脚本时可能需要）。</li>
<li>网络状态：确保能访问 <code>GitHub</code>、<code>Docker Hub</code>、<code>Homebrew</code>/<code>Scoop</code> 源（建议提前配置国内镜像，见各系统备注）。</li>
<li>磁盘空间：预留至少 <strong>10GB</strong> 空间（用于存储 Docker 镜像、依赖包、编译产物）。</li>
</ol>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：5 分钟快速启动"}}],["/posts/go_wind_admin_redact.html",{loader:()=>r(()=>import("./go_wind_admin_redact.html-okH-LERJ.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：数据脱敏和隐私保护",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>Go Wind Admin 的数据脱敏能力，是基于 Protobuf 生态下的<a href="https://github.com/arrakis-digital/protoc-gen-redact" target="_blank" rel="noopener noreferrer">arrakis-digital/protoc-gen-redact</a>插件实现的 —— 通过在 Protobuf 消息定义中为敏感字段（如手机号、身份证号）添加脱敏注解（如(<code>(redact.custom).string = "r*d@ct*d"</code>)），由插件自动生成适配业务的脱敏方法（如 Go 语言的Redact()方法），无需侵入业务逻辑即可完成敏感数据的遮挡处理，同时保持与 Protobuf 消息结构的强绑定，避免跨层配置不一致问题。配微服务接口、日志打印、数据存储等场景的隐私保护需求。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：数据脱敏和隐私保护"}}],["/posts/go_wind_admin_script_engine.html",{loader:()=>r(()=>import("./go_wind_admin_script_engine.html-B06ESZzu.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：用 JavaScript/Lua 解锁动态业务扩展能力",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台系统开发领域，「业务规则频繁迭代」与「个性化需求快速响应」始终是困扰开发团队的核心痛点。试想这样的场景：电商平台的促销规则需随节日实时调整， SaaS 系统需为不同行业客户定制专属审批流程，风控系统需根据最新风险模型动态更新校验逻辑…… 传统「代码开发 - 编译打包 - 部署上线」的全流程，往往需要数小时甚至数天才能完成迭代，严重滞后于业务节奏。</p>
<p>脚本引擎的嵌入式集成，为这一困境提供了优雅的破局思路——通过动态执行脚本代码，实现业务逻辑的「热更新、热部署」，无需重启服务即可完成规则迭代与需求适配。GoWind Admin（风行）作为一款主打「开箱即用」的企业级前后端一体中后台框架，精准洞察这一需求，深度整合 <code>kratos-bootstrap</code> 生态中的 <code>script_engine</code> 组件（<a href="https://github.com/tx7do/kratos-bootstrap/tree/main/script_engine" target="_blank" rel="noopener noreferrer">https://github.com/tx7do/kratos-bootstrap/tree/main/script_engine</a>），实现了对 JavaScript、Lua 两种主流脚本语言的无缝支持，让开发者能够以极低成本嵌入动态逻辑，为中后台系统注入「随需而变」的灵活基因。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：用 JavaScript/Lua 解锁动态业务扩展能力"}}],["/posts/go_wind_admin_script_system.html",{loader:()=>r(()=>import("./go_wind_admin_script_system.html-biuh6ZsJ.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：脚本系统实战",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<blockquote>
<p>"新用户注册后自动发一封欢迎语""租户创建后写一条审计流水""每天凌晨清理一次过期文件"——这些小逻辑每个项目都有，但为它们走一遍「改代码 → 编译 → 发版」的流程，性价比低到令人发指。风行（GoWind Admin）内建了一套脚本级插件系统：用 JavaScript/Lua 写扩展逻辑，在管理页在线编辑、试运行、一键启用，<strong>不发版、不重启、即时生效</strong>。本文讲这套系统的扩展点、安全模型与管理页工作流。</p>
</blockquote>
<h2>一、先对号入座：什么需求该用脚本</h2>
<p>风行把"行为扩展"分成三档，脚本系统卡在中间那一档：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：脚本系统实战"}}],["/posts/go_wind_admin_sse_architecture.html",{loader:()=>r(()=>import("./go_wind_admin_sse_architecture.html-CGah2eZm.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：SSE 实时推送架构",author:"",date:"2026-09-30T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<blockquote>
<p>管理系统的"实时"需求比想象中多：站内信到达要立即亮起铃铛、协同操作要互相感知、AI 对话要逐字流式输出。轮询能做但难看，WebSocket 重但得自己管心跳与重连。风行（GoWind Admin）选择了 Server-Sent Events——HTTP 之上的单向服务端推送，并把它做成了<strong>独立网关 + 统一事件通道</strong>的平台基础设施。本文拆解这套推送架构。</p>
</blockquote>
<h2>一、拓扑：推送是一个独立端口</h2>
<p>SSE 服务独立监听 <code>:7789</code>，与 REST 的 <code>:7788</code> 分离：</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：SSE 实时推送架构"}}],["/posts/go_wind_admin_swagger.html",{loader:()=>r(()=>import("./go_wind_admin_swagger.html-cICDB4HL.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：集成 Swagger UI 打造交互式 API 文档",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台系统开发中，接口调试、测试与文档同步始终是困扰前后端团队的核心痛点：接口变更后文档未及时更新、手动编写文档效率低下、调试工具切换繁琐等问题，严重影响开发协作效率。而 OpenAPI 规范（原 Swagger 规范）及其配套工具 Swagger UI，正是解决这些问题的最优解之一。</p>
<p>笔者在使用 Python 生态的 FastAPI 框架时，发现其内置的 Swagger UI 体验极佳——开发者可直接通过 <a href="http://127.0.0.1:8000/docs" target="_blank" rel="noopener noreferrer">http://127.0.0.1:8000/docs</a> 访问交互式 API 文档，实现接口可视化调试与测试，无需额外部署工具。受此启发，我们将这一方案借鉴到 GoWind Admin（基于 Kratos 框架的企业级前后端一体中后台框架）中，实现了 API 文档的自动化生成与嵌入式访问。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：集成 Swagger UI 打造交互式 API 文档"}}],["/posts/go_wind_admin_task.html",{loader:()=>r(()=>import("./go_wind_admin_task.html-Bl1tc7ov.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：定时任务",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在后台管理系统中，定时任务是一个很实用的功能，可以帮助我们自动执行一些周期性的任务，比如定期清理数据、发送邮件提醒等。</p>
<p>在go里面，如果想要简单的实现一个周期性任务，我们可以用<a href="https://github.com/robfig/cron" target="_blank" rel="noopener noreferrer">cron</a>或者<a href="https://github.com/roylee0704/gron" target="_blank" rel="noopener noreferrer">gron</a>等仿linux的crontab的库。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：定时任务"}}],["/posts/go_wind_admin_upload_file.html",{loader:()=>r(()=>import("./go_wind_admin_upload_file.html-CJ3upfzn.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：如何上传文件",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在一个CMS和Admin系统里面，文件上传是一个极其重要的功能之一。</p>
<p>在Kraots-Admin里面，我们把所有的文件都落地到MinIO。MinIO是一个非常优秀的分布式文件管理系统。</p>
<p>通常，后端可用的有两种上传方式：</p>
<ol>
<li>通过Kratos的服务向MinIO申请预签名URL，然后通过预签名URL向MinIO上传文件。</li>
<li>直接向Kratos的服务上传文件，然后，微服务再将文件落地到MinIO。</li>
</ol>
<p>方式一，这是最优的解决方案，因为文件不会经过微服务，直接上传到MinIO，减轻了微服务的压力。并且，MinIO支持分布式部署，可以很好的扩展。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：如何上传文件"}}],["/posts/go_wind_admin_user_table_evolution.html",{loader:()=>r(()=>import("./go_wind_admin_user_table_evolution.html-DikqrK0X.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：用户表从简单到租户的演进",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>先解决有没有，再解决好不好</p>
<h2>极简User</h2>
<div class="language-sql line-numbers-mode" data-highlighter="prismjs" data-ext="sql"><pre><code><span class="line"><span class="token keyword">CREATE</span> <span class="token keyword">TABLE</span> users <span class="token punctuation">(</span></span>
<span class="line">    id <span class="token keyword">BIGINT</span> <span class="token keyword">PRIMARY</span> <span class="token keyword">KEY</span><span class="token punctuation">,</span></span>
<span class="line">    authority <span class="token keyword">VARCHAR</span><span class="token punctuation">(</span><span class="token number">50</span><span class="token punctuation">)</span><span class="token punctuation">,</span></span>
<span class="line">    password <span class="token keyword">VARCHAR</span><span class="token punctuation">(</span><span class="token number">255</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：用户表从简单到租户的演进"}}],["/posts/go_wind_admin_wire.html",{loader:()=>r(()=>import("./go_wind_admin_wire.html-Ckd3mZgw.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：深度解析 Wire 依赖注入集成实践",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台框架开发中，依赖管理是贯穿全生命周期的核心挑战 —— 随着项目规模扩张，手动创建对象、传递依赖会导致代码耦合度陡增、测试成本居高不下、维护难度指数级上升。依赖注入（DI）通过 “控制反转” 机制，将对象的创建与依赖传递解耦，成为解决这一问题的最优解之一。本文以 GoWind Admin（风行）框架为实践载体，深度解析 Google 开源的编译期依赖注入工具 Wire，并完整呈现其在企业级中后台框架中的标准化集成方案。</p>
<h2>一、基础认知：什么是依赖注入（DI）？</h2>
<p>依赖注入（Dependency Injection，DI）是实现控制反转（IoC）的核心技术，其核心思想可概括为：<strong>对象的依赖由外部容器提供，而非对象自身创建</strong>。这里的 “依赖” 指对象运行所需的其他组件（如数据库连接、配置实例、业务服务等），“注入” 则是外部容器将依赖主动传递给目标对象的过程。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：深度解析 Wire 依赖注入集成实践"}}],["/posts/go_wind_admin_with_protoc_gen_typescript_http.html",{loader:()=>r(()=>import("./go_wind_admin_with_protoc_gen_typescript_http.html-C0NL1Skf.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：自动化解放双手，初学者快速搭建系统并自动生成前端接口",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>作为后端开发者，你是否曾为前后端接口联调反复沟通？作为前端新手，是否觉得手动封装 Rest 接口繁琐又易出错？今天就为大家推荐一套高效组合拳——GoWind Admin（开箱即用的全栈中后台框架）+ protoc-gen-typescript-http（Protobuf 驱动的 TS 接口生成器），让你从零到一快速搭建企业级管理系统，还能自动生成类型安全的前端接口，生产力直接翻倍！</p>
<h2>一、先搞懂：这两个工具到底是什么？</h2>
<p>动手实操前，我们先理清核心工具的定位，避免盲目上手：</p>
<h3>1. GoWind Admin：企业级中后台的「脚手架王者」</h3>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：自动化解放双手，初学者快速搭建系统并自动生成前端接口"}}],["/posts/go_wind_api_aggregator.html",{loader:()=>r(()=>import("./go_wind_api_aggregator.html-0XYTlA5S.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架・内置微服务接口数据聚合能力",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<blockquote>
<p>让复杂归于简单，让聚合成为本能。</p>
</blockquote>
<p>在微服务架构盛行的今天，企业中后台系统正面临前所未有的开发与性能双重挑战：前端需从数十个独立服务中零散拉取数据，网络请求冗余、状态管理繁琐；后端逻辑分散、接口复用性差、N+1 查询问题泛滥，既拖累开发效率，也让系统性能持续承压。如何在坚守系统解耦原则的同时，高效组装业务视图、简化开发链路？<strong>GoWind Admin（风行）</strong> 应运而生——一款专为现代企业打造的全栈中后台框架，以“<strong>开箱即用 + 内置智能聚合</strong>”为核心理念，彻底破解微服务时代的数据拼装难题，让开发者从接口拼接的繁琐工作中解放出来。</p>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架・内置微服务接口数据聚合能力"}}],["/posts/go_wind_cms_headless_architecture_advantages.html",{loader:()=>r(()=>import("./go_wind_cms_headless_architecture_advantages.html-CjUKuC25.js"),[]),meta:{_blog:{title:"Headless 架构优势：内容与展示解耦，一套 API 打通全端生态",author:"",date:"2026-04-09T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在前端技术飞速迭代的当下，用户触点早已从单一的 Web 端，延伸至小程序、APP、平板、智能设备等多元场景。传统的 “前后端一体” 架构（如
PHP/Java 渲染模板）在面对多端适配时，暴露出<strong>耦合严重、开发效率低、体验不统一</strong>等核心痛点。</p>
<p>而 <strong>Headless（无头）架构</strong> 作为一种<strong>以 API 为核心、内容与展示完全解耦</strong>的架构模式，正成为企业级应用、内容平台与数字化系统的主流解决方案。结合
风行 GoWind 等基于 Go 语言的 Headless CMS / 后端架构，其能实现<strong>一套 API 同时支撑 Web、小程序、APP、React/Vue、Taro
等全端开发</strong>，在效率、灵活性、扩展性上形成降维打击。</p>`},title:"Headless 架构优势：内容与展示解耦，一套 API 打通全端生态"}}],["/posts/go_wind_cms_intro.html",{loader:()=>r(()=>import("./go_wind_cms_intro.html-CRm6XriW.js"),[]),meta:{_blog:{title:"GoWind Content Hub｜风行，开箱即用的企业级前后端一体内容中台",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>风行（GoWind HCH）是一款基于 Golang 全栈构建的企业级 Headless 内容中台（HCH=Headless Content Hub，无头内容中枢），以开箱即用的产品形态、灵活可扩展的架构设计，为企业打造全域内容管理与分发的一体化解决方案，助力企业打破内容孤岛，实现全场景内容高效运营。</p>
<h2>为什么选择风行内容中台？</h2>
<p>在数字化时代，企业内容资产的价值愈发凸显，但传统内容管理模式普遍面临「架构僵化、多端适配难、权限管控粗、运营效率低」等痛点。风行内容中台从企业实际业务场景出发，构建了「轻量化部署、全能力覆盖、高灵活拓展」的产品体系：</p>
<ul>
<li><strong>全栈技术底座</strong>：基于 Golang 高性能后端框架打造，兼顾稳定性与并发能力，多前端技术栈适配满足不同团队技术选型需求；</li>
<li><strong>Headless 核心架构</strong>：内容生产与展示层解耦，通过标准化 API 实现内容跨端、跨平台无缝分发，适配 Web、小程序、APP 等全终端场景；</li>
<li><strong>企业级权限体系</strong>：从租户、部门、角色到按钮级权限的全维度管控，满足大型组织复杂的权限划分与数据隔离需求；</li>
<li><strong>可视化高效运营</strong>：无需代码开发，通过可视化配置完成内容建模、菜单管理、站点配置等核心操作，大幅降低运营成本，提升内容上线效率。</li>
</ul>`},title:"GoWind Content Hub｜风行，开箱即用的企业级前后端一体内容中台"}}],["/posts/go_wind_cms_vs_php_java_cms.html",{loader:()=>r(()=>import("./go_wind_cms_vs_php_java_cms.html-CLIoslDw.js"),[]),meta:{_blog:{title:"Go 语言 CMS 横评：风行 GoWind 对比传统 PHP/Java CMS 核心优势",author:"",date:"2026-04-09T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<h2>一、前言</h2>
<p>在内容管理系统（CMS）领域，PHP（如 WordPress、织梦、帝国 CMS）与 Java（如
Jeecms、SiteServer）长期占据主流市场，前者以低成本、易上手著称，后者以企业级稳定性立足。但随着 Go 语言在高并发、云原生、微服务场景的爆发式普及，基于
Go 开发的轻量高性能 CMS 开始成为中小站点、企业官网、资讯平台、跨境独立站的新选择，其中<strong>风行 GoWind</strong> 作为国产优质 Go 原生
CMS
代表，凭借 Go 语言底层优势和轻量化设计，在性能、部署、运维、成本等维度对传统 PHP/Java CMS 形成了差异化竞争力。</p>`},title:"Go 语言 CMS 横评：风行 GoWind 对比传统 PHP/Java CMS 核心优势"}}],["/posts/go_wind_data_permission.html",{loader:()=>r(()=>import("./go_wind_data_permission.html-DZRB3igl.js"),[]),meta:{_blog:{title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：数据权限体系设计与实现",author:"",date:"2020-01-01T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业级中后台应用的建设中，<strong>数据权限</strong>是保障信息安全、符合业务合规要求的核心能力，更是平衡系统安全性与业务灵活性的关键支点。它不仅要精准解决 “谁能看到什么数据” 的核心问题，更需兼顾系统的可维护性、可扩展性与用户体验。GoWind Admin（风行）作为开箱即用的企业级全栈中后台框架，内置<strong>多层次、细粒度、高可扩展的一体化数据权限体系</strong>，从租户全局隔离到动态策略维度全面覆盖，原生支持单租户 / 多租户 SaaS 部署，让企业级应用的权限管理从 “重复开发” 变为 “开箱即用”。</p>
<h2>一、数据权限的五大核心粒度层级</h2>`},title:"GoWind Admin｜风行 — 开箱即用的企业级全栈中后台框架：数据权限体系设计与实现"}}],["/posts/golang_concurrency_patterns_fanin_fanout.html",{loader:()=>r(()=>import("./golang_concurrency_patterns_fanin_fanout.html-BkTgTXOV.js"),[]),meta:{_blog:{title:"Golang 并发模式：扇入、扇出",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","设计模式"],excerpt:`
<p>个人喜爱 Golang 的最突出原因之一是：我们可以轻松构建高可用且非阻塞的程序。</p>
<p>在本系列文章中，我将尝试回忆 Golang 中可用的模式。我将采用每种模式，并详细讨论它们适合的位置以及如何有效地使用它们。</p>
<blockquote>
<p>什么是扇入扇出。这是一种将数据从多个流或从一个流汇聚到多个流或管道的单一数据流的方法。</p>
</blockquote>
<h2>generate函数</h2>
<p>为了讨论这个模式，我们首先需要一个数据源。这是一个可以用作数据源的数据生成器。</p>
<div class="language-go line-numbers-mode" data-highlighter="prismjs" data-ext="go"><pre><code><span class="line"><span class="token keyword">func</span> <span class="token function">generate</span><span class="token punctuation">(</span> data <span class="token builtin">string</span><span class="token punctuation">)</span> <span class="token operator">&lt;-</span><span class="token keyword">chan</span> <span class="token builtin">string</span><span class="token punctuation">{</span></span>
<span class="line">    channel <span class="token operator">:=</span> <span class="token function">make</span><span class="token punctuation">(</span><span class="token keyword">chan</span> <span class="token builtin">string</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">go</span> <span class="token keyword">func</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">        <span class="token keyword">for</span> <span class="token punctuation">{</span></span>
<span class="line">            channel <span class="token operator">&lt;-</span> data</span>
<span class="line">            time<span class="token punctuation">.</span><span class="token function">Sleep</span><span class="token punctuation">(</span>time<span class="token punctuation">.</span><span class="token function">Duration</span><span class="token punctuation">(</span><span class="token number">100</span><span class="token operator">*</span>time<span class="token punctuation">.</span>Millisecond<span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">return</span> channel</span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Golang 并发模式：扇入、扇出"}}],["/posts/golang_face_recognition.html",{loader:()=>r(()=>import("./golang_face_recognition.html-0z0xYxUO.js"),[]),meta:{_blog:{title:"Golang 人脸识别",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","人脸识别"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://www.agora.io/cn/community/blog-120-category-21736" target="_blank" rel="noopener noreferrer">手把手 Golang 实现静态图像与视频流人脸识别</a></li>
<li><a href="https://golangexample.com/golangren-lian-shi-bie/" target="_blank" rel="noopener noreferrer">Golang人脸识别</a></li>
</ul>`},title:"Golang 人脸识别"}}],["/posts/golang_module_manage.html",{loader:()=>r(()=>import("./golang_module_manage.html-fbm2cpM7.js"),[]),meta:{_blog:{title:"Golang模块版本管理",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang"],excerpt:`
<h2>GO模块版本号</h2>
<p>模块的开发人员使用模块版本号的每个部分来表示版本的稳定性和向后兼容性。对于每个新版本，模块的发布版本号具体反映了自上一版本以来模块更改的性质。</p>
<p>当您开发使用外部模块的代码时，您可以在考虑升级时使用版本号来了解外部模块的稳定性。当您开发自己的模块时，您的版本号将向其他开发人员表明您的模块的稳定性和向后兼容性。</p>
<p>发布的模块在语义版本控制模型中使用版本号发布，如下图所示：</p>
<p><img src="/assets/images/golang/version-number.png" alt="version-number"></p>`},title:"Golang模块版本管理"}}],["/posts/golang_mongodb_query_examples.html",{loader:()=>r(()=>import("./golang_mongodb_query_examples.html-BJ9BiApN.js"),[]),meta:{_blog:{title:"如何使用 Golang 查询 MongoDB",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","MongoDB"],excerpt:`
<h2>如何使用 Golang 连接 MongoDB</h2>
<p>连接 MongoDB 非常简单，只需连接 MongoDB 生成的 uri。</p>
<p>然后我们可以使用 <a href="https://pkg.go.dev/go.mongodb.org/mongo-driver/mongo#Client.Database" target="_blank" rel="noopener noreferrer">client.Database()</a> 函数来确保我们连接到正确的数据库。</p>
<div class="language-go line-numbers-mode" data-highlighter="prismjs" data-ext="go"><pre><code><span class="line"><span class="token keyword">package</span> main</span>
<span class="line"></span>
<span class="line"><span class="token keyword">import</span> <span class="token punctuation">(</span></span>
<span class="line">	<span class="token string">"context"</span></span>
<span class="line">	<span class="token string">"log"</span></span>
<span class="line">	<span class="token string">"time"</span></span>
<span class="line"></span>
<span class="line">	<span class="token string">"go.mongodb.org/mongo-driver/mongo"</span></span>
<span class="line">	<span class="token string">"go.mongodb.org/mongo-driver/mongo/options"</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">func</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">	ctx<span class="token punctuation">,</span> cancel <span class="token operator">:=</span> context<span class="token punctuation">.</span><span class="token function">WithTimeout</span><span class="token punctuation">(</span>context<span class="token punctuation">.</span><span class="token function">Background</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">10</span><span class="token operator">*</span>time<span class="token punctuation">.</span>Second<span class="token punctuation">)</span></span>
<span class="line">	<span class="token keyword">defer</span> <span class="token function">cancel</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">	client<span class="token punctuation">,</span> err <span class="token operator">:=</span> mongo<span class="token punctuation">.</span><span class="token function">Connect</span><span class="token punctuation">(</span>ctx<span class="token punctuation">,</span> options<span class="token punctuation">.</span><span class="token function">Client</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">ApplyURI</span><span class="token punctuation">(</span><span class="token string">"mongodb://localhost:27017"</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">	<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span></span>
<span class="line">		log<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span></span>
<span class="line">	<span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">	db <span class="token operator">:=</span> client<span class="token punctuation">.</span><span class="token function">Database</span><span class="token punctuation">(</span><span class="token string">"testdb"</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">	<span class="token comment">// disconnect the mongo client when main is completed</span></span>
<span class="line">	<span class="token keyword">defer</span> <span class="token keyword">func</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">		<span class="token keyword">if</span> err <span class="token operator">=</span> client<span class="token punctuation">.</span><span class="token function">Disconnect</span><span class="token punctuation">(</span>ctx<span class="token punctuation">)</span><span class="token punctuation">;</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span></span>
<span class="line">			<span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span></span>
<span class="line">		<span class="token punctuation">}</span></span>
<span class="line">	<span class="token punctuation">}</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"如何使用 Golang 查询 MongoDB"}}],["/posts/golang_out_param.html",{loader:()=>r(()=>import("./golang_out_param.html-Cu3yjMZ9.js"),[]),meta:{_blog:{title:"Golang在func中分配的变量通过参数传递出函数域之后变nil的问题",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang"],excerpt:`
<p>最近在Go上面碰到了一个传出参数的问题：</p>
<div class="language-go line-numbers-mode" data-highlighter="prismjs" data-ext="go"><pre><code><span class="line"><span class="token keyword">func</span> <span class="token function">testOutString</span><span class="token punctuation">(</span>out <span class="token operator">*</span><span class="token builtin">string</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">	<span class="token keyword">if</span> out <span class="token operator">==</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span></span>
<span class="line">		<span class="token comment">// str := "hellow"</span></span>
<span class="line">		<span class="token comment">// out = &amp;str</span></span>
<span class="line">		out <span class="token operator">=</span> <span class="token function">new</span><span class="token punctuation">(</span><span class="token builtin">string</span><span class="token punctuation">)</span></span>
<span class="line">	<span class="token punctuation">}</span></span>
<span class="line">	<span class="token operator">*</span>out <span class="token operator">=</span> <span class="token string">"hello"</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">func</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">	<span class="token keyword">var</span> str <span class="token operator">*</span><span class="token builtin">string</span></span>
<span class="line">	<span class="token function">testOutString</span><span class="token punctuation">(</span>str<span class="token punctuation">)</span></span>
<span class="line">	fmt<span class="token punctuation">.</span><span class="token function">Println</span><span class="token punctuation">(</span>str<span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Golang在func中分配的变量通过参数传递出函数域之后变nil的问题"}}],["/posts/golang_with_bazel.html",{loader:()=>r(()=>import("./golang_with_bazel.html-jOLLmePX.js"),[]),meta:{_blog:{title:"使用Bazel构建Golang程序",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Bazel"],excerpt:`
<p>在这篇简短的文章中，我们将介绍如何将 Golang 与 Bazel 构建系统结合使用。</p>
<p>具体来说，我们将讨论三个场景：</p>
<ol>
<li>从头开始一个 Golang 项目；</li>
<li>将一个现有的 Golang 项目转换为 Bazel 构建；</li>
<li>以及将一个第三方 Golang 项目引入到您的 Bazel 构建系统。</li>
</ol>
<h2>从头开始一个 Golang 项目</h2>
<p>让我们从将 Go 与 Bazel 结合使用的基础知识开始。</p>
<p>为此，我们需要从 <a href="https://github.com/bazelbuild/rules_go" target="_blank" rel="noopener noreferrer">https://github.com/bazelbuild/rules_go</a> 获取 Go 语言的官方构建规则。</p>`},title:"使用Bazel构建Golang程序"}}],["/posts/gowind-admin-go-vue-react-dev-practice.html",{loader:()=>r(()=>import("./gowind-admin-go-vue-react-dev-practice.html-U2rgmiFI.js"),[]),meta:{_blog:{title:"Go + Vue/React 全栈开发实践",author:"",date:"2026-05-25T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>在企业中后台开发场景中，长期存在两大痛点：臃肿单体项目难以横向拓展，纯微服务架构对中小型团队过重；同时团队技术栈不统一，Vue、React 技术偏好并存，提升项目统一搭建成本。为解决以上问题，我基于 Go 语言打造双模后端基座，并配套三套差异化前端模板，封装出开箱即用的全栈脚手架 <strong>GoWind Admin（风行）</strong>。</p>
<p>本文从架构设计、技术选型、底层原理、工程化脚本、落地体验等维度，完整分享整套脚手架的全站开发实践。</p>
<hr>
<h2>一、整体架构设计</h2>
<h3>1.1 设计理念：一套代码，两种部署模式</h3>
<p>后端基于 Kratos 微服务规范开发，创新性实现<strong>单体/微服务双模适配</strong>：既支持集群化微服务部署，满足大型业务拓展需求；也可直接编译为独立二进制文件，以单体模式运行。小团队可直接单体部署快速上线，后续业务增长无需重构，即可平滑拆分微服务。</p>`},title:"Go + Vue/React 全栈开发实践"}}],["/posts/gowind-admin-kratos-monorepo-lightweight-practice.html",{loader:()=>r(()=>import("./gowind-admin-kratos-monorepo-lightweight-practice.html-Bni2du6x.js"),[]),meta:{_blog:{title:"技术复盘：基于 GoWind Admin 实现 Kratos 框架单体轻量化落地",author:"",date:"2026-06-06T00:00:00.000Z",category:["GoWind风行"],tag:["Kratos","CRUD","GORM","Ent","Wire","Protobuf","GoWind"],excerpt:`
<p>在 Go 开发社区中，长期存在一个普遍认知误区：以 Kratos 为代表的微服务框架配置流程繁琐、工程模板冗余、上手门槛较高，仅适合大型分布式项目，用于中小单体业务属于大材小用。同时 Protobuf IDL、Wire 依赖注入等配套技术的学习成本，也让大量初学者、外包开发者望而却步。原生 Kratos 本身具备单体运行能力，但官方默认模板面向分布式场景设计，存在组件冗余、初始化流程繁杂、单体适配不友好等问题，直接用于单体项目改造成本较高。而 <strong>GoWind Admin 通过自研 Kratos-Bootstrap 封装层，重构原生框架的启动机制、组件组装逻辑、分层规范与工程工具体系</strong>，借鉴 Java Spring Boot 配置驱动的极简设计思想，实现了微服务框架的轻量化、标准化单体落地。本文将基于 GoWind Admin 原生架构，从架构革新、工具链工程化赋能、数据源拓展能力、渐进式架构演进四个维度，拆解其低门槛、高规范、可拓展的核心技术优势。</p>`},title:"技术复盘：基于 GoWind Admin 实现 Kratos 框架单体轻量化落地"}}],["/posts/gowind-admin-vue-crud-best-practice.html",{loader:()=>r(()=>import("./gowind-admin-vue-crud-best-practice.html-Cxs8YSJA.js"),[]),meta:{_blog:{title:"拒绝过度封装！GoWind Admin：基于Element Plus重塑中后台CRUD开发范式",author:"",date:"2026-05-28T00:00:00.000Z",category:["GoWind风行"],tag:["Vue3","GoWind"],excerpt:`
<h2>前言：为什么越来越多人厌倦传统Admin脚手架？</h2>
<p>在 Golang + Vue 中后台开发领域，成熟一体化脚手架早已成为企业项目开发的首选方案。标准化脚手架能够完成项目初始化、权限封装、基础页面搭建等重复性工作，大幅提升项目落地速度。但在实际业务迭代过程中，不少开发者都会遇到同一个普遍性痛点：<strong>部分脚手架过度封装底层组件，固化编码范式，变相约束开发者的编码自由度</strong>。</p>
<p>这类脚手架为了统一团队编码规范、降低入门门槛，对页面布局、请求逻辑、弹窗交互、表格渲染等底层能力做深层次封装。该方案对简单标准化CRUD页面十分友好，但适配复杂企业级业务时，弊端会逐步凸显：</p>`},title:"拒绝过度封装！GoWind Admin：基于Element Plus重塑中后台CRUD开发范式"}}],["/posts/gowind-backend-permission-architecture-vue3-react.html",{loader:()=>r(()=>import("./gowind-backend-permission-architecture-vue3-react.html-m3_vUeyJ.js"),[]),meta:{_blog:{title:"吃透后台权限系统：从架构设计到 Vue3/React 双框架完整落地",author:"",date:"2026-05-28T00:00:00.000Z",category:["GoWind风行"],tag:["React","Vue3","GoWind"],excerpt:`
<h2>前言</h2>
<p>权限模块是企业级中后台系统的基础设施，也是前端工程化进阶必备知识点。当前市面上绝大多数权限教程普遍存在两个痛点：仅讲解表层API调用，缺少顶层架构思维；Vue、React两套实现方案割裂，无法复用。</p>
<p>从工程化角度来讲，<strong>权限本质与UI框架无关</strong>。无论Vue3还是React，权限的数据模型、鉴权逻辑、执行链路完全一致。</p>
<p>本文立足于企业级项目标准，拆解通用权限架构，同时提供<strong>Vue3 + React</strong>双框架生产级落地代码，统一路由/菜单/页面/按钮四级权限，适配前端静态、后端动态两种模式，帮助开发者搭建标准化、可复用的权限体系。</p>`},title:"吃透后台权限系统：从架构设计到 Vue3/React 双框架完整落地"}}],["/posts/gowind-cms-core-bff-architecture.html",{loader:()=>r(()=>import("./gowind-cms-core-bff-architecture.html-BkLX4Wgb.js"),[]),meta:{_blog:{title:"单体项目如何“无感”演进微服务？GoWind的Core+BFF分层实践",author:"",date:"2026-05-18T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>很多技术团队的微服务改造都陷入两难：<strong>单体架构臃肿难维护，但全量拆微服务风险高、工期长、上线易崩</strong>。绝大多数从单体转型的开发者，都害怕“为了架构升级而重构”，导致业务停摆、Bug激增、迭代停滞。</p>
<p>行业内普遍存在一个误区：微服务 = 彻底拆分、全量重构、多服务乱堆砌。而 GoWind 风行 CMS 给出了一套<strong>低风险、无感演进</strong>的落地答案：<strong>不推翻单体、不一次性大重构，通过 Core 核心下沉 + 双 BFF 分层剥离，实现单体架构平滑、无感升级为企业级微服务内容中台</strong>。</p>
<p>本文结合 GoWind 真实架构实践，讲透单体项目如何零感知、低风险演进微服务，拆解 <strong>Core + Admin BFF + App BFF</strong> 分层架构的核心价值、底层通信原理、代码规范与落地优势，彻底解决单体转微服务的转型焦虑。</p>`},title:"单体项目如何“无感”演进微服务？GoWind的Core+BFF分层实践"}}],["/posts/gowind-headless-golang-enterprise-admin.html",{loader:()=>r(()=>import("./gowind-headless-golang-enterprise-admin.html-Dc-Ut6oJ.js"),[]),meta:{_blog:{title:"Headless 后端实践：基于Go的企业级多栈管理系统脚手架",author:"",date:"2026-05-31T00:00:00.000Z",category:["GoWind风行"],tag:["Vue3","React","Protobuf","GoWind"],excerpt:`
<h2>一、前言</h2>
<p>在企业级中后台系统、SaaS平台以及内部运维平台的开发过程中，架构选型直接决定项目的扩展性、维护成本与迭代效率。传统MVC单体架构长期存在视图与业务高度耦合、前端技术栈绑定僵化、无法适配多终端业务等痛点；而原生Headless架构虽解决了解耦问题，但仅提供基础API能力，团队仍需从零完成前端工程搭建、权限封装、页面开发，大幅抬高项目落地门槛。</p>
<p>基于此，行业内逐渐衍生出一种新型开发方案：<strong>纯Headless API服务 + 多套可选前端模板</strong>。该方案既坚守无头架构前后端解耦的核心特性，又通过预制主流技术栈前端模板，补齐纯无头架构落地效率低的短板。本文将详细拆解这套以Go语言为底层底座的企业级开发方案，从架构原理、技术构成、核心优势到实操教程，全方位解析该方案的应用价值。</p>`},title:"Headless 后端实践：基于Go的企业级多栈管理系统脚手架"}}],["/posts/gowind-unified-paradigm-standardized-admin-api.html",{loader:()=>r(()=>import("./gowind-unified-paradigm-standardized-admin-api.html-BnMUnfMi.js"),[]),meta:{_blog:{title:"统一范式：中后台Admin项目标准化API分层开发方案（Vue/React通用）",author:"",date:"2026-05-28T00:00:00.000Z",category:["GoWind风行"],tag:["Vue3","React","Protobuf","GoWind"],excerpt:`
<h2>前言</h2>
<p>在中后台Admin系统开发过程中，API层开发是所有业务功能的基石，用户列表、权限配置、字典管理、审计日志、文件上传等几乎所有后台业务，都离不开前后端接口的数据交互。</p>
<p>在传统的开发模式中，团队往往存在诸多痛点：接口调用方式混乱、数据缓存无统一方案、组件与非组件环境调用逻辑割裂、重复编写请求与TS类型、Vue与React技术栈开发规范不统一、新增业务模块无固定标准。不仅拉高新人上手成本，还极易产生冗余代码、隐性BUG，严重影响迭代效率。</p>
<p>为解决以上问题，我们基于<strong>Axios（底层请求）+ **<strong>TanStack Query</strong>（原React Query/Vue Query，异步状态管理）、TypeScript强类型约束，结合gRPC后端接口体系，设计了一套</strong>三层分层API架构**。该架构完美适配Vue、React双技术栈，统一中后台项目API开发规范，分离网络请求、缓存管理、业务逻辑、UI渲染的职责，实现类型全覆盖、调用方式标准化、业务开发轻量化，下文将完整介绍这套框架的设计理念、分层逻辑、使用方式与开发规范。</p>`},title:"统一范式：中后台Admin项目标准化API分层开发方案（Vue/React通用）"}}],["/posts/gowind_rushwind_isomorphic_architecture.html",{loader:()=>r(()=>import("./gowind_rushwind_isomorphic_architecture.html-C2vBmEa4.js"),[]),meta:{_blog:{title:"同一套架构，两种语言：GoWind 与 RushWind 让 Go/Rust 不必二选一",author:"",date:"2026-12-20T00:00:00.000Z",category:["架构设计"],tag:["Go","Rust","架构设计","中后台"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>选了 Go 之后还能换 Rust 吗（或者反过来）？</strong> 换语言之所以伤筋动骨，不在语法，而在语言周围长出来的东西——契约链、分层约定、鉴权、租户、审计、运维形状、前端对接，全要随语言重来一遍。本文记录另一条路：同一套平台架构做了两个语言实现，Go 版 <a href="https://gitee.com/tx7do/go-wind-admin" target="_blank" rel="noopener noreferrer">GoWind Admin</a> 与 Rust 版 <a href="https://gitee.com/tx7do/rushwind-admin" target="_blank" rel="noopener noreferrer">RushWind Admin</a>。两个仓的契约树与三套前端字节级同步，查询语义有算子矩阵钉住，线上行为有 Go/Rust 双栈差分台架逐字节比对。同构不是修辞，是同步脚本、清单门和 CI 台架维持出来的工程事实。</p>
</blockquote>`},title:"同一套架构，两种语言：GoWind 与 RushWind 让 Go/Rust 不必二选一"}}],["/posts/headless_cms.html",{loader:()=>r(()=>import("./headless_cms.html-DzYrB-7D.js"),[]),meta:{_blog:{title:"无头内容管理系统 Headless CMS",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Headless CMS"],excerpt:`
<h2>什么是 Headless CMS？</h2>
<p>Headless CMS 是一种 <strong>内容管理系统（Content Management System）</strong>，它将<code>【头部Head】表示层（内容呈现的地方）</code>与【身体Body】<code>后端（内容管理的地方）</code>分离开来。即，把表示层和后端信息层分离开了。</p>
<p>这样，我们可以根据需要在 Web、移动和数字媒体平台上重复使用和重新混合内容。您甚至可以在印刷品中重复使用您的内容。</p>
<p>与格式无关的内容为所有参与者（作者、开发人员和用户）提供了变革性的体验。</p>`},title:"无头内容管理系统 Headless CMS"}}],["/posts/how_to_compile_cpp_to_wasm.html",{loader:()=>r(()=>import("./how_to_compile_cpp_to_wasm.html-Cs5LOPtZ.js"),[]),meta:{_blog:{title:"怎样把C++代码编译成WASM",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","WASM"],excerpt:`
`},title:"怎样把C++代码编译成WASM"}}],["/posts/how_to_complie_and_install_extension_in_postgresql_containor.html",{loader:()=>r(()=>import("./how_to_complie_and_install_extension_in_postgresql_containor.html-U7WPNZQ8.js"),[]),meta:{_blog:{title:"怎样编译PostgreSQL扩展并安装到容器中去",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker","PostgreSQL"],excerpt:`
<p>通常PostgreSQL容器当中会内置一些扩展，一般存放在：<code>/usr/lib/postgresql/{PostgreSQL版本号}/lib</code>，扩展的实体都是<code>.so</code>文件，如果容器当中存在着扩展的so文件，那么就可以顺利的通过SQL语句进行安装，否则，则不能够顺利的安装，这时候，就需要编译扩展并拷贝进容器。</p>
<p>https://yum.postgresql.org/repopackages/</p>
`},title:"怎样编译PostgreSQL扩展并安装到容器中去"}}],["/posts/how_to_dockerize_a_go_application.html",{loader:()=>r(()=>import("./how_to_dockerize_a_go_application.html-B5JvynOM.js"),[]),meta:{_blog:{title:"如何 Docker 化一个 GO 应用程序",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker","Go"],excerpt:`
<p>使用 Golang，可以构建小到简单的可执行工具大到完整的 Web 服务器的任何东西。为了交付应用程序，使用 Docker 是首选，它允许我们创建一个包含项目运行所需的一切的自包含环境。值得一提的是，Docker 命令行界面本身也是使用 GO 所开发。</p>
<h2>为任何 GO 应用程序编写 Docker 镜像</h2>
<p>通常，从一个尽可能小且具有所需基本依赖项的基本镜像开始，是一个好主意。alpine 镜像通常是一个可靠的选择，因为它们仅包含操作系统所需的最低限度。</p>
<p>所以，我们可以这样写 <code>Dockerfile</code>：</p>
<div class="language-docker line-numbers-mode" data-highlighter="prismjs" data-ext="docker"><pre><code><span class="line"><span class="token instruction"><span class="token keyword">FROM</span> golang:alpine3.15</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"如何 Docker 化一个 GO 应用程序"}}],["/posts/how_to_generate_rand_seed_for_golang.html",{loader:()=>r(()=>import("./how_to_generate_rand_seed_for_golang.html-uVvBpVI1.js"),[]),meta:{_blog:{title:"怎样在Go语言中生成随机种子",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","随机种子"],excerpt:`
<h2>time.Now().UnixNano</h2>
<p>这是用的最多的，但是，也是安全隐患最大的方法。</p>
<p>从表面上看go的时间方法最大精度到纳秒，但是好像其实并不能到达的绝对的纳秒精度。</p>
<p>测试结果很不好，碰撞很高。</p>
<div class="language-go line-numbers-mode" data-highlighter="prismjs" data-ext="go"><pre><code><span class="line"><span class="token keyword">import</span> <span class="token string">"time"</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">func</span> <span class="token function">TestSeedNanoTime</span><span class="token punctuation">(</span>t <span class="token operator">*</span>testing<span class="token punctuation">.</span>T<span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">	<span class="token keyword">var</span> seeds <span class="token operator">=</span> <span class="token function">make</span><span class="token punctuation">(</span><span class="token keyword">map</span><span class="token punctuation">[</span><span class="token builtin">int64</span><span class="token punctuation">]</span><span class="token builtin">bool</span><span class="token punctuation">)</span></span>
<span class="line">	<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> <span class="token number">100000</span><span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span></span>
<span class="line">		seed <span class="token operator">:=</span> time<span class="token punctuation">.</span><span class="token function">Now</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">UnixNano</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">		seeds<span class="token punctuation">[</span>seed<span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">true</span></span>
<span class="line">		fmt<span class="token punctuation">.</span><span class="token function">Println</span><span class="token punctuation">(</span>seed<span class="token punctuation">)</span></span>
<span class="line">	<span class="token punctuation">}</span></span>
<span class="line">	fmt<span class="token punctuation">.</span><span class="token function">Println</span><span class="token punctuation">(</span><span class="token function">len</span><span class="token punctuation">(</span>seeds<span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"怎样在Go语言中生成随机种子"}}],["/posts/how_to_install_flutter_on_macos.html",{loader:()=>r(()=>import("./how_to_install_flutter_on_macos.html-WvB8LAGN.js"),[]),meta:{_blog:{title:"如何在MacOS下安装Flutter开发环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter","MacOS"],excerpt:`
<p>通过Google推出的Flutter framework，我们可以更为方便的开发跨平台APP，开发出来的APP能够在iOS、Android、Web、macOS、Windows和Linux上都可以执行。</p>
<p>在开发 Flutter App 之前，我们必须要先准备好开发环境，下面我将介绍如何在Mac环境下从零开始Flutter App的开发环境。</p>
<ul>
<li>安装Xcode；</li>
<li>安装Android Studio；</li>
<li>安装VS Code；</li>
<li>安装CocoaPods；</li>
</ul>
<h2>安装Xcode</h2>`},title:"如何在MacOS下安装Flutter开发环境"}}],["/posts/how_to_install_gcc_on_ubuntu.html",{loader:()=>r(()=>import("./how_to_install_gcc_on_ubuntu.html-BPEYLug6.js"),[]),meta:{_blog:{title:"怎样在Ubuntu下面安装GCC",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Ubuntu","GCC"],excerpt:`
<h2>获取系统版本信息</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">lsb_release <span class="token parameter variable">-a</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"怎样在Ubuntu下面安装GCC"}}],["/posts/how_to_install_godot_4_on_a_mac.html",{loader:()=>r(()=>import("./how_to_install_godot_4_on_a_mac.html-DNIE2OEL.js"),[]),meta:{_blog:{title:"怎样在MacOS下安装游戏引擎Godot 4",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["MacOS","Godot"],excerpt:`
<p>在本文中，我将向您展示如何在 Mac 上安装Godot 4 游戏引擎。</p>
<p>在MacOS下面有两种安装途径可供使用：</p>
<ol>
<li>Godot官网下载软件包安装；</li>
<li>brew安装。</li>
</ol>
<h2>1. Godot官网下载软件包安装</h2>
<h3>步骤 1. 安装 .Net SDK（可选）</h3>
<p>Godot从4.0版本开始支持C#作为其脚本语言。</p>
<p>如果您希望能够使用 C# 编写和构建 Godot 项目，则需要先安装 .Net SDK。</p>
<p>从微软官方下载页面下载并安装：<a href="https://dotnet.microsoft.com/zh-cn/download" target="_blank" rel="noopener noreferrer">https://dotnet.microsoft.com/zh-cn/download</a></p>`},title:"怎样在MacOS下安装游戏引擎Godot 4"}}],["/posts/how_to_install_llvm_on_ubuntu.html",{loader:()=>r(()=>import("./how_to_install_llvm_on_ubuntu.html-DxBcpUcv.js"),[]),meta:{_blog:{title:"怎样在Ubuntu下面安装Clang",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Ubuntu","Clang"],excerpt:`
<p>LLVM项目是一个模块化的、可重用的编译器和工具链集合。尽管它的名字-LLVM与传统虚拟机（low level virtual machine）名字相似。但“LLVM”这个名字本身不是一个缩略词，它就是这个项目的全称。所以，不要再把LLVM叫做low level virtual machine。</p>
<p>LLVM开始于伊利诺斯大学的一个研究项目。目的是提供一个现代的、基于SSA的、能够支持任意静态和动态编译的编程语言的编译策略。此后，LLVM成长为伞项目下的一个子项目。其中许多是被广泛用于各种各样的商业生产和开源代码项目以及学术研究中。LLVM项目源码采用“Apache 2.0许可协议”。</p>`},title:"怎样在Ubuntu下面安装Clang"}}],["/posts/how_to_install_mysql_driver_in_superset_docker_container.html",{loader:()=>r(()=>import("./how_to_install_mysql_driver_in_superset_docker_container.html-JumV2qAc.js"),[]),meta:{_blog:{title:"如何在 Superset Docker 容器中安装 MySQL 驱动",author:"",date:"2026-04-09T00:00:00.000Z",category:["运维技术"],tag:["Docker","Superset"],excerpt:`
<p>Apache Superset 是一款功能强大的开源数据挖掘与可视化平台，支持多种数据源连接、自定义仪表盘和细粒度权限控制，广泛应用于数据运维与分析场景。由于
Superset 官方 Docker 镜像未默认集成 MySQL 驱动，在实际运维中，需手动安装驱动才能实现与 MySQL 数据库的正常连接。本文将详细介绍两种
Docker 部署方式（Docker run 和 Docker Compose）下，MySQL 驱动的完整安装流程，同时兼顾 Apache Doris
驱动安装（适配多数据源需求），并提供数据库配置方法和常见注意事项。</p>
<h2>一、前置说明</h2>
<p>可能是因为MySQL是使用的GPL协议，所以Superset官方镜像中未包含MySQL驱动，需要手动安装。</p>`},title:"如何在 Superset Docker 容器中安装 MySQL 驱动"}}],["/posts/how_to_install_opencv_on_centos7.html",{loader:()=>r(()=>import("./how_to_install_opencv_on_centos7.html-BApYQAbP.js"),[]),meta:{_blog:{title:"如何在 CentOS 7 上安装 OpenCV",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["CentOS","OpenCV"],excerpt:`
<h2>第 1 步：安装 OpenCV 的依赖项</h2>
<p>使用以下命令安装编译 OpenCV 所需的所有依赖项：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">yum groupinstall <span class="token string">"Development Tools"</span> <span class="token parameter variable">-y</span></span>
<span class="line"></span>
<span class="line">yum <span class="token function">install</span> cmake3 gcc gtk2-devel numpy pkconfig <span class="token parameter variable">-y</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"如何在 CentOS 7 上安装 OpenCV"}}],["/posts/how_to_make_drip_bag_coffee.html",{loader:()=>r(()=>import("./how_to_make_drip_bag_coffee.html-DYRgN9sb.js"),[]),meta:{_blog:{title:"沖咖啡｜咖啡掛耳包更好喝貼士",author:"",date:"2020-01-01T00:00:00.000Z",category:["健康养生"],tag:["咖啡"],excerpt:`
<p>平日冲咖啡挂耳包/滤挂式咖啡时，如果把挂耳包直接挂在杯边，有可能会挂耳会滑落。UCC分享能将挂耳包固定在原位的简单方法。</p>
<h2>冲咖啡挂耳包正确步骤▼▼</h2>
<p><img src="https://tx7do.github.io/assets/images/coffee/how_to_make_drip_bag_coffee_step_1.jpg" alt="冲咖啡挂耳包正确步骤▼▼"></p>
<h3>1. 先将咖啡挂耳包向下轻甩2至3下，让咖啡粉沉底。</h3>
<p><img src="https://tx7do.github.io/assets/images/coffee/how_to_make_drip_bag_coffee_step_2.jpg" alt="先将咖啡挂耳包向下轻甩2至3下，让咖啡粉沉底。"></p>`},title:"沖咖啡｜咖啡掛耳包更好喝貼士"}}],["/posts/how_to_publish_android_app_to_google_play.html",{loader:()=>r(()=>import("./how_to_publish_android_app_to_google_play.html-BVaJK1Ra.js"),[]),meta:{_blog:{title:"如何发布Android APP到Google Play",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Android","Google Play"],excerpt:`
<h2>生成签名</h2>
<p>在项目的android目录下执行以下命令：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">keytool  <span class="token parameter variable">-genkey</span> <span class="token parameter variable">-v</span> <span class="token parameter variable">-keystore</span> ./app_key.jks <span class="token parameter variable">-keyalg</span> RSA <span class="token parameter variable">-keysize</span> <span class="token number">4096</span> <span class="token parameter variable">-validity</span> <span class="token number">10000</span> <span class="token parameter variable">-alias</span> flutter_key</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"如何发布Android APP到Google Play"}}],["/posts/how_to_unpack_unitywebdata1_0_in_unity_webgl_games.html",{loader:()=>r(()=>import("./how_to_unpack_unitywebdata1_0_in_unity_webgl_games.html-DARaOteL.js"),[]),meta:{_blog:{title:"如何解压Unity WebGL游戏的UnityWebData1.0资源包",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Unity WebGL"],excerpt:`
<h2>什么是 UnityWebData</h2>
<p>UnityWebData 文件是在 WebGL 游戏中与 WebAssembly 文件一起加载和使用的文件，主要是组合所有资产(Asset)、资源(Resource)和元数据(Meta)文件的文件。</p>
<p><img src="/assets/images/unity/unity_webdata_file_struct_image.png" alt="UnityWebData"></p>
<h2>UnityWebData的结构体</h2>
<p>本节介绍基于UnityWebData1.0的二进制文件的结构进行介绍。</p>
<p>需要注意：int值必须以Little Endian方式读取。</p>`},title:"如何解压Unity WebGL游戏的UnityWebData1.0资源包"}}],["/posts/how_to_use_dexie_with_typescript.html",{loader:()=>r(()=>import("./how_to_use_dexie_with_typescript.html-bo4Aam8n.js"),[]),meta:{_blog:{title:"使用Dexie操作前端数据库IndexedDB 教程",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Dexie","IndexedDB"],excerpt:`
<p>Dexie.js 是对前端本地数据库 IndexedDB 的 API 进行封装的轻量级库，它简化了 IndexedDB 复杂的原生操作，提供了更简洁、直观的语法，便于开发者快速实现前端本地数据的持久化存储。</p>
<h2>一、为什么选择 IndexedDB？</h2>
<p>前端常见的本地存储方案（Cookie、LocalStorage、SessionStorage）均存在存储容量限制，无法满足大数据量的存储需求。IndexedDB 作为浏览器原生的本地数据库，具备大容量存储优势，具体对比如下：</p>
<ul>
<li>Cookie：存储容量不超过 4KB，主要用于存储会话标识等少量信息；</li>
<li>LocalStorage：存储容量介于 2.5MB ~ 10MB 之间，仅支持字符串存储；</li>
<li>SessionStorage：存储容量与 LocalStorage 相当，但仅在当前会话有效，页面关闭后数据丢失；</li>
<li>IndexedDB：存储容量不低于 250MB，支持占用本地磁盘空间的 50%，可存储大量结构化数据，支持事务、索引等数据库核心特性。</li>
</ul>`},title:"使用Dexie操作前端数据库IndexedDB 教程"}}],["/posts/how_to_use_make_golang_app_in_windows.html",{loader:()=>r(()=>import("./how_to_use_make_golang_app_in_windows.html-Chn-O3Vx.js"),[]),meta:{_blog:{title:"怎么样在Windows下使用Make编译Golang程序",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Make"],excerpt:`
<p>GNU的Make是一个又古老又强大的构建工具，在我们的开发当中用得普遍。就Makefile的语法而言也不算复杂，没有特别复杂的需求的话，很容易就上手了，维护起来也容易，拿Make来做程序构建是一个好主意。</p>
<p>更复杂一点的项目构建可以选择Google的<a href="https://bazel.build/" target="_blank" rel="noopener noreferrer">Bazel</a>，但是通常的项目(至少70%-80%的项目)都没有这么复杂的需求。</p>
<p>在Unix、Linux、BSD、macOS等xNix下面使用Make是很方便的，很自然的，因为是出厂自带。</p>`},title:"怎么样在Windows下使用Make编译Golang程序"}}],["/posts/htop_desc.html",{loader:()=>r(()=>import("./htop_desc.html-DlwqGC02.js"),[]),meta:{_blog:{title:"你一定用过htop，但你有看懂每个选项吗？",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["htop"],excerpt:`
<p><img src="/assets/images/htop/main.webp" alt="main.webp"></p>
<p>身为一个工程师，不管你写的是前端、后端、全端还是什么端，一定多少用过htop，就算真的没用过也会听同事说过。htop 是一个process manager，他可以让你看到执行中的process、系统资源的使用量，也可以让你轻松kill 掉任何一个process，总之，你想得到的功能统统都有～</p>
<p>虽然，大家都说htop 很好用，但许多人打开htop 也只看得懂CPU、Mem、PID、Command 这些简单的选项，对于Load average、NI、State、SHR 就没那么熟悉。</p>`},title:"你一定用过htop，但你有看懂每个选项吗？"}}],["/posts/im_system_design.html",{loader:()=>r(()=>import("./im_system_design.html-C0s9sLQE.js"),[]),meta:{_blog:{title:"大群组IM设计",author:"",date:"2020-01-01T00:00:00.000Z",category:["架构设计"],tag:["IM"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://www.infoq.cn/article/the-road-of-the-growth-weixin-background" target="_blank" rel="noopener noreferrer">从无到有：微信后台系统的演进之路</a></li>
<li><a href="https://doc.yunxin.163.com/messaging-enhanced/guide/TY3MzM1ODg?platform=web" target="_blank" rel="noopener noreferrer">网易云信 - 超大群概述</a></li>
<li><a href="https://cloud.tencent.com/developer/article/1869748" target="_blank" rel="noopener noreferrer">IM技术分享：万人群聊消息投递方案的思考和实践</a></li>
<li><a href="http://www.52im.net/thread-1230-1-1.html" target="_blank" rel="noopener noreferrer">现代IM系统中聊天消息的同步和存储方案探讨</a></li>
</ul>`},title:"大群组IM设计"}}],["/posts/install_extensions_in_postgres_docker_container.html",{loader:()=>r(()=>import("./install_extensions_in_postgres_docker_container.html-CuMU4gbr.js"),[]),meta:{_blog:{title:"在 Postgres Docker 容器中安装扩展",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Postgresql","Docker"],excerpt:`
<p>最近，我想使用 Fluent 迁移器来为我的 postgres 数据库做种，该数据库作为 Docker 容器运行。我基本上有一个表 User，它有一个需要自动生成的 UUID 类型的主键。</p>
<p>我的迁移代码如下所示。</p>
<div class="language-csharp line-numbers-mode" data-highlighter="prismjs" data-ext="cs"><pre><code><span class="line">Create<span class="token punctuation">.</span><span class="token function">Table</span><span class="token punctuation">(</span>User<span class="token punctuation">.</span>TABLE_NAME<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">WithColumn</span><span class="token punctuation">(</span><span class="token string">"id"</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">AsGuid</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">NotNullable</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">WithDefaultValue</span><span class="token punctuation">(</span>SystemMethods<span class="token punctuation">.</span>NewGuid<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">PrimaryKey</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">WithColumn</span><span class="token punctuation">(</span><span class="token string">"username"</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">AsString</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">NotNullable</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">.</span><span class="token function">WithColumn</span><span class="token punctuation">(</span><span class="token string">"password"</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">AsString</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">NotNullable</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"在 Postgres Docker 容器中安装扩展"}}],["/posts/install_mattermost_using_docker_compose.html",{loader:()=>r(()=>import("./install_mattermost_using_docker_compose.html-BZcoXtgB.js"),[]),meta:{_blog:{title:"使用 Docker Compose 安装 Mattermost",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Mattermost","Docker"],excerpt:`
<p>本文适合那些正在寻找使用 Docker Compose 安装 Mattermost 的详细且简单的指南的人。</p>
<p><a href="https://mattermost.com/" target="_blank" rel="noopener noreferrer">Mattermost</a>是一种开源、可自托管的在线聊天服务，具有文件共享、搜索和集成功能。它被设计为组织和公司的内部聊天工具，主要将自己定位为 Slack 和 Microsoft Teams 的开源替代品。</p>
<p>💾您可以在<a href="https://github.com/heyValdemar/mattermost-traefik-letsencrypt-docker-compose" target="_blank" rel="noopener noreferrer">GitHub</a>上找到本指南中使用的存储库。</p>`},title:"使用 Docker Compose 安装 Mattermost"}}],["/posts/install_qt_ide.html",{loader:()=>r(()=>import("./install_qt_ide.html-B6JYRuwu.js"),[]),meta:{_blog:{title:"安装QT开发环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Qt"],excerpt:`
<p>Qt（发音同 “cute”）是一套跨平台的 C++ 应用程序开发框架，由挪威公司 Trolltech（后被诺基亚、Digia 收购，现为 The Qt Company）开发，核心目标是让开发者用 “一次编写，到处运行”（Write Once, Run Everywhere）的方式，高效开发出在不同平台上（Windows、Linux、macOS、Android、iOS、嵌入式系统等）具有一致功能和体验的应用程序。</p>
<p>官方下载网址：<a href="http://download.qt.io/" target="_blank" rel="noopener noreferrer">http://download.qt.io/</a></p>`},title:"安装QT开发环境"}}],["/posts/interesting_english_abbreviations.html",{loader:()=>r(()=>import("./interesting_english_abbreviations.html-DkUH5PL8.js"),[]),meta:{_blog:{title:"「TL;DR = 太长了，懒得看」：几个很实用，你却不一定知道的网络英文缩写",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["TL;DR"],excerpt:`
<h2>OTP = One True Pairing = 天生一對</h2>
<p>用来表示你认为是天生一对的两个角色。</p>
<p>ex.</p>
<ul>
<li>The Weeknd and Bella Hadid are my OTP. （The Weekend 和Bella Hadid 是我心目中的天生一对。）</li>
</ul>
<h2>DFTBA = Don’t Forget To Be Awesome = 记得要棒棒的！</h2>
<p>通常用在与朋友道别的时候。平常我们可能会祝愿对方有个美好的一天，但比较熟的朋友之间说DFTBA 反而有种戏谑趣味感。</p>
<p>ex.</p>`},title:"「TL;DR = 太长了，懒得看」：几个很实用，你却不一定知道的网络英文缩写"}}],["/posts/iot_and_homekit.html",{loader:()=>r(()=>import("./iot_and_homekit.html-CbIkeejY.js"),[]),meta:{_blog:{title:"使用 Swift 和 HomeKit 释放物联网和家庭自动化的力量",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["Swift"],excerpt:`
<p><strong>IoT（物联网）</strong> 是指由物理设备、车辆、家用电器和其他嵌入电子设备、软件、传感器和连接功能的物品组成的互连网络，使这些对象能够连接和交换数据。</p>
<p><strong>HomeKit</strong> 是Apple 的家庭自动化框架，为智能家居设备之间的通信提供了通用平台。它使开发人员能够轻松创建可以从中央位置控制智能家居设备（例如灯、锁、恒温器等）的应用程序。</p>
<p><strong>Swift</strong> 是 Apple Inc. 为 iOS、iPadOS、macOS、watchOS 和 tvOS 开发的一种功能强大的开源编程语言。 Swift 广泛用于为 Apple 平台开发应用程序，并已成为许多开发人员的首选语言。</p>`},title:"使用 Swift 和 HomeKit 释放物联网和家庭自动化的力量"}}],["/posts/javascript_repleace_function.html",{loader:()=>r(()=>import("./javascript_repleace_function.html-BFAA_ihs.js"),[]),meta:{_blog:{title:"Javascript弃用方法的替换方法",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Javascript"],excerpt:`
<p><code>substr</code>替换成<code>slice</code>；</p>
`},title:"Javascript弃用方法的替换方法"}}],["/posts/jetbrains_ide_shortcuts.html",{loader:()=>r(()=>import("./jetbrains_ide_shortcuts.html-CSuXoQlj.js"),[]),meta:{_blog:{title:"",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["JetBrains","IDE"],excerpt:`<h2>JetBrains IDE 基本快捷键</h2>
<hr>
<h3>导航快捷键</h3>
<table>
<thead>
<tr>
<th>快捷键</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Tab</kbd>（^ <kbd>Tab</kbd>）</td>
<td>切换标签页（还要进行此选择，效率差些）</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>E</kbd>（⌘ E）</td>
<td>查看最近打开的文件</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd>+<kbd>B</kbd> 或 <kbd>Ctrl</kbd>+单击 （⌘ B 或 ⌘ + 单击）</td>
<td>立即跳转到符号的定义</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>B</kbd></td>
<td>立即跳转到符号的实现</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>T</kbd> （⇧ ⌘ T）</td>
<td>跳转至测试</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>F7</kbd> （⌘ ⌥ F7）</td>
<td>显示用例</td>
</tr>
<tr>
<td><kbd>Shift</kbd> + <kbd>Shift</kbd>（⇧⇧）</td>
<td>快速查找任意内容</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>A</kbd></td>
<td>快速查找并使用编辑器所有功能（必记)</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>N</kbd> （⌘ O）</td>
<td>快速查找类</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd> （⌘ ⇧ O）</td>
<td>通过文件名快速查找工程内的文件（必记）</td>
</tr>
<tr>
<td><kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>N</kbd> （⌘ ⇧ ⌥ O）</td>
<td>通过一个字符快速查找位置（必记）</td>
</tr>
</tbody>
</table>`},title:""}}],["/posts/js_ts_async_await_use_filereader.html",{loader:()=>r(()=>import("./js_ts_async_await_use_filereader.html-Dqbh-PrJ.js"),[]),meta:{_blog:{title:"Javascript和Typescript下如何通过 async/await 优雅地使用 FileReader",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Javascript","Typescript"],excerpt:`
<p><code>FileReader</code>的使用机会很多，但是它是异步的，因此很容易出现回调地狱。</p>
<p>我们可以使用async/await特性，它允许我们以同步的方式调用异步代码。</p>
<h2>封装成方法</h2>
<div class="language-javascript line-numbers-mode" data-highlighter="prismjs" data-ext="js"><pre><code><span class="line"><span class="token keyword">export</span> <span class="token keyword">async</span> <span class="token keyword">function</span> <span class="token function">readTextFile</span><span class="token punctuation">(</span><span class="token parameter"><span class="token literal-property property">file</span><span class="token operator">:</span> File</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">const</span> reader <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FileReader</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    reader<span class="token punctuation">.</span><span class="token function">readAsText</span><span class="token punctuation">(</span>file<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token keyword">return</span> <span class="token keyword">new</span> <span class="token class-name">Promise</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token parameter">resolve<span class="token punctuation">,</span> reject</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token punctuation">{</span></span>
<span class="line">        reader<span class="token punctuation">.</span><span class="token function-variable function">onload</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token function">resolve</span><span class="token punctuation">(</span>reader<span class="token punctuation">.</span>result<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">        reader<span class="token punctuation">.</span><span class="token function-variable function">onerror</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token function">reject</span><span class="token punctuation">(</span>reader<span class="token punctuation">.</span>error<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">export</span> <span class="token keyword">async</span> <span class="token keyword">function</span> <span class="token function">readBinaryFile</span><span class="token punctuation">(</span><span class="token parameter"><span class="token literal-property property">file</span><span class="token operator">:</span> File</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">const</span> reader <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FileReader</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    reader<span class="token punctuation">.</span><span class="token function">readAsArrayBuffer</span><span class="token punctuation">(</span>file<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token keyword">return</span> <span class="token keyword">new</span> <span class="token class-name">Promise</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token parameter">resolve<span class="token punctuation">,</span> reject</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token punctuation">{</span></span>
<span class="line">        reader<span class="token punctuation">.</span><span class="token function-variable function">onload</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token function">resolve</span><span class="token punctuation">(</span>reader<span class="token punctuation">.</span>result<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">        reader<span class="token punctuation">.</span><span class="token function-variable function">onerror</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token function">reject</span><span class="token punctuation">(</span>reader<span class="token punctuation">.</span>error<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">export</span> <span class="token keyword">async</span> <span class="token keyword">function</span> <span class="token function">readAsText</span><span class="token punctuation">(</span><span class="token parameter"><span class="token literal-property property">file</span><span class="token operator">:</span> File</span><span class="token punctuation">)</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token keyword">const</span> reader <span class="token operator">=</span> <span class="token keyword">new</span> <span class="token class-name">FileReader</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    reader<span class="token punctuation">.</span><span class="token function">readAsText</span><span class="token punctuation">(</span>file<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token keyword">return</span> <span class="token keyword">new</span> <span class="token class-name">Promise</span><span class="token punctuation">(</span><span class="token punctuation">(</span><span class="token parameter">resolve<span class="token punctuation">,</span> reject</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token punctuation">{</span></span>
<span class="line">        reader<span class="token punctuation">.</span><span class="token function-variable function">onload</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token function">resolve</span><span class="token punctuation">(</span>reader<span class="token punctuation">.</span>result<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">        reader<span class="token punctuation">.</span><span class="token function-variable function">onerror</span> <span class="token operator">=</span> <span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">=&gt;</span> <span class="token function">reject</span><span class="token punctuation">(</span>reader<span class="token punctuation">.</span>error<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Javascript和Typescript下如何通过 async/await 优雅地使用 FileReader"}}],["/posts/kratos_api_design_guide.html",{loader:()=>r(()=>import("./kratos_api_design_guide.html-B-fVMftC.js"),[]),meta:{_blog:{title:"Kratos微服务框架API工程化指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>Kratos的RPC默认使用的是<a href="https://github.com/grpc/grpc" target="_blank" rel="noopener noreferrer">gRPC</a>，与此同时我们还可以通过gRPC的<a href="https://github.com/grpc-ecosystem/grpc-gateway" target="_blank" rel="noopener noreferrer">grpc-gateway</a>功能对RESTfull进行支持。这样，我们就可以同时支持gRPC和REST了。而这一切Kratos都已经封装好，无需知道底层的一切，用就好了。</p>`},title:"Kratos微服务框架API工程化指南"}}],["/posts/kratos_asynq.html",{loader:()=>r(()=>import("./kratos_asynq.html-DgSADhQ6.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用分布式计划任务队列Asynq",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p><strong>任务队列（Task Queue）</strong> 一般用于跨线程或跨计算机分配工作的一种机制。其本质是生产者消费者模型，生产者发送任务到消息队列，消费者负责处理任务。</p>
<p>任务队列的输入是称为<code>任务(Task)</code>的工作单元。专用的工作进程不断监视任务队列以查找要执行的新工作。</p>
<p>在Golang语言里面，我们有像<a href="https://github.com/hibiken/asynq" target="_blank" rel="noopener noreferrer">Asynq</a>和<a href="https://github.com/RichardKnop/machinery" target="_blank" rel="noopener noreferrer">Machinery</a>这样的类似于<code>Celery</code>的分布式任务队列。</p>`},title:"Golang微服务框架Kratos应用分布式计划任务队列Asynq"}}],["/posts/kratos_auth_authz.html",{loader:()=>r(()=>import("./kratos_auth_authz.html-CVvjaGPs.js"),[]),meta:{_blog:{title:"Kratos微服务框架下的认证和鉴权",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>从单体应用迁移到微服务架构，虽能收获松耦合、可扩展等诸多优势，但也引入了新的安全挑战。微服务通过开放 API 实现服务间通信，与单体应用相比：​</p>
<ul>
<li>攻击面显著扩大：每个独立服务都需单独保障安全性，风险点呈指数级增加​</li>
<li>通信安全性要求更高：API 调用不仅要验证身份，还需保障传输安全与可用性​</li>
</ul>
<p>因此，微服务架构需要一套与单体应用截然不同的安全解决方案，核心聚焦于认证（Authentication） 与鉴权（Authorization） 两大核心能力。</p>
<h2>一、认证与鉴权的核心区别​</h2>
<p><img src="/assets/images/authn_vs_authz.jpg" alt="认证和授权的区别"></p>`},title:"Kratos微服务框架下的认证和鉴权"}}],["/posts/kratos_bazel_build_guide.html",{loader:()=>r(()=>import("./kratos_bazel_build_guide.html-DOPeI_mV.js"),[]),meta:{_blog:{title:"使用Bazel构建你的Kratos微服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>Kratos是一个微服务框架，既然是微服务，那么一个工程下肯定会存在不少的服务，一个服务就是一个二进制可执行程序，那么我们将会面对一个问题：如何去构建（Build）这些服务程序。这件事情，通常都交由构建系统去做。我们能够选择的构建系统有很多：Make、CMake、Bazel……那么，我们又该如何选择一个构建系统呢？</p>
<p>项目结构简单，服务少，我们完全可以使用Make来进行构建。要学会使用Make，您需要学会使用Makefile来编写构建脚本，如果整个构建只是组织一些简单的编译命令，那还好，学习和使用都会是简单轻松的事情。</p>
<p>但是，理想很丰满，现实很骨感。在实际的工程实践中，一切都会朝着复杂的方向发展。服务的数量肯定不会少，工程的组织结构也肯定不会简单，那么，构建也就会变得相应的复杂起来，需要编写大量的Makefile，Makefile的复杂度也越来越大了。另外还有，构建环境的搭建问题，持续集成的问题，自动构建的问题，构建时间变长的问题……抱歉，面对这样复杂的工程环境，Make难以满足我们的需求。</p>`},title:"使用Bazel构建你的Kratos微服务"}}],["/posts/kratos_casbin.html",{loader:()=>r(()=>import("./kratos_casbin.html-D2Rv8VYK.js"),[]),meta:{_blog:{title:"Kratos微服务框架实现权鉴 - Casbin",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>Casbin（<a href="https://github.com/casbin/casbin" target="_blank" rel="noopener noreferrer">https://github.com/casbin/casbin</a>）是一套访问控制开源库，致力于帮助复杂系统解决权限管理的难题。同时也是一个国产开源项目。Casbin采用了元模型的设计思想，既支持ACL（访问控制列表），RBAC（基于角色访问控制），ABAC（基于属性访问控制）等经典的访问控制模型，也支持用户按照自身需求灵活定义权限。Casbin已经被Intel、IBM、腾讯云、VMware、RedHat、T-Mobile等公司开源使用，被Cisco、Verizon等公司闭源使用。具体详见Casbin主页（<a href="https://casbin.org/" target="_blank" rel="noopener noreferrer">https://casbin.org/</a>）。</p>`},title:"Kratos微服务框架实现权鉴 - Casbin"}}],["/posts/kratos_cfg.html",{loader:()=>r(()=>import("./kratos_cfg.html-DMj1ke6J.js"),[]),meta:{_blog:{title:"Kratos 微服务轻松对接 CFG 日志系统",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<ul>
<li><a href="https://clickhouse.com/" target="_blank" rel="noopener noreferrer">ClickHouse</a></li>
<li><a href="https://fluentbit.io/" target="_blank" rel="noopener noreferrer">Fluent Bit</a></li>
<li><a href="https://grafana.com/" target="_blank" rel="noopener noreferrer">Grafana</a></li>
</ul>`},title:"Kratos 微服务轻松对接 CFG 日志系统"}}],["/posts/kratos_cms.html",{loader:()=>r(()=>import("./kratos_cms.html-C1llHReK.js"),[]),meta:{_blog:{title:"跟我一起用Golang微服务框架实现一个CMS系统",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>微服务，是一种分布式软件架构。采用了分而治之的方法去解决复杂的应用问题。我们可以把复杂的系统拆解成不同的服务，并使之可以方便的进行横向扩容，提升整个系统的负载。</p>
<p>任何一个系统，它都需要一个管理系统，即便是使用微服务的架构也是需要的。在本文里，我们将使用<a href="https://www.bilibili.com/" target="_blank" rel="noopener noreferrer">B站</a>开源的<a href="https://go.dev/" target="_blank" rel="noopener noreferrer">Golang</a>语言微服务框架<a href="https://go-kratos.dev/en/" target="_blank" rel="noopener noreferrer">Kratos</a>去实现一个最简单的CMS：博客系统。</p>`},title:"跟我一起用Golang微服务框架实现一个CMS系统"}}],["/posts/kratos_cqrs.html",{loader:()=>r(()=>import("./kratos_cqrs.html-CXcsDpV8.js"),[]),meta:{_blog:{title:"Kratos微服务框架下实现CQRS架构模式",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p><strong>命令查询的责任分离Command Query Responsibility Segregation</strong> 通常被简化为 <strong>命令查询分离</strong>，即读写分离。</p>
<p>在特定的场景下，它可以提供更好的性能。但是，在强一致性方面，它并不能够保证。而且，还会带来认知负担。所以，实际运用上，需要谨慎。</p>
<h2>什么是 CQRS</h2>
<p>这个概念出自于 <strong>命令与查询分离（CQS, Command Query Separation）</strong>，出自于1987 年 Bertrand Meyer 的 《面向对象软件构造》(Object-Oriented Software Construction)一书，其原始概念是我们可以把对象操作分为：命令（Command）和 查询（Query）两种形式。</p>`},title:"Kratos微服务框架下实现CQRS架构模式"}}],["/posts/kratos_efk.html",{loader:()=>r(()=>import("./kratos_efk.html-OOc5j-xq.js"),[]),meta:{_blog:{title:"Kratos微服务轻松对接EFK日志系统",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>在早期的单体服务时代，如果想要在生产环境中通过日志去定位业务逻辑的Bug或者性能问题，那么我们需要让运维人员逐个远程登入服务器，逐个服务实例去查询日志文件，这样排查问题的效率是相当的低，当线上发生了紧急状况的时候，人都要急死，却又无法有效率的排查出问题所在，更不用说解决问题。</p>
<p>而在微服务时代，服务实例部署在不同的物理机上，各个微服务的日志也被分散储存在不同的物理机上。当服务集群足够大，成百上千，甚至上万，此时再使用上述的传统方式查阅日志，那已经是不可完成的任务。因此，我们需要集中化管理分布式系统中的日志，其中有开源的组件如Syslog，用于将所有服务器上的所有服务的日志进行收集、汇总。</p>`},title:"Kratos微服务轻松对接EFK日志系统"}}],["/posts/kratos_faq.html",{loader:()=>r(()=>import("./kratos_faq.html-BJOSLBI7.js"),[]),meta:{_blog:{title:"Kratos微服务框架常见问题解答",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>为什么Protobuf定义成int64，转成json之后却变成了string类型？</h2>
<p>比如说，定义了一个proto文件</p>
<div class="language-protobuf line-numbers-mode" data-highlighter="prismjs" data-ext="protobuf"><pre><code><span class="line"><span class="token keyword">message</span> <span class="token class-name">PartyMusicSearchItem</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token builtin">string</span> name <span class="token operator">=</span> <span class="token number">1</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token builtin">int32</span>  fileSize <span class="token operator">=</span> <span class="token number">2</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token builtin">string</span> author <span class="token operator">=</span> <span class="token number">3</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token builtin">string</span> musicId <span class="token operator">=</span> <span class="token number">4</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token builtin">int32</span> type <span class="token operator">=</span> <span class="token number">6</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token builtin">int64</span> createdAt <span class="token operator">=</span> <span class="token number">7</span><span class="token punctuation">;</span></span>
<span class="line">    <span class="token builtin">int64</span> lastTime <span class="token operator">=</span> <span class="token number">8</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Kratos微服务框架常见问题解答"}}],["/posts/kratos_field_mask.html",{loader:()=>r(()=>import("./kratos_field_mask.html-WRkXWtum.js"),[]),meta:{_blog:{title:"Kratos 下使用 Protobuf FieldMask 完全指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>当我们使用 gRPC 进行跨服务通讯时，调用方往往只需要响应中的部分字段 —— 冗余字段不仅会增加网络传输成本，更可能触发不必要的下游依赖调用（比如为了返回一个非核心字段，需要额外调用 2 个服务）。​</p>
<p>在微服务场景中，这种「无效计算 + 无效传输」的开销会被放大：一次 RPC 级联 3~5 个下游是常态，而响应体中 60% 以上的字段可能都是调用方不需要的。​</p>
<p>此时，我们需要一种「字段按需筛选」机制：</p>
<ul>
<li><code>GraphQL</code> 用「字段选择器」实现​</li>
<li><code>JSON:API</code> 用「稀疏字段集」实现​</li>
<li>而 gRPC 生态中，<code>Protobuf FieldMask</code> 是标准且高效的解决方案。</li>
</ul>`},title:"Kratos 下使用 Protobuf FieldMask 完全指南"}}],["/posts/kratos_friend_dtm.html",{loader:()=>r(()=>import("./kratos_friend_dtm.html-oGwWkjhr.js"),[]),meta:{_blog:{title:"Golang微服框架Kratos与它的小伙伴系列 - 分布式事务框架 - DTM",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>在 GO 语言生态中，<strong>DTM（Distributed Transaction Manager）</strong>
是一个开源的分布式事务管理服务，专门用于解决微服务架构下分布式事务的一致性问题。它以轻量、易用、高性能为特点，支持多种分布式事务模式，是
GO 语言开发者在处理跨服务数据一致性时的常用工具。</p>
<h2>DTM 的核心功能与特点</h2>
<h3>1. 支持多种事务模式</h3>
<p>DTM 针对不同业务场景，实现了主流的分布式事务协议，包括：</p>
<ul>
<li><strong>TCC（Try-Confirm-Cancel）</strong>：适用于核心业务场景，通过拆分业务为 “<code>尝试</code>”、“<code>确认</code>”、“<code>取消</code>” 三个阶段，保证最终一致性。</li>
<li><strong>SAGA</strong>：适用于长事务场景，将分布式事务拆分为多个本地事务步骤，每个步骤对应一个补偿操作，若某步失败则执行反向补偿。</li>
<li><strong>本地消息表（Local Message Table）</strong>：基于消息的异步确认机制，通过本地事务与消息发送的原子性，确保跨服务操作的最终一致。</li>
<li><strong>事务消息</strong>：结合消息队列实现，通过 “半消息”、“确认发送”、“消费确认” 等机制，保证消息可靠投递与业务操作的一致性。</li>
<li><strong>XA</strong>：基于数据库的 XA 协议（如 MySQL 的 XA 事务），适用于对强一致性要求高且支持 XA 协议的数据库场景。</li>
</ul>`},title:"Golang微服框架Kratos与它的小伙伴系列 - 分布式事务框架 - DTM"}}],["/posts/kratos_friend_ent.html",{loader:()=>r(()=>import("./kratos_friend_ent.html-DLjiqwLf.js"),[]),meta:{_blog:{title:"Golang微服框架Kratos与它的小伙伴系列 - ORM框架 - Ent",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是ORM？</h2>
<p>面向对象编程和关系型数据库，都是目前最流行的技术，但是它们的模型是不一样的。</p>
<p>面向对象编程把所有实体看成对象（object），关系型数据库则是采用实体之间的关系（relation）连接数据。很早就有人提出，关系也可以用对象表达，这样的话，就能使用面向对象编程，来操作关系型数据库。</p>
<p>简单说，ORM 就是通过实例对象的语法，完成关系型数据库的操作的技术，是"对象-关系映射"（Object/Relational Mapping） 的缩写。</p>
<p>ORM 把数据库映射成对象。</p>
<ul>
<li>数据库的表（table） --&gt; 类（class）</li>
<li>记录（record，行数据）--&gt; 对象（object）</li>
<li>字段（field）--&gt; 对象的属性（attribute）</li>
</ul>`},title:"Golang微服框架Kratos与它的小伙伴系列 - ORM框架 - Ent"}}],["/posts/kratos_friend_gorm.html",{loader:()=>r(()=>import("./kratos_friend_gorm.html-Dx60ViED.js"),[]),meta:{_blog:{title:"Golang微服框架Kratos与它的小伙伴系列 - ORM框架 - GORM",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是ORM？</h2>
<p>面向对象编程和关系型数据库，都是目前最流行的技术，但是它们的模型是不一样的。</p>
<p>面向对象编程把所有实体看成对象（object），关系型数据库则是采用实体之间的关系（relation）连接数据。很早就有人提出，关系也可以用对象表达，这样的话，就能使用面向对象编程，来操作关系型数据库。</p>
<p>简单说，ORM 就是通过实例对象的语法，完成关系型数据库的操作的技术，是"对象-关系映射"（Object/Relational Mapping） 的缩写。</p>
<p>ORM 把数据库映射成对象。</p>
<ul>
<li>数据库的表（table） --&gt; 类（class）</li>
<li>记录（record，行数据）--&gt; 对象（object）</li>
<li>字段（field）--&gt; 对象的属性（attribute）</li>
</ul>`},title:"Golang微服框架Kratos与它的小伙伴系列 - ORM框架 - GORM"}}],["/posts/kratos_friend_wire.html",{loader:()=>r(()=>import("./kratos_friend_wire.html-B_F4ReZH.js"),[]),meta:{_blog:{title:"Kratos微服务与它的小伙伴系列 - 依赖注入库 - Wire",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是依赖注入？</h2>
<p>依赖注入 (Dependency Injection，缩写为 DI)，是一种软件设计模式，也是实现控制反转(Inversion of Control)的其中一种技术。这种模式能让一个物件接收它所依赖的其他物件。“依赖”是指接收方所需的对象。“注入”是指将“依赖”传递给接收方的过程。在“注入”之后，接收方才会调用该“依赖”。此模式确保了任何想要使用给定服务的物件不需要知道如何建立这些服务。取而代之的是，连接收方物件（像是 client）也不知道它存在的外部代码（注入器）提供接收方所需的服务。</p>
<p>依赖注入涉及四个概念：</p>
<ol>
<li>服务：任何类，提供了有用功能。</li>
<li>客户：使用服务的类。</li>
<li>接口：客户不应该知道服务实现的细节，只需要知道服务的名称和 API。</li>
<li>注入器：Injector，也称 assembler、container、provider 或 factory。负责把服务引入给客户。
依赖注入把对象构建与对象注入分开。因此创建对象的 new 关键字也可消失了。</li>
</ol>`},title:"Kratos微服务与它的小伙伴系列 - 依赖注入库 - Wire"}}],["/posts/kratos_graphql.html",{loader:()=>r(()=>import("./kratos_graphql.html-3KGbcMUS.js"),[]),meta:{_blog:{title:"golang微服务框架Kratos实现GraphQL服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>GraphQL 是一种用于应用编程接口（API）的查询语言和服务器端运行时，它可以使客户端准确地获得所需的数据，没有任何冗余。</p>
<p>GraphQL 由 Facebook 开发，并于 2012 年首次应用于移动应用。GraphQL 规范于 2015 年实现开源。现在，它受 GraphQL 基金会监管。</p>
<h2>GraphQL有什么用？</h2>
<p>GraphQL 旨在让 API 变得快速、灵活并且为开发人员提供便利。它甚至可以部署在名为 GraphiQL 的集成开发环境（IDE）中。作为 REST 的替代方案，GraphQL 允许开发人员构建相应的请求，从而通过单个 API 调用从多个数据源中提取数据。</p>`},title:"golang微服务框架Kratos实现GraphQL服务"}}],["/posts/kratos_hotpot.html",{loader:()=>r(()=>import("./kratos_hotpot.html-BgxqjKEH.js"),[]),meta:{_blog:{title:"Kratos 大乱炖 —— 整合其他Web框架：Gin、FastHttp、Hertz",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>Kratos默认的RPC框架使用的是gRPC，支持REST和protobuf两种通讯协议。其API都是使用protobuf定义的，REST协议是通过<a href="https://github.com/grpc-ecosystem/grpc-gateway" target="_blank" rel="noopener noreferrer">grpc-gateway</a>转译实现的。使用protobuf定义API是具有极大优点的，具有很强的可读性、可维护性，以及工程性。工程再大，人员再多，也不会乱。</p>
<p>一切看起来都是很美好的。那么，问题来了，我们现在使用的是其他的Web框架，迁移就会有成本，有风险，不可能一下子就把历史存在的代码一口气转换过来到Kratos框架。那我可以在Kratos中整合其他的Web框架做过渡吗？答案是：可以的。Kratos是基于的插件化设计，万物皆可插。</p>`},title:"Kratos 大乱炖 —— 整合其他Web框架：Gin、FastHttp、Hertz"}}],["/posts/kratos_hptimer_cron.html",{loader:()=>r(()=>import("./kratos_hptimer_cron.html-Dy8ErOxS.js"),[]),meta:{_blog:{title:"Kratos 生态双定时器中间件：高精度 hptimer 与标准 cron 选型与实践",author:"",date:"2026-05-17T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>前言</h2>
<p>在基于 Go 语言的 Kratos 微服务架构开发中，定时任务是<strong>后台数据清理、报表统计、消息推送、心跳检测、超时管控</strong>等业务场景的基础能力。</p>
<p>kratos-transport 生态内置了两款定位互补、风格统一的定时器中间件：</p>
<ul>
<li>
<p><code>hptimer</code>：<strong>毫秒级高精度定时器</strong></p>
</li>
<li>
<p><code>cron</code>：<strong>标准秒级周期定时器</strong></p>
</li>
</ul>
<p>二者均遵循 Kratos <code>transport.Server</code> 标准规范，无缝适配框架生命周期，同时覆盖<strong>毫秒级高频调度</strong>与<strong>秒级常规周期任务</strong>两大场景。本文完整解析设计原理、特性差异、代码实践、性能表现与业务选型。</p>`},title:"Kratos 生态双定时器中间件：高精度 hptimer 与标准 cron 选型与实践"}}],["/posts/kratos_iot_realtime_map.html",{loader:()=>r(()=>import("./kratos_iot_realtime_map.html-Cl3uGQyk.js"),[]),meta:{_blog:{title:"Kratos微服务框架物联网IoT实战：设备实时地图",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>IoT，也就是物联网，万物互联，在未来肯定是一个热点——实际上，现在物联网已经很热了。</p>
<p>那好，既然这一块这么有前途。那我们就来学习怎么开发物联网系统吧。可是，作为一个小白，两眼一抹黑：我想学，可是我该如何开始？这玩意儿到底该咋整呢？</p>
<p>于是，我各种找资料，各种学习——此处省略一亿个字，其中的艰辛，其中的曲折，总之就是：说来都是泪，欲哭却无声——总算是有了基础的认知，有了一个模糊的方向。我知道了物联网设备通讯协议MQTT、CoAP、LwM2M，知道了微服务，知道了MQ，知道了Websocket，知道了REST，知道了gRPC……有了这些认知，看起来可以开始做技术选型了。</p>`},title:"Kratos微服务框架物联网IoT实战：设备实时地图"}}],["/posts/kratos_kafka.html",{loader:()=>r(()=>import("./kratos_kafka.html-C8c5r7bD.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用Kafka消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是Kafka？怎样在微服务框架Kratos当中应用Kafka进行业务开发。</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。</p>`},title:"Golang微服务框架Kratos应用Kafka消息队列"}}],["/posts/kratos_kcp.html",{loader:()=>r(()=>import("./kratos_kcp.html-D430H1Uv.js"),[]),meta:{_blog:{title:"Kratos KCP 传输中间件：游戏开发低延迟网络通信实战指南",author:"",date:"2026-05-17T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>前言</h2>
<p>在多人在线游戏开发场景中，网络质量是决定玩家体验的核心命脉。无论是 FPS、MOBA 类帧同步重度游戏，还是棋牌、休闲对战类轻量实时游戏，都对网络通信有着<strong>低延迟、抗丢包、高实时、高可靠</strong>的严苛要求。</p>
<p>传统 TCP 协议基于拥塞优先的设计理念，重传机制保守、延迟累积严重，在 4G/5G 波动、Wi-Fi 干扰等弱网环境下极易出现卡顿、瞬移、技能延迟等问题；而原生 UDP 虽延迟极低，但完全不保障数据可靠性，无法承载游戏指令、帧同步数据、玩家状态等核心业务数据。</p>
<p><strong>KCP 协议</strong>作为基于 UDP 实现的可靠快速传输协议，完美平衡了低延迟与数据可靠性，是目前游戏实时通信的行业最优方案之一。而 <strong>kratos-transport KCP 中间件</strong> 基于标准 KCP 协议深度封装，完整适配 Kratos 微服务生态，提供开箱即用的服务端、客户端、会话管理能力，大幅降低 Go 语言游戏服务器的网络层开发成本。</p>`},title:"Kratos KCP 传输中间件：游戏开发低延迟网络通信实战指南"}}],["/posts/kratos_machinery.html",{loader:()=>r(()=>import("./kratos_machinery.html-BTf5b5-3.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用分布式任务队列Machinery",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p><strong>任务队列（Task Queue）</strong> 一般用于跨线程或跨计算机分配工作的一种机制。其本质是生产者消费者模型，生产者发送任务到消息队列，消费者负责处理任务。</p>
<p>任务队列的输入是称为<code>任务(Task)</code>的工作单元。专用的工作进程不断监视任务队列以查找要执行的新工作。</p>
<p>在Golang语言里面，我们有像<a href="https://github.com/hibiken/asynq" target="_blank" rel="noopener noreferrer">Asynq</a>和<a href="https://github.com/RichardKnop/machinery" target="_blank" rel="noopener noreferrer">Machinery</a>这样的类似于<code>Celery</code>的分布式任务队列。</p>`},title:"Golang微服务框架Kratos应用分布式任务队列Machinery"}}],["/posts/kratos_mcp.html",{loader:()=>r(()=>import("./kratos_mcp.html-eg7yQA8w.js"),[]),meta:{_blog:{title:"基于 Go-Kratos 与 MCP 的推荐服务实战指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>在微服务与多模块协同场景下，实现服务间的标准化通信与流程调度是核心挑战。本文聚焦 <code>go-kratos-mcp-demo</code> 项目，讲解如何基于
<code>Go-Kratos</code> 框架与 <code>MCP</code>（模块化协同协议）构建可扩展的推荐服务，涵盖服务契约设计（proto）、模块化流程编排、召回/过滤/排序等关键模块的实现与测试，并展示实战部署与可观测性方案。</p>
<h2>技术基石：Go-Kratos 与 MCP 的协同架构</h2>
<p>项目技术选型围绕 “模块化协同” 核心需求展开，<code>Go-Kratos</code> 与 <code>MCP</code> 构成架构的两大支柱，形成 “框架赋能 + 协议规范” 的协同模式：</p>`},title:"基于 Go-Kratos 与 MCP 的推荐服务实战指南"}}],["/posts/kratos_monolith_architecture.html",{loader:()=>r(()=>import("./kratos_monolith_architecture.html-BTGXlGGA.js"),[]),meta:{_blog:{title:"Golang微服务框架居然可以开发单体应用？—— Kratos单体架构实践",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>TL;DR</h2>
<p>微服务框架也是可以用于开发单体架构(monolith architecture)的应用。并且，单体应用也是最小的、最原始的、最初的项目状态，经过渐进式的开发演进，单体应用能够逐步的演变成微服务架构，并且不断的细分服务粒度。微服务框架开发的单体架构应用，既然是一个最小化的实施，那么它只需要使用到微服务框架最小的技术，也就意味着它只需要用到微服务框架最少的知识点，拿它来学习微服务框架是极佳的。</p>
<p>本文将围绕着一个我写的demo项目：<a href="https://gitee.com/tx7do/kratos-monolithic-demo" target="_blank" rel="noopener noreferrer">kratos-monolithic-demo</a>开展，它既是一个微服务框架Kratos的最小化实践，也是一个工程化实践的完全体。从中你可以学习到：</p>`},title:"Golang微服务框架居然可以开发单体应用？—— Kratos单体架构实践"}}],["/posts/kratos_mq.html",{loader:()=>r(()=>import("./kratos_mq.html-DeM3-RWU.js"),[]),meta:{_blog:{title:"golang微服务框架Kratos实现消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是消息队列</h2>
<p>MQ就是消息队列，是Message Queue的缩写。消息队列是一种通信方式。消息的本质就是一种数据结构。因为MQ把项目中的消息集中式的处理和存储，所以MQ主要有解耦，并发，和削峰的功能。</p>
<h2>为什么要使用消息队列</h2>
<h3>1. 异步</h3>
<p>通常的微服务实现里面，都是通过RPC进行微服务之间的相互调用，这是同步的。如果消息队列的话，可以实现异步的调用。至于异步有啥好处呢，主要是为了削峰。</p>
<h3>2. 削峰</h3>
<p>同步的调用会带来一个问题：瞬时流量。客户的调用同步接口节奏，你是无法把控的，流量将会是忽高忽低的，猛的来一波，搞不好系统就崩了溃了。</p>`},title:"golang微服务框架Kratos实现消息队列"}}],["/posts/kratos_mqtt.html",{loader:()=>r(()=>import("./kratos_mqtt.html-Dmtgh6ib.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用MQTT消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是MQTT？怎样在微服务框架Kratos当中应用MQTT进行业务开发。</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。</p>`},title:"Golang微服务框架Kratos应用MQTT消息队列"}}],["/posts/kratos_mtls.html",{loader:()=>r(()=>import("./kratos_mtls.html-DRIda8Cw.js"),[]),meta:{_blog:{title:"Kratos微服务框架下的TLS单向和双向认证",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是SSL</h2>
<p><strong>SSL（安全套接字层）</strong> 及其后继者 <strong>TLS（传输层安全性）</strong> 是用于在联网计算机之间建立经过身份验证和加密的链接的协议。 尽管SSL协议已随着以下版本的发布而被弃用 TLS 1.0，在1999年，将这些相关技术称为“ SSL”或“ SSL /TLS。” 最新版本是 TLS 1.3，定义于 <a href="https://tools.ietf.org/html/rfc8446" target="_blank" rel="noopener noreferrer">RFC 8446</a> （八月2018）。</p>`},title:"Kratos微服务框架下的TLS单向和双向认证"}}],["/posts/kratos_nats.html",{loader:()=>r(()=>import("./kratos_nats.html-BrsaKr8F.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用NATS消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是NATS</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。</p>
<p>消息中间件是指利用高效可靠的消息传递机制进行与平台无关的数据交流，并基于数据通信来进行分布式系统的构建。</p>`},title:"Golang微服务框架Kratos应用NATS消息队列"}}],["/posts/kratos_nsq.html",{loader:()=>r(()=>import("./kratos_nsq.html-DD0SDU-O.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用NSQ消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是NSQ？怎样在微服务框架Kratos当中应用NSQ进行业务开发。</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。
消息中间件是指利用高效可靠的消息传递机制进行与平台无关的数据交流，并基于数据通信来进行分布式系统的构建。</p>`},title:"Golang微服务框架Kratos应用NSQ消息队列"}}],["/posts/kratos_opa.html",{loader:()=>r(()=>import("./kratos_opa.html-BPzxNSTx.js"),[]),meta:{_blog:{title:"Kratos微服务框架实现权鉴 - OPA",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p><a href="https://www.openpolicyagent.org/" target="_blank" rel="noopener noreferrer">Open Policy Agent</a>，官方简称OPA，旨在统一不同技术和系统的策略执行。今天，OPA 被科技行业内的巨头们所使用。例如，Netflix 使用 OPA 来控制对其内部 API 资源的访问。Chef 用它来为他们的终端用户产品提供 IAM 功能。此外，许多其他公司，如 Cloudflare、Pinterest 等，都使用 OPA 在他们的平台上执行策略（如 Kubernetes 集群）。</p>
<p>OPA 最初是由 Styra 公司在 2016 年创建并开源的项目，目前该公司的主要产品就是提供可视化策略控制及策略执行的可视化 Dashboard 服务的。</p>`},title:"Kratos微服务框架实现权鉴 - OPA"}}],["/posts/kratos_pulsar.html",{loader:()=>r(()=>import("./kratos_pulsar.html-DfRN_aYT.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用Pulsar消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是Pulsar？怎样在微服务框架Kratos当中应用Pulsar进行业务开发。</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。</p>`},title:"Golang微服务框架Kratos应用Pulsar消息队列"}}],["/posts/kratos_rabbitmq.html",{loader:()=>r(()=>import("./kratos_rabbitmq.html-DVbJ64Zg.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用RabbitMQ消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是RabbitMQ？怎样在微服务框架Kratos当中应用RabbitMQ进行业务开发。</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。</p>`},title:"Golang微服务框架Kratos应用RabbitMQ消息队列"}}],["/posts/kratos_rocketmq.html",{loader:()=>r(()=>import("./kratos_rocketmq.html-Dvr3U8uR.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos应用RocketMQ消息队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>消息队列是一种异步的服务间通信方式，适用于无服务器和微服务架构。消息在被处理和删除之前一直存储在队列上。每条消息仅可被一位用户处理一次。消息队列可被用于分离重量级处理、缓冲或批处理工作以及缓解高峰期工作负载。</p>
<p>消息队列是大型分布式系统不可缺少的中间件，也是高并发系统的基石中间件，所以掌握好消息队列MQ就变得极其重要。</p>
<p>在本文当中，您将了解到：什么是消息队列？什么是RocketMQ？怎样在微服务框架Kratos当中应用RocketMQ进行业务开发。</p>
<h2>什么是消息队列</h2>
<p>消息队列（Message Queue，简称MQ）指保存消息的一个容器，其实本质就是一个保存数据的队列。</p>`},title:"Golang微服务框架Kratos应用RocketMQ消息队列"}}],["/posts/kratos_server_run_as_daemon.html",{loader:()=>r(()=>import("./kratos_server_run_as_daemon.html-DRQUw9Rl.js"),[]),meta:{_blog:{title:"将Kratos微服务程序运行为Linux守护进程",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>supervisor</h2>
<h3>安装supervisor</h3>
<p>Centos：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token comment"># 先安装 EPEL</span></span>
<span class="line">yum <span class="token function">install</span> <span class="token parameter variable">-y</span> epel-release</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 安装supervisor</span></span>
<span class="line"><span class="token function">sudo</span> yum <span class="token parameter variable">-y</span> <span class="token function">install</span> supervisor</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 设置为开机启动</span></span>
<span class="line"><span class="token function">sudo</span> systemctl <span class="token builtin class-name">enable</span> supervisord</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 启动进程</span></span>
<span class="line"><span class="token function">sudo</span> systemctl start supervisord</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"将Kratos微服务程序运行为Linux守护进程"}}],["/posts/kratos_signalr.html",{loader:()=>r(()=>import("./kratos_signalr.html-Be_5zW-g.js"),[]),meta:{_blog:{title:"Golang微服务框架kratos实现SignalR服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>基于 SignalR 可以实现客户端和服务器之间进行即时通信。</p>
<p>适合 SignalR 的应用场景：</p>
<p>需要从服务器进行高频率更新的应用。 示例包括游戏、社交网络、投票、拍卖、地图和 GPS 应用。
仪表板和监视应用。
协作应用。 协作应用的示例包括白板应用和团队会议软件。
需要通知的应用。 社交网络、电子邮件、聊天、游戏、旅行警报和很多其他应用都需使用通知。</p>
<p>SignalR 自动选择服务器和客户端能力范围内的最佳传输方法，如WebSockets、Server-Sent Events、长轮询。Hub 是一种高级管道，允许客户端和服务器相互调用方法。 SignalR 自动处理跨计算机边界的调度，并允许客户端调用服务器上的方法，反之亦然。SignalR 提供两个内置协议：基于 JSON 的文本协议和基于 MessagePack 的二进制协议。</p>`},title:"Golang微服务框架kratos实现SignalR服务"}}],["/posts/kratos_socketio.html",{loader:()=>r(()=>import("./kratos_socketio.html-B26aQijC.js"),[]),meta:{_blog:{title:"Golang微服务框架kratos实现Socket.IO服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>Socket.IO 是一个面向实时 web 应用的 实时通讯库。它使得服务器和客户端之间实时双向的通信成为可能。底层使用EngineIO。SocketIO的的客户端使用Engine.IO-Client，服务端使用Engine.IO实现。</p>
<p>Socket.IO 主要使用WebSocket协议。但是如果需要的话，Socket.IO 可以回退到几种其它方法，例如Adobe Flash Sockets，JSONP拉取，或是传统的AJAX拉取，并且在同时提供完全相同的接口。尽管它可以被用作WebSocket的包装库，它还是提供了许多其它功能，比如广播至多个套接字，存储与不同客户有关的数据，和异步IO操作。</p>`},title:"Golang微服务框架kratos实现Socket.IO服务"}}],["/posts/kratos_sse.html",{loader:()=>r(()=>import("./kratos_sse.html-B1KXwpFO.js"),[]),meta:{_blog:{title:"Golang微服务框架kratos实现SSE服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>我也是最近才知道SSE的，问了下周围的人，发现知道的人也着实不多的。我是怎么知道SSE的呢？我看了下OpenAI的API，有一个Stream模式，就是使用的SSE实现的。说白了，这就是一个HTTP长连接通过服务端持续发送数据到前端的协议。在网络不稳定的情况下，它比Websocket要更好。</p>
<h2>什么是SSE</h2>
<p>Server-Sent Events（简称 SSE）</p>
<p>严格地说，HTTP 协议无法做到服务器主动推送信息。但是，有一种变通方法，就是服务器向客户端声明，接下来要发送的是流信息（streaming）。</p>
<p>也就是说，发送的不是一次性的数据包，而是一个数据流，会连续不断地发送过来。这时，客户端不会关闭连接，会一直等着服务器发过来的新的数据流，视频播放就是这样的例子。本质上，这种通信就是以流信息的方式，完成一次用时很长的下载。</p>`},title:"Golang微服务框架kratos实现SSE服务"}}],["/posts/kratos_swagger_ui.html",{loader:()=>r(()=>import("./kratos_swagger_ui.html-uXuopXe8.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos轻松集成并使用Swagger UI",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>在我们的开发当中，调试接口，测试接口，提供接口文档给前端，那都是非常频繁的工作内容。</p>
<p>那么，我们需要用什么方法和工具来实施这些工作内容呢？</p>
<p>Swagger，或者说OpenAPI。</p>
<p>下面先让我们了解一下下什么是Swagger，什么是OpenAPI。</p>
<h2>什么是 OpenAPI</h2>
<p>OpenAPI 是编写 RESTful API 的全球标准。它是一种规范，使得全球开发人员可以标准化 API 的设计，并在从头开始编写 REST API 时遵守所有安全、版本控制、错误处理和其他最佳实践。不仅仅是从头开始，即使现有的 API 也可以进行微调以符合全球标准。</p>`},title:"Golang微服务框架Kratos轻松集成并使用Swagger UI"}}],["/posts/kratos_task_queue.html",{loader:()=>r(()=>import("./kratos_task_queue.html-5FpByFRP.js"),[]),meta:{_blog:{title:"golang微服务框架Kratos实现分布式任务队列",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p><strong>任务队列（Task Queue）</strong> 一般用于跨线程或跨计算机分配工作的一种机制。其本质是生产者消费者模型，生产者发送任务到消息队列，消费者负责处理任务。</p>
<p>任务队列的输入是称为<code>任务(Task)</code>的工作单元。专用的工作进程不断监视任务队列以查找要执行的新工作。</p>
<p>在Golang语言里面，我们有像<a href="https://github.com/hibiken/asynq" target="_blank" rel="noopener noreferrer">Asynq</a>和<a href="https://github.com/RichardKnop/machinery" target="_blank" rel="noopener noreferrer">Machinery</a>这样的类似于<code>Celery</code>的分布式任务队列。</p>`},title:"golang微服务框架Kratos实现分布式任务队列"}}],["/posts/kratos_thrift.html",{loader:()=>r(()=>import("./kratos_thrift.html-BcClIaQf.js"),[]),meta:{_blog:{title:"Golang微服务框架Kratos实现Thrift服务",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是Thrift</h2>
<p>Thrift是Facebook于2007年开发的跨语言的rpc服框架，提供多语言的编译功能，并提供多种服务器工作模式；用户通过Thrift的IDL（接口定义语言）来描述接口函数及数据类型，然后通过Thrift的编译环境生成各种语言类型的接口文件，用户可以根据自己的需要采用不同的语言开发客户端代码和服务器端代码。2007年由facebook贡献到apache基金，是apache下的顶级项目，具备如下特点：</p>
<ul>
<li>支持多语言：C、C++ 、C# 、D 、Delphi 、Erlang 、Go 、Haxe 、Haskell 、Java 、JavaScript、node.js 、OCaml 、Perl 、PHP 、Python 、Ruby 、SmallTalk</li>
<li>消息定义文件支持注释，数据结构与传输表现的分离，支持多种消息格式</li>
<li>包含完整的客户端/服务端堆栈，可快速实现RPC，支持同步和异步通信</li>
</ul>`},title:"Golang微服务框架Kratos实现Thrift服务"}}],["/posts/kratos_uba.html",{loader:()=>r(()=>import("./kratos_uba.html-DNwPMTZR.js"),[]),meta:{_blog:{title:"跟我一起用Golang微服务框架Kratos实现一个用户行为分析系统（UBA）",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>本文将带你了解什么是 <strong>BI（商业智能）</strong> 和 <strong>UBA（用户行为分析）</strong>，并且使用go语言和微服务框架kratos去实现一个UBA系统。</p>
<p>这个系统简单的描述就是：前端通过埋点SDK上报前端采集到的埋点数据，后端的代理服务（Agent Service）接收到了埋点数据之后，将数据入列到Kafka当中，然后我们消费Kafka当中的消息，入库到ClickHouse当中，分析服务对入库的埋点数据进行分析并且生成报表，最后在前端页面进行展示。</p>
<h2>什么是BI？</h2>
<p>BI，即商业智能，指利用大数据分析、现代数据仓库等技术收集企业最新数据、形成BI报表并及时为企业员工提供BI数据分析报告，实现对业务数据的深入挖掘以获取更多商业价值。大多数企业每天都会收集海量业务数据，这些数据来自其 ERP 软件、电商平台、供应链以及许多其他内部和外部数据源。要想充分利用这些数据，制定由数据驱动的决策，现代商业智能 (BI) 系统必不可少。</p>`},title:"跟我一起用Golang微服务框架Kratos实现一个用户行为分析系统（UBA）"}}],["/posts/kratos_upload_file.html",{loader:()=>r(()=>import("./kratos_upload_file.html-B601EeHs.js"),[]),meta:{_blog:{title:"GO微服务框架Kratos上传文件",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>首先，我们需要知道：Kratos能够上传文件。</p>
<p>其次，我们需要知道：需要一些手工代码来支撑（不能够代码生成一波流）。</p>
<p>最后，我们所有的文件都落地到MinIO当中。对于使用过各种上传方案的我而言，MinIO是一个非常完美的文件解决方案。</p>
<p>在这里，我们不讨论前端的上传，我们只讨论后端的上传。我另外有一篇偏向于前端的文章，有兴趣的同学可以阅读它：<a href="https://juejin.cn/post/7153078635551784990" target="_blank" rel="noopener noreferrer">JavaScript/TypeScript前端实现文件上传到MinIO</a>。</p>`},title:"GO微服务框架Kratos上传文件"}}],["/posts/kratos_webrtc.html",{loader:()=>r(()=>import("./kratos_webrtc.html-CFLC5fRj.js"),[]),meta:{_blog:{title:"Kratos WebRTC 传输中间件：H5游戏P2P实时音视频与数据通信实战",author:"",date:"2026-05-17T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>前言</h2>
<p>在 H5 联机游戏、网页实时对战、浏览器语音开黑、在线互动课堂等实时业务场景中，传统 TCP/UDP 服务端中转架构存在天然短板：链路转发延迟高、服务器带宽压力大、弱网适应性差、规模化扩容成本高昂，难以满足低延迟、高互动的业务诉求。</p>
<p>WebRTC 是 W3C 与 IETF 标准化的浏览器原生实时通信方案，基于 UDP 协议构建，具备毫秒级低延迟、完整 NAT 穿透、端对端 P2P 直连能力，同时支持<strong>音视频媒体流 + 二进制数据通道</strong>双通路并行传输，是当前网页端实时交互场景的最优落地方案。</p>
<p><strong>kratos-transport/webrtc</strong> 是适配 Kratos 微服务生态的生产级 WebRTC 传输中间件。它对原生 WebRTC 繁杂的信令协商、SDP 交换、ICE 穿透、会话生命周期管理、异常重连等底层逻辑做了高度工程化封装，完全契合 Kratos 标准生命周期规范，支持优雅启停、自动会话回收、事件驱动回调、媒体流传输与自定义二进制协议，大幅降低 Go 语言 WebRTC 服务的开发与落地成本。</p>`},title:"Kratos WebRTC 传输中间件：H5游戏P2P实时音视频与数据通信实战"}}],["/posts/kratos_websocket_chat_room.html",{loader:()=>r(()=>import("./kratos_websocket_chat_room.html-CL5khBwy.js"),[]),meta:{_blog:{title:"golang微服务框架Kratos实现Websocket聊天室",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<h2>什么是WebSocket</h2>
<p>WebSocket 协议主要为了解决基于 HTTP/1.x 的 Web 应用无法实现服务端向客户端主动推送的问题, 为了兼容现有的设施, WebSocket 协议使用与 HTTP 协议相同的端口, 并使用 HTTP Upgrade 机制来进行 WebSocket 握手, 当握手完成之后, 通信双方便可以按照 WebSocket 协议的方式进行交互</p>
<p>WebSocket 使用 TCP 作为传输层协议, 与 HTTP 类似, WebSocket 也支持在 TCP 上层引入 TLS 层, 以建立加密数据传输通道, 即 WebSocket over TLS, WebSocket 的 URI 与 HTTP URI 的结构类似, 对于使用 80 端口的 WebSocket over TCP, 其 URI 的一般形式为 <code>ws://host:port/path/query</code> 对于使用 443 端口的 WebSocket over TLS, 其 URI 的一般形式为 <code>wss://host:port/path/query</code></p>`},title:"golang微服务框架Kratos实现Websocket聊天室"}}],["/posts/kratos_zanzibar.html",{loader:()=>r(()=>import("./kratos_zanzibar.html-Bxja1aXC.js"),[]),meta:{_blog:{title:"Kratos微服务框架实现权鉴 - Zanzibar",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>用户的权限管理对每个项目来说都至关重要。不同的业务场景决定了不同的权限管理需求，不同的技术栈也有不同的解决方案：</p>
<ol>
<li>如果你在写一个<code>Ruby On Rails</code>应用，那你可能会选择<a href="https://github.com/ryanb/cancan" target="_blank" rel="noopener noreferrer">cancan</a>；</li>
<li>如果你在写一个<code>Java Spring</code>应用，那你可能会选择<a href="https://spring.io/projects/spring-security" target="_blank" rel="noopener noreferrer">Spring Security</a> 或者 <a href="https://shiro.apache.org/" target="_blank" rel="noopener noreferrer">Apache Shiro</a>；</li>
<li>如果你正在使用<code>K8S</code>，那你很可能需要与K8S的<a href="https://kubernetes.io/zh-cn/docs/reference/access-authn-authz/authorization/" target="_blank" rel="noopener noreferrer">鉴权模块</a>打交道。</li>
</ol>`},title:"Kratos微服务框架实现权鉴 - Zanzibar"}}],["/posts/libuv_timer.html",{loader:()=>r(()=>import("./libuv_timer.html-DaIOLc9N.js"),[]),meta:{_blog:{title:"libuv实现定时器Timer",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","libuv"],excerpt:`
`},title:"libuv实现定时器Timer"}}],["/posts/linux_show_lib_exported_table.html",{loader:()=>r(()=>import("./linux_show_lib_exported_table.html-DhN8WBEO.js"),[]),meta:{_blog:{title:"Linux库导出信息查看",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Linux"],excerpt:`
<p>nm</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token comment"># 查看静态库或动态库定义了哪些函数</span></span>
<span class="line">nm <span class="token parameter variable">-n</span> --defined-only xxxx.a</span>
<span class="line">nm <span class="token parameter variable">-g</span> <span class="token parameter variable">-C</span> --defined-only xxxx.so</span>
<span class="line">nm <span class="token parameter variable">-D</span> xxxx.so</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 显示hello.a 中的未定义符号，需要和其他对象文件进行链接.</span></span>
<span class="line">nm <span class="token parameter variable">-u</span> hello.o</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 在 ./ 目录下找出哪个库文件定义了close_socket函数. </span></span>
<span class="line">nm <span class="token parameter variable">-A</span> ./* <span class="token operator"><span class="token file-descriptor important">2</span>&gt;</span>/dev/null <span class="token operator">|</span> <span class="token function">grep</span> <span class="token string">"T close_socket"</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Linux库导出信息查看"}}],["/posts/localization_vs_internationalization.html",{loader:()=>r(()=>import("./localization_vs_internationalization.html-bNe0UqCm.js"),[]),meta:{_blog:{title:"游戏的本地化和国际化",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["本地化","国际化"],excerpt:`
<p>有3个专有名词：</p>
<ul>
<li>I18N - 国际化，internationalization，缩写源自于在I和N之间有18个字母。</li>
<li>L10N - 本地化，localization，缩写源自于在L和N之间有10个字母。</li>
<li>M17N - 多语言化，multilingualization，缩写源自于在M和N之间有17个字母。</li>
</ul>
<h2>国际化 (I18N)</h2>
<p>该术语用于设计、分析和采用支持本地市场甚至全球市场多语言的软件。</p>
<p>国际化是指去本地化，移除本地语言写的提示信息，异常信息，区域信息等，采用国际标准或者提取资源。</p>`},title:"游戏的本地化和国际化"}}],["/posts/lockstep_and_state_sync.html",{loader:()=>r(()=>import("./lockstep_and_state_sync.html-D2eYRogb.js"),[]),meta:{_blog:{title:"帧同步和状态同步",author:"",date:"2026-09-30T00:00:00.000Z",category:["游戏开发"],tag:["状态同步","帧同步"],excerpt:`
<p>多人网络游戏的第一性问题只有一个：<strong>若干台分布在不同网络环境里的客户端，如何各自跑出"同一场对局"</strong>。业界几十年的实践收敛出两条主路线——</p>
<ul>
<li><strong>帧同步（lockstep）</strong>：只同步玩家的操作指令，每个客户端各自把整场战斗模拟出来；</li>
<li><strong>状态同步（state synchronization）</strong>：服务器算出结果，把结果状态广播给各客户端。</li>
</ul>
<p>两条路线没有绝对优劣，只有与具体玩法、团队结构和运营目标的匹配度差异。本文梳理两种模型的原理、工程要点、衍生形态与选型逻辑。至于传输层（KCP / WebRTC / WebSocket）怎么选，那是与同步模型正交的另一个问题，展开在<a href="/posts/real-time-game-network-protocol-kcp-vs-webrtc-vs-websocket.html" target="_blank">《实时游戏网络协议深度对比：KCP vs WebRTC vs WebSocket》</a>，本文不涉及。</p>`},title:"帧同步和状态同步"}}],["/posts/mac_delete.html",{loader:()=>r(()=>import("./mac_delete.html-BoMO3UuD.js"),[]),meta:{_blog:{title:"Mac 删除键(Delete) 这三招你会吗？可大幅加快打字速度！",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["MacOS"],excerpt:`
<p>在Windows 上有<code>「Delete」</code>跟<code>「Backspace」</code>两个按键，一个是往左删除字符，一个是往右删除字符；可是在Mac 上却只有一个<code>delete 键</code>，要怎样灵活的用它，让它变得跟Windows 一样好用呢？</p>
<h2>fn + delete，删除右边文字</h2>
<p><img src="/assets/images/mac/fn_delete.png" alt="fn + delete"></p>
<p><code>fn + delete</code> 可以让光标向右边删除文字，跟Windows 的 <code>del 键</code>功能一样。</p>`},title:"Mac 删除键(Delete) 这三招你会吗？可大幅加快打字速度！"}}],["/posts/make_bubble_water.html",{loader:()=>r(()=>import("./make_bubble_water.html-DnjuYiRI.js"),[]),meta:{_blog:{title:"如何配制泡泡水",author:"",date:"2020-01-01T00:00:00.000Z",category:["生活杂记"],tag:["泡泡水"],excerpt:`
<h2>基础泡泡水</h2>
<ul>
<li>950毫升温水</li>
<li>115克白砂糖</li>
<li>120毫升洗碗液</li>
</ul>
<h2>超级泡泡水</h2>
<ul>
<li>1400毫升水</li>
<li>65克玉米淀粉</li>
<li>120毫升洗碗液</li>
<li>13克泡打粉</li>
<li>15毫升甘油或玉米糖浆</li>
</ul>
<h2>彩色泡泡水</h2>
<ul>
<li>300毫升温水</li>
<li>30克白砂糖</li>
<li>80毫升洗碗液</li>
<li>食用色素</li>
</ul>
<h2>芳香泡泡水</h2>
<ul>
<li>240毫升温水</li>
<li>120毫升温和的，或者无香型洗手液</li>
<li>精油</li>
<li>30到60毫升甘油或玉米淀粉（可选）</li>
</ul>`},title:"如何配制泡泡水"}}],["/posts/markdown_tutorial.html",{loader:()=>r(()=>import("./markdown_tutorial.html-D0iiDqss.js"),[]),meta:{_blog:{title:"Markdown简易教程",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Markdown"],excerpt:`
<hr>
<h2>一、Markdown</h2>
<h3>简介</h3>
<img src="/assets/images/markdown.png" width="120px">  
\`Markdown\` 是一种轻量级标记语言，它允许人们使用易读易写的纯文本格式编写文档。
<h3>应用</h3>
<p>当前许多网站都广泛使用 <code>Markdown</code> 来撰写帮助文档或是用于论坛上发表消息。例如：GitHub、简书、知乎等</p>
<h3>编辑器</h3>
<p>推荐使用<code>Typora</code>，官网：<a href="https://typora.io/" target="_blank" rel="noopener noreferrer">https://typora.io/</a></p>`},title:"Markdown简易教程"}}],["/posts/microservice_technology_selection_why_go_kratos.html",{loader:()=>r(()=>import("./microservice_technology_selection_why_go_kratos.html-CJx1tkQm.js"),[]),meta:{_blog:{title:"微服务技术选型：从生态架构视角看go-kratos的不可替代性",author:"",date:"2020-01-01T00:00:00.000Z",category:["Go编程"],tag:["Golang","Go-Kratos"],excerpt:`
<p>在 Go 语言微服务生态中，单一框架的能力边界往往决定项目上限，而 “核心框架 + 生态扩展” 的架构协同性，才是长期支撑业务迭代的关键。面对 Gin、Go-Micro、Kitex 等选项，go-kratos 不仅自身架构卓越，更通过<a href="(https://github.com/tx7do/kratos-transport)">kratos-transport</a>（通信扩展）、<a href="(https://github.com/tx7do/kratos-authn)">kratos-authn</a>/<a href="(https://github.com/tx7do/kratos-authz)">authz</a>（安全扩展）、<a href="(https://github.com/tx7do/kratos-cli)">kratos-cli</a>（工具扩展）及<a href="(https://github.com/tx7do/go-wind-admin)">go-wind-admin</a>/<a href="(https://github.com/tx7do/go-kratos-cms)">cms</a>/<a href="(https://github.com/tx7do/go-crud)">go-crud</a>（应用模板），构建了 “核心定义标准、扩展补全能力、应用落地业务” 的全链路架构体系。本文从架构视角拆解这一生态，解析技术选型优先选择 <a href="(https://github.com/go-kratos/kratos)">go-kratos</a> 的深层逻辑。</p>`},title:"微服务技术选型：从生态架构视角看go-kratos的不可替代性"}}],["/posts/ml_lab.html",{loader:()=>r(()=>import("./ml_lab.html-BQ8d0R-R.js"),[]),meta:{_blog:{title:"机器学习有关的库",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["机器学习"],excerpt:`
<h2>基础概念</h2>
<h3>机器学习</h3>
<p>机器学习 (ML) 是人工智能 (AI) 的一部分，属于计算科学领域，专门分析和解释数据的模式及结构，以实现无需人工交互即可完成学习、推理和决策等行为的目的。简单来说，机器学习即支持用户向计算机算法馈送大量数据，然后让计算机分析这些数据，并仅根据输入数据给出数据驱动型建议和决策。如果算法识别出任何更正，它会整合更正信息，改进未来决策。</p>
<p>机器学习由三个部分组成：</p>
<ul>
<li>属于决策核心的计算算法。</li>
<li>组成决策的变量和特征。</li>
<li>支持（训练）系统学习的具有已知答案的相关基础知识。</li>
</ul>`},title:"机器学习有关的库"}}],["/posts/mqtt_http_auth.html",{loader:()=>r(()=>import("./mqtt_http_auth.html-Ctcu-pIm.js"),[]),meta:{_blog:{title:"MQTT服务器使用HTTP进行用户认证",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["QTT"],excerpt:`
<p>MQTT开源服务器有不少,我只用了两个Erlang开发的开源服务器:</p>
<ul>
<li><a href="https://www.rabbitmq.com/" target="_blank" rel="noopener noreferrer">RabbitMQ</a></li>
<li><a href="https://www.emqx.io/" target="_blank" rel="noopener noreferrer">EMQX</a>.</li>
</ul>
<p>现实中,我们需要提供一个HTTP认证服务器,来认证我们的MQTT客户端.</p>
<h2>Docker部署开发服务器</h2>`},title:"MQTT服务器使用HTTP进行用户认证"}}],["/posts/mqtt_lwt.html",{loader:()=>r(()=>import("./mqtt_lwt.html-B3Pkk7A7.js"),[]),meta:{_blog:{title:"MQTT 协议下的Last Will and Testament（LWT，遗嘱消息）",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["MQTT"],excerpt:`
<p>Last Will and Testament（LWT，遗嘱消息）其作用是当客户端异常断开（如网络中断）时，EMQ X 自动发布一条预设的遗嘱消息，通知系统该用户离线。</p>
<p>该消息由MQTT的服务端（Broker）发出。</p>
<p>该消息，在客户端正常离线的时候不会被发出，只有客户端非正常断开网络连接的时候才会发出。</p>
<p>LWT的Topic设计上，从两个维度设计分别为：</p>
<ol>
<li>用户维度：<code>user/status/{user_id}</code></li>
<li>设备维度：<code>device/status/{device_id}</code></li>
</ol>`},title:"MQTT 协议下的Last Will and Testament（LWT，遗嘱消息）"}}],["/posts/mqtt_x509.html",{loader:()=>r(()=>import("./mqtt_x509.html-DvqfBgcq.js"),[]),meta:{_blog:{title:"MQTT用X509进行认证",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["MQTT"],excerpt:`
<h2>什么是SSL</h2>
<p><strong>SSL（安全套接字层）</strong> 及其后继者 <strong>TLS（传输层安全性）</strong> 是用于在联网计算机之间建立经过身份验证和加密的链接的协议。 尽管SSL协议已随着以下版本的发布而被弃用 TLS 1.0，在1999年，将这些相关技术称为“ SSL”或“ SSL /TLS。” 最新版本是 TLS 1.3，定义于 <a href="https://tools.ietf.org/html/rfc8446" target="_blank" rel="noopener noreferrer">RFC 8446</a> （八月2018）。</p>`},title:"MQTT用X509进行认证"}}],["/posts/msb_lsb.html",{loader:()=>r(()=>import("./msb_lsb.html-C1ra2Aqb.js"),[]),meta:{_blog:{title:"MSB 和 LSB",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["MSB","LSB"],excerpt:`
<h2>MSB 最高有效位（The Most Significant Bit）</h2>
<h2>LSB 最低有效位（The Least Significant Bit）</h2>
<h2>参考资料</h2>
<ul>
<li><a href="https://www.sciencedirect.com/topics/computer-science/most-significant-bit" target="_blank" rel="noopener noreferrer">Most Significant Bit</a></li>
<li><a href="https://www.sciencedirect.com/topics/computer-science/least-significant-bit" target="_blank" rel="noopener noreferrer">Least Significant Bit</a></li>
</ul>`},title:"MSB 和 LSB"}}],["/posts/my_favorite_top-5_1_flutter_packages_in_2024_to_enhance_apps.html",{loader:()=>r(()=>import("./my_favorite_top-5_1_flutter_packages_in_2024_to_enhance_apps.html-ChSO1rTz.js"),[]),meta:{_blog:{title:"2024年Flutter必知必会的5+1个降本增效软件包",author:"",date:"2020-01-01T00:00:00.000Z",category:["Flutter编程"],tag:["Flutter"],excerpt:`
<p>我从 2018 年初就开始使用 Flutter，我仍然对自己为客户和公司开发和部署应用程序的速度感到惊讶。由于我的开发周期的重点是提供有价值的产品，因此我避免重新发明轮子，这就是为什么我有一个在大多数项目中使用的安全和流行的软件包列表。今天我将分享我最常用的 5+1 个 Flutter 包，以帮助您完成下一个项目。</p>
<h2>1. cached_network_image</h2>
<p>随着移动应用程序对富媒体内容的需求不断增长，高效的图像加载和缓存变得至关重要。 <code>cached_network_image</code> 是一个可靠的解决方案，可以无缝处理图像加载、缓存和错误处理。通过在本地智能缓存图像，即使在具有挑战性的网络条件下，该软件包也能确保流畅且响应迅速的用户体验。凭借其简单性和性能，<code>cached_network_image</code> 几乎在我所有的应用程序中使用，以最佳效率提供具有迷人视觉的应用程序。</p>`},title:"2024年Flutter必知必会的5+1个降本增效软件包"}}],["/posts/mysql_ibd_to_sql.html",{loader:()=>r(()=>import("./mysql_ibd_to_sql.html-C7GSga7p.js"),[]),meta:{_blog:{title:"MySQL 运维实战：ibd 文件批量转换为 SQL 完整指南（基于 ibd2sql）",author:"",date:"2026-04-16T00:00:00.000Z",category:["运维技术"],tag:["MySQL"],excerpt:`
<p>在 MySQL 数据库运维、数据恢复、迁移场景中，<strong>仅存 ibd 文件、丢失表结构 / 备份</strong> 是最棘手的问题之一。InnoDB 的独立表空间文件 <code>.ibd</code> 存储了表的全部数据和结构，但无法直接读取使用。</p>
<p>基于开源工具 <code>ibd2sql</code>，我们可以<strong>离线解析 ibd 文件</strong>，直接导出完整的 <code>CREATE TABLE</code>（DDL）和 <code>INSERT</code>（DML）语句。本文整合** Windows PowerShell 批量脚本** + <strong>Linux Shell 自动转换</strong> + 导入脚本，实现一键批量处理，彻底解决 ibd 恢复难题。</p>`},title:"MySQL 运维实战：ibd 文件批量转换为 SQL 完整指南（基于 ibd2sql）"}}],["/posts/npm_yarn_pnpm_change_source.html",{loader:()=>r(()=>import("./npm_yarn_pnpm_change_source.html-CN6ljL6O.js"),[]),meta:{_blog:{title:"npm/pnpm/yarn切换源",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["npm","pnpm","yarn"],excerpt:`
<ul>
<li>国内镜像</li>
</ul>
<table>
<thead>
<tr>
<th>提供商</th>
<th>搜索地址</th>
<th>registry地址</th>
</tr>
</thead>
<tbody>
<tr>
<td>淘宝</td>
<td>https://npmmirror.com/</td>
<td>https://registry.npmmirror.com</td>
</tr>
<tr>
<td>腾讯云</td>
<td></td>
<td>http://mirrors.cloud.tencent.com/npm/</td>
</tr>
<tr>
<td>华为云</td>
<td></td>
<td>https://mirrors.huaweicloud.com/repository/npm</td>
</tr>
<tr>
<td>浙江大学</td>
<td></td>
<td>http://mirrors.zju.edu.cn/npm/</td>
</tr>
<tr>
<td>南京邮电</td>
<td></td>
<td>https://mirrors.njupt.edu.cn/nexus/repository/npm/</td>
</tr>
</tbody>
</table>`},title:"npm/pnpm/yarn切换源"}}],["/posts/ocr.html",{loader:()=>r(()=>import("./ocr.html-Ci5BZtlU.js"),[]),meta:{_blog:{title:"OCR",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["OCR"],excerpt:`
<ol>
<li>Tesseract <a href="https://github.com/tesseract-ocr/tesseract" target="_blank" rel="noopener noreferrer">https://github.com/tesseract-ocr/tesseract</a></li>
<li>PaddleOCR <a href="https://github.com/PaddlePaddle/PaddleOCR" target="_blank" rel="noopener noreferrer">https://github.com/PaddlePaddle/PaddleOCR</a></li>
<li>EasyOCR <a href="https://github.com/JaidedAI/EasyOCR" target="_blank" rel="noopener noreferrer">https://github.com/JaidedAI/EasyOCR</a></li>
<li>chineseocr <a href="https://github.com/chineseocr/chineseocr" target="_blank" rel="noopener noreferrer">https://github.com/chineseocr/chineseocr</a></li>
<li>chineseocr_lite <a href="https://github.com/DayBreak-u/chineseocr_lite" target="_blank" rel="noopener noreferrer">https://github.com/DayBreak-u/chineseocr_lite</a></li>
<li>CnOCR <a href="https://github.com/breezedeus/cnocr" target="_blank" rel="noopener noreferrer">https://github.com/breezedeus/cnocr</a></li>
<li>TrWebOCR <a href="https://github.com/alisen39/TrWebOCR" target="_blank" rel="noopener noreferrer">https://github.com/alisen39/TrWebOCR</a></li>
</ol>`},title:"OCR"}}],["/posts/ohlc.html",{loader:()=>r(()=>import("./ohlc.html-DshAv3uL.js"),[]),meta:{_blog:{title:"OHLC",author:"",date:"2020-01-01T00:00:00.000Z",category:["量化开发"],tag:["OHLC"],excerpt:`
<h2>OHLC</h2>
<ul>
<li>开盘价（Open）：这被视为特定时间段或时间范围开始时资产或加密代币的开盘价。</li>
<li>最高价（High）：这是给定时间范围内资产交易的最高价格</li>
<li>最低价（Low）：这是指定时间段内资产的最低交易价格。</li>
<li>收盘价（Close）：这是指定时间结束时资产的最后交易价格。</li>
</ul>
<h2>OHLCV</h2>
<ul>
<li>Open: opening price</li>
<li>High: highest price</li>
<li>Low: lowest price</li>
<li>Close: closing price</li>
<li>Volume: volume of transactions</li>
</ul>`},title:"OHLC"}}],["/posts/oltp_olap.html",{loader:()=>r(()=>import("./oltp_olap.html-DsJFZACn.js"),[]),meta:{_blog:{title:"OLTP 和 OLAP",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["OLTP","OLAP"],excerpt:`
<p>OLTP 和 OLAP：这两个术语看起来相似，但指的是不同类型的系统。在线事务处理 (OLTP) 实时捕获、存储和处理来自事务的数据。在线分析处理 (OLAP) 使用复杂的查询来分析来自 OLTP 系统的汇总历史数据。</p>
<h2>OLTP</h2>
<h3>什么是OLTP？</h3>
<p>OLTP 是指Online Transactional Processing 的简称，这个词中 Transactional 是非常重要的，代表的是说他的处理通常包含了读以及写，通常OLTP 是指系统能够处理大量的更新以及新增的查询。所以在传统的OLTP 系统中，数据的正确性以及一致性是首要要达到的目标之一。所以一般的OLTP 中会常常听到ACID (Atomatic, Consistent, Isolated, Durable) 合规。这代表他们遵循着一个事务(Transaction) 完成后才会执行下一笔，确保整个系统的数据一致性。</p>`},title:"OLTP 和 OLAP"}}],["/posts/openai_assistants_api.html",{loader:()=>r(()=>import("./openai_assistants_api.html-BaDDCU5G.js"),[]),meta:{_blog:{title:"OpenAI 助手API",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["OpenAI"],excerpt:`
<h2>添加依赖库</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">go get github.com/Azure/azure-sdk-for-go</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"OpenAI 助手API"}}],["/posts/openapi_to_typescript_dts.html",{loader:()=>r(()=>import("./openapi_to_typescript_dts.html-DYtldfsq.js"),[]),meta:{_blog:{title:"从OpenAPI文档生成Typescript的d.ts文件",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["OpenAPI"],excerpt:`
<p>一开始我走入了误区，应该从Protobuf生成dts，但是，现在来看，通过OpenAPI文档生成dts文件会更好一些。</p>
<p>首先，Protobuf对于前端来说，知识面几乎没有交集。你要找出知道Protobuf的前端，这并不是一件很容易的事情。但是，你要问前端OpenAPI，Swagger，他一定能够会告诉你，必须的知道。</p>
<p>其次，Protobuf通常都是后端定义，后端使用，要开放VSC的权限给前端，有时候会是一个很艰难的问题。那么，现实是，通常生成的工作都要后端去做——这就给工作中带来了极大的不便。</p>
<p>综上，通过Protobuf生成dts其实并不是一个明智之举。</p>`},title:"从OpenAPI文档生成Typescript的d.ts文件"}}],["/posts/picross_nonogram.html",{loader:()=>r(()=>import("./picross_nonogram.html-BP1csIAC.js"),[]),meta:{_blog:{title:"数织 (Nonogram)",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["数织"],excerpt:`
<h2>什么是数织？</h2>
<p>数织是一种逻辑游戏，以猜谜的方式绘画黑白位图。在一个网格中，每一行和列都有一组数，玩家需根据它们来填满或留空格子，最后就可以由此得出一幅图画。例如，“4 8 3”的意思就是指该行或列上有三条独立的线，分别占了4、8和3格，而每条线最少要由一个空格分开。传统上，玩家是以黑色填满格子，和以“×”号标记一定不需要填充的格子。数织是一个NP完全的问题。</p>
<p>数织是在1987年由日本人西尾彻也发明的。数织的日文名称是“お絵かきロジック”，意思是“绘画逻辑”。数织初见于日本的谜题杂志，玩家用纸和笔来玩。随后，任天堂以“Mario's Picross”为名推出了两款Game Boy和九款超级任天堂游戏。现时NDS上亦有名为Picross DS的同款游戏。2015年十二月，任天堂推出了名为“Pokemon Picross”的3DS游戏。</p>`},title:"数织 (Nonogram)"}}],["/posts/ping_regex.html",{loader:()=>r(()=>import("./ping_regex.html-Dpa01xZU.js"),[]),meta:{_blog:{title:"Ping结果正则表达式解析",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Ping"],excerpt:`
<h2>Windows</h2>
<h3>ping结果示例</h3>
<p>中文：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">ping</span> www.baidu.com <span class="token parameter variable">-n</span> <span class="token number">3</span></span>
<span class="line"></span>
<span class="line">正在 Ping www.a.shifen.com <span class="token punctuation">[</span><span class="token number">120.232</span>.145.185<span class="token punctuation">]</span> 具有 <span class="token number">32</span> 字节的数据:</span>
<span class="line">来自 <span class="token number">120.232</span>.145.185 的回复: 字节<span class="token operator">=</span><span class="token number">32</span> 时间<span class="token operator">=</span>45ms <span class="token assign-left variable">TTL</span><span class="token operator">=</span><span class="token number">49</span></span>
<span class="line">来自 <span class="token number">120.232</span>.145.185 的回复: 字节<span class="token operator">=</span><span class="token number">32</span> 时间<span class="token operator">=</span>627ms <span class="token assign-left variable">TTL</span><span class="token operator">=</span><span class="token number">49</span></span>
<span class="line">来自 <span class="token number">120.232</span>.145.185 的回复: 字节<span class="token operator">=</span><span class="token number">32</span> 时间<span class="token operator">=</span>49ms <span class="token assign-left variable">TTL</span><span class="token operator">=</span><span class="token number">49</span></span>
<span class="line"></span>
<span class="line"><span class="token number">120.232</span>.145.185 的 Ping 统计信息:</span>
<span class="line">    数据包: 已发送 <span class="token operator">=</span> <span class="token number">3</span>，已接收 <span class="token operator">=</span> <span class="token number">3</span>，丢失 <span class="token operator">=</span> <span class="token number">0</span> <span class="token punctuation">(</span><span class="token number">0</span>% 丢失<span class="token punctuation">)</span>，</span>
<span class="line">往返行程的估计时间<span class="token punctuation">(</span>以毫秒为单位<span class="token punctuation">)</span>:</span>
<span class="line">    最短 <span class="token operator">=</span> 45ms，最长 <span class="token operator">=</span> 627ms，平均 <span class="token operator">=</span> 240ms</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Ping结果正则表达式解析"}}],["/posts/pose_estimation.html",{loader:()=>r(()=>import("./pose_estimation.html-COhjsIR8.js"),[]),meta:{_blog:{title:"人体姿态识别",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["人体姿态识别"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://www.jianshu.com/p/3aa810b35a5d" target="_blank" rel="noopener noreferrer">Github开源人体姿态识别项目OpenPose中文文档</a></li>
<li><a href="https://google.github.io/mediapipe/solutions/pose.html" target="_blank" rel="noopener noreferrer">MediaPipe Pose</a></li>
<li><a href="https://bcxiaobai.eu.org/post/11019.html" target="_blank" rel="noopener noreferrer">基于人体姿态识别的AI健身系统</a></li>
<li><a href="https://www.modb.pro/db/379092" target="_blank" rel="noopener noreferrer">基于深度学习的人体姿态估计技术与应用</a></li>
<li><a href="https://ai.googleblog.com/2020/08/on-device-real-time-body-pose-tracking.html" target="_blank" rel="noopener noreferrer">On-device, Real-time Body Pose Tracking with MediaPipe BlazePose</a></li>
</ul>`},title:"人体姿态识别"}}],["/posts/postgres_full_text_search_a_search_engine_in_a_database.html",{loader:()=>r(()=>import("./postgres_full_text_search_a_search_engine_in_a_database.html-D9vk6AoH.js"),[]),meta:{_blog:{title:"Postgres 全文搜索：数据库中的搜索引擎",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["全文搜索"],excerpt:`
<p>在我的 SQL 之旅的早期，我认为在数据库中搜索一段文本主要涉及这样的查询：</p>
<div class="language-sql line-numbers-mode" data-highlighter="prismjs" data-ext="sql"><pre><code><span class="line"><span class="token keyword">SELECT</span> col <span class="token keyword">FROM</span> <span class="token keyword">table</span> <span class="token keyword">WHERE</span> col <span class="token operator">LIKE</span> <span class="token string">'%some_value%'</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Postgres 全文搜索：数据库中的搜索引擎"}}],["/posts/postgresql_cross_table_query.html",{loader:()=>r(()=>import("./postgresql_cross_table_query.html-DskwyWnI.js"),[]),meta:{_blog:{title:"PostgreSQL查询交叉表",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["PostgreSQL","交叉表"],excerpt:`
<h2>什么是交叉表？</h2>
<p><strong>交叉表（Cross Tabulations）</strong> 是一种常用的分类汇总表格。利用交叉表查询数据非常直观明了，被广泛应用。交叉表查询也是数据库的一个特点。</p>
<h3>概念</h3>
<p>在统计学中，交叉表是矩阵格式的一种表格，显示变量的（多变量）频率分布。交叉表被广泛用于调查研究，商业智能，工程和科学研究。它们提供了两个变量之间的相互关系的基本画面，可以帮助他们发现它们之间的相互作用。卡尔·皮尔逊（Karl Pearson）首先在“关于应变的理论及其关联理论与正常相关性”中使用了交叉表。</p>
<p>多元统计学的一个关键问题是找到高维应变表中包含的变量的（直接）依赖结构。如果某些有条件的独立性被揭示，那么甚至可以以更智能的方式来完成数据的存储。为了做到这一点，可以使用信息理论概念，它只能从概率分布中获得信息，这可以通过相对频率从交叉表中容易地表示。</p>`},title:"PostgreSQL查询交叉表"}}],["/posts/postgresql_docker_container_change_timezone.html",{loader:()=>r(()=>import("./postgresql_docker_container_change_timezone.html-hino2yxH.js"),[]),meta:{_blog:{title:"PostgreSQL Docker容器修改时区",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["PostgreSQL","Docker"],excerpt:`
<p>做了一些配置的修改之后，查询到的数据倒是显示的是+8的时区，可是，执行<code>show timezone;</code>之后，不论怎么样都是显示的是<code>UTC</code>时间。</p>
<h2>环境变量</h2>
<p>docker-compose的相关配置如下：</p>
<div class="language-yaml line-numbers-mode" data-highlighter="prismjs" data-ext="yml"><pre><code><span class="line"><span class="token key atrule">services</span><span class="token punctuation">:</span></span>
<span class="line">  <span class="token key atrule">postgres</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token key atrule">environment</span><span class="token punctuation">:</span></span>
<span class="line">      <span class="token punctuation">-</span> TZ=Asia/Shanghai</span>
<span class="line">      <span class="token punctuation">-</span> PGTZ=Asia/Shanghai</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"PostgreSQL Docker容器修改时区"}}],["/posts/postgresql_timestamp_group_query.html",{loader:()=>r(()=>import("./postgresql_timestamp_group_query.html-DStJsmW5.js"),[]),meta:{_blog:{title:"Postgresql按时间分组统计查询（年月日周时分秒）",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["PostgreSQL"],excerpt:`
<div class="language-sql line-numbers-mode" data-highlighter="prismjs" data-ext="sql"><pre><code><span class="line"><span class="token keyword">create</span> <span class="token keyword">table</span> <span class="token keyword">public</span><span class="token punctuation">.</span><span class="token string">"user"</span> <span class="token punctuation">(</span></span>
<span class="line">  id <span class="token keyword">integer</span> <span class="token keyword">primary</span> <span class="token keyword">key</span> <span class="token operator">not</span> <span class="token boolean">null</span><span class="token punctuation">,</span> <span class="token comment">-- id</span></span>
<span class="line">  create_time <span class="token keyword">bigint</span><span class="token punctuation">,</span> <span class="token comment">-- 创建时间</span></span>
<span class="line">  update_time <span class="token keyword">bigint</span><span class="token punctuation">,</span> <span class="token comment">-- 更新时间</span></span>
<span class="line">  delete_time <span class="token keyword">bigint</span><span class="token punctuation">,</span> <span class="token comment">-- 删除时间</span></span>
<span class="line"></span>
<span class="line">  created_at <span class="token keyword">TIMESTAMP</span><span class="token punctuation">,</span> <span class="token comment">-- 创建时间</span></span>
<span class="line">  updated_at <span class="token keyword">TIMESTAMP</span><span class="token punctuation">,</span> <span class="token comment">-- 更新时间</span></span>
<span class="line">  deleted_at <span class="token keyword">TIMESTAMP</span>  <span class="token comment">-- 删除时间</span></span>
<span class="line"><span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Postgresql按时间分组统计查询（年月日周时分秒）"}}],["/posts/prometheus_metrics_type.html",{loader:()=>r(()=>import("./prometheus_metrics_type.html-B7STHV2f.js"),[]),meta:{_blog:{title:"Prometheus的四大指标类型",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Prometheus"],excerpt:`
<p>Prometheus有4大指标类型（Metrics Type），分别是：</p>
<ol>
<li>Counter（计数器）</li>
<li>Gauge（仪表盘）</li>
<li>Histogram（直方图）</li>
<li>Summary（摘要）</li>
</ol>
<h2>1. Counter（计数器）</h2>
<p>计数器表示一种单调递增的指标，除非发生重置的情况下下只增不减，其样本值应该是不断增大的。</p>
<p>例如，可以使用Counter类型的指标来表示服务的请求数、已完成的任务数、错误发生的次数等。</p>
<h2>2. Gauge（仪表盘）</h2>
<p>仪表盘类型代表一种。它可以理解为状态的快照，Gauge通常用于表示温度或者内存使用率这种指标数据，也可以表示能随时增加或减少的“总数”，例如当前并发请求的数量node_memory_MemFree（主机当前空闲的内容大小）、node_memory_MemAvailable（可用内存大小）等。在使用Gauge时，用户往往希望使用它们等。</p>`},title:"Prometheus的四大指标类型"}}],["/posts/protobuf_generate_golang_code_4ways.html",{loader:()=>r(()=>import("./protobuf_generate_golang_code_4ways.html-MpDBtN4f.js"),[]),meta:{_blog:{title:"Protobuf生成golang代码的4种方法",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Protobuf"],excerpt:`
<p>要将Protobuf协议生成目标语言的代码，必须要通过生成器<a href="https://grpc.io/docs/protoc-installation/" target="_blank" rel="noopener noreferrer">protoc</a>来实现，protoc是通过插件机制来实现各种语言的生成功能。</p>
<h2>插件生成文件一览表</h2>
<table>
<thead>
<tr>
<th>插件名</th>
<th>生成文件名</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="google.golang.org/protobuf/cmd/protoc-gen-go">protoc-gen-go</a></td>
<td>XXXXX.pb.go</td>
</tr>
<tr>
<td><a href="google.golang.org/grpc/cmd/protoc-gen-go-grpc">protoc-gen-go-grpc</a></td>
<td>XXXXXX_grpc.pb.go</td>
</tr>
<tr>
<td><a href="github.com/go-kratos/kratos/cmd/protoc-gen-go-http">protoc-gen-go-http</a></td>
<td>XXXXXX_http.pb.go</td>
</tr>
<tr>
<td><a href="github.com/go-kratos/kratos/cmd/protoc-gen-go-errors">protoc-gen-go-errors</a></td>
<td>XXXXXX_errors.pb.go</td>
</tr>
<tr>
<td><a href="github.com/bufbuild/protoc-gen-validate">protoc-gen-validate</a></td>
<td>XXXXXX.pb.validate.go</td>
</tr>
<tr>
<td><a href="github.com/grpc-ecosystem/grpc-gateway/v2/protoc-gen-openapiv2">protoc-gen-openapiv2</a></td>
<td>XXXXXX.swagger.json</td>
</tr>
<tr>
<td><a href="github.com/google/gnostic/cmd/protoc-gen-openapi">protoc-gen-openapi</a></td>
<td>openapi.yaml</td>
</tr>
</tbody>
</table>`},title:"Protobuf生成golang代码的4种方法"}}],["/posts/protobufjs.html",{loader:()=>r(()=>import("./protobufjs.html-DDNizJJ7.js"),[]),meta:{_blog:{title:"Protobufjs",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Protobuf"],excerpt:`
<h2>7.x.x和6.x.x差异</h2>
<p>6是运行时和CLI都在一起，7则拆分开来了。</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">pnpm</span> <span class="token function">install</span> <span class="token parameter variable">-D</span> protobufjs</span>
<span class="line"><span class="token function">pnpm</span> <span class="token function">install</span> <span class="token parameter variable">-D</span> protobufjs-cli</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Protobufjs"}}],["/posts/python_docx.html",{loader:()=>r(()=>import("./python_docx.html-C6UMVGXh.js"),[]),meta:{_blog:{title:"Python如何操作Docx文档",author:"",date:"2020-01-01T00:00:00.000Z",category:["Python编程"],tag:["Python","Docx"],excerpt:`
<p>python下面关于文档操作的工具倒是多的，比如：</p>
<ul>
<li><a href="https://pypi.org/project/pywin32/" target="_blank" rel="noopener noreferrer">win32com</a></li>
<li><a href="https://python-docx.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer">python-docx</a></li>
<li><a href="https://pydocx.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer">pydocx</a></li>
<li><a href="https://pypi.org/project/docx2pdf/" target="_blank" rel="noopener noreferrer">docx2pdf</a></li>
<li><a href="https://products.aspose.com/words/python-net/" target="_blank" rel="noopener noreferrer">Aspose.Words</a></li>
<li><a href="https://docxtpl.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer">python-docx-template</a></li>
</ul>`},title:"Python如何操作Docx文档"}}],["/posts/python_pip_source.html",{loader:()=>r(()=>import("./python_pip_source.html-BGFtIjC5.js"),[]),meta:{_blog:{title:"Python修改pip的软件源",author:"",date:"2020-01-01T00:00:00.000Z",category:["Python编程"],tag:["Python"],excerpt:`
<h2>国内常用软件源列表</h2>
<table>
<thead>
<tr>
<th>提供者</th>
<th>地址</th>
</tr>
</thead>
<tbody>
<tr>
<td>豆瓣</td>
<td>https://pypi.doubanio.com/simple/</td>
</tr>
<tr>
<td>腾讯</td>
<td>https://mirrors.cloud.tencent.com/pypi/simple/</td>
</tr>
<tr>
<td>阿里</td>
<td>https://mirrors.aliyun.com/pypi/simple/</td>
</tr>
<tr>
<td>网易</td>
<td>https://mirrors.163.com/pypi/simple/</td>
</tr>
<tr>
<td>清华</td>
<td>https://pypi.tuna.tsinghua.edu.cn/simple/</td>
</tr>
<tr>
<td>中国科学技术大学</td>
<td>https://pypi.mirrors.ustc.edu.cn/simple/</td>
</tr>
<tr>
<td>北京外国语大学</td>
<td>https://mirrors.bfsu.edu.cn/pypi/web/simple/</td>
</tr>
</tbody>
</table>`},title:"Python修改pip的软件源"}}],["/posts/qt_cpp_call_qml_callback.html",{loader:()=>r(()=>import("./qt_cpp_call_qml_callback.html-BZiEMS_Y.js"),[]),meta:{_blog:{title:"Qt 6 实战：C++ 调用 QML 回调方法（异步场景完整实现）",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","Qt"],excerpt:`
<p>在 Qt 6 开发中，C++ 与 QML 混合编程是常见场景。当 C++ 处理异步操作（如登录验证、网络请求、数据库查询）时，需要将结果通知给 QML 界面，<strong>回调函数</strong>是最直观的通信方式之一。本文将基于你提供的代码框架，补充关键细节、修复潜在问题，并完整实现从 C++ 调用 QML 回调的全流程。</p>
<h2>一、核心场景说明</h2>
<p>我们需要实现：</p>
<ol>
<li>QML 调用 C++ 的 <code>login</code> 方法（传入用户名、密码和两个回调函数：成功回调 <code>onSuccess</code>、失败回调 <code>onFailure</code>）；</li>
<li>C++ 异步处理登录逻辑（模拟耗时操作）；</li>
<li>登录完成后，C++ 调用对应的 QML 回调函数，将结果（成功响应 / 错误信息）传递给 QML。</li>
</ol>`},title:"Qt 6 实战：C++ 调用 QML 回调方法（异步场景完整实现）"}}],["/posts/qt_qml_date_time_picker.html",{loader:()=>r(()=>import("./qt_qml_date_time_picker.html-CaQVIoLp.js"),[]),meta:{_blog:{title:"Qt6 QML 自定义 DateTimePicker 组件：完整实现与使用指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","Qt"],excerpt:`
<p>在 Qt 开发中，原生的日期时间选择组件往往难以满足个性化的 UI 设计和交互需求（如深色主题、自定义时间范围、键盘导航等）。本文基于 Qt6.10 版本，从零实现一款功能完整、交互友好的 DateTimePicker 组件，支持日期 + 时间联动选择、时间范围限制、键盘 / 鼠标双交互、深色主题适配等特性，可直接集成到 QML 项目中。</p>
<h2>一、组件核心特性</h2>
<table>
<thead>
<tr>
<th>特性</th>
<th>说明</th>
</tr>
</thead>
<tbody>
<tr>
<td>深色主题适配</td>
<td>内置统一的深色系样式常量，支持快速切换主题</td>
</tr>
<tr>
<td>完整时间维度选择</td>
<td>支持年、月、日、时、分、秒全维度选择，日历网格可视化展示</td>
</tr>
<tr>
<td>时间范围限制</td>
<td>通过 <code>minDateTime</code>/<code>maxDateTime</code> 限制可选时间范围，禁用超出范围的选项</td>
</tr>
<tr>
<td>双交互模式</td>
<td>支持鼠标点击 / 悬停、键盘方向键 / Tab/Enter/Escape 操作</td>
</tr>
<tr>
<td>智能视觉反馈</td>
<td>选中状态高亮、禁用状态灰显、悬停效果、焦点区域提示</td>
</tr>
<tr>
<td>快捷操作</td>
<td>内置「今天」快捷按钮，一键恢复当前系统时间</td>
</tr>
<tr>
<td>自动月份切换</td>
<td>点击非当前月日期时，自动切换到对应月份</td>
</tr>
</tbody>
</table>`},title:"Qt6 QML 自定义 DateTimePicker 组件：完整实现与使用指南"}}],["/posts/qt_singleton.html",{loader:()=>r(()=>import("./qt_singleton.html-BuDI8Ov2.js"),[]),meta:{_blog:{title:"Qt 优雅实现线程安全单例模式（模板化 + 自动清理）",author:"",date:"2020-01-01T00:00:00.000Z",category:["C++编程"],tag:["C++","Qt"],excerpt:`
<p>在 Qt 开发中，单例模式是高频使用的设计模式，用于全局共享一个实例（如配置管理、网络服务、日志系统等）。一个健壮的 Qt 单例需要满足 <strong>线程安全、自动清理、通用性强、支持任意构造参数</strong> 等核心需求。本文将基于模板封装 + 管理器的设计思路，实现一套可直接复用的单例框架，并详细讲解其设计原理与最佳实践。</p>
<h2>一、单例模式的核心诉求</h2>
<p>在 Qt 环境中，单例的设计需要解决以下关键问题：</p>
<ol>
<li><strong>线程安全：</strong> 多线程并发调用时避免创建多个实例；</li>
<li><strong>自动清理：</strong> 程序退出时自动释放资源，避免内存泄漏（尤其配合 Qt 的 QCoreApplication::aboutToQuit 机制）；</li>
<li><strong>通用性：</strong> 支持任意类作为单例，无需重复编写单例逻辑；</li>
<li><strong>灵活构造：</strong> 支持带参数的构造函数，且不丢失参数语义；</li>
<li><strong>安全校验：</strong> 避免未初始化就调用实例的错误；</li>
<li><strong>可手动控制：</strong> 支持主动初始化 / 销毁单例。</li>
</ol>`},title:"Qt 优雅实现线程安全单例模式（模板化 + 自动清理）"}}],["/posts/quantitative_trading.html",{loader:()=>r(()=>import("./quantitative_trading.html-9PLFleCK.js"),[]),meta:{_blog:{title:"量化交易",author:"",date:"2020-01-01T00:00:00.000Z",category:["量化开发"],tag:["量化交易"],excerpt:`
<p>「程序交易」（Program Trading）也可以称为「量化交易」（Quantitative Trading） ，投资人通过计算机程序「全自动」执行投资交易。</p>
<p>其优势在于可以大量节省时间盯盘，也可以同时关注多种商品。程序交易可以避免人性的主观影响，透过软件严格执行保持交易的一致性。</p>
<h2>什么是量化交易？起源为何？</h2>
<ul>
<li>
<p>量化交易简单来说就是将自己的金融操作方式，用很明确的方式去定义和描述，透过程序去回测验证，评估后确认方法具有交易优势后，让程序依照所设定的规则去执行交易。</p>
</li>
<li>
<p>量化交易开始于1980年代初，大型投资机构利用程序设计的方式将交易规则明确的以程序语言定义，将交易流程系统化，至今有大多数的对冲基金（hedge
fund）用到量化交易。在华尔街，传统的主观操盘手，将面临淘汰的压力，已经很少对冲基金利用基本面来选股了。</p>
</li>
</ul>`},title:"量化交易"}}],["/posts/quic_open_source.html",{loader:()=>r(()=>import("./quic_open_source.html-Blo0ZXdu.js"),[]),meta:{_blog:{title:"QUIC协议开源实现列表",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["QUIC"],excerpt:`
<h2>框架和开源实现</h2>
<h3>C/C++</h3>
<table>
<thead>
<tr>
<th>Name</th>
<th>Version</th>
<th>Roles</th>
<th>Handshake</th>
</tr>
</thead>
<tbody>
<tr>
<td>Microsoft's <a href="https://github.com/microsoft/msquic" target="_blank" rel="noopener noreferrer">MsQuic</a></td>
<td>draft-27/28/29/30/31/32</td>
<td>client, server</td>
<td>TLS 1.3 RFC</td>
</tr>
<tr>
<td>Facebook's <a href="https://github.com/facebookincubator/mvfst" target="_blank" rel="noopener noreferrer">mvfst</a></td>
<td>draft-29</td>
<td>library, client, server</td>
<td>TLS 1.3</td>
</tr>
<tr>
<td>Google's <a href="https://www.chromium.org/quic/playing-with-quic" target="_blank" rel="noopener noreferrer">Chromium</a></td>
<td>Q043, Q046, Q050, T050, T051, draft-27, draft-29</td>
<td>library, client, server</td>
<td>QUIC Crypto, TLS</td>
</tr>
<tr>
<td><a href="https://cwiki.apache.org/confluence/display/TS/QUIC" target="_blank" rel="noopener noreferrer">ats</a> (Apache Traffic Server)</td>
<td>draft-29</td>
<td>client. server</td>
<td>TLS 1.3</td>
</tr>
<tr>
<td>LiteSpeed's <a href="https://github.com/litespeedtech/lsquic" target="_blank" rel="noopener noreferrer">lsquic</a></td>
<td>Draft-32, Draft-29, Draft-28, Draft-27, Q043, Q046, and Q050.</td>
<td>library, client, server</td>
<td>QUIC Crypto, RFC 8446</td>
</tr>
<tr>
<td><a href="https://github.com/ngtcp2/ngtcp2" target="_blank" rel="noopener noreferrer">ngtcp2</a></td>
<td>draft-29, draft-30, draft-31, and draft-32</td>
<td>library, client, server</td>
<td>TLSv1.3 (RFC 8446)</td>
</tr>
<tr>
<td>Cloudflare's <a href="https://github.com/cloudflare/quiche/tree/master/extras/nginx" target="_blank" rel="noopener noreferrer">nginx-cloudflare</a></td>
<td>draft-27, draft-28, draft-29</td>
<td>server</td>
<td>TLSv1.3 (RFC8446)</td>
</tr>
<tr>
<td><a href="https://github.com/private-octopus/picoquic" target="_blank" rel="noopener noreferrer">picoquic</a></td>
<td>draft-32/31/30/29/28/27</td>
<td>library and test tools, test client, test server</td>
<td>TLS 1.3 (using picotls)</td>
</tr>
<tr>
<td><a href="https://github.com/p-quic/pquic" target="_blank" rel="noopener noreferrer">Pluginized QUIC</a></td>
<td>draft-29</td>
<td>library, client, server</td>
<td>TLS 1.3 (using picotls)</td>
</tr>
<tr>
<td><a href="https://github.com/NTAP/quant" target="_blank" rel="noopener noreferrer">quant</a></td>
<td>draft-33, draft-34, v1</td>
<td>library, client, server</td>
<td>TLS 1.3</td>
</tr>
<tr>
<td>Fastly's <a href="https://github.com/h2o/quicly" target="_blank" rel="noopener noreferrer">quicly</a></td>
<td>draft-27</td>
<td>client, server</td>
<td>TLS 1.3 (final)</td>
</tr>
<tr>
<td><a href="https://hg.nginx.org/nginx-quic/" target="_blank" rel="noopener noreferrer">nginx-quic</a></td>
<td>draft-27 .. draft-32</td>
<td>server</td>
<td>TLSv1.3 (RFC8446)</td>
</tr>
<tr>
<td>Alibaba's <a href="https://github.com/alibaba/xquic" target="_blank" rel="noopener noreferrer">xquic</a></td>
<td>draft-29</td>
<td>library</td>
<td>TLSv1.3</td>
</tr>
<tr>
<td>Google's <a href="https://github.com/google/quiche" target="_blank" rel="noopener noreferrer">quiche</a></td>
<td>draft-29</td>
<td>library</td>
<td>TLSv1.3</td>
</tr>
</tbody>
</table>`},title:"QUIC协议开源实现列表"}}],["/posts/reactor.html",{loader:()=>r(()=>import("./reactor.html-DKH66Vid.js"),[]),meta:{_blog:{title:"Reactor模式",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Reactor"],excerpt:`
<h2>参考资料</h2>
<ul>
<li><a href="https://segmentfault.com/a/1190000041306642" target="_blank" rel="noopener noreferrer">《Go组件设计与实现》-netpoll的总结</a></li>
<li><a href="https://www.infoq.cn/article/boeavgkiqmvcj8qjnbxk" target="_blank" rel="noopener noreferrer">Go netpoll I/O 多路复用构建原生网络模型之源码深度解析</a></li>
<li><a href="https://strikefreedom.top/archives/go-netpoll-io-multiplexing-reactor#toc-head-21" target="_blank" rel="noopener noreferrer">Go netpoller 原生网络模型之源码全面揭秘</a></li>
<li><a href="https://segmentfault.com/a/1190000038994423" target="_blank" rel="noopener noreferrer">epoll在Golang中的应用</a></li>
<li><a href="https://colobu.com/2019/02/23/1m-go-tcp-connection/" target="_blank" rel="noopener noreferrer">百万 Go TCP 连接的思考: epoll方式减少资源占用</a></li>
</ul>`},title:"Reactor模式"}}],["/posts/real-time-game-network-protocol-kcp-vs-webrtc-vs-websocket.html",{loader:()=>r(()=>import("./real-time-game-network-protocol-kcp-vs-webrtc-vs-websocket.html-DtLAzt0m.js"),[]),meta:{_blog:{title:"实时游戏网络协议深度对比：KCP vs WebRTC vs WebSocket",author:"",date:"2026-06-08T00:00:00.000Z",category:["游戏开发"],tag:["WebRTC","Websocket","KCP","Kratos-Transport"],excerpt:`
<blockquote>
<p>本文基于 <a href="https://github.com/tx7do/kratos-transport" target="_blank" rel="noopener noreferrer">kratos-transport</a> 项目的实际架构，深入分析三种主流实时通信协议在游戏场景下的性能差异与选型策略。</p>
</blockquote>
<h2>1. 三种协议的协议栈全景</h2>
<h3>1.1 KCP</h3>
<p>KCP 是一个基于 UDP 的可靠传输协议，由 skywind3000 开发。其核心思想是<strong>用带宽换延迟</strong>——通过更激进的重传策略和拥塞控制，在弱网环境下获得远低于 TCP 的延迟。</p>`},title:"实时游戏网络协议深度对比：KCP vs WebRTC vs WebSocket"}}],["/posts/redis_keyspace_notifications.html",{loader:()=>r(()=>import("./redis_keyspace_notifications.html-B9q0jBdl.js"),[]),meta:{_blog:{title:"Redis键空间通知",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Redis"],excerpt:`
<p>有需求，Key到期的时候需要一个通知给服务器端用于感知数据的改变。刚好Redis提供了一个Keyspace Notifications功能，可以让服务器端监听某个Key的到期事件。</p>
<p>官方文档说，这个功能是很耗费CPU的，所以，默认是关闭的。需要开启的话，可以使用命令：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">config <span class="token builtin class-name">set</span> notify-keyspace-events KEA</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Redis键空间通知"}}],["/posts/rest_design_principles.html",{loader:()=>r(()=>import("./rest_design_principles.html-DXACeX9E.js"),[]),meta:{_blog:{title:"REST 设计原则",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["REST"],excerpt:`
<p>我交谈过的大多数开发人员最终都会谈论 REST，他们都希望构建尽可能最好的 REST API。这当然会引发关于什么是好的 REST API 的常见讨论，或者您应该如何确保您的 API 是 REST风格的。有时，气氛会很紧张，所以我决定写一篇文章来解决这个问题。</p>
<p>这篇文章旨在收集我所认为的 REST 背后的主要设计原则。我当然会更新该文档，以反映我的任何不足或任何可以帮助任何有疑问的人的新想法。</p>
<h2>什么是REST</h2>
<p>REST 或“表述性状态传输”是一种架构风格，它定义了 Web 服务的设计和行为方式。REST 定义了一组必须遵循的约束，以便在互联网上的系统之间提供更好的互操作性。遵循这些原则的 Web 服务被认为是 REST风格的。</p>`},title:"REST 设计原则"}}],["/posts/roc_rk3588s_pc_deploy_ai_model.html",{loader:()=>r(()=>import("./roc_rk3588s_pc_deploy_ai_model.html-DKBP-veB.js"),[]),meta:{_blog:{title:"ROC-RK3588S-PC部署AI模型",author:"",date:null,category:[],tag:[],excerpt:`
<h2>硬件基础</h2>
<ul>
<li><strong>CPU</strong>：4×A76@2.4GHz + 4×A55@1.8GHz</li>
<li><strong>NPU</strong>：6TOPS INT8，支持<strong>w8a8/w4a16</strong>量化</li>
<li><strong>内存</strong>：32GB LPDDR5（足够跑 7B 量化模型）</li>
<li><strong>GPU</strong>：Mali-G610 MP4，支持 Vulkan/OpenCL 加速</li>
</ul>
<h2>可跑模型清单（按大小 / 场景）</h2>`},title:"ROC-RK3588S-PC部署AI模型"}}],["/posts/running_coturn_in_docker_a_step_by_step_guide.html",{loader:()=>r(()=>import("./running_coturn_in_docker_a_step_by_step_guide.html-ccsnIx6Q.js"),[]),meta:{_blog:{title:"使用 Docker 部署 CoTURN 新手指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker","CoTURN"],excerpt:`
<p>在本指南中，我们将学习如何在 Docker 容器中运行 CoTURN。COTURN 是一款免费的开源 TURN 服务器，可用于 WebRTC 视频和音频通信以及 VoIP 服务</p>
<h2>先决条件</h2>
<ul>
<li>您应该在系统上安装 docker。了解如何在系统上安装 docker 超出了本文的范围</li>
<li>建议但不要求具备一些 docker 基础知识</li>
</ul>
<h2>安装</h2>
<p>Docker 提供了 CoTURN 镜像，可用于在容器中轻松设置 CoTURN 服务器</p>
<h3>步骤 1 拉取 Docker 镜像</h3>
<p>安装docker coturn。从云存储库Docker Hub中拉取coturn的docker镜像。</p>`},title:"使用 Docker 部署 CoTURN 新手指南"}}],["/posts/rushwind_admin_contract_driven.html",{loader:()=>r(()=>import("./rushwind_admin_contract_driven.html-DQ_ShDL_.js"),__vite__mapDeps([10,11])),meta:{_blog:{title:"RushWind Admin — 契约驱动：291 条路由零手写的工程化拆解",author:"",date:"2026-10-01T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","Protobuf","代码生成","契约测试"],excerpt:`
<blockquote>
<p>大多数后端项目的 API 层是"人肉维护的目录"：路由注册、参数解析、错误码映射、文档注释——四份东西描述同一个事实，靠人保证一致，于是永远不完全一致。RushWind Admin 把这层做成了<strong>编译产物</strong>：Protobuf 是唯一契约，构建期确定性生成路由、错误映射、服务接口与绑定计划——291 条路由、491 条错误状态映射、602 个服务接口（按 RPC 声明数计），零手写；前端 TypeScript 客户端同源于契约，三套前端字节相同。本文拆解这条生成流水线的设计与治理，以及三个真实踩到的暗礁——每一个都值得写成生成器作者的检查清单。</p>
</blockquote>`},title:"RushWind Admin — 契约驱动：291 条路由零手写的工程化拆解"}}],["/posts/rushwind_admin_intro.html",{loader:()=>r(()=>import("./rushwind_admin_intro.html-BGGVieQ6.js"),__vite__mapDeps([12,1,11])),meta:{_blog:{title:"RushWind Admin — 用 Rust 写的企业级中后台，开源了",author:"",date:"2026-10-01T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","中后台","开源项目"],excerpt:`
<blockquote>
<p>中后台大概是世界上被写得最多、也最不被认真对待的软件品类：几乎每家公司都要再写一遍用户、角色、租户、审计，写完还要为它们的安全性、性能与多前端适配反复买单。更麻烦的是，这块代码谁都不敢动——它不产生差异化价值，却出不起事故。<strong>RushWind Admin</strong>（中文名：锐风）把这套底座用 Rust 完整做了一遍：152 个 proto 契约文件、构建期生成 291 条路由、六类审计日志、存储层多租户隔离、TOTP 多因素认证、异步任务队列、SSE 实时推送、脚本级插件系统，外加 React / Vue Element / Vue Vben 三套前端共享同一份生成客户端。本文是它的自我介绍；至于"Go 写业务、Rust 扛平台"的混合架构论证，另有一篇硬核文专门展开。</p>
</blockquote>`},title:"RushWind Admin — 用 Rust 写的企业级中后台，开源了"}}],["/posts/rushwind_admin_monolith_ladder.html",{loader:()=>r(()=>import("./rushwind_admin_monolith_ladder.html-BfDQl2Bs.js"),[]),meta:{_blog:{title:"RushWind Admin — 模块化单体：一个进程与通往微服务的五级阶梯",author:"",date:"2026-11-24T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","架构设计","单体架构","微服务"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个 291 条路由、152 个 proto 文件、22 个顶层包的中后台，为什么整个后端只有一个进程？它和隔壁拆成三个进程的 RushWind CMS 是同一套框架底座——单体是妥协，还是另一种完成度？真到要拆的那天，单体里的每一件产物又去哪里？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/rushwind-admin" target="_blank" rel="noopener noreferrer">RushWind Admin</a> 是一套 Rust 中后台平台，后端是<strong>一个二进制</strong>。它的仓库文档没有为这个形态辩护，只标了一个坐标：一条五级演进阶梯的 <strong>L1，默认永远停在这里</strong>。而阶梯的另一端——L4 多服务——现成的参考实现，正是同底座的 <a href="https://tx7do.github.io/posts/rushwind_cms_minimal_microservices.html" target="_blank" rel="noopener noreferrer">RushWind CMS</a>。</p>`},title:"RushWind Admin — 模块化单体：一个进程与通往微服务的五级阶梯"}}],["/posts/rushwind_admin_tenant_recycle_bin.html",{loader:()=>r(()=>import("./rushwind_admin_tenant_recycle_bin.html-Iw9R-qG0.js"),[]),meta:{_blog:{title:"RushWind Admin — 多租户行级隔离与租户回收站：Viewer 三态、repo_shell! 与全域级联清除",author:"",date:"2026-11-20T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","多租户","数据权限"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个列表查询怎么做到「想查出别家租户的行都漏不掉」？租户被删之后数据去哪了、恢复时凭什么不撞名、彻底清除时怎么不留下孤儿行？</strong></p>
</blockquote>
<p>多租户系统最怕的不是没有隔离，而是"靠每个开发者记得加租户条件"的隔离——新人一个 <code>find_by_id</code> 没带谓词，别家的数据就顺着接口流出去，而且没有人知道。<a href="https://github.com/tx7do/rushwind-admin" target="_blank" rel="noopener noreferrer">RushWind Admin</a> 把隔离做成两层结构：HTTP 门负责"这个租户能不能用这个接口"，数据层谓词负责"这个查询能不能看见那行数据"。删除则更进一步——<strong>delete 不是删除，是停车</strong>。本文把这两层和一条回收站链路全部拆开。</p>`},title:"RushWind Admin — 多租户行级隔离与租户回收站：Viewer 三态、repo_shell! 与全域级联清除"}}],["/posts/rushwind_admin_update_mask.html",{loader:()=>r(()=>import("./rushwind_admin_update_mask.html-D3zPEXVV.js"),[]),meta:{_blog:{title:"RushWind Admin — update_mask 写面：字段级白名单、显式清除与点路径合并",author:"",date:"2026-11-20T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","Protobuf","API设计"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>前端只改了一个昵称，后端凭什么保证其余几十个字段一个都不会被碰坏？「把某字段清空」和「没传这个字段」又怎么在同一个接口里区分？——拆解 update_mask 从契约字段到 SeaORM 赋值行的整条写面链路。</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/rushwind-admin" target="_blank" rel="noopener noreferrer">RushWind Admin</a> 的更新接口是同一个形状：请求体带一个 <code>id</code> 和一个大对象 <code>data</code>。麻烦全在细节里——管理后台的字段动辄几十个，一个"只改昵称"的表单提交，其余字段是原样回传的旧值；只要服务端照单全收，任何一个并发窗口里的旧快照都能把别人刚写进去的值覆盖回去。所以这条写面链路要回答的不是"怎么更新"，而是三个更细的动词：<strong>写（这个字段变了）、清（这个字段要置空）、不动（请求里根本没有它）</strong>。整提交语义只有前两个的混合体，区分不了"清空"和"没传"——这就是 <code>update_mask</code> 存在的理由。这批更新接口的集合，仓库文档称作<strong>写面</strong>（write face）：face 是契约驱动架构的既有词汇——同一份 proto 契约朝不同协议投影出 REST 面、gRPC 面、服务面，写面就是其中承载全部更新写路径的那一张，与查询侧相对。</p>`},title:"RushWind Admin — update_mask 写面：字段级白名单、显式清除与点路径合并"}}],["/posts/rushwind_cms_minimal_microservices.html",{loader:()=>r(()=>import("./rushwind_cms_minimal_microservices.html-D4fg07HU.js"),[]),meta:{_blog:{title:"RushWind CMS — 最小微服务实例：微服务架构的最小完备集",author:"",date:"2026-11-24T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","gRPC","架构设计","微服务"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>微服务架构最少要保留哪几样东西才仍然成立？注册中心、网关、消息总线、分布式事务、服务网格这些"标配"，真的是必需品吗？RushWind CMS 用三个进程、一种内部协议、零控制面中间件，把这套账算到了最小。</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/rushwind-cms" target="_blank" rel="noopener noreferrer">RushWind CMS</a> 是一套 Rust 全栈 Headless 内容平台，后端是三个进程：core-service 独占数据库、admin-api 与 app-api 两道 BFF 对外。姊妹篇<a href="https://tx7do.github.io/posts/rushwind_cms_three_service_topology.html" target="_blank" rel="noopener noreferrer">《三服务拓扑》</a>把每道接缝的机制拆开过——本文换一个视角算总账：<strong>把微服务拆到不能再拆还成立的时候，剩下的那几样东西是什么；传统技术栈里的每一件中间件，又是凭什么被省掉的。</strong></p>`},title:"RushWind CMS — 最小微服务实例：微服务架构的最小完备集"}}],["/posts/rushwind_cms_three_service_topology.html",{loader:()=>r(()=>import("./rushwind_cms_three_service_topology.html-DAt_9k21.js"),[]),meta:{_blog:{title:"RushWind CMS — 三服务拓扑：core 领域层、双 BFF 薄代理与一份契约的双面输出",author:"",date:"2026-11-20T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","gRPC","架构设计"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>一个内容平台为什么要拆成 core-service + 双 BFF 三个进程？BFF 里为什么连一句 SQL 都找不到？同一份 proto 契约又怎么同时长出 REST 和 gRPC 两张脸、喂饱五个前端？</strong></p>
</blockquote>
<p><a href="https://github.com/tx7do/rushwind-cms" target="_blank" rel="noopener noreferrer">RushWind CMS</a> 是一套 Rust 全栈 Headless 内容平台。它的后端是三个进程：<strong>core-service</strong> 是唯一的领域层，独占 PostgreSQL 与 Redis，只对内暴露 gRPC；<strong>admin-api</strong> 与 <strong>app-api</strong> 是两道 BFF，对浏览器与小程序提供 REST + SSE。分工写成一条铁律（仓库根 <code>AGENTS.md</code>）：</p>`},title:"RushWind CMS — 三服务拓扑：core 领域层、双 BFF 薄代理与一份契约的双面输出"}}],["/posts/rushwind_shop_buy_path.html",{loader:()=>r(()=>import("./rushwind_shop_buy_path.html-eLZQ0Oen.js"),[]),meta:{_blog:{title:"RushWind Shop — 一笔订单的穿越：电商买路径上的每一道闸门",author:"",date:"2026-11-26T00:00:00.000Z",category:["Rust编程"],tag:["Rust","RushWind","电商","架构设计"],excerpt:`
<blockquote>
<p>本文回答一个问题：<strong>在契约驱动的 Rust 三服务电商里，从「点击立即购买」到「库存台账落一行 ORDER_DEDUCT」，中间到底经过了什么？</strong> 每一层各自守哪条线，错了谁兜底，哪些地方刻意「不假装成功」。不谈愿景，只拆一条走得通的路。</p>
</blockquote>
<p><a href="https://github.com/tx7do/rushwind-shop" target="_blank" rel="noopener noreferrer">RushWind Shop</a>（风行商城）是一套开源的多语言电商平台：后端 Rust，跑在与 <a href="https://tx7do.github.io/posts/rushwind_cms_minimal_microservices.html" target="_blank" rel="noopener noreferrer">RushWind CMS</a>、<a href="https://tx7do.github.io/posts/rushwind_admin_monolith_ladder.html" target="_blank" rel="noopener noreferrer">RushWind Admin</a> 同一套 <a href="https://github.com/tx7do/rushwind" target="_blank" rel="noopener noreferrer">RushWind 框架</a>底座上—— Protobuf-first 工作流，<code>admin</code> / <code>app</code> 两个无 DB 的瘦网关加一个 <code>core</code> 核心实现。规模实测：契约树 <strong>230 个 proto 文件</strong>，core 挂载 <strong>89 个域服务</strong>（59 个单元测试钉住语义），admin 面 <strong>467 条路由</strong>，app 面 <strong>117 条路由</strong>，黄金 DDL <strong>90 张表</strong>。</p>`},title:"RushWind Shop — 一笔订单的穿越：电商买路径上的每一道闸门"}}],["/posts/saas_rbac.html",{loader:()=>r(()=>import("./saas_rbac.html-BPVSaYxU.js"),[]),meta:{_blog:{title:"SaaS系统RBAC后台权限管理",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["RBAC"],excerpt:`
<p>RBAC 是基于角色的访问控制（Role-Based Access Control ）在 RBAC 中，权限与角色相关联，用户通过成为适当角色的成员而得到这些角色的权限。这就极大地简化了权限的管理。这样管理都是层级相互依赖的，权限赋予给角色，而把角色又赋予用户，这样的权限设计很清楚，管理起来很方便。</p>
<h2>RBAC 简介</h2>
<p>RBAC 认为授权实际上是 <code>Who</code> 、<code>What</code> 、<code>How</code> 三元组之间的关系，也就是 Who 对 What 进行 How 的操作，也就是“主体”对“客体”的操作。</p>`},title:"SaaS系统RBAC后台权限管理"}}],["/posts/schema-driven-kratos-codegen.html",{loader:()=>r(()=>import("./schema-driven-kratos-codegen.html-JB6gZvyh.js"),[]),meta:{_blog:{title:"一套Schema，生成全部代码｜Kratos高效开发新范式",author:"",date:"2026-05-16T00:00:00.000Z",category:["编程技术"],tag:["SDD","Kratos"],excerpt:`
<h2>前言：Kratos微服务开发的长期痛点</h2>
<p>在 Go-Kratos 微服务的日常开发中，开发者始终被<strong>重复编码、多端同步困难、团队规范混乱</strong>三大核心问题困扰，极大拖累了项目迭代效率与工程质量。</p>
<p>传统 Kratos 开发链路十分繁琐：开发者先设计数据库表结构、编写 SQL DDL，再手动编写 ORM 模型、Data 层仓储代码、Service 层基础代码，逐一定义 Protobuf 接口契约，最后还要同步适配前端接口与类型。整条链路高度依赖人工维护，环节多、链路长、极易出错。</p>
<p>长期人工迭代，会衍生一系列顽固的工程化问题：</p>`},title:"一套Schema，生成全部代码｜Kratos高效开发新范式"}}],["/posts/selenium_stale_element_reference.html",{loader:()=>r(()=>import("./selenium_stale_element_reference.html-DR01PrMC.js"),[]),meta:{_blog:{title:"解决Selenium的报错：stale element reference: element is not attached to the page document",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Selenium"],excerpt:`
<p>第一次使用Selenium后，在循环处理时，我遇到了一个莫名其妙的错误，我被卡住了一阵子，故而我留下本文作为备忘录。</p>
<div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code><span class="line">stale element reference: element is not attached to the page document</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"解决Selenium的报错：stale element reference: element is not attached to the page document"}}],["/posts/server_benchmark.html",{loader:()=>r(()=>import("./server_benchmark.html-BhPICTe0.js"),[]),meta:{_blog:{title:"服务器基准测试",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["基准测试"],excerpt:`
<p>基准测试（benchmark）是针对系统设计的一种压力测试，目标是为了掌握系统的行为。</p>
<h2>利特尔法则(Little’s law)</h2>
<p>利特尔法则（英语：Little's law），基于等候理论，由约翰·利特尔在1954年提出。利特尔法则可用于一个稳定的、非占先式的系统中。</p>
<p>利特尔法则可用来确定在途存货的数量。此法则认为，系统中的平均存货等于存货单位离开系统的比率（亦即平均需求率）与存货单位在系统中平均时间的乘积。</p>
<p>利特尔法则的公式描述为：</p>
<p><strong>Lead Time(产出时间) = 存货数量 × 生产节拍</strong> 或 <strong>TH(生产效率) = WIP(存货数量) / CT(周期时间)</strong></p>`},title:"服务器基准测试"}}],["/posts/spine_downgrading_version.html",{loader:()=>r(()=>import("./spine_downgrading_version.html-BCG5AjOO.js"),[]),meta:{_blog:{title:"Spine骨骼动画版本降级",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Spine"],excerpt:`
<h2>下载Skeleton Viewer</h2>
<p>下载页面：<a href="https://zh.esotericsoftware.com/spine-skeleton-viewer" target="_blank" rel="noopener noreferrer">https://zh.esotericsoftware.com/spine-skeleton-viewer</a></p>
<h2>打开界面</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">java</span> <span class="token parameter variable">-jar</span> skeletonViewer.jar</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Spine骨骼动画版本降级"}}],["/posts/stock.html",{loader:()=>r(()=>import("./stock.html-BZ3B6xNG.js"),[]),meta:{_blog:{title:"股票",author:"",date:"2020-01-01T00:00:00.000Z",category:["量化开发"],tag:["股票"],excerpt:`
<h2>交易制度</h2>
<ul>
<li>竞价制度</li>
<li>做市商制度</li>
</ul>
<h3>竞价制度</h3>
<p>撮合交易也叫竞价交易，它由买卖双方直接进行交易，或将委托交给各自的代理经纪商，由代理经纪商将委托者的委托呈交到交易市场，在市场的交易中心以买卖双向价格为基准实行撮合，达成交易。 撮合交易（竞价交易）的类型包括：连续竞价方式和集合竞价方式。</p>
<ul>
<li>集合竞价交易制度（Call Auction Mechanism）</li>
<li>连续竞价交易制度（Continues Auction Mechanism）</li>
</ul>
<h4>集合竞价交易制度（Call Auction Mechanism）</h4>`},title:"股票"}}],["/posts/stupid_robber_problem.html",{loader:()=>r(()=>import("./stupid_robber_problem.html-DwA1T29z.js"),[]),meta:{_blog:{title:"笨贼问题",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["算法"],excerpt:`
<p>3月24日上午10点30分左右，罗某保存了贩卖机上原本的收款码，并将两张伪造二维码贴在了口罩自动贩卖机上。只要有人扫码，他支付宝收到转账，就用自己手机扫一下事先拍好的贩卖机二维码照片完成购买，这样虽然有个时间差，但顾客也能拿到口罩，自己又轻松赚到了差价，为了以假乱真，罗某还设置了首单减一块钱的优惠，买一个口罩需要14元，两个29元。截止到24日下午6时，贩卖机上的二维码被民警发现并撕除，罗某通过此方法共非法获利74元。</p>
<p>新闻来源: <a href="https://www.sohu.com/a/533994769_162758" target="_blank" rel="noopener noreferrer">都要注意！6元口罩突然涨到14元？这个自动贩卖机，一查果然有猫腻！</a></p>`},title:"笨贼问题"}}],["/posts/the_24_best_roguelikes.html",{loader:()=>r(()=>import("./the_24_best_roguelikes.html-Dui1m-ZC.js"),[]),meta:{_blog:{title:"24款最佳Roguelike游戏",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Roguelike"],excerpt:`
<p>roguelike 的魅力在于：重复奖励和诱人的希望，无论是因为你收集的新工具、你开发的新技能，还是你增强的新统计数据，你的下一次运行都会更加成功比最后一次。Roguelike 游戏很难停止，因为通常情况下，你会在某些方面有所进步。</p>
<p>尽管 Roguelike 的流行是最近才出现的现象，但其历史可以追溯到 40 多年前——准确地说，是从 1980 年开始。</p>
<p>尽管如此，Roguelike 游戏直到最近十年左右才进入主流。事实上，它们已经变得如此流行。天哪，2021 年最好的游戏之一是 PlayStation 工作室的 Roguelike 游戏。这导致了市场的某种程度的饱和，通常很难知道数百种游戏中哪一款最适合您。这就是我们进来的地方。</p>`},title:"24款最佳Roguelike游戏"}}],["/posts/thingsboard_device_credentials.html",{loader:()=>r(()=>import("./thingsboard_device_credentials.html-IC4XTHxJ.js"),[]),meta:{_blog:{title:"ThingsBoard设备登陆认证",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["ThingsBoard"],excerpt:`
<h2>ThingsBoard设备有关的表</h2>
<p><img src="/assets/images/thingsboard/thingsboard_device_table.png" alt="thingsboard_device_table"></p>
<ul>
<li><strong>device_profile</strong> 这个表相当于国内的“产品”的概念</li>
<li><strong>ota_package</strong> 这个表是OTA升级包相关的数据</li>
<li><strong>device</strong> 这个表是设备的数据</li>
<li><strong>device_credentials</strong> 这个表是设备的登陆验证凭证信息</li>
</ul>`},title:"ThingsBoard设备登陆认证"}}],["/posts/thingsboard_device_provision.html",{loader:()=>r(()=>import("./thingsboard_device_provision.html-BfIFs6-L.js"),[]),meta:{_blog:{title:"ThingsBoard设备激活",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["ThingsBoard"],excerpt:`
<ul>
<li>HTTP POST <code>/provision</code></li>
</ul>
<p>递交给<code>HttpTransportContext</code></p>
<p>传递到了<code>DefaultTransportService::process</code>当中做处理。</p>
<div class="language-java line-numbers-mode" data-highlighter="prismjs" data-ext="java"><pre><code><span class="line"><span class="token keyword">public</span> <span class="token keyword">enum</span> <span class="token class-name">DeviceProfileProvisionType</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token constant">DISABLED</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token constant">ALLOW_CREATE_NEW_DEVICES</span><span class="token punctuation">,</span></span>
<span class="line">    <span class="token constant">CHECK_PRE_PROVISIONED_DEVICES</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"ThingsBoard设备激活"}}],["/posts/thingsboard_rule_engine.html",{loader:()=>r(()=>import("./thingsboard_rule_engine.html-BwNd28nD.js"),[]),meta:{_blog:{title:"ThingsBoard 规则引擎分析",author:"",date:"2020-01-01T00:00:00.000Z",category:["物联网开发"],tag:["ThingsBoard"],excerpt:`
<hr>
<h2>微服务系统架构</h2>
<p><img src="/assets/images/thingsboard/thingsboard_microservices_architecture.png" alt="系统架构"></p>
<h2>规则引擎系统架构</h2>
<p><img src="/assets/images/thingsboard/rule-engine-architecture.svg" alt="系统架构"></p>
<h2>系统默认的规则链</h2>
<p><img src="/assets/images/thingsboard/thingsboard_defualt_rule_chain.svg" alt="规则链"></p>`},title:"ThingsBoard 规则引擎分析"}}],["/posts/timestamp.html",{loader:()=>r(()=>import("./timestamp.html--8l-mRMY.js"),[]),meta:{_blog:{title:"Unix时间戳",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["时间戳"],excerpt:`
<hr>
<h2>关于Unix时间戳(Unix timestamp)</h2>
<p><code>时间戳(Timestamp)</code> 也被称作为 <code>Unix时间戳(Unix timestamp)</code>，或称<code>Unix时间(Unix time)</code>、<code>POSIX时间(POSIX time)</code>，是一种时间表示方式，定义为从<code>世界协调时间（Coordinated Universal Time，即UTC）</code>或称 <code>格林威治时间</code>的 <code>1970年01月01日00时00分00秒（00:00:00 GMT）</code> 起至现在的总秒数。Unix时间戳不仅被使用在Unix系统、类Unix系统中，也在许多其他操作系统中被广泛采用。</p>`},title:"Unix时间戳"}}],["/posts/traditional-cms-heavy-try-gowind-headless.html",{loader:()=>r(()=>import("./traditional-cms-heavy-try-gowind-headless.html-U_16aWBE.js"),[]),meta:{_blog:{title:"传统 CMS 太笨重？试试 Headless 架构的 GoWind，轻量又强大",author:"",date:"2026-04-09T00:00:00.000Z",category:["GoWind风行"],tag:["Golang","Go-Kratos","GoWind"],excerpt:`
<p>做企业官网、资讯平台、多端内容分发，你是否也被传统 CMS 的“笨重”折磨？部署时要配置一堆环境，启动慢到让人耐心耗尽，多端适配还要重复开发，稍微调整一下页面就要动后端代码，内存占用居高不下，运维起来更是费心费力。</p>
<p>在“轻量高效、多端融合”成为主流需求的今天，传统 CMS（如 PHP 系的 WordPress、织梦，Java 系的 Jeecms）的单体架构早已跟不上节奏。而 <strong>Headless 架构（无头架构）</strong> 的风行 GoWind，凭借 Go 语言原生优势与 Headless 核心设计，彻底打破传统 CMS 的桎梏，用“轻量不简陋、强大不复杂”的体验，成为中小企业、开发者的首选 CMS 解决方案。</p>`},title:"传统 CMS 太笨重？试试 Headless 架构的 GoWind，轻量又强大"}}],["/posts/tsdb_es.html",{loader:()=>r(()=>import("./tsdb_es.html-6pntRVPh.js"),[]),meta:{_blog:{title:"时序数据库应用 - ElasticSearch",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["时序数据库"],excerpt:`
<h2>数据库简介</h2>
<h2>搭建本地Docker数据库</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">docker</span> pull bitnami/elasticsearch:latest</span>
<span class="line"></span>
<span class="line"><span class="token function">docker</span> run <span class="token parameter variable">-d</span> <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">--name</span> elasticsearch-test <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-p</span> <span class="token number">9200</span>:9200 <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-p</span> <span class="token number">9300</span>:9300 <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> <span class="token assign-left variable">ELASTICSEARCH_USERNAME</span><span class="token operator">=</span>elastic <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> <span class="token assign-left variable">ELASTICSEARCH_PASSWORD</span><span class="token operator">=</span>elastic <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> <span class="token assign-left variable">xpack.security.enabled</span><span class="token operator">=</span>true <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> <span class="token assign-left variable">discovery.type</span><span class="token operator">=</span>single-node <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> <span class="token assign-left variable">http.cors.enabled</span><span class="token operator">=</span>true <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> http.cors.allow-origin<span class="token operator">=</span>http://localhost:13580,http://127.0.0.1:13580 <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> http.cors.allow-headers<span class="token operator">=</span>X-Requested-With,X-Auth-Token,Content-Type,Content-Length,Authorization <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-e</span> http.cors.allow-credentials<span class="token operator">=</span>true <span class="token punctuation">\\</span></span>
<span class="line">bitnami/elasticsearch:latest</span>
<span class="line"></span>
<span class="line"><span class="token function">docker</span> pull appbaseio/dejavu:latest</span>
<span class="line"></span>
<span class="line"><span class="token function">docker</span> run <span class="token parameter variable">-d</span> <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">--name</span> dejavu-test <span class="token punctuation">\\</span></span>
<span class="line"><span class="token parameter variable">-p</span> <span class="token number">13580</span>:1358 <span class="token punctuation">\\</span></span>
<span class="line">appbaseio/dejavu:latest</span>
<span class="line"></span>
<span class="line"></span>
<span class="line">http://localhost:13580/</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"时序数据库应用 - ElasticSearch"}}],["/posts/tsdb_mongo.html",{loader:()=>r(()=>import("./tsdb_mongo.html-B2GSfoTN.js"),[]),meta:{_blog:{title:"时序数据库应用 - MongoDB",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["时序数据库"],excerpt:`
<h2>数据库简介</h2>
<h2>搭建本地Docker数据库</h2>
<h2>参考资料</h2>
`},title:"时序数据库应用 - MongoDB"}}],["/posts/tsdb_timescale.html",{loader:()=>r(()=>import("./tsdb_timescale.html-D11reS92.js"),[]),meta:{_blog:{title:"时序数据库应用 -TimeScaleDB",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["时序数据库"],excerpt:`
<hr>
<h2>数据库简介</h2>
<img src="https://www.timescale.com/images/icon.png" width="120px">
<p>TimescaleDB是基于PostgreSQL的时序数据库插件，完全继承了PostgreSQL的功能，TimescaleDB是一个开放源代码的时间序列数据库，针对快速提取和复杂查询进行了优化。它使用“完整的SQL”，并且与传统的关系数据库一样易于使用，但是扩展的方式以前只适用于NoSQL数据库。与这两种方案(关系型和NoSQL)所要求的权衡相比，TimescaleDB为时间序列数据提供了两种方案的最佳选择:</p>`},title:"时序数据库应用 -TimeScaleDB"}}],["/posts/types_of_exchanges_stock_options_crypto_and_more.html",{loader:()=>r(()=>import("./types_of_exchanges_stock_options_crypto_and_more.html-BwqcMgtO.js"),[]),meta:{_blog:{title:"交易所类型：股票、期权、加密货币等",author:"",date:"2020-01-01T00:00:00.000Z",category:["量化开发"],tag:["交易所"],excerpt:`
<p>有多种类型的交易所可以促进金融工具的交易。最常见的交易所类型是：</p>
<h2>股票(Stock) 和 ETF 交易所</h2>
<p>股票和 ETF 交易所受美国证券交易委员会( SEC )监管，是最常见和最知名的资产交易所类型。股票和 ETF 交易所允许投资者和交易者买卖股票和交易所交易基金 ( ETF )。</p>
<p>股票代表着对公司的所有权，可以像任何其他类型的资产一样买卖。ETF 是在证券交易所交易的投资基金，由股票、债券、商品和/或其他资产的投资组合组成。</p>
<h2>期权(Options)交易所</h2>
<p>期权交易所受美国商品期货交易委员会 ( CFTC )监管，是一种衍生资产交易所。期权交易所允许交易者买卖期权合约。</p>`},title:"交易所类型：股票、期权、加密货币等"}}],["/posts/typescript_ip_computer.html",{loader:()=>r(()=>import("./typescript_ip_computer.html-DR5upL2p.js"),[]),meta:{_blog:{title:"TypeScript IP 计算器",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["TypeScript"],excerpt:`
<h2>验证IP有效性</h2>
<div class="language-typescript line-numbers-mode" data-highlighter="prismjs" data-ext="ts"><pre><code><span class="line"><span class="token comment">// 验证IP有效性</span></span>
<span class="line"><span class="token keyword">function</span> <span class="token function">isValidIP</span><span class="token punctuation">(</span>ip<span class="token operator">:</span> <span class="token builtin">string</span><span class="token punctuation">)</span><span class="token operator">:</span> <span class="token builtin">boolean</span> <span class="token punctuation">{</span></span>
<span class="line">  <span class="token keyword">const</span> reg <span class="token operator">=</span> <span class="token regex"><span class="token regex-delimiter">/</span><span class="token regex-source language-regex">^(\\d{1,2}|1\\d\\d|2[0-4]\\d|25[0-5])\\.(\\d{1,2}|1\\d\\d|2[0-4]\\d|25[0-5])\\.(\\d{1,2}|1\\d\\d|2[0-4]\\d|25[0-5])\\.(\\d{1,2}|1\\d\\d|2[0-4]\\d|25[0-5])$</span><span class="token regex-delimiter">/</span></span></span>
<span class="line">  <span class="token keyword">return</span> reg<span class="token punctuation">.</span><span class="token function">test</span><span class="token punctuation">(</span>ip<span class="token punctuation">)</span><span class="token punctuation">;</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"TypeScript IP 计算器"}}],["/posts/typescript_minio_upload_file.html",{loader:()=>r(()=>import("./typescript_minio_upload_file.html-Yl-kgH8C.js"),[]),meta:{_blog:{title:"JavaScript/TypeScript 前端实现文件上传到 MinIO 完整指南",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["TypeScript"],excerpt:`
<p>以往前端实现文件上传到服务端，常用方案为 HTTP 上传或 FTP 上传，但这两种方式均存在明显短板：HTTP 上传易受网络波动影响，可靠性较差；FTP 配置复杂且安全性不足。随着对象存储服务（Object Storage Service, OSS）的普及，这一问题得到了有效解决。
对象存储（基于对象的存储）是一种专为海量非结构化数据设计的存储架构。与传统存储不同，它将数据封装为独立对象，捆绑元数据和唯一标识符，便于快速查找与访问。OSS 提供与平台无关的 RESTful API 接口，支持在任意应用、任意时间、任意地点存储和访问各类数据。</p>
<p>目前主流的开源 OSS 方案包括 <a href="(https://min.io/)">MinIO</a>和<a href="(https://ceph.io/en/)">Ceph</a>。其中 MinIO 凭借轻量、易用、兼容 S3 接口等优势，使用率持续攀升，成为开源对象存储的首选方案之一。本文将详细介绍如何基于 JavaScript/TypeScript 前端实现文件上传到 MinIO。</p>`},title:"JavaScript/TypeScript 前端实现文件上传到 MinIO 完整指南"}}],["/posts/ubuntu_install_cmake.html",{loader:()=>r(()=>import("./ubuntu_install_cmake.html-Buxd89d7.js"),[]),meta:{_blog:{title:"Ubuntu安装CMake",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["CMake"],excerpt:`
<h2>1. 使用Apt安装</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">sudo</span> <span class="token function">apt</span> update<span class="token punctuation">;</span> <span class="token function">sudo</span> <span class="token function">apt</span> upgrade<span class="token punctuation">;</span></span>
<span class="line"><span class="token function">sudo</span> <span class="token function">apt</span> <span class="token function">install</span> cmake<span class="token punctuation">;</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Ubuntu安装CMake"}}],["/posts/ubuntu_install_coturn.html",{loader:()=>r(()=>import("./ubuntu_install_coturn.html-Bt9ynj5f.js"),[]),meta:{_blog:{title:"Ubuntu 安装 CoTURN",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["CoTURN"],excerpt:`
<h2>使用apt安装</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">sudo</span> <span class="token function">apt-get</span> <span class="token parameter variable">-y</span> update</span>
<span class="line"><span class="token function">sudo</span> <span class="token function">apt-get</span> <span class="token parameter variable">-y</span> <span class="token function">install</span> coturn</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Ubuntu 安装 CoTURN"}}],["/posts/unity-code-and-asset-encryption.html",{loader:()=>r(()=>import("./unity-code-and-asset-encryption.html-Rz22YzpI.js"),[]),meta:{_blog:{title:"Unity 代码与资源加密：从「加个壳」到一层层拆掉你的保护",author:"",date:"2026-12-18T00:00:00.000Z",category:["游戏开发"],tag:["Unity","加密","Addressables","HybridCLR","逆向"],excerpt:`
<p>先说一个不太好听的结论：<strong>客户端加密不防破解，它只提高破解成本。</strong></p>
<p>任何能在你手机上运行的程序，密钥最终一定也在那台手机上。攻击者有一台设备、有足够的时间、有 IDA 和 frida，就没有绝对安全的方案。所以做加密之前得先想清楚：你要挡的是谁、要花他多少时间、你能接受多少性能代价。</p>
<p>这篇文章讲的是我们在一套 Unity 6 + HybridCLR + Addressables 的模板工程里，把「资源与代码加密」做成一套可用的东西时，真实遇到的坑、量到的数、以及几个<strong>和教科书说法相反</strong>的实测结论。不是概念科普，是可以对着代码复核的工程记录。</p>`},title:"Unity 代码与资源加密：从「加个壳」到一层层拆掉你的保护"}}],["/posts/unity_asset_bundle_file_format.html",{loader:()=>r(()=>import("./unity_asset_bundle_file_format.html-CstckrJ2.js"),[]),meta:{_blog:{title:"Unity AssetBundle文件",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Unity"],excerpt:`
<h2>什么是AssetBundle</h2>
<p>AssetBundle 为资源的集合，可包含贴图(Textures)，材质(Materials)，声音(Audio)，动画资源(Animation Clips &amp; Animator controllers)，文字(Text assets)，甚至场景(Scenes) 等各式资源，允许游戏在运行时向远端服务器(Remote server)，要求载入AssetBundle 并且使用里头的资源。</p>
<p>因此可以利用AssetBundle 功能来制作关卡更新资源包，下载新的关卡资源，即是DLC (Downloadable content)。亦可用来更新游戏，例如特殊节庆时，更新游戏贴图材质，让游戏与玩家一同过节。</p>`},title:"Unity AssetBundle文件"}}],["/posts/upgrade_unity_project.html",{loader:()=>r(()=>import("./upgrade_unity_project.html-DluRc2zC.js"),[]),meta:{_blog:{title:"升级旧版本的Unity项目",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Unity"],excerpt:`
<h2>UnityEngine.Application' does not contain a definition for bundleIdentifier'</h2>
<p>把 <code>Application.bundleIdentifier</code>修改为<code>Application.identifier</code>。</p>
<h2>升级粒子系统</h2>
<p>Unity2018.2.x之后，旧版 Particle System 相关API就完全移除掉了，这个升级器是Unity官方发布的，它可以<code>ParticleEmitter</code>, <code>ParticleAnimator</code>, <code>ParticleRenderer</code>等组件转换为<code>ParticleSystem</code> 和 <code>ParticleSystemRenderer</code>组件。</p>`},title:"升级旧版本的Unity项目"}}],["/posts/user_portrait.html",{loader:()=>r(()=>import("./user_portrait.html-DVaaMdiD.js"),[]),meta:{_blog:{title:"用户画像",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["用户画像"],excerpt:`
<h2>用户画像的3种标签类型</h2>
<p>用户画像建模其实就是对用户“打标签”，从对用户打标签的方式来看，一般分为3种类型：①统计类标签；②规则类标签；③机器学习挖掘类标签。</p>
<p>下面我们介绍这3种类型的标签的区别：</p>
<ol>
<li>
<p>统计类标签</p>
<p>这类标签是最为基础也最为常见的标签类型，例如，对于某个用户来说，其性别、年龄、城市、星座、近7日活跃时长、近7日活跃天数、近7日活跃次数等字段可以从用户注册数据、用户访问、消费数据中统计得出。该类标签构成了用户画像的基础。</p>
</li>
<li>
<p>规则类标签</p>
<p>该类标签基于用户行为及确定的规则产生。例如，对平台上“消费活跃”用户这一口径的定义为“近30天交易次数≥2”。在实际开发画像的过程中，由于运营人员对业务更为熟悉，而数据人员对数据的结构、分布、特征更为熟悉，因此规则类标签的规则由运营人员和数据人员共同协商确定；</p>
</li>
<li>
<p>机器学习挖掘类标签</p>
<p>该类标签通过机器学习挖掘产生，用于对用户的某些属性或某些行为进行预测判断。例如，根据一个用户的行为习惯判断该用户是男性还是女性、根据一个用户的消费习惯判断其对某商品的偏好程度。该类标签需要通过算法挖掘产生。</p>
</li>
</ol>`},title:"用户画像"}}],["/posts/using_pgbouncer_to_improve_performance_and_reduce_the_load_on_postgresql.html",{loader:()=>r(()=>import("./using_pgbouncer_to_improve_performance_and_reduce_the_load_on_postgresql.html-BJfYAT_2.js"),[]),meta:{_blog:{title:"使用 PgBouncer 提高性能并减少 PostgreSQL 的负载",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["PgBouncer"],excerpt:`
<p><img src="/assets/images/postgresql/pgbouncer.png" alt="如何改进 PostgreSQL 数据库服务器架构连接管理"></p>
<p>这篇博文将会逐步介绍如何使用 PgBouncer 连接池来改进 PostgreSQL 数据库服务器架构连接管理、减少 PostgreSQL 服务器上的负载并提高性能。</p>
<p>以下是我们在本文中将要讲解的内容的细分主题：</p>
<ul>
<li>PostgreSQL 数据库服务器如何工作</li>
<li>使用 PgBouncer 池化器提高效率</li>
<li>如何安装和配置 PgBouncer</li>
</ul>`},title:"使用 PgBouncer 提高性能并减少 PostgreSQL 的负载"}}],["/posts/vite_permission_denied.html",{loader:()=>r(()=>import("./vite_permission_denied.html-BgzgjOeP.js"),[]),meta:{_blog:{title:"Vite permission denied 问题",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Vite"],excerpt:`
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"> ERROR  error when starting dev server:                                                                                                                                                                                                                                <span class="token number">11</span>:51:39  </span>
<span class="line">Error: listen EACCES: permission denied <span class="token number">0.0</span>.0.0:3100</span>
<span class="line">    at Server.setupListenHandle <span class="token punctuation">[</span>as _listen2<span class="token punctuation">]</span> <span class="token punctuation">(</span>node:net:1723:21<span class="token punctuation">)</span></span>
<span class="line">    at listenInCluster <span class="token punctuation">(</span>node:net:1788:12<span class="token punctuation">)</span></span>
<span class="line">    at Server.listen <span class="token punctuation">(</span>node:net:1876:7<span class="token punctuation">)</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"Vite permission denied 问题"}}],["/posts/vue_low_version_problem.html",{loader:()=>r(()=>import("./vue_low_version_problem.html-BgVbfWRG.js"),[]),meta:{_blog:{title:"Vue低版本引起的问题",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Vue"],excerpt:`
<h2>Sass在v4.3.0版本之前使用node-sass需要原生编译libsass导致的问题</h2>
<p><code>Sass</code>在<code>v4.3.0</code>版本之前都是使用的<code>node-sass</code>，而<code>node-sass</code>的底层依赖 <code>libsass</code>，<code>libsass</code>是一个原生库，因此，在Windows下面需要强制用户必须安装<code>python2</code>和<code>Visual Studio</code>才能编译成功。这并不是一件很友好的事情，而且经常导致编译不成功。</p>`},title:"Vue低版本引起的问题"}}],["/posts/webgl_engine.html",{loader:()=>r(()=>import("./webgl_engine.html-DZFqhP2p.js"),[]),meta:{_blog:{title:"WebGL的图形引擎",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["WebGL"],excerpt:`
<h2>引擎列表</h2>
<table>
<thead>
<tr>
<th>名称</th>
<th>语言</th>
<th>特点</th>
</tr>
</thead>
<tbody>
<tr>
<td><a href="https://github.com/mrdoob/three.js/" target="_blank" rel="noopener noreferrer">ThreeJS</a></td>
<td>ES5</td>
<td></td>
</tr>
<tr>
<td><a href="https://github.com/BabylonJS/Babylon.js" target="_blank" rel="noopener noreferrer">BabylonJS</a></td>
<td>TypeScript</td>
<td></td>
</tr>
<tr>
<td><a href="https://github.com/daybrush/scenejs" target="_blank" rel="noopener noreferrer">SceneJS</a></td>
<td>TypeScript</td>
<td></td>
</tr>
<tr>
<td><a href="https://github.com/CesiumGS/cesium" target="_blank" rel="noopener noreferrer">CesiumJS</a></td>
<td>ES5</td>
<td></td>
</tr>
<tr>
<td><a href="https://github.com/playcanvas/engine" target="_blank" rel="noopener noreferrer">PlayCanvas</a></td>
<td>ES5</td>
<td></td>
</tr>
<tr>
<td><a href="https://www.egret.com/" target="_blank" rel="noopener noreferrer">Egret</a></td>
<td>ES5</td>
<td></td>
</tr>
<tr>
<td><a href="https://www.layabox.com/" target="_blank" rel="noopener noreferrer">LayaBox</a></td>
<td>ES5</td>
<td></td>
</tr>
<tr>
<td><a href="https://github.com/potree/potree//" target="_blank" rel="noopener noreferrer">potree</a></td>
<td>ES5</td>
<td></td>
</tr>
</tbody>
</table>`},title:"WebGL的图形引擎"}}],["/posts/webrtc_video_calling_with_flutter.html",{loader:()=>r(()=>import("./webrtc_video_calling_with_flutter.html-Bt8vAuZ8.js"),[]),meta:{_blog:{title:"使用 Flutter 进行 WebRTC 视频通话",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["WebRTC"],excerpt:`
<h2>介绍</h2>
<p>Flutter 上的 WebRTC 通常通过flutter_webrtc 库实现，该库包含 Flutter 支持的所有平台所需的 WebRTC 代码。该插件抽象出了 WebRTC 中几个难以实现的部分，本文构建的应用程序基于插件中给出的示例代码。</p>
<p>在本教程中，我们将向 Flutter 应用程序添加基于 WebRTC 的通话解决方案。</p>
<h2>设置 flutter_webrtc 插件</h2>
<p>必须设置各种组件才能实现完整的视频通话体验。第一个是将基础 WebRTC 插件添加到您的 Flutter 应用。在本课中，我们仅关注 Android 和 iOS，但请注意，可能需要进行额外设置才能在其他平台上设置类似的体验。</p>`},title:"使用 Flutter 进行 WebRTC 视频通话"}}],["/posts/weight_random_algorithm.html",{loader:()=>r(()=>import("./weight_random_algorithm.html-CUAEPUtV.js"),[]),meta:{_blog:{title:"加权随机（Weight random）算法",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["加权随机","算法"],excerpt:`
<ol>
<li>Linear Scan（线性扫描）</li>
<li>Binary Search（二叉查找）</li>
<li>Hopscotch Selection（跳房子）</li>
<li>Alias Method（别名方法）</li>
</ol>
<h2>Linear Scan（线性扫描）</h2>
<h2>Binary Search（二叉查找）</h2>
<h2>Hopscotch Selection（跳房子）</h2>
<h2>Walker-Vose Alias Method（别名方法）</h2>
<p>别名采样方法分为两个步骤：</p>
<ol>
<li>做表；</li>
<li>根据表进行采样。</li>
</ol>`},title:"加权随机（Weight random）算法"}}],["/posts/what_is_bi.html",{loader:()=>r(()=>import("./what_is_bi.html-Brcdp8MB.js"),[]),meta:{_blog:{title:"什么是BI",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["BI"],excerpt:`
<h2>BI的定义</h2>
<p><strong>BI</strong>全称：<strong>商业智能（Business Intelligence）</strong>，在传统企业中，它是一套完整的解决方案。将企业的数据有效整合，快速制作出报表以作出决策。商业智能BI在数据架构中处于前端分析的位置，其核心作用是对获取数据的多维度分析、数据的切片、数据的上钻和下钻、cube等。通过ETL数据抽取、转化形成一个完整的数据仓库、然后对数据仓库的数据进行抽取，而后是商业智能的前端分析和展示。</p>
<h2>BI的用途</h2>
<p>BI工具主要有两种用途。一种是利用BI制作自动化报表，数据类工作每天都会接触大量数据，并且需要整理汇总，这是一块很大的工作量。这部分工作可以交给BI自动化完成，从数据规整、建模到下载。</p>`},title:"什么是BI"}}],["/posts/what_is_data_lineage.html",{loader:()=>r(()=>import("./what_is_data_lineage.html-DTQqExT-.js"),[]),meta:{_blog:{title:"什么是数据血缘",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["数据血缘"],excerpt:`
<p>大数据时代，数据的来源极其广泛，各种类型的数据在快速产生，数据也是爆发性增长。从数据的产生，通过加工融合流转产生新的数据，到最终消亡，数据之间的关联关系可以称之为数据血缘关系。在数据中台的大背景下，数仓的开发者经常需要解决以下问题：</p>
<p>面对成百上千张的数据表，不知道该如何关联，也不知道这些表具有什么业务价值</p>
<p>执行过长，慢的无法忍受的SQL脚本，却不敢轻易进行整改</p>
<p>数据表是否包含机密数据需要被清理，以及这些机密数据是否被转存导致权限放大</p>
<p>其实，以上的这些问题都可以统一归类为数据发现问题。大部分企业会针对离线数仓任务进行SQL分析，构建表和字段的血缘关系，数据发现包括但不限于: 数据 表/列的业务分类分级和机密字段识别等。</p>`},title:"什么是数据血缘"}}],["/posts/what_is_roguelike_roguelite.html",{loader:()=>r(()=>import("./what_is_roguelike_roguelite.html-CaNdLXih.js"),[]),meta:{_blog:{title:"Roguelike与Roguelite究竟是什么？",author:"",date:"2020-01-01T00:00:00.000Z",category:["游戏开发"],tag:["Roguelike","Roguelite"],excerpt:`
<p>如果有留意独立游戏，应该不时会看到「<code>Roguelike</code>」或「<code>Roguelite</code>」等字眼，我们介绍过的独立游戏中亦不乏此类作品。下文会为大家科普「Roguelike」的种种，以后看到游戏介绍中有这些字眼时，便知道是否自己想玩的类型了。</p>
<h2>《Rogue》的诞生</h2>
<p>原来「Roguelike」并不是一个生字，而是由「Rogue」及「like」两字组成，指的是「像Rogue的游戏」。《Rogue》，全名《Rogue: Exploring the Dungeons of Doom》，是由Michael Toy 和Glenn Wichman开发的地下城冒险游戏，当时两人都是加州大学克鲁兹分校的学生。</p>`},title:"Roguelike与Roguelite究竟是什么？"}}],["/posts/why_is_protobbuf_3_design_such_like_this.html",{loader:()=>r(()=>import("./why_is_protobbuf_3_design_such_like_this.html-Biipu_gg.js"),[]),meta:{_blog:{title:"设计思考 - Protocol Buffers 3 为什么这样设计",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Protocol"],excerpt:`
<p>简单是一件非常困难的事！而深思熟虑的简单，可以给我们与学习最多的思考</p>
<p>Protocol Buffer 的第 3 版删除了一些特性（required, optional...），并且在默认值的设计上，做出了一个看起来很危险的重要决定。乍看之下匪夷所思，网路上也引起多人<a href="https://github.com/google/protobuf/issues/359" target="_blank" rel="noopener noreferrer">讨论</a>。通常这种去掉重要功能的决定，都有非常的理由，尝试理解别人的设计，可以让我们看得更远。现在，就让我们尝试从google的角度，思考一下Protocol Buffer的设计吧！</p>`},title:"设计思考 - Protocol Buffers 3 为什么这样设计"}}],["/posts/wifi_crack.html",{loader:()=>r(()=>import("./wifi_crack.html-d8u7KqSN.js"),[]),meta:{_blog:{title:"破解 WiFi 密码",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["WiFi"],excerpt:`
<h2>查看网卡名称</h2>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">ifconfig</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"破解 WiFi 密码"}}],["/posts/windows_docker_desktop_release_disk.html",{loader:()=>r(()=>import("./windows_docker_desktop_release_disk.html-9H1Aepv1.js"),[]),meta:{_blog:{title:"Windows下释放Docker所占用的WSL磁盘空间",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Docker","WSL"],excerpt:`
<p>使用下面的命令清理镜像：</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line"><span class="token function">docker</span> system prune</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Windows下释放Docker所占用的WSL磁盘空间"}}],["/posts/windows_install_flutter.html",{loader:()=>r(()=>import("./windows_install_flutter.html-DhfUcnnO.js"),[]),meta:{_blog:{title:"Windows安裝Flutter开发环境",author:"",date:"2020-01-01T00:00:00.000Z",category:["编程技术"],tag:["Windows","Flutter"],excerpt:`
<h2>安装Flutter</h2>
<div class="language-powershell line-numbers-mode" data-highlighter="prismjs" data-ext="powershell"><pre><code><span class="line">scoop install flutter</span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div></div></div>`},title:"Windows安裝Flutter开发环境"}}],["/posts/windows_server_deploy_docker.html",{loader:()=>r(()=>import("./windows_server_deploy_docker.html-C-f8mhqn.js"),[]),meta:{_blog:{title:"Windows Server 部署 Docker",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Windows","Flutter"],excerpt:`
<p>Docker Desktop安装不了，只能安装Docker Toolbox。</p>
<p>通过国内镜像站下载：</p>
<ul>
<li>阿里云：<a href="https://mirrors.aliyun.com/docker-toolbox/windows/docker-toolbox/" target="_blank" rel="noopener noreferrer">https://mirrors.aliyun.com/docker-toolbox/windows/docker-toolbox/</a></li>
<li>DaoCloud： <a href="https://get.daocloud.io/toolbox/" target="_blank" rel="noopener noreferrer">https://get.daocloud.io/toolbox/</a></li>
</ul>`},title:"Windows Server 部署 Docker"}}],["/posts/wsl2_reboot.html",{loader:()=>r(()=>import("./wsl2_reboot.html-jn8Nmajf.js"),[]),meta:{_blog:{title:"WSL2重启",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Windows","WSL"],excerpt:`
<p>列出WSL子系统</p>
<div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code><span class="line">wslconfig /list</span>
<span class="line">wsl <span class="token parameter variable">--list</span></span>
<span class="line">wsl <span class="token parameter variable">-l</span> <span class="token parameter variable">-v</span></span>
<span class="line"></span></code></pre>
<div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`},title:"WSL2重启"}}],["/posts/wsl2_set_proxy.html",{loader:()=>r(()=>import("./wsl2_set_proxy.html-By9mCOI0.js"),[]),meta:{_blog:{title:"WSL2设置网络代理",author:"",date:"2020-01-01T00:00:00.000Z",category:["运维技术"],tag:["Windows","WSL"],excerpt:`
<p>为了生计所迫，有时候不得不需要在WSL2下面使用代理。</p>
<h2>获取到宿主的访问IP地址</h2>
<p>WSL2要访问宿主的服务，并没有那么容易，并不能简单的通过127.0.0.1来访问，需要获取到宿主的访问IP地址。有两种办法可以访问宿主的IP：</p>
<ol>
<li><code>cat /etc/resolv.conf</code>命令获取<code>nameserver</code>；</li>
<li>如果安装了Docker，可以获取<code>host.docker.internal</code>。</li>
</ol>
<p>推荐使用第一种方法。</p>
<h2>配置代理</h2>`},title:"WSL2设置网络代理"}}],["/404.html",{loader:()=>r(()=>import("./404.html-Bsnt9A6B.js"),[]),meta:{title:""}}],["/category/",{loader:()=>r(()=>import("./index.html-D5EeN6GH.js"),[]),meta:{title:"Categories"}}],["/category/%E5%81%A5%E5%BA%B7%E5%85%BB%E7%94%9F/",{loader:()=>r(()=>import("./index.html-Bd4QNNAL.js"),[]),meta:{title:"Category 健康养生"}}],["/category/python%E7%BC%96%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-BAxUSoep.js"),[]),meta:{title:"Category Python编程"}}],["/category/%E9%9A%8F%E7%AC%94%E6%97%A5%E5%BF%97/",{loader:()=>r(()=>import("./index.html-CzvHaLhO.js"),[]),meta:{title:"Category 随笔日志"}}],["/category/%E4%BA%A7%E5%93%81%E8%AE%BE%E8%AE%A1/",{loader:()=>r(()=>import("./index.html-BmiXARLY.js"),[]),meta:{title:"Category 产品设计"}}],["/category/%E7%BC%96%E7%A8%8B%E6%8A%80%E6%9C%AF/",{loader:()=>r(()=>import("./index.html-112VRHdr.js"),[]),meta:{title:"Category 编程技术"}}],["/category/go%E7%BC%96%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-BYRnR6ty.js"),[]),meta:{title:"Category Go编程"}}],["/category/c__%E7%BC%96%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-Cvjzzpl4.js"),[]),meta:{title:"Category C++编程"}}],["/category/%E8%BF%90%E7%BB%B4%E6%8A%80%E6%9C%AF/",{loader:()=>r(()=>import("./index.html-DFV7KXVR.js"),[]),meta:{title:"Category 运维技术"}}],["/category/flutter%E7%BC%96%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-CPGIpnnn.js"),[]),meta:{title:"Category Flutter编程"}}],["/category/%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F/",{loader:()=>r(()=>import("./index.html-CBznqNOv.js"),[]),meta:{title:"Category 设计模式"}}],["/category/%E6%B1%BD%E8%BD%A6/",{loader:()=>r(()=>import("./index.html-BNIywLHZ.js"),[]),meta:{title:"Category 汽车"}}],["/category/%E6%9E%B6%E6%9E%84%E8%AE%BE%E8%AE%A1/",{loader:()=>r(()=>import("./index.html-BN7NFc7J.js"),[]),meta:{title:"Category 架构设计"}}],["/category/%E6%B8%B8%E6%88%8F%E5%BC%80%E5%8F%91/",{loader:()=>r(()=>import("./index.html-CC_DAju3.js"),[]),meta:{title:"Category 游戏开发"}}],["/category/%E9%87%8F%E5%8C%96%E5%BC%80%E5%8F%91/",{loader:()=>r(()=>import("./index.html-DvTVkBNT.js"),[]),meta:{title:"Category 量化开发"}}],["/category/%E7%89%A9%E8%81%94%E7%BD%91%E5%BC%80%E5%8F%91/",{loader:()=>r(()=>import("./index.html-Drebofn1.js"),[]),meta:{title:"Category 物联网开发"}}],["/category/gowind%E9%A3%8E%E8%A1%8C/",{loader:()=>r(()=>import("./index.html-5gexNekh.js"),[]),meta:{title:"Category GoWind风行"}}],["/category/%E7%94%9F%E6%B4%BB%E6%9D%82%E8%AE%B0/",{loader:()=>r(()=>import("./index.html-HzPkQI7Q.js"),[]),meta:{title:"Category 生活杂记"}}],["/category/rust%E7%BC%96%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-CCdjEprZ.js"),[]),meta:{title:"Category Rust编程"}}],["/tag/",{loader:()=>r(()=>import("./index.html-Cx2phl6p.js"),[]),meta:{title:"Tags"}}],["/tag/%E5%81%A5%E5%BA%B7%E5%85%BB%E7%94%9F/",{loader:()=>r(()=>import("./index.html-BWXmIJKn.js"),[]),meta:{title:"Tag 健康养生"}}],["/tag/fastapi/",{loader:()=>r(()=>import("./index.html-Dw54yQw3.js"),[]),meta:{title:"Tag fastapi"}}],["/tag/%E9%9A%8F%E7%AC%94%E6%97%A5%E5%BF%97/",{loader:()=>r(()=>import("./index.html-CKOzVKGc.js"),[]),meta:{title:"Tag 随笔日志"}}],["/tag/%E4%BA%A7%E5%93%81%E8%AE%BE%E8%AE%A1/",{loader:()=>r(()=>import("./index.html-D0tyEVGg.js"),[]),meta:{title:"Tag 产品设计"}}],["/tag/ai/",{loader:()=>r(()=>import("./index.html-wtJq9Gsm.js"),[]),meta:{title:"Tag AI"}}],["/tag/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-BmYVnktR.js"),[]),meta:{title:"Tag 软件工程"}}],["/tag/%E5%B7%A5%E7%A8%8B%E6%96%87%E5%8C%96/",{loader:()=>r(()=>import("./index.html-Bk81sBzr.js"),[]),meta:{title:"Tag 工程文化"}}],["/tag/%E5%95%86%E4%B8%9A%E6%A8%A1%E5%BC%8F/",{loader:()=>r(()=>import("./index.html-D62DOgYo.js"),[]),meta:{title:"Tag 商业模式"}}],["/tag/%E5%AE%8F%E8%A7%82%E7%BB%8F%E6%B5%8E/",{loader:()=>r(()=>import("./index.html-D_PtYAiR.js"),[]),meta:{title:"Tag 宏观经济"}}],["/tag/gowind/",{loader:()=>r(()=>import("./index.html-C0VBnawE.js"),[]),meta:{title:"Tag GoWind"}}],["/tag/%E6%9E%B6%E6%9E%84%E8%AE%BE%E8%AE%A1/",{loader:()=>r(()=>import("./index.html-CBAdR5Q9.js"),[]),meta:{title:"Tag 架构设计"}}],["/tag/go-kratos/",{loader:()=>r(()=>import("./index.html-d7Lsf7AA.js"),[]),meta:{title:"Tag Go-Kratos"}}],["/tag/%E6%B8%B8%E6%88%8F%E5%BC%80%E5%8F%91/",{loader:()=>r(()=>import("./index.html-BFNhz5xA.js"),[]),meta:{title:"Tag 游戏开发"}}],["/tag/vibe-coding/",{loader:()=>r(()=>import("./index.html-CDpYnP5R.js"),[]),meta:{title:"Tag Vibe Coding"}}],["/tag/golang/",{loader:()=>r(()=>import("./index.html-DzT2TykP.js"),[]),meta:{title:"Tag Golang"}}],["/tag/%E6%9E%B6%E6%9E%84/",{loader:()=>r(()=>import("./index.html-BxUWhmSa.js"),[]),meta:{title:"Tag 架构"}}],["/tag/asio/",{loader:()=>r(()=>import("./index.html-BDPAMRkz.js"),[]),meta:{title:"Tag ASIO"}}],["/tag/cron/",{loader:()=>r(()=>import("./index.html-BFDnhFIf.js"),[]),meta:{title:"Tag cron"}}],["/tag/rclone/",{loader:()=>r(()=>import("./index.html--1jS9G-L.js"),[]),meta:{title:"Tag rclone"}}],["/tag/flutter/",{loader:()=>r(()=>import("./index.html-wWg9-QJI.js"),[]),meta:{title:"Tag flutter"}}],["/tag/rxdart/",{loader:()=>r(()=>import("./index.html-D7UI_gh_.js"),[]),meta:{title:"Tag RxDart"}}],["/tag/make/",{loader:()=>r(()=>import("./index.html-1Ceg9nlZ.js"),[]),meta:{title:"Tag Make"}}],["/tag/cmake/",{loader:()=>r(()=>import("./index.html-Dy6BUnn1.js"),[]),meta:{title:"Tag CMake"}}],["/tag/ninja/",{loader:()=>r(()=>import("./index.html-CInHyHtc.js"),[]),meta:{title:"Tag Ninja"}}],["/tag/%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F/",{loader:()=>r(()=>import("./index.html-B5MzM-l9.js"),[]),meta:{title:"Tag 设计模式"}}],["/tag/cache-aside-pattern/",{loader:()=>r(()=>import("./index.html-ISFoJoEE.js"),[]),meta:{title:"Tag Cache Aside Pattern"}}],["/tag/%E7%BC%93%E5%AD%98%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F/",{loader:()=>r(()=>import("./index.html-DiOx1Yk_.js"),[]),meta:{title:"Tag 缓存设计模式"}}],["/tag/%E6%B1%BD%E8%BD%A6/",{loader:()=>r(()=>import("./index.html-QMpgUtpd.js"),[]),meta:{title:"Tag 汽车"}}],["/tag/go/",{loader:()=>r(()=>import("./index.html-CmTw7IzQ.js"),[]),meta:{title:"Tag go"}}],["/tag/cdc/",{loader:()=>r(()=>import("./index.html-CjFDkohr.js"),[]),meta:{title:"Tag CDC"}}],["/tag/postgresql/",{loader:()=>r(()=>import("./index.html-J21OVOen.js"),[]),meta:{title:"Tag PostgreSQL"}}],["/tag/centos/",{loader:()=>r(()=>import("./index.html-D1w-zgU-.js"),[]),meta:{title:"Tag Centos"}}],["/tag/docker/",{loader:()=>r(()=>import("./index.html-Bk2exybD.js"),[]),meta:{title:"Tag docker"}}],["/tag/%E6%9D%80%E6%AF%92/",{loader:()=>r(()=>import("./index.html-EINfijKi.js"),[]),meta:{title:"Tag 杀毒"}}],["/tag/clion/",{loader:()=>r(()=>import("./index.html-DfTy0r2W.js"),[]),meta:{title:"Tag CLion"}}],["/tag/%E4%BA%91%E6%89%8B%E6%9C%BA/",{loader:()=>r(()=>import("./index.html-BfnW9_W3.js"),[]),meta:{title:"Tag 云手机"}}],["/tag/googletest/",{loader:()=>r(()=>import("./index.html-B6jI7-se.js"),[]),meta:{title:"Tag GoogleTest"}}],["/tag/cococs2dx/",{loader:()=>r(()=>import("./index.html-D1u1ThG2.js"),[]),meta:{title:"Tag Cococs2dx"}}],["/tag/cocos-creator/",{loader:()=>r(()=>import("./index.html-BTDrC8Ui.js"),[]),meta:{title:"Tag Cocos Creator"}}],["/tag/%E4%BB%A3%E7%A0%81%E6%B3%A8%E9%87%8A/",{loader:()=>r(()=>import("./index.html--srdE8Pn.js"),[]),meta:{title:"Tag 代码注释"}}],["/tag/ide/",{loader:()=>r(()=>import("./index.html-BJv-kckR.js"),[]),meta:{title:"Tag IDE"}}],["/tag/python/",{loader:()=>r(()=>import("./index.html-CRUaCZ4l.js"),[]),meta:{title:"Tag Python"}}],["/tag/trc20/",{loader:()=>r(()=>import("./index.html-O98ExsxG.js"),[]),meta:{title:"Tag TRC20"}}],["/tag/c__/",{loader:()=>r(()=>import("./index.html-CfdoYqV8.js"),[]),meta:{title:"Tag C++"}}],["/tag/%E7%B1%BB%E5%9E%8B%E8%BD%AC%E6%8D%A2/",{loader:()=>r(()=>import("./index.html-CYSU8gV-.js"),[]),meta:{title:"Tag 类型转换"}}],["/tag/cqrs/",{loader:()=>r(()=>import("./index.html-B8rO3psi.js"),[]),meta:{title:"Tag CQRS"}}],["/tag/kafka-streams/",{loader:()=>r(()=>import("./index.html-LCgylBkG.js"),[]),meta:{title:"Tag Kafka Streams"}}],["/tag/bazel/",{loader:()=>r(()=>import("./index.html-Dcjy4m7l.js"),[]),meta:{title:"Tag Bazel"}}],["/tag/docker/",{loader:()=>r(()=>import("./index.html-Bk2exybD.js"),[]),meta:{title:"Tag Docker"}}],["/tag/go/",{loader:()=>r(()=>import("./index.html-CmTw7IzQ.js"),[]),meta:{title:"Tag Go"}}],["/tag/crontab/",{loader:()=>r(()=>import("./index.html-F6sRBoLN.js"),[]),meta:{title:"Tag crontab"}}],["/tag/%E5%AE%A2%E6%88%B7%E7%95%99%E5%AD%98%E7%8E%87/",{loader:()=>r(()=>import("./index.html-D5NwtI6R.js"),[]),meta:{title:"Tag 客户留存率"}}],["/tag/efk/",{loader:()=>r(()=>import("./index.html-CF64SpXa.js"),[]),meta:{title:"Tag EFK"}}],["/tag/rustdesk/",{loader:()=>r(()=>import("./index.html-DQ3ftQyB.js"),[]),meta:{title:"Tag RustDesk"}}],["/tag/jitsi-meet/",{loader:()=>r(()=>import("./index.html-QcxROre2.js"),[]),meta:{title:"Tag Jitsi Meet"}}],["/tag/traefik/",{loader:()=>r(()=>import("./index.html-CoJtiZTS.js"),[]),meta:{title:"Tag Traefik"}}],["/tag/swagger/",{loader:()=>r(()=>import("./index.html-ChP8NIoC.js"),[]),meta:{title:"Tag Swagger"}}],["/tag/docker-hub/",{loader:()=>r(()=>import("./index.html-DSnYHOkh.js"),[]),meta:{title:"Tag Docker Hub"}}],["/tag/vim/",{loader:()=>r(()=>import("./index.html-DncVkSGk.js"),[]),meta:{title:"Tag VIM"}}],["/tag/word/",{loader:()=>r(()=>import("./index.html--yuOICY3.js"),[]),meta:{title:"Tag Word"}}],["/tag/vba/",{loader:()=>r(()=>import("./index.html-DCffAKY5.js"),[]),meta:{title:"Tag VBA"}}],["/tag/doris/",{loader:()=>r(()=>import("./index.html-C5-3qtss.js"),[]),meta:{title:"Tag Doris"}}],["/tag/%E9%87%8F%E5%8C%96%E4%BA%A4%E6%98%93/",{loader:()=>r(()=>import("./index.html-BH2EOoAJ.js"),[]),meta:{title:"Tag 量化交易"}}],["/tag/flutter/",{loader:()=>r(()=>import("./index.html-wWg9-QJI.js"),[]),meta:{title:"Tag Flutter"}}],["/tag/widget/",{loader:()=>r(()=>import("./index.html-BL_LbaKv.js"),[]),meta:{title:"Tag Widget"}}],["/tag/ent/",{loader:()=>r(()=>import("./index.html-CpEBkUKS.js"),[]),meta:{title:"Tag Ent"}}],["/tag/sql/",{loader:()=>r(()=>import("./index.html-B9fQOZo6.js"),[]),meta:{title:"Tag SQL"}}],["/tag/excel/",{loader:()=>r(()=>import("./index.html-srO9bx3T.js"),[]),meta:{title:"Tag Excel"}}],["/tag/%E9%85%8D%E8%89%B2/",{loader:()=>r(()=>import("./index.html-B5h8wUZj.js"),[]),meta:{title:"Tag 配色"}}],["/tag/typescript/",{loader:()=>r(()=>import("./index.html-gUrV-Ebd.js"),[]),meta:{title:"Tag TypeScript"}}],["/tag/c_/",{loader:()=>r(()=>import("./index.html-D940xVrK.js"),[]),meta:{title:"Tag C#"}}],["/tag/sealed-class/",{loader:()=>r(()=>import("./index.html-QKnvlZnw.js"),[]),meta:{title:"Tag Sealed Class"}}],["/tag/%E5%BE%AE%E4%BF%A1%E5%B0%8F%E7%A8%8B%E5%BA%8F/",{loader:()=>r(()=>import("./index.html-DHkCFPLt.js"),[]),meta:{title:"Tag 微信小程序"}}],["/tag/%E4%BA%BA%E8%84%B8%E8%AF%86%E5%88%AB/",{loader:()=>r(()=>import("./index.html-BAzgmfzS.js"),[]),meta:{title:"Tag 人脸识别"}}],["/tag/rk3588s/",{loader:()=>r(()=>import("./index.html-BaFA1uic.js"),[]),meta:{title:"Tag RK3588S"}}],["/tag/android-studio/",{loader:()=>r(()=>import("./index.html-iUtHrV8n.js"),[]),meta:{title:"Tag Android Studio"}}],["/tag/ios/",{loader:()=>r(()=>import("./index.html-BZ9AuOcB.js"),[]),meta:{title:"Tag iOS"}}],["/tag/getx/",{loader:()=>r(()=>import("./index.html-DUFvJCkS.js"),[]),meta:{title:"Tag GetX"}}],["/tag/%E9%B8%BF%E8%92%99/",{loader:()=>r(()=>import("./index.html-nDVAs4WG.js"),[]),meta:{title:"Tag 鸿蒙"}}],["/tag/%E5%AD%97%E4%BD%93%E6%B8%B2%E6%9F%93/",{loader:()=>r(()=>import("./index.html-DOvyIXcH.js"),[]),meta:{title:"Tag 字体渲染"}}],["/tag/%E6%9C%9F%E8%B4%A7/",{loader:()=>r(()=>import("./index.html-cbylalUn.js"),[]),meta:{title:"Tag 期货"}}],["/tag/futures/",{loader:()=>r(()=>import("./index.html-CXXRZ5i_.js"),[]),meta:{title:"Tag Futures"}}],["/tag/%E5%9C%B0%E7%90%86%E5%9B%B4%E6%A0%8F/",{loader:()=>r(()=>import("./index.html-wA0irgNP.js"),[]),meta:{title:"Tag 地理围栏"}}],["/tag/geo/",{loader:()=>r(()=>import("./index.html-DDnpq79q.js"),[]),meta:{title:"Tag GEO"}}],["/tag/git/",{loader:()=>r(()=>import("./index.html-CDaXLMgU.js"),[]),meta:{title:"Tag Git"}}],["/tag/%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90/",{loader:()=>r(()=>import("./index.html-Cxv_sX2G.js"),[]),meta:{title:"Tag 代码生成"}}],["/tag/ai-%E7%BC%96%E7%A8%8B/",{loader:()=>r(()=>import("./index.html-Fx29Ec_D.js"),[]),meta:{title:"Tag AI 编程"}}],["/tag/ai-agent/",{loader:()=>r(()=>import("./index.html--pJED4GE.js"),[]),meta:{title:"Tag AI Agent"}}],["/tag/pgvector/",{loader:()=>r(()=>import("./index.html-xzXvniHd.js"),[]),meta:{title:"Tag pgvector"}}],["/tag/rag/",{loader:()=>r(()=>import("./index.html-D-D0JKW_.js"),[]),meta:{title:"Tag RAG"}}],["/tag/llm/",{loader:()=>r(()=>import("./index.html-FwUdbQxL.js"),[]),meta:{title:"Tag LLM"}}],["/tag/%E6%95%B0%E6%8D%AE%E5%AE%89%E5%85%A8/",{loader:()=>r(()=>import("./index.html-nFxRNmQ_.js"),[]),meta:{title:"Tag 数据安全"}}],["/tag/bi/",{loader:()=>r(()=>import("./index.html-B7Vg5GXR.js"),[]),meta:{title:"Tag BI"}}],["/tag/%E5%A4%A7%E5%B1%8F/",{loader:()=>r(()=>import("./index.html-pssv4jyE.js"),[]),meta:{title:"Tag 大屏"}}],["/tag/%E6%95%B0%E6%8D%AE%E5%8F%AF%E8%A7%86%E5%8C%96/",{loader:()=>r(()=>import("./index.html-Dg0ByiRS.js"),[]),meta:{title:"Tag 数据可视化"}}],["/tag/%E7%AD%89%E4%BF%9D2.0/",{loader:()=>r(()=>import("./index.html-Bgz5B_6V.js"),[]),meta:{title:"Tag 等保2.0"}}],["/tag/%E5%AE%89%E5%85%A8%E5%90%88%E8%A7%84/",{loader:()=>r(()=>import("./index.html-3epyslRn.js"),[]),meta:{title:"Tag 安全合规"}}],["/tag/gowind-toolkit/",{loader:()=>r(()=>import("./index.html-BWlw99DT.js"),[]),meta:{title:"Tag GoWind Toolkit"}}],["/tag/ollama/",{loader:()=>r(()=>import("./index.html-ybwcEbR3.js"),[]),meta:{title:"Tag Ollama"}}],["/tag/%E9%80%9A%E7%9F%A5%E7%B3%BB%E7%BB%9F/",{loader:()=>r(()=>import("./index.html-DHYNEMIr.js"),[]),meta:{title:"Tag 通知系统"}}],["/tag/%E6%89%93%E5%8D%B0/",{loader:()=>r(()=>import("./index.html-CRUIns00.js"),[]),meta:{title:"Tag 打印"}}],["/tag/%E5%89%8D%E7%AB%AF%E7%BB%84%E4%BB%B6/",{loader:()=>r(()=>import("./index.html-CaE9CRmM.js"),[]),meta:{title:"Tag 前端组件"}}],["/tag/chromedp/",{loader:()=>r(()=>import("./index.html-CZ7alPF5.js"),[]),meta:{title:"Tag chromedp"}}],["/tag/vue3/",{loader:()=>r(()=>import("./index.html-ByT7TPcc.js"),[]),meta:{title:"Tag Vue3"}}],["/tag/react/",{loader:()=>r(()=>import("./index.html-CU8ZQGCN.js"),[]),meta:{title:"Tag React"}}],["/tag/protobuf/",{loader:()=>r(()=>import("./index.html-wn4oUesb.js"),[]),meta:{title:"Tag Protobuf"}}],["/tag/%E5%B7%A5%E4%BD%9C%E6%B5%81%E5%BC%95%E6%93%8E/",{loader:()=>r(()=>import("./index.html-DRavPWFu.js"),[]),meta:{title:"Tag 工作流引擎"}}],["/tag/%E6%95%B0%E6%8D%AE%E5%90%8C%E6%AD%A5/",{loader:()=>r(()=>import("./index.html-DShJsP-R.js"),[]),meta:{title:"Tag 数据同步"}}],["/tag/dart/",{loader:()=>r(()=>import("./index.html-BB6gtZ2a.js"),[]),meta:{title:"Tag Dart"}}],["/tag/cms/",{loader:()=>r(()=>import("./index.html-DxdwsRiX.js"),[]),meta:{title:"Tag CMS"}}],["/tag/%E8%AE%BE%E8%AE%A1%E7%B3%BB%E7%BB%9F/",{loader:()=>r(()=>import("./index.html-B7_sxQUL.js"),[]),meta:{title:"Tag 设计系统"}}],["/tag/%E5%93%8D%E5%BA%94%E5%BC%8F/",{loader:()=>r(()=>import("./index.html-BS5WiKfa.js"),[]),meta:{title:"Tag 响应式"}}],["/tag/%E5%AE%A1%E6%89%B9%E6%B5%81/",{loader:()=>r(()=>import("./index.html-Y6V7ik4g.js"),[]),meta:{title:"Tag 审批流"}}],["/tag/%E5%86%85%E5%AE%B9%E6%B2%BB%E7%90%86/",{loader:()=>r(()=>import("./index.html-HmzTDR_K.js"),[]),meta:{title:"Tag 内容治理"}}],["/tag/react.js/",{loader:()=>r(()=>import("./index.html-BvLSlMK5.js"),[]),meta:{title:"Tag React.js"}}],["/tag/vue/",{loader:()=>r(()=>import("./index.html-BqL6TlVa.js"),[]),meta:{title:"Tag Vue"}}],["/tag/nuxt/",{loader:()=>r(()=>import("./index.html-BJY3t8TN.js"),[]),meta:{title:"Tag Nuxt"}}],["/tag/opensearch/",{loader:()=>r(()=>import("./index.html-DmRbNjcJ.js"),[]),meta:{title:"Tag OpenSearch"}}],["/tag/%E6%90%9C%E7%B4%A2/",{loader:()=>r(()=>import("./index.html-COD2sxS7.js"),[]),meta:{title:"Tag 搜索"}}],["/tag/%E5%88%86%E5%B8%83%E5%BC%8F%E4%BB%BB%E5%8A%A1/",{loader:()=>r(()=>import("./index.html-6ggkiBWG.js"),[]),meta:{title:"Tag 分布式任务"}}],["/tag/taro/",{loader:()=>r(()=>import("./index.html-DdPVAPbn.js"),[]),meta:{title:"Tag Taro"}}],["/tag/crdt/",{loader:()=>r(()=>import("./index.html-bDFx2L4A.js"),[]),meta:{title:"Tag CRDT"}}],["/tag/%E5%8D%8F%E5%90%8C%E7%BC%96%E8%BE%91/",{loader:()=>r(()=>import("./index.html-6GZ_8Wu5.js"),[]),meta:{title:"Tag 协同编辑"}}],["/tag/crm/",{loader:()=>r(()=>import("./index.html-CBZerXlX.js"),[]),meta:{title:"Tag CRM"}}],["/tag/%E9%94%80%E5%94%AE/",{loader:()=>r(()=>import("./index.html-BfohQVeh.js"),[]),meta:{title:"Tag 销售"}}],["/tag/erp/",{loader:()=>r(()=>import("./index.html-CSPddiKy.js"),[]),meta:{title:"Tag ERP"}}],["/tag/%E6%95%B0%E6%8D%AE%E4%B8%80%E8%87%B4%E6%80%A7/",{loader:()=>r(()=>import("./index.html-D1vwUW4r.js"),[]),meta:{title:"Tag 数据一致性"}}],["/tag/bpmn/",{loader:()=>r(()=>import("./index.html-D2FmdUv3.js"),[]),meta:{title:"Tag BPMN"}}],["/tag/iam/",{loader:()=>r(()=>import("./index.html-Dhkzyo8p.js"),[]),meta:{title:"Tag IAM"}}],["/tag/jwt/",{loader:()=>r(()=>import("./index.html-CKqWQHbH.js"),[]),meta:{title:"Tag JWT"}}],["/tag/casbin/",{loader:()=>r(()=>import("./index.html-Fr577qAR.js"),[]),meta:{title:"Tag Casbin"}}],["/tag/opa/",{loader:()=>r(()=>import("./index.html-DbekPN1l.js"),[]),meta:{title:"Tag OPA"}}],["/tag/oidc/",{loader:()=>r(()=>import("./index.html-CdGMYd53.js"),[]),meta:{title:"Tag OIDC"}}],["/tag/%E8%AE%A4%E8%AF%81%E6%8E%88%E6%9D%83/",{loader:()=>r(()=>import("./index.html-C8We5ZqA.js"),[]),meta:{title:"Tag 认证授权"}}],["/tag/%E5%AE%89%E5%85%A8/",{loader:()=>r(()=>import("./index.html-CHKY2s3a.js"),[]),meta:{title:"Tag 安全"}}],["/tag/ent/",{loader:()=>r(()=>import("./index.html-CpEBkUKS.js"),[]),meta:{title:"Tag ent"}}],["/tag/%E6%95%B0%E6%8D%AE%E5%BA%93/",{loader:()=>r(()=>import("./index.html-BBg4n1t7.js"),[]),meta:{title:"Tag 数据库"}}],["/tag/im/",{loader:()=>r(()=>import("./index.html-CZDLaGR3.js"),[]),meta:{title:"Tag IM"}}],["/tag/%E9%9F%B3%E8%A7%86%E9%A2%91/",{loader:()=>r(()=>import("./index.html-9iZPoHXS.js"),[]),meta:{title:"Tag 音视频"}}],["/tag/%E6%B6%88%E6%81%AF%E7%B3%BB%E7%BB%9F/",{loader:()=>r(()=>import("./index.html-BS2ofOLZ.js"),[]),meta:{title:"Tag 消息系统"}}],["/tag/oa/",{loader:()=>r(()=>import("./index.html-BUw8o_8w.js"),[]),meta:{title:"Tag OA"}}],["/tag/%E5%8D%8F%E4%BD%9C%E6%96%87%E6%A1%A3/",{loader:()=>r(()=>import("./index.html-DP4St8Y5.js"),[]),meta:{title:"Tag 协作文档"}}],["/tag/%E7%9F%A5%E8%AF%86%E5%BA%93/",{loader:()=>r(()=>import("./index.html-DGQHFhAs.js"),[]),meta:{title:"Tag 知识库"}}],["/tag/%E7%A0%94%E5%8F%91%E6%95%88%E8%83%BD/",{loader:()=>r(()=>import("./index.html-DlfQ6j69.js"),[]),meta:{title:"Tag 研发效能"}}],["/tag/devops/",{loader:()=>r(()=>import("./index.html-DOy5XKsN.js"),[]),meta:{title:"Tag DevOps"}}],["/tag/%E5%BC%80%E6%94%BE%E5%B9%B3%E5%8F%B0/",{loader:()=>r(()=>import("./index.html-W_IBasPR.js"),[]),meta:{title:"Tag 开放平台"}}],["/tag/%E7%A7%81%E6%9C%89%E5%8C%96%E9%83%A8%E7%BD%B2/",{loader:()=>r(()=>import("./index.html-pXcUANKj.js"),[]),meta:{title:"Tag 私有化部署"}}],["/tag/%E7%A0%94%E5%8F%91%E5%8D%8F%E5%90%8C/",{loader:()=>r(()=>import("./index.html-K5QHQIPu.js"),[]),meta:{title:"Tag 研发协同"}}],["/tag/%E9%80%89%E5%9E%8B/",{loader:()=>r(()=>import("./index.html-l92mBxlg.js"),[]),meta:{title:"Tag 选型"}}],["/tag/iot/",{loader:()=>r(()=>import("./index.html-DUP1r134.js"),[]),meta:{title:"Tag IoT"}}],["/tag/%E7%89%A9%E8%81%94%E7%BD%91/",{loader:()=>r(()=>import("./index.html-DPi7gHPf.js"),[]),meta:{title:"Tag 物联网"}}],["/tag/%E5%AE%9E%E6%97%B6%E5%8D%8F%E4%BD%9C/",{loader:()=>r(()=>import("./index.html-DVF9yigQ.js"),[]),meta:{title:"Tag 实时协作"}}],["/tag/%E7%AE%97%E6%B3%95/",{loader:()=>r(()=>import("./index.html-1cbrtc_0.js"),[]),meta:{title:"Tag 算法"}}],["/tag/%E8%AE%B0%E8%B4%A6/",{loader:()=>r(()=>import("./index.html-BQOLy8a4.js"),[]),meta:{title:"Tag 记账"}}],["/tag/mes/",{loader:()=>r(()=>import("./index.html-D9zE1G-f.js"),[]),meta:{title:"Tag MES"}}],["/tag/%E5%88%B6%E9%80%A0%E6%89%A7%E8%A1%8C/",{loader:()=>r(()=>import("./index.html-CrmC9WDZ.js"),[]),meta:{title:"Tag 制造执行"}}],["/tag/%E5%B7%A5%E4%BD%9C%E6%B5%81/",{loader:()=>r(()=>import("./index.html-B_au7ZR3.js"),[]),meta:{title:"Tag 工作流"}}],["/tag/mqtt/",{loader:()=>r(()=>import("./index.html-C990EHUI.js"),[]),meta:{title:"Tag MQTT"}}],["/tag/%E8%BF%90%E7%BB%B4%E5%B9%B3%E5%8F%B0/",{loader:()=>r(()=>import("./index.html-CidKKrr_.js"),[]),meta:{title:"Tag 运维平台"}}],["/tag/%E5%88%86%E5%B8%83%E5%BC%8F/",{loader:()=>r(()=>import("./index.html-BVST6sjm.js"),[]),meta:{title:"Tag 分布式"}}],["/tag/ops/",{loader:()=>r(()=>import("./index.html-Btv_e-Wo.js"),[]),meta:{title:"Tag Ops"}}],["/tag/%E8%BF%90%E7%BB%B4/",{loader:()=>r(()=>import("./index.html-_3kQMEUu.js"),[]),meta:{title:"Tag 运维"}}],["/tag/sdp/",{loader:()=>r(()=>import("./index.html-BIX21zod.js"),[]),meta:{title:"Tag SDP"}}],["/tag/%E9%9B%B6%E4%BF%A1%E4%BB%BB/",{loader:()=>r(()=>import("./index.html-CJ3wLH8Y.js"),[]),meta:{title:"Tag 零信任"}}],["/tag/shop/",{loader:()=>r(()=>import("./index.html-DbW5ENji.js"),[]),meta:{title:"Tag Shop"}}],["/tag/%E7%94%B5%E5%95%86/",{loader:()=>r(()=>import("./index.html-BVPHnu94.js"),[]),meta:{title:"Tag 电商"}}],["/tag/%E8%AE%A2%E5%8D%95%E7%B3%BB%E7%BB%9F/",{loader:()=>r(()=>import("./index.html-CFyz4ocU.js"),[]),meta:{title:"Tag 订单系统"}}],["/tag/%E7%9F%AD%E8%A7%86%E9%A2%91/",{loader:()=>r(()=>import("./index.html-59MC2XMZ.js"),[]),meta:{title:"Tag 短视频"}}],["/tag/%E5%A4%9A%E7%A7%9F%E6%88%B7/",{loader:()=>r(()=>import("./index.html-CvL4JIw6.js"),[]),meta:{title:"Tag 多租户"}}],["/tag/%E7%A7%BB%E5%8A%A8%E7%AB%AF/",{loader:()=>r(()=>import("./index.html-Dx7cINPp.js"),[]),meta:{title:"Tag 移动端"}}],["/tag/%E6%8E%A8%E8%8D%90%E7%B3%BB%E7%BB%9F/",{loader:()=>r(()=>import("./index.html-Bso-SJkv.js"),[]),meta:{title:"Tag 推荐系统"}}],["/tag/element-plus/",{loader:()=>r(()=>import("./index.html-Dt-c4KoK.js"),[]),meta:{title:"Tag Element Plus"}}],["/tag/ant-design/",{loader:()=>r(()=>import("./index.html-C0NZbJdI.js"),[]),meta:{title:"Tag Ant Design"}}],["/tag/trade/",{loader:()=>r(()=>import("./index.html-CqM_XXcr.js"),[]),meta:{title:"Tag Trade"}}],["/tag/%E5%A4%96%E8%B4%B8/",{loader:()=>r(()=>import("./index.html-H7vSRQvZ.js"),[]),meta:{title:"Tag 外贸"}}],["/tag/uba/",{loader:()=>r(()=>import("./index.html-Bg1eTd3a.js"),[]),meta:{title:"Tag UBA"}}],["/tag/%E5%A4%A7%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90/",{loader:()=>r(()=>import("./index.html-CQOkr5F8.js"),[]),meta:{title:"Tag 大数据分析"}}],["/tag/clickhouse/",{loader:()=>r(()=>import("./index.html-OaM1OJbE.js"),[]),meta:{title:"Tag ClickHouse"}}],["/tag/olap/",{loader:()=>r(()=>import("./index.html-lAQb30uz.js"),[]),meta:{title:"Tag OLAP"}}],["/tag/%E6%95%B0%E6%8D%AE%E6%9E%B6%E6%9E%84/",{loader:()=>r(()=>import("./index.html-DNvy6eyX.js"),[]),meta:{title:"Tag 数据架构"}}],["/tag/rust/",{loader:()=>r(()=>import("./index.html-B7EVYyo7.js"),[]),meta:{title:"Tag Rust"}}],["/tag/%E5%BE%AE%E6%9C%8D%E5%8A%A1/",{loader:()=>r(()=>import("./index.html-DX0IGkq9.js"),[]),meta:{title:"Tag 微服务"}}],["/tag/webrtc/",{loader:()=>r(()=>import("./index.html-CsnEEuJS.js"),[]),meta:{title:"Tag WebRTC"}}],["/tag/security/",{loader:()=>r(()=>import("./index.html-DMC7Pfqp.js"),[]),meta:{title:"Tag Security"}}],["/tag/saas/",{loader:()=>r(()=>import("./index.html-HZ9B7dym.js"),[]),meta:{title:"Tag SaaS"}}],["/tag/mongodb/",{loader:()=>r(()=>import("./index.html-BnzNEAxo.js"),[]),meta:{title:"Tag MongoDB"}}],["/tag/kratos/",{loader:()=>r(()=>import("./index.html-BlyMRvl_.js"),[]),meta:{title:"Tag Kratos"}}],["/tag/crud/",{loader:()=>r(()=>import("./index.html-DO-YoeFJ.js"),[]),meta:{title:"Tag CRUD"}}],["/tag/gorm/",{loader:()=>r(()=>import("./index.html-DV7NG2-T.js"),[]),meta:{title:"Tag GORM"}}],["/tag/wire/",{loader:()=>r(()=>import("./index.html-Ch_j5Le2.js"),[]),meta:{title:"Tag Wire"}}],["/tag/%E4%B8%AD%E5%90%8E%E5%8F%B0/",{loader:()=>r(()=>import("./index.html-eowDp8I2.js"),[]),meta:{title:"Tag 中后台"}}],["/tag/headless-cms/",{loader:()=>r(()=>import("./index.html-B-2_dq8A.js"),[]),meta:{title:"Tag Headless CMS"}}],["/tag/wasm/",{loader:()=>r(()=>import("./index.html-RWee06zh.js"),[]),meta:{title:"Tag WASM"}}],["/tag/%E9%9A%8F%E6%9C%BA%E7%A7%8D%E5%AD%90/",{loader:()=>r(()=>import("./index.html-Bo2db8HH.js"),[]),meta:{title:"Tag 随机种子"}}],["/tag/macos/",{loader:()=>r(()=>import("./index.html-Pdc8ZYRH.js"),[]),meta:{title:"Tag MacOS"}}],["/tag/ubuntu/",{loader:()=>r(()=>import("./index.html-qpA2Qz_O.js"),[]),meta:{title:"Tag Ubuntu"}}],["/tag/gcc/",{loader:()=>r(()=>import("./index.html-BbQQHa5d.js"),[]),meta:{title:"Tag GCC"}}],["/tag/godot/",{loader:()=>r(()=>import("./index.html-BIonbXlr.js"),[]),meta:{title:"Tag Godot"}}],["/tag/clang/",{loader:()=>r(()=>import("./index.html-RybsChgb.js"),[]),meta:{title:"Tag Clang"}}],["/tag/superset/",{loader:()=>r(()=>import("./index.html-AUumViFT.js"),[]),meta:{title:"Tag Superset"}}],["/tag/centos/",{loader:()=>r(()=>import("./index.html-D1w-zgU-.js"),[]),meta:{title:"Tag CentOS"}}],["/tag/opencv/",{loader:()=>r(()=>import("./index.html-DGh10gwQ.js"),[]),meta:{title:"Tag OpenCV"}}],["/tag/%E5%92%96%E5%95%A1/",{loader:()=>r(()=>import("./index.html-Cuv96_IL.js"),[]),meta:{title:"Tag 咖啡"}}],["/tag/android/",{loader:()=>r(()=>import("./index.html-0l8saSM0.js"),[]),meta:{title:"Tag Android"}}],["/tag/google-play/",{loader:()=>r(()=>import("./index.html-COcDNZ8Y.js"),[]),meta:{title:"Tag Google Play"}}],["/tag/unity-webgl/",{loader:()=>r(()=>import("./index.html-CTH5wYIT.js"),[]),meta:{title:"Tag Unity WebGL"}}],["/tag/dexie/",{loader:()=>r(()=>import("./index.html-CtzyI6RR.js"),[]),meta:{title:"Tag Dexie"}}],["/tag/indexeddb/",{loader:()=>r(()=>import("./index.html-Cce_GP_E.js"),[]),meta:{title:"Tag IndexedDB"}}],["/tag/htop/",{loader:()=>r(()=>import("./index.html-aKqmBN0b.js"),[]),meta:{title:"Tag htop"}}],["/tag/postgresql/",{loader:()=>r(()=>import("./index.html-J21OVOen.js"),[]),meta:{title:"Tag Postgresql"}}],["/tag/mattermost/",{loader:()=>r(()=>import("./index.html-Dzn41rzD.js"),[]),meta:{title:"Tag Mattermost"}}],["/tag/qt/",{loader:()=>r(()=>import("./index.html-EFKPirCk.js"),[]),meta:{title:"Tag Qt"}}],["/tag/tl_dr/",{loader:()=>r(()=>import("./index.html-B5wsvY_2.js"),[]),meta:{title:"Tag TL;DR"}}],["/tag/swift/",{loader:()=>r(()=>import("./index.html-5549ZUx-.js"),[]),meta:{title:"Tag Swift"}}],["/tag/javascript/",{loader:()=>r(()=>import("./index.html-DJtRJJaH.js"),[]),meta:{title:"Tag Javascript"}}],["/tag/jetbrains/",{loader:()=>r(()=>import("./index.html-DYYp5gnu.js"),[]),meta:{title:"Tag JetBrains"}}],["/tag/typescript/",{loader:()=>r(()=>import("./index.html-gUrV-Ebd.js"),[]),meta:{title:"Tag Typescript"}}],["/tag/libuv/",{loader:()=>r(()=>import("./index.html-p4WxHO92.js"),[]),meta:{title:"Tag libuv"}}],["/tag/linux/",{loader:()=>r(()=>import("./index.html-ywnAB_Uo.js"),[]),meta:{title:"Tag Linux"}}],["/tag/%E6%9C%AC%E5%9C%B0%E5%8C%96/",{loader:()=>r(()=>import("./index.html-bB0gN2V4.js"),[]),meta:{title:"Tag 本地化"}}],["/tag/%E5%9B%BD%E9%99%85%E5%8C%96/",{loader:()=>r(()=>import("./index.html-BD8Vue2q.js"),[]),meta:{title:"Tag 国际化"}}],["/tag/%E7%8A%B6%E6%80%81%E5%90%8C%E6%AD%A5/",{loader:()=>r(()=>import("./index.html-CMcPrkX-.js"),[]),meta:{title:"Tag 状态同步"}}],["/tag/%E5%B8%A7%E5%90%8C%E6%AD%A5/",{loader:()=>r(()=>import("./index.html-W-rvEbJh.js"),[]),meta:{title:"Tag 帧同步"}}],["/tag/%E6%B3%A1%E6%B3%A1%E6%B0%B4/",{loader:()=>r(()=>import("./index.html-wHl4HZWo.js"),[]),meta:{title:"Tag 泡泡水"}}],["/tag/markdown/",{loader:()=>r(()=>import("./index.html-BeqztY6v.js"),[]),meta:{title:"Tag Markdown"}}],["/tag/%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0/",{loader:()=>r(()=>import("./index.html-C39TTgJe.js"),[]),meta:{title:"Tag 机器学习"}}],["/tag/qtt/",{loader:()=>r(()=>import("./index.html-DrMIZHSA.js"),[]),meta:{title:"Tag QTT"}}],["/tag/msb/",{loader:()=>r(()=>import("./index.html-DYlj4HDA.js"),[]),meta:{title:"Tag MSB"}}],["/tag/lsb/",{loader:()=>r(()=>import("./index.html-BkQeOuf2.js"),[]),meta:{title:"Tag LSB"}}],["/tag/mysql/",{loader:()=>r(()=>import("./index.html-tg-mh_Uw.js"),[]),meta:{title:"Tag MySQL"}}],["/tag/npm/",{loader:()=>r(()=>import("./index.html-1BFtBNoh.js"),[]),meta:{title:"Tag npm"}}],["/tag/pnpm/",{loader:()=>r(()=>import("./index.html-C-28oVxN.js"),[]),meta:{title:"Tag pnpm"}}],["/tag/yarn/",{loader:()=>r(()=>import("./index.html-JH1DFFtU.js"),[]),meta:{title:"Tag yarn"}}],["/tag/ocr/",{loader:()=>r(()=>import("./index.html-0x-ZemiN.js"),[]),meta:{title:"Tag OCR"}}],["/tag/ohlc/",{loader:()=>r(()=>import("./index.html-3nFZpNKu.js"),[]),meta:{title:"Tag OHLC"}}],["/tag/oltp/",{loader:()=>r(()=>import("./index.html-DmjcJCjL.js"),[]),meta:{title:"Tag OLTP"}}],["/tag/openai/",{loader:()=>r(()=>import("./index.html-CpWtWGOq.js"),[]),meta:{title:"Tag OpenAI"}}],["/tag/openapi/",{loader:()=>r(()=>import("./index.html-BTUmgx3Z.js"),[]),meta:{title:"Tag OpenAPI"}}],["/tag/%E6%95%B0%E7%BB%87/",{loader:()=>r(()=>import("./index.html-BDjvXZez.js"),[]),meta:{title:"Tag 数织"}}],["/tag/ping/",{loader:()=>r(()=>import("./index.html-DWqdBAFy.js"),[]),meta:{title:"Tag Ping"}}],["/tag/%E4%BA%BA%E4%BD%93%E5%A7%BF%E6%80%81%E8%AF%86%E5%88%AB/",{loader:()=>r(()=>import("./index.html-D-YH_3eA.js"),[]),meta:{title:"Tag 人体姿态识别"}}],["/tag/%E5%85%A8%E6%96%87%E6%90%9C%E7%B4%A2/",{loader:()=>r(()=>import("./index.html-pZQJhJQn.js"),[]),meta:{title:"Tag 全文搜索"}}],["/tag/%E4%BA%A4%E5%8F%89%E8%A1%A8/",{loader:()=>r(()=>import("./index.html-WrEmaCY6.js"),[]),meta:{title:"Tag 交叉表"}}],["/tag/prometheus/",{loader:()=>r(()=>import("./index.html-HMyi7h9Q.js"),[]),meta:{title:"Tag Prometheus"}}],["/tag/docx/",{loader:()=>r(()=>import("./index.html-BxhmhdU0.js"),[]),meta:{title:"Tag Docx"}}],["/tag/quic/",{loader:()=>r(()=>import("./index.html-VxEiHERb.js"),[]),meta:{title:"Tag QUIC"}}],["/tag/reactor/",{loader:()=>r(()=>import("./index.html-BkWXrSEO.js"),[]),meta:{title:"Tag Reactor"}}],["/tag/websocket/",{loader:()=>r(()=>import("./index.html-DOimZC6t.js"),[]),meta:{title:"Tag Websocket"}}],["/tag/kcp/",{loader:()=>r(()=>import("./index.html-THTG7HjA.js"),[]),meta:{title:"Tag KCP"}}],["/tag/kratos-transport/",{loader:()=>r(()=>import("./index.html-CaUL7OVr.js"),[]),meta:{title:"Tag Kratos-Transport"}}],["/tag/redis/",{loader:()=>r(()=>import("./index.html-CUi5AsCv.js"),[]),meta:{title:"Tag Redis"}}],["/tag/rest/",{loader:()=>r(()=>import("./index.html-DZsX1lAQ.js"),[]),meta:{title:"Tag REST"}}],["/tag/coturn/",{loader:()=>r(()=>import("./index.html-rvYyYuQR.js"),[]),meta:{title:"Tag CoTURN"}}],["/tag/rushwind/",{loader:()=>r(()=>import("./index.html-i4bVszJE.js"),[]),meta:{title:"Tag RushWind"}}],["/tag/%E5%A5%91%E7%BA%A6%E6%B5%8B%E8%AF%95/",{loader:()=>r(()=>import("./index.html-Hln3rnuk.js"),[]),meta:{title:"Tag 契约测试"}}],["/tag/%E5%BC%80%E6%BA%90%E9%A1%B9%E7%9B%AE/",{loader:()=>r(()=>import("./index.html-CY8drmlq.js"),[]),meta:{title:"Tag 开源项目"}}],["/tag/%E5%8D%95%E4%BD%93%E6%9E%B6%E6%9E%84/",{loader:()=>r(()=>import("./index.html-BJKPIHM3.js"),[]),meta:{title:"Tag 单体架构"}}],["/tag/%E6%95%B0%E6%8D%AE%E6%9D%83%E9%99%90/",{loader:()=>r(()=>import("./index.html-sg8bm6HP.js"),[]),meta:{title:"Tag 数据权限"}}],["/tag/api%E8%AE%BE%E8%AE%A1/",{loader:()=>r(()=>import("./index.html-CBHfrjIz.js"),[]),meta:{title:"Tag API设计"}}],["/tag/grpc/",{loader:()=>r(()=>import("./index.html-C5PHqC8F.js"),[]),meta:{title:"Tag gRPC"}}],["/tag/rbac/",{loader:()=>r(()=>import("./index.html-CE8sWxS0.js"),[]),meta:{title:"Tag RBAC"}}],["/tag/sdd/",{loader:()=>r(()=>import("./index.html-CydqVSrt.js"),[]),meta:{title:"Tag SDD"}}],["/tag/selenium/",{loader:()=>r(()=>import("./index.html-Cn_z-NMg.js"),[]),meta:{title:"Tag Selenium"}}],["/tag/%E5%9F%BA%E5%87%86%E6%B5%8B%E8%AF%95/",{loader:()=>r(()=>import("./index.html-DwCM07z0.js"),[]),meta:{title:"Tag 基准测试"}}],["/tag/spine/",{loader:()=>r(()=>import("./index.html-B3mugSYy.js"),[]),meta:{title:"Tag Spine"}}],["/tag/%E8%82%A1%E7%A5%A8/",{loader:()=>r(()=>import("./index.html-B1cbom_Z.js"),[]),meta:{title:"Tag 股票"}}],["/tag/roguelike/",{loader:()=>r(()=>import("./index.html--GSoDubv.js"),[]),meta:{title:"Tag Roguelike"}}],["/tag/thingsboard/",{loader:()=>r(()=>import("./index.html-DO1ZU1Eq.js"),[]),meta:{title:"Tag ThingsBoard"}}],["/tag/%E6%97%B6%E9%97%B4%E6%88%B3/",{loader:()=>r(()=>import("./index.html-ahBevkWm.js"),[]),meta:{title:"Tag 时间戳"}}],["/tag/%E6%97%B6%E5%BA%8F%E6%95%B0%E6%8D%AE%E5%BA%93/",{loader:()=>r(()=>import("./index.html-Bxm-QeQM.js"),[]),meta:{title:"Tag 时序数据库"}}],["/tag/%E4%BA%A4%E6%98%93%E6%89%80/",{loader:()=>r(()=>import("./index.html-waoorw9U.js"),[]),meta:{title:"Tag 交易所"}}],["/tag/unity/",{loader:()=>r(()=>import("./index.html-B2wOKLm3.js"),[]),meta:{title:"Tag Unity"}}],["/tag/%E5%8A%A0%E5%AF%86/",{loader:()=>r(()=>import("./index.html-BjdsyGQ3.js"),[]),meta:{title:"Tag 加密"}}],["/tag/addressables/",{loader:()=>r(()=>import("./index.html-VnMTdGPS.js"),[]),meta:{title:"Tag Addressables"}}],["/tag/hybridclr/",{loader:()=>r(()=>import("./index.html-Bly7Enzb.js"),[]),meta:{title:"Tag HybridCLR"}}],["/tag/%E9%80%86%E5%90%91/",{loader:()=>r(()=>import("./index.html-Cj-DiQsX.js"),[]),meta:{title:"Tag 逆向"}}],["/tag/%E7%94%A8%E6%88%B7%E7%94%BB%E5%83%8F/",{loader:()=>r(()=>import("./index.html-Wx_TuBEG.js"),[]),meta:{title:"Tag 用户画像"}}],["/tag/pgbouncer/",{loader:()=>r(()=>import("./index.html-lHJ2DQdP.js"),[]),meta:{title:"Tag PgBouncer"}}],["/tag/vite/",{loader:()=>r(()=>import("./index.html-0jAyJASG.js"),[]),meta:{title:"Tag Vite"}}],["/tag/webgl/",{loader:()=>r(()=>import("./index.html-Dxx6iB0c.js"),[]),meta:{title:"Tag WebGL"}}],["/tag/%E5%8A%A0%E6%9D%83%E9%9A%8F%E6%9C%BA/",{loader:()=>r(()=>import("./index.html-BsTcSyBH.js"),[]),meta:{title:"Tag 加权随机"}}],["/tag/%E6%95%B0%E6%8D%AE%E8%A1%80%E7%BC%98/",{loader:()=>r(()=>import("./index.html-DN6LDWpd.js"),[]),meta:{title:"Tag 数据血缘"}}],["/tag/roguelite/",{loader:()=>r(()=>import("./index.html-XYDXJx-O.js"),[]),meta:{title:"Tag Roguelite"}}],["/tag/protocol/",{loader:()=>r(()=>import("./index.html-D5lwyVWn.js"),[]),meta:{title:"Tag Protocol"}}],["/tag/wifi/",{loader:()=>r(()=>import("./index.html-BQIcnrEx.js"),[]),meta:{title:"Tag WiFi"}}],["/tag/wsl/",{loader:()=>r(()=>import("./index.html-BY7bXkg2.js"),[]),meta:{title:"Tag WSL"}}],["/tag/windows/",{loader:()=>r(()=>import("./index.html-B16ATEIx.js"),[]),meta:{title:"Tag Windows"}}],["/article/",{loader:()=>r(()=>import("./index.html-C2uh4T2f.js"),[]),meta:{title:"Articles"}}],["/timeline/",{loader:()=>r(()=>import("./index.html-DRDlmAZk.js"),[]),meta:{title:"Timeline"}}]]);/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */const Sn=typeof document<"u";function ap(t){return typeof t=="object"||"displayName"in t||"props"in t||"__vccOpts"in t}function ng(t){return t.__esModule||t[Symbol.toStringTag]==="Module"||t.default&&ap(t.default)}const ft=Object.assign;function Jo(t,e){const n={};for(const a in e){const o=e[a];n[a]=Pe(o)?o.map(t):t(o)}return n}const ca=()=>{},Pe=Array.isArray;function jr(t,e){const n={};for(const a in t)n[a]=a in e?e[a]:t[a];return n}const op=/#/g,ag=/&/g,og=/\//g,sg=/=/g,rg=/\?/g,sp=/\+/g,ig=/%5B/g,lg=/%5D/g,rp=/%5E/g,pg=/%60/g,ip=/%7B/g,cg=/%7C/g,lp=/%7D/g,dg=/%20/g;function Ms(t){return t==null?"":encodeURI(""+t).replace(cg,"|").replace(ig,"[").replace(lg,"]")}function ug(t){return Ms(t).replace(ip,"{").replace(lp,"}").replace(rp,"^")}function hs(t){return Ms(t).replace(sp,"%2B").replace(dg,"+").replace(op,"%23").replace(ag,"%26").replace(pg,"`").replace(ip,"{").replace(lp,"}").replace(rp,"^")}function gg(t){return hs(t).replace(sg,"%3D")}function _g(t){return Ms(t).replace(op,"%23").replace(rg,"%3F")}function mg(t){return _g(t).replace(og,"%2F")}function Ea(t){if(t==null)return null;try{return decodeURIComponent(""+t)}catch{}return""+t}const hg=/\/$/,fg=t=>t.replace(hg,"");function Xo(t,e,n="/"){let a,o={},s="",i="";const l=e.indexOf("#");let p=e.indexOf("?");return p=l>=0&&p>l?-1:p,p>=0&&(a=e.slice(0,p),s=e.slice(p,l>0?l:e.length),o=t(s.slice(1))),l>=0&&(a=a||e.slice(0,l),i=e.slice(l,e.length)),a=kg(a??e,n),{fullPath:a+s+i,path:a,query:o,hash:Ea(i)}}function vg(t,e){const n=e.query?t(e.query):"";return e.path+(n&&"?")+n+(e.hash||"")}function $r(t,e){return!e||!t.toLowerCase().startsWith(e.toLowerCase())?t:t.slice(e.length)||"/"}function bg(t,e,n){const a=e.matched.length-1,o=n.matched.length-1;return a>-1&&a===o&&qn(e.matched[a],n.matched[o])&&pp(e.params,n.params)&&t(e.query)===t(n.query)&&e.hash===n.hash}function qn(t,e){return(t.aliasOf||t)===(e.aliasOf||e)}function pp(t,e){if(Object.keys(t).length!==Object.keys(e).length)return!1;for(var n in t)if(!Eg(t[n],e[n]))return!1;return!0}function Eg(t,e){return Pe(t)?zr(t,e):Pe(e)?zr(e,t):(t==null?void 0:t.valueOf())===(e==null?void 0:e.valueOf())}function zr(t,e){return Pe(e)?t.length===e.length&&t.every((n,a)=>n===e[a]):t.length===1&&t[0]===e}function kg(t,e){if(t.startsWith("/"))return t;if(!t)return e;const n=e.split("/"),a=t.split("/"),o=a[a.length-1];(o===".."||o===".")&&a.push("");let s=n.length-1,i,l;for(i=0;i<a.length;i++)if(l=a[i],l!==".")if(l==="..")s>1&&s--;else break;return n.slice(0,s).join("/")+"/"+a.slice(i).join("/")}const He={path:"/",name:void 0,params:{},query:{},hash:"",fullPath:"/",matched:[],meta:{},redirectedFrom:void 0};let fs=function(t){return t.pop="pop",t.push="push",t}({}),Yo=function(t){return t.back="back",t.forward="forward",t.unknown="",t}({});function Tg(t){if(!t)if(Sn){const e=document.querySelector("base");t=e&&e.getAttribute("href")||"/",t=t.replace(/^\w+:\/\/[^\/]+/,"")}else t="/";return t[0]!=="/"&&t[0]!=="#"&&(t="/"+t),fg(t)}const Ag=/^[^#]+#/;function yg(t,e){return t.replace(Ag,"#")+e}function xg(t,e){const n=document.documentElement.getBoundingClientRect(),a=t.getBoundingClientRect();return{behavior:e.behavior,left:a.left-n.left-(e.left||0),top:a.top-n.top-(e.top||0)}}const Ro=()=>({left:window.scrollX,top:window.scrollY});function Pg(t){let e;if("el"in t){const n=t.el,a=typeof n=="string"&&n.startsWith("#"),o=typeof n=="string"?a?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!o)return;e=xg(o,t)}else e=t;"scrollBehavior"in document.documentElement.style?window.scrollTo(e):window.scrollTo(e.left!=null?e.left:window.scrollX,e.top!=null?e.top:window.scrollY)}function Qr(t,e){return(history.state?history.state.position-e:-1)+t}const vs=new Map;function Rg(t,e){vs.set(t,e)}function wg(t){const e=vs.get(t);return vs.delete(t),e}function Ig(t){return typeof t=="string"||t&&typeof t=="object"}function cp(t){return typeof t=="string"||typeof t=="symbol"}let Lt=function(t){return t[t.MATCHER_NOT_FOUND=1]="MATCHER_NOT_FOUND",t[t.NAVIGATION_GUARD_REDIRECT=2]="NAVIGATION_GUARD_REDIRECT",t[t.NAVIGATION_ABORTED=4]="NAVIGATION_ABORTED",t[t.NAVIGATION_CANCELLED=8]="NAVIGATION_CANCELLED",t[t.NAVIGATION_DUPLICATED=16]="NAVIGATION_DUPLICATED",t}({});const dp=Symbol("");Lt.MATCHER_NOT_FOUND+"",Lt.NAVIGATION_GUARD_REDIRECT+"",Lt.NAVIGATION_ABORTED+"",Lt.NAVIGATION_CANCELLED+"",Lt.NAVIGATION_DUPLICATED+"";function Zn(t,e){return ft(new Error,{type:t,[dp]:!0},e)}function Ne(t,e){return t instanceof Error&&dp in t&&(e==null||!!(t.type&e))}const Dg=["params","query","hash"];function Sg(t){if(typeof t=="string")return t;if(t.path!=null)return t.path;const e={};for(const n of Dg)n in t&&(e[n]=t[n]);return JSON.stringify(e,null,2)}function Cg(t){const e={};if(t===""||t==="?")return e;const n=(t[0]==="?"?t.slice(1):t).split("&");for(let a=0;a<n.length;++a){const o=n[a].replace(sp," "),s=o.indexOf("="),i=Ea(s<0?o:o.slice(0,s)),l=s<0?null:Ea(o.slice(s+1));if(i in e){let p=e[i];Pe(p)||(p=e[i]=[p]),p.push(l)}else e[i]=l}return e}function Jr(t){let e="";for(let n in t){const a=t[n];if(n=gg(n),a==null){a!==void 0&&(e+=(e.length?"&":"")+n);continue}(Pe(a)?a.map(o=>o&&hs(o)):[a&&hs(a)]).forEach(o=>{o!==void 0&&(e+=(e.length?"&":"")+n,o!=null&&(e+="="+o))})}return e}function Lg(t){const e={};for(const n in t){const a=t[n];a!==void 0&&(e[n]=Pe(a)?a.map(o=>o==null?null:""+o):a==null?a:""+a)}return e}const Og=Symbol(""),Xr=Symbol(""),wo=Symbol(""),Fs=Symbol(""),bs=Symbol("");function ea(){let t=[];function e(a){return t.push(a),()=>{const o=t.indexOf(a);o>-1&&t.splice(o,1)}}function n(){t=[]}return{add:e,list:()=>t.slice(),reset:n}}function an(t,e,n,a,o,s=i=>i()){const i=a&&(a.enterCallbacks[o]=a.enterCallbacks[o]||[]);return()=>new Promise((l,p)=>{const c=g=>{g===!1?p(Zn(Lt.NAVIGATION_ABORTED,{from:n,to:e})):g instanceof Error?p(g):Ig(g)?p(Zn(Lt.NAVIGATION_GUARD_REDIRECT,{from:e,to:g})):(i&&a.enterCallbacks[o]===i&&typeof g=="function"&&i.push(g),l())},d=s(()=>t.call(a&&a.instances[o],e,n,c));let u=Promise.resolve(d);t.length<3&&(u=u.then(c)),u.catch(g=>p(g))})}function ts(t,e,n,a,o=s=>s()){const s=[];for(const i of t)for(const l in i.components){let p=i.components[l];if(!(e!=="beforeRouteEnter"&&!i.instances[l]))if(ap(p)){const c=(p.__vccOpts||p)[e];c&&s.push(an(c,n,a,i,l,o))}else{let c=p();s.push(()=>c.then(d=>{if(!d)throw new Error(`Couldn't resolve component "${l}" at "${i.path}"`);const u=ng(d)?d.default:d;i.mods[l]=d,i.components[l]=u;const g=(u.__vccOpts||u)[e];return g&&an(g,n,a,i,l,o)()}))}}return s}function Gg(t,e){const n=[],a=[],o=[],s=Math.max(e.matched.length,t.matched.length);for(let i=0;i<s;i++){const l=e.matched[i];l&&(t.matched.find(c=>qn(c,l))?a.push(l):n.push(l));const p=t.matched[i];p&&(e.matched.find(c=>qn(c,p))||o.push(p))}return[n,a,o]}/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Bg=()=>location.protocol+"//"+location.host;function up(t,e){const{pathname:n,search:a,hash:o}=e,s=t.indexOf("#");if(s>-1){let i=o.includes(t.slice(s))?t.slice(s).length:1,l=o.slice(i);return l[0]!=="/"&&(l="/"+l),$r(l,"")}return $r(n,t)+a+o}function Wg(t,e,n,a){let o=[],s=[],i=null;const l=({state:g})=>{const m=up(t,location),v=n.value,b=e.value;let T=0;if(g){if(n.value=m,e.value=g,i&&i===v){i=null;return}T=b?g.position-b.position:0}else a(m);o.forEach(I=>{I(n.value,v,{delta:T,type:fs.pop,direction:T?T>0?Yo.forward:Yo.back:Yo.unknown})})};function p(){i=n.value}function c(g){o.push(g);const m=()=>{const v=o.indexOf(g);v>-1&&o.splice(v,1)};return s.push(m),m}function d(){if(document.visibilityState==="hidden"){const{history:g}=window;if(!g.state)return;g.replaceState(ft({},g.state,{scroll:Ro()}),"")}}function u(){for(const g of s)g();s=[],window.removeEventListener("popstate",l),window.removeEventListener("pagehide",d),document.removeEventListener("visibilitychange",d)}return window.addEventListener("popstate",l),window.addEventListener("pagehide",d),document.addEventListener("visibilitychange",d),{pauseListeners:p,listen:c,destroy:u}}function Yr(t,e,n,a=!1,o=!1){return{back:t,current:e,forward:n,replaced:a,position:window.history.length,scroll:o?Ro():null}}function Vg(t){const{history:e,location:n}=window,a={value:up(t,n)},o={value:e.state};o.value||s(a.value,{back:null,current:a.value,forward:null,position:e.length-1,replaced:!0,scroll:null},!0);function s(p,c,d){const u=t.indexOf("#"),g=u>-1?(n.host&&document.querySelector("base")?t:t.slice(u))+p:Bg()+t+p;try{e[d?"replaceState":"pushState"](c,"",g),o.value=c}catch(m){console.error(m),n[d?"replace":"assign"](g)}}function i(p,c){s(p,ft({},e.state,Yr(o.value.back,p,o.value.forward,!0),c,{position:o.value.position}),!0),a.value=p}function l(p,c){const d=ft({},o.value,e.state,{forward:p,scroll:Ro()});s(d.current,d,!0),s(p,ft({},Yr(a.value,p,null),{position:d.position+1},c),!1),a.value=p}return{location:a,state:o,push:l,replace:i}}function Mg(t){t=Tg(t);const e=Vg(t),n=Wg(t,e.state,e.location,e.replace);function a(s,i=!0){i||n.pauseListeners(),history.go(s)}const o=ft({location:"",base:t,go:a,createHref:yg.bind(null,t)},e,n);return Object.defineProperty(o,"location",{enumerable:!0,get:()=>e.location.value}),Object.defineProperty(o,"state",{enumerable:!0,get:()=>e.state.value}),o}let hn=function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.Group=2]="Group",t}({});var Nt=function(t){return t[t.Static=0]="Static",t[t.Param=1]="Param",t[t.ParamRegExp=2]="ParamRegExp",t[t.ParamRegExpEnd=3]="ParamRegExpEnd",t[t.EscapeNext=4]="EscapeNext",t}(Nt||{});const Fg={type:hn.Static,value:""},Ng=/[a-zA-Z0-9_]/;function Kg(t){if(!t)return[[]];if(t==="/")return[[Fg]];if(!t.startsWith("/"))throw new Error(`Invalid path "${t}"`);function e(m){throw new Error(`ERR (${n})/"${c}": ${m}`)}let n=Nt.Static,a=n;const o=[];let s;function i(){s&&o.push(s),s=[]}let l=0,p,c="",d="";function u(){c&&(n===Nt.Static?s.push({type:hn.Static,value:c}):n===Nt.Param||n===Nt.ParamRegExp||n===Nt.ParamRegExpEnd?(s.length>1&&(p==="*"||p==="+")&&e(`A repeatable param (${c}) must be alone in its segment. eg: '/:ids+.`),s.push({type:hn.Param,value:c,regexp:d,repeatable:p==="*"||p==="+",optional:p==="*"||p==="?"})):e("Invalid state to consume buffer"),c="")}function g(){c+=p}for(;l<t.length;){if(p=t[l++],p==="\\"&&n!==Nt.ParamRegExp){a=n,n=Nt.EscapeNext;continue}switch(n){case Nt.Static:p==="/"?(c&&u(),i()):p===":"?(u(),n=Nt.Param):g();break;case Nt.EscapeNext:g(),n=a;break;case Nt.Param:p==="("?n=Nt.ParamRegExp:Ng.test(p)?g():(u(),n=Nt.Static,p!=="*"&&p!=="?"&&p!=="+"&&l--);break;case Nt.ParamRegExp:p===")"?d[d.length-1]=="\\"?d=d.slice(0,-1)+p:n=Nt.ParamRegExpEnd:d+=p;break;case Nt.ParamRegExpEnd:u(),n=Nt.Static,p!=="*"&&p!=="?"&&p!=="+"&&l--,d="";break;default:e("Unknown state");break}}return n===Nt.ParamRegExp&&e(`Unfinished custom RegExp for param "${c}"`),u(),i(),o}const ti="[^/]+?",Hg={sensitive:!1,strict:!1,start:!0,end:!0};var ae=function(t){return t[t._multiplier=10]="_multiplier",t[t.Root=90]="Root",t[t.Segment=40]="Segment",t[t.SubSegment=30]="SubSegment",t[t.Static=40]="Static",t[t.Dynamic=20]="Dynamic",t[t.BonusCustomRegExp=10]="BonusCustomRegExp",t[t.BonusWildcard=-50]="BonusWildcard",t[t.BonusRepeatable=-20]="BonusRepeatable",t[t.BonusOptional=-8]="BonusOptional",t[t.BonusStrict=.7000000000000001]="BonusStrict",t[t.BonusCaseSensitive=.25]="BonusCaseSensitive",t}(ae||{});const qg=/[.+*?^${}()[\]/\\]/g;function Zg(t,e){const n=ft({},Hg,e),a=[];let o=n.start?"^":"";const s=[];for(const c of t){const d=c.length?[]:[ae.Root];n.strict&&!c.length&&(o+="/");for(let u=0;u<c.length;u++){const g=c[u];let m=ae.Segment+(n.sensitive?ae.BonusCaseSensitive:0);if(g.type===hn.Static)u||(o+="/"),o+=g.value.replace(qg,"\\$&"),m+=ae.Static;else if(g.type===hn.Param){const{value:v,repeatable:b,optional:T,regexp:I}=g;s.push({name:v,repeatable:b,optional:T});const y=I||ti;if(y!==ti){m+=ae.BonusCustomRegExp;try{`${y}`}catch(E){throw new Error(`Invalid custom RegExp for param "${v}" (${y}): `+E.message)}}let h=b?`((?:${y})(?:/(?:${y}))*)`:`(${y})`;u||(h=T&&c.length<2?`(?:/${h})`:"/"+h),T&&(h+="?"),o+=h,m+=ae.Dynamic,T&&(m+=ae.BonusOptional),b&&(m+=ae.BonusRepeatable),y===".*"&&(m+=ae.BonusWildcard)}d.push(m)}a.push(d)}if(n.strict&&n.end){const c=a.length-1;a[c][a[c].length-1]+=ae.BonusStrict}n.strict||(o+="/?"),n.end?o+="$":n.strict&&!o.endsWith("/")&&(o+="(?:/|$)");const i=new RegExp(o,n.sensitive?"":"i");function l(c){const d=c.match(i),u={};if(!d)return null;for(let g=1;g<d.length;g++){const m=d[g]||"",v=s[g-1];u[v.name]=m&&v.repeatable?m.split("/"):m}return u}function p(c){let d="",u=!1;for(const g of t){(!u||!d.endsWith("/"))&&(d+="/"),u=!1;for(const m of g)if(m.type===hn.Static)d+=m.value;else if(m.type===hn.Param){const{value:v,repeatable:b,optional:T}=m,I=v in c?c[v]:"";if(Pe(I)&&!b)throw new Error(`Provided param "${v}" is an array but it is not repeatable (* or + modifiers)`);const y=Pe(I)?I.join("/"):I;if(!y)if(T)g.length<2&&(d.endsWith("/")?d=d.slice(0,-1):u=!0);else throw new Error(`Missing required param "${v}"`);d+=y}}return d||"/"}return{re:i,score:a,keys:s,parse:l,stringify:p}}function Ug(t,e){let n=0;for(;n<t.length&&n<e.length;){const a=e[n]-t[n];if(a)return a;n++}return t.length<e.length?t.length===1&&t[0]===ae.Static+ae.Segment?-1:1:t.length>e.length?e.length===1&&e[0]===ae.Static+ae.Segment?1:-1:0}function gp(t,e){let n=0;const a=t.score,o=e.score;for(;n<a.length&&n<o.length;){const s=Ug(a[n],o[n]);if(s)return s;n++}if(Math.abs(o.length-a.length)===1){if(ei(a))return 1;if(ei(o))return-1}return o.length-a.length}function ei(t){const e=t[t.length-1];return t.length>0&&e[e.length-1]<0}const jg={strict:!1,end:!0,sensitive:!1};function $g(t,e,n){const a=Zg(Kg(t.path),n),o=ft(a,{record:t,parent:e,children:[],alias:[]});return e&&!o.record.aliasOf==!e.record.aliasOf&&e.children.push(o),o}function zg(t,e){const n=[],a=new Map;e=jr(jg,e);function o(u){return a.get(u)}function s(u,g,m){const v=!m,b=ai(u);b.aliasOf=m&&m.record;const T=jr(e,u),I=[b];if("alias"in u){const E=typeof u.alias=="string"?[u.alias]:u.alias;for(const M of E)I.push(ai(ft({},b,{components:m?m.record.components:b.components,path:M,aliasOf:m?m.record:b})))}let y,h;for(const E of I){const{path:M}=E;if(g&&M[0]!=="/"){const X=g.record.path,W=X[X.length-1]==="/"?"":"/";E.path=g.record.path+(M&&W+M)}if(y=$g(E,g,T),m?m.alias.push(y):(h=h||y,h!==y&&h.alias.push(y),v&&u.name&&!oi(y)&&i(u.name)),_p(y)&&p(y),b.children){const X=b.children;for(let W=0;W<X.length;W++)s(X[W],y,m&&m.children[W])}m=m||y}return h?()=>{i(h)}:ca}function i(u){if(cp(u)){const g=a.get(u);g&&(a.delete(u),n.splice(n.indexOf(g),1),g.children.forEach(i),g.alias.forEach(i))}else{const g=n.indexOf(u);g>-1&&(n.splice(g,1),u.record.name&&a.delete(u.record.name),u.children.forEach(i),u.alias.forEach(i))}}function l(){return n}function p(u){const g=Xg(u,n);n.splice(g,0,u),u.record.name&&!oi(u)&&a.set(u.record.name,u)}function c(u,g){let m,v={},b,T;if("name"in u&&u.name){if(m=a.get(u.name),!m)throw Zn(Lt.MATCHER_NOT_FOUND,{location:u});T=m.record.name,v=ft(ni(g.params,m.keys.filter(h=>!h.optional).concat(m.parent?m.parent.keys.filter(h=>h.optional):[]).map(h=>h.name)),u.params&&ni(u.params,m.keys.map(h=>h.name))),b=m.stringify(v)}else if(u.path!=null)b=u.path,m=n.find(h=>h.re.test(b)),m&&(v=m.parse(b),T=m.record.name);else{if(m=g.name?a.get(g.name):n.find(h=>h.re.test(g.path)),!m)throw Zn(Lt.MATCHER_NOT_FOUND,{location:u,currentLocation:g});T=m.record.name,v=ft({},g.params,u.params),b=m.stringify(v)}const I=[];let y=m;for(;y;)I.unshift(y.record),y=y.parent;return{name:T,path:b,params:v,matched:I,meta:Jg(I)}}t.forEach(u=>s(u));function d(){n.length=0,a.clear()}return{addRoute:s,resolve:c,removeRoute:i,clearRoutes:d,getRoutes:l,getRecordMatcher:o}}function ni(t,e){const n={};for(const a of e)a in t&&(n[a]=t[a]);return n}function ai(t){const e={path:t.path,redirect:t.redirect,name:t.name,meta:t.meta||{},aliasOf:t.aliasOf,beforeEnter:t.beforeEnter,props:Qg(t),children:t.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:"components"in t?t.components||null:t.component&&{default:t.component}};return Object.defineProperty(e,"mods",{value:{}}),e}function Qg(t){const e={},n=t.props||!1;if("component"in t)e.default=n;else for(const a in t.components)e[a]=typeof n=="object"?n[a]:n;return e}function oi(t){for(;t;){if(t.record.aliasOf)return!0;t=t.parent}return!1}function Jg(t){return t.reduce((e,n)=>ft(e,n.meta),{})}function Xg(t,e){let n=0,a=e.length;for(;n!==a;){const s=n+a>>1;gp(t,e[s])<0?a=s:n=s+1}const o=Yg(t);return o&&(a=e.lastIndexOf(o,a-1)),a}function Yg(t){let e=t;for(;e=e.parent;)if(_p(e)&&gp(t,e)===0)return e}function _p({record:t}){return!!(t.name||t.components&&Object.keys(t.components).length||t.redirect)}function si(t){const e=Qt(wo),n=Qt(Fs),a=G(()=>{const p=H(t.to);return e.resolve(p)}),o=G(()=>{const{matched:p}=a.value,{length:c}=p,d=p[c-1],u=n.matched;if(!d||!u.length)return-1;const g=u.findIndex(qn.bind(null,d));if(g>-1)return g;const m=ri(p[c-2]);return c>1&&ri(d)===m&&u[u.length-1].path!==m?u.findIndex(qn.bind(null,p[c-2])):g}),s=G(()=>o.value>-1&&o0(n.params,a.value.params)),i=G(()=>o.value>-1&&o.value===n.matched.length-1&&pp(n.params,a.value.params));function l(p={}){if(a0(p)){const c=e[H(t.replace)?"replace":"push"](H(t.to)).catch(ca);return t.viewTransition&&typeof document<"u"&&"startViewTransition"in document&&document.startViewTransition(()=>c),c}return Promise.resolve()}return{route:a,href:G(()=>a.value.href),isActive:s,isExactActive:i,navigate:l}}function t0(t){return t.length===1?t[0]:t}const e0=dt({name:"RouterLink",compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:"page"},viewTransition:Boolean},useLink:si,setup(t,{slots:e}){const n=Tn(si(t)),{options:a}=Qt(wo),o=G(()=>({[ii(t.activeClass,a.linkActiveClass,"router-link-active")]:n.isActive,[ii(t.exactActiveClass,a.linkExactActiveClass,"router-link-exact-active")]:n.isExactActive}));return()=>{const s=e.default&&t0(e.default(n));return t.custom?s:Q("a",{"aria-current":n.isExactActive?t.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:o.value},s)}}}),n0=e0;function a0(t){if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget&&t.currentTarget.getAttribute){const e=t.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(e))return}return t.preventDefault&&t.preventDefault(),!0}}function o0(t,e){for(const n in e){const a=e[n],o=t[n];if(typeof a=="string"){if(a!==o)return!1}else if(!Pe(o)||o.length!==a.length||a.some((s,i)=>s.valueOf()!==o[i].valueOf()))return!1}return!0}function ri(t){return t?t.aliasOf?t.aliasOf.path:t.path:""}const ii=(t,e,n)=>t??e??n,s0=dt({name:"RouterView",inheritAttrs:!1,props:{name:{type:String,default:"default"},route:Object},compatConfig:{MODE:3},setup(t,{attrs:e,slots:n}){const a=Qt(bs),o=G(()=>t.route||a.value),s=Qt(Xr,0),i=G(()=>{let c=H(s);const{matched:d}=o.value;let u;for(;(u=d[c])&&!u.components;)c++;return c}),l=G(()=>o.value.matched[i.value]);sn(Xr,G(()=>i.value+1)),sn(Og,l),sn(bs,o);const p=zt();return Yt(()=>[p.value,l.value,t.name],([c,d,u],[g,m,v])=>{d&&(d.instances[u]=c,m&&m!==d&&c&&c===g&&(d.leaveGuards.size||(d.leaveGuards=m.leaveGuards),d.updateGuards.size||(d.updateGuards=m.updateGuards))),c&&d&&(!m||!qn(d,m)||!g)&&(d.enterCallbacks[u]||[]).forEach(b=>b(c))},{flush:"post"}),()=>{const c=o.value,d=t.name,u=l.value,g=u&&u.components[d];if(!g)return li(n.default,{Component:g,route:c});const m=u.props[d],v=m?m===!0?c.params:typeof m=="function"?m(c):m:null,T=Q(g,ft({},v,e,{onVnodeUnmounted:I=>{I.component.isUnmounted&&(u.instances[d]=null)},ref:p}));return li(n.default,{Component:T,route:c})||T}}});function li(t,e){if(!t)return null;const n=t(e);return n.length===1?n[0]:n}const r0=s0;function i0(t){const e=zg(t.routes,t),n=t.parseQuery||Cg,a=t.stringifyQuery||Jr,o=t.history,s=ea(),i=ea(),l=ea(),p=Et(He);let c=He;Sn&&t.scrollBehavior&&"scrollRestoration"in history&&(history.scrollRestoration="manual");const d=Jo.bind(null,w=>""+w),u=Jo.bind(null,mg),g=Jo.bind(null,Ea);function m(w,z){let j,et;return cp(w)?(j=e.getRecordMatcher(w),et=z):et=w,e.addRoute(et,j)}function v(w){const z=e.getRecordMatcher(w);z&&e.removeRoute(z)}function b(){return e.getRoutes().map(w=>w.record)}function T(w){return!!e.getRecordMatcher(w)}function I(w,z){if(z=ft({},z||p.value),typeof w=="string"){const f=Xo(n,w,z.path),k=e.resolve({path:f.path},z),S=o.createHref(f.fullPath);return ft(f,k,{params:g(k.params),hash:Ea(f.hash),redirectedFrom:void 0,href:S})}let j;if(w.path!=null)j=ft({},w,{path:Xo(n,w.path,z.path).path});else{const f=ft({},w.params);for(const k in f)f[k]==null&&delete f[k];j=ft({},w,{params:u(f)}),z.params=u(z.params)}const et=e.resolve(j,z),ct=w.hash||"";et.params=d(g(et.params));const _t=vg(a,ft({},w,{hash:ug(ct),path:et.path})),_=o.createHref(_t);return ft({fullPath:_t,hash:ct,query:a===Jr?Lg(w.query):w.query||{}},et,{redirectedFrom:void 0,href:_})}function y(w){return typeof w=="string"?Xo(n,w,p.value.path):ft({},w)}function h(w,z){if(c!==w)return Zn(Lt.NAVIGATION_CANCELLED,{from:z,to:w})}function E(w){return W(w)}function M(w){return E(ft(y(w),{replace:!0}))}function X(w,z){const j=w.matched[w.matched.length-1];if(j&&j.redirect){const{redirect:et}=j;let ct=typeof et=="function"?et(w,z):et;return typeof ct=="string"&&(ct=ct.includes("?")||ct.includes("#")?ct=y(ct):{path:ct},ct.params={}),ft({query:w.query,hash:w.hash,params:ct.path!=null?{}:w.params},ct)}}function W(w,z){const j=c=I(w),et=p.value,ct=w.state,_t=w.force,_=w.replace===!0,f=X(j,et);if(f)return W(ft(y(f),{state:typeof f=="object"?ft({},ct,f.state):ct,force:_t,replace:_}),z||j);const k=j;k.redirectedFrom=z;let S;return!_t&&bg(a,et,j)&&(S=Zn(Lt.NAVIGATION_DUPLICATED,{to:k,from:et}),Vt(et,et,!0,!1)),(S?Promise.resolve(S):L(k,et)).catch(R=>Ne(R)?Ne(R,Lt.NAVIGATION_GUARD_REDIRECT)?R:St(R):Z(R,k,et)).then(R=>{if(R){if(Ne(R,Lt.NAVIGATION_GUARD_REDIRECT))return W(ft({replace:_},y(R.to),{state:typeof R.to=="object"?ft({},ct,R.to.state):ct,force:_t}),z||k)}else R=A(k,et,!0,_,ct);return F(k,et,R),R})}function x(w,z){const j=h(w,z);return j?Promise.reject(j):Promise.resolve()}function D(w){const z=ve.values().next().value;return z&&typeof z.runWithContext=="function"?z.runWithContext(w):w()}function L(w,z){let j;const[et,ct,_t]=Gg(w,z);j=ts(et.reverse(),"beforeRouteLeave",w,z);for(const f of et)f.leaveGuards.forEach(k=>{j.push(an(k,w,z))});const _=x.bind(null,w,z);return j.push(_),qt(j).then(()=>{j=[];for(const f of s.list())j.push(an(f,w,z));return j.push(_),qt(j)}).then(()=>{j=ts(ct,"beforeRouteUpdate",w,z);for(const f of ct)f.updateGuards.forEach(k=>{j.push(an(k,w,z))});return j.push(_),qt(j)}).then(()=>{j=[];for(const f of _t)if(f.beforeEnter)if(Pe(f.beforeEnter))for(const k of f.beforeEnter)j.push(an(k,w,z));else j.push(an(f.beforeEnter,w,z));return j.push(_),qt(j)}).then(()=>(w.matched.forEach(f=>f.enterCallbacks={}),j=ts(_t,"beforeRouteEnter",w,z,D),j.push(_),qt(j))).then(()=>{j=[];for(const f of i.list())j.push(an(f,w,z));return j.push(_),qt(j)}).catch(f=>Ne(f,Lt.NAVIGATION_CANCELLED)?f:Promise.reject(f))}function F(w,z,j){l.list().forEach(et=>D(()=>et(w,z,j)))}function A(w,z,j,et,ct){const _t=h(w,z);if(_t)return _t;const _=z===He,f=Sn?history.state:{};j&&(et||_?o.replace(w.fullPath,ft({scroll:_&&f&&f.scroll},ct)):o.push(w.fullPath,ct)),p.value=w,Vt(w,z,j,_),St()}let B;function V(){B||(B=o.listen((w,z,j)=>{if(!Mt.listening)return;const et=I(w),ct=X(et,Mt.currentRoute.value);if(ct){W(ft(ct,{replace:!0,force:!0}),et).catch(ca);return}c=et;const _t=p.value;Sn&&Rg(Qr(_t.fullPath,j.delta),Ro()),L(et,_t).catch(_=>Ne(_,Lt.NAVIGATION_ABORTED|Lt.NAVIGATION_CANCELLED)?_:Ne(_,Lt.NAVIGATION_GUARD_REDIRECT)?(W(ft(y(_.to),{force:!0}),et).then(f=>{Ne(f,Lt.NAVIGATION_ABORTED|Lt.NAVIGATION_DUPLICATED)&&!j.delta&&j.type===fs.pop&&o.go(-1,!1)}).catch(ca),Promise.reject()):(j.delta&&o.go(-j.delta,!1),Z(_,et,_t))).then(_=>{_=_||A(et,_t,!1),_&&(j.delta&&!Ne(_,Lt.NAVIGATION_CANCELLED)?o.go(-j.delta,!1):j.type===fs.pop&&Ne(_,Lt.NAVIGATION_ABORTED|Lt.NAVIGATION_DUPLICATED)&&o.go(-1,!1)),F(et,_t,_)}).catch(ca)}))}let q=ea(),P=ea(),Y;function Z(w,z,j){St(w);const et=P.list();return et.length?et.forEach(ct=>ct(w,z,j)):console.error(w),Promise.reject(w)}function st(){return Y&&p.value!==He?Promise.resolve():new Promise((w,z)=>{q.add([w,z])})}function St(w){return Y||(Y=!w,V(),q.list().forEach(([z,j])=>w?j(w):z()),q.reset()),w}function Vt(w,z,j,et){const{scrollBehavior:ct}=t;if(!Sn||!ct)return Promise.resolve();const _t=!j&&wg(Qr(w.fullPath,0))||(et||!j)&&history.state&&history.state.scroll||null;return Ra().then(()=>ct(w,z,_t)).then(_=>_&&Pg(_)).catch(_=>Z(_,w,z))}const Bt=w=>o.go(w);let ee;const ve=new Set,Mt={currentRoute:p,listening:!0,addRoute:m,removeRoute:v,clearRoutes:e.clearRoutes,hasRoute:T,getRoutes:b,resolve:I,options:t,push:E,replace:M,go:Bt,back:()=>Bt(-1),forward:()=>Bt(1),beforeEach:s.add,beforeResolve:i.add,afterEach:l.add,onError:P.add,isReady:st,install(w){w.component("RouterLink",n0),w.component("RouterView",r0),w.config.globalProperties.$router=Mt,Object.defineProperty(w.config.globalProperties,"$route",{enumerable:!0,get:()=>H(p)}),Sn&&!ee&&p.value===He&&(ee=!0,E(o.location).catch(et=>{}));const z={};for(const et in He)Object.defineProperty(z,et,{get:()=>p.value[et],enumerable:!0});w.provide(wo,Mt),w.provide(Fs,sl(z)),w.provide(bs,p);const j=w.unmount;ve.add(w),w.unmount=function(){ve.delete(w),ve.size<1&&(c=He,B&&B(),B=null,p.value=He,ee=!1,Y=!1),j()}}};function qt(w){return w.reduce((z,j)=>z.then(()=>D(j)),Promise.resolve())}return Mt}function Ca(){return Qt(wo)}function $n(t){return Qt(Fs)}var Ns=Symbol(""),Re=()=>{const t=Qt(Ns);if(!t)throw new Error("useClientData() is called without provider.");return t},l0=()=>Re().pageComponent,Io=()=>Re().pageData,xn=()=>Re().pageFrontmatter,p0=()=>Re().pageHead,Ks=()=>Re().pageLang,c0=()=>Re().pageLayout,Hs=()=>Re().routeLocale,Do=()=>Re().routePath,d0=()=>Re().routes,u0=()=>Re().siteData,Ya=Et([]),La=t=>{Ya.value.push(t),yo(()=>{Ya.value=Ya.value.filter(e=>e!==t)})},g0=Symbol(""),Es=Et(tg),Vn=Et(eg),mp=(t,e)=>{const n=Hu(t,e);if(Vn.value[n])return n;const a=encodeURI(n);if(Vn.value[a])return a;const o=Es.value[n]||Es.value[a];return o||n},An=(t,e)=>{const{pathname:n,hashAndQueries:a}=tp(t),o=mp(n,e),s=o+a;return Vn.value[o]?{...Vn.value[o],path:s,notFound:!1}:{...Vn.value["/404.html"],path:s,notFound:!0}},_0=(t,e)=>{const{pathname:n,hashAndQueries:a}=tp(t);return mp(n,e)+a},m0=t=>{if(!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)&&!t.defaultPrevented&&!(t.button!==void 0&&t.button!==0)){if(t.currentTarget){const e=t.currentTarget.getAttribute("target");if(e!=null&&e.match(/\b_blank\b/i))return}return t.preventDefault(),!0}},zn=dt({name:"RouteLink",props:{to:{type:String,required:!0},active:Boolean,activeClass:{type:String,default:"route-link-active"}},slots:Object,setup(t,{slots:e}){const n=Ca(),a=$n(),o=G(()=>t.to.startsWith("#")||t.to.startsWith("?")?t.to:`/${_0(t.to,a.path).substring(1)}`);return()=>Q("a",{class:["route-link",{[t.activeClass]:t.active}],href:o.value,onClick:(s={})=>{m0(s)&&n.push(t.to).catch()}},e.default())}}),h0=dt({name:"AutoLink",props:{config:{type:Object,required:!0}},slots:Object,setup(t,{slots:e}){const n=cl(t,"config"),a=$n(),o=u0(),s=G(()=>Da(n.value.link)),i=G(()=>n.value.target||(s.value?"_blank":void 0)),l=G(()=>i.value==="_blank"),p=G(()=>!s.value&&!l.value),c=G(()=>n.value.rel||(l.value?"noopener noreferrer":null)),d=G(()=>n.value.ariaLabel??n.value.text),u=G(()=>{if(n.value.exact)return!1;const m=Object.keys(o.value.locales);return m.length?m.every(v=>v!==n.value.link):n.value.link!=="/"}),g=G(()=>p.value?n.value.activeMatch?(n.value.activeMatch instanceof RegExp?n.value.activeMatch:new RegExp(n.value.activeMatch,"u")).test(a.path):u.value?a.path.startsWith(n.value.link):a.path===n.value.link:!1);return()=>{const{before:m,after:v,default:b}=e,T=(b==null?void 0:b(n.value))??[m==null?void 0:m(n.value),n.value.text,v==null?void 0:v(n.value)];return p.value?Q(zn,{class:"auto-link",to:n.value.link,active:g.value,"aria-label":d.value},()=>T):Q("a",{class:"auto-link external-link",href:n.value.link,"aria-label":d.value,rel:c.value,target:i.value},T)}}}),qs=dt({name:"ClientOnly",setup(t,e){const n=zt(!1);return re(()=>{n.value=!0}),()=>{var a,o;return n.value?(o=(a=e.slots).default)==null?void 0:o.call(a):null}}}),Ha=t=>{Ya.value.forEach(e=>e(t))},Zs=dt({name:"Content",props:{path:{type:String,required:!1,default:""}},setup(t){const e=l0(),n=G(()=>{if(!t.path)return e.value;const o=An(t.path);return cd(async()=>o.loader().then(({comp:s})=>s))}),a=xn();return Yt(a,()=>{Ha("updated")},{deep:!0,flush:"post"}),()=>Q(n.value,{onVnodeMounted:()=>{Ha("mounted")},onVnodeUpdated:()=>{Ha("updated")},onVnodeBeforeUnmount:()=>{Ha("beforeUnmount")}})}}),f0="Layout",v0="en-US",un=Tn({resolveLayouts:t=>t.reduce((e,n)=>({...e,...n.layouts}),{}),resolvePageHead:(t,e,n)=>{const a=Te(e.description)?e.description:n.description,o=[...Array.isArray(e.head)?e.head:[],...n.head,["title",{},t],["meta",{name:"description",content:a}]];return zu(o)},resolvePageHeadTitle:(t,e)=>[t.title,e.title].filter(n=>!!n).join(" | "),resolvePageLang:(t,e)=>t.lang||e.lang||v0,resolvePageLayout:(t,e)=>{const n=Te(t.frontmatter.layout)?t.frontmatter.layout:f0;if(!e[n])throw new Error(`[vuepress] Cannot resolve layout: ${n}`);return e[n]},resolveRouteLocale:(t,e)=>qu(t,decodeURI(e)),resolveSiteLocaleData:({base:t,locales:e,...n},a)=>{var o;return{...n,...e[a],head:[...((o=e[a])==null?void 0:o.head)??[],...n.head]}}}),Ve=(t={})=>t,Us=t=>Sa(t)?t:`/${np(t)}`,b0=Object.defineProperty,E0=(t,e)=>{for(var n in e)b0(t,n,{get:e[n],enumerable:!0})},k0={};E0(k0,{COMPONENT_STATE_TYPE:()=>T0,INSPECTOR_ID:()=>A0,INSPECTOR_LABEL:()=>y0,INSPECTOR_NODES:()=>x0,INSPECTOR_STATE_SECTION_NAME:()=>P0,PLUGIN_ID:()=>hp,PLUGIN_LABEL:()=>js});var hp="org.vuejs.vuepress",js="VuePress",T0=js,A0=hp,y0=js,pi={id:"INTERNAL",label:"Internal",keys:["layouts","routes","redirects"]},ci={id:"SITE",label:"Site",keys:["siteData","siteLocaleData"]},di={id:"ROUTE",label:"Route",keys:["routePath","routeLocale"]},ui={id:"PAGE",label:"Page",keys:["pageData","pageFrontmatter","pageLang","pageHead","pageHeadTitle","pageLayout","pageComponent"]},x0={[pi.id]:pi,[ci.id]:ci,[di.id]:di,[ui.id]:ui},P0="State";function So(t){return Ki()?(hc(t),!0):!1}const Mn=new WeakMap,fp=(...t)=>{var e;const n=t[0],a=(e=We())==null?void 0:e.proxy;if(a==null&&!hl())throw new Error("injectLocal must be called in setup");return a&&Mn.has(a)&&n in Mn.get(a)?Mn.get(a)[n]:Qt(...t)};function R0(t,e){var n;const a=(n=We())==null?void 0:n.proxy;if(a==null)throw new Error("provideLocal must be called in setup");Mn.has(a)||Mn.set(a,Object.create(null));const o=Mn.get(a);return o[t]=e,sn(t,e)}const $s=typeof window<"u"&&typeof document<"u";typeof WorkerGlobalScope<"u"&&globalThis instanceof WorkerGlobalScope;const w0=t=>t!=null,I0=Object.prototype.toString,D0=t=>I0.call(t)==="[object Object]",yn=()=>{};function S0(...t){if(t.length!==1)return cl(...t);const e=t[0];return typeof e=="function"?Nn(ll(()=>({get:e,set:yn}))):zt(e)}function zs(t,e){function n(...a){return new Promise((o,s)=>{Promise.resolve(t(()=>e.apply(this,a),{fn:e,thisArg:this,args:a})).then(o).catch(s)})}return n}const vp=t=>t();function C0(t,e={}){let n,a,o=yn;const s=p=>{clearTimeout(p),o(),o=yn};let i;return p=>{const c=At(t),d=At(e.maxWait);return n&&s(n),c<=0||d!==void 0&&d<=0?(a&&(s(a),a=void 0),Promise.resolve(p())):new Promise((u,g)=>{o=e.rejectOnCancel?g:u,i=p,d&&!a&&(a=setTimeout(()=>{n&&s(n),a=void 0,u(i())},d)),n=setTimeout(()=>{a&&s(a),a=void 0,u(p())},c)})}}function L0(...t){let e=0,n,a=!0,o=yn,s,i,l,p,c;!Gt(t[0])&&typeof t[0]=="object"?{delay:i,trailing:l=!0,leading:p=!0,rejectOnCancel:c=!1}=t[0]:[i,l=!0,p=!0,c=!1]=t;const d=()=>{n&&(clearTimeout(n),n=void 0,o(),o=yn)};return g=>{const m=At(i),v=Date.now()-e,b=()=>s=g();return d(),m<=0?(e=Date.now(),b()):(v>m&&(p||!a)?(e=Date.now(),b()):l&&(s=new Promise((T,I)=>{o=c?I:T,n=setTimeout(()=>{e=Date.now(),a=!0,T(b()),d()},Math.max(0,m-v))})),!p&&!n&&(n=setTimeout(()=>a=!0,m)),a=!1,s)}}function O0(t=vp,e={}){const{initialState:n="active"}=e,a=S0(n==="active");function o(){a.value=!1}function s(){a.value=!0}return{isActive:Nn(a),pause:o,resume:s,eventFilter:(...l)=>{a.value&&t(...l)}}}function G0(t){let e;function n(){return e||(e=t()),e}return n.reset=async()=>{const a=e;e=void 0,a&&await a},n}function gi(t){return t.endsWith("rem")?Number.parseFloat(t)*16:Number.parseFloat(t)}function da(t){return Array.isArray(t)?t:[t]}function B0(t){return We()}function bp(t,e=200,n={}){return zs(C0(e,n),t)}function W0(t,e=200,n=!1,a=!0,o=!1){return zs(L0(e,n,a,o),t)}function V0(t,e,n={}){const{eventFilter:a=vp,...o}=n;return Yt(t,zs(a,e),o)}function M0(t,e,n={}){const{eventFilter:a,initialState:o="active",...s}=n,{eventFilter:i,pause:l,resume:p,isActive:c}=O0(a,{initialState:o});return{stop:V0(t,e,{...s,eventFilter:i}),pause:l,resume:p,isActive:c}}function Co(t,e=!0,n){B0()?re(t,n):e?t():Ra(t)}function F0(t,e,n={}){const{immediate:a=!0,immediateCallback:o=!1}=n,s=Et(!1);let i;function l(){i&&(clearTimeout(i),i=void 0)}function p(){s.value=!1,l()}function c(...d){o&&t(),l(),s.value=!0,i=setTimeout(()=>{s.value=!1,i=void 0,t(...d)},At(e))}return a&&(s.value=!0,$s&&c()),So(p),{isPending:Bc(s),start:c,stop:p}}function Qs(t=!1,e={}){const{truthyValue:n=!0,falsyValue:a=!1}=e,o=Gt(t),s=Et(t);function i(l){if(arguments.length)return s.value=l,s.value;{const p=At(n);return s.value=s.value===p?At(a):p,s.value}}return o?i:[s,i]}function Lo(t,e,n){return Yt(t,e,{...n,immediate:!0})}const Be=$s?window:void 0,Ep=$s?window.navigator:void 0;function $e(t){var e;const n=At(t);return(e=n==null?void 0:n.$el)!=null?e:n}function te(...t){const e=[],n=()=>{e.forEach(l=>l()),e.length=0},a=(l,p,c,d)=>(l.addEventListener(p,c,d),()=>l.removeEventListener(p,c,d)),o=G(()=>{const l=da(At(t[0])).filter(p=>p!=null);return l.every(p=>typeof p!="string")?l:void 0}),s=Lo(()=>{var l,p;return[(p=(l=o.value)==null?void 0:l.map(c=>$e(c)))!=null?p:[Be].filter(c=>c!=null),da(At(o.value?t[1]:t[0])),da(H(o.value?t[2]:t[1])),At(o.value?t[3]:t[2])]},([l,p,c,d])=>{if(n(),!(l!=null&&l.length)||!(p!=null&&p.length)||!(c!=null&&c.length))return;const u=D0(d)?{...d}:d;e.push(...l.flatMap(g=>p.flatMap(m=>c.map(v=>a(g,m,v,u)))))},{flush:"post"}),i=()=>{s(),n()};return So(n),i}function N0(){const t=Et(!1),e=We();return e&&re(()=>{t.value=!0},e),t}function Oa(t){const e=N0();return G(()=>(e.value,!!t()))}function kp(t,e,n={}){const{window:a=Be,...o}=n;let s;const i=Oa(()=>a&&"MutationObserver"in a),l=()=>{s&&(s.disconnect(),s=void 0)},p=G(()=>{const g=At(t),m=da(g).map($e).filter(w0);return new Set(m)}),c=Yt(p,g=>{l(),i.value&&g.size&&(s=new MutationObserver(e),g.forEach(m=>s.observe(m,o)))},{immediate:!0,flush:"post"}),d=()=>s==null?void 0:s.takeRecords(),u=()=>{c(),l()};return So(u),{isSupported:i,stop:u,takeRecords:d}}const K0=Symbol("vueuse-ssr-width");function H0(){const t=hl()?fp(K0,null):null;return typeof t=="number"?t:void 0}function Js(t,e={}){const{window:n=Be,ssrWidth:a=H0()}=e,o=Oa(()=>n&&"matchMedia"in n&&typeof n.matchMedia=="function"),s=Et(typeof a=="number"),i=Et(),l=Et(!1),p=c=>{l.value=c.matches};return Xc(()=>{if(s.value){s.value=!o.value;const c=At(t).split(",");l.value=c.some(d=>{const u=d.includes("not all"),g=d.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),m=d.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);let v=!!(g||m);return g&&v&&(v=a>=gi(g[1])),m&&v&&(v=a<=gi(m[1])),u?!v:v});return}o.value&&(i.value=n.matchMedia(At(t)),l.value=i.value.matches)}),te(i,"change",p,{passive:!0}),G(()=>l.value)}function _i(t,e={}){const{controls:n=!1,navigator:a=Ep}=e,o=Oa(()=>a&&"permissions"in a),s=Et(),i=typeof t=="string"?{name:t}:t,l=Et(),p=()=>{var d,u;l.value=(u=(d=s.value)==null?void 0:d.state)!=null?u:"prompt"};te(s,"change",p,{passive:!0});const c=G0(async()=>{if(o.value){if(!s.value)try{s.value=await a.permissions.query(i)}catch{s.value=void 0}finally{p()}if(n)return ut(s.value)}});return c(),n?{state:l,isSupported:o,query:c}:l}function q0(t={}){const{navigator:e=Ep,read:n=!1,source:a,copiedDuring:o=1500,legacy:s=!1}=t,i=Oa(()=>e&&"clipboard"in e),l=_i("clipboard-read"),p=_i("clipboard-write"),c=G(()=>i.value||s),d=Et(""),u=Et(!1),g=F0(()=>u.value=!1,o,{immediate:!1});async function m(){let y=!(i.value&&I(l.value));if(!y)try{d.value=await e.clipboard.readText()}catch{y=!0}y&&(d.value=T())}c.value&&n&&te(["copy","cut"],m,{passive:!0});async function v(y=At(a)){if(c.value&&y!=null){let h=!(i.value&&I(p.value));if(!h)try{await e.clipboard.writeText(y)}catch{h=!0}h&&b(y),d.value=y,u.value=!0,g.start()}}function b(y){const h=document.createElement("textarea");h.value=y??"",h.style.position="absolute",h.style.opacity="0",document.body.appendChild(h),h.select(),document.execCommand("copy"),h.remove()}function T(){var y,h,E;return(E=(h=(y=document==null?void 0:document.getSelection)==null?void 0:y.call(document))==null?void 0:h.toString())!=null?E:""}function I(y){return y==="granted"||y==="prompt"}return{isSupported:c,text:d,copied:u,copy:v}}const qa=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Za="__vueuse_ssr_handlers__",Z0=U0();function U0(){return Za in qa||(qa[Za]=qa[Za]||{}),qa[Za]}function j0(t,e){return Z0[t]||e}function $0(t){return Js("(prefers-color-scheme: dark)",t)}function z0(t){return t==null?"any":t instanceof Set?"set":t instanceof Map?"map":t instanceof Date?"date":typeof t=="boolean"?"boolean":typeof t=="string"?"string":typeof t=="object"?"object":Number.isNaN(t)?"any":"number"}const Q0={boolean:{read:t=>t==="true",write:t=>String(t)},object:{read:t=>JSON.parse(t),write:t=>JSON.stringify(t)},number:{read:t=>Number.parseFloat(t),write:t=>String(t)},any:{read:t=>t,write:t=>String(t)},string:{read:t=>t,write:t=>String(t)},map:{read:t=>new Map(JSON.parse(t)),write:t=>JSON.stringify(Array.from(t.entries()))},set:{read:t=>new Set(JSON.parse(t)),write:t=>JSON.stringify(Array.from(t))},date:{read:t=>new Date(t),write:t=>t.toISOString()}},mi="vueuse-storage";function Xs(t,e,n,a={}){var o;const{flush:s="pre",deep:i=!0,listenToStorageChanges:l=!0,writeDefaults:p=!0,mergeDefaults:c=!1,shallow:d,window:u=Be,eventFilter:g,onError:m=V=>{console.error(V)},initOnMounted:v}=a,b=(d?Et:zt)(typeof e=="function"?e():e),T=G(()=>At(t));if(!n)try{n=j0("getDefaultStorage",()=>{var V;return(V=Be)==null?void 0:V.localStorage})()}catch(V){m(V)}if(!n)return b;const I=At(e),y=z0(I),h=(o=a.serializer)!=null?o:Q0[y],{pause:E,resume:M}=M0(b,V=>L(V),{flush:s,deep:i,eventFilter:g});Yt(T,()=>A(),{flush:s});let X=!1;const W=V=>{v&&!X||A(V)},x=V=>{v&&!X||B(V)};u&&l&&(n instanceof Storage?te(u,"storage",W,{passive:!0}):te(u,mi,x)),v?Co(()=>{X=!0,A()}):A();function D(V,q){if(u){const P={key:T.value,oldValue:V,newValue:q,storageArea:n};u.dispatchEvent(n instanceof Storage?new StorageEvent("storage",P):new CustomEvent(mi,{detail:P}))}}function L(V){try{const q=n.getItem(T.value);if(V==null)D(q,null),n.removeItem(T.value);else{const P=h.write(V);q!==P&&(n.setItem(T.value,P),D(q,P))}}catch(q){m(q)}}function F(V){const q=V?V.newValue:n.getItem(T.value);if(q==null)return p&&I!=null&&n.setItem(T.value,h.write(I)),I;if(!V&&c){const P=h.read(q);return typeof c=="function"?c(P,I):y==="object"&&!Array.isArray(P)?{...I,...P}:P}else return typeof q!="string"?q:h.read(q)}function A(V){if(!(V&&V.storageArea!==n)){if(V&&V.key==null){b.value=I;return}if(!(V&&V.key!==T.value)){E();try{const q=h.write(b.value);(V===void 0||(V==null?void 0:V.newValue)!==q)&&(b.value=F(V))}catch(q){m(q)}finally{V?Ra(M):M()}}}}function B(V){A(V.detail)}return b}function J0(t,e,n={}){const{window:a=Be,...o}=n;let s;const i=Oa(()=>a&&"ResizeObserver"in a),l=()=>{s&&(s.disconnect(),s=void 0)},p=G(()=>{const u=At(t);return Array.isArray(u)?u.map(g=>$e(g)):[$e(u)]}),c=Yt(p,u=>{if(l(),i.value&&a){s=new ResizeObserver(e);for(const g of u)g&&s.observe(g,o)}},{immediate:!0,flush:"post"}),d=()=>{l(),c()};return So(d),{isSupported:i,stop:d}}function X0(t,e={width:0,height:0},n={}){const{window:a=Be,box:o="content-box"}=n,s=G(()=>{var u,g;return(g=(u=$e(t))==null?void 0:u.namespaceURI)==null?void 0:g.includes("svg")}),i=Et(e.width),l=Et(e.height),{stop:p}=J0(t,([u])=>{const g=o==="border-box"?u.borderBoxSize:o==="content-box"?u.contentBoxSize:u.devicePixelContentBoxSize;if(a&&s.value){const m=$e(t);if(m){const v=m.getBoundingClientRect();i.value=v.width,l.value=v.height}}else if(g){const m=da(g);i.value=m.reduce((v,{inlineSize:b})=>v+b,0),l.value=m.reduce((v,{blockSize:b})=>v+b,0)}else i.value=u.contentRect.width,l.value=u.contentRect.height},n);Co(()=>{const u=$e(t);u&&(i.value="offsetWidth"in u?u.offsetWidth:e.width,l.value="offsetHeight"in u?u.offsetHeight:e.height)});const c=Yt(()=>$e(t),u=>{i.value=u?e.width:0,l.value=u?e.height:0});function d(){p(),c()}return{width:i,height:l,stop:d}}const hi=1;function Y0(t,e={}){const{throttle:n=0,idle:a=200,onStop:o=yn,onScroll:s=yn,offset:i={left:0,right:0,top:0,bottom:0},observe:l={mutation:!1},eventListenerOptions:p={capture:!1,passive:!0},behavior:c="auto",window:d=Be,onError:u=D=>{console.error(D)}}=e,g=typeof l=="boolean"?{mutation:l}:l,m=Et(0),v=Et(0),b=G({get(){return m.value},set(D){I(D,void 0)}}),T=G({get(){return v.value},set(D){I(void 0,D)}});function I(D,L){var F,A,B,V;if(!d)return;const q=At(t);if(!q)return;(B=q instanceof Document?d.document.body:q)==null||B.scrollTo({top:(F=At(L))!=null?F:T.value,left:(A=At(D))!=null?A:b.value,behavior:At(c)});const P=((V=q==null?void 0:q.document)==null?void 0:V.documentElement)||(q==null?void 0:q.documentElement)||q;b!=null&&(m.value=P.scrollLeft),T!=null&&(v.value=P.scrollTop)}const y=Et(!1),h=Tn({left:!0,right:!1,top:!0,bottom:!1}),E=Tn({left:!1,right:!1,top:!1,bottom:!1}),M=D=>{y.value&&(y.value=!1,E.left=!1,E.right=!1,E.top=!1,E.bottom=!1,o(D))},X=bp(M,n+a),W=D=>{var L;if(!d)return;const F=((L=D==null?void 0:D.document)==null?void 0:L.documentElement)||(D==null?void 0:D.documentElement)||$e(D),{display:A,flexDirection:B,direction:V}=getComputedStyle(F),q=V==="rtl"?-1:1,P=F.scrollLeft;E.left=P<m.value,E.right=P>m.value;const Y=Math.abs(P*q)<=(i.left||0),Z=Math.abs(P*q)+F.clientWidth>=F.scrollWidth-(i.right||0)-hi;A==="flex"&&B==="row-reverse"?(h.left=Z,h.right=Y):(h.left=Y,h.right=Z),m.value=P;let st=F.scrollTop;D===d.document&&!st&&(st=d.document.body.scrollTop),E.top=st<v.value,E.bottom=st>v.value;const St=Math.abs(st)<=(i.top||0),Vt=Math.abs(st)+F.clientHeight>=F.scrollHeight-(i.bottom||0)-hi;A==="flex"&&B==="column-reverse"?(h.top=Vt,h.bottom=St):(h.top=St,h.bottom=Vt),v.value=st},x=D=>{var L;if(!d)return;const F=(L=D.target.documentElement)!=null?L:D.target;W(F),y.value=!0,X(D),s(D)};return te(t,"scroll",n?W0(x,n,!0,!1):x,p),Co(()=>{try{const D=At(t);if(!D)return;W(D)}catch(D){u(D)}}),g!=null&&g.mutation&&t!=null&&t!==d&&t!==document&&kp(t,()=>{const D=At(t);D&&W(D)},{attributes:!0,childList:!0,subtree:!0}),te(t,"scrollend",M,p),{x:b,y:T,isScrolling:y,arrivedState:h,directions:E,measure(){const D=At(t);d&&D&&W(D)}}}function t_(t={}){const{window:e=Be,...n}=t;return Y0(e,n)}function e_(t={}){const{window:e=Be,initialWidth:n=Number.POSITIVE_INFINITY,initialHeight:a=Number.POSITIVE_INFINITY,listenOrientation:o=!0,includeScrollbar:s=!0,type:i="inner"}=t,l=Et(n),p=Et(a),c=()=>{if(e)if(i==="outer")l.value=e.outerWidth,p.value=e.outerHeight;else if(i==="visual"&&e.visualViewport){const{width:u,height:g,scale:m}=e.visualViewport;l.value=Math.round(u*m),p.value=Math.round(g*m)}else s?(l.value=e.innerWidth,p.value=e.innerHeight):(l.value=e.document.documentElement.clientWidth,p.value=e.document.documentElement.clientHeight)};c(),Co(c);const d={passive:!0};if(te("resize",c,d),e&&i==="visual"&&e.visualViewport&&te(e.visualViewport,"resize",c,d),o){const u=Js("(orientation: portrait)");Yt(u,()=>c())}return{width:l,height:p}}const fi=async(t,e)=>{const{path:n,query:a}=t.currentRoute.value,{scrollBehavior:o}=t.options;t.options.scrollBehavior=void 0,await t.replace({path:n,query:a,hash:e}),t.options.scrollBehavior=o},n_=({headerLinkSelector:t,headerAnchorSelector:e,delay:n,offset:a=5})=>{const o=Ca();te("scroll",bp(()=>{var v,b;const i=Math.max(window.scrollY,document.documentElement.scrollTop,document.body.scrollTop);if(Math.abs(i-0)<a){fi(o,"");return}const p=window.innerHeight+i,c=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight),d=Math.abs(c-p)<a,u=Array.from(document.querySelectorAll(t)),m=Array.from(document.querySelectorAll(e)).filter(T=>u.some(I=>I.hash===T.hash));for(let T=0;T<m.length;T++){const I=m[T],y=m[T+1],h=i>=(((v=I.parentElement)==null?void 0:v.offsetTop)??0)-a,E=!y||i<(((b=y.parentElement)==null?void 0:b.offsetTop)??0)-a;if(!(h&&E))continue;const X=decodeURIComponent(o.currentRoute.value.hash),W=decodeURIComponent(I.hash);if(X===W)return;if(d){for(let x=T+1;x<m.length;x++)if(X===decodeURIComponent(m[x].hash))return}fi(o,W);return}},n))},a_="a.vp-sidebar-item",o_=".header-anchor",s_=300,r_=5,i_=Ve({setup(){n_({headerLinkSelector:a_,headerAnchorSelector:o_,delay:s_,offset:r_})}}),l_=Object.freeze(Object.defineProperty({__proto__:null,default:i_},Symbol.toStringTag,{value:"Module"}));var ce=Uint8Array,Ln=Uint16Array,p_=Int32Array,Tp=new ce([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ap=new ce([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),c_=new ce([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),yp=function(t,e){for(var n=new Ln(31),a=0;a<31;++a)n[a]=e+=1<<t[a-1];for(var o=new p_(n[30]),a=1;a<30;++a)for(var s=n[a];s<n[a+1];++s)o[s]=s-n[a]<<5|a;return{b:n,r:o}},xp=yp(Tp,2),Pp=xp.b,d_=xp.r;Pp[28]=258,d_[258]=28;var u_=yp(Ap,0),g_=u_.b,ks=new Ln(32768);for(var Dt=0;Dt<32768;++Dt){var en=(Dt&43690)>>1|(Dt&21845)<<1;en=(en&52428)>>2|(en&13107)<<2,en=(en&61680)>>4|(en&3855)<<4,ks[Dt]=((en&65280)>>8|(en&255)<<8)>>1}var ua=function(t,e,n){for(var a=t.length,o=0,s=new Ln(e);o<a;++o)t[o]&&++s[t[o]-1];var i=new Ln(e);for(o=1;o<e;++o)i[o]=i[o-1]+s[o-1]<<1;var l;if(n){l=new Ln(1<<e);var p=15-e;for(o=0;o<a;++o)if(t[o])for(var c=o<<4|t[o],d=e-t[o],u=i[t[o]-1]++<<d,g=u|(1<<d)-1;u<=g;++u)l[ks[u]>>p]=c}else for(l=new Ln(a),o=0;o<a;++o)t[o]&&(l[o]=ks[i[t[o]-1]++]>>15-t[o]);return l},Ga=new ce(288);for(var Dt=0;Dt<144;++Dt)Ga[Dt]=8;for(var Dt=144;Dt<256;++Dt)Ga[Dt]=9;for(var Dt=256;Dt<280;++Dt)Ga[Dt]=7;for(var Dt=280;Dt<288;++Dt)Ga[Dt]=8;var Rp=new ce(32);for(var Dt=0;Dt<32;++Dt)Rp[Dt]=5;var __=ua(Ga,9,1),m_=ua(Rp,5,1),es=function(t){for(var e=t[0],n=1;n<t.length;++n)t[n]>e&&(e=t[n]);return e},Ee=function(t,e,n){var a=e/8|0;return(t[a]|t[a+1]<<8)>>(e&7)&n},ns=function(t,e){var n=e/8|0;return(t[n]|t[n+1]<<8|t[n+2]<<16)>>(e&7)},h_=function(t){return(t+7)/8|0},wp=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new ce(t.subarray(e,n))},f_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],he=function(t,e,n){var a=new Error(e||f_[t]);if(a.code=t,Error.captureStackTrace&&Error.captureStackTrace(a,he),!n)throw a;return a},v_=function(t,e,n,a){var o=t.length,s=0;if(!o||e.f&&!e.l)return n||new ce(0);var i=!n,l=i||e.i!=2,p=e.i;i&&(n=new ce(o*3));var c=function(ct){var _t=n.length;if(ct>_t){var _=new ce(Math.max(_t*2,ct));_.set(n),n=_}},d=e.f||0,u=e.p||0,g=e.b||0,m=e.l,v=e.d,b=e.m,T=e.n,I=o*8;do{if(!m){d=Ee(t,u,1);var y=Ee(t,u+1,3);if(u+=3,y)if(y==1)m=__,v=m_,b=9,T=5;else if(y==2){var X=Ee(t,u,31)+257,W=Ee(t,u+10,15)+4,x=X+Ee(t,u+5,31)+1;u+=14;for(var D=new ce(x),L=new ce(19),F=0;F<W;++F)L[c_[F]]=Ee(t,u+F*3,7);u+=W*3;for(var A=es(L),B=(1<<A)-1,V=ua(L,A,1),F=0;F<x;){var q=V[Ee(t,u,B)];u+=q&15;var h=q>>4;if(h<16)D[F++]=h;else{var P=0,Y=0;for(h==16?(Y=3+Ee(t,u,3),u+=2,P=D[F-1]):h==17?(Y=3+Ee(t,u,7),u+=3):h==18&&(Y=11+Ee(t,u,127),u+=7);Y--;)D[F++]=P}}var Z=D.subarray(0,X),st=D.subarray(X);b=es(Z),T=es(st),m=ua(Z,b,1),v=ua(st,T,1)}else he(1);else{var h=h_(u)+4,E=t[h-4]|t[h-3]<<8,M=h+E;if(M>o){p&&he(0);break}l&&c(g+E),n.set(t.subarray(h,M),g),e.b=g+=E,e.p=u=M*8,e.f=d;continue}if(u>I){p&&he(0);break}}l&&c(g+131072);for(var St=(1<<b)-1,Vt=(1<<T)-1,Bt=u;;Bt=u){var P=m[ns(t,u)&St],ee=P>>4;if(u+=P&15,u>I){p&&he(0);break}if(P||he(2),ee<256)n[g++]=ee;else if(ee==256){Bt=u,m=null;break}else{var ve=ee-254;if(ee>264){var F=ee-257,Mt=Tp[F];ve=Ee(t,u,(1<<Mt)-1)+Pp[F],u+=Mt}var qt=v[ns(t,u)&Vt],w=qt>>4;qt||he(3),u+=qt&15;var st=g_[w];if(w>3){var Mt=Ap[w];st+=ns(t,u)&(1<<Mt)-1,u+=Mt}if(u>I){p&&he(0);break}l&&c(g+131072);var z=g+ve;if(g<st){var j=s-st,et=Math.min(st,z);for(j+g<0&&he(3);g<et;++g)n[g]=a[j+g]}for(;g<z;++g)n[g]=n[g-st]}}e.l=m,e.p=Bt,e.b=g,e.f=d,m&&(d=1,e.m=b,e.d=v,e.n=T)}while(!d);return g!=n.length&&i?wp(n,0,g):n.subarray(0,g)},b_=new ce(0),E_=function(t,e){return((t[0]&15)!=8||t[0]>>4>7||(t[0]<<8|t[1])%31)&&he(6,"invalid zlib data"),(t[1]>>5&1)==1&&he(6,"invalid zlib data: "+(t[1]&32?"need":"unexpected")+" dictionary"),(t[1]>>3&4)+2};function k_(t,e){return v_(t.subarray(E_(t),-4),{i:2},e,e)}var Ts=typeof TextDecoder<"u"&&new TextDecoder,T_=0;try{Ts.decode(b_,{stream:!0}),T_=1}catch{}var A_=function(t){for(var e="",n=0;;){var a=t[n++],o=(a>127)+(a>223)+(a>239);if(n+o>t.length)return{s:e,r:wp(t,n-1)};o?o==3?(a=((a&15)<<18|(t[n++]&63)<<12|(t[n++]&63)<<6|t[n++]&63)-65536,e+=String.fromCharCode(55296|a>>10,56320|a&1023)):o&1?e+=String.fromCharCode((a&31)<<6|t[n++]&63):e+=String.fromCharCode((a&15)<<12|(t[n++]&63)<<6|t[n++]&63):e+=String.fromCharCode(a)}};function y_(t,e){{for(var n=new ce(t.length),a=0;a<t.length;++a)n[a]=t.charCodeAt(a);return n}for(var o=t.length,a=0;a<o;++a);}function x_(t,e){var n;if(Ts)return Ts.decode(t);var a=A_(t),o=a.s,n=a.r;return n.length&&he(8),o}const Ip=[...new Array(6)].map((t,e)=>`[vp-content] h${e+1}`).join(","),P_=(t,e=2)=>{if(e===!1)return[];const[n,a]=typeof e=="number"?[e,e]:e==="deep"?[2,6]:e,o=t.filter(i=>i.level>=n&&i.level<=a),s=[];t:for(let i=0;i<o.length;i++){const l=o[i];if(i===0)s.push(l);else{for(let p=i-1;p>=0;p--){const c=o[p];if(c.level<l.level){c.children.push(l);continue t}}s.push(l)}}return s},R_=(t,e=[])=>{let n;if(e.length){const a=t.cloneNode(!0);a.querySelectorAll(e.join(",")).forEach(o=>{o.remove()}),n=a.textContent||""}else n=t.textContent||"";return n.trim()},w_=(t=Ip,e=[])=>Array.from(document.querySelectorAll(t)).filter(n=>n.id&&n.hasChildNodes()).map(n=>({element:n,title:R_(n,e),link:`#${n.id}`,slug:n.id,level:Number(n.tagName[1]),children:[]})),I_=({selector:t=Ip,levels:e=2,ignore:n=[]}={})=>P_(w_(t,n),e),Dp=(t,e)=>{var a;const n=(a=We())==null?void 0:a.appContext.components;return n?t in n||$t(t)in n||ya($t(t))in n:!1},Ys=t=>{const e=Hs();return G(()=>At(t)[e.value]??{})},D_=()=>{const t=d0();return G(()=>Object.keys(t.value))},S_=t=>typeof t<"u",Sp=(t,e)=>Te(t)&&t.startsWith(e),{keys:C_}=Object,Cp=t=>Sp(t,"/")&&t[1]!=="/",Lp=t=>!Nu(t)&&!Da(t);var L_={"/":{backToTop:"返回顶部"}};const O_=dt({name:"BackToTop",setup(){const t=xn(),e=Ys(L_),n=Et(),{height:a}=X0(n),{height:o}=e_(),{y:s}=t_(),i=G(()=>(t.value.backToTop??!0)&&s.value>100),l=G(()=>s.value/(a.value-o.value)*100);return re(()=>{n.value=document.body}),()=>Q(Ws,{name:"back-to-top"},()=>i.value?Q("button",{type:"button",class:"vp-back-to-top-button","aria-label":e.value.backToTop,onClick:()=>{window.scrollTo({top:0,behavior:"smooth"})}},[Q("span",{class:"vp-scroll-progress",role:"progressbar","aria-labelledby":"loadinglabel","aria-valuenow":l.value},Q("svg",Q("circle",{cx:"26",cy:"26",r:"24",fill:"none",stroke:"currentColor","stroke-width":"4","stroke-dasharray":`${Math.PI*l.value*.48} ${Math.PI*(100-l.value)*.48}`}))),Q("div",{class:"back-to-top-icon"})]):null)}}),G_=Ve({rootComponents:[O_]}),B_=Object.freeze(Object.defineProperty({__proto__:null,default:G_},Symbol.toStringTag,{value:"Module"})),W_=/language-(shellscript|shell|bash|sh|zsh)/,V_=({duration:t=2e3,locales:e,selector:n,showInMobile:a,ignoreSelector:o=[],transform:s})=>{const i=Js("(max-width: 419px)"),l=G(()=>!i.value||a),p=Ys(e),c=v=>{var T;if(v.hasAttribute("copy-code"))return;const b=document.createElement("button");b.type="button",b.classList.add("vp-copy-code-button"),b.setAttribute("aria-label",p.value.copy),b.setAttribute("data-copied",p.value.copied),(T=v.parentElement)==null||T.insertBefore(b,v),v.setAttribute("copy-code","")},d=()=>{document.body.classList.toggle("no-copy-code",!l.value),l.value&&document.querySelectorAll(n.join(",")).forEach(c)};Lo(l,d,{flush:"post"}),La(v=>{v!=="beforeUnmount"&&d()});const{copy:u}=q0({legacy:!0}),g=new WeakMap,m=async(v,b,T)=>{const I=b.cloneNode(!0);o.length&&I.querySelectorAll(o.join(",")).forEach(E=>{E.remove()}),s&&s(I);let y=I.textContent||"";if(W_.test(v.className)&&(y=y.replace(/^ *(\$|>) /gm,"")),await u(y),t<=0)return;T.classList.add("copied"),clearTimeout(g.get(T));const h=setTimeout(()=>{T.classList.remove("copied"),T.blur(),g.delete(T)},t);g.set(T,h)};te("click",v=>{const b=v.target;if(l.value&&b.matches('div[class*="language-"] > button.vp-copy-code-button')){const T=b.parentElement,I=b.nextElementSibling;if(!T||!I)return;m(T,I,b)}})};var M_=[],F_={"/":{copy:"复制代码",copied:"已复制"}},N_=['[vp-content] div[class*="language-"] pre'];const K_=Ve({setup:()=>{V_({selector:N_,ignoreSelector:M_,locales:F_,duration:2e3,showInMobile:!1})}}),H_=Object.freeze(Object.defineProperty({__proto__:null,default:K_},Symbol.toStringTag,{value:"Module"})),q_=Ve({setup(){te("beforeprint",()=>{document.querySelectorAll("details").forEach(t=>{t.open=!0})})}}),Z_=Object.freeze(Object.defineProperty({__proto__:null,default:q_},Symbol.toStringTag,{value:"Module"}));var vi={provider:"github",pattern:{commit:":repo/commit/:hash",issue:":repo/issues/:issue",tag:":repo/releases/tag/:tag"},repo:""};const bi=typeof vi>"u"?{}:vi,U_=(t,e)=>!t||Sa(t)?t:e==="github"?`https://github.com/${t}`:e==="gitee"?`https://gitee.com/${t}`:t,j_=/#(\d+)/g,$_=(t=!0)=>{const e=xn(),n=Ks(),a=Io(),{pattern:o={},provider:s}=bi,i=U_(bi.repo,s);return G(()=>{var p;if(e.value.changelog===!1||!At(t))return[];const l=new Intl.DateTimeFormat(n.value,{dateStyle:"short"});return(((p=a.value.git)==null?void 0:p.changelog)??[]).map(c=>{const d={date:l.format(c.time),...c};return o.issue&&i&&(d.message=d.message.replace(j_,(u,g)=>`<a href="${o.issue.replace(":issue",g).replace(":repo",i)}" target="_blank" rel="noopener noreferrer">${u}</a>`)),o.commit&&i&&(d.commitUrl=o.commit.replace(":hash",d.hash).replace(":repo",i)),o.tag&&i&&d.tag&&(d.tagUrl=o.tag.replace(":tag",d.tag).replace(":repo",i)),d})})},Op=(t=!0)=>{const e=xn(),n=Io();return G(()=>{var a;return e.value.contributors===!1||!At(t)?[]:((a=n.value.git)==null?void 0:a.contributors)??[]})};var Ei={"/":{contributors:"贡献者",changelog:"更新日志",timeOn:"于",viewChangelog:"查看所有更新日志",latestUpdateAt:"最近更新："}};const z_=typeof Ei>"u"?{}:Ei,tr=()=>Ys(z_),Gp=(t=!0)=>{const e=Ks(),n=tr(),a=Io();return G(()=>{var l,p,c;if(!At(t))return null;const o=((l=a.value.git)==null?void 0:l.updatedTime)??((c=(p=a.value.git)==null?void 0:p.changelog)==null?void 0:c[0].time);if(!o)return null;const s=new Date(o),i=new Intl.DateTimeFormat(e.value,{dateStyle:"short",timeStyle:"short"}).format(o);return{date:s,text:i,iso:s.toISOString(),locale:n.value.latestUpdateAt}})},Bp=({level:t=2,text:e,anchor:n})=>Q(`h${t||2}`,{id:n,tabindex:"-1"},Q("a",{href:`#${n}`,class:"header-anchor"},Q("span",e))),Q_=({name:t,url:e,avatar:n})=>Q(e?"a":"span",{href:e,target:"_blank",rel:"noreferrer",class:"vp-contributor"},[n?Q("img",{src:n,alt:"",class:"vp-contributor-avatar"}):null,Q("span",{class:"vp-contributor-name"},t)]),J_=dt({name:"GitContributors",props:{title:String,headerLevel:{type:Number,default:2}},setup(t){const e=Op(),n=tr();return()=>e.value.length?[Q(Bp,{level:t.headerLevel,anchor:"doc-contributors",text:t.title||n.value.contributors}),Q("div",{class:"vp-contributors"},e.value.map(a=>Q(Q_,a)))]:null}}),X_=dt({name:"GitChangelog",props:{title:String,headerLevel:{type:Number,default:2}},setup(t){const e=$_(),n=tr(),a=Gp(),[o,s]=Qs(),i=()=>Q("div",{class:"vp-changelog-header",onClick:()=>s()},[Q("div",{class:"vp-latest-updated"},[Q("span",{class:"vp-changelog-icon"}),Q("span",{"data-allow-mismatch":""},a.value.text)]),Q("div",[Q("span",{class:"vp-changelog-menu-icon"}),Q("span",n.value.viewChangelog)])]),l=({item:c})=>Q("li",{class:"vp-changelog-item-tag"},Q("div",[Q("a",{class:"vp-changelog-tag"},Q("code",c.tag)),Q("span",{class:"vp-changelog-date","data-allow-mismatch":""},[n.value.timeOn," ",Q("time",{datetime:new Date(c.time).toISOString()},c.date)])])),p=({item:c})=>Q("li",{class:"vp-changelog-item-commit"},[Q(c.commitUrl?"a":"span",{class:"vp-changelog-hash",href:c.commitUrl,target:"_blank",rel:"noreferrer"},[Q("code",c.hash.slice(0,5))]),Q("span",{class:"vp-changelog-divider"},"-"),Q("span",{class:"vp-changelog-message",innerHTML:c.message}),Q("span",{class:"vp-changelog-date","data-allow-mismatch":""},[n.value.timeOn||"on"," ",Q("time",{datetime:new Date(c.time).toISOString()},c.date)])]);return()=>e.value.length?[Q(Bp,{level:t.headerLevel,anchor:"doc-changelog",text:t.title||n.value.changelog}),Q("div",{class:["vp-changelog-wrapper",{active:o.value}]},[Q(i),Q("ul",{class:"vp-changelog-list"},[e.value.map(c=>c.tag?Q(l,{item:c,key:c.tag}):Q(p,{item:c,key:c.hash}))])])]:null}}),Y_={enhance:({app:t})=>{t.component("GitContributors",J_),t.component("GitChangelog",X_)}},tm=Object.freeze(Object.defineProperty({__proto__:null,default:Y_},Symbol.toStringTag,{value:"Module"}));/*! medium-zoom 1.1.0 | MIT License | https://github.com/francoischalifour/medium-zoom */var _n=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},Ua=function(e){return e.tagName==="IMG"},em=function(e){return NodeList.prototype.isPrototypeOf(e)},to=function(e){return e&&e.nodeType===1},ki=function(e){var n=e.currentSrc||e.src;return n.substr(-4).toLowerCase()===".svg"},Ti=function(e){try{return Array.isArray(e)?e.filter(Ua):em(e)?[].slice.call(e).filter(Ua):to(e)?[e].filter(Ua):typeof e=="string"?[].slice.call(document.querySelectorAll(e)).filter(Ua):[]}catch{throw new TypeError(`The provided selector is invalid.
Expects a CSS selector, a Node element, a NodeList or an array.
See: https://github.com/francoischalifour/medium-zoom`)}},nm=function(e){var n=document.createElement("div");return n.classList.add("medium-zoom-overlay"),n.style.background=e,n},am=function(e){var n=e.getBoundingClientRect(),a=n.top,o=n.left,s=n.width,i=n.height,l=e.cloneNode(),p=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,c=window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0;return l.removeAttribute("id"),l.style.position="absolute",l.style.top=a+p+"px",l.style.left=o+c+"px",l.style.width=s+"px",l.style.height=i+"px",l.style.transform="",l},wn=function(e,n){var a=_n({bubbles:!1,cancelable:!1,detail:void 0},n);if(typeof window.CustomEvent=="function")return new CustomEvent(e,a);var o=document.createEvent("CustomEvent");return o.initCustomEvent(e,a.bubbles,a.cancelable,a.detail),o},om=function t(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=window.Promise||function(A){function B(){}A(B,B)},o=function(A){var B=A.target;if(B===D){v();return}h.indexOf(B)!==-1&&b({target:B})},s=function(){if(!(M||!x.original)){var A=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0;Math.abs(X-A)>W.scrollOffset&&setTimeout(v,150)}},i=function(A){var B=A.key||A.keyCode;(B==="Escape"||B==="Esc"||B===27)&&v()},l=function(){var A=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},B=A;if(A.background&&(D.style.background=A.background),A.container&&A.container instanceof Object&&(B.container=_n({},W.container,A.container)),A.template){var V=to(A.template)?A.template:document.querySelector(A.template);B.template=V}return W=_n({},W,B),h.forEach(function(q){q.dispatchEvent(wn("medium-zoom:update",{detail:{zoom:L}}))}),L},p=function(){var A=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return t(_n({},W,A))},c=function(){for(var A=arguments.length,B=Array(A),V=0;V<A;V++)B[V]=arguments[V];var q=B.reduce(function(P,Y){return[].concat(P,Ti(Y))},[]);return q.filter(function(P){return h.indexOf(P)===-1}).forEach(function(P){h.push(P),P.classList.add("medium-zoom-image")}),E.forEach(function(P){var Y=P.type,Z=P.listener,st=P.options;q.forEach(function(St){St.addEventListener(Y,Z,st)})}),L},d=function(){for(var A=arguments.length,B=Array(A),V=0;V<A;V++)B[V]=arguments[V];x.zoomed&&v();var q=B.length>0?B.reduce(function(P,Y){return[].concat(P,Ti(Y))},[]):h;return q.forEach(function(P){P.classList.remove("medium-zoom-image"),P.dispatchEvent(wn("medium-zoom:detach",{detail:{zoom:L}}))}),h=h.filter(function(P){return q.indexOf(P)===-1}),L},u=function(A,B){var V=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return h.forEach(function(q){q.addEventListener("medium-zoom:"+A,B,V)}),E.push({type:"medium-zoom:"+A,listener:B,options:V}),L},g=function(A,B){var V=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};return h.forEach(function(q){q.removeEventListener("medium-zoom:"+A,B,V)}),E=E.filter(function(q){return!(q.type==="medium-zoom:"+A&&q.listener.toString()===B.toString())}),L},m=function(){var A=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},B=A.target,V=function(){var P={width:document.documentElement.clientWidth,height:document.documentElement.clientHeight,left:0,top:0,right:0,bottom:0},Y=void 0,Z=void 0;if(W.container)if(W.container instanceof Object)P=_n({},P,W.container),Y=P.width-P.left-P.right-W.margin*2,Z=P.height-P.top-P.bottom-W.margin*2;else{var st=to(W.container)?W.container:document.querySelector(W.container),St=st.getBoundingClientRect(),Vt=St.width,Bt=St.height,ee=St.left,ve=St.top;P=_n({},P,{width:Vt,height:Bt,left:ee,top:ve})}Y=Y||P.width-W.margin*2,Z=Z||P.height-W.margin*2;var Mt=x.zoomedHd||x.original,qt=ki(Mt)?Y:Mt.naturalWidth||Y,w=ki(Mt)?Z:Mt.naturalHeight||Z,z=Mt.getBoundingClientRect(),j=z.top,et=z.left,ct=z.width,_t=z.height,_=Math.min(Math.max(ct,qt),Y)/ct,f=Math.min(Math.max(_t,w),Z)/_t,k=Math.min(_,f),S=(-et+(Y-ct)/2+W.margin+P.left)/k,R=(-j+(Z-_t)/2+W.margin+P.top)/k,C="scale("+k+") translate3d("+S+"px, "+R+"px, 0)";x.zoomed.style.transform=C,x.zoomedHd&&(x.zoomedHd.style.transform=C)};return new a(function(q){if(B&&h.indexOf(B)===-1){q(L);return}var P=function Vt(){M=!1,x.zoomed.removeEventListener("transitionend",Vt),x.original.dispatchEvent(wn("medium-zoom:opened",{detail:{zoom:L}})),q(L)};if(x.zoomed){q(L);return}if(B)x.original=B;else if(h.length>0){var Y=h;x.original=Y[0]}else{q(L);return}if(x.original.dispatchEvent(wn("medium-zoom:open",{detail:{zoom:L}})),X=window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0,M=!0,x.zoomed=am(x.original),document.body.appendChild(D),W.template){var Z=to(W.template)?W.template:document.querySelector(W.template);x.template=document.createElement("div"),x.template.appendChild(Z.content.cloneNode(!0)),document.body.appendChild(x.template)}if(x.original.parentElement&&x.original.parentElement.tagName==="PICTURE"&&x.original.currentSrc&&(x.zoomed.src=x.original.currentSrc),document.body.appendChild(x.zoomed),window.requestAnimationFrame(function(){document.body.classList.add("medium-zoom--opened")}),x.original.classList.add("medium-zoom-image--hidden"),x.zoomed.classList.add("medium-zoom-image--opened"),x.zoomed.addEventListener("click",v),x.zoomed.addEventListener("transitionend",P),x.original.getAttribute("data-zoom-src")){x.zoomedHd=x.zoomed.cloneNode(),x.zoomedHd.removeAttribute("srcset"),x.zoomedHd.removeAttribute("sizes"),x.zoomedHd.removeAttribute("loading"),x.zoomedHd.src=x.zoomed.getAttribute("data-zoom-src"),x.zoomedHd.onerror=function(){clearInterval(st),console.warn("Unable to reach the zoom image target "+x.zoomedHd.src),x.zoomedHd=null,V()};var st=setInterval(function(){x.zoomedHd.complete&&(clearInterval(st),x.zoomedHd.classList.add("medium-zoom-image--opened"),x.zoomedHd.addEventListener("click",v),document.body.appendChild(x.zoomedHd),V())},10)}else if(x.original.hasAttribute("srcset")){x.zoomedHd=x.zoomed.cloneNode(),x.zoomedHd.removeAttribute("sizes"),x.zoomedHd.removeAttribute("loading");var St=x.zoomedHd.addEventListener("load",function(){x.zoomedHd.removeEventListener("load",St),x.zoomedHd.classList.add("medium-zoom-image--opened"),x.zoomedHd.addEventListener("click",v),document.body.appendChild(x.zoomedHd),V()})}else V()})},v=function(){return new a(function(A){if(M||!x.original){A(L);return}var B=function V(){x.original.classList.remove("medium-zoom-image--hidden"),document.body.removeChild(x.zoomed),x.zoomedHd&&document.body.removeChild(x.zoomedHd),document.body.removeChild(D),x.zoomed.classList.remove("medium-zoom-image--opened"),x.template&&document.body.removeChild(x.template),M=!1,x.zoomed.removeEventListener("transitionend",V),x.original.dispatchEvent(wn("medium-zoom:closed",{detail:{zoom:L}})),x.original=null,x.zoomed=null,x.zoomedHd=null,x.template=null,A(L)};M=!0,document.body.classList.remove("medium-zoom--opened"),x.zoomed.style.transform="",x.zoomedHd&&(x.zoomedHd.style.transform=""),x.template&&(x.template.style.transition="opacity 150ms",x.template.style.opacity=0),x.original.dispatchEvent(wn("medium-zoom:close",{detail:{zoom:L}})),x.zoomed.addEventListener("transitionend",B)})},b=function(){var A=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},B=A.target;return x.original?v():m({target:B})},T=function(){return W},I=function(){return h},y=function(){return x.original},h=[],E=[],M=!1,X=0,W=n,x={original:null,zoomed:null,zoomedHd:null,template:null};Object.prototype.toString.call(e)==="[object Object]"?W=e:(e||typeof e=="string")&&c(e),W=_n({margin:0,background:"#fff",scrollOffset:40,container:null,template:null},W);var D=nm(W.background);document.addEventListener("click",o),document.addEventListener("keyup",i),document.addEventListener("scroll",s),window.addEventListener("resize",v);var L={open:m,close:v,toggle:b,update:l,clone:p,attach:c,detach:d,on:u,off:g,getOptions:T,getImages:I,getZoomedImage:y};return L};function sm(t,e){e===void 0&&(e={});var n=e.insertAt;if(!(typeof document>"u")){var a=document.head||document.getElementsByTagName("head")[0],o=document.createElement("style");o.type="text/css",n==="top"&&a.firstChild?a.insertBefore(o,a.firstChild):a.appendChild(o),o.styleSheet?o.styleSheet.cssText=t:o.appendChild(document.createTextNode(t))}}var rm=".medium-zoom-overlay{position:fixed;top:0;right:0;bottom:0;left:0;opacity:0;transition:opacity .3s;will-change:opacity}.medium-zoom--opened .medium-zoom-overlay{cursor:pointer;cursor:zoom-out;opacity:1}.medium-zoom-image{cursor:pointer;cursor:zoom-in;transition:transform .3s cubic-bezier(.2,0,.2,1)!important}.medium-zoom-image--hidden{visibility:hidden}.medium-zoom-image--opened{position:relative;cursor:pointer;cursor:zoom-out;will-change:transform}";sm(rm);const Wp=Symbol("mediumZoom"),im=()=>{const t=Qt(Wp);if(!t)throw new Error("useMediumZoom() is called without provider.");return t};var lm={};const pm="[vp-content] > img, [vp-content] :not(a) > img",cm=lm,dm=Ve({enhance({app:t}){const e=om(cm);e.refresh=(n=pm)=>{e.detach(),e.attach(n)},t.provide(Wp,e)},setup(){const t=im();La(e=>{e!=="beforeUnmount"&&t.refresh()})}}),um=Object.freeze(Object.defineProperty({__proto__:null,default:dm},Symbol.toStringTag,{value:"Module"}));/**
 * NProgress, (c) 2013, 2014 Rico Sta. Cruz - http://ricostacruz.com/nprogress
 * @license MIT
 */const Ai=(t,e)=>{t.classList.add(e)},yi=(t,e)=>{t.classList.remove(e)},gm=t=>{var e;(e=t==null?void 0:t.parentNode)==null||e.removeChild(t)},as=(t,e,n)=>t<e?e:t>n?n:t,xi=t=>(-1+t)*100,_m=(()=>{const t=[],e=()=>{const n=t.shift();n&&n(e)};return n=>{t.push(n),t.length===1&&e()}})(),mm=t=>t.replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,(e,n)=>n.toUpperCase()),ja=(()=>{const t=["Webkit","O","Moz","ms"],e={},n=s=>{const{style:i}=document.body;if(s in i)return s;const l=s.charAt(0).toUpperCase()+s.slice(1);let p=t.length;for(;p--;){const c=`${t[p]}${l}`;if(c in i)return c}return s},a=s=>{const i=mm(s);return e[i]??(e[i]=n(i))},o=(s,i,l)=>{s.style[a(i)]=l};return(s,i)=>{for(const l in i){const p=i[l];Object.hasOwn(i,l)&&S_(p)&&o(s,l,p)}}})(),Ke={minimum:.08,easing:"ease",speed:200,trickleRate:.02,trickleSpeed:800,barSelector:'[role="bar"]',parent:"body",template:'<div class="bar" role="bar"></div>'},Ct={percent:null,isRendered:()=>!!document.getElementById("nprogress"),set:t=>{const{speed:e,easing:n}=Ke,a=Ct.isStarted(),o=as(t,Ke.minimum,1);Ct.percent=o===1?null:o;const s=Ct.render(!a),i=s.querySelector(Ke.barSelector);return s.offsetWidth,_m(l=>{ja(i,{transform:`translate3d(${xi(o)}%,0,0)`,transition:`all ${e}ms ${n}`}),o===1?(ja(s,{transition:"none",opacity:"1"}),s.offsetWidth,setTimeout(()=>{ja(s,{transition:`all ${e}ms linear`,opacity:"0"}),setTimeout(()=>{Ct.remove(),l()},e)},e)):setTimeout(()=>{l()},e)}),Ct},isStarted:()=>typeof Ct.percent=="number",start:()=>{Ct.percent||Ct.set(0);const t=()=>{setTimeout(()=>{Ct.percent&&(Ct.trickle(),t())},Ke.trickleSpeed)};return t(),Ct},done:t=>!t&&!Ct.percent?Ct:Ct.increase(.3+.5*Math.random()).set(1),increase:t=>{let{percent:e}=Ct;return e?(e=as(e+(typeof t=="number"?t:(1-e)*as(Math.random()*e,.1,.95)),0,.994),Ct.set(e)):Ct.start()},trickle:()=>Ct.increase(Math.random()*Ke.trickleRate),render:t=>{if(Ct.isRendered())return document.getElementById("nprogress");Ai(document.documentElement,"nprogress-busy");const e=document.createElement("div");e.id="nprogress",e.innerHTML=Ke.template;const n=e.querySelector(Ke.barSelector),a=document.querySelector(Ke.parent),o=t?"-100":xi(Ct.percent??0);return ja(n,{transition:"all 0 linear",transform:`translate3d(${o}%,0,0)`}),a&&(a!==document.body&&Ai(a,"nprogress-custom-parent"),a.appendChild(e)),e},remove:()=>{yi(document.documentElement,"nprogress-busy"),yi(document.querySelector(Ke.parent),"nprogress-custom-parent"),gm(document.getElementById("nprogress"))}},hm=()=>{re(()=>{const t=Ca(),e=new Set;e.add(t.currentRoute.value.path),t.beforeEach(n=>{e.has(n.path)||Ct.start()}),t.afterEach(n=>{e.add(n.path),Ct.done()})})},fm=Ve({setup(){hm()}}),vm=Object.freeze(Object.defineProperty({__proto__:null,default:fm},Symbol.toStringTag,{value:"Module"})),bm=({selector:t='div[class*="language-"].has-collapsed-lines > .collapsed-lines'}={})=>{te("click",e=>{const n=e.target;if(n.matches(t)){const a=n.parentElement;a!=null&&a.classList.toggle("collapsed")&&a.scrollIntoView({block:"center",behavior:"instant"})}})},Em={setup(){bm()}},km=Object.freeze(Object.defineProperty({__proto__:null,default:Em},Symbol.toStringTag,{value:"Module"})),Tm="VUEPRESS_CODE_TAB_STORE",$a=Xs(Tm,{}),Am=dt({name:"CodeTabs",props:{active:{type:Number,default:0},data:{type:Array,required:!0},id:{type:String,required:!0},tabId:String},slots:Object,setup(t,{slots:e}){const n=zt(t.active),a=Et([]),o=()=>{t.tabId&&($a.value[t.tabId]=t.data[n.value].id)},s=(c=n.value)=>{n.value=c<a.value.length-1?c+1:0,a.value[n.value].focus()},i=(c=n.value)=>{n.value=c>0?c-1:a.value.length-1,a.value[n.value].focus()},l=(c,d)=>{c.key===" "||c.key==="Enter"?(c.preventDefault(),n.value=d):c.key==="ArrowRight"?(c.preventDefault(),s()):c.key==="ArrowLeft"&&(c.preventDefault(),i()),t.tabId&&($a.value[t.tabId]=t.data[n.value].id)},p=()=>{if(t.tabId){const c=t.data.findIndex(({id:d})=>$a.value[t.tabId]===d);if(c!==-1)return c}return t.active};return re(()=>{n.value=p(),Yt(()=>t.tabId&&$a.value[t.tabId],(c,d)=>{if(t.tabId&&c!==d){const u=t.data.findIndex(({id:g})=>g===c);u!==-1&&(n.value=u)}})}),()=>t.data.length?Q("div",{class:"vp-code-tabs"},[Q("div",{class:"vp-code-tabs-nav",role:"tablist"},t.data.map(({id:c},d)=>{const u=d===n.value;return Q("button",{type:"button",ref:g=>{g&&(a.value[d]=g)},class:["vp-code-tab-nav",{active:u}],role:"tab","aria-controls":`codetab-${t.id}-${d}`,"aria-selected":u,onClick:()=>{n.value=d,o()},onKeydown:g=>{l(g,d)}},e[`title${d}`]({value:c,isActive:u}))})),t.data.map(({id:c},d)=>{const u=d===n.value;return Q("div",{class:["vp-code-tab",{active:u}],id:`codetab-${t.id}-${d}`,role:"tabpanel","aria-expanded":u},[Q("div",{class:"vp-code-tab-title"},e[`title${d}`]({value:c,isActive:u})),e[`tab${d}`]({value:c,isActive:u})])})]):null}}),ym="VUEPRESS_TAB_STORE",os=Xs(ym,{}),xm=dt({name:"Tabs",props:{active:{type:Number,default:0},data:{type:Array,required:!0},id:{type:String,required:!0},tabId:String},slots:Object,setup(t,{slots:e}){const n=zt(t.active),a=Et([]),o=()=>{t.tabId&&(os.value[t.tabId]=t.data[n.value].id)},s=(c=n.value)=>{n.value=c<a.value.length-1?c+1:0,a.value[n.value].focus()},i=(c=n.value)=>{n.value=c>0?c-1:a.value.length-1,a.value[n.value].focus()},l=(c,d)=>{c.key===" "||c.key==="Enter"?(c.preventDefault(),n.value=d):c.key==="ArrowRight"?(c.preventDefault(),s()):c.key==="ArrowLeft"&&(c.preventDefault(),i()),o()},p=()=>{if(t.tabId){const c=t.data.findIndex(({id:d})=>os.value[t.tabId]===d);if(c!==-1)return c}return t.active};return re(()=>{n.value=p(),Yt(()=>t.tabId&&os.value[t.tabId],(c,d)=>{if(t.tabId&&c!==d){const u=t.data.findIndex(({id:g})=>g===c);u!==-1&&(n.value=u)}})}),()=>t.data.length?Q("div",{class:"vp-tabs"},[Q("div",{class:"vp-tabs-nav",role:"tablist"},t.data.map(({id:c},d)=>{const u=d===n.value;return Q("button",{type:"button",ref:g=>{g&&(a.value[d]=g)},class:["vp-tab-nav",{active:u}],role:"tab","aria-controls":`tab-${t.id}-${d}`,"aria-selected":u,onClick:()=>{n.value=d,o()},onKeydown:g=>{l(g,d)}},e[`title${d}`]({value:c,isActive:u}))})),t.data.map(({id:c},d)=>{const u=d===n.value;return Q("div",{class:["vp-tab",{active:u}],id:`tab-${t.id}-${d}`,role:"tabpanel","aria-expanded":u},[Q("div",{class:"vp-tab-title"},e[`title${d}`]({value:c,isActive:u})),e[`tab${d}`]({value:c,isActive:u})])})]):null}}),Pm={enhance:({app:t})=>{t.component("CodeTabs",Am),t.component("Tabs",xm)}},Rm=Object.freeze(Object.defineProperty({__proto__:null,default:Pm},Symbol.toStringTag,{value:"Module"})),wm=JSON.parse(`{"logo":"/logo.png","navbar":["/",{"text":"文章列表","link":"/article/"},{"text":"文章分类","link":"/category/"},{"text":"文章标签","link":"/tag/"},{"text":"时间线","link":"/timeline/"}],"locales":{"/":{"selectLanguageName":"English"}},"colorMode":"auto","colorModeSwitch":true,"repo":null,"selectLanguageText":"Languages","selectLanguageAriaLabel":"Select language","sidebar":"heading","sidebarDepth":2,"editLink":true,"editLinkText":"Edit this page","lastUpdated":true,"contributors":true,"contributorsText":"Contributors","notFound":["There's nothing here.","How did we get here?","That's a Four-Oh-Four.","Looks like we've got some broken links."],"backToHome":"Take me home","openInNewWindow":"open in new window","toggleColorMode":"toggle color mode","toggleSidebar":"toggle sidebar"}`),Im=zt(wm),Vp=()=>Im,Mp=Symbol(""),Dm=()=>{const t=Qt(Mp);if(!t)throw new Error("useThemeLocaleData() is called without provider.");return t},Sm=(t,e)=>{const{locales:n,...a}=t;return{...a,...n==null?void 0:n[e]}},Cm=Ve({enhance({app:t}){const e=Vp(),n=t._context.provides[Ns],a=G(()=>Sm(e.value,n.routeLocale.value));t.provide(Mp,a),Object.defineProperties(t.config.globalProperties,{$theme:{get(){return e.value}},$themeLocale:{get(){return a.value}}})}}),Lm=Object.freeze(Object.defineProperty({__proto__:null,default:Cm},Symbol.toStringTag,{value:"Module"})),Ht=()=>{const{pageData:t,pageFrontmatter:e,pageLang:n,siteData:a,siteLocaleData:o,...s}=Re();return{...s,page:t,frontmatter:e,lang:n,site:a,siteLocale:o,theme:Vp(),themeLocale:Dm()}},Fp=Symbol(""),Om=t=>{const e=(n=t.value)=>{const a=window.document.documentElement;a.dataset.theme=n?"dark":"light"};re(()=>{Lo(t,e)}),yo(()=>{e()})},er=()=>{const t=Qt(Fp);if(!t)throw new Error("useDarkMode() is called without provider.");return t},Gm=()=>{const{themeLocale:t}=Ht(),e=$0(),n=Xs("vuepress-color-scheme",t.value.colorMode),a=G({get(){return t.value.colorModeSwitch?n.value==="auto"?e.value:n.value==="dark":t.value.colorMode==="dark"},set(o){o===e.value?n.value="auto":n.value=o?"dark":"light"}});sn(Fp,a),Om(a)},Np=Symbol("headers"),Bm=()=>{const t=fp(Np);if(!t)throw new Error("useHeaders() is called without provider.");return t},Wm=()=>{const{frontmatter:t,themeLocale:e}=Ht(),n=zt([]),a=G(()=>t.value.sidebarDepth??e.value.sidebarDepth??2),o=()=>{if(a.value<=0){n.value=[];return}n.value=I_({levels:[2,a.value+1],ignore:[".vp-badge"]})};R0(Np,n),La(s=>{s==="beforeUnmount"?n.value=[]:o()})};let ss=null,na=null;const Vm={wait:()=>ss,pending:()=>{ss=new Promise(t=>{na=t})},resolve:()=>{na==null||na(),ss=null,na=null}},Kp=()=>Vm,Un=(t,e)=>{const{notFound:n,meta:a,path:o}=An(t,e);return n?{text:o,link:o}:{text:a.title||o,link:o}},Fn=(t="",e="")=>Cp(e)||Da(e)?e:`${Qu(t)}${e}`,Mm=t=>({text:t.title,link:t.link,children:nr(t.children)}),nr=t=>t?t.map(e=>Mm(e)):[],Hp=(t,e)=>[{text:t.title,children:nr(e)}],qp=(t,e,n,a="")=>{const o=(s,i)=>{var p;const l=Te(s)?Un(Fn(i,s)):Te(s.link)?{...s,link:Lp(s.link)?Un(Fn(i,s.link)).link:s.link}:s;if("children"in l)return{...l,children:l.children.map(c=>o(c,Fn(i,l.prefix)))};if(l.link===n){const c=((p=e[0])==null?void 0:p.level)===1?e[0].children:e;return{...l,children:nr(c)}}return l};return t.map(s=>o(s,a))},Fm=(t,e,n,a)=>{const o=C_(t).sort((s,i)=>i.length-s.length);for(const s of o)if(Sp(decodeURI(a),s)){const i=t[s];return i?i==="heading"?Hp(e,n):qp(i,n,a,s):[]}return console.warn(`${decodeURI(a)} is missing sidebar config.`),[]},Zp=Symbol("sidebarItems"),ar=()=>{const t=Qt(Zp);if(!t)throw new Error("useSidebarItems() is called without provider.");return t},Nm=(t,e,n,a,o)=>t===!1?[]:t==="heading"?Hp(e,o):Array.isArray(t)?qp(t,o,n,a):Vs(t)?Fm(t,e,o,n):[],Km=()=>{const{frontmatter:t,page:e,routeLocale:n,themeLocale:a}=Ht(),o=Bm(),s=Do(),i=G(()=>t.value.home?!1:t.value.sidebar??a.value.sidebar??"heading"),l=G(()=>Nm(i.value,e.value,s.value,n.value,o.value));sn(Zp,l)},Hm=dt({__name:"Badge",props:{type:{default:"tip"},text:{default:""},vertical:{default:void 0}},setup(t){return(e,n)=>(N(),tt("span",{class:se(["vp-badge",t.type]),style:jn({verticalAlign:t.vertical})},[It(e.$slots,"default",{},()=>[Ge(mt(t.text),1)])],6))}}),qm=dt({__name:"VPFadeSlideYTransition",emits:["beforeEnter","beforeLeave"],setup(t){return(e,n)=>(N(),yt(Ws,{name:"vp-fade-slide-y",mode:"out-in",onBeforeEnter:n[0]||(n[0]=a=>e.$emit("beforeEnter")),onBeforeLeave:n[1]||(n[1]=a=>e.$emit("beforeLeave"))},{default:kt(()=>[It(e.$slots,"default")]),_:3}))}}),Zm={key:0,class:"vp-features"},Um=dt({__name:"VPHomeFeatures",setup(t){const{frontmatter:e}=Ht(),n=G(()=>e.value.features??[]);return(a,o)=>n.value.length?(N(),tt("div",Zm,[(N(!0),tt(bt,null,xe(n.value,s=>(N(),tt("div",{key:s.title,class:"vp-feature"},[nt("h2",null,mt(s.title),1),nt("p",null,mt(s.details),1)]))),128))])):wt("",!0)}}),jm=["innerHTML"],$m=["textContent"],zm=dt({__name:"VPHomeFooter",setup(t){const e=xn(),n=G(()=>e.value.footer),a=G(()=>e.value.footerHtml);return(o,s)=>n.value?(N(),tt(bt,{key:0},[a.value?(N(),tt("div",{key:0,class:"vp-footer","vp-footer":"",innerHTML:n.value},null,8,jm)):(N(),tt("div",{key:1,class:"vp-footer","vp-footer":"",textContent:mt(n.value)},null,8,$m))],64)):wt("",!0)}}),ze=dt({__name:"VPAutoLink",props:{config:{}},setup(t){return(e,n)=>(N(),yt(H(h0),{config:t.config},yd({before:kt(()=>[It(e.$slots,"before",Vo(Ja(t.config)))]),after:kt(()=>[It(e.$slots,"after",Vo(Ja(t.config)))]),_:2},[e.$slots.default?{name:"default",fn:kt(()=>[It(e.$slots,"default",Vo(Ja(t.config)))]),key:"0"}:void 0]),1032,["config"]))}}),Qm={class:"vp-hero"},Jm={key:0,id:"main-title"},Xm={key:1,class:"vp-hero-description"},Ym={key:2,class:"vp-hero-actions"},th=dt({__name:"VPHomeHero",setup(t){const{frontmatter:e,siteLocale:n}=Ht(),a=er(),o=G(()=>e.value.heroText===null?null:e.value.heroText||n.value.title||"Hello"),s=G(()=>e.value.tagline===null?null:e.value.tagline||n.value.description||"Welcome to your VuePress site"),i=G(()=>a.value&&e.value.heroImageDark!==void 0?e.value.heroImageDark:e.value.heroImage),l=G(()=>e.value.heroAlt||o.value||"hero"),p=G(()=>e.value.heroHeight??280),c=G(()=>Array.isArray(e.value.actions)?e.value.actions.map(({type:u="primary",...g})=>({type:u,...g})):[]),d=()=>{if(!i.value)return null;const u=Q("img",{class:"vp-hero-image",src:Us(i.value),alt:l.value,height:p.value});return e.value.heroImageDark===void 0?u:Q(qs,()=>u)};return(u,g)=>(N(),tt("header",Qm,[it(d),o.value?(N(),tt("h1",Jm,mt(o.value),1)):wt("",!0),s.value?(N(),tt("p",Xm,mt(s.value),1)):wt("",!0),c.value.length?(N(),tt("p",Ym,[(N(!0),tt(bt,null,xe(c.value,m=>(N(),yt(ze,{key:m.text,class:se(["vp-hero-action-button",[m.type]]),config:m},null,8,["class","config"]))),128))])):wt("",!0)]))}}),eh={class:"vp-home"},nh={"vp-content":""},ah=dt({__name:"VPHome",setup(t){return(e,n)=>(N(),tt("main",eh,[it(th),it(Um),nt("div",nh,[it(H(Zs))]),it(zm)]))}}),oh=["aria-hidden"],sh=dt({__name:"VPNavbarBrand",setup(t){const{routeLocale:e,siteLocale:n,themeLocale:a}=Ht(),o=er(),s=G(()=>a.value.home||e.value),i=G(()=>n.value.title),l=G(()=>o.value&&a.value.logoDark!==void 0?a.value.logoDark:a.value.logo),p=G(()=>a.value.logoAlt??i.value),c=G(()=>i.value.toLocaleUpperCase().trim()===p.value.toLocaleUpperCase().trim()),d=()=>{if(!l.value)return null;const u=Q("img",{class:"vp-site-logo",src:Us(l.value),alt:p.value});return a.value.logoDark===void 0?u:Q(qs,()=>u)};return(u,g)=>(N(),yt(H(zn),{to:s.value},{default:kt(()=>[it(d),i.value?(N(),tt("span",{key:0,class:se(["vp-site-name",{"vp-hide-mobile":l.value}]),"aria-hidden":c.value},mt(i.value),11,oh)):wt("",!0)]),_:1},8,["to"]))}}),Up=dt({__name:"VPDropdownTransition",setup(t){const e=a=>{a.style.height=`${a.scrollHeight}px`},n=a=>{a.style.height=""};return(a,o)=>(N(),yt(Ws,{name:"vp-dropdown",onEnter:e,onAfterEnter:n,onBeforeLeave:e},{default:kt(()=>[It(a.$slots,"default")]),_:3}))}}),rh=["aria-label"],ih={class:"title"},lh=["aria-label"],ph={class:"title"},ch={class:"vp-navbar-dropdown"},dh={class:"vp-navbar-dropdown-subtitle"},uh={key:1},gh={class:"vp-navbar-dropdown-subitem-wrapper"},_h=dt({__name:"VPNavbarDropdown",props:{config:{}},setup(t){const e=t,{config:n}=pl(e),[a,o]=Qs(),s=G(()=>n.value.ariaLabel||n.value.text),i=(p,c)=>c[c.length-1]===p,l=p=>{p.detail===0?o():o(!1)};return La(()=>{o(!1)}),(p,c)=>(N(),tt("div",{class:se(["vp-navbar-dropdown-wrapper",{open:H(a)}])},[nt("button",{class:"vp-navbar-dropdown-title",type:"button","aria-label":s.value,onClick:l},[nt("span",ih,mt(H(n).text),1),c[1]||(c[1]=nt("span",{class:"arrow down"},null,-1))],8,rh),nt("button",{class:"vp-navbar-dropdown-title-mobile",type:"button","aria-label":s.value,onClick:c[0]||(c[0]=()=>H(o)())},[nt("span",ph,mt(H(n).text),1),nt("span",{class:se(["arrow",H(a)?"down":"right"])},null,2)],8,lh),it(Up,null,{default:kt(()=>[ro(nt("ul",ch,[(N(!0),tt(bt,null,xe(H(n).children,d=>(N(),tt("li",{key:d.text,class:"vp-navbar-dropdown-item"},["children"in d?(N(),tt(bt,{key:0},[nt("h4",dh,[d.link?(N(),yt(ze,{key:0,config:d,onFocusout:()=>{i(d,H(n).children)&&d.children.length===0&&(a.value=!1)}},null,8,["config","onFocusout"])):(N(),tt("span",uh,mt(d.text),1))]),nt("ul",gh,[(N(!0),tt(bt,null,xe(d.children,u=>(N(),tt("li",{key:u.link,class:"vp-navbar-dropdown-subitem"},[it(ze,{config:u,onFocusout:()=>{i(u,d.children)&&i(d,H(n).children)&&H(o)(!1)}},null,8,["config","onFocusout"])]))),128))])],64)):(N(),yt(ze,{key:1,config:d,onFocusout:()=>{i(d,H(n).children)&&H(o)(!1)}},null,8,["config","onFocusout"]))]))),128))],512),[[go,H(a)]])]),_:1})],2))}}),jp=(t,e="")=>Te(t)?Un(Fn(e,t)):"children"in t?{...t,children:t.children.map(n=>jp(n,Fn(e,t.prefix)))}:{...t,link:Lp(t.link)?Un(Fn(e,t.link)).link:t.link},mh=()=>{const{themeLocale:t}=Ht();return G(()=>(t.value.navbar||[]).map(e=>jp(e)))},$p=t=>!Sa(t)||t.includes("github.com")?"GitHub":t.includes("bitbucket.org")?"Bitbucket":t.includes("gitlab.com")?"GitLab":t.includes("gitee.com")?"Gitee":null,hh=()=>{const{themeLocale:t}=Ht(),e=G(()=>t.value.repo),n=G(()=>e.value?$p(e.value):null),a=G(()=>e.value&&!Sa(e.value)?`https://github.com/${e.value}`:e.value),o=G(()=>a.value?t.value.repoLabel?t.value.repoLabel:n.value===null?"Source":n.value:null);return G(()=>!a.value||!o.value?[]:[{text:o.value,link:a.value}])},fh=()=>{const t=$n(),e=D_(),{routeLocale:n,site:a,siteLocale:o,theme:s,themeLocale:i}=Ht();return G(()=>{const l=Object.keys(a.value.locales);if(l.length<2)return[];const p=t.path,c=t.fullPath;return[{text:`${i.value.selectLanguageText}`,ariaLabel:`${i.value.selectLanguageAriaLabel??i.value.selectLanguageText}`,children:l.map(u=>{var I,y;const g=((I=a.value.locales)==null?void 0:I[u])??{},m=((y=s.value.locales)==null?void 0:y[u])??{},v=`${g.lang}`,b=m.selectLanguageName??v;if(v===o.value.lang)return{text:b,activeMatch:".",link:t.fullPath};const T=p.replace(n.value,u);return{text:b,link:e.value.some(h=>h===T)?c.replace(p,T):m.home??u}})}]})},vh="719px",bh={mobile:vh};var ka;(function(t){t.Mobile="mobile"})(ka||(ka={}));const Eh={[ka.Mobile]:Number.parseInt(bh.mobile.replace("px",""),10)},zp=(t,e)=>{const n=Eh[t];Number.isInteger(n)&&(te("orientationchange",()=>{e(n)},!1),te("resize",()=>{e(n)},!1),re(()=>{e(n)}))},kh=["aria-label"],Qp=dt({__name:"VPNavbarItems",setup(t){const{themeLocale:e}=Ht(),n=mh(),a=fh(),o=hh(),s=zt(!1),i=G(()=>e.value.navbarLabel??"site navigation"),l=G(()=>[...n.value,...a.value,...o.value]);return zp(ka.Mobile,p=>{s.value=window.innerWidth<p}),(p,c)=>l.value.length?(N(),tt("nav",{key:0,class:"vp-navbar-items","aria-label":i.value},[(N(!0),tt(bt,null,xe(l.value,d=>(N(),tt("div",{key:d.text,class:"vp-navbar-item"},["children"in d?(N(),yt(_h,{key:0,class:se({mobile:s.value}),config:d},null,8,["class","config"])):(N(),yt(ze,{key:1,config:d},null,8,["config"]))]))),128))],8,kh)):wt("",!0)}}),Oo=(t,e)=>{const n=t.__vccOpts||t;for(const[a,o]of e)n[a]=o;return n},Th={},Ah={class:"dark-icon",viewBox:"0 0 32 32"};function yh(t,e){return N(),tt("svg",Ah,[...e[0]||(e[0]=[nt("path",{d:"M13.502 5.414a15.075 15.075 0 0 0 11.594 18.194a11.113 11.113 0 0 1-7.975 3.39c-.138 0-.278.005-.418 0a11.094 11.094 0 0 1-3.2-21.584M14.98 3a1.002 1.002 0 0 0-.175.016a13.096 13.096 0 0 0 1.825 25.981c.164.006.328 0 .49 0a13.072 13.072 0 0 0 10.703-5.555a1.01 1.01 0 0 0-.783-1.565A13.08 13.08 0 0 1 15.89 4.38A1.015 1.015 0 0 0 14.98 3z",fill:"currentColor"},null,-1)])])}const xh=Oo(Th,[["render",yh]]),Ph={},Rh={class:"light-icon",viewBox:"0 0 32 32"};function wh(t,e){return N(),tt("svg",Rh,[...e[0]||(e[0]=[Qd('<path d="M16 12.005a4 4 0 1 1-4 4a4.005 4.005 0 0 1 4-4m0-2a6 6 0 1 0 6 6a6 6 0 0 0-6-6z" fill="currentColor"></path><path d="M5.394 6.813l1.414-1.415l3.506 3.506L8.9 10.318z" fill="currentColor"></path><path d="M2 15.005h5v2H2z" fill="currentColor"></path><path d="M5.394 25.197L8.9 21.691l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 25.005h2v5h-2z" fill="currentColor"></path><path d="M21.687 23.106l1.414-1.415l3.506 3.506l-1.414 1.414z" fill="currentColor"></path><path d="M25 15.005h5v2h-5z" fill="currentColor"></path><path d="M21.687 8.904l3.506-3.506l1.414 1.415l-3.506 3.505z" fill="currentColor"></path><path d="M15 2.005h2v5h-2z" fill="currentColor"></path>',9)])])}const Ih=Oo(Ph,[["render",wh]]),Dh=["title"],Sh=dt({__name:"VPToggleColorModeButton",setup(t){const{themeLocale:e}=Ht(),n=er(),a=()=>{n.value=!n.value};return(o,s)=>(N(),tt("button",{type:"button",class:"vp-toggle-color-mode-button",title:H(e).toggleColorMode,onClick:a},[ro(it(Ih,null,null,512),[[go,!H(n)]]),ro(it(xh,null,null,512),[[go,H(n)]])],8,Dh))}}),Ch=["title"],Lh=dt({__name:"VPToggleSidebarButton",emits:["toggle"],setup(t){const{themeLocale:e}=Ht();return(n,a)=>(N(),tt("div",{class:"vp-toggle-sidebar-button",title:H(e).toggleSidebar,"aria-expanded":"false",role:"button",tabindex:"0",onClick:a[0]||(a[0]=o=>n.$emit("toggle"))},[...a[1]||(a[1]=[nt("div",{class:"icon","aria-hidden":"true"},[nt("span"),nt("span"),nt("span")],-1)])],8,Ch))}}),Oh={ref:"navbar-brand"},Gh=dt({__name:"VPNavbar",emits:["toggleSidebar"],setup(t){const e=Dp("SearchBox")?xl("SearchBox"):()=>null,{themeLocale:n}=Ht(),a=gr("navbar"),o=gr("navbar-brand"),s=zt(0),i=G(()=>s.value?{maxWidth:`${s.value}px`}:{}),l=(p,c)=>{var g;const d=(g=p==null?void 0:p.ownerDocument.defaultView)==null?void 0:g.getComputedStyle(p,null)[c],u=Number.parseInt(d,10);return Number.isNaN(u)?0:u};return zp(ka.Mobile,p=>{var d;const c=l(a.value,"paddingLeft")+l(a.value,"paddingRight");window.innerWidth<p?s.value=0:s.value=a.value.offsetWidth-c-(((d=o.value)==null?void 0:d.offsetWidth)??0)}),(p,c)=>(N(),tt("header",{ref_key:"navbar",ref:a,class:"vp-navbar","vp-navbar":""},[it(Lh,{onToggle:c[0]||(c[0]=d=>p.$emit("toggleSidebar"))}),nt("span",Oh,[it(sh)],512),nt("div",{class:"vp-navbar-items-wrapper",style:jn(i.value)},[It(p.$slots,"before"),it(Qp,{class:"vp-hide-mobile"}),It(p.$slots,"after"),H(n).colorModeSwitch?(N(),yt(Sh,{key:0})):wt("",!0),it(H(e))],4)],512))}}),Bh={},Wh={class:"edit-icon",viewBox:"0 0 1024 1024"};function Vh(t,e){return N(),tt("svg",Wh,[...e[0]||(e[0]=[nt("g",{fill:"currentColor"},[nt("path",{d:"M430.818 653.65a60.46 60.46 0 0 1-50.96-93.281l71.69-114.012 7.773-10.365L816.038 80.138A60.46 60.46 0 0 1 859.225 62a60.46 60.46 0 0 1 43.186 18.138l43.186 43.186a60.46 60.46 0 0 1 0 86.373L588.879 565.55l-8.637 8.637-117.466 68.234a60.46 60.46 0 0 1-31.958 11.229z"}),nt("path",{d:"M728.802 962H252.891A190.883 190.883 0 0 1 62.008 771.98V296.934a190.883 190.883 0 0 1 190.883-192.61h267.754a60.46 60.46 0 0 1 0 120.92H252.891a69.962 69.962 0 0 0-69.098 69.099V771.98a69.962 69.962 0 0 0 69.098 69.098h475.911A69.962 69.962 0 0 0 797.9 771.98V503.363a60.46 60.46 0 1 1 120.922 0V771.98A190.883 190.883 0 0 1 728.802 962z"})],-1)])])}const Mh=Oo(Bh,[["render",Vh]]),Fh={GitHub:":repo/edit/:branch/:path",GitLab:":repo/-/edit/:branch/:path",Gitee:":repo/edit/:branch/:path",Bitbucket:":repo/src/:branch/:path?mode=edit&spa=0&at=:branch&fileviewer=file-view-default"},Nh=({docsRepo:t,editLinkPattern:e})=>{if(e)return e;const n=$p(t);return n!==null?Fh[n]:null},Kh=({docsRepo:t,docsBranch:e,docsDir:n,filePathRelative:a,editLinkPattern:o})=>{if(!a)return null;const s=Nh({docsRepo:t,editLinkPattern:o});return s?s.replace(/:repo/,Sa(t)?t:`https://github.com/${t}`).replace(/:branch/,e).replace(/:path/,np(`${ep(n)}/${a}`)):null},Hh=()=>{const{frontmatter:t,page:e,themeLocale:n}=Ht();return G(()=>{if(!(t.value.editLink??n.value.editLink??!0))return null;const{repo:o,docsRepo:s=o,docsBranch:i="main",docsDir:l="",editLinkText:p}=n.value;if(!s)return null;const c=Kh({docsRepo:s,docsBranch:i,docsDir:l,filePathRelative:e.value.filePathRelative,editLinkPattern:t.value.editLinkPattern??n.value.editLinkPattern});return c?{text:p??"Edit this page",link:c}:null})},qh={class:"vp-page-meta"},Zh={key:0,class:"vp-meta-item edit-link"},Uh={class:"vp-meta-item git-info"},jh={key:0,class:"vp-meta-item last-updated"},$h={class:"meta-item-label"},zh=["datetime"],Qh={key:1,class:"vp-meta-item contributors"},Jh={class:"meta-item-label"},Xh={class:"meta-item-info"},Yh=["title"],tf=dt({__name:"VPPageMeta",setup(t){const{frontmatter:e,themeLocale:n}=Ht(),a=Op(()=>e.value.contributors??n.value.contributors??!0),o=Hh(),s=Gp(()=>e.value.lastUpdated??n.value.lastUpdated??!0);return(i,l)=>(N(),tt("footer",qh,[H(o)?(N(),tt("div",Zh,[it(ze,{class:"label",config:H(o)},{before:kt(()=>[it(Mh)]),_:1},8,["config"])])):wt("",!0),nt("div",Uh,[H(s)?(N(),tt("div",jh,[nt("span",$h,mt(H(n).lastUpdatedText??H(s).locale)+": ",1),nt("time",{class:"meta-item-info",datetime:H(s).iso,"data-allow-mismatch":""},mt(H(s).text),9,zh)])):wt("",!0),H(a).length?(N(),tt("div",Qh,[nt("span",Jh,mt(H(n).contributorsText)+": ",1),nt("span",Xh,[(N(!0),tt(bt,null,xe(H(a),(p,c)=>(N(),tt(bt,{key:c},[nt("span",{class:"contributor",title:`email: ${p.email}`},mt(p.name),9,Yh),c!==H(a).length-1?(N(),tt(bt,{key:0},[Ge(", ")],64)):wt("",!0)],64))),128))])])):wt("",!0)])]))}}),ef=()=>{const t=Ca(),e=$n();return n=>{n&&(Cp(n)?e.fullPath!==n&&t.push(n):Da(n)?window.open(n):t.push(encodeURI(n)))}},Pi=(t,e)=>t===!1?!1:Te(t)?Un(t,e):Vs(t)?{...t,link:Un(t.link,e).link}:null,As=(t,e,n)=>{const a=t.findIndex(s=>s.link===e);if(a!==-1){const s=t[a+n];return s?s.link?s:"prefix"in s&&!An(s.prefix).notFound?{...s,link:s.prefix}:null:null}for(const s of t)if("children"in s){const i=As(s.children,e,n);if(i)return i}const o=t.findIndex(s=>"prefix"in s&&s.prefix===e);if(o!==-1){const s=t[o+n];return s?s.link?s:"prefix"in s&&!An(s.prefix).notFound?{...s,link:s.prefix}:null:null}return null},nf=()=>{const{frontmatter:t,themeLocale:e}=Ht(),n=ar(),a=Do(),o=G(()=>{const i=Pi(t.value.prev,a.value);return i===!1?null:i??(e.value.prev===!1?null:As(n.value,a.value,-1))}),s=G(()=>{const i=Pi(t.value.next,a.value);return i===!1?null:i??(e.value.next===!1?null:As(n.value,a.value,1))});return{prevLink:o,nextLink:s}},af=["aria-label"],of={class:"hint"},sf={class:"link"},rf={class:"external-link"},lf={class:"hint"},pf={class:"link"},cf={class:"external-link"},df=dt({__name:"VPPageNav",setup(t){const{themeLocale:e}=Ht(),n=ef(),{prevLink:a,nextLink:o}=nf(),s=G(()=>e.value.pageNavbarLabel??"page navigation");return te("keydown",i=>{i.altKey&&(i.key==="ArrowRight"?o.value&&(n(o.value.link),i.preventDefault()):i.key==="ArrowLeft"&&a.value&&(n(a.value.link),i.preventDefault()))}),(i,l)=>H(a)||H(o)?(N(),tt("nav",{key:0,class:"vp-page-nav","aria-label":s.value},[H(a)?(N(),yt(ze,{key:0,class:"prev",config:H(a)},{default:kt(()=>[nt("div",of,[l[0]||(l[0]=nt("span",{class:"arrow left"},null,-1)),Ge(" "+mt(H(e).prev??"Prev"),1)]),nt("div",sf,[nt("span",rf,mt(H(a).text),1)])]),_:1},8,["config"])):wt("",!0),H(o)?(N(),yt(ze,{key:1,class:"next",config:H(o)},{default:kt(()=>[nt("div",lf,[Ge(mt(H(e).next??"Next")+" ",1),l[1]||(l[1]=nt("span",{class:"arrow right"},null,-1))]),nt("div",pf,[nt("span",cf,mt(H(o).text),1)])]),_:1},8,["config"])):wt("",!0)],8,af)):wt("",!0)}}),uf={class:"vp-page"},gf={"vp-content":""},_f=dt({__name:"VPPage",setup(t){return(e,n)=>(N(),tt("main",uf,[It(e.$slots,"top"),nt("div",gf,[It(e.$slots,"content-top"),it(H(Zs)),It(e.$slots,"content-bottom")]),it(tf),it(df),It(e.$slots,"bottom")]))}}),Ri=t=>decodeURI(t).replace(/#.*$/,"").replace(/(index)?\.(md|html)$/,""),mf=(t,e)=>{if(e.hash===t)return!0;const n=Ri(e.path),a=Ri(t);return n===a},Jp=(t,e)=>t.link&&mf(t.link,e)?!0:"children"in t?t.children.some(n=>Jp(n,e)):!1,hf={class:"vp-sidebar-children"},ff=dt({__name:"VPSidebarItem",props:{item:{},depth:{default:0}},setup(t){const e=t,{item:n,depth:a}=pl(e),o=$n(),s=Ca(),i=G(()=>n.value.collapsible),l=G(()=>Jp(n.value,o)),p=G(()=>({"vp-sidebar-item":!0,"vp-sidebar-heading":a.value===0,active:l.value,collapsible:i.value})),c=G(()=>i.value?l.value:!0),[d,u]=Qs(c.value),g=v=>{i.value&&(v.preventDefault(),u())},m=s.afterEach(()=>{Ra(()=>{d.value=c.value})});return Ls(()=>{m()}),(v,b)=>{const T=xl("VPSidebarItem",!0);return N(),tt("li",null,[H(n).link?(N(),yt(ze,{key:0,class:se(p.value),config:H(n)},{after:kt(()=>[i.value?(N(),tt("span",{key:0,class:se(["arrow",H(d)?"down":"right"])},null,2)):wt("",!0)]),_:1},8,["class","config"])):(N(),tt("p",{key:1,tabindex:"0",class:se(p.value),onClick:g,onKeydown:Ou(g,["enter"])},[Ge(mt(H(n).text)+" ",1),i.value?(N(),tt("span",{key:0,class:se(["arrow",H(d)?"down":"right"])},null,2)):wt("",!0)],34)),"children"in H(n)&&H(n).children.length?(N(),yt(Up,{key:2},{default:kt(()=>[ro(nt("ul",hf,[(N(!0),tt(bt,null,xe(H(n).children,I=>(N(),yt(T,{key:`${H(a)}${I.text}${I.link}`,item:I,depth:H(a)+1},null,8,["item","depth"]))),128))],512),[[go,H(d)]])]),_:1})):wt("",!0)])}}}),vf={key:0,class:"vp-sidebar-items"},bf=dt({__name:"VPSidebarItems",setup(t){const e=$n(),n=ar();return re(()=>{Yt(()=>e.hash,a=>{const o=document.querySelector(".vp-sidebar");if(!o)return;const s=document.querySelector(`.vp-sidebar .vp-sidebar-item.auto-link[href="${e.path}${a}"]`);if(!s)return;const{top:i,height:l}=o.getBoundingClientRect(),{top:p,height:c}=s.getBoundingClientRect();p<i?s.scrollIntoView(!0):p+c>i+l&&s.scrollIntoView(!1)})}),(a,o)=>H(n).length?(N(),tt("ul",vf,[(N(!0),tt(bt,null,xe(H(n),s=>(N(),yt(ff,{key:`${s.text}${s.link}`,item:s},null,8,["item"]))),128))])):wt("",!0)}}),Ef={class:"vp-sidebar","vp-sidebar":""},kf=dt({__name:"VPSidebar",setup(t){return(e,n)=>(N(),tt("aside",Ef,[it(Qp),It(e.$slots,"top"),it(bf),It(e.$slots,"bottom")]))}}),Ba=dt({__name:"Layout",setup(t){const{frontmatter:e,page:n,themeLocale:a}=Ht(),o=G(()=>e.value.navbar??a.value.navbar??!0),s=ar(),i=zt(!1),l=T=>{i.value=typeof T=="boolean"?T:!i.value},p={x:0,y:0},c=T=>{p.x=T.changedTouches[0].clientX,p.y=T.changedTouches[0].clientY},d=T=>{const I=T.changedTouches[0].clientX-p.x,y=T.changedTouches[0].clientY-p.y;Math.abs(I)>Math.abs(y)&&Math.abs(I)>40&&(I>0&&p.x<=80?l(!0):l(!1))},u=G(()=>e.value.externalLinkIcon??a.value.externalLinkIcon??!0),g=G(()=>[{"no-navbar":!o.value,"no-sidebar":!s.value.length,"sidebar-open":i.value,"external-link-icon":u.value},e.value.pageClass]);La(()=>{l(!1)});const m=Kp(),v=m.resolve,b=m.pending;return(T,I)=>(N(),tt("div",{class:se(["vp-theme-container",g.value]),"vp-container":"",onTouchstart:c,onTouchend:d},[It(T.$slots,"navbar",{},()=>[o.value?(N(),yt(Gh,{key:0,onToggleSidebar:l},{before:kt(()=>[It(T.$slots,"navbar-before")]),after:kt(()=>[It(T.$slots,"navbar-after")]),_:3})):wt("",!0)]),nt("div",{class:"vp-sidebar-mask",onClick:I[0]||(I[0]=y=>l(!1))}),It(T.$slots,"sidebar",{},()=>[it(kf,null,{top:kt(()=>[It(T.$slots,"sidebar-top")]),bottom:kt(()=>[It(T.$slots,"sidebar-bottom")]),_:3})]),It(T.$slots,"page",{},()=>[it(qm,{onBeforeEnter:H(v),onBeforeLeave:H(b)},{default:kt(()=>[H(e).home?(N(),yt(ah,{key:0})):(N(),yt(_f,{key:H(n).path},{top:kt(()=>[It(T.$slots,"page-top")]),"content-top":kt(()=>[It(T.$slots,"page-content-top")]),"content-bottom":kt(()=>[It(T.$slots,"page-content-bottom")]),bottom:kt(()=>[It(T.$slots,"page-bottom")]),_:3}))]),_:3},8,["onBeforeEnter","onBeforeLeave"])])],34))}}),Tf={class:"vp-theme-container","vp-container":""},Af={class:"page"},yf={"vp-content":""},xf=dt({__name:"NotFound",setup(t){const{routeLocale:e,themeLocale:n}=Ht(),a=G(()=>n.value.notFound??["Not Found"]),o=()=>a.value[Math.floor(Math.random()*a.value.length)],s=G(()=>n.value.home??e.value),i=G(()=>n.value.backToHome??"Back to home");return(l,p)=>(N(),tt("div",Tf,[nt("main",Af,[nt("div",yf,[p[0]||(p[0]=nt("h1",null,"404",-1)),nt("blockquote",null,mt(o()),1),it(H(zn),{to:s.value},{default:kt(()=>[Ge(mt(i.value),1)]),_:1},8,["to"])])])]))}}),Pf=Oo(xf,[["__scopeId","data-v-ec9917b8"]]),Rf=Ve({enhance({app:t,router:e}){Dp("Badge")||t.component("Badge",Hm);const n=e.options.scrollBehavior;e.options.scrollBehavior=async(...a)=>(await Kp().wait(),n(...a))},setup(){Gm(),Wm(),Km()},layouts:{Layout:Ba,NotFound:Pf}}),wf=Object.freeze(Object.defineProperty({__proto__:null,default:Rf},Symbol.toStringTag,{value:"Module"})),wi=t=>typeof t=="number"?`${t}px`:t,Xp=({size:t=48,stroke:e=4,wrapper:n=!0,height:a=2*t})=>{const o=Q("span",{style:`--loading-icon: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='xMidYMid' viewBox='25 25 50 50'%3E%3CanimateTransform attributeName='transform' type='rotate' dur='2s' keyTimes='0;1' repeatCount='indefinite' values='0;360'%3E%3C/animateTransform%3E%3Ccircle cx='50' cy='50' r='20' fill='none' stroke='currentColor' stroke-width='${e}' stroke-linecap='round'%3E%3Canimate attributeName='stroke-dasharray' dur='1.5s' keyTimes='0;0.5;1' repeatCount='indefinite' values='1,200;90,200;1,200'%3E%3C/animate%3E%3Canimate attributeName='stroke-dashoffset' dur='1.5s' keyTimes='0;0.5;1' repeatCount='indefinite' values='0;-35px;-125px'%3E%3C/animate%3E%3C/circle%3E%3C/svg%3E");--icon-size: ${wi(t)};display: inline-block;width: var(--icon-size);height: var(--icon-size);background-color: currentcolor;-webkit-mask-image: var(--loading-icon);mask-image: var(--loading-icon)`});return n?Q("div",{style:`display: flex;align-items: center;justify-content: center;height: ${wi(a)}`},o):o};Xp.displayName="LoadingIcon";const Ii=t=>{const e=atob(t);return x_(k_(y_(e)))},Di=()=>document.documentElement.getAttribute("data-theme")==="dark";let If=null;const Df=()=>{const t=zt(!1);return re(()=>{t.value=Di(),kp(document.documentElement,()=>{t.value=Di()},{attributeFilter:["data-theme"],attributes:!0})}),Nn(t)},Sf=()=>If??(If=Df());let Cf={};const Lf=()=>Cf,Of=t=>`data:image/svg+xml;charset=utf8,${t.replace(/<br>/g,"<br />").replace(/%/g,"%25").replace(/"/g,"%22").replace(/'/g,"%27").replace(/&/g,"%26").replace(/#/g,"%23").replace(/{/g,"%7B").replace(/}/g,"%7D").replace(/</g,"%3C").replace(/>/g,"%3E")}`,Gf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1316 1024" fill="currentColor"><path d="M658.286 0C415.89 0 0 297.106 0 512c0 214.82 415.89 512 658.286 512 242.322 0 658.285-294.839 658.285-512S900.608 0 658.286 0zm0 877.714c-161.573 0-512-221.769-512-365.714 0-144.018 350.427-365.714 512-365.714 161.572 0 512 217.16 512 365.714s-350.428 365.714-512 365.714z"/><path d="M658.286 292.571a219.429 219.429 0 1 0 0 438.858 219.429 219.429 0 0 0 0-438.858zm0 292.572a73.143 73.143 0 1 1 0-146.286 73.143 73.143 0 0 1 0 146.286z"/></svg>',Bf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" fill="currentColor"><path d="M828.976 894.125H190.189c-70.55 0-127.754-57.185-127.754-127.753V606.674c0-17.634 14.31-31.933 31.933-31.933h63.889c17.634 0 31.932 14.299 31.932 31.933v95.822c0 35.282 28.596 63.877 63.877 63.877h511.033c35.281 0 63.877-28.595 63.877-63.877v-95.822c0-17.634 14.298-31.933 31.943-31.933h63.878c17.635 0 31.933 14.299 31.933 31.933v159.7c0 70.566-57.191 127.751-127.754 127.751zM249.939 267.51c12.921-12.92 33.885-12.92 46.807 0l148.97 148.972V94.893c0-17.634 14.302-31.947 31.934-31.947h63.876c17.638 0 31.946 14.313 31.946 31.947v321.589l148.97-148.972c12.922-12.92 33.876-12.92 46.797 0l46.814 46.818c12.922 12.922 12.922 33.874 0 46.807L552.261 624.93c-1.14 1.138-21.664 13.684-42.315 13.693-20.877.01-41.88-12.542-43.021-13.693L203.122 361.135c-12.923-12.934-12.923-33.885 0-46.807l46.817-46.818z"/></svg>',In={useMaxWidth:!1};var Wf=dt({name:"Mermaid",props:{code:{type:String,required:!0},title:String},setup(t){const e=od(),n=Sf(),{themeVariables:a,...o}=Lf(),s=Et(),i=G(()=>Ii(t.code)),l=zt(""),p=async()=>{const{default:u}=await r(async()=>{const{default:g}=await import("./mermaid.esm.min-DlGxX9Yb.js").then(m=>m.b0);return{default:g}},[]);u.initialize({theme:n.value?"dark":"default",themeVariables:{dark:n.value,...Ju(a)?a(n.value):a},flowchart:In,sequence:In,journey:In,gantt:In,er:In,pie:In,...o,startOnLoad:!1}),l.value=(await u.render(e,i.value)).svg},c=()=>{const{body:u}=document,g=document.createElement("div");g.classList.add("mermaid-preview"),g.innerHTML=l.value,u.appendChild(g),g.addEventListener("click",()=>{u.removeChild(g)})},d=()=>{const u=Of(l.value),g=document.createElement("a");g.setAttribute("href",u),g.setAttribute("download",`${t.title?Ii(t.title):e}.svg`),g.click()};return re(()=>{Lo(n,p,{flush:"post"})}),()=>[Q("div",{class:"mermaid-actions"},[Q("button",{class:"preview-button",title:"preview",innerHTML:Gf,onClick:c}),Q("button",{class:"download-button",title:"download",innerHTML:Bf,onClick:d})]),Q("div",{ref:s,class:"mermaid-wrapper"},l.value?Q("div",{class:"mermaid-content",innerHTML:l.value}):Q(Xp,{class:"mermaid-loading",height:96}))]}});const Vf=Ve({enhance:({app:t})=>{t.component("Mermaid",Wf)}}),Mf=Object.freeze(Object.defineProperty({__proto__:null,default:Vf},Symbol.toStringTag,{value:"Module"})),Ff=JSON.parse('{"category":{"/":{"path":"/category/","map":{"健康养生":{"path":"/category/%E5%81%A5%E5%BA%B7%E5%85%BB%E7%94%9F/","indexes":[0,1]},"Python编程":{"path":"/category/python%E7%BC%96%E7%A8%8B/","indexes":[2,3,4,5,6]},"随笔日志":{"path":"/category/%E9%9A%8F%E7%AC%94%E6%97%A5%E5%BF%97/","indexes":[7]},"产品设计":{"path":"/category/%E4%BA%A7%E5%93%81%E8%AE%BE%E8%AE%A1/","indexes":[8]},"编程技术":{"path":"/category/%E7%BC%96%E7%A8%8B%E6%8A%80%E6%9C%AF/","indexes":[9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82]},"Go编程":{"path":"/category/go%E7%BC%96%E7%A8%8B/","indexes":[83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150]},"C++编程":{"path":"/category/c__%E7%BC%96%E7%A8%8B/","indexes":[151,152,153,154,155,156,157,158,159,160]},"运维技术":{"path":"/category/%E8%BF%90%E7%BB%B4%E6%8A%80%E6%9C%AF/","indexes":[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196]},"Flutter编程":{"path":"/category/flutter%E7%BC%96%E7%A8%8B/","indexes":[197,198,199,200,201,202,203,204,205,206,207,208]},"设计模式":{"path":"/category/%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F/","indexes":[209]},"汽车":{"path":"/category/%E6%B1%BD%E8%BD%A6/","indexes":[210]},"架构设计":{"path":"/category/%E6%9E%B6%E6%9E%84%E8%AE%BE%E8%AE%A1/","indexes":[211,212,213,214,215]},"游戏开发":{"path":"/category/%E6%B8%B8%E6%88%8F%E5%BC%80%E5%8F%91/","indexes":[216,217,218,219,220,221,222,223,224,225,226,227,228,229,230]},"量化开发":{"path":"/category/%E9%87%8F%E5%8C%96%E5%BC%80%E5%8F%91/","indexes":[231,232,233,234,235,236]},"物联网开发":{"path":"/category/%E7%89%A9%E8%81%94%E7%BD%91%E5%BC%80%E5%8F%91/","indexes":[237,238,239,240,241,242,243]},"GoWind风行":{"path":"/category/gowind%E9%A3%8E%E8%A1%8C/","indexes":[244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367]},"生活杂记":{"path":"/category/%E7%94%9F%E6%B4%BB%E6%9D%82%E8%AE%B0/","indexes":[368]},"Rust编程":{"path":"/category/rust%E7%BC%96%E7%A8%8B/","indexes":[369,370,371,372,373,374,375,376]}}}},"tag":{"/":{"path":"/tag/","map":{"健康养生":{"path":"/tag/%E5%81%A5%E5%BA%B7%E5%85%BB%E7%94%9F/","indexes":[1]},"fastapi":{"path":"/tag/fastapi/","indexes":[6]},"随笔日志":{"path":"/tag/%E9%9A%8F%E7%AC%94%E6%97%A5%E5%BF%97/","indexes":[7]},"产品设计":{"path":"/tag/%E4%BA%A7%E5%93%81%E8%AE%BE%E8%AE%A1/","indexes":[8]},"AI":{"path":"/tag/ai/","indexes":[298,336,349,356,365,77,78,79,80,81,82]},"软件工程":{"path":"/tag/%E8%BD%AF%E4%BB%B6%E5%B7%A5%E7%A8%8B/","indexes":[77,79,81,82]},"工程文化":{"path":"/tag/%E5%B7%A5%E7%A8%8B%E6%96%87%E5%8C%96/","indexes":[81,82]},"商业模式":{"path":"/tag/%E5%95%86%E4%B8%9A%E6%A8%A1%E5%BC%8F/","indexes":[77,78,80,81]},"宏观经济":{"path":"/tag/%E5%AE%8F%E8%A7%82%E7%BB%8F%E6%B5%8E/","indexes":[80]},"GoWind":{"path":"/tag/gowind/","indexes":[244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,79]},"架构设计":{"path":"/tag/%E6%9E%B6%E6%9E%84%E8%AE%BE%E8%AE%A1/","indexes":[369,370,371,374,212,213,79]},"Go-Kratos":{"path":"/tag/go-kratos/","indexes":[244,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,247,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,139,140,300,311,312,320,321,352,357,358,361,362,363,367,79]},"游戏开发":{"path":"/tag/%E6%B8%B8%E6%88%8F%E5%BC%80%E5%8F%91/","indexes":[78]},"Vibe Coding":{"path":"/tag/vibe-coding/","indexes":[77,78]},"Golang":{"path":"/tag/golang/","indexes":[244,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,130,247,251,131,132,133,134,135,136,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,137,138,139,140,141,142,143,144,300,301,302,303,305,308,309,311,312,313,314,315,316,317,320,321,322,324,325,327,328,329,331,332,333,338,339,340,341,342,344,346,347,349,351,352,357,358,359,360,361,362,363,364,365,366,367,150]},"架构":{"path":"/tag/%E6%9E%B6%E6%9E%84/","indexes":[150]},"ASIO":{"path":"/tag/asio/","indexes":[159,160]},"cron":{"path":"/tag/cron/","indexes":[196]},"rclone":{"path":"/tag/rclone/","indexes":[196]},"flutter":{"path":"/tag/flutter/","indexes":[208]},"RxDart":{"path":"/tag/rxdart/","indexes":[208]},"Make":{"path":"/tag/make/","indexes":[129,76]},"CMake":{"path":"/tag/cmake/","indexes":[20,76]},"Ninja":{"path":"/tag/ninja/","indexes":[76]},"设计模式":{"path":"/tag/%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F/","indexes":[136,360,209]},"Cache Aside Pattern":{"path":"/tag/cache-aside-pattern/","indexes":[209]},"缓存设计模式":{"path":"/tag/%E7%BC%93%E5%AD%98%E8%AE%BE%E8%AE%A1%E6%A8%A1%E5%BC%8F/","indexes":[209]},"汽车":{"path":"/tag/%E6%B1%BD%E8%BD%A6/","indexes":[210]},"go":{"path":"/tag/go/","indexes":[148,149]},"CDC":{"path":"/tag/cdc/","indexes":[355,149]},"PostgreSQL":{"path":"/tag/postgresql/","indexes":[39,168,40,176,180,149]},"Centos":{"path":"/tag/centos/","indexes":[148]},"docker":{"path":"/tag/docker/","indexes":[195]},"杀毒":{"path":"/tag/%E6%9D%80%E6%AF%92/","indexes":[194]},"CLion":{"path":"/tag/clion/","indexes":[75]},"云手机":{"path":"/tag/%E4%BA%91%E6%89%8B%E6%9C%BA/","indexes":[215]},"GoogleTest":{"path":"/tag/googletest/","indexes":[74]},"Cococs2dx":{"path":"/tag/cococs2dx/","indexes":[230]},"Cocos Creator":{"path":"/tag/cocos-creator/","indexes":[229]},"代码注释":{"path":"/tag/%E4%BB%A3%E7%A0%81%E6%B3%A8%E9%87%8A/","indexes":[73]},"IDE":{"path":"/tag/ide/","indexes":[58,157,73]},"Python":{"path":"/tag/python/","indexes":[2,3,158,5]},"TRC20":{"path":"/tag/trc20/","indexes":[5]},"C++":{"path":"/tag/c__/","indexes":[151,152,153,154,155,156,157,158]},"类型转换":{"path":"/tag/%E7%B1%BB%E5%9E%8B%E8%BD%AC%E6%8D%A2/","indexes":[156]},"CQRS":{"path":"/tag/cqrs/","indexes":[214]},"Kafka Streams":{"path":"/tag/kafka-streams/","indexes":[214]},"Bazel":{"path":"/tag/bazel/","indexes":[131,147]},"Docker":{"path":"/tag/docker/","indexes":[164,167,168,170,171,173,175,176,177,178,179,180,181,182,183,184,185,186,187,189,147]},"Go":{"path":"/tag/go/","indexes":[175,212,213,70,145,146,72,147]},"crontab":{"path":"/tag/crontab/","indexes":[193]},"客户留存率":{"path":"/tag/%E5%AE%A2%E6%88%B7%E7%95%99%E5%AD%98%E7%8E%87/","indexes":[192]},"EFK":{"path":"/tag/efk/","indexes":[191]},"RustDesk":{"path":"/tag/rustdesk/","indexes":[190]},"Jitsi Meet":{"path":"/tag/jitsi-meet/","indexes":[188]},"Traefik":{"path":"/tag/traefik/","indexes":[187]},"Swagger":{"path":"/tag/swagger/","indexes":[186]},"Docker Hub":{"path":"/tag/docker-hub/","indexes":[185]},"VIM":{"path":"/tag/vim/","indexes":[183]},"Word":{"path":"/tag/word/","indexes":[72]},"VBA":{"path":"/tag/vba/","indexes":[72]},"Doris":{"path":"/tag/doris/","indexes":[304,236]},"量化交易":{"path":"/tag/%E9%87%8F%E5%8C%96%E4%BA%A4%E6%98%93/","indexes":[233,236]},"Flutter":{"path":"/tag/flutter/","indexes":[163,9,197,198,309,310,312,332,353,354,199,200,201,202,203,204,205,206,207]},"Widget":{"path":"/tag/widget/","indexes":[207]},"Ent":{"path":"/tag/ent/","indexes":[250,311,145,146]},"SQL":{"path":"/tag/sql/","indexes":[145,146]},"Excel":{"path":"/tag/excel/","indexes":[70,71]},"配色":{"path":"/tag/%E9%85%8D%E8%89%B2/","indexes":[71]},"TypeScript":{"path":"/tag/typescript/","indexes":[21,22,70]},"C#":{"path":"/tag/c_/","indexes":[70]},"Sealed Class":{"path":"/tag/sealed-class/","indexes":[199,206]},"微信小程序":{"path":"/tag/%E5%BE%AE%E4%BF%A1%E5%B0%8F%E7%A8%8B%E5%BA%8F/","indexes":[69]},"人脸识别":{"path":"/tag/%E4%BA%BA%E8%84%B8%E8%AF%86%E5%88%AB/","indexes":[135,4]},"RK3588S":{"path":"/tag/rk3588s/","indexes":[243]},"Android Studio":{"path":"/tag/android-studio/","indexes":[205]},"iOS":{"path":"/tag/ios/","indexes":[204]},"GetX":{"path":"/tag/getx/","indexes":[203]},"鸿蒙":{"path":"/tag/%E9%B8%BF%E8%92%99/","indexes":[201]},"字体渲染":{"path":"/tag/%E5%AD%97%E4%BD%93%E6%B8%B2%E6%9F%93/","indexes":[228]},"期货":{"path":"/tag/%E6%9C%9F%E8%B4%A7/","indexes":[235]},"Futures":{"path":"/tag/futures/","indexes":[235]},"地理围栏":{"path":"/tag/%E5%9C%B0%E7%90%86%E5%9B%B4%E6%A0%8F/","indexes":[242]},"GEO":{"path":"/tag/geo/","indexes":[241]},"Git":{"path":"/tag/git/","indexes":[67,68]},"代码生成":{"path":"/tag/%E4%BB%A3%E7%A0%81%E7%94%9F%E6%88%90/","indexes":[376,307,308,362,367]},"AI 编程":{"path":"/tag/ai-%E7%BC%96%E7%A8%8B/","indexes":[367]},"AI Agent":{"path":"/tag/ai-agent/","indexes":[357,361,366]},"pgvector":{"path":"/tag/pgvector/","indexes":[361,366]},"RAG":{"path":"/tag/rag/","indexes":[361,366]},"LLM":{"path":"/tag/llm/","indexes":[349,365]},"数据安全":{"path":"/tag/%E6%95%B0%E6%8D%AE%E5%AE%89%E5%85%A8/","indexes":[349,365]},"BI":{"path":"/tag/bi/","indexes":[13,364]},"大屏":{"path":"/tag/%E5%A4%A7%E5%B1%8F/","indexes":[364]},"数据可视化":{"path":"/tag/%E6%95%B0%E6%8D%AE%E5%8F%AF%E8%A7%86%E5%8C%96/","indexes":[364]},"等保2.0":{"path":"/tag/%E7%AD%89%E4%BF%9D2.0/","indexes":[363]},"安全合规":{"path":"/tag/%E5%AE%89%E5%85%A8%E5%90%88%E8%A7%84/","indexes":[363]},"GoWind Toolkit":{"path":"/tag/gowind-toolkit/","indexes":[307,308,362]},"Ollama":{"path":"/tag/ollama/","indexes":[361]},"通知系统":{"path":"/tag/%E9%80%9A%E7%9F%A5%E7%B3%BB%E7%BB%9F/","indexes":[360]},"打印":{"path":"/tag/%E6%89%93%E5%8D%B0/","indexes":[359]},"前端组件":{"path":"/tag/%E5%89%8D%E7%AB%AF%E7%BB%84%E4%BB%B6/","indexes":[341,359]},"chromedp":{"path":"/tag/chromedp/","indexes":[359]},"Vue3":{"path":"/tag/vue3/","indexes":[245,246,248,249,307,356,358]},"React":{"path":"/tag/react/","indexes":[245,246,248,307,345,350,356,358]},"Protobuf":{"path":"/tag/protobuf/","indexes":[372,376,36,37,245,246,250,338,356,358]},"工作流引擎":{"path":"/tag/%E5%B7%A5%E4%BD%9C%E6%B5%81%E5%BC%95%E6%93%8E/","indexes":[341,357]},"数据同步":{"path":"/tag/%E6%95%B0%E6%8D%AE%E5%90%8C%E6%AD%A5/","indexes":[355]},"Dart":{"path":"/tag/dart/","indexes":[354]},"CMS":{"path":"/tag/cms/","indexes":[344,345,346,347,348,350,351,353,354]},"设计系统":{"path":"/tag/%E8%AE%BE%E8%AE%A1%E7%B3%BB%E7%BB%9F/","indexes":[353]},"响应式":{"path":"/tag/%E5%93%8D%E5%BA%94%E5%BC%8F/","indexes":[353]},"审批流":{"path":"/tag/%E5%AE%A1%E6%89%B9%E6%B5%81/","indexes":[322,351]},"内容治理":{"path":"/tag/%E5%86%85%E5%AE%B9%E6%B2%BB%E7%90%86/","indexes":[351]},"React.js":{"path":"/tag/react.js/","indexes":[350]},"Vue":{"path":"/tag/vue/","indexes":[17,313,314,316,317,348]},"Nuxt":{"path":"/tag/nuxt/","indexes":[348]},"OpenSearch":{"path":"/tag/opensearch/","indexes":[347]},"搜索":{"path":"/tag/%E6%90%9C%E7%B4%A2/","indexes":[347]},"分布式任务":{"path":"/tag/%E5%88%86%E5%B8%83%E5%BC%8F%E4%BB%BB%E5%8A%A1/","indexes":[346]},"Taro":{"path":"/tag/taro/","indexes":[345]},"CRDT":{"path":"/tag/crdt/","indexes":[344]},"协同编辑":{"path":"/tag/%E5%8D%8F%E5%90%8C%E7%BC%96%E8%BE%91/","indexes":[344]},"CRM":{"path":"/tag/crm/","indexes":[336,343]},"销售":{"path":"/tag/%E9%94%80%E5%94%AE/","indexes":[343]},"ERP":{"path":"/tag/erp/","indexes":[336,342]},"数据一致性":{"path":"/tag/%E6%95%B0%E6%8D%AE%E4%B8%80%E8%87%B4%E6%80%A7/","indexes":[324,342]},"BPMN":{"path":"/tag/bpmn/","indexes":[341]},"IAM":{"path":"/tag/iam/","indexes":[339,340]},"JWT":{"path":"/tag/jwt/","indexes":[340]},"Casbin":{"path":"/tag/casbin/","indexes":[340]},"OPA":{"path":"/tag/opa/","indexes":[340]},"OIDC":{"path":"/tag/oidc/","indexes":[339]},"认证授权":{"path":"/tag/%E8%AE%A4%E8%AF%81%E6%8E%88%E6%9D%83/","indexes":[339]},"安全":{"path":"/tag/%E5%AE%89%E5%85%A8/","indexes":[339]},"ent":{"path":"/tag/ent/","indexes":[338]},"数据库":{"path":"/tag/%E6%95%B0%E6%8D%AE%E5%BA%93/","indexes":[338]},"IM":{"path":"/tag/im/","indexes":[211,327,328,329,330,331,332,333,334,335,336,337]},"音视频":{"path":"/tag/%E9%9F%B3%E8%A7%86%E9%A2%91/","indexes":[337]},"消息系统":{"path":"/tag/%E6%B6%88%E6%81%AF%E7%B3%BB%E7%BB%9F/","indexes":[335]},"OA":{"path":"/tag/oa/","indexes":[329,334]},"协作文档":{"path":"/tag/%E5%8D%8F%E4%BD%9C%E6%96%87%E6%A1%A3/","indexes":[334]},"知识库":{"path":"/tag/%E7%9F%A5%E8%AF%86%E5%BA%93/","indexes":[334]},"研发效能":{"path":"/tag/%E7%A0%94%E5%8F%91%E6%95%88%E8%83%BD/","indexes":[333]},"DevOps":{"path":"/tag/devops/","indexes":[333]},"开放平台":{"path":"/tag/%E5%BC%80%E6%94%BE%E5%B9%B3%E5%8F%B0/","indexes":[332]},"私有化部署":{"path":"/tag/%E7%A7%81%E6%9C%89%E5%8C%96%E9%83%A8%E7%BD%B2/","indexes":[327,328,329,330,331]},"研发协同":{"path":"/tag/%E7%A0%94%E5%8F%91%E5%8D%8F%E5%90%8C/","indexes":[330]},"选型":{"path":"/tag/%E9%80%89%E5%9E%8B/","indexes":[327,328]},"IoT":{"path":"/tag/iot/","indexes":[326]},"物联网":{"path":"/tag/%E7%89%A9%E8%81%94%E7%BD%91/","indexes":[326]},"实时协作":{"path":"/tag/%E5%AE%9E%E6%97%B6%E5%8D%8F%E4%BD%9C/","indexes":[325]},"算法":{"path":"/tag/%E7%AE%97%E6%B3%95/","indexes":[14,27,142,143,144,325]},"记账":{"path":"/tag/%E8%AE%B0%E8%B4%A6/","indexes":[324]},"MES":{"path":"/tag/mes/","indexes":[323]},"制造执行":{"path":"/tag/%E5%88%B6%E9%80%A0%E6%89%A7%E8%A1%8C/","indexes":[323]},"工作流":{"path":"/tag/%E5%B7%A5%E4%BD%9C%E6%B5%81/","indexes":[322]},"MQTT":{"path":"/tag/mqtt/","indexes":[50,51,321]},"运维平台":{"path":"/tag/%E8%BF%90%E7%BB%B4%E5%B9%B3%E5%8F%B0/","indexes":[320,321]},"分布式":{"path":"/tag/%E5%88%86%E5%B8%83%E5%BC%8F/","indexes":[320]},"Ops":{"path":"/tag/ops/","indexes":[319]},"运维":{"path":"/tag/%E8%BF%90%E7%BB%B4/","indexes":[319]},"SDP":{"path":"/tag/sdp/","indexes":[318]},"零信任":{"path":"/tag/%E9%9B%B6%E4%BF%A1%E4%BB%BB/","indexes":[318]},"Shop":{"path":"/tag/shop/","indexes":[313,314,316,317]},"电商":{"path":"/tag/%E7%94%B5%E5%95%86/","indexes":[369,315]},"订单系统":{"path":"/tag/%E8%AE%A2%E5%8D%95%E7%B3%BB%E7%BB%9F/","indexes":[315]},"短视频":{"path":"/tag/%E7%9F%AD%E8%A7%86%E9%A2%91/","indexes":[310,312]},"多租户":{"path":"/tag/%E5%A4%9A%E7%A7%9F%E6%88%B7/","indexes":[373,311]},"移动端":{"path":"/tag/%E7%A7%BB%E5%8A%A8%E7%AB%AF/","indexes":[310]},"推荐系统":{"path":"/tag/%E6%8E%A8%E8%8D%90%E7%B3%BB%E7%BB%9F/","indexes":[309]},"Element Plus":{"path":"/tag/element-plus/","indexes":[307]},"Ant Design":{"path":"/tag/ant-design/","indexes":[307]},"Trade":{"path":"/tag/trade/","indexes":[306]},"外贸":{"path":"/tag/%E5%A4%96%E8%B4%B8/","indexes":[306]},"UBA":{"path":"/tag/uba/","indexes":[300,301,302,303,305]},"大数据分析":{"path":"/tag/%E5%A4%A7%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90/","indexes":[301,302,303,305]},"ClickHouse":{"path":"/tag/clickhouse/","indexes":[304]},"OLAP":{"path":"/tag/olap/","indexes":[46,304]},"数据架构":{"path":"/tag/%E6%95%B0%E6%8D%AE%E6%9E%B6%E6%9E%84/","indexes":[304]},"Rust":{"path":"/tag/rust/","indexes":[369,370,371,372,373,374,375,376,212,213]},"微服务":{"path":"/tag/%E5%BE%AE%E6%9C%8D%E5%8A%A1/","indexes":[371,374,213]},"WebRTC":{"path":"/tag/webrtc/","indexes":[15,222,137]},"Security":{"path":"/tag/security/","indexes":[295,296,299]},"SaaS":{"path":"/tag/saas/","indexes":[268]},"MongoDB":{"path":"/tag/mongodb/","indexes":[133]},"Kratos":{"path":"/tag/kratos/","indexes":[30,250]},"CRUD":{"path":"/tag/crud/","indexes":[250]},"GORM":{"path":"/tag/gorm/","indexes":[250]},"Wire":{"path":"/tag/wire/","indexes":[250]},"中后台":{"path":"/tag/%E4%B8%AD%E5%90%8E%E5%8F%B0/","indexes":[375,212]},"Headless CMS":{"path":"/tag/headless-cms/","indexes":[66]},"WASM":{"path":"/tag/wasm/","indexes":[155]},"随机种子":{"path":"/tag/%E9%9A%8F%E6%9C%BA%E7%A7%8D%E5%AD%90/","indexes":[130]},"MacOS":{"path":"/tag/macos/","indexes":[55,227,198]},"Ubuntu":{"path":"/tag/ubuntu/","indexes":[65,174]},"GCC":{"path":"/tag/gcc/","indexes":[174]},"Godot":{"path":"/tag/godot/","indexes":[227]},"Clang":{"path":"/tag/clang/","indexes":[65]},"Superset":{"path":"/tag/superset/","indexes":[173]},"CentOS":{"path":"/tag/centos/","indexes":[64]},"OpenCV":{"path":"/tag/opencv/","indexes":[64]},"咖啡":{"path":"/tag/%E5%92%96%E5%95%A1/","indexes":[0]},"Android":{"path":"/tag/android/","indexes":[63]},"Google Play":{"path":"/tag/google-play/","indexes":[63]},"Unity WebGL":{"path":"/tag/unity-webgl/","indexes":[226]},"Dexie":{"path":"/tag/dexie/","indexes":[62]},"IndexedDB":{"path":"/tag/indexeddb/","indexes":[62]},"htop":{"path":"/tag/htop/","indexes":[172]},"Postgresql":{"path":"/tag/postgresql/","indexes":[171]},"Mattermost":{"path":"/tag/mattermost/","indexes":[170]},"Qt":{"path":"/tag/qt/","indexes":[151,152,153,61]},"TL;DR":{"path":"/tag/tl_dr/","indexes":[60]},"Swift":{"path":"/tag/swift/","indexes":[240]},"Javascript":{"path":"/tag/javascript/","indexes":[57,59]},"JetBrains":{"path":"/tag/jetbrains/","indexes":[58]},"Typescript":{"path":"/tag/typescript/","indexes":[57]},"libuv":{"path":"/tag/libuv/","indexes":[154]},"Linux":{"path":"/tag/linux/","indexes":[56]},"本地化":{"path":"/tag/%E6%9C%AC%E5%9C%B0%E5%8C%96/","indexes":[225]},"国际化":{"path":"/tag/%E5%9B%BD%E9%99%85%E5%8C%96/","indexes":[225]},"状态同步":{"path":"/tag/%E7%8A%B6%E6%80%81%E5%90%8C%E6%AD%A5/","indexes":[224]},"帧同步":{"path":"/tag/%E5%B8%A7%E5%90%8C%E6%AD%A5/","indexes":[224]},"泡泡水":{"path":"/tag/%E6%B3%A1%E6%B3%A1%E6%B0%B4/","indexes":[368]},"Markdown":{"path":"/tag/markdown/","indexes":[54]},"机器学习":{"path":"/tag/%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0/","indexes":[53]},"QTT":{"path":"/tag/qtt/","indexes":[52]},"MSB":{"path":"/tag/msb/","indexes":[49]},"LSB":{"path":"/tag/lsb/","indexes":[49]},"MySQL":{"path":"/tag/mysql/","indexes":[169]},"npm":{"path":"/tag/npm/","indexes":[48]},"pnpm":{"path":"/tag/pnpm/","indexes":[48]},"yarn":{"path":"/tag/yarn/","indexes":[48]},"OCR":{"path":"/tag/ocr/","indexes":[47]},"OHLC":{"path":"/tag/ohlc/","indexes":[234]},"OLTP":{"path":"/tag/oltp/","indexes":[46]},"OpenAI":{"path":"/tag/openai/","indexes":[45]},"OpenAPI":{"path":"/tag/openapi/","indexes":[44]},"数织":{"path":"/tag/%E6%95%B0%E7%BB%87/","indexes":[223]},"Ping":{"path":"/tag/ping/","indexes":[43]},"人体姿态识别":{"path":"/tag/%E4%BA%BA%E4%BD%93%E5%A7%BF%E6%80%81%E8%AF%86%E5%88%AB/","indexes":[42]},"全文搜索":{"path":"/tag/%E5%85%A8%E6%96%87%E6%90%9C%E7%B4%A2/","indexes":[41]},"交叉表":{"path":"/tag/%E4%BA%A4%E5%8F%89%E8%A1%A8/","indexes":[40]},"Prometheus":{"path":"/tag/prometheus/","indexes":[38]},"Docx":{"path":"/tag/docx/","indexes":[3]},"QUIC":{"path":"/tag/quic/","indexes":[35]},"Reactor":{"path":"/tag/reactor/","indexes":[34]},"Websocket":{"path":"/tag/websocket/","indexes":[222]},"KCP":{"path":"/tag/kcp/","indexes":[222]},"Kratos-Transport":{"path":"/tag/kratos-transport/","indexes":[222]},"Redis":{"path":"/tag/redis/","indexes":[33]},"REST":{"path":"/tag/rest/","indexes":[32]},"CoTURN":{"path":"/tag/coturn/","indexes":[166,167]},"RushWind":{"path":"/tag/rushwind/","indexes":[369,370,371,372,373,374,375,376]},"契约测试":{"path":"/tag/%E5%A5%91%E7%BA%A6%E6%B5%8B%E8%AF%95/","indexes":[376]},"开源项目":{"path":"/tag/%E5%BC%80%E6%BA%90%E9%A1%B9%E7%9B%AE/","indexes":[375]},"单体架构":{"path":"/tag/%E5%8D%95%E4%BD%93%E6%9E%B6%E6%9E%84/","indexes":[374]},"数据权限":{"path":"/tag/%E6%95%B0%E6%8D%AE%E6%9D%83%E9%99%90/","indexes":[373]},"API设计":{"path":"/tag/api%E8%AE%BE%E8%AE%A1/","indexes":[372]},"gRPC":{"path":"/tag/grpc/","indexes":[370,371]},"RBAC":{"path":"/tag/rbac/","indexes":[31]},"SDD":{"path":"/tag/sdd/","indexes":[30]},"Selenium":{"path":"/tag/selenium/","indexes":[29]},"基准测试":{"path":"/tag/%E5%9F%BA%E5%87%86%E6%B5%8B%E8%AF%95/","indexes":[28]},"Spine":{"path":"/tag/spine/","indexes":[221]},"股票":{"path":"/tag/%E8%82%A1%E7%A5%A8/","indexes":[232]},"Roguelike":{"path":"/tag/roguelike/","indexes":[216,220]},"ThingsBoard":{"path":"/tag/thingsboard/","indexes":[237,238,239]},"时间戳":{"path":"/tag/%E6%97%B6%E9%97%B4%E6%88%B3/","indexes":[26]},"时序数据库":{"path":"/tag/%E6%97%B6%E5%BA%8F%E6%95%B0%E6%8D%AE%E5%BA%93/","indexes":[23,24,25]},"交易所":{"path":"/tag/%E4%BA%A4%E6%98%93%E6%89%80/","indexes":[231]},"Unity":{"path":"/tag/unity/","indexes":[217,218,219]},"加密":{"path":"/tag/%E5%8A%A0%E5%AF%86/","indexes":[219]},"Addressables":{"path":"/tag/addressables/","indexes":[219]},"HybridCLR":{"path":"/tag/hybridclr/","indexes":[219]},"逆向":{"path":"/tag/%E9%80%86%E5%90%91/","indexes":[219]},"用户画像":{"path":"/tag/%E7%94%A8%E6%88%B7%E7%94%BB%E5%83%8F/","indexes":[19]},"PgBouncer":{"path":"/tag/pgbouncer/","indexes":[165]},"Vite":{"path":"/tag/vite/","indexes":[18]},"WebGL":{"path":"/tag/webgl/","indexes":[16]},"加权随机":{"path":"/tag/%E5%8A%A0%E6%9D%83%E9%9A%8F%E6%9C%BA/","indexes":[14]},"数据血缘":{"path":"/tag/%E6%95%B0%E6%8D%AE%E8%A1%80%E7%BC%98/","indexes":[12]},"Roguelite":{"path":"/tag/roguelite/","indexes":[216]},"Protocol":{"path":"/tag/protocol/","indexes":[11]},"WiFi":{"path":"/tag/wifi/","indexes":[10]},"WSL":{"path":"/tag/wsl/","indexes":[161,162,164]},"Windows":{"path":"/tag/windows/","indexes":[161,162,163,9]}}}}}'),Yp=JSON.parse('["/posts/how_to_make_drip_bag_coffee.html","/posts/5_anti_inflammatory_medicine.html","/posts/python_pip_source.html","/posts/python_docx.html","/posts/face_recognition.html","/posts/compute_trc20_address.html","/posts/9_fastapi_resources_you_need_to_know.html","/posts/about_live_and_death.html","/posts/admin_permission.html","/posts/windows_install_flutter.html","/posts/wifi_crack.html","/posts/why_is_protobbuf_3_design_such_like_this.html","/posts/what_is_data_lineage.html","/posts/what_is_bi.html","/posts/weight_random_algorithm.html","/posts/webrtc_video_calling_with_flutter.html","/posts/webgl_engine.html","/posts/vue_low_version_problem.html","/posts/vite_permission_denied.html","/posts/user_portrait.html","/posts/ubuntu_install_cmake.html","/posts/typescript_minio_upload_file.html","/posts/typescript_ip_computer.html","/posts/tsdb_timescale.html","/posts/tsdb_mongo.html","/posts/tsdb_es.html","/posts/timestamp.html","/posts/stupid_robber_problem.html","/posts/server_benchmark.html","/posts/selenium_stale_element_reference.html","/posts/schema-driven-kratos-codegen.html","/posts/saas_rbac.html","/posts/rest_design_principles.html","/posts/redis_keyspace_notifications.html","/posts/reactor.html","/posts/quic_open_source.html","/posts/protobufjs.html","/posts/protobuf_generate_golang_code_4ways.html","/posts/prometheus_metrics_type.html","/posts/postgresql_timestamp_group_query.html","/posts/postgresql_cross_table_query.html","/posts/postgres_full_text_search_a_search_engine_in_a_database.html","/posts/pose_estimation.html","/posts/ping_regex.html","/posts/openapi_to_typescript_dts.html","/posts/openai_assistants_api.html","/posts/oltp_olap.html","/posts/ocr.html","/posts/npm_yarn_pnpm_change_source.html","/posts/msb_lsb.html","/posts/mqtt_x509.html","/posts/mqtt_lwt.html","/posts/mqtt_http_auth.html","/posts/ml_lab.html","/posts/markdown_tutorial.html","/posts/mac_delete.html","/posts/linux_show_lib_exported_table.html","/posts/js_ts_async_await_use_filereader.html","/posts/jetbrains_ide_shortcuts.html","/posts/javascript_repleace_function.html","/posts/interesting_english_abbreviations.html","/posts/install_qt_ide.html","/posts/how_to_use_dexie_with_typescript.html","/posts/how_to_publish_android_app_to_google_play.html","/posts/how_to_install_opencv_on_centos7.html","/posts/how_to_install_llvm_on_ubuntu.html","/posts/headless_cms.html","/posts/git_submodule.html","/posts/git_set_proxy.html","/posts/extract_wechat_applet_resources.html","/posts/execel_transfer_column_number_letter.html","/posts/excel_7_style.html","/posts/docx_add_pinyin.html","/posts/code_special_comment.html","/posts/cmake_lib_gtest.html","/posts/clion_switch_h_cpp.html","/posts/build_system.html","/posts/ai-token-is-not-cotton.html","/posts/ai-prototype-is-not-the-game.html","/posts/ai-era-crisis-and-opportunity-for-engineers.html","/posts/ai-death-spiral-and-the-clearing.html","/posts/ai-coding-two-business-models.html","/posts/ai-coding-copilot-not-autopilot.html","/posts/microservice_technology_selection_why_go_kratos.html","/posts/kratos_zanzibar.html","/posts/kratos_websocket_chat_room.html","/posts/kratos_webrtc.html","/posts/kratos_upload_file.html","/posts/kratos_uba.html","/posts/kratos_thrift.html","/posts/kratos_task_queue.html","/posts/kratos_swagger_ui.html","/posts/kratos_sse.html","/posts/kratos_socketio.html","/posts/kratos_signalr.html","/posts/kratos_server_run_as_daemon.html","/posts/kratos_rocketmq.html","/posts/kratos_rabbitmq.html","/posts/kratos_pulsar.html","/posts/kratos_opa.html","/posts/kratos_nsq.html","/posts/kratos_nats.html","/posts/kratos_mtls.html","/posts/kratos_mqtt.html","/posts/kratos_mq.html","/posts/kratos_monolith_architecture.html","/posts/kratos_mcp.html","/posts/kratos_machinery.html","/posts/kratos_kcp.html","/posts/kratos_kafka.html","/posts/kratos_iot_realtime_map.html","/posts/kratos_hptimer_cron.html","/posts/kratos_hotpot.html","/posts/kratos_graphql.html","/posts/kratos_friend_wire.html","/posts/kratos_friend_gorm.html","/posts/kratos_friend_ent.html","/posts/kratos_friend_dtm.html","/posts/kratos_field_mask.html","/posts/kratos_faq.html","/posts/kratos_efk.html","/posts/kratos_cqrs.html","/posts/kratos_cms.html","/posts/kratos_cfg.html","/posts/kratos_casbin.html","/posts/kratos_bazel_build_guide.html","/posts/kratos_auth_authz.html","/posts/kratos_asynq.html","/posts/kratos_api_design_guide.html","/posts/how_to_use_make_golang_app_in_windows.html","/posts/how_to_generate_rand_seed_for_golang.html","/posts/golang_with_bazel.html","/posts/golang_out_param.html","/posts/golang_mongodb_query_examples.html","/posts/golang_module_manage.html","/posts/golang_face_recognition.html","/posts/golang_concurrency_patterns_fanin_fanout.html","/posts/go_webrtc.html","/posts/go_proxy.html","/posts/go_kratos_beginners_guide_implementing_gorm_crud_operations_in_go_kratos_with_go_crud.html","/posts/go_kratos_beginners_guide_implementing_ent_crud_operations_in_go_kratos_with_go_crud.html","/posts/go_inheritance.html","/posts/go_event_loop.html","/posts/go_algorithm_sort.html","/posts/go_algorithm_search.html","/posts/entgo_soft_delete.html","/posts/entgo_code_generate_tools.html","/posts/create_container_images_with_bazel.html","/posts/centos_install_golang.html","/posts/cdc_for_postgresql_using_go_golang.html","/posts/architecture-evolution-core-cms-shop.html","/posts/qt_singleton.html","/posts/qt_qml_date_time_picker.html","/posts/qt_cpp_call_qml_callback.html","/posts/libuv_timer.html","/posts/how_to_compile_cpp_to_wasm.html","/posts/cpp_type_cast_4.html","/posts/cpp_ide.html","/posts/cpp_embed_python_protobuf_sigsegv_error.html","/posts/asio_timer.html","/posts/asio_post_and_dispatch.html","/posts/wsl2_set_proxy.html","/posts/wsl2_reboot.html","/posts/windows_server_deploy_docker.html","/posts/windows_docker_desktop_release_disk.html","/posts/using_pgbouncer_to_improve_performance_and_reduce_the_load_on_postgresql.html","/posts/ubuntu_install_coturn.html","/posts/running_coturn_in_docker_a_step_by_step_guide.html","/posts/postgresql_docker_container_change_timezone.html","/posts/mysql_ibd_to_sql.html","/posts/install_mattermost_using_docker_compose.html","/posts/install_extensions_in_postgres_docker_container.html","/posts/htop_desc.html","/posts/how_to_install_mysql_driver_in_superset_docker_container.html","/posts/how_to_install_gcc_on_ubuntu.html","/posts/how_to_dockerize_a_go_application.html","/posts/how_to_complie_and_install_extension_in_postgresql_containor.html","/posts/docker_release_disk.html","/posts/docker_publish_static_website.html","/posts/docker_prune.html","/posts/docker_postgresql_install_extension.html","/posts/docker_port_bind_forbidden.html","/posts/docker_no_proxy_solution.html","/posts/docker_install_vim.html","/posts/docker_inner_install_software.html","/posts/docker_hub_registry_mirrors.html","/posts/docker_deploy_swagger.html","/posts/docker_deploy_simple_traefik_microservice_gateway.html","/posts/develop_jitsi_meet.html","/posts/develop_docker_deploy.html","/posts/deploy_rust_desk_server.html","/posts/deploy_efk.html","/posts/customer_retention_rate.html","/posts/crontab.html","/posts/clear_kdevtmpfsi_kinsing.html","/posts/clear_docker_junk_file.html","/posts/automated_backups_with_%20cron_and_rclone.html","/posts/my_favorite_top-5_1_flutter_packages_in_2024_to_enhance_apps.html","/posts/how_to_install_flutter_on_macos.html","/posts/flutter_use_sealed_class_made_class_stronger.html","/posts/flutter_source_list.html","/posts/flutter_ohos.html","/posts/flutter_newbie.html","/posts/flutter_getx_is_not_a_good_choose.html","/posts/fix_flutter_ios_build_errors.html","/posts/fix_build_bug_android_studio_upgrade_to_ladybug.html","/posts/exploring_sealed_classes_in_flutter.html","/posts/efficient_communication_between_parent_and_child_widgets_in_flutter.html","/posts/bloc_a_reactive_approach_using_rxdart_streams.html","/posts/cache_pattern.html","/posts/car_drive.html","/posts/im_system_design.html","/posts/gowind_rushwind_isomorphic_architecture.html","/posts/go_rust_hybrid_architecture.html","/posts/cqrs_pattern_with_kafka_streams_part_1.html","/posts/cloud_phone.html","/posts/what_is_roguelike_roguelite.html","/posts/upgrade_unity_project.html","/posts/unity_asset_bundle_file_format.html","/posts/unity-code-and-asset-encryption.html","/posts/the_24_best_roguelikes.html","/posts/spine_downgrading_version.html","/posts/real-time-game-network-protocol-kcp-vs-webrtc-vs-websocket.html","/posts/picross_nonogram.html","/posts/lockstep_and_state_sync.html","/posts/localization_vs_internationalization.html","/posts/how_to_unpack_unitywebdata1_0_in_unity_webgl_games.html","/posts/how_to_install_godot_4_on_a_mac.html","/posts/font_rendering.html","/posts/cocos_creator_problem.html","/posts/cocos2dx_tile_map.html","/posts/types_of_exchanges_stock_options_crypto_and_more.html","/posts/stock.html","/posts/quantitative_trading.html","/posts/ohlc.html","/posts/futures.html","/posts/doris4_quantitative_trading.html","/posts/thingsboard_rule_engine.html","/posts/thingsboard_device_provision.html","/posts/thingsboard_device_credentials.html","/posts/iot_and_homekit.html","/posts/geo_db.html","/posts/gaode_geofence.html","/posts/firefly_roc_rk3588s_pc.html","/posts/traditional-cms-heavy-try-gowind-headless.html","/posts/gowind-unified-paradigm-standardized-admin-api.html","/posts/gowind-headless-golang-enterprise-admin.html","/posts/gowind-cms-core-bff-architecture.html","/posts/gowind-backend-permission-architecture-vue3-react.html","/posts/gowind-admin-vue-crud-best-practice.html","/posts/gowind-admin-kratos-monorepo-lightweight-practice.html","/posts/gowind-admin-go-vue-react-dev-practice.html","/posts/go_wind_data_permission.html","/posts/go_wind_cms_vs_php_java_cms.html","/posts/go_wind_cms_intro.html","/posts/go_wind_cms_headless_architecture_advantages.html","/posts/go_wind_api_aggregator.html","/posts/go_wind_admin_with_protoc_gen_typescript_http.html","/posts/go_wind_admin_wire.html","/posts/go_wind_admin_user_table_evolution.html","/posts/go_wind_admin_upload_file.html","/posts/go_wind_admin_task.html","/posts/go_wind_admin_swagger.html","/posts/go_wind_admin_sse_architecture.html","/posts/go_wind_admin_script_system.html","/posts/go_wind_admin_script_engine.html","/posts/go_wind_admin_redact.html","/posts/go_wind_admin_quick_start_guide_from_environment_setup_to_service_launch_windows_macos_linux_universal.html","/posts/go_wind_admin_plan_billing.html","/posts/go_wind_admin_opa.html","/posts/go_wind_admin_notification_domain.html","/posts/go_wind_admin_multi_tenant_isolation.html","/posts/go_wind_admin_mongodb.html","/posts/go_wind_admin_makefile.html","/posts/go_wind_admin_list_query_rule.html","/posts/go_wind_admin_layer_desigin.html","/posts/go_wind_admin_jwt.html","/posts/go_wind_admin_intro.html","/posts/go_wind_admin_internal_message.html","/posts/go_wind_admin_influxdb.html","/posts/go_wind_admin_in_depth_analysis_of_the_tech_stack_why_choose_the_golang_vue3_combination.html","/posts/go_wind_admin_impl_new_service_with_gorm.html","/posts/go_wind_admin_impl_new_service_with_ent.html","/posts/go_wind_admin_gow.html","/posts/go_wind_admin_frontend_access_control.html","/posts/go_wind_admin_excel_import_export.html","/posts/go_wind_admin_elasticsearch.html","/posts/go_wind_admin_development_environment_preparation.html","/posts/go_wind_admin_deploy_docker_image.html","/posts/go_wind_admin_code_gen.html","/posts/go_wind_admin_clickhouse.html","/posts/go_wind_admin_casbin.html","/posts/go_wind_admin_bootstrap.html","/posts/go_wind_admin_backend_project_struct.html","/posts/go_wind_admin_backend_access_control.html","/posts/go_wind_admin_authentication.html","/posts/go_wind_admin_audit_compliance.html","/posts/go_wind_admin_api_management.html","/posts/go_wind_admin_ai_module.html","/posts/go_wind_admin_access_key.html","/posts/go-wind-uba-user-behavior-full-link-analysis.html","/posts/go-wind-uba-sdk-and-collector.html","/posts/go-wind-uba-olap-sql-deep-dive.html","/posts/go-wind-uba-multi-tenant-security.html","/posts/go-wind-uba-clickhouse-doris-parity.html","/posts/go-wind-uba-architecture-overview.html","/posts/go-wind-trade-overview-and-positioning.html","/posts/go-wind-toolkit-frontend-full-code-generation.html","/posts/go-wind-toolkit-backend-full-code-generation.html","/posts/go-wind-shortplay-rule-based-recommendation-loop.html","/posts/go-wind-shortplay-flutter-immersive-feed.html","/posts/go-wind-shortplay-ent-multi-tenant-isolation.html","/posts/go-wind-shortplay-architecture-deep-dive.html","/posts/go-wind-shop-security-and-production-readiness.html","/posts/go-wind-shop-overview-and-positioning.html","/posts/go-wind-shop-order-timeout.html","/posts/go-wind-shop-internationalization-and-going-global.html","/posts/go-wind-shop-architecture-deep-dive.html","/posts/go-wind-sdp-overview-and-positioning.html","/posts/go-wind-ops-overview-and-positioning.html","/posts/go-wind-ops-multi-replica-coordination.html","/posts/go-wind-ops-architecture-deep-dive.html","/posts/go-wind-oa-workflow-engine.html","/posts/go-wind-mes-overview-and-positioning.html","/posts/go-wind-ledger-balance-consistency.html","/posts/go-wind-kanban-lexorank-realtime.html","/posts/go-wind-iot-overview-and-positioning.html","/posts/go-wind-im-tco-license-vs-cloud.html","/posts/go-wind-im-selection-open-source-vs-cloud.html","/posts/go-wind-im-replace-wecom-private.html","/posts/go-wind-im-quick-private-deploy.html","/posts/go-wind-im-for-agency-delivery.html","/posts/go-wind-im-embed-into-your-app.html","/posts/go-wind-im-devops-into-im.html","/posts/go-wind-im-capability-office.html","/posts/go-wind-im-capability-messaging.html","/posts/go-wind-im-capability-business-ai.html","/posts/go-wind-im-capability-audio-video.html","/posts/go-wind-id-type-int64-finalization.html","/posts/go-wind-iam-unified-auth-center.html","/posts/go-wind-iam-build-or_thirdparty-decision.html","/posts/go-wind-flow-engine-designer.html","/posts/go-wind-erp-consistency-levels.html","/posts/go-wind-crm-overview-and-positioning.html","/posts/go-wind-cms-yjs-collab-backend.html","/posts/go-wind-cms-taro-tech-guide.html","/posts/go-wind-cms-social-distribution-engine.html","/posts/go-wind-cms-search-highlight-suggest-synonym.html","/posts/go-wind-cms-nuxt-tech-guide.html","/posts/go-wind-cms-nl2sql-four-guards.html","/posts/go-wind-cms-nextjs-tech-guide.html","/posts/go-wind-cms-multilevel-review-trail.html","/posts/go-wind-cms-microservice-why-choose-kratos.html","/posts/go-wind-cms-flutter-theme-kernel.html","/posts/go-wind-cms-flutter-tech-guide.html","/posts/go-wind-cdc-overview-and-positioning.html","/posts/go-wind-ai-development-framework-scaffold-value.html","/posts/go-wind-agent-engine-parallel-subgraph-approval.html","/posts/go-wind-admin-three-frontends-one-contract.html","/posts/go-wind-admin-print-designer.html","/posts/go-wind-admin-notify-39-channels.html","/posts/go-wind-admin-local-ollama-pgvector-rag.html","/posts/go-wind-admin-crud-codegen-roi.html","/posts/go-wind-admin-classified-protection-checklist.html","/posts/go-wind-admin-bi-dashboard-designer.html","/posts/go-wind-admin-ai-query-nl2sql.html","/posts/go-wind-admin-ai-infra.html","/posts/go-wind-admin-ai-cli-crud.html","/posts/make_bubble_water.html","/posts/rushwind_shop_buy_path.html","/posts/rushwind_cms_three_service_topology.html","/posts/rushwind_cms_minimal_microservices.html","/posts/rushwind_admin_update_mask.html","/posts/rushwind_admin_tenant_recycle_bin.html","/posts/rushwind_admin_monolith_ladder.html","/posts/rushwind_admin_intro.html","/posts/rushwind_admin_contract_driven.html","/posts/roc_rk3588s_pc_deploy_ai_model.html"]'),Nf=JSON.parse('{"article":{"/":{"path":"/article/","indexes":[1,6,7,8,79,150,160,159,196,208,76,209,210,149,148,195,194,75,215,74,230,229,73,5,158,157,156,214,147,193,192,191,190,189,188,187,186,185,184,183,182,181,180,179,178,177,72,236,207,146,145,71,70,206,69,4,243,205,204,203,202,201,200,199,228,235,242,241,68,67,367,366,365,364,363,362,361,360,359,358,357,356,355,354,353,352,351,350,349,348,347,346,345,344,343,342,341,340,339,338,337,336,335,334,333,332,331,330,329,328,327,326,325,324,323,322,321,320,319,318,317,316,315,314,313,312,311,310,309,308,307,306,305,304,303,302,301,300,144,143,142,141,140,139,138,213,137,299,298,297,296,295,294,293,292,291,290,289,288,287,286,285,284,283,282,281,280,279,278,277,276,275,274,273,272,271,270,269,268,267,266,265,264,263,262,261,260,259,258,257,256,255,254,253,252,136,135,134,133,132,131,251,250,249,248,247,246,245,212,66,155,176,175,130,198,174,227,65,173,64,0,63,226,62,129,172,211,171,170,61,60,240,59,58,57,128,127,126,125,124,123,122,121,120,119,118,117,116,115,114,113,112,111,110,109,108,107,106,105,104,103,102,101,100,99,98,97,96,95,94,93,92,91,90,89,88,87,86,85,84,154,56,225,224,55,368,54,83,53,52,51,50,49,197,169,48,47,234,46,45,44,223,43,42,41,40,168,39,38,37,36,3,2,153,152,151,233,35,34,222,33,32,167,376,375,374,373,372,371,370,31,30,29,28,221,232,27,220,239,238,237,26,244,25,24,23,231,22,21,20,166,218,217,19,165,18,17,16,15,14,13,12,216,11,10,164,9,163,162,161,377,78,77,219,80,81,369,82]}},"timeline":{"/":{"path":"/timeline/","indexes":[355,343,323,318,78,339,212,77,219,367,362,80,363,361,358,81,365,369,374,371,330,326,319,306,337,336,335,334,333,332,331,329,328,327,373,372,370,364,366,359,357,353,351,347,341,338,82,79,360,349,346,344,342,325,324,322,321,320,315,312,311,310,309,304,213,376,375,299,298,296,295,285,271,270,268,264,263,224,317,316,314,313,305,303,302,301,150,222,354,250,345,350,348,308,307,356,340,246,249,248,245,251,247,111,108,86,30,169,352,300,255,253,173,244,236,1,6,7,8,160,159,196,208,76,209,210,149,148,195,75,215,74,230,229,73,5,158,157,156,214,147,193,192,191,190,189,188,187,186,185,184,183,182,181,180,179,178,177,72,207,146,145,71,70,206,69,4,243,205,204,203,202,201,200,199,228,235,242,241,68,67,144,143,142,141,140,139,138,137,297,294,293,292,291,290,289,288,287,286,284,283,282,281,280,279,278,277,276,275,274,273,272,269,267,266,265,262,261,260,259,258,257,256,254,252,136,135,134,133,132,131,66,155,176,175,130,198,174,227,65,64,0,63,226,62,129,172,211,171,170,61,60,240,59,58,57,128,127,126,125,124,123,122,121,120,119,118,117,116,115,114,113,112,110,109,107,106,105,104,103,102,101,100,99,98,97,96,95,94,93,92,91,90,89,88,87,85,84,154,56,225,55,368,54,83,53,52,51,50,49,197,48,47,234,46,45,44,223,43,42,41,40,168,39,38,37,36,3,2,153,152,151,233,35,34,33,32,167,31,29,28,221,232,27,220,239,238,237,26,25,24,23,231,22,21,20,166,218,217,19,165,18,17,16,15,14,13,12,216,11,10,164,9,163,162,161]}}}'),Si=Et(Ff),tc=t=>{const e=Io(),n=xn(),a=Hs();return G(()=>{var l;const o=t??((l=n.value.blog)==null?void 0:l.key)??"";if(!o)return console.warn("useBlogCategory: key not found"),{path:"/",map:{}};if(!(o in Si.value))throw new Error(`useBlogCategory: key ${o} is invalid`);const s=Si.value[o][a.value],i={path:s.path,map:{}};for(const p in s.map){const c=s.map[p];i.map[p]={path:c.path,items:[]};for(const d of c.indexes){const{path:u,meta:g}=An(Yp[d]);i.map[p].items.push({path:u,info:g._blog})}e.value.path===c.path&&(i.currentItems=i.map[p].items)}return i})},Ci=Et(Nf),ec=t=>{const e=xn(),n=Hs();return G(()=>{var i;const a=t??((i=e.value.blog)==null?void 0:i.key)??"";if(!a)return console.warn("useBlogType: key not found"),{path:"/",items:[]};if(!(a in Ci.value))throw new Error(`useBlogType: key ${t} is invalid`);const o=Ci.value[a][n.value],s={path:o.path,items:[]};for(const l of o.indexes){const{path:p,meta:c}=An(Yp[l]);s.items.push({path:p,info:c._blog})}return s})},Kf={class:"article-wrapper"},Hf={key:0},qf=["onClick"],Zf={class:"title"},Uf={class:"article-info"},jf={key:0,class:"author"},$f={key:1,class:"date"},zf={key:2,class:"category"},Qf={key:3,class:"tag"},Jf=["innerHTML"],Go={__name:"ArticleList",props:{items:{type:Array,required:!0},isTimeline:Boolean},setup(t){return(e,n)=>(N(),tt("div",Kf,[t.items.length?wt("",!0):(N(),tt("div",Hf,"Nothing in here.")),(N(!0),tt(bt,null,xe(t.items,({info:a,path:o})=>(N(),tt("article",{key:o,class:"article",onClick:s=>e.$router.push(o)},[nt("header",Zf,mt((t.isTimeline?`${new Date(a.date).toLocaleDateString()}: `:"")+a.title),1),n[0]||(n[0]=nt("hr",null,null,-1)),nt("div",Uf,[a.author?(N(),tt("span",jf,"Author: "+mt(a.author),1)):wt("",!0),a.date&&!t.isTimeline?(N(),tt("span",$f,"Date: "+mt(new Date(a.date).toLocaleDateString()),1)):wt("",!0),a.category?(N(),tt("span",zf,"Category: "+mt(a.category.join(", ")),1)):wt("",!0),a.tag?(N(),tt("span",Qf,"Tag: "+mt(a.tag.join(", ")),1)):wt("",!0)]),a.excerpt?(N(),tt("div",{key:0,class:"excerpt",innerHTML:a.excerpt},null,8,Jf)):wt("",!0)],8,qf))),128))]))}},Xf={class:"page"},Yf={__name:"Article",setup(t){const e=ec("article");return(n,a)=>(N(),yt(Ba,null,{page:kt(()=>[nt("main",Xf,[it(Go,{items:H(e).items},null,8,["items"])])]),_:1}))}},tv={class:"page"},ev={class:"category-wrapper"},nv={class:"category-num"},av={__name:"Category",setup(t){const e=tc("category"),n=Do();return(a,o)=>(N(),yt(Ba,null,{page:kt(()=>[nt("main",tv,[nt("div",ev,[(N(!0),tt(bt,null,xe(H(e).map,({items:s,path:i},l)=>(N(),yt(H(zn),{key:l,to:i,active:H(n)===i,class:"category"},{default:kt(()=>[Ge(mt(l)+" ",1),nt("span",nv,mt(s.length),1)]),_:2},1032,["to","active"]))),128))]),it(Go,{items:H(e).currentItems??[]},null,8,["items"])])]),_:1}))}},ov={class:"page"},sv={class:"tag-wrapper"},rv={class:"tag-num"},iv={__name:"Tag",setup(t){const e=tc("tag"),n=Do();return(a,o)=>(N(),yt(Ba,null,{page:kt(()=>[nt("main",ov,[nt("div",sv,[(N(!0),tt(bt,null,xe(H(e).map,({items:s,path:i},l)=>(N(),yt(H(zn),{key:l,to:i,active:H(n)===i,class:"tag"},{default:kt(()=>[Ge(mt(l)+" ",1),nt("span",rv,mt(s.length),1)]),_:2},1032,["to","active"]))),128))]),it(Go,{items:H(e).currentItems??[]},null,8,["items"])])]),_:1}))}},lv={class:"page"},pv={__name:"Timeline",setup(t){const e=ec("timeline");return(n,a)=>(N(),yt(Ba,null,{page:kt(()=>[nt("main",lv,[a[0]||(a[0]=nt("h1",{class:"timeline-title"},"Timeline",-1)),it(Go,{items:H(e).items,"is-timeline":""},null,8,["items"])])]),_:1}))}},cv=Ve({layouts:{Article:Yf,Category:av,Tag:iv,Timeline:pv}}),dv=Object.freeze(Object.defineProperty({__proto__:null,default:cv},Symbol.toStringTag,{value:"Module"})),za=[l_,B_,H_,Z_,tm,um,vm,km,Rm,Lm,wf,Mf,dv].map(t=>t.default).filter(Boolean),uv=JSON.parse('{"base":"/","lang":"zh-CN","title":"喵个咪的博客","description":"喵个咪的技术博客：分享 Go、Rust、C++、Flutter 等开发实践与踩坑笔记，以及 AI 时代的观察与思考。","head":[["link",{"rel":"icon","href":"/favicon.ico"}]],"locales":{}}');var oa=Et(uv),gv=Mg,_v=()=>{const t=i0({history:gv(ep("/")),routes:[{name:"vuepress-route",path:"/:catchAll(.*)",components:{}}],scrollBehavior:(e,n,a)=>a||(e.hash?{el:e.hash}:{top:0})});return t.beforeResolve(async(e,n)=>{if(e.path!==n.path||n===He){const a=An(e.fullPath);if(a.path!==e.fullPath)return a.path;const o=await a.loader();e.meta={...a.meta,_pageChunk:o}}else e.path===n.path&&(e.meta=n.meta)}),t},mv=t=>{t.component("ClientOnly",qs),t.component("Content",Zs),t.component("RouteLink",zn)},hv=(t,e,n)=>{const a=G(()=>e.currentRoute.value.path),o=ll((T,I)=>({get(){return T(),e.currentRoute.value.meta._pageChunk},set(y){e.currentRoute.value.meta._pageChunk=y,I()}})),s=G(()=>un.resolveLayouts(n)),i=G(()=>un.resolveRouteLocale(oa.value.locales,a.value)),l=G(()=>un.resolveSiteLocaleData(oa.value,i.value)),p=G(()=>o.value.comp),c=G(()=>o.value.data),d=G(()=>c.value.frontmatter),u=G(()=>un.resolvePageHeadTitle(c.value,l.value)),g=G(()=>un.resolvePageHead(u.value,d.value,l.value)),m=G(()=>un.resolvePageLang(c.value,l.value)),v=G(()=>un.resolvePageLayout(c.value,s.value)),b={layouts:s,pageData:c,pageComponent:p,pageFrontmatter:d,pageHead:g,pageHeadTitle:u,pageLang:m,pageLayout:v,redirects:Es,routeLocale:i,routePath:a,routes:Vn,siteData:oa,siteLocaleData:l};return t.provide(Ns,b),Object.defineProperties(t.config.globalProperties,{$frontmatter:{get:()=>d.value},$head:{get:()=>g.value},$headTitle:{get:()=>u.value},$lang:{get:()=>m.value},$page:{get:()=>c.value},$routeLocale:{get:()=>i.value},$site:{get:()=>oa.value},$siteLocale:{get:()=>l.value},$withBase:{get:()=>Us}}),b},fv=([t,e,n=""])=>{const a=Object.entries(e).map(([l,p])=>Te(p)?`[${l}=${JSON.stringify(p)}]`:p?`[${l}]`:"").join(""),o=`head > ${t}${a}`;return Array.from(document.querySelectorAll(o)).find(l=>l.innerText===n)??null},vv=([t,e,n])=>{if(!Te(t))return null;const a=document.createElement(t);return Vs(e)&&Object.entries(e).forEach(([o,s])=>{Te(s)?a.setAttribute(o,s):s&&a.setAttribute(o,"")}),Te(n)&&a.appendChild(document.createTextNode(n)),a},bv=()=>{const t=p0(),e=Ks();let n=[];const a=()=>{t.value.forEach(i=>{const l=fv(i);l&&n.push(l)})},o=()=>{const i=[];return t.value.forEach(l=>{const p=vv(l);p&&i.push(p)}),i},s=()=>{document.documentElement.lang=e.value;const i=o();n.forEach((l,p)=>{const c=i.findIndex(d=>l.isEqualNode(d));c===-1?(l.remove(),delete n[p]):i.splice(c,1)}),i.forEach(l=>document.head.appendChild(l)),n=[...n.filter(l=>!!l),...i]};sn(g0,s),re(()=>{a(),Yt(t,s,{immediate:!1})})},Ev=Wu,kv=async()=>{var n;const t=Ev({name:"Vuepress",setup(){var s;bv();for(const i of za)(s=i.setup)==null||s.call(i);const a=za.flatMap(({rootComponents:i=[]})=>i.map(l=>Q(l))),o=c0();return()=>[Q(o.value),a]}}),e=_v();mv(t),hv(t,e,za);for(const a of za)await((n=a.enhance)==null?void 0:n.call(a,{app:t,router:e,siteData:oa}));return t.use(e),{app:t,router:e}};kv().then(({app:t,router:e})=>{e.isReady().then(()=>{t.mount("#app")})});export{Oo as _,nt as a,it as b,tt as c,kv as createVueApp,Qd as d,Ge as e,r as f,N as o,xl as r,kt as w};
