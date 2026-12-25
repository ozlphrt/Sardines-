(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function j0(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var X0={exports:{}},nu={},q0={exports:{}},je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qa=Symbol.for("react.element"),l_=Symbol.for("react.portal"),c_=Symbol.for("react.fragment"),u_=Symbol.for("react.strict_mode"),h_=Symbol.for("react.profiler"),d_=Symbol.for("react.provider"),f_=Symbol.for("react.context"),p_=Symbol.for("react.forward_ref"),m_=Symbol.for("react.suspense"),g_=Symbol.for("react.memo"),v_=Symbol.for("react.lazy"),Pp=Symbol.iterator;function x_(n){return n===null||typeof n!="object"?null:(n=Pp&&n[Pp]||n["@@iterator"],typeof n=="function"?n:null)}var Y0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},K0=Object.assign,$0={};function Oo(n,e,t){this.props=n,this.context=e,this.refs=$0,this.updater=t||Y0}Oo.prototype.isReactComponent={};Oo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Oo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Z0(){}Z0.prototype=Oo.prototype;function sf(n,e,t){this.props=n,this.context=e,this.refs=$0,this.updater=t||Y0}var of=sf.prototype=new Z0;of.constructor=sf;K0(of,Oo.prototype);of.isPureReactComponent=!0;var Lp=Array.isArray,Q0=Object.prototype.hasOwnProperty,af={current:null},J0={key:!0,ref:!0,__self:!0,__source:!0};function ev(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Q0.call(e,i)&&!J0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Qa,type:n,key:s,ref:o,props:r,_owner:af.current}}function y_(n,e){return{$$typeof:Qa,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function lf(n){return typeof n=="object"&&n!==null&&n.$$typeof===Qa}function __(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Ip=/\/+/g;function Ru(n,e){return typeof n=="object"&&n!==null&&n.key!=null?__(""+n.key):e.toString(36)}function lc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case Qa:case l_:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Ru(o,0):i,Lp(r)?(t="",n!=null&&(t=n.replace(Ip,"$&/")+"/"),lc(r,e,t,"",function(c){return c})):r!=null&&(lf(r)&&(r=y_(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Ip,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Lp(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Ru(s,a);o+=lc(s,e,t,l,r)}else if(l=x_(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Ru(s,a++),o+=lc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function al(n,e,t){if(n==null)return n;var i=[],r=0;return lc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function S_(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var bn={current:null},cc={transition:null},M_={ReactCurrentDispatcher:bn,ReactCurrentBatchConfig:cc,ReactCurrentOwner:af};function tv(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:al,forEach:function(n,e,t){al(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return al(n,function(){e++}),e},toArray:function(n){return al(n,function(e){return e})||[]},only:function(n){if(!lf(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};je.Component=Oo;je.Fragment=c_;je.Profiler=h_;je.PureComponent=sf;je.StrictMode=u_;je.Suspense=m_;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=M_;je.act=tv;je.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=K0({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=af.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Q0.call(e,l)&&!J0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Qa,type:n.type,key:r,ref:s,props:i,_owner:o}};je.createContext=function(n){return n={$$typeof:f_,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:d_,_context:n},n.Consumer=n};je.createElement=ev;je.createFactory=function(n){var e=ev.bind(null,n);return e.type=n,e};je.createRef=function(){return{current:null}};je.forwardRef=function(n){return{$$typeof:p_,render:n}};je.isValidElement=lf;je.lazy=function(n){return{$$typeof:v_,_payload:{_status:-1,_result:n},_init:S_}};je.memo=function(n,e){return{$$typeof:g_,type:n,compare:e===void 0?null:e}};je.startTransition=function(n){var e=cc.transition;cc.transition={};try{n()}finally{cc.transition=e}};je.unstable_act=tv;je.useCallback=function(n,e){return bn.current.useCallback(n,e)};je.useContext=function(n){return bn.current.useContext(n)};je.useDebugValue=function(){};je.useDeferredValue=function(n){return bn.current.useDeferredValue(n)};je.useEffect=function(n,e){return bn.current.useEffect(n,e)};je.useId=function(){return bn.current.useId()};je.useImperativeHandle=function(n,e,t){return bn.current.useImperativeHandle(n,e,t)};je.useInsertionEffect=function(n,e){return bn.current.useInsertionEffect(n,e)};je.useLayoutEffect=function(n,e){return bn.current.useLayoutEffect(n,e)};je.useMemo=function(n,e){return bn.current.useMemo(n,e)};je.useReducer=function(n,e,t){return bn.current.useReducer(n,e,t)};je.useRef=function(n){return bn.current.useRef(n)};je.useState=function(n){return bn.current.useState(n)};je.useSyncExternalStore=function(n,e,t){return bn.current.useSyncExternalStore(n,e,t)};je.useTransition=function(){return bn.current.useTransition()};je.version="18.3.1";q0.exports=je;var At=q0.exports;const nv=j0(At);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w_=At,b_=Symbol.for("react.element"),E_=Symbol.for("react.fragment"),T_=Object.prototype.hasOwnProperty,A_=w_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,C_={key:!0,ref:!0,__self:!0,__source:!0};function iv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)T_.call(e,i)&&!C_.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:b_,type:n,key:s,ref:o,props:r,_owner:A_.current}}nu.Fragment=E_;nu.jsx=iv;nu.jsxs=iv;X0.exports=nu;var A=X0.exports,Yh={},rv={exports:{}},Wn={},sv={exports:{}},ov={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,G){var z=B.length;B.push(G);e:for(;0<z;){var D=z-1>>>1,H=B[D];if(0<r(H,G))B[D]=G,B[z]=H,z=D;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var G=B[0],z=B.pop();if(z!==G){B[0]=z;e:for(var D=0,H=B.length,he=H>>>1;D<he;){var de=2*(D+1)-1,fe=B[de],ye=de+1,Re=B[ye];if(0>r(fe,z))ye<H&&0>r(Re,fe)?(B[D]=Re,B[ye]=z,D=ye):(B[D]=fe,B[de]=z,D=de);else if(ye<H&&0>r(Re,z))B[D]=Re,B[ye]=z,D=ye;else break e}}return G}function r(B,G){var z=B.sortIndex-G.sortIndex;return z!==0?z:B.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,d=null,f=3,p=!1,g=!1,x=!1,m=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(B){for(var G=t(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=B)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=t(c)}}function _(B){if(x=!1,y(B),!g)if(t(l)!==null)g=!0,q(S);else{var G=t(c);G!==null&&K(_,G.startTime-B)}}function S(B,G){g=!1,x&&(x=!1,h(P),P=-1),p=!0;var z=f;try{for(y(G),d=t(l);d!==null&&(!(d.expirationTime>G)||B&&!U());){var D=d.callback;if(typeof D=="function"){d.callback=null,f=d.priorityLevel;var H=D(d.expirationTime<=G);G=n.unstable_now(),typeof H=="function"?d.callback=H:d===t(l)&&i(l),y(G)}else i(l);d=t(l)}if(d!==null)var he=!0;else{var de=t(c);de!==null&&K(_,de.startTime-G),he=!1}return he}finally{d=null,f=z,p=!1}}var b=!1,w=null,P=-1,M=5,E=-1;function U(){return!(n.unstable_now()-E<M)}function O(){if(w!==null){var B=n.unstable_now();E=B;var G=!0;try{G=w(!0,B)}finally{G?j():(b=!1,w=null)}}else b=!1}var j;if(typeof v=="function")j=function(){v(O)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,k=I.port2;I.port1.onmessage=O,j=function(){k.postMessage(null)}}else j=function(){m(O,0)};function q(B){w=B,b||(b=!0,j())}function K(B,G){P=m(function(){B(n.unstable_now())},G)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,q(S))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var z=f;f=G;try{return B()}finally{f=z}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var z=f;f=B;try{return G()}finally{f=z}},n.unstable_scheduleCallback=function(B,G,z){var D=n.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?D+z:D):z=D,B){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=z+H,B={id:u++,callback:G,priorityLevel:B,startTime:z,expirationTime:H,sortIndex:-1},z>D?(B.sortIndex=z,e(c,B),t(l)===null&&B===t(c)&&(x?(h(P),P=-1):x=!0,K(_,z-D))):(B.sortIndex=H,e(l,B),g||p||(g=!0,q(S))),B},n.unstable_shouldYield=U,n.unstable_wrapCallback=function(B){var G=f;return function(){var z=f;f=G;try{return B.apply(this,arguments)}finally{f=z}}}})(ov);sv.exports=ov;var R_=sv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P_=At,Gn=R_;function ie(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var av=new Set,Pa={};function ws(n,e){yo(n,e),yo(n+"Capture",e)}function yo(n,e){for(Pa[n]=e,n=0;n<e.length;n++)av.add(e[n])}var rr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Kh=Object.prototype.hasOwnProperty,L_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Np={},Dp={};function I_(n){return Kh.call(Dp,n)?!0:Kh.call(Np,n)?!1:L_.test(n)?Dp[n]=!0:(Np[n]=!0,!1)}function N_(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function D_(n,e,t,i){if(e===null||typeof e>"u"||N_(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function En(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var nn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){nn[n]=new En(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];nn[e]=new En(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){nn[n]=new En(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){nn[n]=new En(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){nn[n]=new En(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){nn[n]=new En(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){nn[n]=new En(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){nn[n]=new En(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){nn[n]=new En(n,5,!1,n.toLowerCase(),null,!1,!1)});var cf=/[\-:]([a-z])/g;function uf(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(cf,uf);nn[e]=new En(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(cf,uf);nn[e]=new En(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(cf,uf);nn[e]=new En(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){nn[n]=new En(n,1,!1,n.toLowerCase(),null,!1,!1)});nn.xlinkHref=new En("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){nn[n]=new En(n,1,!1,n.toLowerCase(),null,!0,!0)});function hf(n,e,t,i){var r=nn.hasOwnProperty(e)?nn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(D_(e,t,r,i)&&(t=null),i||r===null?I_(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var lr=P_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ll=Symbol.for("react.element"),qs=Symbol.for("react.portal"),Ys=Symbol.for("react.fragment"),df=Symbol.for("react.strict_mode"),$h=Symbol.for("react.profiler"),lv=Symbol.for("react.provider"),cv=Symbol.for("react.context"),ff=Symbol.for("react.forward_ref"),Zh=Symbol.for("react.suspense"),Qh=Symbol.for("react.suspense_list"),pf=Symbol.for("react.memo"),vr=Symbol.for("react.lazy"),uv=Symbol.for("react.offscreen"),Fp=Symbol.iterator;function Ko(n){return n===null||typeof n!="object"?null:(n=Fp&&n[Fp]||n["@@iterator"],typeof n=="function"?n:null)}var Mt=Object.assign,Pu;function fa(n){if(Pu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Pu=e&&e[1]||""}return`
`+Pu+n}var Lu=!1;function Iu(n,e){if(!n||Lu)return"";Lu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Lu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?fa(n):""}function F_(n){switch(n.tag){case 5:return fa(n.type);case 16:return fa("Lazy");case 13:return fa("Suspense");case 19:return fa("SuspenseList");case 0:case 2:case 15:return n=Iu(n.type,!1),n;case 11:return n=Iu(n.type.render,!1),n;case 1:return n=Iu(n.type,!0),n;default:return""}}function Jh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ys:return"Fragment";case qs:return"Portal";case $h:return"Profiler";case df:return"StrictMode";case Zh:return"Suspense";case Qh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case cv:return(n.displayName||"Context")+".Consumer";case lv:return(n._context.displayName||"Context")+".Provider";case ff:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pf:return e=n.displayName||null,e!==null?e:Jh(n.type)||"Memo";case vr:e=n._payload,n=n._init;try{return Jh(n(e))}catch{}}return null}function U_(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Jh(e);case 8:return e===df?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Br(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function hv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function k_(n){var e=hv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function cl(n){n._valueTracker||(n._valueTracker=k_(n))}function dv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=hv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Mc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ed(n,e){var t=e.checked;return Mt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Up(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Br(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function fv(n,e){e=e.checked,e!=null&&hf(n,"checked",e,!1)}function td(n,e){fv(n,e);var t=Br(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?nd(n,e.type,t):e.hasOwnProperty("defaultValue")&&nd(n,e.type,Br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function kp(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function nd(n,e,t){(e!=="number"||Mc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pa=Array.isArray;function lo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Br(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function id(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));return Mt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Op(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ie(92));if(pa(t)){if(1<t.length)throw Error(ie(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Br(t)}}function pv(n,e){var t=Br(e.value),i=Br(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Bp(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function mv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function rd(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?mv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ul,gv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(ul=ul||document.createElement("div"),ul.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ul.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function La(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ya={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},O_=["Webkit","ms","Moz","O"];Object.keys(ya).forEach(function(n){O_.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ya[e]=ya[n]})});function vv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ya.hasOwnProperty(n)&&ya[n]?(""+e).trim():e+"px"}function xv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=vv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var B_=Mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function sd(n,e){if(e){if(B_[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ie(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))}}function od(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ad=null;function mf(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ld=null,co=null,uo=null;function zp(n){if(n=tl(n)){if(typeof ld!="function")throw Error(ie(280));var e=n.stateNode;e&&(e=au(e),ld(n.stateNode,n.type,e))}}function yv(n){co?uo?uo.push(n):uo=[n]:co=n}function _v(){if(co){var n=co,e=uo;if(uo=co=null,zp(n),e)for(n=0;n<e.length;n++)zp(e[n])}}function Sv(n,e){return n(e)}function Mv(){}var Nu=!1;function wv(n,e,t){if(Nu)return n(e,t);Nu=!0;try{return Sv(n,e,t)}finally{Nu=!1,(co!==null||uo!==null)&&(Mv(),_v())}}function Ia(n,e){var t=n.stateNode;if(t===null)return null;var i=au(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ie(231,e,typeof t));return t}var cd=!1;if(rr)try{var $o={};Object.defineProperty($o,"passive",{get:function(){cd=!0}}),window.addEventListener("test",$o,$o),window.removeEventListener("test",$o,$o)}catch{cd=!1}function z_(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var _a=!1,wc=null,bc=!1,ud=null,V_={onError:function(n){_a=!0,wc=n}};function H_(n,e,t,i,r,s,o,a,l){_a=!1,wc=null,z_.apply(V_,arguments)}function G_(n,e,t,i,r,s,o,a,l){if(H_.apply(this,arguments),_a){if(_a){var c=wc;_a=!1,wc=null}else throw Error(ie(198));bc||(bc=!0,ud=c)}}function bs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function bv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Vp(n){if(bs(n)!==n)throw Error(ie(188))}function W_(n){var e=n.alternate;if(!e){if(e=bs(n),e===null)throw Error(ie(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Vp(r),n;if(s===i)return Vp(r),e;s=s.sibling}throw Error(ie(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(ie(189))}}if(t.alternate!==i)throw Error(ie(190))}if(t.tag!==3)throw Error(ie(188));return t.stateNode.current===t?n:e}function Ev(n){return n=W_(n),n!==null?Tv(n):null}function Tv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Tv(n);if(e!==null)return e;n=n.sibling}return null}var Av=Gn.unstable_scheduleCallback,Hp=Gn.unstable_cancelCallback,j_=Gn.unstable_shouldYield,X_=Gn.unstable_requestPaint,Lt=Gn.unstable_now,q_=Gn.unstable_getCurrentPriorityLevel,gf=Gn.unstable_ImmediatePriority,Cv=Gn.unstable_UserBlockingPriority,Ec=Gn.unstable_NormalPriority,Y_=Gn.unstable_LowPriority,Rv=Gn.unstable_IdlePriority,iu=null,Pi=null;function K_(n){if(Pi&&typeof Pi.onCommitFiberRoot=="function")try{Pi.onCommitFiberRoot(iu,n,void 0,(n.current.flags&128)===128)}catch{}}var yi=Math.clz32?Math.clz32:Q_,$_=Math.log,Z_=Math.LN2;function Q_(n){return n>>>=0,n===0?32:31-($_(n)/Z_|0)|0}var hl=64,dl=4194304;function ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Tc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=t&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-yi(e),r=1<<t,i|=n[t],e&=~r;return i}function J_(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-yi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=J_(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function hd(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Pv(){var n=hl;return hl<<=1,!(hl&4194240)&&(hl=64),n}function Du(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ja(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-yi(e),n[e]=t}function tS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-yi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function vf(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-yi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var st=0;function Lv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Iv,xf,Nv,Dv,Fv,dd=!1,fl=[],Rr=null,Pr=null,Lr=null,Na=new Map,Da=new Map,_r=[],nS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gp(n,e){switch(n){case"focusin":case"focusout":Rr=null;break;case"dragenter":case"dragleave":Pr=null;break;case"mouseover":case"mouseout":Lr=null;break;case"pointerover":case"pointerout":Na.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Da.delete(e.pointerId)}}function Zo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=tl(e),e!==null&&xf(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function iS(n,e,t,i,r){switch(e){case"focusin":return Rr=Zo(Rr,n,e,t,i,r),!0;case"dragenter":return Pr=Zo(Pr,n,e,t,i,r),!0;case"mouseover":return Lr=Zo(Lr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Na.set(s,Zo(Na.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Da.set(s,Zo(Da.get(s)||null,n,e,t,i,r)),!0}return!1}function Uv(n){var e=as(n.target);if(e!==null){var t=bs(e);if(t!==null){if(e=t.tag,e===13){if(e=bv(t),e!==null){n.blockedOn=e,Fv(n.priority,function(){Nv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function uc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=fd(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);ad=i,t.target.dispatchEvent(i),ad=null}else return e=tl(t),e!==null&&xf(e),n.blockedOn=t,!1;e.shift()}return!0}function Wp(n,e,t){uc(n)&&t.delete(e)}function rS(){dd=!1,Rr!==null&&uc(Rr)&&(Rr=null),Pr!==null&&uc(Pr)&&(Pr=null),Lr!==null&&uc(Lr)&&(Lr=null),Na.forEach(Wp),Da.forEach(Wp)}function Qo(n,e){n.blockedOn===e&&(n.blockedOn=null,dd||(dd=!0,Gn.unstable_scheduleCallback(Gn.unstable_NormalPriority,rS)))}function Fa(n){function e(r){return Qo(r,n)}if(0<fl.length){Qo(fl[0],n);for(var t=1;t<fl.length;t++){var i=fl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Rr!==null&&Qo(Rr,n),Pr!==null&&Qo(Pr,n),Lr!==null&&Qo(Lr,n),Na.forEach(e),Da.forEach(e),t=0;t<_r.length;t++)i=_r[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<_r.length&&(t=_r[0],t.blockedOn===null);)Uv(t),t.blockedOn===null&&_r.shift()}var ho=lr.ReactCurrentBatchConfig,Ac=!0;function sS(n,e,t,i){var r=st,s=ho.transition;ho.transition=null;try{st=1,yf(n,e,t,i)}finally{st=r,ho.transition=s}}function oS(n,e,t,i){var r=st,s=ho.transition;ho.transition=null;try{st=4,yf(n,e,t,i)}finally{st=r,ho.transition=s}}function yf(n,e,t,i){if(Ac){var r=fd(n,e,t,i);if(r===null)Wu(n,e,i,Cc,t),Gp(n,i);else if(iS(r,n,e,t,i))i.stopPropagation();else if(Gp(n,i),e&4&&-1<nS.indexOf(n)){for(;r!==null;){var s=tl(r);if(s!==null&&Iv(s),s=fd(n,e,t,i),s===null&&Wu(n,e,i,Cc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Wu(n,e,i,null,t)}}var Cc=null;function fd(n,e,t,i){if(Cc=null,n=mf(i),n=as(n),n!==null)if(e=bs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=bv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Cc=n,null}function kv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(q_()){case gf:return 1;case Cv:return 4;case Ec:case Y_:return 16;case Rv:return 536870912;default:return 16}default:return 16}}var wr=null,_f=null,hc=null;function Ov(){if(hc)return hc;var n,e=_f,t=e.length,i,r="value"in wr?wr.value:wr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return hc=r.slice(n,1<i?1-i:void 0)}function dc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function pl(){return!0}function jp(){return!1}function jn(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?pl:jp,this.isPropagationStopped=jp,this}return Mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),e}var Bo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=jn(Bo),el=Mt({},Bo,{view:0,detail:0}),aS=jn(el),Fu,Uu,Jo,ru=Mt({},el,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mf,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Jo&&(Jo&&n.type==="mousemove"?(Fu=n.screenX-Jo.screenX,Uu=n.screenY-Jo.screenY):Uu=Fu=0,Jo=n),Fu)},movementY:function(n){return"movementY"in n?n.movementY:Uu}}),Xp=jn(ru),lS=Mt({},ru,{dataTransfer:0}),cS=jn(lS),uS=Mt({},el,{relatedTarget:0}),ku=jn(uS),hS=Mt({},Bo,{animationName:0,elapsedTime:0,pseudoElement:0}),dS=jn(hS),fS=Mt({},Bo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),pS=jn(fS),mS=Mt({},Bo,{data:0}),qp=jn(mS),gS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=xS[n])?!!e[n]:!1}function Mf(){return yS}var _S=Mt({},el,{key:function(n){if(n.key){var e=gS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=dc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?vS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mf,charCode:function(n){return n.type==="keypress"?dc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?dc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),SS=jn(_S),MS=Mt({},ru,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=jn(MS),wS=Mt({},el,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mf}),bS=jn(wS),ES=Mt({},Bo,{propertyName:0,elapsedTime:0,pseudoElement:0}),TS=jn(ES),AS=Mt({},ru,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),CS=jn(AS),RS=[9,13,27,32],wf=rr&&"CompositionEvent"in window,Sa=null;rr&&"documentMode"in document&&(Sa=document.documentMode);var PS=rr&&"TextEvent"in window&&!Sa,Bv=rr&&(!wf||Sa&&8<Sa&&11>=Sa),Kp=String.fromCharCode(32),$p=!1;function zv(n,e){switch(n){case"keyup":return RS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ks=!1;function LS(n,e){switch(n){case"compositionend":return Vv(e);case"keypress":return e.which!==32?null:($p=!0,Kp);case"textInput":return n=e.data,n===Kp&&$p?null:n;default:return null}}function IS(n,e){if(Ks)return n==="compositionend"||!wf&&zv(n,e)?(n=Ov(),hc=_f=wr=null,Ks=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Bv&&e.locale!=="ko"?null:e.data;default:return null}}var NS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!NS[n.type]:e==="textarea"}function Hv(n,e,t,i){yv(i),e=Rc(e,"onChange"),0<e.length&&(t=new Sf("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Ma=null,Ua=null;function DS(n){Jv(n,0)}function su(n){var e=Qs(n);if(dv(e))return n}function FS(n,e){if(n==="change")return e}var Gv=!1;if(rr){var Ou;if(rr){var Bu="oninput"in document;if(!Bu){var Qp=document.createElement("div");Qp.setAttribute("oninput","return;"),Bu=typeof Qp.oninput=="function"}Ou=Bu}else Ou=!1;Gv=Ou&&(!document.documentMode||9<document.documentMode)}function Jp(){Ma&&(Ma.detachEvent("onpropertychange",Wv),Ua=Ma=null)}function Wv(n){if(n.propertyName==="value"&&su(Ua)){var e=[];Hv(e,Ua,n,mf(n)),wv(DS,e)}}function US(n,e,t){n==="focusin"?(Jp(),Ma=e,Ua=t,Ma.attachEvent("onpropertychange",Wv)):n==="focusout"&&Jp()}function kS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return su(Ua)}function OS(n,e){if(n==="click")return su(e)}function BS(n,e){if(n==="input"||n==="change")return su(e)}function zS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var wi=typeof Object.is=="function"?Object.is:zS;function ka(n,e){if(wi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Kh.call(e,r)||!wi(n[r],e[r]))return!1}return!0}function em(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function tm(n,e){var t=em(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=em(t)}}function jv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?jv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Xv(){for(var n=window,e=Mc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Mc(n.document)}return e}function bf(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function VS(n){var e=Xv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&jv(t.ownerDocument.documentElement,t)){if(i!==null&&bf(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=tm(t,s);var o=tm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var HS=rr&&"documentMode"in document&&11>=document.documentMode,$s=null,pd=null,wa=null,md=!1;function nm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;md||$s==null||$s!==Mc(i)||(i=$s,"selectionStart"in i&&bf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wa&&ka(wa,i)||(wa=i,i=Rc(pd,"onSelect"),0<i.length&&(e=new Sf("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=$s)))}function ml(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Zs={animationend:ml("Animation","AnimationEnd"),animationiteration:ml("Animation","AnimationIteration"),animationstart:ml("Animation","AnimationStart"),transitionend:ml("Transition","TransitionEnd")},zu={},qv={};rr&&(qv=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function ou(n){if(zu[n])return zu[n];if(!Zs[n])return n;var e=Zs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in qv)return zu[n]=e[t];return n}var Yv=ou("animationend"),Kv=ou("animationiteration"),$v=ou("animationstart"),Zv=ou("transitionend"),Qv=new Map,im="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Hr(n,e){Qv.set(n,e),ws(e,[n])}for(var Vu=0;Vu<im.length;Vu++){var Hu=im[Vu],GS=Hu.toLowerCase(),WS=Hu[0].toUpperCase()+Hu.slice(1);Hr(GS,"on"+WS)}Hr(Yv,"onAnimationEnd");Hr(Kv,"onAnimationIteration");Hr($v,"onAnimationStart");Hr("dblclick","onDoubleClick");Hr("focusin","onFocus");Hr("focusout","onBlur");Hr(Zv,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function rm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,G_(i,e,void 0,n),n.currentTarget=null}function Jv(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;rm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;rm(r,a,c),s=l}}}if(bc)throw n=ud,bc=!1,ud=null,n}function pt(n,e){var t=e[_d];t===void 0&&(t=e[_d]=new Set);var i=n+"__bubble";t.has(i)||(ex(e,n,2,!1),t.add(i))}function Gu(n,e,t){var i=0;e&&(i|=4),ex(t,n,i,e)}var gl="_reactListening"+Math.random().toString(36).slice(2);function Oa(n){if(!n[gl]){n[gl]=!0,av.forEach(function(t){t!=="selectionchange"&&(jS.has(t)||Gu(t,!1,n),Gu(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[gl]||(e[gl]=!0,Gu("selectionchange",!1,e))}}function ex(n,e,t,i){switch(kv(e)){case 1:var r=sS;break;case 4:r=oS;break;default:r=yf}t=r.bind(null,e,t,n),r=void 0,!cd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Wu(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=as(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}wv(function(){var c=s,u=mf(t),d=[];e:{var f=Qv.get(n);if(f!==void 0){var p=Sf,g=n;switch(n){case"keypress":if(dc(t)===0)break e;case"keydown":case"keyup":p=SS;break;case"focusin":g="focus",p=ku;break;case"focusout":g="blur",p=ku;break;case"beforeblur":case"afterblur":p=ku;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=cS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=bS;break;case Yv:case Kv:case $v:p=dS;break;case Zv:p=TS;break;case"scroll":p=aS;break;case"wheel":p=CS;break;case"copy":case"cut":case"paste":p=pS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Yp}var x=(e&4)!==0,m=!x&&n==="scroll",h=x?f!==null?f+"Capture":null:f;x=[];for(var v=c,y;v!==null;){y=v;var _=y.stateNode;if(y.tag===5&&_!==null&&(y=_,h!==null&&(_=Ia(v,h),_!=null&&x.push(Ba(v,_,y)))),m)break;v=v.return}0<x.length&&(f=new p(f,g,null,t,u),d.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",f&&t!==ad&&(g=t.relatedTarget||t.fromElement)&&(as(g)||g[sr]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=c,g=g?as(g):null,g!==null&&(m=bs(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(x=Xp,_="onMouseLeave",h="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(x=Yp,_="onPointerLeave",h="onPointerEnter",v="pointer"),m=p==null?f:Qs(p),y=g==null?f:Qs(g),f=new x(_,v+"leave",p,t,u),f.target=m,f.relatedTarget=y,_=null,as(u)===c&&(x=new x(h,v+"enter",g,t,u),x.target=y,x.relatedTarget=m,_=x),m=_,p&&g)t:{for(x=p,h=g,v=0,y=x;y;y=Es(y))v++;for(y=0,_=h;_;_=Es(_))y++;for(;0<v-y;)x=Es(x),v--;for(;0<y-v;)h=Es(h),y--;for(;v--;){if(x===h||h!==null&&x===h.alternate)break t;x=Es(x),h=Es(h)}x=null}else x=null;p!==null&&sm(d,f,p,x,!1),g!==null&&m!==null&&sm(d,m,g,x,!0)}}e:{if(f=c?Qs(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var S=FS;else if(Zp(f))if(Gv)S=BS;else{S=kS;var b=US}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(S=OS);if(S&&(S=S(n,c))){Hv(d,S,t,u);break e}b&&b(n,f,c),n==="focusout"&&(b=f._wrapperState)&&b.controlled&&f.type==="number"&&nd(f,"number",f.value)}switch(b=c?Qs(c):window,n){case"focusin":(Zp(b)||b.contentEditable==="true")&&($s=b,pd=c,wa=null);break;case"focusout":wa=pd=$s=null;break;case"mousedown":md=!0;break;case"contextmenu":case"mouseup":case"dragend":md=!1,nm(d,t,u);break;case"selectionchange":if(HS)break;case"keydown":case"keyup":nm(d,t,u)}var w;if(wf)e:{switch(n){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Ks?zv(n,t)&&(P="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(P="onCompositionStart");P&&(Bv&&t.locale!=="ko"&&(Ks||P!=="onCompositionStart"?P==="onCompositionEnd"&&Ks&&(w=Ov()):(wr=u,_f="value"in wr?wr.value:wr.textContent,Ks=!0)),b=Rc(c,P),0<b.length&&(P=new qp(P,n,null,t,u),d.push({event:P,listeners:b}),w?P.data=w:(w=Vv(t),w!==null&&(P.data=w)))),(w=PS?LS(n,t):IS(n,t))&&(c=Rc(c,"onBeforeInput"),0<c.length&&(u=new qp("onBeforeInput","beforeinput",null,t,u),d.push({event:u,listeners:c}),u.data=w))}Jv(d,e)})}function Ba(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Rc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ia(n,t),s!=null&&i.unshift(Ba(n,s,r)),s=Ia(n,e),s!=null&&i.push(Ba(n,s,r))),n=n.return}return i}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function sm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ia(t,s),l!=null&&o.unshift(Ba(t,l,a))):r||(l=Ia(t,s),l!=null&&o.push(Ba(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var XS=/\r\n?/g,qS=/\u0000|\uFFFD/g;function om(n){return(typeof n=="string"?n:""+n).replace(XS,`
`).replace(qS,"")}function vl(n,e,t){if(e=om(e),om(n)!==e&&t)throw Error(ie(425))}function Pc(){}var gd=null,vd=null;function xd(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var yd=typeof setTimeout=="function"?setTimeout:void 0,YS=typeof clearTimeout=="function"?clearTimeout:void 0,am=typeof Promise=="function"?Promise:void 0,KS=typeof queueMicrotask=="function"?queueMicrotask:typeof am<"u"?function(n){return am.resolve(null).then(n).catch($S)}:yd;function $S(n){setTimeout(function(){throw n})}function ju(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Fa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Fa(e)}function Ir(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function lm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var zo=Math.random().toString(36).slice(2),Ci="__reactFiber$"+zo,za="__reactProps$"+zo,sr="__reactContainer$"+zo,_d="__reactEvents$"+zo,ZS="__reactListeners$"+zo,QS="__reactHandles$"+zo;function as(n){var e=n[Ci];if(e)return e;for(var t=n.parentNode;t;){if(e=t[sr]||t[Ci]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=lm(n);n!==null;){if(t=n[Ci])return t;n=lm(n)}return e}n=t,t=n.parentNode}return null}function tl(n){return n=n[Ci]||n[sr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Qs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ie(33))}function au(n){return n[za]||null}var Sd=[],Js=-1;function Gr(n){return{current:n}}function gt(n){0>Js||(n.current=Sd[Js],Sd[Js]=null,Js--)}function dt(n,e){Js++,Sd[Js]=n.current,n.current=e}var zr={},fn=Gr(zr),Rn=Gr(!1),vs=zr;function _o(n,e){var t=n.type.contextTypes;if(!t)return zr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Pn(n){return n=n.childContextTypes,n!=null}function Lc(){gt(Rn),gt(fn)}function cm(n,e,t){if(fn.current!==zr)throw Error(ie(168));dt(fn,e),dt(Rn,t)}function tx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ie(108,U_(n)||"Unknown",r));return Mt({},t,i)}function Ic(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||zr,vs=fn.current,dt(fn,n),dt(Rn,Rn.current),!0}function um(n,e,t){var i=n.stateNode;if(!i)throw Error(ie(169));t?(n=tx(n,e,vs),i.__reactInternalMemoizedMergedChildContext=n,gt(Rn),gt(fn),dt(fn,n)):gt(Rn),dt(Rn,t)}var Yi=null,lu=!1,Xu=!1;function nx(n){Yi===null?Yi=[n]:Yi.push(n)}function JS(n){lu=!0,nx(n)}function Wr(){if(!Xu&&Yi!==null){Xu=!0;var n=0,e=st;try{var t=Yi;for(st=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Yi=null,lu=!1}catch(r){throw Yi!==null&&(Yi=Yi.slice(n+1)),Av(gf,Wr),r}finally{st=e,Xu=!1}}return null}var eo=[],to=0,Nc=null,Dc=0,$n=[],Zn=0,xs=null,Ji=1,er="";function ts(n,e){eo[to++]=Dc,eo[to++]=Nc,Nc=n,Dc=e}function ix(n,e,t){$n[Zn++]=Ji,$n[Zn++]=er,$n[Zn++]=xs,xs=n;var i=Ji;n=er;var r=32-yi(i)-1;i&=~(1<<r),t+=1;var s=32-yi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ji=1<<32-yi(e)+r|t<<r|i,er=s+n}else Ji=1<<s|t<<r|i,er=n}function Ef(n){n.return!==null&&(ts(n,1),ix(n,1,0))}function Tf(n){for(;n===Nc;)Nc=eo[--to],eo[to]=null,Dc=eo[--to],eo[to]=null;for(;n===xs;)xs=$n[--Zn],$n[Zn]=null,er=$n[--Zn],$n[Zn]=null,Ji=$n[--Zn],$n[Zn]=null}var Vn=null,zn=null,yt=!1,mi=null;function rx(n,e){var t=ei(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function hm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Vn=n,zn=Ir(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Vn=n,zn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=xs!==null?{id:Ji,overflow:er}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ei(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Vn=n,zn=null,!0):!1;default:return!1}}function Md(n){return(n.mode&1)!==0&&(n.flags&128)===0}function wd(n){if(yt){var e=zn;if(e){var t=e;if(!hm(n,e)){if(Md(n))throw Error(ie(418));e=Ir(t.nextSibling);var i=Vn;e&&hm(n,e)?rx(i,t):(n.flags=n.flags&-4097|2,yt=!1,Vn=n)}}else{if(Md(n))throw Error(ie(418));n.flags=n.flags&-4097|2,yt=!1,Vn=n}}}function dm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Vn=n}function xl(n){if(n!==Vn)return!1;if(!yt)return dm(n),yt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!xd(n.type,n.memoizedProps)),e&&(e=zn)){if(Md(n))throw sx(),Error(ie(418));for(;e;)rx(n,e),e=Ir(e.nextSibling)}if(dm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ie(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){zn=Ir(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}zn=null}}else zn=Vn?Ir(n.stateNode.nextSibling):null;return!0}function sx(){for(var n=zn;n;)n=Ir(n.nextSibling)}function So(){zn=Vn=null,yt=!1}function Af(n){mi===null?mi=[n]:mi.push(n)}var eM=lr.ReactCurrentBatchConfig;function ea(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ie(309));var i=t.stateNode}if(!i)throw Error(ie(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(ie(284));if(!t._owner)throw Error(ie(290,n))}return n}function yl(n,e){throw n=Object.prototype.toString.call(e),Error(ie(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function fm(n){var e=n._init;return e(n._payload)}function ox(n){function e(h,v){if(n){var y=h.deletions;y===null?(h.deletions=[v],h.flags|=16):y.push(v)}}function t(h,v){if(!n)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=Ur(h,v),h.index=0,h.sibling=null,h}function s(h,v,y){return h.index=y,n?(y=h.alternate,y!==null?(y=y.index,y<v?(h.flags|=2,v):y):(h.flags|=2,v)):(h.flags|=1048576,v)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,v,y,_){return v===null||v.tag!==6?(v=Ju(y,h.mode,_),v.return=h,v):(v=r(v,y),v.return=h,v)}function l(h,v,y,_){var S=y.type;return S===Ys?u(h,v,y.props.children,_,y.key):v!==null&&(v.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===vr&&fm(S)===v.type)?(_=r(v,y.props),_.ref=ea(h,v,y),_.return=h,_):(_=yc(y.type,y.key,y.props,null,h.mode,_),_.ref=ea(h,v,y),_.return=h,_)}function c(h,v,y,_){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=eh(y,h.mode,_),v.return=h,v):(v=r(v,y.children||[]),v.return=h,v)}function u(h,v,y,_,S){return v===null||v.tag!==7?(v=fs(y,h.mode,_,S),v.return=h,v):(v=r(v,y),v.return=h,v)}function d(h,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Ju(""+v,h.mode,y),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ll:return y=yc(v.type,v.key,v.props,null,h.mode,y),y.ref=ea(h,null,v),y.return=h,y;case qs:return v=eh(v,h.mode,y),v.return=h,v;case vr:var _=v._init;return d(h,_(v._payload),y)}if(pa(v)||Ko(v))return v=fs(v,h.mode,y,null),v.return=h,v;yl(h,v)}return null}function f(h,v,y,_){var S=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return S!==null?null:a(h,v,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ll:return y.key===S?l(h,v,y,_):null;case qs:return y.key===S?c(h,v,y,_):null;case vr:return S=y._init,f(h,v,S(y._payload),_)}if(pa(y)||Ko(y))return S!==null?null:u(h,v,y,_,null);yl(h,y)}return null}function p(h,v,y,_,S){if(typeof _=="string"&&_!==""||typeof _=="number")return h=h.get(y)||null,a(v,h,""+_,S);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ll:return h=h.get(_.key===null?y:_.key)||null,l(v,h,_,S);case qs:return h=h.get(_.key===null?y:_.key)||null,c(v,h,_,S);case vr:var b=_._init;return p(h,v,y,b(_._payload),S)}if(pa(_)||Ko(_))return h=h.get(y)||null,u(v,h,_,S,null);yl(v,_)}return null}function g(h,v,y,_){for(var S=null,b=null,w=v,P=v=0,M=null;w!==null&&P<y.length;P++){w.index>P?(M=w,w=null):M=w.sibling;var E=f(h,w,y[P],_);if(E===null){w===null&&(w=M);break}n&&w&&E.alternate===null&&e(h,w),v=s(E,v,P),b===null?S=E:b.sibling=E,b=E,w=M}if(P===y.length)return t(h,w),yt&&ts(h,P),S;if(w===null){for(;P<y.length;P++)w=d(h,y[P],_),w!==null&&(v=s(w,v,P),b===null?S=w:b.sibling=w,b=w);return yt&&ts(h,P),S}for(w=i(h,w);P<y.length;P++)M=p(w,h,P,y[P],_),M!==null&&(n&&M.alternate!==null&&w.delete(M.key===null?P:M.key),v=s(M,v,P),b===null?S=M:b.sibling=M,b=M);return n&&w.forEach(function(U){return e(h,U)}),yt&&ts(h,P),S}function x(h,v,y,_){var S=Ko(y);if(typeof S!="function")throw Error(ie(150));if(y=S.call(y),y==null)throw Error(ie(151));for(var b=S=null,w=v,P=v=0,M=null,E=y.next();w!==null&&!E.done;P++,E=y.next()){w.index>P?(M=w,w=null):M=w.sibling;var U=f(h,w,E.value,_);if(U===null){w===null&&(w=M);break}n&&w&&U.alternate===null&&e(h,w),v=s(U,v,P),b===null?S=U:b.sibling=U,b=U,w=M}if(E.done)return t(h,w),yt&&ts(h,P),S;if(w===null){for(;!E.done;P++,E=y.next())E=d(h,E.value,_),E!==null&&(v=s(E,v,P),b===null?S=E:b.sibling=E,b=E);return yt&&ts(h,P),S}for(w=i(h,w);!E.done;P++,E=y.next())E=p(w,h,P,E.value,_),E!==null&&(n&&E.alternate!==null&&w.delete(E.key===null?P:E.key),v=s(E,v,P),b===null?S=E:b.sibling=E,b=E);return n&&w.forEach(function(O){return e(h,O)}),yt&&ts(h,P),S}function m(h,v,y,_){if(typeof y=="object"&&y!==null&&y.type===Ys&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ll:e:{for(var S=y.key,b=v;b!==null;){if(b.key===S){if(S=y.type,S===Ys){if(b.tag===7){t(h,b.sibling),v=r(b,y.props.children),v.return=h,h=v;break e}}else if(b.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===vr&&fm(S)===b.type){t(h,b.sibling),v=r(b,y.props),v.ref=ea(h,b,y),v.return=h,h=v;break e}t(h,b);break}else e(h,b);b=b.sibling}y.type===Ys?(v=fs(y.props.children,h.mode,_,y.key),v.return=h,h=v):(_=yc(y.type,y.key,y.props,null,h.mode,_),_.ref=ea(h,v,y),_.return=h,h=_)}return o(h);case qs:e:{for(b=y.key;v!==null;){if(v.key===b)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(h,v.sibling),v=r(v,y.children||[]),v.return=h,h=v;break e}else{t(h,v);break}else e(h,v);v=v.sibling}v=eh(y,h.mode,_),v.return=h,h=v}return o(h);case vr:return b=y._init,m(h,v,b(y._payload),_)}if(pa(y))return g(h,v,y,_);if(Ko(y))return x(h,v,y,_);yl(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(h,v.sibling),v=r(v,y),v.return=h,h=v):(t(h,v),v=Ju(y,h.mode,_),v.return=h,h=v),o(h)):t(h,v)}return m}var Mo=ox(!0),ax=ox(!1),Fc=Gr(null),Uc=null,no=null,Cf=null;function Rf(){Cf=no=Uc=null}function Pf(n){var e=Fc.current;gt(Fc),n._currentValue=e}function bd(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function fo(n,e){Uc=n,Cf=no=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Cn=!0),n.firstContext=null)}function ri(n){var e=n._currentValue;if(Cf!==n)if(n={context:n,memoizedValue:e,next:null},no===null){if(Uc===null)throw Error(ie(308));no=n,Uc.dependencies={lanes:0,firstContext:n}}else no=no.next=n;return e}var ls=null;function Lf(n){ls===null?ls=[n]:ls.push(n)}function lx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Lf(e)):(t.next=r.next,r.next=t),e.interleaved=t,or(n,i)}function or(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var xr=!1;function If(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function nr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Nr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,or(n,t)}return r=i.interleaved,r===null?(e.next=e,Lf(i)):(e.next=r.next,r.next=e),i.interleaved=e,or(n,t)}function fc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,vf(n,t)}}function pm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function kc(n,e,t,i){var r=n.updateQueue;xr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,x=a;switch(f=e,p=t,x.tag){case 1:if(g=x.payload,typeof g=="function"){d=g.call(p,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(p,d,f):g,f==null)break e;d=Mt({},d,f);break e;case 2:xr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(1);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,n.lanes=o,n.memoizedState=d}}function mm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ie(191,r));r.call(i)}}}var nl={},Li=Gr(nl),Va=Gr(nl),Ha=Gr(nl);function cs(n){if(n===nl)throw Error(ie(174));return n}function Nf(n,e){switch(dt(Ha,e),dt(Va,n),dt(Li,nl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:rd(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=rd(e,n)}gt(Li),dt(Li,e)}function wo(){gt(Li),gt(Va),gt(Ha)}function ux(n){cs(Ha.current);var e=cs(Li.current),t=rd(e,n.type);e!==t&&(dt(Va,n),dt(Li,t))}function Df(n){Va.current===n&&(gt(Li),gt(Va))}var _t=Gr(0);function Oc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var qu=[];function Ff(){for(var n=0;n<qu.length;n++)qu[n]._workInProgressVersionPrimary=null;qu.length=0}var pc=lr.ReactCurrentDispatcher,Yu=lr.ReactCurrentBatchConfig,ys=0,St=null,Bt=null,Kt=null,Bc=!1,ba=!1,Ga=0,tM=0;function sn(){throw Error(ie(321))}function Uf(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!wi(n[t],e[t]))return!1;return!0}function kf(n,e,t,i,r,s){if(ys=s,St=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,pc.current=n===null||n.memoizedState===null?sM:oM,n=t(i,r),ba){s=0;do{if(ba=!1,Ga=0,25<=s)throw Error(ie(301));s+=1,Kt=Bt=null,e.updateQueue=null,pc.current=aM,n=t(i,r)}while(ba)}if(pc.current=zc,e=Bt!==null&&Bt.next!==null,ys=0,Kt=Bt=St=null,Bc=!1,e)throw Error(ie(300));return n}function Of(){var n=Ga!==0;return Ga=0,n}function Ti(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?St.memoizedState=Kt=n:Kt=Kt.next=n,Kt}function si(){if(Bt===null){var n=St.alternate;n=n!==null?n.memoizedState:null}else n=Bt.next;var e=Kt===null?St.memoizedState:Kt.next;if(e!==null)Kt=e,Bt=n;else{if(n===null)throw Error(ie(310));Bt=n,n={memoizedState:Bt.memoizedState,baseState:Bt.baseState,baseQueue:Bt.baseQueue,queue:Bt.queue,next:null},Kt===null?St.memoizedState=Kt=n:Kt=Kt.next=n}return Kt}function Wa(n,e){return typeof e=="function"?e(n):e}function Ku(n){var e=si(),t=e.queue;if(t===null)throw Error(ie(311));t.lastRenderedReducer=n;var i=Bt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((ys&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,St.lanes|=u,_s|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,wi(i,e.memoizedState)||(Cn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,St.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function $u(n){var e=si(),t=e.queue;if(t===null)throw Error(ie(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);wi(s,e.memoizedState)||(Cn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function hx(){}function dx(n,e){var t=St,i=si(),r=e(),s=!wi(i.memoizedState,r);if(s&&(i.memoizedState=r,Cn=!0),i=i.queue,Bf(mx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Kt!==null&&Kt.memoizedState.tag&1){if(t.flags|=2048,ja(9,px.bind(null,t,i,r,e),void 0,null),Zt===null)throw Error(ie(349));ys&30||fx(t,e,r)}return r}function fx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=St.updateQueue,e===null?(e={lastEffect:null,stores:null},St.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function px(n,e,t,i){e.value=t,e.getSnapshot=i,gx(e)&&vx(n)}function mx(n,e,t){return t(function(){gx(e)&&vx(n)})}function gx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!wi(n,t)}catch{return!0}}function vx(n){var e=or(n,1);e!==null&&_i(e,n,1,-1)}function gm(n){var e=Ti();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wa,lastRenderedState:n},e.queue=n,n=n.dispatch=rM.bind(null,St,n),[e.memoizedState,n]}function ja(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=St.updateQueue,e===null?(e={lastEffect:null,stores:null},St.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function xx(){return si().memoizedState}function mc(n,e,t,i){var r=Ti();St.flags|=n,r.memoizedState=ja(1|e,t,void 0,i===void 0?null:i)}function cu(n,e,t,i){var r=si();i=i===void 0?null:i;var s=void 0;if(Bt!==null){var o=Bt.memoizedState;if(s=o.destroy,i!==null&&Uf(i,o.deps)){r.memoizedState=ja(e,t,s,i);return}}St.flags|=n,r.memoizedState=ja(1|e,t,s,i)}function vm(n,e){return mc(8390656,8,n,e)}function Bf(n,e){return cu(2048,8,n,e)}function yx(n,e){return cu(4,2,n,e)}function _x(n,e){return cu(4,4,n,e)}function Sx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Mx(n,e,t){return t=t!=null?t.concat([n]):null,cu(4,4,Sx.bind(null,e,n),t)}function zf(){}function wx(n,e){var t=si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Uf(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function bx(n,e){var t=si();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Uf(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Ex(n,e,t){return ys&21?(wi(t,e)||(t=Pv(),St.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Cn=!0),n.memoizedState=t)}function nM(n,e){var t=st;st=t!==0&&4>t?t:4,n(!0);var i=Yu.transition;Yu.transition={};try{n(!1),e()}finally{st=t,Yu.transition=i}}function Tx(){return si().memoizedState}function iM(n,e,t){var i=Fr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Ax(n))Cx(e,t);else if(t=lx(n,e,t,i),t!==null){var r=wn();_i(t,n,i,r),Rx(t,e,i)}}function rM(n,e,t){var i=Fr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ax(n))Cx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,wi(a,o)){var l=e.interleaved;l===null?(r.next=r,Lf(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=lx(n,e,r,i),t!==null&&(r=wn(),_i(t,n,i,r),Rx(t,e,i))}}function Ax(n){var e=n.alternate;return n===St||e!==null&&e===St}function Cx(n,e){ba=Bc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Rx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,vf(n,t)}}var zc={readContext:ri,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useInsertionEffect:sn,useLayoutEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useMutableSource:sn,useSyncExternalStore:sn,useId:sn,unstable_isNewReconciler:!1},sM={readContext:ri,useCallback:function(n,e){return Ti().memoizedState=[n,e===void 0?null:e],n},useContext:ri,useEffect:vm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,mc(4194308,4,Sx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return mc(4194308,4,n,e)},useInsertionEffect:function(n,e){return mc(4,2,n,e)},useMemo:function(n,e){var t=Ti();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ti();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=iM.bind(null,St,n),[i.memoizedState,n]},useRef:function(n){var e=Ti();return n={current:n},e.memoizedState=n},useState:gm,useDebugValue:zf,useDeferredValue:function(n){return Ti().memoizedState=n},useTransition:function(){var n=gm(!1),e=n[0];return n=nM.bind(null,n[1]),Ti().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=St,r=Ti();if(yt){if(t===void 0)throw Error(ie(407));t=t()}else{if(t=e(),Zt===null)throw Error(ie(349));ys&30||fx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,vm(mx.bind(null,i,s,n),[n]),i.flags|=2048,ja(9,px.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ti(),e=Zt.identifierPrefix;if(yt){var t=er,i=Ji;t=(i&~(1<<32-yi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ga++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=tM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},oM={readContext:ri,useCallback:wx,useContext:ri,useEffect:Bf,useImperativeHandle:Mx,useInsertionEffect:yx,useLayoutEffect:_x,useMemo:bx,useReducer:Ku,useRef:xx,useState:function(){return Ku(Wa)},useDebugValue:zf,useDeferredValue:function(n){var e=si();return Ex(e,Bt.memoizedState,n)},useTransition:function(){var n=Ku(Wa)[0],e=si().memoizedState;return[n,e]},useMutableSource:hx,useSyncExternalStore:dx,useId:Tx,unstable_isNewReconciler:!1},aM={readContext:ri,useCallback:wx,useContext:ri,useEffect:Bf,useImperativeHandle:Mx,useInsertionEffect:yx,useLayoutEffect:_x,useMemo:bx,useReducer:$u,useRef:xx,useState:function(){return $u(Wa)},useDebugValue:zf,useDeferredValue:function(n){var e=si();return Bt===null?e.memoizedState=n:Ex(e,Bt.memoizedState,n)},useTransition:function(){var n=$u(Wa)[0],e=si().memoizedState;return[n,e]},useMutableSource:hx,useSyncExternalStore:dx,useId:Tx,unstable_isNewReconciler:!1};function fi(n,e){if(n&&n.defaultProps){e=Mt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Ed(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Mt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var uu={isMounted:function(n){return(n=n._reactInternals)?bs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=wn(),r=Fr(n),s=nr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Nr(n,s,r),e!==null&&(_i(e,n,r,i),fc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=wn(),r=Fr(n),s=nr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Nr(n,s,r),e!==null&&(_i(e,n,r,i),fc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=wn(),i=Fr(n),r=nr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Nr(n,r,i),e!==null&&(_i(e,n,i,t),fc(e,n,i))}};function xm(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ka(t,i)||!ka(r,s):!0}function Px(n,e,t){var i=!1,r=zr,s=e.contextType;return typeof s=="object"&&s!==null?s=ri(s):(r=Pn(e)?vs:fn.current,i=e.contextTypes,s=(i=i!=null)?_o(n,r):zr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=uu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function ym(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&uu.enqueueReplaceState(e,e.state,null)}function Td(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},If(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ri(s):(s=Pn(e)?vs:fn.current,r.context=_o(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Ed(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&uu.enqueueReplaceState(r,r.state,null),kc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function bo(n,e){try{var t="",i=e;do t+=F_(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Zu(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Ad(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var lM=typeof WeakMap=="function"?WeakMap:Map;function Lx(n,e,t){t=nr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Hc||(Hc=!0,kd=i),Ad(n,e)},t}function Ix(n,e,t){t=nr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Ad(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Ad(n,e),typeof i!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function _m(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new lM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=MM.bind(null,n,e,t),e.then(n,n))}function Sm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Mm(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=nr(-1,1),e.tag=2,Nr(t,e,1))),t.lanes|=1),n)}var cM=lr.ReactCurrentOwner,Cn=!1;function _n(n,e,t,i){e.child=n===null?ax(e,null,t,i):Mo(e,n.child,t,i)}function wm(n,e,t,i,r){t=t.render;var s=e.ref;return fo(e,r),i=kf(n,e,t,i,s,r),t=Of(),n!==null&&!Cn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ar(n,e,r)):(yt&&t&&Ef(e),e.flags|=1,_n(n,e,i,r),e.child)}function bm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Yf(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Nx(n,e,s,i,r)):(n=yc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:ka,t(o,i)&&n.ref===e.ref)return ar(n,e,r)}return e.flags|=1,n=Ur(s,i),n.ref=e.ref,n.return=e,e.child=n}function Nx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(ka(s,i)&&n.ref===e.ref)if(Cn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Cn=!0);else return e.lanes=n.lanes,ar(n,e,r)}return Cd(n,e,t,i,r)}function Dx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},dt(ro,Bn),Bn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,dt(ro,Bn),Bn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,dt(ro,Bn),Bn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,dt(ro,Bn),Bn|=i;return _n(n,e,r,t),e.child}function Fx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Cd(n,e,t,i,r){var s=Pn(t)?vs:fn.current;return s=_o(e,s),fo(e,r),t=kf(n,e,t,i,s,r),i=Of(),n!==null&&!Cn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ar(n,e,r)):(yt&&i&&Ef(e),e.flags|=1,_n(n,e,t,r),e.child)}function Em(n,e,t,i,r){if(Pn(t)){var s=!0;Ic(e)}else s=!1;if(fo(e,r),e.stateNode===null)gc(n,e),Px(e,t,i),Td(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=ri(c):(c=Pn(t)?vs:fn.current,c=_o(e,c));var u=t.getDerivedStateFromProps,d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&ym(e,o,i,c),xr=!1;var f=e.memoizedState;o.state=f,kc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Rn.current||xr?(typeof u=="function"&&(Ed(e,t,u,i),l=e.memoizedState),(a=xr||xm(e,t,a,i,f,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,cx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:fi(e.type,a),o.props=c,d=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ri(l):(l=Pn(t)?vs:fn.current,l=_o(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&ym(e,o,i,l),xr=!1,f=e.memoizedState,o.state=f,kc(e,i,o,r);var g=e.memoizedState;a!==d||f!==g||Rn.current||xr?(typeof p=="function"&&(Ed(e,t,p,i),g=e.memoizedState),(c=xr||xm(e,t,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Rd(n,e,t,i,s,r)}function Rd(n,e,t,i,r,s){Fx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&um(e,t,!1),ar(n,e,s);i=e.stateNode,cM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Mo(e,n.child,null,s),e.child=Mo(e,null,a,s)):_n(n,e,a,s),e.memoizedState=i.state,r&&um(e,t,!0),e.child}function Ux(n){var e=n.stateNode;e.pendingContext?cm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&cm(n,e.context,!1),Nf(n,e.containerInfo)}function Tm(n,e,t,i,r){return So(),Af(r),e.flags|=256,_n(n,e,t,i),e.child}var Pd={dehydrated:null,treeContext:null,retryLane:0};function Ld(n){return{baseLanes:n,cachePool:null,transitions:null}}function kx(n,e,t){var i=e.pendingProps,r=_t.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),dt(_t,r&1),n===null)return wd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=fu(o,i,0,null),n=fs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Ld(t),e.memoizedState=Pd,n):Vf(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return uM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ur(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Ur(a,s):(s=fs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Ld(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Pd,i}return s=n.child,n=s.sibling,i=Ur(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Vf(n,e){return e=fu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function _l(n,e,t,i){return i!==null&&Af(i),Mo(e,n.child,null,t),n=Vf(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function uM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Zu(Error(ie(422))),_l(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=fu({mode:"visible",children:i.children},r,0,null),s=fs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Mo(e,n.child,null,o),e.child.memoizedState=Ld(o),e.memoizedState=Pd,s);if(!(e.mode&1))return _l(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ie(419)),i=Zu(s,i,void 0),_l(n,e,o,i)}if(a=(o&n.childLanes)!==0,Cn||a){if(i=Zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,or(n,r),_i(i,n,r,-1))}return qf(),i=Zu(Error(ie(421))),_l(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=wM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,zn=Ir(r.nextSibling),Vn=e,yt=!0,mi=null,n!==null&&($n[Zn++]=Ji,$n[Zn++]=er,$n[Zn++]=xs,Ji=n.id,er=n.overflow,xs=e),e=Vf(e,i.children),e.flags|=4096,e)}function Am(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),bd(n.return,e,t)}function Qu(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Ox(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(_n(n,e,i.children,t),i=_t.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Am(n,t,e);else if(n.tag===19)Am(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(dt(_t,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Oc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Qu(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Oc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Qu(e,!0,t,null,s);break;case"together":Qu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function gc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ar(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ie(153));if(e.child!==null){for(n=e.child,t=Ur(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ur(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function hM(n,e,t){switch(e.tag){case 3:Ux(e),So();break;case 5:ux(e);break;case 1:Pn(e.type)&&Ic(e);break;case 4:Nf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;dt(Fc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(dt(_t,_t.current&1),e.flags|=128,null):t&e.child.childLanes?kx(n,e,t):(dt(_t,_t.current&1),n=ar(n,e,t),n!==null?n.sibling:null);dt(_t,_t.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Ox(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),dt(_t,_t.current),i)break;return null;case 22:case 23:return e.lanes=0,Dx(n,e,t)}return ar(n,e,t)}var Bx,Id,zx,Vx;Bx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Id=function(){};zx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,cs(Li.current);var s=null;switch(t){case"input":r=ed(n,r),i=ed(n,i),s=[];break;case"select":r=Mt({},r,{value:void 0}),i=Mt({},i,{value:void 0}),s=[];break;case"textarea":r=id(n,r),i=id(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Pc)}sd(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Pa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Pa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&pt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Vx=function(n,e,t,i){t!==i&&(e.flags|=4)};function ta(n,e){if(!yt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function on(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function dM(n,e,t){var i=e.pendingProps;switch(Tf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(e),null;case 1:return Pn(e.type)&&Lc(),on(e),null;case 3:return i=e.stateNode,wo(),gt(Rn),gt(fn),Ff(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(xl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,mi!==null&&(zd(mi),mi=null))),Id(n,e),on(e),null;case 5:Df(e);var r=cs(Ha.current);if(t=e.type,n!==null&&e.stateNode!=null)zx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ie(166));return on(e),null}if(n=cs(Li.current),xl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ci]=e,i[za]=s,n=(e.mode&1)!==0,t){case"dialog":pt("cancel",i),pt("close",i);break;case"iframe":case"object":case"embed":pt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)pt(ga[r],i);break;case"source":pt("error",i);break;case"img":case"image":case"link":pt("error",i),pt("load",i);break;case"details":pt("toggle",i);break;case"input":Up(i,s),pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},pt("invalid",i);break;case"textarea":Op(i,s),pt("invalid",i)}sd(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&vl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&vl(i.textContent,a,n),r=["children",""+a]):Pa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&pt("scroll",i)}switch(t){case"input":cl(i),kp(i,s,!0);break;case"textarea":cl(i),Bp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Pc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=mv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ci]=e,n[za]=i,Bx(n,e,!1,!1),e.stateNode=n;e:{switch(o=od(t,i),t){case"dialog":pt("cancel",n),pt("close",n),r=i;break;case"iframe":case"object":case"embed":pt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)pt(ga[r],n);r=i;break;case"source":pt("error",n),r=i;break;case"img":case"image":case"link":pt("error",n),pt("load",n),r=i;break;case"details":pt("toggle",n),r=i;break;case"input":Up(n,i),r=ed(n,i),pt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Mt({},i,{value:void 0}),pt("invalid",n);break;case"textarea":Op(n,i),r=id(n,i),pt("invalid",n);break;default:r=i}sd(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?xv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&gv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&La(n,l):typeof l=="number"&&La(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Pa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&pt("scroll",n):l!=null&&hf(n,s,l,o))}switch(t){case"input":cl(n),kp(n,i,!1);break;case"textarea":cl(n),Bp(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Br(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?lo(n,!!i.multiple,s,!1):i.defaultValue!=null&&lo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Pc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return on(e),null;case 6:if(n&&e.stateNode!=null)Vx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));if(t=cs(Ha.current),cs(Li.current),xl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ci]=e,(s=i.nodeValue!==t)&&(n=Vn,n!==null))switch(n.tag){case 3:vl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&vl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ci]=e,e.stateNode=i}return on(e),null;case 13:if(gt(_t),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(yt&&zn!==null&&e.mode&1&&!(e.flags&128))sx(),So(),e.flags|=98560,s=!1;else if(s=xl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ie(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ie(317));s[Ci]=e}else So(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;on(e),s=!1}else mi!==null&&(zd(mi),mi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||_t.current&1?zt===0&&(zt=3):qf())),e.updateQueue!==null&&(e.flags|=4),on(e),null);case 4:return wo(),Id(n,e),n===null&&Oa(e.stateNode.containerInfo),on(e),null;case 10:return Pf(e.type._context),on(e),null;case 17:return Pn(e.type)&&Lc(),on(e),null;case 19:if(gt(_t),s=e.memoizedState,s===null)return on(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ta(s,!1);else{if(zt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Oc(n),o!==null){for(e.flags|=128,ta(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return dt(_t,_t.current&1|2),e.child}n=n.sibling}s.tail!==null&&Lt()>Eo&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304)}else{if(!i)if(n=Oc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ta(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!yt)return on(e),null}else 2*Lt()-s.renderingStartTime>Eo&&t!==1073741824&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Lt(),e.sibling=null,t=_t.current,dt(_t,i?t&1|2:t&1),e):(on(e),null);case 22:case 23:return Xf(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Bn&1073741824&&(on(e),e.subtreeFlags&6&&(e.flags|=8192)):on(e),null;case 24:return null;case 25:return null}throw Error(ie(156,e.tag))}function fM(n,e){switch(Tf(e),e.tag){case 1:return Pn(e.type)&&Lc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return wo(),gt(Rn),gt(fn),Ff(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Df(e),null;case 13:if(gt(_t),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));So()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return gt(_t),null;case 4:return wo(),null;case 10:return Pf(e.type._context),null;case 22:case 23:return Xf(),null;case 24:return null;default:return null}}var Sl=!1,hn=!1,pM=typeof WeakSet=="function"?WeakSet:Set,xe=null;function io(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){bt(n,e,i)}else t.current=null}function Nd(n,e,t){try{t()}catch(i){bt(n,e,i)}}var Cm=!1;function mM(n,e){if(gd=Ac,n=Xv(),bf(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,d=n,f=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(vd={focusedElem:n,selectionRange:t},Ac=!1,xe=e;xe!==null;)if(e=xe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,xe=n;else for(;xe!==null;){e=xe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,m=g.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?x:fi(e.type,x),m);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ie(163))}}catch(_){bt(e,e.return,_)}if(n=e.sibling,n!==null){n.return=e.return,xe=n;break}xe=e.return}return g=Cm,Cm=!1,g}function Ea(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Nd(e,t,s)}r=r.next}while(r!==i)}}function hu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Dd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Hx(n){var e=n.alternate;e!==null&&(n.alternate=null,Hx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ci],delete e[za],delete e[_d],delete e[ZS],delete e[QS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Gx(n){return n.tag===5||n.tag===3||n.tag===4}function Rm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Gx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Fd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Pc));else if(i!==4&&(n=n.child,n!==null))for(Fd(n,e,t),n=n.sibling;n!==null;)Fd(n,e,t),n=n.sibling}function Ud(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Ud(n,e,t),n=n.sibling;n!==null;)Ud(n,e,t),n=n.sibling}var Jt=null,pi=!1;function cr(n,e,t){for(t=t.child;t!==null;)Wx(n,e,t),t=t.sibling}function Wx(n,e,t){if(Pi&&typeof Pi.onCommitFiberUnmount=="function")try{Pi.onCommitFiberUnmount(iu,t)}catch{}switch(t.tag){case 5:hn||io(t,e);case 6:var i=Jt,r=pi;Jt=null,cr(n,e,t),Jt=i,pi=r,Jt!==null&&(pi?(n=Jt,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Jt.removeChild(t.stateNode));break;case 18:Jt!==null&&(pi?(n=Jt,t=t.stateNode,n.nodeType===8?ju(n.parentNode,t):n.nodeType===1&&ju(n,t),Fa(n)):ju(Jt,t.stateNode));break;case 4:i=Jt,r=pi,Jt=t.stateNode.containerInfo,pi=!0,cr(n,e,t),Jt=i,pi=r;break;case 0:case 11:case 14:case 15:if(!hn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Nd(t,e,o),r=r.next}while(r!==i)}cr(n,e,t);break;case 1:if(!hn&&(io(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){bt(t,e,a)}cr(n,e,t);break;case 21:cr(n,e,t);break;case 22:t.mode&1?(hn=(i=hn)||t.memoizedState!==null,cr(n,e,t),hn=i):cr(n,e,t);break;default:cr(n,e,t)}}function Pm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new pM),e.forEach(function(i){var r=bM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function ai(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Jt=a.stateNode,pi=!1;break e;case 3:Jt=a.stateNode.containerInfo,pi=!0;break e;case 4:Jt=a.stateNode.containerInfo,pi=!0;break e}a=a.return}if(Jt===null)throw Error(ie(160));Wx(s,o,r),Jt=null,pi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){bt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)jx(e,n),e=e.sibling}function jx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ai(e,n),Ei(n),i&4){try{Ea(3,n,n.return),hu(3,n)}catch(x){bt(n,n.return,x)}try{Ea(5,n,n.return)}catch(x){bt(n,n.return,x)}}break;case 1:ai(e,n),Ei(n),i&512&&t!==null&&io(t,t.return);break;case 5:if(ai(e,n),Ei(n),i&512&&t!==null&&io(t,t.return),n.flags&32){var r=n.stateNode;try{La(r,"")}catch(x){bt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&fv(r,s),od(a,o);var c=od(a,s);for(o=0;o<l.length;o+=2){var u=l[o],d=l[o+1];u==="style"?xv(r,d):u==="dangerouslySetInnerHTML"?gv(r,d):u==="children"?La(r,d):hf(r,u,d,c)}switch(a){case"input":td(r,s);break;case"textarea":pv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?lo(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?lo(r,!!s.multiple,s.defaultValue,!0):lo(r,!!s.multiple,s.multiple?[]:"",!1))}r[za]=s}catch(x){bt(n,n.return,x)}}break;case 6:if(ai(e,n),Ei(n),i&4){if(n.stateNode===null)throw Error(ie(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){bt(n,n.return,x)}}break;case 3:if(ai(e,n),Ei(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Fa(e.containerInfo)}catch(x){bt(n,n.return,x)}break;case 4:ai(e,n),Ei(n);break;case 13:ai(e,n),Ei(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Wf=Lt())),i&4&&Pm(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(hn=(c=hn)||u,ai(e,n),hn=c):ai(e,n),Ei(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(xe=n,u=n.child;u!==null;){for(d=xe=u;xe!==null;){switch(f=xe,p=f.child,f.tag){case 0:case 11:case 14:case 15:Ea(4,f,f.return);break;case 1:io(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){bt(i,t,x)}}break;case 5:io(f,f.return);break;case 22:if(f.memoizedState!==null){Im(d);continue}}p!==null?(p.return=f,xe=p):Im(d)}u=u.sibling}e:for(u=null,d=n;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=vv("display",o))}catch(x){bt(n,n.return,x)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(x){bt(n,n.return,x)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ai(e,n),Ei(n),i&4&&Pm(n);break;case 21:break;default:ai(e,n),Ei(n)}}function Ei(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Gx(t)){var i=t;break e}t=t.return}throw Error(ie(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(La(r,""),i.flags&=-33);var s=Rm(n);Ud(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Rm(n);Fd(n,a,o);break;default:throw Error(ie(161))}}catch(l){bt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function gM(n,e,t){xe=n,Xx(n)}function Xx(n,e,t){for(var i=(n.mode&1)!==0;xe!==null;){var r=xe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Sl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||hn;a=Sl;var c=hn;if(Sl=o,(hn=l)&&!c)for(xe=r;xe!==null;)o=xe,l=o.child,o.tag===22&&o.memoizedState!==null?Nm(r):l!==null?(l.return=o,xe=l):Nm(r);for(;s!==null;)xe=s,Xx(s),s=s.sibling;xe=r,Sl=a,hn=c}Lm(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,xe=s):Lm(n)}}function Lm(n){for(;xe!==null;){var e=xe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:hn||hu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!hn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:fi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&mm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}mm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&Fa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ie(163))}hn||e.flags&512&&Dd(e)}catch(f){bt(e,e.return,f)}}if(e===n){xe=null;break}if(t=e.sibling,t!==null){t.return=e.return,xe=t;break}xe=e.return}}function Im(n){for(;xe!==null;){var e=xe;if(e===n){xe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,xe=t;break}xe=e.return}}function Nm(n){for(;xe!==null;){var e=xe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{hu(4,e)}catch(l){bt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){bt(e,r,l)}}var s=e.return;try{Dd(e)}catch(l){bt(e,s,l)}break;case 5:var o=e.return;try{Dd(e)}catch(l){bt(e,o,l)}}}catch(l){bt(e,e.return,l)}if(e===n){xe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,xe=a;break}xe=e.return}}var vM=Math.ceil,Vc=lr.ReactCurrentDispatcher,Hf=lr.ReactCurrentOwner,ti=lr.ReactCurrentBatchConfig,Qe=0,Zt=null,kt=null,tn=0,Bn=0,ro=Gr(0),zt=0,Xa=null,_s=0,du=0,Gf=0,Ta=null,Tn=null,Wf=0,Eo=1/0,qi=null,Hc=!1,kd=null,Dr=null,Ml=!1,br=null,Gc=0,Aa=0,Od=null,vc=-1,xc=0;function wn(){return Qe&6?Lt():vc!==-1?vc:vc=Lt()}function Fr(n){return n.mode&1?Qe&2&&tn!==0?tn&-tn:eM.transition!==null?(xc===0&&(xc=Pv()),xc):(n=st,n!==0||(n=window.event,n=n===void 0?16:kv(n.type)),n):1}function _i(n,e,t,i){if(50<Aa)throw Aa=0,Od=null,Error(ie(185));Ja(n,t,i),(!(Qe&2)||n!==Zt)&&(n===Zt&&(!(Qe&2)&&(du|=t),zt===4&&Sr(n,tn)),Ln(n,i),t===1&&Qe===0&&!(e.mode&1)&&(Eo=Lt()+500,lu&&Wr()))}function Ln(n,e){var t=n.callbackNode;eS(n,e);var i=Tc(n,n===Zt?tn:0);if(i===0)t!==null&&Hp(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Hp(t),e===1)n.tag===0?JS(Dm.bind(null,n)):nx(Dm.bind(null,n)),KS(function(){!(Qe&6)&&Wr()}),t=null;else{switch(Lv(i)){case 1:t=gf;break;case 4:t=Cv;break;case 16:t=Ec;break;case 536870912:t=Rv;break;default:t=Ec}t=ey(t,qx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function qx(n,e){if(vc=-1,xc=0,Qe&6)throw Error(ie(327));var t=n.callbackNode;if(po()&&n.callbackNode!==t)return null;var i=Tc(n,n===Zt?tn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Wc(n,i);else{e=i;var r=Qe;Qe|=2;var s=Kx();(Zt!==n||tn!==e)&&(qi=null,Eo=Lt()+500,ds(n,e));do try{_M();break}catch(a){Yx(n,a)}while(1);Rf(),Vc.current=s,Qe=r,kt!==null?e=0:(Zt=null,tn=0,e=zt)}if(e!==0){if(e===2&&(r=hd(n),r!==0&&(i=r,e=Bd(n,r))),e===1)throw t=Xa,ds(n,0),Sr(n,i),Ln(n,Lt()),t;if(e===6)Sr(n,i);else{if(r=n.current.alternate,!(i&30)&&!xM(r)&&(e=Wc(n,i),e===2&&(s=hd(n),s!==0&&(i=s,e=Bd(n,s))),e===1))throw t=Xa,ds(n,0),Sr(n,i),Ln(n,Lt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ie(345));case 2:ns(n,Tn,qi);break;case 3:if(Sr(n,i),(i&130023424)===i&&(e=Wf+500-Lt(),10<e)){if(Tc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){wn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=yd(ns.bind(null,n,Tn,qi),e);break}ns(n,Tn,qi);break;case 4:if(Sr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-yi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Lt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*vM(i/1960))-i,10<i){n.timeoutHandle=yd(ns.bind(null,n,Tn,qi),i);break}ns(n,Tn,qi);break;case 5:ns(n,Tn,qi);break;default:throw Error(ie(329))}}}return Ln(n,Lt()),n.callbackNode===t?qx.bind(null,n):null}function Bd(n,e){var t=Ta;return n.current.memoizedState.isDehydrated&&(ds(n,e).flags|=256),n=Wc(n,e),n!==2&&(e=Tn,Tn=t,e!==null&&zd(e)),n}function zd(n){Tn===null?Tn=n:Tn.push.apply(Tn,n)}function xM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!wi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Sr(n,e){for(e&=~Gf,e&=~du,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-yi(e),i=1<<t;n[t]=-1,e&=~i}}function Dm(n){if(Qe&6)throw Error(ie(327));po();var e=Tc(n,0);if(!(e&1))return Ln(n,Lt()),null;var t=Wc(n,e);if(n.tag!==0&&t===2){var i=hd(n);i!==0&&(e=i,t=Bd(n,i))}if(t===1)throw t=Xa,ds(n,0),Sr(n,e),Ln(n,Lt()),t;if(t===6)throw Error(ie(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ns(n,Tn,qi),Ln(n,Lt()),null}function jf(n,e){var t=Qe;Qe|=1;try{return n(e)}finally{Qe=t,Qe===0&&(Eo=Lt()+500,lu&&Wr())}}function Ss(n){br!==null&&br.tag===0&&!(Qe&6)&&po();var e=Qe;Qe|=1;var t=ti.transition,i=st;try{if(ti.transition=null,st=1,n)return n()}finally{st=i,ti.transition=t,Qe=e,!(Qe&6)&&Wr()}}function Xf(){Bn=ro.current,gt(ro)}function ds(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,YS(t)),kt!==null)for(t=kt.return;t!==null;){var i=t;switch(Tf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Lc();break;case 3:wo(),gt(Rn),gt(fn),Ff();break;case 5:Df(i);break;case 4:wo();break;case 13:gt(_t);break;case 19:gt(_t);break;case 10:Pf(i.type._context);break;case 22:case 23:Xf()}t=t.return}if(Zt=n,kt=n=Ur(n.current,null),tn=Bn=e,zt=0,Xa=null,Gf=du=_s=0,Tn=Ta=null,ls!==null){for(e=0;e<ls.length;e++)if(t=ls[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ls=null}return n}function Yx(n,e){do{var t=kt;try{if(Rf(),pc.current=zc,Bc){for(var i=St.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Bc=!1}if(ys=0,Kt=Bt=St=null,ba=!1,Ga=0,Hf.current=null,t===null||t.return===null){zt=1,Xa=e,kt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=tn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Sm(o);if(p!==null){p.flags&=-257,Mm(p,o,a,s,e),p.mode&1&&_m(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){_m(s,c,e),qf();break e}l=Error(ie(426))}}else if(yt&&a.mode&1){var m=Sm(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Mm(m,o,a,s,e),Af(bo(l,a));break e}}s=l=bo(l,a),zt!==4&&(zt=2),Ta===null?Ta=[s]:Ta.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=Lx(s,l,e);pm(s,h);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Dr===null||!Dr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=Ix(s,a,e);pm(s,_);break e}}s=s.return}while(s!==null)}Zx(t)}catch(S){e=S,kt===t&&t!==null&&(kt=t=t.return);continue}break}while(1)}function Kx(){var n=Vc.current;return Vc.current=zc,n===null?zc:n}function qf(){(zt===0||zt===3||zt===2)&&(zt=4),Zt===null||!(_s&268435455)&&!(du&268435455)||Sr(Zt,tn)}function Wc(n,e){var t=Qe;Qe|=2;var i=Kx();(Zt!==n||tn!==e)&&(qi=null,ds(n,e));do try{yM();break}catch(r){Yx(n,r)}while(1);if(Rf(),Qe=t,Vc.current=i,kt!==null)throw Error(ie(261));return Zt=null,tn=0,zt}function yM(){for(;kt!==null;)$x(kt)}function _M(){for(;kt!==null&&!j_();)$x(kt)}function $x(n){var e=Jx(n.alternate,n,Bn);n.memoizedProps=n.pendingProps,e===null?Zx(n):kt=e,Hf.current=null}function Zx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=fM(t,e),t!==null){t.flags&=32767,kt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{zt=6,kt=null;return}}else if(t=dM(t,e,Bn),t!==null){kt=t;return}if(e=e.sibling,e!==null){kt=e;return}kt=e=n}while(e!==null);zt===0&&(zt=5)}function ns(n,e,t){var i=st,r=ti.transition;try{ti.transition=null,st=1,SM(n,e,t,i)}finally{ti.transition=r,st=i}return null}function SM(n,e,t,i){do po();while(br!==null);if(Qe&6)throw Error(ie(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ie(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(tS(n,s),n===Zt&&(kt=Zt=null,tn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ml||(Ml=!0,ey(Ec,function(){return po(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ti.transition,ti.transition=null;var o=st;st=1;var a=Qe;Qe|=4,Hf.current=null,mM(n,t),jx(t,n),VS(vd),Ac=!!gd,vd=gd=null,n.current=t,gM(t),X_(),Qe=a,st=o,ti.transition=s}else n.current=t;if(Ml&&(Ml=!1,br=n,Gc=r),s=n.pendingLanes,s===0&&(Dr=null),K_(t.stateNode),Ln(n,Lt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Hc)throw Hc=!1,n=kd,kd=null,n;return Gc&1&&n.tag!==0&&po(),s=n.pendingLanes,s&1?n===Od?Aa++:(Aa=0,Od=n):Aa=0,Wr(),null}function po(){if(br!==null){var n=Lv(Gc),e=ti.transition,t=st;try{if(ti.transition=null,st=16>n?16:n,br===null)var i=!1;else{if(n=br,br=null,Gc=0,Qe&6)throw Error(ie(331));var r=Qe;for(Qe|=4,xe=n.current;xe!==null;){var s=xe,o=s.child;if(xe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(xe=c;xe!==null;){var u=xe;switch(u.tag){case 0:case 11:case 15:Ea(8,u,s)}var d=u.child;if(d!==null)d.return=u,xe=d;else for(;xe!==null;){u=xe;var f=u.sibling,p=u.return;if(Hx(u),u===c){xe=null;break}if(f!==null){f.return=p,xe=f;break}xe=p}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var m=x.sibling;x.sibling=null,x=m}while(x!==null)}}xe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,xe=o;else e:for(;xe!==null;){if(s=xe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ea(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,xe=h;break e}xe=s.return}}var v=n.current;for(xe=v;xe!==null;){o=xe;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,xe=y;else e:for(o=v;xe!==null;){if(a=xe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:hu(9,a)}}catch(S){bt(a,a.return,S)}if(a===o){xe=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,xe=_;break e}xe=a.return}}if(Qe=r,Wr(),Pi&&typeof Pi.onPostCommitFiberRoot=="function")try{Pi.onPostCommitFiberRoot(iu,n)}catch{}i=!0}return i}finally{st=t,ti.transition=e}}return!1}function Fm(n,e,t){e=bo(t,e),e=Lx(n,e,1),n=Nr(n,e,1),e=wn(),n!==null&&(Ja(n,1,e),Ln(n,e))}function bt(n,e,t){if(n.tag===3)Fm(n,n,t);else for(;e!==null;){if(e.tag===3){Fm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Dr===null||!Dr.has(i))){n=bo(t,n),n=Ix(e,n,1),e=Nr(e,n,1),n=wn(),e!==null&&(Ja(e,1,n),Ln(e,n));break}}e=e.return}}function MM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=wn(),n.pingedLanes|=n.suspendedLanes&t,Zt===n&&(tn&t)===t&&(zt===4||zt===3&&(tn&130023424)===tn&&500>Lt()-Wf?ds(n,0):Gf|=t),Ln(n,e)}function Qx(n,e){e===0&&(n.mode&1?(e=dl,dl<<=1,!(dl&130023424)&&(dl=4194304)):e=1);var t=wn();n=or(n,e),n!==null&&(Ja(n,e,t),Ln(n,t))}function wM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Qx(n,t)}function bM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ie(314))}i!==null&&i.delete(e),Qx(n,t)}var Jx;Jx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Rn.current)Cn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Cn=!1,hM(n,e,t);Cn=!!(n.flags&131072)}else Cn=!1,yt&&e.flags&1048576&&ix(e,Dc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;gc(n,e),n=e.pendingProps;var r=_o(e,fn.current);fo(e,t),r=kf(null,e,i,n,r,t);var s=Of();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Pn(i)?(s=!0,Ic(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,If(e),r.updater=uu,e.stateNode=r,r._reactInternals=e,Td(e,i,n,t),e=Rd(null,e,i,!0,s,t)):(e.tag=0,yt&&s&&Ef(e),_n(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(gc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=TM(i),n=fi(i,n),r){case 0:e=Cd(null,e,i,n,t);break e;case 1:e=Em(null,e,i,n,t);break e;case 11:e=wm(null,e,i,n,t);break e;case 14:e=bm(null,e,i,fi(i.type,n),t);break e}throw Error(ie(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),Cd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),Em(n,e,i,r,t);case 3:e:{if(Ux(e),n===null)throw Error(ie(387));i=e.pendingProps,s=e.memoizedState,r=s.element,cx(n,e),kc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=bo(Error(ie(423)),e),e=Tm(n,e,i,t,r);break e}else if(i!==r){r=bo(Error(ie(424)),e),e=Tm(n,e,i,t,r);break e}else for(zn=Ir(e.stateNode.containerInfo.firstChild),Vn=e,yt=!0,mi=null,t=ax(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(So(),i===r){e=ar(n,e,t);break e}_n(n,e,i,t)}e=e.child}return e;case 5:return ux(e),n===null&&wd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,xd(i,r)?o=null:s!==null&&xd(i,s)&&(e.flags|=32),Fx(n,e),_n(n,e,o,t),e.child;case 6:return n===null&&wd(e),null;case 13:return kx(n,e,t);case 4:return Nf(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Mo(e,null,i,t):_n(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),wm(n,e,i,r,t);case 7:return _n(n,e,e.pendingProps,t),e.child;case 8:return _n(n,e,e.pendingProps.children,t),e.child;case 12:return _n(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,dt(Fc,i._currentValue),i._currentValue=o,s!==null)if(wi(s.value,o)){if(s.children===r.children&&!Rn.current){e=ar(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=nr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),bd(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ie(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),bd(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}_n(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,fo(e,t),r=ri(r),i=i(r),e.flags|=1,_n(n,e,i,t),e.child;case 14:return i=e.type,r=fi(i,e.pendingProps),r=fi(i.type,r),bm(n,e,i,r,t);case 15:return Nx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),gc(n,e),e.tag=1,Pn(i)?(n=!0,Ic(e)):n=!1,fo(e,t),Px(e,i,r),Td(e,i,r,t),Rd(null,e,i,!0,n,t);case 19:return Ox(n,e,t);case 22:return Dx(n,e,t)}throw Error(ie(156,e.tag))};function ey(n,e){return Av(n,e)}function EM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(n,e,t,i){return new EM(n,e,t,i)}function Yf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function TM(n){if(typeof n=="function")return Yf(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ff)return 11;if(n===pf)return 14}return 2}function Ur(n,e){var t=n.alternate;return t===null?(t=ei(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function yc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Yf(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ys:return fs(t.children,r,s,e);case df:o=8,r|=8;break;case $h:return n=ei(12,t,e,r|2),n.elementType=$h,n.lanes=s,n;case Zh:return n=ei(13,t,e,r),n.elementType=Zh,n.lanes=s,n;case Qh:return n=ei(19,t,e,r),n.elementType=Qh,n.lanes=s,n;case uv:return fu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case lv:o=10;break e;case cv:o=9;break e;case ff:o=11;break e;case pf:o=14;break e;case vr:o=16,i=null;break e}throw Error(ie(130,n==null?n:typeof n,""))}return e=ei(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function fs(n,e,t,i){return n=ei(7,n,i,e),n.lanes=t,n}function fu(n,e,t,i){return n=ei(22,n,i,e),n.elementType=uv,n.lanes=t,n.stateNode={isHidden:!1},n}function Ju(n,e,t){return n=ei(6,n,null,e),n.lanes=t,n}function eh(n,e,t){return e=ei(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function AM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Du(0),this.expirationTimes=Du(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Du(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Kf(n,e,t,i,r,s,o,a,l){return n=new AM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ei(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},If(s),n}function CM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ty(n){if(!n)return zr;n=n._reactInternals;e:{if(bs(n)!==n||n.tag!==1)throw Error(ie(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Pn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ie(171))}if(n.tag===1){var t=n.type;if(Pn(t))return tx(n,t,e)}return e}function ny(n,e,t,i,r,s,o,a,l){return n=Kf(t,i,!0,n,r,s,o,a,l),n.context=ty(null),t=n.current,i=wn(),r=Fr(t),s=nr(i,r),s.callback=e??null,Nr(t,s,r),n.current.lanes=r,Ja(n,r,i),Ln(n,i),n}function pu(n,e,t,i){var r=e.current,s=wn(),o=Fr(r);return t=ty(t),e.context===null?e.context=t:e.pendingContext=t,e=nr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Nr(r,e,o),n!==null&&(_i(n,r,o,s),fc(n,r,o)),o}function jc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Um(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function $f(n,e){Um(n,e),(n=n.alternate)&&Um(n,e)}function RM(){return null}var iy=typeof reportError=="function"?reportError:function(n){console.error(n)};function Zf(n){this._internalRoot=n}mu.prototype.render=Zf.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ie(409));pu(n,e,null,null)};mu.prototype.unmount=Zf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Ss(function(){pu(null,n,null,null)}),e[sr]=null}};function mu(n){this._internalRoot=n}mu.prototype.unstable_scheduleHydration=function(n){if(n){var e=Dv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<_r.length&&e!==0&&e<_r[t].priority;t++);_r.splice(t,0,n),t===0&&Uv(n)}};function Qf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function gu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function km(){}function PM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=jc(o);s.call(c)}}var o=ny(e,i,n,0,null,!1,!1,"",km);return n._reactRootContainer=o,n[sr]=o.current,Oa(n.nodeType===8?n.parentNode:n),Ss(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=jc(l);a.call(c)}}var l=Kf(n,0,!1,null,null,!1,!1,"",km);return n._reactRootContainer=l,n[sr]=l.current,Oa(n.nodeType===8?n.parentNode:n),Ss(function(){pu(e,l,t,i)}),l}function vu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=jc(o);a.call(l)}}pu(e,o,n,r)}else o=PM(t,e,n,r,i);return jc(o)}Iv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ma(e.pendingLanes);t!==0&&(vf(e,t|1),Ln(e,Lt()),!(Qe&6)&&(Eo=Lt()+500,Wr()))}break;case 13:Ss(function(){var i=or(n,1);if(i!==null){var r=wn();_i(i,n,1,r)}}),$f(n,1)}};xf=function(n){if(n.tag===13){var e=or(n,134217728);if(e!==null){var t=wn();_i(e,n,134217728,t)}$f(n,134217728)}};Nv=function(n){if(n.tag===13){var e=Fr(n),t=or(n,e);if(t!==null){var i=wn();_i(t,n,e,i)}$f(n,e)}};Dv=function(){return st};Fv=function(n,e){var t=st;try{return st=n,e()}finally{st=t}};ld=function(n,e,t){switch(e){case"input":if(td(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=au(i);if(!r)throw Error(ie(90));dv(i),td(i,r)}}}break;case"textarea":pv(n,t);break;case"select":e=t.value,e!=null&&lo(n,!!t.multiple,e,!1)}};Sv=jf;Mv=Ss;var LM={usingClientEntryPoint:!1,Events:[tl,Qs,au,yv,_v,jf]},na={findFiberByHostInstance:as,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},IM={bundleType:na.bundleType,version:na.version,rendererPackageName:na.rendererPackageName,rendererConfig:na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ev(n),n===null?null:n.stateNode},findFiberByHostInstance:na.findFiberByHostInstance||RM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{iu=wl.inject(IM),Pi=wl}catch{}}Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LM;Wn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qf(e))throw Error(ie(200));return CM(n,e,null,t)};Wn.createRoot=function(n,e){if(!Qf(n))throw Error(ie(299));var t=!1,i="",r=iy;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Kf(n,1,!1,null,null,t,!1,i,r),n[sr]=e.current,Oa(n.nodeType===8?n.parentNode:n),new Zf(e)};Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ie(188)):(n=Object.keys(n).join(","),Error(ie(268,n)));return n=Ev(e),n=n===null?null:n.stateNode,n};Wn.flushSync=function(n){return Ss(n)};Wn.hydrate=function(n,e,t){if(!gu(e))throw Error(ie(200));return vu(null,n,e,!0,t)};Wn.hydrateRoot=function(n,e,t){if(!Qf(n))throw Error(ie(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=iy;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=ny(e,null,n,1,t??null,r,!1,s,o),n[sr]=e.current,Oa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new mu(e)};Wn.render=function(n,e,t){if(!gu(e))throw Error(ie(200));return vu(null,n,e,!1,t)};Wn.unmountComponentAtNode=function(n){if(!gu(n))throw Error(ie(40));return n._reactRootContainer?(Ss(function(){vu(null,null,n,!1,function(){n._reactRootContainer=null,n[sr]=null})}),!0):!1};Wn.unstable_batchedUpdates=jf;Wn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!gu(t))throw Error(ie(200));if(n==null||n._reactInternals===void 0)throw Error(ie(38));return vu(n,e,t,!1,i)};Wn.version="18.3.1-next-f1338f8080-20240426";function ry(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ry)}catch(n){console.error(n)}}ry(),rv.exports=Wn;var NM=rv.exports,Om=NM;Yh.createRoot=Om.createRoot,Yh.hydrateRoot=Om.hydrateRoot;const Bm=n=>{let e;const t=new Set,i=(u,d)=>{const f=typeof u=="function"?u(e):u;if(!Object.is(f,e)){const p=e;e=d??(typeof f!="object"||f===null)?f:Object.assign({},e,f),t.forEach(g=>g(e,p))}},r=()=>e,l={setState:i,getState:r,getInitialState:()=>c,subscribe:u=>(t.add(u),()=>t.delete(u)),destroy:()=>{t.clear()}},c=e=n(i,r,l);return l},DM=n=>n?Bm(n):Bm;var sy={exports:{}},oy={},ay={exports:{}},ly={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var To=At;function FM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var UM=typeof Object.is=="function"?Object.is:FM,kM=To.useState,OM=To.useEffect,BM=To.useLayoutEffect,zM=To.useDebugValue;function VM(n,e){var t=e(),i=kM({inst:{value:t,getSnapshot:e}}),r=i[0].inst,s=i[1];return BM(function(){r.value=t,r.getSnapshot=e,th(r)&&s({inst:r})},[n,t,e]),OM(function(){return th(r)&&s({inst:r}),n(function(){th(r)&&s({inst:r})})},[n]),zM(t),t}function th(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!UM(n,t)}catch{return!0}}function HM(n,e){return e()}var GM=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?HM:VM;ly.useSyncExternalStore=To.useSyncExternalStore!==void 0?To.useSyncExternalStore:GM;ay.exports=ly;var WM=ay.exports;/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xu=At,jM=WM;function XM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var qM=typeof Object.is=="function"?Object.is:XM,YM=jM.useSyncExternalStore,KM=xu.useRef,$M=xu.useEffect,ZM=xu.useMemo,QM=xu.useDebugValue;oy.useSyncExternalStoreWithSelector=function(n,e,t,i,r){var s=KM(null);if(s.current===null){var o={hasValue:!1,value:null};s.current=o}else o=s.current;s=ZM(function(){function l(p){if(!c){if(c=!0,u=p,p=i(p),r!==void 0&&o.hasValue){var g=o.value;if(r(g,p))return d=g}return d=p}if(g=d,qM(u,p))return g;var x=i(p);return r!==void 0&&r(g,x)?(u=p,g):(u=p,d=x)}var c=!1,u,d,f=t===void 0?null:t;return[function(){return l(e())},f===null?void 0:function(){return l(f())}]},[e,t,i,r]);var a=YM(n,s[0],s[1]);return $M(function(){o.hasValue=!0,o.value=a},[a]),QM(a),a};sy.exports=oy;var JM=sy.exports;const e1=j0(JM),{useDebugValue:t1}=nv,{useSyncExternalStoreWithSelector:n1}=e1;const i1=n=>n;function r1(n,e=i1,t){const i=n1(n.subscribe,n.getState,n.getServerState||n.getInitialState,e,t);return t1(i),i}const zm=n=>{const e=typeof n=="function"?DM(n):n,t=(i,r)=>r1(e,i,r);return Object.assign(t,e),t},s1=n=>n?zm(n):zm;function cy(n,e){let t;try{t=n()}catch{return}return{getItem:r=>{var s;const o=l=>l===null?null:JSON.parse(l,e?.reviver),a=(s=t.getItem(r))!=null?s:null;return a instanceof Promise?a.then(o):o(a)},setItem:(r,s)=>t.setItem(r,JSON.stringify(s,e?.replacer)),removeItem:r=>t.removeItem(r)}}const qa=n=>e=>{try{const t=n(e);return t instanceof Promise?t:{then(i){return qa(i)(t)},catch(i){return this}}}catch(t){return{then(i){return this},catch(i){return qa(i)(t)}}}},o1=(n,e)=>(t,i,r)=>{let s={getStorage:()=>localStorage,serialize:JSON.stringify,deserialize:JSON.parse,partialize:m=>m,version:0,merge:(m,h)=>({...h,...m}),...e},o=!1;const a=new Set,l=new Set;let c;try{c=s.getStorage()}catch{}if(!c)return n((...m)=>{console.warn(`[zustand persist middleware] Unable to update item '${s.name}', the given storage is currently unavailable.`),t(...m)},i,r);const u=qa(s.serialize),d=()=>{const m=s.partialize({...i()});let h;const v=u({state:m,version:s.version}).then(y=>c.setItem(s.name,y)).catch(y=>{h=y});if(h)throw h;return v},f=r.setState;r.setState=(m,h)=>{f(m,h),d()};const p=n((...m)=>{t(...m),d()},i,r);let g;const x=()=>{var m;if(!c)return;o=!1,a.forEach(v=>v(i()));const h=((m=s.onRehydrateStorage)==null?void 0:m.call(s,i()))||void 0;return qa(c.getItem.bind(c))(s.name).then(v=>{if(v)return s.deserialize(v)}).then(v=>{if(v)if(typeof v.version=="number"&&v.version!==s.version){if(s.migrate)return s.migrate(v.state,v.version);console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return v.state}).then(v=>{var y;return g=s.merge(v,(y=i())!=null?y:p),t(g,!0),d()}).then(()=>{h?.(g,void 0),o=!0,l.forEach(v=>v(g))}).catch(v=>{h?.(void 0,v)})};return r.persist={setOptions:m=>{s={...s,...m},m.getStorage&&(c=m.getStorage())},clearStorage:()=>{c?.removeItem(s.name)},getOptions:()=>s,rehydrate:()=>x(),hasHydrated:()=>o,onHydrate:m=>(a.add(m),()=>{a.delete(m)}),onFinishHydration:m=>(l.add(m),()=>{l.delete(m)})},x(),g||p},a1=(n,e)=>(t,i,r)=>{let s={storage:cy(()=>localStorage),partialize:x=>x,version:0,merge:(x,m)=>({...m,...x}),...e},o=!1;const a=new Set,l=new Set;let c=s.storage;if(!c)return n((...x)=>{console.warn(`[zustand persist middleware] Unable to update item '${s.name}', the given storage is currently unavailable.`),t(...x)},i,r);const u=()=>{const x=s.partialize({...i()});return c.setItem(s.name,{state:x,version:s.version})},d=r.setState;r.setState=(x,m)=>{d(x,m),u()};const f=n((...x)=>{t(...x),u()},i,r);r.getInitialState=()=>f;let p;const g=()=>{var x,m;if(!c)return;o=!1,a.forEach(v=>{var y;return v((y=i())!=null?y:f)});const h=((m=s.onRehydrateStorage)==null?void 0:m.call(s,(x=i())!=null?x:f))||void 0;return qa(c.getItem.bind(c))(s.name).then(v=>{if(v)if(typeof v.version=="number"&&v.version!==s.version){if(s.migrate)return[!0,s.migrate(v.state,v.version)];console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return[!1,v.state];return[!1,void 0]}).then(v=>{var y;const[_,S]=v;if(p=s.merge(S,(y=i())!=null?y:f),t(p,!0),_)return u()}).then(()=>{h?.(p,void 0),p=i(),o=!0,l.forEach(v=>v(p))}).catch(v=>{h?.(void 0,v)})};return r.persist={setOptions:x=>{s={...s,...x},x.storage&&(c=x.storage)},clearStorage:()=>{c?.removeItem(s.name)},getOptions:()=>s,rehydrate:()=>g(),hasHydrated:()=>o,onHydrate:x=>(a.add(x),()=>{a.delete(x)}),onFinishHydration:x=>(l.add(x),()=>{l.delete(x)})},s.skipHydration||g(),p||f},l1=(n,e)=>"getStorage"in e||"serialize"in e||"deserialize"in e?o1(n,e):a1(n,e),c1=l1,nh=new Map;let Vm=!1;const u1={getItem:n=>{try{const e=window.localStorage.getItem(n);if(e!==null)return e}catch{}return nh.get(n)??null},setItem:(n,e)=>{if(nh.set(n,e),!Vm)try{window.localStorage.setItem(n,e)}catch{Vm=!0,console.warn("localStorage quota exceeded or unavailable; continuing with in-memory state persistence.")}},removeItem:n=>{nh.delete(n);try{window.localStorage.removeItem(n)}catch{}}},li={cohesionStrength:1.5,separationStrength:2.2,alignmentStrength:1,neighborRadius:40,separationRadius:10.5,collisionRadius:4.5,individualWeight:.35,socialWeight:.7,bodyLength:5,maxTurnRate:2.5,maxRollAngle:.6,rollSpeed:5,undulationFrequency:3.2,undulationAmplitude:.22,accelerationRate:8,directionChangeInterval:12,turnSmoothness:.98,waveDelayFactor:.2,clusterBias:.8,edgeSpeedMultiplier:1.15,burstMultiplier:2.5,compressionStrength:4,baitBallDuration:3e3,recoveryDuration:4e3,seabedAvoidanceStrength:2.5,obstacleLookAheadDistance:40,preferredDepthBand:50,whirlpoolStrength:1.8,whirlpoolRadius:110,sharkScale:8.5},ci={maxSpeed:80,maxForce:20,maxAcceleration:30},ih={fishCount:1e4,modelScale:1.8,lightingIntensity:2,metalness:.7,roughness:.45,envMapIntensity:.9,emissiveIntensity:.05,fogDensity:.007,fogColor:"#05101a",particleCount:1200,particleOpacity:.9,blueFilterIntensity:.5,selectedSpecies:"sardine",resolutionScale:1,graphicsQuality:"balanced",causticsIntensity:1,fresnelIntensity:1,bloomEnabled:!0,bloomStrength:.24,godRaysEnabled:!1,toneMappingExposure:1.08,waterSurfaceEnabled:!0,kelpEnabled:!0,bubblesEnabled:!0,mistEnabled:!0,heroShadowsEnabled:!0,contactAoEnabled:!0,bioluminescenceEnabled:!1,jellyfishEnabled:!0,volumetricLightingEnabled:!1},Hm={showWalls:!1,showGridlines:!1,showSwimmableArea:!1,wallOpacity:.05,gridlineOpacity:1,gridSize:12,wallColor:"#4A90E2",gridlineColor:"#00FFFF",transparencyEnabled:!0,transparencyDistance:150},rh={enabled:!0,scale:60,positionX:0,positionY:-40,positionZ:0,rotationX:0,rotationY:0,rotationZ:0,receiveShadows:!0,castShadows:!1},h1={fps:0,memoryUsage:0,fishCount:0,isPaused:!1,averageSpeed:0,visibleFish:0,cullingEnabled:!1,averageSize:1,sizeRange:{min:1,max:1}},d1={position:{x:68,y:16,z:0},target:{x:0,y:20,z:0}},f1={sidebarVisible:!1,hudVisible:!0,fullscreen:!1,activeSection:"behavior",selectedBehaviorPreset:"default",selectedCameraPreset:"dolly-cam"},Je=s1()(c1((n,e)=>({ui:f1,parameters:{behavior:li,physics:ci,rendering:ih,walls:Hm,seaFloor:rh},predatorVisible:!1,predatorPosition:{x:0,y:0,z:0},sharkVisible:!0,sharkPatrol:!0,performance:h1,camera:d1,cameraToast:null,whirlpoolTrigger:0,actions:{triggerWhirlpool:()=>{n(t=>({whirlpoolTrigger:(t.whirlpoolTrigger||0)+1}))},updateParameter:(t,i,r)=>{n(s=>({parameters:{...s.parameters,[t]:{...s.parameters[t],[i]:r}}}))},togglePause:()=>{n(t=>({performance:{...t.performance,isPaused:!t.performance.isPaused}}))},setSharkVisible:t=>{n({sharkVisible:t})},setSharkPatrol:t=>{n({sharkPatrol:t})},resetSimulation:()=>{n(t=>({parameters:{behavior:li,physics:ci,rendering:{...ih,fishCount:t.parameters.rendering.fishCount||1e4},walls:Hm,seaFloor:rh},ui:{...t.ui,selectedBehaviorPreset:"default"},performance:{...t.performance,isPaused:!1}}))},loadPreset:t=>{const r={calm:{behavior:{...li,cohesionStrength:.3,separationStrength:.6,alignmentStrength:.4,socialWeight:.3,individualWeight:.7,waveDelayFactor:.1,clusterBias:.2},physics:{...ci,maxSpeed:30}},tight:{behavior:{...li,cohesionStrength:.8,separationStrength:.4,alignmentStrength:.9,socialWeight:.7,individualWeight:.3,separationRadius:6,collisionRadius:2.5,waveDelayFactor:.8,clusterBias:.9},physics:{...ci,maxSpeed:50}},scattered:{behavior:{...li,cohesionStrength:.2,separationStrength:1.2,alignmentStrength:.3,socialWeight:.2,individualWeight:.8,neighborRadius:15,separationRadius:12,collisionRadius:6,waveDelayFactor:0,clusterBias:0},physics:{...ci,maxSpeed:80}},aggressive:{behavior:{...li,cohesionStrength:.6,separationStrength:.3,alignmentStrength:1,socialWeight:.8,individualWeight:.2,maxTurnRate:2,accelerationRate:5,waveDelayFactor:.3,clusterBias:.6},physics:{...ci,maxSpeed:60,maxForce:15}},gentle:{behavior:{...li,cohesionStrength:.5,separationStrength:.9,alignmentStrength:.7,socialWeight:.4,individualWeight:.6,maxTurnRate:1,accelerationRate:1.5,waveDelayFactor:.6,clusterBias:.4},physics:{...ci,maxSpeed:25,maxForce:8}},chaotic:{behavior:{...li,cohesionStrength:.1,separationStrength:1.5,alignmentStrength:.2,socialWeight:.1,individualWeight:.9,directionChangeInterval:2,maxTurnRate:2.5,waveDelayFactor:0,clusterBias:.1},physics:{...ci,maxSpeed:70,maxForce:20}},organized:{behavior:{...li,cohesionStrength:.7,separationStrength:.6,alignmentStrength:1,socialWeight:.8,individualWeight:.2,neighborRadius:30,turnSmoothness:.9,waveDelayFactor:.5,clusterBias:.7},physics:{...ci,maxSpeed:45,maxForce:12}},minimal:{behavior:{...li,cohesionStrength:.6,separationStrength:1,alignmentStrength:.5,socialWeight:.5,individualWeight:.5,waveDelayFactor:.2,clusterBias:.3},physics:{...ci,maxSpeed:35,maxForce:9}}}[t];r&&n(s=>({parameters:{...s.parameters,behavior:{...s.parameters.behavior,...r.behavior},physics:{...s.parameters.physics,...r.physics},rendering:s.parameters.rendering,walls:s.parameters.walls,seaFloor:s.parameters.seaFloor},ui:{...s.ui,selectedBehaviorPreset:t},performance:{...s.performance,isPaused:!1}}))},loadCameraPreset:t=>{const r={default:{position:{x:100,y:40,z:90},target:{x:0,y:20,z:0}},"single-fish":{position:{x:6,y:4.5,z:-14},target:{x:0,y:20,z:0}},follow:{position:{x:0,y:32,z:-75},target:{x:0,y:20,z:0}},action:{position:{x:35,y:22,z:55},target:{x:0,y:20,z:0}},"dolly-cam":{position:{x:68,y:16,z:0},target:{x:0,y:20,z:0}},close:{position:{x:4,y:2.5,z:-8},target:{x:0,y:20,z:0}}}[t];if(r){const o={default:{name:"Free Orbit Overview",desc:"Wide oceanic perspective with 360° rotation",icon:"🌐"},"single-fish":{name:"Single Sardine Focus",desc:"Companion camera tracking an individual fish",icon:"🐟"},follow:{name:"School Follow Orbit",desc:"Cinematic trailing camera tracking the bait ball",icon:"🌊"},action:{name:"Dynamic Action Cam",desc:"High-speed chase view undulating through the school",icon:"⚡"},"dolly-cam":{name:"Cinematic Dolly View",desc:"Smooth horizontal glide keeping the school centered",icon:"🎥"},close:{name:"Macro Detail View",desc:"Intimate close-up showing iridescent scales and fin movement",icon:"🔍"}}[t]||{name:t,desc:"Cinematic Camera",icon:"🎥"};n(a=>({camera:r,cameraToast:{preset:t,name:o.name,desc:o.desc,icon:o.icon,timestamp:Date.now()},ui:{...a.ui,selectedCameraPreset:t}})),t==="single-fish"&&console.log("Single fish camera mode activated")}},cycleCamera:()=>{const t=["default","single-fish","follow","action","dolly-cam","close"],i=e().ui.selectedCameraPreset,s=(t.indexOf(i)+1)%t.length,o=t[s];e().actions.loadCameraPreset(o)},clearCameraToast:()=>{n({cameraToast:null})},updateCamera:t=>{n(i=>({camera:t}))},toggleSidebar:()=>{n(t=>({ui:{...t.ui,sidebarVisible:!t.ui.sidebarVisible}}))},toggleHUD:()=>{n(t=>({ui:{...t.ui,hudVisible:!t.ui.hudVisible}}))},setActiveSection:t=>{n(i=>({ui:{...i.ui,activeSection:t}}))},updatePerformance:t=>{n(i=>({performance:{...i.performance,...t}}))},toggleWalls:()=>{n(t=>({parameters:{...t.parameters,walls:{...t.parameters.walls,showWalls:!t.parameters.walls.showWalls}}}))},toggleGridlines:()=>{n(t=>({parameters:{...t.parameters,walls:{...t.parameters.walls,showGridlines:!t.parameters.walls.showGridlines}}}))},updateWallParameter:(t,i)=>{n(r=>({parameters:{...r.parameters,walls:{...r.parameters.walls,[t]:i}}}))},toggleSeaFloor:()=>{n(t=>({parameters:{...t.parameters,seaFloor:{...t.parameters.seaFloor,enabled:!t.parameters.seaFloor.enabled}}}))},updateSeaFloorParameter:(t,i)=>{n(r=>({parameters:{...r.parameters,seaFloor:{...r.parameters.seaFloor,[t]:i}}}))},applyGraphicsQuality:t=>{const i={performance:{graphicsQuality:"performance",bloomEnabled:!1,godRaysEnabled:!1,causticsIntensity:.6,fresnelIntensity:.7,waterSurfaceEnabled:!1,kelpEnabled:!1,bubblesEnabled:!1,mistEnabled:!1,heroShadowsEnabled:!1,contactAoEnabled:!1,jellyfishEnabled:!1,volumetricLightingEnabled:!1,resolutionScale:.85},balanced:{graphicsQuality:"balanced",bloomEnabled:!0,bloomStrength:.22,godRaysEnabled:!1,causticsIntensity:.9,fresnelIntensity:.9,waterSurfaceEnabled:!0,kelpEnabled:!0,bubblesEnabled:!0,mistEnabled:!0,heroShadowsEnabled:!0,contactAoEnabled:!0,jellyfishEnabled:!0,volumetricLightingEnabled:!1,resolutionScale:1},cinematic:{graphicsQuality:"cinematic",bloomEnabled:!0,bloomStrength:.28,godRaysEnabled:!0,causticsIntensity:1,fresnelIntensity:1,waterSurfaceEnabled:!0,kelpEnabled:!0,bubblesEnabled:!0,mistEnabled:!0,heroShadowsEnabled:!0,contactAoEnabled:!0,jellyfishEnabled:!0,volumetricLightingEnabled:!0,resolutionScale:1}};n(r=>({parameters:{...r.parameters,rendering:{...r.parameters.rendering,...i[t]}}}))}}}),{name:"sardines-simulation-storage",storage:cy(()=>u1),partialize:n=>({parameters:n.parameters,ui:n.ui}),onRehydrateStorage:()=>n=>{n&&(n.parameters.behavior={...li},n.parameters.seaFloor={...rh},n.parameters.rendering={...ih},n.parameters.physics={...ci},n.ui.sidebarVisible=!1,n.ui.selectedCameraPreset="dolly-cam",n.camera={position:{x:68,y:16,z:0},target:{x:0,y:20,z:0}},console.log("🌀 CIRCULAR FORMATIONS & SPEED RESET APPLIED"))}}));/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jf="158",Ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},p1=0,Gm=1,m1=2,uy=1,g1=2,Xi=3,Ii=0,In=1,Ct=2,ir=0,kr=1,Ya=2,Wm=3,jm=4,v1=5,rs=100,x1=101,y1=102,Xm=103,qm=104,_1=200,S1=201,M1=202,w1=203,Vd=204,Hd=205,b1=206,E1=207,T1=208,A1=209,C1=210,R1=211,P1=212,L1=213,I1=214,N1=0,D1=1,F1=2,Xc=3,U1=4,k1=5,O1=6,B1=7,ep=0,z1=1,V1=2,Or=0,hy=1,dy=2,fy=3,tp=4,H1=5,Ym="attached",G1="detached",py=300,Ao=301,Co=302,qc=303,Gd=304,yu=306,pn=1e3,dn=1001,Yc=1002,Et=1003,Wd=1004,_c=1005,It=1006,my=1007,oi=1008,Nn=1009,W1=1010,j1=1011,np=1012,gy=1013,Er=1014,gi=1015,Si=1016,vy=1017,xy=1018,ps=1020,X1=1021,Ot=1023,q1=1024,Y1=1025,ms=1026,Ro=1027,K1=1028,yy=1029,$1=1030,_y=1031,Sy=1033,sh=33776,oh=33777,ah=33778,lh=33779,Km=35840,$m=35841,Zm=35842,Qm=35843,Z1=36196,Jm=37492,eg=37496,tg=37808,ng=37809,ig=37810,rg=37811,sg=37812,og=37813,ag=37814,lg=37815,cg=37816,ug=37817,hg=37818,dg=37819,fg=37820,pg=37821,ch=36492,mg=36494,gg=36495,Q1=36283,vg=36284,xg=36285,yg=36286,J1=2200,ew=2201,tw=2202,Ka=2300,Po=2301,uh=2302,so=2400,oo=2401,Kc=2402,ip=2500,nw=2501,iw=0,My=1,jd=2,wy=3e3,gs=3001,rw=3200,sw=3201,rp=0,ow=1,$t="",mt="srgb",rn="srgb-linear",sp="display-p3",_u="display-p3-linear",$c="linear",ht="srgb",Zc="rec709",Qc="p3",Cs=7680,_g=519,aw=512,lw=513,cw=514,uw=515,hw=516,dw=517,fw=518,pw=519,Xd=35044,hh=35048,Sg="300 es",qd=1035,tr=2e3,Jc=2001;class jr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mg=1234567;const mo=Math.PI/180,Lo=180/Math.PI;function Mi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function op(n,e){return(n%e+e)%e}function mw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function gw(n,e,t){return n!==e?(t-n)/(e-n):0}function Ca(n,e,t){return(1-t)*n+t*e}function vw(n,e,t,i){return Ca(n,e,1-Math.exp(-t*i))}function xw(n,e=1){return e-Math.abs(op(n,e*2)-e)}function yw(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _w(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sw(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mw(n,e){return n+Math.random()*(e-n)}function ww(n){return n*(.5-Math.random())}function bw(n){n!==void 0&&(Mg=n);let e=Mg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ew(n){return n*mo}function Tw(n){return n*Lo}function Yd(n){return(n&n-1)===0&&n!==0}function by(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function eu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Aw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Pt={DEG2RAD:mo,RAD2DEG:Lo,generateUUID:Mi,clamp:en,euclideanModulo:op,mapLinear:mw,inverseLerp:gw,lerp:Ca,damp:vw,pingpong:xw,smoothstep:yw,smootherstep:_w,randInt:Sw,randFloat:Mw,randFloatSpread:ww,seededRandom:bw,degToRad:Ew,radToDeg:Tw,isPowerOfTwo:Yd,ceilPowerOfTwo:by,floorPowerOfTwo:eu,setQuaternionFromProperEuler:Aw,normalize:ot,denormalize:Ri};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,i,r,s,o,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],h=r[6],v=r[1],y=r[4],_=r[7],S=r[2],b=r[5],w=r[8];return s[0]=o*x+a*v+l*S,s[3]=o*m+a*y+l*b,s[6]=o*h+a*_+l*w,s[1]=c*x+u*v+d*S,s[4]=c*m+u*y+d*b,s[7]=c*h+u*_+d*w,s[2]=f*x+p*v+g*S,s[5]=f*m+p*y+g*b,s[8]=f*h+p*_+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dh.makeScale(e,t)),this}rotate(e){return this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const dh=new We;function Ey(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cw(){const n=$a("canvas");return n.style.display="block",n}const wg={};function Ra(n){n in wg||(wg[n]=!0,console.warn(n))}const bg=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Eg=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bl={[rn]:{transfer:$c,primaries:Zc,toReference:n=>n,fromReference:n=>n},[mt]:{transfer:ht,primaries:Zc,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[_u]:{transfer:$c,primaries:Qc,toReference:n=>n.applyMatrix3(Eg),fromReference:n=>n.applyMatrix3(bg)},[sp]:{transfer:ht,primaries:Qc,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Eg),fromReference:n=>n.applyMatrix3(bg).convertLinearToSRGB()}},Rw=new Set([rn,_u]),et={enabled:!0,_workingColorSpace:rn,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(n){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!n},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Rw.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=bl[e].toReference,r=bl[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return bl[n].primaries},getTransfer:function(n){return n===$t?$c:bl[n].transfer}};function go(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fh(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class Ty{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=$a("canvas")),Rs.width=e.width,Rs.height=e.height;const i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$a("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=go(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(go(t[i]/255)*255):t[i]=go(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Pw=0;class Ay{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pw++}),this.uuid=Mi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ph(r[o].image)):s.push(ph(r[o]))}else s=ph(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ty.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lw=0;class Qt extends jr{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,i=dn,r=dn,s=It,o=oi,a=Ot,l=Nn,c=Qt.DEFAULT_ANISOTROPY,u=$t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lw++}),this.uuid=Mi(),this.name="",this.source=new Ay(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ra("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===gs?mt:$t),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==py)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ra("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?gs:wy}set encoding(e){Ra("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gs?mt:$t}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=py;Qt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(p+1)/2,S=(h+1)/2,b=(u+f)/4,w=(d+x)/4,P=(g+m)/4;return y>_&&y>S?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=b/i,s=w/i):_>S?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=P/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=w/s,r=P/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+h-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iw extends jr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ra("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gs?mt:$t),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Qt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ay(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Iw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Cy extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nw extends Qt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==f||c!==p||u!==g){let m=1-a;const h=l*f+c*p+u*g+d*x,v=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const S=Math.sqrt(y),b=Math.atan2(S,h*v);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}const _=a*v;if(l=l*m+f*_,c=c*m+p*_,u=u*m+g*_,d=d*m+x*_,m===1-a){const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-a*p,e[t+2]=c*g+u*p+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,i=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mh=new C,Tg=new Dn;class Di{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Tl.subVectors(this.max,ia),Ps.subVectors(e.a,ia),Ls.subVectors(e.b,ia),Is.subVectors(e.c,ia),ur.subVectors(Ls,Ps),hr.subVectors(Is,Ls),$r.subVectors(Ps,Is);let t=[0,-ur.z,ur.y,0,-hr.z,hr.y,0,-$r.z,$r.y,ur.z,0,-ur.x,hr.z,0,-hr.x,$r.z,0,-$r.x,-ur.y,ur.x,0,-hr.y,hr.x,0,-$r.y,$r.x,0];return!gh(t,Ps,Ls,Is,Tl)||(t=[1,0,0,0,1,0,0,0,1],!gh(t,Ps,Ls,Is,Tl))?!1:(Al.crossVectors(ur,hr),t=[Al.x,Al.y,Al.z],gh(t,Ps,Ls,Is,Tl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Oi=[new C,new C,new C,new C,new C,new C,new C,new C],ui=new C,El=new Di,Ps=new C,Ls=new C,Is=new C,ur=new C,hr=new C,$r=new C,ia=new C,Tl=new C,Al=new C,Zr=new C;function gh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Zr.fromArray(n,s);const a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=e.dot(Zr),c=t.dot(Zr),u=i.dot(Zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Dw=new Di,ra=new C,vh=new C;class Fi{constructor(e=new C,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Dw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);const t=ra.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ra,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(vh)),this.expandByPoint(ra.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bi=new C,xh=new C,Cl=new C,dr=new C,yh=new C,Rl=new C,_h=new C;class Vo{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xh.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(xh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Cl),a=dr.dot(this.direction),l=-dr.dot(Cl),c=dr.lengthSq(),u=Math.abs(1-o*o);let d,f,p,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const x=1/u;d*=x,f*=x,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(xh).addScaledVector(Cl,f),p}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);const i=Bi.dot(this.direction),r=Bi.dot(Bi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,r,s){yh.subVectors(t,e),Rl.subVectors(i,e),_h.crossVectors(yh,Rl);let o=this.direction.dot(_h),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);const l=a*this.direction.dot(Rl.crossVectors(dr,Rl));if(l<0)return null;const c=a*this.direction.dot(yh.cross(dr));if(c<0||l+c>o)return null;const u=-a*dr.dot(_h);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,i,r,s,o,a,l,c,u,d,f,p,g,x,m){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,p,g,x,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fw,e,Uw)}lookAt(e,t,i){const r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),fr.crossVectors(i,kn),fr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),fr.crossVectors(i,kn)),fr.normalize(),Pl.crossVectors(kn,fr),r[0]=fr.x,r[4]=Pl.x,r[8]=kn.x,r[1]=fr.y,r[5]=Pl.y,r[9]=kn.y,r[2]=fr.z,r[6]=Pl.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],h=i[14],v=i[3],y=i[7],_=i[11],S=i[15],b=r[0],w=r[4],P=r[8],M=r[12],E=r[1],U=r[5],O=r[9],j=r[13],I=r[2],k=r[6],q=r[10],K=r[14],B=r[3],G=r[7],z=r[11],D=r[15];return s[0]=o*b+a*E+l*I+c*B,s[4]=o*w+a*U+l*k+c*G,s[8]=o*P+a*O+l*q+c*z,s[12]=o*M+a*j+l*K+c*D,s[1]=u*b+d*E+f*I+p*B,s[5]=u*w+d*U+f*k+p*G,s[9]=u*P+d*O+f*q+p*z,s[13]=u*M+d*j+f*K+p*D,s[2]=g*b+x*E+m*I+h*B,s[6]=g*w+x*U+m*k+h*G,s[10]=g*P+x*O+m*q+h*z,s[14]=g*M+x*j+m*K+h*D,s[3]=v*b+y*E+_*I+S*B,s[7]=v*w+y*U+_*k+S*G,s[11]=v*P+y*O+_*q+S*z,s[15]=v*M+y*j+_*K+S*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*p-i*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*d-t*a*p-s*o*d+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-t*l*d+t*a*f+r*o*d-i*o*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],h=e[15],v=d*m*c-x*f*c+x*l*p-a*m*p-d*l*h+a*f*h,y=g*f*c-u*m*c-g*l*p+o*m*p+u*l*h-o*f*h,_=u*x*c-g*d*c+g*a*p-o*x*p-u*a*h+o*d*h,S=g*d*l-u*x*l-g*a*f+o*x*f+u*a*m-o*d*m,b=t*v+i*y+r*_+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=v*w,e[1]=(x*f*s-d*m*s-x*r*p+i*m*p+d*r*h-i*f*h)*w,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*h+i*l*h)*w,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*p-i*l*p)*w,e[4]=y*w,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*h+t*f*h)*w,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*w,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*w,e[8]=_*w,e[9]=(g*d*s-u*x*s-g*i*p+t*x*p+u*i*h-t*d*h)*w,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*h+t*a*h)*w,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*p-t*a*p)*w,e[12]=S*w,e[13]=(u*x*r-g*d*r+g*i*f-t*x*f-u*i*m+t*d*m)*w,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*w,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*f+t*a*f)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,p=s*u,g=s*d,x=o*u,m=o*d,h=a*d,v=l*c,y=l*u,_=l*d,S=i.x,b=i.y,w=i.z;return r[0]=(1-(x+h))*S,r[1]=(p+_)*S,r[2]=(g-y)*S,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(f+h))*b,r[6]=(m+v)*b,r[7]=0,r[8]=(g+y)*w,r[9]=(m-v)*w,r[10]=(1-(f+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ns.set(r[0],r[1],r[2]).length();const o=Ns.set(r[4],r[5],r[6]).length(),a=Ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hi.copy(this);const c=1/s,u=1/o,d=1/a;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,t.setFromRotationMatrix(hi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=tr){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let p,g;if(a===tr)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Jc)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=tr){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*c,p=(i+r)*u;let g,x;if(a===tr)g=(o+s)*d,x=-2*d;else if(a===Jc)g=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ns=new C,hi=new Ue,Fw=new C(0,0,0),Uw=new C(1,1,1),fr=new C,Pl=new C,kn=new C,Ag=new Ue,Cg=new Dn;class Io{constructor(e=0,t=0,i=0,r=Io.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-en(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ag.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ag,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Io.DEFAULT_ORDER="XYZ";class ap{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kw=0;const Rg=new C,Ds=new Dn,zi=new Ue,Ll=new C,sa=new C,Ow=new C,Bw=new Dn,Pg=new C(1,0,0),Lg=new C(0,1,0),Ig=new C(0,0,1),zw={type:"added"},Vw={type:"removed"};class ct extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kw++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ct.DEFAULT_UP.clone();const e=new C,t=new Io,i=new Dn,r=new C(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new We}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new ap,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Pg,e)}rotateY(e){return this.rotateOnAxis(Lg,e)}rotateZ(e){return this.rotateOnAxis(Ig,e)}translateOnAxis(e,t){return Rg.copy(e).applyQuaternion(this.quaternion),this.position.add(Rg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pg,e)}translateY(e){return this.translateOnAxis(Lg,e)}translateZ(e){return this.translateOnAxis(Ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ll.copy(e):Ll.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(sa,Ll,this.up):zi.lookAt(Ll,sa,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),Ds.setFromRotationMatrix(zi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(zw)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vw)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t){let i=[];this[e]===t&&i.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(e,t);o.length>0&&(i=i.concat(o))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,Ow),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Bw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}ct.DEFAULT_UP=new C(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new C,Vi=new C,Sh=new C,Hi=new C,Fs=new C,Us=new C,Ng=new C,Mh=new C,wh=new C,bh=new C;let Il=!1;class Qn{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),di.subVectors(e,t),r.cross(di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){di.subVectors(r,t),Vi.subVectors(i,t),Sh.subVectors(e,t);const o=di.dot(di),a=di.dot(Vi),l=di.dot(Sh),c=Vi.dot(Vi),u=Vi.dot(Sh),d=o*c-a*a;if(d===0)return s.set(-2,-1,-1);const f=1/d,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Hi),Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getUV(e,t,i,r,s,o,a,l){return Il===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Il=!0),this.getInterpolation(e,t,i,r,s,o,a,l)}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Hi),l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l}static isFrontFacing(e,t,i,r){return di.subVectors(i,t),Vi.subVectors(e,t),di.cross(Vi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Il===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Il=!0),Qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Fs.subVectors(r,i),Us.subVectors(s,i),Mh.subVectors(e,i);const l=Fs.dot(Mh),c=Us.dot(Mh);if(l<=0&&c<=0)return t.copy(i);wh.subVectors(e,r);const u=Fs.dot(wh),d=Us.dot(wh);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Fs,o);bh.subVectors(e,s);const p=Fs.dot(bh),g=Us.dot(bh);if(g>=0&&p<=g)return t.copy(s);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Us,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Ng.subVectors(s,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Ng,a);const h=1/(m+x+f);return o=x*h,a=f*h,t.copy(i).addScaledVector(Fs,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Nl={h:0,s:0,l:0};function Eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ee{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=op(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Eh(o,s,e+1/3),this.g=Eh(o,s,e),this.b=Eh(o,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=mt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const i=Ry[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}copyLinearToSRGB(e){return this.r=fh(e.r),this.g=fh(e.g),this.b=fh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return et.fromWorkingColorSpace(ln.copy(this),e),Math.round(en(ln.r*255,0,255))*65536+Math.round(en(ln.g*255,0,255))*256+Math.round(en(ln.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(ln.copy(this),t);const i=ln.r,r=ln.g,s=ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=mt){et.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,r=ln.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(Nl);const i=Ca(pr.h,Nl.h,t),r=Ca(pr.s,Nl.s,t),s=Ca(pr.l,Nl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new ee;ee.NAMES=Ry;let Hw=0;class ni extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=kr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Hd,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Xc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vd&&(i.blendSrc=this.blendSrc),this.blendDst!==Hd&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_g&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class vi extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new C,Dl=new me;class Tt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xd,this.updateRange={offset:0,count:-1},this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xd&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class Py extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ly extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Gw=0;const qn=new Ue,Th=new ct,ks=new C,On=new Di,oa=new Di,Yt=new C;class Ht extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gw++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ey(e)?Ly:Py)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ft(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(On.min,oa.min),On.expandByPoint(Yt),Yt.addVectors(On.max,oa.max),On.expandByPoint(Yt)):(On.expandByPoint(oa.min),On.expandByPoint(oa.max))}On.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yt.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(e,c),Yt.add(ks)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let E=0;E<a;E++)c[E]=new C,u[E]=new C;const d=new C,f=new C,p=new C,g=new me,x=new me,m=new me,h=new C,v=new C;function y(E,U,O){d.fromArray(r,E*3),f.fromArray(r,U*3),p.fromArray(r,O*3),g.fromArray(o,E*2),x.fromArray(o,U*2),m.fromArray(o,O*2),f.sub(d),p.sub(d),x.sub(g),m.sub(g);const j=1/(x.x*m.y-m.x*x.y);isFinite(j)&&(h.copy(f).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(j),v.copy(p).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(j),c[E].add(h),c[U].add(h),c[O].add(h),u[E].add(v),u[U].add(v),u[O].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let E=0,U=_.length;E<U;++E){const O=_[E],j=O.start,I=O.count;for(let k=j,q=j+I;k<q;k+=3)y(i[k+0],i[k+1],i[k+2])}const S=new C,b=new C,w=new C,P=new C;function M(E){w.fromArray(s,E*3),P.copy(w);const U=c[E];S.copy(U),S.sub(w.multiplyScalar(w.dot(U))).normalize(),b.crossVectors(P,U);const j=b.dot(u[E])<0?-1:1;l[E*4]=S.x,l[E*4+1]=S.y,l[E*4+2]=S.z,l[E*4+3]=j}for(let E=0,U=_.length;E<U;++E){const O=_[E],j=O.start,I=O.count;for(let k=j,q=j+I;k<q;k+=3)M(i[k+0]),M(i[k+1]),M(i[k+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new C,s=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new Tt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dg=new Ue,Qr=new Vo,Fl=new Fi,Fg=new C,Os=new C,Bs=new C,zs=new C,Ah=new C,Ul=new C,kl=new me,Ol=new me,Bl=new me,Ug=new C,kg=new C,Og=new C,zl=new C,Vl=new C;class Ke extends ct{constructor(e=new Ht,t=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ul.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Ah.fromBufferAttribute(d,e),o?Ul.addScaledVector(Ah,u):Ul.addScaledVector(Ah.sub(t),u))}t.add(Ul)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(Fl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Fl,Fg)===null||Qr.origin.distanceToSquared(Fg)>(e.far-e.near)**2))&&(Dg.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(Dg),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=y;_<S;_+=3){const b=a.getX(_),w=a.getX(_+1),P=a.getX(_+2);r=Hl(this,h,e,i,c,u,d,b,w,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){const v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);r=Hl(this,o,e,i,c,u,d,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,S=y;_<S;_+=3){const b=_,w=_+1,P=_+2;r=Hl(this,h,e,i,c,u,d,b,w,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){const v=m,y=m+1,_=m+2;r=Hl(this,o,e,i,c,u,d,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Ww(n,e,t,i,r,s,o,a){let l;if(e.side===In?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ii,a),l===null)return null;Vl.copy(a),Vl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vl);return c<t.near||c>t.far?null:{distance:c,point:Vl.clone(),object:n}}function Hl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Os),n.getVertexPosition(l,Bs),n.getVertexPosition(c,zs);const u=Ww(n,e,t,i,Os,Bs,zs,zl);if(u){r&&(kl.fromBufferAttribute(r,a),Ol.fromBufferAttribute(r,l),Bl.fromBufferAttribute(r,c),u.uv=Qn.getInterpolation(zl,Os,Bs,zs,kl,Ol,Bl,new me)),s&&(kl.fromBufferAttribute(s,a),Ol.fromBufferAttribute(s,l),Bl.fromBufferAttribute(s,c),u.uv1=Qn.getInterpolation(zl,Os,Bs,zs,kl,Ol,Bl,new me),u.uv2=u.uv1),o&&(Ug.fromBufferAttribute(o,a),kg.fromBufferAttribute(o,l),Og.fromBufferAttribute(o,c),u.normal=Qn.getInterpolation(zl,Os,Bs,zs,Ug,kg,Og,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new C,materialIndex:0};Qn.getNormal(Os,Bs,zs,d.normal),u.face=d}return u}class Ho extends Ht{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function g(x,m,h,v,y,_,S,b,w,P,M){const E=_/w,U=S/P,O=_/2,j=S/2,I=b/2,k=w+1,q=P+1;let K=0,B=0;const G=new C;for(let z=0;z<q;z++){const D=z*U-j;for(let H=0;H<k;H++){const he=H*E-O;G[x]=he*v,G[m]=D*y,G[h]=I,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[h]=b>0?1:-1,u.push(G.x,G.y,G.z),d.push(H/w),d.push(1-z/P),K+=1}}for(let z=0;z<P;z++)for(let D=0;D<w;D++){const H=f+D+k*z,he=f+D+k*(z+1),de=f+(D+1)+k*(z+1),fe=f+(D+1)+k*z;l.push(H,he,fe),l.push(he,de,fe),B+=6}a.addGroup(p,B,M),p+=B,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function No(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yn(n){const e={};for(let t=0;t<n.length;t++){const i=No(n[t]);for(const r in i)e[r]=i[r]}return e}function jw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iy(n){return n.getRenderTarget()===null?n.outputColorSpace:et.workingColorSpace}const xi={clone:No,merge:yn};var Xw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xt extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xw,this.fragmentShader=qw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=jw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class lp extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Sn extends lp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(mo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vs=-90,Hs=1;class Yw extends ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Sn(Vs,Hs,e,t);r.layers=this.layers,this.add(r);const s=new Sn(Vs,Hs,e,t);s.layers=this.layers,this.add(s);const o=new Sn(Vs,Hs,e,t);o.layers=this.layers,this.add(o);const a=new Sn(Vs,Hs,e,t);a.layers=this.layers,this.add(a);const l=new Sn(Vs,Hs,e,t);l.layers=this.layers,this.add(l);const c=new Sn(Vs,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===tr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ny extends Qt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ao,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kw extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ra("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gs?mt:$t),this.texture=new Ny(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:It}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ho(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:ir});s.uniforms.tEquirect.value=t;const o=new Ke(r,s),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=It),new Yw(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Ch=new C,$w=new C,Zw=new We;class Ki{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ch.subVectors(i,t).cross($w.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Zw.getNormalMatrix(e),r=this.coplanarPoint(Ch).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jr=new Fi,Gl=new C;class cp{constructor(e=new Ki,t=new Ki,i=new Ki,r=new Ki,s=new Ki,o=new Ki){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=tr){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],h=r[12],v=r[13],y=r[14],_=r[15];if(i[0].setComponents(l-s,f-c,m-p,_-h).normalize(),i[1].setComponents(l+s,f+c,m+p,_+h).normalize(),i[2].setComponents(l+o,f+u,m+g,_+v).normalize(),i[3].setComponents(l-o,f-u,m-g,_-v).normalize(),i[4].setComponents(l-a,f-d,m-x,_-y).normalize(),t===tr)i[5].setComponents(l+a,f+d,m+x,_+y).normalize();else if(t===Jc)i[5].setComponents(a,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Gl.x=r.normal.x>0?e.max.x:e.min.x,Gl.y=r.normal.y>0?e.max.y:e.min.y,Gl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dy(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Qw(n,e){const t=e.isWebGL2,i=new WeakMap;function r(c,u){const d=c.array,f=c.usage,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,d,f),c.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,d){const f=u.array,p=u.updateRange;n.bindBuffer(d,c),p.count===-1?n.bufferSubData(d,0,f):(t?n.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(d,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=i.get(c);d===void 0?i.set(c,r(c,u)):d.version<c.version&&(s(d.buffer,c,u),d.version=c.version)}return{get:o,remove:a,update:l}}class Vr extends Ht{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let h=0;h<u;h++){const v=h*f-o;for(let y=0;y<c;y++){const _=y*d-s;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const y=v+c*h,_=v+c*(h+1),S=v+1+c*(h+1),b=v+1+c*h;p.push(y,_,b),p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Jw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ib=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ub=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,yb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_b=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mb=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cb=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Rb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ob=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bb=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,zb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,$b=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,iE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,rE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,aE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,dE=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,fE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,pE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_E=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ME=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,NE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,DE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,FE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,UE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,OE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,WE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,KE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $E=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nT=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,rT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,oT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uT=`#include <common>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_T=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ST=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ET=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TT=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,CT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:Jw,alphahash_pars_fragment:eb,alphamap_fragment:tb,alphamap_pars_fragment:nb,alphatest_fragment:ib,alphatest_pars_fragment:rb,aomap_fragment:sb,aomap_pars_fragment:ob,begin_vertex:ab,beginnormal_vertex:lb,bsdfs:cb,iridescence_fragment:ub,bumpmap_pars_fragment:hb,clipping_planes_fragment:db,clipping_planes_pars_fragment:fb,clipping_planes_pars_vertex:pb,clipping_planes_vertex:mb,color_fragment:gb,color_pars_fragment:vb,color_pars_vertex:xb,color_vertex:yb,common:_b,cube_uv_reflection_fragment:Sb,defaultnormal_vertex:Mb,displacementmap_pars_vertex:wb,displacementmap_vertex:bb,emissivemap_fragment:Eb,emissivemap_pars_fragment:Tb,colorspace_fragment:Ab,colorspace_pars_fragment:Cb,envmap_fragment:Rb,envmap_common_pars_fragment:Pb,envmap_pars_fragment:Lb,envmap_pars_vertex:Ib,envmap_physical_pars_fragment:Wb,envmap_vertex:Nb,fog_vertex:Db,fog_pars_vertex:Fb,fog_fragment:Ub,fog_pars_fragment:kb,gradientmap_pars_fragment:Ob,lightmap_fragment:Bb,lightmap_pars_fragment:zb,lights_lambert_fragment:Vb,lights_lambert_pars_fragment:Hb,lights_pars_begin:Gb,lights_toon_fragment:jb,lights_toon_pars_fragment:Xb,lights_phong_fragment:qb,lights_phong_pars_fragment:Yb,lights_physical_fragment:Kb,lights_physical_pars_fragment:$b,lights_fragment_begin:Zb,lights_fragment_maps:Qb,lights_fragment_end:Jb,logdepthbuf_fragment:eE,logdepthbuf_pars_fragment:tE,logdepthbuf_pars_vertex:nE,logdepthbuf_vertex:iE,map_fragment:rE,map_pars_fragment:sE,map_particle_fragment:oE,map_particle_pars_fragment:aE,metalnessmap_fragment:lE,metalnessmap_pars_fragment:cE,morphcolor_vertex:uE,morphnormal_vertex:hE,morphtarget_pars_vertex:dE,morphtarget_vertex:fE,normal_fragment_begin:pE,normal_fragment_maps:mE,normal_pars_fragment:gE,normal_pars_vertex:vE,normal_vertex:xE,normalmap_pars_fragment:yE,clearcoat_normal_fragment_begin:_E,clearcoat_normal_fragment_maps:SE,clearcoat_pars_fragment:ME,iridescence_pars_fragment:wE,opaque_fragment:bE,packing:EE,premultiplied_alpha_fragment:TE,project_vertex:AE,dithering_fragment:CE,dithering_pars_fragment:RE,roughnessmap_fragment:PE,roughnessmap_pars_fragment:LE,shadowmap_pars_fragment:IE,shadowmap_pars_vertex:NE,shadowmap_vertex:DE,shadowmask_pars_fragment:FE,skinbase_vertex:UE,skinning_pars_vertex:kE,skinning_vertex:OE,skinnormal_vertex:BE,specularmap_fragment:zE,specularmap_pars_fragment:VE,tonemapping_fragment:HE,tonemapping_pars_fragment:GE,transmission_fragment:WE,transmission_pars_fragment:jE,uv_pars_fragment:XE,uv_pars_vertex:qE,uv_vertex:YE,worldpos_vertex:KE,background_vert:$E,background_frag:ZE,backgroundCube_vert:QE,backgroundCube_frag:JE,cube_vert:eT,cube_frag:tT,depth_vert:nT,depth_frag:iT,distanceRGBA_vert:rT,distanceRGBA_frag:sT,equirect_vert:oT,equirect_frag:aT,linedashed_vert:lT,linedashed_frag:cT,meshbasic_vert:uT,meshbasic_frag:hT,meshlambert_vert:dT,meshlambert_frag:fT,meshmatcap_vert:pT,meshmatcap_frag:mT,meshnormal_vert:gT,meshnormal_frag:vT,meshphong_vert:xT,meshphong_frag:yT,meshphysical_vert:_T,meshphysical_frag:ST,meshtoon_vert:MT,meshtoon_frag:wT,points_vert:bT,points_frag:ET,shadow_vert:TT,shadow_frag:AT,sprite_vert:CT,sprite_frag:RT},le={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ai={basic:{uniforms:yn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:yn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ee(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:yn([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:yn([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:yn([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ee(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:yn([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:yn([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:yn([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:yn([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:yn([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:yn([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:yn([le.common,le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:yn([le.lights,le.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ai.physical={uniforms:yn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Wl={r:0,b:0,g:0};function PT(n,e,t,i,r,s,o){const a=new ee(0);let l=s===!0?0:1,c,u,d=null,f=0,p=null;function g(m,h){let v=!1,y=h.isScene===!0?h.background:null;y&&y.isTexture&&(y=(h.backgroundBlurriness>0?t:e).get(y)),y===null?x(a,l):y&&y.isColor&&(x(y,1),v=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===yu)?(u===void 0&&(u=new Ke(new Ho(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:No(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=et.getTransfer(y.colorSpace)!==ht,(d!==y||f!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ke(new Vr(2,2),new xt({name:"BackgroundMaterial",uniforms:No(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,h){m.getRGB(Wl,Iy(n)),i.buffers.color.setClear(Wl.r,Wl.g,Wl.b,h,o)}return{getClearColor:function(){return a},setClearColor:function(m,h=1){a.set(m),l=h,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function LT(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null);let c=l,u=!1;function d(I,k,q,K,B){let G=!1;if(o){const z=x(K,q,k);c!==z&&(c=z,p(c.object)),G=h(I,K,q,B),G&&v(I,K,q,B)}else{const z=k.wireframe===!0;(c.geometry!==K.id||c.program!==q.id||c.wireframe!==z)&&(c.geometry=K.id,c.program=q.id,c.wireframe=z,G=!0)}B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(G||u)&&(u=!1,P(I,k,q,K),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function f(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(I){return i.isWebGL2?n.bindVertexArray(I):s.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):s.deleteVertexArrayOES(I)}function x(I,k,q){const K=q.wireframe===!0;let B=a[I.id];B===void 0&&(B={},a[I.id]=B);let G=B[k.id];G===void 0&&(G={},B[k.id]=G);let z=G[K];return z===void 0&&(z=m(f()),G[K]=z),z}function m(I){const k=[],q=[],K=[];for(let B=0;B<r;B++)k[B]=0,q[B]=0,K[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:K,object:I,attributes:{},index:null}}function h(I,k,q,K){const B=c.attributes,G=k.attributes;let z=0;const D=q.getAttributes();for(const H in D)if(D[H].location>=0){const de=B[H];let fe=G[H];if(fe===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor)),de===void 0||de.attribute!==fe||fe&&de.data!==fe.data)return!0;z++}return c.attributesNum!==z||c.index!==K}function v(I,k,q,K){const B={},G=k.attributes;let z=0;const D=q.getAttributes();for(const H in D)if(D[H].location>=0){let de=G[H];de===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(de=I.instanceColor));const fe={};fe.attribute=de,de&&de.data&&(fe.data=de.data),B[H]=fe,z++}c.attributes=B,c.attributesNum=z,c.index=K}function y(){const I=c.newAttributes;for(let k=0,q=I.length;k<q;k++)I[k]=0}function _(I){S(I,0)}function S(I,k){const q=c.newAttributes,K=c.enabledAttributes,B=c.attributeDivisors;q[I]=1,K[I]===0&&(n.enableVertexAttribArray(I),K[I]=1),B[I]!==k&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,k),B[I]=k)}function b(){const I=c.newAttributes,k=c.enabledAttributes;for(let q=0,K=k.length;q<K;q++)k[q]!==I[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function w(I,k,q,K,B,G,z){z===!0?n.vertexAttribIPointer(I,k,q,B,G):n.vertexAttribPointer(I,k,q,K,B,G)}function P(I,k,q,K){if(i.isWebGL2===!1&&(I.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();const B=K.attributes,G=q.getAttributes(),z=k.defaultAttributeValues;for(const D in G){const H=G[D];if(H.location>=0){let he=B[D];if(he===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),he!==void 0){const de=he.normalized,fe=he.itemSize,ye=t.get(he);if(ye===void 0)continue;const Re=ye.buffer,Ae=ye.type,Ce=ye.bytesPerElement,it=i.isWebGL2===!0&&(Ae===n.INT||Ae===n.UNSIGNED_INT||he.gpuType===gy);if(he.isInterleavedBufferAttribute){const Fe=he.data,W=Fe.stride,jt=he.offset;if(Fe.isInstancedInterleavedBuffer){for(let Ee=0;Ee<H.locationSize;Ee++)S(H.location+Ee,Fe.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let Ee=0;Ee<H.locationSize;Ee++)_(H.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let Ee=0;Ee<H.locationSize;Ee++)w(H.location+Ee,fe/H.locationSize,Ae,de,W*Ce,(jt+fe/H.locationSize*Ee)*Ce,it)}else{if(he.isInstancedBufferAttribute){for(let Fe=0;Fe<H.locationSize;Fe++)S(H.location+Fe,he.meshPerAttribute);I.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Fe=0;Fe<H.locationSize;Fe++)_(H.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let Fe=0;Fe<H.locationSize;Fe++)w(H.location+Fe,fe/H.locationSize,Ae,de,fe*Ce,fe/H.locationSize*Fe*Ce,it)}}else if(z!==void 0){const de=z[D];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(H.location,de);break;case 3:n.vertexAttrib3fv(H.location,de);break;case 4:n.vertexAttrib4fv(H.location,de);break;default:n.vertexAttrib1fv(H.location,de)}}}}b()}function M(){O();for(const I in a){const k=a[I];for(const q in k){const K=k[q];for(const B in K)g(K[B].object),delete K[B];delete k[q]}delete a[I]}}function E(I){if(a[I.id]===void 0)return;const k=a[I.id];for(const q in k){const K=k[q];for(const B in K)g(K[B].object),delete K[B];delete k[q]}delete a[I.id]}function U(I){for(const k in a){const q=a[k];if(q[I.id]===void 0)continue;const K=q[I.id];for(const B in K)g(K[B].object),delete K[B];delete q[I.id]}}function O(){j(),u=!0,c!==l&&(c=l,p(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:O,resetDefaultState:j,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:_,disableUnusedAttributes:b}}function IT(n,e,t,i){const r=i.isWebGL2;let s;function o(c){s=c}function a(c,u){n.drawArrays(s,c,u),t.update(u,s,1)}function l(c,u,d){if(d===0)return;let f,p;if(r)f=n,p="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](s,c,u,d),t.update(u,s,d)}this.setMode=o,this.render=a,this.renderInstances=l}function NT(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,_=o||e.has("OES_texture_float"),S=y&&_,b=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:h,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:S,maxSamples:b}}function DT(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Ki,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const v=s?0:i,y=v*4;let _=h.clippingState||null;l.value=_,_=u(g,f,y,p);for(let S=0;S!==y;++S)_[S]=t[S];h.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const h=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(d[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function FT(n){let e=new WeakMap;function t(o,a){return a===qc?o.mapping=Ao:a===Gd&&(o.mapping=Co),o}function i(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===qc||a===Gd)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kw(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Su extends lp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ao=4,Bg=[.125,.215,.35,.446,.526,.582],ss=20,Rh=new Su,zg=new ee;let Ph=null,Lh=0,Ih=0;const is=(1+Math.sqrt(5))/2,Gs=1/is,Vg=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,is,Gs),new C(0,is,-Gs),new C(Gs,0,is),new C(-Gs,0,is),new C(is,Gs,0),new C(-is,Gs,0)];class Kd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Lh,Ih),e.scissorTest=!1,jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ao||e.mapping===Co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:It,minFilter:It,generateMipmaps:!1,type:Si,format:Ot,colorSpace:rn,depthBuffer:!1},r=Hg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hg(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UT(s)),this._blurMaterial=kT(s,e,t)}return r}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,i,r){const a=new Sn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(zg),u.toneMapping=Or,u.autoClear=!1;const p=new vi({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new Ke(new Ho,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(zg),x=!0);for(let h=0;h<6;h++){const v=h%3;v===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):v===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const y=this._cubeSize;jl(r,v*y,h>2?y:0,y,y),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ao||e.mapping===Co;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gg());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;jl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Rh)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vg[(r-1)%Vg.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ke(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ss-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ss;m>ss&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);const h=[];let v=0;for(let w=0;w<ss;++w){const P=w/x,M=Math.exp(-P*P/2);h.push(M),w===0?v+=M:w<m&&(v+=2*M)}for(let w=0;w<h.length;w++)h[w]=h[w]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const _=this._sizeLods[r],S=3*_*(r>y-ao?r-y+ao:0),b=4*(this._cubeSize-_);jl(t,S,b,3*_,2*_),l.setRenderTarget(t),l.render(d,Rh)}}function UT(n){const e=[],t=[],i=[];let r=n;const s=n-ao+1+Bg.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ao?l=Bg[o-n+ao-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,h=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),_=new Float32Array(h*g*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,P=b>2?0:-1,M=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];v.set(M,x*g*b),y.set(f,m*g*b);const E=[b,b,b,b,b,b];_.set(E,h*g*b)}const S=new Ht;S.setAttribute("position",new Tt(v,x)),S.setAttribute("uv",new Tt(y,m)),S.setAttribute("faceIndex",new Tt(_,h)),e.push(S),r>ao&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Hg(n,e,t){const i=new Hn(n,e,t);return i.texture.mapping=yu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function kT(n,e,t){const i=new Float32Array(ss),r=new C(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Gg(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Wg(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function up(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function OT(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===qc||l===Gd,u=l===Ao||l===Co;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Kd(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new Kd(n));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function BT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function zT(n,e,t,i){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,h=x.length;m<h;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const x=p[g];for(let m=0,h=x.length;m<h;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){const S=v[y+0],b=v[y+1],w=v[y+2];f.push(S,b,b,w,w,S)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const S=y+0,b=y+1,w=y+2;f.push(S,b,b,w,w,S)}}else return;const m=new(Ey(f)?Ly:Py)(f,1);m.version=x;const h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){const f=s.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function VT(n,e,t,i){const r=i.isWebGL2;let s;function o(f){s=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,p){n.drawElements(s,p,a,f*l),t.update(p,s,1)}function d(f,p,g){if(g===0)return;let x,m;if(r)x=n,m="drawElementsInstanced";else if(x=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[m](s,p,a,f*l,g),t.update(p,s,g)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d}function HT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function GT(n,e){return n[0]-e[0]}function WT(n,e){return Math.abs(e[1])-Math.abs(n[1])}function jT(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,o=new lt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=g!==void 0?g.length:0;let m=s.get(u);if(m===void 0||m.count!==x){let k=function(){j.dispose(),s.delete(u),u.removeEventListener("dispose",k)};var p=k;m!==void 0&&m.texture.dispose();const y=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let M=0;y===!0&&(M=1),_===!0&&(M=2),S===!0&&(M=3);let E=u.attributes.position.count*M,U=1;E>e.maxTextureSize&&(U=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const O=new Float32Array(E*U*4*x),j=new Cy(O,E,U,x);j.type=gi,j.needsUpdate=!0;const I=M*4;for(let q=0;q<x;q++){const K=b[q],B=w[q],G=P[q],z=E*U*4*q;for(let D=0;D<K.count;D++){const H=D*I;y===!0&&(o.fromBufferAttribute(K,D),O[z+H+0]=o.x,O[z+H+1]=o.y,O[z+H+2]=o.z,O[z+H+3]=0),_===!0&&(o.fromBufferAttribute(B,D),O[z+H+4]=o.x,O[z+H+5]=o.y,O[z+H+6]=o.z,O[z+H+7]=0),S===!0&&(o.fromBufferAttribute(G,D),O[z+H+8]=o.x,O[z+H+9]=o.y,O[z+H+10]=o.z,O[z+H+11]=G.itemSize===4?o.w:1)}}m={count:x,texture:j,size:new me(E,U)},s.set(u,m),u.addEventListener("dispose",k)}let h=0;for(let y=0;y<f.length;y++)h+=f[y];const v=u.morphTargetsRelative?1:1-h;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const g=f===void 0?0:f.length;let x=i[u.id];if(x===void 0||x.length!==g){x=[];for(let _=0;_<g;_++)x[_]=[_,0];i[u.id]=x}for(let _=0;_<g;_++){const S=x[_];S[0]=_,S[1]=f[_]}x.sort(WT);for(let _=0;_<8;_++)_<g&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(GT);const m=u.morphAttributes.position,h=u.morphAttributes.normal;let v=0;for(let _=0;_<8;_++){const S=a[_],b=S[0],w=S[1];b!==Number.MAX_SAFE_INTEGER&&w?(m&&u.getAttribute("morphTarget"+_)!==m[b]&&u.setAttribute("morphTarget"+_,m[b]),h&&u.getAttribute("morphNormal"+_)!==h[b]&&u.setAttribute("morphNormal"+_,h[b]),r[_]=w,v+=w):(m&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),h&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),r[_]=0)}const y=u.morphTargetsRelative?1:1-v;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function XT(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Fy=new Qt,Uy=new Cy,ky=new Nw,Oy=new Ny,jg=[],Xg=[],qg=new Float32Array(16),Yg=new Float32Array(9),Kg=new Float32Array(4);function Go(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=jg[r];if(s===void 0&&(s=new Float32Array(r),jg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mu(n,e){let t=Xg[e];t===void 0&&(t=new Int32Array(e),Xg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function YT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function KT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function $T(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function ZT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Kg.set(i),n.uniformMatrix2fv(this.addr,!1,Kg),Wt(t,i)}}function QT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Yg.set(i),n.uniformMatrix3fv(this.addr,!1,Yg),Wt(t,i)}}function JT(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;qg.set(i),n.uniformMatrix4fv(this.addr,!1,qg),Wt(t,i)}}function eA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function nA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function iA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function rA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function oA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function aA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function lA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2D(e||Fy,r)}function cA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ky,r)}function uA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Oy,r)}function hA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Uy,r)}function dA(n){switch(n){case 5126:return qT;case 35664:return YT;case 35665:return KT;case 35666:return $T;case 35674:return ZT;case 35675:return QT;case 35676:return JT;case 5124:case 35670:return eA;case 35667:case 35671:return tA;case 35668:case 35672:return nA;case 35669:case 35673:return iA;case 5125:return rA;case 36294:return sA;case 36295:return oA;case 36296:return aA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return hA}}function fA(n,e){n.uniform1fv(this.addr,e)}function pA(n,e){const t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function mA(n,e){const t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function gA(n,e){const t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function vA(n,e){const t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xA(n,e){const t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yA(n,e){const t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _A(n,e){n.uniform1iv(this.addr,e)}function SA(n,e){n.uniform2iv(this.addr,e)}function MA(n,e){n.uniform3iv(this.addr,e)}function wA(n,e){n.uniform4iv(this.addr,e)}function bA(n,e){n.uniform1uiv(this.addr,e)}function EA(n,e){n.uniform2uiv(this.addr,e)}function TA(n,e){n.uniform3uiv(this.addr,e)}function AA(n,e){n.uniform4uiv(this.addr,e)}function CA(n,e,t){const i=this.cache,r=e.length,s=Mu(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Fy,s[o])}function RA(n,e,t){const i=this.cache,r=e.length,s=Mu(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ky,s[o])}function PA(n,e,t){const i=this.cache,r=e.length,s=Mu(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Oy,s[o])}function LA(n,e,t){const i=this.cache,r=e.length,s=Mu(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Uy,s[o])}function IA(n){switch(n){case 5126:return fA;case 35664:return pA;case 35665:return mA;case 35666:return gA;case 35674:return vA;case 35675:return xA;case 35676:return yA;case 5124:case 35670:return _A;case 35667:case 35671:return SA;case 35668:case 35672:return MA;case 35669:case 35673:return wA;case 5125:return bA;case 36294:return EA;case 36295:return TA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return PA;case 36289:case 36303:case 36311:case 36292:return LA}}class NA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.setValue=dA(t.type)}}class DA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.size=t.size,this.setValue=IA(t.type)}}class FA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Nh=/(\w+)(\])?(\[|\.)?/g;function $g(n,e){n.seq.push(e),n.map[e.id]=e}function UA(n,e,t){const i=n.name,r=i.length;for(Nh.lastIndex=0;;){const s=Nh.exec(i),o=Nh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){$g(t,c===void 0?new NA(a,n,e):new DA(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new FA(a),$g(t,d)),t=d}}}class Sc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);UA(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Zg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const kA=37297;let OA=0;function BA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function zA(n){const e=et.getPrimaries(et.workingColorSpace),t=et.getPrimaries(n);let i;switch(e===t?i="":e===Qc&&t===Zc?i="LinearDisplayP3ToLinearSRGB":e===Zc&&t===Qc&&(i="LinearSRGBToLinearDisplayP3"),n){case rn:case _u:return[i,"LinearTransferOETF"];case mt:case sp:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Qg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+BA(n.getShaderSource(e),o)}else return r}function VA(n,e){const t=zA(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function HA(n,e){let t;switch(e){case hy:t="Linear";break;case dy:t="Reinhard";break;case fy:t="OptimizedCineon";break;case tp:t="ACESFilmic";break;case H1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function GA(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(va).join(`
`)}function WA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function va(n){return n!==""}function Jg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function e0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XA=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(n){return n.replace(XA,YA)}const qA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function YA(n,e){let t=He[e];if(t===void 0){const i=qA.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $d(t)}const KA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(n){return n.replace(KA,$A)}function $A(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function n0(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZA(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uy?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===g1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function QA(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ao:case Co:e="ENVMAP_TYPE_CUBE";break;case yu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JA(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Co:e="ENVMAP_MODE_REFRACTION";break}return e}function e2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ep:e="ENVMAP_BLENDING_MULTIPLY";break;case z1:e="ENVMAP_BLENDING_MIX";break;case V1:e="ENVMAP_BLENDING_ADD";break}return e}function t2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function n2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ZA(t),c=QA(t),u=JA(t),d=e2(t),f=t2(t),p=t.isWebGL2?"":GA(t),g=WA(s),x=r.createProgram();let m,h,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`),h=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),h.length>0&&(h+=`
`)):(m=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),h=[p,n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Or?"#define TONE_MAPPING":"",t.toneMapping!==Or?He.tonemapping_pars_fragment:"",t.toneMapping!==Or?HA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,VA("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),o=$d(o),o=Jg(o,t),o=e0(o,t),a=$d(a),a=Jg(a,t),a=e0(a,t),o=t0(o),a=t0(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Sg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=v+m+o,_=v+h+a,S=Zg(r,r.VERTEX_SHADER,y),b=Zg(r,r.FRAGMENT_SHADER,_);r.attachShader(x,S),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(U){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(x).trim(),j=r.getShaderInfoLog(S).trim(),I=r.getShaderInfoLog(b).trim();let k=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,S,b);else{const K=Qg(r,S,"vertex"),B=Qg(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+K+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(j===""||I==="")&&(q=!1);q&&(U.diagnostics={runnable:k,programLog:O,vertexShader:{log:j,prefix:m},fragmentShader:{log:I,prefix:h}})}r.deleteShader(S),r.deleteShader(b),P=new Sc(r,x),M=jA(r,x)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,kA)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}let i2=0;class r2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new s2(e),t.set(e,i)),i}}class s2{constructor(e){this.id=i2++,this.code=e,this.usedTimes=0}}function o2(n,e,t,i,r,s,o){const a=new ap,l=new r2,c=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,E,U,O,j){const I=O.fog,k=j.geometry,q=M.isMeshStandardMaterial?O.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),B=K&&K.mapping===yu?K.image.height:null,G=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,D=z!==void 0?z.length:0;let H=0;k.morphAttributes.position!==void 0&&(H=1),k.morphAttributes.normal!==void 0&&(H=2),k.morphAttributes.color!==void 0&&(H=3);let he,de,fe,ye;if(G){const Dt=Ai[G];he=Dt.vertexShader,de=Dt.fragmentShader}else he=M.vertexShader,de=M.fragmentShader,l.update(M),fe=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);const Re=n.getRenderTarget(),Ae=j.isInstancedMesh===!0,Ce=!!M.map,it=!!M.matcap,Fe=!!K,W=!!M.aoMap,jt=!!M.lightMap,Ee=!!M.bumpMap,Ie=!!M.normalMap,Ne=!!M.displacementMap,vt=!!M.emissiveMap,Be=!!M.metalnessMap,ke=!!M.roughnessMap,Ze=M.anisotropy>0,Nt=M.clearcoat>0,Xt=M.iridescence>0,L=M.sheen>0,T=M.transmission>0,X=Ze&&!!M.anisotropyMap,re=Nt&&!!M.clearcoatMap,te=Nt&&!!M.clearcoatNormalMap,se=Nt&&!!M.clearcoatRoughnessMap,Se=Xt&&!!M.iridescenceMap,ce=Xt&&!!M.iridescenceThicknessMap,pe=L&&!!M.sheenColorMap,N=L&&!!M.sheenRoughnessMap,ae=!!M.specularMap,J=!!M.specularColorMap,Pe=!!M.specularIntensityMap,Me=T&&!!M.transmissionMap,Te=T&&!!M.thicknessMap,_e=!!M.gradientMap,ve=!!M.alphaMap,Xe=M.alphaTest>0,F=!!M.alphaHash,ue=!!M.extensions,ne=!!k.attributes.uv1,Q=!!k.attributes.uv2,oe=!!k.attributes.uv3;let be=Or;return M.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(be=n.toneMapping),{isWebGL2:u,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:de,defines:M.defines,customVertexShaderID:fe,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,instancing:Ae,instancingColor:Ae&&j.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:rn,map:Ce,matcap:it,envMap:Fe,envMapMode:Fe&&K.mapping,envMapCubeUVHeight:B,aoMap:W,lightMap:jt,bumpMap:Ee,normalMap:Ie,displacementMap:f&&Ne,emissiveMap:vt,normalMapObjectSpace:Ie&&M.normalMapType===ow,normalMapTangentSpace:Ie&&M.normalMapType===rp,metalnessMap:Be,roughnessMap:ke,anisotropy:Ze,anisotropyMap:X,clearcoat:Nt,clearcoatMap:re,clearcoatNormalMap:te,clearcoatRoughnessMap:se,iridescence:Xt,iridescenceMap:Se,iridescenceThicknessMap:ce,sheen:L,sheenColorMap:pe,sheenRoughnessMap:N,specularMap:ae,specularColorMap:J,specularIntensityMap:Pe,transmission:T,transmissionMap:Me,thicknessMap:Te,gradientMap:_e,opaque:M.transparent===!1&&M.blending===kr,alphaMap:ve,alphaTest:Xe,alphaHash:F,combine:M.combine,mapUv:Ce&&x(M.map.channel),aoMapUv:W&&x(M.aoMap.channel),lightMapUv:jt&&x(M.lightMap.channel),bumpMapUv:Ee&&x(M.bumpMap.channel),normalMapUv:Ie&&x(M.normalMap.channel),displacementMapUv:Ne&&x(M.displacementMap.channel),emissiveMapUv:vt&&x(M.emissiveMap.channel),metalnessMapUv:Be&&x(M.metalnessMap.channel),roughnessMapUv:ke&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:N&&x(M.sheenRoughnessMap.channel),specularMapUv:ae&&x(M.specularMap.channel),specularColorMapUv:J&&x(M.specularColorMap.channel),specularIntensityMapUv:Pe&&x(M.specularIntensityMap.channel),transmissionMapUv:Me&&x(M.transmissionMap.channel),thicknessMapUv:Te&&x(M.thicknessMap.channel),alphaMapUv:ve&&x(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ie||Ze),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:ne,vertexUv2s:Q,vertexUv3s:oe,pointsUvs:j.isPoints===!0&&!!k.attributes.uv&&(Ce||ve),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:j.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:H,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ce&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ct,flipSided:M.side===In,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ue&&M.extensions.derivatives===!0,extensionFragDepth:ue&&M.extensions.fragDepth===!0,extensionDrawBuffers:ue&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ue&&M.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function h(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)E.push(U),E.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(v(E,M),y(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function v(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function _(M){const E=g[M.type];let U;if(E){const O=Ai[E];U=xi.clone(O.uniforms)}else U=M.uniforms;return U}function S(M,E){let U;for(let O=0,j=c.length;O<j;O++){const I=c[O];if(I.cacheKey===E){U=I,++U.usedTimes;break}}return U===void 0&&(U=new n2(n,E,M,s),c.push(U)),U}function b(M){if(--M.usedTimes===0){const E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:P}}function a2(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function l2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function i0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function r0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,p,g,x,m){let h=n[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=m),e++,h}function a(d,f,p,g,x,m){const h=o(d,f,p,g,x,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(d,f,p,g,x,m){const h=o(d,f,p,g,x,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||l2),i.length>1&&i.sort(f||i0),r.length>1&&r.sort(f||i0)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function c2(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new r0,n.set(i,[o])):r>=s.length?(o=new r0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ee};break;case"SpotLight":t={position:new C,direction:new C,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function h2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let d2=0;function f2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p2(n,e){const t=new u2,i=h2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new C);const s=new C,o=new Ue,a=new Ue;function l(u,d){let f=0,p=0,g=0;for(let O=0;O<9;O++)r.probe[O].set(0,0,0);let x=0,m=0,h=0,v=0,y=0,_=0,S=0,b=0,w=0,P=0,M=0;u.sort(f2);const E=d===!0?Math.PI:1;for(let O=0,j=u.length;O<j;O++){const I=u[O],k=I.color,q=I.intensity,K=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=k.r*q*E,p+=k.g*q*E,g+=k.b*q*E;else if(I.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(I.sh.coefficients[G],q);M++}else if(I.isDirectionalLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){const z=I.shadow,D=i.get(I);D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,r.directionalShadow[x]=D,r.directionalShadowMap[x]=B,r.directionalShadowMatrix[x]=I.shadow.matrix,_++}r.directional[x]=G,x++}else if(I.isSpotLight){const G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(k).multiplyScalar(q*E),G.distance=K,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,r.spot[h]=G;const z=I.shadow;if(I.map&&(r.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&P++),r.spotLightMatrix[h]=z.matrix,I.castShadow){const D=i.get(I);D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,r.spotShadow[h]=D,r.spotShadowMap[h]=B,b++}h++}else if(I.isRectAreaLight){const G=t.get(I);G.color.copy(k).multiplyScalar(q),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),r.rectArea[v]=G,v++}else if(I.isPointLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*E),G.distance=I.distance,G.decay=I.decay,I.castShadow){const z=I.shadow,D=i.get(I);D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,r.pointShadow[m]=D,r.pointShadowMap[m]=B,r.pointShadowMatrix[m]=I.shadow.matrix,S++}r.point[m]=G,m++}else if(I.isHemisphereLight){const G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(q*E),G.groundColor.copy(I.groundColor).multiplyScalar(q*E),r.hemi[y]=G,y++}}v>0&&(e.isWebGL2||n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=le.LTC_FLOAT_1,r.rectAreaLTC2=le.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=le.LTC_HALF_1,r.rectAreaLTC2=le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=p,r.ambient[2]=g;const U=r.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==h||U.rectAreaLength!==v||U.hemiLength!==y||U.numDirectionalShadows!==_||U.numPointShadows!==S||U.numSpotShadows!==b||U.numSpotMaps!==w||U.numLightProbes!==M)&&(r.directional.length=x,r.spot.length=h,r.rectArea.length=v,r.point.length=m,r.hemi.length=y,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=_,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=b+w-P,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=M,U.directionalLength=x,U.pointLength=m,U.spotLength=h,U.rectAreaLength=v,U.hemiLength=y,U.numDirectionalShadows=_,U.numPointShadows=S,U.numSpotShadows=b,U.numSpotMaps=w,U.numLightProbes=M,r.version=d2++)}function c(u,d){let f=0,p=0,g=0,x=0,m=0;const h=d.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){const _=u[v];if(_.isDirectionalLight){const S=r.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(h),f++}else if(_.isSpotLight){const S=r.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(h),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(h),g++}else if(_.isRectAreaLight){const S=r.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(h),a.identity(),o.copy(_.matrixWorld),o.premultiply(h),a.extractRotation(o),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const S=r.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(h),p++}else if(_.isHemisphereLight){const S=r.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(h),m++}}}return{setup:l,setupView:c,state:r}}function s0(n,e){const t=new p2(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(d){i.push(d)}function a(d){r.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function m2(n,e){let t=new WeakMap;function i(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new s0(n,e),t.set(s,[l])):o>=a.length?(l=new s0(n,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:i,dispose:r}}class g2 extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class v2 extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _2(n,e,t){let i=new cp;const r=new me,s=new me,o=new lt,a=new g2({depthPacking:sw}),l=new v2,c={},u=t.maxTextureSize,d={[Ii]:In,[In]:Ii,[Ct]:Ct},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:x2,fragmentShader:y2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ht;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uy;let h=this.type;this.render=function(S,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const P=n.getRenderTarget(),M=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ir),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=h!==Xi&&this.type===Xi,j=h===Xi&&this.type!==Xi;for(let I=0,k=S.length;I<k;I++){const q=S[I],K=q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);const B=K.getFrameExtents();if(r.multiply(B),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/B.x),r.x=s.x*B.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/B.y),r.y=s.y*B.y,K.mapSize.y=s.y)),K.map===null||O===!0||j===!0){const z=this.type!==Xi?{minFilter:Et,magFilter:Et}:{};K.map!==null&&K.map.dispose(),K.map=new Hn(r.x,r.y,z),K.map.texture.name=q.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();const G=K.getViewportCount();for(let z=0;z<G;z++){const D=K.getViewport(z);o.set(s.x*D.x,s.y*D.y,s.x*D.z,s.y*D.w),U.viewport(o),K.updateMatrices(q,z),i=K.getFrustum(),_(b,w,K.camera,q,this.type)}K.isPointLightShadow!==!0&&this.type===Xi&&v(K,w),K.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(P,M,E)};function v(S,b){const w=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Hn(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,w,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,w,p,x,null)}function y(S,b,w,P){let M=null;const E=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)M=E;else if(M=w.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=M.uuid,O=b.uuid;let j=c[U];j===void 0&&(j={},c[U]=j);let I=j[O];I===void 0&&(I=M.clone(),j[O]=I),M=I}if(M.visible=b.visible,M.wireframe=b.wireframe,P===Xi?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:d[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=n.properties.get(M);U.light=w}return M}function _(S,b,w,P,M){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Xi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const O=e.update(S),j=S.material;if(Array.isArray(j)){const I=O.groups;for(let k=0,q=I.length;k<q;k++){const K=I[k],B=j[K.materialIndex];if(B&&B.visible){const G=y(S,B,P,M);n.renderBufferDirect(w,null,O,G,S,K)}}}else if(j.visible){const I=y(S,j,P,M);n.renderBufferDirect(w,null,O,I,S,null)}}const U=S.children;for(let O=0,j=U.length;O<j;O++)_(U[O],b,w,P,M)}}function S2(n,e,t){const i=t.isWebGL2;function r(){let F=!1;const ue=new lt;let ne=null;const Q=new lt(0,0,0,0);return{setMask:function(oe){ne!==oe&&!F&&(n.colorMask(oe,oe,oe,oe),ne=oe)},setLocked:function(oe){F=oe},setClear:function(oe,be,qe,Dt,Xn){Xn===!0&&(oe*=Dt,be*=Dt,qe*=Dt),ue.set(oe,be,qe,Dt),Q.equals(ue)===!1&&(n.clearColor(oe,be,qe,Dt),Q.copy(ue))},reset:function(){F=!1,ne=null,Q.set(-1,0,0,0)}}}function s(){let F=!1,ue=null,ne=null,Q=null;return{setTest:function(oe){oe?Ce(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(oe){ue!==oe&&!F&&(n.depthMask(oe),ue=oe)},setFunc:function(oe){if(ne!==oe){switch(oe){case N1:n.depthFunc(n.NEVER);break;case D1:n.depthFunc(n.ALWAYS);break;case F1:n.depthFunc(n.LESS);break;case Xc:n.depthFunc(n.LEQUAL);break;case U1:n.depthFunc(n.EQUAL);break;case k1:n.depthFunc(n.GEQUAL);break;case O1:n.depthFunc(n.GREATER);break;case B1:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=oe}},setLocked:function(oe){F=oe},setClear:function(oe){Q!==oe&&(n.clearDepth(oe),Q=oe)},reset:function(){F=!1,ue=null,ne=null,Q=null}}}function o(){let F=!1,ue=null,ne=null,Q=null,oe=null,be=null,qe=null,Dt=null,Xn=null;return{setTest:function(ut){F||(ut?Ce(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(ut){ue!==ut&&!F&&(n.stencilMask(ut),ue=ut)},setFunc:function(ut,mn,bi){(ne!==ut||Q!==mn||oe!==bi)&&(n.stencilFunc(ut,mn,bi),ne=ut,Q=mn,oe=bi)},setOp:function(ut,mn,bi){(be!==ut||qe!==mn||Dt!==bi)&&(n.stencilOp(ut,mn,bi),be=ut,qe=mn,Dt=bi)},setLocked:function(ut){F=ut},setClear:function(ut){Xn!==ut&&(n.clearStencil(ut),Xn=ut)},reset:function(){F=!1,ue=null,ne=null,Q=null,oe=null,be=null,qe=null,Dt=null,Xn=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,d=new WeakMap;let f={},p={},g=new WeakMap,x=[],m=null,h=!1,v=null,y=null,_=null,S=null,b=null,w=null,P=null,M=new ee(0,0,0),E=0,U=!1,O=null,j=null,I=null,k=null,q=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=G>=2);let D=null,H={};const he=n.getParameter(n.SCISSOR_BOX),de=n.getParameter(n.VIEWPORT),fe=new lt().fromArray(he),ye=new lt().fromArray(de);function Re(F,ue,ne,Q){const oe=new Uint8Array(4),be=n.createTexture();n.bindTexture(F,be),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<ne;qe++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(ue,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(ue+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return be}const Ae={};Ae[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ae[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ce(n.DEPTH_TEST),l.setFunc(Xc),Be(!1),ke(Gm),Ce(n.CULL_FACE),Ne(ir);function Ce(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function it(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Fe(F,ue){return p[F]!==ue?(n.bindFramebuffer(F,ue),p[F]=ue,i&&(F===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ue),F===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ue)),!0):!1}function W(F,ue){let ne=x,Q=!1;if(F)if(ne=g.get(ue),ne===void 0&&(ne=[],g.set(ue,ne)),F.isWebGLMultipleRenderTargets){const oe=F.texture;if(ne.length!==oe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let be=0,qe=oe.length;be<qe;be++)ne[be]=n.COLOR_ATTACHMENT0+be;ne.length=oe.length,Q=!0}}else ne[0]!==n.COLOR_ATTACHMENT0&&(ne[0]=n.COLOR_ATTACHMENT0,Q=!0);else ne[0]!==n.BACK&&(ne[0]=n.BACK,Q=!0);Q&&(t.isWebGL2?n.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))}function jt(F){return m!==F?(n.useProgram(F),m=F,!0):!1}const Ee={[rs]:n.FUNC_ADD,[x1]:n.FUNC_SUBTRACT,[y1]:n.FUNC_REVERSE_SUBTRACT};if(i)Ee[Xm]=n.MIN,Ee[qm]=n.MAX;else{const F=e.get("EXT_blend_minmax");F!==null&&(Ee[Xm]=F.MIN_EXT,Ee[qm]=F.MAX_EXT)}const Ie={[_1]:n.ZERO,[S1]:n.ONE,[M1]:n.SRC_COLOR,[Vd]:n.SRC_ALPHA,[C1]:n.SRC_ALPHA_SATURATE,[T1]:n.DST_COLOR,[b1]:n.DST_ALPHA,[w1]:n.ONE_MINUS_SRC_COLOR,[Hd]:n.ONE_MINUS_SRC_ALPHA,[A1]:n.ONE_MINUS_DST_COLOR,[E1]:n.ONE_MINUS_DST_ALPHA,[R1]:n.CONSTANT_COLOR,[P1]:n.ONE_MINUS_CONSTANT_COLOR,[L1]:n.CONSTANT_ALPHA,[I1]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(F,ue,ne,Q,oe,be,qe,Dt,Xn,ut){if(F===ir){h===!0&&(it(n.BLEND),h=!1);return}if(h===!1&&(Ce(n.BLEND),h=!0),F!==v1){if(F!==v||ut!==U){if((y!==rs||b!==rs)&&(n.blendEquation(n.FUNC_ADD),y=rs,b=rs),ut)switch(F){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Wm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jm:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jm:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,S=null,w=null,P=null,M.set(0,0,0),E=0,v=F,U=ut}return}oe=oe||ue,be=be||ne,qe=qe||Q,(ue!==y||oe!==b)&&(n.blendEquationSeparate(Ee[ue],Ee[oe]),y=ue,b=oe),(ne!==_||Q!==S||be!==w||qe!==P)&&(n.blendFuncSeparate(Ie[ne],Ie[Q],Ie[be],Ie[qe]),_=ne,S=Q,w=be,P=qe),(Dt.equals(M)===!1||Xn!==E)&&(n.blendColor(Dt.r,Dt.g,Dt.b,Xn),M.copy(Dt),E=Xn),v=F,U=!1}function vt(F,ue){F.side===Ct?it(n.CULL_FACE):Ce(n.CULL_FACE);let ne=F.side===In;ue&&(ne=!ne),Be(ne),F.blending===kr&&F.transparent===!1?Ne(ir):Ne(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),a.setMask(F.colorWrite);const Q=F.stencilWrite;c.setTest(Q),Q&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(F){O!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),O=F)}function ke(F){F!==p1?(Ce(n.CULL_FACE),F!==j&&(F===Gm?n.cullFace(n.BACK):F===m1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),j=F}function Ze(F){F!==I&&(B&&n.lineWidth(F),I=F)}function Nt(F,ue,ne){F?(Ce(n.POLYGON_OFFSET_FILL),(k!==ue||q!==ne)&&(n.polygonOffset(ue,ne),k=ue,q=ne)):it(n.POLYGON_OFFSET_FILL)}function Xt(F){F?Ce(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function L(F){F===void 0&&(F=n.TEXTURE0+K-1),D!==F&&(n.activeTexture(F),D=F)}function T(F,ue,ne){ne===void 0&&(D===null?ne=n.TEXTURE0+K-1:ne=D);let Q=H[ne];Q===void 0&&(Q={type:void 0,texture:void 0},H[ne]=Q),(Q.type!==F||Q.texture!==ue)&&(D!==ne&&(n.activeTexture(ne),D=ne),n.bindTexture(F,ue||Ae[F]),Q.type=F,Q.texture=ue)}function X(){const F=H[D];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(F){fe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),fe.copy(F))}function Te(F){ye.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ye.copy(F))}function _e(F,ue){let ne=d.get(ue);ne===void 0&&(ne=new WeakMap,d.set(ue,ne));let Q=ne.get(F);Q===void 0&&(Q=n.getUniformBlockIndex(ue,F.name),ne.set(F,Q))}function ve(F,ue){const Q=d.get(ue).get(F);u.get(ue)!==Q&&(n.uniformBlockBinding(ue,Q,F.__bindingPointIndex),u.set(ue,Q))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},D=null,H={},p={},g=new WeakMap,x=[],m=null,h=!1,v=null,y=null,_=null,S=null,b=null,w=null,P=null,M=new ee(0,0,0),E=0,U=!1,O=null,j=null,I=null,k=null,q=null,fe.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ce,disable:it,bindFramebuffer:Fe,drawBuffers:W,useProgram:jt,setBlending:Ne,setMaterial:vt,setFlipSided:Be,setCullFace:ke,setLineWidth:Ze,setPolygonOffset:Nt,setScissorTest:Xt,activeTexture:L,bindTexture:T,unbindTexture:X,compressedTexImage2D:re,compressedTexImage3D:te,texImage2D:J,texImage3D:Pe,updateUBOMapping:_e,uniformBlockBinding:ve,texStorage2D:N,texStorage3D:ae,texSubImage2D:se,texSubImage3D:Se,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Me,viewport:Te,reset:Xe}}function M2(n,e,t,i,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,u=r.maxTextureSize,d=r.maxSamples,f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let x;const m=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,T){return h?new OffscreenCanvas(L,T):$a("canvas")}function y(L,T,X,re){let te=1;if((L.width>re||L.height>re)&&(te=re/Math.max(L.width,L.height)),te<1||T===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){const se=T?eu:Math.floor,Se=se(te*L.width),ce=se(te*L.height);x===void 0&&(x=v(Se,ce));const pe=X?v(Se,ce):x;return pe.width=Se,pe.height=ce,pe.getContext("2d").drawImage(L,0,0,Se,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+Se+"x"+ce+")."),pe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function _(L){return Yd(L.width)&&Yd(L.height)}function S(L){return a?!1:L.wrapS!==dn||L.wrapT!==dn||L.minFilter!==Et&&L.minFilter!==It}function b(L,T){return L.generateMipmaps&&T&&L.minFilter!==Et&&L.minFilter!==It}function w(L){n.generateMipmap(L)}function P(L,T,X,re,te=!1){if(a===!1)return T;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se=T;if(T===n.RED&&(X===n.FLOAT&&(se=n.R32F),X===n.HALF_FLOAT&&(se=n.R16F),X===n.UNSIGNED_BYTE&&(se=n.R8)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(se=n.R8UI),X===n.UNSIGNED_SHORT&&(se=n.R16UI),X===n.UNSIGNED_INT&&(se=n.R32UI),X===n.BYTE&&(se=n.R8I),X===n.SHORT&&(se=n.R16I),X===n.INT&&(se=n.R32I)),T===n.RG&&(X===n.FLOAT&&(se=n.RG32F),X===n.HALF_FLOAT&&(se=n.RG16F),X===n.UNSIGNED_BYTE&&(se=n.RG8)),T===n.RGBA){const Se=te?$c:et.getTransfer(re);X===n.FLOAT&&(se=n.RGBA32F),X===n.HALF_FLOAT&&(se=n.RGBA16F),X===n.UNSIGNED_BYTE&&(se=Se===ht?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function M(L,T,X){return b(L,X)===!0||L.isFramebufferTexture&&L.minFilter!==Et&&L.minFilter!==It?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){return L===Et||L===Wd||L===_c?n.NEAREST:n.LINEAR}function U(L){const T=L.target;T.removeEventListener("dispose",U),j(T),T.isVideoTexture&&g.delete(T)}function O(L){const T=L.target;T.removeEventListener("dispose",O),k(T)}function j(L){const T=i.get(L);if(T.__webglInit===void 0)return;const X=L.source,re=m.get(X);if(re){const te=re[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&I(L),Object.keys(re).length===0&&m.delete(X)}i.remove(L)}function I(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const X=L.source,re=m.get(X);delete re[T.__cacheKey],o.memory.textures--}function k(L){const T=L.texture,X=i.get(L),re=i.get(T);if(re.__webglTexture!==void 0&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(X.__webglFramebuffer[te]))for(let se=0;se<X.__webglFramebuffer[te].length;se++)n.deleteFramebuffer(X.__webglFramebuffer[te][se]);else n.deleteFramebuffer(X.__webglFramebuffer[te]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[te])}else{if(Array.isArray(X.__webglFramebuffer))for(let te=0;te<X.__webglFramebuffer.length;te++)n.deleteFramebuffer(X.__webglFramebuffer[te]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let te=0;te<X.__webglColorRenderbuffer.length;te++)X.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[te]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let te=0,se=T.length;te<se;te++){const Se=i.get(T[te]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(T[te])}i.remove(T),i.remove(L)}let q=0;function K(){q=0}function B(){const L=q;return L>=l&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l),q+=1,L}function G(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function z(L,T){const X=i.get(L);if(L.isVideoTexture&&Nt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(X,L,T);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function D(L,T){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Ce(X,L,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function H(L,T){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Ce(X,L,T);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function he(L,T){const X=i.get(L);if(L.version>0&&X.__version!==L.version){it(X,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}const de={[pn]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[Yc]:n.MIRRORED_REPEAT},fe={[Et]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[_c]:n.NEAREST_MIPMAP_LINEAR,[It]:n.LINEAR,[my]:n.LINEAR_MIPMAP_NEAREST,[oi]:n.LINEAR_MIPMAP_LINEAR},ye={[aw]:n.NEVER,[pw]:n.ALWAYS,[lw]:n.LESS,[uw]:n.LEQUAL,[cw]:n.EQUAL,[fw]:n.GEQUAL,[hw]:n.GREATER,[dw]:n.NOTEQUAL};function Re(L,T,X){if(X?(n.texParameteri(L,n.TEXTURE_WRAP_S,de[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,de[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,de[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,fe[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,fe[T.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==dn||T.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,E(T.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,E(T.minFilter)),T.minFilter!==Et&&T.minFilter!==It&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Et||T.minFilter!==_c&&T.minFilter!==oi||T.type===gi&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===Si&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function Ae(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",U));const re=T.source;let te=m.get(re);te===void 0&&(te={},m.set(re,te));const se=G(T);if(se!==L.__cacheKey){te[se]===void 0&&(te[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),te[se].usedTimes++;const Se=te[L.__cacheKey];Se!==void 0&&(te[L.__cacheKey].usedTimes--,Se.usedTimes===0&&I(T)),L.__cacheKey=se,L.__webglTexture=te[se].texture}return X}function Ce(L,T,X){let re=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=n.TEXTURE_3D);const te=Ae(L,T),se=T.source;t.bindTexture(re,L.__webglTexture,n.TEXTURE0+X);const Se=i.get(se);if(se.version!==Se.__version||te===!0){t.activeTexture(n.TEXTURE0+X);const ce=et.getPrimaries(et.workingColorSpace),pe=T.colorSpace===$t?null:et.getPrimaries(T.colorSpace),N=T.colorSpace===$t||ce===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);const ae=S(T)&&_(T.image)===!1;let J=y(T.image,ae,!1,u);J=Xt(T,J);const Pe=_(J)||a,Me=s.convert(T.format,T.colorSpace);let Te=s.convert(T.type),_e=P(T.internalFormat,Me,Te,T.colorSpace,T.isVideoTexture);Re(re,T,Pe);let ve;const Xe=T.mipmaps,F=a&&T.isVideoTexture!==!0,ue=Se.__version===void 0||te===!0,ne=M(T,J,Pe);if(T.isDepthTexture)_e=n.DEPTH_COMPONENT,a?T.type===gi?_e=n.DEPTH_COMPONENT32F:T.type===Er?_e=n.DEPTH_COMPONENT24:T.type===ps?_e=n.DEPTH24_STENCIL8:_e=n.DEPTH_COMPONENT16:T.type===gi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===ms&&_e===n.DEPTH_COMPONENT&&T.type!==np&&T.type!==Er&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Er,Te=s.convert(T.type)),T.format===Ro&&_e===n.DEPTH_COMPONENT&&(_e=n.DEPTH_STENCIL,T.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=ps,Te=s.convert(T.type))),ue&&(F?t.texStorage2D(n.TEXTURE_2D,1,_e,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,_e,J.width,J.height,0,Me,Te,null));else if(T.isDataTexture)if(Xe.length>0&&Pe){F&&ue&&t.texStorage2D(n.TEXTURE_2D,ne,_e,Xe[0].width,Xe[0].height);for(let Q=0,oe=Xe.length;Q<oe;Q++)ve=Xe[Q],F?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ve.width,ve.height,Me,Te,ve.data):t.texImage2D(n.TEXTURE_2D,Q,_e,ve.width,ve.height,0,Me,Te,ve.data);T.generateMipmaps=!1}else F?(ue&&t.texStorage2D(n.TEXTURE_2D,ne,_e,J.width,J.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,Me,Te,J.data)):t.texImage2D(n.TEXTURE_2D,0,_e,J.width,J.height,0,Me,Te,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ne,_e,Xe[0].width,Xe[0].height,J.depth);for(let Q=0,oe=Xe.length;Q<oe;Q++)ve=Xe[Q],T.format!==Ot?Me!==null?F?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,J.depth,Me,ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,_e,ve.width,ve.height,J.depth,0,ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,ve.width,ve.height,J.depth,Me,Te,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,_e,ve.width,ve.height,J.depth,0,Me,Te,ve.data)}else{F&&ue&&t.texStorage2D(n.TEXTURE_2D,ne,_e,Xe[0].width,Xe[0].height);for(let Q=0,oe=Xe.length;Q<oe;Q++)ve=Xe[Q],T.format!==Ot?Me!==null?F?t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,ve.width,ve.height,Me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,_e,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ve.width,ve.height,Me,Te,ve.data):t.texImage2D(n.TEXTURE_2D,Q,_e,ve.width,ve.height,0,Me,Te,ve.data)}else if(T.isDataArrayTexture)F?(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ne,_e,J.width,J.height,J.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Me,Te,J.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,J.width,J.height,J.depth,0,Me,Te,J.data);else if(T.isData3DTexture)F?(ue&&t.texStorage3D(n.TEXTURE_3D,ne,_e,J.width,J.height,J.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Me,Te,J.data)):t.texImage3D(n.TEXTURE_3D,0,_e,J.width,J.height,J.depth,0,Me,Te,J.data);else if(T.isFramebufferTexture){if(ue)if(F)t.texStorage2D(n.TEXTURE_2D,ne,_e,J.width,J.height);else{let Q=J.width,oe=J.height;for(let be=0;be<ne;be++)t.texImage2D(n.TEXTURE_2D,be,_e,Q,oe,0,Me,Te,null),Q>>=1,oe>>=1}}else if(Xe.length>0&&Pe){F&&ue&&t.texStorage2D(n.TEXTURE_2D,ne,_e,Xe[0].width,Xe[0].height);for(let Q=0,oe=Xe.length;Q<oe;Q++)ve=Xe[Q],F?t.texSubImage2D(n.TEXTURE_2D,Q,0,0,Me,Te,ve):t.texImage2D(n.TEXTURE_2D,Q,_e,Me,Te,ve);T.generateMipmaps=!1}else F?(ue&&t.texStorage2D(n.TEXTURE_2D,ne,_e,J.width,J.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Te,J)):t.texImage2D(n.TEXTURE_2D,0,_e,Me,Te,J);b(T,Pe)&&w(re),Se.__version=se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function it(L,T,X){if(T.image.length!==6)return;const re=Ae(L,T),te=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);const se=i.get(te);if(te.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+X);const Se=et.getPrimaries(et.workingColorSpace),ce=T.colorSpace===$t?null:et.getPrimaries(T.colorSpace),pe=T.colorSpace===$t||Se===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const N=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,J=[];for(let Q=0;Q<6;Q++)!N&&!ae?J[Q]=y(T.image[Q],!1,!0,c):J[Q]=ae?T.image[Q].image:T.image[Q],J[Q]=Xt(T,J[Q]);const Pe=J[0],Me=_(Pe)||a,Te=s.convert(T.format,T.colorSpace),_e=s.convert(T.type),ve=P(T.internalFormat,Te,_e,T.colorSpace),Xe=a&&T.isVideoTexture!==!0,F=se.__version===void 0||re===!0;let ue=M(T,Pe,Me);Re(n.TEXTURE_CUBE_MAP,T,Me);let ne;if(N){Xe&&F&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,ve,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){ne=J[Q].mipmaps;for(let oe=0;oe<ne.length;oe++){const be=ne[oe];T.format!==Ot?Te!==null?Xe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,ve,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,0,0,be.width,be.height,Te,_e,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe,ve,be.width,be.height,0,Te,_e,be.data)}}}else{ne=T.mipmaps,Xe&&F&&(ne.length>0&&ue++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,ve,J[0].width,J[0].height));for(let Q=0;Q<6;Q++)if(ae){Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,J[Q].width,J[Q].height,Te,_e,J[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ve,J[Q].width,J[Q].height,0,Te,_e,J[Q].data);for(let oe=0;oe<ne.length;oe++){const qe=ne[oe].image[Q].image;Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,0,0,qe.width,qe.height,Te,_e,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,ve,qe.width,qe.height,0,Te,_e,qe.data)}}else{Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Te,_e,J[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ve,Te,_e,J[Q]);for(let oe=0;oe<ne.length;oe++){const be=ne[oe];Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,0,0,Te,_e,be.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,oe+1,ve,Te,_e,be.image[Q])}}}b(T,Me)&&w(n.TEXTURE_CUBE_MAP),se.__version=te.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Fe(L,T,X,re,te,se){const Se=s.convert(X.format,X.colorSpace),ce=s.convert(X.type),pe=P(X.internalFormat,Se,ce,X.colorSpace);if(!i.get(T).__hasExternalTextures){const ae=Math.max(1,T.width>>se),J=Math.max(1,T.height>>se);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,se,pe,ae,J,T.depth,0,Se,ce,null):t.texImage2D(te,se,pe,ae,J,0,Se,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ze(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,te,i.get(X).__webglTexture,0,ke(T)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,te,i.get(X).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function W(L,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer&&!T.stencilBuffer){let re=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(X||Ze(T)){const te=T.depthTexture;te&&te.isDepthTexture&&(te.type===gi?re=n.DEPTH_COMPONENT32F:te.type===Er&&(re=n.DEPTH_COMPONENT24));const se=ke(T);Ze(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,re,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,re,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(T.depthBuffer&&T.stencilBuffer){const re=ke(T);X&&Ze(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,T.width,T.height):Ze(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{const re=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let te=0;te<re.length;te++){const se=re[te],Se=s.convert(se.format,se.colorSpace),ce=s.convert(se.type),pe=P(se.internalFormat,Se,ce,se.colorSpace),N=ke(T);X&&Ze(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,N,pe,T.width,T.height):Ze(T)?f.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,N,pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);const re=i.get(T.depthTexture).__webglTexture,te=ke(T);if(T.depthTexture.format===ms)Ze(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(T.depthTexture.format===Ro)Ze(T)?f.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ee(L){const T=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");jt(T.__webglFramebuffer,L)}else if(X){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]=n.createRenderbuffer(),W(T.__webglDepthbuffer[re],L,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),W(T.__webglDepthbuffer,L,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(L,T,X){const re=i.get(L);T!==void 0&&Fe(re.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ee(L)}function Ne(L){const T=L.texture,X=i.get(L),re=i.get(T);L.addEventListener("dispose",O),L.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=T.version,o.memory.textures++);const te=L.isWebGLCubeRenderTarget===!0,se=L.isWebGLMultipleRenderTargets===!0,Se=_(L)||a;if(te){X.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(a&&T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[ce]=[];for(let pe=0;pe<T.mipmaps.length;pe++)X.__webglFramebuffer[ce][pe]=n.createFramebuffer()}else X.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)X.__webglFramebuffer[ce]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(se)if(r.drawBuffers){const ce=L.texture;for(let pe=0,N=ce.length;pe<N;pe++){const ae=i.get(ce[pe]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&Ze(L)===!1){const ce=se?T:[T];X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<ce.length;pe++){const N=ce[pe];X.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);const ae=s.convert(N.format,N.colorSpace),J=s.convert(N.type),Pe=P(N.internalFormat,ae,J,N.colorSpace,L.isXRRenderTarget===!0),Me=ke(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Pe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),W(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Re(n.TEXTURE_CUBE_MAP,T,Se);for(let ce=0;ce<6;ce++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Fe(X.__webglFramebuffer[ce][pe],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else Fe(X.__webglFramebuffer[ce],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);b(T,Se)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){const ce=L.texture;for(let pe=0,N=ce.length;pe<N;pe++){const ae=ce[pe],J=i.get(ae);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),Re(n.TEXTURE_2D,ae,Se),Fe(X.__webglFramebuffer,L,ae,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),b(ae,Se)&&w(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?ce=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ce,re.__webglTexture),Re(ce,T,Se),a&&T.mipmaps&&T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Fe(X.__webglFramebuffer[pe],L,T,n.COLOR_ATTACHMENT0,ce,pe);else Fe(X.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,ce,0);b(T,Se)&&w(ce),t.unbindTexture()}L.depthBuffer&&Ee(L)}function vt(L){const T=_(L)||a,X=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let re=0,te=X.length;re<te;re++){const se=X[re];if(b(se,T)){const Se=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ce=i.get(se).__webglTexture;t.bindTexture(Se,ce),w(Se),t.unbindTexture()}}}function Be(L){if(a&&L.samples>0&&Ze(L)===!1){const T=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],X=L.width,re=L.height;let te=n.COLOR_BUFFER_BIT;const se=[],Se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(L),pe=L.isWebGLMultipleRenderTargets===!0;if(pe)for(let N=0;N<T.length;N++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let N=0;N<T.length;N++){se.push(n.COLOR_ATTACHMENT0+N),L.depthBuffer&&se.push(Se);const ae=ce.__ignoreDepthValues!==void 0?ce.__ignoreDepthValues:!1;if(ae===!1&&(L.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[N]),ae===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Se]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Se])),pe){const J=i.get(T[N]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,X,re,0,0,X,re,te,n.NEAREST),p&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let N=0;N<T.length;N++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,ce.__webglColorRenderbuffer[N]);const ae=i.get(T[N]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}}function ke(L){return Math.min(d,L.samples)}function Ze(L){const T=i.get(L);return a&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Nt(L){const T=o.render.frame;g.get(L)!==T&&(g.set(L,T),L.update())}function Xt(L,T){const X=L.colorSpace,re=L.format,te=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===qd||X!==rn&&X!==$t&&(et.getTransfer(X)===ht?a===!1?e.has("EXT_sRGB")===!0&&re===Ot?(L.format=qd,L.minFilter=It,L.generateMipmaps=!1):T=Ty.sRGBToLinear(T):(re!==Ot||te!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}this.allocateTextureUnit=B,this.resetTextureUnits=K,this.setTexture2D=z,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=he,this.rebindTextures=Ie,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Ze}function w2(n,e,t){const i=t.isWebGL2;function r(s,o=$t){let a;const l=et.getTransfer(o);if(s===Nn)return n.UNSIGNED_BYTE;if(s===vy)return n.UNSIGNED_SHORT_4_4_4_4;if(s===xy)return n.UNSIGNED_SHORT_5_5_5_1;if(s===W1)return n.BYTE;if(s===j1)return n.SHORT;if(s===np)return n.UNSIGNED_SHORT;if(s===gy)return n.INT;if(s===Er)return n.UNSIGNED_INT;if(s===gi)return n.FLOAT;if(s===Si)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===X1)return n.ALPHA;if(s===Ot)return n.RGBA;if(s===q1)return n.LUMINANCE;if(s===Y1)return n.LUMINANCE_ALPHA;if(s===ms)return n.DEPTH_COMPONENT;if(s===Ro)return n.DEPTH_STENCIL;if(s===qd)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===K1)return n.RED;if(s===yy)return n.RED_INTEGER;if(s===$1)return n.RG;if(s===_y)return n.RG_INTEGER;if(s===Sy)return n.RGBA_INTEGER;if(s===sh||s===oh||s===ah||s===lh)if(l===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===sh)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===oh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ah)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===lh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===sh)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===oh)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ah)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===lh)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Km||s===$m||s===Zm||s===Qm)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Km)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===$m)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Zm)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Qm)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Z1)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Jm||s===eg)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Jm)return l===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===eg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===tg||s===ng||s===ig||s===rg||s===sg||s===og||s===ag||s===lg||s===cg||s===ug||s===hg||s===dg||s===fg||s===pg)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===tg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ng)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ig)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===rg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===sg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===og)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ag)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===lg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===cg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ug)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===hg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===dg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===pg)return l===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ch||s===mg||s===gg)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===ch)return l===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===mg)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===gg)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Q1||s===vg||s===xg||s===yg)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===ch)return a.COMPRESSED_RED_RGTC1_EXT;if(s===vg)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===xg)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===yg)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ps?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class b2 extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Mn extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const E2={type:"move"};class Dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class T2 extends Qt{constructor(e,t,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:ms,u!==ms&&u!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ms&&(i=Er),i===void 0&&u===Ro&&(i=ps),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Et,this.minFilter=l!==void 0?l:Et,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class A2 extends jr{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const x=t.getContextAttributes();let m=null,h=null;const v=[],y=[],_=new Sn;_.layers.enable(1),_.viewport=new lt;const S=new Sn;S.layers.enable(2),S.viewport=new lt;const b=[_,S],w=new b2;w.layers.enable(1),w.layers.enable(2);let P=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let H=v[D];return H===void 0&&(H=new Dh,v[D]=H),H.getTargetRaySpace()},this.getControllerGrip=function(D){let H=v[D];return H===void 0&&(H=new Dh,v[D]=H),H.getGripSpace()},this.getHand=function(D){let H=v[D];return H===void 0&&(H=new Dh,v[D]=H),H.getHandSpace()};function E(D){const H=y.indexOf(D.inputSource);if(H===-1)return;const he=v[H];he!==void 0&&(he.update(D.inputSource,D.frame,c||o),he.dispatchEvent({type:D.type,data:D.inputSource}))}function U(){r.removeEventListener("select",E),r.removeEventListener("selectstart",E),r.removeEventListener("selectend",E),r.removeEventListener("squeeze",E),r.removeEventListener("squeezestart",E),r.removeEventListener("squeezeend",E),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let D=0;D<v.length;D++){const H=y[D];H!==null&&(y[D]=null,v[D].disconnect(H))}P=null,M=null,e.setRenderTarget(m),p=null,f=null,d=null,r=null,h=null,z.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){s=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(D){if(r=D,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",E),r.addEventListener("selectstart",E),r.addEventListener("selectend",E),r.addEventListener("squeeze",E),r.addEventListener("squeezestart",E),r.addEventListener("squeezeend",E),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await t.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const H={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:p}),h=new Hn(p.framebufferWidth,p.framebufferHeight,{format:Ot,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let H=null,he=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=x.stencil?Ro:ms,he=x.stencil?ps:Er);const fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(fe),r.updateRenderState({layers:[f]}),h=new Hn(f.textureWidth,f.textureHeight,{format:Ot,type:Nn,depthTexture:new T2(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});const ye=e.properties.get(h);ye.__ignoreDepthValues=f.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),z.setContext(r),z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function O(D){for(let H=0;H<D.removed.length;H++){const he=D.removed[H],de=y.indexOf(he);de>=0&&(y[de]=null,v[de].disconnect(he))}for(let H=0;H<D.added.length;H++){const he=D.added[H];let de=y.indexOf(he);if(de===-1){for(let ye=0;ye<v.length;ye++)if(ye>=y.length){y.push(he),de=ye;break}else if(y[ye]===null){y[ye]=he,de=ye;break}if(de===-1)break}const fe=v[de];fe&&fe.connect(he)}}const j=new C,I=new C;function k(D,H,he){j.setFromMatrixPosition(H.matrixWorld),I.setFromMatrixPosition(he.matrixWorld);const de=j.distanceTo(I),fe=H.projectionMatrix.elements,ye=he.projectionMatrix.elements,Re=fe[14]/(fe[10]-1),Ae=fe[14]/(fe[10]+1),Ce=(fe[9]+1)/fe[5],it=(fe[9]-1)/fe[5],Fe=(fe[8]-1)/fe[0],W=(ye[8]+1)/ye[0],jt=Re*Fe,Ee=Re*W,Ie=de/(-Fe+W),Ne=Ie*-Fe;H.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Ne),D.translateZ(Ie),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();const vt=Re+Ie,Be=Ae+Ie,ke=jt-Ne,Ze=Ee+(de-Ne),Nt=Ce*Ae/Be*vt,Xt=it*Ae/Be*vt;D.projectionMatrix.makePerspective(ke,Ze,Nt,Xt,vt,Be),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}function q(D,H){H===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(H.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(r===null)return;w.near=S.near=_.near=D.near,w.far=S.far=_.far=D.far,(P!==w.near||M!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,M=w.far);const H=D.parent,he=w.cameras;q(w,H);for(let de=0;de<he.length;de++)q(he[de],H);he.length===2?k(w,_,S):w.projectionMatrix.copy(_.projectionMatrix),K(D,w,H)};function K(D,H,he){he===null?D.matrix.copy(H.matrixWorld):(D.matrix.copy(he.matrixWorld),D.matrix.invert(),D.matrix.multiply(H.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Lo*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)};let B=null;function G(D,H){if(u=H.getViewerPose(c||o),g=H,u!==null){const he=u.views;p!==null&&(e.setRenderTargetFramebuffer(h,p.framebuffer),e.setRenderTarget(h));let de=!1;he.length!==w.cameras.length&&(w.cameras.length=0,de=!0);for(let fe=0;fe<he.length;fe++){const ye=he[fe];let Re=null;if(p!==null)Re=p.getViewport(ye);else{const Ce=d.getViewSubImage(f,ye);Re=Ce.viewport,fe===0&&(e.setRenderTargetTextures(h,Ce.colorTexture,f.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(h))}let Ae=b[fe];Ae===void 0&&(Ae=new Sn,Ae.layers.enable(fe),Ae.viewport=new lt,b[fe]=Ae),Ae.matrix.fromArray(ye.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ye.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Re.x,Re.y,Re.width,Re.height),fe===0&&(w.matrix.copy(Ae.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),de===!0&&w.cameras.push(Ae)}}for(let he=0;he<v.length;he++){const de=y[he],fe=v[he];de!==null&&fe!==void 0&&fe.update(de,H,c||o)}B&&B(D,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const z=new Dy;z.setAnimationLoop(G),this.setAnimationLoop=function(D){B=D},this.dispose=function(){}}}function C2(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Iy(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,v,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,_)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),x(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,v,y):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===In&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===In&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const v=e.get(h).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap){m.lightMap.value=h.lightMap;const y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=h.lightMapIntensity*y,t(h.lightMap,m.lightMapTransform)}h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,v,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),e.get(h).envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,v){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===In&&m.clearcoatNormalScale.value.negate())),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){const v=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function R2(n,e,t,i){let r={},s={},o=[];const a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){const _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=r[v.id];_===void 0&&(g(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",m));const S=y.program;i.updateUBOMapping(v,S);const b=e.render.frame;s[v.id]!==b&&(f(v),s[v.id]=b)}function u(v){const y=d();v.__bindingPointIndex=y;const _=n.createBuffer(),S=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=r[v.id],_=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,w=_.length;b<w;b++){const P=_[b];if(p(P,b,S)===!0){const M=P.__offset,E=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let O=0;O<E.length;O++){const j=E[O],I=x(j);typeof j=="number"?(P.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,M+U,P.__data)):j.isMatrix3?(P.__data[0]=j.elements[0],P.__data[1]=j.elements[1],P.__data[2]=j.elements[2],P.__data[3]=j.elements[0],P.__data[4]=j.elements[3],P.__data[5]=j.elements[4],P.__data[6]=j.elements[5],P.__data[7]=j.elements[0],P.__data[8]=j.elements[6],P.__data[9]=j.elements[7],P.__data[10]=j.elements[8],P.__data[11]=j.elements[0]):(j.toArray(P.__data,U),U+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,M,P.__data)}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,_){const S=v.value;if(_[y]===void 0){if(typeof S=="number")_[y]=S;else{const b=Array.isArray(S)?S:[S],w=[];for(let P=0;P<b.length;P++)w.push(b[P].clone());_[y]=w}return!0}else if(typeof S=="number"){if(_[y]!==S)return _[y]=S,!0}else{const b=Array.isArray(_[y])?_[y]:[_[y]],w=Array.isArray(S)?S:[S];for(let P=0;P<b.length;P++){const M=b[P];if(M.equals(w[P])===!1)return M.copy(w[P]),!0}}return!1}function g(v){const y=v.uniforms;let _=0;const S=16;let b=0;for(let w=0,P=y.length;w<P;w++){const M=y[w],E={boundary:0,storage:0},U=Array.isArray(M.value)?M.value:[M.value];for(let O=0,j=U.length;O<j;O++){const I=U[O],k=x(I);E.boundary+=k.boundary,E.storage+=k.storage}if(M.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=_,w>0){b=_%S;const O=S-b;b!==0&&O-E.boundary<0&&(_+=S-b,M.__offset=_)}_+=E.storage}return b=_%S,b>0&&(_+=S-b),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class By{constructor(e={}){const{canvas:t=Cw(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;const p=new Uint32Array(4),g=new Int32Array(4);let x=null,m=null;const h=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=Or,this.toneMappingExposure=1;const y=this;let _=!1,S=0,b=0,w=null,P=-1,M=null;const E=new lt,U=new lt;let O=null;const j=new ee(0);let I=0,k=t.width,q=t.height,K=1,B=null,G=null;const z=new lt(0,0,k,q),D=new lt(0,0,k,q);let H=!1;const he=new cp;let de=!1,fe=!1,ye=null;const Re=new Ue,Ae=new me,Ce=new C,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return w===null?K:1}let W=i;function jt(R,V){for(let Y=0;Y<R.length;Y++){const $=R[Y],Z=t.getContext($,V);if(Z!==null)return Z}return null}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jf}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",ue,!1),W===null){const V=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&V.shift(),W=jt(V,R),W===null)throw jt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ee,Ie,Ne,vt,Be,ke,Ze,Nt,Xt,L,T,X,re,te,se,Se,ce,pe,N,ae,J,Pe,Me,Te;function _e(){Ee=new BT(W),Ie=new NT(W,Ee,e),Ee.init(Ie),Pe=new w2(W,Ee,Ie),Ne=new S2(W,Ee,Ie),vt=new HT(W),Be=new a2,ke=new M2(W,Ee,Ne,Be,Ie,Pe,vt),Ze=new FT(y),Nt=new OT(y),Xt=new Qw(W,Ie),Me=new LT(W,Ee,Xt,Ie),L=new zT(W,Xt,vt,Me),T=new XT(W,L,Xt,vt),N=new jT(W,Ie,ke),Se=new DT(Be),X=new o2(y,Ze,Nt,Ee,Ie,Me,Se),re=new C2(y,Be),te=new c2,se=new m2(Ee,Ie),pe=new PT(y,Ze,Nt,Ne,T,f,l),ce=new _2(y,T,Ie),Te=new R2(W,vt,Ie,Ne),ae=new IT(W,Ee,vt,Ie),J=new VT(W,Ee,vt,Ie),vt.programs=X.programs,y.capabilities=Ie,y.extensions=Ee,y.properties=Be,y.renderLists=te,y.shadowMap=ce,y.state=Ne,y.info=vt}_e();const ve=new A2(y,W);this.xr=ve,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=Ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(k,q,!1))},this.getSize=function(R){return R.set(k,q)},this.setSize=function(R,V,Y=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,q=V,t.width=Math.floor(R*K),t.height=Math.floor(V*K),Y===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(k*K,q*K).floor()},this.setDrawingBufferSize=function(R,V,Y){k=R,q=V,K=Y,t.width=Math.floor(R*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,V,Y,$){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,V,Y,$),Ne.viewport(E.copy(z).multiplyScalar(K).floor())},this.getScissor=function(R){return R.copy(D)},this.setScissor=function(R,V,Y,$){R.isVector4?D.set(R.x,R.y,R.z,R.w):D.set(R,V,Y,$),Ne.scissor(U.copy(D).multiplyScalar(K).floor())},this.getScissorTest=function(){return H},this.setScissorTest=function(R){Ne.setScissorTest(H=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(R=!0,V=!0,Y=!0){let $=0;if(R){let Z=!1;if(w!==null){const ge=w.texture.format;Z=ge===Sy||ge===_y||ge===yy}if(Z){const ge=w.texture.type,we=ge===Nn||ge===Er||ge===np||ge===ps||ge===vy||ge===xy,Le=pe.getClearColor(),De=pe.getClearAlpha(),Ge=Le.r,Oe=Le.g,ze=Le.b;we?(p[0]=Ge,p[1]=Oe,p[2]=ze,p[3]=De,W.clearBufferuiv(W.COLOR,0,p)):(g[0]=Ge,g[1]=Oe,g[2]=ze,g[3]=De,W.clearBufferiv(W.COLOR,0,g))}else $|=W.COLOR_BUFFER_BIT}V&&($|=W.DEPTH_BUFFER_BIT),Y&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),te.dispose(),se.dispose(),Be.dispose(),Ze.dispose(),Nt.dispose(),T.dispose(),Me.dispose(),Te.dispose(),X.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Xn),ve.removeEventListener("sessionend",ut),ye&&(ye.dispose(),ye=null),mn.stop()};function Xe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const R=vt.autoReset,V=ce.enabled,Y=ce.autoUpdate,$=ce.needsUpdate,Z=ce.type;_e(),vt.autoReset=R,ce.enabled=V,ce.autoUpdate=Y,ce.needsUpdate=$,ce.type=Z}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){const V=R.target;V.removeEventListener("dispose",ne),Q(V)}function Q(R){oe(R),Be.remove(R)}function oe(R){const V=Be.get(R).programs;V!==void 0&&(V.forEach(function(Y){X.releaseProgram(Y)}),R.isShaderMaterial&&X.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Y,$,Z,ge){V===null&&(V=it);const we=Z.isMesh&&Z.matrixWorld.determinant()<0,Le=r_(R,V,Y,$,Z);Ne.setMaterial($,we);let De=Y.index,Ge=1;if($.wireframe===!0){if(De=L.getWireframeAttribute(Y),De===void 0)return;Ge=2}const Oe=Y.drawRange,ze=Y.attributes.position;let Rt=Oe.start*Ge,Fn=(Oe.start+Oe.count)*Ge;ge!==null&&(Rt=Math.max(Rt,ge.start*Ge),Fn=Math.min(Fn,(ge.start+ge.count)*Ge)),De!==null?(Rt=Math.max(Rt,0),Fn=Math.min(Fn,De.count)):ze!=null&&(Rt=Math.max(Rt,0),Fn=Math.min(Fn,ze.count));const qt=Fn-Rt;if(qt<0||qt===1/0)return;Me.setup(Z,$,Le,Y,De);let ki,wt=ae;if(De!==null&&(ki=Xt.get(De),wt=J,wt.setIndex(ki)),Z.isMesh)$.wireframe===!0?(Ne.setLineWidth($.wireframeLinewidth*Fe()),wt.setMode(W.LINES)):wt.setMode(W.TRIANGLES);else if(Z.isLine){let Ye=$.linewidth;Ye===void 0&&(Ye=1),Ne.setLineWidth(Ye*Fe()),Z.isLineSegments?wt.setMode(W.LINES):Z.isLineLoop?wt.setMode(W.LINE_LOOP):wt.setMode(W.LINE_STRIP)}else Z.isPoints?wt.setMode(W.POINTS):Z.isSprite&&wt.setMode(W.TRIANGLES);if(Z.isInstancedMesh)wt.renderInstances(Rt,qt,Z.count);else if(Y.isInstancedBufferGeometry){const Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Eu=Math.min(Y.instanceCount,Ye);wt.renderInstances(Rt,qt,Eu)}else wt.render(Rt,qt)};function be(R,V,Y){R.transparent===!0&&R.side===Ct&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,ol(R,V,Y),R.side=Ii,R.needsUpdate=!0,ol(R,V,Y),R.side=Ct):ol(R,V,Y)}this.compile=function(R,V,Y=null){Y===null&&(Y=R),m=se.get(Y),m.init(),v.push(m),Y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==Y&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights(y._useLegacyLights);const $=new Set;return R.traverse(function(Z){const ge=Z.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const Le=ge[we];be(Le,Y,Z),$.add(Le)}else be(ge,Y,Z),$.add(ge)}),v.pop(),m=null,$},this.compileAsync=function(R,V,Y=null){const $=this.compile(R,V,Y);return new Promise(Z=>{function ge(){if($.forEach(function(we){Be.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){Z(R);return}setTimeout(ge,10)}Ee.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let qe=null;function Dt(R){qe&&qe(R)}function Xn(){mn.stop()}function ut(){mn.start()}const mn=new Dy;mn.setAnimationLoop(Dt),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(R){qe=R,ve.setAnimationLoop(R),R===null?mn.stop():mn.start()},ve.addEventListener("sessionstart",Xn),ve.addEventListener("sessionend",ut),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(V),V=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,V,w),m=se.get(R,v.length),m.init(),v.push(m),Re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),he.setFromProjectionMatrix(Re),fe=this.localClippingEnabled,de=Se.init(this.clippingPlanes,fe),x=te.get(R,h.length),x.init(),h.push(x),bi(R,V,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(B,G),this.info.render.frame++,de===!0&&Se.beginShadows();const Y=m.state.shadowsArray;if(ce.render(Y,R,V),de===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(x,R),m.setupLights(y._useLegacyLights),V.isArrayCamera){const $=V.cameras;for(let Z=0,ge=$.length;Z<ge;Z++){const we=$[Z];bp(x,R,we,we.viewport)}}else bp(x,R,V);w!==null&&(ke.updateMultisampleRenderTarget(w),ke.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(y,R,V),Me.resetDefaultState(),P=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,h.pop(),h.length>0?x=h[h.length-1]:x=null};function bi(R,V,Y,$){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||he.intersectsSprite(R)){$&&Ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);const we=T.update(R),Le=R.material;Le.visible&&x.push(R,we,Le,Y,Ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||he.intersectsObject(R))){const we=T.update(R),Le=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ce.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ce.copy(we.boundingSphere.center)),Ce.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(Le)){const De=we.groups;for(let Ge=0,Oe=De.length;Ge<Oe;Ge++){const ze=De[Ge],Rt=Le[ze.materialIndex];Rt&&Rt.visible&&x.push(R,we,Rt,Y,Ce.z,ze)}}else Le.visible&&x.push(R,we,Le,Y,Ce.z,null)}}const ge=R.children;for(let we=0,Le=ge.length;we<Le;we++)bi(ge[we],V,Y,$)}function bp(R,V,Y,$){const Z=R.opaque,ge=R.transmissive,we=R.transparent;m.setupLightsView(Y),de===!0&&Se.setGlobalState(y.clippingPlanes,Y),ge.length>0&&i_(Z,ge,V,Y),$&&Ne.viewport(E.copy($)),Z.length>0&&sl(Z,V,Y),ge.length>0&&sl(ge,V,Y),we.length>0&&sl(we,V,Y),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function i_(R,V,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;const ge=Ie.isWebGL2;ye===null&&(ye=new Hn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")?Si:Nn,minFilter:oi,samples:ge?4:0})),y.getDrawingBufferSize(Ae),ge?ye.setSize(Ae.x,Ae.y):ye.setSize(eu(Ae.x),eu(Ae.y));const we=y.getRenderTarget();y.setRenderTarget(ye),y.getClearColor(j),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear();const Le=y.toneMapping;y.toneMapping=Or,sl(R,Y,$),ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye);let De=!1;for(let Ge=0,Oe=V.length;Ge<Oe;Ge++){const ze=V[Ge],Rt=ze.object,Fn=ze.geometry,qt=ze.material,ki=ze.group;if(qt.side===Ct&&Rt.layers.test($.layers)){const wt=qt.side;qt.side=In,qt.needsUpdate=!0,Ep(Rt,Y,$,Fn,qt,ki),qt.side=wt,qt.needsUpdate=!0,De=!0}}De===!0&&(ke.updateMultisampleRenderTarget(ye),ke.updateRenderTargetMipmap(ye)),y.setRenderTarget(we),y.setClearColor(j,I),y.toneMapping=Le}function sl(R,V,Y){const $=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,ge=R.length;Z<ge;Z++){const we=R[Z],Le=we.object,De=we.geometry,Ge=$===null?we.material:$,Oe=we.group;Le.layers.test(Y.layers)&&Ep(Le,V,Y,De,Ge,Oe)}}function Ep(R,V,Y,$,Z,ge){R.onBeforeRender(y,V,Y,$,Z,ge),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(y,V,Y,$,R,ge),Z.transparent===!0&&Z.side===Ct&&Z.forceSinglePass===!1?(Z.side=In,Z.needsUpdate=!0,y.renderBufferDirect(Y,V,$,Z,R,ge),Z.side=Ii,Z.needsUpdate=!0,y.renderBufferDirect(Y,V,$,Z,R,ge),Z.side=Ct):y.renderBufferDirect(Y,V,$,Z,R,ge),R.onAfterRender(y,V,Y,$,Z,ge)}function ol(R,V,Y){V.isScene!==!0&&(V=it);const $=Be.get(R),Z=m.state.lights,ge=m.state.shadowsArray,we=Z.state.version,Le=X.getParameters(R,Z.state,ge,V,Y),De=X.getProgramCacheKey(Le);let Ge=$.programs;$.environment=R.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(R.isMeshStandardMaterial?Nt:Ze).get(R.envMap||$.environment),Ge===void 0&&(R.addEventListener("dispose",ne),Ge=new Map,$.programs=Ge);let Oe=Ge.get(De);if(Oe!==void 0){if($.currentProgram===Oe&&$.lightsStateVersion===we)return Ap(R,Le),Oe}else Le.uniforms=X.getUniforms(R),R.onBuild(Y,Le,y),R.onBeforeCompile(Le,y),Oe=X.acquireProgram(Le,De),Ge.set(De,Oe),$.uniforms=Le.uniforms;const ze=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=Se.uniform),Ap(R,Le),$.needsLights=o_(R),$.lightsStateVersion=we,$.needsLights&&(ze.ambientLightColor.value=Z.state.ambient,ze.lightProbe.value=Z.state.probe,ze.directionalLights.value=Z.state.directional,ze.directionalLightShadows.value=Z.state.directionalShadow,ze.spotLights.value=Z.state.spot,ze.spotLightShadows.value=Z.state.spotShadow,ze.rectAreaLights.value=Z.state.rectArea,ze.ltc_1.value=Z.state.rectAreaLTC1,ze.ltc_2.value=Z.state.rectAreaLTC2,ze.pointLights.value=Z.state.point,ze.pointLightShadows.value=Z.state.pointShadow,ze.hemisphereLights.value=Z.state.hemi,ze.directionalShadowMap.value=Z.state.directionalShadowMap,ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ze.spotShadowMap.value=Z.state.spotShadowMap,ze.spotLightMatrix.value=Z.state.spotLightMatrix,ze.spotLightMap.value=Z.state.spotLightMap,ze.pointShadowMap.value=Z.state.pointShadowMap,ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.currentProgram=Oe,$.uniformsList=null,Oe}function Tp(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Sc.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ap(R,V){const Y=Be.get(R);Y.outputColorSpace=V.outputColorSpace,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function r_(R,V,Y,$,Z){V.isScene!==!0&&(V=it),ke.resetTextureUnits();const ge=V.fog,we=$.isMeshStandardMaterial?V.environment:null,Le=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:rn,De=($.isMeshStandardMaterial?Nt:Ze).get($.envMap||we),Ge=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Oe=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!Y.morphAttributes.position,Rt=!!Y.morphAttributes.normal,Fn=!!Y.morphAttributes.color;let qt=Or;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(qt=y.toneMapping);const ki=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=ki!==void 0?ki.length:0,Ye=Be.get($),Eu=m.state.lights;if(de===!0&&(fe===!0||R!==M)){const Un=R===M&&$.id===P;Se.setState($,R,Un)}let Ft=!1;$.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Eu.state.version||Ye.outputColorSpace!==Le||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Ye.envMap!==De||$.fog===!0&&Ye.fog!==ge||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Se.numPlanes||Ye.numIntersection!==Se.numIntersection)||Ye.vertexAlphas!==Ge||Ye.vertexTangents!==Oe||Ye.morphTargets!==ze||Ye.morphNormals!==Rt||Ye.morphColors!==Fn||Ye.toneMapping!==qt||Ie.isWebGL2===!0&&Ye.morphTargetsCount!==wt)&&(Ft=!0):(Ft=!0,Ye.__version=$.version);let Yr=Ye.currentProgram;Ft===!0&&(Yr=ol($,V,Z));let Cp=!1,Yo=!1,Tu=!1;const gn=Yr.getUniforms(),Kr=Ye.uniforms;if(Ne.useProgram(Yr.program)&&(Cp=!0,Yo=!0,Tu=!0),$.id!==P&&(P=$.id,Yo=!0),Cp||M!==R){gn.setValue(W,"projectionMatrix",R.projectionMatrix),gn.setValue(W,"viewMatrix",R.matrixWorldInverse);const Un=gn.map.cameraPosition;Un!==void 0&&Un.setValue(W,Ce.setFromMatrixPosition(R.matrixWorld)),Ie.logarithmicDepthBuffer&&gn.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&gn.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Yo=!0,Tu=!0)}if(Z.isSkinnedMesh){gn.setOptional(W,Z,"bindMatrix"),gn.setOptional(W,Z,"bindMatrixInverse");const Un=Z.skeleton;Un&&(Ie.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),gn.setValue(W,"boneTexture",Un.boneTexture,ke),gn.setValue(W,"boneTextureSize",Un.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Au=Y.morphAttributes;if((Au.position!==void 0||Au.normal!==void 0||Au.color!==void 0&&Ie.isWebGL2===!0)&&N.update(Z,Y,Yr),(Yo||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,gn.setValue(W,"receiveShadow",Z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Kr.envMap.value=De,Kr.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Yo&&(gn.setValue(W,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&s_(Kr,Tu),ge&&$.fog===!0&&re.refreshFogUniforms(Kr,ge),re.refreshMaterialUniforms(Kr,$,K,q,ye),Sc.upload(W,Tp(Ye),Kr,ke)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Sc.upload(W,Tp(Ye),Kr,ke),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&gn.setValue(W,"center",Z.center),gn.setValue(W,"modelViewMatrix",Z.modelViewMatrix),gn.setValue(W,"normalMatrix",Z.normalMatrix),gn.setValue(W,"modelMatrix",Z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Un=$.uniformsGroups;for(let Cu=0,a_=Un.length;Cu<a_;Cu++)if(Ie.isWebGL2){const Rp=Un[Cu];Te.update(Rp,Yr),Te.bind(Rp,Yr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yr}function s_(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function o_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,V,Y){Be.get(R.texture).__webglTexture=V,Be.get(R.depthTexture).__webglTexture=Y;const $=Be.get(R);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,V){const Y=Be.get(R);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Y=0){w=R,S=V,b=Y;let $=!0,Z=null,ge=!1,we=!1;if(R){const De=Be.get(R);De.__useDefaultFramebuffer!==void 0?(Ne.bindFramebuffer(W.FRAMEBUFFER,null),$=!1):De.__webglFramebuffer===void 0?ke.setupRenderTarget(R):De.__hasExternalTextures&&ke.rebindTextures(R,Be.get(R.texture).__webglTexture,Be.get(R.depthTexture).__webglTexture);const Ge=R.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);const Oe=Be.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[V])?Z=Oe[V][Y]:Z=Oe[V],ge=!0):Ie.isWebGL2&&R.samples>0&&ke.useMultisampledRTT(R)===!1?Z=Be.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?Z=Oe[Y]:Z=Oe,E.copy(R.viewport),U.copy(R.scissor),O=R.scissorTest}else E.copy(z).multiplyScalar(K).floor(),U.copy(D).multiplyScalar(K).floor(),O=H;if(Ne.bindFramebuffer(W.FRAMEBUFFER,Z)&&Ie.drawBuffers&&$&&Ne.drawBuffers(R,Z),Ne.viewport(E),Ne.scissor(U),Ne.setScissorTest(O),ge){const De=Be.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,Y)}else if(we){const De=Be.get(R.texture),Ge=V||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.__webglTexture,Y||0,Ge)}P=-1},this.readRenderTargetPixels=function(R,V,Y,$,Z,ge,we){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Be.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){Ne.bindFramebuffer(W.FRAMEBUFFER,Le);try{const De=R.texture,Ge=De.format,Oe=De.type;if(Ge!==Ot&&Pe.convert(Ge)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ze=Oe===Si&&(Ee.has("EXT_color_buffer_half_float")||Ie.isWebGL2&&Ee.has("EXT_color_buffer_float"));if(Oe!==Nn&&Pe.convert(Oe)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Oe===gi&&(Ie.isWebGL2||Ee.has("OES_texture_float")||Ee.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-$&&Y>=0&&Y<=R.height-Z&&W.readPixels(V,Y,$,Z,Pe.convert(Ge),Pe.convert(Oe),ge)}finally{const De=w!==null?Be.get(w).__webglFramebuffer:null;Ne.bindFramebuffer(W.FRAMEBUFFER,De)}}},this.copyFramebufferToTexture=function(R,V,Y=0){const $=Math.pow(2,-Y),Z=Math.floor(V.image.width*$),ge=Math.floor(V.image.height*$);ke.setTexture2D(V,0),W.copyTexSubImage2D(W.TEXTURE_2D,Y,0,0,R.x,R.y,Z,ge),Ne.unbindTexture()},this.copyTextureToTexture=function(R,V,Y,$=0){const Z=V.image.width,ge=V.image.height,we=Pe.convert(Y.format),Le=Pe.convert(Y.type);ke.setTexture2D(Y,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment),V.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,$,R.x,R.y,Z,ge,we,Le,V.image.data):V.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,$,R.x,R.y,V.mipmaps[0].width,V.mipmaps[0].height,we,V.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,$,R.x,R.y,we,Le,V.image),$===0&&Y.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),Ne.unbindTexture()},this.copyTextureToTexture3D=function(R,V,Y,$,Z=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ge=R.max.x-R.min.x+1,we=R.max.y-R.min.y+1,Le=R.max.z-R.min.z+1,De=Pe.convert($.format),Ge=Pe.convert($.type);let Oe;if($.isData3DTexture)ke.setTexture3D($,0),Oe=W.TEXTURE_3D;else if($.isDataArrayTexture)ke.setTexture2DArray($,0),Oe=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);const ze=W.getParameter(W.UNPACK_ROW_LENGTH),Rt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Fn=W.getParameter(W.UNPACK_SKIP_PIXELS),qt=W.getParameter(W.UNPACK_SKIP_ROWS),ki=W.getParameter(W.UNPACK_SKIP_IMAGES),wt=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,wt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,R.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,R.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,R.min.z),Y.isDataTexture||Y.isData3DTexture?W.texSubImage3D(Oe,Z,V.x,V.y,V.z,ge,we,Le,De,Ge,wt.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(Oe,Z,V.x,V.y,V.z,ge,we,Le,De,wt.data)):W.texSubImage3D(Oe,Z,V.x,V.y,V.z,ge,we,Le,De,Ge,wt),W.pixelStorei(W.UNPACK_ROW_LENGTH,ze),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Fn),W.pixelStorei(W.UNPACK_SKIP_ROWS,qt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ki),Z===0&&$.generateMipmaps&&W.generateMipmap(Oe),Ne.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?ke.setTextureCube(R,0):R.isData3DTexture?ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ke.setTexture2DArray(R,0):ke.setTexture2D(R,0),Ne.unbindTexture()},this.resetState=function(){S=0,b=0,w=null,Ne.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===sp?"display-p3":"srgb",t.unpackColorSpace=et.workingColorSpace===_u?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?gs:wy}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gs?mt:rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class P2 extends By{}P2.prototype.isWebGL1Renderer=!0;class os{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(e),this.density=t}clone(){return new os(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zy extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class L2{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xd,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new C;class hp{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),i=ot(i,this.array),r=ot(r,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hp(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const o0=new C,a0=new lt,l0=new lt,I2=new C,c0=new Ue,Xl=new C,Fh=new Fi,u0=new Ue,Uh=new Vo;class N2 extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ym,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xl),this.boundingBox.expandByPoint(Xl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xl),this.boundingSphere.expandByPoint(Xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fh.copy(this.boundingSphere),Fh.applyMatrix4(r),e.ray.intersectsSphere(Fh)!==!1&&(u0.copy(r).invert(),Uh.copy(e.ray).applyMatrix4(u0),!(this.boundingBox!==null&&Uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ym?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===G1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;a0.fromBufferAttribute(r.attributes.skinIndex,e),l0.fromBufferAttribute(r.attributes.skinWeight,e),o0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=l0.getComponent(s);if(o!==0){const a=a0.getComponent(s);c0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(I2.copy(o0).applyMatrix4(c0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Vy extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Xr extends Qt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Et,u=Et,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const h0=new Ue,D2=new Ue;class dp{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:D2;h0.multiplyMatrices(a,t[s]),h0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new dp(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=by(e),e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Xr(t,e,e,Ot,gi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this.boneTextureSize=e,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Vy),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const a=i[r];e.boneInverses.push(a.toArray())}return e}}class Za extends Tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new Ue,d0=new Ue,ql=[],f0=new Di,F2=new Ue,aa=new Ke,la=new Fi;class tu extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,F2)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),f0.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(f0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),la.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),d0.multiplyMatrices(i,Ws),aa.matrixWorld=d0,aa.raycast(e,ql);for(let o=0,a=ql.length;o<a;o++){const l=ql[o];l.instanceId=s,l.object=this,t.push(l)}ql.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class fp extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const p0=new C,m0=new C,g0=new Ue,kh=new Vo,Yl=new Fi;class pp extends ct{constructor(e=new Ht,t=new fp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)p0.fromBufferAttribute(t,r-1),m0.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=p0.distanceTo(m0);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;g0.copy(r).invert(),kh.copy(e.ray).applyMatrix4(g0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new C,u=new C,d=new C,f=new C,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const h=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let y=h,_=v-1;y<_;y+=p){const S=g.getX(y),b=g.getX(y+1);if(c.fromBufferAttribute(m,S),u.fromBufferAttribute(m,b),kh.distanceSqToSegment(c,u,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);const P=e.ray.origin.distanceTo(f);P<e.near||P>e.far||t.push({distance:P,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{const h=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let y=h,_=v-1;y<_;y+=p){if(c.fromBufferAttribute(m,y),u.fromBufferAttribute(m,y+1),kh.distanceSqToSegment(c,u,f,d)>l)continue;f.applyMatrix4(this.matrixWorld);const b=e.ray.origin.distanceTo(f);b<e.near||b>e.far||t.push({distance:b,point:d.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}const v0=new C,x0=new C;class Hy extends pp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)v0.fromBufferAttribute(t,r),x0.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+v0.distanceTo(x0);e.setAttribute("lineDistance",new ft(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class U2 extends pp{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Gy extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const y0=new Ue,Zd=new Vo,Kl=new Fi,$l=new C;class Qd extends ct{constructor(e=new Ht,t=new Gy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),Kl.radius+=s,e.ray.intersectsSphere(Kl)===!1)return;y0.copy(r).invert(),Zd.copy(e.ray).applyMatrix4(y0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){const m=c.getX(g);$l.fromBufferAttribute(d,m),_0($l,m,l,r,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,x=p;g<x;g++)$l.fromBufferAttribute(d,g),_0($l,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function _0(n,e,t,i,r,s,o){const a=Zd.distanceSqToPoint(n);if(a<t){const l=new C;Zd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class k2 extends Qt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wu extends Ht{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],p=[];let g=0;const x=[],m=i/2;let h=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function v(){const _=new C,S=new C;let b=0;const w=(t-e)/i;for(let P=0;P<=s;P++){const M=[],E=P/s,U=E*(t-e)+e;for(let O=0;O<=r;O++){const j=O/r,I=j*l+a,k=Math.sin(I),q=Math.cos(I);S.x=U*k,S.y=-E*i+m,S.z=U*q,d.push(S.x,S.y,S.z),_.set(k,w,q).normalize(),f.push(_.x,_.y,_.z),p.push(j,1-E),M.push(g++)}x.push(M)}for(let P=0;P<r;P++)for(let M=0;M<s;M++){const E=x[M][P],U=x[M+1][P],O=x[M+1][P+1],j=x[M][P+1];u.push(E,U,j),u.push(U,O,j),b+=6}c.addGroup(h,b,0),h+=b}function y(_){const S=g,b=new me,w=new C;let P=0;const M=_===!0?e:t,E=_===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,m*E,0),f.push(0,E,0),p.push(.5,.5),g++;const U=g;for(let O=0;O<=r;O++){const I=O/r*l+a,k=Math.cos(I),q=Math.sin(I);w.x=M*q,w.y=m*E,w.z=M*k,d.push(w.x,w.y,w.z),f.push(0,E,0),b.x=k*.5+.5,b.y=q*.5*E+.5,p.push(b.x,b.y),g++}for(let O=0;O<r;O++){const j=S+O,I=U+O;_===!0?u.push(I,I+1,j):u.push(I+1,I,j),P+=3}c.addGroup(h,P,_===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mp extends wu{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new mp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gp extends Ht{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new C,_=new C,S=new C;for(let b=0;b<t.length;b+=3)p(t[b+0],y),p(t[b+1],_),p(t[b+2],S),l(y,_,S,v)}function l(v,y,_,S){const b=S+1,w=[];for(let P=0;P<=b;P++){w[P]=[];const M=v.clone().lerp(_,P/b),E=y.clone().lerp(_,P/b),U=b-P;for(let O=0;O<=U;O++)O===0&&P===b?w[P][O]=M:w[P][O]=M.clone().lerp(E,O/U)}for(let P=0;P<b;P++)for(let M=0;M<2*(b-P)-1;M++){const E=Math.floor(M/2);M%2===0?(f(w[P][E+1]),f(w[P+1][E]),f(w[P][E])):(f(w[P][E+1]),f(w[P+1][E+1]),f(w[P+1][E]))}}function c(v){const y=new C;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){const v=new C;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const _=m(v)/2/Math.PI+.5,S=h(v)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],S=o[v+4],b=Math.max(y,_,S),w=Math.min(y,_,S);b>.9&&w<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const v=new C,y=new C,_=new C,S=new C,b=new me,w=new me,P=new me;for(let M=0,E=0;M<s.length;M+=9,E+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),b.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),P.set(o[E+4],o[E+5]),S.copy(v).add(y).add(_).divideScalar(3);const U=m(S);x(b,E+0,v,U),x(w,E+2,y,U),x(P,E+4,_,U)}}function x(v,y,_,S){S<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gp(e.vertices,e.indices,e.radius,e.details)}}const Zl=new C,Ql=new C,Oh=new C,Jl=new Qn;class O2 extends Ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(mo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:h}=Jl;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),Jl.getNormal(Oh),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const y=(v+1)%3,_=d[v],S=d[y],b=Jl[u[v]],w=Jl[u[y]],P=`${_}_${S}`,M=`${S}_${_}`;M in f&&f[M]?(Oh.dot(f[M].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(w.x,w.y,w.z)),f[M]=null):P in f||(f[P]={index0:c[v],index1:c[y],normal:Oh.clone()})}}for(const g in f)if(f[g]){const{index0:x,index1:m}=f[g];Zl.fromBufferAttribute(a,x),Ql.fromBufferAttribute(a,m),p.push(Zl.x,Zl.y,Zl.z),p.push(Ql.x,Ql.y,Ql.z)}this.setAttribute("position",new ft(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class vp extends gp{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vp(e.radius,e.detail)}}class B2 extends xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class An extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rp,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qr extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class S0 extends ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rp,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}function ec(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function z2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function V2(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function M0(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){const a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=n[a+l]}return r}function Wy(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}class il{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){const a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class H2 extends il{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:so,endingEnd:so}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case oo:s=e,a=2*t-i;break;case Kc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oo:o=e,l=2*i-t;break;case Kc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}const c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,h=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let S=0;S!==a;++S)s[S]=h*o[u+S]+v*o[c+S]+y*o[l+S]+_*o[d+S];return s}}class jy extends il{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}}class G2 extends il{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ui{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ec(t,this.TimeBufferType),this.values=ec(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ec(e.times,Array),values:ec(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new G2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new H2(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case Po:t=this.InterpolantFactoryMethodLinear;break;case uh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&z2(r))for(let a=0,l=r.length;a!==l;++a){const c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===uh,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{const d=a*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){const x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const d=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Po;class Wo extends Ui{}Wo.prototype.ValueTypeName="bool";Wo.prototype.ValueBufferType=Array;Wo.prototype.DefaultInterpolation=Ka;Wo.prototype.InterpolantFactoryMethodLinear=void 0;Wo.prototype.InterpolantFactoryMethodSmooth=void 0;class Xy extends Ui{}Xy.prototype.ValueTypeName="color";class Do extends Ui{}Do.prototype.ValueTypeName="number";class W2 extends il{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Dn.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Ms extends Ui{InterpolantFactoryMethodLinear(e){return new W2(this.times,this.values,this.getValueSize(),e)}}Ms.prototype.ValueTypeName="quaternion";Ms.prototype.DefaultInterpolation=Po;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class jo extends Ui{}jo.prototype.ValueTypeName="string";jo.prototype.ValueBufferType=Array;jo.prototype.DefaultInterpolation=Ka;jo.prototype.InterpolantFactoryMethodLinear=void 0;jo.prototype.InterpolantFactoryMethodSmooth=void 0;class Fo extends Ui{}Fo.prototype.ValueTypeName="vector";class Jd{constructor(e,t=-1,i,r=ip){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Mi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(X2(i[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(Ui.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const u=V2(l);l=M0(l,1,u),c=M0(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Do(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(s);if(u&&u.length>1){const d=u[1];let f=r[d];f||(r[d]=f=[]),f.push(c)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,f,p,g,x){if(p.length!==0){const m=[],h=[];Wy(p,m,h,g),m.length!==0&&x.push(new d(f,m,h))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(const x in p){const m=[],h=[];for(let v=0;v!==f[g].morphTargets.length;++v){const y=f[g];m.push(y.time),h.push(y.morphTarget===x?1:0)}r.push(new Do(".morphTargetInfluence["+x+"]",m,h))}l=p.length*o}else{const p=".bones["+t[d].name+"]";i(Fo,p+".position",f,"pos",r),i(Ms,p+".quaternion",f,"rot",r),i(Fo,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function j2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Do;case"vector":case"vector2":case"vector3":case"vector4":return Fo;case"color":return Xy;case"quaternion":return Ms;case"bool":case"boolean":return Wo;case"string":return jo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function X2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=j2(n.type);if(n.times===void 0){const t=[],i=[];Wy(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const Uo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class q2{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const Y2=new q2;class Xo{constructor(e){this.manager=e!==void 0?e:Y2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi={};class K2 extends Error{constructor(e,t){super(e),this.response=t}}class qy extends Xo{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Uo.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:i,onError:r});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:i,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Gi[e],d=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0;let x=0;const m=new ReadableStream({start(h){v();function v(){d.read().then(({done:y,value:_})=>{if(y)h.close();else{x+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let b=0,w=u.length;b<w;b++){const P=u[b];P.onProgress&&P.onProgress(S)}h.enqueue(_),v()}})}}});return new Response(m)}else throw new K2(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Uo.add(e,c);const u=Gi[e];delete Gi[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Gi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let d=0,f=u.length;d<f;d++){const p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class $2 extends Xo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Uo.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=$a("img");function l(){u(),Uo.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Z2 extends Xo{constructor(e){super(e)}load(e,t,i,r){const s=new Qt,o=new $2(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class rl extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Q2 extends rl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Bh=new Ue,w0=new C,b0=new C;class xp{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cp,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;w0.setFromMatrixPosition(e.matrixWorld),t.position.copy(w0),b0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b0),t.updateMatrixWorld(),Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class J2 extends xp{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Lo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class eC extends rl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new J2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const E0=new Ue,ca=new C,zh=new C;class tC extends xp{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),i.position.copy(ca),zh.copy(i.position),zh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(zh),i.updateMatrixWorld(),r.makeTranslation(-ca.x,-ca.y,-ca.z),E0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(E0)}}class nC extends rl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new tC}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class iC extends xp{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xa extends rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new iC}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rC extends rl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class ef{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class sC extends Xo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Uo.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){Uo.add(e,l),t&&t(l),s.manager.itemEnd(e)}).catch(function(l){r&&r(l),s.manager.itemError(e),s.manager.itemEnd(e)}),s.manager.itemStart(e)}}class oC{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=T0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=T0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function T0(){return(typeof performance>"u"?Date:performance).now()}class aC{constructor(e,t,i){this.binding=e,this.valueSize=i;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,r=this.valueSize,s=e*r+r;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)i[s+a]=i[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(i,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(i,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,r);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(t,r);for(let s=i,o=r;s!==o;++s)t[s]=t[r+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[i+o]}_slerp(e,t,i,r){Dn.slerpFlat(e,t,e,t,e,i,r)}_slerpAdditive(e,t,i,r,s){const o=this._workIndex*s;Dn.multiplyQuaternionsFlat(e,o,e,t,e,i),Dn.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,i,r,s){const o=1-r;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[i+a]*r}}_lerpAdditive(e,t,i,r,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[i+o]*r}}}const yp="\\[\\]\\.:\\/",lC=new RegExp("["+yp+"]","g"),_p="[^"+yp+"]",cC="[^"+yp.replace("\\.","")+"]",uC=/((?:WC+[\/:])*)/.source.replace("WC",_p),hC=/(WCOD+)?/.source.replace("WCOD",cC),dC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p),fC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p),pC=new RegExp("^"+uC+hC+dC+fC+"$"),mC=["material","materials","bones","map"];class gC{constructor(e,t,i){const r=i||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class nt{constructor(e,t,i){this.path=t,this.parsedPath=i||nt.parseTrackName(t),this.node=nt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new nt.Composite(e,t,i):new nt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lC,"")}static parseTrackName(e){const t=pC.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);mC.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=nt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[r];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}nt.Composite=gC;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class vC{constructor(e,t,i=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=r;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:so,endingEnd:so};for(let c=0;c!==o;++c){const u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ew,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){const r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const r=this._mixer,s=r.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,r){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case nw:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ip:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const r=i.evaluate(e)[0];t*=r,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let r=this.time+e,s=this._loopCount;const o=i===tw;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(i===J1){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){const a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,i){const r=this._interpolantSettings;i?(r.endingStart=oo,r.endingEnd=oo):(e?r.endingStart=this.zeroSlopeAtStart?oo:so:r.endingStart=Kc,t?r.endingEnd=this.zeroSlopeAtEnd?oo:so:r.endingEnd=Kc)}_scheduleFading(e,t,i){const r=this._mixer,s=r.time;let o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=i,this}}const xC=new Float32Array(1);class yC extends jr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const i=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==s;++d){const f=r[d],p=f.name;let g=u[p];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}const x=t&&t._propertyBindings[d].binding.parsedPath;g=new aC(nt.create(i,p,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,i)}const t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){const s=t[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){const s=t[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const r=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],r=e._cacheIndex;i._cacheIndex=r,t[r]=i,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete d[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,r=t.length;i!==r;++i){const s=t[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){const r=this._bindingsByRootAndName,s=this._bindings;let o=r[t];o===void 0&&(o={},r[t]=o),o[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,r=i.rootNode.uuid,s=i.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new jy(new Float32Array(2),new Float32Array(2),1,xC),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){const r=t||this._root,s=r.uuid;let o=typeof e=="string"?Jd.findByName(r,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=ip),l!==void 0){const d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===i)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new vC(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){const i=t||this._root,r=i.uuid,s=typeof e=="string"?Jd.findByName(i,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(r,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,r=this._actionsByClip,s=r[i];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const o in i){const a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}class _C{constructor(e,t,i=0,r=1/0){this.ray=new Vo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ap,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return tf(e,this,i,t),i.sort(A0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)tf(e[r],this,i,t);return i.sort(A0),i}}function A0(n,e){return n.distance-e.distance}function tf(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const r=n.children;for(let s=0,o=r.length;s<o;s++)tf(r[s],e,t,!0)}}class C0{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(en(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jf);const R0={type:"change"},Vh={type:"start"},P0={type:"end"},tc=new Vo,L0=new Ki,SC=Math.cos(70*Pt.DEG2RAD);class MC extends jr{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ts.ROTATE,MIDDLE:Ts.DOLLY,RIGHT:Ts.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(N){N.addEventListener("keydown",T),this._domElementKeyEvents=N},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",T),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(R0),i.update(),s=r.NONE},this.update=function(){const N=new C,ae=new Dn().setFromUnitVectors(e.up,new C(0,1,0)),J=ae.clone().invert(),Pe=new C,Me=new Dn,Te=new C,_e=2*Math.PI;return function(Xe=null){const F=i.object.position;N.copy(F).sub(i.target),N.applyQuaternion(ae),a.setFromVector3(N),i.autoRotate&&s===r.NONE&&U(M(Xe)),i.enableDamping?(a.theta+=l.theta*i.dampingFactor,a.phi+=l.phi*i.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ue=i.minAzimuthAngle,ne=i.maxAzimuthAngle;isFinite(ue)&&isFinite(ne)&&(ue<-Math.PI?ue+=_e:ue>Math.PI&&(ue-=_e),ne<-Math.PI?ne+=_e:ne>Math.PI&&(ne-=_e),ue<=ne?a.theta=Math.max(ue,Math.min(ne,a.theta)):a.theta=a.theta>(ue+ne)/2?Math.max(ue,a.theta):Math.min(ne,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&b||i.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*c),N.setFromSpherical(a),N.applyQuaternion(J),F.copy(i.target).add(N),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let Q=!1;if(i.zoomToCursor&&b){let oe=null;if(i.object.isPerspectiveCamera){const be=N.length();oe=G(be*c);const qe=be-oe;i.object.position.addScaledVector(_,qe),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const be=new C(S.x,S.y,0);be.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Q=!0;const qe=new C(S.x,S.y,0);qe.unproject(i.object),i.object.position.sub(qe).add(be),i.object.updateMatrixWorld(),oe=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;oe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(oe).add(i.object.position):(tc.origin.copy(i.object.position),tc.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(tc.direction))<SC?e.lookAt(i.target):(L0.setFromNormalAndCoplanarPoint(i.object.up,i.target),tc.intersectPlane(L0,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Q=!0);return c=1,b=!1,Q||Pe.distanceToSquared(i.object.position)>o||8*(1-Me.dot(i.object.quaternion))>o||Te.distanceToSquared(i.target)>0?(i.dispatchEvent(R0),Pe.copy(i.object.position),Me.copy(i.object.quaternion),Te.copy(i.target),Q=!1,!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",te),i.domElement.removeEventListener("pointerdown",Be),i.domElement.removeEventListener("pointercancel",Ze),i.domElement.removeEventListener("wheel",L),i.domElement.removeEventListener("pointermove",ke),i.domElement.removeEventListener("pointerup",Ze),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",T),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new C0,l=new C0;let c=1;const u=new C,d=new me,f=new me,p=new me,g=new me,x=new me,m=new me,h=new me,v=new me,y=new me,_=new C,S=new me;let b=!1;const w=[],P={};function M(N){return N!==null?2*Math.PI/60*i.autoRotateSpeed*N:2*Math.PI/60/60*i.autoRotateSpeed}function E(){return Math.pow(.95,i.zoomSpeed)}function U(N){l.theta-=N}function O(N){l.phi-=N}const j=function(){const N=new C;return function(J,Pe){N.setFromMatrixColumn(Pe,0),N.multiplyScalar(-J),u.add(N)}}(),I=function(){const N=new C;return function(J,Pe){i.screenSpacePanning===!0?N.setFromMatrixColumn(Pe,1):(N.setFromMatrixColumn(Pe,0),N.crossVectors(i.object.up,N)),N.multiplyScalar(J),u.add(N)}}(),k=function(){const N=new C;return function(J,Pe){const Me=i.domElement;if(i.object.isPerspectiveCamera){const Te=i.object.position;N.copy(Te).sub(i.target);let _e=N.length();_e*=Math.tan(i.object.fov/2*Math.PI/180),j(2*J*_e/Me.clientHeight,i.object.matrix),I(2*Pe*_e/Me.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(j(J*(i.object.right-i.object.left)/i.object.zoom/Me.clientWidth,i.object.matrix),I(Pe*(i.object.top-i.object.bottom)/i.object.zoom/Me.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function q(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function K(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function B(N){if(!i.zoomToCursor)return;b=!0;const ae=i.domElement.getBoundingClientRect(),J=N.clientX-ae.left,Pe=N.clientY-ae.top,Me=ae.width,Te=ae.height;S.x=J/Me*2-1,S.y=-(Pe/Te)*2+1,_.set(S.x,S.y,1).unproject(i.object).sub(i.object.position).normalize()}function G(N){return Math.max(i.minDistance,Math.min(i.maxDistance,N))}function z(N){d.set(N.clientX,N.clientY)}function D(N){B(N),h.set(N.clientX,N.clientY)}function H(N){g.set(N.clientX,N.clientY)}function he(N){f.set(N.clientX,N.clientY),p.subVectors(f,d).multiplyScalar(i.rotateSpeed);const ae=i.domElement;U(2*Math.PI*p.x/ae.clientHeight),O(2*Math.PI*p.y/ae.clientHeight),d.copy(f),i.update()}function de(N){v.set(N.clientX,N.clientY),y.subVectors(v,h),y.y>0?q(E()):y.y<0&&K(E()),h.copy(v),i.update()}function fe(N){x.set(N.clientX,N.clientY),m.subVectors(x,g).multiplyScalar(i.panSpeed),k(m.x,m.y),g.copy(x),i.update()}function ye(N){B(N),N.deltaY<0?K(E()):N.deltaY>0&&q(E()),i.update()}function Re(N){let ae=!1;switch(N.code){case i.keys.UP:N.ctrlKey||N.metaKey||N.shiftKey?O(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(0,i.keyPanSpeed),ae=!0;break;case i.keys.BOTTOM:N.ctrlKey||N.metaKey||N.shiftKey?O(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(0,-i.keyPanSpeed),ae=!0;break;case i.keys.LEFT:N.ctrlKey||N.metaKey||N.shiftKey?U(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(i.keyPanSpeed,0),ae=!0;break;case i.keys.RIGHT:N.ctrlKey||N.metaKey||N.shiftKey?U(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):k(-i.keyPanSpeed,0),ae=!0;break}ae&&(N.preventDefault(),i.update())}function Ae(){if(w.length===1)d.set(w[0].pageX,w[0].pageY);else{const N=.5*(w[0].pageX+w[1].pageX),ae=.5*(w[0].pageY+w[1].pageY);d.set(N,ae)}}function Ce(){if(w.length===1)g.set(w[0].pageX,w[0].pageY);else{const N=.5*(w[0].pageX+w[1].pageX),ae=.5*(w[0].pageY+w[1].pageY);g.set(N,ae)}}function it(){const N=w[0].pageX-w[1].pageX,ae=w[0].pageY-w[1].pageY,J=Math.sqrt(N*N+ae*ae);h.set(0,J)}function Fe(){i.enableZoom&&it(),i.enablePan&&Ce()}function W(){i.enableZoom&&it(),i.enableRotate&&Ae()}function jt(N){if(w.length==1)f.set(N.pageX,N.pageY);else{const J=pe(N),Pe=.5*(N.pageX+J.x),Me=.5*(N.pageY+J.y);f.set(Pe,Me)}p.subVectors(f,d).multiplyScalar(i.rotateSpeed);const ae=i.domElement;U(2*Math.PI*p.x/ae.clientHeight),O(2*Math.PI*p.y/ae.clientHeight),d.copy(f)}function Ee(N){if(w.length===1)x.set(N.pageX,N.pageY);else{const ae=pe(N),J=.5*(N.pageX+ae.x),Pe=.5*(N.pageY+ae.y);x.set(J,Pe)}m.subVectors(x,g).multiplyScalar(i.panSpeed),k(m.x,m.y),g.copy(x)}function Ie(N){const ae=pe(N),J=N.pageX-ae.x,Pe=N.pageY-ae.y,Me=Math.sqrt(J*J+Pe*Pe);v.set(0,Me),y.set(0,Math.pow(v.y/h.y,i.zoomSpeed)),q(y.y),h.copy(v)}function Ne(N){i.enableZoom&&Ie(N),i.enablePan&&Ee(N)}function vt(N){i.enableZoom&&Ie(N),i.enableRotate&&jt(N)}function Be(N){i.enabled!==!1&&(w.length===0&&(i.domElement.setPointerCapture(N.pointerId),i.domElement.addEventListener("pointermove",ke),i.domElement.addEventListener("pointerup",Ze)),se(N),N.pointerType==="touch"?X(N):Nt(N))}function ke(N){i.enabled!==!1&&(N.pointerType==="touch"?re(N):Xt(N))}function Ze(N){Se(N),w.length===0&&(i.domElement.releasePointerCapture(N.pointerId),i.domElement.removeEventListener("pointermove",ke),i.domElement.removeEventListener("pointerup",Ze)),i.dispatchEvent(P0),s=r.NONE}function Nt(N){let ae;switch(N.button){case 0:ae=i.mouseButtons.LEFT;break;case 1:ae=i.mouseButtons.MIDDLE;break;case 2:ae=i.mouseButtons.RIGHT;break;default:ae=-1}switch(ae){case Ts.DOLLY:if(i.enableZoom===!1)return;D(N),s=r.DOLLY;break;case Ts.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enablePan===!1)return;H(N),s=r.PAN}else{if(i.enableRotate===!1)return;z(N),s=r.ROTATE}break;case Ts.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enableRotate===!1)return;z(N),s=r.ROTATE}else{if(i.enablePan===!1)return;H(N),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Vh)}function Xt(N){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;he(N);break;case r.DOLLY:if(i.enableZoom===!1)return;de(N);break;case r.PAN:if(i.enablePan===!1)return;fe(N);break}}function L(N){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(N.preventDefault(),i.dispatchEvent(Vh),ye(N),i.dispatchEvent(P0))}function T(N){i.enabled===!1||i.enablePan===!1||Re(N)}function X(N){switch(ce(N),w.length){case 1:switch(i.touches.ONE){case As.ROTATE:if(i.enableRotate===!1)return;Ae(),s=r.TOUCH_ROTATE;break;case As.PAN:if(i.enablePan===!1)return;Ce(),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case As.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Fe(),s=r.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;W(),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Vh)}function re(N){switch(ce(N),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;jt(N),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;Ee(N),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Ne(N),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;vt(N),i.update();break;default:s=r.NONE}}function te(N){i.enabled!==!1&&N.preventDefault()}function se(N){w.push(N)}function Se(N){delete P[N.pointerId];for(let ae=0;ae<w.length;ae++)if(w[ae].pointerId==N.pointerId){w.splice(ae,1);return}}function ce(N){let ae=P[N.pointerId];ae===void 0&&(ae=new me,P[N.pointerId]=ae),ae.set(N.pageX,N.pageY)}function pe(N){const ae=N.pointerId===w[0].pointerId?w[1]:w[0];return P[ae.pointerId]}i.domElement.addEventListener("contextmenu",te),i.domElement.addEventListener("pointerdown",Be),i.domElement.addEventListener("pointercancel",Ze),i.domElement.addEventListener("wheel",L,{passive:!1}),this.update()}}const Yy={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const wC=new Su(-1,1,1,-1,0,1);class bC extends Ht{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const EC=new bC;class Sp{constructor(e){this._mesh=new Ke(EC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,wC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Mp extends qo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Sp(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class I0 extends qo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class TC extends qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class AC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mp(Yy),this.copyPass.material.blending=ir,this.clock=new oC}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}I0!==void 0&&(o instanceof I0?i=!0:o instanceof TC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class CC extends qo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const RC={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ko extends qo{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(s,o,{type:Si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Hn(s,o,{type:Si});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Hn(s,o,{type:Si});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}const a=RC;this.highPassUniforms=xi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Yy;this.copyUniforms=xi.clone(u.uniforms),this.blendMaterial=new xt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Ya,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new vi,this.fsQuad=new Sp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ko.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ko.BlurDirectionX=new me(1,0);ko.BlurDirectionY=new me(0,1);const PC={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class LC extends qo{constructor(){super();const e=PC;this.uniforms=xi.clone(e.uniforms),this.material=new B2({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Sp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hy?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dy?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fy?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tp&&(this.material.defines.ACES_FILMIC_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class IC{constructor(e,t,i){this.variables=[],this.currentTextureIndex=0;let r=gi;const s=new zy,o=new lp;o.position.z=1;const a={passThruTexture:{value:null}},l=d(p(),a),c=new Ke(new Vr(2,2),l);s.add(c),this.setDataType=function(g){return r=g,this},this.addVariable=function(g,x,m){const h=this.createShaderMaterial(x),v={name:g,initialValueTexture:m,material:h,dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:Et,magFilter:Et};return this.variables.push(v),v},this.setVariableDependencies=function(g,x){g.dependencies=x},this.init=function(){if(i.capabilities.isWebGL2===!1&&i.extensions.has("OES_texture_float")===!1)return"No OES_texture_float support for float textures.";if(i.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let g=0;g<this.variables.length;g++){const x=this.variables[g];x.renderTargets[0]=this.createRenderTarget(e,t,x.wrapS,x.wrapT,x.minFilter,x.magFilter),x.renderTargets[1]=this.createRenderTarget(e,t,x.wrapS,x.wrapT,x.minFilter,x.magFilter),this.renderTexture(x.initialValueTexture,x.renderTargets[0]),this.renderTexture(x.initialValueTexture,x.renderTargets[1]);const m=x.material,h=m.uniforms;if(x.dependencies!==null)for(let v=0;v<x.dependencies.length;v++){const y=x.dependencies[v];if(y.name!==x.name){let _=!1;for(let S=0;S<this.variables.length;S++)if(y.name===this.variables[S].name){_=!0;break}if(!_)return"Variable dependency not found. Variable="+x.name+", dependency="+y.name}h[y.name]={value:null},m.fragmentShader=`
uniform sampler2D `+y.name+`;
`+m.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const g=this.currentTextureIndex,x=this.currentTextureIndex===0?1:0;for(let m=0,h=this.variables.length;m<h;m++){const v=this.variables[m];if(v.dependencies!==null){const y=v.material.uniforms;for(let _=0,S=v.dependencies.length;_<S;_++){const b=v.dependencies[_];y[b.name].value=b.renderTargets[g].texture}}this.doRenderTarget(v.material,v.renderTargets[x])}this.currentTextureIndex=x},this.getCurrentRenderTarget=function(g){return g.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(g){return g.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){c.geometry.dispose(),c.material.dispose();const g=this.variables;for(let x=0;x<g.length;x++){const m=g[x];m.initialValueTexture&&m.initialValueTexture.dispose();const h=m.renderTargets;for(let v=0;v<h.length;v++)h[v].dispose()}};function u(g){g.defines.resolution="vec2( "+e.toFixed(1)+", "+t.toFixed(1)+" )"}this.addResolutionDefine=u;function d(g,x){x=x||{};const m=new xt({name:"GPUComputationShader",uniforms:x,vertexShader:f(),fragmentShader:g});return u(m),m}this.createShaderMaterial=d,this.createRenderTarget=function(g,x,m,h,v,y){return g=g||e,x=x||t,m=m||dn,h=h||dn,v=v||Et,y=y||Et,new Hn(g,x,{wrapS:m,wrapT:h,minFilter:v,magFilter:y,format:Ot,type:r,depthBuffer:!1})},this.createTexture=function(){const g=new Float32Array(e*t*4),x=new Xr(g,e,t,Ot,gi);return x.needsUpdate=!0,x},this.renderTexture=function(g,x){a.passThruTexture.value=g,this.doRenderTarget(l,x),a.passThruTexture.value=null},this.doRenderTarget=function(g,x){const m=i.getRenderTarget(),h=i.xr.enabled,v=i.shadowMap.autoUpdate;i.xr.enabled=!1,i.shadowMap.autoUpdate=!1,c.material=g,i.setRenderTarget(x),i.render(s,o),c.material=l,i.xr.enabled=h,i.shadowMap.autoUpdate=v,i.setRenderTarget(m)};function f(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function p(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}}function N0(n,e){if(e===iw)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===jd||e===My){let t=n.getIndex();if(t===null){const o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===jd)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class wp extends Xo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kC(t)}),this.register(function(t){return new jC(t)}),this.register(function(t){return new XC(t)}),this.register(function(t){return new qC(t)}),this.register(function(t){return new BC(t)}),this.register(function(t){return new zC(t)}),this.register(function(t){return new VC(t)}),this.register(function(t){return new HC(t)}),this.register(function(t){return new UC(t)}),this.register(function(t){return new GC(t)}),this.register(function(t){return new OC(t)}),this.register(function(t){return new WC(t)}),this.register(function(t){return new DC(t)}),this.register(function(t){return new YC(t)}),this.register(function(t){return new KC(t)})}load(e,t,i,r){const s=this;let o;this.resourcePath!==""?o=this.resourcePath:this.path!==""?o=this.path:o=ef.extractUrlBase(e),this.manager.itemStart(e);const a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new qy(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ky){try{o[$e.KHR_BINARY_GLTF]=new $C(e)}catch(d){r&&r(d);return}s=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new cR(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const d=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(d){case $e.KHR_MATERIALS_UNLIT:o[d]=new FC;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[d]=new ZC(s,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[d]=new QC;break;case $e.KHR_MESH_QUANTIZATION:o[d]=new JC;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function NC(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class DC{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new ee(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],rn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xa(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new nC(u),c.distance=d;break;case"spot":c=new eC(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,yr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}}class FC{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return vi}extendParams(e,t,i){const r=[];e.color=new ee(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,mt))}return Promise.all(r)}}class UC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class kC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(s)}}class OC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class BC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ee(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class zC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class VC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ee().setRGB(a[0],a[1],a[2],rn),Promise.all(s)}}class HC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class GC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ee().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(s)}}class WC{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:qr}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class jC{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class XC{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class qC{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=r.images[o.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class YC{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,r.mode,r.filter),p})})}else return null}}class KC{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const c of r.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=i.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,p=[];for(const g of d){const x=new Ue,m=new C,h=new Dn,v=new C(1,1,1),y=new tu(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&h.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,h,v));for(const _ in l)if(_==="_COLOR_0"){const S=l[_];y.instanceColor=new Za(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ct.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Ky="glTF",ua=12,D0={JSON:1313821514,BIN:5130562};class $C{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ua),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ky)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-ua,s=new DataView(e,ua);let o=0;for(;o<r;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===D0.JSON){const c=new Uint8Array(e,ua+o,a);this.content=i.decode(c)}else if(l===D0.BIN){const c=ua+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ZC{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const d=nf[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=nf[u]||u.toLowerCase();if(o[u]!==void 0){const f=i.accessors[e.attributes[u]],p=vo[f.componentType];c[d]=p.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d){r.decodeDracoFile(u,function(f){for(const p in f.attributes){const g=f.attributes[p],x=l[p];x!==void 0&&(g.normalized=x)}d(f)},a,c)})})}}class QC{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class JC{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class $y extends il{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,d=(i-t)/u,f=d*d,p=f*d,g=e*c,x=g-c,m=-2*p+3*f,h=p-f,v=1-m,y=h-f+d;for(let _=0;_!==a;_++){const S=o[x+_+a],b=o[x+_+l]*u,w=o[g+_+a],P=o[g+_]*u;s[_]=v*S+y*b+m*w+h*P}return s}}const eR=new Dn;class tR extends $y{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return eR.fromArray(s).normalize().toArray(s),s}}const Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},F0={9728:Et,9729:It,9984:Wd,9985:my,9986:_c,9987:oi},U0={33071:dn,33648:Yc,10497:pn},Hh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nR={CUBICSPLINE:void 0,LINEAR:Po,STEP:Ka},Gh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iR(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ii})),n.DefaultMaterial}function es(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function yr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rR(n,e,t){let i=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(i){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(f)}if(r){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(f)}if(s){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],f=c[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=d),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function sR(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oR(n){let e;const t=n.extensions&&n.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wh(t.attributes):e=n.indices+":"+Wh(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Wh(n.targets[i]);return e}function Wh(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function rf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aR(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const lR=new Ue;class cR{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new NC,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=!1,s=-1;typeof navigator<"u"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||i||r&&s<98?this.textureLoader=new Z2(this.options.manager):this.textureLoader=new sC(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qy(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return es(s,a,r),yr(a,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())s(u,a.children[c])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){i.load(ef.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=Hh[r.type],a=vo[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Tt(c,o,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Hh[r.type],c=vo[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,f=r.byteOffset||0,p=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0;let x,m;if(p&&p!==d){const h=Math.floor(f/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+h+":"+r.count;let y=t.cache.get(v);y||(x=new c(a,h*p,r.count*p/u),y=new L2(x,p/u),t.cache.add(v,y)),m=new hp(y,l,f%p/u,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),m=new Tt(x,l,g);if(r.sparse!==void 0){const h=Hh.SCALAR,v=vo[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,S=new v(o[1],y,r.sparse.count*h),b=new c(o[2],_,r.sparse.count*l);a!==null&&(m=new Tt(m.array.slice(),m.itemSize,m.normalized));for(let w=0,P=S.length;w<P;w++){const M=S[w];if(m.setX(M,b[w*l]),l>=2&&m.setY(M,b[w*l+1]),l>=3&&m.setZ(M,b[w*l+2]),l>=4&&m.setW(M,b[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){const r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return u.magFilter=F0[f.magFilter]||It,u.minFilter=F0[f.minFilter]||oi,u.wrapS=U0[f.wrapS]||pn,u.wrapT=U0[f.wrapT]||pn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=r.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const m=new Qt(x);m.needsUpdate=!0,f(m)}),t.load(ef.resolveURL(d,s.path),g,void 0,p)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),d.userData.mimeType=o.mimeType||aR(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[$e.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Gy,ni.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new fp,ni.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return An}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let o;const a={},l=s.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){const d=r[$e.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new ee(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],rn),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,mt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ct);const u=s.alphaMode||Gh.OPAQUE;if(u===Gh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==vi&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new me(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==vi&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==vi){const d=s.emissiveFactor;a.emissive=new ee().setRGB(d[0],d[1],d[2],rn)}return s.emissiveTexture!==void 0&&o!==vi&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,mt)),Promise.all(c).then(function(){const d=new o(a);return s.name&&(d.name=s.name),yr(d,s),t.associations.set(d,{materials:e}),s.extensions&&es(r,d,s),d})}createUniqueName(e){const t=nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return k0(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=oR(c),d=r[u];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=k0(new Ht,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?iR(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let p=0,g=u.length;p<g;p++){const x=u[p],m=o[p];let h;const v=c[p];if(m.mode===Yn.TRIANGLES||m.mode===Yn.TRIANGLE_STRIP||m.mode===Yn.TRIANGLE_FAN||m.mode===void 0)h=s.isSkinnedMesh===!0?new N2(x,v):new Ke(x,v),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===Yn.TRIANGLE_STRIP?h.geometry=N0(h.geometry,My):m.mode===Yn.TRIANGLE_FAN&&(h.geometry=N0(h.geometry,jd));else if(m.mode===Yn.LINES)h=new Hy(x,v);else if(m.mode===Yn.LINE_STRIP)h=new pp(x,v);else if(m.mode===Yn.LINE_LOOP)h=new U2(x,v);else if(m.mode===Yn.POINTS)h=new Qd(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&sR(h,s),h.name=t.createUniqueName(s.name||"mesh_"+e),yr(h,s),m.extensions&&es(r,h,m),t.assignFinalMaterial(h),d.push(h)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&es(r,d[0],s),d[0];const f=new Mn;s.extensions&&es(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Sn(Pt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Su(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),yr(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const d=o[c];if(d){a.push(d);const f=new Ue;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new dp(a,l)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){const p=r.channels[d],g=r.samplers[p.sampler],x=p.target,m=x.node,h=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",h)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const f=d[0],p=d[1],g=d[2],x=d[3],m=d[4],h=[];for(let v=0,y=f.length;v<y;v++){const _=f[v],S=p[v],b=g[v],w=x[v],P=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const M=i._createAnimationTracks(_,S,b,w,P);if(M)for(let E=0;E<M.length;E++)h.push(M[E])}return new Jd(s,void 0,h)})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,lR)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new Vy:c.length>1?u=new Mn:c.length===1?u=c[0]:u=new ct,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),yr(u,s),s.extensions&&es(i,u,s),s.matrix!==void 0){const d=new Ue;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new Mn;i.name&&(s.name=r.createUniqueName(i.name)),yr(s,i),i.extensions&&es(t,s,i);const o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++)s.add(l[u]);const c=u=>{const d=new Map;for(const[f,p]of r.associations)(f instanceof ni||f instanceof Qt)&&d.set(f,p);return u.traverse(f=>{const p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,i,r,s){const o=[],a=e.name?e.name:e.uuid,l=[];mr[s.path]===mr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(mr[s.path]){case mr.weights:c=Do;break;case mr.rotation:c=Ms;break;case mr.position:case mr.scale:c=Fo;break;default:switch(i.itemSize){case 1:c=Do;break;case 2:case 3:default:c=Fo;break}break}const u=r.interpolation!==void 0?nR[r.interpolation]:Po,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){const g=new c(l[f]+"."+mr[s.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=rf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof Ms?tR:$y;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function uR(n,e,t){const i=e.attributes,r=new Di;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const u=rf(vo[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new C,l=new C;for(let c=0,u=s.length;c<u;c++){const d=s[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const x=rf(vo[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;const o=new Fi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function k0(n,e,t){const i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(const o in i){const a=nf[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return et.workingColorSpace!==rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),yr(n,e),uR(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?rR(n,e.targets,t):n})}const cn=256,Vt={uFlowMap:{value:null},uFlowTime:{value:0},uVortexCenter:{value:new C(0,20,0)},uVortexFactor:{value:0}};let us=null;function nc(n,e,t,i){const r=(n%t+t)%t,s=(e%t+t)%t;let o=r*374761393+s*668265263+i*1442695041|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function O0(n,e,t,i){const r=n*t,s=e*t,o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,u=l*l*(3-2*l),d=c*c*(3-2*c),f=nc(o,a,t,i),p=nc(o+1,a,t,i),g=nc(o,a+1,t,i),x=nc(o+1,a+1,t,i),m=f+(p-f)*u,h=g+(x-g)*u;return m+(h-m)*d}function ic(n,e){return O0(n,e,4,101)*.65+O0(n,e,8,211)*.35}function Zy(){if(us)return Vt.uFlowMap.value=us,us;const n=new Float32Array(cn*cn),e=new Float32Array(cn*cn),t=1/cn;let i=1e-6;for(let o=0;o<cn;o++){const a=o/cn;for(let l=0;l<cn;l++){const c=l/cn,u=(ic(c+t,a)-ic(c-t,a))/(2*t),f=(ic(c,a+t)-ic(c,a-t))/(2*t),p=-u,g=o*cn+l;n[g]=f,e[g]=p;const x=Math.hypot(f,p);x>i&&(i=x)}}const r=new Uint8Array(cn*cn*4);for(let o=0;o<cn*cn;o++){const a=n[o]/i*.85+.14,l=e[o]/i*.85+.08,c=Math.max(-1,Math.min(1,a)),u=Math.max(-1,Math.min(1,l)),d=Math.min(1,Math.hypot(c,u)),f=o*4;r[f]=Math.round((c*.5+.5)*255),r[f+1]=Math.round((u*.5+.5)*255),r[f+2]=Math.round(d*255),r[f+3]=255}const s=new Xr(r,cn,cn,Ot,Nn);return s.wrapS=pn,s.wrapT=pn,s.minFilter=oi,s.magFilter=It,s.generateMipmaps=!0,s.colorSpace=$t,s.needsUpdate=!0,us=s,Vt.uFlowMap.value=s,s}function hR(n,e){Vt.uFlowTime.value+=n,e&&e.active&&e.center?(Vt.uVortexFactor.value=e.factor,Vt.uVortexCenter.value.copy(e.center)):Vt.uVortexFactor.value=0}function dR(){us&&(us.dispose(),us=null),Vt.uFlowMap.value=null,Vt.uFlowTime.value=0,Vt.uVortexFactor.value=0}const Wi=256,un=6,ii={uCausticsMap:{value:null},uCausticTime:{value:0},uCausticGlobalMult:{value:1}},at={uHeroShadowsEnabled:{value:1},uSharkShadowPos:{value:[new C(0,-999,0),new C(0,-999,0),new C(0,-999,0)]},uSharkShadowDir:{value:[new C(0,0,1),new C(0,0,1),new C(0,0,1)]},uSharkShadowCount:{value:0},uSharkShadowScale:{value:8.5},uSchoolShadowCenters:{value:[new C(0,20,0),new C(0,20,0),new C(0,20,0)]},uSchoolShadowCount:{value:0}};let hs=null;function fR(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function pR(){if(hs)return ii.uCausticsMap.value=hs,hs;const n=fR(1512905187),e=new Float32Array(un*un),t=new Float32Array(un*un);for(let s=0;s<un;s++)for(let o=0;o<un;o++){const a=s*un+o;e[a]=.12+n()*.76,t[a]=.12+n()*.76}const i=new Uint8Array(Wi*Wi*4);for(let s=0;s<Wi;s++){const a=(s+.5)/Wi*un,l=Math.floor(a);for(let c=0;c<Wi;c++){const d=(c+.5)/Wi*un,f=Math.floor(d);let p=1e9,g=1e9;for(let y=-1;y<=1;y++){const _=l+y,S=(_%un+un)%un;for(let b=-1;b<=1;b++){const w=f+b,P=(w%un+un)%un,M=S*un+P,E=w+e[M],U=_+t[M],O=E-d,j=U-a,I=Math.sqrt(O*O+j*j);I<p?(g=p,p=I):I<g&&(g=I)}}const x=g-p,m=Math.pow(Math.max(0,1-x/.42),2.8)+.18*Math.pow(Math.max(0,1-x/.85),1.5),h=Math.min(255,Math.max(0,Math.round(m*255))),v=(s*Wi+c)*4;i[v]=h,i[v+1]=h,i[v+2]=h,i[v+3]=255}}const r=new Xr(i,Wi,Wi,Ot,Nn);return r.wrapS=pn,r.wrapT=pn,r.minFilter=oi,r.magFilter=It,r.generateMipmaps=!0,r.colorSpace=$t,r.needsUpdate=!0,hs=r,ii.uCausticsMap.value=r,r}function mR(n){ii.uCausticTime.value+=n}function gR(n){ii.uCausticGlobalMult.value=Math.max(0,n)}function vR(n){at.uHeroShadowsEnabled.value=n?1:0}function xR(n,e,t,i){const r=Math.min(3,n.length);at.uSharkShadowCount.value=r,at.uSharkShadowScale.value=t;for(let o=0;o<3;o++)o<r?(at.uSharkShadowPos.value[o].copy(n[o]),o<e.length&&at.uSharkShadowDir.value[o].copy(e[o])):at.uSharkShadowPos.value[o].set(0,-999,0);const s=Math.min(3,i.length);at.uSchoolShadowCount.value=s;for(let o=0;o<3;o++)o<s&&at.uSchoolShadowCenters.value[o].copy(i[o])}function yR(){hs&&(hs.dispose(),hs=null),ii.uCausticsMap.value=null,ii.uCausticTime.value=0,ii.uCausticGlobalMult.value=1}function Mr(n,e){pR(),Zy();const t=n.onBeforeCompile,i=n.customProgramCacheKey,r=e.isWorldSpaceTransformed===!0,s=e.receiveHeroShadows===!0,o=e.scale??.014,a=e.intensity;n.customProgramCacheKey=()=>`${i?i.call(n):""}|waterCaustics:${r?"ws":"ms"}${s?":sh":""}`,n.onBeforeCompile=(l,c)=>{t&&t.call(n,l,c),l.uniforms.uCausticsMap=ii.uCausticsMap,l.uniforms.uCausticTime=ii.uCausticTime,l.uniforms.uCausticGlobalMult=ii.uCausticGlobalMult,l.uniforms.uCausticIntensity={value:a},l.uniforms.uCausticScale={value:o},l.uniforms.uFlowMap=Vt.uFlowMap,l.uniforms.uFlowTime=Vt.uFlowTime,l.uniforms.uVortexCenter=Vt.uVortexCenter,l.uniforms.uVortexFactor=Vt.uVortexFactor,s&&(l.uniforms.uHeroShadowsEnabled=at.uHeroShadowsEnabled,l.uniforms.uSharkShadowPos=at.uSharkShadowPos,l.uniforms.uSharkShadowDir=at.uSharkShadowDir,l.uniforms.uSharkShadowCount=at.uSharkShadowCount,l.uniforms.uSharkShadowScale=at.uSharkShadowScale,l.uniforms.uSchoolShadowCenters=at.uSchoolShadowCenters,l.uniforms.uSchoolShadowCount=at.uSchoolShadowCount),l.vertexShader=l.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vCausticWorldPos;
      varying vec3 vCausticWorldNormal;
      `);const u=r?`
      #include <worldpos_vertex>
      vCausticWorldPos = transformed;
      vCausticWorldNormal = normalize( objectNormal );
      `:`
      #include <worldpos_vertex>
      vec4 causticWP = vec4( transformed, 1.0 );
      vec3 causticWN = objectNormal;
      #ifdef USE_INSTANCING
        causticWP = instanceMatrix * causticWP;
        causticWN = mat3( instanceMatrix ) * causticWN;
      #endif
      vCausticWorldPos = ( modelMatrix * causticWP ).xyz;
      vCausticWorldNormal = normalize( mat3( modelMatrix ) * causticWN );
      `;l.vertexShader=l.vertexShader.replace("#include <worldpos_vertex>",u);const d=s?`
      uniform float uHeroShadowsEnabled;
      uniform vec3 uSharkShadowPos[3];
      uniform vec3 uSharkShadowDir[3];
      uniform float uSharkShadowCount;
      uniform float uSharkShadowScale;
      uniform vec3 uSchoolShadowCenters[3];
      uniform float uSchoolShadowCount;
      `:"";l.fragmentShader=l.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform sampler2D uCausticsMap;
      uniform float uCausticTime;
      uniform float uCausticGlobalMult;
      uniform float uCausticIntensity;
      uniform float uCausticScale;
      uniform sampler2D uFlowMap;
      uniform float uFlowTime;
      uniform vec3 uVortexCenter;
      uniform float uVortexFactor;
      varying vec3 vCausticWorldPos;
      varying vec3 vCausticWorldNormal;
      ${d}
      `);const f=s?`
        float heroShadow = 1.0;
        if ( uHeroShadowsEnabled > 0.5 ) {
          // Project occluders down along mainLight sun vector (50, 200, 50)
          vec2 sunRatio = vec2( 0.25, 0.25 );
          float bodyLen = max( 6.0, uSharkShadowScale * 1.15 );
          float bodyWid = max( 1.9, uSharkShadowScale * 0.34 );

          for ( int i = 0; i < 3; i++ ) {
            if ( float( i ) >= uSharkShadowCount ) break;
            float gap = uSharkShadowPos[i].y - vCausticWorldPos.y;
            if ( gap > 0.5 && gap < 140.0 ) {
              vec2 projXZ = uSharkShadowPos[i].xz - gap * sunRatio;
              vec2 rel = vCausticWorldPos.xz - projXZ;
              vec2 fwd = uSharkShadowDir[i].xz;
              float fLen = length( fwd );
              fwd = fLen > 0.001 ? fwd / fLen : vec2( 0.0, 1.0 );
              vec2 rgt = vec2( -fwd.y, fwd.x );
              float lx = dot( rel, rgt );
              float lz = dot( rel, fwd );

              // Distance-softened penumbra: sharp near seabed, diffused higher in water
              float penumbra = 1.1 + gap * 0.16;
              float bodyD = length( vec2( lx / ( bodyWid + penumbra * 0.45 ), lz / ( bodyLen + penumbra * 0.5 ) ) );
              float bodyS = 1.0 - smoothstep( 0.45, 1.08, bodyD );

              // Pectoral fin wings near shark forward shoulder
              float finD = length( vec2( lx / ( bodyWid * 2.55 + penumbra * 0.65 ), ( lz - bodyLen * 0.16 ) / ( bodyWid * 0.78 + penumbra * 0.45 ) ) );
              float finS = ( 1.0 - smoothstep( 0.4, 1.0, finD ) ) * 0.72;

              float heightAtten = 1.0 - smoothstep( 12.0, 125.0, gap );
              float sh = max( bodyS, finS ) * heightAtten * 0.78;
              heroShadow *= ( 1.0 - sh );
            }
          }

          for ( int j = 0; j < 3; j++ ) {
            if ( float( j ) >= uSchoolShadowCount ) break;
            float gap = uSchoolShadowCenters[j].y - vCausticWorldPos.y;
            if ( gap > 1.0 && gap < 160.0 ) {
              vec2 projXZ = uSchoolShadowCenters[j].xz - gap * sunRatio;
              float d = length( vCausticWorldPos.xz - projXZ );
              float baseR = j == 0 ? 30.0 : ( j == 1 ? 21.0 : 14.0 );
              float penumbra = 8.0 + gap * 0.24;
              float schoolAtten = ( 1.0 - smoothstep( 18.0, 150.0, gap ) ) * ( j == 0 ? 0.52 : 0.36 );
              float sh = ( 1.0 - smoothstep( baseR * 0.42, baseR + penumbra, d ) ) * schoolAtten;
              heroShadow *= ( 1.0 - sh );
            }
          }
        }
        causticLight *= mix( 0.14, 1.0, heroShadow );
        reflectedLight.directDiffuse *= mix( 0.42, 1.0, heroShadow );
      `:"";s&&(l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        {
          float subDepth = clamp((20.0 - vCausticWorldPos.y) / 90.0, 0.0, 1.0);
          float subDist = clamp(length(cameraPosition - vCausticWorldPos) / 140.0, 0.0, 1.0);
          float wash = clamp(0.38 + subDepth * 0.26 + subDist * 0.34, 0.0, 0.86);
          float luma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec3 submergedCol = vec3(luma * 0.70, luma * 0.95, luma * 1.06);
          diffuseColor.rgb = mix(diffuseColor.rgb, submergedCol, wash);
        }
        `));const p=s?`
        // Full 2-cycle curl-noise flow map advection + whirlpool swirl on seabed & corals
        vec2 flowSample = texture2D(uFlowMap, causticUV * 0.0028 + vec2(uFlowTime * 0.004, 0.0)).rg;
        vec2 flowDir = (flowSample * 2.0 - 1.0) * 1.35;

        if (uVortexFactor > 0.01) {
          vec2 toV = vCausticWorldPos.xz - uVortexCenter.xz;
          float vDist = length(toV);
          if (vDist > 0.5 && vDist < 155.0) {
            float vMask = (1.0 - smoothstep(0.0, 155.0, vDist)) * uVortexFactor;
            vec2 tang = vec2(-toV.y, toV.x) / vDist;
            flowDir += tang * (vMask * 2.6);
          }
        }

        float flowRate = uFlowTime * 0.14;
        float p0 = fract(flowRate);
        float p1 = fract(flowRate + 0.5);
        float blendW = abs(2.0 * p0 - 1.0);

        vec2 uvBase1 = causticUV * uCausticScale + vec2(uCausticTime * 0.012, uCausticTime * 0.008);
        float c1a = texture2D(uCausticsMap, uvBase1 - flowDir * p0 * 0.32).r;
        float c1b = texture2D(uCausticsMap, uvBase1 - flowDir * p1 * 0.32).r;
        float causticPattern = mix(c1a, c1b, blendW) * 1.65;
      `:`
        // Fast single-lookup caustic shimmer on 10,000 moving sardines & sharks
        float c1 = texture2D(uCausticsMap, causticUV * uCausticScale + vec2(uCausticTime * 0.025, uCausticTime * 0.016)).r;
        float causticPattern = c1 * 1.45;
      `;l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      {
        vec2 causticUV = vCausticWorldPos.xz - vCausticWorldPos.y * vec2(0.25, 0.25);
        ${p}
        float upMask = smoothstep(-0.05, 0.65, normalize(vCausticWorldNormal).y);
        float depthFade = mix(0.35, 1.0, smoothstep(-90.0, 45.0, vCausticWorldPos.y));
        float camDist = length(cameraPosition - vCausticWorldPos);
        float distFade = 1.0 - smoothstep(140.0, 420.0, camDist);

        vec3 causticLight = vec3(0.55, 0.92, 1.0) * causticPattern * (uCausticIntensity * uCausticGlobalMult) * upMask * depthFade * distFade;
        ${f}
        reflectedLight.directDiffuse += causticLight * (diffuseColor.rgb + vec3(0.18));
      }
      `)},n.needsUpdate=!0}const Qy={uFresnelGlobalMult:{value:1}};function _R(n){Qy.uFresnelGlobalMult.value=Math.max(0,n)}function Jy(n,e){const t=n.onBeforeCompile,i=n.customProgramCacheKey,r=e.isWorldSpaceTransformed===!0,s=e.color instanceof ee?e.color.clone():new ee(e.color),o=e.intensity,a=e.power??3.2,l=e.bottomBias??.3,c=e.fadeStart??120,u=e.fadeEnd??340;n.customProgramCacheKey=()=>`${i?i.call(n):""}|fresnelRim:${r?"ws":"ms"}`,n.onBeforeCompile=(d,f)=>{t&&t.call(n,d,f),d.uniforms.uFresnelColor={value:s},d.uniforms.uFresnelIntensity={value:o},d.uniforms.uFresnelGlobalMult=Qy.uFresnelGlobalMult,d.uniforms.uFresnelPower={value:a},d.uniforms.uFresnelBottomBias={value:l},d.uniforms.uFresnelFadeStart={value:c},d.uniforms.uFresnelFadeEnd={value:u},d.vertexShader=d.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vFresnelWorldPos;
      varying vec3 vFresnelWorldNormal;
      `);const p=r?`
      #include <worldpos_vertex>
      vFresnelWorldPos = transformed;
      vFresnelWorldNormal = normalize( objectNormal );
      `:`
      #include <worldpos_vertex>
      vFresnelWorldPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
      vFresnelWorldNormal = normalize( mat3( modelMatrix ) * objectNormal );
      `;d.vertexShader=d.vertexShader.replace("#include <worldpos_vertex>",p),d.fragmentShader=d.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uFresnelColor;
      uniform float uFresnelIntensity;
      uniform float uFresnelGlobalMult;
      uniform float uFresnelPower;
      uniform float uFresnelBottomBias;
      uniform float uFresnelFadeStart;
      uniform float uFresnelFadeEnd;
      varying vec3 vFresnelWorldPos;
      varying vec3 vFresnelWorldNormal;
      `),d.fragmentShader=d.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      {
        vec3 fN = normalize( normal );
        vec3 fV = normalize( vViewPosition );
        float ndotv = clamp( abs( dot( fN, fV ) ), 0.0, 1.0 );
        float rim = pow( 1.0 - ndotv, uFresnelPower );

        float skyBias = mix( uFresnelBottomBias, 1.0, smoothstep( -0.4, 0.75, normalize( vFresnelWorldNormal ).y ) );
        float fCamDist = length( cameraPosition - vFresnelWorldPos );
        float fDistFade = 1.0 - smoothstep( uFresnelFadeStart, uFresnelFadeEnd, fCamDist );

        vec3 rimRadiance = uFresnelColor * ( rim * ( uFresnelIntensity * uFresnelGlobalMult ) * skyBias * fDistFade );
        reflectedLight.indirectSpecular += rimRadiance;
      }
      `)},n.needsUpdate=!0}let Tr=null,xo=null;function e_(n,e,t){const i=new Uint8Array(e*e*4),r=(o,a)=>{const l=(o%e+e)%e,c=(a%e+e)%e;return n[c*e+l]};for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=r(a-1,o),c=r(a+1,o),u=r(a,o-1),d=r(a,o+1),f=(c-l)*t,p=(d-u)*t;let g=-f,x=-p,m=1;const h=1/Math.sqrt(g*g+x*x+m*m);g*=h,x*=h,m*=h;const v=(o*e+a)*4;i[v]=Math.min(255,Math.max(0,Math.round((g*.5+.5)*255))),i[v+1]=Math.min(255,Math.max(0,Math.round((x*.5+.5)*255))),i[v+2]=Math.min(255,Math.max(0,Math.round((m*.5+.5)*255))),i[v+3]=255}const s=new Xr(i,e,e,Ot,Nn);return s.wrapS=pn,s.wrapT=pn,s.minFilter=oi,s.magFilter=It,s.generateMipmaps=!0,s.colorSpace=$t,s.needsUpdate=!0,s}function SR(){if(Tr)return Tr;const n=256,e=28,t=18,i=new Float32Array(n*n),r=new Uint8Array(n*n*4);for(let a=0;a<n;a++){const c=a/n*t,u=Math.floor(c),d=c-u;for(let f=0;f<n;f++){const p=f/n;let g=0,x=1;for(let b=-1;b<=1;b++){const w=u+b,P=w&1?.5:0,M=p*e+P,E=Math.floor(M),U=M-E-.5,O=c-w,j=U*U/.34+(O-.15)*(O-.15)/.85;if(j<1){const k=Math.sqrt(Math.max(0,1-j))*(.78+.22*Pt.clamp(O,0,1));k>g&&(g=k,x=1-j)}}const m=.035*Math.sin(p*Math.PI*2*e*2)*(1-x*.4),h=Pt.clamp(g+m+.02*Math.sin(d*Math.PI),0,1);i[a*n+f]=h;const v=Pt.smoothstep(x,.08,.72),y=Pt.lerp(1,.68,v),_=Math.min(255,Math.max(0,Math.round(y*255))),S=(a*n+f)*4;r[S]=_,r[S+1]=_,r[S+2]=_,r[S+3]=255}}const s=e_(i,n,1.8);s.anisotropy=4;const o=new Xr(r,n,n,Ot,Nn);return o.wrapS=pn,o.wrapT=pn,o.minFilter=oi,o.magFilter=It,o.generateMipmaps=!0,o.colorSpace=$t,o.needsUpdate=!0,Tr={normalMap:s,roughnessMap:o},Tr}function MR(){if(xo)return xo;const n=512,e=new Float32Array(n*n),t=Math.PI*2,i=(s,o)=>{const a=Math.sin(s*127.1+o*311.7)*43758.5453123;return a-Math.floor(a)};for(let s=0;s<n;s++){const o=s/n;for(let a=0;a<n;a++){const l=a/n,c=.55*Math.sin(t*(l*3+o*2))+.35*Math.cos(t*(l*2-o*4)),u=.25*Math.sin(t*(l*7+o*5)),d=t*(l*28+o*12)+c*2.1+u*.9,f=Math.sin(d)+.22*Math.sin(d*2-.6),p=t*(l*9-o*22)+c*1.4,g=.24*Math.sin(p),x=(i(a,s)-.5)*.14;e[s*n+a]=.5+.24*f+.12*g+x}}const r=e_(e,n,2.2);return r.anisotropy=4,xo=r,r}function wR(){Tr&&(Tr.normalMap.dispose(),Tr.roughnessMap.dispose(),Tr=null),xo&&(xo.dispose(),xo=null)}const js=160,B0=256,bR=`
uniform float uDeltaTime;

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec4 pos = texture2D(texturePosition, uv);
  vec4 vel = texture2D(textureVelocity, uv);

  pos.xyz += vel.xyz * uDeltaTime;
  gl_FragColor = pos;
}
`,ER=`
uniform float uDeltaTime;
uniform float uTime;
uniform float uActiveCount;
uniform vec3 uBoundsMin;
uniform vec3 uBoundsMax;
uniform vec3 uSchoolCenters[3];
uniform vec3 uSchoolDirections[3];
uniform vec3 uPredatorPositions[3];
uniform float uPredatorCount;
uniform float uPredatorRadius;
uniform float uPredatorForce;

uniform float uCohesionWeight;
uniform float uAlignmentWeight;
uniform float uSeparationWeight;
uniform float uNeighborRadius;
uniform float uSeparationRadius;
uniform float uSocialWeight;
uniform float uIndividualWeight;
uniform float uMaxSpeed;
uniform float uMinSpeed;
uniform float uMaxForce;
uniform float uUndulationFrequency;
uniform float uVortexActive;
uniform vec3 uVortexCenter;
uniform float uVortexStrength;
uniform float uVortexRadius;

float hash(vec2 co) {
  return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  float myIndex = floor(gl_FragCoord.y) * resolution.x + floor(gl_FragCoord.x);

  // Multi-School Assignment:
  // School 0 (Mega-School): ~55% of sardines
  // School 1 (Secondary School): ~30% of sardines
  // School 2 (Satellite School): ~15% of sardines
  float normIdx = myIndex / max(uActiveCount, 1.0);
  vec3 mySchoolCenter = uSchoolCenters[0];
  vec3 mySchoolDirection = uSchoolDirections[0];
  if (normIdx >= 0.85) {
    mySchoolCenter = uSchoolCenters[2];
    mySchoolDirection = uSchoolDirections[2];
  } else if (normIdx >= 0.55) {
    mySchoolCenter = uSchoolCenters[1];
    mySchoolDirection = uSchoolDirections[1];
  }

  vec4 selfPosData = texture2D(texturePosition, uv);
  vec4 selfVelData = texture2D(textureVelocity, uv);

  // Inactive particles beyond active fish count: keep stationary
  if (myIndex >= uActiveCount) {
    gl_FragColor = selfVelData;
    return;
  }

  vec3 selfPos = selfPosData.xyz;
  vec3 selfVel = selfVelData.xyz;
  float selfSpeed = max(length(selfVel), 0.001);

  vec3 separation = vec3(0.0);
  vec3 alignmentHeading = vec3(0.0);
  vec3 cohesionCenter = vec3(0.0);

  float separationCount = 0.0;
  float neighborCount = 0.0;

  // Separation personal space radius (boosted so sardines maintain open 3D breathing space)
  float sepRadius = max(uSeparationRadius, 10.5);
  float sepRadiusSq = sepRadius * sepRadius;
  float neighborRadiusSq = uNeighborRadius * uNeighborRadius;

  // 10-point High-Performance Spatial Neighborhood Sampling:
  // 8 Direct 2D-Grid UV Stencil Neighbors (Guaranteed physical 3D proximity) + 2 Global School Samples
  vec2 stepUV = 1.0 / resolution.xy;
  vec2 kernel[8];
  kernel[0] = vec2( 1.0,  0.0);
  kernel[1] = vec2(-1.0,  0.0);
  kernel[2] = vec2( 0.0,  1.0);
  kernel[3] = vec2( 0.0, -1.0);
  kernel[4] = vec2( 1.0,  1.0);
  kernel[5] = vec2(-1.0, -1.0);
  kernel[6] = vec2( 1.0, -1.0);
  kernel[7] = vec2(-1.0,  1.0);

  // 1. Check local spatial cluster (statically mapped from 2D texture grid to 3D ocean volume)
  for (int i = 0; i < 8; i++) {
    vec2 sampleUV = fract(uv + kernel[i] * stepUV);
    vec3 otherPos = texture2D(texturePosition, sampleUV).xyz;
    vec3 otherVel = texture2D(textureVelocity, sampleUV).xyz;

    vec3 diff = otherPos - selfPos;
    float distSq = dot(diff, diff);

    if (distSq > 0.0001 && distSq < sepRadiusSq) {
      float dist = sqrt(distSq);
      // Smooth continuous quadratic repulsion curve: zero push at boundary, smooth continuous push at center
      float push = (sepRadius - dist) / sepRadius;
      float pushWeight = push * push * 2.8;
      separation -= (diff / dist) * pushWeight;
      separationCount += 1.0;
    }

    if (distSq > 0.0001 && distSq < neighborRadiusSq) {
      float otherSpeed = length(otherVel);
      if (otherSpeed > 0.01) {
        alignmentHeading += otherVel / otherSpeed;
      }
      cohesionCenter += otherPos;
      neighborCount += 1.0;
    }
  }

  // 2. Consistent stratified samples across the active population
  // Using deterministic per-fish hash instead of uTime to eliminate frame-to-frame neighbor hopping jitter
  for (int j = 0; j < 2; j++) {
    float tFrac = fract(float(j) * 0.6180339887 + hash(uv * 17.3 + vec2(float(j) * 0.41, float(j) * 0.67)));
    float peerIndex = floor(tFrac * uActiveCount);
    if (abs(peerIndex - myIndex) < 0.5) continue;

    float sX = (mod(peerIndex, resolution.x) + 0.5) / resolution.x;
    float sY = (floor(peerIndex / resolution.x) + 0.5) / resolution.y;
    vec2 sampleUV = vec2(sX, sY);

    vec3 otherPos = texture2D(texturePosition, sampleUV).xyz;
    vec3 otherVel = texture2D(textureVelocity, sampleUV).xyz;

    vec3 diff = otherPos - selfPos;
    float distSq = dot(diff, diff);

    if (distSq > 0.0001 && distSq < sepRadiusSq) {
      float dist = sqrt(distSq);
      float push = (sepRadius - dist) / sepRadius;
      float pushWeight = push * push * 2.8;
      separation -= (diff / dist) * pushWeight;
      separationCount += 1.0;
    }

    if (distSq > 0.0001 && distSq < neighborRadiusSq) {
      float otherSpeed = length(otherVel);
      if (otherSpeed > 0.01) {
        alignmentHeading += otherVel / otherSpeed;
      }
      cohesionCenter += otherPos;
      neighborCount += 1.0;
    }
  }

  vec3 steeringForce = vec3(0.0);

  // --- 1. REYNOLDS SEPARATION FORCE (Volumetric spacing, smooth normalized push) ---
  if (separationCount > 0.5) {
    vec3 avgSep = separation / separationCount;
    steeringForce += avgSep * (uSeparationWeight * 14.0);
  }

  // --- 2. REYNOLDS ALIGNMENT FORCE (Seamless, continuous blend between local flow and assigned school direction) ---
  vec3 targetHeading = (length(mySchoolDirection) > 0.01) ? normalize(mySchoolDirection) : vec3(0.0, 0.0, 1.0);
  if (neighborCount > 0.5) {
    vec3 localHeading = normalize(alignmentHeading);
    if (length(localHeading) > 0.01) {
      targetHeading = normalize(mix(targetHeading, localHeading, 0.72));
    }
  }
  vec3 desiredVel = targetHeading * selfSpeed;
  steeringForce += (desiredVel - selfVel) * (uAlignmentWeight * 2.8);

  // --- 3. REYNOLDS COHESION FORCE (Pulls fish together smoothly without rubber-banding) ---
  if (neighborCount > 0.5) {
    vec3 localCenter = cohesionCenter / neighborCount;
    vec3 toCenter = localCenter - selfPos;
    float distToLocal = length(toCenter);
    if (distToLocal > sepRadius * 0.8) {
      vec3 desiredDir = toCenter / distToLocal;
      float pull = smoothstep(sepRadius * 0.8, uNeighborRadius, distToLocal);
      steeringForce += desiredDir * (pull * uCohesionWeight * 2.4);
    }
  }

  // --- 4. GLOBAL SCHOOL COHESION (Gentle Macroscopic Ocean Flow to assigned school) ---
  vec3 toSchool = mySchoolCenter - selfPos;
  float distToSchool = length(toSchool);
  if (distToSchool > 45.0) {
    float schoolPull = smoothstep(45.0, 180.0, distToSchool);
    vec3 schoolDir = toSchool / distToSchool;
    steeringForce += schoolDir * (schoolPull * uCohesionWeight * 2.0);
  }

  // --- 5. SOFT BOUNDARY CONTAINMENT ---
  vec3 softMargin = vec3(25.0);
  vec3 bMin = uBoundsMin + softMargin;
  vec3 bMax = uBoundsMax - softMargin;

  if (selfPos.x < bMin.x) steeringForce.x += (bMin.x - selfPos.x) * 3.5;
  if (selfPos.x > bMax.x) steeringForce.x += (bMax.x - selfPos.x) * 3.5;
  if (selfPos.y < bMin.y) steeringForce.y += (bMin.y - selfPos.y) * 5.0;
  if (selfPos.y > bMax.y) steeringForce.y += (bMax.y - selfPos.y) * 5.0;
  if (selfPos.z < bMin.z) steeringForce.z += (bMin.z - selfPos.z) * 3.5;
  if (selfPos.z > bMax.z) steeringForce.z += (bMax.z - selfPos.z) * 3.5;

  // --- 6. OCEANIC WHIRLPOOL / CYCLONE VORTEX (Dynamic Bait-Ball Tornado) ---
  if (uVortexActive > 0.01) {
    vec3 toVortex = selfPos - uVortexCenter;
    float rH = length(toVortex.xz);
    if (rH < uVortexRadius && rH > 0.5) {
      float vortexFactor = (1.0 - smoothstep(0.0, uVortexRadius, rH)) * uVortexActive;

      // 1. High-speed tangential rotation around Y axis (+Y)
      vec3 tangent = normalize(vec3(-toVortex.z, 0.0, toVortex.x));

      // 2. 3D helical corkscrew vertical circulation (twisting cyclone funnel)
      float verticalSpiral = sin(rH * 0.15 - uTime * 2.2) * 0.45;
      tangent.y += verticalSpiral;
      tangent = normalize(tangent);

      // 3. Centripetal inward pull towards the vortex core
      vec3 inward = normalize(vec3(-toVortex.x, 0.0, -toVortex.z));

      // Combined cyclone vortex force
      vec3 cycloneForce = tangent * 30.0 + inward * 10.0;
      steeringForce += cycloneForce * (vortexFactor * uVortexStrength);
    }
  }

  // --- 7. PREDATOR EVASION (Realistic Lateral Burst Away From All Active Sharks) ---
  if (uPredatorCount > 0.5) {
    for (int p = 0; p < 3; p++) {
      if (float(p) >= uPredatorCount) break;
      vec3 toPred = selfPos - uPredatorPositions[p];
      float predDist = length(toPred);
      if (predDist < uPredatorRadius && predDist > 0.001) {
        float panic = 1.0 - (predDist / uPredatorRadius);
        vec3 fleeDir = normalize(toPred);
        vec3 lateral = cross(vec3(0.0, 1.0, 0.0), fleeDir);
        if (length(lateral) > 0.01) {
          fleeDir += normalize(lateral) * 0.35 * (hash(uv + float(p) * 0.17) > 0.5 ? 1.0 : -1.0);
        }
        fleeDir = normalize(fleeDir);
        steeringForce += fleeDir * (panic * panic * uPredatorForce * 40.0);
      }
    }
  }

  // --- 8. NATURAL 3D TURBULENCE & INDIVIDUAL WEAVE (Smooth low-frequency stream, no jitter) ---
  float flowTime = uTime * 0.12;
  vec3 p3 = selfPos * 0.02 + vec3(flowTime * 0.6, flowTime * 0.35, flowTime * 0.45);
  vec3 wander = vec3(
    sin(p3.y * 2.5 + p3.z * 1.3),
    sin(p3.x * 2.1 + p3.z * 1.6) * 0.35,
    cos(p3.x * 1.4 + p3.y * 1.8)
  );
  steeringForce += wander * (uIndividualWeight * 5.5);

  // --- 9. ACCELERATION LIMITING & HYDRODYNAMIC INERTIA ---
  float forceLen = length(steeringForce);
  float maxAllowedForce = uMaxForce * 2.5;
  if (forceLen > maxAllowedForce) {
    steeringForce = (steeringForce / forceLen) * maxAllowedForce;
  }

  // Target velocity based on current steering
  vec3 targetVel = selfVel + steeringForce * uDeltaTime;

  float targetSpeed = length(targetVel);
  float activeMaxSpeed = uMaxSpeed;
  if (uPredatorCount > 0.5) {
    for (int p = 0; p < 3; p++) {
      if (float(p) >= uPredatorCount) break;
      if (length(selfPos - uPredatorPositions[p]) < uPredatorRadius) {
        activeMaxSpeed = uMaxSpeed * 2.0;
        break;
      }
    }
  }

  if (targetSpeed > activeMaxSpeed) {
    targetVel = (targetVel / targetSpeed) * activeMaxSpeed;
  } else if (targetSpeed < uMinSpeed) {
    targetVel = (targetVel / max(targetSpeed, 0.0001)) * uMinSpeed;
  }

  // Prevent vertical stalling: ensure fish swim mostly horizontally
  if (abs(targetVel.y) > length(targetVel.xz) * 1.2) {
    targetVel.y *= 0.85;
  }

  // Hydrodynamic Inertia (viscous momentum filter):
  // Eliminates frame-time micro-stutters and produces silky-smooth forward gliding
  float inertiaBlend = clamp(1.0 - exp(-8.5 * uDeltaTime), 0.05, 0.35);
  vec3 newVel = mix(selfVel, targetVel, inertiaBlend);

  // Biomechanical tail wagging rate & phase integration
  float actualSpeed = length(newVel);
  vec3 accel = (newVel - selfVel) / max(uDeltaTime, 0.0001);
  float accelMag = length(accel);

  // Stillness threshold: motionless when completely still (speed < 0.1)
  float stillFactor = smoothstep(0.05, 0.35, actualSpeed);

  // Wandering cadence vs fast swimming & acceleration burst:
  // Wandering cruise speed is ~3.5 - 5.5, max speed is ~12.0 - 24.0
  float speedNorm = clamp((actualSpeed - 3.0) / 9.0, 0.0, 1.0);
  float accelNorm = clamp(accelMag / 25.0, 0.0, 1.0);
  float vigor = clamp(speedNorm + accelNorm * 0.7, 0.0, 1.0);

  // Dynamic tail frequency (scaled by store uUndulationFrequency):
  // Calm wandering: ~2.5 Hz (15.5 rad/s) - smooth, graceful, fluid
  // High-speed sprint / burst acceleration: up to ~7.0 Hz (44.0 rad/s) - rapid, vigorous
  float freqMultiplier = max(uUndulationFrequency / 3.2, 0.2);
  float baseWagFreq = 15.5 * freqMultiplier;
  float maxWagFreq = 44.0 * freqMultiplier;
  float tailFrequency = mix(baseWagFreq, maxWagFreq, pow(vigor, 1.25)) * stillFactor;

  float newPhase = mod(selfVelData.w + tailFrequency * uDeltaTime, 6.2831853);

  gl_FragColor = vec4(newVel, newPhase);
}
`;class TR{renderer;scene;bounds;textureWidth=js;textureHeight=js;maxCapacity=js*js;gpuCompute;positionVariable;velocityVariable;instancedMesh=null;isDisposed=!1;currentFishCount=1e4;modelGeometry=null;modelMaterial=null;baseScale=1;simulationTime=0;smoothedDt=.0166;schoolCenters=[new C(0,16,0),new C(-55,22,35),new C(50,12,-30)];schoolVelocities=[new C(0,0,1),new C(1,0,0),new C(-1,0,0)];schoolCenter=this.schoolCenters[0];schoolVelocity=this.schoolVelocities[0];vortexTimer=0;vortexPhase="calm";vortexActiveValue=0;vortexCenter=new C(0,25,0);uniforms={uTexturePosition:{value:null},uTextureVelocity:{value:null},uTime:{value:0},uModelScale:{value:2},uUndulationAmplitude:{value:.22},uSpeciesMode:{value:0}};constructor(e,t,i){this.renderer=e,this.scene=t,this.bounds=i.bounds,this.currentFishCount=i.initialCount||1e4;const r=this.currentFishCount>25600?B0:js;this.textureWidth=r,this.textureHeight=r,this.maxCapacity=r*r,this.initGPUComputation(),this.setSpecies(Je.getState().parameters.rendering.selectedSpecies||"sardine"),this.initDefaultGeometry(),this.createInstancedMesh(),this.loadFishModel()}initGPUComputation(){this.gpuCompute=new IC(this.textureWidth,this.textureHeight,this.renderer),this.renderer.capabilities.isWebGL2===!1&&this.gpuCompute.setDataType(Si);const e=this.gpuCompute.createTexture(),t=this.gpuCompute.createTexture();this.fillInitialTextures(e,t),this.positionVariable=this.gpuCompute.addVariable("texturePosition",bR,e),this.velocityVariable=this.gpuCompute.addVariable("textureVelocity",ER,t),this.gpuCompute.setVariableDependencies(this.positionVariable,[this.positionVariable,this.velocityVariable]),this.gpuCompute.setVariableDependencies(this.velocityVariable,[this.positionVariable,this.velocityVariable]);const i=this.velocityVariable.material.uniforms;i.uDeltaTime={value:.016},i.uTime={value:0},i.uActiveCount={value:this.currentFishCount},i.uBoundsMin={value:this.bounds.min.clone()},i.uBoundsMax={value:this.bounds.max.clone()},i.uSchoolCenters={value:[this.schoolCenters[0].clone(),this.schoolCenters[1].clone(),this.schoolCenters[2].clone()]},i.uSchoolDirections={value:[this.schoolVelocities[0].clone(),this.schoolVelocities[1].clone(),this.schoolVelocities[2].clone()]},i.uPredatorPositions={value:[new C(0,-9999,0),new C(0,-9999,0),new C(0,-9999,0)]},i.uPredatorCount={value:0},i.uPredatorRadius={value:55},i.uPredatorForce={value:3.5};const r=Je.getState().parameters;i.uCohesionWeight={value:r.behavior.cohesionStrength??1.5},i.uAlignmentWeight={value:r.behavior.alignmentStrength??1},i.uSeparationWeight={value:r.behavior.separationStrength??2.2},i.uNeighborRadius={value:r.behavior.neighborRadius??40},i.uSeparationRadius={value:r.behavior.separationRadius??10.5},i.uSocialWeight={value:r.behavior.socialWeight??.7},i.uIndividualWeight={value:r.behavior.individualWeight??.35},i.uMaxSpeed={value:12},i.uMinSpeed={value:4},i.uMaxForce={value:30},i.uUndulationFrequency={value:r.behavior.undulationFrequency??3.2},i.uVortexActive={value:0},i.uVortexCenter={value:this.vortexCenter.clone()},i.uVortexStrength={value:1.8},i.uVortexRadius={value:110},this.uniforms.uUndulationAmplitude.value=r.behavior.undulationAmplitude??.22,this.positionVariable.material.uniforms.uDeltaTime={value:.016};const s=this.gpuCompute.init();s!==null&&console.error("GPUComputationRenderer init error:",s),this.uniforms.uTexturePosition.value=this.gpuCompute.getCurrentRenderTarget(this.positionVariable).texture,this.uniforms.uTextureVelocity.value=this.gpuCompute.getCurrentRenderTarget(this.velocityVariable).texture}fillInitialTextures(e,t){const i=e.image.data,r=t.image.data,s=140,o=140,a=10,c=68-a;for(let u=0,d=i.length;u<d;u+=4){const f=u/4,p=f%this.textureWidth/this.textureWidth,g=Math.floor(f/this.textureWidth)/this.textureHeight,x=(p-.5)*2*s,m=(g-.5)*2*o,h=(Math.random()-.5)*20,v=(Math.random()-.5)*20,y=a+Math.random()*c;i[u+0]=x+h,i[u+1]=y,i[u+2]=m+v,i[u+3]=1;const S=Math.atan2(m,x)+Math.PI*.5+(Math.random()-.5)*.8,b=(Math.random()-.5)*.25,w=Math.cos(b),P=Math.cos(S)*w,M=Math.sin(b),E=Math.sin(S)*w,U=4+Math.random()*2;r[u+0]=P*U,r[u+1]=M*U,r[u+2]=E*U,r[u+3]=Math.random()*Math.PI*2}}initDefaultGeometry(){const e=new mp(.35,1.6,7);e.rotateX(Math.PI/2),this.modelGeometry=e;const t=Je.getState().parameters.rendering;this.modelMaterial=new An({color:9489145,metalness:t.metalness??.8,roughness:t.roughness??.45,envMapIntensity:t.envMapIntensity??.9,emissive:new ee(1127253),emissiveIntensity:.3,side:Ct}),this.baseScale=1.8,this.uniforms.uModelScale.value=(t.modelScale??1.8)*this.baseScale}async loadFishModel(){const e="/Sardines-/",t=new wp;t.setPath(`${e}assets/fish-model/`);try{const i=await t.loadAsync("scene.gltf");if(this.isDisposed){i.scene.traverse(s=>{s instanceof Ke&&(s.geometry.dispose(),(Array.isArray(s.material)?s.material:[s.material]).forEach(a=>a.dispose()))});return}let r=null;if(i.scene.traverse(s=>{s instanceof Ke&&!r&&(r=s)}),r){const s=r.geometry.clone();if(s.index){const c=s.index.array,u=c.length;for(let d=0;d<u;d+=3){const f=c[d+1];c[d+1]=c[d+2],c[d+2]=f}s.index.needsUpdate=!0,s.computeVertexNormals()}this.modelGeometry=s;const o=r.material,a=Array.isArray(o)?o[0].clone():o.clone(),l=Je.getState().parameters.rendering;if(a.side=Ct,a instanceof An){a.metalness=l.metalness??.8,a.roughness=l.roughness??.45,a.envMapIntensity=l.envMapIntensity??.9,a.emissive=new ee(1127253),a.emissiveIntensity=l.emissiveIntensity??.3,a.fog=!0;const{normalMap:c,roughnessMap:u}=SR();a.normalMap||(a.normalMap=c,a.normalScale=new me(.32,.32)),a.roughnessMap||(a.roughnessMap=u),a.map&&(a.map.anisotropy=4),a.normalMap&&(a.normalMap.anisotropy=4)}this.modelMaterial=a,this.baseScale=1,this.uniforms.uModelScale.value=(l.modelScale??1.8)*this.baseScale,this.createInstancedMesh()}}catch(i){console.warn("GLTF fish-model load note:",i)}}createInstancedMesh(){if(!this.modelGeometry||!this.modelMaterial)return;this.instancedMesh&&(this.scene.remove(this.instancedMesh),this.instancedMesh.geometry.dispose(),Array.isArray(this.instancedMesh.material)?this.instancedMesh.material.forEach(a=>a.dispose()):this.instancedMesh.material.dispose());const e=this.modelGeometry.clone(),t=this.modelMaterial.clone(),i=new Float32Array(this.maxCapacity*2),r=new Float32Array(this.maxCapacity*3);for(let a=0;a<this.maxCapacity;a++){const l=(a%this.textureWidth+.5)/this.textureWidth,c=(Math.floor(a/this.textureWidth)+.5)/this.textureHeight;i[a*2+0]=l,i[a*2+1]=c,r[a*3+0]=.7+Math.random()*.5,r[a*3+1]=.8+Math.random()*.4,r[a*3+2]=Math.random()*Math.PI*2}e.setAttribute("aInstanceUV",new Za(i,2)),e.setAttribute("aInstanceDNA",new Za(r,3)),this.setupCustomShader(t),Mr(t,{intensity:.38,scale:.014,isWorldSpaceTransformed:!0}),Jy(t,{color:10284287,intensity:.65,power:3.4,bottomBias:.35,fadeStart:120,fadeEnd:320,isWorldSpaceTransformed:!0});const s=new tu(e,t,this.maxCapacity),o=new Ue;for(let a=0;a<this.maxCapacity;a++)s.setMatrixAt(a,o);s.instanceMatrix.needsUpdate=!0,s.count=Math.min(this.currentFishCount,this.maxCapacity),s.frustumCulled=!1,s.castShadow=!1,s.receiveShadow=!1,this.instancedMesh=s,this.scene.add(s)}setupCustomShader(e){const t=this.uniforms;e.onBeforeCompile=i=>{i.uniforms.uTexturePosition=t.uTexturePosition,i.uniforms.uTextureVelocity=t.uTextureVelocity,i.uniforms.uTime=t.uTime,i.uniforms.uModelScale=t.uModelScale,i.uniforms.uUndulationAmplitude=t.uUndulationAmplitude,i.uniforms.uSpeciesMode=t.uSpeciesMode,i.vertexShader=i.vertexShader.replace("#include <common>",`
        #include <common>
        attribute vec2 aInstanceUV;
        attribute vec3 aInstanceDNA;
        varying vec3 vSpeciesDNA;
        uniform sampler2D uTexturePosition;
        uniform sampler2D uTextureVelocity;
        uniform float uTime;
        uniform float uModelScale;
        uniform float uUndulationAmplitude;
        `),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        vec4 posData = texture2D(uTexturePosition, aInstanceUV);
        vec4 velData = texture2D(uTextureVelocity, aInstanceUV);
        vec3 fishVel = velData.xyz;
        float speed = length(fishVel);
        vec3 forward = (speed > 0.001) ? normalize(fishVel) : vec3(0.0, 0.0, 1.0);
        vec3 tempUp = (abs(forward.y) > 0.92) ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 right = normalize(cross(tempUp, forward));
        vec3 up = cross(forward, right);

        objectNormal = right * objectNormal.x + up * objectNormal.y + forward * objectNormal.z;
        `),i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vSpeciesDNA = aInstanceDNA;
        vec3 worldFishPos = posData.xyz;

        // Realistic carangiform swimming spine wave (head-to-tail propagation)
        // Nose is at +Z (~0.84), caudal fin is at -Z (~-1.16)
        float headZ = 0.84;
        float tailZ = -1.16;

        // Head remains steady; spine progressively flexes toward the caudal fin
        // smoothstep from gills (Z = 0.45) back to tail tip (Z = -1.16)
        float tailWeight = smoothstep(0.45, tailZ, position.z);

        // Continuous traveling wave along the spine with individual DNA offset
        float waveNumber = 2.4;
        float wigglePhase = velData.w + (position.z - headZ) * waveNumber + aInstanceDNA.z * 0.35;

        // Stillness factor: no movement if fish is motionless
        float stillFactor = smoothstep(0.08, 0.4, speed);

        // Vigor from speed (cruising = 0.0, sprinting = 1.0)
        float vigor = clamp((speed - 3.0) / 8.0, 0.0, 1.0);

        // User amplitude scale multiplier from store
        float ampMultiplier = max(uUndulationAmplitude / 0.22, 0.2);

        // Amplitude (Biomechanics: wider when slower, narrower when faster):
        // Calm wandering / slow cruising: wide, sweeping, graceful tail strokes (0.40 units)
        // High-speed sprint / burst panic: narrow, stiff, high-frequency hydrodynamic flutter (0.16 units)
        float slowStroke = 0.40 * ampMultiplier;
        float fastStroke = 0.16 * ampMultiplier;
        float strokeAmp = mix(slowStroke, fastStroke, vigor) * stillFactor;

        // Spine deformation wave: progressive caudal wave + natural body flex
        float waveDisplacement = sin(wigglePhase) * tailWeight * strokeAmp;
        float bodyBend = sin(wigglePhase - 0.7) * tailWeight * mix(0.07, 0.025, vigor) * ampMultiplier * stillFactor;

        // Slight counter-yaw on the rostrum/head for physical realism (scaled with stroke amplitude)
        float headCounterYaw = (1.0 - tailWeight) * smoothstep(-0.2, headZ, position.z) * 0.06 * strokeAmp;
        float headDisplacement = -sin(wigglePhase - 1.2) * headCounterYaw;

        vec3 localPos = position;
        localPos.x += waveDisplacement + bodyBend + headDisplacement;

        // Apply scale
        float finalScale = uModelScale * aInstanceDNA.x;
        localPos *= finalScale;

        // Orient and position in world space
        transformed = right * localPos.x + up * localPos.y + forward * localPos.z + worldFishPos;
        `),i.vertexShader=i.vertexShader.replace("#include <project_vertex>",`
        vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );
        gl_Position = projectionMatrix * mvPosition;
        `),i.fragmentShader=i.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float uSpeciesMode;
        varying vec3 vSpeciesDNA;
        `),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        if (uSpeciesMode > 0.5) {
          float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          float sp = uSpeciesMode;
          if (sp > 2.5) {
            // Mixed mode: deterministically assign sardine / tropical / mackerel-school per fish
            sp = vSpeciesDNA.y < 0.93 ? 0.0 : (vSpeciesDNA.y < 1.07 ? 1.0 : 2.0);
          }
          if (sp > 0.5 && sp < 1.5) {
            vec3 reefTint = mix(vec3(0.16, 0.88, 0.95), vec3(1.0, 0.72, 0.24), smoothstep(0.25, 0.78, lum));
            float stripe = 0.88 + 0.12 * sin(vSpeciesDNA.z * 3.0 + lum * 12.0);
            diffuseColor.rgb = mix(diffuseColor.rgb, reefTint * (0.45 + lum * 0.95) * stripe, 0.72);
          } else if (sp >= 1.5) {
            vec3 schoolTint = mix(vec3(0.14, 0.36, 0.62), vec3(0.45, 0.92, 0.82), smoothstep(0.3, 0.82, lum));
            diffuseColor.rgb = mix(diffuseColor.rgb, schoolTint * (0.45 + lum * 0.9), 0.68);
          }
        }
        `)},e.needsUpdate=!0}update(e,t){if(!this.gpuCompute)return;const i=Math.min(Math.max(e,.001),.05);this.smoothedDt=Pt.lerp(this.smoothedDt,i,.15);const r=this.smoothedDt;this.simulationTime+=r;const s=this.simulationTime*.065,o=Math.sin(s)*85+Math.sin(s*.43)*30,a=16+Math.sin(s*.71)*10,l=Math.sin(s*.82)*80+Math.sin(s*.31)*25;this.schoolCenters[0].set(o,a,l);const c=(Math.cos(s)*85+Math.cos(s*.43)*30*.43)*.065,u=Math.cos(s*.71)*10*.71*.065,d=(Math.cos(s*.82)*80*.82+Math.cos(s*.31)*25*.31)*.065;this.schoolVelocities[0].set(c,u,d).normalize();const f=this.simulationTime*.072+2.4,p=Math.cos(f)*90+Math.sin(f*.38)*35,g=22+Math.cos(f*.62)*12,x=Math.sin(f*.75)*85+Math.cos(f*.41)*30;this.schoolCenters[1].set(p,g,x);const m=(-Math.sin(f)*90+Math.cos(f*.38)*35*.38)*.072,h=-Math.sin(f*.62)*12*.62*.072,v=(Math.cos(f*.75)*85*.75-Math.sin(f*.41)*30*.41)*.072;this.schoolVelocities[1].set(m,h,v).normalize();const y=this.simulationTime*.08+4.8,_=Math.sin(y*.9)*75+Math.cos(y*.47)*25,S=12+Math.sin(y*.55)*8,b=Math.cos(y*.85)*75+Math.sin(y*.33)*25;this.schoolCenters[2].set(_,S,b);const w=(Math.cos(y*.9)*75*.9-Math.sin(y*.47)*25*.47)*.08,P=Math.cos(y*.55)*8*.55*.08,M=(-Math.sin(y*.85)*75*.85+Math.cos(y*.33)*25*.33)*.08;this.schoolVelocities[2].set(w,P,M).normalize(),this.schoolCenter.copy(this.schoolCenters[0]),this.schoolVelocity.copy(this.schoolVelocities[0]);const E=this.velocityVariable.material.uniforms;E.uDeltaTime.value=r,E.uTime.value=this.simulationTime,E.uActiveCount.value=this.currentFishCount;for(let j=0;j<3;j++)E.uSchoolCenters.value[j].copy(this.schoolCenters[j]),E.uSchoolDirections.value[j].copy(this.schoolVelocities[j]);if(t){const j=Array.isArray(t)?t:[t],I=Math.min(j.length,3);E.uPredatorCount.value=I;for(let k=0;k<3;k++)k<I?E.uPredatorPositions.value[k].copy(j[k]):E.uPredatorPositions.value[k].set(0,-9999,0)}else E.uPredatorCount.value=0;this.vortexTimer+=r,this.vortexPhase==="calm"?this.vortexTimer>18&&(this.vortexPhase="ramping_up",this.vortexTimer=0,this.vortexCenter.copy(this.schoolCenter),this.vortexCenter.y=20):this.vortexPhase==="ramping_up"?(this.vortexActiveValue=Math.min(this.vortexTimer/2,1),this.vortexTimer>=2&&(this.vortexPhase="active",this.vortexTimer=0)):this.vortexPhase==="active"?(this.vortexActiveValue=1,this.vortexCenter.y=20+Math.sin(this.simulationTime*.8)*8,this.vortexTimer>=9&&(this.vortexPhase="ramping_down",this.vortexTimer=0)):this.vortexPhase==="ramping_down"&&(this.vortexActiveValue=Math.max(1-this.vortexTimer/2.5,0),this.vortexTimer>=2.5&&(this.vortexPhase="calm",this.vortexTimer=0,this.vortexActiveValue=0)),E.uVortexActive.value=this.vortexActiveValue,E.uVortexCenter.value.copy(this.vortexCenter),this.positionVariable.material.uniforms.uDeltaTime.value=r,this.gpuCompute.compute();const U=this.gpuCompute.getCurrentRenderTarget(this.positionVariable).texture,O=this.gpuCompute.getCurrentRenderTarget(this.velocityVariable).texture;this.uniforms.uTexturePosition.value=U,this.uniforms.uTextureVelocity.value=O,this.uniforms.uTime.value=this.simulationTime}triggerWhirlpool(){this.vortexPhase="ramping_up",this.vortexTimer=0,this.vortexCenter.copy(this.schoolCenter),this.vortexCenter.y=20,this.vortexActiveValue=.3,console.log("🌀 Oceanic Whirlpool triggered at center:",this.vortexCenter)}setSpecies(e){switch(e){case"tropical":this.uniforms.uSpeciesMode.value=1;break;case"school":this.uniforms.uSpeciesMode.value=2;break;case"mixed":this.uniforms.uSpeciesMode.value=3;break;case"sardine":default:this.uniforms.uSpeciesMode.value=0;break}}getVortexStatus(){return{active:this.vortexActiveValue>.05,factor:this.vortexActiveValue,phase:this.vortexPhase,center:this.vortexCenter}}setFishCount(e){const t=e>25600?B0:js;t*t!==this.maxCapacity&&this.reinitializeComputation(t,t),this.currentFishCount=Math.min(Math.max(e,10),this.maxCapacity),this.instancedMesh&&(this.instancedMesh.count=this.currentFishCount),this.velocityVariable&&(this.velocityVariable.material.uniforms.uActiveCount.value=this.currentFishCount)}reinitializeComputation(e,t){this.gpuCompute&&this.gpuCompute.dispose(),this.textureWidth=e,this.textureHeight=t,this.maxCapacity=e*t,this.initGPUComputation(),this.createInstancedMesh()}getFishCount(){return this.currentFishCount}updateParameters(e){if(!this.velocityVariable)return;const t=this.velocityVariable.material.uniforms;if(e.behavior){const i=e.behavior;i.cohesionStrength!==void 0&&(t.uCohesionWeight.value=i.cohesionStrength),i.alignmentStrength!==void 0&&(t.uAlignmentWeight.value=i.alignmentStrength),i.separationStrength!==void 0&&(t.uSeparationWeight.value=i.separationStrength),i.neighborRadius!==void 0&&(t.uNeighborRadius.value=i.neighborRadius),i.separationRadius!==void 0&&(t.uSeparationRadius.value=i.separationRadius),i.socialWeight!==void 0&&(t.uSocialWeight.value=i.socialWeight),i.individualWeight!==void 0&&(t.uIndividualWeight.value=i.individualWeight),i.undulationFrequency!==void 0&&t.uUndulationFrequency&&(t.uUndulationFrequency.value=i.undulationFrequency),i.undulationAmplitude!==void 0&&(this.uniforms.uUndulationAmplitude.value=i.undulationAmplitude),i.whirlpoolStrength!==void 0&&t.uVortexStrength&&(t.uVortexStrength.value=i.whirlpoolStrength),i.whirlpoolRadius!==void 0&&t.uVortexRadius&&(t.uVortexRadius.value=i.whirlpoolRadius)}if(e.physics){const i=e.physics;i.maxSpeed!==void 0&&(t.uMaxSpeed.value=Math.max(i.maxSpeed*.15,6)),i.maxForce!==void 0&&(t.uMaxForce.value=i.maxForce)}if(e.rendering){const i=e.rendering;if(i.fishCount!==void 0&&i.fishCount!==this.currentFishCount&&this.setFishCount(i.fishCount),i.modelScale!==void 0&&(this.uniforms.uModelScale.value=i.modelScale*this.baseScale),i.selectedSpecies!==void 0&&this.setSpecies(i.selectedSpecies),this.instancedMesh&&this.instancedMesh.material instanceof An){const r=this.instancedMesh.material;i.metalness!==void 0&&(r.metalness=i.metalness),i.roughness!==void 0&&(r.roughness=i.roughness),i.envMapIntensity!==void 0&&(r.envMapIntensity=i.envMapIntensity),i.emissiveIntensity!==void 0&&(r.emissiveIntensity=i.emissiveIntensity)}}}getFlockCenter(){if(this.vortexActiveValue>.001){const e=this.vortexActiveValue*this.vortexActiveValue*(3-2*this.vortexActiveValue);return this.schoolCenters[0].clone().lerp(this.vortexCenter,e)}return this.schoolCenters[0]}getSchools(){return[{id:0,name:"Alpha Mega-School",center:this.schoolCenters[0],velocity:this.schoolVelocities[0],population:Math.round(this.currentFishCount*.55)},{id:1,name:"Beta Secondary School",center:this.schoolCenters[1],velocity:this.schoolVelocities[1],population:Math.round(this.currentFishCount*.3)},{id:2,name:"Gamma Satellite School",center:this.schoolCenters[2],velocity:this.schoolVelocities[2],population:Math.round(this.currentFishCount*.15)}]}getBestHuntTarget(e){const t=this.getSchools();let i=-1,r=t[0].center.clone(),s=0,o=t[0].population;for(let a=0;a<t.length;a++){const l=t[a],c=e.distanceTo(l.center),u=Math.pow(l.population,1.15)/(c+35);u>i&&(i=u,r=l.center.clone(),s=l.id,o=l.population)}return{target:r,schoolId:s,population:o}}getFlockVelocity(){return this.schoolVelocity}getLeaderPosition(){return this.getFlockCenter()}getStats(){return{fishCount:this.currentFishCount,activeFish:this.currentFishCount,visibleFish:this.currentFishCount,averageSpeed:5.5,averageSize:1,sizeRange:{min:.7,max:1.2}}}dispose(){this.isDisposed=!0,this.instancedMesh&&(this.scene.remove(this.instancedMesh),this.instancedMesh.geometry.dispose(),Array.isArray(this.instancedMesh.material)?this.instancedMesh.material.forEach(e=>e.dispose()):this.instancedMesh.material.dispose()),this.gpuCompute&&this.gpuCompute.dispose()}}const ji=450,z0=[new C(-55,-38,40),new C(65,-38,-35),new C(-20,-38,-75)];class AR{constructor(e,t={}){this.scene=e,this.config={rayCount:t.rayCount??15,rayRadius:t.rayRadius??15,rayHeight:t.rayHeight??250,rayColor:t.rayColor??8900331,rayOpacity:t.rayOpacity??.15},this.raysGroup=new Mn,this.rayMaterial=this.createRayMaterial(),this.createRays(),this.scene.add(this.raysGroup),this.createOceanSurface(),this.createSeabedMist(),this.createBubbleSystem();const i=Je.getState().parameters.rendering;this.createMarineSnow(i.particleCount,i.particleOpacity)}raysGroup;rayMaterial;particleGroup=null;particleMaterial=null;surfaceMesh=null;surfaceMaterial=null;mistGroup=new Mn;mistMaterial=null;bubblePoints=null;bubbleMaterial=null;bubblePositions;bubbleSizes;bubbleAlphas;bubbleVelocities;bubbleAges;bubbleLifetimes;bubbleWriteCursor=0;bubbleEmitAccumShark=0;bubbleEmitAccumVortex=0;bubbleEmitAccumVent=0;bubbleTime=0;bubblesEnabled=!0;config;createRayMaterial(){return new xt({transparent:!0,depthWrite:!1,side:Ii,blending:Ya,uniforms:{uTime:{value:0},uColor:{value:new ee(this.config.rayColor)},uOpacity:{value:this.config.rayOpacity}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        uniform float uTime;

        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          
          // Add some sway to the rays
          vec3 pos = position;
          float sway = sin(uTime * 0.4 + position.x * 0.05) * 4.0;
          pos.x += sway;
          pos.z += sin(uTime * 0.25 + position.y * 0.05) * 3.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;

        // Simple Hash Noise
        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        // Value Noise
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
                     mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
        }

        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPosition);

          // View-dependent edge fading (silhouette fade)
          // 1.0 when looking directly at the surface, 0.0 at the edges
          float viewDot = abs(dot(normal, viewDir));
          float edgeFade = pow(viewDot, 4.0); // Higher power means softer, more blurred edges
          
          // Smoother vertical fade (fade out at the very top and bottom)
          float vFade = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
          
          // Lower frequency noise for smoother, less sharp wisps
          float n1 = noise(vec2(vUv.x * 6.0 + uTime * 0.15, vUv.y * 1.5 - uTime * 0.08));
          float n2 = noise(vec2(vUv.x * 4.0 - uTime * 0.1, vUv.y * 2.5 + uTime * 0.04));
          float wisps = mix(n1, n2, 0.5);
          
          // Softer highlights and more blurred "smoke"
          // We apply edgeFade heavily to highlights to ensure they don't break the silhouette
          float highlights = pow(wisps, 3.0) * 1.5;
          float smoke = wisps * 0.5 + 0.5;
          
          // Smoother pulsing effect
          float flicker = 0.92 + 0.08 * sin(uTime * 1.2 + vUv.x * 12.0);
          
          // Combine factors for a blurred, volumetric look dependent on view angle
          float alpha = edgeFade * vFade * smoke * flicker + (highlights * edgeFade * vFade * 0.3);
          
          // Boost opacity slightly since edgeFade reduces overall brightness
          gl_FragColor = vec4(uColor, alpha * uOpacity * 1.5);
        }
      `})}createRays(){const e=new wu(this.config.rayRadius*.5,this.config.rayRadius,this.config.rayHeight,16,1,!0);for(let t=0;t<this.config.rayCount;t++){const i=this.rayMaterial.clone(),r=Math.random()*10;i.uniforms.uTime={value:r};const s=new Ke(e,i);s.position.set((Math.random()-.5)*500,this.config.rayHeight/2-50,(Math.random()-.5)*500),s.rotation.x=(Math.random()-.5)*.4,s.rotation.z=(Math.random()-.5)*.4;const o=.4+Math.random()*1.2,a=.8+Math.random()*.4,l=o;s.scale.set(o,a,l),this.raysGroup.add(s)}}createMarineSnow(e,t){const i=e,r=new Ht,s=new Float32Array(i*3),o=new Float32Array(i),a=new Float32Array(i);for(let l=0;l<i;l++)s[l*3]=(Math.random()-.5)*600,s[l*3+1]=Math.random()*250-50,s[l*3+2]=(Math.random()-.5)*600,o[l]=Math.random()*Math.PI*2,a[l]=.5+Math.random()*2;r.setAttribute("position",new Tt(s,3)),r.setAttribute("phase",new Tt(o,1)),r.setAttribute("size",new Tt(a,1)),this.particleMaterial=new xt({transparent:!0,depthWrite:!1,blending:Ya,uniforms:xi.merge([le.fog,{uTime:{value:0},uColor:{value:new ee(8900331)},uOpacity:{value:t},uBiolumAmount:{value:0}}]),fog:!0,vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        attribute float phase;
        attribute float size;
        varying float vOpacity;
        varying float vPhase;
        uniform float uTime;

        void main() {
          vec3 pos = position;
          vPhase = phase;
          
          // Subtle drifting motion
          pos.x += sin(uTime * 0.2 + phase) * 2.0;
          pos.y += cos(uTime * 0.15 + phase) * 3.0;
          pos.z += sin(uTime * 0.25 + phase) * 2.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          
          // Fade based on depth
          vOpacity = smoothstep(500.0, 100.0, -mvPosition.z);
          
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <fog_pars_fragment>
        varying float vOpacity;
        varying float vPhase;
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uTime;
        uniform float uBiolumAmount;

        void main() {
          // Soft circular particle with smooth alpha falloff (no discard to preserve GPU Early-Z)
          float d = distance(gl_PointCoord, vec2(0.5));
          float strength = clamp(1.0 - d * 2.0, 0.0, 1.0);
          strength = strength * strength;
          
          vec3 finalCol = uColor;
          float finalOpacity = uOpacity;
          if (uBiolumAmount > 0.01) {
            float pulse = 0.45 + 0.55 * sin(uTime * 1.9 + vPhase * 3.0);
            vec3 bioCol = mix(vec3(0.15, 0.95, 1.0), vec3(0.35, 0.58, 1.0), fract(vPhase)) * (1.25 + 0.55 * pulse);
            finalCol = mix(uColor, bioCol, uBiolumAmount);
            finalOpacity = mix(uOpacity, min(1.0, uOpacity * 1.25) * (0.55 + 0.65 * pulse), uBiolumAmount);
          }

          gl_FragColor = vec4(finalCol, strength * finalOpacity * vOpacity);
          #include <fog_fragment>
        }
      `}),this.particleGroup=new Qd(r,this.particleMaterial),this.scene.add(this.particleGroup)}updateParticleOpacity(e){this.particleMaterial&&(this.particleMaterial.uniforms.uOpacity.value=e)}updateParticleCount(e,t){this.particleGroup&&(this.particleGroup.geometry&&this.particleGroup.geometry.dispose(),this.particleMaterial&&this.particleMaterial.dispose(),this.scene.remove(this.particleGroup)),this.createMarineSnow(e,t)}createOceanSurface(){Zy();const e=new Vr(1800,1800,1,1);e.rotateX(Math.PI/2),this.surfaceMaterial=new xt({transparent:!0,depthWrite:!1,side:Ct,fog:!0,uniforms:xi.merge([le.fog,{uTime:{value:0},uSunDir:{value:new C(50,200,50).normalize()},uOpacity:{value:.92},uNightAmount:{value:0},uFlowMap:Vt.uFlowMap,uFlowTime:Vt.uFlowTime,uVortexCenter:Vt.uVortexCenter,uVortexFactor:Vt.uVortexFactor}]),vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        varying vec3 vWorldPos;

        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPosition.xyz;
          vec4 mvPosition = viewMatrix * worldPosition;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        varying vec3 vWorldPos;
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform float uOpacity;
        uniform float uNightAmount;
        uniform sampler2D uFlowMap;
        uniform float uFlowTime;
        uniform vec3 uVortexCenter;
        uniform float uVortexFactor;

        float sHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float sNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(sHash(i + vec2(0.0, 0.0)), sHash(i + vec2(1.0, 0.0)), u.x),
            mix(sHash(i + vec2(0.0, 1.0)), sHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        // Flow-advected dual-phase wave gradient so ripples swirl with eddies & whirlpool
        vec2 waveGradient(vec2 p, float t) {
          vec2 flowSample = texture2D(uFlowMap, p * 0.0022 + vec2(uFlowTime * 0.003, 0.0)).rg;
          vec2 flowDir = (flowSample * 2.0 - 1.0) * 14.0;

          if (uVortexFactor > 0.01) {
            vec2 toV = p - uVortexCenter.xz;
            float vDist = length(toV);
            if (vDist > 1.0 && vDist < 220.0) {
              float vMask = (1.0 - smoothstep(0.0, 220.0, vDist)) * uVortexFactor;
              vec2 tang = vec2(-toV.y, toV.x) / vDist;
              flowDir += tang * (vMask * 48.0);
            }
          }

          float rate = uFlowTime * 0.12;
          float p0 = fract(rate);
          float p1 = fract(rate + 0.5);
          float w = abs(2.0 * p0 - 1.0);

          vec2 q0 = p - flowDir * p0;
          vec2 q1 = p - flowDir * p1;

          vec2 g0 = vec2(cos(q0.x * 0.045 + t * 0.55), sin(q0.y * 0.038 - t * 0.48)) * 0.16;
          g0 += vec2(sin(q0.x * 0.095 - q0.y * 0.06 + t * 0.85), cos(q0.x * 0.06 + q0.y * 0.088 - t * 0.72)) * 0.12;
          float n0a = sNoise(q0 * 0.032 + vec2(t * 0.14, -t * 0.1));
          float n0x = sNoise(q0 * 0.032 + vec2(0.18 + t * 0.14, -t * 0.1));
          float n0z = sNoise(q0 * 0.032 + vec2(t * 0.14, 0.18 - t * 0.1));
          g0 += vec2(n0x - n0a, n0z - n0a) * 1.15;

          vec2 g1 = vec2(cos(q1.x * 0.045 + t * 0.55), sin(q1.y * 0.038 - t * 0.48)) * 0.16;
          g1 += vec2(sin(q1.x * 0.095 - q1.y * 0.06 + t * 0.85), cos(q1.x * 0.06 + q1.y * 0.088 - t * 0.72)) * 0.12;
          float n1a = sNoise(q1 * 0.032 + vec2(t * 0.14, -t * 0.1));
          float n1x = sNoise(q1 * 0.032 + vec2(0.18 + t * 0.14, -t * 0.1));
          float n1z = sNoise(q1 * 0.032 + vec2(t * 0.14, 0.18 - t * 0.1));
          g1 += vec2(n1x - n1a, n1z - n1a) * 1.15;

          return mix(g0, g1, w);
        }

        void main() {
          vec2 relXZ = vWorldPos.xz - cameraPosition.xz;
          float horizDist = length(relXZ);
          float detailAtten = 1.0 - smoothstep(180.0, 620.0, horizDist);

          vec2 grad = waveGradient(vWorldPos.xz, uTime) * mix(0.25, 1.0, detailAtten);
          vec3 surfN = normalize(vec3(grad.x, -1.0, grad.y));
          vec3 viewDir = normalize(cameraPosition - vWorldPos);

          // Snell's Window around critical angle (~48.6° for water->air)
          float cosTheta = clamp(dot(surfN, viewDir), 0.0, 1.0);
          float snell = smoothstep(0.54, 0.78, cosTheta);

          // Day sunlit sky vs Night-dive moonlit sky inside Snell's window
          vec3 refractedDir = normalize(-viewDir + vec3(grad.x * 0.65, 0.0, grad.y * 0.65));
          float sunAlign = max(dot(refractedDir, uSunDir), 0.0);
          vec3 daySky = mix(vec3(0.42, 0.86, 1.0), vec3(0.95, 0.99, 1.0), pow(sunAlign, 3.0));
          vec3 nightSky = mix(vec3(0.03, 0.09, 0.22), vec3(0.32, 0.56, 0.88), pow(sunAlign, 5.0));
          vec3 skyColor = mix(daySky, nightSky, uNightAmount);

          float glitterPow = pow(max(dot(reflect(-viewDir, surfN), -uSunDir), 0.0), 28.0);
          vec3 dayGlitter = vec3(1.0, 0.98, 0.94) * glitterPow * 1.35;
          vec3 nightGlitter = vec3(0.55, 0.82, 1.0) * glitterPow * 0.85;
          vec3 sunGlitter = mix(dayGlitter, nightGlitter, uNightAmount);

          float waveCrest = smoothstep(-0.15, 0.25, grad.x + grad.y);
          vec3 dayTir = mix(vec3(0.03, 0.14, 0.23), vec3(0.09, 0.30, 0.44), waveCrest);
          vec3 nightTir = mix(vec3(0.008, 0.025, 0.055), vec3(0.02, 0.065, 0.12), waveCrest);
          vec3 tirColor = mix(dayTir, nightTir, uNightAmount);

          vec3 surfaceCol = mix(tirColor, skyColor, snell) + sunGlitter * (0.35 + 0.65 * snell);

          float edgeFade = 1.0 - smoothstep(520.0, 880.0, horizDist);
          float alpha = uOpacity * edgeFade * mix(0.65, 0.98, snell);

          gl_FragColor = vec4(surfaceCol, alpha);
          #include <fog_fragment>
        }
      `}),this.surfaceMesh=new Ke(e,this.surfaceMaterial),this.surfaceMesh.name="oceanSurfaceSnellsWindow",this.surfaceMesh.position.set(0,185,0),this.surfaceMesh.frustumCulled=!1,this.scene.add(this.surfaceMesh)}createSeabedMist(){this.mistGroup=new Mn,this.mistGroup.name="localizedSeabedMist",this.mistMaterial=new xt({transparent:!0,depthWrite:!1,side:Ct,blending:kr,fog:!0,uniforms:xi.merge([le.fog,{uTime:{value:0},uNightAmount:{value:0}}]),vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        varying vec2 vUv;
        varying vec3 vWorldPos;

        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mvPosition = viewMatrix * wp;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        varying vec2 vUv;
        varying vec3 vWorldPos;
        uniform float uTime;
        uniform float uNightAmount;

        float mHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float mNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mHash(i + vec2(0.0, 0.0)), mHash(i + vec2(1.0, 0.0)), u.x),
            mix(mHash(i + vec2(0.0, 1.0)), mHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          float radial = smoothstep(0.5, 0.14, length(vUv - vec2(0.5)));
          vec2 wp = vWorldPos.xz * 0.018;
          float n1 = mNoise(wp + vec2(uTime * 0.045, uTime * 0.025));
          float n2 = mNoise(wp * 2.1 - vec2(uTime * 0.03, -uTime * 0.04));
          float wisps = smoothstep(0.28, 0.85, n1 * 0.6 + n2 * 0.4);

          // Fade smoothly when camera approaches to prevent flat sheet clipping
          float camFade = smoothstep(18.0, 58.0, length(cameraPosition - vWorldPos));

          vec3 dayMist = vec3(0.11, 0.27, 0.36);
          vec3 nightMist = vec3(0.02, 0.07, 0.14);
          vec3 mistColor = mix(dayMist, nightMist, uNightAmount);

          float alpha = radial * wisps * camFade * 0.13;
          gl_FragColor = vec4(mistColor, alpha);
          #include <fog_fragment>
        }
      `});const e=new Vr(220,220,1,1);e.rotateX(-Math.PI/2);for(let t=0;t<8;t++){const i=t/8*Math.PI*2+(Math.random()-.5)*.35,r=t<2?Math.random()*45:60+Math.random()*145,s=new Ke(e,this.mistMaterial);s.position.set(Math.cos(i)*r,-36+Math.random()*17,Math.sin(i)*r);const o=.85+Math.random()*.6;s.scale.set(o,1,o),s.rotation.y=Math.random()*Math.PI*2,this.mistGroup.add(s)}this.scene.add(this.mistGroup)}createBubbleSystem(){this.bubblePositions=new Float32Array(ji*3),this.bubbleSizes=new Float32Array(ji),this.bubbleAlphas=new Float32Array(ji),this.bubbleVelocities=new Float32Array(ji*3),this.bubbleAges=new Float32Array(ji),this.bubbleLifetimes=new Float32Array(ji);for(let s=0;s<ji;s++)this.bubbleAges[s]=999,this.bubbleLifetimes[s]=1,this.bubbleAlphas[s]=0,this.bubblePositions[s*3+1]=-9999;const e=new Ht,t=new Tt(this.bubblePositions,3);t.setUsage(hh);const i=new Tt(this.bubbleSizes,1);i.setUsage(hh);const r=new Tt(this.bubbleAlphas,1);r.setUsage(hh),e.setAttribute("position",t),e.setAttribute("aSize",i),e.setAttribute("aAlpha",r),this.bubbleMaterial=new xt({transparent:!0,depthWrite:!1,blending:kr,fog:!0,uniforms:xi.merge([le.fog,{}]),vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        attribute float aSize;
        attribute float aAlpha;
        varying float vAlpha;

        void main() {
          vAlpha = aAlpha;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * (280.0 / max(-mvPosition.z, 1.0)), 1.0, 28.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        varying float vAlpha;

        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p) * 2.0;
          float outerMask = 1.0 - smoothstep(0.82, 1.0, d);
          float rim = smoothstep(0.52, 0.88, d) * outerMask;
          float body = (1.0 - smoothstep(0.0, 0.88, d)) * 0.16;

          float specDist = length(p - vec2(0.16, 0.18));
          float spec = (1.0 - smoothstep(0.0, 0.18, specDist)) * outerMask;

          vec3 col = mix(vec3(0.55, 0.88, 1.0), vec3(1.0, 1.0, 1.0), clamp(spec + rim * 0.45, 0.0, 1.0));
          float alpha = (rim * 0.72 + body + spec * 0.9) * vAlpha;

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
          #include <fog_fragment>
        }
      `}),this.bubblePoints=new Qd(e,this.bubbleMaterial),this.bubblePoints.name="eventBubbleStreams",this.bubblePoints.frustumCulled=!1,this.scene.add(this.bubblePoints)}spawnBubble(e,t,i,r,s,o,a,l){const c=this.bubbleWriteCursor;this.bubbleWriteCursor=(this.bubbleWriteCursor+1)%ji,this.bubblePositions[c*3]=e,this.bubblePositions[c*3+1]=t,this.bubblePositions[c*3+2]=i,this.bubbleVelocities[c*3]=r,this.bubbleVelocities[c*3+1]=s,this.bubbleVelocities[c*3+2]=o,this.bubbleSizes[c]=a,this.bubbleAges[c]=0,this.bubbleLifetimes[c]=l,this.bubbleAlphas[c]=.01}setSurfaceVisible(e){this.surfaceMesh&&(this.surfaceMesh.visible=e)}setMistVisible(e){this.mistGroup.visible=e}setRaysOpacityScale(e){const t=e>.001;if(this.raysGroup.visible=t,!t)return;const i=this.config.rayOpacity*e;this.raysGroup.children.forEach(r=>{r instanceof Ke&&r.material instanceof xt&&(r.material.uniforms.uOpacity.value=i)})}setBioluminescence(e){const t=e?1:0;this.surfaceMaterial&&(this.surfaceMaterial.uniforms.uNightAmount.value=t),this.mistMaterial&&(this.mistMaterial.uniforms.uNightAmount.value=t),this.particleMaterial&&this.particleMaterial.uniforms.uBiolumAmount&&(this.particleMaterial.uniforms.uBiolumAmount.value=t)}setBubblesVisible(e){if(this.bubblesEnabled=e,this.mistGroup){const t=this.mistGroup.children[0];t instanceof Ke&&t.geometry&&t.geometry.dispose(),this.mistMaterial&&this.mistMaterial.dispose(),this.scene.remove(this.mistGroup),this.mistMaterial=null}this.bubblePoints&&(this.bubblePoints.visible=e)}updateBubbles(e,t,i){if(!this.bubblePoints||!this.bubblesEnabled)return;if(this.bubbleTime+=e,t.length>0)for(this.bubbleEmitAccumShark+=e*2.5*t.length;this.bubbleEmitAccumShark>=1;){this.bubbleEmitAccumShark-=1;const a=t[Math.floor(Math.random()*t.length)];this.spawnBubble(a.x+(Math.random()-.5)*4.5,a.y+(Math.random()-.5)*2.5,a.z+(Math.random()-.5)*4.5,(Math.random()-.5)*1.2,2.6+Math.random()*2.2,(Math.random()-.5)*1.2,.45+Math.random()*.65,3.2+Math.random()*2.4)}if(i.active&&i.center)for(this.bubbleEmitAccumVortex+=e*34*Math.max(.25,i.factor);this.bubbleEmitAccumVortex>=1;){this.bubbleEmitAccumVortex-=1;const a=Math.random()*Math.PI*2,l=6+Math.random()*34,c=i.center;this.spawnBubble(c.x+Math.cos(a)*l,c.y+(Math.random()-.5)*28,c.z+Math.sin(a)*l,-Math.sin(a)*4.5,4.2+Math.random()*3.8,Math.cos(a)*4.5,.55+Math.random()*1.15,4+Math.random()*3)}for(this.bubbleEmitAccumVent+=e*4.5;this.bubbleEmitAccumVent>=1;){this.bubbleEmitAccumVent-=1;const a=z0[Math.floor(Math.random()*z0.length)];this.spawnBubble(a.x+(Math.random()-.5)*5,a.y,a.z+(Math.random()-.5)*5,(Math.random()-.5)*.6,3.2+Math.random()*2.5,(Math.random()-.5)*.6,.5+Math.random()*.9,9+Math.random()*5)}for(let a=0;a<ji;a++){if(this.bubbleAges[a]>=this.bubbleLifetimes[a])continue;this.bubbleAges[a]+=e;const l=this.bubbleAges[a]/this.bubbleLifetimes[a];if(l>=1||this.bubblePositions[a*3+1]>184){this.bubbleAlphas[a]=0,this.bubblePositions[a*3+1]=-9999,this.bubbleAges[a]=this.bubbleLifetimes[a];continue}const c=Math.sin(this.bubbleTime*2.4+a*.73)*.85,u=Math.cos(this.bubbleTime*2+a*1.19)*.85;this.bubblePositions[a*3]+=(this.bubbleVelocities[a*3]+c)*e,this.bubblePositions[a*3+1]+=this.bubbleVelocities[a*3+1]*e,this.bubblePositions[a*3+2]+=(this.bubbleVelocities[a*3+2]+u)*e;const d=Math.min(1,l*8),f=1-Math.max(0,(l-.72)/.28);this.bubbleAlphas[a]=d*f*.82}const r=this.bubblePoints.geometry.getAttribute("position"),s=this.bubblePoints.geometry.getAttribute("aSize"),o=this.bubblePoints.geometry.getAttribute("aAlpha");r.needsUpdate=!0,s.needsUpdate=!0,o.needsUpdate=!0}update(e){const t=e;this.raysGroup.children.forEach(i=>{i instanceof Ke&&i.material instanceof xt&&(i.material.uniforms.uTime.value+=t)}),this.particleMaterial&&(this.particleMaterial.uniforms.uTime.value+=t),this.surfaceMaterial&&(this.surfaceMaterial.uniforms.uTime.value+=t),this.mistMaterial&&(this.mistMaterial.uniforms.uTime.value+=t)}dispose(){if(this.raysGroup.children.forEach(e=>{e instanceof Ke&&e.geometry&&e.geometry.dispose()}),this.rayMaterial.dispose(),this.scene.remove(this.raysGroup),this.particleGroup&&(this.particleGroup.geometry&&this.particleGroup.geometry.dispose(),this.particleMaterial&&this.particleMaterial.dispose(),this.scene.remove(this.particleGroup)),this.surfaceMesh&&(this.surfaceMesh.geometry&&this.surfaceMesh.geometry.dispose(),this.surfaceMaterial&&this.surfaceMaterial.dispose(),this.scene.remove(this.surfaceMesh),this.surfaceMesh=null,this.surfaceMaterial=null),this.mistGroup){const e=this.mistGroup.children[0];e instanceof Ke&&e.geometry&&e.geometry.dispose(),this.mistMaterial&&this.mistMaterial.dispose(),this.scene.remove(this.mistGroup),this.mistMaterial=null}this.bubblePoints&&(this.bubblePoints.geometry&&this.bubblePoints.geometry.dispose(),this.bubbleMaterial&&this.bubbleMaterial.dispose(),this.scene.remove(this.bubblePoints),this.bubblePoints=null,this.bubbleMaterial=null)}}class CR{scene;config;model=null;loader;isLoading=!1;isDisposed=!1;loadError=null;constructor(e,t){this.scene=e,this.config=t,this.loader=new wp}async loadModel(){if(!(!this.config.enabled||this.isLoading||this.model)){this.isLoading=!0,this.loadError=null;try{console.log("🌊 Loading external sea floor GLTF model...");try{const t="/Sardines-/models/underwater_terrain/scene.gltf",i=await this.loader.loadAsync(t);if(this.isDisposed){i.scene.traverse(r=>{r instanceof Ke&&(r.geometry.dispose(),(Array.isArray(r.material)?r.material:[r.material]).forEach(o=>o.dispose()))});return}this.model=i.scene,console.log("✅ GLTF sea floor model loaded successfully!")}catch(e){console.warn("⚠️ GLTF model failed to load, creating fallback plane:",e);const t=new Vr(2e3,2e3,2,2),i=new S0({color:9127187,side:Ct});this.model=new Ke(t,i),console.log("✅ Fallback sea floor plane created (2000x2000)!")}this.model&&(this.model.scale.setScalar(this.config.scale),this.model.position.copy(this.config.position),this.model.rotation.copy(this.config.rotation),this.model.traverse(e=>{if(e instanceof Ke){e.receiveShadow=this.config.receiveShadows,e.castShadow=this.config.castShadows;const t=i=>{let r=i;if(i instanceof vi||i instanceof S0){const s=new An({map:i.map??null,color:i.color.clone(),side:i.side,transparent:i.transparent,opacity:i.opacity,roughness:.92,metalness:0,envMapIntensity:.35,fog:!0});s.map&&(s.map.anisotropy=4),i.dispose(),r=s}else i instanceof An&&(i.fog=!0,i.map&&(i.map.anisotropy=4));return r instanceof An&&(r.normalMap||(r.normalMap=MR(),r.normalScale=new me(.55,.55)),Mr(r,{intensity:1.35,scale:.014,receiveHeroShadows:!0})),r};Array.isArray(e.material)?e.material=e.material.map(t):e.material&&(e.material=t(e.material))}}),this.scene.add(this.model),console.log("✅ Sea floor model loaded successfully!"),console.log("📊 Model info:",{children:this.model.children.length,scale:this.config.scale,position:this.config.position,rotation:this.config.rotation})),console.log("🌊 Sea floor scaled to:",this.config.scale,"x (ocean bottom coverage)")}catch(e){this.loadError=e instanceof Error?e.message:"Unknown error",console.error("❌ Failed to load sea floor model:",this.loadError)}finally{this.isLoading=!1}}}updateConfig(e){this.config={...this.config,...e},this.model&&(e.scale!==void 0&&this.model.scale.setScalar(this.config.scale),e.position!==void 0&&this.model.position.copy(this.config.position),e.rotation!==void 0&&this.model.rotation.copy(this.config.rotation),this.model.traverse(t=>{t instanceof Ke&&(t.receiveShadow=this.config.receiveShadows,t.castShadow=this.config.castShadows)}))}getModel(){return this.model}getIsLoading(){return this.isLoading}getLoadError(){return this.loadError}isEnabled(){return this.config.enabled}dispose(){this.isDisposed=!0,this.model&&(this.scene.remove(this.model),this.model.traverse(e=>{e instanceof Ke&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}),this.model=null),this.isLoading=!1,this.loadError=null}}function RR(n){const e=new Map,t=new Map,i=n.clone();return t_(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function t_(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)t_(n.children[i],e.children[i],t)}class PR{scene;isLoaded=!1;isDisposed=!1;visible=!0;currentScale=8.5;sharks=[{id:0,model:null,mixer:null,heading:new C(0,0,1),targetPosition:new C(0,12,50),spawnPosition:new C(0,10,-70),hasBeenPositioned:!1,swimSpeed:6.2,maxTurnRate:.26,scale:8.5,patrolOffset:new C(0,0,0)},{id:1,model:null,mixer:null,heading:new C(1,0,0),targetPosition:new C(-45,8,30),spawnPosition:new C(-65,6,20),hasBeenPositioned:!1,swimSpeed:5.7,maxTurnRate:.23,scale:7.6,patrolOffset:new C(-45,-4,-30)},{id:2,model:null,mixer:null,heading:new C(-1,0,0),targetPosition:new C(45,16,40),spawnPosition:new C(65,16,35),hasBeenPositioned:!1,swimSpeed:6.6,maxTurnRate:.28,scale:7.2,patrolOffset:new C(45,3,25)}];constructor(e){this.scene=e,this.loadModel()}setScale(e){this.currentScale=Math.max(e,1);const t=[1,.9,.85];for(let i=0;i<this.sharks.length;i++){const r=this.sharks[i];r.scale=this.currentScale*t[i],r.model&&r.model.scale.set(r.scale,r.scale,r.scale)}}async loadModel(){try{const e=new wp,i="/Sardines-/models/great_white_shark/scene.gltf",r=await e.loadAsync(i);if(this.isDisposed){r.scene.traverse(s=>{s instanceof Ke&&(s.geometry.dispose(),(Array.isArray(s.material)?s.material:[s.material]).forEach(a=>a.dispose()))});return}r.scene.traverse(s=>{if(s.isMesh){const o=s;o.frustumCulled=!1,(Array.isArray(o.material)?o.material:[o.material]).forEach(l=>{l.side=Ct,(l.isMeshStandardMaterial||l.isMeshPhongMaterial||l.isMeshBasicMaterial)&&(l.fog=!0),l.isMeshStandardMaterial&&(Mr(l,{intensity:.55,scale:.014}),Jy(l,{color:5425392,intensity:.52,power:2.8,bottomBias:.25,fadeStart:140,fadeEnd:360})),l.needsUpdate=!0})}});for(let s=0;s<this.sharks.length;s++){const o=this.sharks[s],a=RR(r.scene);if(a.scale.set(o.scale,o.scale,o.scale),a.position.copy(o.spawnPosition),a.visible=this.visible,r.animations&&r.animations.length>0){const l=new yC(a),c=l.clipAction(r.animations[0]);c.play(),c.time=s*1.35,o.mixer=l}o.model=a,this.scene.add(a)}this.isLoaded=!0}catch(e){console.error("SharkRenderer: Failed to load shark model:",e)}}setVisibility(e){this.visible=e;for(let t=0;t<this.sharks.length;t++){const i=this.sharks[t].model;i&&(i.visible=e)}}setPosition(e){for(let t=0;t<this.sharks.length;t++)this.setSharkTarget(t,e)}setSharkTarget(e,t){if(e<0||e>=this.sharks.length)return;const i=this.sharks[e];i.targetPosition.copy(t).add(i.patrolOffset),i.hasBeenPositioned||(i.hasBeenPositioned=!0,i.model&&i.model.position.copy(i.spawnPosition))}getSharkPosition(e){if(e<0||e>=this.sharks.length)return this.getPosition();const t=this.sharks[e];return t.model?t.model.position:t.spawnPosition}getPosition(){const e=this.sharks[0].model;return e?e.position:this.sharks[0].spawnPosition}getPositions(){if(!this.isLoaded||!this.visible)return[];const e=[];for(let t=0;t<this.sharks.length;t++){const i=this.sharks[t].model;i&&e.push(i.position)}return e}getHeadings(){if(!this.isLoaded||!this.visible)return[];const e=[];for(let t=0;t<this.sharks.length;t++){const i=this.sharks[t];i.model&&e.push(i.heading)}return e}update(e){if(!this.isLoaded||!this.visible)return;const t=20*(Math.PI/180);for(let i=0;i<this.sharks.length;i++){const r=this.sharks[i];if(!r.model)continue;r.mixer&&r.mixer.update(e);const s=r.targetPosition.clone().sub(r.model.position),o=Math.sqrt(s.x*s.x+s.z*s.z);if(o>.001){const f=o*Math.tan(t);s.y=Math.max(-f,Math.min(f,s.y))}else s.y=0,s.x=r.heading.x,s.z=r.heading.z;if(s.length()>2){const f=s.clone().normalize(),p=r.maxTurnRate*e,g=Math.max(-1,Math.min(1,r.heading.dot(f))),x=Math.acos(g);if(x>.001){const m=Math.min(1,p/x);r.heading.lerp(f,m).normalize()}}const l=Math.sqrt(r.heading.x*r.heading.x+r.heading.z*r.heading.z);if(l<1e-4)r.heading.set(0,0,1);else{const f=Math.asin(Math.max(-1,Math.min(1,r.heading.y)));if(Math.abs(f)>t){const p=Math.max(-t,Math.min(t,f)),g=Math.cos(p),x=Math.sin(p),m=r.heading.x/l,h=r.heading.z/l;r.heading.set(m*g,x,h*g)}}const c=r.heading.clone().multiplyScalar(r.swimSpeed*e);r.model.position.add(c);const u=r.model.position.clone().add(r.heading),d=new Ue;d.lookAt(r.model.position,u,new C(0,1,0)),r.model.quaternion.setFromRotationMatrix(d),r.model.rotateY(Math.PI)}for(let i=0;i<this.sharks.length;i++)for(let r=i+1;r<this.sharks.length;r++){const s=this.sharks[i].model,o=this.sharks[r].model;if(!s||!o)continue;const a=s.position.clone().sub(o.position),l=a.length(),c=24;if(l<c&&l>.001){const u=a.normalize().multiplyScalar((c-l)*.4);u.y*=.2,s.position.add(u),o.position.sub(u)}}}dispose(){this.isDisposed=!0;for(let e=0;e<this.sharks.length;e++){const t=this.sharks[e].model;t&&(this.scene.remove(t),t.traverse(i=>{i instanceof Ke&&(i.geometry.dispose(),(Array.isArray(i.material)?i.material:[i.material]).forEach(s=>s.dispose()))}))}}updateEmissive(e){for(let t=0;t<this.sharks.length;t++){const i=this.sharks[t].model;i&&i.traverse(r=>{if(r.isMesh){const s=r;(Array.isArray(s.material)?s.material:[s.material]).forEach(a=>{(a.isMeshStandardMaterial||a.isMeshPhongMaterial)&&(a.emissiveIntensity=e)})}})}}}const LR=new C(50,200,50).normalize();function jh(n,e){const t=n.onBeforeCompile,i=n.customProgramCacheKey,r=e.color instanceof ee?e.color.clone():new ee(e.color),s=e.intensity,o=e.power??3.2,a=(e.sunDir??LR).clone().normalize(),l=e.fadeStart??120,c=e.fadeEnd??340;n.customProgramCacheKey=()=>`${i?i.call(n):""}|sss`,n.onBeforeCompile=(u,d)=>{t&&t.call(n,u,d),u.uniforms.uSssColor={value:r},u.uniforms.uSssIntensity={value:s},u.uniforms.uSssPower={value:o},u.uniforms.uSssSunDir={value:a},u.uniforms.uSssFadeStart={value:l},u.uniforms.uSssFadeEnd={value:c},u.vertexShader=u.vertexShader.replace("#include <common>",`
      #include <common>
      varying vec3 vSssWorldPos;
      varying vec3 vSssWorldNormal;
      `),u.vertexShader=u.vertexShader.replace("#include <worldpos_vertex>",`
      #include <worldpos_vertex>
      vec4 sssWP = vec4( transformed, 1.0 );
      vec3 sssWN = objectNormal;
      #ifdef USE_INSTANCING
        sssWP = instanceMatrix * sssWP;
        sssWN = mat3( instanceMatrix ) * sssWN;
      #endif
      vSssWorldPos = ( modelMatrix * sssWP ).xyz;
      vSssWorldNormal = normalize( mat3( modelMatrix ) * sssWN );
      `),u.fragmentShader=u.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uSssColor;
      uniform float uSssIntensity;
      uniform float uSssPower;
      uniform vec3 uSssSunDir;
      uniform float uSssFadeStart;
      uniform float uSssFadeEnd;
      varying vec3 vSssWorldPos;
      varying vec3 vSssWorldNormal;
      `),u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_end>",`
      #include <lights_fragment_end>
      {
        vec3 sssN = normalize( vSssWorldNormal );
        vec3 sssV = normalize( cameraPosition - vSssWorldPos );
        // Flip normal toward viewer on double-sided leaves so backfaces transmit naturally
        if ( !gl_FrontFacing ) sssN = -sssN;

        vec3 sssH = normalize( uSssSunDir + sssN * 0.45 );
        float sssBack = pow( clamp( dot( sssV, -sssH ), 0.0, 1.0 ), uSssPower );
        float sssWrap = clamp( ( dot( sssN, uSssSunDir ) + 0.5 ) / 1.5, 0.0, 1.0 ) * 0.25;
        float sssCamDist = length( cameraPosition - vSssWorldPos );
        float sssFade = 1.0 - smoothstep( uSssFadeStart, uSssFadeEnd, sssCamDist );

        vec3 sssLight = uSssColor * ( ( sssBack + sssWrap ) * uSssIntensity * sssFade );
        reflectedLight.directDiffuse += sssLight * ( diffuseColor.rgb * 0.85 + vec3( 0.15 ) );
      }
      `)},n.needsUpdate=!0}let $i=null,Zi=null,Qi=null,Ar=null,Cr=null;function n_(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function tt(n){return n<0?0:n>1?1:n}function Kn(n,e,t){const i=tt((t-n)/(e-n));return i*i*(3-2*i)}function rc(n,e,t,i){const r=(n%t+t)%t,s=(e%t+t)%t;let o=r*374761393+s*668265263+i*1442695041|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Jn(n,e,t,i){const r=n*t,s=e*t,o=Math.floor(r),a=Math.floor(s),l=r-o,c=s-a,u=l*l*(3-2*l),d=c*c*(3-2*c),f=rc(o,a,t,i),p=rc(o+1,a,t,i),g=rc(o,a+1,t,i),x=rc(o+1,a+1,t,i),m=f+(p-f)*u,h=g+(x-g)*u;return m+(h-m)*d}function Ni(n,e,t,i,r){const s=new Xr(n,e,t,Ot,Nn);return s.wrapS=r?pn:dn,s.wrapT=r?pn:dn,s.minFilter=oi,s.magFilter=It,s.generateMipmaps=!0,s.colorSpace=i?mt:$t,s.anisotropy=4,s.needsUpdate=!0,s}function bu(n,e,t,i,r){const s=new Uint8Array(e*t*4),o=(a,l)=>{let c=a,u=l;return r?(c=(c%e+e)%e,u=(u%t+t)%t):(c=Math.max(0,Math.min(e-1,c)),u=Math.max(0,Math.min(t-1,u))),n[u*e+c]};for(let a=0;a<t;a++)for(let l=0;l<e;l++){const c=(o(l+1,a)-o(l-1,a))*i,u=(o(l,a+1)-o(l,a-1))*i;let d=-c,f=-u,p=1;const g=1/Math.sqrt(d*d+f*f+p*p);d*=g,f*=g,p*=g;const x=(a*e+l)*4;s[x]=Math.min(255,Math.max(0,Math.round((d*.5+.5)*255))),s[x+1]=Math.min(255,Math.max(0,Math.round((f*.5+.5)*255))),s[x+2]=Math.min(255,Math.max(0,Math.round((p*.5+.5)*255))),s[x+3]=255}return Ni(s,e,t,!1,r)}function IR(){if($i)return $i;const n=256,e=512,t=new Uint8Array(n*e*4),i=new Uint8Array(n*e*4),r=new Float32Array(n*e);for(let s=0;s<e;s++){const o=s/(e-1);for(let a=0;a<n;a++){const l=a/(n-1),c=(l-.5)*2,u=Jn(l,o,6,11),d=Jn(l,o,20,29),f=Math.sin(o*14+u*2)*.08*Kn(.12,.35,o)*(1-Kn(.4,.5,o)*.5),p=Math.abs(c-f),g=o<.08?.06:0,x=Math.exp(-Math.pow((o-.1)/.036,2))*.15,h=Kn(.08,.24,o)*Math.pow(Math.max(0,1-(o-.18)/.82),.72)*.42,v=o>.14?(Math.sin(o*76+u*3.5)*.042+(d-.5)*.055)*Kn(.14,.26,o)*(1-o*.55):0,_=Math.max(g,x,h+v)-p,S=Kn(-.02,.032,_),b=Math.exp(-Math.pow(p/.045,2))*(1-o*.72),w=Math.sin(p*26+u*2.2)*.22,P=Math.sin(o*64+p*10+u*4)*.45+Math.sin(o*124-p*14+d*3.2)*.22+w,M=tt(_*3.2),E=tt(.36+b*.34+P*.22*M*Kn(.11,.22,o)+(u-.5)*.14+(x>.05?Math.sqrt(Math.max(0,1-Math.pow(p/x,2)))*.32:0));r[s*n+a]=E;const U=Kn(.18,0,_)*(o>.15?1:0),O=.84+.22*u+.12*(d-.5),j=tt((.72+.22*U+.06*b)*O),I=tt((.76+.18*U+.04*P)*O),k=tt((.34+.1*U)*O),q=(s*n+a)*4;t[q]=Math.round(j*255),t[q+1]=Math.round(I*255),t[q+2]=Math.round(k*255),t[q+3]=Math.round(S*255);const K=tt(.42+(1-M)*.22+b*.25+d*.14),B=Math.round(K*255);i[q]=B,i[q+1]=B,i[q+2]=B,i[q+3]=255}}return $i={map:Ni(t,n,e,!0,!1),normalMap:bu(r,n,e,3.6,!1),roughnessMap:Ni(i,n,e,!1,!1)},$i}function sc(n,e,t,i,r,s,o,a,l,c){const u=Math.max(a,l)+1.5,d=Math.max(0,Math.floor(Math.min(i,s)-u)),f=Math.min(e-1,Math.ceil(Math.max(i,s)+u)),p=Math.max(0,Math.floor(Math.min(r,o)-u)),g=Math.min(t-1,Math.ceil(Math.max(r,o)+u)),x=s-i,m=o-r,h=x*x+m*m+1e-6;for(let v=p;v<=g;v++)for(let y=d;y<=f;y++){const _=tt(((y-i)*x+(v-r)*m)/h),S=i+x*_,b=r+m*_,w=a+(l-a)*_,P=Math.hypot(y-S,v-b);if(P<=w+1){const M=P<w?Math.sqrt(Math.max(0,1-P/w*(P/w))):0,E=tt(w+.85-P),U=Math.max(M*c,E*.12*c),O=v*e+y;U>n[O]&&(n[O]=U)}}}function NR(){if(Zi)return Zi;const n=512,e=512,t=new Float32Array(n*e),i=n_(2081797033),r=[],s=(l,c,u,d,f,p)=>{const g=(i()-.5)*.24,x=l+Math.cos(u+g*.5)*(d*.52),m=c+Math.sin(u+g*.5)*(d*.52),h=x+Math.cos(u+g)*(d*.52),v=m+Math.sin(u+g)*(d*.52),y=tt(.45+(6-p)*.095);if(sc(t,n,e,l,c,x,m,f,f*.84,y),sc(t,n,e,x,m,h,v,f*.84,f*.68,y),p>=2&&r.push({x:h,y:v,gen:p}),p<=0)return;const _=.26+(6-p)*.045+i()*.14,S=.72+i()*.13;s(h,v,u+g-_,d*S,Math.max(1.25,f*.66),p-1),s(h,v,u+g+_,d*S,Math.max(1.25,f*.66),p-1),p>=4&&i()>.45&&s(x,m,u+(i()>.5?.52:-.52),d*.58,Math.max(1.25,f*.55),p-2)};sc(t,n,e,n*.5,16,n*.5,64,13.5,10.5,1),s(n*.5,58,Math.PI*.5-.56,86,8.2,5),s(n*.5,58,Math.PI*.5+.04,96,9.2,5),s(n*.5,58,Math.PI*.5+.58,84,8.2,5);for(let l=0;l<r.length;l++){const c=r[l];for(let u=l+1;u<r.length;u++){const d=r[u],f=Math.hypot(c.x-d.x,c.y-d.y);f>8&&f<32&&i()<.22&&sc(t,n,e,c.x,c.y,d.x,d.y,1.15,1.15,.48)}}const o=new Uint8Array(n*e*4),a=new Uint8Array(n*e*4);for(let l=0;l<e;l++){const c=l/(e-1);for(let u=0;u<n;u++){const d=u/(n-1),f=l*n+u,p=t[f],g=Jn(d,c,56,73),x=Jn(d,c,14,41),m=Kn(.08,.34,p),h=tt(p+(m>.2?(g-.4)*.24:0));t[f]=h;const v=Kn(.2,.92,c)*.22+(g>.72?.16:0),y=.72+x*.3+v,_=f*4;o[_]=Math.min(255,Math.round(tt(.86*y)*255)),o[_+1]=Math.min(255,Math.round(tt(.76*y)*255)),o[_+2]=Math.min(255,Math.round(tt(.78*y)*255)),o[_+3]=Math.round(m*255);const S=Math.round(tt(.58+g*.3)*255);a[_]=S,a[_+1]=S,a[_+2]=S,a[_+3]=255}}return Zi={map:Ni(o,n,e,!0,!1),normalMap:bu(t,n,e,3.8,!1),roughnessMap:Ni(a,n,e,!1,!1)},Zi}function DR(){if(Qi)return Qi;const n=256,e=14,t=n_(833938161),i=new Float32Array(e*e),r=new Float32Array(e*e);for(let l=0;l<e*e;l++)i[l]=.15+t()*.7,r[l]=.15+t()*.7;const s=new Float32Array(n*n),o=new Uint8Array(n*n*4),a=new Uint8Array(n*n*4);for(let l=0;l<n;l++){const c=l/n,u=c*e,d=Math.floor(u);for(let f=0;f<n;f++){const p=f/n,g=p*e,x=Math.floor(g);let m=1e9;for(let M=-1;M<=1;M++){const E=d+M,U=(E%e+e)%e;for(let O=-1;O<=1;O++){const j=x+O,I=(j%e+e)%e,k=U*e+I,q=Math.hypot(j+i[k]-g,E+r[k]-u);q<m&&(m=q)}}const h=Math.exp(-Math.pow((m-.22)/.09,2)),v=Kn(.05,.18,m),y=Jn(p,c,32,17),_=Jn(p,c,6,5),S=tt(.32+h*.48-(1-v)*.28+(y-.5)*.16);s[l*n+f]=S;const b=tt(.76+h*.28-(1-v)*.22+(_-.5)*.16),w=(l*n+f)*4;o[w]=Math.round(tt(b*1.04)*255),o[w+1]=Math.round(tt(b*.98)*255),o[w+2]=Math.round(tt(b*.94)*255),o[w+3]=255;const P=Math.round(tt(.7+(1-h)*.2+y*.08)*255);a[w]=P,a[w+1]=P,a[w+2]=P,a[w+3]=255}}return Qi={map:Ni(o,n,n,!0,!0),normalMap:bu(s,n,n,3.2,!0),roughnessMap:Ni(a,n,n,!1,!0)},Qi}function FR(){if(Ar)return Ar;const n=512,e=Math.PI*2,t=new Uint8Array(n*n*4),i=new Uint8Array(n*n*4);for(let r=0;r<n;r++){const s=r/n;for(let o=0;o<n;o++){const a=o/n,l=Jn(a,s,4,19)*2-1,c=Jn(a,s,4,37)*2-1,u=Jn(a,s,9,53)*2-1,d=Jn(a,s,9,61)*2-1,f=a+l*.16+u*.045,p=s+c*.16+d*.045,g=Math.sin(e*(f*7+p*5)),x=1-Math.abs(g),m=Math.pow(tt(x),.72),h=Math.sin(e*((f*5-p*7)*8))*.5+.5,v=Jn(a,s,36,97),y=tt(m*.8+h*.12*m+v*.08),_=Kn(.08,.78,m),S=tt(.94-m*.28+v*.08),b=tt(.46+_*.56+(h-.5)*.1*_),w=tt(.44+_*.54+(h-.5)*.09*_),P=tt(.4+_*.44),M=(r*n+o)*4;t[M]=Math.round(b*255),t[M+1]=Math.round(w*255),t[M+2]=Math.round(P*255),t[M+3]=255,i[M]=Math.round(y*255),i[M+1]=Math.round(S*255),i[M+2]=Math.round(_*255),i[M+3]=255}}return Ar={albedoMap:Ni(t,n,n,!0,!0),heightRoughMap:Ni(i,n,n,!1,!0)},Ar}function UR(){if(Cr)return Cr;const n=128,e=256,t=new Uint8Array(n*e*4),i=new Float32Array(n*e);for(let r=0;r<e;r++){const s=r/(e-1);for(let o=0;o<n;o++){const a=o/(n-1),l=Math.abs((a-.5)*2),c=(Jn(a,s,8,83)-.5)*.06,u=Math.max(0,(1-Math.pow(s,1.8))*.56+c),d=Kn(-.03,.05,u-l),f=Math.sin(a*Math.PI*12)*.5+.5,p=Math.exp(-Math.pow(l/.1,2));i[r*n+o]=tt(.35+p*.35+f*.22);const g=.48+s*.54+p*.1,x=(r*n+o)*4;t[x]=Math.round(tt(.42*g)*255),t[x+1]=Math.round(tt(.68*g)*255),t[x+2]=Math.round(tt(.52*g)*255),t[x+3]=Math.round(d*255)}}return Cr={map:Ni(t,n,e,!0,!1),normalMap:bu(i,n,e,2.4,!1)},Cr}function kR(){$i&&($i.map.dispose(),$i.normalMap.dispose(),$i.roughnessMap.dispose(),$i=null),Zi&&(Zi.map.dispose(),Zi.normalMap.dispose(),Zi.roughnessMap.dispose(),Zi=null),Qi&&(Qi.map.dispose(),Qi.normalMap.dispose(),Qi.roughnessMap.dispose(),Qi=null),Ar&&(Ar.albedoMap.dispose(),Ar.heightRoughMap.dispose(),Ar=null),Cr&&(Cr.map.dispose(),Cr.normalMap.dispose(),Cr=null)}const OR=42,Xh=14,BR=36,zR=55,VR=65,HR=450,qh=24,oc=-41,rt=32,ha=260;function Xs(n){let e=n>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,1|e);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}function gr(n,e,t,i){let r=n*374761393+e*668265263+t*2147483647+i*1442695041|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function V0(n,e,t,i){const r=Math.floor(n),s=Math.floor(e),o=Math.floor(t),a=n-r,l=e-s,c=t-o,u=a*a*(3-2*a),d=l*l*(3-2*l),f=c*c*(3-2*c),p=(b,w,P)=>b+(w-b)*P,g=gr(r,s,o,i),x=gr(r+1,s,o,i),m=gr(r,s+1,o,i),h=gr(r+1,s+1,o,i),v=gr(r,s,o+1,i),y=gr(r+1,s,o+1,i),_=gr(r,s+1,o+1,i),S=gr(r+1,s+1,o+1,i);return p(p(p(g,x,u),p(m,h,u),d),p(p(v,y,u),p(_,S,u),d),f)}class da{positions=[];uvs=[];colors=[];indices=[];get vertexCount(){return this.positions.length/3}addVertex(e,t,i,r,s,o,a,l){const c=this.vertexCount;return this.positions.push(e,t,i),this.uvs.push(r,s),this.colors.push(o,a,l),c}addQuad(e,t,i,r){this.indices.push(e,t,i),this.indices.push(t,r,i)}addCurvedTube(e,t,i,r,s,o,a){const l=[],c=new C(0,1,0),u=new C(1,0,0),d=new C,f=new C,p=new C,g=new ee;let x=0;for(let m=0;m<e.length;m++){const h=e[m];m>0&&(x+=h.distanceTo(e[m-1])),m===0?d.subVectors(e[1],e[0]).normalize():m===e.length-1?d.subVectors(e[m],e[m-1]).normalize():d.subVectors(e[m+1],e[m-1]).normalize();const v=Math.abs(d.y)>.92?u:c;f.crossVectors(d,v).normalize(),p.crossVectors(f,d).normalize();const y=m/Math.max(1,e.length-1);g.copy(r).lerp(s,y);const _=t[m],S=[];for(let b=0;b<=i;b++){const w=b/i,P=w*Math.PI*2,M=Math.cos(P),E=Math.sin(P),U=f.x*M+p.x*E,O=f.y*M+p.y*E,j=f.z*M+p.z*E,I=o==="opaqueCenter"?.5:w,k=o==="opaqueCenter"?.45:x*.28;S.push(this.addVertex(h.x+U*_,h.y+O*_,h.z+j*_,I,k,g.r,g.g,g.b))}l.push(S)}for(let m=0;m<l.length-1;m++){const h=l[m],v=l[m+1];for(let y=0;y<i;y++)this.addQuad(h[y],h[y+1],v[y],v[y+1])}if(a&&e.length>=2){const m=e[e.length-1],h=t[t.length-1],v=s.clone().multiplyScalar(1.08),y=this.addVertex(m.x+d.x*h*.85,m.y+d.y*h*.85,m.z+d.z*h*.85,.5,o==="opaqueCenter"?.45:x*.28+.1,Math.min(1.25,v.r),Math.min(1.25,v.g),Math.min(1.25,v.b)),_=l[l.length-1];for(let S=0;S<i;S++)this.indices.push(_[S],_[S+1],y)}}addBulb(e,t,i){const o=[];for(let a=0;a<=4;a++){const l=a/4*Math.PI,c=Math.sin(l),u=Math.cos(l),d=[];for(let f=0;f<=6;f++){const p=f/6*Math.PI*2,g=e.x+Math.cos(p)*c*t,x=e.y+u*t*1.2,m=e.z+Math.sin(p)*c*t;d.push(this.addVertex(g,x,m,.5,.1,i.r,i.g,i.b))}o.push(d)}for(let a=0;a<4;a++)for(let l=0;l<6;l++)this.addQuad(o[a][l],o[a][l+1],o[a+1][l],o[a+1][l+1])}build(){const e=new Ht;return e.setAttribute("position",new ft(this.positions,3)),e.setAttribute("uv",new ft(this.uvs,2)),e.setAttribute("color",new ft(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}}class GR{constructor(e){this.scene=e,this.group=new Mn,this.group.name="reefFloraGroup";const t=Xs(524123025),i=[];for(let r=0;r<20;r++){const s=r/20*Math.PI*2+(t()-.5)*.25,o=34+t()*165;i.push({x:Math.cos(s)*o,z:Math.sin(s)*o})}this.layers.push(...this.createGiantKelpLayers(t)),this.layers.push(...this.createStaghornCoralLayers(t,i)),this.layers.push(...this.createSeaFanLayers(t,i)),this.layers.push(...this.createBrainCoralLayers(t,i)),this.layers.push(this.createSeagrassLayer(t));for(const r of this.layers)this.group.add(r.mesh);this.createContactAoLayer(),this.scene.add(this.group)}group;layers=[];uFloraTime={value:0};uBiolumAmount={value:0};contactAoMesh=null;contactAoTexture=null;contactAoPlacements=[];createContactAoLayer(){for(const a of this.layers){const l=a.mesh.name;if(l==="seagrassMeadowLayer")continue;const c=l.startsWith("brainCoral")?8.8:l.startsWith("staghorn")?6.8:l.startsWith("gorgonian")?5.6:4.2;for(const u of a.placements)this.contactAoPlacements.push({x:u.x,z:u.z,radius:c*Math.max(u.sx,u.sz)})}if(this.contactAoPlacements.length===0)return;const e=128,t=new Uint8Array(e*e*4);for(let a=0;a<e;a++){const l=a/(e-1)*2-1;for(let c=0;c<e;c++){const u=c/(e-1)*2-1,d=Math.hypot(u,l),f=d<1?Math.exp(-d*d*3.8)*(1-d*d):0,p=(a*e+c)*4;t[p]=6,t[p+1]=10,t[p+2]=12,t[p+3]=Math.round(f*210)}}const i=new Xr(t,e,e,Ot,Nn);i.colorSpace=$t,i.minFilter=It,i.magFilter=It,i.needsUpdate=!0,this.contactAoTexture=i;const r=new Vr(1,1,1,1);r.rotateX(-Math.PI/2);const s=new vi({map:i,transparent:!0,depthWrite:!1,opacity:.56,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});this.contactAoMesh=new tu(r,s,this.contactAoPlacements.length),this.contactAoMesh.name="reefContactAoLayer",this.contactAoMesh.frustumCulled=!1;const o=new ct;for(let a=0;a<this.contactAoPlacements.length;a++){const l=this.contactAoPlacements[a];o.position.set(l.x,oc+.16,l.z),o.rotation.set(0,0,0),o.scale.set(l.radius,1,l.radius),o.updateMatrix(),this.contactAoMesh.setMatrixAt(a,o.matrix)}this.contactAoMesh.instanceMatrix.needsUpdate=!0,this.group.add(this.contactAoMesh)}applyLayerSway(e,t,i){const r=this.uFloraTime;e.customProgramCacheKey=()=>t,e.onBeforeCompile=s=>{s.uniforms.uFloraTime=r,s.vertexShader=s.vertexShader.replace("#include <common>",`
        #include <common>
        uniform float uFloraTime;
        `),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",i)}}buildInstancedLayer(e,t,i,r,s,o,a,l){const c=new tu(t,i,r.length);c.name=e,c.frustumCulled=!1,c.castShadow=!1,c.receiveShadow=!1;const u=new ct,d=new ee;for(let f=0;f<r.length;f++){const p=r[f];u.position.set(p.x,oc-p.sinkY,p.z),u.rotation.set(p.rx,p.ry,p.rz),u.scale.set(p.sx,p.sy,p.sz),u.updateMatrix(),c.setMatrixAt(f,u.matrix);const g=s[Math.floor(o()*s.length)],x=a+o()*l;d.copy(g).multiplyScalar(x),c.setColorAt(f,d)}return c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),{mesh:c,geometry:t,material:i,placements:r}}buildVerticalRibbonKelpGeometry(e){const t=Xs(e),i=new da,r=.35,s=Math.cos(r),o=Math.sin(r),a=80,l=22;for(let f=0;f<2;f++){const p=[],g=[],x=f*Math.PI;for(let m=0;m<=l;m++){const h=m/l,v=h*a,y=h*h*12,_=(.42+.16*Math.sin(h*Math.PI))*(1-h*.65),S=h*Math.PI*4.5+x;p.push(new C(y*s+Math.cos(S)*_,v,y*o+Math.sin(S)*_)),g.push(Pt.lerp(.22,.08,Math.pow(h,.85)))}i.addCurvedTube(p,g,5,new ee(.55,.52,.3),new ee(1.05,.98,.64),"opaqueCenter",!0)}const c=4,u=2,d=22;for(let f=0;f<c;f++){const p=f/c*Math.PI*2+(t()-.5)*.4,g=.3+t()*1,x=Math.cos(p)*g,m=Math.sin(p)*g,h=55+t()*29,v=3.8+t()*1.4,y=h*(.17+t()*.11),_=r+(t()-.5)*.45,S=Math.cos(_),b=Math.sin(_),w=(.8+t()*.8)*Math.PI*2*(f%2===0?1:-1),P=t()*Math.PI*2,M=t()*Math.PI*2,E=t()*Math.PI*2,U=1.4+t()*1.4,O=i.vertexCount;for(let I=0;I<=d;I++){const k=I/d,q=k*h,K=Math.pow(k,.9),B=(Math.sin(k*Math.PI*2.5+M)*U+Math.sin(k*Math.PI*5.2+E)*.45)*K,G=(Math.cos(k*Math.PI*2.2+E)*U*.85+Math.cos(k*Math.PI*4.8+M)*.4)*K,z=x+S*(k*k*y)+B,D=m+b*(k*k*y)+G,H=P+k*w,he=Math.cos(H),de=Math.sin(H),fe=Pt.lerp(.68,1.25,k);for(let ye=0;ye<=u;ye++){const Re=ye/u,Ae=(Re-.5)*v,Ce=Math.abs(Re-.5)*.36;i.addVertex(z+he*Ae,q+Ce,D+de*Ae,Re,k,fe,fe,fe)}}const j=u+1;for(let I=0;I<d;I++)for(let k=0;k<u;k++){const q=O+I*j+k;i.addQuad(q,q+1,q+j,q+j+1)}}return i.build()}buildVerticalColumnKelpGeometry(e){const t=Xs(e),i=new da,r=86,s=26,o=[],a=t()*Math.PI*2,l=t()*Math.PI*2,c=.35,u=Math.cos(c),d=Math.sin(c);for(let m=0;m<=s;m++){const h=m/s,v=h*r,y=Math.pow(h,1),_=h*h*15;o.push(new C(_*u+(Math.sin(h*3+a)*2.1+Math.sin(h*6.8+l)*.5)*y,v,_*d+(Math.cos(h*2.5+l)*1.9+Math.cos(h*6.2+a)*.45)*y))}for(let m=0;m<2;m++){const h=[],v=[],y=m*Math.PI;for(let _=0;_<=s;_++){const S=_/s,b=o[_],w=(.34+.14*Math.sin(S*Math.PI))*(1-S*.6),P=S*Math.PI*5+y;h.push(new C(b.x+Math.cos(P)*w,b.y,b.z+Math.sin(P)*w)),v.push(Pt.lerp(.24,.08,Math.pow(S,.85)))}i.addCurvedTube(h,v,5,new ee(.55,.52,.3),new ee(1.05,.98,.64),"opaqueCenter",!0)}const f=8,p=new ee(.82,.76,.42),g=2,x=10;for(let m=0;m<f;m++){const h=.06+m/Math.max(1,f-1)*.66,v=h*s,y=Math.min(s-1,Math.floor(v)),_=v-y,S=new C().lerpVectors(o[y],o[y+1],_),b=m*2.39996+(t()-.5)*.4,w=Math.cos(b),P=Math.sin(b);i.addBulb(new C(S.x+w*.3,S.y+.1,S.z+P*.3),.16+t()*.06,p);const E=(22+t()*10)*(.76+t()*.1),U=2.5+t()*2.5,O=2.8+t()*1,j=(t()-.5)*Math.PI*1.8,I=t()*Math.PI*2,k=t()*Math.PI*2,q=Pt.lerp(.68,1.25,h),K=i.vertexCount;for(let G=0;G<=x;G++){const z=G/x,D=Math.sin(z*Math.PI*.62)*U,H=Math.sin(z*Math.PI*2.4+k)*.9*z,he=S.x+w*D+u*(z*z*2.2)-P*H,de=S.z+P*D+d*(z*z*2.2)+w*H,fe=S.y+z*E,ye=I+z*j,Re=Math.cos(ye),Ae=Math.sin(ye),Ce=Pt.clamp(q+z*.16,.4,1.24);for(let it=0;it<=g;it++){const Fe=it/g,W=(Fe-.5)*O,jt=Math.abs(Fe-.5)*.25;i.addVertex(he+Re*W,fe+jt,de+Ae*W,Fe,z,Ce,Ce,Ce)}}const B=g+1;for(let G=0;G<x;G++)for(let z=0;z<g;z++){const D=K+G*B+z;i.addQuad(D,D+1,D+B,D+B+1)}}return i.build()}createGiantKelpLayers(e){const t=IR(),i=new An({color:16777215,map:t.map,normalMap:t.normalMap,normalScale:new me(.95,.95),roughnessMap:t.roughnessMap,roughness:.68,metalness:.04,envMapIntensity:.85,emissive:new ee(2042644),emissiveIntensity:.28,alphaTest:.42,transparent:!1,vertexColors:!0,side:Ct,fog:!0});this.applyLayerSway(i,"giantKelpSway",`
      #include <begin_vertex>
      {
        vec2 kelpOrigin = vec2(0.0);
        #ifdef USE_INSTANCING
          kelpOrigin = instanceMatrix[3].xz;
        #endif
        float hNorm = clamp(position.y / 86.0, 0.0, 1.0);
        float stalkMask = pow(hNorm, 1.25);
        float phase = kelpOrigin.x * 0.04 + kelpOrigin.y * 0.036;
        // Upward-traveling buoyant wave rolling smoothly from holdfast to canopy
        float waveMain = sin(uFloraTime * 0.72 - hNorm * 4.2 + phase);
        float waveCross = cos(uFloraTime * 0.56 - hNorm * 3.4 + phase * 1.3);
        float ripple = sin(uFloraTime * 1.5 - hNorm * 8.0 + phase * 1.9 + uv.x * 1.4) * 0.85;
        transformed.x += (waveMain * 4.8 + ripple * 0.7) * stalkMask;
        transformed.z += (waveCross * 3.6 + ripple * 0.9) * stalkMask;
      }
      `),jh(i,{color:9353354,intensity:.95,power:2.6}),Mr(i,{intensity:1.05,scale:.014,receiveHeroShadows:!0});const r=[];for(let l=0;l<Xh;l++){const c=l/Xh*Math.PI*2+(e()-.5)*.22,u=82+e()*155;r.push({x:Math.cos(c)*u,z:Math.sin(c)*u})}const s=[new ee(8357988),new ee(7177583),new ee(8882022),new ee(6193014)],o=[{name:"giantKelpVerticalRibbons",geom:this.buildVerticalRibbonKelpGeometry(78720387)},{name:"giantKelpVerticalPlume",geom:this.buildVerticalColumnKelpGeometry(149101173)}],a=.25;return o.map((l,c)=>{const u=c===0?i:i.clone(),d=[];for(let f=0;f<OR;f++){const p=r[(f+c*5)%Xh],g=e()*Math.PI*2,x=Math.sqrt(e())*28,m=.74+e()*.58,h=.85+e()*.42;d.push({x:p.x+Math.cos(g)*x,z:p.z+Math.sin(g)*x,sinkY:1.5,rx:(e()-.5)*.08,ry:a+(e()-.5)*1.1,rz:(e()-.5)*.08,sx:h,sy:m,sz:h})}return this.buildInstancedLayer(l.name,l.geom,u,d,s,e,.88,.28)})}buildFractalCoralGeometry(e,t){const i=Xs(e),r=new da,s=new ee(.46,.42,.4),o=new ee(1.22,1.18,1.12),a=t==="finger"?3:4,l=(d,f,p,g,x)=>{const h=[d.clone()],v=[g],y=d.clone(),_=f.clone().normalize(),S=t==="table"?.16:.34;for(let K=1;K<=3;K++){const B=K/3;_.x+=(i()-.5)*.28,_.z+=(i()-.5)*.28,_.y+=S*(x===1?1.4:.8),_.normalize(),y.addScaledVector(_,p/3),h.push(y.clone()),v.push(Pt.lerp(g,g*(x===a?.52:.72),B))}const b=(x-1)/a,w=x/a,P=s.clone().lerp(o,b),M=s.clone().lerp(o,w),E=x>=3?5:6;if(r.addCurvedTube(h,v,E,P,M,"tile",x===a),x>=a)return;const U=t==="table"?x===1?4:2:t==="bushy"?2:3,O=t==="table"?.92:t==="bushy"?.62:.42,j=Math.abs(_.y)>.9?new C(1,0,0):new C(0,1,0),I=new C().crossVectors(_,j).normalize(),k=new C().crossVectors(_,I).normalize(),q=i()*Math.PI*2;for(let K=0;K<U;K++){const B=q+K/U*Math.PI*2+(i()-.5)*.4,G=O*(.75+i()*.45),z=_.clone().multiplyScalar(Math.cos(G)).addScaledVector(I,Math.cos(B)*Math.sin(G)).addScaledVector(k,Math.sin(B)*Math.sin(G)).normalize(),D=p*(t==="table"?.74:.78)*(.85+i()*.3),H=Math.max(.14,v[v.length-1]*.86);l(y,z,D,H,x+1)}},c=t==="table"?2.4:t==="bushy"?3.2:2.1,u=t==="table"?.95:t==="bushy"?.82:.9;return l(new C(0,0,0),new C(0,1,0),c,u,1),r.build()}createStaghornCoralLayers(e,t){const i=DR(),r=new An({color:16777215,map:i.map,normalMap:i.normalMap,normalScale:new me(.9,.9),roughnessMap:i.roughnessMap,roughness:.86,metalness:.02,envMapIntensity:.42,vertexColors:!0,fog:!0});r.customProgramCacheKey=()=>"staghornBiolum";const s=this.uBiolumAmount,o=this.uFloraTime;r.onBeforeCompile=c=>{c.uniforms.uBiolumAmount=s,c.uniforms.uFloraTime=o,c.vertexShader=c.vertexShader.replace("#include <common>",`
        #include <common>
        varying float vCoralTip;
        `),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vCoralTip = clamp( position.y / 6.5, 0.0, 1.0 );
        `),c.fragmentShader=c.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float uBiolumAmount;
        uniform float uFloraTime;
        varying float vCoralTip;
        `),c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        if ( uBiolumAmount > 0.01 ) {
          float tipMask = smoothstep( 0.42, 0.98, vCoralTip );
          float pulse = 0.78 + 0.22 * sin( uFloraTime * 1.4 + vCoralTip * 3.0 );
          totalEmissiveRadiance += vec3( 0.16, 0.95, 0.92 ) * ( tipMask * pulse * uBiolumAmount * 1.35 );
        }
        `)},Mr(r,{intensity:1.05,scale:.014,receiveHeroShadows:!0});const a=[new ee(7044226),new ee(8157814),new ee(6190715),new ee(7696245),new ee(6846837)];return[{name:"staghornTableCoral",seed:36216603,kind:"table"},{name:"staghornBushyCoral",seed:91466561,kind:"bushy"},{name:"staghornFingerCoral",seed:152980525,kind:"finger"}].map((c,u)=>{const d=this.buildFractalCoralGeometry(c.seed,c.kind),f=u===0?r:r.clone(),p=[];for(let g=0;g<BR;g++){const x=t[(g+u*6)%t.length],m=e()*Math.PI*2,h=3+Math.sqrt(e())*24,v=.78+e()*1.15;p.push({x:x.x+Math.cos(m)*h,z:x.z+Math.sin(m)*h,sinkY:.85*v,rx:(e()-.5)*.16,ry:e()*Math.PI*2,rz:(e()-.5)*.16,sx:v*(.9+e()*.25),sy:v*(.85+e()*.35),sz:v*(.9+e()*.25)})}return this.buildInstancedLayer(c.name,d,f,p,a,e,.78,.26)})}buildCuppedSeaFanGeometry(e){const t=Xs(e),i=5,r=13.5+t()*2.5,s=12.5+t()*2.5,o=1.6+t()*1.2,a=t()*Math.PI*2,l=new da;for(let u=0;u<=i;u++){const d=u/i;for(let f=0;f<=i;f++){const p=f/i,g=(p-.5)*2,x=g*r*.5,m=d*s,h=-g*g*o*Math.sin(d*Math.PI*.8)+Math.sin(g*3.5+a)*.55*d,v=Pt.lerp(.62,1.16,d);l.addVertex(x,m,h,p,d,v,v,v)}}const c=i+1;for(let u=0;u<i;u++)for(let d=0;d<i;d++){const f=u*c+d;l.addQuad(f,f+1,f+c,f+c+1)}return l.build()}createSeaFanLayers(e,t){const i=NR(),r=new An({color:16777215,map:i.map,normalMap:i.normalMap,normalScale:new me(1,1),roughnessMap:i.roughnessMap,roughness:.78,metalness:.04,envMapIntensity:.45,alphaTest:.42,transparent:!1,vertexColors:!0,side:Ct,fog:!0});this.applyLayerSway(r,"seaFanSway",`
      #include <begin_vertex>
      {
        vec2 fanOrigin = vec2(0.0);
        #ifdef USE_INSTANCING
          fanOrigin = instanceMatrix[3].xz;
        #endif
        float hNorm = clamp(uv.y, 0.0, 1.0);
        float flex = hNorm * hNorm;
        float phase = fanOrigin.x * 0.065 + fanOrigin.y * 0.085;
        transformed.z += sin(uFloraTime * 0.92 + phase) * 1.1 * flex;
        transformed.x += cos(uFloraTime * 0.72 + phase * 1.2) * 0.42 * flex;
      }
      `);{const a=r.onBeforeCompile,l=r.customProgramCacheKey,c=this.uBiolumAmount,u=this.uFloraTime;r.customProgramCacheKey=()=>`${l?l.call(r):""}|fanBiolum`,r.onBeforeCompile=(d,f)=>{a&&a.call(r,d,f),d.uniforms.uBiolumAmount=c,d.uniforms.uFloraTime=u,d.fragmentShader=d.fragmentShader.replace("#include <common>",`
          #include <common>
          uniform float uBiolumAmount;
          `),d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          if ( uBiolumAmount > 0.01 ) {
            float rimGlow = smoothstep( 0.25, 0.96, vMapUv.y );
            vec3 bioFan = mix( vec3( 0.95, 0.25, 0.62 ), vec3( 0.25, 0.85, 1.0 ), vMapUv.x );
            totalEmissiveRadiance += bioFan * ( rimGlow * uBiolumAmount * 0.85 );
          }
          `)}}jh(r,{color:7121080,intensity:.42,power:2.8}),Mr(r,{intensity:.85,scale:.014,receiveHeroShadows:!0});const s=[new ee(5926524),new ee(7236211),new ee(6845552),new ee(5533818)];return[4008593,9064911].map((a,l)=>{const c=this.buildCuppedSeaFanGeometry(a),u=l===0?r:r.clone(),d=[];for(let f=0;f<zR;f++){const p=t[(f+7+l*4)%t.length],g=e()*Math.PI*2,x=3+Math.sqrt(e())*21,m=.72+e()*.92;d.push({x:p.x+Math.cos(g)*x,z:p.z+Math.sin(g)*x,sinkY:.75*m,rx:(e()-.5)*.16,ry:e()*Math.PI*2,rz:(e()-.5)*.16,sx:m,sy:m*(.9+e()*.25),sz:m})}return this.buildInstancedLayer(`gorgonianSeaFanVariant${l}`,c,u,d,s,e,.82,.32)})}buildDisplacedBoulderGeometry(e){const t=new vp(3.4,2),i=t.getAttribute("position"),r=new Float32Array(i.count*3);for(let s=0;s<i.count;s++){const o=i.getX(s),a=i.getY(s),l=i.getZ(s),c=Math.sqrt(o*o+a*a+l*l)||1,u=o/c,d=a/c,f=l/c,p=V0(u*1.45+3.1,d*1.45+1.7,f*1.45+5.3,e)-.5,g=V0(u*3.8+7.2,d*3.8+2.4,f*3.8+9.1,e+17)-.5,x=1+p*.42+g*.16;let m=o*x,h=a*x,v=l*x;if(h<0){h*=.42;const _=1+h*.08;m*=_,v*=_}i.setXYZ(s,m,h+.9,v);const y=Pt.clamp(.58+Pt.clamp((d+1)*.5,0,1)*.52+p*.18,.42,1.16);r[s*3]=y,r[s*3+1]=y,r[s*3+2]=y}return t.setAttribute("color",new Tt(r,3)),t.computeVertexNormals(),t}createBrainCoralLayers(e,t){const i=FR(),r=new An({color:16777215,vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.36,fog:!0});r.customProgramCacheKey=()=>"triplanarCoral";const s=this.uBiolumAmount,o=this.uFloraTime;r.onBeforeCompile=c=>{c.uniforms.uTriAlbedoMap={value:i.albedoMap},c.uniforms.uTriHeightRoughMap={value:i.heightRoughMap},c.uniforms.uTriScale={value:.24},c.uniforms.uTriBumpScale={value:.18},c.uniforms.uBiolumAmount=s,c.uniforms.uFloraTime=o,c.vertexShader=c.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vTriPos;
        varying vec3 vTriNorm;
        `),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vTriPos = position;
        vTriNorm = normalize( normal );
        `),c.fragmentShader=c.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform sampler2D uTriAlbedoMap;
        uniform sampler2D uTriHeightRoughMap;
        uniform float uTriScale;
        uniform float uTriBumpScale;
        uniform float uBiolumAmount;
        uniform float uFloraTime;
        varying vec3 vTriPos;
        varying vec3 vTriNorm;

        vec3 triPerturbNormal( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
          vec3 vSigmaX = dFdx( surf_pos );
          vec3 vSigmaY = dFdy( surf_pos );
          vec3 R1 = cross( vSigmaY, surf_norm );
          vec3 R2 = cross( surf_norm, vSigmaX );
          float fDet = dot( vSigmaX, R1 ) * faceDirection;
          if ( abs( fDet ) < 1e-8 ) return surf_norm;
          vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
          return normalize( abs( fDet ) * surf_norm - vGrad );
        }
        `),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec3 triW = pow( abs( normalize( vTriNorm ) ), vec3( 4.0 ) );
        triW /= max( dot( triW, vec3( 1.0 ) ), 0.0001 );
        vec3 triP = vTriPos * uTriScale;
        vec3 triAlb =
          texture2D( uTriAlbedoMap, triP.zy ).rgb * triW.x +
          texture2D( uTriAlbedoMap, triP.xz ).rgb * triW.y +
          texture2D( uTriAlbedoMap, triP.xy ).rgb * triW.z;
        vec3 triHR =
          texture2D( uTriHeightRoughMap, triP.zy ).rgb * triW.x +
          texture2D( uTriHeightRoughMap, triP.xz ).rgb * triW.y +
          texture2D( uTriHeightRoughMap, triP.xy ).rgb * triW.z;
        diffuseColor.rgb *= triAlb * mix( 0.62, 1.08, triHR.b );
        `),c.fragmentShader=c.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor *= clamp( triHR.g, 0.55, 1.0 );
        `),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        {
          float triH = triHR.r * uTriBumpScale;
          vec2 triDeriv = vec2( dFdx( triH ), dFdy( triH ) );
          normal = triPerturbNormal( -vViewPosition, normal, triDeriv, faceDirection );
        }
        `),c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        if ( uBiolumAmount > 0.01 ) {
          float valleyGlow = pow( 1.0 - clamp( triHR.b, 0.0, 1.0 ), 1.6 );
          float pulse = 0.72 + 0.28 * sin( uFloraTime * 1.15 + vTriPos.x * 0.6 );
          totalEmissiveRadiance += vec3( 0.08, 0.92, 0.78 ) * ( valleyGlow * pulse * uBiolumAmount * 1.15 );
        }
        `)},Mr(r,{intensity:1.1,scale:.014,receiveHeroShadows:!0});const a=[new ee(6583160),new ee(7501940),new ee(5926005),new ee(7107192)];return[6406943,10187492].map((c,u)=>{const d=this.buildDisplacedBoulderGeometry(c),f=u===0?r:r.clone(),p=[];for(let g=0;g<VR;g++){const x=t[(g+3+u*5)%t.length],m=e()*Math.PI*2,h=Math.sqrt(e())*32;let v=x.x+Math.cos(m)*h,y=x.z+Math.sin(m)*h;const _=Math.hypot(v,y);if(_<24){const M=24/Math.max(_,.001);v*=M,y*=M}const S=e()>.62,b=S?1.35+e()*1.4:.72+e()*1.18,w=S?.52+e()*.42:.68+e()*1.12,P=S?1.25+e()*1.35:.72+e()*1.18;p.push({x:v,z:y,sinkY:.9*w,rx:(e()-.5)*.14,ry:e()*Math.PI*2,rz:(e()-.5)*.14,sx:b,sy:w,sz:P})}return this.buildInstancedLayer(`brainCoralVariant${u}`,d,f,p,a,e,.78,.34)})}createSeagrassLayer(e){const t=UR(),i=new da,r=Xs(26094428),s=5,o=4;for(let f=0;f<s;f++){const p=.3+(r()-.5)*1.4,g=Math.cos(p),x=Math.sin(p),m=-x,h=g,v=8.5+r()*6.5,y=.45+r()*.23,_=2.4+r()*2.8,S=(r()-.5)*1.4,b=(r()-.5)*1.4,w=i.vertexCount;for(let P=0;P<=o;P++){const M=P/o,E=M*v,U=M*M*_,O=Pt.lerp(.42,1.12,M),j=S+g*U,I=b+x*U;i.addVertex(j-m*y*.5,E,I-h*y*.5,0,M,O,O,O),i.addVertex(j+m*y*.5,E,I+h*y*.5,1,M,O,O,O)}for(let P=0;P<o;P++){const M=w+P*2;i.addQuad(M,M+1,M+2,M+3)}}const a=i.build(),l=new An({color:16777215,map:t.map,normalMap:t.normalMap,normalScale:new me(.75,.75),roughness:.76,metalness:.02,envMapIntensity:.4,alphaTest:.42,transparent:!1,vertexColors:!0,side:Ct,fog:!0});this.applyLayerSway(l,"seagrassSway",`
      #include <begin_vertex>
      {
        vec2 grassOrigin = vec2(0.0);
        #ifdef USE_INSTANCING
          grassOrigin = instanceMatrix[3].xz;
        #endif
        float hNorm = clamp(uv.y, 0.0, 1.0);
        float bend = hNorm * hNorm;
        float surgePhase = grassOrigin.x * 0.075 + grassOrigin.y * 0.06;
        transformed.x += (sin(uFloraTime * 1.25 + surgePhase) * 1.55 +
                          sin(uFloraTime * 2.4 + surgePhase * 1.9) * 0.35) * bend;
        transformed.z += (cos(uFloraTime * 1.02 + surgePhase * 1.2) * 1.2 +
                          cos(uFloraTime * 2.1 + surgePhase * 1.5) * 0.25) * bend;
      }
      `),jh(l,{color:5410708,intensity:.35,power:3}),Mr(l,{intensity:.8,scale:.014,receiveHeroShadows:!0});const c=[];for(let f=0;f<qh;f++){const p=f/qh*Math.PI*2+(e()-.5)*.3,g=28+e()*185;c.push({x:Math.cos(p)*g,z:Math.sin(p)*g})}const u=[];for(let f=0;f<HR;f++){const p=c[f%qh],g=e()*Math.PI*2,x=Math.sqrt(e())*24;let m=p.x+Math.cos(g)*x,h=p.z+Math.sin(g)*x;const v=Math.hypot(m,h);if(v<26){const _=26/Math.max(v,.001);m*=_,h*=_}const y=.65+e()*.82;u.push({x:m,z:h,sinkY:.75,rx:(e()-.5)*.14,ry:e()*Math.PI*2,rz:(e()-.5)*.14,sx:y,sy:y*(.82+e()*.52),sz:y})}const d=[new ee(3692376),new ee(4152922),new ee(3428180),new ee(4612442)];return this.buildInstancedLayer("seagrassMeadowLayer",a,l,u,d,e,.74,.42)}alignToTerrain(e){e.updateMatrixWorld(!0);const t=new Float32Array(rt*rt),i=new Uint16Array(rt*rt);t.fill(-1e9);const r=[];let s=0;if(e.traverse(x=>{if(x instanceof Ke){const m=x.geometry.getAttribute("position");m&&(r.push(x),s+=m.count)}}),r.length===0||s===0)return;const o=Math.max(1,Math.floor(s/4500)),a=new C,l=ha*2;for(const x of r){const m=x.geometry.getAttribute("position"),h=x.matrixWorld;for(let v=0;v<m.count;v+=o){a.fromBufferAttribute(m,v).applyMatrix4(h);const y=Math.floor((a.x+ha)/l*rt),_=Math.floor((a.z+ha)/l*rt);if(y<0||y>=rt||_<0||_>=rt)continue;const S=_*rt+y;a.y>t[S]&&(t[S]=a.y),i[S]++}}const c=new Float32Array(rt*rt),u=new Uint8Array(rt*rt);for(let x=0;x<c.length;x++)i[x]>0?(c[x]=t[x],u[x]=1):c[x]=oc;const d=new Float32Array(c.length),f=new Uint8Array(u.length);for(let x=0;x<4;x++){d.set(c),f.set(u);for(let m=0;m<rt;m++)for(let h=0;h<rt;h++){const v=m*rt+h;if(u[v])continue;let y=0,_=0;for(let S=-1;S<=1;S++){const b=m+S;if(!(b<0||b>=rt))for(let w=-1;w<=1;w++){const P=h+w;if(P<0||P>=rt)continue;const M=b*rt+P;u[M]&&(y+=c[M],_++)}}_>0&&(d[v]=y/_,f[v]=1)}c.set(d),u.set(f)}const p=(x,m)=>{const h=(x+ha)/l*(rt-1),v=(m+ha)/l*(rt-1);if(h<0||h>rt-1||v<0||v>rt-1)return oc;const y=Math.floor(h),_=Math.floor(v),S=Math.min(y+1,rt-1),b=Math.min(_+1,rt-1),w=h-y,P=v-_,M=c[_*rt+y],E=c[_*rt+S],U=c[b*rt+y],O=c[b*rt+S],j=M+(E-M)*w,I=U+(O-U)*w;return j+(I-j)*P},g=new ct;for(const x of this.layers){const{mesh:m,placements:h}=x;for(let v=0;v<h.length;v++){const y=h[v],_=p(y.x,y.z);g.position.set(y.x,_-y.sinkY,y.z),g.rotation.set(y.rx,y.ry,y.rz),g.scale.set(y.sx,y.sy,y.sz),g.updateMatrix(),m.setMatrixAt(v,g.matrix)}m.instanceMatrix.needsUpdate=!0}if(this.contactAoMesh){for(let x=0;x<this.contactAoPlacements.length;x++){const m=this.contactAoPlacements[x],h=p(m.x,m.z);g.position.set(m.x,h+.16,m.z),g.rotation.set(0,0,0),g.scale.set(m.radius,1,m.radius),g.updateMatrix(),this.contactAoMesh.setMatrixAt(x,g.matrix)}this.contactAoMesh.instanceMatrix.needsUpdate=!0}}setContactAoVisible(e){this.contactAoMesh&&(this.contactAoMesh.visible=e)}setBioluminescence(e){this.uBiolumAmount.value=e?1:0}update(e){this.uFloraTime.value+=e}setVisible(e){this.group.visible=e}dispose(){this.scene.remove(this.group);for(const e of this.layers)e.geometry.dispose(),e.material.dispose();this.layers=[],this.contactAoMesh&&(this.contactAoMesh.geometry.dispose(),this.contactAoMesh.material instanceof ni&&this.contactAoMesh.material.dispose(),this.contactAoMesh=null),this.contactAoTexture&&(this.contactAoTexture.dispose(),this.contactAoTexture=null),kR()}}class WR{constructor(e){this.scene=e,this.group=new Mn,this.group.name="jellyfishBloomGroup",this.bellGeometry=this.createUmbrellaBellGeometry(),this.tentaclesGeometry=this.createGossamerTentaclesGeometry(),this.spawnBloom(),this.scene.add(this.group)}group;jellyfish=[];bellGeometry;tentaclesGeometry;elapsedTime=0;createUmbrellaBellGeometry(){const i=[],r=[],s=[];for(let l=0;l<=20;l++){const c=l/20,u=c*Math.PI*.62,d=Math.sin(u)*2.85,f=Math.pow(Math.max(0,c-.72)/.28,2)*.34,p=Math.max(0,d-f),g=Math.cos(u)*2.05+.45;for(let x=0;x<=36;x++){const m=x/36,h=m*Math.PI*2,v=Math.sin(h*8)*.045*Math.pow(c,3);i.push(Math.cos(h)*(p+v),g-v*.5,Math.sin(h)*(p+v)),r.push(m,c)}}const o=36+1;for(let l=0;l<20;l++)for(let c=0;c<36;c++){const u=l*o+c;s.push(u,u+o,u+1),s.push(u+1,u+o,u+o+1)}const a=new Ht;return a.setAttribute("position",new ft(i,3)),a.setAttribute("uv",new ft(r,2)),a.setIndex(s),a.computeVertexNormals(),a}createBellMaterial(e,t,i,r){return new xt({transparent:!0,depthWrite:!1,side:Ct,fog:!0,uniforms:xi.merge([le.fog,{uPulsePhase:e,uBiolumAmount:t,uGonadDay:{value:i.clone()},uGonadNight:{value:r.clone()},uSunDir:{value:new C(50,200,50).normalize()}}]),vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        uniform float uPulsePhase;
        varying vec2 vBellUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vBellUv = uv;
          vec3 pos = position;
          // Peristaltic traveling swimming contraction rippling down from dome to rim
          float flex = pow( uv.y, 1.75 );
          float wave = sin( uPulsePhase - uv.y * 2.2 );
          float radialScale = 1.0 - wave * 0.20 * flex;
          pos.x *= radialScale;
          pos.z *= radialScale;
          pos.y += wave * 0.24 * flex;
          float lipCurl = smoothstep( 0.65, 1.0, uv.y ) * max( 0.0, wave ) * 0.22;
          pos.xz *= ( 1.0 - lipCurl );

          vec4 worldPosition = modelMatrix * vec4( pos, 1.0 );
          vWorldPos = worldPosition.xyz;
          vWorldNormal = normalize( mat3( modelMatrix ) * normal );

          vec4 mvPosition = viewMatrix * worldPosition;
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        uniform float uBiolumAmount;
        uniform vec3 uGonadDay;
        uniform vec3 uGonadNight;
        uniform vec3 uSunDir;
        varying vec2 vBellUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 jN = normalize( vWorldNormal );
          if ( !gl_FrontFacing ) jN = -jN;
          vec3 jV = normalize( cameraPosition - vWorldPos );
          float ndotv = clamp( abs( dot( jN, jV ) ), 0.0, 1.0 );
          float fresnel = pow( 1.0 - ndotv, 2.1 );

          // 16 delicate radial gastrovascular canals radiating from apex to rim
          float canals = pow( abs( cos( vBellUv.x * 3.14159265 * 16.0 ) ), 14.0 ) *
                         smoothstep( 0.14, 0.28, vBellUv.y ) *
                         ( 1.0 - smoothstep( 0.88, 1.0, vBellUv.y ) );

          // 4 translucent horseshoe gonad clover rings embedded inside upper dome
          float angle = vBellUv.x * 6.2831853;
          float cloverWave = cos( angle * 4.0 );
          float radialRing = exp( -pow( ( vBellUv.y - 0.33 ) / 0.082, 2.0 ) );
          float gonadShape = radialRing * smoothstep( -0.15, 0.55, cloverWave );
          float gonadEdge = abs( vBellUv.y - 0.33 - cloverWave * 0.035 );
          float horseshoe = exp( -pow( ( gonadEdge - 0.042 ) / 0.022, 2.0 ) ) *
                            smoothstep( -0.05, 0.45, cloverWave ) * 0.85;
          float gonadMask = clamp( max( gonadShape * 0.45, horseshoe ), 0.0, 1.0 );

          // Subtle soft wet gelatinous specular glint from overhead sun
          vec3 halfV = normalize( uSunDir + jV );
          float spec = pow( max( dot( jN, halfV ), 0.0 ), 24.0 ) * 0.38;

          vec3 bodyTint = mix( vec3( 0.68, 0.86, 0.94 ), vec3( 0.14, 0.48, 0.72 ), uBiolumAmount );
          vec3 rimCol = mix( vec3( 0.78, 0.92, 0.98 ), vec3( 0.28, 0.92, 1.0 ), uBiolumAmount );
          vec3 gonadCol = mix( uGonadDay, uGonadNight, uBiolumAmount );

          vec3 col = bodyTint * 0.55 + rimCol * ( fresnel * 0.95 + canals * 0.38 ) +
                     gonadCol * ( gonadMask * mix( 0.65, 1.55, uBiolumAmount ) ) +
                     vec3( 0.85, 0.96, 1.0 ) * spec * mix( 1.0, 0.25, uBiolumAmount );

          // Ghostly translucent center (~0.06) transitioning smoothly to milky rim, canals & gonads
          float baseAlpha = 0.06 + fresnel * 0.52 + canals * 0.18 + gonadMask * 0.38 + spec * 0.22;
          float rimLip = smoothstep( 0.9, 1.0, vBellUv.y ) * 0.16;
          float alpha = clamp( ( baseAlpha + rimLip ) * mix( 0.92, 1.15, uBiolumAmount ), 0.0, 0.88 );

          gl_FragColor = vec4( col, alpha );
          #include <fog_fragment>
        }
      `})}createGossamerTentaclesGeometry(){const e=[],t=[],i=[],r=[],s=(a,l,c,u,d,f,p,g)=>{const x=e.length/3,m=-Math.sin(c),h=Math.cos(c),v=Math.cos(c),y=Math.sin(c);for(let _=0;_<=p;_++){const S=_/p,b=-S*u,w=g>.5?1-Math.pow(S,1.6)*.72:1-Math.pow(S,1.15)*.82,P=d*.5*w,M=Math.sin(S*Math.PI*(g>.5?3.5:7)+c*2.3)*f*Math.pow(S,.7),E=a+v*M,U=l+y*M;e.push(E-m*P,b,U-h*P),t.push(0,S),i.push(g),e.push(E+m*P,b,U+h*P),t.push(1,S),i.push(g)}for(let _=0;_<p;_++){const S=x+_*2;r.push(S,S+1,S+2),r.push(S+1,S+3,S+2)}};for(let a=0;a<4;a++){const l=a/4*Math.PI*2+.35;s(Math.cos(l)*.38,Math.sin(l)*.38,l,10.2,1.15,.48,18,0)}for(let a=0;a<24;a++){const l=a/24*Math.PI*2,c=13+a%5*2,u=.045+a%3*.015;s(Math.cos(l)*2.32,Math.sin(l)*2.32,l,c,u,.32,18,1)}const o=new Ht;return o.setAttribute("position",new ft(e,3)),o.setAttribute("uv",new ft(t,2)),o.setAttribute("aStrandType",new ft(i,1)),o.setIndex(r),o.computeVertexNormals(),o}createTentacleMaterial(e,t,i){return new xt({transparent:!0,depthWrite:!1,side:Ct,fog:!0,uniforms:xi.merge([le.fog,{uPulsePhase:e,uBiolumAmount:t,uDayTint:{value:new ee(13165806)},uNightTint:{value:i.clone()}}]),vertexShader:`
        #include <common>
        #include <fog_pars_vertex>
        attribute float aStrandType;
        uniform float uPulsePhase;
        varying vec2 vUv;
        varying float vStrandType;

        void main() {
          vUv = uv;
          vStrandType = aStrandType;
          vec3 pos = position;
          float drag = pow( uv.y, 1.45 );
          float lag = uPulsePhase - uv.y * 4.4;
          // Multi-harmonic curling wave trailing gracefully from bell margin
          float waveA = sin( lag + position.z * 0.85 ) * 0.95;
          float waveB = sin( lag * 1.7 + position.x * 1.15 ) * 0.35;
          pos.x += ( waveA + waveB ) * drag;
          pos.z += ( cos( lag * 0.92 + position.x * 0.78 ) * 0.85 + cos( lag * 1.5 ) * 0.25 ) * drag;

          vec4 mvPosition = modelViewMatrix * vec4( pos, 1.0 );
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <fog_pars_fragment>
        uniform float uPulsePhase;
        uniform float uBiolumAmount;
        uniform vec3 uDayTint;
        uniform vec3 uNightTint;
        varying vec2 vUv;
        varying float vStrandType;

        float tHash( vec2 p ) {
          return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 );
        }

        float tNoise( vec2 p ) {
          vec2 i = floor( p );
          vec2 f = fract( p );
          vec2 u = f * f * ( 3.0 - 2.0 * f );
          return mix(
            mix( tHash( i ), tHash( i + vec2( 1.0, 0.0 ) ), u.x ),
            mix( tHash( i + vec2( 0.0, 1.0 ) ), tHash( i + vec2( 1.0, 1.0 ) ), u.x ),
            u.y
          );
        }

        void main() {
          float edgeSoft = sin( vUv.x * 3.14159265 );
          float lengthFade = 1.0 - smoothstep( 0.14, 1.0, vUv.y );

          // Lacy ragged gossamer breakup on oral veils
          float lace = 1.0;
          if ( vStrandType < 0.5 ) {
            float n1 = tNoise( vec2( vUv.x * 7.0, vUv.y * 18.0 ) );
            float n2 = tNoise( vec2( vUv.x * 16.0 + 3.1, vUv.y * 36.0 ) );
            float fringe = ( n1 * 0.65 + n2 * 0.35 );
            lace = smoothstep( 0.28, 0.78, fringe + edgeSoft * 0.38 );
          }

          float pulseGlow = 0.72 + 0.28 * sin( uPulsePhase - vUv.y * 5.0 );
          vec3 col = mix( uDayTint, uNightTint * ( 1.05 + 0.55 * pulseGlow ), uBiolumAmount );

          float dayAlpha = vStrandType > 0.5 ? 0.30 : 0.34;
          float nightAlpha = vStrandType > 0.5 ? 0.58 : 0.62;
          float alpha = edgeSoft * lengthFade * lace * mix( dayAlpha, nightAlpha, uBiolumAmount );

          gl_FragColor = vec4( col, clamp( alpha, 0.0, 0.85 ) );
          #include <fog_fragment>
        }
      `})}spawnBloom(){const e=[{gonadDay:11969707,gonadNight:3533055,tentNight:3533055},{gonadDay:11052728,gonadNight:12742911,tentNight:10187007},{gonadDay:10401976,gonadNight:4584136,tentNight:4384968}],t=[{r:44,a:.4,y:36,s:.86,spd:.024},{r:58,a:1.8,y:50,s:.72,spd:-.02},{r:72,a:3.1,y:28,s:.92,spd:.018},{r:48,a:4.5,y:62,s:.62,spd:.028},{r:90,a:.9,y:42,s:.8,spd:-.015},{r:106,a:2.5,y:58,s:.66,spd:.019},{r:66,a:5.4,y:25,s:.56,spd:-.024},{r:114,a:4,y:66,s:.88,spd:.014}];for(let i=0;i<t.length;i++){const r=t[i],s=e[i%e.length],o={value:i*1.35},a={value:0},l=new Mn,c=new Mn;l.add(c);const u=this.createBellMaterial(o,a,new ee(s.gonadDay),new ee(s.gonadNight)),d=new Ke(this.bellGeometry,u);c.add(d);const f=this.createTentacleMaterial(o,a,new ee(s.tentNight)),p=new Ke(this.tentaclesGeometry,f);p.position.y=.65,c.add(p),l.scale.setScalar(r.s),l.position.set(Math.cos(r.a)*r.r,r.y,Math.sin(r.a)*r.r),this.group.add(l),this.jellyfish.push({root:l,bellPivot:c,bellMat:u,pulseUniform:o,biolumUniform:a,tentacleMat:f,orbitRadius:r.r,orbitAngle:r.a,orbitSpeed:r.spd,baseY:r.y,bobAmp:3.8+i%3*1.6,pulsePhase:i*1.35,pulseRate:.58+i%4*.08,baseScale:r.s})}}setVisible(e){this.group.visible=e}setBioluminescence(e){const t=e?1:0;for(const i of this.jellyfish)i.biolumUniform.value=t}update(e){if(this.group.visible){this.elapsedTime+=e;for(const t of this.jellyfish){t.orbitAngle+=t.orbitSpeed*e;const i=Math.cos(t.orbitAngle)*t.orbitRadius,r=Math.sin(t.orbitAngle)*t.orbitRadius,s=this.elapsedTime*t.pulseRate+t.pulsePhase;t.pulseUniform.value=s;const o=Math.pow(Math.sin(s)*.5+.5,2),a=t.baseY+Math.sin(s*.45)*t.bobAmp+o*.85;t.root.position.set(i,a,r),t.root.scale.setScalar(t.baseScale);const l=t.orbitSpeed>=0?1:-1;t.bellPivot.rotation.set(Math.sin(s*.3)*.14,t.orbitAngle,l*(.16+Math.cos(s*.22)*.07))}}}dispose(){this.scene.remove(this.group),this.bellGeometry.dispose(),this.tentaclesGeometry.dispose();for(const e of this.jellyfish)e.bellMat.dispose(),e.tentacleMat.dispose();this.jellyfish=[]}}const jR={uniforms:{tDiffuse:{value:null},uSunScreenPos:{value:new me(.5,.85)},uGodRayIntensity:{value:0},uRayColor:{value:new ee(8969471)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreenPos;
    uniform float uGodRayIntensity;
    uniform vec3 uRayColor;
    varying vec2 vUv;

    const int NUM_SAMPLES = 14;
    const float DENSITY = 0.78;
    const float DECAY = 0.94;
    const float WEIGHT = 0.092;

    float interleavedGradientNoise(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);

      if (uGodRayIntensity <= 0.001) {
        gl_FragColor = base;
        return;
      }

      vec2 deltaUv = (vUv - uSunScreenPos) * (DENSITY / float(NUM_SAMPLES));
      float jitter = interleavedGradientNoise(gl_FragCoord.xy);
      vec2 sampleUv = vUv - deltaUv * jitter;

      float illuminationDecay = 1.0;
      float accum = 0.0;

      for (int i = 0; i < NUM_SAMPLES; i++) {
        sampleUv -= deltaUv;
        vec2 clampedUv = clamp(sampleUv, vec2(0.001), vec2(0.999));
        vec3 sampleCol = texture2D(tDiffuse, clampedUv).rgb;

        float luma = dot(sampleCol, vec3(0.2126, 0.7152, 0.0722));
        float mask = smoothstep(0.14, 0.75, luma);
        float radialFade = 1.0 - smoothstep(0.0, 1.15, length(sampleUv - uSunScreenPos));
        float inBounds = step(0.0, sampleUv.x) * step(sampleUv.x, 1.0) *
                         step(0.0, sampleUv.y) * step(sampleUv.y, 1.0);

        accum += mask * radialFade * inBounds * illuminationDecay * WEIGHT;
        illuminationDecay *= DECAY;
      }

      vec3 rays = uRayColor * (accum * uGodRayIntensity);
      gl_FragColor = vec4(base.rgb + rays, base.a);
    }
  `},H0=new C,ac=new C;function XR(){return new Mp(jR)}function qR(n,e,t){const i=n.uniforms.uGodRayIntensity,r=n.uniforms.uSunScreenPos;H0.set(0,0,-1).applyQuaternion(e.quaternion).normalize();const s=H0.dot(t);if(s<=.05){i.value=0;return}ac.copy(e.position).addScaledVector(t,500),ac.project(e);const o=Pt.clamp(ac.x*.5+.5,-.8,1.8),a=Pt.clamp(ac.y*.5+.5,-.8,1.8),l=Math.hypot(o-.5,a-.5),c=Pt.smoothstep(s,.05,.42),u=1-Pt.smoothstep(l,.55,1.65);r.value.set(o,a),i.value=.28*c*u}const YR={uniforms:{tDiffuse:{value:null},uCameraPos:{value:new C},uInvProjectionMatrix:{value:new Ue},uCameraMatrixWorld:{value:new Ue},uSunDir:{value:new C(50,200,50).normalize()},uVolumetricIntensity:{value:.24},uNightAmount:{value:0},uCausticsMap:ii.uCausticsMap,uFlowTime:Vt.uFlowTime,uSharkShadowPos:at.uSharkShadowPos,uSharkShadowDir:at.uSharkShadowDir,uSharkShadowCount:at.uSharkShadowCount,uSharkShadowScale:at.uSharkShadowScale,uSchoolShadowCenters:at.uSchoolShadowCenters,uSchoolShadowCount:at.uSchoolShadowCount},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D uCausticsMap;
    uniform vec3 uCameraPos;
    uniform mat4 uInvProjectionMatrix;
    uniform mat4 uCameraMatrixWorld;
    uniform vec3 uSunDir;
    uniform float uVolumetricIntensity;
    uniform float uNightAmount;
    uniform float uFlowTime;

    uniform vec3 uSharkShadowPos[3];
    uniform vec3 uSharkShadowDir[3];
    uniform float uSharkShadowCount;
    uniform float uSharkShadowScale;
    uniform vec3 uSchoolShadowCenters[3];
    uniform float uSchoolShadowCount;

    varying vec2 vUv;

    const int STEPS = 7;
    const float T_START = 12.0;
    const float T_END = 220.0;

    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    // Fast 3D shadow occlusion along uSunDir so sharks and schools carve dark tunnels in the haze
    float volumeOcclusion(vec3 p) {
      float occ = 1.0;
      vec2 sunRatio = uSunDir.xz / max(uSunDir.y, 0.25);

      float sharkR = max(2.2, uSharkShadowScale * 0.42);
      float sharkLen = max(6.0, uSharkShadowScale * 1.1);
      for (int i = 0; i < 3; i++) {
        if (float(i) >= uSharkShadowCount) break;
        float gap = uSharkShadowPos[i].y - p.y;
        if (gap > 0.5 && gap < 110.0) {
          vec2 projXZ = uSharkShadowPos[i].xz - gap * sunRatio;
          vec2 rel = p.xz - projXZ;
          vec2 fwd = uSharkShadowDir[i].xz;
          float fLen = length(fwd);
          fwd = fLen > 0.001 ? fwd / fLen : vec2(0.0, 1.0);
          vec2 rgt = vec2(-fwd.y, fwd.x);
          float lx = dot(rel, rgt);
          float lz = dot(rel, fwd);
          float spread = 1.5 + gap * 0.09;
          float d = length(vec2(lx / (sharkR + spread), lz / (sharkLen + spread)));
          float atten = 1.0 - smoothstep(10.0, 105.0, gap);
          occ *= 1.0 - (1.0 - smoothstep(0.3, 1.05, d)) * atten * 0.72;
        }
      }

      for (int j = 0; j < 3; j++) {
        if (float(j) >= uSchoolShadowCount) break;
        float gap = uSchoolShadowCenters[j].y - p.y;
        if (gap > 2.0 && gap < 120.0) {
          vec2 projXZ = uSchoolShadowCenters[j].xz - gap * sunRatio;
          float baseR = j == 0 ? 28.0 : (j == 1 ? 19.0 : 12.0);
          float d = length(p.xz - projXZ);
          float pen = baseR + gap * 0.16;
          float atten = (1.0 - smoothstep(16.0, 115.0, gap)) * (j == 0 ? 0.56 : 0.34);
          occ *= 1.0 - (1.0 - smoothstep(baseR * 0.35, pen, d)) * atten;
        }
      }
      return occ;
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uVolumetricIntensity <= 0.001) {
        gl_FragColor = base;
        return;
      }

      // Reconstruct world-space view ray
      vec4 clip = vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
      vec4 viewPos = uInvProjectionMatrix * clip;
      vec3 viewDir = normalize(viewPos.xyz / max(viewPos.w, 0.0001));
      vec3 rayDir = normalize((uCameraMatrixWorld * vec4(viewDir, 0.0)).xyz);

      // Henyey-Greenstein anisotropic forward scattering phase
      float cosTheta = dot(rayDir, uSunDir);
      float g = 0.52;
      float hg = (1.0 - g * g) / (4.0 * 3.14159265 * pow(max(1.0 + g * g - 2.0 * g * cosTheta, 0.08), 1.5));
      float phase = clamp(0.45 + hg * 1.15, 0.38, 1.85);

      float stepLen = (T_END - T_START) / float(STEPS);
      float jitter = ign(gl_FragCoord.xy);
      vec2 sunProjRatio = uSunDir.xz / max(uSunDir.y, 0.25);

      float scatter = 0.0;
      for (int i = 0; i < STEPS; i++) {
        float t = T_START + (float(i) + jitter) * stepLen;
        vec3 p = uCameraPos + rayDir * t;

        if (p.y < -44.0 || p.y > 185.0) continue;

        float depthBelowSurface = max(0.0, 185.0 - p.y);
        // Project upward along sun vector to ocean surface to form true 3D light columns
        vec2 surfXZ = p.xz + depthBelowSurface * sunProjRatio;
        float c1 = texture2D(uCausticsMap, surfXZ * 0.0078 + vec2(uFlowTime * 0.018, uFlowTime * 0.011)).r;
        float beam = 0.24 + c1 * 1.45;

        float beerDepth = exp(-depthBelowSurface * 0.011);
        float nearFade = smoothstep(T_START, 56.0, t);
        float farFade = 1.0 - smoothstep(145.0, T_END, t);
        float occ = p.y < 65.0 ? volumeOcclusion(p) : 1.0;

        scatter += beam * beerDepth * nearFade * farFade * occ;
      }

      scatter = (scatter / float(STEPS)) * phase * uVolumetricIntensity;

      vec3 dayCol = vec3(0.45, 0.86, 1.0);
      vec3 nightCol = vec3(0.16, 0.34, 0.62) * 0.42;
      vec3 volColor = mix(dayCol, nightCol, uNightAmount);

      gl_FragColor = vec4(base.rgb + volColor * scatter, base.a);
    }
  `};function KR(){const n=new Mp(YR);return n.uniforms.uCausticsMap=ii.uCausticsMap,n.uniforms.uFlowTime=Vt.uFlowTime,n.uniforms.uSharkShadowPos=at.uSharkShadowPos,n.uniforms.uSharkShadowDir=at.uSharkShadowDir,n.uniforms.uSharkShadowCount=at.uSharkShadowCount,n.uniforms.uSharkShadowScale=at.uSharkShadowScale,n.uniforms.uSchoolShadowCenters=at.uSchoolShadowCenters,n.uniforms.uSchoolShadowCount=at.uSchoolShadowCount,n}function $R(n,e,t,i){e.updateMatrixWorld(),n.uniforms.uCameraPos.value.copy(e.position),n.uniforms.uInvProjectionMatrix.value.copy(e.projectionMatrixInverse),n.uniforms.uCameraMatrixWorld.value.copy(e.matrixWorld),n.uniforms.uSunDir.value.copy(t),n.uniforms.uNightAmount.value=i}class ZR{scene;camera;renderer;controls;gpuFlockManager=null;flockManager=null;fishRenderer=null;sharkRenderer=null;underwaterEnvironment=null;seaFloorModel=null;kelpForest=null;jellyfishBloom=null;swimmableAreaGroup=null;envRenderTarget=null;composer;volumetricPass;godRaysPass;bloomPass;outputPass;sunDirection=new C(50,200,50).normalize();isPaused=!1;lastTime=0;currentCameraMode="dolly-cam";smoothCameraPos=new C(68,16,0);smoothCameraTarget=new C(0,20,0);smoothForward=new C(0,0,1);smoothRight=new C(1,0,0);targetCameraQuaternion=new Dn;isCameraInitialized=!1;frameTimeHistory=[];lastSharkUpdateTime=0;raycaster=new _C;mouse=new me;unsubscribes=[];lastWhirlpoolTrigger=0;constructor(e){this.scene=new zy,this.camera=new Sn(75,e.clientWidth/e.clientHeight,.1,2e3),this.camera.position.set(68,16,0),this.renderer=new By({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setSize(e.clientWidth,e.clientHeight);const t=Je.getState().parameters.rendering?.resolutionScale??1;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1)*t),this.renderer.shadowMap.enabled=!1,this.renderer.toneMapping=tp,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=mt,this.controls=new MC(this.camera,this.renderer.domElement),this.controls.target.set(0,20,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.04,this.controls.rotateSpeed=.45,this.controls.zoomSpeed=.55,this.controls.panSpeed=.55,this.controls.maxDistance=200,this.controls.minDistance=5,this.controls.maxPolarAngle=Math.PI,this.controls.minPolarAngle=0,this.controls.enabled=!1,this.lastTime=performance.now(),e.appendChild(this.renderer.domElement),this.setupLighting(),this.setupEnvironment();const i=this.renderer.getPixelRatio(),r=Math.max(1,Math.floor(e.clientWidth*i)),s=Math.max(1,Math.floor(e.clientHeight*i)),o=new Hn(r,s,{type:Si,samples:0});this.composer=new AC(this.renderer,o),this.composer.setPixelRatio(i),this.composer.setSize(e.clientWidth,e.clientHeight);const a=new CC(this.scene,this.camera);this.volumetricPass=KR(),this.godRaysPass=XR(),this.bloomPass=new ko(new me(e.clientWidth,e.clientHeight),.28,.35,.92),this.outputPass=new LC,this.composer.addPass(a),this.composer.addPass(this.volumetricPass),this.composer.addPass(this.godRaysPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),window.addEventListener("resize",this.handleResize.bind(this)),this.initializeFlockManager(),this.initializeFishRenderer(),this.sharkRenderer=new PR(this.scene),window.addEventListener("click",this.onClick.bind(this)),this.initializeSeaFloorModel(),this.kelpForest=new GR(this.scene),this.jellyfishBloom=new WR(this.scene),this.syncVisualFX(Je.getState().parameters.rendering),this.subscribeToStoreChanges(),this.subscribeToSeaFloorChanges()}onClick(e){if(!this.flockManager&&!this.gpuFlockManager||!e.ctrlKey)return;this.mouse.x=e.clientX/window.innerWidth*2-1,this.mouse.y=-(e.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.mouse,this.camera);const t=new Ki(new C(0,1,0),0),i=new C;if(this.raycaster.ray.intersectPlane(t,i),i){this.flockManager&&this.flockManager.triggerPredator(i),Je.setState({predatorVisible:!0,predatorPosition:{x:i.x,y:i.y,z:i.z}});const r=Je.getState().parameters.behavior.baitBallDuration*1e3;setTimeout(()=>{Je.setState({predatorVisible:!1})},r)}}setupLighting(){const e=new rC(666186,.85);e.name="ambientLight",this.scene.add(e);const t=new Q2(5227511,14729352,1.25);t.name="hemiLight",this.scene.add(t);const i=new xa(16777215,1.65);i.name="mainLight",i.position.set(50,200,50),i.castShadow=!1,this.scene.add(i);const r=new xa(8445674,.65);r.name="fillLight",r.position.set(-60,100,-60),this.scene.add(r);const s=new xa(14808574,.95);s.name="shineLight",s.position.set(120,20,0),this.scene.add(s);const o=new xa(16775388,.65);o.name="floorBounce",o.position.set(0,-60,0),o.target.position.set(0,50,0),this.scene.add(o),this.scene.add(o.target),console.log("Optimized directional & hemisphere lighting setup for maximum 60 FPS performance")}initializeFlockManager(){const e=new Di(new C(-250,-30,-250),new C(250,200,250)),t=Je.getState().parameters,i=t.rendering.fishCount;this.gpuFlockManager=new TR(this.renderer,this.scene,{bounds:e,maxFishCount:65536,initialCount:i}),this.swimmableAreaGroup=new Mn;const r=e.max.x-e.min.x,s=e.max.y-e.min.y,o=e.max.z-e.min.z,a=new Ho(r,s,o),l=new C;e.getCenter(l);const c=new O2(a),u=new fp({color:65535,opacity:.3,transparent:!0}),d=new Hy(c,u);d.position.copy(l);const f=new vi({color:65535,transparent:!0,opacity:.02,depthWrite:!1,side:Ct}),p=new Ke(a,f);p.position.copy(l),this.swimmableAreaGroup.add(d),this.swimmableAreaGroup.add(p),this.swimmableAreaGroup.visible=t.walls.showSwimmableArea,this.scene.add(this.swimmableAreaGroup)}initializeFishRenderer(){}initializeUnderwaterEnvironment(){const e={rayCount:16,rayRadius:25,rayHeight:350,rayOpacity:.045};this.underwaterEnvironment=new AR(this.scene,e)}setupEnvironment(){const e=Je.getState().parameters.rendering,t=new ee(e.fogColor||529953);this.scene.background=t,this.scene.fog=new os(t,e.fogDensity||.012);const i=new Kd(this.renderer);i.compileEquirectangularShader();const r=document.createElement("canvas");r.width=512,r.height=256;const s=r.getContext("2d");if(s){const a=s.createLinearGradient(0,0,0,r.height);a.addColorStop(0,"#f0fbff"),a.addColorStop(.14,"#8ce6ff"),a.addColorStop(.3,"#2f95c4"),a.addColorStop(.48,"#0f4c70"),a.addColorStop(.65,"#08273e"),a.addColorStop(.86,"#122d3d"),a.addColorStop(1,"#334542"),s.fillStyle=a,s.fillRect(0,0,r.width,r.height);const l=s.createRadialGradient(320,26,6,320,26,110);l.addColorStop(0,"rgba(255, 255, 255, 0.95)"),l.addColorStop(.28,"rgba(200, 244, 255, 0.55)"),l.addColorStop(.65,"rgba(110, 210, 245, 0.16)"),l.addColorStop(1,"rgba(47, 149, 196, 0.0)"),s.fillStyle=l,s.fillRect(0,0,r.width,r.height);const c=[{x:96,y:18,rx:64,ry:5,a:.28},{x:218,y:34,rx:52,ry:4,a:.22},{x:412,y:24,rx:72,ry:5,a:.25},{x:148,y:46,rx:44,ry:3.5,a:.18},{x:368,y:50,rx:58,ry:4,a:.16},{x:44,y:32,rx:38,ry:3.5,a:.2}];for(const u of c){s.save(),s.translate(u.x,u.y),s.scale(u.rx,u.ry);const d=s.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,`rgba(235, 252, 255, ${u.a})`),d.addColorStop(1,"rgba(140, 230, 255, 0.0)"),s.fillStyle=d,s.beginPath(),s.arc(0,0,1,0,Math.PI*2),s.fill(),s.restore()}}const o=new k2(r);o.colorSpace=mt,o.mapping=qc,this.envRenderTarget=i.fromEquirectangular(o),this.scene.environment=this.envRenderTarget.texture,o.dispose(),i.dispose(),this.initializeUnderwaterEnvironment()}initializeSeaFloorModel(){const t=Je.getState().parameters.seaFloor,i={enabled:t.enabled,scale:t.scale,position:new C(t.positionX,t.positionY,t.positionZ),rotation:new Io(t.rotationX,t.rotationY,t.rotationZ),receiveShadows:t.receiveShadows,castShadows:t.castShadows};this.seaFloorModel=new CR(this.scene,i),t.enabled&&this.seaFloorModel.loadModel().then(()=>{const r=this.seaFloorModel?.getModel();r&&this.kelpForest&&this.kelpForest.alignToTerrain(r),console.log("🌊 Sea floor model loaded and added to scene")}).catch(r=>{console.error("❌ Failed to load sea floor model:",r)})}handleResize(){const e=this.renderer.domElement.parentElement;if(!e)return;const t=e.clientWidth,i=e.clientHeight,r=Je.getState().parameters.rendering?.resolutionScale??1,s=Math.min(window.devicePixelRatio,1)*r;this.renderer.setPixelRatio(s),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i),this.composer.setPixelRatio(s),this.composer.setSize(t,i)}elapsedTime=0;update(){if(this.isPaused)return;const e=performance.now(),t=e-this.lastTime,i=Math.min(t/1e3,.05);this.lastTime=e,this.elapsedTime+=i;let r=[];if(this.sharkRenderer){const c=Je.getState(),u=c.sharkVisible||c.predatorVisible;if(this.sharkRenderer.setVisibility(u),c.sharkVisible&&!c.predatorVisible&&c.sharkPatrol){if(this.elapsedTime-this.lastSharkUpdateTime>.5){this.lastSharkUpdateTime=this.elapsedTime;for(let d=0;d<3;d++){const f=this.sharkRenderer.getSharkPosition(d);let p=null;if(this.gpuFlockManager?p=this.gpuFlockManager.getBestHuntTarget(f).target:this.flockManager&&(p=this.flockManager.getHuntTarget(f)),p){const g=Math.sin(this.elapsedTime*.6+d*2.1)*3.5,x=Math.cos(this.elapsedTime*.4+d*1.7)*1.8,m=p.clone().add(new C(g,x,0));this.sharkRenderer.setSharkTarget(d,m)}}}}else if(c.predatorVisible){const d=c.predatorPosition;this.sharkRenderer.setPosition(new C(d.x,d.y,d.z))}this.sharkRenderer.update(i),u&&(r=this.sharkRenderer.getPositions())}if(this.gpuFlockManager)this.gpuFlockManager.update(i,r);else if(this.flockManager){const c=r.length>0?r[0]:null;if(this.flockManager.update(i,c),this.fishRenderer){const u=this.flockManager.getFish();this.fishRenderer.updateFish(u)}}const s=this.gpuFlockManager?this.gpuFlockManager.getVortexStatus():{active:!1,factor:0};hR(i,s),this.underwaterEnvironment&&(this.underwaterEnvironment.update(i),this.underwaterEnvironment.updateBubbles(i,r,s)),this.kelpForest&&this.kelpForest.update(i),this.jellyfishBloom&&this.jellyfishBloom.update(i),mR(i);const o=this.sharkRenderer?this.sharkRenderer.getHeadings():[],a=Je.getState().parameters.behavior.sharkScale??8.5,l=this.gpuFlockManager?this.gpuFlockManager.getSchools().map(c=>c.center):[];if(xR(r,o,a,l),this.updateSpecialCameras(i),t>0&&(this.frameTimeHistory.push(t),this.frameTimeHistory.length>60&&this.frameTimeHistory.shift()),this.volumetricPass.enabled||this.bloomPass.enabled||this.godRaysPass.enabled){if(this.volumetricPass.enabled){const c=!!Je.getState().parameters.rendering.bioluminescenceEnabled;$R(this.volumetricPass,this.camera,this.sunDirection,c?1:0)}this.godRaysPass.enabled&&qR(this.godRaysPass,this.camera,this.sunDirection),this.composer.render(i)}else this.renderer.render(this.scene,this.camera)}updateParameters(e){this.gpuFlockManager&&this.gpuFlockManager.updateParameters(e),this.flockManager&&(e.behavior&&this.flockManager.updateBehavior(e.behavior),e.flock&&this.flockManager.updateConfig(e.flock)),this.fishRenderer&&e.rendering&&e.rendering.fishCount!==void 0&&this.flockManager?.setFishCount(e.rendering.fishCount)}setPaused(e){this.isPaused=e,this.flockManager&&this.flockManager.setPaused(e)}updateCamera(e){const{ui:t}=Je.getState(),i=t.selectedCameraPreset||"default";this.currentCameraMode=i,i==="default"?this.controls.enabled=!0:this.controls.enabled=!1,this.smoothCameraPos.copy(this.camera.position),this.smoothCameraTarget.copy(this.controls.target),this.targetCameraQuaternion.copy(this.camera.quaternion)}updateSpecialCameras(e){let t=new C(0,15,0),i=new C(0,0,1);if(this.gpuFlockManager)t=this.gpuFlockManager.getFlockCenter(),i=this.gpuFlockManager.getFlockVelocity();else if(this.flockManager){const g=this.flockManager.getFish();g.length>0&&(t=new C,i=new C,g.forEach(x=>{t.add(x.physics.position),i.add(x.physics.velocity)}),t.divideScalar(g.length),i.divideScalar(g.length))}const r=i.lengthSq()>.001?i.clone().normalize():new C(0,0,1),s=1-Math.exp(-1.2*e);this.smoothForward.lerp(r,s).normalize();const o=new C(0,1,0),a=new C().crossVectors(this.smoothForward,o).normalize();if(a.lengthSq()<.01&&a.set(1,0,0),this.smoothRight.lerp(a,s).normalize(),this.currentCameraMode==="default"){this.controls.enabled=!0;const g=t.clone().sub(this.controls.target),x=1-Math.exp(-.8*e),m=g.multiplyScalar(x);this.controls.target.add(m),this.camera.position.add(m),this.controls.update();return}this.controls.enabled=!1;let l=new C,c=new C;if(this.currentCameraMode==="follow"){const g=Math.sin(this.elapsedTime*.08)*1.5;l=t.clone().sub(this.smoothForward.clone().multiplyScalar(75)).add(this.smoothRight.clone().multiplyScalar(g)).add(new C(0,28,0)),c=t.clone().add(this.smoothForward.clone().multiplyScalar(12))}else if(this.currentCameraMode==="action"){const g=Math.sin(this.elapsedTime*.1)*2,x=Math.sin(this.elapsedTime*.14)*1;l=t.clone().add(this.smoothForward.clone().multiplyScalar(50)).add(this.smoothRight.clone().multiplyScalar(34+g)).add(new C(0,20+x,0)),c=t.clone().add(this.smoothForward.clone().multiplyScalar(6))}else if(this.currentCameraMode==="dolly-cam"){const g=Math.sin(this.elapsedTime*.12)*1;l=t.clone().add(this.smoothRight.clone().multiplyScalar(68)).add(new C(0,16+g,0)),c=t.clone()}else if(this.currentCameraMode==="single-fish"){const g=Math.sin(this.elapsedTime*.5)*.2;l=t.clone().sub(this.smoothForward.clone().multiplyScalar(14)).add(this.smoothRight.clone().multiplyScalar(6)).add(new C(0,3.8+g,0)),c=t.clone().add(this.smoothForward.clone().multiplyScalar(5))}else this.currentCameraMode==="close"?(l=t.clone().sub(this.smoothForward.clone().multiplyScalar(8)).add(this.smoothRight.clone().multiplyScalar(4)).add(new C(0,2.2,0)),c=t.clone().add(this.smoothForward.clone().multiplyScalar(3))):(l=t.clone().add(new C(80,35,75)),c=t.clone());if(!this.isCameraInitialized){this.smoothCameraPos.copy(l),this.smoothCameraTarget.copy(c),this.camera.position.copy(l),this.controls.target.copy(c),this.camera.lookAt(c),this.targetCameraQuaternion.copy(this.camera.quaternion),this.isCameraInitialized=!0;return}const u=1-Math.exp(-1.2*e);this.smoothCameraPos.lerp(l,u),this.camera.position.copy(this.smoothCameraPos);const d=1-Math.exp(-1.5*e);this.smoothCameraTarget.lerp(c,d),this.controls.target.copy(this.smoothCameraTarget);const f=new Ue;f.lookAt(this.camera.position,this.smoothCameraTarget,o),this.targetCameraQuaternion.setFromRotationMatrix(f);const p=1-Math.exp(-1.8*e);this.camera.quaternion.slerp(this.targetCameraQuaternion,p)}getStats(){const e=this.frameTimeHistory.reduce((s,o)=>s+o,0)/this.frameTimeHistory.length,t=e>0?1e3/e:0;if(this.gpuFlockManager){const s=this.gpuFlockManager.getStats();return{fps:Math.round(t),memory:Math.round(performance.memory?.usedJSHeapSize/1024/1024||0),fishCount:s.fishCount,averageSpeed:s.averageSpeed,visibleFish:s.visibleFish,cullingEnabled:!1,averageSize:s.averageSize,sizeRange:s.sizeRange}}const i=this.flockManager?.getStats(),r=this.fishRenderer?.getPerformanceStats();return{fps:Math.round(t),memory:Math.round(performance.memory?.usedJSHeapSize/1024/1024||0),fishCount:i?.activeFish||0,averageSpeed:i?.averageSpeed||0,visibleFish:r?.visibleFishCount||0,cullingEnabled:!0,averageSize:i?.averageSize||1,sizeRange:i?.sizeRange||{min:1,max:1}}}getFlockManager(){return this.flockManager}subscribeToStoreChanges(){let e=Je.getState().parameters,t=Je.getState().whirlpoolTrigger;const i=Je.subscribe(r=>{if(r.parameters===e&&r.whirlpoolTrigger===t)return;const s=e.rendering;if(e=r.parameters,t=r.whirlpoolTrigger,this.gpuFlockManager&&(this.gpuFlockManager.updateParameters(r.parameters),r.whirlpoolTrigger&&r.whirlpoolTrigger!==this.lastWhirlpoolTrigger&&(this.lastWhirlpoolTrigger=r.whirlpoolTrigger,this.gpuFlockManager.triggerWhirlpool())),this.sharkRenderer&&r.parameters.behavior.sharkScale!==void 0&&this.sharkRenderer.setScale(r.parameters.behavior.sharkScale),this.flockManager){const o={...r.parameters.behavior};this.flockManager.updateBehavior(o),r.parameters.rendering.fishCount!==void 0&&this.flockManager.setFishCount(r.parameters.rendering.fishCount)}if(r.parameters.rendering){const o=r.parameters.rendering;if(o.lightingIntensity!==void 0&&o.lightingIntensity!==s.lightingIntensity){const a=this.scene.getObjectByName("mainLight");a&&(a.intensity=o.lightingIntensity*.825);const l=this.scene.getObjectByName("fillLight");l&&(l.intensity=o.lightingIntensity*.325)}if(o.fogColor!==void 0&&o.fogColor!==s.fogColor||o.fogDensity!==void 0&&o.fogDensity!==s.fogDensity){const a=new ee(o.fogColor);this.scene.background=a,this.scene.fog instanceof os&&(this.scene.fog.color=a,this.scene.fog.density=o.fogDensity)}if(o.blueFilterIntensity!==void 0&&o.blueFilterIntensity!==s.blueFilterIntensity){const a=this.scene.getObjectByName("ambientLight"),l=this.scene.getObjectByName("mainLight");if(a){a.intensity=.45+o.blueFilterIntensity*.8;const u=new ee(666186),d=new ee(133136);a.color.copy(u).lerp(d,Math.min(o.blueFilterIntensity,1))}if(l&&(l.intensity=Math.max(.15,1.65-o.blueFilterIntensity*1)),this.scene.fog instanceof os){const u=new ee(o.fogColor),d=new ee(66568);this.scene.fog.color.copy(u).lerp(d,Math.min(o.blueFilterIntensity*.7,1)),this.scene.background=this.scene.fog.color.clone(),this.scene.fog.density=o.fogDensity*(1+o.blueFilterIntensity*.5)}const c=Math.max(.05,1-o.blueFilterIntensity*.7);this.fishRenderer&&this.fishRenderer.updateMaterial({metalness:o.metalness,roughness:o.roughness,envMapIntensity:o.envMapIntensity,emissiveIntensity:o.emissiveIntensity*c}),this.sharkRenderer&&this.sharkRenderer.updateEmissive(c*.5)}if(o.resolutionScale!==void 0&&o.resolutionScale!==s.resolutionScale){const a=Math.min(window.devicePixelRatio,1)*o.resolutionScale;this.renderer.setPixelRatio(a),this.composer.setPixelRatio(a);const l=this.renderer.domElement.parentElement;l&&this.composer.setSize(l.clientWidth,l.clientHeight)}this.syncVisualFX(o,s)}if(this.fishRenderer&&r.parameters.rendering){const o=r.parameters.rendering;this.fishRenderer.updateMaterial({metalness:o.metalness,roughness:o.roughness,envMapIntensity:o.envMapIntensity,emissiveIntensity:o.emissiveIntensity}),o.selectedSpecies!==void 0&&this._currentSpecies!==o.selectedSpecies&&(this._currentSpecies=o.selectedSpecies,this.fishRenderer.switchSpecies(o.selectedSpecies))}if(this.underwaterEnvironment&&r.parameters.rendering){const o=r.parameters.rendering;o.particleCount!==void 0&&this._lastParticleCount!==o.particleCount?(this._lastParticleCount=o.particleCount,this.underwaterEnvironment.updateParticleCount(o.particleCount,o.particleOpacity)):o.particleOpacity!==void 0&&this.underwaterEnvironment.updateParticleOpacity(o.particleOpacity)}if(this.sharkRenderer){const o=r.sharkVisible||r.predatorVisible;if(this.sharkRenderer.setVisibility(o),r.parameters.behavior.sharkScale&&this.sharkRenderer.setScale(r.parameters.behavior.sharkScale),r.predatorVisible){const a=r.predatorPosition;this.sharkRenderer.setPosition(new C(a.x,a.y,a.z))}}this.swimmableAreaGroup&&r.parameters.walls.showSwimmableArea!==void 0&&(this.swimmableAreaGroup.visible=r.parameters.walls.showSwimmableArea)});this.unsubscribes.push(i)}syncVisualFX(e,t){if(!e)return;const i=!!e.bioluminescenceEnabled,r=t?!!t.bioluminescenceEnabled:null,s=r===null||i!==r,o=e.causticsIntensity??1,a=e.fresnelIntensity??1,l=e.bloomStrength??.28,c=e.lightingIntensity??2;if(gR(i?o*.35:o),_R(i?a*1.45:a),e.toneMappingExposure!==void 0&&(this.renderer.toneMappingExposure=e.toneMappingExposure),e.bloomEnabled!==void 0&&this.bloomPass&&(this.bloomPass.enabled=e.bloomEnabled),this.bloomPass&&(this.bloomPass.strength=i?Math.max(l,.52):l),e.godRaysEnabled!==void 0&&this.godRaysPass&&(this.godRaysPass.enabled=e.godRaysEnabled),e.waterSurfaceEnabled!==void 0&&this.underwaterEnvironment&&this.underwaterEnvironment.setSurfaceVisible(e.waterSurfaceEnabled),e.mistEnabled!==void 0&&this.underwaterEnvironment&&this.underwaterEnvironment.setMistVisible(e.mistEnabled),e.heroShadowsEnabled!==void 0&&vR(e.heroShadowsEnabled),e.contactAoEnabled!==void 0&&this.kelpForest&&this.kelpForest.setContactAoVisible(e.contactAoEnabled),e.kelpEnabled!==void 0&&this.kelpForest&&this.kelpForest.setVisible(e.kelpEnabled),e.bubblesEnabled!==void 0&&this.underwaterEnvironment&&this.underwaterEnvironment.setBubblesVisible(e.bubblesEnabled),e.jellyfishEnabled!==void 0&&this.jellyfishBloom&&this.jellyfishBloom.setVisible(e.jellyfishEnabled),e.volumetricLightingEnabled!==void 0&&this.volumetricPass){const x=!!e.volumetricLightingEnabled;this.volumetricPass.enabled=x,this.underwaterEnvironment&&this.underwaterEnvironment.setRaysOpacityScale(x?0:1)}if(this.underwaterEnvironment&&this.underwaterEnvironment.setBioluminescence(i),this.kelpForest&&this.kelpForest.setBioluminescence(i),this.jellyfishBloom&&this.jellyfishBloom.setBioluminescence(i),this.volumetricPass&&(this.volumetricPass.uniforms.uNightAmount.value=i?1:0),!s)return;const u=this.scene.getObjectByName("mainLight"),d=this.scene.getObjectByName("fillLight"),f=this.scene.getObjectByName("hemiLight"),p=this.scene.getObjectByName("ambientLight"),g=this.scene.getObjectByName("shineLight");if(i){const x=new ee(132881);this.scene.background=x,this.scene.fog instanceof os&&this.scene.fog.color.copy(x),u&&(u.intensity=.38),d&&(d.intensity=.28),f&&(f.intensity=.45),p&&(p.intensity=.34,p.color.setHex(266790)),g&&(g.intensity=.42)}else{const x=new ee(e.fogColor||"#05101a");this.scene.background=x,this.scene.fog instanceof os&&(this.scene.fog.color.copy(x),this.scene.fog.density=e.fogDensity??.007),u&&(u.intensity=c*.825),d&&(d.intensity=c*.325),f&&(f.intensity=1.25),p&&(p.intensity=.85,p.color.setHex(666186)),g&&(g.intensity=.95)}}subscribeToSeaFloorChanges(){const e=Je.subscribe(t=>{if(this.seaFloorModel&&t.parameters.seaFloor){const i=t.parameters.seaFloor,r={enabled:i.enabled,scale:i.scale,position:new C(i.positionX,i.positionY,i.positionZ),rotation:new Io(i.rotationX,i.rotationY,i.rotationZ),receiveShadows:i.receiveShadows,castShadows:i.castShadows};this.seaFloorModel.updateConfig(r),i.enabled&&!this.seaFloorModel.getModel()?this.seaFloorModel.loadModel().then(()=>{const s=this.seaFloorModel?.getModel();s&&this.kelpForest&&this.kelpForest.alignToTerrain(s)}):!i.enabled&&this.seaFloorModel.getModel()&&this.seaFloorModel.dispose()}});this.unsubscribes.push(e)}dispose(){console.log("SardinesScene: Disposing resources..."),this.unsubscribes.forEach(e=>e()),this.unsubscribes=[],this.gpuFlockManager&&(this.gpuFlockManager.dispose(),this.gpuFlockManager=null),this.flockManager&&(this.flockManager.dispose(),this.flockManager=null),this.fishRenderer&&(this.fishRenderer.dispose(),this.fishRenderer=null),this.sharkRenderer&&(this.sharkRenderer.dispose(),this.sharkRenderer=null),this.underwaterEnvironment&&(this.underwaterEnvironment.dispose(),this.underwaterEnvironment=null),this.seaFloorModel&&(this.seaFloorModel.dispose(),this.seaFloorModel=null),this.kelpForest&&(this.kelpForest.dispose(),this.kelpForest=null),this.jellyfishBloom&&(this.jellyfishBloom.dispose(),this.jellyfishBloom=null),yR(),dR(),wR(),this.scene.traverse(e=>{e instanceof Ke&&(e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose()))}),this.volumetricPass&&this.volumetricPass.dispose(),this.godRaysPass&&this.godRaysPass.dispose(),this.bloomPass&&this.bloomPass.dispose(),this.outputPass&&this.outputPass.dispose(),this.composer&&this.composer.dispose(),this.envRenderTarget&&(this.envRenderTarget.dispose(),this.envRenderTarget=null),this.scene.environment=null,this.controls&&this.controls.dispose(),this.renderer&&(this.renderer.dispose(),this.renderer.domElement&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement)),this.isPaused=!0}}const QR=()=>{const n=At.useRef(null),e=At.useRef(null),t=Je(s=>s.performance.isPaused),i=Je(s=>s.camera),r=Je(s=>s.actions);return At.useEffect(()=>{if(!n.current)return;e.current=new ZR(n.current);let s,o=0;const a=l=>{if(e.current&&(e.current.update(),l-o>500)){o=l;const c=e.current.getStats();r.updatePerformance({fps:c.fps,memoryUsage:c.memory,fishCount:c.fishCount,averageSpeed:c.averageSpeed,visibleFish:c.visibleFish,cullingEnabled:c.cullingEnabled})}s=requestAnimationFrame(a)};return s=requestAnimationFrame(a),()=>{s&&cancelAnimationFrame(s),e.current&&e.current.dispose()}},[r]),At.useEffect(()=>{e.current&&e.current.setPaused(t)},[t]),At.useEffect(()=>{e.current&&e.current.updateCamera(i)},[i]),A.jsx("div",{ref:n,className:"w-full h-full bg-water-deep",style:{background:"linear-gradient(to bottom, var(--water-surface), var(--water-deep))"}})},Ve=({label:n,value:e,min:t,max:i,step:r=.1,precision:s=2,unit:o="",onChange:a})=>{const l=Math.max(0,Math.min(100,(e-t)/(i-t)*100));return A.jsxs("div",{className:"group py-1 select-none",children:[A.jsxs("div",{className:"flex items-center justify-between mb-1.5",children:[A.jsx("label",{className:"text-[13px] font-medium text-slate-200 group-hover:text-white transition-colors",children:n}),A.jsxs("span",{className:"font-mono text-xs font-semibold text-[#38bdf8] bg-sky-500/15 px-2 py-0.5 rounded-md border border-sky-400/25 shadow-sm",children:[e.toFixed(s),o]})]}),A.jsxs("div",{className:"relative flex items-center h-4",children:[A.jsx("div",{className:"absolute left-0 right-0 h-2 bg-white/10 rounded-full overflow-hidden",children:A.jsx("div",{className:"h-full bg-gradient-to-r from-[#2fa1d6] to-[#38bdf8] rounded-full transition-all duration-75",style:{width:`${l}%`}})}),A.jsx("input",{type:"range",min:t,max:i,step:r,value:e,onChange:c=>a(parseFloat(c.target.value)),className:"relative w-full h-4 opacity-0 cursor-ew-resize z-10"}),A.jsx("div",{className:"absolute w-3.5 h-3.5 rounded-full bg-white shadow-md pointer-events-none transform -translate-x-1/2 transition-transform group-hover:scale-125 border border-sky-400/40",style:{left:`${l}%`}})]})]})},xn=({label:n,checked:e,onChange:t,description:i})=>A.jsxs("div",{onClick:()=>t(!e),className:"flex items-center justify-between py-2 px-1 cursor-pointer group select-none hover:bg-white/5 rounded-lg transition-colors",children:[A.jsxs("div",{children:[A.jsx("div",{className:"text-[13px] font-medium text-slate-200 group-hover:text-white transition-colors",children:n}),i&&A.jsx("div",{className:"text-[11px] text-slate-400 mt-0.5",children:i})]}),A.jsx("div",{className:`relative w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ease-in-out ${e?"bg-[#2fa1d6]":"bg-white/20"}`,children:A.jsx("div",{className:`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out ${e?"translate-x-5":"translate-x-0"}`})})]}),G0=[{id:"boids",label:"School & Boids",icon:"🐟",subtabs:[{id:"forces",label:"Forces"},{id:"cyclone",label:"Whirlpool"},{id:"perception",label:"Perception"},{id:"elasticity",label:"Elasticity"},{id:"presets",label:"Presets"}]},{id:"shark",label:"Predator & Shark",icon:"🦈",subtabs:[{id:"patrol",label:"Patrol"},{id:"panic",label:"Evasion"}]},{id:"fish",label:"Fish & Population",icon:"🐠",subtabs:[{id:"population",label:"Population"},{id:"material",label:"Material"},{id:"swimming",label:"Locomotion"}]},{id:"ocean",label:"Ocean & World",icon:"🌊",subtabs:[{id:"water",label:"Atmosphere"},{id:"fx",label:"Visual FX"},{id:"seabed",label:"Seabed"}]},{id:"camera",label:"Camera & System",icon:"🎬",subtabs:[{id:"views",label:"Views"},{id:"system",label:"System"}]}],JR=()=>{const{ui:n,parameters:e,actions:t,sharkVisible:i,sharkPatrol:r}=Je(),[s,o]=At.useState("boids"),[a,l]=At.useState(null),[c,u]=At.useState({boids:"forces",shark:"patrol",fish:"population",ocean:"water",camera:"views"}),d=async h=>{try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(h),!0}catch{}const v=document.createElement("textarea");v.value=h,v.style.position="fixed",v.style.left="-999999px",v.style.top="-999999px",document.body.appendChild(v),v.focus(),v.select();try{return document.execCommand("copy"),v.remove(),!0}catch{return v.remove(),!1}},f=async h=>{let v="";h==="json"?v=JSON.stringify(e,null,2):h==="behavior"?v=`// Sardines Simulation - Behavior Parameters
export const customBehavior = ${JSON.stringify(e.behavior,null,2)};`:v=`// Sardines GPU Flocking Simulation - Parameters Export
// Generated: ${new Date().toISOString()}

export const defaultBehavior = {
  cohesionStrength: ${e.behavior.cohesionStrength},
  separationStrength: ${e.behavior.separationStrength},
  alignmentStrength: ${e.behavior.alignmentStrength},
  neighborRadius: ${e.behavior.neighborRadius},
  separationRadius: ${e.behavior.separationRadius},
  collisionRadius: ${e.behavior.collisionRadius},
  socialWeight: ${e.behavior.socialWeight},
  individualWeight: ${e.behavior.individualWeight},
  maxTurnRate: ${e.behavior.maxTurnRate},
  accelerationRate: ${e.behavior.accelerationRate},
  directionChangeInterval: ${e.behavior.directionChangeInterval},
  turnSmoothness: ${e.behavior.turnSmoothness},
  waveDelayFactor: ${e.behavior.waveDelayFactor},
  clusterBias: ${e.behavior.clusterBias},
  edgeSpeedMultiplier: ${e.behavior.edgeSpeedMultiplier},
  burstMultiplier: ${e.behavior.burstMultiplier},
  compressionStrength: ${e.behavior.compressionStrength},
  baitBallDuration: ${e.behavior.baitBallDuration},
  recoveryDuration: ${e.behavior.recoveryDuration},
  seabedAvoidanceStrength: ${e.behavior.seabedAvoidanceStrength},
  obstacleLookAheadDistance: ${e.behavior.obstacleLookAheadDistance},
  preferredDepthBand: ${e.behavior.preferredDepthBand},
  undulationFrequency: ${e.behavior.undulationFrequency},
  undulationAmplitude: ${e.behavior.undulationAmplitude}
};

export const defaultPhysics = {
  maxSpeed: ${e.physics.maxSpeed},
  maxForce: ${e.physics.maxForce},
  maxAcceleration: ${e.physics.maxAcceleration}
};

export const defaultRendering = {
  fishCount: ${e.rendering.fishCount},
  modelScale: ${e.rendering.modelScale},
  lightingIntensity: ${e.rendering.lightingIntensity},
  metalness: ${e.rendering.metalness},
  roughness: ${e.rendering.roughness},
  envMapIntensity: ${e.rendering.envMapIntensity},
  emissiveIntensity: ${e.rendering.emissiveIntensity},
  fogDensity: ${e.rendering.fogDensity},
  fogColor: '${e.rendering.fogColor}',
  particleCount: ${e.rendering.particleCount},
  particleOpacity: ${e.rendering.particleOpacity},
  blueFilterIntensity: ${e.rendering.blueFilterIntensity},
  selectedSpecies: '${e.rendering.selectedSpecies}'
};
`,await d(v)&&(l(h),setTimeout(()=>l(null),2500))};if(!n.sidebarVisible)return null;const p=h=>{o(s===h?null:h)},g=(h,v)=>{u(y=>({...y,[h]:v}))},x=G0.find(h=>h.id===s),m=s?c[s]:"";return A.jsxs("div",{className:"fixed inset-0 pointer-events-none z-[10000]",children:[x&&A.jsxs("div",{id:"sidebar-flyout-subpanel",className:"pointer-events-auto fixed right-[228px] md:right-[244px] top-4 bottom-4 w-[340px] md:w-[380px] bg-[#081524]/95 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-6 duration-200",children:[A.jsxs("div",{className:"flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-white/[0.02]",children:[A.jsxs("div",{className:"flex items-center gap-2.5",children:[A.jsx("span",{className:"text-xl",children:x.icon}),A.jsxs("div",{children:[A.jsx("h3",{className:"text-sm font-bold text-white tracking-wide",children:x.label}),A.jsxs("span",{className:"text-[11px] text-slate-400 font-medium",children:["Configuring ",x.subtabs.find(h=>h.id===m)?.label]})]})]}),A.jsx("button",{type:"button",onClick:()=>o(null),className:"w-7 h-7 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors",title:"Close sub-panel",children:"✕"})]}),A.jsx("div",{className:"flex items-center gap-1.5 p-2 bg-black/20 border-b border-white/10 overflow-x-auto no-scrollbar",children:x.subtabs.map(h=>{const v=m===h.id;return A.jsx("button",{type:"button",onClick:()=>g(x.id,h.id),className:`flex-1 min-w-[70px] py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap text-center ${v?"bg-[#2fa1d6] text-white shadow-md shadow-[#2fa1d6]/30":"bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white"}`,children:h.label},h.id)})}),A.jsxs("div",{className:"flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4",children:[s==="boids"&&A.jsxs(A.Fragment,{children:[m==="forces"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Reynolds Steering Forces"}),A.jsx(Ve,{label:"Cohesion (Bait Ball Pull)",value:e.behavior.cohesionStrength,min:0,max:5,step:.1,onChange:h=>t.updateParameter("behavior","cohesionStrength",h)}),A.jsx(Ve,{label:"Alignment (Velocity Sync)",value:e.behavior.alignmentStrength,min:0,max:5,step:.1,onChange:h=>t.updateParameter("behavior","alignmentStrength",h)}),A.jsx(Ve,{label:"Separation (Collision Avoid)",value:e.behavior.separationStrength,min:0,max:5,step:.1,onChange:h=>t.updateParameter("behavior","separationStrength",h)}),A.jsxs("div",{className:"pt-2 border-t border-white/10",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2",children:"Social Weighting"}),A.jsx(Ve,{label:"Social Influence Weight",value:e.behavior.socialWeight,min:0,max:1,step:.05,onChange:h=>t.updateParameter("behavior","socialWeight",h)}),A.jsx(Ve,{label:"Individual Wander Weight",value:e.behavior.individualWeight,min:0,max:1,step:.05,onChange:h=>t.updateParameter("behavior","individualWeight",h)})]}),A.jsx("div",{className:"pt-2 border-t border-white/10",children:A.jsxs("button",{type:"button",onClick:()=>t.triggerWhirlpool(),className:"w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-600/40 via-sky-500/40 to-blue-600/40 hover:from-cyan-500/60 hover:to-blue-500/60 border border-cyan-400/40 text-cyan-200 hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-900/30 cursor-pointer active:scale-95",children:[A.jsx("span",{className:"text-base animate-spin",style:{animationDuration:"4s"},children:"🌀"}),A.jsx("span",{children:"Trigger Oceanic Whirlpool"})]})})]}),m==="cyclone"&&A.jsxs("div",{className:"space-y-4",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Oceanic Whirlpool & Cyclone Vortex"}),A.jsxs("div",{className:"bg-gradient-to-br from-cyan-950/40 to-blue-950/40 p-3.5 rounded-xl border border-cyan-500/30 space-y-3",children:[A.jsxs("div",{className:"flex items-center gap-2 text-cyan-300 font-semibold text-xs",children:[A.jsx("span",{className:"text-lg",children:"🌀"}),A.jsx("span",{children:"Bait-Ball Cyclone Simulator"})]}),A.jsx("p",{className:"text-[11px] text-slate-300 leading-relaxed",children:"Sardines naturally congregate into dynamic rotating cyclones every ~18s to confuse predators, spiraling in a 3D helical vortex."}),A.jsxs("button",{type:"button",onClick:()=>t.triggerWhirlpool(),className:"w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/30 cursor-pointer active:scale-95",children:[A.jsx("span",{className:"text-base",children:"🌀"}),A.jsx("span",{children:"Engage Whirlpool Cyclone Now"})]})]}),A.jsxs("div",{className:"space-y-3",children:[A.jsx(Ve,{label:"Vortex Rotational Strength",value:e.behavior.whirlpoolStrength??1.8,min:.5,max:4,step:.1,onChange:h=>t.updateParameter("behavior","whirlpoolStrength",h)}),A.jsx(Ve,{label:"Vortex Suction Radius",value:e.behavior.whirlpoolRadius??110,min:40,max:200,step:5,unit:"u",onChange:h=>t.updateParameter("behavior","whirlpoolRadius",h)})]})]}),m==="perception"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Sensory Awareness Radii"}),A.jsx(Ve,{label:"Neighbor Perception Reach",value:e.behavior.neighborRadius,min:10,max:150,step:1,unit:"u",onChange:h=>t.updateParameter("behavior","neighborRadius",h)}),A.jsx(Ve,{label:"Personal Separation Bubble",value:e.behavior.separationRadius,min:2,max:30,step:.5,unit:"u",onChange:h=>t.updateParameter("behavior","separationRadius",h)}),A.jsx(Ve,{label:"Direct Collision Boundary",value:e.behavior.collisionRadius,min:1,max:20,step:.5,unit:"u",onChange:h=>t.updateParameter("behavior","collisionRadius",h)})]}),m==="elasticity"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"School Hydrodynamics & Wave"}),A.jsx(Ve,{label:"Wave Delay Factor",value:e.behavior.waveDelayFactor,min:0,max:1,step:.05,onChange:h=>t.updateParameter("behavior","waveDelayFactor",h)}),A.jsx(Ve,{label:"Cluster Core Bias",value:e.behavior.clusterBias,min:0,max:1,step:.05,onChange:h=>t.updateParameter("behavior","clusterBias",h)}),A.jsx(Ve,{label:"Edge Fish Speed Multiplier",value:e.behavior.edgeSpeedMultiplier,min:1,max:3,step:.1,onChange:h=>t.updateParameter("behavior","edgeSpeedMultiplier",h)})]}),m==="presets"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Curated Schooling Formations"}),A.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"calm",name:"Calm Flow",desc:"Relaxed gliding"},{id:"tight",name:"Tight Bait Ball",desc:"Dense defensive sphere"},{id:"aggressive",name:"Aggressive",desc:"Fast darting turns"},{id:"gentle",name:"Gentle Drift",desc:"Smooth lazy drift"},{id:"scattered",name:"Scattered",desc:"Loose open foraging"},{id:"chaotic",name:"Chaotic Swarm",desc:"Frenetic schooling"},{id:"organized",name:"Organized Wave",desc:"Parallel undulation"},{id:"minimal",name:"Minimalist",desc:"Clean quiet school"}].map(h=>{const v=n.selectedBehaviorPreset===h.id;return A.jsxs("button",{type:"button",onClick:()=>t.loadPreset(h.id),className:`p-2.5 rounded-xl text-left transition-all border cursor-pointer ${v?"bg-[#2fa1d6]/20 border-[#2fa1d6] text-white shadow-lg shadow-[#2fa1d6]/20":"bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white"}`,children:[A.jsx("div",{className:"text-xs font-bold",children:h.name}),A.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:h.desc})]},h.id)})})]})]}),s==="shark"&&A.jsxs(A.Fragment,{children:[m==="patrol"&&A.jsxs("div",{className:"space-y-4",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Predator State & Patrol"}),A.jsxs("div",{className:"bg-white/5 p-3 rounded-xl border border-white/10 space-y-2",children:[A.jsx(xn,{label:"3-Shark Pack Active",description:"Apex leader and two flanker Great Whites swimming in pack formation",checked:i,onChange:h=>t.setSharkVisible(h)}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Autonomous Hunting Patrol",description:"Sharks autonomously stalk and coordinate hunting on the bait ball",checked:r,onChange:h=>t.setSharkPatrol(h)})})]}),A.jsx("div",{className:"space-y-3",children:A.jsx(Ve,{label:"Shark Pack Scale",value:e.behavior.sharkScale??8.5,min:3,max:25,step:.5,unit:"u",onChange:h=>t.updateParameter("behavior","sharkScale",h)})}),A.jsxs("div",{className:"p-3 bg-sky-500/10 border border-sky-400/20 rounded-xl text-xs text-sky-200",children:["💡 ",A.jsx("strong",{children:"Tip:"})," You can hold ",A.jsx("kbd",{className:"px-1.5 py-0.5 bg-black/40 rounded border border-white/20 font-mono text-[11px]",children:"Ctrl"})," and click anywhere in the water to send the shark pack attacking that location!"]})]}),m==="panic"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Evasion & Scatter Dynamics"}),A.jsx(Ve,{label:"Burst Evasion Speed",value:e.behavior.burstMultiplier,min:1,max:5,step:.1,unit:"x",onChange:h=>t.updateParameter("behavior","burstMultiplier",h)}),A.jsx(Ve,{label:"Bait Ball Compression Strength",value:e.behavior.compressionStrength,min:0,max:10,step:.5,onChange:h=>t.updateParameter("behavior","compressionStrength",h)}),A.jsx(Ve,{label:"Panic Duration (ms)",value:e.behavior.baitBallDuration,min:1e3,max:8e3,step:250,precision:0,unit:"ms",onChange:h=>t.updateParameter("behavior","baitBallDuration",h)}),A.jsx(Ve,{label:"Recovery Regroup Time (ms)",value:e.behavior.recoveryDuration,min:2e3,max:12e3,step:500,precision:0,unit:"ms",onChange:h=>t.updateParameter("behavior","recoveryDuration",h)})]})]}),s==="fish"&&A.jsxs(A.Fragment,{children:[m==="population"&&A.jsxs("div",{className:"space-y-4",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Population & Mesh Sizing"}),A.jsx(Ve,{label:"Fish Count",value:e.rendering.fishCount,min:500,max:5e4,step:100,precision:0,onChange:h=>t.updateParameter("rendering","fishCount",h)}),A.jsx("div",{className:"flex gap-1.5 pt-1",children:[1e3,5e3,1e4,25e3,5e4].map(h=>A.jsx("button",{type:"button",onClick:()=>t.updateParameter("rendering","fishCount",h),className:`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${e.rendering.fishCount===h?"bg-[#2fa1d6] text-white shadow-md shadow-[#2fa1d6]/30":"bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white"}`,children:h>=1e3?`${h/1e3}k`:h},h))}),A.jsxs("div",{className:"pt-2 border-t border-white/10 space-y-1.5",children:[A.jsxs("div",{className:"flex items-center justify-between",children:[A.jsx("label",{className:"text-xs font-medium text-slate-300",children:"Render Resolution Scale"}),A.jsxs("span",{className:"text-[11px] font-mono text-[#2fa1d6] font-bold",children:[((e.rendering.resolutionScale??1)*100).toFixed(0),"%"]})]}),A.jsx("div",{className:"flex gap-1.5",children:[{label:"0.85x Ultra",value:.85},{label:"1.0x 60FPS",value:1},{label:"1.25x Crisp",value:1.25}].map(h=>A.jsx("button",{type:"button",onClick:()=>t.updateParameter("rendering","resolutionScale",h.value),className:`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${(e.rendering.resolutionScale??1)===h.value?"bg-[#2fa1d6] text-white shadow-md shadow-[#2fa1d6]/30":"bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white"}`,children:h.label},h.value))})]}),A.jsx(Ve,{label:"Fish Model Scale",value:e.rendering.modelScale,min:.5,max:6,step:.1,onChange:h=>t.updateParameter("rendering","modelScale",h)}),A.jsxs("div",{className:"pt-2 border-t border-white/10",children:[A.jsx("label",{className:"block text-xs font-medium text-slate-300 mb-1.5",children:"Selected Species"}),A.jsxs("select",{className:"w-full bg-black/40 text-slate-200 border border-white/20 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#2fa1d6] transition-colors cursor-pointer",value:e.rendering.selectedSpecies,onChange:h=>t.updateParameter("rendering","selectedSpecies",h.target.value),children:[A.jsx("option",{value:"sardine",children:"Pacific Sardine (High Detail)"}),A.jsx("option",{value:"tropical",children:"Tropical Reef Fish (Animated)"}),A.jsx("option",{value:"school",children:"Oceanic Fish School"}),A.jsx("option",{value:"mixed",children:"Mixed Species Combination"})]})]})]}),m==="material"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Scale Shimmer & Lighting Optics"}),A.jsx(Ve,{label:"Metallic Sheen",value:e.rendering.metalness,min:0,max:1,step:.05,onChange:h=>t.updateParameter("rendering","metalness",h)}),A.jsx(Ve,{label:"Scale Smoothness",value:1-e.rendering.roughness,min:0,max:1,step:.05,onChange:h=>t.updateParameter("rendering","roughness",1-h)}),A.jsx(Ve,{label:"Environment Reflection",value:e.rendering.envMapIntensity,min:0,max:5,step:.1,onChange:h=>t.updateParameter("rendering","envMapIntensity",h)}),A.jsx(Ve,{label:"Subsurface Glow / Emissive",value:e.rendering.emissiveIntensity,min:0,max:1,step:.05,onChange:h=>t.updateParameter("rendering","emissiveIntensity",h)})]}),m==="swimming"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Locomotion & Spine Undulation"}),A.jsx(Ve,{label:"Max Swimming Speed",value:e.physics.maxSpeed,min:20,max:300,step:5,precision:0,onChange:h=>t.updateParameter("physics","maxSpeed",h)}),A.jsx(Ve,{label:"Acceleration Snappiness",value:e.behavior.accelerationRate,min:1,max:20,step:.5,onChange:h=>t.updateParameter("behavior","accelerationRate",h)}),A.jsx(Ve,{label:"Turn Rate Agility",value:e.behavior.maxTurnRate,min:.5,max:10,step:.2,onChange:h=>t.updateParameter("behavior","maxTurnRate",h)}),A.jsx(Ve,{label:"Spine Undulation Freq",value:e.behavior.undulationFrequency,min:1,max:10,step:.5,onChange:h=>t.updateParameter("behavior","undulationFrequency",h)}),A.jsx(Ve,{label:"Spine Undulation Amp",value:e.behavior.undulationAmplitude,min:.1,max:1,step:.05,onChange:h=>t.updateParameter("behavior","undulationAmplitude",h)})]})]}),s==="ocean"&&A.jsxs(A.Fragment,{children:[m==="water"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Water Optics & Particulates"}),A.jsx(Ve,{label:"Deep Blue Oceanic Filter",value:e.rendering.blueFilterIntensity,min:0,max:2,step:.05,onChange:h=>t.updateParameter("rendering","blueFilterIntensity",h)}),A.jsx(Ve,{label:"Underwater Fog Density",value:e.rendering.fogDensity,min:0,max:.03,step:5e-4,precision:4,onChange:h=>t.updateParameter("rendering","fogDensity",h)}),A.jsx(Ve,{label:"Floating Marine Snow Count",value:e.rendering.particleCount,min:100,max:5e3,step:100,precision:0,onChange:h=>t.updateParameter("rendering","particleCount",h)}),A.jsx(Ve,{label:"Particle Opacity",value:e.rendering.particleOpacity,min:0,max:1,step:.05,onChange:h=>t.updateParameter("rendering","particleOpacity",h)}),A.jsx(Ve,{label:"Sunlight Illumination",value:e.rendering.lightingIntensity,min:0,max:5,step:.1,onChange:h=>t.updateParameter("rendering","lightingIntensity",h)})]}),m==="fx"&&A.jsxs("div",{className:"space-y-4",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Graphics Quality Presets"}),A.jsx("div",{className:"flex gap-1.5",children:[{id:"performance",label:"Perf"},{id:"balanced",label:"Balanced"},{id:"cinematic",label:"Cinematic"}].map(h=>{const v=(e.rendering.graphicsQuality??"cinematic")===h.id;return A.jsx("button",{type:"button",onClick:()=>t.applyGraphicsQuality(h.id),className:`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${v?"bg-[#2fa1d6] border-[#2fa1d6] text-white shadow-md shadow-[#2fa1d6]/30":"bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white"}`,children:h.label},h.id)})}),A.jsxs("div",{className:"space-y-3 pt-1",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider",children:"Optical Tuning"}),A.jsx(Ve,{label:"ACES Exposure",value:e.rendering.toneMappingExposure??1.08,min:.5,max:2,step:.02,onChange:h=>t.updateParameter("rendering","toneMappingExposure",h)}),A.jsx(Ve,{label:"Water Caustics",value:e.rendering.causticsIntensity??1,min:0,max:2,step:.05,onChange:h=>t.updateParameter("rendering","causticsIntensity",h)}),A.jsx(Ve,{label:"Fresnel Rim Shimmer",value:e.rendering.fresnelIntensity??1,min:0,max:2,step:.05,onChange:h=>t.updateParameter("rendering","fresnelIntensity",h)}),A.jsx(Ve,{label:"Bloom Strength",value:e.rendering.bloomStrength??.28,min:0,max:1,step:.02,onChange:h=>t.updateParameter("rendering","bloomStrength",h)})]}),A.jsxs("div",{className:"bg-white/5 p-3 rounded-xl border border-white/10 space-y-2.5",children:[A.jsx(xn,{label:"Selective Bloom",description:"Tight HDR halos on bright sunlit scale glints",checked:e.rendering.bloomEnabled??!0,onChange:h=>t.updateParameter("rendering","bloomEnabled",h)}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Screen-Space God Rays",description:"Occluded shafts radiating from overhead sun",checked:e.rendering.godRaysEnabled??!0,onChange:h=>t.updateParameter("rendering","godRaysEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Snell's Window Surface",description:"Refracted sky ceiling above the ocean school",checked:e.rendering.waterSurfaceEnabled??!0,onChange:h=>t.updateParameter("rendering","waterSurfaceEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Kelp, Corals & Reef Flora",description:"Towering giant kelp, branching corals, sea fans & seagrass meadows",checked:e.rendering.kelpEnabled??!0,onChange:h=>t.updateParameter("rendering","kelpEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Event Bubble Streams",description:"Rising bubbles from sharks, vents & whirlpools",checked:e.rendering.bubblesEnabled??!0,onChange:h=>t.updateParameter("rendering","bubblesEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Localized Seabed Mist",description:"Soft abyssal silt haze hugging the ocean floor",checked:e.rendering.mistEnabled??!0,onChange:h=>t.updateParameter("rendering","mistEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Shark & School Shadows",description:"Distance-softened sunlight shadows cast onto sand & corals",checked:e.rendering.heroShadowsEnabled??!0,onChange:h=>t.updateParameter("rendering","heroShadowsEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Seabed Contact AO",description:"Soft contact darkening grounding corals, rocks & kelp holdfasts",checked:e.rendering.contactAoEnabled??!0,onChange:h=>t.updateParameter("rendering","contactAoEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Bioluminescent Night Dive",description:"Midnight abyss, glowing coral tips, pulsing plankton & HDR bloom",checked:e.rendering.bioluminescenceEnabled??!1,onChange:h=>t.updateParameter("rendering","bioluminescenceEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Moon Jellyfish Bloom",description:"Pulsing ghostly translucent Moon Jellyfish bloom",checked:e.rendering.jellyfishEnabled??!0,onChange:h=>t.updateParameter("rendering","jellyfishEnabled",h)})}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"3D Volumetric Sunbeams",description:"Raymarched underwater light shafts with 3D shark & school occlusion",checked:e.rendering.volumetricLightingEnabled??!0,onChange:h=>t.updateParameter("rendering","volumetricLightingEnabled",h)})})]})]}),m==="seabed"&&A.jsxs("div",{className:"space-y-4",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Seabed & Boundaries"}),A.jsxs("div",{className:"bg-white/5 p-3 rounded-xl border border-white/10 space-y-2",children:[A.jsx(xn,{label:"Coral Sea Floor Model",description:"Realistic underwater coral terrain below",checked:e.seaFloor.enabled,onChange:()=>t.toggleSeaFloor()}),A.jsx("div",{className:"border-t border-white/10 pt-2",children:A.jsx(xn,{label:"Swimmable Area Boundary Box",description:"Display bounding cage helper lines",checked:e.walls.showSwimmableArea,onChange:()=>t.updateWallParameter("showSwimmableArea",!e.walls.showSwimmableArea)})})]}),A.jsx(Ve,{label:"Seabed Avoidance Force",value:e.behavior.seabedAvoidanceStrength,min:0,max:5,step:.2,onChange:h=>t.updateParameter("behavior","seabedAvoidanceStrength",h)}),A.jsx(Ve,{label:"Obstacle Lookahead Distance",value:e.behavior.obstacleLookAheadDistance,min:5,max:50,step:1,unit:"u",onChange:h=>t.updateParameter("behavior","obstacleLookAheadDistance",h)})]})]}),s==="camera"&&A.jsxs(A.Fragment,{children:[m==="views"&&A.jsxs("div",{className:"space-y-3",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Cinematic Camera Presets"}),A.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"default",name:"Overview",desc:"Wide ocean angle"},{id:"single-fish",name:"Single Sardine",desc:"Intimate companion"},{id:"follow",name:"Follow School",desc:"Trailing bait ball"},{id:"action",name:"Action Cam",desc:"Dynamic chase view"},{id:"dolly-cam",name:"Dolly View",desc:"Smooth cinematic track"},{id:"close",name:"Macro View",desc:"High-detail close up"}].map(h=>{const v=n.selectedCameraPreset===h.id;return A.jsxs("button",{type:"button",onClick:()=>t.loadCameraPreset(h.id),className:`p-2.5 rounded-xl text-left transition-all border cursor-pointer ${v?"bg-emerald-500/20 border-emerald-400 text-white shadow-lg shadow-emerald-500/20":"bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white"}`,children:[A.jsx("div",{className:"text-xs font-bold",children:h.name}),A.jsx("div",{className:"text-[10px] text-slate-400 mt-0.5",children:h.desc})]},h.id)})})]}),m==="system"&&A.jsxs("div",{className:"space-y-4",children:[A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Code Export & Utilities"}),A.jsxs("div",{className:"p-3.5 bg-gradient-to-br from-cyan-950/40 to-slate-900/60 border border-cyan-500/30 rounded-xl space-y-3",children:[A.jsxs("div",{className:"flex items-center justify-between",children:[A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx("span",{className:"text-base",children:"📋"}),A.jsx("span",{className:"font-semibold text-white text-xs",children:"Copy Parameters Code"})]}),A.jsx("span",{className:"text-[10px] font-mono text-cyan-300 bg-cyan-500/20 border border-cyan-400/30 px-1.5 py-0.5 rounded",children:"TS / JS"})]}),A.jsxs("p",{className:"text-[11px] text-slate-300 leading-relaxed",children:["Copy live parameters formatted as clean constants ready to paste into ",A.jsx("code",{className:"text-cyan-300 font-mono",children:"simulationStore.ts"}),"."]}),A.jsxs("div",{className:"space-y-2 pt-1",children:[A.jsxs("button",{id:"flyout-copy-full-btn",type:"button",onClick:()=>f("all"),className:`w-full py-2.5 px-3 rounded-lg border text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md ${a==="all"?"bg-emerald-500/30 border-emerald-400 text-emerald-200 shadow-emerald-500/30":"bg-cyan-500/20 hover:bg-cyan-500/30 border-cyan-400/40 text-cyan-200 hover:text-white shadow-cyan-500/10"}`,children:[A.jsx("span",{className:"text-sm",children:a==="all"?"✓":"📋"}),A.jsx("span",{children:a==="all"?"Copied Full Parameters!":"Copy Full Config (TS Constants)"})]}),A.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[A.jsxs("button",{type:"button",onClick:()=>f("behavior"),className:`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${a==="behavior"?"bg-emerald-500/30 border-emerald-400 text-emerald-200":"bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white"}`,children:[A.jsx("span",{children:a==="behavior"?"✓":"🐟"}),A.jsx("span",{children:"Behavior Only"})]}),A.jsxs("button",{type:"button",onClick:()=>f("json"),className:`py-1.5 px-2 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${a==="json"?"bg-emerald-500/30 border-emerald-400 text-emerald-200":"bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white"}`,children:[A.jsx("span",{children:a==="json"?"✓":"📦"}),A.jsx("span",{children:"Raw JSON"})]})]})]})]}),A.jsx("div",{className:"text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1",children:"Simulation Actions"}),A.jsxs("button",{type:"button",onClick:t.resetSimulation,className:"w-full py-2.5 px-4 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold tracking-wide uppercase transition-all shadow-md shadow-rose-500/10 cursor-pointer flex items-center justify-center gap-2",children:[A.jsx("span",{children:"🔄"}),A.jsx("span",{children:"Reset Simulation Defaults"})]}),A.jsxs("div",{className:"p-3 bg-white/5 border border-white/10 rounded-xl space-y-2 text-xs text-slate-300",children:[A.jsx("div",{className:"font-semibold text-white mb-1",children:"Keyboard Shortcuts"}),A.jsxs("div",{className:"flex justify-between items-center",children:[A.jsx("span",{children:"Toggle Sidebar"}),A.jsx("kbd",{className:"px-2 py-0.5 bg-black/40 rounded border border-white/20 font-mono text-[11px]",children:"B"})]}),A.jsxs("div",{className:"flex justify-between items-center",children:[A.jsx("span",{children:"Toggle Bottom HUD"}),A.jsx("kbd",{className:"px-2 py-0.5 bg-black/40 rounded border border-white/20 font-mono text-[11px]",children:"H"})]}),A.jsxs("div",{className:"flex justify-between items-center",children:[A.jsx("span",{children:"Cycle Camera Preset"}),A.jsx("kbd",{className:"px-2 py-0.5 bg-black/40 rounded border border-white/20 font-mono text-[11px]",children:"C"})]}),A.jsxs("div",{className:"flex justify-between items-center",children:[A.jsx("span",{children:"Direct Shark Attack"}),A.jsx("kbd",{className:"px-2 py-0.5 bg-black/40 rounded border border-white/20 font-mono text-[11px]",children:"Ctrl + Click"})]})]})]})]})]})]}),A.jsxs("div",{id:"sidebar-primary-dock",className:"pointer-events-auto fixed right-4 top-4 bottom-4 w-[200px] md:w-[220px] bg-[#081524]/90 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl flex flex-col justify-between p-3.5 select-none",children:[A.jsxs("div",{children:[A.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3 border-b border-white/10",children:[A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-[#2fa1d6] animate-pulse shadow-sm shadow-[#2fa1d6]"}),A.jsx("h2",{className:"text-sm font-bold text-white tracking-wide",children:"Controls"})]}),A.jsx("button",{type:"button",onClick:t.toggleSidebar,className:"w-6 h-6 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors",title:"Hide sidebar (B)",children:"✕"})]}),A.jsx("nav",{className:"space-y-1.5","aria-label":"Simulation Categories",children:G0.map(h=>{const v=s===h.id;return A.jsxs("button",{id:`sidebar-category-${h.id}`,type:"button",onClick:()=>p(h.id),className:`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer border ${v?"bg-[#2fa1d6]/20 border-[#2fa1d6]/50 text-white shadow-lg shadow-[#2fa1d6]/20 font-semibold":"bg-white/5 hover:bg-white/10 border-white/5 text-slate-300 hover:text-white"}`,children:[A.jsxs("div",{className:"flex items-center gap-2.5",children:[A.jsx("span",{className:"text-lg",children:h.icon}),A.jsx("span",{className:"text-[13px] font-medium tracking-tight",children:h.label})]}),A.jsx("span",{className:`text-base font-bold transition-transform duration-200 ${v?"text-[#2fa1d6] -translate-x-1":"text-white/30"}`,children:"‹"})]},h.id)})})]}),A.jsxs("div",{className:"pt-3 border-t border-white/10 space-y-2",children:[A.jsxs("button",{id:"sidebar-copy-code-btn",type:"button",onClick:()=>f("all"),className:`w-full py-2 px-3 rounded-xl border text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md ${a==="all"?"bg-emerald-500/25 border-emerald-400 text-emerald-200 shadow-emerald-500/20 scale-[1.02]":"bg-cyan-500/15 hover:bg-cyan-500/25 border-cyan-400/40 text-cyan-300 hover:text-white shadow-cyan-500/10"}`,title:"Copy current parameters formatted for code",children:[A.jsx("span",{children:a==="all"?"✓":"📋"}),A.jsx("span",{children:a==="all"?"Copied to Clipboard!":"Copy Config for Code"})]}),A.jsxs("button",{type:"button",onClick:t.resetSimulation,className:"w-full py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-1.5",children:[A.jsx("span",{children:"🔄"}),A.jsx("span",{children:"Reset Defaults"})]}),A.jsx("div",{className:"text-[10px] text-center text-slate-500 tracking-wider uppercase font-mono",children:"Press 'B' to toggle"})]})]})]})},eP=[1e3,5e3,1e4,25e3,5e4],tP=()=>{const{performance:n,parameters:e,actions:t}=Je(),[i,r]=At.useState(!1),s=At.useRef(null),o=e.rendering.fishCount||n.fishCount||25e3,a=u=>u>=55?"text-success":u>=45?"text-warning":"text-danger";At.useEffect(()=>{const u=d=>{s.current&&!s.current.contains(d.target)&&r(!1)};return i&&document.addEventListener("mousedown",u),()=>{document.removeEventListener("mousedown",u)}},[i]);const l=u=>{const d=parseInt(u.target.value,10);t.updateParameter("rendering","fishCount",d)},c=Math.max(0,Math.min(100,(o-100)/(5e4-100)*100));return A.jsxs("div",{className:"absolute bottom-4 left-4 pointer-events-auto z-40",ref:s,children:[i&&A.jsxs("div",{className:"mb-2.5 p-3.5 w-72 rounded-xl bg-[#0a1624]/90 backdrop-blur-xl border border-white/20 shadow-2xl text-xs select-none animate-in fade-in slide-in-from-bottom-2 duration-200",children:[A.jsxs("div",{className:"flex items-center justify-between mb-3",children:[A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx("span",{className:"font-semibold text-white tracking-wide",children:"Fish Population"}),A.jsx("span",{className:"px-1.5 py-0.5 rounded-md bg-[#2fa1d6]/20 text-[#2fa1d6] font-mono font-bold text-xs",children:o.toLocaleString()})]}),A.jsx("button",{type:"button",onClick:()=>r(!1),className:"w-5 h-5 flex items-center justify-center rounded-md text-white/50 hover:text-white hover:bg-white/10 transition-colors",title:"Close",children:"✕"})]}),A.jsxs("div",{className:"space-y-1.5 mb-3",children:[A.jsxs("div",{className:"relative flex items-center h-5",children:[A.jsx("div",{className:"absolute left-0 right-0 h-2 bg-white/10 rounded-full overflow-hidden",children:A.jsx("div",{className:"h-full bg-gradient-to-r from-[#2fa1d6] to-[#00ffff] rounded-full transition-all duration-75",style:{width:`${c}%`}})}),A.jsx("input",{type:"range",min:500,max:5e4,step:100,value:o,onChange:l,className:"relative w-full h-5 opacity-0 cursor-ew-resize z-10"})]}),A.jsxs("div",{className:"flex justify-between text-[10px] font-mono text-white/40 px-0.5",children:[A.jsx("span",{children:"500"}),A.jsx("span",{children:"25,000"}),A.jsx("span",{children:"50,000"})]})]}),A.jsx("div",{className:"flex items-center gap-1.5 pt-1 border-t border-white/10",children:eP.map(u=>A.jsx("button",{type:"button",onClick:()=>t.updateParameter("rendering","fishCount",u),className:`flex-1 py-1 rounded text-[11px] font-mono transition-all ${o===u?"bg-[#2fa1d6] text-white font-bold shadow-md shadow-[#2fa1d6]/30":"bg-white/5 hover:bg-white/15 text-white/70 hover:text-white"}`,children:u>=1e3?`${u/1e3}k`:u},u))}),A.jsxs("div",{className:"flex items-center gap-1 pt-2 border-t border-white/10 text-[10px]",children:[A.jsx("span",{className:"text-white/50 mr-1",children:"Scale:"}),[{label:"0.85x Ultra",value:.85},{label:"1.0x (60FPS)",value:1},{label:"1.25x Crisp",value:1.25}].map(u=>A.jsx("button",{type:"button",onClick:()=>t.updateParameter("rendering","resolutionScale",u.value),className:`flex-1 py-0.5 rounded text-[10px] font-mono transition-all ${(e.rendering.resolutionScale??1)===u.value?"bg-[#2fa1d6] text-white font-bold shadow-sm shadow-[#2fa1d6]/30":"bg-white/5 hover:bg-white/15 text-white/70 hover:text-white"}`,children:u.label},u.value))]})]}),A.jsxs("div",{className:"glass-hud px-4 py-2 flex items-center gap-4 text-sm bg-bg0/60 backdrop-blur-md rounded-lg border border-white/15 shadow-lg",children:[A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx("span",{className:"text-muted font-semibold text-xs tracking-wider",children:"FPS"}),A.jsx("span",{className:`font-mono font-bold ${a(n.fps)}`,children:n.fps.toFixed(0)})]}),A.jsx("div",{className:"w-px h-4 bg-white/20"}),A.jsxs("button",{id:"hud-fish-button",type:"button",onClick:()=>r(!i),className:`flex items-center gap-2 px-2 py-0.5 -mx-1.5 rounded-md transition-all cursor-pointer group ${i?"bg-[#2fa1d6]/20 border border-[#2fa1d6]/40":"hover:bg-white/10 border border-transparent"}`,title:"Click to adjust fish population",children:[A.jsx("span",{className:"text-muted text-xs group-hover:text-[#2fa1d6] transition-colors font-medium",children:"FISH"}),A.jsx("span",{className:"font-mono font-semibold text-text group-hover:text-white transition-colors",children:o.toLocaleString()}),A.jsx("span",{className:`text-[9px] transition-transform duration-200 ${i?"text-[#2fa1d6] rotate-180":"text-muted group-hover:text-[#2fa1d6]"}`,children:"▲"})]})]})]})},W0=2500,nP=()=>{const n=Je(l=>l.cameraToast),e=Je(l=>l.ui.sidebarVisible),[t,i]=At.useState(!1),[r,s]=At.useState(!1),[o,a]=At.useState(n);return At.useEffect(()=>{if(!n)return;a(n),i(!0),s(!1);const l=setTimeout(()=>{s(!0)},W0-300),c=setTimeout(()=>{i(!1),s(!1)},W0);return()=>{clearTimeout(l),clearTimeout(c)}},[n?.timestamp]),!t||!o?null:A.jsxs(A.Fragment,{children:[A.jsx("div",{id:"camera-preset-toast-banner",className:`fixed top-6 left-1/2 -translate-x-1/2 z-[100000] pointer-events-none transition-all duration-300 ${r?"opacity-0 -translate-y-2 scale-95":"opacity-100 translate-y-0 scale-100"}`,children:A.jsxs("div",{className:"flex items-center gap-3.5 px-5 py-3 rounded-2xl bg-[#06121e]/90 backdrop-blur-2xl border border-cyan-400/40 shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_30px_rgba(0,255,255,0.2)] select-none",children:[A.jsxs("div",{className:"relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/40 text-2xl shadow-inner shadow-cyan-500/20",children:[A.jsx("span",{children:o.icon}),A.jsx("span",{className:"absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00ffff]"})]}),A.jsxs("div",{className:"flex flex-col",children:[A.jsxs("div",{className:"flex items-center gap-2",children:[A.jsx("span",{className:"text-[10px] font-bold uppercase tracking-widest text-cyan-300",children:"Camera Preset"}),A.jsx("span",{className:"w-1 h-1 rounded-full bg-cyan-400/60"}),A.jsx("span",{className:"text-[10px] font-mono text-white/50 bg-white/10 px-1.5 py-0.2 rounded",children:"'C'"})]}),A.jsx("div",{className:"text-base font-extrabold text-white tracking-wide leading-tight mt-0.5",children:o.name}),A.jsx("div",{className:"text-[11px] font-medium text-slate-300 mt-0.5 max-w-[280px] truncate",children:o.desc})]})]})}),A.jsx("div",{id:"camera-preset-toast-pill",className:`fixed bottom-[88px] md:bottom-20 z-[99999] pointer-events-none transition-all duration-300 ${e?"right-[296px] md:right-[316px]":"right-20 md:right-20"} ${r?"opacity-0 translate-x-2":"opacity-100 translate-x-0"}`,children:A.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#081524]/95 backdrop-blur-xl border border-cyan-400/40 text-xs font-semibold text-white shadow-2xl whitespace-nowrap",children:[A.jsx("span",{className:"text-sm",children:o.icon}),A.jsx("span",{className:"text-cyan-300 font-bold",children:o.name})]})})]})};function iP(){const{ui:n,actions:e}=Je();return At.useEffect(()=>{window.useSimulationStore=Je},[]),At.useEffect(()=>{const t=i=>{i.key.toLowerCase()==="h"&&!i.ctrlKey&&!i.altKey&&!i.shiftKey&&e.toggleHUD(),i.key.toLowerCase()==="b"&&!i.ctrlKey&&!i.altKey&&!i.shiftKey&&e.toggleSidebar(),i.key.toLowerCase()==="c"&&!i.ctrlKey&&!i.altKey&&!i.shiftKey&&e.cycleCamera(),i.key.toLowerCase()==="w"&&!i.ctrlKey&&!i.altKey&&!i.shiftKey&&e.triggerWhirlpool()};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[e]),A.jsxs("div",{className:"relative w-full h-full bg-bg0 overflow-hidden",children:[A.jsx(QR,{}),A.jsxs("div",{className:"absolute inset-0 pointer-events-none",children:[A.jsx(nP,{}),n.hudVisible&&A.jsx("div",{className:"pointer-events-auto",children:A.jsx(tP,{})}),n.sidebarVisible&&A.jsx(JR,{})]}),A.jsxs("div",{className:`fixed bottom-8 md:bottom-6 z-[99999] flex flex-col gap-4 transition-all duration-300 ${n.sidebarVisible?"right-[228px] md:right-[248px]":"right-6 md:right-6"}`,children:[A.jsx("button",{onClick:e.triggerWhirlpool,className:"flex items-center justify-center w-12 h-12 bg-cyan-500/30 hover:bg-cyan-500/50 border border-cyan-400/50 backdrop-blur-md rounded-full text-cyan-200 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:scale-110 active:scale-95 cursor-pointer group",title:"Trigger Whirlpool Cyclone (W)",children:A.jsx("span",{className:"text-xl group-hover:rotate-180 transition-transform duration-500",children:"🌀"})}),A.jsx("button",{onClick:e.cycleCamera,className:"flex items-center justify-center w-12 h-12 bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md rounded-full text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-110 cursor-pointer",title:"Cycle Camera (C)",children:A.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[A.jsx("path",{d:"m22 8-6 4 6 4V8Z"}),A.jsx("rect",{width:"14",height:"12",x:"2",y:"6",rx:"2",ry:"2"})]})}),A.jsx("button",{onClick:e.toggleSidebar,className:"flex items-center justify-center w-12 h-12 bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-md rounded-full text-white transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:rotate-90 hover:scale-110 cursor-pointer",title:"Toggle Settings (B)",children:A.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[A.jsx("circle",{cx:"12",cy:"12",r:"3"}),A.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"})]})})]})]})}Yh.createRoot(document.getElementById("root")).render(A.jsx(nv.StrictMode,{children:A.jsx(iP,{})}));
//# sourceMappingURL=index-cf0d21e9.js.map
