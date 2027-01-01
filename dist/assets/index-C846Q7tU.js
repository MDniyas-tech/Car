(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const il="188",Ru=0,ql=1,Cu=2,Fr=1,_h=2,Ps=3,An=0,ai=1,qe=2,Tn=0,is=1,Qe=2,Yl=3,Kl=4,Pu=5,jn=100,Lu=101,Iu=102,Du=103,Nu=104,Uu=200,Fu=201,Ou=202,Bu=203,Mh=204,Sh=205,zu=206,ku=207,Gu=208,Hu=209,Vu=210,Wu=211,Xu=212,qu=213,Yu=214,to=0,eo=1,io=2,Os=3,no=4,so=5,ro=6,ao=7,yh=0,Ku=1,Zu=2,Zi=0,nl=1,sl=2,rl=3,ca=4,al=5,ol=6,ll=7,bh=300,ln=301,Rn=302,Or=303,Br=304,rs=1e3,Fi=1001,oo=1002,Oe=1003,xa=1004,Zl=1005,li=1006,$u=1007,as=1008,pi=1009,wh=1010,Th=1011,Bs=1012,cl=1013,Bi=1014,gi=1015,je=1016,hl=1017,ul=1018,os=1020,Eh=35902,Ah=35899,Rh=1021,Ch=1022,Oi=1023,Ji=1026,qi=1027,dl=1028,fl=1029,Cn=1030,pl=1031,ml=1033,zr=33776,kr=33777,Gr=33778,Hr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37488,xo=37489,Xr=37490,vo=37491,_o=37808,Mo=37809,So=37810,yo=37811,bo=37812,wo=37813,To=37814,Eo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,Lo=37820,Io=37821,Do=36492,No=36494,Uo=36495,Fo=36283,Oo=36284,qr=36285,Bo=36286,Ju=3200,zo=0,Qu=1,Ni="",Ee="srgb",Yr="srgb-linear",Kr="linear",ye="srgb",va=7680,ju=519,td=512,ed=513,id=514,Ph=515,nd=516,sd=517,Lh=518,Ih=519,Dh=35044,rd=35048,$l="300 es",Ei=2e3,zs=2001;function ad(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Zr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function od(){const r=Zr("canvas");return r.style.display="block",r}const Jl={};function $r(...r){const t="THREE."+r.shift();console.log(t,...r)}function Nh(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Kt(...r){r=Nh(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function ve(...r){r=Nh(r);const t="THREE."+r.shift();{const e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ai(...r){const t=r.join(" ");t in Jl||(Jl[t]=!0,Kt(...r))}function ld(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const cd={[to]:to,[io]:ro,[no]:no,[Os]:so,[eo]:eo,[ro]:io,[ao]:ao,[so]:Os};class Ln{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_a=Math.PI/180,Jr=180/Math.PI;function un(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function re(r,t,e){return Math.max(t,Math.min(e,r))}function hd(r,t){return(r%t+t)%t}function Ma(r,t,e){return(1-e)*r+e*t}function ko(r){return Math.pow(2,Math.floor(Math.log2(r)))}function ha(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uh(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;const e=ha(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Fh(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;const e=ha(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}const Ll=class Ll{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ll.prototype.isVector2=!0;let rt=Ll;class fs{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(u!==v||l!==d||c!==p||h!==m){let f=l*d+c*p+h*m+u*v;f<0&&(d=-d,p=-p,m=-m,v=-v,f=-f);let x=1-o;if(f<.9995){const _=Math.acos(f),y=Math.sin(_);x=Math.sin(x*_)/y,o=Math.sin(o*_)/y,l=l*x+d*o,c=c*x+p*o,h=h*x+m*o,u=u*x+v*o}else{l=l*x+d*o,c=c*x+p*o,h=h*x+m*o,u=u*x+v*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Il=class Il{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Il.prototype.isVector3=!0;let D=Il;const Sa=new D,Ql=new fs,Dl=class Dl{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],v=n[0],f=n[3],x=n[6],_=n[1],y=n[4],M=n[7],T=n[2],b=n[5],g=n[8];return s[0]=a*v+o*_+l*T,s[3]=a*f+o*y+l*b,s[6]=a*x+o*M+l*g,s[1]=c*v+h*_+u*T,s[4]=c*f+h*y+u*b,s[7]=c*x+h*M+u*g,s[2]=d*v+p*_+m*T,s[5]=d*f+p*y+m*b,s[8]=d*x+p*M+m*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=e*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ya.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dl.prototype.isMatrix3=!0;let Jt=Dl;const ya=new Jt,jl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const r={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ye&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(n.r=ns(n.r),n.g=ns(n.g),n.b=ns(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ni?Kr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Yr]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:jl,fromXYZ:tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:jl,fromXYZ:tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),r}const pe=ud();function $i(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Un;class dd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Un===void 0&&(Un=Zr("canvas")),Un.width=t.width,Un.height=t.height;const n=Un.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Un}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=$i(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fd=0;class gl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=un(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ba(n[a].image)):s.push(ba(n[a]))}else s=ba(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function ba(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?dd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let pd=0;const wa=new D;class ti extends Ln{constructor(t=ti.DEFAULT_IMAGE,e=ti.DEFAULT_MAPPING,i=Fi,n=Fi,s=li,a=as,o=Oi,l=pi,c=ti.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=un(),this.name="",this.source=new gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=bh;ti.DEFAULT_ANISOTROPY=1;const Nl=class Nl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=re(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],v=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,T=(x+1)/2,b=(h+d)/4,g=(u+v)/4,S=(m+f)/4;return y>M&&y>T?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=b/i,s=g/i):M>T?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=b/n,s=S/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=g/s,n=S/s),this.set(i,n,s,e),this}let _=Math.sqrt((f-m)*(f-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nl.prototype.isVector4=!0;let Ae=Nl;class md extends Ln{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ti({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new gl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends md{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Oh extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gd extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const la=class la{constructor(t,e,i,n,s,a,o,l,c,h,u,d,p,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,u,d,p,m,v,f)}set(t,e,i,n,s,a,o,l,c,h,u,d,p,m,v,f){const x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=m,x[11]=v,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new la().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Fn.setFromMatrixColumn(t,0).length(),s=1/Fn.setFromMatrixColumn(t,1).length(),a=1/Fn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d+v*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,m=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,p=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,vd)}lookAt(t,e,i){const n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),tn.crossVectors(i,hi),tn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),tn.crossVectors(i,hi)),tn.normalize(),$s.crossVectors(hi,tn),n[0]=tn.x,n[4]=$s.x,n[8]=hi.x,n[1]=tn.y,n[5]=$s.y,n[9]=hi.y,n[2]=tn.z,n[6]=$s.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],v=i[6],f=i[10],x=i[14],_=i[3],y=i[7],M=i[11],T=i[15],b=n[0],g=n[4],S=n[8],C=n[12],E=n[1],L=n[5],I=n[9],P=n[13],z=n[2],k=n[6],V=n[10],G=n[14],Z=n[3],q=n[7],tt=n[11],pt=n[15];return s[0]=a*b+o*E+l*z+c*Z,s[4]=a*g+o*L+l*k+c*q,s[8]=a*S+o*I+l*V+c*tt,s[12]=a*C+o*P+l*G+c*pt,s[1]=h*b+u*E+d*z+p*Z,s[5]=h*g+u*L+d*k+p*q,s[9]=h*S+u*I+d*V+p*tt,s[13]=h*C+u*P+d*G+p*pt,s[2]=m*b+v*E+f*z+x*Z,s[6]=m*g+v*L+f*k+x*q,s[10]=m*S+v*I+f*V+x*tt,s[14]=m*C+v*P+f*G+x*pt,s[3]=_*b+y*E+M*z+T*Z,s[7]=_*g+y*L+M*k+T*q,s[11]=_*S+y*I+M*V+T*tt,s[15]=_*C+y*P+M*G+T*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],v=t[7],f=t[11],x=t[15],_=l*p-c*d,y=o*p-c*u,M=o*d-l*u,T=a*p-c*h,b=a*d-l*h,g=a*u-o*h;return e*(v*_-f*y+x*M)-i*(m*_-f*T+x*b)+n*(m*y-v*T+x*g)-s*(m*M-v*b+f*g)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],v=t[13],f=t[14],x=t[15],_=e*o-i*a,y=e*l-n*a,M=e*c-s*a,T=i*l-n*o,b=i*c-s*o,g=n*c-s*l,S=h*v-u*m,C=h*f-d*m,E=h*x-p*m,L=u*f-d*v,I=u*x-p*v,P=d*x-p*f,z=_*P-y*I+M*L+T*E-b*C+g*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/z;return t[0]=(o*P-l*I+c*L)*k,t[1]=(n*I-i*P-s*L)*k,t[2]=(v*g-f*b+x*T)*k,t[3]=(d*b-u*g-p*T)*k,t[4]=(l*E-a*P-c*C)*k,t[5]=(e*P-n*E+s*C)*k,t[6]=(f*M-m*g-x*y)*k,t[7]=(h*g-d*M+p*y)*k,t[8]=(a*I-o*E+c*S)*k,t[9]=(i*E-e*I-s*S)*k,t[10]=(m*b-v*M+x*_)*k,t[11]=(u*M-h*b-p*_)*k,t[12]=(o*C-a*L-l*S)*k,t[13]=(e*L-i*C+n*S)*k,t[14]=(v*y-m*T-f*_)*k,t[15]=(h*T-u*y+d*_)*k,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,v=a*h,f=a*u,x=o*u,_=l*c,y=l*h,M=l*u,T=i.x,b=i.y,g=i.z;return n[0]=(1-(v+x))*T,n[1]=(p+M)*T,n[2]=(m-y)*T,n[3]=0,n[4]=(p-M)*b,n[5]=(1-(d+x))*b,n[6]=(f+_)*b,n[7]=0,n[8]=(m+y)*g,n[9]=(f-_)*g,n[10]=(1-(d+v))*g,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Fn.set(n[0],n[1],n[2]).length();const o=Fn.set(n[4],n[5],n[6]).length(),l=Fn.set(n[8],n[9],n[10]).length();s<0&&(a=-a),_i.copy(this);const c=1/a,h=1/o,u=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ei,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n);let m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===Ei)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===zs)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ei,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n);let m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===Ei)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===zs)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};la.prototype.isMatrix4=!0;let ge=la;const Fn=new D,_i=new ge,xd=new D(0,0,0),vd=new D(1,1,1),tn=new D,$s=new D,hi=new D,ec=new ge,ic=new fs;class Qi{constructor(t=0,e=0,i=0,n=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ic.setFromEuler(this),this.setFromQuaternion(ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class Bh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const nc=new D,On=new fs,ki=new ge,Js=new D,vs=new D,Md=new D,Sd=new fs,sc=new D(1,0,0),rc=new D(0,1,0),ac=new D(0,0,1),oc={type:"added"},yd={type:"removed"},Bn={type:"childadded",child:null},Ta={type:"childremoved",child:null};let Ea=!0,Aa=!0;class Pe extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new D,e=new Qi,i=new fs,n=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new Jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ea,this.matrixWorldAutoUpdate=Aa,this.matrixWorldNeedsUpdate=!1,this.layers=new Bh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.multiply(On),this}rotateOnWorldAxis(t,e){return On.setFromAxisAngle(t,e),this.quaternion.premultiply(On),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(rc,t)}rotateZ(t){return this.rotateOnAxis(ac,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(rc,t)}translateZ(t){return this.translateOnAxis(ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Js.copy(t):Js.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(vs,Js,this.up):ki.lookAt(Js,vs,this.up),this.quaternion.setFromRotationMatrix(ki),n&&(ki.extractRotation(n.matrixWorld),On.setFromRotationMatrix(ki),this.quaternion.premultiply(On.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),Bn.child=t,this.dispatchEvent(Bn),Bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ea}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ea=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Aa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Aa=t}}Pe.DEFAULT_UP=new D(0,1,0);class ue extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bd={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,i),x=this._getHandJoint(c,v);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},xn={h:0,s:0,l:0};function Ca(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Et{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=hd(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ca(a,s,t+1/3),this.g=Ca(a,s,t),this.b=Ca(a,s,t-1/3)}return pe.colorSpaceToWorking(this,n),this}setStyle(t,e=Ee){function i(s){s!==void 0&&parseFloat(s)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const i=zh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return pe.workingToColorSpace($e.copy(this),t),Math.round(re($e.r*255,0,255))*65536+Math.round(re($e.g*255,0,255))*256+Math.round(re($e.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace($e.copy(this),e);const i=$e.r,n=$e.g,s=$e.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ee){pe.workingToColorSpace($e.copy(this),t);const e=$e.r,i=$e.g,n=$e.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(xn),Mi.s===0&&(Mi.h=xn.h),xn.s===0&&(xn.h=Mi.h);const i=Ma(Mi.h,xn.h,e),n=Ma(Mi.s,xn.s,e),s=Ma(Mi.l,xn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Et;Et.NAMES=zh;class xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kh extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Si=new D,Gi=new D,Pa=new D,Hi=new D,zn=new D,kn=new D,lc=new D,La=new D,Ia=new D,Da=new D,Na=new Ae,Ua=new Ae,Fa=new Ae;class Yi{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Si.subVectors(t,e),n.cross(Si);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Si.subVectors(n,e),Gi.subVectors(i,e),Pa.subVectors(t,e);const a=Si.dot(Si),o=Si.dot(Gi),l=Si.dot(Pa),c=Gi.dot(Gi),h=Gi.dot(Pa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Na.setScalar(0),Ua.setScalar(0),Fa.setScalar(0),Na.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,i),Fa.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Na,s.x),a.addScaledVector(Ua,s.y),a.addScaledVector(Fa,s.z),a}static isFrontFacing(t,e,i,n){return Si.subVectors(i,e),Gi.subVectors(t,e),Si.cross(Gi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),Si.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Yi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,o;zn.subVectors(n,i),kn.subVectors(s,i),La.subVectors(t,i);const l=zn.dot(La),c=kn.dot(La);if(l<=0&&c<=0)return e.copy(i);Ia.subVectors(t,n);const h=zn.dot(Ia),u=kn.dot(Ia);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(zn,a);Da.subVectors(t,s);const p=zn.dot(Da),m=kn.dot(Da);if(m>=0&&p<=m)return e.copy(s);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(kn,o);const f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return lc.subVectors(s,n),o=(u-h)/(u-h+(p-m)),e.copy(n).addScaledVector(lc,o);const x=1/(f+v+d);return a=v*x,o=d*x,e.copy(i).addScaledVector(zn,a).addScaledVector(kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class In{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(s,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_s),js.subVectors(this.max,_s),Gn.subVectors(t.a,_s),Hn.subVectors(t.b,_s),Vn.subVectors(t.c,_s),!Oa(wd,Gn,Hn,Vn,js)))return!1;en.subVectors(Hn,Gn),nn.subVectors(Vn,Hn),vn.subVectors(Gn,Vn);let e=[0,-en.z,en.y,0,-nn.z,nn.y,0,-vn.z,vn.y,en.z,0,-en.x,nn.z,0,-nn.x,vn.z,0,-vn.x,-en.y,en.x,0,-nn.y,nn.x,0,-vn.y,vn.x,0];return Oa(e,Gn,Hn,Vn,js)?(tr.crossVectors(en,nn),e=[tr.x,tr.y,tr.z],Oa(e,Gn,Hn,Vn,js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vi=[new D,new D,new D,new D,new D,new D,new D,new D],yi=new D,Qs=new In,Gn=new D,Hn=new D,Vn=new D,en=new D,nn=new D,vn=new D,_s=new D,js=new D,tr=new D,_n=new D,wd=[1,0,0,0,1,0,0,0,1];function Oa(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){_n.fromArray(r,s);const o=n.x*Math.abs(_n.x)+n.y*Math.abs(_n.y)+n.z*Math.abs(_n.z),l=t.dot(_n),c=e.dot(_n),h=i.dot(_n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ke=new D,er=new rt;let Td=0;class Be extends Ln{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?ha(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fh(t,this.array)}}class Gh extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hh extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class oe extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Ed=new In,Ms=new D,Ba=new D;class Dn{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ed.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ms,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Ba)),this.expandByPoint(Ms.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ad=0;const mi=new ge,za=new Pe,Wn=new D,ui=new In,Ss=new In,Pi=new D,ir=new D,nr=new D;class be extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Hh:Gh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(ir.addVectors(this.boundingBox.min,ui.min),nr.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(ir),this.boundingBox.expandByPoint(nr)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(ir.addVectors(ui.min,Ss.min),nr.addVectors(ui.max,Ss.max),ui.expandByPoint(ir),ui.expandByPoint(nr)):(ui.expandByPoint(Ss.min),ui.expandByPoint(Ss.max))}ui.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Pi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Pi));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(Wn.fromBufferAttribute(t,c),Pi.add(Wn)),n=Math.max(n,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new D,l[C]=new D;const h=new D,u=new D,d=new D,p=new rt,m=new rt,v=new rt,f=new D,x=new D;function _(C,E,L){c[C]=c[E]=c[L]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,L),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,E),v.fromBufferAttribute(s,L),u.sub(h),d.sub(h),m.sub(p),v.sub(p);const I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(f.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(I),x.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(I),o[C].add(f),o[E].add(f),o[L].add(f),l[C].add(x),l[E].add(x),l[L].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,E=y.length;C<E;++C){const L=y[C],I=L.start,P=L.count;for(let z=I,k=Math.min(t.count,I+P);z<k;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new D,T=new D,b=new D,g=new D;function S(C){b.fromBufferAttribute(n,C),g.copy(b);const E=o[C];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),T.crossVectors(g,E);const I=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,E=i.count;C<E;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){const m=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new Be(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=cc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=cc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function cc(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=un()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}const ni=new D;class Qr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?ha(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fh(t,this.data.array)}}const ka=new D,Cd=new D,Pd=new Jt;class Xi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=ka.subVectors(i,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Pd.getNormalMatrix(t),n=this.coplanarPoint(ka).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Ld=0;class dn extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=un(),this.name="",this.type="Material",this.blending=is,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xn;const ys=new D,qn=new D,Yn=new D,Kn=new rt,bs=new rt,Vh=new ge,sr=new D,ws=new D,rr=new D,hc=new rt,Ga=new rt,uc=new rt;class Nn extends Pe{constructor(t=new fn){if(super(),this.isSprite=!0,this.type="Sprite",Xn===void 0){Xn=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rd(e,5);Xn.setIndex([0,1,2,0,2,3]),Xn.setAttribute("position",new Qr(i,3,0,!1)),Xn.setAttribute("uv",new Qr(i,2,3,!1))}this.geometry=Xn,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qn.setFromMatrixScale(this.matrixWorld),Vh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qn.multiplyScalar(-Yn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;ar(sr.set(-.5,-.5,0),Yn,a,qn,n,s),ar(ws.set(.5,-.5,0),Yn,a,qn,n,s),ar(rr.set(.5,.5,0),Yn,a,qn,n,s),hc.set(0,0),Ga.set(1,0),uc.set(1,1);let o=t.ray.intersectTriangle(sr,ws,rr,!1,ys);if(o===null&&(ar(ws.set(-.5,.5,0),Yn,a,qn,n,s),Ga.set(0,1),o=t.ray.intersectTriangle(sr,rr,ws,!1,ys),o===null))return;const l=t.ray.origin.distanceTo(ys);l<t.near||l>t.far||e.push({distance:l,point:ys.clone(),uv:Yi.getInterpolation(ys,sr,ws,rr,hc,Ga,uc,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function ar(r,t,e,i,n,s){Kn.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(bs.x=s*Kn.x-n*Kn.y,bs.y=n*Kn.x+s*Kn.y):bs.copy(Kn),r.copy(t),r.x+=bs.x,r.y+=bs.y,r.applyMatrix4(Vh)}const Wi=new D,Ha=new D,or=new D,lr=new D;class vl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ha.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),lr.copy(this.origin).sub(Ha);const s=t.distanceTo(e)*.5,a=-this.direction.dot(or),o=lr.dot(this.direction),l=-lr.dot(or),c=lr.lengthSq(),h=Math.abs(1-a*a);let u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ha).addScaledVector(or,d),p}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);const i=Wi.dot(this.direction),n=Wi.dot(Wi)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,i,n,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,v=e.y-a.y,f=e.z-a.z,x=i.x-a.x,_=i.y-a.y,y=i.z-a.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(h);let g,S,C,E,L,I,P,z,k,V,G,Z;if(M>=T&&M>=b?(C=l,I=u,k=m,Z=x,l>=0?(g=c,S=h,E=d,L=p,P=v,z=f,V=_,G=y):(g=h,S=c,E=p,L=d,P=f,z=v,V=y,G=_)):T>=b?(C=c,I=d,k=v,Z=_,c>=0?(g=h,S=l,E=p,L=u,P=f,z=m,V=y,G=x):(g=l,S=h,E=u,L=p,P=m,z=f,V=x,G=y)):(C=h,I=p,k=f,Z=y,h>=0?(g=l,S=c,E=u,L=d,P=m,z=v,V=x,G=_):(g=c,S=l,E=d,L=u,P=v,z=m,V=_,G=x)),C===0)return null;const q=g/C,tt=S/C,pt=1/C,Rt=E-q*I,Wt=L-tt*I,J=P-q*k,_t=z-tt*k,Lt=V-q*Z,Gt=G-tt*Z,mt=Lt*_t-Gt*J,Nt=Rt*Gt-Wt*Lt,de=J*Wt-_t*Rt;if(n){if(mt<0||Nt<0||de<0)return null}else if((mt<0||Nt<0||de<0)&&(mt>0||Nt>0||de>0))return null;const Bt=mt+Nt+de;if(Bt===0)return null;const It=pt*(mt*I+Nt*k+de*Z);return(Bt>0?It<0:It>0)?null:this.at(It/Bt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dc=new ge,Mn=new vl,cr=new Dn,fc=new D,hr=new D,ur=new D,dr=new D,pc=new D,mc=new D,gc=new D,fr=new rt,pr=new rt,mr=new rt,Va=new Ae,gr=new Ae,xc=new D,xr=new D;class U extends Pe{constructor(t=new be,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(a&&l){gr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(Va.fromBufferAttribute(a[c],e),o?gr.addScaledVector(Va,u):gr.addScaledVector(Va.sub(i),u))}i.add(gr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(s),Mn.copy(t.ray).recast(t.near),!(cr.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(cr,fc)===null||Mn.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(s).invert(),Mn.copy(t.ray).applyMatrix4(dc),!(i.boundingBox!==null&&Mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const f=d[m],x=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=_,T=y;M<T;M+=3){const b=o.getX(M),g=o.getX(M+1),S=o.getX(M+2);n=vr(this,x,t,i,c,h,u,b,g,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=m,x=v;f<x;f+=3){const _=o.getX(f),y=o.getX(f+1),M=o.getX(f+2);n=vr(this,a,t,i,c,h,u,_,y,M),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const f=d[m],x=a[f.materialIndex],_=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=_,T=y;M<T;M+=3){const b=M,g=M+1,S=M+2;n=vr(this,x,t,i,c,h,u,b,g,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=m,x=v;f<x;f+=3){const _=f,y=f+1,M=f+2;n=vr(this,a,t,i,c,h,u,_,y,M),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}}}function Id(r,t,e,i,n,s,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===An,o),l===null)return null;xr.copy(o),xr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(xr);return c<e.near||c>e.far?null:{distance:c,point:xr.clone(),object:r}}function vr(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,hr),r.getVertexAttribute("position",l,ur),r.getVertexAttribute("position",c,dr);const h=Id(r,t,e,i,hr,ur,dr,xc);if(h){const u=new D;Yi.getBarycoord(xc,hr,ur,dr,u),n&&(r.getVertexAttribute("uv",o,fr),r.getVertexAttribute("uv",l,pr),r.getVertexAttribute("uv",c,mr),h.uv=new rt().addScaledVector(fr,u.x).addScaledVector(pr,u.y).addScaledVector(mr,u.z)),s&&(r.getVertexAttribute("uv1",o,fr),r.getVertexAttribute("uv1",l,pr),r.getVertexAttribute("uv1",c,mr),h.uv1=new rt().addScaledVector(fr,u.x).addScaledVector(pr,u.y).addScaledVector(mr,u.z)),a&&(r.getVertexAttribute("normal",o,pc),r.getVertexAttribute("normal",l,mc),r.getVertexAttribute("normal",c,gc),h.normal=new D().addScaledVector(pc,u.x).addScaledVector(mc,u.y).addScaledVector(gc,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};Yi.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class Wh extends ti{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Oe,h=Oe,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends Be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zn=new ge,_c=new ge,_r=[],Mc=new In,Dd=new ge,Ts=new U,Es=new Dn;class oi extends U{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Dd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zn),Mc.copy(t.boundingBox).applyMatrix4(Zn),this.boundingBox.union(Mc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zn),Es.copy(t.boundingSphere).applyMatrix4(Zn),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(i),t.ray.intersectsSphere(Es)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Zn),_c.multiplyMatrices(i,Zn),Ts.matrixWorld=_c,Ts.raycast(t,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=s,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wh(new Float32Array(n*this.count),n,this.count,dl,gi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Sn=new Dn,Nd=new rt(.5,.5),Mr=new D;class ks{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,s=new Xi,a=new Xi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){const n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],v=s[9],f=s[10],x=s[11],_=s[12],y=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-a,p-h,x-m,T-_).normalize(),n[1].setComponents(c+a,p+h,x+m,T+_).normalize(),n[2].setComponents(c+o,p+u,x+v,T+y).normalize(),n[3].setComponents(c-o,p-u,x-v,T-y).normalize(),i)n[4].setComponents(l,d,f,M).normalize(),n[5].setComponents(c-l,p-d,x-f,T-M).normalize();else if(n[4].setComponents(c-l,p-d,x-f,T-M).normalize(),e===Ei)n[5].setComponents(c+l,p+d,x+f,T+M).normalize();else if(e===zs)n[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sn)}intersectsSprite(t){Sn.center.set(0,0,0);const e=Nd.distanceTo(t.center);return Sn.radius=.7071067811865476+e,Sn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Mr.x=n.normal.x>0?t.max.x:t.min.x,Mr.y=n.normal.y>0?t.max.y:t.min.y,Mr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sc=new ge;class _l{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];Sc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ks),i[n].setFromProjectionMatrix(Sc,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ks),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new _l().copy(this)}}class Xh extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const jr=new D,ta=new D,yc=new ge,As=new vl,Sr=new Dn,Wa=new D,bc=new D;class Ud extends Pe{constructor(t=new be,e=new Xh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)jr.fromBufferAttribute(e,n-1),ta.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=jr.distanceTo(ta);t.setAttribute("lineDistance",new oe(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(n),Sr.radius+=s,t.ray.intersectsSphere(Sr)===!1)return;yc.copy(n).invert(),As.copy(t.ray).applyMatrix4(yc);const o=s/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=p,f=m-1;v<f;v+=c){const x=h.getX(v),_=h.getX(v+1),y=yr(this,t,As,l,x,_,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(m-1),f=h.getX(p),x=yr(this,t,As,l,v,f,m-1);x&&e.push(x)}}else{const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=p,f=m-1;v<f;v+=c){const x=yr(this,t,As,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){const v=yr(this,t,As,l,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function yr(r,t,e,i,n,s,a){const o=r.geometry.attributes.position;if(jr.fromBufferAttribute(o,n),ta.fromBufferAttribute(o,s),e.distanceSqToSegment(jr,ta,Wa,bc)>i)return;Wa.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:bc.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const wc=new D,Tc=new D;class Fd extends Ud{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+wc.distanceTo(Tc);t.setAttribute("lineDistance",new oe(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gs extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ec=new ge,Go=new vl,br=new Dn,wr=new D;class ea extends Pe{constructor(t=new be,e=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(n),br.radius+=s,t.ray.intersectsSphere(br)===!1)return;Ec.copy(n).invert(),Go.copy(t.ray).applyMatrix4(Ec);const o=s/n.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,v=p;m<v;m++){const f=c.getX(m);wr.fromBufferAttribute(u,f),Ac(wr,f,l,n,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,v=p;m<v;m++)wr.fromBufferAttribute(u,m),Ac(wr,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ac(r,t,e,i,n,s,a){const o=Go.distanceSqToPoint(r);if(o<e){const l=new D;Go.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class qh extends ti{constructor(t=[],e=ln,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class We extends ti{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ls extends ti{constructor(t,e,i=Bi,n,s,a,o=Oe,l=Oe,c,h=Ji,u=1){if(h!==Ji&&h!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Yh extends ls{constructor(t,e=Bi,i=ln,n,s,a=Oe,o=Oe,l,c=Ji){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Kh extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class st extends be{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(v,f,x,_,y,M,T,b,g,S,C){const E=M/g,L=T/S,I=M/2,P=T/2,z=b/2,k=g+1,V=S+1;let G=0,Z=0;const q=new D;for(let tt=0;tt<V;tt++){const pt=tt*L-P;for(let Rt=0;Rt<k;Rt++){const Wt=Rt*E-I;q[v]=Wt*_,q[f]=pt*y,q[x]=z,c.push(q.x,q.y,q.z),q[v]=0,q[f]=0,q[x]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(Rt/g),u.push(1-tt/S),G+=1}}for(let tt=0;tt<S;tt++)for(let pt=0;pt<g;pt++){const Rt=d+pt+k*tt,Wt=d+pt+k*(tt+1),J=d+(pt+1)+k*(tt+1),_t=d+(pt+1)+k*tt;l.push(Rt,Wt,_t),l.push(Wt,J,_t),Z+=6}o.addGroup(p,Z,C),p+=Z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new st(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ml extends be{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,m=i*2+s,v=n+1,f=new D,x=new D;for(let _=0;_<=m;_++){let y=0,M=0,T=0,b=0;if(_<=i){const C=_/i,E=C*Math.PI/2;M=-h-t*Math.cos(E),T=t*Math.sin(E),b=-t*Math.cos(E),y=C*u}else if(_<=i+s){const C=(_-i)/s;M=-h+C*e,T=t,b=0,y=u+C*d}else{const C=(_-i-s)/i,E=C*Math.PI/2;M=h+t*Math.sin(E),T=t*Math.cos(E),b=t*Math.sin(E),y=u+d+C*u}const g=Math.max(0,Math.min(1,y/p));let S=0;_===0?S=-.5/n:_===m&&(S=.5/n);for(let C=0;C<=n;C++){const E=C/n,L=E*Math.PI*2,I=Math.sin(L),P=Math.cos(L);x.x=-T*P,x.y=M,x.z=T*I,o.push(x.x,x.y,x.z),f.set(-T*P,b,T*I),f.normalize(),l.push(f.x,f.y,f.z),c.push(E+S,g)}if(_>0){const C=(_-1)*v;for(let E=0;E<n;E++){const L=C+E,I=C+E+1,P=_*v+E,z=_*v+E+1;a.push(L,I,P),a.push(I,z,P)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class cs extends be{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new D,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Me extends be{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],p=[];let m=0;const v=[],f=i/2;let x=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function _(){const M=new D,T=new D;let b=0;const g=(e-t)/i;for(let S=0;S<=s;S++){const C=[],E=S/s,L=E*(e-t)+t;for(let I=0;I<=n;I++){const P=I/n,z=P*l+o,k=Math.sin(z),V=Math.cos(z);T.x=L*k,T.y=-E*i+f,T.z=L*V,u.push(T.x,T.y,T.z),M.set(k,g,V).normalize(),d.push(M.x,M.y,M.z),p.push(P,1-E),C.push(m++)}v.push(C)}for(let S=0;S<n;S++)for(let C=0;C<s;C++){const E=v[C][S],L=v[C+1][S],I=v[C+1][S+1],P=v[C][S+1];(t>0||C!==0)&&(h.push(E,L,P),b+=3),(e>0||C!==s-1)&&(h.push(L,I,P),b+=3)}c.addGroup(x,b,0),x+=b}function y(M){const T=m,b=new rt,g=new D;let S=0;const C=M===!0?t:e,E=M===!0?1:-1;for(let I=1;I<=n;I++)u.push(0,f*E,0),d.push(0,E,0),p.push(.5,.5),m++;const L=m;for(let I=0;I<=n;I++){const z=I/n*l+o,k=Math.cos(z),V=Math.sin(z);g.x=C*V,g.y=f*E,g.z=C*k,u.push(g.x,g.y,g.z),d.push(0,E,0),b.x=k*.5+.5,b.y=V*.5*E+.5,p.push(b.x,b.y),m++}for(let I=0;I<n;I++){const P=T+I,z=L+I;M===!0?h.push(z,z+1,P):h.push(z+1,z,P),S+=3}c.addGroup(x,S,M===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ss extends Me{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ss(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ua extends be{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new D,M=new D,T=new D;for(let b=0;b<e.length;b+=3)p(e[b+0],y),p(e[b+1],M),p(e[b+2],T),l(y,M,T,_)}function l(_,y,M,T){const b=T+1,g=[];for(let S=0;S<=b;S++){g[S]=[];const C=_.clone().lerp(M,S/b),E=y.clone().lerp(M,S/b),L=b-S;for(let I=0;I<=L;I++)I===0&&S===b?g[S][I]=C:g[S][I]=C.clone().lerp(E,I/L)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){const E=Math.floor(C/2);C%2===0?(d(g[S][E+1]),d(g[S+1][E]),d(g[S][E])):(d(g[S][E+1]),d(g[S+1][E+1]),d(g[S+1][E]))}}function c(_){const y=new D;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(_),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function h(){const _=new D;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const M=f(_)/2/Math.PI+.5,T=x(_)/Math.PI+.5;a.push(M,1-T)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){const y=a[_+0],M=a[_+2],T=a[_+4],b=Math.max(y,M,T),g=Math.min(y,M,T);b>.9&&g<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function p(_,y){const M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){const _=new D,y=new D,M=new D,T=new D,b=new rt,g=new rt,S=new rt;for(let C=0,E=0;C<s.length;C+=9,E+=6){_.set(s[C+0],s[C+1],s[C+2]),y.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),b.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),T.copy(_).add(y).add(M).divideScalar(3);const L=f(T);v(b,E+0,_,L),v(g,E+2,y,L),v(S,E+4,M,L)}}function v(_,y,M,T){T<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.vertices,t.indices,t.radius,t.detail)}}class Sl extends ua{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sl(t.radius,t.detail)}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new rt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,n=[],s=[],a=[],o=new D,l=new ge;for(let p=0;p<=t;p++){const m=p/t;n[p]=this.getTangentAt(m,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(re(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(re(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class yl extends zi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Od extends yl{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+i*o}}}const Rc=new D,Cc=new D,Xa=new bl,qa=new bl,Ya=new bl;class wl extends zi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){const i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(Cc.subVectors(n[0],n[1]).add(n[0]),c=Cc);const u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Rc.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Xa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,f),qa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,f),Ya.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,f)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ya.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Xa.calc(l),qa.calc(l),Ya.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pc(r,t,e,i,n){const s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function Bd(r,t){const e=1-r;return e*e*t}function zd(r,t){return 2*(1-r)*r*t}function kd(r,t){return r*r*t}function Ns(r,t,e,i){return Bd(r,t)+zd(r,e)+kd(r,i)}function Gd(r,t){const e=1-r;return e*e*e*t}function Hd(r,t){const e=1-r;return 3*e*e*r*t}function Vd(r,t){return 3*(1-r)*r*r*t}function Wd(r,t){return r*r*r*t}function Us(r,t,e,i,n){return Gd(r,t)+Hd(r,e)+Vd(r,i)+Wd(r,n)}class Zh extends zi{constructor(t=new rt,e=new rt,i=new rt,n=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new rt){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Us(t,n.x,s.x,a.x,o.x),Us(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends zi{constructor(t=new D,e=new D,i=new D,n=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new D){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Us(t,n.x,s.x,a.x,o.x),Us(t,n.y,s.y,a.y,o.y),Us(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $h extends zi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qd extends zi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jh extends zi{constructor(t=new rt,e=new rt,i=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new rt){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Ns(t,n.x,s.x,a.x),Ns(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qh extends zi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Ns(t,n.x,s.x,a.x),Ns(t,n.y,s.y,a.y),Ns(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Pc(o,l.x,c.x,h.x,u.x),Pc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new rt().fromArray(n))}return this}}var ia=Object.freeze({__proto__:null,ArcCurve:Od,CatmullRomCurve3:wl,CubicBezierCurve:Zh,CubicBezierCurve3:Xd,EllipseCurve:yl,LineCurve:$h,LineCurve3:qd,QuadraticBezierCurve:Jh,QuadraticBezierCurve3:Qh,SplineCurve:jh});class Yd extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ia[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const a=s[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new ia[n.type]().fromJSON(n))}return this.cacheLengths=null,this}}class Lc extends Yd{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new $h(this.currentPoint.clone(),new rt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new Jh(this.currentPoint.clone(),new rt(t,e),new rt(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){const o=new Zh(this.currentPoint.clone(),new rt(t,e),new rt(i,n),new rt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new jh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,a,o,l),this}absellipse(t,e,i,n,s,a,o,l){const c=new yl(t,e,i,n,s,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ts extends Lc{constructor(t){super(t),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new Lc().fromJSON(n))}return this}}function Kd(r,t,e=2){const i=t&&t.length,n=i?t[0]*e:r.length;let s=tu(r,0,n,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=jd(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let d=e;d<n;d+=e){const p=r[d],m=r[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Hs(s,a,e,o,l,c,0),a}function tu(r,t,e,i,n){let s;if(n===uf(r,t,e,i)>0)for(let a=t;a<e;a+=i)s=Ic(a/i|0,r[a],r[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Ic(a/i|0,r[a],r[a+1],s);return s&&hs(s,s.next)&&(Ws(s),s=s.next),s}function Pn(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(hs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Ws(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Hs(r,t,e,i,n,s,a){if(!r)return;!a&&s&&rf(r,i,n,s);let o=r;for(;r.prev!==r.next;){const l=r.prev,c=r.next;if(s?$d(r,i,n,s):Zd(r)){t.push(l.i,r.i,c.i),Ws(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Jd(Pn(r),t),Hs(r,t,e,i,n,s,2)):a===2&&Qd(r,t,e,i,n,s):Hs(Pn(r),t,e,i,n,s,1);break}}}function Zd(r){const t=r.prev,e=r,i=r.next;if(Ne(t,e,i)>=0)return!1;const n=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,s,a),u=Math.min(o,l,c),d=Math.max(n,s,a),p=Math.max(o,l,c);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Ls(n,o,s,l,a,c,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $d(r,t,e,i){const n=r.prev,s=r,a=r.next;if(Ne(n,s,a)>=0)return!1;const o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),f=Math.max(h,u,d),x=Ho(p,m,t,e,i),_=Ho(v,f,t,e,i);let y=r.prevZ,M=r.nextZ;for(;y&&y.z>=x&&M&&M.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&Ls(o,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&Ls(o,h,l,u,c,d,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=x;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&Ls(o,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=v&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&Ls(o,h,l,u,c,d,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Jd(r,t){let e=r;do{const i=e.prev,n=e.next.next;!hs(i,n)&&iu(i,e,e.next,n)&&Vs(i,n)&&Vs(n,i)&&(t.push(i.i,e.i,n.i),Ws(e),Ws(e.next),e=r=n),e=e.next}while(e!==r);return Pn(e)}function Qd(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let l=nu(a,o);a=Pn(a,a.next),l=Pn(l,l.next),Hs(a,t,e,i,n,s,0),Hs(l,t,e,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function jd(r,t,e,i){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s]*i,l=s<a-1?t[s+1]*i:r.length,c=tu(r,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(of(c))}n.sort(tf);for(let s=0;s<n.length;s++)e=ef(n[s],e);return e}function tf(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){const i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function ef(r,t){const e=nf(r,t);if(!e)return t;const i=nu(e,r);return Pn(i,i.next),Pn(e,e.next)}function nf(r,t){let e=t;const i=r.x,n=r.y;let s=-1/0,a;if(hs(r,e))return e;do{if(hs(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&eu(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);Vs(e,r)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&sf(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function sf(r,t){return Ne(r.prev,r,t.prev)<0&&Ne(t.next,r,r.next)<0}function rf(r,t,e,i){let n=r;do n.z===0&&(n.z=Ho(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,af(n)}function af(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,e*=2}while(t>1);return r}function Ho(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function of(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function eu(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function Ls(r,t,e,i,n,s,a,o){return!(r===a&&t===o)&&eu(r,t,e,i,n,s,a,o)}function lf(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!cf(r,t)&&(Vs(r,t)&&Vs(t,r)&&hf(r,t)&&(Ne(r.prev,r,t.prev)||Ne(r,t.prev,t))||hs(r,t)&&Ne(r.prev,r,r.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function hs(r,t){return r.x===t.x&&r.y===t.y}function iu(r,t,e,i){const n=Er(Ne(r,t,e)),s=Er(Ne(r,t,i)),a=Er(Ne(e,i,r)),o=Er(Ne(e,i,t));return!!(n!==s&&a!==o||n===0&&Tr(r,e,t)||s===0&&Tr(r,i,t)||a===0&&Tr(e,r,i)||o===0&&Tr(e,t,i))}function Tr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Er(r){return r>0?1:r<0?-1:0}function cf(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Vs(r,t){return Ne(r.prev,r,r.next)<0?Ne(r,t,r.next)>=0&&Ne(r,r.prev,t)>=0:Ne(r,t,r.prev)<0||Ne(r,r.next,t)<0}function hf(r,t){let e=r,i=!1;const n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function nu(r,t){const e=Vo(r.i,r.x,r.y),i=Vo(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Ic(r,t,e,i){const n=Vo(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ws(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Vo(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(r,t,e,i){let n=0;for(let s=t,a=e-i;s<e;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}class df{static triangulate(t,e,i=2){return Kd(t,e,i)}}class es{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return es.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];Dc(t),Nc(i,t);let a=t.length;e.forEach(Dc);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Nc(i,e[l]);const o=df.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Dc(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Nc(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class wn extends be{constructor(t=new ts([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new oe(n,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:ff;let y,M=!1,T,b,g,S;if(x){y=x.getSpacedPoints(h),M=!0,d=!1;const nt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,nt),b=new D,g=new D,S=new D}d||(f=0,p=0,m=0,v=0);const C=o.extractPoints(c);let E=C.shape;const L=C.holes;!es.isClockWise(E)&&(E=E.reverse());for(let nt=0,ct=L.length;nt<ct;nt++){const dt=L[nt];es.isClockWise(dt)&&(L[nt]=dt.reverse())}function P(nt){const dt=10000000000000001e-36;let Ct=nt[0];for(let xt=1;xt<=nt.length;xt++){const Xt=xt%nt.length,Ut=nt[Xt],Qt=Ut.x-Ct.x,jt=Ut.y-Ct.y,ce=Qt*Qt+jt*jt,O=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Ct.x),Math.abs(Ct.y)),Le=dt*O*O;if(ce<=Le){nt.splice(Xt,1),xt--;continue}Ct=Ut}}P(E),L.forEach(P);const z=L.length,k=E;for(let nt=0;nt<z;nt++){const ct=L[nt];E=E.concat(ct)}function V(nt,ct,dt){return ct||ve("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ct,dt)}const G=E.length;function Z(nt,ct,dt){let Ct,xt,Xt;const Ut=nt.x-ct.x,Qt=nt.y-ct.y,jt=dt.x-nt.x,ce=dt.y-nt.y,O=Ut*Ut+Qt*Qt,Le=Ut*ce-Qt*jt;if(Math.abs(Le)>Number.EPSILON){const Vt=Math.sqrt(O),ie=Math.sqrt(jt*jt+ce*ce),F=ct.x-Qt/Vt,Y=ct.y+Ut/Vt,at=dt.x-ce/ie,bt=dt.y+jt/ie,R=((at-F)*ce-(bt-Y)*jt)/(Ut*ce-Qt*jt);Ct=F+Ut*R-nt.x,xt=Y+Qt*R-nt.y;const w=Ct*Ct+xt*xt;if(w<=2)return new rt(Ct,xt);Xt=Math.sqrt(w/2)}else{let Vt=!1;Ut>Number.EPSILON?jt>Number.EPSILON&&(Vt=!0):Ut<-Number.EPSILON?jt<-Number.EPSILON&&(Vt=!0):Math.sign(Qt)===Math.sign(ce)&&(Vt=!0),Vt?(Ct=-Qt,xt=Ut,Xt=Math.sqrt(O)):(Ct=Ut,xt=Qt,Xt=Math.sqrt(O/2))}return new rt(Ct/Xt,xt/Xt)}const q=[];for(let nt=0,ct=k.length,dt=ct-1,Ct=nt+1;nt<ct;nt++,dt++,Ct++)dt===ct&&(dt=0),Ct===ct&&(Ct=0),q[nt]=Z(k[nt],k[dt],k[Ct]);const tt=[];let pt,Rt=q.concat();for(let nt=0,ct=z;nt<ct;nt++){const dt=L[nt];pt=[];for(let Ct=0,xt=dt.length,Xt=xt-1,Ut=Ct+1;Ct<xt;Ct++,Xt++,Ut++)Xt===xt&&(Xt=0),Ut===xt&&(Ut=0),pt[Ct]=Z(dt[Ct],dt[Xt],dt[Ut]);tt.push(pt),Rt=Rt.concat(pt)}let Wt;if(f===0)Wt=es.triangulateShape(k,L);else{const nt=[],ct=[];for(let dt=0;dt<f;dt++){const Ct=dt/f,xt=p*Math.cos(Ct*Math.PI/2),Xt=m*Math.sin(Ct*Math.PI/2)+v;for(let Ut=0,Qt=k.length;Ut<Qt;Ut++){const jt=V(k[Ut],q[Ut],Xt);Nt(jt.x,jt.y,-xt),Ct===0&&nt.push(jt)}for(let Ut=0,Qt=z;Ut<Qt;Ut++){const jt=L[Ut];pt=tt[Ut];const ce=[];for(let O=0,Le=jt.length;O<Le;O++){const Vt=V(jt[O],pt[O],Xt);Nt(Vt.x,Vt.y,-xt),Ct===0&&ce.push(Vt)}Ct===0&&ct.push(ce)}}Wt=es.triangulateShape(nt,ct)}const J=Wt.length,_t=m+v;for(let nt=0;nt<G;nt++){const ct=d?V(E[nt],Rt[nt],_t):E[nt];M?(g.copy(T.normals[0]).multiplyScalar(ct.x),b.copy(T.binormals[0]).multiplyScalar(ct.y),S.copy(y[0]).add(g).add(b),Nt(S.x,S.y,S.z)):Nt(ct.x,ct.y,0)}for(let nt=1;nt<=h;nt++)for(let ct=0;ct<G;ct++){const dt=d?V(E[ct],Rt[ct],_t):E[ct];M?(g.copy(T.normals[nt]).multiplyScalar(dt.x),b.copy(T.binormals[nt]).multiplyScalar(dt.y),S.copy(y[nt]).add(g).add(b),Nt(S.x,S.y,S.z)):Nt(dt.x,dt.y,u/h*nt)}for(let nt=f-1;nt>=0;nt--){const ct=nt/f,dt=p*Math.cos(ct*Math.PI/2),Ct=m*Math.sin(ct*Math.PI/2)+v;for(let xt=0,Xt=k.length;xt<Xt;xt++){const Ut=V(k[xt],q[xt],Ct);Nt(Ut.x,Ut.y,u+dt)}for(let xt=0,Xt=L.length;xt<Xt;xt++){const Ut=L[xt];pt=tt[xt];for(let Qt=0,jt=Ut.length;Qt<jt;Qt++){const ce=V(Ut[Qt],pt[Qt],Ct);M?Nt(ce.x,ce.y+y[h-1].y,y[h-1].x+dt):Nt(ce.x,ce.y,u+dt)}}}Lt(),Gt();function Lt(){const nt=n.length/3;if(d){let ct=0,dt=G*ct;for(let Ct=0;Ct<J;Ct++){const xt=Wt[Ct];de(xt[2]+dt,xt[1]+dt,xt[0]+dt)}ct=h+f*2,dt=G*ct;for(let Ct=0;Ct<J;Ct++){const xt=Wt[Ct];de(xt[0]+dt,xt[1]+dt,xt[2]+dt)}}else{for(let ct=0;ct<J;ct++){const dt=Wt[ct];de(dt[2],dt[1],dt[0])}for(let ct=0;ct<J;ct++){const dt=Wt[ct];de(dt[0]+G*h,dt[1]+G*h,dt[2]+G*h)}}i.addGroup(nt,n.length/3-nt,0)}function Gt(){const nt=n.length/3;let ct=0;mt(k,ct),ct+=k.length;for(let dt=0,Ct=L.length;dt<Ct;dt++){const xt=L[dt];mt(xt,ct),ct+=xt.length}i.addGroup(nt,n.length/3-nt,1)}function mt(nt,ct){let dt=nt.length;for(;--dt>=0;){const Ct=dt;let xt=dt-1;xt<0&&(xt=nt.length-1);for(let Xt=0,Ut=h+f*2;Xt<Ut;Xt++){const Qt=G*Xt,jt=G*(Xt+1),ce=ct+Ct+Qt,O=ct+xt+Qt,Le=ct+xt+jt,Vt=ct+Ct+jt;Bt(ce,O,Le,Vt)}}}function Nt(nt,ct,dt){l.push(nt),l.push(ct),l.push(dt)}function de(nt,ct,dt){It(nt),It(ct),It(dt);const Ct=n.length/3,xt=_.generateTopUV(i,n,Ct-3,Ct-2,Ct-1);ee(xt[0]),ee(xt[1]),ee(xt[2])}function Bt(nt,ct,dt,Ct){It(nt),It(ct),It(Ct),It(ct),It(dt),It(Ct);const xt=n.length/3,Xt=_.generateSideWallUV(i,n,xt-6,xt-3,xt-2,xt-1);ee(Xt[0]),ee(Xt[1]),ee(Xt[3]),ee(Xt[1]),ee(Xt[2]),ee(Xt[3])}function It(nt){n.push(l[nt*3+0]),n.push(l[nt*3+1]),n.push(l[nt*3+2])}function ee(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return pf(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ia[n.type]().fromJSON(n)),new wn(i,t.options)}}const ff={generateTopUV:function(r,t,e,i,n){const s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new rt(s,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],p=t[n*3+1],m=t[n*3+2],v=t[s*3],f=t[s*3+1],x=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(d,1-m),new rt(v,1-x)]:[new rt(o,1-l),new rt(h,1-u),new rt(p,1-m),new rt(f,1-x)]}};function pf(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){const s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class na extends ua{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new na(t.radius,t.detail)}}class he extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],v=[],f=[];for(let x=0;x<h;x++){const _=x*d-a;for(let y=0;y<c;y++){const M=y*u-s;m.push(M,-_,0),v.push(0,0,1),f.push(y/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<o;_++){const y=_+c*x,M=_+c*(x+1),T=_+1+c*(x+1),b=_+1+c*x;p.push(y,M,b),p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ri extends be{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,p=[],m=[],v=[],f=[];for(let x=0;x<=i;x++){const _=[],y=x/i,M=a+y*o,T=t*Math.cos(M),b=Math.sqrt(t*t-T*T);let g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){const C=S/e,E=n+C*s;u.x=-b*Math.cos(E),u.y=T,u.z=b*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(C+g,1-y),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){const y=h[x][_+1],M=h[x][_],T=h[x+1][_],b=h[x+1][_+1];(x!==0||a>0)&&p.push(y,M,b),(x!==i-1||l<Math.PI)&&p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class cn extends be{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],d=new D,p=new D,m=new D;for(let v=0;v<=i;v++){const f=a+v/i*o;for(let x=0;x<=n;x++){const _=x/n*s;p.x=(t+e*Math.cos(f))*Math.cos(_),p.y=(t+e*Math.cos(f))*Math.sin(_),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(x/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let f=1;f<=n;f++){const x=(n+1)*v+f-1,_=(n+1)*(v-1)+f-1,y=(n+1)*(v-1)+f,M=(n+1)*v+f;l.push(x,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class sa extends be{constructor(t=new Qh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new rt;let h=new D;const u=[],d=[],p=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function v(){for(let y=0;y<e;y++)f(y);f(s===!1?e:0),_(),x()}function f(y){h=t.getPointAt(y/e,h);const M=a.normals[y],T=a.binormals[y];for(let b=0;b<=n;b++){const g=b/n*Math.PI*2,S=Math.sin(g),C=-Math.cos(g);l.x=C*M.x+S*T.x,l.y=C*M.y+S*T.y,l.z=C*M.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function x(){for(let y=1;y<=e;y++)for(let M=1;M<=n;M++){const T=(n+1)*(y-1)+(M-1),b=(n+1)*y+(M-1),g=(n+1)*y+M,S=(n+1)*(y-1)+M;m.push(T,b,S),m.push(b,g,S)}}function _(){for(let y=0;y<=e;y++)for(let M=0;M<=n;M++)c.x=y/e,c.y=M/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new sa(new ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function us(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];if(Uc(n))n.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Uc(n[0])){const s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function si(r){const t={};for(let e=0;e<r.length;e++){const i=us(r[e]);for(const n in i)t[n]=i[n]}return t}function Uc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function mf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function su(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const hn={clone:us,merge:si};var gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(n.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ru extends ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ui extends ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class vf extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _f extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class da extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Mf extends da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ka=new ge,Fc=new D,Oc=new D;class Tl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ka,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ar=new D,Rr=new fs,Li=new D;class au extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ar,Rr,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Rr,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ar,Rr,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Rr,Li.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const sn=new D,Bc=new rt,zc=new rt;class fi extends au{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){sn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sn.x,sn.y).multiplyScalar(-t/sn.z),sn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sn.x,sn.y).multiplyScalar(-t/sn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,zc),e.subVectors(zc,Bc)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_a*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Sf extends Tl{constructor(){super(new fi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=Jr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class yf extends da{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Sf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class bf extends Tl{constructor(){super(new fi(90,1,.5,500)),this.isPointLightShadow=!0}}class Wo extends da{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class El extends au{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wf extends Tl{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kc extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const $n=-90,Jn=1;class Al extends Pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new fi($n,Jn,t,e);n.layers=this.layers,this.add(n);const s=new fi($n,Jn,t,e);s.layers=this.layers,this.add(s);const a=new fi($n,Jn,t,e);a.layers=this.layers,this.add(a);const o=new fi($n,Jn,t,e);o.layers=this.layers,this.add(o);const l=new fi($n,Jn,t,e);l.layers=this.layers,this.add(l);const c=new fi($n,Jn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Tf extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Ef{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Af.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Af(){this._document.hidden===!1&&this.reset()}function Gc(r,t,e,i){const n=Rf(i);switch(e){case Rh:return r*t;case dl:return r*t/n.components*n.byteLength;case fl:return r*t/n.components*n.byteLength;case Cn:return r*t*2/n.components*n.byteLength;case pl:return r*t*2/n.components*n.byteLength;case Ch:return r*t*3/n.components*n.byteLength;case Oi:return r*t*4/n.components*n.byteLength;case ml:return r*t*4/n.components*n.byteLength;case zr:case kr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Hr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(r,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(r,8)*Math.max(t,8)/2;case fo:case po:case go:case xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mo:case Xr:case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case So:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case bo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case To:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Do:case No:case Uo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Fo:case Oo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case qr:case Bo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rf(r){switch(r){case pi:case wh:return{byteLength:1,components:1};case Bs:case Th:case je:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Bi:case cl:case gi:return{byteLength:4,components:1};case Eh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ou(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Cf(r){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,d=h.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=r.HALF_FLOAT;else if(h instanceof Uint16Array)m=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=r.SHORT;else if(h instanceof Uint32Array)m=r.UNSIGNED_INT;else if(h instanceof Int32Array)m=r.INT;else if(h instanceof Int8Array)m=r.BYTE;else if(h instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){const u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(n);let p=0;for(let m=1;m<d.length;m++){const v=d[p],f=d[m];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++p,d[p]=f)}d.length=p+1;for(let m=0,v=d.length;m<v;m++){const f=d[m];r.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,tp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ap=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,p0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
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
}`,B0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V0=`#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,W0=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,X0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Y0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,K0=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,$0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,Q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,j0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,tm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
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
}`,im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,nm=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,sm=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,am=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,om=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,lm=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,se={alphahash_fragment:Pf,alphahash_pars_fragment:Lf,alphamap_fragment:If,alphamap_pars_fragment:Df,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Gf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Kf,color_fragment:Zf,color_pars_fragment:$f,color_pars_vertex:Jf,color_vertex:Qf,common:jf,defaultnormal_vertex:tp,displacementmap_pars_vertex:ep,displacementmap_vertex:ip,emissivemap_fragment:np,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Sp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:_p,lights_pars_begin:Mp,lights_toon_fragment:yp,lights_toon_pars_fragment:bp,lights_phong_fragment:wp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,lightprobes_pars_fragment:Lp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Hp,morphcolor_vertex:Vp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Kp,normal_pars_fragment:Zp,normal_pars_vertex:$p,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:i0,opaque_fragment:n0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:a0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:M0,tonemapping_fragment:S0,tonemapping_pars_fragment:y0,transmission_fragment:b0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:I0,cube_vert:D0,cube_frag:N0,depth_vert:U0,depth_frag:F0,distance_vert:O0,distance_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:G0,linedashed_frag:H0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:K0,meshnormal_vert:Z0,meshnormal_frag:$0,meshphong_vert:J0,meshphong_frag:Q0,meshphysical_vert:j0,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:im,points_vert:nm,points_frag:sm,shadow_vert:rm,shadow_frag:am,sprite_vert:om,sprite_frag:lm};class Rl extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new qh(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new st(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Tn});s.uniforms.tEquirect.value=e;const a=new U(n,s),o=e.minFilter;return e.minFilter===as&&(e.minFilter=li),new Al(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}class lu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Al(1,10,null),this._boxMesh=new U(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ln||t.mapping===Rn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ra(r,t,e){return new Rl(r,{minFilter:as,generateMipmaps:t,type:je,colorSpace:Yr,depthBuffer:e})}function ps(r,t,e){return new ri({name:r,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:ai,blending:Tn,depthTest:!1,depthWrite:!1})}function Hc(r){return ps(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vc(r){return ps(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const cm=256,Wc=256,hm=512;class um{constructor(t){this._cubeMapGenerator=new lu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(ko(6/s),16),cm),o=Math.min(2*a,Wc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ra(a,!1,!1),i.texture.minFilter=li);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dm());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===ln||t.mapping===Rn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(ko(n),Wc),hm);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ra(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function dm(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const At={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Di={basic:{uniforms:si([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:si([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:si([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:si([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:si([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Et(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:si([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:si([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:si([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:si([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:si([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:si([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:si([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:si([At.lights,At.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Di.physical={uniforms:si([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Cr={r:0,b:0,g:0},fm=new ge,cu=new Jt;cu.set(-1,0,0,0,1,0,0,0,1);function pm(r,t,e,i,n,s){const a=new Et(0);let o=n===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function v(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){const g=b.mapping;(g===ln||g===Rn||g===Or||g===Br)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(T):b=t.get(b)}return b}function f(T){const b=T.background;let g=p.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(T,g));const S=T.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==S){const C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new um(r)),g.renderTarget=m.fromTexture(b,S,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(T){let b=!1;const g=v(T);g===null?y(a,o):g&&g.isColor&&(y(g,1),b=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(T,b){const g=v(b);g&&g.isCubeTexture?(c===void 0&&(c=new U(new st(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:us(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cu),c.material.toneMapped=pe.getTransfer(g.colorSpace)!==ye,(h!==g||u!==g.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new U(new he(2,2),new ri({name:"BackgroundMaterial",uniforms:us(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(g.colorSpace)!==ye,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,b){T.getRGB(Cr,su(r)),e.buffers.color.setClear(Cr.r,Cr.g,Cr.b,b,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:x,addToRenderList:_,dispose:M}}function mm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,a=!1;function o(L,I,P,z,k){let V=!1;const G=u(L,z,P,I);s!==G&&(s=G,c(s.object)),V=p(L,z,P,k),V&&m(L,z,P,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(L,I,P,z),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function h(L){return r.deleteVertexArray(L)}function u(L,I,P,z){const k=z.wireframe===!0;let V=i[I.id];V===void 0&&(V={},i[I.id]=V);const G=L.isInstancedMesh===!0?L.id:0;let Z=V[G];Z===void 0&&(Z={},V[G]=Z);let q=Z[P.id];q===void 0&&(q={},Z[P.id]=q);let tt=q[k];return tt===void 0&&(tt=d(l()),q[k]=tt),tt}function d(L){const I=[],P=[],z=[];for(let k=0;k<e;k++)I[k]=0,P[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:z,object:L,attributes:{},index:null}}function p(L,I,P,z){const k=s.attributes,V=I.attributes;let G=0;const Z=P.getAttributes();for(const q in Z)if(Z[q].location>=0){const pt=k[q];let Rt=V[q];if(Rt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Rt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Rt=L.instanceColor)),pt===void 0||pt.attribute!==Rt||Rt&&pt.data!==Rt.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function m(L,I,P,z){const k={},V=I.attributes;let G=0;const Z=P.getAttributes();for(const q in Z)if(Z[q].location>=0){let pt=V[q];pt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(pt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(pt=L.instanceColor));const Rt={};Rt.attribute=pt,pt&&pt.data&&(Rt.data=pt.data),k[q]=Rt,G++}s.attributes=k,s.attributesNum=G,s.index=z}function v(){const L=s.newAttributes;for(let I=0,P=L.length;I<P;I++)L[I]=0}function f(L){x(L,0)}function x(L,I){const P=s.newAttributes,z=s.enabledAttributes,k=s.attributeDivisors;P[L]=1,z[L]===0&&(r.enableVertexAttribArray(L),z[L]=1),k[L]!==I&&(r.vertexAttribDivisor(L,I),k[L]=I)}function _(){const L=s.newAttributes,I=s.enabledAttributes;for(let P=0,z=I.length;P<z;P++)I[P]!==L[P]&&(r.disableVertexAttribArray(P),I[P]=0)}function y(L,I,P,z,k,V,G){G===!0?r.vertexAttribIPointer(L,I,P,k,V):r.vertexAttribPointer(L,I,P,z,k,V)}function M(L,I,P,z){v();const k=z.attributes,V=P.getAttributes(),G=I.defaultAttributeValues;for(const Z in V){const q=V[Z];if(q.location>=0){let tt=k[Z];if(tt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){const pt=tt.normalized,Rt=tt.itemSize,Wt=t.get(tt);if(Wt===void 0)continue;const J=Wt.buffer,_t=Wt.type,Lt=Wt.bytesPerElement,Gt=_t===r.INT||_t===r.UNSIGNED_INT||tt.gpuType===cl;if(tt.isInterleavedBufferAttribute){const mt=tt.data,Nt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,de=tt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Bt=0;Bt<q.locationSize;Bt++)x(q.location+Bt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)f(q.location+Bt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Bt=0;Bt<q.locationSize;Bt++)y(q.location+Bt,Rt/q.locationSize,_t,pt,Nt*Lt,(de+Rt/q.locationSize*Bt)*Lt,Gt)}else{if(tt.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)x(q.location+mt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let mt=0;mt<q.locationSize;mt++)f(q.location+mt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let mt=0;mt<q.locationSize;mt++)y(q.location+mt,Rt/q.locationSize,_t,pt,Rt*Lt,Rt/q.locationSize*mt*Lt,Gt)}}else if(G!==void 0){const pt=G[Z];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(q.location,pt);break;case 3:r.vertexAttrib3fv(q.location,pt);break;case 4:r.vertexAttrib4fv(q.location,pt);break;default:r.vertexAttrib1fv(q.location,pt)}}}}_()}function T(){C();for(const L in i){const I=i[L];for(const P in I){const z=I[P];for(const k in z){const V=z[k];for(const G in V)h(V[G].object),delete V[G];delete z[k]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;const I=i[L.id];for(const P in I){const z=I[P];for(const k in z){const V=z[k];for(const G in V)h(V[G].object),delete V[G];delete z[k]}}delete i[L.id]}function g(L){for(const I in i){const P=i[I];for(const z in P){const k=P[z];if(k[L.id]===void 0)continue;const V=k[L.id];for(const G in V)h(V[G].object),delete V[G];delete k[L.id]}}}function S(L){for(const I in i){const P=i[I],z=L.isInstancedMesh===!0?L.id:0,k=P[z];if(k!==void 0){for(const V in k){const G=k[V];for(const Z in G)h(G[Z].object),delete G[Z];delete k[V]}delete P[z],Object.keys(P).length===0&&delete i[I]}}}function C(){E(),a=!0,s!==n&&(s=n,c(s.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function gm(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function xm(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(g){return!(g!==Oi&&i.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==pi&&g!==gi&&!S&&i.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:b}}function vm(r){const t=this;let e=null,i=0,n=!1,s=!1;const a=new Xi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,x=r.get(u);if(!n||m===null||m.length===0||s&&!f)s?h(null):c();else{const _=s?0:i,y=_*4;let M=x.clippingState||null;l.value=M,M=h(m,d,y,p);for(let T=0;T!==y;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){const v=u!==null?u.length:0;let f=null;if(v!==0){if(f=l.value,m!==!0||f===null){const x=p+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<x)&&(f=new Float32Array(x));for(let y=0,M=p;y!==v;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}const Xc=256,_m=3,Mm=20,hu=256,uu=16,Sm=3,ym=new D,bm=new Et;class Xs{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:a=256,position:o=ym}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(bm));const f=new Al(i,n,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xc,ko(t))}_fromTexture(t,e){t.mapping===ln||t.mapping===Rn?this._setSize(t.image.length===0?Xc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=ra(t,!1,!1),i=Math.log2(t)-_m;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ra(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wm(),this._integrationMaterial=Tm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/uu);for(let a=0;a<=i;a++){const o=Xs.lodToRoughness(a,i);if(a>i-Sm)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(hu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Em());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}}function wm(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tm(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Em(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Am(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Or||p===Br)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Rl(m.height);return v.fromEquirectangularTexture(r,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,m=p===Or||p===Br,v=p===ln||p===Rn;if(m||v){let f=e.get(d);const x=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Xs(r)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{const _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Xs(r)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Or?d.mapping=ln:p===Br&&(d.mapping=Rn),d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Rm(r){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ai("WebGLRenderer: "+i+" extension not supported."),n}}}function Cm(r,t,e,i){const n={},s=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);const v=s.get(m);v&&(t.remove(v),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){const v=m.attributes;for(const f in v)t.update(v[f],r.ARRAY_BUFFER)}function u(m){const v=m.index,f=m.attributes.position;let x=0;if(f===void 0)return;const _=v!==null?v.count:f.count-1,y=f.count>=65535?Hh:Gh,M=new y(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){const g=v.array;x=v.version;for(let S=0,C=0;S<_;S+=3){const E=g[S+0],L=g[S+1],I=g[S+2];T[C++]=E,T[C++]=L,T[C++]=L,T[C++]=I,T[C++]=I,T[C++]=E}}else{x=f.version;for(let g=0,S=0;g<_;g+=3){const C=g+0,E=g+1,L=g+2;T[S++]=C,T[S++]=E,T[S++]=E,T[S++]=L,T[S++]=L,T[S++]=C}}M.version=x;const b=s.get(m);b&&t.remove(b),s.set(m,M)}function d(m){const v=s.get(m);if(v){const f=m.index;f!==null&&v.version<f.version&&u(m)}else u(m);return s.get(m)}function p(){for(const m in n){const v=n[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Pm(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let v=0;for(let f=0;f<p;f++)v+=d[f];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Im(r,t,e){const i=new WeakMap,n=new Ae;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let E=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),f===!0&&(M=3);let T=o.attributes.position.count*M,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const g=new Float32Array(T*b*4*u),S=new Oh(g,T,b,u);S.type=gi,S.needsUpdate=!0;const C=M*4;for(let L=0;L<u;L++){const I=x[L],P=_[L],z=y[L],k=T*b*4*L;for(let V=0;V<I.count;V++){const G=V*C;m===!0&&(n.fromBufferAttribute(I,V),g[k+G+0]=n.x,g[k+G+1]=n.y,g[k+G+2]=n.z,g[k+G+3]=0),v===!0&&(n.fromBufferAttribute(P,V),g[k+G+4]=n.x,g[k+G+5]=n.y,g[k+G+6]=n.z,g[k+G+7]=0),f===!0&&(n.fromBufferAttribute(z,V),g[k+G+8]=n.x,g[k+G+9]=n.y,g[k+G+10]=n.z,g[k+G+11]=z.itemSize===4?n.w:1)}}d={count:u,texture:S,size:new rt(T,b)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let f=0;f<c.length;f++)m+=c[f];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Dm(r,t,e,i,n){let s=new WeakMap;function a(c){const h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Nm={[nl]:"LINEAR_TONE_MAPPING",[sl]:"REINHARD_TONE_MAPPING",[rl]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[ol]:"AGX_TONE_MAPPING",[ll]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function Um(r,t,e,i,n,s){const a=new ei(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new be;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));const u=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new U(h,u),p=new El(-1,1,1,-1,0,1);let m=null,v=null,f=!1,x,_=null,y=[],M=!1,T=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let S=0;S<y.length;S++){const C=y[S];C.setSize&&C.setSize(b,g)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const g=a.width,S=a.height;y.length>0&&o===null&&(o=new ei(g,S,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new ei(g,S,{type:je,depthBuffer:!1,stencilBuffer:!1}));const C=n===!0&&y.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ls(g,S),s===!0&&(c.format=qi,c.type=os)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<y.length;E++){const L=y[E];L.setSize&&L.setSize(g,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,g){if(f||b.toneMapping===Zi&&y.length===0)return!1;if(_=g,g!==null){const S=g.width,C=g.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,f=!0;const g=performance.now(),S=(g-T)/1e3;T=g;let C=a,E=o;for(let L=0;L<y.length;L++){const I=y[L];I.enabled!==!1&&(I.render(b,E,C,S),I.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},pe.getTransfer(m)===ye&&(u.defines.SRGB_TRANSFER="");const L=Nm[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const du=new ti,fu=new ls(1,1),pu=new Yh(1),mu=new Oh,gu=new gd,xu=new qh,qc=[],Yc=[],Kc=new Float32Array(16),Zc=new Float32Array(9),$c=new Float32Array(4);function ms(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=qc[n];if(s===void 0&&(s=new Float32Array(n),qc[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function He(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ve(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function fa(r,t){let e=Yc[t];e===void 0&&(e=new Int32Array(t),Yc[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Fm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Om(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2fv(this.addr,t),Ve(e,t)}}function Bm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;r.uniform3fv(this.addr,t),Ve(e,t)}}function zm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4fv(this.addr,t),Ve(e,t)}}function km(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;$c.set(i),r.uniformMatrix2fv(this.addr,!1,$c),Ve(e,i)}}function Gm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Zc.set(i),r.uniformMatrix3fv(this.addr,!1,Zc),Ve(e,i)}}function Hm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,i))return;Kc.set(i),r.uniformMatrix4fv(this.addr,!1,Kc),Ve(e,i)}}function Vm(r,t){const e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Wm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2iv(this.addr,t),Ve(e,t)}}function Xm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3iv(this.addr,t),Ve(e,t)}}function qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4iv(this.addr,t),Ve(e,t)}}function Ym(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Km(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;r.uniform2uiv(this.addr,t),Ve(e,t)}}function Zm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;r.uniform3uiv(this.addr,t),Ve(e,t)}}function $m(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;r.uniform4uiv(this.addr,t),Ve(e,t)}}function pa(r){return r.version===0&&(r.compareFunction=Ih,r.needsUpdate=!0),r}function Jm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=pa(fu):s=du,e.setTexture2D(t||s,n)}function Qm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||gu,n)}function jm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=pa(pu):s=xu,e.setTextureCube(t||s,n)}function tg(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||mu,n)}function eg(r){switch(r){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return km;case 35675:return Gm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Km;case 36295:return Zm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(r,t){r.uniform1fv(this.addr,t)}function ng(r,t){const e=ms(t,this.size,2);r.uniform2fv(this.addr,e)}function sg(r,t){const e=ms(t,this.size,3);r.uniform3fv(this.addr,e)}function rg(r,t){const e=ms(t,this.size,4);r.uniform4fv(this.addr,e)}function ag(r,t){const e=ms(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function og(r,t){const e=ms(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function lg(r,t){const e=ms(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function cg(r,t){r.uniform1iv(this.addr,t)}function hg(r,t){r.uniform2iv(this.addr,t)}function ug(r,t){r.uniform3iv(this.addr,t)}function dg(r,t){r.uniform4iv(this.addr,t)}function fg(r,t){r.uniform1uiv(this.addr,t)}function pg(r,t){r.uniform2uiv(this.addr,t)}function mg(r,t){r.uniform3uiv(this.addr,t)}function gg(r,t){r.uniform4uiv(this.addr,t)}function xg(r,t,e){const i=this.cache,n=t.length,s=fa(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ve(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=pa(fu):a=du;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function vg(r,t,e){const i=this.cache,n=t.length,s=fa(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ve(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||gu,s[a])}function _g(r,t,e){const i=this.cache,n=t.length,s=fa(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ve(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=pa(pu):a=xu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function Mg(r,t,e){const i=this.cache,n=t.length,s=fa(e,n);He(i,s)||(r.uniform1iv(this.addr,s),Ve(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||mu,s[a])}function Sg(r){switch(r){case 5126:return ig;case 35664:return ng;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return Mg}}class yg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}}class bg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}}class wg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function Jc(r,t){r.seq.push(t),r.map[t.id]=t}function Tg(r,t,e){const i=r.name,n=i.length;for(Za.lastIndex=0;;){const s=Za.exec(i),a=Za.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Jc(e,c===void 0?new yg(o,r,t):new bg(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new wg(o),Jc(e,u)),e=u}}}class Vr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tg(o,l,this)}const n=[],s=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Qc(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const Eg=37297;let Ag=0;function Rg(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const jc=new Jt;function Cg(r){pe._getMatrix(jc,pe.workingColorSpace,r);const t=`mat3( ${jc.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case Kr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function th(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Rg(r.getShaderSource(t),o)}else return s}function Pg(r,t){const e=Cg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Lg={[nl]:"Linear",[sl]:"Reinhard",[rl]:"Cineon",[ca]:"ACESFilmic",[ol]:"AgX",[ll]:"Neutral",[al]:"Custom"};function Ig(r,t){const e=Lg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Pr=new D;function Dg(){pe.getLuminanceCoefficients(Pr);const r=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Ug(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fg(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Is(r){return r!==""}function eh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ih(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(r){return r.replace(Og,Bg)}function Bg(r,t){const e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xo(e)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(r){return r.replace(zg,kg)}function kg(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function sh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Gg={[Fr]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Hg(r){return Gg[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vg={[Rn]:"ENVMAP_MODE_REFRACTION"};function Wg(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Vg[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xg={[yh]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};function qg(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[r.combine]||"ENVMAP_BLENDING_NONE"}function Yg(r,t,e,i){const n=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Hg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wg(e),u=qg(e),d=Ng(e),p=Ug(s),m=n.createProgram();let v,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Is).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Is).join(`
`),f.length>0&&(f+=`
`)):(v=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),f=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?se.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),a=Xo(a),a=eh(a,e),a=ih(a,e),o=Xo(o),o=eh(o,e),o=ih(o,e),a=nh(a),o=nh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=x+v+a,y=x+f+o,M=Qc(n,n.VERTEX_SHADER,_),T=Qc(n,n.FRAGMENT_SHADER,y);n.attachShader(m,M),n.attachShader(m,T),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function b(E){if(r.debug.checkShaderErrors){const L=n.getProgramInfoLog(m)||"",I=n.getShaderInfoLog(M)||"",P=n.getShaderInfoLog(T)||"",z=L.trim(),k=I.trim(),V=P.trim();let G=!0,Z=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,M,T);else{const q=th(n,M,"vertex"),tt=th(n,T,"fragment");ve("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+q+`
`+tt)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):(k===""||V==="")&&(Z=!1);Z&&(E.diagnostics={runnable:G,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:V,prefix:f}})}n.deleteShader(M),n.deleteShader(T),g=new Vr(n,m),S=Fg(n,m)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(m,Eg)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}let Kg=0;class Zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $g(t),e.set(t,i)),i}}class $g{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}}function Jg(r){return r===Cn||r===Xr||r===qr}function Qg(r,t,e,i,n,s){const a=new Bh,o=new Zg,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,C,E,L,I){const P=E.fog,z=L.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||k,V),Z=d[g.type];let q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&Kt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));const tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pt=tt!==void 0?tt.length:0;let Rt=0;z.morphAttributes.position!==void 0&&(Rt=1),z.morphAttributes.normal!==void 0&&(Rt=2),z.morphAttributes.color!==void 0&&(Rt=3);let Wt,J,_t,Lt;if(Z){const Tt=Di[Z];Wt=Tt.vertexShader,J=Tt.fragmentShader}else{Wt=g.vertexShader,J=g.fragmentShader;const Tt=o.getVertexShaderStage(g),ne=o.getFragmentShaderStage(g);o.update(g,Tt,ne),_t=Tt.id,Lt=ne.id}const Gt=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,de=L.isBatchedMesh===!0,Bt=!!g.map,It=!!g.matcap,ee=!!G,nt=ee&&G.isPMREMTexture===!0,ct=!!g.aoMap,dt=!!g.lightMap,Ct=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,Xt=!!g.displacementMap,Ut=!!g.emissiveMap,Qt=!!g.metalnessMap,jt=!!g.roughnessMap,ce=g.anisotropy>0,O=g.clearcoat>0,Le=g.diffuseRoughness>0,Vt=g.dispersion>0,ie=g.retroreflectivity>0,F=g.iridescence>0,Y=g.sheen>0,at=g.transmission>0,bt=ce&&!!g.anisotropyMap,R=O&&!!g.clearcoatMap,w=O&&!!g.clearcoatNormalMap,H=O&&!!g.clearcoatRoughnessMap,it=Le&&!!g.diffuseRoughnessMap,et=F&&!!g.iridescenceMap,ht=F&&!!g.iridescenceThicknessMap,vt=Y&&!!g.sheenColorMap,Q=Y&&!!g.sheenRoughnessMap,j=!!g.specularMap,gt=!!g.specularColorMap,Dt=!!g.specularIntensityMap,N=at&&!!g.transmissionMap,$=at&&!!g.thicknessMap,ot=!!g.gradientMap,ft=!!g.alphaMap,Mt=g.alphaTest>0,wt=!!g.alphaHash,qt=!!g.extensions;let lt=Zi;g.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(lt=r.toneMapping);const te=nt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,kt={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Wt,fragmentShader:J,defines:g.defines,customVertexShaderID:_t,customFragmentShaderID:Lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:de,batchingColor:de&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,outputColorSpace:Gt===null?r.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Bt,matcap:It,envMap:ee,envMapMode:ee&&G.mapping,envMapPMREM:nt,envMapMaxLod:nt?te.length-1:null,envMapSize:nt?te[0].width:null,aoMap:ct,lightMap:dt,bumpMap:Ct,normalMap:xt,displacementMap:Xt,emissiveMap:Ut,normalMapObjectSpace:xt&&g.normalMapType===Qu,normalMapTangentSpace:xt&&g.normalMapType===zo,packedNormalMap:xt&&g.normalMapType===zo&&Jg(g.normalMap.format),metalnessMap:Qt,roughnessMap:jt,anisotropy:ce,anisotropyMap:bt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Le,diffuseRoughnessMap:it,dispersion:Vt,retroreflection:ie,iridescence:F,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:gt,specularIntensityMap:Dt,transmission:at,transmissionMap:N,thicknessMap:$,gradientMap:ot,opaque:g.transparent===!1&&g.blending===is&&g.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:wt,combine:g.combine,mapUv:Bt&&p(g.map.channel),aoMapUv:ct&&p(g.aoMap.channel),lightMapUv:dt&&p(g.lightMap.channel),bumpMapUv:Ct&&p(g.bumpMap.channel),normalMapUv:xt&&p(g.normalMap.channel),displacementMapUv:Xt&&p(g.displacementMap.channel),emissiveMapUv:Ut&&p(g.emissiveMap.channel),metalnessMapUv:Qt&&p(g.metalnessMap.channel),roughnessMapUv:jt&&p(g.roughnessMap.channel),anisotropyMapUv:bt&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(g.sheenRoughnessMap.channel),specularMapUv:j&&p(g.specularMap.channel),specularColorMapUv:gt&&p(g.specularColorMap.channel),specularIntensityMapUv:Dt&&p(g.specularIntensityMap.channel),transmissionMapUv:N&&p(g.transmissionMap.channel),thicknessMapUv:$&&p(g.thicknessMap.channel),alphaMapUv:ft&&p(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xt||ce),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Bt||ft),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:lt,decodeVideoTexture:Bt&&g.map.isVideoTexture===!0&&pe.getTransfer(g.map.colorSpace)===ye,decodeVideoTextureEmissive:Ut&&g.emissiveMap.isVideoTexture===!0&&pe.getTransfer(g.emissiveMap.colorSpace)===ye,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qe,flipSided:g.side===ai,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function v(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(f(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function f(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){const S=d[g.type];let C;if(S){const E=Di[S];C=hn.clone(E.uniforms)}else C=g.uniforms;return C}function y(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Yg(r,S,g,n),c.push(C),h.set(S,C)),C}function M(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:b}}function jg(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function tx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function rh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ah(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,v,f,x){let _=r[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:x},r[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=f,_.group=x),t++,_}function l(d,p,m,v,f,x,_){_.reversedDepth===!0&&(f=-f);const y=o(d,p,m,v,f,x);m.transmission>0?i.push(y):m.transparent===!0?n.push(y):e.push(y)}function c(d,p,m,v,f,x){const _=o(d,p,m,v,f,x);m.transmission>0?i.unshift(_):m.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||tx),i.length>1&&i.sort(p||rh),n.length>1&&n.sort(p||rh)}function u(){for(let d=t,p=r.length;d<p;d++){const m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function ex(){let r=new WeakMap;function t(i,n){const s=r.get(i);let a;return s===void 0?(a=new ah,r.set(i,[a])):n>=s.length?(a=new ah,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function ix(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Et};break;case"SpotLight":e={position:new D,direction:new D,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function nx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let sx=0;function rx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ax(r){const t=new ix,e=nx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new D,s=new ge,a=new ge;function o(c){let h=0,u=0,d=0,p=0,m=0,v=0,f=0,x=0,_=0,y=0,M=0,T=0,b=0,g=0,S=0,C=0;c.sort(rx);for(let L=0,I=c.length;L<I;L++){const P=c[L],z=P.color,k=P.intensity,V=P.distance;let G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Cn?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*k,u+=z.g*k,d+=z.b*k;else if(P.isSunLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=G;const pt=q.getViewportCount();for(let Rt=0;Rt<pt;Rt++)i.sunShadowMatrix[v+Rt]=q.getMatrix(Rt),i.sunShadowCascade[v+Rt]=q._cascadeData[Rt];v+=pt,m++}i.sun[p]=Z,p++}else if(P.isDirectionalLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[f]=tt,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=P.shadow.matrix,T++}i.directional[f]=Z,f++}else if(P.isSpotLight){const Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(z).multiplyScalar(k),Z.distance=V,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[_]=Z;const q=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,q.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[_]=q.matrix,P.castShadow){const tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=G,g++}_++}else if(P.isRectAreaLight){const Z=t.get(P);Z.color.copy(z).multiplyScalar(k),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=Z,y++}else if(P.isPointLight){const Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){const q=P.shadow,tt=e.get(P);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[x]=tt,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=P.shadow.matrix,b++}i.point[x]=Z,x++}else if(P.isHemisphereLight){const Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(k),Z.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[M]=Z,M++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const E=i.hash;(E.sunLength!==p||E.directionalLength!==f||E.pointLength!==x||E.spotLength!==_||E.rectAreaLength!==y||E.hemiLength!==M||E.numSunShadows!==m||E.numDirectionalShadows!==T||E.numPointShadows!==b||E.numSpotShadows!==g||E.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=f,i.spot.length=_,i.rectArea.length=y,i.point.length=x,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=f,E.pointLength=x,E.spotLength=_,E.rectAreaLength=y,E.hemiLength=M,E.numSunShadows=m,E.numDirectionalShadows=T,E.numPointShadows=b,E.numSpotShadows=g,E.numSpotMaps=S,i.version=sx++)}function l(c,h){let u=0,d=0,p=0,m=0,v=0,f=0;const x=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const M=c[_];if(M.isSunLight){const T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),u++}else if(M.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(x),d++}else if(M.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(x),m++}else if(M.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),a.identity(),s.copy(M.matrixWorld),s.premultiply(x),a.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),p++}else if(M.isHemisphereLight){const T=i.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),f++}}}return{setup:o,setupView:l,state:i}}function oh(r){const t=new ax(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ox(r){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let o;return a===void 0?(o=new oh(r),t.set(n,[o])):s>=a.length?(o=new oh(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ux=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],lh=new ge,Rs=new D,$a=new D;function dx(r,t,e){let i=new ks;const n=new rt,s=new rt,a=new Ae,o=new vf,l=new _f,c={},h=e.maxTextureSize,u={[An]:ai,[ai]:An,[qe]:qe},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new be;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new U(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let x=this.type;this.render=function(b,g,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===_h&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);const C=r.getRenderTarget(),E=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Tn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const P=x!==this.type;P&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=b.length;z<k;z++){const V=b[z],G=V.shadow;if(G===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const Z=G.getFrameExtents();n.multiply(Z),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Z.x),n.x=s.x*Z.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Z.y),n.y=s.y*Z.y,G.mapSize.y=s.y));const q=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ps){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ei(n.x,n.y,{format:Cn,type:je,minFilter:li,magFilter:li,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new ls(n.x,n.y,gi),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Ji,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe}else V.isPointLight?(G.map=new Rl(n.x),G.map.depthTexture=new Yh(n.x,Bi)):(G.map=new ei(n.x,n.y),G.map.depthTexture=new ls(n.x,n.y,Bi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Ji,this.type===Fr?(G.map.depthTexture.compareFunction=q?Lh:Ph,G.map.depthTexture.minFilter=li,G.map.depthTexture.magFilter=li):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Oe,G.map.depthTexture.magFilter=Oe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);const tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,S);const pt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Rt=0;Rt<tt;Rt++){const Wt=G.getCamera(Rt);if(V.isPointLight){const J=G.camera,_t=G.matrix,Lt=V.distance||J.far;Lt!==J.far&&(J.far=Lt,J.updateProjectionMatrix()),Rs.setFromMatrixPosition(V.matrixWorld),J.position.copy(Rs),$a.copy(J.position),$a.add(hx[Rt]),J.up.copy(ux[Rt]),J.lookAt($a),J.updateMatrixWorld(),_t.makeTranslation(-Rs.x,-Rs.y,-Rs.z),lh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(lh,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,Rt),r.clear();else{Rt===0&&(r.setRenderTarget(G.map),r.clear());const J=G.getViewport(Rt);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(a)}i=G.getFrustum(Rt),M(g,S,Wt,V,pt,this.type)}G.isPointLightShadow!==!0&&this.type===Ps&&_(G,S),G.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(C,E,L)};function _(b,g){const S=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new ei(n.x,n.y,{format:Cn,type:je}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(g,null,S,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(g,null,S,p,v,null)}function y(b,g,S,C){let E=null;const L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===!0?l:o,r.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const I=E.uuid,P=g.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let k=z[P];k===void 0&&(k=E.clone(),z[P]=k,g.addEventListener("dispose",T)),E=k}if(E.visible=g.visible,E.wireframe=g.wireframe,C===Ps?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=r.properties.get(E);I.light=S}return E}function M(b,g,S,C,E,L){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ps)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const z=t.update(b),k=b.material;if(Array.isArray(k)){const V=z.groups;for(let G=0,Z=V.length;G<Z;G++){const q=V[G],tt=k[q.materialIndex];if(tt&&tt.visible){const pt=y(b,tt,C,L);b.onBeforeShadow(r,b,g,S,z,pt,q),r.renderBufferDirect(S,null,z,pt,b,q),b.onAfterShadow(r,b,g,S,z,pt,q)}}}else if(k.visible){const V=y(b,k,C,L);b.onBeforeShadow(r,b,g,S,z,V,null),r.renderBufferDirect(S,null,z,V,b,null),b.onAfterShadow(r,b,g,S,z,V,null)}}const P=b.children;for(let z=0,k=P.length;z<k;z++)M(P[z],g,S,C,E,L)}function T(b){b.target.removeEventListener("dispose",T);for(const S in c){const C=c[S],E=b.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function fx(r,t){function e(){let N=!1;const $=new Ae;let ot=null;const ft=new Ae(0,0,0,0);return{setMask:function(Mt){ot!==Mt&&!N&&(r.colorMask(Mt,Mt,Mt,Mt),ot=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,wt,qt,lt,te){te===!0&&(Mt*=lt,wt*=lt,qt*=lt),$.set(Mt,wt,qt,lt),ft.equals($)===!1&&(r.clearColor(Mt,wt,qt,lt),ft.copy($))},reset:function(){N=!1,ot=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,$=!1,ot=null,ft=null,Mt=null;return{setReversed:function(wt){if($!==wt){const qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),$=wt;const lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return $},setTest:function(wt){wt?mt(r.DEPTH_TEST):Nt(r.DEPTH_TEST)},setMask:function(wt){ot!==wt&&!N&&(r.depthMask(wt),ot=wt)},setFunc:function(wt){if($&&(wt=cd[wt]),ft!==wt){switch(wt){case to:r.depthFunc(r.NEVER);break;case eo:r.depthFunc(r.ALWAYS);break;case io:r.depthFunc(r.LESS);break;case Os:r.depthFunc(r.LEQUAL);break;case no:r.depthFunc(r.EQUAL);break;case so:r.depthFunc(r.GEQUAL);break;case ro:r.depthFunc(r.GREATER);break;case ao:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ft=wt}},setLocked:function(wt){N=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,$&&(wt=1-wt),r.clearDepth(wt))},reset:function(){N=!1,ot=null,ft=null,Mt=null,$=!1}}}function n(){let N=!1,$=null,ot=null,ft=null,Mt=null,wt=null,qt=null,lt=null,te=null;return{setTest:function(kt){N||(kt?mt(r.STENCIL_TEST):Nt(r.STENCIL_TEST))},setMask:function(kt){$!==kt&&!N&&(r.stencilMask(kt),$=kt)},setFunc:function(kt,Tt,ne){(ot!==kt||ft!==Tt||Mt!==ne)&&(r.stencilFunc(kt,Tt,ne),ot=kt,ft=Tt,Mt=ne)},setOp:function(kt,Tt,ne){(wt!==kt||qt!==Tt||lt!==ne)&&(r.stencilOp(kt,Tt,ne),wt=kt,qt=Tt,lt=ne)},setLocked:function(kt){N=kt},setClear:function(kt){te!==kt&&(r.clearStencil(kt),te=kt)},reset:function(){N=!1,$=null,ot=null,ft=null,Mt=null,wt=null,qt=null,lt=null,te=null}}}const s=new e,a=new i,o=new n;let l={};const c=new WeakMap;let h={},u={},d={},p=new WeakMap,m=[],v=null,f=!1,x=null,_=null,y=null,M=null,T=null,b=null,g=null,S=new Et(0,0,0),C=0,E=!1,L=null,I=null,P=null,z=null,k=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Z=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Z>=2);let tt=null,pt={};const Rt=r.getParameter(r.SCISSOR_BOX),Wt=r.getParameter(r.VIEWPORT),J=new Ae().fromArray(Rt),_t=new Ae().fromArray(Wt);function Lt(N,$,ot,ft){const Mt=new Uint8Array(4),wt=r.createTexture();r.bindTexture(N,wt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<ot;qt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,ft,0,r.RGBA,r.UNSIGNED_BYTE,Mt):r.texImage2D($+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Mt);return wt}const Gt={};Gt[r.TEXTURE_2D]=Lt(r.TEXTURE_2D,r.TEXTURE_2D,1),Gt[r.TEXTURE_CUBE_MAP]=Lt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[r.TEXTURE_2D_ARRAY]=Lt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Gt[r.TEXTURE_3D]=Lt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(r.DEPTH_TEST),a.setFunc(Os),xt(!1),Xt(ql),mt(r.CULL_FACE),dt(Tn);function mt(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function de(N,$){return N===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===$&&d[r.READ_FRAMEBUFFER]===$?!1:(r.bindFramebuffer(r.FRAMEBUFFER,$),d[r.DRAW_FRAMEBUFFER]=$,d[r.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(r.bindFramebuffer(N,$),d[N]=$,!0)}function Bt(N){return N===r.FRAMEBUFFER&&(N=r.DRAW_FRAMEBUFFER),d[N]||null}function It(N,$){let ot=m,ft=!1;if(N){ot=p.get($),ot===void 0&&(ot=[],p.set($,ot));const Mt=N.textures;if(ot.length!==Mt.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,qt=Mt.length;wt<qt;wt++)ot[wt]=r.COLOR_ATTACHMENT0+wt;ot.length=Mt.length,ft=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,ft=!0);ft&&r.drawBuffers(ot)}function ee(N){return v!==N?(r.useProgram(N),v=N,!0):!1}const nt={[jn]:r.FUNC_ADD,[Lu]:r.FUNC_SUBTRACT,[Iu]:r.FUNC_REVERSE_SUBTRACT};nt[Du]=r.MIN,nt[Nu]=r.MAX;const ct={[Uu]:r.ZERO,[Fu]:r.ONE,[Ou]:r.SRC_COLOR,[Mh]:r.SRC_ALPHA,[Vu]:r.SRC_ALPHA_SATURATE,[Gu]:r.DST_COLOR,[zu]:r.DST_ALPHA,[Bu]:r.ONE_MINUS_SRC_COLOR,[Sh]:r.ONE_MINUS_SRC_ALPHA,[Hu]:r.ONE_MINUS_DST_COLOR,[ku]:r.ONE_MINUS_DST_ALPHA,[Wu]:r.CONSTANT_COLOR,[Xu]:r.ONE_MINUS_CONSTANT_COLOR,[qu]:r.CONSTANT_ALPHA,[Yu]:r.ONE_MINUS_CONSTANT_ALPHA};function dt(N,$,ot,ft,Mt,wt,qt,lt,te,kt){if(N===Tn){f===!0&&(Nt(r.BLEND),f=!1);return}if(f===!1&&(mt(r.BLEND),f=!0),N!==Pu){if(N!==x||kt!==E){if((_!==jn||T!==jn)&&(r.blendEquation(r.FUNC_ADD),_=jn,T=jn),kt)switch(N){case is:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qe:r.blendFunc(r.ONE,r.ONE);break;case Yl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Kl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ve("WebGLState: Invalid blending: ",N);break}else switch(N){case is:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qe:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Yl:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",N);break}y=null,M=null,b=null,g=null,S.set(0,0,0),C=0,x=N,E=kt}return}Mt=Mt||$,wt=wt||ot,qt=qt||ft,($!==_||Mt!==T)&&(r.blendEquationSeparate(nt[$],nt[Mt]),_=$,T=Mt),(ot!==y||ft!==M||wt!==b||qt!==g)&&(r.blendFuncSeparate(ct[ot],ct[ft],ct[wt],ct[qt]),y=ot,M=ft,b=wt,g=qt),(lt.equals(S)===!1||te!==C)&&(r.blendColor(lt.r,lt.g,lt.b,te),S.copy(lt),C=te),x=N,E=!1}function Ct(N,$){N.side===qe?Nt(r.CULL_FACE):mt(r.CULL_FACE);let ot=N.side===ai;$&&(ot=!ot),xt(ot),N.blending===is&&N.transparent===!1?dt(Tn):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):Nt(r.SAMPLE_ALPHA_TO_COVERAGE)}function xt(N){L!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),L=N)}function Xt(N){N!==Ru?(mt(r.CULL_FACE),N!==I&&(N===ql?r.cullFace(r.BACK):N===Cu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Nt(r.CULL_FACE),I=N}function Ut(N){N!==P&&(G&&r.lineWidth(N),P=N)}function Qt(N,$,ot){N?(mt(r.POLYGON_OFFSET_FILL),(z!==$||k!==ot)&&(z=$,k=ot,a.getReversed()&&($=-$,ot=-ot),r.polygonOffset($,ot))):Nt(r.POLYGON_OFFSET_FILL)}function jt(N){N?mt(r.SCISSOR_TEST):Nt(r.SCISSOR_TEST)}function ce(N){N===void 0&&(N=r.TEXTURE0+V-1),tt!==N&&(r.activeTexture(N),tt=N)}function O(N,$,ot){ot===void 0&&(tt===null?ot=r.TEXTURE0+V-1:ot=tt);let ft=pt[ot];ft===void 0&&(ft={type:void 0,texture:void 0},pt[ot]=ft),(ft.type!==N||ft.texture!==$)&&(tt!==ot&&(r.activeTexture(ot),tt=ot),r.bindTexture(N,$||Gt[N]),ft.type=N,ft.texture=$)}function Le(){const N=pt[tt];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Vt(){try{r.compressedTexImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function ie(){try{r.compressedTexImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function F(){try{r.texSubImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function Y(){try{r.texSubImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function at(){try{r.compressedTexSubImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function bt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function R(){try{r.texStorage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function w(){try{r.texStorage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function H(){try{r.texImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function it(){try{r.texImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function et(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function ht(N,$){u[N]!==$&&(r.pixelStorei(N,$),u[N]=$)}function vt(N){J.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Q(N){_t.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function j(N,$){let ot=c.get($);ot===void 0&&(ot=new WeakMap,c.set($,ot));let ft=ot.get(N);ft===void 0&&(ft=r.getUniformBlockIndex($,N.name),r.uniformBlockBinding($,ft,ft),ot.set(N,ft))}function gt(N,$,ot){const Mt=c.get($).get(N);l[Mt]!==ot&&(r.bindBufferBase(r.UNIFORM_BUFFER,Mt,ot),l[Mt]=ot)}function Dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,pt={},d={},l={},p=new WeakMap,m=[],v=null,f=!1,x=null,_=null,y=null,M=null,T=null,b=null,g=null,S=new Et(0,0,0),C=0,E=!1,L=null,I=null,P=null,z=null,k=null,J.set(0,0,r.canvas.width,r.canvas.height),_t.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:de,getBoundFramebuffer:Bt,drawBuffers:It,useProgram:ee,setBlending:dt,setMaterial:Ct,setFlipSided:xt,setCullFace:Xt,setLineWidth:Ut,setPolygonOffset:Qt,setScissorTest:jt,activeTexture:ce,bindTexture:O,unbindTexture:Le,compressedTexImage2D:Vt,compressedTexImage3D:ie,texImage2D:H,texImage3D:it,pixelStorei:ht,getParameter:et,updateUBOMapping:j,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:w,texSubImage2D:F,texSubImage3D:Y,compressedTexSubImage2D:at,compressedTexSubImage3D:bt,scissor:vt,viewport:Q,reset:Dt}}function px(r,t,e,i,n,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set;let d;const p=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return f?new OffscreenCanvas(R,w):Zr("canvas")}function _(R,w,H){let it=1;const et=bt(R);if((et.width>H||et.height>H)&&(it=H/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ht=Math.floor(it*et.width),vt=Math.floor(it*et.height);d===void 0&&(d=x(ht,vt));const Q=w?x(ht,vt):d;return Q.width=ht,Q.height=vt,Q.getContext("2d").drawImage(R,0,0,ht,vt),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+vt+")."),Q}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function y(R){return R.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){r.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(R,w,H,it,et,ht=!1){if(R!==null){if(r[R]!==void 0)return r[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;it&&(vt=t.get("EXT_texture_norm16"),vt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===r.RED&&(H===r.FLOAT&&(Q=r.R32F),H===r.HALF_FLOAT&&(Q=r.R16F),H===r.UNSIGNED_BYTE&&(Q=r.R8),H===r.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),H===r.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),w===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(Q=r.R8UI),H===r.UNSIGNED_SHORT&&(Q=r.R16UI),H===r.UNSIGNED_INT&&(Q=r.R32UI),H===r.BYTE&&(Q=r.R8I),H===r.SHORT&&(Q=r.R16I),H===r.INT&&(Q=r.R32I)),w===r.RG&&(H===r.FLOAT&&(Q=r.RG32F),H===r.HALF_FLOAT&&(Q=r.RG16F),H===r.UNSIGNED_BYTE&&(Q=r.RG8),H===r.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),H===r.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(Q=r.RG8UI),H===r.UNSIGNED_SHORT&&(Q=r.RG16UI),H===r.UNSIGNED_INT&&(Q=r.RG32UI),H===r.BYTE&&(Q=r.RG8I),H===r.SHORT&&(Q=r.RG16I),H===r.INT&&(Q=r.RG32I)),w===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),H===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),H===r.UNSIGNED_INT&&(Q=r.RGB32UI),H===r.BYTE&&(Q=r.RGB8I),H===r.SHORT&&(Q=r.RGB16I),H===r.INT&&(Q=r.RGB32I)),w===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),H===r.UNSIGNED_INT&&(Q=r.RGBA32UI),H===r.BYTE&&(Q=r.RGBA8I),H===r.SHORT&&(Q=r.RGBA16I),H===r.INT&&(Q=r.RGBA32I)),w===r.RGB&&(H===r.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),H===r.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),w===r.RGBA){const j=ht?Kr:pe.getTransfer(et);H===r.FLOAT&&(Q=r.RGBA32F),H===r.HALF_FLOAT&&(Q=r.RGBA16F),H===r.UNSIGNED_BYTE&&(Q=j===ye?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),H===r.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(R,w){let H;return R?w===null||w===Bi||w===os?H=r.DEPTH24_STENCIL8:w===gi?H=r.DEPTH32F_STENCIL8:w===Bs&&(H=r.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===os?H=r.DEPTH_COMPONENT24:w===gi?H=r.DEPTH_COMPONENT32F:w===Bs&&(H=r.DEPTH_COMPONENT16),H}function S(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oe&&R.minFilter!==li?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=new WeakRef(R);i.get(R).__ref=w,m.add(w),v.register(R,w,w)}function E(R){const w=i.get(R).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function L(R){P(R.target)}function I(R){z(R.target)}function P(R){R.removeEventListener("dispose",L),E(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function z(R){R.removeEventListener("dispose",I),E(R),Z(R)}function k(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):P(w))}m.clear(),u.clear()}function V(R){const w=i.get(R);if(w.__webglInit===void 0)return;const H=R.source,it=p.get(H);if(it){const et=it[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&G(R),Object.keys(it).length===0&&p.delete(H)}i.remove(R)}function G(R){const w=i.get(R);r.deleteTexture(w.__webglTexture);const H=R.source,it=p.get(H);delete it[w.__cacheKey],a.memory.textures--}function Z(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&P(H),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let ht=0;ht<w.__webglFramebuffer[et].length;ht++)r.deleteFramebuffer(w.__webglFramebuffer[et][ht]);else r.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)r.deleteFramebuffer(w.__webglFramebuffer[et]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const it=R.textures;for(let et=0,ht=it.length;et<ht;et++){const vt=i.get(it[et]);vt.__webglTexture&&(r.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(it[et])}i.remove(R)}let q=0;function tt(){q=0}function pt(){return q}function Rt(R){q=R}function Wt(){const R=q;return R>=n.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,R}function J(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function _t(R,w){const H=i.get(R);if(R.isVideoTexture&&Y(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const it=R.image;if(it===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(H,R,w);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+w)}function Lt(R,w){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){dt(H,R,w);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+w)}function Gt(R,w){const H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){dt(H,R,w);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+w)}function mt(R,w){const H=i.get(R);if(R.version>0&&H.__version!==R.version){Ct(H,R,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+w)}const Nt={[rs]:r.REPEAT,[Fi]:r.CLAMP_TO_EDGE,[oo]:r.MIRRORED_REPEAT},de={[Oe]:r.NEAREST,[xa]:r.NEAREST_MIPMAP_NEAREST,[Zl]:r.NEAREST_MIPMAP_LINEAR,[li]:r.LINEAR,[$u]:r.LINEAR_MIPMAP_NEAREST,[as]:r.LINEAR_MIPMAP_LINEAR},Bt={[td]:r.NEVER,[Ih]:r.ALWAYS,[ed]:r.LESS,[Ph]:r.LEQUAL,[id]:r.EQUAL,[Lh]:r.GEQUAL,[nd]:r.GREATER,[sd]:r.NOTEQUAL};function It(R,w){let H=w.magFilter,it=w.minFilter;if(w.type===gi&&w.format!==Ji&&w.format!==qi&&t.has("OES_texture_float_linear")===!1&&((H!==Oe||it!==Oe&&it!==xa)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Oe,it=it!==Oe&&it!==li&&w.mipmaps.length>0?xa:Oe),r.texParameteri(R,r.TEXTURE_WRAP_S,Nt[w.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Nt[w.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Nt[w.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,de[H]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,de[it]),w.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Oe||w.minFilter!==Zl&&w.minFilter!==as||w.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ee(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",L),C(w));const it=w.source;let et=p.get(it);et===void 0&&(et={},p.set(it,et));const ht=J(w);if(ht!==R.__cacheKey){et[ht]===void 0&&(et[ht]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[ht].usedTimes++;const vt=et[R.__cacheKey];vt!==void 0&&(et[R.__cacheKey].usedTimes--,vt.usedTimes===0&&G(w)),R.__cacheKey=ht,R.__webglTexture=et[ht].texture}return H}function nt(R,w,H){return Math.floor(Math.floor(R/H)/w)}function ct(R,w,H,it){const ht=R.updateRanges;if(ht.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,H,it,w.data);else{ht.sort((Dt,N)=>Dt.start-N.start);let vt=0;for(let Dt=1;Dt<ht.length;Dt++){const N=ht[vt],$=ht[Dt],ot=N.start+N.count,ft=nt($.start,w.width,4),Mt=nt(N.start,w.width,4);$.start<=ot+1&&ft===Mt&&nt($.start+$.count-1,w.width,4)===ft?N.count=Math.max(N.count,$.start+$.count-N.start):(++vt,ht[vt]=$)}ht.length=vt+1;const Q=e.getParameter(r.UNPACK_ROW_LENGTH),j=e.getParameter(r.UNPACK_SKIP_PIXELS),gt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Dt=0,N=ht.length;Dt<N;Dt++){const $=ht[Dt],ot=Math.floor($.start/4),ft=Math.ceil($.count/4),Mt=ot%w.width,wt=Math.floor(ot/w.width),qt=ft,lt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(r.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(r.TEXTURE_2D,0,Mt,wt,qt,lt,H,it,w.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Q),e.pixelStorei(r.UNPACK_SKIP_PIXELS,j),e.pixelStorei(r.UNPACK_SKIP_ROWS,gt)}}function dt(R,w,H){let it=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=r.TEXTURE_3D);const et=ee(R,w),ht=w.source;e.bindTexture(it,R.__webglTexture,r.TEXTURE0+H);const vt=i.get(ht);if(ht.version!==vt.__version||et===!0){if(e.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const lt=pe.getPrimaries(pe.workingColorSpace),te=w.colorSpace===Ni?null:pe.getPrimaries(w.colorSpace),kt=w.colorSpace===Ni||lt===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,n.maxTextureSize);j=at(w,j);const gt=s.convert(w.format,w.colorSpace),Dt=s.convert(w.type);let N=b(w.internalFormat,gt,Dt,w.normalized,w.colorSpace,w.isVideoTexture);It(it,w);let $;const ot=w.mipmaps,ft=w.isVideoTexture!==!0,Mt=vt.__version===void 0||et===!0,wt=ht.dataReady,qt=S(w,j);if(w.isDepthTexture)N=g(w.format===qi,w.type),Mt&&(ft?e.texStorage2D(r.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(r.TEXTURE_2D,0,N,j.width,j.height,0,gt,Dt,null));else if(w.isDataTexture)if(ot.length>0){ft&&Mt&&e.texStorage2D(r.TEXTURE_2D,qt,N,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)$=ot[lt],ft?wt&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,$.width,$.height,gt,Dt,$.data):e.texImage2D(r.TEXTURE_2D,lt,N,$.width,$.height,0,gt,Dt,$.data);w.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(r.TEXTURE_2D,qt,N,j.width,j.height),wt&&ct(w,j,gt,Dt)):e.texImage2D(r.TEXTURE_2D,0,N,j.width,j.height,0,gt,Dt,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,qt,N,ot[0].width,ot[0].height,j.depth);for(let lt=0,te=ot.length;lt<te;lt++)if($=ot[lt],w.format!==Oi)if(gt!==null)if(ft){if(wt)if(w.layerUpdates.size>0){const kt=Gc($.width,$.height,w.format,w.type);for(const Tt of w.layerUpdates){const ne=$.data.subarray(Tt*kt/$.data.BYTES_PER_ELEMENT,(Tt+1)*kt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,Tt,$.width,$.height,1,gt,ne)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,$.width,$.height,j.depth,gt,$.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,lt,N,$.width,$.height,j.depth,0,$.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?wt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,lt,0,0,0,$.width,$.height,j.depth,gt,Dt,$.data):e.texImage3D(r.TEXTURE_2D_ARRAY,lt,N,$.width,$.height,j.depth,0,gt,Dt,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(r.TEXTURE_2D,qt,N,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)$=ot[lt],w.format!==Oi?gt!==null?ft?wt&&e.compressedTexSubImage2D(r.TEXTURE_2D,lt,0,0,$.width,$.height,gt,$.data):e.compressedTexImage2D(r.TEXTURE_2D,lt,N,$.width,$.height,0,$.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?wt&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,$.width,$.height,gt,Dt,$.data):e.texImage2D(r.TEXTURE_2D,lt,N,$.width,$.height,0,gt,Dt,$.data)}else if(w.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,qt,N,j.width,j.height,j.depth),wt)if(w.layerUpdates.size>0){const lt=Gc(j.width,j.height,w.format,w.type);for(const te of w.layerUpdates){const kt=j.data.subarray(te*lt/j.data.BYTES_PER_ELEMENT,(te+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,te,j.width,j.height,1,gt,Dt,kt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,Dt,j.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,gt,Dt,j.data);else if(w.isData3DTexture)ft?(Mt&&e.texStorage3D(r.TEXTURE_3D,qt,N,j.width,j.height,j.depth),wt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,Dt,j.data)):e.texImage3D(r.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,gt,Dt,j.data);else if(w.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(r.TEXTURE_2D,qt,N,j.width,j.height);else{let lt=j.width,te=j.height;for(let kt=0;kt<qt;kt++)e.texImage2D(r.TEXTURE_2D,kt,N,lt,te,0,gt,Dt,null),lt>>=1,te>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const lt=r.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==lt){lt.appendChild(j),u.add(w),lt.onpaint=ne=>{const ze=ne.changedElements;for(const xi of u)ze.includes(xi.image)&&(xi.needsUpdate=!0)},lt.requestPaint();return}let te;try{te=lt.getElementImageDefaultSize(j)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;lt.requestPaint();return}const kt=Math.ceil(te.width),Tt=Math.ceil(te.height);if(kt===0||Tt===0)return;(Mt||R.__width!==kt||R.__height!==Tt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,kt,Tt,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=kt,R.__height=Tt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,j,{width:kt,height:Tt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ft&&Mt){const lt=bt(ot[0]);e.texStorage2D(r.TEXTURE_2D,qt,N,lt.width,lt.height)}for(let lt=0,te=ot.length;lt<te;lt++)$=ot[lt],ft?wt&&e.texSubImage2D(r.TEXTURE_2D,lt,0,0,gt,Dt,$):e.texImage2D(r.TEXTURE_2D,lt,N,gt,Dt,$);w.generateMipmaps=!1}else if(ft){if(Mt){const lt=bt(j);e.texStorage2D(r.TEXTURE_2D,qt,N,lt.width,lt.height)}wt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,Dt,j)}else e.texImage2D(r.TEXTURE_2D,0,N,gt,Dt,j);y(w)&&w.mipmapsAutoUpdate===!0&&M(it),vt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ct(R,w,H){if(w.image.length!==6)return;const it=ee(R,w),et=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+H);const ht=i.get(et);if(et.version!==ht.__version||it===!0){e.activeTexture(r.TEXTURE0+H);const vt=pe.getPrimaries(pe.workingColorSpace),Q=w.colorSpace===Ni?null:pe.getPrimaries(w.colorSpace),j=w.colorSpace===Ni||vt===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Dt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let Tt=0;Tt<6;Tt++)!gt&&!Dt?N[Tt]=_(w.image[Tt],!0,n.maxCubemapSize):N[Tt]=Dt?w.image[Tt].image:w.image[Tt],N[Tt]=at(w,N[Tt]);const $=N[0],ot=s.convert(w.format,w.colorSpace),ft=s.convert(w.type);let Mt=b(w.internalFormat,ot,ft,w.normalized,w.colorSpace);const wt=w.isVideoTexture!==!0,qt=ht.__version===void 0||it===!0,lt=et.dataReady;let te=S(w,$);It(r.TEXTURE_CUBE_MAP,w);let kt;if(w.isDepthTexture){if(Mt=g(w.format===qi,w.type),qt)if(wt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,$.width,$.height,0,ot,ft,null)}else if(gt){wt&&qt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,te,Mt,$.width,$.height);for(let Tt=0;Tt<6;Tt++){kt=N[Tt].mipmaps;for(let ne=0;ne<kt.length;ne++){const ze=kt[ne];w.format!==Oi?ot!==null?wt?lt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,ze.width,ze.height,ot,ze.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,Mt,ze.width,ze.height,0,ze.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,0,0,ze.width,ze.height,ot,ft,ze.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne,Mt,ze.width,ze.height,0,ot,ft,ze.data)}}}else{if(kt=w.mipmaps,wt&&qt){kt.length>0&&te++;const Tt=bt(N[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,te,Mt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Dt){wt?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,N[Tt].width,N[Tt].height,ot,ft,N[Tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,N[Tt].width,N[Tt].height,0,ot,ft,N[Tt].data);for(let ne=0;ne<kt.length;ne++){const xi=kt[ne].image[Tt].image;wt?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,xi.width,xi.height,ot,ft,xi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,Mt,xi.width,xi.height,0,ot,ft,xi.data)}}else{wt?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ot,ft,N[Tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Mt,ot,ft,N[Tt]);for(let ne=0;ne<kt.length;ne++){const ze=kt[ne];wt?lt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,0,0,ot,ft,ze.image[Tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ne+1,Mt,ot,ft,ze.image[Tt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),ht.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function xt(R,w,H,it,et,ht){const vt=s.convert(H.format,H.colorSpace),Q=s.convert(H.type),j=b(H.internalFormat,vt,Q,H.normalized,H.colorSpace),gt=i.get(w),Dt=i.get(H);if(Dt.__renderTarget=w,!gt.__hasExternalTextures){const N=Math.max(1,w.width>>ht),$=Math.max(1,w.height>>ht);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,j,N,$,w.depth,0,vt,Q,null):e.texImage2D(et,ht,j,N,$,0,vt,Q,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),F(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,et,Dt.__webglTexture,0,ie(w)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,et,Dt.__webglTexture,ht),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(R,w,H){if(r.bindRenderbuffer(r.RENDERBUFFER,R),w.depthBuffer){const it=w.depthTexture,et=it&&it.isDepthTexture?it.type:null,ht=g(w.stencilBuffer,et),vt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;F(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie(w),ht,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie(w),ht,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ht,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,vt,r.RENDERBUFFER,R)}else{const it=w.textures;for(let et=0;et<it.length;et++){const ht=it[et],vt=s.convert(ht.format,ht.colorSpace),Q=s.convert(ht.type),j=b(ht.internalFormat,vt,Q,ht.normalized,ht.colorSpace);F(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie(w),j,w.width,w.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie(w),j,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,j,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ut(R,w,H){const it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(w.depthTexture);et.__renderTarget=w;const ht=it?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||ht.width!==w.width||ht.height!==w.height)&&(ht.width=w.width,ht.height=w.height,w.depthTexture.needsUpdate=!0),it?mt(w.depthTexture,0):_t(w.depthTexture,0);const vt=et.__webglTexture,Q=ie(w),j=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,gt=w.depthTexture.format===qi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ji)F(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,j,vt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,gt,j,vt,0);else if(w.depthTexture.format===qi)F(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,j,vt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,gt,j,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(R){const w=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=it}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ut(w.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Ut(w.__webglFramebuffer[0],R,0):Ut(w.__webglFramebuffer,R,0);else if(H){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=r.createRenderbuffer(),Xt(w.__webglDepthbuffer[it],R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ht)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Xt(w.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,ht)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function jt(R,w,H){const it=i.get(R);w!==void 0&&xt(it.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Qt(R)}function ce(R){const w=R.texture,H=i.get(R),it=i.get(w);R.addEventListener("dispose",I),C(R);const et=R.textures,ht=R.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=w.version,a.memory.textures++),ht){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=r.createFramebuffer()}else H.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)H.__webglFramebuffer[Q]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(vt)for(let Q=0,j=et.length;Q<j;Q++){const gt=i.get(et[Q]);gt.__webglTexture===void 0&&(gt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&F(R)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){const j=et[Q];H.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const gt=s.convert(j.format,j.colorSpace),Dt=s.convert(j.type),N=b(j.internalFormat,gt,Dt,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),$=ie(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,N,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),It(r.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)xt(H.__webglFramebuffer[Q][j],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else xt(H.__webglFramebuffer[Q],R,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(w)?M(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,j=et.length;Q<j;Q++){const gt=et[Q],Dt=i.get(gt);let N=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(N,Dt.__webglTexture),It(N,gt),xt(H.__webglFramebuffer,R,gt,r.COLOR_ATTACHMENT0+Q,N,0),y(gt)&&M(N)}e.unbindTexture()}else{let Q=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Q,it.__webglTexture),It(Q,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)xt(H.__webglFramebuffer[j],R,w,r.COLOR_ATTACHMENT0,Q,j);else xt(H.__webglFramebuffer,R,w,r.COLOR_ATTACHMENT0,Q,0);y(w)?M(Q):w.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Qt(R)}function O(R){const w=R.textures;for(let H=0,it=w.length;H<it;H++){const et=w[H];if(y(et)&&et.mipmapsAutoUpdate===!0){const ht=T(R),vt=i.get(et).__webglTexture;e.bindTexture(ht,vt),M(ht),e.unbindTexture()}}}const Le=[];function Vt(R){if(R.samples>0){if(F(R)===!1){const w=R.textures,H=R.width,it=R.height;let et=r.COLOR_BUFFER_BIT;const ht=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=i.get(R),Q=w.length>1;if(Q)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const Dt=i.get(w[gt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Dt,0)}r.blitFramebuffer(0,0,H,it,0,0,H,it,et,r.NEAREST),l===!0&&(Le.length=0,Le.push(r.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Le.push(ht),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,vt.__webglColorRenderbuffer[gt]);const Dt=i.get(w[gt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,vt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,Dt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function ie(R){return Math.min(n.maxSamples,R.samples)}function F(R){const w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Y(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function at(R,w){const H=R.colorSpace,it=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Yr&&H!==Ni&&(pe.getTransfer(H)===ye?(it!==Oi||et!==pi)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",H)),w}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=Rt,this.setTexture2D=_t,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=mt,this.rebindTextures=jt,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=F,this.dispose=k}function mx(r,t){function e(i,n=Ni){let s;const a=pe.getTransfer(n);if(i===pi)return r.UNSIGNED_BYTE;if(i===hl)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ul)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ah)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===wh)return r.BYTE;if(i===Th)return r.SHORT;if(i===Bs)return r.UNSIGNED_SHORT;if(i===cl)return r.INT;if(i===Bi)return r.UNSIGNED_INT;if(i===gi)return r.FLOAT;if(i===je)return r.HALF_FLOAT;if(i===Rh)return r.ALPHA;if(i===Ch)return r.RGB;if(i===Oi)return r.RGBA;if(i===Ji)return r.DEPTH_COMPONENT;if(i===qi)return r.DEPTH_STENCIL;if(i===dl)return r.RED;if(i===fl)return r.RED_INTEGER;if(i===Cn)return r.RG;if(i===pl)return r.RG_INTEGER;if(i===ml)return r.RGBA_INTEGER;if(i===zr||i===kr||i===Gr||i===Hr)if(a===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===co||i===ho||i===uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===co)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===mo||i===go||i===xo||i===Xr||i===vo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fo||i===po)return a===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===go)return s.COMPRESSED_R11_EAC;if(i===xo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Xr)return s.COMPRESSED_RG11_EAC;if(i===vo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_o||i===Mo||i===So||i===yo||i===bo||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Io)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_o)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Po)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Io)return a===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Do||i===No||i===Uo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Do)return a===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===No)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fo||i===Oo||i===qr||i===Bo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Oo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Kh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ri({vertexShader:gx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new he(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _x extends Ln{constructor(t,e){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",f=new vx,x={},_=e.getContextAttributes();let y=null,M=null;const T=[],b=[],g=new rt;let S=null,C=null;const E=new fi;E.viewport=new Ae;const L=new fi;L.viewport=new Ae;const I=[E,L],P=new Tf;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let _t=T[J];return _t===void 0&&(_t=new Ra,T[J]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(J){let _t=T[J];return _t===void 0&&(_t=new Ra,T[J]=_t),_t.getGripSpace()},this.getHand=function(J){let _t=T[J];return _t===void 0&&(_t=new Ra,T[J]=_t),_t.getHandSpace()};function V(J){const _t=b.indexOf(J.inputSource);if(_t===-1)return;const Lt=T[_t];Lt!==void 0&&(Lt.update(J.inputSource,J.frame,c||a),Lt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let J=0;J<T.length;J++){const _t=b[J];_t!==null&&(b[J]=null,T[J].disconnect(_t))}z=null,k=null,f.reset();for(const J in x)delete x[J];if(t.setRenderTarget(y),p=null,d=null,u=null,n=null,M=null,Wt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?qi:Ji,Gt=_.stencil?os:Bi);const Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Nt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ei(d.textureWidth,d.textureHeight,{format:Oi,type:pi,depthTexture:new ls(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,Lt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ei(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Wt.setContext(n),Wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Z(J){for(let _t=0;_t<J.removed.length;_t++){const Lt=J.removed[_t],Gt=b.indexOf(Lt);Gt>=0&&(b[Gt]=null,T[Gt].disconnect(Lt))}for(let _t=0;_t<J.added.length;_t++){const Lt=J.added[_t];let Gt=b.indexOf(Lt);if(Gt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=b.length){b.push(Lt),Gt=Nt;break}else if(b[Nt]===null){b[Nt]=Lt,Gt=Nt;break}if(Gt===-1)break}const mt=T[Gt];mt&&mt.connect(Lt)}}function q(J,_t){_t===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(_t.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let _t=J.near,Lt=J.far;f.texture!==null&&(f.depthNear>0&&(_t=f.depthNear),f.depthFar>0&&(Lt=f.depthFar)),P.near=L.near=E.near=_t,P.far=L.far=E.far=Lt,(z!==P.near||k!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,k=P.far),P.layers.mask=J.layers.mask|6,E.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;const Gt=J.parent,mt=P.cameras;q(P,Gt);for(let Nt=0;Nt<mt.length;Nt++)q(mt[Nt],Gt);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,P,Gt)};function tt(J,_t,Lt){Lt===null?J.matrix.copy(_t.matrixWorld):(J.matrix.copy(Lt.matrixWorld),J.matrix.invert(),J.matrix.multiply(_t.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(_t.projectionMatrix),J.projectionMatrixInverse.copy(_t.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Jr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(J){return x[J]};let pt=null;function Rt(J,_t){if(h=_t.getViewerPose(c||a),m=_t,h!==null){const Lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Gt=!1;Lt.length!==P.cameras.length&&(P.cameras.length=0,Gt=!0);for(let Bt=0;Bt<Lt.length;Bt++){const It=Lt[Bt];let ee=null;if(p!==null)ee=p.getViewport(It);else{const ct=u.getViewSubImage(d,It);ee=ct.viewport,Bt===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let nt=I[Bt];nt===void 0&&(nt=new fi,nt.layers.enable(Bt),nt.viewport=new Ae,I[Bt]=nt),nt.matrix.fromArray(It.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(It.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ee.x,ee.y,ee.width,ee.height),Bt===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Gt===!0&&P.cameras.push(nt)}const mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Bt=u.getDepthInformation(Lt[0]);Bt&&Bt.isValid&&Bt.texture&&f.init(Bt,n.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<Lt.length;Bt++){const It=Lt[Bt].camera;if(It){let ee=x[It];ee||(ee=new Kh,x[It]=ee);const nt=u.getCameraImage(It);ee.sourceTexture=nt}}}}for(let Lt=0;Lt<T.length;Lt++){const Gt=b[Lt],mt=T[Lt];Gt!==null&&mt!==void 0&&mt.update(Gt,_t,c||a)}pt&&pt(J,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}const Wt=new ou;Wt.setAnimationLoop(Rt),this.setAnimationLoop=function(J){pt=J},this.dispose=function(){}}}const Mx=new ge,vu=new Jt;vu.set(-1,0,0,0,1,0,0,0,1);function Sx(r,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function i(f,x){x.color.getRGB(f.fogColor.value,su(r)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function n(f,x,_,y,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(f,x):x.isMeshLambertMaterial?(s(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(f,x),u(f,x)):x.isMeshPhongMaterial?(s(f,x),h(f,x),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(f,x),d(f,x),x.isMeshPhysicalMaterial&&p(f,x,M)):x.isMeshMatcapMaterial?(s(f,x),m(f,x)):x.isMeshDepthMaterial?s(f,x):x.isMeshDistanceMaterial?(s(f,x),v(f,x)):x.isMeshNormalMaterial?s(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?l(f,x,_,y):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===ai&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===ai&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);const _=t.get(x),y=_.envMap,M=_.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vu),f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap&&(f.lightMap.value=x.lightMap,f.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,f.lightMapTransform)),x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function l(f,x,_,y){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*_,f.scale.value=y*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function u(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function d(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),x.envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function p(f,x,_){f.ior.value=x.ior,x.diffuseRoughness>0&&(f.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ai&&f.clearcoatNormalScale.value.negate())),x.dispersion>0&&(f.dispersion.value=x.dispersion),x.retroreflectivity>0&&(f.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,x){x.matcap&&(f.matcap.value=x.matcap)}function v(f,x){const _=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function yx(r,t,e,i){let n={},s={};function a(_,y){const M=y.program;i.uniformBlockBinding(_,M,n[_.id])}function o(_,y){let M=n[_.id];M===void 0&&(m(_),M=l(_),n[_.id]=M,_.addEventListener("dispose",f));const T=y.program;i.updateUBOMapping(_,T);const b=t.render.frame;s[_.id]!==b&&(c(_),s[_.id]=b)}function l(_){const y=r.createBuffer(),M=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,T),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function c(_){const y=n[_.id],M=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,g=M.length;b<g;b++){const S=M[b];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],b,C,T);else h(S,b,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,y,M,T){if(d(_,y,M,T)===!0){const b=_.__offset,g=_.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){const E=g[C],L=v(E,!0);u(E,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function d(_,y,M,T){const b=_.value,g=y+"_"+M;if(Array.isArray(b)){T[g]===void 0&&(T[g]=[]);const S=T[g];let C=!1;for(let E=0;E<b.length;E++)p(b[E],S,E)===!0&&(C=!0);return C}return p(b,T,g)}function p(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const T=y[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){const y=_.uniforms;let M=0;const T=16;for(let g=0,S=y.length;g<S;g++){const C=Array.isArray(y[g])?y[g]:[y[g]];for(let E=0,L=C.length;E<L;E++){const I=C[E],P=Array.isArray(I.value)?I.value:[I.value],z=Array.isArray(y[g])||Array.isArray(I.value);let k=M;for(let G=0,Z=P.length;G<Z;G++){const q=P[G],tt=v(q,z),pt=M%T,Rt=pt%tt.boundary,Wt=pt+Rt;M+=Rt,Wt!==0&&T-Wt<tt.storage&&(M+=T-Wt),G===0&&(k=M),M+=tt.storage}const V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((M-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}const b=M%T;return b>0&&(M+=T-b),_.__size=M,_.__cache={},this}function v(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(_){const y=_.target;y.removeEventListener("dispose",f),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function x(){for(const _ in n)r.deleteBuffer(n[_]);n={},s={}}return{bind:a,update:o,dispose:x}}const bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function wx(){return Ii===null&&(Ii=new Wh(bx,16,16,Cn,je),Ii.name="DFG_LUT",Ii.minFilter=li,Ii.magFilter=li,Ii.wrapS=Fi,Ii.wrapT=Fi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class Tx{constructor(t={}){const{canvas:e=od(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=pi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const v=p,f=new Set([ml,pl,fl]),x=new Set([pi,Bi,Bs,os,hl,ul]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,b=null;const g=[],S=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let L=!1,I=null,P=null,z=null,k=null;this._outputColorSpace=Ee;let V=0,G=0,Z=null,q=-1,tt=null;const pt=new Ae,Rt=new Ae;let Wt=null;const J=new Et(0);let _t=0,Lt=e.width,Gt=e.height,mt=1,Nt=null,de=null;const Bt=new Ae(0,0,Lt,Gt),It=new Ae(0,0,Lt,Gt);let ee=!1;const nt=new ks,ct=new _l;let dt=!1,Ct=!1;const xt=new ge,Xt=new D,Ut=new Ae,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function ce(){return Z===null?mt:1}let O=i;function Le(A,B){return e.getContext(A,B)}let Vt,ie,F,Y,at,bt,R,w,H,it,et,ht,vt,Q,j,gt,Dt,N,$,ot,ft,Mt,wt;try{const A={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),O===null){const B="webgl2";if(O=Le(B,A),O===null)throw Le(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),ve("WebGLRenderer: "+A.message),A}function qt(){Vt=new Rm(O),Vt.init(),ft=new mx(O,Vt),ie=new xm(O,Vt,t,ft),F=new fx(O,Vt),ie.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),P=O.createFramebuffer(),z=O.createFramebuffer(),k=O.createFramebuffer(),Y=new Lm(O),at=new jg,bt=new px(O,Vt,F,at,ie,ft,Y),R=new Am(E),w=new Cf(O),Mt=new mm(O,w),H=new Cm(O,w,Y,Mt),it=new Dm(O,H,w,Mt,Y),N=new Im(O,ie,bt),j=new vm(at),et=new Qg(E,R,Vt,ie,Mt,j),ht=new Sx(E,at),vt=new ex,Q=new ox(Vt),Dt=new pm(E,R,F,it,m,l),gt=new dx(E,it,ie),wt=new yx(O,Y,ie,F),$=new gm(O,Vt,Y),ot=new Pm(O,Vt,Y),Y.programs=et.programs,E.capabilities=ie,E.extensions=Vt,E.properties=at,E.renderLists=vt,E.shadowMap=gt,E.state=F,E.info=Y}v!==pi&&(C=new Um(v,e.width,e.height,o,n,s));const lt=new _x(E,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=Vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A===void 0||A===mt||(mt=A,this.setSize(Lt,Gt,!1))},this.getSize=function(A){return A.set(Lt,Gt)},this.setSize=function(A,B,K=!0){if(lt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=A,Gt=B,e.width=Math.floor(A*mt),e.height=Math.floor(B*mt),K===!0&&(e.style.width=A+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Lt*mt,Gt*mt).floor()},this.setDrawingBufferSize=function(A,B,K){Lt=A,Gt=B,mt=K,e.width=Math.floor(A*K),e.height=Math.floor(B*K),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===pi){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pt)},this.getViewport=function(A){return A.copy(Bt)},this.setViewport=function(A,B,K,W){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,B,K,W),F.viewport(pt.copy(Bt).multiplyScalar(ce()).round())},this.getScissor=function(A){return A.copy(It)},this.setScissor=function(A,B,K,W){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,B,K,W),F.scissor(Rt.copy(It).multiplyScalar(ce()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){F.setScissorTest(ee=A)},this.setOpaqueSort=function(A){Nt=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,K=!0){let W=0;if(A){let X=!1;if(Z!==null){const St=Z.texture.format;X=f.has(St)}if(X){const St=Z.texture.type,Ft=x.has(St),yt=Dt.getClearColor(),Pt=Dt.getClearAlpha(),Ht=yt.r,Yt=yt.g,fe=yt.b;Ft?(_[0]=Ht,_[1]=Yt,_[2]=fe,_[3]=Pt,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Ht,y[1]=Yt,y[2]=fe,y[3]=Pt,O.clearBufferiv(O.COLOR,0,y))}else W|=O.COLOR_BUFFER_BIT}B&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C!==null&&C.dispose(),Dt.dispose(),vt.dispose(),Q.dispose(),bt.dispose(),at.dispose(),R.dispose(),it.dispose(),H.dispose(),Mt.dispose(),wt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Fl),lt.removeEventListener("sessionend",Ol),pn.stop()};function te(A){A.preventDefault(),$r("WebGLRenderer: Context Lost."),L=!0}function kt(){$r("WebGLRenderer: Context Restored."),L=!1;const A=Y.autoReset,B=gt.enabled,K=gt.autoUpdate,W=gt.needsUpdate,X=gt.type;qt(),Y.autoReset=A,gt.enabled=B,gt.autoUpdate=K,gt.needsUpdate=W,gt.type=X}function Tt(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){const B=A.target;B.removeEventListener("dispose",ne),ze(B)}function ze(A){xi(A),at.remove(A)}function xi(A){const B=at.get(A).programs;B!==void 0&&(B.forEach(function(K){et.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,K,W,X,St){B===null&&(B=Qt);const Ft=X.isMesh&&X.matrixWorld.determinantAffine()<0,yt=Tu(A,B,K,W,X);F.setMaterial(W,Ft);let Pt=K.index,Ht=1;if(W.wireframe===!0){if(Pt=H.getWireframeAttribute(K),Pt===void 0)return;Ht=2}const Yt=K.drawRange,fe=K.attributes.position;let zt=Yt.start*Ht,ae=(Yt.start+Yt.count)*Ht;St!==null&&(zt=Math.max(zt,St.start*Ht),ae=Math.min(ae,(St.start+St.count)*Ht)),Pt!==null?(zt=Math.max(zt,0),ae=Math.min(ae,Pt.count)):fe!=null&&(zt=Math.max(zt,0),ae=Math.min(ae,fe.count));const Ue=ae-zt;if(Ue<0||Ue===1/0)return;Mt.setup(X,W,yt,K,Pt);let Re,we=$;if(Pt!==null&&(Re=w.get(Pt),we=ot,we.setIndex(Re)),X.isMesh)W.wireframe===!0?(F.setLineWidth(W.wireframeLinewidth*ce()),we.setMode(O.LINES)):we.setMode(O.TRIANGLES);else if(X.isLine){let Ye=W.linewidth;Ye===void 0&&(Ye=1),F.setLineWidth(Ye*ce()),X.isLineSegments?we.setMode(O.LINES):X.isLineLoop?we.setMode(O.LINE_LOOP):we.setMode(O.LINE_STRIP)}else X.isPoints?we.setMode(O.POINTS):X.isSprite&&we.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ye=X._multiDrawStarts,Ot=X._multiDrawCounts,ii=X._multiDrawCount,Se=Pt?w.get(Pt).bytesPerElement:1,mn=at.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<ii;Ke++)mn.setValue(O,"_gl_DrawID",Ke),we.render(Ye[Ke]/Se,Ot[Ke])}else if(X.isInstancedMesh)we.renderInstances(zt,Ue,X.count);else if(K.isInstancedBufferGeometry){const Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ot=Math.min(K.instanceCount,Ye);we.renderInstances(zt,Ue,Ot)}else we.render(zt,Ue)};function Ul(A,B,K,W){I!==null&&A.isNodeMaterial&&I.setObject(W,A),dt===!0&&j.setState(A,K,!1),A.transparent===!0&&A.side===qe&&A.forceSinglePass===!1?(A.side=ai,A.needsUpdate=!0,xs(A,B,W),A.side=An,A.needsUpdate=!0,xs(A,B,W),A.side=qe):xs(A,B,W)}this.compile=function(A,B,K=null){K===null&&(K=A),I!==null&&I.renderStart(A,B,K),b=Q.get(K),b.init(B),S.push(b),K.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Ct=this.localClippingEnabled,dt=j.init(this.clippingPlanes,Ct),dt===!0&&j.setGlobalState(this.clippingPlanes,B),I!==null&&gt.render(b.state.shadowsArray,K,B);const W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const St=X.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){const yt=St[Ft];Ul(yt,K,B,X),W.add(yt)}else Ul(St,K,B,X),W.add(St)}),b=S.pop(),I!==null&&I.renderEnd(),W},this.compileAsync=function(A,B,K=null){const W=this.compile(A,B,K);return new Promise(X=>{function St(){if(W.forEach(function(Ft){const Pt=at.get(Ft).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(Ft)}),W.size===0){X(A);return}setTimeout(St,10)}Vt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ma=null;function bu(A){ma&&ma(A)}function Fl(){pn.stop()}function Ol(){pn.start()}const pn=new ou;pn.setAnimationLoop(bu),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(A){ma=A,lt.setAnimationLoop(A),A===null?pn.stop():pn.start()},lt.addEventListener("sessionstart",Fl),lt.addEventListener("sessionend",Ol),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(A,B);const K=lt.enabled===!0&&lt.isPresenting===!0,W=C!==null&&(Z===null||K)&&C.begin(E,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,Z),b=Q.get(A,S.length),b.init(B),b.state.textureUnits=bt.getTextureUnits(),S.push(b),xt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ct.setFromArrayCamera(B):nt.setFromProjectionMatrix(xt,Ei,B.reversedDepth),Ct=this.localClippingEnabled,dt=j.init(this.clippingPlanes,Ct),T=vt.get(A,g.length),T.init(),g.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Ft=E.xr.getDepthSensingMesh();Ft!==null&&ga(Ft,B,-1/0,E.sortObjects)}ga(A,B,0,E.sortObjects),T.finish(),I!==null&&I.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort(Nt,de),jt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,jt&&Dt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),dt===!0&&j.beginShadows();const X=b.state.shadowsArray;if(gt.render(X,A,B),dt===!0&&j.endShadows(),(W&&C.hasRenderPass())===!1){const Ft=T.opaque,yt=T.transmissive;if(b.setupLights(),B.isArrayCamera){const Pt=B.cameras;if(yt.length>0)for(let Ht=0,Yt=Pt.length;Ht<Yt;Ht++){const fe=Pt[Ht];zl(Ft,yt,A,fe)}jt&&Dt.render(A);for(let Ht=0,Yt=Pt.length;Ht<Yt;Ht++){const fe=Pt[Ht];Bl(T,A,fe,fe.viewport)}}else yt.length>0&&zl(Ft,yt,A,B),jt&&Dt.render(A),Bl(T,A,B)}Z!==null&&G===0&&(bt.updateMultisampleRenderTarget(Z),bt.updateRenderTargetMipmap(Z)),W&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),Mt.resetDefaultState(),q=-1,tt=null,S.pop(),S.length>0?(b=S[S.length-1],bt.setTextureUnits(b.state.textureUnits),dt===!0&&j.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,I!==null&&I.renderEnd()};function ga(A,B,K,W){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const Ft=B.isArrayCamera?ct:nt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){W&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);const yt=it.update(A),Pt=A.material;Pt.visible&&T.push(A,yt,Pt,K,Ut.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ft=B.isArrayCamera?ct:nt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){const yt=it.update(A),Pt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ut.copy(yt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(Pt)){const Ht=yt.groups;for(let Yt=0,fe=Ht.length;Yt<fe;Yt++){const zt=Ht[Yt],ae=Pt[zt.materialIndex];ae&&ae.visible&&T.push(A,yt,ae,K,Ut.z,zt,B)}}else Pt.visible&&T.push(A,yt,Pt,K,Ut.z,null,B)}}}const St=A.children;for(let Ft=0,yt=St.length;Ft<yt;Ft++)ga(St[Ft],B,K,W)}function Bl(A,B,K,W){const{opaque:X,transmissive:St,transparent:Ft}=A;b.setupLightsView(K),dt===!0&&j.setGlobalState(E.clippingPlanes,K),W&&F.viewport(pt.copy(W)),X.length>0&&Ks(X,B,K),St.length>0&&Ks(St,B,K),Ft.length>0&&Ks(Ft,B,K),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function zl(A,B,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){const zt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new ei(1,1,{generateMipmaps:!0,type:zt?je:pi,minFilter:as,samples:Math.max(4,ie.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const St=b.state.transmissionRenderTarget[W.id],Ft=W.viewport||pt;St.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);const yt=E.getRenderTarget(),Pt=E.getActiveCubeFace(),Ht=E.getActiveMipmapLevel();E.setRenderTarget(St),E.getClearColor(J),_t=E.getClearAlpha(),_t<1&&E.setClearColor(16777215,.5),E.clear(),jt&&Dt.render(K);const Yt=E.toneMapping;E.toneMapping=Zi;const fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),dt===!0&&j.setGlobalState(E.clippingPlanes,W),Ks(A,K,W),bt.updateMultisampleRenderTarget(St),bt.updateRenderTargetMipmap(St),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ae=0,Ue=B.length;ae<Ue;ae++){const Re=B[ae],{object:we,geometry:Ye,material:Ot,group:ii}=Re;if(Ot.side===qe&&we.layers.test(W.layers)){const Se=Ot.side;Ot.side=ai,Ot.needsUpdate=!0,kl(we,K,W,Ye,Ot,ii),Ot.side=Se,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(bt.updateMultisampleRenderTarget(St),bt.updateRenderTargetMipmap(St))}E.setRenderTarget(yt,Pt,Ht),E.setClearColor(J,_t),fe!==void 0&&(W.viewport=fe),E.toneMapping=Yt}function Ks(A,B,K){const W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,St=A.length;X<St;X++){const Ft=A[X],{object:yt,geometry:Pt,group:Ht}=Ft;let Yt=Ft.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),yt.layers.test(K.layers)&&kl(yt,B,K,Pt,Yt,Ht)}}function kl(A,B,K,W,X,St){I!==null&&X.isNodeMaterial&&I.setObject(A,X),A.onBeforeRender(E,B,K,W,X,St),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(E,B,K,W,A,St),X.transparent===!0&&X.side===qe&&X.forceSinglePass===!1?(X.side=ai,X.needsUpdate=!0,E.renderBufferDirect(K,B,W,X,A,St),X.side=An,X.needsUpdate=!0,E.renderBufferDirect(K,B,W,X,A,St),X.side=qe):E.renderBufferDirect(K,B,W,X,A,St),A.onAfterRender(E,B,K,W,X,St)}function Gl(A){let B=0;for(const K of A)K.texture!==null&&B++;return B}function xs(A,B,K){B.isScene!==!0&&(B=Qt);const W=at.get(A),X=b.state.lights,St=b.state.shadowsArray,Ft=X.state.version,yt=et.getParameters(A,X.state,St,B,K,b.state.lightProbeGridArray),Pt=et.getProgramCacheKey(yt);let Ht=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;const Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=R.get(A.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",ne),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let fe=Ht.get(Pt);if(fe!==void 0){if(W.currentProgram===fe&&W.lightsStateVersion===Ft)return Vl(A,yt),fe}else yt.uniforms=et.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,K,yt),A.onBeforeCompile(yt,E),fe=et.acquireProgram(yt,Pt),Ht.set(Pt,fe),W.uniforms=yt.uniforms;const zt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=j.uniform),Vl(A,yt),W.needsLights=Au(A),W.lightsStateVersion=Ft,W.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Gl(b.state.lightProbeGridArray),W.currentProgram=fe,W.uniformsList=null,fe}function wu(A,B,K,W,X){const St=at.get(A),Ft=St.currentProgram.id+","+W+","+X;let yt=St.programVariants.get(Ft);return yt===void 0?(yt=xs(A,B,K),St.programVariants.set(Ft,yt)):(St.currentProgram=yt,St.uniformsList=null,St.outputColorSpace=W,St.toneMapping=X),yt}function Hl(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Vr.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Vl(A,B){const K=at.get(A);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Tu(A,B,K,W,X){B.isScene!==!0&&(B=Qt),bt.resetTextureUnits();const St=B.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,yt=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:pe.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=R.get(W.envMap||Ft,Pt),Yt=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,fe=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),zt=!!K.morphAttributes.position,ae=!!K.morphAttributes.normal,Ue=!!K.morphAttributes.color;let Re=Zi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Re=E.toneMapping);const we=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ye=we!==void 0?we.length:0,Ot=at.get(W),ii=b.state.lights;if(dt===!0&&(Ct===!0||A!==tt)){const Ce=A===tt&&W.id===q;j.setState(W,A,Ce)}let Se=!1,mn=!1;W.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==ii.state.version||X.isBatchedMesh&&Ot.batching===!1||!X.isBatchedMesh&&Ot.batching===!0||X.isBatchedMesh&&Ot.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ot.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ot.instancing===!1||!X.isInstancedMesh&&Ot.instancing===!0||X.isSkinnedMesh&&Ot.skinning===!1||!X.isSkinnedMesh&&Ot.skinning===!0||X.isInstancedMesh&&Ot.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ot.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ot.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ot.instancingMorph===!1&&X.morphTexture!==null||Ot.envMap!==Ht||W.fog===!0&&Ot.fog!==St||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==j.numPlanes||Ot.numIntersection!==j.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==fe||Ot.morphTargets!==zt||Ot.morphNormals!==ae||Ot.morphColors!==Ue||Ot.morphTargetsCount!==Ye||Ot.numLightProbeGrids!==Gl(b.state.lightProbeGridArray)?Se=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==Re)&&(mn=!0):(Se=!0,Ot.__version=W.version);let Ke=Ot.currentProgram;(Se===!0||mn===!0)&&(Ke=mn===!0?wu(W,B,X,yt,Re):xs(W,B,X),I&&W.isNodeMaterial&&I.onUpdateProgram(W,Ke,Ot));let Zs=!1,ji=!1,gn=!1;const xe=Ke.getUniforms(),Xe=Ot.uniforms;if(F.useProgram(Ke.program)&&(Zs=!0,ji=!0,gn=!0),W.id!==q&&(q=W.id,ji=!0),Zs||tt!==A){F.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(O,"projectionMatrix",A.projectionMatrix),xe.setValue(O,"viewMatrix",A.matrixWorldInverse);const Ge=xe.map.cameraPosition;Ge!==void 0&&Ge.setValue(O,Xt.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,ji=!0,gn=!0)}if(Ot.needsLights&&(ii.state.sunShadowMap.length>0&&xe.setValue(O,"sunShadowMap",ii.state.sunShadowMap,bt),ii.state.directionalShadowMap.length>0&&xe.setValue(O,"directionalShadowMap",ii.state.directionalShadowMap,bt),ii.state.spotShadowMap.length>0&&xe.setValue(O,"spotShadowMap",ii.state.spotShadowMap,bt),ii.state.pointShadowMap.length>0&&xe.setValue(O,"pointShadowMap",ii.state.pointShadowMap,bt)),X.isSkinnedMesh){xe.setOptional(O,X,"bindMatrix"),xe.setOptional(O,X,"bindMatrixInverse");const Ce=X.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),xe.setValue(O,"boneTexture",Ce.boneTexture,bt))}X.isBatchedMesh&&(xe.setOptional(O,X,"batchingTexture"),xe.setValue(O,"batchingTexture",X._matricesTexture,bt),xe.setOptional(O,X,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",X._indirectTexture,bt),xe.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",X._colorsTexture,bt));const vi=K.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&N.update(X,K,Ke),(ji||Ot.receiveShadow!==X.receiveShadow)&&(Ot.receiveShadow=X.receiveShadow,xe.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Xe.envMapIntensity.value=B.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=wx()),ji){if(xe.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ot.needsLights&&Eu(Xe,gn),St&&W.fog===!0&&ht.refreshFogUniforms(Xe,St),ht.refreshMaterialUniforms(Xe,W,mt,Gt,b.state.transmissionRenderTarget[A.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){const Ce=M;let Ge=0;for(const Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(Ce.textures[Ge]=Ci.texture,Ce.min[Ge]=Ci.boundingBox.min,Ce.max[Ge]=Ci.boundingBox.max,Ce.resolution[Ge]=Ci.resolution,Ce.intensity[Ge]=Ci.intensity,Ge++);for(const Ci in Ce)Ce[Ci].length=Ge;Xe.probesSH.value=Ce.textures,Xe.probesMin.value=Ce.min,Xe.probesMax.value=Ce.max,Xe.probesResolution.value=Ce.resolution,Xe.probesIntensity.value=Ce.intensity}Vr.upload(O,Hl(Ot),Xe,bt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Vr.upload(O,Hl(Ot),Xe,bt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(O,"center",X.center),xe.setValue(O,"modelViewMatrix",X.modelViewMatrix),xe.setValue(O,"normalMatrix",X.normalMatrix),xe.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const Ce=W.uniformsGroups;for(let Ge=0,Ci=Ce.length;Ge<Ci;Ge++){const Xl=Ce[Ge];wt.update(Xl,Ke),wt.bind(Xl,Ke)}}return Ke}function Eu(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Au(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,B,K){const W=at.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=B,at.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:K,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const K=at.get(A);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,K=0){Z=A,V=B,G=K;let W=null,X=!1,St=!1;if(A){const yt=at.get(A);if(yt.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(O.FRAMEBUFFER,yt.__webglFramebuffer),pt.copy(A.viewport),Rt.copy(A.scissor),Wt=A.scissorTest,F.viewport(pt),F.scissor(Rt),F.setScissorTest(Wt),q=-1;return}else if(yt.__webglFramebuffer===void 0)bt.setupRenderTarget(A);else if(yt.__hasExternalTextures)bt.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Yt=A.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&at.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(A)}}const Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);const Ht=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?W=Ht[B][K]:W=Ht[B],X=!0):A.samples>0&&bt.useMultisampledRTT(A)===!1?W=at.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[K]:W=Ht,pt.copy(A.viewport),Rt.copy(A.scissor),Wt=A.scissorTest}else pt.copy(Bt).multiplyScalar(mt).round(),Rt.copy(It).multiplyScalar(mt).round(),Wt=ee;if(K!==0&&(W=P),F.bindFramebuffer(O.FRAMEBUFFER,W)&&F.drawBuffers(A,W),F.viewport(pt),F.scissor(Rt),F.setScissorTest(Wt),X){const yt=at.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,K)}else if(St){const yt=B;for(let Pt=0;Pt<A.textures.length;Pt++){const Ht=at.get(A.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,Ht.__webglTexture,K,yt)}}else if(A!==null&&K!==0){const yt=at.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,K)}q=-1};function Wl(A){const B=at.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=ie.textureFormatReadable(A.format),B.__typeReadable=ie.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,K,W,X,St,Ft,yt=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){const Ht=F.getBoundFramebuffer(O.READ_FRAMEBUFFER);F.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);try{const Yt=A.textures[yt],fe=Yt.format,zt=Yt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+yt);const ae=Wl(Yt);if(ae.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-W&&K>=0&&K<=A.height-X&&O.readPixels(B,K,W,X,ft.convert(fe),ft.convert(zt),St)}finally{F.bindFramebuffer(O.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,B,K,W,X,St,Ft,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(B>=0&&B<=A.width-W&&K>=0&&K<=A.height-X){const Ht=F.getBoundFramebuffer(O.READ_FRAMEBUFFER);F.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);const Yt=A.textures[yt],fe=Yt.format,zt=Yt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+yt);const ae=Wl(Yt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.bufferData(O.PIXEL_PACK_BUFFER,St.byteLength,O.STREAM_READ),O.readPixels(B,K,W,X,ft.convert(fe),ft.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(O.READ_FRAMEBUFFER,Ht);const Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ld(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,St),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ue),O.deleteSync(Re),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,K=0){const W=Math.pow(2,-K),X=Math.floor(A.image.width*W),St=Math.floor(A.image.height*W),Ft=B!==null?B.x:0,yt=B!==null?B.y:0;bt.setTexture2D(A,0),F.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Ft,yt,X,St),F.unbindTexture()},this.copyTextureToTexture=function(A,B,K=null,W=null,X=0,St=0){let Ft,yt,Pt,Ht,Yt,fe,zt,ae,Ue;const Re=A.isCompressedTexture?A.mipmaps[St]:A.image;if(K!==null)Ft=K.max.x-K.min.x,yt=K.max.y-K.min.y,Pt=K.isBox3?K.max.z-K.min.z:1,Ht=K.min.x,Yt=K.min.y,fe=K.isBox3?K.min.z:0;else{const xe=Math.pow(2,-X);Ft=Math.floor(A.width*xe),yt=Math.floor(A.height*xe),A.isDataArrayTexture?Pt=Re.depth:A.isData3DTexture?Pt=Math.floor(Re.depth*xe):Pt=1,Ht=0,Yt=0,fe=0}W!==null?(zt=W.x,ae=W.y,Ue=W.z):(zt=0,ae=0,Ue=0);const we=ft.convert(B.format),Ye=ft.convert(B.type);let Ot;B.isData3DTexture?(bt.setTexture3D(B,0),Ot=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(bt.setTexture2DArray(B,0),Ot=O.TEXTURE_2D_ARRAY):(bt.setTexture2D(B,0),Ot=O.TEXTURE_2D),F.activeTexture(O.TEXTURE0),F.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),F.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),F.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const ii=F.getParameter(O.UNPACK_ROW_LENGTH),Se=F.getParameter(O.UNPACK_IMAGE_HEIGHT),mn=F.getParameter(O.UNPACK_SKIP_PIXELS),Ke=F.getParameter(O.UNPACK_SKIP_ROWS),Zs=F.getParameter(O.UNPACK_SKIP_IMAGES);F.pixelStorei(O.UNPACK_ROW_LENGTH,Re.width),F.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Re.height),F.pixelStorei(O.UNPACK_SKIP_PIXELS,Ht),F.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),F.pixelStorei(O.UNPACK_SKIP_IMAGES,fe);const ji=A.isDataArrayTexture||A.isData3DTexture,gn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const xe=at.get(A),Xe=at.get(B),vi=at.get(xe.__renderTarget),Ce=at.get(Xe.__renderTarget);F.bindFramebuffer(O.READ_FRAMEBUFFER,vi.__webglFramebuffer),F.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ge=0;Ge<Pt;Ge++)ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.get(A).__webglTexture,X,fe+Ge),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.get(B).__webglTexture,St,Ue+Ge)),O.blitFramebuffer(Ht,Yt,Ht+Ft,Yt+yt,zt,ae,zt+Ft,ae+yt,O.DEPTH_BUFFER_BIT,O.NEAREST);F.bindFramebuffer(O.READ_FRAMEBUFFER,null),F.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||at.has(A)){const xe=at.get(A),Xe=at.get(B);F.bindFramebuffer(O.READ_FRAMEBUFFER,z),F.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let vi=0;vi<Pt;vi++)ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,X,fe+vi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,X),gn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,St,Ue+vi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,St),X!==0?O.blitFramebuffer(Ht,Yt,Ht+Ft,Yt+yt,zt,ae,zt+Ft,ae+yt,O.COLOR_BUFFER_BIT,O.NEAREST):gn?O.copyTexSubImage3D(Ot,St,zt,ae,Ue+vi,Ht,Yt,Ft,yt):O.copyTexSubImage2D(Ot,St,zt,ae,Ht,Yt,Ft,yt);F.bindFramebuffer(O.READ_FRAMEBUFFER,null),F.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gn?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Ot,St,zt,ae,Ue,Ft,yt,Pt,we,Ye,Re.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ot,St,zt,ae,Ue,Re.width,Re.height,Pt,we,Re.data):O.texSubImage3D(Ot,St,zt,ae,Ue,Ft,yt,Pt,we,Ye,Re):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,St,zt,ae,Ft,yt,we,Ye,Re.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,St,zt,ae,Re.width,Re.height,we,Re.data):O.texSubImage2D(O.TEXTURE_2D,St,zt,ae,Ft,yt,we,Ye,Re);F.pixelStorei(O.UNPACK_ROW_LENGTH,ii),F.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Se),F.pixelStorei(O.UNPACK_SKIP_PIXELS,mn),F.pixelStorei(O.UNPACK_SKIP_ROWS,Ke),F.pixelStorei(O.UNPACK_SKIP_IMAGES,Zs),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&O.generateMipmap(Ot),F.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?bt.setTextureCube(A,0):A.isData3DTexture?bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?bt.setTexture2DArray(A,0):bt.setTexture2D(A,0),F.unbindTexture()},this.resetState=function(){V=0,G=0,Z=null,F.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const Wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ex=new El(-1,1,1,-1,0,1);class Ax extends be{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const Rx=new Ax;class Cl{constructor(t){this._mesh=new U(Rx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ex)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qo extends gs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ri?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hn.clone(t.uniforms),this.material=new ri({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Cl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ch extends gs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class Cx extends gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class hh{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new rt);this._width=i.width,this._height=i.height,e=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qo(Wr),this.copyPass.material.blending=Tn,this.timer=new Ef}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ch!==void 0&&(a instanceof ch?i=!0:a instanceof Cx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Px extends gs{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const Lx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ds extends gs{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(s,a,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ei(s,a,{type:je,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new ei(s,a,{type:je,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=Lx;this.highPassUniforms=hn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ri({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hn.clone(Wr.uniforms),this.blendMaterial=new ri({uniforms:this.copyUniforms,vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader,premultipliedAlpha:!0,blending:Qe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new me,this._fsQuad=new Cl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new rt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const n=[],s=[];for(let a=1;a<t;a+=2){const o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new ri({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new ri({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ds.BlurDirectionX=new rt(1,0);ds.BlurDirectionY=new rt(0,1);const Lr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ix extends gs{constructor(){super(),this.isOutputPass=!0,this.uniforms=hn.clone(Lr.uniforms),this.material=new ru({name:Lr.name,uniforms:this.uniforms,vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader}),this._fsQuad=new Cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Dx={uniforms:{tDiffuse:{value:null},uSunScreenPos:{value:new rt(.5,.72)},uIntensity:{value:.24},uSunColor:{value:new Et(16765597)},uExposure:{value:.16},uDecay:{value:.935},uDensity:{value:.68},uWeight:{value:.15}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreenPos;
    uniform float uIntensity;
    uniform vec3 uSunColor;
    uniform float uExposure;
    uniform float uDecay;
    uniform float uDensity;
    uniform float uWeight;

    varying vec2 vUv;

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uIntensity < 0.005) {
        gl_FragColor = base;
        return;
      }

      vec2 deltaTex = (vUv - uSunScreenPos) * (uDensity / 28.0);
      vec2 coord = vUv;
      float illumDecay = 1.0;
      vec3 rays = vec3(0.0);

      for (int i = 0; i < 28; i++) {
        coord -= deltaTex;
        vec2 c = clamp(coord, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, c).rgb;
        // Isolate ONLY true solar/HDR light sources so car clearcoat reflections never white-blob!
        float lum = dot(s, vec3(0.299, 0.587, 0.114));
        float mask = smoothstep(0.95, 1.85, lum);
        rays += s * mask * illumDecay * uWeight;
        illumDecay *= uDecay;
      }

      // Soft radial falloff around sun position + tight safety clamp
      float dist = length(vUv - uSunScreenPos);
      float radial = smoothstep(0.95, 0.0, dist);
      vec3 godRayCol = rays * uExposure * uSunColor * uIntensity * (0.25 + radial * 0.75);
      godRayCol = min(godRayCol, vec3(0.22));

      gl_FragColor = vec4(base.rgb + godRayCol, base.a);
    }
  `},Nx={uniforms:{tDiffuse:{value:null},uCenter:{value:new rt(.5,.44)},uStrength:{value:0},uChroma:{value:0},uVignette:{value:.28}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uCenter;
    uniform float uStrength;
    uniform float uChroma;
    uniform float uVignette;

    varying vec2 vUv;

    void main() {
      vec2 toEdge = vUv - uCenter;
      float r = length(toEdge);

      // Keep center focal point (car & upcoming apex) razor-sharp!
      float edgeMask = smoothstep(0.16, 0.78, r);
      vec2 dir = toEdge * uStrength * edgeMask;

      vec3 col = vec3(0.0);
      if (uStrength > 0.002) {
        const int SAMPLES = 10;
        for (int i = 0; i < SAMPLES; i++) {
          float t = (float(i) / float(SAMPLES - 1)) - 0.15;
          vec2 uvS = clamp(vUv - dir * t, vec2(0.001), vec2(0.999));
          col += texture2D(tDiffuse, uvS).rgb;
        }
        col /= float(SAMPLES);
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      // Subtle high-speed / boost radial chromatic aberration at outer edges
      float ch = uChroma * edgeMask * edgeMask;
      if (ch > 0.0002) {
        vec2 cOff = toEdge * ch;
        col.r = mix(col.r, texture2D(tDiffuse, clamp(vUv + cOff, 0.001, 0.999)).r, 0.65);
        col.b = mix(col.b, texture2D(tDiffuse, clamp(vUv - cOff, 0.001, 0.999)).b, 0.65);
      }

      // Subtle cinematic edge vignette for grounded motorsport contrast
      float vig = 1.0 - smoothstep(0.45, 1.15, r) * uVignette;
      col *= vig;

      gl_FragColor = vec4(col, 1.0);
    }
  `};class Ux{constructor(t,e,i){this.renderer=t,this.scene=e,this.camera=i,this.enabled=!0,this.features={bloom:!0,godRays:!0,motionBlur:!0,reflections:!0};try{const n=new ei(window.innerWidth,window.innerHeight,{type:je,samples:2});this.composer=new hh(t,n)}catch{this.composer=new hh(t)}this.renderPass=new Px(e,i),this.composer.addPass(this.renderPass),this.bloomPass=new ds(new rt(window.innerWidth,window.innerHeight),.45,.48,.86),this.composer.addPass(this.bloomPass),this.godRaysPass=new qo(Dx),this.composer.addPass(this.godRaysPass),this.motionBlurPass=new qo(Nx),this.composer.addPass(this.motionBlurPass),this.composer.addPass(new Ix),this._sunWorldPos=new D,this._camFwd=new D,this._projected=new D,this._baseBloomStrength=.45,this._baseGodRayStrength=.42}applyTimePreset(t){this._baseBloomStrength=t.ambientNight?.34:t.id==="golden"?.22:.18,this.bloomPass.threshold=t.ambientNight?1.18:t.id==="golden"?1.15:1.18,this.bloomPass.radius=t.ambientNight?.42:.34,this.bloomPass.strength=this.features.bloom?this._baseBloomStrength:0,this._baseGodRayStrength=t.ambientNight?.05:t.id==="golden"?.22:.16,this.godRaysPass.uniforms.uSunColor.value.setHex(t.sunColor)}setFeature(t,e){this.features[t]=e,t==="bloom"?(this.bloomPass.enabled=e,this.bloomPass.strength=e?this._baseBloomStrength:0):t==="godRays"?this.godRaysPass.enabled=e:t==="motionBlur"&&(this.motionBlurPass.uniforms.uStrength.value=0,this.motionBlurPass.uniforms.uChroma.value=0)}update(t,e=0,i=!1,n=!1){this._sunWorldPos.copy(this.camera.position).addScaledVector(t,900),this.camera.getWorldDirection(this._camFwd);const s=this._camFwd.dot(t);this._projected.copy(this._sunWorldPos).project(this.camera);const a=this._projected.x*.5+.5,o=this._projected.y*.5+.5;this.godRaysPass.uniforms.uSunScreenPos.value.set(a,o);const l=Math.max(0,Math.min(1,(s-.05)/.55)),c=Math.max(0,1-Math.max(0,Math.hypot(a-.5,o-.5)-.65)*1.1);if(this.godRaysPass.uniforms.uIntensity.value=this.features.godRays?this._baseGodRayStrength*l*c:0,this.features.motionBlur&&n){const u=Math.max(0,Math.min(1.2,(e-95)/235))*.048+(i?.036:0),d=Math.max(0,(e-190)/160)*.0085+(i?.009:0);this.motionBlurPass.uniforms.uStrength.value+=(u-this.motionBlurPass.uniforms.uStrength.value)*.14,this.motionBlurPass.uniforms.uChroma.value+=(d-this.motionBlurPass.uniforms.uChroma.value)*.14}else this.motionBlurPass.uniforms.uStrength.value*=.85,this.motionBlurPass.uniforms.uChroma.value*=.85}resize(t,e){this.composer.setSize(t,e),this.bloomPass.resolution.set(t,e)}render(){this.enabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}function $t(r,t,e){return r<t?t:r>e?e:r}function Ti(r,t,e){return r+(t-r)*e}function Zt(r,t,e,i){return Ti(r,t,1-Math.exp(-e*i))}function Ki(r,t,e){const i=$t((e-r)/(t-r),0,1);return i*i*(3-2*i)}function aa(r){for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r}function bi(r,t){return(r%t+t)%t}function Qn(r){if(!Number.isFinite(r)||r<0)return"--:--.---";const t=Math.floor(r/60),e=Math.floor(r%60),i=Math.floor(r%1*1e3);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}.${String(i).padStart(3,"0")}`}function Ie(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ir(r,t){const e=Math.sin(r*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Fx(r,t){const e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,a=n*n*(3-2*n),o=s*s*(3-2*s),l=Ir(e,i),c=Ir(e+1,i),h=Ir(e,i+1),u=Ir(e+1,i+1);return Ti(Ti(l,c,a),Ti(h,u,a),o)}function ci(r,t,e=4){let i=0,n=.5,s=1,a=0;for(let o=0;o<e;o++)i+=Fx(r*s,t*s)*n,a+=n,n*=.5,s*=2.02;return i/a}const Ds=[{id:"rosso",name:"Rosso Corsa",hex:13178908,swatch:"#d61c20",accent:16777215,caliper:16761856,metalness:.72,roughness:.16},{id:"azure",name:"Monza Azure",hex:936885,swatch:"#1660df",accent:6809849,caliper:16734751,metalness:.82,roughness:.15},{id:"verde",name:"Verde Mantis",hex:883271,swatch:"#109c5a",accent:12513892,caliper:16436245,metalness:.78,roughness:.18},{id:"argento",name:"Argento Liquid",hex:12502735,swatch:"#cbd5e1",accent:16726831,caliper:15680580,metalness:.92,roughness:.12},{id:"papaya",name:"Papaya Apex",hex:15099152,swatch:"#f97316",accent:1120295,caliper:440020,metalness:.74,roughness:.16},{id:"obsidian",name:"Obsidian Carbon",hex:1777446,swatch:"#272e3a",accent:13938487,caliper:15381256,metalness:.85,roughness:.22}],Ox=[{name:"L. Bellini",code:"BEL",paint:1920728,accent:16777215,caliper:16739125,skill:1.015},{name:"K. Takahashi",code:"TAK",paint:15067115,accent:14753096,caliper:14753096,skill:.99},{name:"M. Lindqvist",code:"LIN",paint:1013358,accent:11006928,caliper:16436245,skill:.965},{name:"D. Alvarez",code:"ALV",paint:15357964,accent:1120295,caliper:3718648,skill:.945},{name:"S. Moreau",code:"MOR",paint:16096779,accent:2042167,caliper:14427686,skill:.925}],Yo={golden:{id:"golden",label:"Golden Hour",skyTop:1917813,skyMid:6455462,skyHorizon:15904108,sunColor:16764820,sunIntensity:2.85,sunElevation:.31,sunAzimuth:.72,hemiSky:10141928,hemiGround:4932150,hemiIntensity:.85,fogColor:14264704,fogDensity:.00145,exposure:1.04,ambientNight:!1,bloomStrength:.28,bloomThreshold:.92,envIntensity:1.05},midday:{id:"midday",label:"Midday",skyTop:1331363,skyMid:5939430,skyHorizon:14150911,sunColor:16775403,sunIntensity:3.4,sunElevation:.78,sunAzimuth:.55,hemiSky:12772095,hemiGround:5200452,hemiIntensity:.95,fogColor:12967154,fogDensity:.0011,exposure:.96,ambientNight:!1,bloomStrength:.16,bloomThreshold:.98,envIntensity:1},night:{id:"night",label:"Night GP",skyTop:330004,skyMid:792107,skyHorizon:1780036,sunColor:10205429,sunIntensity:.72,sunElevation:.42,sunAzimuth:.95,hemiSky:2505052,hemiGround:1250845,hemiIntensity:.52,fogColor:989225,fogDensity:.0022,exposure:1.18,ambientNight:!0,bloomStrength:.52,bloomThreshold:.72,envIntensity:.75}},Je={clear:{id:"clear",label:"Clear",cloudCoverage:.28,cloudDarkness:0,fogMult:.92,sunMult:1.08,hemiMult:1,wetness:.14,rainIntensity:0,dustIntensity:1,windSpeed:1,lightning:0,exposureOffset:.02,gripMult:1},overcast:{id:"overcast",label:"Overcast",cloudCoverage:.72,cloudDarkness:.36,fogMult:1.48,sunMult:.52,hemiMult:1.24,wetness:.42,rainIntensity:0,dustIntensity:.45,windSpeed:1.45,lightning:0,exposureOffset:-.02,gripMult:.98},rain:{id:"rain",label:"Rain",cloudCoverage:.88,cloudDarkness:.56,fogMult:1.42,sunMult:.34,hemiMult:1.08,wetness:.86,rainIntensity:.72,dustIntensity:0,windSpeed:2.1,lightning:0,exposureOffset:.02,gripMult:.92},storm:{id:"storm",label:"Storm",cloudCoverage:.95,cloudDarkness:.74,fogMult:1.65,sunMult:.22,hemiMult:.88,wetness:.98,rainIntensity:1,dustIntensity:0,windSpeed:3.1,lightning:1,exposureOffset:.02,gripMult:.87}},Dr={roadHalfWidth:8.6,curbWidth:1.15,barrierOffset:14.5,samples:440},wi=[{id:"verde",name:"Autodromo Verde",region:"Alpine Lake GP",turns:10,style:"Balanced",scale:1.22,raw:[[-132,0,145],[-132,0,65],[-132,0,0],[-132,0,-85],[-132,0,-175],[-118,.4,-248],[-64,2.2,-268],[-8,4.4,-218],[48,8.2,-206],[112,12.2,-252],[182,13.6,-214],[230,11.2,-142],[216,7.4,-56],[164,4.2,10],[208,1.8,88],[190,.5,172],[120,0,224],[42,0,234],[-42,0,212],[-108,0,198]]},{id:"monza",name:"Monza Velocità",region:"High-Speed Temple",turns:7,style:"Top Speed",scale:1.28,raw:[[-132,0,180],[-132,0,80],[-132,0,0],[-132,0,-95],[-132,0,-205],[-126,.5,-278],[-68,1.5,-288],[40,2,-268],[152,2,-252],[208,1.5,-182],[212,.5,-60],[210,0,75],[204,0,185],[136,0,250],[32,0,260],[-66,0,252],[-122,0,232]]},{id:"suzuka",name:"Suzuka Serpentine",region:"Technical Esses",turns:14,style:"Technical",scale:1.22,raw:[[-132,0,150],[-132,0,65],[-132,0,0],[-132,0,-85],[-132,0,-165],[-108,2,-238],[-45,5.5,-230],[-20,8.5,-168],[36,11.5,-158],[74,14,-225],[148,15.5,-242],[218,12,-185],[196,8,-92],[238,4.5,-2],[182,2,68],[212,1,158],[142,0,224],[58,0,192],[-12,0,232],[-92,0,218]]},{id:"hairpin",name:"Apex Arena Short",region:"Sprint Club Circuit",turns:8,style:"Sprint",scale:1.05,raw:[[-125,0,118],[-125,0,50],[-125,0,0],[-125,0,-68],[-125,0,-135],[-95,1.5,-185],[-25,3.8,-172],[48,5,-186],[126,4,-148],[146,2,-62],[104,1,15],[144,0,96],[96,0,162],[18,0,144],[-55,0,172],[-115,0,158]]},{id:"mud",name:"Mudstone Valley",region:"Mud Rallycross Stage",turns:11,style:"Mud Rally",surface:"mud",scale:1.18,raw:[[-132,0,155],[-132,0,65],[-132,0,0],[-132,.4,-85],[-126,2.2,-168],[-92,4.8,-238],[-28,7.6,-242],[22,4.2,-182],[78,8.8,-218],[152,12.6,-228],[212,9.2,-158],[194,5.4,-68],[148,2.8,12],[204,1.4,92],[172,.4,178],[98,0,212],[24,.2,176],[-52,0,224],[-114,0,206]]}],Bx=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,zx=`
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uGroundColor;
  uniform vec3 uSunDir;
  uniform vec3 uMoonDir;
  uniform vec3 uSunColor;
  uniform float uStarAmount;
  uniform float uCloudCoverage;
  uniform float uCloudDarkness;
  uniform float uLightningFlash;
  uniform float uTime;

  varying vec3 vWorldDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec3(13.1, 7.7, 3.3);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec3 d = normalize(vWorldDir);
    float h = d.y;
    vec3 sd = normalize(uSunDir);
    float sunAmt = max(dot(d, sd), 0.0);

    // Rayleigh atmospheric dome — properly linear-space darkened for both Day Storm & Deep Night Storm!
    float isNight = clamp(uStarAmount, 0.0, 1.0);
    vec3 stormTop = mix(vec3(0.045, 0.058, 0.082), vec3(0.003, 0.006, 0.014), isNight);
    vec3 stormMid = mix(vec3(0.075, 0.095, 0.128), vec3(0.006, 0.011, 0.024), isNight);
    vec3 stormHor = mix(vec3(0.115, 0.138, 0.175), vec3(0.012, 0.018, 0.036), isNight);

    vec3 topC = mix(uTopColor, stormTop, uCloudDarkness * 0.78);
    vec3 midC = mix(uMidColor, stormMid, uCloudDarkness * 0.80);
    vec3 horC = mix(uHorizonColor, stormHor, uCloudDarkness * 0.76);

    vec3 col;
    if (h >= 0.0) {
      float t1 = smoothstep(0.0, 0.22, h);
      float t2 = smoothstep(0.16, 0.88, h);
      col = mix(horC, midC, t1);
      col = mix(col, topC, t2);
      // Subtle Rayleigh horizon glow (kept crisp & moody at night)
      float band = exp(-h * 9.0) * (1.0 - uCloudDarkness * 0.65) * (1.0 - isNight * 0.75);
      col += uSunColor * band * (0.10 + pow(sunAmt, 3.0) * 0.22);
    } else {
      col = mix(horC, uGroundColor, smoothstep(0.0, -0.35, h));
    }

    // Crisp Mie scattering halo & tight solar disc (never washes out car clearcoat)
    float sunVis = (1.0 - uCloudDarkness * 0.86) * (1.0 - isNight * 0.62);
    col += uSunColor * pow(sunAmt, 18.0) * 0.16 * sunVis * smoothstep(-0.06, 0.20, h);
    col += uSunColor * pow(sunAmt, 240.0) * 0.38 * sunVis;
    col += uSunColor * smoothstep(0.99935, 0.99982, sunAmt) * 1.15 * sunVis;

    // Luminous silver Moonlight disc & soft atmospheric halo rising opposite the sun
    float moonAmt = max(dot(d, normalize(uMoonDir)), 0.0);
    float moonVis = isNight * (1.0 - uCloudDarkness * 0.65) * smoothstep(-0.04, 0.14, h);
    col += vec3(0.56, 0.72, 0.96) * pow(moonAmt, 18.0) * 0.14 * moonVis;
    col += vec3(0.82, 0.90, 1.0) * pow(moonAmt, 420.0) * 0.55 * moonVis;
    col += vec3(0.94, 0.97, 1.0) * smoothstep(0.9992, 0.9996, moonAmt) * 1.35 * moonVis;

    // Two-layer parallax clouds: puffy sunlit lower cumulus + wispy upper cirrus
    if (h > 0.015) {
      float horizonFade = smoothstep(0.015, 0.22, h);
      float zenithFade = 1.0 - smoothstep(0.86, 0.99, h) * 0.15;

      // Upper high-altitude cirrus wisps
      vec2 cpHi = d.xz / (h + 0.24) * 1.15 + vec2(uTime * 0.0055, uTime * 0.0022);
      float hi = fbm(vec3(cpHi * 2.1, 1.4));
      float hiMask = smoothstep(0.56 - uCloudCoverage * 0.18, 0.86, hi) * horizonFade * 0.42;
      vec3 hiCol = mix(midC * 1.38, uSunColor * 1.25, pow(sunAmt, 3.0) * 0.65 + 0.2);
      if (uStarAmount > 0.4) hiCol *= 0.22;
      col = mix(col, hiCol, hiMask);

      // Lower volumetric-style cumulus deck with sunlit silver lining & shadowed undersides
      vec2 cpLo = d.xz / (h + 0.14) * 1.55 + vec2(uTime * 0.011, uTime * 0.0045);
      float nLo = fbm(vec3(cpLo * 1.45, 0.5));
      float edgeStart = mix(0.68, 0.22, uCloudCoverage);
      float edgeEnd = mix(0.92, 0.58, uCloudCoverage);
      float loMask = smoothstep(edgeStart, edgeEnd, nLo) * horizonFade * zenithFade;

      // Pseudo directional self-shadow sample offset toward sun
      vec2 sunStep = normalize(sd.xz + vec2(0.0001)) * 0.09;
      float nLit = fbm(vec3((cpLo + sunStep) * 1.45, 0.5));
      float lit = clamp(0.55 + (nLo - nLit) * 2.6, 0.15, 1.0);

      vec3 cloudBase = mix(vec3(0.18, 0.21, 0.26), vec3(0.032, 0.042, 0.062), uCloudDarkness);
      vec3 cloudBright = mix(mix(vec3(0.58, 0.58, 0.60), uSunColor * 0.85, 0.38), vec3(0.085, 0.105, 0.135), uCloudDarkness * 0.88);
      if (isNight > 0.2) {
        float nightDim = mix(1.0, 0.09, isNight);
        cloudBase *= nightDim;
        cloudBright *= nightDim;
      }
      // Subtle silver-lining forward scatter when viewing toward sun
      float silver = pow(sunAmt, 8.0) * (1.0 - loMask * 0.5) * (1.0 - uCloudDarkness * 0.65) * (1.0 - isNight * 0.8) * 0.36;
      vec3 loCol = mix(cloudBase, cloudBright, lit) + uSunColor * silver;
      col = mix(col, loCol, loMask * mix(0.68, 0.92, uCloudCoverage));
    }

    // Distant storm sheet-lightning illumination inside clouds
    if (uLightningFlash > 0.01) {
      col += vec3(0.55, 0.72, 1.0) * uLightningFlash * smoothstep(-0.05, 0.55, h) * 0.38;
    }

    // Crisp twinkling night sky stars (dimmed behind heavy clouds)
    if (uStarAmount > 0.01 && h > 0.05) {
      vec3 sp = floor(d * 280.0);
      float s = hash(sp);
      if (s > 0.9962) {
        float twinkle = 0.68 + 0.32 * sin(uTime * 2.2 + s * 400.0);
        float cloudBlock = 1.0 - uCloudCoverage * 0.78;
        col += vec3(0.88, 0.93, 1.0) * ((s - 0.9962) / 0.0038) * uStarAmount * cloudBlock * smoothstep(0.05, 0.32, h) * twinkle * 1.45;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;class kx{constructor(t,e){this.scene=t,this.renderer=e,this.pmrem=new Xs(e),this.pmrem.compileEquirectangularShader(),this.envRT=null,this.uniforms={uTopColor:{value:new Et(1917813)},uMidColor:{value:new Et(6455462)},uHorizonColor:{value:new Et(15904108)},uGroundColor:{value:new Et(2632496)},uSunDir:{value:new D(.6,.28,.7).normalize()},uMoonDir:{value:new D(-.6,.35,-.7).normalize()},uSunColor:{value:new Et(16764820)},uStarAmount:{value:0},uCloudCoverage:{value:.28},uCloudDarkness:{value:0},uLightningFlash:{value:0},uTime:{value:0}};const i=new Ri(1400,48,28);this.skyMat=new ri({vertexShader:Bx,fragmentShader:zx,uniforms:this.uniforms,side:ai,depthWrite:!1,fog:!1}),this.skyMesh=new U(i,this.skyMat),t.add(this.skyMesh),this.sunLight=new kc(16764820,3.1),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=360;const n=105;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-38e-5,this.sunLight.shadow.normalBias=.036,t.add(this.sunLight),t.add(this.sunLight.target),this.fillLight=new kc(8959216,.55),t.add(this.fillLight),this.hemiLight=new Mf(10141928,4932150,.85),t.add(this.hemiLight),this.fog=new xl(14264704,.00145),t.fog=this.fog,this.sunDir=new D(.6,.28,.7).normalize(),this.nightMode=!1,this.currentPreset=null,this._baseSunIntensity=3.1,this._baseHemiIntensity=.85,this._baseFogDensity=.00145,this._baseFogColor=new Et(14264704),this._baseExposure=1.04,this._stormFogColor=new Et(3818322)}applyPreset(t,e){this.currentPreset=t,this.uniforms.uTopColor.value.setHex(t.skyTop),this.uniforms.uMidColor.value.setHex(t.skyMid),this.uniforms.uHorizonColor.value.setHex(t.skyHorizon),this.uniforms.uSunColor.value.setHex(t.sunColor),this.uniforms.uStarAmount.value=t.ambientNight?1:0,this.uniforms.uGroundColor.value.setHex(t.ambientNight?790552:3881010);const i=t.sunElevation,n=t.sunAzimuth;this.sunDir.set(Math.cos(i)*Math.sin(n),Math.sin(i),Math.cos(i)*Math.cos(n)).normalize(),this.uniforms.uSunDir.value.copy(this.sunDir),this._baseSunIntensity=t.sunIntensity,this._baseHemiIntensity=t.hemiIntensity,this._baseFogDensity=t.fogDensity,this._baseFogColor.setHex(t.fogColor),this._baseExposure=t.exposure,this._stormFogColor.setHex(t.ambientNight?198158:2897220),this.sunLight.color.setHex(t.sunColor),this.sunLight.intensity=t.sunIntensity,this.fillLight.color.setHex(t.ambientNight?3893160:9418992),this.fillLight.intensity=t.ambientNight?.38:.58,this.hemiLight.color.setHex(t.hemiSky),this.hemiLight.groundColor.setHex(t.hemiGround),this.hemiLight.intensity=t.hemiIntensity,this.fog.color.copy(this._baseFogColor),this.fog.density=t.fogDensity,this.renderer.toneMappingExposure=t.exposure,this.nightMode=t.ambientNight,this.bakeEnvMap(t.envIntensity),e&&e(t.ambientNight)}applyWeatherState(t){this.uniforms.uCloudCoverage.value=t.cloudCoverage,this.uniforms.uCloudDarkness.value=t.cloudDarkness,this.uniforms.uLightningFlash.value=t.lightningFlash||0;const e=(t.lightningFlash||0)*(this.nightMode?.32:.72);this.sunLight.intensity=this._baseSunIntensity*t.sunMult+e,this.hemiLight.intensity=this._baseHemiIntensity*t.hemiMult+e*.15,this.fog.density=this._baseFogDensity*t.fogMult*(this.nightMode?.58:.88),this.fog.color.copy(this._baseFogColor).lerp(this._stormFogColor,t.cloudDarkness*.86),this.renderer.toneMappingExposure=this._baseExposure+(t.exposureOffset||0)*(this.nightMode?.1:.6)}applyClockSample(t){this.uniforms.uTopColor.value.copy(t.top),this.uniforms.uMidColor.value.copy(t.mid),this.uniforms.uHorizonColor.value.copy(t.hor),this.uniforms.uSunColor.value.copy(t.sun),this.uniforms.uSunDir.value.copy(t.sunDir),this.uniforms.uMoonDir.value.copy(t.moonDir),this.uniforms.uStarAmount.value=t.nightFactor,this.uniforms.uGroundColor.value.setRGB(.04+(1-t.nightFactor)*.14,.05+(1-t.nightFactor)*.13,.08+(1-t.nightFactor)*.09),this.sunDir.copy(t.activeKeyDir||t.sunDir),this._baseSunIntensity=t.sunIntensity,this._baseHemiIntensity=t.hemiIntensity,this._baseFogDensity=t.fogDensity,this._baseFogColor.copy(t.fog),this._baseExposure=t.exposure,this._stormFogColor.setHex(t.nightFactor>.55?198158:2897220),this.sunLight.color.copy(t.sun),this.hemiLight.color.copy(t.hemiSky),this.hemiLight.groundColor.copy(t.hemiGnd),this.fillLight.color.setHex(t.nightFactor>.5?3893160:9418992),this.fillLight.intensity=.34+(1-t.nightFactor)*.24,this.nightMode=t.nightFactor>.55,this.scene.environmentIntensity=.72+(1-t.nightFactor)*.32}bakeEnvMap(t=1){const e=new kh,i=new U(new Ri(50,32,18),this.skyMat.clone());i.material.uniforms={uTopColor:{value:this.uniforms.uTopColor.value.clone()},uMidColor:{value:this.uniforms.uMidColor.value.clone()},uHorizonColor:{value:this.uniforms.uHorizonColor.value.clone()},uGroundColor:{value:this.uniforms.uGroundColor.value.clone()},uSunDir:{value:this.sunDir.clone()},uMoonDir:{value:this.uniforms.uMoonDir.value.clone()},uSunColor:{value:this.uniforms.uSunColor.value.clone()},uStarAmount:{value:this.uniforms.uStarAmount.value},uCloudCoverage:{value:this.uniforms.uCloudCoverage.value},uCloudDarkness:{value:this.uniforms.uCloudDarkness.value},uLightningFlash:{value:0},uTime:{value:0}},e.add(i);const n=new U(new cs(46,24),new me({color:this.nightMode?922398:3882304}));if(n.rotation.x=-Math.PI/2,n.position.y=-4,e.add(n),this.nightMode){const a=new me({color:15134975});for(let o=0;o<6;o++){const l=o/6*Math.PI*2,c=new U(new he(18,3.2),a);c.position.set(Math.cos(l)*28,16,Math.sin(l)*28),c.lookAt(0,0,0),e.add(c)}}const s=this.envRT;this.envRT=this.pmrem.fromScene(e,.015),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=t,s&&s.dispose(),i.geometry.dispose(),i.material.dispose()}update(t,e){this.uniforms.uTime.value+=t,this.skyMesh.position.copy(e),this.sunLight.position.set(e.x+this.sunDir.x*165,e.y+this.sunDir.y*165,e.z+this.sunDir.z*165),this.sunLight.target.position.copy(e),this.sunLight.target.updateMatrixWorld(),this.fillLight.position.set(e.x-this.sunDir.x*80,e.y+42,e.z-this.sunDir.z*80)}}const yn=[{h:0,top:198159,mid:528932,hor:1056053,sun:10139888,hemiSky:1846344,hemiGnd:790294,fog:660260,fogD:.0017,sunI:.65,hemiI:.44,exp:1.08,night:1},{h:5.2,top:462111,mid:1778237,hor:4929612,sun:16754808,hemiSky:3883622,hemiGnd:1578269,fog:2761780,fogD:.0016,sunI:.72,hemiI:.48,exp:1.02,night:.82},{h:6.8,top:1917813,mid:6455462,hor:16035448,sun:16764048,hemiSky:10141928,hemiGnd:4340274,fog:13606781,fogD:.00145,sunI:2.3,hemiI:.75,exp:1,night:.25},{h:12,top:1331363,mid:5939430,hor:14150911,sun:16775403,hemiSky:12772095,hemiGnd:5200452,fog:12967154,fogD:.00105,sunI:3.35,hemiI:.94,exp:.96,night:0},{h:17.75,top:1917813,mid:6455462,hor:15904108,sun:16764820,hemiSky:10141928,hemiGnd:4932150,fog:14264704,fogD:.00138,sunI:2.85,hemiI:.84,exp:1.02,night:.14},{h:19.6,top:726832,mid:2369093,hor:7223874,sun:16747100,hemiSky:4603750,hemiGnd:1972256,fog:2629938,fogD:.00155,sunI:.88,hemiI:.52,exp:1.04,night:.74},{h:21.5,top:264212,mid:660520,hor:1319485,sun:10205429,hemiSky:2110034,hemiGnd:922138,fog:792104,fogD:.00168,sunI:.68,hemiI:.46,exp:1.08,night:1},{h:24,top:198159,mid:528932,hor:1056053,sun:10139888,hemiSky:1846344,hemiGnd:790294,fog:660260,fogD:.0017,sunI:.65,hemiI:.44,exp:1.08,night:1}];class Gx{constructor(t=17.75){this.hour=t,this.autoAdvance=!0,this.cycleDurationSec=180,this._cA=new Et,this._cB=new Et,this.sample={top:new Et,mid:new Et,hor:new Et,sun:new Et,hemiSky:new Et,hemiGnd:new Et,fog:new Et,fogDensity:.00138,sunIntensity:2.85,hemiIntensity:.84,exposure:1.02,nightFactor:.14,sunDir:new D(.6,.28,.7).normalize(),moonDir:new D(-.6,.35,-.7).normalize()},this._evaluate()}setHour(t){return this.hour=(t%24+24)%24,this._evaluate(),this.sample}setPreset(t){return t==="golden"?this.setHour(17.75):t==="midday"?this.setHour(12.25):t==="night"&&this.setHour(22.5),this.sample}getFormattedTime(){const t=Math.floor(this.hour)%24,e=Math.floor(this.hour%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}getPhaseLabel(){const t=this.hour;return t>=20.5||t<5?"NIGHT":t>=5&&t<7.5?"DAWN":t>=7.5&&t<16.5?"DAY":t>=16.5&&t<19?"GOLDEN":"DUSK"}_lerpCol(t,e,i,n){this._cA.setHex(e),this._cB.setHex(i),t.copy(this._cA).lerp(this._cB,n)}_evaluate(){let t=yn[0],e=yn[1];for(let d=0;d<yn.length-1;d++)if(this.hour>=yn[d].h&&this.hour<=yn[d+1].h){t=yn[d],e=yn[d+1];break}const i=Math.max(.001,e.h-t.h),n=$t((this.hour-t.h)/i,0,1),s=n*n*(3-2*n),a=this.sample;this._lerpCol(a.top,t.top,e.top,s),this._lerpCol(a.mid,t.mid,e.mid,s),this._lerpCol(a.hor,t.hor,e.hor,s),this._lerpCol(a.sun,t.sun,e.sun,s),this._lerpCol(a.hemiSky,t.hemiSky,e.hemiSky,s),this._lerpCol(a.hemiGnd,t.hemiGnd,e.hemiGnd,s),this._lerpCol(a.fog,t.fog,e.fog,s),a.fogDensity=Ti(t.fogD,e.fogD,s),a.sunIntensity=Ti(t.sunI,e.sunI,s),a.hemiIntensity=Ti(t.hemiI,e.hemiI,s),a.exposure=Ti(t.exp,e.exp,s),a.nightFactor=Ti(t.night,e.night,s);const o=(this.hour-6)/12*Math.PI,l=Math.sin(o)*.92,c=Math.cos(o)*.95+.35;a.sunDir.set(Math.sin(c),Math.max(.14,l),Math.cos(c)).normalize();const h=Math.max(.18,-Math.sin(o)*.62+.25),u=c+Math.PI;a.moonDir.set(Math.sin(u),h,Math.cos(u)).normalize(),a.nightFactor>.55?a.activeKeyDir=a.moonDir:a.activeKeyDir=a.sunDir}update(t){return this.autoAdvance&&(this.hour=(this.hour+24/this.cycleDurationSec*t)%24,this._evaluate()),this.sample}}function le(r,t){const e=document.createElement("canvas");return e.width=r,e.height=t,e}function De(r,t=1,e=1,i=!0){const n=new We(r);return n.wrapS=rs,n.wrapT=rs,n.repeat.set(t,e),n.anisotropy=8,n.colorSpace=i?Ee:Ni,n.needsUpdate=!0,n}function _u(){const e=le(512,512),i=le(512,512),n=le(512,512),s=e.getContext("2d"),a=i.getContext("2d"),o=n.getContext("2d"),l=s.createImageData(512,512),c=a.createImageData(512,512),h=o.createImageData(512,512),u=Ie(4217);for(let d=0;d<512;d++)for(let p=0;p<512;p++){const m=(d*512+p)*4,v=p/512,f=Math.sin(d/512*Math.PI*2)*2.5+10,x=Math.cos(d/512*Math.PI*2)*2.5+10,_=ci(v*6+x*.4,f*.4,3),y=u(),M=(y-.5)*24,T=Math.exp(-Math.pow((v-.34)/.14,2))*.45+Math.exp(-Math.pow((v-.66)/.14,2))*.45+Math.exp(-Math.pow((v-.5)/.24,2))*.28,b=Math.min(v,1-v),g=Math.max(0,1-b/.11)*18;let S=46+_*18+M*.65-T*13+g;y>.965&&(S+=28),y<.03&&(S-=16),S=Math.max(18,Math.min(125,S)),l.data[m]=S*.99,l.data[m+1]=S*1,l.data[m+2]=S*1.03,l.data[m+3]=255;const C=Math.max(85,Math.min(245,208-T*66+(_-.5)*32+M*.9+g*1.4));c.data[m]=C,c.data[m+1]=C,c.data[m+2]=C,c.data[m+3]=255;const E=Math.max(0,Math.min(255,128+M*3.1+(_-.5)*40));h.data[m]=E,h.data[m+1]=E,h.data[m+2]=E,h.data[m+3]=255}s.putImageData(l,0,0),a.putImageData(c,0,0),o.putImageData(h,0,0),s.fillStyle="rgba(232, 234, 236, 0.92)",s.fillRect(10,0,12,512),s.fillRect(490,0,12,512),s.fillStyle="rgba(225, 228, 232, 0.14)";for(let d=0;d<512;d+=128)s.fillRect(512/2-2,d+12,4,52);s.fillStyle="rgba(30, 30, 34, 0.28)";for(let d=0;d<40;d++){const p=u()>.5?10:490;s.fillRect(p,u()*512,12,4+u()*14)}return{map:De(e,1,1,!0),roughnessMap:De(i,1,1,!1),bumpMap:De(n,1,1,!1)}}function Hx(){const e=le(128,256),i=e.getContext("2d"),n=Ie(991),s=4,a=256/s;for(let o=0;o<s;o++)i.fillStyle=o%2===0?"#d82026":"#f1f2f4",i.fillRect(0,o*a,128,a);for(let o=0;o<900;o++){const l=n()*128,c=n()*256;i.fillStyle=n()>.5?"rgba(0,0,0,0.08)":"rgba(255,255,255,0.06)",i.fillRect(l,c,2+n()*3,2)}i.fillStyle="rgba(20, 20, 22, 0.34)";for(let o=0;o<16;o++)i.fillRect(n()*128*.65,n()*256,6+n()*18,12+n()*32);return De(e,1,1,!0)}function Vx(){const e=le(512,512),i=le(512,512),n=e.getContext("2d"),s=i.getContext("2d"),a=n.createImageData(512,512),o=s.createImageData(512,512),l=Ie(7331);for(let c=0;c<512;c++)for(let h=0;h<512;h++){const u=(c*512+h)*4,d=ci(h/512*8,c/512*8,4),p=ci(h/512*24+5,c/512*24+9,3),m=l(),v=Math.sin(h/512*Math.PI*10)*.5+.5,f=Math.max(0,d-.56)*2.1,x=52+d*34+f*48+v*8+(m-.5)*14,_=78+d*48+p*18+v*12+(m-.5)*18,y=34+d*20+f*12+(m-.5)*10;a.data[u]=Math.max(0,Math.min(255,x)),a.data[u+1]=Math.max(0,Math.min(255,_)),a.data[u+2]=Math.max(0,Math.min(255,y)),a.data[u+3]=255;const M=Math.max(0,Math.min(255,110+p*90+(m-.5)*60));o.data[u]=M,o.data[u+1]=M,o.data[u+2]=M,o.data[u+3]=255}return n.putImageData(a,0,0),s.putImageData(o,0,0),{map:De(e,28,28,!0),bumpMap:De(i,28,28,!1)}}function Wx(){const t=le(64,64),e=t.getContext("2d");e.fillStyle="#14171c",e.fillRect(0,0,64,64);const i=8;for(let n=0;n<64;n+=i)for(let s=0;s<64;s+=i){const a=(s+n)/i%2===0,o=e.createLinearGradient(s,n,s+i,n+i);a?(o.addColorStop(0,"#12151a"),o.addColorStop(.5,"#333b48"),o.addColorStop(1,"#12151a")):(o.addColorStop(0,"#2a303b"),o.addColorStop(.5,"#111419"),o.addColorStop(1,"#2a303b")),e.fillStyle=o,e.fillRect(s,n,i,i)}return De(t,5,5,!0)}function Xx(){const e=le(256,128),i=e.getContext("2d"),n=i.createLinearGradient(0,0,0,128);n.addColorStop(0,"#cfd6de"),n.addColorStop(.18,"#77828f"),n.addColorStop(.35,"#e8edf2"),n.addColorStop(.5,"#59636e"),n.addColorStop(.68,"#dfe6ec"),n.addColorStop(.86,"#717b88"),n.addColorStop(1,"#b8c1cc"),i.fillStyle=n,i.fillRect(0,0,256,128);const s=Ie(204);for(let a=0;a<400;a++)i.fillStyle="rgba(30, 34, 38, 0.08)",i.fillRect(s()*256,s()*128,4+s()*8,2);i.fillStyle="#3d4550";for(let a=32;a<256;a+=64)i.beginPath(),i.arc(a,128*.5,4,0,Math.PI*2),i.fill();return De(e,1,1,!0)}function qx(){const e=le(512,128),i=e.getContext("2d"),n=16,s=4,a=512/n,o=128/s;for(let c=0;c<s;c++)for(let h=0;h<n;h++)i.fillStyle=(c+h)%2===0?"#f0f2f4":"#15181e",i.fillRect(h*a,c*o,a,o);const l=new We(e);return l.colorSpace=Ee,l.anisotropy=8,l}function Ja(r="APEX GT",t="GRAND PRIX CIRCUIT",e="#0f131a",i="#ff4a2e"){const a=le(1024,192),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,1024,192),o.fillStyle=i,o.fillRect(0,0,1024,14),o.fillRect(0,178,1024,14);for(let c=-2;c<3;c++)o.beginPath(),o.moveTo(82+c*38,14),o.lineTo(108+c*38,14),o.lineTo(66+c*38,178),o.lineTo(40+c*38,178),o.closePath(),o.globalAlpha=c===0?.95:.35,o.fill();o.globalAlpha=1,o.fillStyle="#ffffff",o.font='italic 700 84px "Chakra Petch", sans-serif',o.textAlign="center",o.textBaseline="middle",o.fillText(r,1024/2,192/2-12),o.fillStyle="#d1d5db",o.font='600 26px "Chakra Petch", sans-serif',o.fillText(t,1024/2,192/2+46);const l=new We(a);return l.colorSpace=Ee,l.anisotropy=8,l}function Yx(){const t=le(256,256),e=t.getContext("2d"),i=256/2,n=256/2,s=e.createRadialGradient(i,n,24,i,n,120);s.addColorStop(0,"#33373d"),s.addColorStop(.38,"#555b63"),s.addColorStop(.42,"#9ea5ae"),s.addColorStop(.76,"#7f8791"),s.addColorStop(.95,"#596069"),e.fillStyle=s,e.fillRect(0,0,256,256);for(let o=56;o<116;o+=3)e.strokeStyle="rgba(0,0,0,0.18)",e.lineWidth=1,e.beginPath(),e.arc(i,n,o,0,Math.PI*2),e.stroke();e.fillStyle="#181a1f";for(let o=0;o<16;o++){const l=o/16*Math.PI*2;for(let c=0;c<3;c++){const h=68+c*18,u=l+c*.08;e.beginPath(),e.arc(i+Math.cos(u)*h,n+Math.sin(u)*h,3.2,0,Math.PI*2),e.fill()}}const a=new We(t);return a.colorSpace=Ee,a}function En(r=101){const e=le(256,256),i=e.getContext("2d"),n=i.createImageData(256,256),s=r*3.17%50,a=r*5.43%50;for(let l=0;l<256;l++)for(let c=0;c<256;c++){const h=(l*256+c)*4,u=c/256*2-1,d=l/256*2-1,p=Math.hypot(u,d);if(p>=1){n.data[h+3]=0;continue}const m=ci(u*2.1+s,d*2.1+a,4),v=ci(u*4.6+s+11.3,d*4.6+a+7.1,3),f=m*.65+v*.35,x=Math.max(0,1-Math.pow(p/(.62+f*.42),1.9)),_=Math.max(0,Math.min(1,x*(.45+f*.85))),y=ci(u*2.1+s,(d-.16)*2.1+a,3),M=(f-y)*1.4,T=(1-(d*.5+.5))*.28,b=Math.max(.56,Math.min(1,.72+T+M*.24));n.data[h]=Math.round(Math.min(255,b*255)),n.data[h+1]=Math.round(Math.min(255,b*.995*255)),n.data[h+2]=Math.round(Math.min(255,b*1.015*255)),n.data[h+3]=Math.round(Math.pow(_,1.35)*225)}i.putImageData(n,0,0);const o=new We(e);return o.colorSpace=Ee,o}function Pl(){return En(101)}function qs(){const t=le(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,245,220,0.65)"),i.addColorStop(.6,"rgba(255,210,160,0.16)"),i.addColorStop(1,"rgba(255,200,150,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),new We(t)}function Kx(){const t=le(256,256),e=t.getContext("2d"),i=Ie(5512);e.fillStyle="#a39988",e.fillRect(0,0,256,256);for(let n=0;n<4500;n++){const s=120+Math.floor(i()*82);e.fillStyle=`rgb(${s}, ${Math.floor(s*.94)}, ${Math.floor(s*.84)})`,e.fillRect(i()*256,i()*256,2+i()*3,2+i()*2)}e.fillStyle="rgba(70,62,50,0.15)";for(let n=0;n<256;n+=12)e.fillRect(n,0,4,256);return De(t,1,1,!0)}function Qa(r){const t=le(128,128),e=t.getContext("2d");e.fillStyle="#f8fafc",e.fillRect(0,0,128,128),e.fillStyle="#dc2626",e.fillRect(0,0,128,18),e.fillRect(0,110,128,18),e.fillStyle="#0f172a",e.font='700 58px "Chakra Petch", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(r,64,66);const i=new We(t);return i.colorSpace=Ee,i}function Zx(){const t=le(256,256),e=t.getContext("2d"),i=e.createImageData(256,256),n=Ie(99173);for(let s=0;s<256*256;s++){const a=s*4,o=n()>.72,l=o?(n()-.5)*46:(n()-.5)*8,c=o?(n()-.5)*46:(n()-.5)*8;i.data[a]=Math.max(0,Math.min(255,Math.round(128+l))),i.data[a+1]=Math.max(0,Math.min(255,Math.round(128+c))),i.data[a+2]=248,i.data[a+3]=255}return e.putImageData(i,0,0),De(t,8,8,!1)}function $x(){const e=le(256,512),i=e.getContext("2d"),n=i.createImageData(256,512);for(let a=0;a<512;a++)for(let o=0;o<256;o++){const l=(a*256+o)*4,c=o/256,h=a/512,u=ci(c*3.8+2.1,h*7.2+1.3,4),d=ci(c*9+7.4,h*15+5.1,3),p=Math.exp(-Math.pow((c-.32)/.16,2))*.35+Math.exp(-Math.pow((c-.68)/.16,2))*.35,m=Math.min(1,Math.min(c,1-c)*9),v=Math.max(0,Math.min(1,(u*.7+d*.3+p-.12)*m)),f=Math.round(v*255);n.data[l]=f,n.data[l+1]=f,n.data[l+2]=f,n.data[l+3]=255}i.putImageData(n,0,0);const s=new We(e);return s.wrapS=Fi,s.wrapT=rs,s.repeat.set(1,3),s.colorSpace=Ni,s}function Jx(r="glass",t=101){const n=le(512,512),s=le(512,512),a=le(512,512),o=n.getContext("2d"),l=s.getContext("2d"),c=a.getContext("2d"),h=Ie(t),u={glass:{frame:"#2a3441",spandrel:"#1b2634",glassBase:[38,62,86],litRate:.36,cols:8,rows:12},warm:{frame:"#7d7265",spandrel:"#695d51",glassBase:[44,58,72],litRate:.42,cols:6,rows:10},concrete:{frame:"#5b626c",spandrel:"#4b515a",glassBase:[32,46,62],litRate:.3,cols:8,rows:10},dark:{frame:"#161b24",spandrel:"#0f141c",glassBase:[24,38,56],litRate:.45,cols:10,rows:14}},d=u[r]||u.glass;o.fillStyle=d.frame,o.fillRect(0,0,512,512),l.fillStyle="#d4d4d4",l.fillRect(0,0,512,512),c.fillStyle="#000000",c.fillRect(0,0,512,512);const p=512/d.cols,m=512/d.rows,v=["#ffdfa0","#ffd089","#fff1d0","#cde8ff","#a8dbff"];for(let f=0;f<d.rows;f++){o.fillStyle=d.spandrel,o.fillRect(0,f*m,512,m*.24),l.fillStyle="#a8a8a8",l.fillRect(0,f*m,512,m*.24),h()>.65&&(o.fillStyle="rgba(10,14,18,0.12)",o.fillRect(0,f*m+m*.24,512,4));const x=h()>.45?.18:-.1;for(let _=0;_<d.cols;_++){const y=_*p+p*.1,M=f*m+m*.26,T=p*.8,b=m*.66,g=(h()-.5)*18,S=`rgb(${Math.max(10,d.glassBase[0]+g)},${Math.max(14,d.glassBase[1]+g)},${Math.max(20,d.glassBase[2]+g)})`;if(o.fillStyle=S,o.fillRect(y,M,T,b),l.fillStyle="#1f1f1f",l.fillRect(y,M,T,b),h()>.68&&(o.fillStyle="rgba(195,205,218,0.18)",o.fillRect(y,M,T,b*(.25+h()*.35))),h()<d.litRate+x){const C=v[Math.floor(h()*v.length)];c.globalAlpha=.55+h()*.45,c.fillStyle=C,c.fillRect(y+2,M+2,T-4,b-4),c.fillStyle="rgba(0,0,0,0.28)",c.fillRect(y+2,M+b*.58,T-4,b*.4),c.globalAlpha=1}o.fillStyle="rgba(255,255,255,0.06)",o.fillRect(y,M,T*.32,b)}}return{map:De(n,1,1,!0),roughnessMap:De(s,1,1,!1),emissiveMap:De(a,1,1,!0)}}function Mu(){const t=le(512,512),e=le(512,512),i=t.getContext("2d"),n=e.getContext("2d"),s=Ie(4429);i.fillStyle="#9aa0a8",i.fillRect(0,0,512,512),n.fillStyle="#808080",n.fillRect(0,0,512,512);const a=4,o=512/a;for(let l=0;l<a;l++)for(let c=0;c<a;c++){const h=132+Math.floor((s()-.5)*24);i.fillStyle=`rgb(${h},${h+2},${h+5})`,i.fillRect(c*o+3,l*o+3,o-6,o-6),n.fillStyle="#c8c8c8",n.fillRect(c*o+3,l*o+3,o-6,o-6),i.strokeStyle="#5c626b",i.lineWidth=4,i.strokeRect(c*o+1,l*o+1,o-2,o-2),n.strokeStyle="#202020",n.lineWidth=4,n.strokeRect(c*o+1,l*o+1,o-2,o-2)}for(let l=0;l<6500;l++){const c=s()*512,h=s()*512;i.fillStyle=s()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",i.fillRect(c,h,2,2)}return{map:De(t,1,1,!0),bumpMap:De(e,1,1,!1)}}function Qx(){const t=le(512,512),e=t.getContext("2d"),i=Ie(7712);e.fillStyle="#bfc5cd",e.fillRect(0,0,512,512);for(let n=0;n<512;n+=64){const s=176+Math.floor((i()-.5)*18);e.fillStyle=`rgb(${s},${s+3},${s+7})`,e.fillRect(0,n+2,512,60),e.fillStyle="rgba(40,46,54,0.34)",e.fillRect(0,n,512,3)}for(let n=0;n<512;n+=128){e.fillStyle="rgba(40,46,54,0.28)",e.fillRect(n,0,3,512),e.fillStyle="rgba(30,34,40,0.45)";for(let s=32;s<512;s+=64)e.beginPath(),e.arc(n+18,s,2.5,0,Math.PI*2),e.arc(n+110,s,2.5,0,Math.PI*2),e.fill()}for(let n=0;n<4e3;n++)e.fillStyle=i()>.5?"rgba(255,255,255,0.04)":"rgba(0,0,0,0.05)",e.fillRect(i()*512,i()*512,2,2);return De(t,3,2,!0)}function Fs(r=["APEX GT","ROUND 07","LIVE 342 KM/H"],t="#38bdf8"){const n=le(512,256),s=n.getContext("2d");s.fillStyle="#070b12",s.fillRect(0,0,512,256),s.strokeStyle=t,s.lineWidth=8,s.strokeRect(10,10,492,236),s.fillStyle="#f8fafc",s.font='italic 700 62px "Chakra Petch", sans-serif',s.textAlign="center",s.fillText(r[0],512/2,92),s.fillStyle=t,s.font='700 34px "Chakra Petch", sans-serif',s.fillText(r[1],512/2,148),s.fillStyle="#cbd5e1",s.font='600 28px "Chakra Petch", sans-serif',s.fillText(r[2],512/2,200);const a=new We(n);return a.colorSpace=Ee,a}function jx(){const t=le(256,256),e=t.getContext("2d"),i=Ie(61907);e.fillStyle="#000000",e.fillRect(0,0,256,256);const n=(a,o,l,c,h)=>{if(h<=0||c<6)return;const u=a+Math.cos(l)*c,d=o+Math.sin(l)*c;e.strokeStyle=h>2?"#ffd166":"#ff6b2b",e.lineWidth=h*1.4,e.lineCap="round",e.beginPath(),e.moveTo(a,o),e.lineTo(u,d),e.stroke(),n(u,d,l+(i()-.5)*.9,c*(.68+i()*.22),h-1),i()>.45&&n(u,d,l+(i()>.5?.6:-.6),c*.55,h-1)};for(let a=0;a<6;a++)n(i()*256,i()*256,i()*Math.PI*2,28+i()*22,4);const s=new We(t);return s.colorSpace=Ee,s}function tv(r="RAMEN 24H",t="#ff4a6e"){const n=le(256,64),s=n.getContext("2d");s.fillStyle="#090b10",s.fillRect(0,0,256,64),s.strokeStyle=t,s.lineWidth=4,s.strokeRect(4,4,248,56),s.fillStyle=t,s.font='italic 700 32px "Chakra Petch", sans-serif',s.textAlign="center",s.textBaseline="middle",s.shadowColor=t,s.shadowBlur=14,s.fillText(r,256/2,64/2+2);const a=new We(n);return a.colorSpace=Ee,a}function Su(){const t=le(128,128),e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,2,128/2,128/2,128/2);i.addColorStop(0,"rgba(255, 224, 168, 0.92)"),i.addColorStop(.28,"rgba(255, 204, 132, 0.44)"),i.addColorStop(.62,"rgba(255, 180, 100, 0.12)"),i.addColorStop(1,"rgba(255, 170, 90, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const n=new We(t);return n.colorSpace=Ee,n}function ev(){const t=le(128,128),e=t.getContext("2d");e.fillStyle="#07080a",e.fillRect(0,0,128,128),e.strokeStyle="#252930",e.lineWidth=2.6;const i=8,n=Math.sqrt(3)*i;for(let s=-1;s<128/n+2;s++)for(let a=-1;a<128/(i*1.5)+2;a++){const o=a*i*1.5,l=s*n+(a%2===0?0:n/2);e.beginPath();for(let c=0;c<6;c++){const h=c/6*Math.PI*2,u=o+Math.cos(h)*i,d=l+Math.sin(h)*i;c===0?e.moveTo(u,d):e.lineTo(u,d)}e.closePath(),e.stroke()}return De(t,5,2,!0)}function iv(r="42YOJ805"){const i=le(256,128),n=i.getContext("2d");n.fillStyle="#eef2f6",n.fillRect(0,0,256,128),n.strokeStyle="#1e293b",n.lineWidth=8,n.strokeRect(4,4,248,120),n.fillStyle="#b91c1c",n.font="italic 700 22px Georgia, serif",n.textAlign="center",n.fillText("Apex Valley",256/2,32),n.fillStyle="#1e3a8a",n.font='700 46px "Chakra Petch", monospace',n.fillText(r,256/2,86),n.fillStyle="#2563eb",n.fillRect(16,16,20,14),n.fillStyle="#dc2626",n.fillRect(220,16,20,14);const s=new We(i);return s.colorSpace=Ee,s.anisotropy=8,s}function yu(){const t=le(256,256),e=le(256,256),i=t.getContext("2d"),n=e.getContext("2d"),s=i.createImageData(256,256),a=n.createImageData(256,256),o=Ie(41911);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const h=(l*256+c)*4,u=ci(c/256*18+1.2,l/256*3.8+4.1,4),d=(o()-.5)*.14,p=Math.max(0,Math.min(1,u+d)),m=38+p*54;s.data[h]=Math.round(m*1.18),s.data[h+1]=Math.round(m*.88),s.data[h+2]=Math.round(m*.64),s.data[h+3]=255;const v=Math.round(p*255);a.data[h]=v,a.data[h+1]=v,a.data[h+2]=v,a.data[h+3]=255}return i.putImageData(s,0,0),n.putImageData(a,0,0),{map:De(t,1,3,!0),bumpMap:De(e,1,3,!1)}}function nv(){const t=le(256,256),e=t.getContext("2d"),i=Ie(8423),n=256/2,s=256/2;e.clearRect(0,0,256,256);const a=11;for(let l=0;l<a;l++){const c=l/a*Math.PI*2+(i()-.5)*.25,h=84+i()*34;e.strokeStyle="#3b2b1e",e.lineWidth=5,e.beginPath(),e.moveTo(n,s),e.lineTo(n+Math.cos(c)*h*.72,s+Math.sin(c)*h*.72),e.stroke();const u=22;for(let d=2;d<u;d++){const p=d/u,m=n+Math.cos(c)*h*p,v=s+Math.sin(c)*h*p,f=(1-p*.55)*26;[-1,1].forEach(x=>{const _=c+x*(.65+(i()-.5)*.3),y=f*(.65+i()*.45),M=Math.round(48+p*56+i()*24),T=Math.round(24+p*32+i()*14),b=Math.round(22+p*18+i()*12);e.strokeStyle=`rgb(${T},${M},${b})`,e.lineWidth=4.2+(1-p)*2.5,e.lineCap="round",e.beginPath(),e.moveTo(m,v),e.lineTo(m+Math.cos(_)*y,v+Math.sin(_)*y),e.stroke()})}}for(let l=0;l<42;l++){const c=i()*Math.PI*2,h=i()*24;e.fillStyle=i()>.4?"#1e4226":"#2a5630",e.beginPath(),e.ellipse(n+Math.cos(c)*h,s+Math.sin(c)*h,9,5,c,0,Math.PI*2),e.fill()}const o=new We(t);return o.colorSpace=Ee,o.anisotropy=4,o}function sv(){const t=le(256,256),e=t.getContext("2d"),i=Ie(31921),n=256/2,s=256/2;e.clearRect(0,0,256,256);const a=["#1f4a28","#2a5e32","#357038","#437e3c","#25532c","#538942"];for(let l=0;l<165;l++){const c=i()*Math.PI*2,h=Math.pow(i(),.72)*96,u=n+Math.cos(c)*h,d=s+Math.sin(c)*h,p=11+i()*14,m=7+i()*9,v=a[Math.floor(i()*a.length)];e.fillStyle=v,e.beginPath(),e.ellipse(u,d,p,m,i()*Math.PI,0,Math.PI*2),e.fill()}const o=new We(t);return o.colorSpace=Ee,o.anisotropy=4,o}function rv(){const e=le(256,256),i=e.getContext("2d");i.fillStyle="#181a1e",i.fillRect(0,0,256,256),i.fillStyle="#090a0d",[54,108,148,202].forEach(n=>{i.fillRect(n,0,12,256)}),i.strokeStyle="#0c0d10",i.lineWidth=4;for(let n=0;n<256;n+=24)i.beginPath(),i.moveTo(0,n),i.lineTo(48,n+12),i.moveTo(256,n),i.lineTo(208,n+12),i.stroke();return De(e,1,3,!0)}function av(){const e=le(512,512),i=le(512,512),n=le(512,512),s=e.getContext("2d"),a=i.getContext("2d"),o=n.getContext("2d"),l=s.createImageData(512,512),c=a.createImageData(512,512),h=o.createImageData(512,512),u=Ie(90821);for(let d=0;d<512;d++)for(let p=0;p<512;p++){const m=(d*512+p)*4,v=p/512,f=Math.sin(d/512*Math.PI*2)*2.2+8,x=Math.cos(d/512*Math.PI*2)*2.2+8,_=ci(v*5.5+x*.45,f*.45,4),y=u(),M=Math.exp(-Math.pow((v-.3)/.085,2)),T=Math.exp(-Math.pow((v-.7)/.085,2)),b=Math.exp(-Math.pow((v-.5)/.12,2))*.42,g=Math.min(1,M+T+b),S=Math.max(0,Math.min(1,(g*.75+_*.65-.52)*2.4)),C=Math.min(v,1-v),E=Math.max(0,1-C/.16);let L=82+_*36+E*38-g*26-S*28+(y-.5)*22,I=58+_*26+E*28-g*19-S*22+(y-.5)*18,P=36+_*16+E*18-g*12-S*14+(y-.5)*12;y>.985&&(L+=48,I+=44,P+=38),l.data[m]=Math.max(18,Math.min(190,Math.round(L))),l.data[m+1]=Math.max(14,Math.min(160,Math.round(I))),l.data[m+2]=Math.max(10,Math.min(130,Math.round(P))),l.data[m+3]=255;const z=Math.max(24,Math.min(245,198+E*42-g*62-S*128+(y-.5)*26));c.data[m]=z,c.data[m+1]=z,c.data[m+2]=z,c.data[m+3]=255;const k=Math.max(0,Math.min(255,Math.round(148-g*86+(_-.5)*58+(y-.5)*44)));h.data[m]=k,h.data[m+1]=k,h.data[m+2]=k,h.data[m+3]=255}return s.putImageData(l,0,0),a.putImageData(c,0,0),o.putImageData(h,0,0),{map:De(e,1,1,!0),roughnessMap:De(i,1,1,!1),bumpMap:De(n,1,1,!1)}}function uh(){const t=le(128,128),e=t.getContext("2d"),i=Ie(3197);e.fillStyle="#5a422b",e.fillRect(0,0,128,128);for(let n=0;n<6;n++)e.fillStyle=n%2===0?"#6b4f34":"#4a3522",e.fillRect(0,n*(128/6),128,128/6-2);for(let n=0;n<1200;n++){const s=45+Math.floor(i()*55);e.fillStyle=`rgba(${s}, ${Math.floor(s*.72)}, ${Math.floor(s*.45)}, 0.4)`,e.fillRect(i()*128,i()*128,3,2)}return De(t,1,1,!0)}class Ys extends U{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const i=this,n=e.color!==void 0?new Et(e.color):new Et(8355711),s=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Ys.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Xi,u=new D,d=new D,p=new D,m=new ge,v=new D(0,0,-1),f=new Ae,x=new D,_=new D,y=new Ae,M=new ge,T=new ei(s,a,{samples:c,type:je}),b=new ri({name:l.name!==void 0?l.name:"unspecified",uniforms:hn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=T.texture,b.uniforms.color.value=n,b.uniforms.textureMatrix.value=M,this.material=b,this.onBeforeRender=function(g,S,C){const E=this.getReflectionCamera(C);if(d.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(C.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),x.subVectors(d,p),x.dot(u)>0===!0&&this.forceUpdate===!1)return;x.reflect(u).negate(),x.add(d),m.extractRotation(C.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(p),_.subVectors(d,v),_.reflect(u).negate(),_.add(d),E.position.copy(x),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(u),E.lookAt(_),E.far=C.far,E.updateMatrixWorld(),E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(E.matrixWorldInverse),f.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const I=E.projectionMatrix;E.isOrthographicCamera?(y.x=(Math.sign(f.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(f.y)+I.elements[9])/I.elements[5],y.z=-C.far,y.w=1):(y.x=(Math.sign(f.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(f.y)+I.elements[9])/I.elements[5],y.z=-1,y.w=(1+I.elements[10])/I.elements[14]),f.multiplyScalar(2/f.dot(y)),I.elements[2]=f.x,I.elements[6]=f.y,E.isOrthographicCamera?(I.elements[10]=f.z-o,I.elements[14]=f.w-1):(I.elements[10]=f.z+1-o,I.elements[14]=f.w),i.visible=!1;const P=g.getRenderTarget(),z=g.xr.enabled,k=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(T),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(S,E),g.xr.enabled=z,g.shadowMap.autoUpdate=k,g.setRenderTarget(P);const V=C.viewport;V!==void 0&&g.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),i.material.dispose()},this.getReflectionCamera=function(g){let S=this._reflectionCameras.get(g);return S===void 0&&(S=g.clone(),this._reflectionCameras.set(g,S)),S}}}Ys.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const on={name:"WetAsphaltReflectorShader",uniforms:{color:{value:new Et(10269385)},tDiffuse:{value:null},textureMatrix:{value:new ge},tWetMask:{value:null},uStrength:{value:.62},uTime:{value:0},uIsWater:{value:0}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;

    void main() {
      vUv = uv;
      vUvProj = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tWetMask;
    uniform float uStrength;
    uniform float uTime;
    uniform float uIsWater;

    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    void main() {
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndotv = max(viewDir.y, 0.02);

      // Schlick Fresnel grazing angle curve — reflections bloom smoothly toward horizon
      float fresnel = mix(0.18, 1.0, pow(1.0 - ndotv, 3.2));

      vec4 projUv = vUvProj;
      float alpha = uStrength;

      if (uIsWater > 0.5) {
        // Gentle alpine lake wind ripples
        float r1 = noise(vWorldPos.xz * 0.14 + vec2(uTime * 0.25, uTime * 0.12)) - 0.5;
        float r2 = noise(vWorldPos.xz * 0.31 - vec2(uTime * 0.18, uTime * 0.22)) - 0.5;
        projUv.x += (r1 * 0.12 + r2 * 0.06) * projUv.w * 0.08;
        projUv.y += (r2 * 0.12 - r1 * 0.06) * projUv.w * 0.08;

        vec4 refl = texture2DProj(tDiffuse, projUv);
        vec3 deepWater = vec3(0.04, 0.13, 0.22) * color;
        vec3 outCol = mix(deepWater, refl.rgb * color, clamp(fresnel * 1.15, 0.28, 0.94));
        gl_FragColor = vec4(outCol, 0.96);
      } else {
        // Wet-asphalt planar reflections masked by organic damp/puddle zones
        float mask = texture2D(tWetMask, vec2(vUv.x, vUv.y * 3.0)).r;
        float puddle = smoothstep(0.16, 0.78, mask);

        // Micro-asphalt aggregate ripple blur approximation (5-tap soft glossy reflection)
        float n = (noise(vWorldPos.xz * 2.4) - 0.5) * 0.004 * (1.0 - puddle * 0.6);
        vec2 blurOff = vec2(0.0022, 0.0048) * (1.0 - puddle * 0.55) * projUv.w;

        vec4 p0 = projUv; p0.xy += n * projUv.w;
        vec3 refl = texture2DProj(tDiffuse, p0).rgb * 0.44;
        refl += texture2DProj(tDiffuse, p0 + vec4( blurOff.x, 0.0, 0.0, 0.0)).rgb * 0.14;
        refl += texture2DProj(tDiffuse, p0 + vec4(-blurOff.x, 0.0, 0.0, 0.0)).rgb * 0.14;
        refl += texture2DProj(tDiffuse, p0 + vec4(0.0,  blurOff.y, 0.0, 0.0)).rgb * 0.14;
        refl += texture2DProj(tDiffuse, p0 + vec4(0.0, -blurOff.y, 0.0, 0.0)).rgb * 0.14;

        // Soft longitudinal fade at start/end of planar straight strip
        float endFade = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
        float sideFade = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);

        alpha = clamp(fresnel * (0.28 + puddle * 0.72) * uStrength * endFade * sideFade, 0.0, 0.78);
        gl_FragColor = vec4(refl * color, alpha);
      }
    }
  `};function ov(r,t,e={}){const i=new he(r,t),n=$x(),s={name:on.name,uniforms:hn.clone(on.uniforms),vertexShader:on.vertexShader,fragmentShader:on.fragmentShader};s.uniforms.tWetMask.value=n,s.uniforms.uStrength.value=e.strength??.62,s.uniforms.uIsWater.value=0;const a=new Ys(i,{clipBias:.004,textureWidth:e.textureWidth??768,textureHeight:e.textureHeight??768,color:e.color??12570848,shader:s,multisample:0});return a.rotation.x=-Math.PI/2,a.material.transparent=!0,a.material.depthWrite=!1,a.material.polygonOffset=!0,a.material.polygonOffsetFactor=-2,a.renderOrder=2,a}function lv(r,t={}){const e=new cs(r,48),i={name:on.name,uniforms:hn.clone(on.uniforms),vertexShader:on.vertexShader,fragmentShader:on.fragmentShader};i.uniforms.uStrength.value=1,i.uniforms.uIsWater.value=1;const n=new Ys(e,{clipBias:.003,textureWidth:t.textureWidth??512,textureHeight:t.textureHeight??512,color:t.color??10404062,shader:i,multisample:0});return n.rotation.x=-Math.PI/2,n}class dh{constructor(t,e=null){this.rootScene=t,this.scene=new ue,this.rootScene.add(this.scene),this.circuit=e||wi[0],this.isMud=this.circuit.surface==="mud",this.samples=Dr.samples,this.roadHalfWidth=Dr.roadHalfWidth,this.curbWidth=Dr.curbWidth,this.barrierOffset=Dr.barrierOffset,this.points=[],this.tangents=[],this.rights=[],this.ups=[],this.curvatures=[],this.arcLengths=[],this.totalLength=0,this.bounds={minX:1/0,maxX:-1/0,minZ:1/0,maxZ:-1/0},this.floodlightMats=[],this.neonStripMats=[],this.startLightMeshes=[],this.racingLineMesh=null,this.waterMesh=null,this.roadReflector=null,this.lakeReflector=null,this._buildSpline(),this._buildRoad(),this._buildCurbsAndRunoff(),this._buildGuardrailsAndTireWalls(),this._buildStartFinishGantryAndGrid(),this._buildTerrainAndWater(),this._buildMountains(),this._buildGrandstandsAndPitWall(),this._buildTreesAndScenery(),this._buildFloodlightsAndBoards(),this._buildNeonArchitecture(),this._buildPlanarReflections(),this._buildRacingLine()}_buildSpline(){const t=this.circuit?.scale??1.22,i=(this.circuit?.raw??wi[0].raw).map(([l,c,h])=>new D(l*t,c,h*t));this.curve=new wl(i,!0,"catmullrom",.46);const n=this.samples,s=new D(0,1,0);for(let l=0;l<n;l++){const c=l/n,h=this.curve.getPointAt(c),u=this.curve.getTangentAt(c).normalize(),d=new D().crossVectors(u,s).normalize(),p=new D().crossVectors(d,u).normalize();this.points.push(h),this.tangents.push(u),this.rights.push(d),this.ups.push(p),h.x<this.bounds.minX&&(this.bounds.minX=h.x),h.x>this.bounds.maxX&&(this.bounds.maxX=h.x),h.z<this.bounds.minZ&&(this.bounds.minZ=h.z),h.z>this.bounds.maxZ&&(this.bounds.maxZ=h.z)}let a=0;this.arcLengths.push(0);for(let l=1;l<=n;l++){const c=this.points[l-1],h=this.points[l%n];a+=c.distanceTo(h),l<n&&this.arcLengths.push(a)}this.totalLength=a;for(let l=0;l<n;l++){const c=this.tangents[bi(l-2,n)],h=this.tangents[bi(l+2,n)],d=new D().subVectors(h,c).dot(this.rights[l]),p=this.totalLength/n*4;this.curvatures.push(d/Math.max(p,1))}this.startIndex=0;let o=1/0;for(let l=0;l<n;l++){const c=this.points[l];if(c.x<0){const h=Math.abs(c.z);h<o&&(o=h,this.startIndex=l)}}}_buildRibbonGeometry(t,e,i=0,n=.055){const s=this.samples,a=new Float32Array((s+1)*2*3),o=new Float32Array((s+1)*2*2),l=[];for(let h=0;h<=s;h++){const u=h%s,d=this.points[u],p=this.rights[u],m=h===s?this.totalLength:this.arcLengths[u],v=d.x+p.x*t,f=d.y+i,x=d.z+p.z*t,_=d.x+p.x*e,y=d.y+i,M=d.z+p.z*e,T=h*2;if(a[T*3]=v,a[T*3+1]=f,a[T*3+2]=x,o[T*2]=0,o[T*2+1]=m*n,a[(T+1)*3]=_,a[(T+1)*3+1]=y,a[(T+1)*3+2]=M,o[(T+1)*2]=1,o[(T+1)*2+1]=m*n,h<s){const b=T,g=T+1,S=T+2,C=T+3;l.push(b,g,S,g,C,S)}}const c=new be;return c.setAttribute("position",new Be(a,3)),c.setAttribute("uv",new Be(o,2)),c.setIndex(l),c.computeVertexNormals(),c}_buildRoad(){const t=this.isMud?av():_u(),e=this._buildRibbonGeometry(-this.roadHalfWidth,this.roadHalfWidth,.08,.048),i=new ut({map:t.map,roughnessMap:t.roughnessMap,bumpMap:t.bumpMap,bumpScale:this.isMud?.16:.045,roughness:this.isMud?.76:.88,metalness:this.isMud?.08:.06}),n=new U(e,i);n.receiveShadow=!0,this.scene.add(n);const s=this._buildRibbonGeometry(-(this.roadHalfWidth+.6),this.roadHalfWidth+.6,.03,.04),a=new ut({color:this.isMud?3877404:2500652,roughness:.96,metalness:.02}),o=new U(s,a);o.receiveShadow=!0,this.scene.add(o)}_buildCurbsAndRunoff(){const t=this.isMud?uh():Hx(),e=this.isMud?uh():Kx(),i=new ut({map:e,color:this.isMud?7032888:16777215,roughness:.98,metalness:0}),n=new U(this._buildRibbonGeometry(-(this.barrierOffset+.8),-this.roadHalfWidth,-.02,.085),i);n.receiveShadow=!0,this.scene.add(n);const s=new U(this._buildRibbonGeometry(this.roadHalfWidth,this.barrierOffset+.8,-.02,.085),i);s.receiveShadow=!0,this.scene.add(s);const a=new ut({map:t,roughness:.72,metalness:.04}),o=this.samples,l=c=>{const h=new Uint8Array(o);for(let M=0;M<o;M++){const T=this.curvatures[M],b=Math.abs(T),g=T>0&&c>0||T<0&&c<0;(g&&b>.0042||!g&&b>.0075)&&(h[M]=1)}const u=new Uint8Array(o);for(let M=0;M<o;M++){let T=!1;for(let b=-3;b<=3;b++)if(h[bi(M+b,o)]){T=!0;break}u[M]=T?1:0}const d=[],p=[],m=[];let v=0;const f=c*(this.roadHalfWidth-.15),x=c*(this.roadHalfWidth+this.curbWidth);for(let M=0;M<o;M++){if(!u[M])continue;const T=(M+1)%o,b=this.points[M],g=this.rights[M],S=this.points[T],C=this.rights[T],E=this.arcLengths[M]*.14,L=(M+1===o?this.totalLength:this.arcLengths[T])*.14,I=Math.min(f,x),P=Math.max(f,x),z=c>0?.095:.16,k=c>0?.16:.095;d.push(b.x+g.x*I,b.y+z,b.z+g.z*I,b.x+g.x*P,b.y+k,b.z+g.z*P,S.x+C.x*I,S.y+z,S.z+C.z*I,S.x+C.x*P,S.y+k,S.z+C.z*P),p.push(0,E,1,E,0,L,1,L),m.push(v,v+1,v+2,v+1,v+3,v+2),v+=4}if(d.length===0)return;const _=new be;_.setAttribute("position",new oe(d,3)),_.setAttribute("uv",new oe(p,2)),_.setIndex(m),_.computeVertexNormals();const y=new U(_,a);y.receiveShadow=!0,y.castShadow=!0,this.scene.add(y)};l(-1),l(1)}_buildGuardrailsAndTireWalls(){const t=this.samples,e=Xx(),i=new ut({map:e,metalness:.72,roughness:.34,side:qe}),n=new st(.18,1.35,.18),s=new ut({color:4937059,metalness:.65,roughness:.5}),a=u=>{const d=new Float32Array((t+1)*2*3),p=new Float32Array((t+1)*2*2),m=[],v=u*this.barrierOffset;for(let b=0;b<=t;b++){const g=b%t,S=this.points[g],C=this.rights[g],E=b===t?this.totalLength:this.arcLengths[g],L=S.x+C.x*v,I=S.z+C.z*v,P=b*2;if(d[P*3]=L,d[P*3+1]=S.y+.18,d[P*3+2]=I,p[P*2]=E*.16,p[P*2+1]=0,d[(P+1)*3]=L,d[(P+1)*3+1]=S.y+1.18,d[(P+1)*3+2]=I,p[(P+1)*2]=E*.16,p[(P+1)*2+1]=1,b<t){const z=P,k=P+1,V=P+2,G=P+3;m.push(z,V,k,k,V,G)}}const f=new be;f.setAttribute("position",new Be(d,3)),f.setAttribute("uv",new Be(p,2)),f.setIndex(m),f.computeVertexNormals();const x=new U(f,i);x.castShadow=!0,x.receiveShadow=!0,this.scene.add(x);const _=Math.floor(t/2),y=new oi(n,s,_);y.castShadow=!0;const M=new Pe;let T=0;for(let b=0;b<t&&T<_;b+=2){const g=this.points[b],S=this.rights[b];M.position.set(g.x+S.x*(v+u*.12),g.y+.55,g.z+S.z*(v+u*.12)),M.rotation.set(0,Math.atan2(this.tangents[b].x,this.tangents[b].z),0),M.updateMatrix(),y.setMatrixAt(T++,M.matrix)}y.instanceMatrix.needsUpdate=!0,this.scene.add(y)};a(-1),a(1);const o=new Me(.46,.46,.42,12),l=new ut({color:1447965,roughness:.92,metalness:.05}),c=[],h=new Pe;for(let u=0;u<t;u++){const d=this.curvatures[u];if(Math.abs(d)>.0082){const p=d>0?-1:1,m=this.points[u],v=this.rights[u],f=p*(this.barrierOffset-.72);for(let x=0;x<2;x++)h.position.set(m.x+v.x*f,m.y+.25+x*.44,m.z+v.z*f),h.rotation.set(0,u*.3,0),h.updateMatrix(),c.push(h.matrix.clone())}}if(c.length>0){const u=new oi(o,l,c.length);u.castShadow=!0,u.receiveShadow=!0,c.forEach((d,p)=>u.setMatrixAt(p,d)),u.instanceMatrix.needsUpdate=!0,this.scene.add(u)}}_buildStartFinishGantryAndGrid(){const t=this.startIndex,e=this.points[t],i=this.tangents[t];this.rights[t];const n=Math.atan2(i.x,i.z),s=new ue;s.position.set(e.x,e.y,e.z),s.rotation.y=n,this.scene.add(s);const a=qx(),o=new U(new he(this.roadHalfWidth*1.94,3.8),new ut({map:a,roughness:.78,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2}));o.rotation.x=-Math.PI/2,o.position.y=.095,o.receiveShadow=!0,s.add(o);const l=new me({color:15857145,side:qe});for(let T=0;T<6;T++){const b=Math.floor(T/2),g=T%2===0?-1:1,S=g*3.1,C=-(10+b*11+g*2.1),E=new U(new he(2.8,.22),l);E.rotation.x=-Math.PI/2,E.position.set(S,.098,C+2.4),s.add(E);const L=new U(new he(.22,1.5),l);L.rotation.x=-Math.PI/2,L.position.set(S-1.3,.098,C+1.65),s.add(L);const I=new U(new he(.22,1.5),l);I.rotation.x=-Math.PI/2,I.position.set(S+1.3,.098,C+1.65),s.add(I)}const c=new ut({color:2040878,metalness:.78,roughness:.34}),h=this.barrierOffset*2+2,u=new st(1.1,11.2,1.4),d=new U(u,c);d.position.set(-h/2,5.4,0),d.castShadow=!0,s.add(d);const p=new U(u,c);p.position.set(h/2,5.4,0),p.castShadow=!0,s.add(p);const m=new st(h+1.6,2.35,1.5),v=this.isMud?Ja("MUDSTONE","RALLYCROSS STAGE","#271a0f","#f59e0b"):Ja("APEX GT","GRAND PRIX CIRCUIT","#0e1218","#ff4a2e"),f=new ut({map:v,roughness:.42,metalness:.25}),x=new U(m,[c,c,c,c,f,f]);x.position.set(0,9.6,0),x.castShadow=!0,s.add(x);const _=new U(new st(6.8,.95,.65),c);_.position.set(0,7.85,-.45),s.add(_);for(let T=0;T<5;T++){const b=new ut({color:2756624,emissive:0,emissiveIntensity:0,roughness:.2}),g=new U(new Ri(.28,12,12),b);g.position.set((T-2)*1.25,7.85,-.78),s.add(g),this.startLightMeshes.push(b)}const y=[Math.floor(this.samples*.34),Math.floor(this.samples*.72)],M=[["VELOCE","PERFORMANCE TIRES","#111827","#38bdf8"],["AERO LAB","CARBON SERIES","#18181b","#facc15"]];y.forEach((T,b)=>{const g=this.points[T],S=this.tangents[T],C=new ue;C.position.set(g.x,g.y,g.z),C.rotation.y=Math.atan2(S.x,S.z);const E=this.barrierOffset*2+1.6,L=new U(new st(.9,9.8,1.1),c);L.position.set(-E/2,4.7,0),L.castShadow=!0,C.add(L);const I=L.clone();I.position.x=E/2,C.add(I);const P=new ut({map:Ja(...M[b]),roughness:.45,metalness:.2}),z=new U(new st(E+1.2,2,1.1),[c,c,c,c,P,P]);z.position.set(0,8.8,0),z.castShadow=!0,C.add(z),this.scene.add(C)})}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())}),this.rootScene.remove(this.scene)}setStartLights(t,e=!1){this.startLightMeshes.forEach((i,n)=>{e?(i.color.setHex(1108076),i.emissive.setHex(1108076),i.emissiveIntensity=2.6):n<t?(i.color.setHex(16720401),i.emissive.setHex(16720401),i.emissiveIntensity=2.8):(i.color.setHex(2756624),i.emissive.setHex(0),i.emissiveIntensity=0)})}_nearestTrackInfo(t,e,i=2){let n=1/0,s=0;for(let a=0;a<this.samples;a+=i){const o=this.points[a],l=t-o.x,c=e-o.z,h=l*l+c*c;h<n&&(n=h,s=a)}return{index:s,dist:Math.sqrt(n),point:this.points[s]}}_buildTerrainAndWater(){const t=Vx(),e=1280,i=128,n=new he(e,e,i,i);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let l=0;l<s.count;l++){const c=s.getX(l),h=s.getZ(l),u=this._nearestTrackInfo(c,h,2),d=u.point.y,p=u.dist,m=(ci(c*.0036+10,h*.0036+4,4)-.35)*34+Math.pow(Ki(320,620,Math.hypot(c,h)),1.6)*85,v=Math.hypot((c-42)*1.15,(h-15)*.9),f=(1-Ki(45,130,v))*10.5,x=Ki(this.barrierOffset+2,this.barrierOffset+38,p),_=d-.32,y=m-f,M=_*(1-x)+Math.max(y,-6)*x;s.setY(l,p<this.barrierOffset+3?d-.34:M)}n.computeVertexNormals();const a=new ut({map:t.map,bumpMap:t.bumpMap,bumpScale:.25,roughness:.94,metalness:0}),o=new U(n,a);o.receiveShadow=!0,this.scene.add(o),this.lakeReflector=lv(118,{textureWidth:384,textureHeight:384,color:10667750}),this.lakeReflector.position.set(42,-1.65,15),this.waterMesh=this.lakeReflector,this.scene.add(this.lakeReflector)}_buildMountains(){const e=Ie(8831),i=new ut({color:6055536,roughness:.92,metalness:.02,flatShading:!0}),n=new ut({color:14476525,roughness:.8,metalness:0,flatShading:!0});for(let s=0;s<36;s++){const a=s/36*Math.PI*2+(e()-.5)*.08,o=540+e()*190,l=85+e()*95,c=110+e()*145,h=new ss(l,c,7+Math.floor(e()*3)),u=new U(h,i);if(u.position.set(Math.cos(a)*o,c*.42-12,Math.sin(a)*o),u.rotation.y=e()*Math.PI,u.scale.set(1+e()*.5,1,.8+e()*.5),this.scene.add(u),c>165){const d=new ss(l*.36,c*.34,7),p=new U(d,n);p.position.set(u.position.x,u.position.y+c*.34,u.position.z),p.rotation.y=u.rotation.y,p.scale.copy(u.scale),this.scene.add(p)}}}_buildGrandstandsAndPitWall(){const t=this.startIndex,e=this.points[t],i=this.tangents[t],n=Math.atan2(i.x,i.z),s=Qx(),a=new ut({map:s,color:13686494,roughness:.78,metalness:.08}),o=new ut({color:2106928,roughness:.38,metalness:.78}),l=new Ui({color:1451581,roughness:.08,metalness:.62,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.4}),c=new ut({color:14870768,roughness:.32,metalness:.34}),h=new ue;h.position.set(e.x,e.y,e.z),h.rotation.y=n,this.scene.add(h);const u=-(this.barrierOffset+12),d=115;for(let I=0;I<6;I++){const P=new U(new st(2.6,1.1+I*.9,d),a);P.position.set(u-I*2.1,(1.1+I*.9)*.5,0),P.castShadow=!0,P.receiveShadow=!0,h.add(P)}const p=new U(new st(20,.75,d+6),c);p.position.set(u-5.5,13.8,0),p.rotation.z=.09,p.castShadow=!0,h.add(p);for(let I=-d/2+6;I<=d/2-6;I+=18){const P=new U(new st(.65,13.2,.65),o);P.position.set(u-11.8,6.6,I),P.castShadow=!0,h.add(P)}const m=new st(.55,.85,.55),v=new ut({roughness:.9}),f=Ie(31415),x=[15680580,3900150,16317180,16436245,1096065,16347926,1976635],_=480,y=new oi(m,v,_),M=new Pe,T=new Et;for(let I=0;I<_;I++){const P=Math.floor(f()*6),z=(f()-.5)*(d-6);M.position.set(u-P*2.1+(f()-.5)*.7,1.55+P*.9,z),M.rotation.y=Math.PI/2,M.updateMatrix(),y.setMatrixAt(I,M.matrix),T.setHex(x[Math.floor(f()*x.length)]),y.setColorAt(I,T)}y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),h.add(y);const b=this.barrierOffset+10.5,g=new U(new st(11.5,6.2,92),a);g.position.set(b,3.1,-6),g.castShadow=!0,g.receiveShadow=!0,h.add(g);const S=new U(new st(11.8,3.6,86),l);S.position.set(b,8,-6),S.castShadow=!0,h.add(S);const C=new ut({color:15659767,emissive:16767392,emissiveIntensity:.35,roughness:.45});this.garageBayMat=C;for(let I=-44;I<=32;I+=11){const P=new U(new he(7.2,3.4),C);P.rotation.y=-Math.PI/2,P.position.set(b-5.8,1.85,I),h.add(P)}const E=new U(new st(8.5,16,12),a);E.position.set(b+1.5,8,44),E.castShadow=!0,h.add(E);const L=new U(new st(9,4.2,12.6),l);L.position.set(b+1.5,16.5,44),h.add(L)}_buildTreesAndScenery(){const t=Ie(6021),e=460,i=yu(),n=nv(),s=new Me(.14,.42,13.5,7),a=new ut({map:i.map,bumpMap:i.bumpMap,bumpScale:.14,roughness:.96,metalness:0}),o=new ss(4.2,1.55,10,1,!0),l=new ut({map:n,alphaTest:.34,side:qe,roughness:.86,metalness:0}),c=5,h=new oi(s,a,e),u=new oi(o,l,e*c);h.castShadow=!0,u.castShadow=!0,u.receiveShadow=!0;const d=new Pe,p=new Et,m=[9611410,10663576,8822410,11582876,8164992];let v=0,f=0,x=0;for(;v<e&&x<3800;){x++;const _=(t()-.5)*960,y=(t()-.5)*960;if(Math.hypot((_-42)*1.15,(y-15)*.9)<118)continue;const M=this._nearestTrackInfo(_,y,3);if(M.dist<this.barrierOffset+13||_<-110&&_>-235&&Math.abs(y)<88||_>-308&&_<-202&&y>-190&&y<212)continue;const T=(ci(_*.0036+10,y*.0036+4,4)-.35)*34+Math.pow(Ki(320,620,Math.hypot(_,y)),1.6)*85,b=Ki(this.barrierOffset+2,this.barrierOffset+38,M.dist),g=(M.point.y-.32)*(1-b)+Math.max(T,-1.2)*b;if(g<-.5)continue;const S=.78+t()*.88,C=t()*Math.PI*2,E=(t()-.5)*.05,L=(t()-.5)*.05;d.position.set(_,g+6.4*S,y),d.rotation.set(E,C,L),d.scale.set(S,S,S),d.updateMatrix(),h.setMatrixAt(v,d.matrix);const I=m[Math.floor(t()*m.length)];for(let P=0;P<c;P++){const z=P/(c-1),k=(1.12-z*.68)*S,V=g+(3.8+z*7.8)*S;d.position.set(_+L*(V-g)*.5,V,y-E*(V-g)*.5),d.rotation.set(E+(t()-.5)*.08,C+P*1.17+t()*.35,L+(t()-.5)*.08),d.scale.set(k,(1.15-z*.25)*S,k),d.updateMatrix(),u.setMatrixAt(f,d.matrix),p.setHex(I).multiplyScalar(.76+z*.38),u.setColorAt(f,p),f++}v++}h.count=v,u.count=f,h.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),this.scene.add(h,u)}_buildFloodlightsAndBoards(){const t=new ut({color:3621201,metalness:.72,roughness:.4}),e=qs(),i=28,n=new Me(.18,.34,15.5,8),s=new st(2.6,.85,.5);this.lightSprites=[];for(let h=0;h<this.samples;h+=i){const u=this.points[h],d=this.rights[h],p=h/i%2===0?1:-1,m=u.x+d.x*p*(this.barrierOffset+1.8),v=u.z+d.z*p*(this.barrierOffset+1.8),f=new ue;f.position.set(m,u.y,v),f.lookAt(u.x,u.y,u.z);const x=new U(n,t);x.position.y=7.75,f.add(x);const _=new U(new st(.25,.25,2.8),t);_.position.set(0,15.3,1.3),f.add(_);const y=new ut({color:14870768,emissive:16774100,emissiveIntensity:.15,roughness:.2});this.floodlightMats.push(y);const M=new U(s,y);M.position.set(0,15.1,2.5),M.rotation.x=.55,f.add(M);const T=new Nn(new fn({map:e,color:16773324,transparent:!0,opacity:0,blending:Qe,depthWrite:!1}));T.position.set(0,14.9,2.6),T.scale.set(16,16,1),f.add(T),this.lightSprites.push(T),this.scene.add(f)}const a=Qa("150"),o=Qa("100"),l=Qa("50"),c=new he(2.1,2.1);for(let h=0;h<this.samples;h++){const u=this.curvatures[h],d=this.curvatures[bi(h-4,this.samples)];if(Math.abs(u)>.0085&&Math.abs(d)<.0055){const p=u>0?-1:1;[{back:12,tex:a},{back:8,tex:o},{back:4,tex:l}].forEach(({back:m,tex:v})=>{const f=bi(h-m,this.samples),x=this.points[f],_=this.rights[f],y=this.tangents[f],M=new U(c,new ut({map:v,roughness:.5,side:qe}));M.position.set(x.x+_.x*p*(this.barrierOffset-.5),x.y+1.85,x.z+_.z*p*(this.barrierOffset-.5)),M.rotation.y=Math.atan2(y.x,y.z)+Math.PI,this.scene.add(M)})}}}_buildNeonArchitecture(){const t=new ut({color:8246268,emissive:959977,emissiveIntensity:1.6,roughness:.15}),e=new ut({color:16747130,emissive:16723487,emissiveIntensity:1.7,roughness:.15});this.neonStripMats.push(t,e);const i=this.startIndex,n=this.points[i],s=this.tangents[i],a=Math.atan2(s.x,s.z),o=new ue;o.position.set(n.x,n.y,n.z),o.rotation.y=a;const l=this.barrierOffset*2+1.8,c=new U(new st(l,.22,.22),t);c.position.set(0,8.38,-.78),o.add(c);const h=c.clone();h.position.z=.78,o.add(h),[-l/2+.56,l/2-.56].forEach(m=>{const v=new U(new st(.18,8.2,.18),e);v.position.set(m,4.3,-.72),o.add(v)});const u=new U(new st(.24,.34,88),t);u.position.set(this.barrierOffset+4.5,6.25,-6),o.add(u);const d=new U(new st(.24,.34,118),e);d.position.set(-(this.barrierOffset+2.4),13,0),o.add(d),this.scene.add(o);const p=new st(.14,.72,1.15);for(let m=0;m<this.samples;m+=6){const v=this.curvatures[m];if(Math.abs(v)>.0068){const f=v>0?-1:1,x=this.points[m],_=this.rights[m],y=this.tangents[m],M=new U(p,Math.abs(v)>.01?e:t);M.position.set(x.x+_.x*f*(this.barrierOffset-.18),x.y+.85,x.z+_.z*f*(this.barrierOffset-.18)),M.rotation.y=Math.atan2(y.x,y.z),this.scene.add(M)}}}_buildPlanarReflections(){const t=this.points[this.startIndex],e=this.tangents[this.startIndex],i=Math.atan2(e.x,e.z);this.roadReflector=ov(this.roadHalfWidth*1.92,260,{textureWidth:512,textureHeight:512,strength:.54,color:13689589}),this.roadReflector.position.set(t.x,t.y+.09,t.z-22),this.roadReflector.rotation.z=-i,this.roadReflector.rotation.set(-Math.PI/2,0,0),this.roadReflector.position.set(0,0,0);const n=new ue;n.position.set(t.x,t.y+.092,t.z),n.rotation.y=i,this.roadReflector.position.set(0,0,-18),n.add(this.roadReflector),this.scene.add(n)}setReflectionsEnabled(t){this.roadReflector&&(this.roadReflector.visible=t),this.lakeReflector&&(this.lakeReflector.visible=t)}update(t){this.roadReflector&&this.roadReflector.material?.uniforms?.uTime&&(this.roadReflector.material.uniforms.uTime.value+=t),this.lakeReflector&&this.lakeReflector.material?.uniforms?.uTime&&(this.lakeReflector.material.uniforms.uTime.value+=t)}_buildRacingLine(){const t=this.samples,e=new Float32Array((t+1)*2*3),i=new Float32Array((t+1)*2*3),n=[],s=.62,a=new Et;for(let c=0;c<=t;c++){const h=c%t,u=this.points[h],d=this.rights[h];let p=0;for(let v=0;v<14;v++)p=Math.max(p,Math.abs(this.curvatures[bi(h+v,t)]));p>.0085?a.setHex(15680580):p>.005?a.setHex(16096779):a.setHex(2278750);const m=c*2;if(e[m*3]=u.x-d.x*s,e[m*3+1]=u.y+.14,e[m*3+2]=u.z-d.z*s,e[(m+1)*3]=u.x+d.x*s,e[(m+1)*3+1]=u.y+.14,e[(m+1)*3+2]=u.z+d.z*s,i[m*3]=a.r,i[m*3+1]=a.g,i[m*3+2]=a.b,i[(m+1)*3]=a.r,i[(m+1)*3+1]=a.g,i[(m+1)*3+2]=a.b,c<t){const v=m,f=m+1,x=m+2,_=m+3;n.push(v,f,x,f,_,x)}}const o=new be;o.setAttribute("position",new Be(e,3)),o.setAttribute("color",new Be(i,3)),o.setIndex(n);const l=new me({vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});this.racingLineMesh=new U(o,l),this.racingLineMesh.visible=!0,this.scene.add(this.racingLineMesh)}setRacingLineVisible(t){this.racingLineMesh&&(this.racingLineMesh.visible=t)}setWetness(t){if(this.roadReflector&&this.roadReflector.material?.uniforms?.uStrength){const e=this.isNightMode?.48:.22;this.roadReflector.material.uniforms.uStrength.value=Math.min(.92,e+t*.68)}}setNightMode(t){this.isNightMode=t,this.garageBayMat&&(this.garageBayMat.emissiveIntensity=t?.92:.32),this.floodlightMats.forEach(e=>{e.emissiveIntensity=t?3.8:.2}),this.neonStripMats.forEach(e=>{e.emissiveIntensity=t?3.6:1.05}),this.lightSprites&&this.lightSprites.forEach(e=>{e.material.opacity=t?.68:0}),this.roadReflector&&this.roadReflector.material?.uniforms?.uStrength&&(this.roadReflector.material.uniforms.uStrength.value=t?.78:.5),this.lakeReflector&&this.lakeReflector.material?.uniforms?.color&&this.lakeReflector.material.uniforms.color.value.setHex(t?7113904:10930664)}sampleAtPosition(t,e,i=-1){const n=this.samples;let s=0,a=1/0;if(i>=0)for(let f=-24;f<=24;f++){const x=bi(i+f,n),_=this.points[x],y=t-_.x,M=e-_.z,T=y*y+M*M;T<a&&(a=T,s=x)}if(a>1400||i<0)for(let f=0;f<n;f++){const x=this.points[f],_=t-x.x,y=e-x.z,M=_*_+y*y;M<a&&(a=M,s=f)}const o=this.points[s],l=this.rights[s],c=this.tangents[s],h=(t-o.x)*l.x+(e-o.z)*l.z,u=(t-o.x)*c.x+(e-o.z)*c.z,d=Math.abs(h);let p=this.isMud?"mud":"asphalt";if(d>this.roadHalfWidth+this.curbWidth+.35)p=d>this.roadHalfWidth+4.8?"grass":this.isMud?"mud":"gravel";else if(d>this.roadHalfWidth-.15){const f=this.curvatures[s],x=f>0&&h>0||f<0&&h<0;(x&&Math.abs(f)>.0042||!x&&Math.abs(f)>.0075)&&(p=this.isMud?"mud":"curb")}const v=((this.arcLengths[s]+u-this.arcLengths[this.startIndex])%this.totalLength+this.totalLength)%this.totalLength;return{index:s,point:o,tangent:c,right:l,lateral:h,surface:p,groundY:o.y+.08,curvature:this.curvatures[s],relArc:v,progressNorm:v/this.totalLength}}getGridSlotPose(t){const e=Math.floor(t/2),i=t%2===0?-1:1,n=10+e*11+(i>0?2.1:0),s=Math.round(n/this.totalLength*this.samples),a=bi(this.startIndex-s,this.samples),o=this.points[a],l=this.rights[a],c=this.tangents[a],h=i*3.1;return{x:o.x+l.x*h,y:o.y+.08,z:o.z+l.z*h,yaw:Math.atan2(c.x,c.z),index:a}}getMinimapPoints(t=3){const e=[];for(let i=0;i<this.samples;i+=t)e.push({x:this.points[i].x,z:this.points[i].z});return e}worldToTrackCoord(t,e){return{x:t,z:e}}isClampSafe(t){return $t(t,-this.barrierOffset+1.4,this.barrierOffset-1.4)}}class cv{constructor(t,e){this.scene=t,this.track=e,this.facadeMats=[],this.streetLampMats=[],this.streetLampSprites=[],this.lampPoolMats=[],this.neonShopMats=[],this.beaconMats=[],this.flagMeshes=[],this.digitalMats=[],this.time=0,this.nightMode=!1,this._buildCitySkyline(),this._buildSidewalksAndPromenade(),this._buildStreetlights(),this._buildNeonShopSigns(),this._buildCityDecorations()}_groundYAt(t,e){const i=this.track._nearestTrackInfo(t,e,3),n=(ci(t*.0036+10,e*.0036+4,4)-.35)*34+Math.pow(Ki(320,620,Math.hypot(t,e)),1.6)*85,s=Ki(this.track.barrierOffset+2,this.track.barrierOffset+38,i.dist);return(i.point.y-.32)*(1-s)+Math.max(n,-1)*s}_buildCitySkyline(){const e=["glass","warm","concrete","dark"].map((u,d)=>{const p=Jx(u,200+d*71),m=new Ui({map:p.map,roughnessMap:p.roughnessMap,emissiveMap:p.emissiveMap,emissive:new Et(16773324),emissiveIntensity:.32,roughness:.85,metalness:u==="glass"||u==="dark"?.55:.18,clearcoat:u==="glass"?.7:.15,clearcoatRoughness:.18});return this.facadeMats.push(m),{mat:m,tex:p}}),i=new ut({color:3883596,roughness:.82,metalness:.25}),n=new ut({color:2764856,roughness:.72,metalness:.32}),s=new ut({color:7041664,roughness:.65,metalness:.55}),a=new Ri(.65,8,8),o=new ut({color:16720401,emissive:16719374,emissiveIntensity:3.2,roughness:.2});this.beaconMats.push(o);const l=Ie(92014),c=[{cx:-320,cz:-40,spreadX:90,spreadZ:240,count:22,minH:38,maxH:138},{cx:-90,cz:-415,spreadX:240,spreadZ:70,count:16,minH:32,maxH:112},{cx:365,cz:-140,spreadX:85,spreadZ:170,count:12,minH:26,maxH:78},{cx:-210,cz:355,spreadX:180,spreadZ:68,count:11,minH:22,maxH:64}],h=[];c.forEach(u=>{for(let d=0;d<u.count;d++){let p=0,m=0,v=!1;for(let k=0;k<25;k++){if(p=u.cx+(l()-.5)*u.spreadX*2,m=u.cz+(l()-.5)*u.spreadZ*2,this.track._nearestTrackInfo(p,m,3).dist<this.track.barrierOffset+46||p>-304&&p<-204&&m>-186&&m<210)continue;if(!h.some(Z=>Math.hypot(Z.x-p,Z.z-m)<Z.r+22)){v=!0;break}}if(!v)continue;const f=18+l()*20,x=18+l()*20,_=u.minH+l()*(u.maxH-u.minH),y=this._groundYAt(p,m);h.push({x:p,z:m,r:Math.max(f,x)*.62});const M=new ue;M.position.set(p,y-.4,m),M.rotation.y=(l()-.5)*.25+(Math.abs(u.cx)>Math.abs(u.cz)?0:Math.PI*.5);const T=Math.floor(l()*e.length),b=e[T].mat,g=34,S=new U(new st(f*1.12,g,x*1.12),n);S.position.y=-g*.5+.5,M.add(S);const C=7.5+l()*5,E=new U(new st(f*1.12,C,x*1.12),n);E.position.y=C*.5,E.receiveShadow=!0,M.add(E);const L=_*(.72+l()*.16),I=new U(new st(f,L,x),[b,b,i,i,b,b]);I.position.y=C+L*.5,I.castShadow=_<90,I.receiveShadow=!0,M.add(I);let P=C+L;if(l()>.28){const k=f*(.64+l()*.18),V=x*(.64+l()*.18),G=_-L,Z=new U(new st(k,G,V),[b,b,i,i,b,b]);if(Z.position.y=P+G*.5,Z.castShadow=!1,Z.receiveShadow=!0,M.add(Z),P+=G,_>85){const q=new ut({color:l()>.5?3718648:16734780,emissive:l()>.5?959977:16726831,emissiveIntensity:1.6,roughness:.2});this.digitalMats.push(q);const tt=new U(new st(k+.5,1.15,V+.5),q);tt.position.y=P-.6,M.add(tt)}}const z=1+Math.floor(l()*3);for(let k=0;k<z;k++){const V=new U(new st(2.6+l()*2.2,1.6+l()*1.4,2.2+l()*2.2),s);V.position.set((l()-.5)*f*.42,P+.85,(l()-.5)*x*.42),M.add(V)}if(_>78&&l()>.35){const k=12+l()*18,V=new U(new Me(.18,.55,k,6),s);V.position.y=P+k*.5,M.add(V);const G=new U(a,o);G.position.y=P+k+.3,M.add(G)}this.scene.add(M)}})}_buildSidewalksAndPromenade(){const t=this.track.startIndex,e=this.track.points[t],i=this.track.tangents[t],n=Math.atan2(i.x,i.z),s=Mu();s.map.repeat.set(2,26),s.bumpMap.repeat.set(2,26);const a=new ut({map:s.map,bumpMap:s.bumpMap,bumpScale:.08,roughness:.78,metalness:.04}),o=new ut({color:7107453,roughness:.85,metalness:.05}),l=new ue;l.position.set(e.x,e.y,e.z),l.rotation.y=n,this.scene.add(l),[-1,1].forEach(h=>{const u=h*(this.track.barrierOffset+4.8),d=new U(new st(7.2,.36,175),a);d.position.set(u,.14,-8),d.receiveShadow=!0,l.add(d);const p=new U(new st(.42,.42,175),o);p.position.set(u-h*3.65,.15,-8),p.receiveShadow=!0,l.add(p)});const c=new ut({color:15265266,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-3});for(let h=-7;h<=7;h+=1.75){const u=new U(new he(.88,3.6),c);u.rotation.x=-Math.PI/2,u.position.set(h,.098,-76),l.add(u)}}_buildStreetlights(){const t=qs(),e=new ut({color:2501944,metalness:.82,roughness:.32}),i=this.track.points[this.track.startIndex],n=this.track.tangents[this.track.startIndex],s=Math.atan2(n.x,n.z),a=new ue;a.position.set(i.x,i.y,i.z),a.rotation.y=s,this.scene.add(a);for(let o=-88;o<=72;o+=20)[-1,1].forEach(l=>{const c=l*(this.track.barrierOffset+2.35),h=new ue;h.position.set(c,.25,o);const u=new U(new Me(.32,.42,.75,8),e);u.position.y=.375,h.add(u);const d=new U(new Me(.11,.19,8.6,8),e);d.position.y=4.6,d.castShadow=!0,h.add(d);const p=new U(new st(2.6,.16,.18),e);p.position.set(-l*1.15,8.85,0),p.rotation.z=l*.14,h.add(p);const m=new ut({color:16775398,emissive:16765844,emissiveIntensity:.35,roughness:.15});this.streetLampMats.push(m);const v=new U(new st(.95,.18,.42),m);v.position.set(-l*2.2,8.68,0),h.add(v);const f=new Nn(new fn({map:t,color:16765844,transparent:!0,opacity:0,blending:Qe,depthWrite:!1}));f.position.set(-l*2.2,8.5,0),f.scale.set(9.5,9.5,1),h.add(f),this.streetLampSprites.push(f);const x=new me({map:Su(),transparent:!0,opacity:0,blending:Qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),_=new U(new he(14,14),x);_.rotation.x=-Math.PI/2,_.position.set(-l*2.2,.16,0),h.add(_),this.lampPoolMats.push(x),a.add(h)})}_buildNeonShopSigns(){const t=this.track.points[this.track.startIndex],e=this.track.tangents[this.track.startIndex],i=Math.atan2(e.x,e.z),n=new ue;n.position.set(t.x,t.y,t.z),n.rotation.y=i,this.scene.add(n);const s=[{text:"RAMEN 24H",color:"#ff4a6e",z:-42,side:1},{text:"APEX TUNING",color:"#38bdf8",z:-20,side:1},{text:"CYBER CAFE",color:"#c084fc",z:4,side:1},{text:"METRO MART",color:"#34d399",z:26,side:1},{text:"ARCADE LAB",color:"#facc15",z:-38,side:-1},{text:"LOUNGE 07",color:"#fb923c",z:-12,side:-1},{text:"EV CHARGE",color:"#22d3ee",z:16,side:-1},{text:"PIT BAR",color:"#f43f5e",z:40,side:-1}],a=new ut({color:1448740,metalness:.78,roughness:.3});s.forEach(o=>{const l=tv(o.text,o.color),c=new ut({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.55,roughness:.12});this.neonShopMats.push(c);const h=o.side>0?this.track.barrierOffset+4.4:-(this.track.barrierOffset+9.2),u=o.side>0?5.15:4.25,d=new U(new st(.28,1.35,5.4),[c,c,a,a,a,a]);d.position.set(h,u,o.z),n.add(d)})}setNightFactor(t){this.nightMode=t>.55,this.facadeMats.forEach(e=>{e.emissiveIntensity=.24+t*1.38}),this.neonShopMats.forEach(e=>{e.emissiveIntensity=.45+t*1.85}),this.digitalMats.forEach(e=>{e.emissiveIntensity=.55+t*1.25}),this.streetLampMats.forEach(e=>{e.emissiveIntensity=.25+t*2.9}),this.streetLampSprites.forEach(e=>{e.material.opacity=t*.34}),this.lampPoolMats.forEach(e=>{e.opacity=t*.42})}_buildCityDecorations(){const t=this.track.points[this.track.startIndex],e=this.track.tangents[this.track.startIndex],i=Math.atan2(e.x,e.z),n=new ue;n.position.set(t.x,t.y,t.z),n.rotation.y=i,this.scene.add(n);const s=new ut({color:6581109,roughness:.88}),a=new ut({color:2842420,roughness:.9,flatShading:!0});for(let p=-66;p<=54;p+=24)[-1,1].forEach(m=>{const v=m*(this.track.barrierOffset+6.4),f=new U(new st(1.85,.72,3.2),s);f.position.set(v,.62,p),f.castShadow=!0,f.receiveShadow=!0,n.add(f);const x=new U(new Sl(.92,0),a);x.scale.set(.85,.72,1.38),x.position.set(v,1.28,p),x.castShadow=!0,n.add(x)});const o=new Me(.11,.13,.95,8),l=new ut({color:2501686,metalness:.82,roughness:.35}),c=new ut({color:16730670,emissive:16723487,emissiveIntensity:.8});for(let p=-72;p<=62;p+=12){const m=new U(o,l);m.position.set(this.track.barrierOffset+1.55,.74,p),n.add(m);const v=new U(new Me(.115,.115,.1,8),c);v.position.set(this.track.barrierOffset+1.55,1.15,p),n.add(v)}[{x:this.track.barrierOffset+4.4,z:-54,tex:Fs(["APEX GT","ROUND 07","GP CIRCUIT"],"#38bdf8")},{x:-(this.track.barrierOffset+4.4),z:42,tex:Fs(["SECTOR 01","FAST TRACK","342 KM/H"],"#ff4a2e")},{x:this.track.barrierOffset+4.4,z:58,tex:Fs(["WEATHER","LIVE TRACK","DRS ZONE"],"#34d399")}].forEach(p=>{const m=new U(new st(.65,5.4,3.8),l);m.position.set(p.x,3,p.z),m.castShadow=!0,n.add(m);const v=new ut({map:p.tex,emissiveMap:p.tex,emissive:16777215,emissiveIntensity:.75,roughness:.15});this.digitalMats.push(v);const f=new U(new he(3.4,1.85),v);f.rotation.y=p.x>0?-Math.PI/2:Math.PI/2,f.position.set(p.x-Math.sign(p.x)*.34,4.1,p.z),n.add(f)});const u=[16726831,16777215,3718648,16436245,1096065,16347926,14870768],d=new Me(.06,.08,6.2,6);for(let p=0;p<7;p++){const m=-48+p*16,v=-(this.track.barrierOffset+2.8),f=new U(d,l);f.position.set(v,16.4,m),n.add(f);const x=new he(3.4,1.55,10,2);x.translate(1.7,0,0);const _=new U(x,new ut({color:u[p],roughness:.65,side:qe}));_.position.set(v,18.6,m),_.userData.basePos=x.attributes.position.array.slice(),_.userData.phase=p*1.1,n.add(_),this.flagMeshes.push(_)}}setNightMode(t){this.nightMode=t,this.facadeMats.forEach(e=>{e.emissiveIntensity=t?1.55:.32}),this.streetLampMats.forEach(e=>{e.emissiveIntensity=t?3.8:.35}),this.streetLampSprites.forEach(e=>{e.material.opacity=t?.34:0}),this.digitalMats.forEach(e=>{e.emissiveIntensity=t?1.95:.68})}update(t,e=1,i=0){this.time+=t;const n=Math.sin(this.time*3.1)>.35?4.2:.35;this.beaconMats.forEach(s=>{s.emissiveIntensity=n});for(let s=0;s<this.flagMeshes.length;s++){const a=this.flagMeshes[s],o=a.geometry.attributes.position,l=a.userData.basePos,c=a.userData.phase;for(let h=0;h<o.count;h++){const u=l[h*3],d=u/3.4*(.28+e*.14),p=Math.sin(this.time*(3.2+e*2.2)-u*1.6+c)*d;o.setZ(h,p)}o.needsUpdate=!0,a.geometry.computeVertexNormals()}}}class hv{constructor(t,e){this.scene=t,this.track=e,this.time=0,this.enabled=!0,this.isNight=!1,this.billboardMats=[],this.trafficLightSets=[],this.ventPlumes=[],this.dummy=new Pe,this.group=new ue,this.scene.add(this.group),this._buildUniqueDistrictLandmarks(),this._buildNeonBillboards(),this._buildElevatedTrafficSkyway(),this._buildPedestrians(),this._buildTrafficLightsAndSigns(),this._buildSoaringBirds(),this._buildRooftopSteamPlumes()}_groundY(t,e){const i=this.track._nearestTrackInfo(t,e,3),n=(ci(t*.0036+10,e*.0036+4,4)-.35)*34+Math.pow(Ki(320,620,Math.hypot(t,e)),1.6)*85,s=Ki(this.track.barrierOffset+2,this.track.barrierOffset+38,i.dist);return(i.point.y-.32)*(1-s)+Math.max(n,-1)*s}_buildUniqueDistrictLandmarks(){const t=new ut({color:1975600,metalness:.84,roughness:.28}),e=new Ui({color:1322055,metalness:.72,roughness:.14,clearcoat:1,clearcoatRoughness:.05}),i=new ut({color:13686494,metalness:.25,roughness:.55}),n=new ut({color:8246268,emissive:959977,emissiveIntensity:1.65,roughness:.15}),s=new ut({color:16639626,emissive:16096779,emissiveIntensity:1.4,roughness:.2});this.billboardMats.push(n,s);const a=-335,o=-45,l=this._groundY(a,o),c=new ue;c.position.set(a,l-12,o),[-26,26].forEach((I,P)=>{const z=P===0?158:142,k=new U(new Me(11,18,z,4),e);k.position.set(0,z*.5,I),k.rotation.y=Math.PI/4,c.add(k);for(let G=36;G<z-10;G+=28){const Z=new U(new st(27-G/z*8,1.4,27-G/z*8),t);Z.position.set(0,G,I),c.add(Z)}const V=new U(new st(1.1,z-18,1.1),n);V.position.set(12.2-P*.2,z*.52,I),c.add(V)});const h=new U(new st(14,7.5,42),e);h.position.set(0,96,0),c.add(h);const u=new U(new st(14.6,.9,42.6),n);u.position.set(0,92.5,0),c.add(u),this.group.add(c);const d=360,p=-155,m=this._groundY(d,p),v=new ue;v.position.set(d,m-10,p);const f=new U(new Me(20,24,92,16),i);f.position.y=46,v.add(f);const x=new U(new Me(20.6,20.6,18,16),e);x.position.y=74,v.add(x);const _=new U(new cn(22,.75,8,32),s);_.rotation.x=Math.PI/2,_.position.y=85,v.add(_);const y=new U(new Ri(20,18,10,0,Math.PI*2,0,Math.PI/2),e);y.position.y=92,v.add(y);const M=new U(new Me(.35,1.8,38,8),t);M.position.y=128,v.add(M),this.group.add(v);const T=-238,b=165,g=this._groundY(T,b),S=new ue;S.position.set(T,g-10,b);const C=new U(new st(30,56,30),t);C.position.y=28,S.add(C);const E=new U(new Me(12,12,1.2,20),i);E.position.y=56.6,S.add(E);const L=new U(new cn(10.5,.45,6,24),n);L.rotation.x=Math.PI/2,L.position.y=57.3,S.add(L),this.group.add(S)}_buildNeonBillboards(){const t=new ut({color:1580584,metalness:.78,roughness:.35});[{x:-242,z:-135,yOff:56,w:34,h:17,rotY:Math.PI/2,lines:["NEON PULSE","CYBER DISTRICT","2027 GRAND PRIX"],accent:"#38bdf8"},{x:-248,z:32,yOff:64,w:36,h:18,rotY:Math.PI/2,lines:["VORTEX LAB","ENERGY DRIVE","APEX EDITION"],accent:"#f43f5e"},{x:-120,z:-362,yOff:62,w:38,h:19,rotY:0,lines:["HYPER DRIVE","MARINA SECTOR","ZERO LIMITS"],accent:"#a855f7"},{x:105,z:-378,yOff:58,w:34,h:16,rotY:-.25,lines:["AETHER CITY","FUTURE MOBILITY","NIGHT GP LIVE"],accent:"#34d399"},{x:315,z:-90,yOff:44,w:30,h:15,rotY:-Math.PI/2,lines:["QUANTUM GT","AERO TECH","SECTOR 02"],accent:"#fbbf24"}].forEach(i=>{const n=this._groundY(i.x,i.z),s=Fs(i.lines,i.accent),a=new ut({map:s,emissiveMap:s,emissive:16777215,emissiveIntensity:.85,roughness:.18});this.billboardMats.push(a);const o=new U(new st(i.w,i.h,1.4),[t,t,t,t,a,a]);o.position.set(i.x,n+i.yOff,i.z),o.rotation.y=i.rotY,this.group.add(o);const l=i.yOff+14;[-i.w*.36,i.w*.36].forEach(c=>{const h=new U(new st(1.1,l,1.1),t),u=Math.cos(i.rotY)*c,d=-Math.sin(i.rotY)*c;h.position.set(i.x+u,n+l*.5-12,i.z+d),this.group.add(h)})})}_buildElevatedTrafficSkyway(){const s=[];for(let g=0;g<96;g++){const S=g/96*Math.PI*2;s.push(new D(Math.cos(S)*365,18.5,Math.sin(S)*375))}this.skywayCurve=new wl(s,!0);const a=new sa(this.skywayCurve,128,3.8,6,!0);a.scale(1,.24,1);const o=new ut({color:1712170,roughness:.72,metalness:.38}),l=new U(a,o);l.position.y=18.5*.76,this.group.add(l);const c=new sa(this.skywayCurve,96,.28,4,!0),h=new ut({color:3718648,emissive:959977,emissiveIntensity:1.1,roughness:.2});this.billboardMats.push(h);const u=new U(c,h);u.position.y=18.5+.65,this.group.add(u);const d=new Me(1.1,1.5,42,6),p=new oi(d,o,24);for(let g=0;g<24;g++){const S=this.skywayCurve.getPointAt(g/24);this.dummy.position.set(S.x,S.y-21,S.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),p.setMatrixAt(g,this.dummy.matrix)}p.instanceMatrix.needsUpdate=!0,this.group.add(p),this.trafficCount=32,this.trafficData=[];const m=Ie(4117);for(let g=0;g<this.trafficCount;g++){const S=g%2===0?1:-1;this.trafficData.push({t:m(),speed:(.012+m()*.011)*S,lane:S*2.1})}const v=new st(2.6,1.45,5.8),f=new ut({color:16777215,metalness:.72,roughness:.28});this.trafficBodies=new oi(v,f,this.trafficCount);const x=[9741240,3900150,15680580,16317180,16096779,1013358,1976635],_=new Et;for(let g=0;g<this.trafficCount;g++)_.setHex(x[Math.floor(m()*x.length)]),this.trafficBodies.setColorAt(g,_);this.trafficBodies.instanceColor&&(this.trafficBodies.instanceColor.needsUpdate=!0);const y=new st(1.75,.28,.22),M=new me({color:15136511});this.trafficHeads=new oi(y,M,this.trafficCount);const T=new st(1.85,.28,.22),b=new me({color:16722460});this.trafficTails=new oi(T,b,this.trafficCount),this.group.add(this.trafficBodies,this.trafficHeads,this.trafficTails)}_buildPedestrians(){const t=this.track.points[this.track.startIndex],e=this.track.tangents[this.track.startIndex],i=Math.atan2(e.x,e.z);this.pedGroup=new ue,this.pedGroup.position.set(t.x,t.y,t.z),this.pedGroup.rotation.y=i,this.group.add(this.pedGroup),this.pedCount=44,this.pedData=[];const n=Ie(8321),s=new Ml(.22,.85,4,6),a=new Ri(.18,7,7),o=new ut({color:16777215,roughness:.78}),l=new ut({color:15123365,roughness:.75});this.pedBodies=new oi(s,o,this.pedCount),this.pedHeads=new oi(a,l,this.pedCount);const c=[3900150,15680580,16317180,1096065,16096779,9133302,3359061,15485081],h=new Et;for(let u=0;u<this.pedCount;u++){const d=u%2===0?-1:1,p=n()>.5?1:-1;this.pedData.push({x:d*(this.track.barrierOffset+3.4+n()*3.1),z:-80+n()*145,speed:(1.2+n()*1.1)*p,phase:n()*Math.PI*2}),h.setHex(c[Math.floor(n()*c.length)]),this.pedBodies.setColorAt(u,h)}this.pedBodies.instanceColor&&(this.pedBodies.instanceColor.needsUpdate=!0),this.pedGroup.add(this.pedBodies,this.pedHeads)}_buildTrafficLightsAndSigns(){const t=this.track.points[this.track.startIndex],e=this.track.tangents[this.track.startIndex],i=Math.atan2(e.x,e.z),n=new ue;n.position.set(t.x,t.y,t.z),n.rotation.y=i,this.group.add(n);const s=new ut({color:2041394,metalness:.85,roughness:.3}),a=new st(.45,1.45,.38),o=new Ri(.13,8,8);[-72,62].forEach((c,h)=>{[-1,1].forEach(u=>{const d=u*(this.track.barrierOffset+1.8),p=new U(new Me(.09,.12,5.2,6),s);p.position.set(d,2.8,c),n.add(p);const m=new U(a,s);m.position.set(d,5.4,c),n.add(m);const v=new me({color:3804686}),f=new me({color:3812362}),x=new me({color:735778}),_=new U(o,v);_.position.set(d,5.82,c-.19);const y=new U(o,f);y.position.set(d,5.4,c-.19);const M=new U(o,x);M.position.set(d,4.98,c-.19),n.add(_,y,M),this.trafficLightSets.push({rMat:v,yMat:f,gMat:x,offset:h*4.5})})}),[{z:-42,x:this.track.barrierOffset+2.1,txt:["PIT AVE","CITY ZONE","60 KM/H"],accent:"#38bdf8"},{z:32,x:-(this.track.barrierOffset+2.1),txt:["SKYWAY N","TURN 01","APEX DIST"],accent:"#fbbf24"}].forEach(c=>{const h=Fs(c.txt,c.accent),u=new U(new st(.18,1.35,2.8),new ut({map:h,emissiveMap:h,emissive:16777215,emissiveIntensity:.65}));u.position.set(c.x,3.85,c.z),n.add(u);const d=new U(new Me(.07,.09,3.4,6),s);d.position.set(c.x,1.7,c.z),n.add(d)})}_buildSoaringBirds(){this.birdCount=28,this.birdData=[];const t=Ie(9911),e=new be,i=new Float32Array([0,0,.35,-.95,.12,-.1,0,0,-.35,0,0,.35,0,0,-.35,.95,.12,-.1]);e.setAttribute("position",new Be(i,3)),e.computeVertexNormals();const n=new ut({color:1976635,roughness:.8,side:qe});this.birds=new oi(e,n,this.birdCount);for(let s=0;s<this.birdCount;s++)this.birdData.push({cx:-30+(t()-.5)*260,cz:-30+(t()-.5)*260,r:22+t()*58,y:22+t()*24,speed:.14+t()*.22,phase:t()*Math.PI*2});this.group.add(this.birds)}_buildRooftopSteamPlumes(){const t=Pl();[[-310,-140],[-300,65],[355,-140],[-145,-395]].forEach(([i,n],s)=>{const a=this._groundY(i,n)+84;for(let o=0;o<4;o++){const l=new Nn(new fn({map:t,color:13688040,transparent:!0,opacity:.16,depthWrite:!1}));l.position.set(i,a+o*10,n),l.scale.set(16+o*6,14+o*5,1),l.userData={baseX:i,baseY:a,baseZ:n,phase:s*1.7+o*.25},this.group.add(l),this.ventPlumes.push(l)}})}setEnabled(t){this.enabled=t,this.group.visible=t}setNightMode(t){this.isNight=t,this.billboardMats.forEach(e=>{e.emissiveIntensity=t?1.85:.72}),this.ventPlumes.forEach(e=>{e.material.color.setHex(t?1977412:13688040),e.material.opacity=t?.08:.16})}update(t,e=1){if(this.enabled){this.time+=t;for(let i=0;i<this.trafficCount;i++){const n=this.trafficData[i];n.t=((n.t+n.speed*t)%1+1)%1;const s=this.skywayCurve.getPointAt(n.t),a=this.skywayCurve.getTangentAt(n.t).normalize();n.speed<0&&a.negate();const o=new D(-a.z,0,a.x),l=s.x+o.x*n.lane,c=s.z+o.z*n.lane,h=s.y+.9,u=Math.atan2(a.x,a.z);this.dummy.position.set(l,h,c),this.dummy.rotation.set(0,u,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.trafficBodies.setMatrixAt(i,this.dummy.matrix),this.dummy.position.set(l+a.x*2.35,h-.12,c+a.z*2.35),this.dummy.updateMatrix(),this.trafficHeads.setMatrixAt(i,this.dummy.matrix),this.dummy.position.set(l-a.x*2.35,h-.12,c-a.z*2.35),this.dummy.updateMatrix(),this.trafficTails.setMatrixAt(i,this.dummy.matrix)}this.trafficBodies.instanceMatrix.needsUpdate=!0,this.trafficHeads.instanceMatrix.needsUpdate=!0,this.trafficTails.instanceMatrix.needsUpdate=!0;for(let i=0;i<this.pedCount;i++){const n=this.pedData[i];n.z+=n.speed*t,n.z>68&&(n.z=-78),n.z<-78&&(n.z=68);const s=Math.abs(Math.sin(this.time*6.5+n.phase))*.08;this.dummy.position.set(n.x,.92+s,n.z),this.dummy.rotation.set(0,n.speed>0?0:Math.PI,0),this.dummy.scale.set(1,1,1),this.dummy.updateMatrix(),this.pedBodies.setMatrixAt(i,this.dummy.matrix),this.dummy.position.set(n.x,1.62+s,n.z),this.dummy.updateMatrix(),this.pedHeads.setMatrixAt(i,this.dummy.matrix)}this.pedBodies.instanceMatrix.needsUpdate=!0,this.pedHeads.instanceMatrix.needsUpdate=!0,this.trafficLightSets.forEach(i=>{const n=(this.time+i.offset)%10.2;i.gMat.color.setHex(n<4.5?1108076:735778),i.yMat.color.setHex(n>=4.5&&n<5.7?16436245:3812362),i.rMat.color.setHex(n>=5.7?16721428:3804686)});for(let i=0;i<this.birdCount;i++){const n=this.birdData[i],s=this.time*n.speed+n.phase,a=n.cx+Math.cos(s)*n.r,o=n.cz+Math.sin(s)*n.r,l=n.y+Math.sin(this.time*1.1+n.phase)*3.2,c=.65+Math.sin(this.time*7.2+n.phase*3)*.45;this.dummy.position.set(a,l,o),this.dummy.rotation.set(0,-s+Math.PI*.5,0),this.dummy.scale.set(1.8,c*1.4,1.8),this.dummy.updateMatrix(),this.birds.setMatrixAt(i,this.dummy.matrix)}this.birds.instanceMatrix.needsUpdate=!0,this.ventPlumes.forEach(i=>{const n=i.userData,s=(this.time*.14+n.phase)%1;i.position.set(n.baseX+s*(18+e*12),n.baseY+s*38,n.baseZ+s*8);const a=14+s*30;i.scale.set(a,a*.85,1)})}}}const Te={initialized:!1,tire:null,rim:null,glass:null,trim:null,headlight:null,shadow:null,headPool:null,taxiSign:null};function uv(){const r=document.createElement("canvas");r.width=64,r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(32,64,10,32,64,52);return e.addColorStop(0,"rgba(0,0,0,0.72)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,128),new We(r)}function dv(){const r=document.createElement("canvas");r.width=128,r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,16,4,64,64,68);return e.addColorStop(0,"rgba(255,248,220,0.78)"),e.addColorStop(.5,"rgba(235,244,255,0.28)"),e.addColorStop(1,"rgba(220,235,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new We(r)}function fh(){const r=document.createElement("canvas");r.width=128,r.height=48;const t=r.getContext("2d");t.fillStyle="#fde047",t.fillRect(0,0,128,48),t.fillStyle="#111827",t.font="700 28px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("TAXI",64,25);const e=new We(r);return e.colorSpace=Ee,e}function fv(){Te.initialized||(Te.tire=new ut({color:1184791,roughness:.9,metalness:.04}),Te.rim=new ut({color:12240080,roughness:.25,metalness:.88}),Te.glass=new Ui({color:726308,roughness:.08,metalness:.28,clearcoat:1,clearcoatRoughness:.04}),Te.trim=new ut({color:1580066,roughness:.72,metalness:.25}),Te.headlight=new ut({color:16777215,emissive:15136511,emissiveIntensity:2.1,roughness:.1}),Te.shadow=new me({map:uv(),transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),Te.headPool=new me({map:dv(),transparent:!0,opacity:0,blending:Qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Te.taxiSign=new ut({map:fh(),emissiveMap:fh(),emissive:16638023,emissiveIntensity:1.1}),Te.initialized=!0)}function Cs(r,t,e,i){const n=[],s=new Me(e,e,i,16);s.rotateZ(Math.PI/2);const a=new Me(e*.62,e*.62,i+.025,10);a.rotateZ(Math.PI/2);const o=new st(i+.045,e*.96,e*.14);return t.forEach(([l,c])=>{const h=new ue;h.rotation.order="YXZ",h.position.set(l,e,c),h.add(new U(s,Te.tire));const u=new U(a,Te.rim);h.add(u);const d=new U(o,Te.rim),p=new U(o,Te.rim);p.rotation.x=Math.PI/2,h.add(d,p),r.add(h),n.push({group:h,radius:e})}),n}function rn(r,t,e=.07){const i=new ts;i.moveTo(r[0][0],r[0][1]);for(let s=1;s<r.length;s++)i.lineTo(r[s][0],r[s][1]);i.closePath();const n=new wn(i,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.7,bevelSegments:2});return n.translate(0,0,-t/2),n.rotateY(-Math.PI/2),n}const oa={sedan:{len:4.6,width:1.88,wRadius:.33,wWidth:.24,baseSpeed:12.5,headZ:2.34,tailZ:-2.32,lightY:.72,indX:.78},suv:{len:4.85,width:2.02,wRadius:.38,wWidth:.27,baseSpeed:11.8,headZ:2.44,tailZ:-2.42,lightY:.94,indX:.85},sports:{len:4.55,width:2,wRadius:.34,wWidth:.28,baseSpeed:16.5,headZ:2.32,tailZ:-2.28,lightY:.56,indX:.82},taxi:{len:4.6,width:1.88,wRadius:.33,wWidth:.24,baseSpeed:12.2,headZ:2.34,tailZ:-2.32,lightY:.72,indX:.78},bus:{len:10.4,width:2.52,wRadius:.5,wWidth:.34,baseSpeed:7.8,headZ:5.2,tailZ:-5.2,lightY:.85,indX:1.08},van:{len:5.45,width:2.08,wRadius:.36,wWidth:.26,baseSpeed:9.8,headZ:2.75,tailZ:-2.72,lightY:.78,indX:.88}};function pv(r){return(oa[r]||oa.sedan).len}function ph(r="sedan",t=3900150){fv();const e=oa[r]||oa.sedan,i=new ue,n=new ue;i.add(n);const s=new Ui({color:r==="taxi"?16103448:t,metalness:r==="bus"||r==="van"?.32:.72,roughness:r==="bus"||r==="van"?.36:.2,clearcoat:1,clearcoatRoughness:.08}),a=new ut({color:6031625,emissive:16717320,emissiveIntensity:.65,roughness:.2}),o=new me({color:4532224}),l=new me({color:4532224}),c=new U(new he(e.width*1.28,e.len*1.15),Te.shadow);c.rotation.x=-Math.PI/2,c.position.y=.03,i.add(c);const h=new U(new he(e.width*2.1,8.8),Te.headPool.clone());h.rotation.x=-Math.PI/2,h.position.set(0,.04,e.headZ+4.3),n.add(h);let u=[];if(r==="sedan"||r==="taxi"){const v=new U(rn([[-2.24,.28],[2.26,.26],[2.32,.64],[1.92,.86],[.95,.94],[.42,1.44],[-.88,1.44],[-1.52,.98],[-2.26,.9]],1.72,.07),s);v.castShadow=!0,i.add(v);const f=new U(rn([[-1.36,.96],[.84,.96],[.38,1.38],[-.82,1.38]],1.62,.03),Te.glass);if(n.add(f),[-.98,.98].forEach(x=>{const _=new U(new st(.18,.1,.14),s);_.position.set(x,.96,.68),n.add(_)}),r==="taxi"){const x=new U(new st(.62,.22,.24),Te.taxiSign);x.position.set(0,1.6,-.15),i.add(x);const _=new U(new st(1.9,.14,3.6),Te.trim);_.position.set(0,.72,0),n.add(_)}u=Cs(i,[[-.86,1.42],[.86,1.42],[-.86,-1.36],[.86,-1.36]],e.wRadius,e.wWidth)}else if(r==="suv"){const v=new U(rn([[-2.36,.34],[2.36,.34],[2.42,.96],[1.96,1.12],[1.02,1.18],[.48,1.82],[-2.12,1.8],[-2.38,1.08]],1.86,.08),s);v.castShadow=!0,i.add(v);const f=new U(rn([[-2.16,1.18],[.92,1.18],[.46,1.74],[-2.02,1.72]],1.78,.03),Te.glass);n.add(f),[-.68,.68].forEach(x=>{const _=new U(new st(.08,.07,2.2),Te.trim);_.position.set(x,1.92,-.78),n.add(_)}),u=Cs(i,[[-.94,1.48],[.94,1.48],[-.94,-1.46],[.94,-1.46]],e.wRadius,e.wWidth)}else if(r==="sports"){const v=new U(rn([[-2.2,.2],[2.24,.18],[2.32,.44],[1.56,.66],[.78,.72],[.24,1.12],[-.72,1.12],[-1.62,.84],[-2.22,.78]],1.84,.08),s);v.castShadow=!0,i.add(v);const f=new U(rn([[-1.08,.78],[.74,.74],[.22,1.1],[-.66,1.09]],1.48,.04),Te.glass);n.add(f);const x=new U(new st(1.94,.07,.3),Te.trim);x.position.set(0,1.04,-2.06),n.add(x),u=Cs(i,[[-.92,1.38],[.92,1.38],[-.94,-1.32],[.94,-1.32]],e.wRadius,e.wWidth)}else if(r==="bus"){const v=new U(rn([[-5.1,.42],[5.1,.42],[5.18,1.8],[4.95,3.05],[-5,3.05],[-5.15,1.2]],2.38,.08),s);v.castShadow=!0,i.add(v);const f=new U(new st(2.58,1.08,9.65),Te.glass);f.position.set(0,2.02,.15),n.add(f),[-2.4,1.6].forEach(_=>{const y=new U(new st(1.5,.36,1.8),Te.trim);y.position.set(0,3.28,_),n.add(y)});const x=new U(new st(1.9,.28,.08),new me({color:16498468}));x.position.set(0,2.74,5.14),n.add(x),u=Cs(i,[[-1.16,3.2],[1.16,3.2],[-1.16,-2.55],[1.16,-2.55],[-1.16,-3.72],[1.16,-3.72]],e.wRadius,e.wWidth)}else{const v=new U(rn([[-2.68,.34],[2.62,.34],[2.72,1.08],[2.25,1.48],[1.72,2.28],[-2.68,2.28]],1.94,.07),s);v.castShadow=!0,i.add(v);const f=new U(new st(1.88,.72,.65),Te.glass);f.position.set(0,1.62,2.1),f.rotation.x=.48,n.add(f);const x=new U(new st(2.12,.24,3.2),new ut({color:3718648,roughness:.4}));x.position.set(0,1.42,-.82),n.add(x),u=Cs(i,[[-.96,1.62],[.96,1.62],[-.96,-1.58],[.96,-1.58]],e.wRadius,e.wWidth)}const d=new st(.38,.16,.1);[-e.indX*.85,e.indX*.85].forEach(v=>{const f=new U(d,Te.headlight);f.position.set(v,e.lightY,e.headZ),i.add(f)});const p=new st(.46,.15,.1);[-e.indX*.8,e.indX*.8].forEach(v=>{const f=new U(p,a);f.position.set(v,e.lightY+.06,e.tailZ),i.add(f)});const m=new st(.16,.12,.12);return[-1,1].forEach(v=>{const f=v>0?o:l,x=new U(m,f);x.position.set(v*e.indX,e.lightY-.02,e.headZ-.02);const _=new U(m,f);_.position.set(v*e.indX,e.lightY+.04,e.tailZ+.02),n.add(x,_)}),{root:i,detailGroup:n,headPool:h,wheels:u,brakeMat:a,leftIndMat:o,rightIndMat:l,spec:e,setLOD(v){n.visible=v},setNightMode(v){h.material.opacity=v?.58:0},updateLights(v,f,x){a.emissiveIntensity=v?3.8:.55,o.color.setHex(f===1&&x?16755200:3810304),l.color.setHex(f===-1&&x?16755200:3810304)},spinWheels(v,f){for(let x=0;x<u.length;x++)u[x].group.rotation.x+=v/u[x].radius*f},setSuspension(v=0,f=0,x=0){i.rotation.x=v,i.rotation.z=f;for(let _=0;_<Math.min(2,u.length);_++)u[_].group.rotation.y=x}}}const an=[-286,-222],di=[-150,-40,70,180],_e=.35,Fe=12,bn=3,Nr=[13114910,1920728,15067115,1013358,2042167,6583435,10105874,223649,14251782,3359061,4405450,16317180],mh=["sedan","sedan","suv","sports","taxi","van","bus"];class mv{constructor(t,e){this.scene=t,this.camera=e,this.time=0,this.isNight=!1,this.density="high",this.densityCounts={off:0,low:10,medium:18,high:26},this.group=new ue,this.scene.add(this.group),this.nodes=[],this.segments=[],this.signalLights=[],this.agents=[],this.parkedCars=[],this.wetOverlays=[],this.lampMats=[],this.lampPoolMats=[],this._buildRoadGraph(),this._buildRoadGeometry(),this._buildIntersectionsAndSignals(),this._buildParkedVehicles(),this._buildTrafficAgents()}_nodeIndex(t,e){return t*di.length+e}_buildRoadGraph(){for(let e=0;e<an.length;e++)for(let i=0;i<di.length;i++)this.nodes.push({id:this._nodeIndex(e,i),ix:e,iz:i,x:an[e],z:di[i],outgoing:[]});const t=(e,i,n)=>{const s=this.nodes[e],a=this.nodes[i],o=a.x-s.x,l=a.z-s.z,c=Math.hypot(o,l),h=o/c,u=l/c,d=-u,p=h,m={id:this.segments.length,from:e,to:i,axis:n,tx:h,tz:u,rx:d,rz:p,length:c,startX:s.x+d*bn,startZ:s.z+p*bn,endX:a.x+d*bn,endZ:a.z+p*bn};this.segments.push(m),s.outgoing.push(m.id)};for(let e=0;e<an.length;e++)for(let i=0;i<di.length-1;i++){const n=this._nodeIndex(e,i),s=this._nodeIndex(e,i+1);t(n,s,"ns"),t(s,n,"ns")}for(let e=0;e<di.length;e++){const i=this._nodeIndex(0,e),n=this._nodeIndex(1,e);t(i,n,"ew"),t(n,i,"ew")}}_buildRoadGeometry(){const t=_u(),e=Mu();e.map.repeat.set(2,18);const i=new ut({map:t.map,roughnessMap:t.roughnessMap,bumpMap:t.bumpMap,bumpScale:.04,roughness:.84,metalness:.08}),n=new ut({color:725532,roughness:.06,metalness:.88,transparent:!0,opacity:.08,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.wetOverlays.push(n);const s=new ut({color:4541784,roughness:.86,metalness:.08}),a=new ut({map:e.map,roughness:.8,metalness:.04}),o=new me({color:16436245}),l=new me({color:15067115}),c=di[0],h=di[di.length-1],u=h-c+Fe,d=(c+h)*.5;an.forEach(g=>{const S=new U(new st(Fe+6,14,u+4),s);S.position.set(g,_e-7.05,d),S.receiveShadow=!0,this.group.add(S);const C=new U(new he(Fe,u),i);C.rotation.x=-Math.PI/2,C.position.set(g,_e,d),C.receiveShadow=!0,this.group.add(C);const E=new U(new he(Fe,u),n);E.rotation.x=-Math.PI/2,E.position.set(g,_e+.015,d),this.group.add(E);for(let L=c+12;L<h-12;L+=9){if(di.some(P=>Math.abs(L-P)<9.5))continue;const I=new U(new he(.24,4.2),o);I.rotation.x=-Math.PI/2,I.position.set(g,_e+.025,L),this.group.add(I)}[-1,1].forEach(L=>{const I=new U(new he(.2,u),l);I.rotation.x=-Math.PI/2,I.position.set(g+L*(Fe*.5-.35),_e+.025,d),this.group.add(I);const P=new U(new st(3.2,.32,u),a);P.position.set(g+L*(Fe*.5+1.6),_e+.08,d),P.receiveShadow=!0,this.group.add(P)})});const p=an[0],m=an[1],v=m-p,f=(p+m)*.5;di.forEach(g=>{const S=new U(new st(v,14,Fe+4),s);S.position.set(f,_e-7.05,g),this.group.add(S);const C=new U(new he(v,Fe),i);C.rotation.x=-Math.PI/2,C.position.set(f,_e+.01,g),C.receiveShadow=!0,this.group.add(C);const E=new U(new he(v,Fe),n);E.rotation.x=-Math.PI/2,E.position.set(f,_e+.022,g),this.group.add(E);for(let L=p+12;L<m-12;L+=8.5){const I=new U(new he(3.8,.24),o);I.rotation.x=-Math.PI/2,I.position.set(L,_e+.03,g),this.group.add(I)}});const x=yu(),_=sv(),y=new ut({map:x.map,bumpMap:x.bumpMap,bumpScale:.1,roughness:.94}),M=new ut({map:_,alphaTest:.36,side:qe,roughness:.85}),T=new he(4.6,4.6),b=new ut({color:1975600,metalness:.8,roughness:.35});for(let g=0;g<di.length-1;g++){const S=(di[g]+di[g+1])*.5,C=new U(new st(44,14,90),a);C.position.set(f,_e-6.95,S),C.receiveShadow=!0,this.group.add(C),[-28,0,28].forEach(k=>{[-18,18].forEach(V=>{const G=new U(new Me(.16,.3,3.6,7),y);G.position.set(f+V,_e+1.8,S+k),G.castShadow=!0,this.group.add(G);const Z=new ue;Z.position.set(f+V,_e+4.85,S+k);for(let tt=0;tt<3;tt++){const pt=new U(T,M);pt.rotation.y=tt/3*Math.PI,pt.rotation.x=.14*(tt%2===0?1:-1),pt.castShadow=!0,Z.add(pt)}const q=new U(T,M);q.rotation.x=-Math.PI/2,q.position.y=.45,Z.add(q),this.group.add(Z)})});const E=new U(new Me(.11,.16,7.6,6),b);E.position.set(f,_e+3.85,S),this.group.add(E);const L=new ut({color:16774622,emissive:16765064,emissiveIntensity:.4});this.lampMats.push(L);const I=new U(new st(2.2,.2,.45),L);I.position.set(f,_e+7.65,S),this.group.add(I);const P=new me({map:Su(),transparent:!0,opacity:0,blending:Qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),z=new U(new he(24,24),P);z.rotation.x=-Math.PI/2,z.position.set(f,_e+.12,S),this.group.add(z),this.lampPoolMats.push(P)}}_buildIntersectionsAndSignals(){const t=new me({color:15659766}),e=new ut({color:1975600,metalness:.85,roughness:.3}),i=new st(.45,1.35,.38),n=new Ri(.12,8,8);this.nodes.forEach(s=>{[-1,1].forEach(g=>{for(let C=-4.2;C<=4.2;C+=1.4){const E=new U(new he(.7,2.5),t);E.rotation.x=-Math.PI/2,E.position.set(s.x+C,_e+.032,s.z+g*(Fe*.5+1.8)),this.group.add(E)}const S=new U(new he(Fe*.44,.42),t);S.rotation.x=-Math.PI/2,S.position.set(s.x-g*bn,_e+.034,s.z+g*(Fe*.5+3.8)),this.group.add(S)});const a=(s.ix+s.iz)%2===0?0:7,o=new me({color:3804429}),l=new me({color:3812362}),c=new me({color:670242}),h=new me({color:3804429}),u=new me({color:3812362}),d=new me({color:670242}),p=new U(new Me(.1,.14,5.8,6),e);p.position.set(s.x+Fe*.5+.85,_e+2.9,s.z+Fe*.5+.85),this.group.add(p);const m=new U(i,e);m.position.set(p.position.x,_e+5.7,p.position.z),this.group.add(m);const v=new U(n,o);v.position.set(p.position.x,_e+6.08,p.position.z+.2);const f=new U(n,l);f.position.set(p.position.x,_e+5.7,p.position.z+.2);const x=new U(n,c);x.position.set(p.position.x,_e+5.32,p.position.z+.2),this.group.add(v,f,x);const _=p.clone();_.position.set(s.x-Fe*.5-.85,_e+2.9,s.z-Fe*.5-.85),this.group.add(_);const y=new U(i,e);y.position.set(_.position.x,_e+5.7,_.position.z),y.rotation.y=Math.PI/2,this.group.add(y);const M=new U(n,h);M.position.set(_.position.x+.2,_e+6.08,_.position.z);const T=new U(n,u);T.position.set(_.position.x+.2,_e+5.7,_.position.z);const b=new U(n,d);b.position.set(_.position.x+.2,_e+5.32,_.position.z),this.group.add(M,T,b),this.signalLights.push({nodeId:s.id,offset:a,nsR:o,nsY:l,nsG:c,ewR:h,ewY:u,ewG:d,nsState:"green",ewState:"red"})})}_buildParkedVehicles(){const t=Ie(50211),e=new me({color:13751771}),i=[];[-112,-88,-68,-10,12,34,96,118,140].forEach(n=>{i.push({x:an[1]+Fe*.5+1.65,z:n,yaw:0})}),[-108,-76,18].forEach(n=>{i.push({x:an[0]-Fe*.5-1.65,z:n,yaw:Math.PI})}),i.forEach((n,s)=>{const a=new U(new he(2.8,.16),e);a.rotation.x=-Math.PI/2,a.position.set(n.x,_e+.26,n.z-3.1),this.group.add(a);const o=s===4?"van":s===7?"taxi":["sedan","suv","sports"][s%3],l=Nr[Math.floor(t()*Nr.length)],c=ph(o,l);c.root.position.set(n.x,_e+.22,n.z),c.root.rotation.y=n.yaw,c.updateLights(!1,0,!1),this.group.add(c.root),this.parkedCars.push(c)})}_buildTrafficAgents(){const t=Ie(77319),e=this.densityCounts.high;for(let i=0;i<e;i++){const n=mh[i%mh.length],s=Nr[Math.floor(t()*Nr.length)],a=ph(n,s);this.group.add(a.root);const o=i%this.segments.length,l=this.segments[o],c=i*19%Math.max(20,l.length-22)+10,h={id:i,type:n,len:pv(n),model:a,segId:o,dist:c,speed:a.spec.baseSpeed*(.85+t()*.28),cruiseSpeed:a.spec.baseSpeed*(.85+t()*.28),x:l.startX+l.tx*c,z:l.startZ+l.tz*c,yaw:Math.atan2(l.tx,l.tz),prevSpeed:a.spec.baseSpeed,pitch:0,roll:0,steerVisual:0,braking:!1,turnDir:0,nextSegId:-1,inTurn:!1,turnT:0,turnP0:new rt,turnP1:new rt,turnP2:new rt,active:!0};this._pickNextTurn(h),this.agents.push(h)}}_pickNextTurn(t){const e=this.segments[t.segId],i=this.nodes[e.to];let n=i.outgoing.filter(l=>this.segments[l].to!==e.from);n.length===0&&(n=i.outgoing);const s=n[Math.floor(Math.random()*n.length)];t.nextSegId=s;const a=this.segments[s],o=e.tx*a.tz-e.tz*a.tx;Math.abs(o)<.25?t.turnDir=0:t.turnDir=o<0?1:-1}setDensity(t){this.density=t in this.densityCounts?t:"high";const e=this.densityCounts[this.density];this.agents.forEach((i,n)=>{i.active=n<e,i.model.root.visible=i.active})}setNightFactor(t){this.isNight=t>.5,this.agents.forEach(e=>{e.model?.headPool?.material&&(e.model.headPool.material.opacity=Math.max(0,(t-.2)*.72))}),this.lampMats.forEach(e=>{e.emissiveIntensity=.28+t*2.9}),this.lampPoolMats.forEach(e=>{e.opacity=t*.46})}setNightMode(t){this.isNight=t,this.agents.forEach(e=>e.model.setNightMode(t)),this.lampMats.forEach(e=>{e.emissiveIntensity=t?3.2:.35})}setWetness(t){this.wetOverlays.forEach(e=>{e.opacity=$t(.06+t*.42,.05,.48)})}applyHitRecoil(t,e,i,n){t&&(t.hitTimer=1.65,t.knockVx=e*$t(n*14,3,18),t.knockVz=i*$t(n*14,3,18),t.spinVel=(Math.random()>.5?1:-1)*$t(n*2.4,.4,2.8),t.speed=0,t.braking=!0,t.pitch=-.055*$t(n,.3,1),t.roll=(Math.random()>.5?1:-1)*.08*$t(n,.3,1))}update(t){this.time+=t;const e=Math.sin(this.time*9.5)>0;for(let n=0;n<this.signalLights.length;n++){const s=this.signalLights[n],a=(this.time+s.offset)%14;a<5.5?(s.nsState="green",s.ewState="red"):a<7?(s.nsState="amber",s.ewState="red"):a<12.5?(s.nsState="red",s.ewState="green"):(s.nsState="red",s.ewState="amber"),s.nsR.color.setHex(s.nsState==="red"?16720404:3804429),s.nsY.color.setHex(s.nsState==="amber"?16436245:3812362),s.nsG.color.setHex(s.nsState==="green"?1108076:670242),s.ewR.color.setHex(s.ewState==="red"?16720404:3804429),s.ewY.color.setHex(s.ewState==="amber"?16436245:3812362),s.ewG.color.setHex(s.ewState==="green"?1108076:670242)}const i=this.camera?this.camera.position:null;for(let n=0;n<this.agents.length;n++){const s=this.agents[n];if(!s.active)continue;if(s.hitTimer&&s.hitTimer>0){s.hitTimer-=t,s.x+=(s.knockVx||0)*t,s.z+=(s.knockVz||0)*t,s.knockVx=(s.knockVx||0)*Math.exp(-t*4.8),s.knockVz=(s.knockVz||0)*Math.exp(-t*4.8),s.yaw=aa(s.yaw+(s.spinVel||0)*t),s.spinVel=(s.spinVel||0)*Math.exp(-t*5.2),s.pitch=Zt(s.pitch||0,0,5.5,t),s.roll=Zt(s.roll||0,0,5.5,t),s.model.updateLights(!0,0,e),s.model.root.position.set(s.x,_e,s.z),s.model.root.rotation.order="YXZ",s.model.root.rotation.y=s.yaw,s.model.setSuspension(s.pitch,s.roll,0);continue}if(s.inTurn){const h=Math.max(4.5,s.cruiseSpeed*.65);s.speed=Zt(s.speed,h,3.5,t),s.turnT+=s.speed/12.5*t;const u=Math.min(1,s.turnT),d=1-u,p=d*d*s.turnP0.x+2*d*u*s.turnP1.x+u*u*s.turnP2.x,m=d*d*s.turnP0.y+2*d*u*s.turnP1.y+u*u*s.turnP2.y,v=p-s.x,f=m-s.z;v*v+f*f>1e-4&&(s.yaw=aa(Math.atan2(v,f))),s.x=p,s.z=m,s.braking=!1,s.model.spinWheels(s.speed,t),s.model.updateLights(!1,s.turnDir,e),u>=1&&(s.inTurn=!1,s.segId=s.nextSegId,s.dist=Fe*.5+3.2,this._pickNextTurn(s))}else{const h=this.segments[s.segId],u=h.length-(Fe*.5+4.4);let d=s.cruiseSpeed,p=!1;const m=this.signalLights[h.to],v=h.axis==="ns"?m.nsState:m.ewState,f=u-s.dist;v!=="green"&&f>-.5&&f<20&&(f<3.6?(d=0,p=!0):(d=Math.min(d,f*.7),p=!0));for(let y=0;y<this.agents.length;y++){if(n===y)continue;const M=this.agents[y];if(!M.active||M.inTurn||M.segId!==s.segId)continue;const T=M.dist-s.dist-(s.len+M.len)*.5;T>-1&&T<18&&(T<3.6?(d=0,p=!0):(d=Math.min(d,Math.min(M.speed,T*.78)),d<s.speed-.8&&(p=!0)))}const x=d<s.speed?4.2:2.1;s.speed=Zt(s.speed,d,x,t),s.braking=p||s.speed<s.cruiseSpeed*.35&&d===0,s.dist+=s.speed*t,s.x=h.startX+h.tx*s.dist,s.z=h.startZ+h.tz*s.dist,s.yaw=Math.atan2(h.tx,h.tz);const _=h.length-s.dist<22?s.turnDir:0;if(s.model.spinWheels(s.speed,t),s.model.updateLights(s.braking,_,e),s.dist>=h.length-(Fe*.5+1.8)){const y=this.segments[s.nextSegId],M=this.nodes[h.to],T=Fe*.5+3.2;s.inTurn=!0,s.turnT=0,s.turnP0.set(s.x,s.z),s.turnP1.set(M.x+h.rx*bn*.45,M.z+h.rz*bn*.45),s.turnP2.set(y.startX+y.tx*T,y.startZ+y.tz*T)}}const a=(s.speed-(s.prevSpeed??s.speed))/Math.max(t,.01);s.prevSpeed=s.speed;const o=$t(-a*.0085,-.036,.028),l=s.inTurn?$t(s.turnDir*s.speed*.0052,-.045,.045):0,c=s.inTurn?s.turnDir*.34:0;if(s.pitch=Zt(s.pitch||0,o,7.5,t),s.roll=Zt(s.roll||0,l,7.5,t),s.steerVisual=Zt(s.steerVisual||0,c,8.5,t),s.model.root.position.set(s.x,_e,s.z),s.model.root.rotation.order="YXZ",s.model.root.rotation.y=s.yaw,s.model.setSuspension(s.pitch,s.roll,s.steerVisual),i){const h=(s.x-i.x)**2+(s.z-i.z)**2;s.model.setLOD(h<28900)}}}}let Ko=null,Zo=null,$o=null,Jo=null,Qo=null,jo=null,tl=null,el=null;function gv(){if(Ko||(Ko=Wx()),Zo||(Zo=Yx()),$o||($o=qs()),Jo||(Jo=Zx()),Qo||(Qo=ev()),jo||(jo=iv("42YOJ805")),tl||(tl=rv()),!el){const r=document.createElement("canvas");r.width=128,r.height=256;const t=r.getContext("2d"),e=t.createRadialGradient(64,128,18,64,128,96);e.addColorStop(0,"rgba(0,0,0,0.86)"),e.addColorStop(.55,"rgba(0,0,0,0.5)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,256),el=new We(r)}}function gh(r={}){gv();const{paintHex:t=13178908,accentHex:e=16777215,caliperHex:i=16761856,metalness:n=.82,roughness:s=.14,isPlayer:a=!1}=r,o=new ue,l=new ue;o.add(l);const c=new U(new he(2.72,5.55),new me({map:el,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));c.rotation.x=-Math.PI/2,c.position.y=.038,o.add(c);const h=new Ui({color:t,metalness:n,roughness:Math.max(.11,s),clearcoat:1,clearcoatRoughness:.032,reflectivity:1,iridescence:.36,iridescenceIOR:1.48,iridescenceThicknessRange:[140,440],normalMap:Jo,normalScale:new rt(.045,.045),clearcoatNormalScale:new rt(.01,.01),envMapIntensity:1.65}),u=new Ui({map:Ko,color:16777215,metalness:.38,roughness:.32,clearcoat:.95,clearcoatRoughness:.08,envMapIntensity:1.25}),d=new Ui({color:462102,metalness:.18,roughness:.04,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,reflectivity:1,envMapIntensity:1.55}),p=new Ui({color:658964,metalness:.25,roughness:.06,transparent:!0,opacity:.48,clearcoat:1,clearcoatRoughness:.03}),m=new Ui({color:e,metalness:.55,roughness:.18,clearcoat:1,clearcoatRoughness:.04}),v=new ut({color:12502996,metalness:.96,roughness:.18}),f=new ut({color:856085,metalness:.34,roughness:.62}),x=new ut({color:329224,metalness:.2,roughness:.85}),_=new ut({map:tl,color:16777215,roughness:.84,metalness:.08});new ut({color:2765117,metalness:.94,roughness:.2});const y=new ut({color:i,metalness:.42,roughness:.24}),M=new ut({map:Zo,metalness:.85,roughness:.32,emissive:16726784,emissiveIntensity:0}),T=new ut({color:16777215,emissive:13628671,emissiveIntensity:2.6,roughness:.08}),b=new ut({color:7012352,emissive:16717320,emissiveIntensity:1.65,roughness:.12}),g=new ut({color:a?3718648:e,emissive:a?959977:e,emissiveIntensity:1.25,roughness:.15}),S=new ut({color:9147813,metalness:.98,roughness:.15}),C=new ut({color:10033947,metalness:.72,roughness:.28,emissive:4524554,emissiveIntensity:.45}),E=new ts;E.moveTo(-2.26,.21),E.lineTo(2.26,.17),E.lineTo(2.4,.29),E.lineTo(2.24,.48),E.lineTo(1.72,.62),E.lineTo(.88,.71),E.lineTo(.32,1.12),E.lineTo(-.38,1.15),E.lineTo(-1.12,1.04),E.lineTo(-1.82,.85),E.lineTo(-2.3,.81),E.lineTo(-2.33,.34),E.closePath();const L=new wn(E,{depth:1.68,bevelEnabled:!0,bevelThickness:.13,bevelSize:.075,bevelSegments:5,curveSegments:18});L.translate(0,0,-.84),L.rotateY(-Math.PI/2);const I=new U(L,h);I.castShadow=!0,I.receiveShadow=!0,l.add(I);const P=new U(new st(.76,.06,.56),f);P.position.set(0,.68,1.56),P.rotation.x=.14,l.add(P);for(let F=-2;F<=2;F++){const Y=new U(new st(.72,.018,.045),u);Y.position.set(0,.715-F*.012,1.56+F*.095),Y.rotation.x=.38,l.add(Y)}[-.14,.14].forEach(F=>{const Y=new U(new st(.08,.025,1.38),m);Y.position.set(F,.715,1.54),Y.rotation.x=.11,l.add(Y)}),[-.9,.9].forEach(F=>{const Y=new U(new st(.016,.42,.016),x);Y.position.set(F,.54,.76),Y.rotation.x=-.22,l.add(Y);const at=new U(new st(.016,.46,.016),x);at.position.set(F,.56,-.58),at.rotation.x=.18,l.add(at);const bt=new U(new st(.018,.018,1.65),x);bt.position.set(F*1.02,.48,.1),l.add(bt)});const z=(F,Y,at,bt,R)=>{const w=new ts;w.moveTo(-at/2,0),w.lineTo(-at*.42,bt*.88),w.lineTo(-at*.18,bt*1.04),w.lineTo(at*.22,bt*1.02),w.lineTo(at*.44,bt*.82),w.lineTo(at/2,0),w.closePath();const H=new wn(w,{depth:R,bevelEnabled:!0,bevelThickness:.085,bevelSize:.055,bevelSegments:4,curveSegments:14});H.translate(0,0,-R/2),H.rotateY(-Math.PI/2);const it=new U(H,h);return it.position.set(F,.24,Y),it.castShadow=!0,it.receiveShadow=!0,it};l.add(z(-.92,1.38,1.36,.45,.25)),l.add(z(.92,1.38,1.36,.45,.25)),l.add(z(-.97,-1.32,1.48,.51,.29)),l.add(z(.97,-1.32,1.48,.51,.29)),[-.9,.9].forEach(F=>{for(let Y=0;Y<4;Y++){const at=new U(new st(.18,.018,.045),f);at.position.set(F,.74,1.24+Y*.095),at.rotation.x=.28,l.add(at)}});const k=new Me(.415,.415,.48,18);k.rotateZ(Math.PI/2),[[-.86,1.38],[.86,1.38],[-.89,-1.32],[.89,-1.32]].forEach(([F,Y])=>{const at=new U(k,f);at.position.set(F,.36,Y),l.add(at)});const V=new ts;V.moveTo(-1.05,.8),V.lineTo(.86,.73),V.lineTo(.32,1.15),V.lineTo(-.36,1.18),V.lineTo(-.88,1.09),V.closePath();const G=new wn(V,{depth:1.38,bevelEnabled:!0,bevelThickness:.055,bevelSize:.035,bevelSegments:2});G.translate(0,0,-.69),G.rotateY(-Math.PI/2),l.add(new U(G,d));const Z=new U(new st(1.24,.06,.8),u);Z.position.set(0,1.195,-.22),Z.castShadow=!0,l.add(Z);const q=new U(new st(.28,.14,.72),u);q.position.set(0,1.265,-.34),q.castShadow=!0,l.add(q);const tt=new U(new st(.22,.09,.04),f);tt.position.set(0,1.27,.03),l.add(tt),[-.32,.32].forEach(F=>{const Y=new U(new st(.36,.42,.14),f);Y.position.set(F,.82,-.25),Y.rotation.x=-.24,l.add(Y)});const pt=new U(new st(1.24,.16,.32),f);pt.position.set(0,.79,.46),l.add(pt);const Rt=new U(new st(.98,.1,1.05),f);Rt.position.set(0,.86,-1.28),l.add(Rt),[-.2,.2].forEach(F=>{const Y=new U(new st(.18,.08,.78),C);Y.position.set(F,.92,-1.26),l.add(Y)});for(let F=0;F<4;F++){const Y=new U(new st(.76,.042,.14),u);Y.position.set(0,1.06-F*.048,-.96-F*.21),Y.rotation.x=.28,l.add(Y)}const Wt=new U(new he(.84,.96),p);Wt.rotation.x=-Math.PI/2+.18,Wt.position.set(0,1.04,-1.26),l.add(Wt),[-.56,.56].forEach(F=>{const Y=new ts;Y.moveTo(-1.92,.82),Y.lineTo(-.56,1.13),Y.lineTo(-.78,.94),Y.lineTo(-1.92,.76),Y.closePath();const at=new wn(Y,{depth:.16,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:2});at.translate(0,0,-.08),at.rotateY(-Math.PI/2);const bt=new U(at,h);bt.position.x=F,bt.castShadow=!0,l.add(bt)}),[-1,1].forEach(F=>{const Y=new U(new st(.09,.36,.78),f);Y.position.set(F*.98,.56,-.58),l.add(Y);const at=new U(new st(.14,.32,.08),h);at.position.set(F*1.02,.56,-.26),at.rotation.y=F>0?-.35:.35,l.add(at);const bt=new U(new st(.18,.06,1.98),u);bt.position.set(F*1.03,.155,.04),bt.castShadow=!0,l.add(bt);const R=new U(new st(.05,.02,1.88),g);R.position.set(F*.96,.115,.04),l.add(R),[.31,.43].forEach((it,et)=>{const ht=new U(new st(.16,.022,.34-et*.06),u);ht.position.set(F*.99,it,2.04-et*.05),ht.rotation.x=.24,ht.rotation.z=F>0?-.18:.18,l.add(ht)});const w=new U(new st(.24,.032,.07),u);w.position.set(F*.88,.86,.56),l.add(w);const H=new U(new st(.24,.09,.17),h);H.position.set(F*1.04,.89,.53),l.add(H)});const J=new U(new st(2.12,.05,.62),u);J.position.set(0,.15,2.26),J.castShadow=!0,l.add(J),[-1.06,1.06].forEach(F=>{const Y=new U(new st(.035,.22,.42),u);Y.position.set(F,.23,2.24),l.add(Y)});const _t=new U(new st(1.38,.25,.08),f);_t.position.set(0,.3,2.4),l.add(_t);for(let F=-2;F<=2;F++){const Y=new U(new st(.024,.22,.12),u);Y.position.set(F*.26,.3,2.41),l.add(Y)}const Lt=new ut({map:Qo,roughness:.76,metalness:.42}),Gt=new U(new st(1.92,.36,.08),Lt);Gt.position.set(0,.64,-2.35),l.add(Gt);const mt=new U(new st(2.02,.24,.34),u);mt.position.set(0,.22,-2.29),l.add(mt);for(let F=-3;F<=3;F++){const Y=new U(new st(.03,.22,.38),u);Y.position.set(F*.28,.22,-2.34),l.add(Y)}[-.56,.56].forEach(F=>{const Y=new U(new st(.11,.46,.14),u);Y.position.set(F,.38,-2.38),Y.rotation.z=F>0?.38:-.38,l.add(Y)});const Nt=new U(new he(.46,.23),new ut({map:jo,roughness:.45,metalness:.1}));Nt.rotation.y=Math.PI,Nt.position.set(0,.39,-2.465),l.add(Nt);const de=new U(new st(.32,.024,.03),v);de.position.set(0,.85,-2.37),l.add(de),[-.12,.12].forEach(F=>{const Y=new U(new st(.05,.015,.02),new me({color:15135487}));Y.position.set(F,.525,-2.43),l.add(Y)});const Bt=new ut({color:2764858,metalness:.78,roughness:.35});[-.24,.24].forEach(F=>{const Y=new U(new Me(.022,.022,.92,8),Bt);Y.position.set(F,.98,-.78),Y.rotation.x=.72,l.add(Y)}),[-.22,.22].forEach(F=>{const Y=new U(new Me(.072,.076,.24,18),S);Y.rotation.x=Math.PI/2,Y.position.set(F,.62,-2.41),l.add(Y);const at=new U(new Me(.056,.056,.25,14),f);at.rotation.x=Math.PI/2,at.position.set(F,.62,-2.415),l.add(at)});const It=new ue,ee=new me({color:3718648,transparent:!0,opacity:.92,blending:Qe,depthWrite:!1}),nt=new ss(.088,.68,8);nt.rotateX(-Math.PI/2),[-.22,.22].forEach(F=>{const Y=new U(nt,ee);Y.position.set(F,.62,-2.78),It.add(Y)}),It.visible=!1,l.add(It),[-.44,.44].forEach(F=>{const Y=new U(new st(.055,.44,.26),u);Y.position.set(F,1,-1.98),Y.rotation.x=.22,Y.castShadow=!0,l.add(Y)});const ct=new ue;ct.position.set(0,1.22,-2.08),l.add(ct);const dt=new U(new st(1.98,.044,.3),u);dt.castShadow=!0,ct.add(dt);const Ct=new U(new st(1.96,.022,.08),m);Ct.position.set(0,.032,-.14),Ct.rotation.x=.22,ct.add(Ct),[-.99,.99].forEach(F=>{const Y=new U(new st(.036,.22,.44),u);Y.position.set(F,-.02,-.02),Y.castShadow=!0,ct.add(Y);const at=new U(new st(.044,.028,.36),g);at.position.set(F,.06,-.02),ct.add(at)});const xt=[];[-.72,.72].forEach(F=>{const Y=new U(new st(.42,.065,.14),T);Y.position.set(F,.55,2.27),Y.rotation.y=F>0?-.34:.34,Y.rotation.z=F>0?.14:-.14,l.add(Y);const at=new Nn(new fn({map:$o,color:13693183,transparent:!0,opacity:.32,blending:Qe,depthWrite:!1}));at.position.set(F,.55,2.38),at.scale.set(1.3,.72,1),l.add(at),xt.push(at)});const Xt=[];a&&[-.68,.68].forEach(F=>{const Y=new yf(15661311,0,105,Math.PI/5,.58,1.25);Y.position.set(F,.62,2.34),Y.target.position.set(F*.4,-.25,30),l.add(Y),l.add(Y.target),Xt.push(Y)});const Ut=a?new Wo(3718648,0,7.5,1.8):null;Ut&&(Ut.position.set(0,.25,0),l.add(Ut)),[-1,1].forEach(F=>{const Y=new U(new st(.56,.19,.08),f);Y.position.set(F*.64,.72,-2.37),l.add(Y);const at=new U(new st(.46,.045,.05),b);at.position.set(F*.62,.72,-2.41),l.add(at);const bt=new U(new st(.2,.038,.05),b);bt.position.set(F*.8,.76,-2.41),bt.rotation.z=F*.52,l.add(bt);const R=new U(new st(.2,.038,.05),b);R.position.set(F*.8,.68,-2.41),R.rotation.z=-F*.52,l.add(R);const w=new U(new he(.56,.19),d);w.rotation.y=Math.PI,w.position.set(F*.64,.72,-2.445),l.add(w)});const Qt=new U(new st(.14,.06,.05),b);Qt.position.set(0,.18,-2.43),l.add(Qt);const jt=[],ce=[];[{x:-.96,y:.35,z:1.38,front:!0,width:.3,radius:.35},{x:.96,y:.35,z:1.38,front:!0,width:.3,radius:.35},{x:-.99,y:.37,z:-1.32,front:!1,width:.36,radius:.37},{x:.99,y:.37,z:-1.32,front:!1,width:.36,radius:.37}].forEach(F=>{const Y=new ue;Y.position.set(F.x,F.y,F.z),o.add(Y),F.front&&ce.push(Y);const at=F.x>0?1:-1,bt=new U(new st(.068,.16,.105),y);bt.position.set(at*-.02,.04,F.front?-.18:.18),Y.add(bt);const R=new ue;Y.add(R);const w=new Me(F.radius,F.radius,F.width,32);w.rotateZ(Math.PI/2);const H=new U(w,_);H.castShadow=!0,H.receiveShadow=!0,R.add(H);const it=new cn(F.radius*.9,.038,10,32);it.rotateY(Math.PI/2),[-1,1].forEach(N=>{const $=new U(it,_);$.position.x=N*(F.width*.43),R.add($)});const et=new cn(F.radius*.72,.018,10,28);et.rotateY(Math.PI/2);const ht=new U(et,v);ht.position.x=at*(F.width*.505),R.add(ht);const vt=new cs(F.radius*.71,24);vt.rotateY(at>0?Math.PI/2:-Math.PI/2);const Q=new U(vt,f);Q.position.x=at*(F.width*.502),R.add(Q);const j=new cs(F.radius*.56,22);j.rotateY(at>0?Math.PI/2:-Math.PI/2);const gt=new U(j,M);gt.position.x=at*(F.width*.508),R.add(gt);for(let N=0;N<5;N++){const $=N/5*Math.PI*2;[-.17,.17].forEach(ot=>{const ft=$+ot,Mt=new U(new st(.028,F.radius*.68,.032),v);Mt.position.set(at*(F.width*.522),Math.cos(ft)*F.radius*.35,Math.sin(ft)*F.radius*.35),Mt.rotation.x=$+ot*1.4,R.add(Mt)})}const Dt=new U(new Me(.068,.068,.055,8),y);Dt.rotation.z=Math.PI/2,Dt.position.x=at*(F.width*.542),R.add(Dt),bt.position.x=at*(F.width*.514),jt.push({spinGroup:R,radius:F.radius,front:F.front,x:F.x,z:F.z})});function Le(F){if(h.color.setHex(F.hex),h.metalness=F.metalness??.82,h.roughness=F.roughness??.14,m.color.setHex(F.accent??16777215),y.color.setHex(F.caliper??16761856),a){const Y=F.id==="rosso"?16730670:F.id==="verde"?3462041:F.id==="papaya"?16486972:3718648;g.color.setHex(Y),g.emissive.setHex(Y),Ut&&Ut.color.setHex(Y)}}function Vt(F){T.emissiveIntensity=F?4.8:2.2,g.emissiveIntensity=F?2.9:.75,xt.forEach(Y=>{Y.material.opacity=F?.92:.25,Y.scale.set(F?2.7:1.15,F?1.55:.68,1)}),Xt.forEach(Y=>{Y.intensity=F?72:0}),Ut&&(Ut.intensity=F?3.8:.55)}function ie(F,Y){const at=Y.forwardSpeed||0;jt.forEach(it=>{it.spinGroup.rotation.x+=at/it.radius*F});const bt=Y.visualSteer||0;ce.forEach(it=>{it.rotation.y=bt}),l.rotation.x=Y.pitch||0,l.rotation.z=Y.roll||0,l.position.y=Y.bounce||0;const R=Y.braking>.35?.4:Y.boosting?-.16:.08;ct.rotation.x+=(R-ct.rotation.x)*Math.min(1,F*10);const w=Y.braking>.12;b.emissiveIntensity=w?5.6:1.45,M.emissiveIntensity=(Y.brakeHeat||0)*3.4;const H=Y.flameTimer>0||Y.boosting;if(It.visible=H,H){const it=.75+Math.random()*.75;It.scale.set(1,1,Y.boosting?1.75*it:it),ee.color.setHex(Y.boosting?3718648:16743209)}}return{root:o,bodyTilt:l,wheels:jt,setPaint:Le,setNightMode:Vt,updateVisuals:ie,dispose(){o.traverse(F=>{F.geometry&&F.geometry.dispose(),F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.dispose()):F.material.dispose())})}}}const Ur=[0,74,118,162,206,250,294,342];class xh{constructor(t,e,i,n=!1){this.id=t,this.name=e,this.model=i,this.isPlayer=n,this.x=0,this.y=0,this.z=0,this.vx=0,this.vz=0,this.yaw=0,this.yawRate=0,this.forwardSpeed=0,this.lateralSpeed=0,this.speedKmh=0,this.gear=1,this.rpmNorm=.14,this.shiftCutTimer=0,this.flameTimer=0,this.steerInput=0,this.visualSteer=0,this.throttle=0,this.braking=0,this.handbrake=!1,this.boosting=!1,this.boostFuel=1,this.slipstreaming=!1,this.brakeHeat=0,this.tireSlip=0,this.pitch=0,this.pitchVel=0,this.roll=0,this.rollVel=0,this.bounce=0,this.bounceVel=0,this.slopePitch=0,this.prevSpeed=0,this.wheelbase=2.7,this.maxSpeedMs=89,this.surface="asphalt",this.wrongWay=!1,this.trackIndex=-1,this.progressNorm=0,this.prevProgressNorm=0,this.lap=1,this.totalProgress=0,this.lapStartTime=0,this.currentLapTime=0,this.bestLapTime=1/0,this.finished=!1,this.finishTime=0,this.topSpeedKmh=0,this.aiSkill=1,this.aiLane=0,this.aiLaneTimer=0,this.colorHex=16730670,this.skidCooldown=0,this.smokeCooldown=0}reset(t){this.x=t.x,this.y=t.y,this.z=t.z,this.yaw=t.yaw,this.vx=0,this.vz=0,this.yawRate=0,this.forwardSpeed=0,this.lateralSpeed=0,this.speedKmh=0,this.gear=1,this.rpmNorm=.14,this.shiftCutTimer=0,this.flameTimer=0,this.steerInput=0,this.visualSteer=0,this.throttle=0,this.braking=0,this.boosting=!1,this.boostFuel=1,this.slipstreaming=!1,this.brakeHeat=0,this.tireSlip=0,this.pitch=0,this.pitchVel=0,this.roll=0,this.rollVel=0,this.bounce=0,this.bounceVel=0,this.slopePitch=0,this.prevSpeed=0,this.wheelbase=2.7,this.maxSpeedMs=89,this.surface="asphalt",this.wrongWay=!1,this.trackIndex=t.index??-1,this.progressNorm=.99,this.prevProgressNorm=.99,this.lap=0,this.totalProgress=-.02+(t.index??0)%100*1e-4,this.lapStartTime=0,this.currentLapTime=0,this.bestLapTime=1/0,this.finished=!1,this.finishTime=0,this.topSpeedKmh=0,this.syncTransform()}step(t,e,i,n,s,a=!0,o=0,l=null){const c=i.sampleAtPosition(this.x,this.z,this.trackIndex);this.trackIndex=c.index,this.surface=c.surface;const h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=-Math.cos(this.yaw),p=Math.sin(this.yaw);let m=this.vx*h+this.vz*u,v=this.vx*d+this.vz*p;this.throttle=a?$t(e.throttle,0,1):0,this.braking=a?$t(e.brake,0,1):0,this.handbrake=a&&!!e.handbrake;const f=$t(Math.abs(m)/88,0,1),x=$t(.46-f*.34,.115,.46),_=6.2-f*1.4,M=Math.abs(e.steer)>.01?_:9.5;if(this.steerInput=Zt(this.steerInput,$t(e.steer,-1,1),M,t),this.visualSteer=this.steerInput*x,!a){const R=$t(e.throttle||0,0,1);return this.rpmNorm=Zt(this.rpmNorm,.16+R*.72,9,t),this.y=c.groundY,this.pitch=Zt(this.pitch,-R*.014,12,t),this.syncTransform(),this.model.updateVisuals(t,this),c}const T=l?.gripMult??1,b=l?.wetness??0;let g=1*T,S=.085;this.surface==="mud"?(g=.72*T,S=.24):this.surface==="curb"?(g=.94*T,S=.12):this.surface==="gravel"?(g=.52,S=1.35):this.surface==="grass"&&(g=.58,S=.92);const C=!!e.boost&&this.boostFuel>.04&&m>10&&this.throttle>.2;if(this.boosting=C,this.boosting)this.boostFuel=Math.max(0,this.boostFuel-t*.26);else{const R=.032+(this.braking>.3&&Math.abs(m)>22?.095:0)+(this.slipstreaming?.075:0);this.boostFuel=Math.min(1,this.boostFuel+t*R)}this.shiftCutTimer>0&&(this.shiftCutTimer-=t),this.flameTimer>0&&(this.flameTimer-=t);const E=Math.abs(m*3.6),L=$t(1-E/355,.22,1),I=this.isPlayer?1:this.aiSkill,P=26.8*L*I,z=this.boosting?11.5:0,k=this.slipstreaming?4.2:0;let V=0;if(this.throttle>0&&m>=-2){const R=this.shiftCutTimer>0?.25:1;V+=this.throttle*(P+z+k)*R}else this.throttle>0&&m<-2&&(V+=this.throttle*34);this.braking>0&&(m>1.5?V-=this.braking*38.5*g:V-=this.braking*14.5),this.handbrake&&Math.abs(m)>3&&(V-=Math.sign(m)*16.5);const G=this.boosting?.00205:.00248,Z=m*Math.abs(m)*G,q=m*S;V-=Z+q,m+=V*t;const tt=this.boosting?96.5:this.maxSpeedMs;m=$t(m,-16.5,tt);const pt=this.visualSteer,Rt=Math.tan(pt),Wt=$t(Math.abs(m)/1.2,0,1);let J=m/this.wheelbase*Rt*Wt;const _t=1+m*m*22e-5,Lt=(this.handbrake?11:18.5)*g*_t;if(Math.abs(m)>6){const R=Lt/Math.abs(m);J=$t(J,-R,R)}this.yawRate=Zt(this.yawRate,J,this.handbrake?7.5:14,t),this.yaw=aa(this.yaw+this.yawRate*t);const Gt=(this.handbrake?4.8:20.5)*g*_t;v=Zt(v,0,Gt,t),!this.handbrake&&this.surface==="asphalt"&&Math.abs(v)<.35&&(v=0);const mt=Math.sin(this.yaw),Nt=Math.cos(this.yaw),de=-Math.cos(this.yaw),Bt=Math.sin(this.yaw);this.vx=mt*m+de*v,this.vz=Nt*m+Bt*v,this.forwardSpeed=m,this.lateralSpeed=v,this.speedKmh=Math.abs(m)*3.6,this.speedKmh>this.topSpeedKmh&&(this.topSpeedKmh=this.speedKmh),this.x+=this.vx*t,this.z+=this.vz*t;const It=i.sampleAtPosition(this.x,this.z,this.trackIndex),ee=i.barrierOffset-1.38;if(Math.abs(It.lateral)>ee){const R=Math.sign(It.lateral),w=Math.abs(It.lateral)-ee;this.x-=It.right.x*R*w,this.z-=It.right.z*R*w;const H=this.vx*It.right.x*R+this.vz*It.right.z*R;if(H>0){this.vx-=It.right.x*R*H*1.28,this.vz-=It.right.z*R*H*1.28,this.vx*=.88,this.vz*=.88;const it=$t(H/18,.15,1);if(this.applyImpactJolt(it,-It.right.x*R,-It.right.z*R),H>2.2){if(n){const et=this.x+It.right.x*R*.9,ht=this.z+It.right.z*R*.9;n.emitSparks(et,It.groundY,ht,Math.floor(10+it*18),-It.right.x*R,-It.right.z*R),n.emitSmoke(et,It.groundY+.35,ht,12106948,.95+it*.8,.38,1.05,this.vx*.25,this.vz*.25)}this.isPlayer&&s&&s.playImpact(it)}}this.forwardSpeed=this.vx*mt+this.vz*Nt}this.y=Zt(this.y,It.groundY,24,t);const nt=this.gear;let ct=1;if(m<-1)ct=0;else for(let R=1;R<Ur.length;R++){if(this.speedKmh<=Ur[R]){ct=R;break}ct=7}if(ct!==nt&&(ct>nt&&ct>=2&&(this.shiftCutTimer=.085,this.flameTimer=.14,this.isPlayer&&s&&s.playShiftPop()),this.gear=ct),this.gear===0)this.rpmNorm=$t(.2+this.speedKmh/65,.2,.95);else{const R=this.gear===1?0:Ur[this.gear-1]*.62,w=Ur[this.gear];this.rpmNorm=$t((this.speedKmh-R)/Math.max(w-R,1),.15,1)}const dt=Math.abs(v)/Math.max(8,Math.abs(m)*.55)+(this.handbrake&&Math.abs(m)>6?.6:0);this.tireSlip=Zt(this.tireSlip,$t(dt,0,1.4),10,t);const Ct=this.braking>.2&&this.speedKmh>55?this.braking*$t(this.speedKmh/200,.2,1.2):0;this.brakeHeat=Zt(this.brakeHeat,Ct,Ct>0?3.8:.75,t);const xt=(m-this.prevSpeed)/Math.max(t,.008);this.prevSpeed=m;const Xt=$t(-xt*.00145,-.042,.036),Ut=$t(this.yawRate*m*.00155,-.056,.056),Qt=68,jt=11.8;this.pitchVel+=((Xt-this.pitch)*Qt-this.pitchVel*jt)*t,this.pitch+=this.pitchVel*t;const ce=62,O=11.2;this.rollVel+=((Ut-this.roll)*ce-this.rollVel*O)*t,this.roll+=this.rollVel*t;const Le=this.surface==="curb"&&this.speedKmh>20?Math.sin(o*46)*.036:this.surface==="mud"&&this.speedKmh>12?(Math.sin(o*29)*.024+(Math.random()-.5)*.026)*$t(this.speedKmh/90,.2,1):this.surface==="gravel"||this.surface==="grass"?(Math.random()-.5)*.032*$t(this.speedKmh/60,0,1):0;this.bounceVel+=((Le-this.bounce)*185-this.bounceVel*19.5)*t,this.bounce+=this.bounceVel*t,this.skidCooldown-=t,this.smokeCooldown-=t;const Vt=-1.32,ie=.94,F=this.throttle>.78&&this.gear===1&&this.speedKmh>6&&this.speedKmh<68&&this.surface==="asphalt",Y=this.tireSlip>.28||this.braking>.7&&this.speedKmh>85||this.handbrake&&this.speedKmh>18;if(n&&(Y||F)&&this.surface!=="grass"){if(this.skidCooldown<=0&&this.surface==="asphalt"&&(this.skidCooldown=.028,[-ie,ie].forEach(R=>{n.addSkidMark(this.x+mt*Vt+de*R,this.y,this.z+Nt*Vt+Bt*R,this.yaw,$t(this.speedKmh*.016,.65,1.8))})),this.smokeCooldown<=0){this.smokeCooldown=F?.036:.038;const R=F?.42:this.handbrake?.48:.36,w=F?15857145:15001839;[-ie,ie].forEach(H=>{n.emitSmoke(this.x+mt*Vt+de*H,this.y,this.z+Nt*Vt+Bt*H,w,.92,R,1.15,this.vx*.35,this.vz*.35)})}}else if(n&&this.surface==="mud"&&this.speedKmh>14)this.smokeCooldown<=0&&(this.smokeCooldown=.038,[-ie,ie].forEach(R=>{n.addSkidMark(this.x+mt*Vt+de*R,this.y,this.z+Nt*Vt+Bt*R,this.yaw,$t(this.speedKmh*.018,.7,2)),n.emitSmoke(this.x+mt*(Vt-.45)+de*R,this.y+.14,this.z+Nt*(Vt-.45)+Bt*R,Math.random()>.4?6046252:8150078,1.15+this.speedKmh/240*.75,.48,1.1,this.vx*.28,this.vz*.28)}));else if(n&&(this.surface==="gravel"||this.surface==="grass")&&this.speedKmh>18){if(this.smokeCooldown<=0){this.smokeCooldown=.05;const R=this.surface==="gravel"?11904137:7307098;[-ie,ie].forEach(w=>{n.emitSmoke(this.x+mt*Vt+de*w,this.y,this.z+Nt*Vt+Bt*w,R,1.22,.44,1.05,this.vx*.25,this.vz*.25)})}}else n&&b>.52&&this.surface==="asphalt"&&this.speedKmh>75&&this.smokeCooldown<=0&&(this.smokeCooldown=.044,[-ie,ie].forEach(R=>{n.emitSmoke(this.x+mt*(Vt-.5)+de*R,this.y+.18,this.z+Nt*(Vt-.5)+Bt*R,13624311,1.05+this.speedKmh/300*.65,.28*b,.68,this.vx*.2,this.vz*.2)}));const at=mt*It.tangent.x+Nt*It.tangent.z;this.wrongWay=at<-.35&&this.speedKmh>12,this.prevProgressNorm=this.progressNorm,this.progressNorm=It.progressNorm;const bt=this.progressNorm-this.prevProgressNorm;if(bt<-.65){if(this.lap+=1,this.lap>=2&&this.lapStartTime>0){const R=o-this.lapStartTime;R>8&&R<this.bestLapTime&&(this.bestLapTime=R)}this.lapStartTime=o,this.onCrossedLine=!0}else bt>.65?(this.lap-=1,this.onCrossedLine=!1):this.onCrossedLine=!1;return this.currentLapTime=this.lap>=1?Math.max(0,o-this.lapStartTime):0,this.totalProgress=Math.max(-.1,this.lap-1+this.progressNorm),this.syncTransform(It.tangent),this.model.updateVisuals(t,this),It}applyImpactJolt(t,e,i){const n=$t(t,.1,1),s=Math.sin(this.yaw),a=Math.cos(this.yaw),o=-Math.cos(this.yaw),l=Math.sin(this.yaw),c=e*s+i*a,h=e*o+i*l;this.pitchVel+=-c*n*.95,this.rollVel+=h*n*1.15,this.bounceVel+=n*.48}syncTransform(t=null){if(this.model.root.position.set(this.x,this.y,this.z),this.model.root.rotation.order="YXZ",this.model.root.rotation.y=this.yaw,t){const e=-Math.asin($t(t.y,-.35,.35)),i=Math.sin(this.yaw)*t.x+Math.cos(this.yaw)*t.z,n=e*i;this.slopePitch=this.slopePitch+(n-this.slopePitch)*.22,this.model.root.rotation.x=this.slopePitch}}}function vh(r,t,e,i,n){const s=e.samples,a=t.trackIndex>=0?t.trackIndex:0;t.aiLaneTimer-=r,t.aiLaneTimer<=0&&(t.aiLaneTimer=3.5+Math.random()*4.5,t.aiLane=(Math.random()-.5)*7.2);let o=0;for(let E=0;E<i.length;E++){const L=i[E];if(L===t)continue;const I=L.x-t.x,P=L.z-t.z,z=Math.hypot(I,P);if(z>.1&&z<13){const k=Math.sin(t.yaw),V=Math.cos(t.yaw),G=I*k+P*V;if(G>1.5&&G<12){const Z=-Math.cos(t.yaw),q=Math.sin(t.yaw),tt=I*Z+P*q;Math.abs(tt)<3.2&&(o+=tt>0?-3.4:3.4)}}}const l=$t(t.aiLane+o,-e.roadHalfWidth+2.2,e.roadHalfWidth-2.2),c=Math.round($t(5+t.speedKmh*.055,5,18)),h=bi(a+c,s),u=e.points[h],d=e.rights[h],p=u.x+d.x*l,m=u.z+d.z*l,v=Math.atan2(p-t.x,m-t.z),f=aa(v-t.yaw),x=$t(f*2.45,-1,1);let _=0;for(let E=2;E<=26;E++){const L=Math.abs(e.curvatures[bi(a+E,s)]);L>_&&(_=L)}const y=t.totalProgress-n;let M=1;y>.18?M=.9:y>.08?M=.95:y<-.15&&(M=1.07);const b=(_>.014?122:_>.01?156:_>.007?198:_>.0045?245:315)*(.94+(t.aiSkill-.95)*.65)*M;let g=1,S=0;t.speedKmh>b+22?(g=0,S=$t((t.speedKmh-b)/65,.25,.95)):t.speedKmh>b+4&&(g=.35,S=.15);const C=y<-.05&&_<.004&&t.boostFuel>.55;return{steer:x,throttle:g,brake:S,handbrake:!1,boost:C}}class xv{constructor(t){this.scene=t,this.smokeVariants=[En(101),En(247),En(519)],this.maxParticles=220,this.particles=[];for(let s=0;s<this.maxParticles;s++){const a=new fn({map:this.smokeVariants[s%this.smokeVariants.length],color:15133166,transparent:!0,opacity:0,depthWrite:!1}),o=new Nn(a);o.visible=!1,t.add(o),this.particles.push({sprite:o,vel:new D,age:0,life:1,baseSize:.9,maxSize:3.4,baseOpacity:.42,rotSpeed:0,curlPhase:0,curlAmp:0,active:!1})}this.pCursor=0,this.maxSparks=80,this.sparkPositions=new Float32Array(this.maxSparks*3),this.sparkData=[];for(let s=0;s<this.maxSparks;s++)this.sparkData.push({vel:new D,age:1,life:1,active:!1}),this.sparkPositions[s*3+1]=-999;this.sparkGeo=new be,this.sparkGeo.setAttribute("position",new Be(this.sparkPositions,3)),this.sparkMat=new Gs({color:16765286,size:.42,transparent:!0,opacity:.95,blending:Qe,depthWrite:!1}),this.sparkPoints=new ea(this.sparkGeo,this.sparkMat),this.sparkPoints.frustumCulled=!1,t.add(this.sparkPoints),this.sCursor=0,this.maxSkids=700;const e=new he(.32,.85);e.rotateX(-Math.PI/2);const i=new me({color:658189,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.skidMesh=new oi(e,i,this.maxSkids),this.skidMesh.frustumCulled=!1,this.skidMesh.instanceMatrix.setUsage(rd);const n=new ge().makeScale(0,0,0);for(let s=0;s<this.maxSkids;s++)this.skidMesh.setMatrixAt(s,n);t.add(this.skidMesh),this.skidCursor=0,this.dummy=new Pe}emitSmoke(t,e,i,n=15264752,s=.95,a=.44,o=1.15,l=0,c=0){const h=this.particles[this.pCursor];this.pCursor=(this.pCursor+1)%this.maxParticles,h.active=!0,h.age=0,h.life=o*(.85+Math.random()*.3),h.baseSize=s*(.88+Math.random()*.25),h.maxSize=h.baseSize*(3.1+Math.random()*1.1),h.baseOpacity=a,h.rotSpeed=(Math.random()-.5)*1.45,h.curlPhase=Math.random()*Math.PI*2,h.curlAmp=.8+Math.random()*1.25,h.sprite.visible=!0,h.sprite.position.set(t+(Math.random()-.5)*.22,e+.18,i+(Math.random()-.5)*.22),h.sprite.scale.set(h.baseSize,h.baseSize,1),h.sprite.material.color.setHex(n),h.sprite.material.opacity=0,h.sprite.material.rotation=Math.random()*Math.PI*2,h.vel.set(l*.18+(Math.random()-.5)*2.2,.85+Math.random()*1.35,c*.18+(Math.random()-.5)*2.2)}emitSparks(t,e,i,n=12,s=0,a=0){for(let o=0;o<n;o++){const l=this.sCursor;this.sCursor=(this.sCursor+1)%this.maxSparks;const c=this.sparkData[l];c.active=!0,c.age=0,c.life=.22+Math.random()*.28,c.vel.set(s*(5+Math.random()*6)+(Math.random()-.5)*9,2.5+Math.random()*5.5,a*(5+Math.random()*6)+(Math.random()-.5)*9),this.sparkPositions[l*3]=t,this.sparkPositions[l*3+1]=e+.45,this.sparkPositions[l*3+2]=i}this.sparkGeo.attributes.position.needsUpdate=!0}addSkidMark(t,e,i,n,s=.95){this.dummy.position.set(t,e+.03,i),this.dummy.rotation.set(0,n,0),this.dummy.scale.set(1,1,Math.max(.5,s)),this.dummy.updateMatrix(),this.skidMesh.setMatrixAt(this.skidCursor,this.dummy.matrix),this.skidCursor=(this.skidCursor+1)%this.maxSkids,this.skidMesh.instanceMatrix.needsUpdate=!0}clearSkids(){const t=new ge().makeScale(0,0,0);for(let e=0;e<this.maxSkids;e++)this.skidMesh.setMatrixAt(e,t);this.skidMesh.instanceMatrix.needsUpdate=!0,this.skidCursor=0}update(t){for(let i=0;i<this.maxParticles;i++){const n=this.particles[i];if(!n.active)continue;if(n.age+=t,n.age>=n.life){n.active=!1,n.sprite.visible=!1;continue}const s=n.age/n.life,a=Math.sin(n.age*3.1+n.curlPhase)*n.curlAmp,o=Math.cos(n.age*2.6+n.curlPhase)*n.curlAmp;n.vel.multiplyScalar(Math.exp(-t*1.65)),n.vel.y+=.45*t,n.sprite.position.x+=(n.vel.x+a*.42)*t,n.sprite.position.y+=n.vel.y*t,n.sprite.position.z+=(n.vel.z+o*.42)*t;const l=1-Math.pow(1-s,2.2),c=n.baseSize+(n.maxSize-n.baseSize)*l;n.sprite.scale.set(c,c*(.94+Math.sin(s*Math.PI)*.08),1),n.sprite.material.rotation+=n.rotSpeed*t*(1-s*.4);const h=Math.min(1,s/.14),u=Math.pow(Math.max(0,1-(s-.14)/.86),1.65);n.sprite.material.opacity=n.baseOpacity*h*u}let e=!1;for(let i=0;i<this.maxSparks;i++){const n=this.sparkData[i];if(n.active){if(e=!0,n.age+=t,n.age>=n.life){n.active=!1,this.sparkPositions[i*3+1]=-999;continue}n.vel.y-=16*t,this.sparkPositions[i*3]+=n.vel.x*t,this.sparkPositions[i*3+1]+=n.vel.y*t,this.sparkPositions[i*3+2]+=n.vel.z*t}}e&&(this.sparkGeo.attributes.position.needsUpdate=!0)}}class vv{constructor(t,e=null){this.scene=t,this.track=e,this.enabled=!0,this.smokeTex=Pl(),this.glowTex=qs(),this.crackTex=jx(),this.time=0,this.group=new ue,this.scene.add(this.group),this.dummy=new Pe,this._colA=new Et,this._colIntact=new Et(9741240),this._colScorched=new Et(2040360),this._colEmber=new Et(16739115),this._colCyan=new Et(3718648),this._buildShockwaves(),this._buildScorchRing(),this._buildDynamicLights(),this._buildVolumetricSmoke(),this._buildDynamicEmbers(),this._buildFallingDust(),this._buildDecorativeDebris(),this._buildFictionalRelayPylons()}_buildShockwaves(){this.shockwaves=[],this.maxWaves=6;for(let t=0;t<this.maxWaves;t++){const e=new me({color:3718648,transparent:!0,opacity:0,blending:Qe,depthWrite:!1}),i=new U(new cn(1,.085,10,48),e);i.rotation.x=Math.PI/2,i.visible=!1;const n=new me({color:16777215,transparent:!0,opacity:0,blending:Qe,depthWrite:!1}),s=new U(new cn(.84,.04,8,48),n);s.rotation.x=Math.PI/2,s.visible=!1;const a=new me({color:3718648,transparent:!0,opacity:0,blending:Qe,depthWrite:!1,side:qe}),o=new U(new Ri(1,24,14,0,Math.PI*2,0,Math.PI/2),a);o.visible=!1,this.group.add(i,s,o),this.shockwaves.push({ring:i,ring2:s,dome:o,age:0,life:1,maxRadius:24,active:!1})}this.waveCursor=0}_buildScorchRing(){this.scorchMat=new ut({map:this.smokeTex,emissiveMap:this.crackTex,emissive:16739115,emissiveIntensity:0,color:1448224,roughness:.92,metalness:.08,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),this.scorchMesh=new U(new he(15,15),this.scorchMat),this.scorchMesh.rotation.x=-Math.PI/2,this.scorchMesh.visible=!1,this.group.add(this.scorchMesh),this.scorchLife=0,this.scorchMaxLife=4.2}_buildDynamicLights(){this.flashLight=new Wo(3718648,0,56,1.4),this.damageLight=new Wo(16742178,0,26,1.8),this.group.add(this.flashLight,this.damageLight),this.lightDip=0}_buildVolumetricSmoke(){this.smokeVariants=[En(131),En(373),En(617)],this.maxSmoke=96,this.smokePool=[];for(let t=0;t<this.maxSmoke;t++){const e=new fn({map:this.smokeVariants[t%this.smokeVariants.length],color:10134706,transparent:!0,opacity:0,depthWrite:!1}),i=new Nn(e);i.visible=!1,this.group.add(i),this.smokePool.push({sp:i,vel:new D,age:1,life:1,grow:3,baseOpacity:.36,rotSpeed:0,active:!1})}this.smokeCursor=0}_buildDynamicEmbers(){this.maxEmbers=90,this.emberPositions=new Float32Array(this.maxEmbers*3),this.emberData=[];for(let t=0;t<this.maxEmbers;t++)this.emberPositions[t*3+1]=-999,this.emberData.push({vel:new D,age:1,life:1,active:!1});this.emberGeo=new be,this.emberGeo.setAttribute("position",new Be(this.emberPositions,3)),this.emberMat=new Gs({map:this.glowTex,color:16758605,size:.62,transparent:!0,opacity:.92,alphaTest:.01,blending:Qe,depthWrite:!1}),this.emberPoints=new ea(this.emberGeo,this.emberMat),this.emberPoints.frustumCulled=!1,this.group.add(this.emberPoints),this.emberCursor=0}_buildFallingDust(){this.fallingCount=120,this.fallingPos=new Float32Array(this.fallingCount*3),this.fallingVel=new Float32Array(this.fallingCount*3);for(let t=0;t<this.fallingCount;t++)this.fallingPos[t*3]=(Math.random()-.5)*44,this.fallingPos[t*3+1]=-999,this.fallingPos[t*3+2]=(Math.random()-.5)*44,this.fallingVel[t*3]=(Math.random()-.5)*1.4,this.fallingVel[t*3+1]=-(1.2+Math.random()*2.2),this.fallingVel[t*3+2]=(Math.random()-.5)*1.4;this.fallingGeo=new be,this.fallingGeo.setAttribute("position",new Be(this.fallingPos,3)),this.fallingMat=new Gs({map:this.glowTex,color:14077890,size:.28,transparent:!0,opacity:0,alphaTest:.01,depthWrite:!1}),this.fallingPoints=new ea(this.fallingGeo,this.fallingMat),this.fallingPoints.frustumCulled=!1,this.group.add(this.fallingPoints),this.fallingDustTimer=0,this.fallingOrigin=new D}_buildDecorativeDebris(){this.debrisCount=60,this.debrisData=[];const t=new na(.2,0),e=new ut({color:7041664,metalness:.68,roughness:.48});this.debrisMesh=new oi(t,e,this.debrisCount),this.debrisMesh.frustumCulled=!1;for(let i=0;i<this.debrisCount;i++)this.debrisData.push({pos:new D(0,-999,0),vel:new D,rot:new Qi,rotVel:new D,age:1,life:1,groundY:0,active:!1}),this.dummy.position.set(0,-999,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.debrisMesh.setMatrixAt(i,this.dummy.matrix);this.debrisMesh.instanceMatrix.needsUpdate=!0,this.group.add(this.debrisMesh),this.dCursor=0}_buildFictionalRelayPylons(){if(this.pylons=[],!this.track)return;[4,16,28,42,62,120,195,310].forEach((e,i)=>{const n=bi(this.track.startIndex+e,this.track.samples),s=this.track.points[n],a=this.track.rights[n],o=i%2===0?1:-1,l=this.track.barrierOffset+1.05,c=new ue;c.position.set(s.x+a.x*o*l,s.y+.05,s.z+a.z*o*l),c.rotation.y=Math.atan2(this.track.tangents[n].x,this.track.tangents[n].z);const h=new ut({color:9741240,emissiveMap:this.crackTex,emissive:16739115,emissiveIntensity:0,metalness:.82,roughness:.28}),u=new ut({color:8246268,emissive:959977,emissiveIntensity:1.5,roughness:.15}),d=new U(new Me(.65,.82,.65,8),h);d.position.y=.32,d.castShadow=!0,c.add(d);const p=new ue;p.position.y=.55,c.add(p);const m=new U(new st(.55,3.6,.55),h);m.position.y=1.8,m.castShadow=!0,p.add(m);const v=new U(new na(.46,0),u);v.position.y=4.15,p.add(v),this.group.add(c),this.pylons.push({root:c,tiltGroup:p,core:v,bodyMat:h,coreMat:u,damage:0,heat:0,smokeTimer:0,sparkTimer:0,baseX:c.position.x,baseY:c.position.y,baseZ:c.position.z,side:o})})}emitSmoke(t,e,i,n=8095124,s=1.6,a=.36,o=2.2){if(!this.enabled)return;const l=this.smokePool[this.smokeCursor];this.smokeCursor=(this.smokeCursor+1)%this.maxSmoke,l.active=!0,l.age=0,l.life=o,l.grow=s*1.45,l.baseOpacity=a,l.rotSpeed=(Math.random()-.5)*.8,l.sp.visible=!0,l.sp.position.set(t,e,i),l.sp.scale.set(s,s,1),l.sp.material.color.setHex(n),l.sp.material.opacity=a,l.sp.material.rotation=Math.random()*Math.PI*2,l.vel.set((Math.random()-.5)*2.4,2.2+Math.random()*2.8,(Math.random()-.5)*2.4)}emitEmbers(t,e,i,n=20,s=16758605){if(this.enabled){this.emberMat.color.setHex(s);for(let a=0;a<n;a++){const o=this.emberCursor;this.emberCursor=(this.emberCursor+1)%this.maxEmbers;const l=this.emberData[o];l.active=!0,l.age=0,l.life=.55+Math.random()*.85;const c=Math.random()*Math.PI*2,h=4+Math.random()*14;l.vel.set(Math.cos(c)*h,3.5+Math.random()*11,Math.sin(c)*h),this.emberPositions[o*3]=t+(Math.random()-.5)*1.2,this.emberPositions[o*3+1]=e+.5+Math.random()*.9,this.emberPositions[o*3+2]=i+(Math.random()-.5)*1.2}this.emberGeo.attributes.position.needsUpdate=!0}}setEnabled(t){this.enabled=t,this.group.visible=t,t||(this.flashLight.intensity=0,this.damageLight.intensity=0,this.fallingPoints.visible=!1)}resetAssets(){this.pylons.forEach(t=>{t.damage=0,t.heat=0,t.tiltGroup.rotation.set(0,0,0),t.bodyMat.color.copy(this._colIntact),t.bodyMat.roughness=.28,t.bodyMat.emissiveIntensity=0,t.coreMat.color.copy(this._colCyan),t.coreMat.emissive.copy(this._colCyan),t.coreMat.emissiveIntensity=1.5}),this.scorchLife=0,this.scorchMesh.visible=!1}triggerPulse(t,e,i,n=3718648,s=26,a=!0){if(!this.enabled)return;const o=this.shockwaves[this.waveCursor];this.waveCursor=(this.waveCursor+1)%this.maxWaves,o.active=!0,o.age=0,o.life=.95,o.maxRadius=s,o.ring.visible=!0,o.ring.position.set(t,e+.38,i),o.ring.scale.set(.8,.8,.8),o.ring.material.color.setHex(n),o.ring.material.opacity=.92,o.ring2.visible=!0,o.ring2.position.set(t,e+.62,i),o.ring2.scale.set(.5,.5,.5),o.ring2.material.opacity=.72,o.dome.visible=!0,o.dome.position.set(t,e+.08,i),o.dome.scale.set(.8,.55,.8),o.dome.material.color.setHex(n),o.dome.material.opacity=.3,this.scorchMesh.visible=!0,this.scorchMesh.position.set(t,e+.095,i),this.scorchMat.emissive.setHex(n),this.scorchMat.emissiveIntensity=2.2,this.scorchMat.opacity=.68,this.scorchLife=this.scorchMaxLife,this.flashLight.color.setHex(n),this.flashLight.position.set(t,e+2.8,i),this.flashLight.intensity=48,this.lightDip=.22;for(let l=0;l<10;l++){const c=l/10*Math.PI*2;this.emitSmoke(t+Math.cos(c)*2.2,e+.65,i+Math.sin(c)*2.2,a?6446422:8031392,1.9+Math.random()*1.1,.38,1.8+Math.random()*1)}this.emitEmbers(t,e,i,a?32:18,n),this.fallingDustTimer=5.5,this.fallingOrigin.set(t,e+10,i),this.fallingPoints.visible=!0;for(let l=0;l<this.fallingCount;l++)this.fallingPos[l*3]=t+(Math.random()-.5)*34,this.fallingPos[l*3+1]=e+2+Math.random()*16,this.fallingPos[l*3+2]=i+(Math.random()-.5)*34;if(this.fallingGeo.attributes.position.needsUpdate=!0,this.pylons.forEach(l=>{const c=Math.hypot(l.baseX-t,l.baseZ-i);if(c<s+8){const h=$t(1-c/(s+10),.35,1);l.damage=Math.max(l.damage,h),l.heat=Math.max(l.heat,h),this.damageLight.position.set(l.baseX,l.baseY+2.8,l.baseZ),this.damageLight.intensity=22*h,this.emitSmoke(l.baseX,l.baseY+3,l.baseZ,4541010,2.2,.44,2.4)}}),a)for(let l=0;l<24;l++){const c=this.debrisData[this.dCursor];this.dCursor=(this.dCursor+1)%this.debrisCount;const h=Math.random()*Math.PI*2,u=4.5+Math.random()*12;c.active=!0,c.age=0,c.life=1.4+Math.random()*1.1,c.groundY=e+.14,c.pos.set(t+Math.cos(h)*1.5,e+.6,i+Math.sin(h)*1.5),c.vel.set(Math.cos(h)*u,4.8+Math.random()*8.2,Math.sin(h)*u),c.rot.set(Math.random()*3,Math.random()*3,Math.random()*3),c.rotVel.set((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12)}}getAmbientLightDip(){return this.enabled?this.lightDip:0}update(t){if(!this.enabled)return;this.time+=t;for(let s=0;s<this.maxWaves;s++){const a=this.shockwaves[s];if(!a.active)continue;if(a.age+=t,a.age>=a.life){a.active=!1,a.ring.visible=!1,a.ring2.visible=!1,a.dome.visible=!1;continue}const o=a.age/a.life,l=1-Math.pow(1-o,3),c=1+l*a.maxRadius;a.ring.scale.set(c,c,c),a.ring.material.opacity=.92*(1-o)*(1-o);const h=.6+l*a.maxRadius*.72;a.ring2.scale.set(h,h,h),a.ring2.material.opacity=.7*(1-o),a.dome.scale.set(c*.88,c*.42,c*.88),a.dome.material.opacity=.28*(1-o)}if(this.flashLight.intensity>.1?this.flashLight.intensity*=Math.exp(-t*6.5):this.flashLight.intensity=0,this.lightDip=Zt(this.lightDip,0,5.2,t),this.scorchLife>0){this.scorchLife-=t;const s=Math.max(0,this.scorchLife/this.scorchMaxLife);this.scorchMat.emissiveIntensity=Math.pow(s,2.2)*2.2,this.scorchMat.opacity=Math.min(.68,s*.85),this.scorchLife<=0&&(this.scorchMesh.visible=!1)}for(let s=0;s<this.maxSmoke;s++){const a=this.smokePool[s];if(!a.active)continue;if(a.age+=t,a.age>=a.life){a.active=!1,a.sp.visible=!1;continue}const o=a.age/a.life;a.sp.position.addScaledVector(a.vel,t),a.vel.multiplyScalar(Math.exp(-t*.85));const l=a.sp.scale.x+a.grow*t;a.sp.scale.set(l,l,1),a.sp.material.rotation+=a.rotSpeed*t,a.sp.material.opacity=a.baseOpacity*(o<.15?o/.15:Math.pow(1-(o-.15)/.85,1.5))}let e=!1;for(let s=0;s<this.maxEmbers;s++){const a=this.emberData[s];if(a.active){if(e=!0,a.age+=t,a.age>=a.life){a.active=!1,this.emberPositions[s*3+1]=-999;continue}a.vel.y-=14*t,this.emberPositions[s*3]+=a.vel.x*t,this.emberPositions[s*3+1]+=a.vel.y*t,this.emberPositions[s*3+2]+=a.vel.z*t}}if(e&&(this.emberGeo.attributes.position.needsUpdate=!0),this.fallingDustTimer>0){this.fallingDustTimer-=t,this.fallingMat.opacity=$t(this.fallingDustTimer/2.2,0,.42);for(let s=0;s<this.fallingCount;s++)this.fallingPos[s*3]+=(this.fallingVel[s*3]+Math.sin(this.time+s)*.4)*t,this.fallingPos[s*3+1]+=this.fallingVel[s*3+1]*t,this.fallingPos[s*3+2]+=this.fallingVel[s*3+2]*t;this.fallingGeo.attributes.position.needsUpdate=!0,this.fallingDustTimer<=0&&(this.fallingPoints.visible=!1)}let i=!1;for(let s=0;s<this.debrisCount;s++){const a=this.debrisData[s];if(!a.active)continue;if(i=!0,a.age+=t,a.age>=a.life){a.active=!1,this.dummy.position.set(0,-999,0),this.dummy.scale.set(0,0,0),this.dummy.updateMatrix(),this.debrisMesh.setMatrixAt(s,this.dummy.matrix);continue}a.vel.y-=18*t,a.pos.addScaledVector(a.vel,t),a.pos.y<a.groundY&&(a.pos.y=a.groundY,a.vel.y=Math.abs(a.vel.y)*.36,a.vel.x*=.72,a.vel.z*=.72),a.rot.x+=a.rotVel.x*t,a.rot.y+=a.rotVel.y*t,a.rot.z+=a.rotVel.z*t;const o=Math.max(.01,1-Math.max(0,a.age/a.life-.65)/.35);this.dummy.position.copy(a.pos),this.dummy.rotation.copy(a.rot),this.dummy.scale.set(o,o,o),this.dummy.updateMatrix(),this.debrisMesh.setMatrixAt(s,this.dummy.matrix)}i&&(this.debrisMesh.instanceMatrix.needsUpdate=!0);let n=0;this.pylons.forEach((s,a)=>{s.core.rotation.y+=t*(1.2-s.damage*.9),s.core.position.y=4.15+Math.sin(this.time*2.5+a)*(.12*(1-s.damage)),(s.damage>.01||s.heat>.01)&&(s.heat=Math.max(0,s.heat-t*.22),s.damage=Math.max(0,s.damage-t*.065),this._colA.copy(this._colIntact).lerp(this._colScorched,s.damage),s.bodyMat.color.copy(this._colA),s.bodyMat.roughness=Ti(.28,.92,s.damage),s.bodyMat.metalness=Ti(.82,.22,s.damage),s.bodyMat.emissiveIntensity=s.heat*(1.6+Math.sin(this.time*18+a)*.4),s.coreMat.color.copy(this._colCyan).lerp(this._colEmber,s.damage),s.coreMat.emissive.copy(s.coreMat.color),s.coreMat.emissiveIntensity=Math.max(.25,1.5-s.damage*.9+Math.sin(this.time*22+a)*s.heat*.8),s.tiltGroup.rotation.z=s.side*s.damage*.22,s.smokeTimer-=t,s.smokeTimer<=0&&s.damage>.22&&(s.smokeTimer=.28,this.emitSmoke(s.baseX,s.baseY+3.2,s.baseZ,3883080,1.4,.34*s.damage,1.9)),s.sparkTimer-=t,s.sparkTimer<=0&&s.heat>.18&&(s.sparkTimer=.45+Math.random()*.4,this.emitEmbers(s.baseX,s.baseY+3.4,s.baseZ,4,16755268)),s.heat>n&&(n=s.heat,this.damageLight.position.set(s.baseX,s.baseY+3.2,s.baseZ)))}),this.damageLight.intensity=n*(14+Math.sin(this.time*24)*5)}}class _v{constructor(t){this.scene=t,this.targetPreset=Je.clear,this.state={cloudCoverage:Je.clear.cloudCoverage,cloudDarkness:Je.clear.cloudDarkness,fogMult:Je.clear.fogMult,sunMult:Je.clear.sunMult,hemiMult:Je.clear.hemiMult,wetness:Je.clear.wetness,rainIntensity:Je.clear.rainIntensity,dustIntensity:Je.clear.dustIntensity,windSpeed:Je.clear.windSpeed,lightning:Je.clear.lightning,exposureOffset:Je.clear.exposureOffset,gripMult:Je.clear.gripMult,lightningFlash:0},this.lightningTimer=4+Math.random()*5,this.time=0,this._buildRainSystem(),this._buildDustMotes(),this._buildLakeMist()}_buildRainSystem(){this.rainCount=900;const t=new Float32Array(this.rainCount*2*3);this.rainOffsets=new Float32Array(this.rainCount*3),this.rainSpeeds=new Float32Array(this.rainCount);for(let i=0;i<this.rainCount;i++)this.rainOffsets[i*3]=(Math.random()-.5)*90,this.rainOffsets[i*3+1]=Math.random()*44,this.rainOffsets[i*3+2]=(Math.random()-.5)*90,this.rainSpeeds[i]=38+Math.random()*18;const e=new be;e.setAttribute("position",new Be(t,3)),this.rainMat=new Xh({color:11454694,transparent:!0,opacity:0,depthWrite:!1,blending:is}),this.rainLines=new Fd(e,this.rainMat),this.rainLines.frustumCulled=!1,this.scene.add(this.rainLines)}_buildDustMotes(){this.dustCount=260;const t=new Float32Array(this.dustCount*3);this.dustBase=new Float32Array(this.dustCount*3);for(let i=0;i<this.dustCount;i++){const n=(Math.random()-.5)*76,s=.4+Math.random()*11.5,a=(Math.random()-.5)*76;this.dustBase[i*3]=n,this.dustBase[i*3+1]=s,this.dustBase[i*3+2]=a,t[i*3]=n,t[i*3+1]=s,t[i*3+2]=a}const e=new be;e.setAttribute("position",new Be(t,3)),this.dustMat=new Gs({map:qs(),color:16768938,size:.42,transparent:!0,opacity:.28,alphaTest:.01,depthWrite:!1,blending:Qe}),this.dustPoints=new ea(e,this.dustMat),this.dustPoints.frustumCulled=!1,this.scene.add(this.dustPoints)}_buildLakeMist(){const t=Pl();this.mistSprites=[];for(let e=0;e<16;e++){const i=new fn({map:t,color:14477554,transparent:!0,opacity:.14,depthWrite:!1}),n=new Nn(i),s=e/16*Math.PI*2,a=20+Math.random()*68;n.position.set(42+Math.cos(s)*a,1.5+Math.random()*3.5,15+Math.sin(s)*a);const o=42+Math.random()*38;n.scale.set(o,o*.34,1),n.userData.baseX=n.position.x,n.userData.phase=Math.random()*Math.PI*2,this.scene.add(n),this.mistSprites.push(n)}}setNightMode(t){this.isNightMode=t}setWeather(t){this.targetPreset=Je[t]||Je.clear}update(t,e,i=0,n=0){this.time+=t;const s=this.targetPreset,a=.85;this.state.cloudCoverage=Zt(this.state.cloudCoverage,s.cloudCoverage,a,t),this.state.cloudDarkness=Zt(this.state.cloudDarkness,s.cloudDarkness,a,t),this.state.fogMult=Zt(this.state.fogMult,s.fogMult,a,t),this.state.sunMult=Zt(this.state.sunMult,s.sunMult,a,t),this.state.hemiMult=Zt(this.state.hemiMult,s.hemiMult,a,t),this.state.wetness=Zt(this.state.wetness,s.wetness,a*.65,t),this.state.rainIntensity=Zt(this.state.rainIntensity,s.rainIntensity,a,t),this.state.dustIntensity=Zt(this.state.dustIntensity,s.dustIntensity,a,t),this.state.windSpeed=Zt(this.state.windSpeed,s.windSpeed,a,t),this.state.lightning=Zt(this.state.lightning,s.lightning,a,t),this.state.exposureOffset=Zt(this.state.exposureOffset,s.exposureOffset,a,t),this.state.gripMult=Zt(this.state.gripMult,s.gripMult,a*.65,t),this.state.lightningFlash=Zt(this.state.lightningFlash,0,8.5,t),this.state.lightning>.35&&(this.lightningTimer-=t,this.lightningTimer<=0&&(this.lightningTimer=4.2+Math.random()*7,this.state.lightningFlash=.38+Math.random()*.22));const o=this.state.rainIntensity;if(this.rainMat.opacity=o*.34,this.rainLines.visible=o>.02,this.rainLines.visible){const h=this.rainLines.geometry.attributes.position,u=this.state.windSpeed*2.2-i*.06,d=-n*.06,p=1.65+o*1.1;for(let m=0;m<this.rainCount;m++){let v=this.rainOffsets[m*3],f=this.rainOffsets[m*3+1],x=this.rainOffsets[m*3+2];f-=this.rainSpeeds[m]*t,v+=u*t,x+=d*t,f<-2&&(f=36+Math.random()*10,v=(Math.random()-.5)*90,x=(Math.random()-.5)*90),this.rainOffsets[m*3]=v,this.rainOffsets[m*3+1]=f,this.rainOffsets[m*3+2]=x;const _=e.x+v,y=e.y+f,M=e.z+x,T=m*2;h.setXYZ(T,_,y,M),h.setXYZ(T+1,_+u*.04,y-p,M+d*.04)}h.needsUpdate=!0}const l=this.state.dustIntensity;if(this.dustMat.opacity=l*.22,this.dustPoints.visible=l>.04,this.dustPoints.visible){const h=this.dustPoints.geometry.attributes.position;for(let u=0;u<this.dustCount;u++){const d=this.dustBase[u*3],p=this.dustBase[u*3+1],m=this.dustBase[u*3+2],v=Math.sin(this.time*.35+u)*2.2,f=Math.cos(this.time*.48+u*.7)*.85;h.setXYZ(u,e.x+d+v,e.y+p+f,e.z+m)}h.needsUpdate=!0}const c=this.isNightMode?.045:.08+this.state.cloudDarkness*.08;for(let h=0;h<this.mistSprites.length;h++){const u=this.mistSprites[h];u.position.x=u.userData.baseX+Math.sin(this.time*.08+u.userData.phase)*14,u.material.opacity=c,u.material.color.setHex(this.isNightMode?1977412:14477554)}return this.state}}class Mv{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.masterVolume=.42,this.initialized=!1,this.noiseBuffer=null,this.engineGain=null,this.engineFilter=null,this.osc1=null,this.osc2=null,this.osc3=null,this.subOsc=null,this.turboOsc=null,this.turboGain=null,this.screechGain=null,this.screechFilter=null,this.windGain=null,this.windFilter=null,this.gravelGain=null,this.rainGain=null,this.cityGain=null,this.curbTimer=0}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.42,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const i=this.noiseBuffer.getChannelData(0);for(let _=0;_<e;_++)i[_]=Math.random()*2-1;const n=this.ctx.createWaveShaper(),s=new Float32Array(256);for(let _=0;_<256;_++){const y=_/128-1;s[_]=Math.tanh(y*2.4)}n.curve=s,this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=600,this.engineFilter.Q.value=2.1,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.osc1=this.ctx.createOscillator(),this.osc1.type="sawtooth",this.osc2=this.ctx.createOscillator(),this.osc2.type="sawtooth",this.osc3=this.ctx.createOscillator(),this.osc3.type="triangle",this.subOsc=this.ctx.createOscillator(),this.subOsc.type="square";const a=this.ctx.createGain();a.gain.value=.32;const o=this.ctx.createGain();o.gain.value=.24;const l=this.ctx.createGain();l.gain.value=.28;const c=this.ctx.createGain();c.gain.value=.14,this.osc1.connect(a).connect(n),this.osc2.connect(o).connect(n),this.osc3.connect(l).connect(n),this.subOsc.connect(c).connect(n),n.connect(this.engineFilter).connect(this.engineGain).connect(this.master),this.osc1.start(),this.osc2.start(),this.osc3.start(),this.subOsc.start(),this.turboOsc=this.ctx.createOscillator(),this.turboOsc.type="sine",this.turboGain=this.ctx.createGain(),this.turboGain.gain.value=0,this.turboOsc.connect(this.turboGain).connect(this.master),this.turboOsc.start();const h=this.ctx.createBufferSource();h.buffer=this.noiseBuffer,h.loop=!0,this.screechFilter=this.ctx.createBiquadFilter(),this.screechFilter.type="bandpass",this.screechFilter.frequency.value=1400,this.screechFilter.Q.value=7,this.screechGain=this.ctx.createGain(),this.screechGain.gain.value=0,h.connect(this.screechFilter).connect(this.screechGain).connect(this.master),h.start();const u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer,u.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=450,this.windFilter.Q.value=.8,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,u.connect(this.windFilter).connect(this.windGain).connect(this.master),u.start();const d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0;const p=this.ctx.createBiquadFilter();p.type="lowpass",p.frequency.value=900,this.gravelGain=this.ctx.createGain(),this.gravelGain.gain.value=0,d.connect(p).connect(this.gravelGain).connect(this.master),d.start();const m=this.ctx.createBufferSource();m.buffer=this.noiseBuffer,m.loop=!0;const v=this.ctx.createBiquadFilter();v.type="bandpass",v.frequency.value=2100,v.Q.value=.6,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,m.connect(v).connect(this.rainGain).connect(this.master),m.start();const f=this.ctx.createBufferSource();f.buffer=this.noiseBuffer,f.loop=!0;const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.value=180,this.cityGain=this.ctx.createGain(),this.cityGain.gain.value=0,f.connect(x).connect(this.cityGain).connect(this.master),f.start(),this.initialized=!0}setVolume(t){this.masterVolume=Math.max(0,Math.min(1,t))*.65,this.master&&this.ctx&&!this.muted&&this.master.gain.setTargetAtTime(this.masterVolume,this.ctx.currentTime,.04)}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:this.masterVolume,this.ctx.currentTime,.04)}update(t,e){if(!this.initialized||!this.ctx)return;const i=this.ctx.currentTime;if(!e||e.paused||e.mode==="menu"){this.engineGain.gain.setTargetAtTime(e&&e.mode==="menu"?.05:0,i,.12),this.screechGain.gain.setTargetAtTime(0,i,.08),this.windGain.gain.setTargetAtTime(0,i,.08),this.gravelGain.gain.setTargetAtTime(0,i,.08),this.rainGain&&this.rainGain.gain.setTargetAtTime((e?.rainIntensity||0)*.1,i,.15),this.cityGain&&this.cityGain.gain.setTargetAtTime(e&&e.mode==="menu"?.065:0,i,.2),this.turboGain.gain.setTargetAtTime(0,i,.08),this.osc1.frequency.setTargetAtTime(52,i,.08),this.osc2.frequency.setTargetAtTime(104.6,i,.08),this.osc3.frequency.setTargetAtTime(156.2,i,.08),this.subOsc.frequency.setTargetAtTime(26,i,.08);return}const n=Math.max(.08,Math.min(1.05,e.rpmNorm||.1)),s=Math.abs(e.speedKmh||0),a=e.throttle||0,o=e.boosting?1:0,l=e.cameraMode===3,c=58+n*225+o*22;this.osc1.frequency.setTargetAtTime(c,i,.02),this.osc2.frequency.setTargetAtTime(c*1.503,i,.02),this.osc3.frequency.setTargetAtTime(c*2.008,i,.02),this.subOsc.frequency.setTargetAtTime(c*.5,i,.02);const h=(l?420:620)+n*(l?1500:2500)+a*750+o*500;this.engineFilter.frequency.setTargetAtTime(h,i,.03);const u=.14+n*.18+a*.14+o*.08;this.engineGain.gain.setTargetAtTime(e.shiftCut?u*.35:u,i,.02),this.turboOsc.frequency.setTargetAtTime(340+s*6.4+o*220,i,.05),this.turboGain.gain.setTargetAtTime(Math.min(.055,s/340*.035+o*.032),i,.06);const d=Math.max(0,(e.tireSlip||0)-.18),p=e.surface==="asphalt"?Math.min(.26,d*.32):0;this.screechFilter.frequency.setTargetAtTime(1150+d*700,i,.04),this.screechGain.gain.setTargetAtTime(p,i,.04);const m=Math.pow(Math.min(1,s/320),1.6);this.windFilter.frequency.setTargetAtTime(280+m*1100,i,.08),this.windGain.gain.setTargetAtTime(m*.14,i,.08);const v=e.surface==="gravel"||e.surface==="grass"||e.surface==="mud";this.gravelGain.gain.setTargetAtTime(v?Math.min(.24,s/100*.22):0,i,.05),this.rainGain&&this.rainGain.gain.setTargetAtTime((e.rainIntensity||0)*.18,i,.12),this.cityGain&&this.cityGain.gain.setTargetAtTime(.055*(e.trafficActive!==!1?1:0),i,.2),e.surface==="curb"&&s>18&&(this.curbTimer-=t,this.curbTimer<=0&&(this.curbTimer=Math.max(.032,.095-s*25e-5),this.playCurbThump()))}playCurbThump(){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(108,t),e.frequency.exponentialRampToValueAtTime(48,t+.045),i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(.001,t+.05),e.connect(i).connect(this.master),e.start(t),e.stop(t+.055)}playShiftPop(){if(!this.initialized||this.muted||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=260,i.Q.value=1.2;const n=this.ctx.createGain();n.gain.setValueAtTime(.32,t),n.gain.exponentialRampToValueAtTime(.001,t+.11),e.connect(i).connect(n).connect(this.master),e.start(t),e.stop(t+.12)}playImpact(t=.6){if(!this.initialized||this.muted||!this.noiseBuffer)return;const e=Math.max(.15,Math.min(1,t)),i=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(140*(.8+e*.4),i),n.frequency.exponentialRampToValueAtTime(34,i+.22),s.gain.setValueAtTime(.45*e,i),s.gain.exponentialRampToValueAtTime(.001,i+.24),n.connect(s).connect(this.master),n.start(i),n.stop(i+.25);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=1400;const l=this.ctx.createGain();l.gain.setValueAtTime(.28*e,i),l.gain.exponentialRampToValueAtTime(.001,i+.16),a.connect(o).connect(l).connect(this.master),a.start(i),a.stop(i+.18)}playCountdownBeep(t=!1){if(!this.initialized||this.muted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator(),n=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(t?987.77:523.25,e),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+(t?.52:.24)),i.connect(n).connect(this.master),i.start(e),i.stop(e+(t?.55:.26))}playLapChime(t=!1){if(!this.initialized||this.muted)return;(t?[523.25,659.25,783.99,1046.5]:[659.25,880]).forEach((i,n)=>{const s=this.ctx.currentTime+n*.11,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(i,s),o.gain.setValueAtTime(.22,s),o.gain.exponentialRampToValueAtTime(.001,s+.35),a.connect(o).connect(this.master),a.start(s),a.stop(s+.38)})}}const ja=[{id:"chase",label:"CHASE"},{id:"bumper",label:"BUMPER"},{id:"hood",label:"HOOD"},{id:"cockpit",label:"COCKPIT"}];class Sv{constructor(t){this.camera=t,this.modeIndex=0,this.pos=new D,this.look=new D,this.orbitAngle=.65,this.shake=0,this.shakeScale=1,this.lookBehind=!1,this.fovKick=0,this.roll=0,this.transitionTimer=0,this.initialized=!1,this._up=new D(0,1,0)}cycleMode(){return this.modeIndex=(this.modeIndex+1)%ja.length,this.transitionTimer=.45,ja[this.modeIndex]}getModeName(){return ja[this.modeIndex].label}setShakeScale(t){this.shakeScale=$t(t,0,1.5)}setLookBehind(t){this.lookBehind=!!t}addFovKick(t){this.fovKick=Math.min(10,this.fovKick+t)}addShake(t){this.shake=Math.min(.45,this.shake+t*this.shakeScale)}snapToCar(t){const e=Math.sin(t.yaw),i=Math.cos(t.yaw);this.pos.set(t.x-e*7.4,t.y+3.1,t.z-i*7.4),this.look.set(t.x+e*6,t.y+1.15,t.z+i*6),this.roll=0,this.camera.position.copy(this.pos),this.camera.up.set(0,1,0),this.camera.lookAt(this.look),this.initialized=!0}updateOrbit(t,e,i=6.3,n=2.05){this.orbitAngle+=t*.22;const s=Math.sin(e.yaw),a=Math.cos(e.yaw),o=e.yaw+this.orbitAngle,l=Math.sin(this.orbitAngle*1.1)*.45,c=e.x+Math.sin(o)*(i+l),h=e.z+Math.cos(o)*(i+l),u=e.y+n+Math.sin(this.orbitAngle*1.35)*.34;this.pos.set(Zt(this.pos.x,c,3.6,t),Zt(this.pos.y,u,3.6,t),Zt(this.pos.z,h,3.6,t)),this.look.set(Zt(this.look.x,e.x+s*.45,5.5,t),Zt(this.look.y,e.y+.78,5.5,t),Zt(this.look.z,e.z+a*.45,5.5,t)),this.roll=Zt(this.roll,0,5,t),this.camera.up.set(0,1,0),this.camera.position.copy(this.pos),this.camera.lookAt(this.look),this.camera.fov=Zt(this.camera.fov,45,5,t),this.camera.updateProjectionMatrix()}updateRace(t,e){this.initialized||this.snapToCar(e),this.transitionTimer>0&&(this.transitionTimer-=t);const i=Math.sin(e.yaw),n=Math.cos(e.yaw),s=-Math.cos(e.yaw),a=Math.sin(e.yaw),o=this.lookBehind?-1:1,l=$t(e.speedKmh/310,0,1.15),c=new D,h=new D;let u=58+l*17+(e.boosting?7.5:0)+this.fovKick;this.fovKick=Zt(this.fovKick,0,7.5,t);let d=this.lookBehind?28:10,p=this.lookBehind?28:14.5,m=this.lookBehind?0:$t(-e.yawRate*l*.024,-.052,.052);if(this.modeIndex===0){const y=this.lookBehind?6.8:6.9+l*1.45+(e.boosting?.72:0),M=this.lookBehind?2.2:2.6+l*.28,T=this.lookBehind?0:$t(-e.lateralSpeed*.09,-.9,.9)+e.steerInput*.62;c.set(e.x-i*y*o+s*T,e.y+M,e.z-n*y*o+a*T),h.set(e.x+i*(this.lookBehind?-6.5:8.5+l*2.5)+s*(this.lookBehind?0:e.steerInput*1.15),e.y+1.04,e.z+n*(this.lookBehind?-6.5:8.5+l*2.5)+a*(this.lookBehind?0:e.steerInput*1.15)),this.lookBehind||(d=this.transitionTimer>0?7.5:10,p=this.transitionTimer>0?9.5:14.5)}else this.modeIndex===1?(c.set(e.x+i*(this.lookBehind?-2.35:2.15),e.y+.66+e.bounce*.6,e.z+n*(this.lookBehind?-2.35:2.15)),h.set(e.x+i*28*o,e.y+.58,e.z+n*28*o),u=66+l*18+(e.boosting?8:0)+this.fovKick,m*=.65,d=this.transitionTimer>0?11:48,p=this.transitionTimer>0?12:48):this.modeIndex===2?(c.set(e.x+i*(this.lookBehind?-.95:.35),e.y+1.24+e.bounce*.6,e.z+n*(this.lookBehind?-.95:.35)),h.set(e.x+i*28*o,e.y+.94,e.z+n*28*o),u=62+l*16+(e.boosting?7:0)+this.fovKick,d=this.transitionTimer>0?11:48,p=this.transitionTimer>0?12:48):(c.set(e.x-i*.16-s*.32,e.y+1.09+e.bounce*.7,e.z-n*.16-a*.32),h.set(e.x+i*24*o+s*(this.lookBehind?0:e.steerInput*1.6),e.y+1.02+e.pitch*3.4,e.z+n*24*o+a*(this.lookBehind?0:e.steerInput*1.6)),u=64+l*12+(e.boosting?6:0)+this.fovKick,d=this.transitionTimer>0?11:48,p=this.transitionTimer>0?12:48);this.pos.x=Zt(this.pos.x,c.x,d,t),this.pos.y=Zt(this.pos.y,c.y,d,t),this.pos.z=Zt(this.pos.z,c.z,d,t),this.look.x=Zt(this.look.x,h.x,p,t),this.look.y=Zt(this.look.y,h.y,p,t),this.look.z=Zt(this.look.z,h.z,p,t),this.roll=Zt(this.roll,m,7.5,t);const v=e.surface==="curb"&&e.speedKmh>25?.045:e.surface==="gravel"||e.surface==="grass"?.032:e.boosting?.02:0,f=(this.shake+v)*this.shakeScale;this.shake=Zt(this.shake,0,9.5,t);const x=(Math.random()-.5)*f,_=(Math.random()-.5)*f;this._up.set(Math.sin(this.roll)*s,Math.cos(this.roll),Math.sin(this.roll)*a).normalize(),this.camera.up.copy(this._up),this.camera.position.set(this.pos.x+x,this.pos.y+_,this.pos.z),this.camera.lookAt(this.look),this.camera.fov=Zt(this.camera.fov,u,7,t),this.camera.updateProjectionMatrix()}}class yv{constructor(t,e={}){this.root=t,this.cb=e,this.selectedPaint=Ds[0].id,this.selectedCircuit=wi[0].id,this.selectedTime="golden",this.selectedWeather="clear",this.selectedLaps=3,this.racingLineOn=!0,this.muted=!1,this.toastTimer=0,this._renderShell(),this._cacheRefs(),this._bindEvents()}_renderShell(){const t=Ds.map(a=>`<button class="paint-swatch ${a.id===this.selectedPaint?"active":""}" data-paint="${a.id}" title="${a.name}" style="background:${a.swatch}"></button>`).join(""),e=Object.values(Yo).map(a=>`<button class="seg-btn ${a.id===this.selectedTime?"active":""}" data-time="${a.id}">${a.label}</button>`).join(""),i=Object.values(Je).map(a=>`<button class="fx-chip weather-btn ${a.id===this.selectedWeather?"active":""}" data-weather="${a.id}">${a.label}</button>`).join(""),n=wi.map(a=>`<button class="fx-chip circuit-btn ${a.id===this.selectedCircuit?"active":""}" data-circuit="${a.id}" title="${a.region}">${a.name.split(" ")[0]} · ${a.turns}T</button>`).join(""),s=Array.from({length:18},(a,o)=>`<div class="rpm-seg" data-seg="${o}"></div>`).join("");this.root.innerHTML=`
      <!-- Loading Overlay -->
      <div class="loading-overlay" id="loading-overlay">
        <div class="loading-brand">APEX GT</div>
        <div class="loading-bar-wrap"><div class="loading-bar"></div></div>
        <div class="loading-text">Generating PBR Circuit &amp; Shaders</div>
      </div>

      <!-- Garage / Start Menu -->
      <div class="menu-screen" id="menu-screen">
        <div class="menu-top">
          <div class="brand-lockup">
            <div class="brand-eyebrow">WebGL2 Motorsport Simulator</div>
            <div class="brand-title">APEX <span>GT</span></div>
            <div class="brand-subtitle">Full-Grid GT3 Racing &bull; Real-Time Reflections &bull; Dynamic Lighting</div>
          </div>
          <div class="circuit-badge">
            <div class="cb-label">Circuit</div>
            <div class="cb-name" id="badge-circuit-name">${wi[0].name.toUpperCase()}</div>
            <div class="cb-meta" id="badge-circuit-meta">${wi[0].region} &bull; ${wi[0].turns} Turns &bull; ${wi[0].style}</div>
          </div>
        </div>

        <div class="menu-bottom">
          <div class="garage-panel">
            <div class="control-row">
              <div class="control-label"><span>Livery Paint</span><strong id="paint-name">${Ds[0].name}</strong></div>
              <div class="swatch-row">${t}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Lighting Condition</span></div>
              <div class="segmented" id="time-seg">${e}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Weather Transition</span></div>
              <div class="fx-chip-row" id="weather-seg">${i}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Select Circuit</span><strong id="circuit-style">${wi[0].style}</strong></div>
              <div class="fx-chip-row" id="circuit-seg">${n}</div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Race Distance</span></div>
              <div class="segmented" id="lap-seg">
                <button class="seg-btn" data-laps="1">1 Lap</button>
                <button class="seg-btn active" data-laps="3">3 Laps</button>
                <button class="seg-btn" data-laps="5">5 Laps</button>
              </div>
            </div>

            <div class="control-row">
              <div class="control-label"><span>Graphics Pipeline</span><strong style="color:#38bdf8;">ULTRA</strong></div>
              <div class="fx-chip-row" id="fx-chips">
                <button class="fx-chip active" data-fx="reflections">Planar Refl</button>
                <button class="fx-chip active" data-fx="bloom">Neon Bloom</button>
                <button class="fx-chip active" data-fx="godRays">God Rays</button>
                <button class="fx-chip active" data-fx="motionBlur">Motion Blur</button>
              </div>
            </div>

            <button class="race-cta" id="btn-start-race">Start Race</button>
          </div>

          <div class="controls-legend">
            <div class="key-item"><span class="kbd">W/A/S/D</span> Drive</div>
            <div class="key-item"><span class="kbd">Shift</span> DRS Boost</div>
            <div class="key-item"><span class="kbd">Space</span> Handbrake</div>
            <div class="key-item"><span class="kbd">C</span> Camera</div>
            <div class="key-item"><span class="kbd">B</span> Look Behind</div>
            <div class="key-item"><span class="kbd">L</span> Racing Line</div>
            <div class="key-item"><span class="kbd">R</span> Reset Car</div>
          </div>
        </div>
      </div>

      <!-- In-Race HUD -->
      <div class="race-hud" id="race-hud">
        <div class="hud-top-left">
          <div class="race-pos-card">
            <div class="pos-block">
              <span class="pos-prefix">P</span>
              <span class="pos-value" id="hud-pos">4</span>
              <span class="pos-total">/ 6</span>
            </div>
            <div class="divider-v"></div>
            <div class="lap-block">
              <span class="micro-label">Lap</span>
              <div class="lap-value"><span id="hud-lap" style="color:#fff;font-size:1.35rem;">1</span> <span>/ <b id="hud-laps-total">3</b></span></div>
            </div>
          </div>

          <div class="timers-card">
            <div class="timer-item">
              <span class="micro-label">Current</span>
              <span class="timer-val" id="hud-time">00:00.000</span>
            </div>
            <div class="timer-item">
              <span class="micro-label">Best Lap</span>
              <span class="timer-val best" id="hud-best">--:--.---</span>
            </div>
          </div>

          <!-- AAA Integrity (Health) & Energy Meters -->
          <div class="vital-bars">
            <div class="vital-row">
              <span class="vital-lbl">HP</span>
              <div class="vital-track"><div class="vital-fill-hp" id="hud-health"></div></div>
            </div>
            <div class="vital-row">
              <span class="vital-lbl">ENG</span>
              <div class="vital-track"><div class="vital-fill-en" id="hud-energy"></div></div>
            </div>
          </div>

          <!-- Mission Objective Panel -->
          <div class="objective-card">
            <div class="micro-label">Mission Objective</div>
            <div class="obj-title" id="hud-obj-title">FINISH TOP 3 • LAP 1/3</div>
            <div class="obj-sub" id="hud-obj-sub">Use Shift DRS or 1–3 Abilities</div>
          </div>
        </div>

        <div class="hud-top-right">
          <div style="display:flex;gap:6px;align-items:center;">
            <div class="fps-badge" id="hud-clock" style="color:#fde68a;">17:45 • GOLDEN</div>
            <div class="fps-badge" id="hud-fps">60 FPS</div>
          </div>
          <div class="minimap-wrap circular">
            <svg id="minimap-svg" viewBox="-10 -10 120 120">
              <path id="minimap-path" fill="none" stroke="rgba(56,189,248,0.42)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
              <g id="minimap-dots"></g>
            </svg>
          </div>
          <div class="quick-actions">
            <button class="icon-btn active" id="btn-line" title="Toggle Racing Line (L)">Line</button>
            <button class="icon-btn" id="btn-cam" title="Switch Camera (C)">Chase</button>
            <button class="icon-btn" id="btn-rear" title="Hold or click to Look Behind (B / Tab)">Rear</button>
            <button class="icon-btn" id="btn-mute" title="Toggle Audio (M)">SFX</button>
            <button class="icon-btn" id="btn-fs" title="Toggle Fullscreen">&#9974;</button>
            <button class="icon-btn" id="btn-pause" title="Pause &amp; Settings (Esc)">Pause</button>
          </div>
        </div>

        <div class="start-lights-wrap" id="start-lights-wrap">
          <div class="gantry-box">
            <div class="light-pod" data-pod="0"></div>
            <div class="light-pod" data-pod="1"></div>
            <div class="light-pod" data-pod="2"></div>
            <div class="light-pod" data-pod="3"></div>
            <div class="light-pod" data-pod="4"></div>
          </div>
        </div>

        <div class="banner-toast" id="banner-toast">GO!</div>
        <div class="wrong-way" id="wrong-way">&#9888; WRONG WAY</div>
        <div class="slipstream-tag" id="slipstream-tag">SLIPSTREAM</div>

        <div class="hud-bottom-left">
          <span>CAM: <strong id="hud-cam-label">CHASE</strong></span>
          <span>&bull;</span>
          <span><span class="kbd">C</span> Cycle</span>
          <span><span class="kbd">R</span> Reset</span>
        </div>

        <!-- Bottom-Center AAA Ability Selection Dock -->
        <div class="ability-dock" id="ability-dock">
          <button class="ability-slot" data-ability="emp" id="ab-emp">
            <span class="ability-key">1</span>
            <span class="ability-name">EMP Pulse</span>
            <div class="ability-cd" id="cd-emp"></div>
          </button>
          <button class="ability-slot" data-ability="surge" id="ab-surge">
            <span class="ability-key">2</span>
            <span class="ability-name">Hyper Surge</span>
            <div class="ability-cd" id="cd-surge"></div>
          </button>
          <button class="ability-slot" data-ability="flare" id="ab-flare">
            <span class="ability-key">3</span>
            <span class="ability-name">Sonic Flare</span>
            <div class="ability-cd" id="cd-flare"></div>
          </button>
        </div>

        <div class="speed-cluster">
          <div class="rpm-bar-wrap" id="rpm-bar">${s}</div>
          <div class="speed-main">
            <div class="speed-num-wrap">
              <div class="speed-num" id="hud-speed">0</div>
              <div class="speed-unit">KM / H</div>
            </div>
            <div class="gear-badge">
              <span class="gb-lbl">GEAR</span>
              <span class="gb-val" id="hud-gear">1</span>
            </div>
          </div>
          <div class="boost-row">
            <span class="boost-lbl">DRS</span>
            <div class="boost-track"><div class="boost-fill" id="hud-boost"></div></div>
          </div>
          <div class="pedal-row">
            <div class="pedal-bar"><div class="pedal-fill-thr" id="hud-thr"></div></div>
            <div class="pedal-bar"><div class="pedal-fill-brk" id="hud-brk"></div></div>
          </div>
        </div>
      </div>

      <!-- Pause & Settings Modal -->
      <div class="modal-overlay" id="pause-modal">
        <div class="modal-card">
          <div class="modal-title">Paused &amp; Settings</div>
          <div class="modal-subtitle">Tune graphics, audio &amp; camera shake in real time.</div>

          <div class="settings-grid">
            <div class="micro-label">Graphics Pipeline</div>
            <div class="settings-chips">
              <button class="fx-chip active" data-p-fx="reflections">Reflections</button>
              <button class="fx-chip active" data-p-fx="bloom">Neon Bloom</button>
              <button class="fx-chip active" data-p-fx="godRays">God Rays</button>
              <button class="fx-chip active" data-p-fx="motionBlur">Motion Blur</button>
              <button class="fx-chip active" data-p-fx="energyFX">Energy FX</button>
              <button class="fx-chip active" data-p-fx="cityLife">Living City</button>
            </div>
            <div class="setting-row">
              <span>Camera Shake (<b id="opt-shake-val">100%</b>)</span>
              <input type="range" id="opt-shake" min="0" max="150" value="100" />
            </div>
            <div class="setting-row">
              <span>Time of Day (<b id="opt-clock-val">17:45</b>)</span>
              <input type="range" id="opt-clock" min="0" max="24" step="0.1" value="17.75" />
            </div>
            <div class="setting-row">
              <span>Auto Day-Night Cycle</span>
              <button class="fx-chip active" id="opt-auto-cycle" style="width:90px;">ON</button>
            </div>
            <div class="setting-row">
              <span>Traffic Density</span>
              <div class="fx-chip-row" style="width:190px;" id="opt-traffic">
                <button class="fx-chip" data-td="off">Off</button>
                <button class="fx-chip" data-td="low">Low</button>
                <button class="fx-chip" data-td="medium">Med</button>
                <button class="fx-chip active" data-td="high">High</button>
              </div>
            </div>
          </div>

          <div class="settings-grid">
            <div class="micro-label">Audio Settings</div>
            <div class="setting-row">
              <span>Master Volume</span>
              <input type="range" id="opt-volume" min="0" max="100" value="65" />
            </div>
          </div>

          <div class="modal-actions">
            <button class="btn-primary" id="btn-resume">Resume</button>
            <button class="btn-secondary" id="btn-restart-pause">Restart</button>
          </div>
          <button class="btn-secondary" id="btn-garage-pause">Back to Garage</button>
        </div>
      </div>

      <!-- Race Results Modal -->
      <div class="modal-overlay" id="results-modal">
        <div class="modal-card">
          <div class="modal-title" id="res-title">Race Complete</div>
          <div class="modal-subtitle" id="res-subtitle">Autodromo Verde Grand Prix</div>
          <div class="stats-strip">
            <div class="stat-box"><div class="micro-label">Finish</div><div class="sv" id="res-pos">P1</div></div>
            <div class="stat-box"><div class="micro-label">Best Lap</div><div class="sv" id="res-best">--:--</div></div>
            <div class="stat-box"><div class="micro-label">Top Speed</div><div class="sv" id="res-top">0 km/h</div></div>
          </div>
          <div class="results-table" id="results-table"></div>
          <div class="modal-actions">
            <button class="btn-primary" id="btn-race-again">Race Again</button>
            <button class="btn-secondary" id="btn-garage-res">Garage</button>
          </div>
        </div>
      </div>
    `}_cacheRefs(){const t=e=>this.root.querySelector(`#${e}`);this.elLoading=t("loading-overlay"),this.elMenu=t("menu-screen"),this.elRaceHud=t("race-hud"),this.elPaintName=t("paint-name"),this.elPos=t("hud-pos"),this.elLap=t("hud-lap"),this.elLapsTotal=t("hud-laps-total"),this.elTime=t("hud-time"),this.elBest=t("hud-best"),this.elSpeed=t("hud-speed"),this.elGear=t("hud-gear"),this.elBoost=t("hud-boost"),this.elThr=t("hud-thr"),this.elBrk=t("hud-brk"),this.elHealth=t("hud-health"),this.elEnergy=t("hud-energy"),this.elObjTitle=t("hud-obj-title"),this.elObjSub=t("hud-obj-sub"),this.elFps=t("hud-fps"),this.elClock=t("hud-clock"),this.elOptClock=t("opt-clock"),this.elOptClockVal=t("opt-clock-val"),this.elCdEmp=t("cd-emp"),this.elCdSurge=t("cd-surge"),this.elCdFlare=t("cd-flare"),this.elCamLabel=t("hud-cam-label"),this.elBtnCam=t("btn-cam"),this.elBtnLine=t("btn-line"),this.elBtnMute=t("btn-mute"),this.elWrongWay=t("wrong-way"),this.elSlipstream=t("slipstream-tag"),this.elLightsWrap=t("start-lights-wrap"),this.elToast=t("banner-toast"),this.elPauseModal=t("pause-modal"),this.elResultsModal=t("results-modal"),this.elResultsTable=t("results-table"),this.elResTitle=t("res-title"),this.elResSubtitle=t("res-subtitle"),this.elResPos=t("res-pos"),this.elResBest=t("res-best"),this.elResTop=t("res-top"),this.elSpeedLines=document.getElementById("speed-lines"),this.rpmSegs=Array.from(this.root.querySelectorAll(".rpm-seg")),this.lightPods=Array.from(this.root.querySelectorAll(".light-pod")),this.minimapPath=t("minimap-path"),this.minimapDots=t("minimap-dots"),this.dotEls=[],this.mapTransform=null}_bindEvents(){this.root.querySelectorAll(".paint-swatch").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.paint,l=Ds.find(c=>c.id===o);l&&(this.selectedPaint=o,this.elPaintName.textContent=l.name,this.root.querySelectorAll(".paint-swatch").forEach(c=>c.classList.toggle("active",c===a)),this.cb.onPaintChange?.(l))})}),this.root.querySelectorAll("#time-seg .seg-btn").forEach(a=>{a.addEventListener("click",()=>{this.selectedTime=a.dataset.time,this.root.querySelectorAll("#time-seg .seg-btn").forEach(o=>o.classList.toggle("active",o===a)),this.cb.onTimeChange?.(this.selectedTime)})}),this.root.querySelectorAll("#weather-seg .weather-btn").forEach(a=>{a.addEventListener("click",()=>{this.selectedWeather=a.dataset.weather,this.root.querySelectorAll("#weather-seg .weather-btn").forEach(o=>o.classList.toggle("active",o===a)),this.cb.onWeatherChange?.(this.selectedWeather)})}),this.root.querySelectorAll("#lap-seg .seg-btn").forEach(a=>{a.addEventListener("click",()=>{this.selectedLaps=parseInt(a.dataset.laps,10),this.root.querySelectorAll("#lap-seg .seg-btn").forEach(o=>o.classList.toggle("active",o===a)),this.cb.onLapsChange?.(this.selectedLaps)})}),this.root.querySelectorAll(".fx-chip:not(.weather-btn)").forEach(a=>{a.addEventListener("click",()=>{const o=!a.classList.contains("active");a.classList.toggle("active",o),this.cb.onToggleFX?.(a.dataset.fx,o)})}),this.root.querySelector("#btn-start-race").addEventListener("click",()=>this.cb.onStartRace?.()),this.root.querySelectorAll("#circuit-seg .circuit-btn").forEach(a=>{a.addEventListener("click",()=>{const o=a.dataset.circuit,l=wi.find(d=>d.id===o);if(!l)return;this.selectedCircuit=o,this.root.querySelectorAll("#circuit-seg .circuit-btn").forEach(d=>d.classList.toggle("active",d===a));const c=this.root.querySelector("#badge-circuit-name"),h=this.root.querySelector("#badge-circuit-meta"),u=this.root.querySelector("#circuit-style");c&&(c.textContent=l.name.toUpperCase()),h&&(h.innerHTML=`${l.region} &bull; ${l.turns} Turns &bull; ${l.style}`),u&&(u.textContent=l.style),this.cb.onCircuitChange?.(l)})});const t=this.root.querySelector("#btn-rear");if(t){let a=!1;t.addEventListener("click",()=>{a=!a,t.classList.toggle("active",a),this.cb.onLookBehind?.(a)})}this.elBtnCam.addEventListener("click",()=>this.cb.onCycleCamera?.()),this.elBtnLine.addEventListener("click",()=>{this.racingLineOn=!this.racingLineOn,this.elBtnLine.classList.toggle("active",this.racingLineOn),this.cb.onToggleLine?.(this.racingLineOn)}),this.elBtnMute.addEventListener("click",()=>{this.muted=!this.muted,this.elBtnMute.textContent=this.muted?"MUTE":"SFX",this.elBtnMute.classList.toggle("active",!this.muted),this.cb.onToggleMute?.(this.muted)}),this.root.querySelector("#btn-fs").addEventListener("click",()=>this.cb.onToggleFullscreen?.()),this.root.querySelector("#btn-pause").addEventListener("click",()=>this.cb.onTogglePause?.()),this.root.querySelector("#btn-resume").addEventListener("click",()=>this.cb.onTogglePause?.()),this.root.querySelector("#btn-restart-pause").addEventListener("click",()=>this.cb.onStartRace?.()),this.root.querySelector("#btn-garage-pause").addEventListener("click",()=>this.cb.onReturnGarage?.()),this.root.querySelector("#btn-race-again").addEventListener("click",()=>this.cb.onStartRace?.()),this.root.querySelector("#btn-garage-res").addEventListener("click",()=>this.cb.onReturnGarage?.()),this.root.querySelectorAll(".ability-slot").forEach(a=>{a.addEventListener("click",()=>this.cb.onTriggerAbility?.(a.dataset.ability))}),this.root.querySelectorAll("[data-p-fx]").forEach(a=>{a.addEventListener("click",()=>{const o=!a.classList.contains("active");a.classList.toggle("active",o),this.cb.onToggleFX?.(a.dataset.pFx,o)})});const e=this.root.querySelector("#opt-shake"),i=this.root.querySelector("#opt-shake-val");e&&e.addEventListener("input",()=>{i&&(i.textContent=`${e.value}%`),this.cb.onShakeChange?.(parseFloat(e.value)/100)});const n=this.root.querySelector("#opt-volume");n&&n.addEventListener("input",()=>{this.cb.onVolumeChange?.(parseFloat(n.value)/100)}),this.root.querySelectorAll("#opt-traffic [data-td]").forEach(a=>{a.addEventListener("click",()=>{this.root.querySelectorAll("#opt-traffic [data-td]").forEach(o=>o.classList.toggle("active",o===a)),this.cb.onTrafficDensity?.(a.dataset.td)})}),this.elOptClock&&this.elOptClock.addEventListener("input",()=>{const a=parseFloat(this.elOptClock.value),o=Math.floor(a)%24,l=Math.floor(a%1*60);this.elOptClockVal&&(this.elOptClockVal.textContent=`${String(o).padStart(2,"0")}:${String(l).padStart(2,"0")}`),this.cb.onClockScrub?.(a)});const s=this.root.querySelector("#opt-auto-cycle");s&&s.addEventListener("click",()=>{const a=!s.classList.contains("active");s.classList.toggle("active",a),s.textContent=a?"ON":"OFF",this.cb.onAutoCycleToggle?.(a)})}hideLoading(){this.elLoading.classList.add("hidden")}setupMinimap(t,e,i){const s=Math.max(1,e.maxX-e.minX),a=Math.max(1,e.maxZ-e.minZ),o=88/Math.max(s,a),l=(100-s*o)*.5,c=(100-a*o)*.5;this.mapTransform=(u,d)=>({mx:(u-e.minX)*o+l,my:(d-e.minZ)*o+c});const h=t.map((u,d)=>{const{mx:p,my:m}=this.mapTransform(u.x,u.z);return`${d===0?"M":"L"}${p.toFixed(1)},${m.toFixed(1)}`}).join(" ")+" Z";this.minimapPath.setAttribute("d",h),this.minimapDots.innerHTML="",this.dotEls=i.map(u=>{const d=document.createElementNS("http://www.w3.org/2000/svg","circle");return d.setAttribute("r",u.isPlayer?"4.8":"3.3"),d.setAttribute("fill",u.isPlayer?"#ff4a2e":"#e2e8f0"),d.setAttribute("stroke",u.isPlayer?"#ffffff":"#0f172a"),d.setAttribute("stroke-width",u.isPlayer?"1.6":"0.8"),this.minimapDots.appendChild(d),d})}setMode(t){this.elMenu.classList.toggle("hidden",t!=="menu"),this.elRaceHud.classList.toggle("visible",t==="countdown"||t==="racing"||t==="paused"),this.elPauseModal.classList.toggle("visible",t==="paused"),this.elResultsModal.classList.toggle("visible",t==="finished"),t!=="countdown"&&this.elLightsWrap.classList.remove("visible"),t!=="racing"&&(this.elSpeedLines.style.opacity="0")}setRearActive(t){const e=this.root.querySelector("#btn-rear");e&&e.classList.toggle("active",!!t)}setCameraLabel(t){this.elCamLabel.textContent=t,this.elBtnCam.textContent=t}syncLineToggle(t){this.racingLineOn=t,this.elBtnLine.classList.toggle("active",t)}syncMuteToggle(t){this.muted=t,this.elBtnMute.textContent=t?"MUTE":"SFX",this.elBtnMute.classList.toggle("active",!t)}setStartLights(t,e=!1,i=!0){this.elLightsWrap.classList.toggle("visible",i),this.lightPods.forEach((n,s)=>{n.classList.remove("red","green"),e?n.classList.add("green"):s<t&&n.classList.add("red")})}showToast(t,e=1.6){this.elToast.textContent=t,this.elToast.classList.add("visible"),this.toastTimer=e}updateTelemetry(t,e,i,n,s,a,o=null){if(this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.elToast.classList.remove("visible")),o){if(this.elFps&&o.fps!==void 0&&(this.elFps.textContent=`${o.fps} FPS • ${o.frameMs}ms`),this.elClock&&o.clockText&&(this.elClock.textContent=o.clockText),this.elHealth&&o.health!==void 0&&(this.elHealth.style.width=`${Math.round(o.health)}%`),this.elEnergy&&(this.elEnergy.style.width=`${Math.round(Math.max(0,Math.min(1,e.boostFuel))*100)}%`),this.elObjTitle){const h=Math.max(1,Math.min(s,e.lap||1));this.elObjTitle.textContent=a<=3?`HOLD P${a} • LAP ${h}/${s}`:`REACH TOP 3 • LAP ${h}/${s}`,this.elObjSub&&(this.elObjSub.textContent="Use Shift DRS or 1–3 Abilities")}o.cooldowns&&[{el:this.elCdEmp,cd:o.cooldowns.emp,max:o.maxCooldowns.emp},{el:this.elCdSurge,cd:o.cooldowns.surge,max:o.maxCooldowns.surge},{el:this.elCdFlare,cd:o.cooldowns.flare,max:o.maxCooldowns.flare}].forEach(u=>{if(!u.el)return;const d=Math.max(0,Math.min(1,1-u.cd/u.max));u.el.style.transform=`scaleX(${d})`,u.el.parentElement.classList.toggle("cooling",u.cd>.05)})}this.elPos.textContent=String(a),this.elLap.textContent=String(Math.max(1,Math.min(s,e.lap||1))),this.elLapsTotal.textContent=String(s),this.elTime.textContent=Qn(e.currentLapTime),this.elBest.textContent=Qn(e.bestLapTime),this.elSpeed.textContent=String(Math.round(e.speedKmh)),this.elGear.textContent=e.gear===0?"R":String(e.gear),this.elBoost.style.transform=`scaleX(${Math.max(0,Math.min(1,e.boostFuel))})`,this.elThr.style.width=`${Math.round(e.throttle*100)}%`,this.elBrk.style.width=`${Math.round(e.braking*100)}%`;const l=Math.round(e.rpmNorm*this.rpmSegs.length);this.rpmSegs.forEach((h,u)=>{h.className="rpm-seg",u<l&&(u<10?h.classList.add("on-low"):u<14?h.classList.add("on-mid"):h.classList.add("on-high"))}),this.elWrongWay.classList.toggle("visible",e.wrongWay),this.elSlipstream.classList.toggle("visible",e.slipstreaming);const c=Math.max(0,(e.speedKmh-210)/130)+(e.boosting?.35:0);this.elSpeedLines.style.opacity=String(Math.min(.9,c)),this.mapTransform&&i.forEach((h,u)=>{const d=this.dotEls[u];if(!d)return;const{mx:p,my:m}=this.mapTransform(h.x,h.z);d.setAttribute("cx",p.toFixed(1)),d.setAttribute("cy",m.toFixed(1)),h.isPlayer&&this.minimapDots.appendChild(d)})}showResults(t,e,i){const n=t.indexOf(e)+1,s=["Victory!","Runner-Up!","Podium Finish!"];this.elResTitle.textContent=n<=3?s[n-1]:`Finished P${n}`,this.elResSubtitle.textContent=`Total Time: ${Qn(i)} • Autodromo Verde GP`,this.elResPos.textContent=`P${n}`,this.elResBest.textContent=Qn(e.bestLapTime),this.elResTop.textContent=`${Math.round(e.topSpeedKmh)} km/h`,this.elResultsTable.innerHTML=t.map((a,o)=>{const l="#"+a.colorHex.toString(16).padStart(6,"0"),c=a.finished?Qn(a.finishTime):`+${((e.totalProgress-a.totalProgress)*32).toFixed(1)}s`;return`
          <div class="result-row ${a.isPlayer?"player":""}">
            <div class="result-pos">P${o+1}</div>
            <div class="result-dot" style="background:${l}"></div>
            <div>${a.name}${a.isPlayer?" (You)":""}</div>
            <div class="result-time">${o===0&&a.finished?Qn(a.finishTime):c}</div>
          </div>
        `}).join(""),this.setMode("finished")}}class bv{constructor(){this.canvasRoot=document.getElementById("canvas-root"),this.hudRoot=document.getElementById("hud-root"),this.mode="menu",this.totalLaps=3,this.selectedPaint=Ds[0],this.selectedCircuit=wi[0],this.selectedTime="golden",this.selectedWeather="clear",this.racingLineOn=!0,this.keys={},this.raceTime=0,this.countdownTimer=0,this.lastBeepStep=-1,this.finishOrbit=!1,this.lastFrameTime=performance.now(),this.cars=[],this.player=null,this.playerHealth=100,this.abilityCooldowns={emp:0,surge:0,flare:0},this.abilityMaxCD={emp:6,surge:8,flare:7},this.fpsAccum=0,this.fpsFrames=0,this.currentFps=60,this.currentFrameMs=16,this._initRenderer(),this._initWorld(),this._initCars(),this._initHUD(),this._bindInputs(),this.applyTimePreset(this.selectedTime),this.resetGrid(),this.cameraRig.snapToCar(this.player),requestAnimationFrame(()=>{this._renderFrame(),this.hud.hideLoading(),this.lastFrameTime=performance.now(),this._loop(this.lastFrameTime)})}_initRenderer(){this.scene=new kh,this.camera=new fi(56,window.innerWidth/window.innerHeight,.25,2200),this.cameraRig=new Sv(this.camera),this.renderer=new Tx({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=_h,this.renderer.toneMapping=ca,this.renderer.toneMappingExposure=1.04,this.renderer.outputColorSpace=Ee,this.canvasRoot.appendChild(this.renderer.domElement),this.postFX=new Ux(this.renderer,this.scene,this.camera),this.audio=new Mv,this.vfx=new xv(this.scene),window.addEventListener("resize",()=>this._onResize())}_onResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.postFX&&this.postFX.resize(t,e)}_initWorld(){this.clock=new Gx(17.75),this.env=new kx(this.scene,this.renderer),this.track=new dh(this.scene,this.selectedCircuit),this.city=new cv(this.scene,this.track),this.metropolis=new hv(this.scene,this.track),this.traffic=new mv(this.scene,this.camera),this.energyFX=new vv(this.scene,this.track),this.atmosphere=new _v(this.scene),this.atmosphere.setWeather(this.selectedWeather)}_initCars(){const t=gh({paintHex:this.selectedPaint.hex,accentHex:this.selectedPaint.accent,caliperHex:this.selectedPaint.caliper,metalness:this.selectedPaint.metalness,roughness:this.selectedPaint.roughness,isPlayer:!0});this.scene.add(t.root),this.player=new xh("player","APEX DRIVER",t,!0),this.player.colorHex=this.selectedPaint.hex;const e=Ox.map((i,n)=>{const s=gh({paintHex:i.paint,accentHex:i.accent,caliperHex:i.caliper,metalness:.78,roughness:.17,isPlayer:!1});this.scene.add(s.root);const a=new xh(`ai-${n}`,i.name,s,!1);return a.aiSkill=i.skill,a.colorHex=i.paint,a.aiLane=(n%2===0?-1:1)*2.2,a});this.cars=[e[0],e[1],e[2],this.player,e[3],e[4]]}_initHUD(){this.hud=new yv(this.hudRoot,{onPaintChange:t=>{this.selectedPaint=t,this.player.model.setPaint(t),this.player.colorHex=t.hex},onTimeChange:t=>{this.selectedTime=t,this.applyTimePreset(t)},onWeatherChange:t=>{this.selectedWeather=t,this.atmosphere&&this.atmosphere.setWeather(t)},onLapsChange:t=>{this.totalLaps=t},onCircuitChange:t=>this.switchCircuit(t),onStartRace:()=>this.startRace(),onLookBehind:t=>this.cameraRig.setLookBehind(t),onCycleCamera:()=>this.cycleCamera(),onToggleLine:t=>{this.racingLineOn=t,this.track.setRacingLineVisible(t)},onToggleMute:t=>this.audio.setMuted(t),onVolumeChange:t=>this.audio.setVolume(t),onTrafficDensity:t=>this.traffic?.setDensity(t),onClockScrub:t=>{this.clock.setHour(t),this.clock.autoAdvance=!1,this._syncClockEffects(this.clock.sample),this.env.bakeEnvMap(.72+(1-this.clock.sample.nightFactor)*.32)},onAutoCycleToggle:t=>{this.clock.autoAdvance=t},onShakeChange:t=>this.cameraRig.setShakeScale(t),onTriggerAbility:t=>this.triggerAbility(t),onToggleFullscreen:()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})},onToggleFX:(t,e)=>{t==="reflections"?this.track.setReflectionsEnabled(e):t==="energyFX"?this.energyFX?.setEnabled(e):t==="cityLife"&&this.metropolis?.setEnabled(e),this.postFX&&["bloom","godRays","motionBlur","reflections"].includes(t)&&this.postFX.setFeature(t,e)},onTogglePause:()=>this.togglePause(),onReturnGarage:()=>this.returnToGarage()}),this.hud.setupMinimap(this.track.getMinimapPoints(3),this.track.bounds,this.cars),this.hud.setMode("menu")}_bindInputs(){window.addEventListener("keydown",t=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(t.code)&&t.preventDefault(),this.keys[t.code]=!0,(t.code==="KeyB"||t.code==="Tab")&&(this.cameraRig.setLookBehind(!0),this.hud.setRearActive(!0)),!t.repeat&&(t.code==="KeyC"&&(this.mode==="racing"||this.mode==="countdown")?this.cycleCamera():t.code==="KeyL"?(this.racingLineOn=!this.racingLineOn,this.track.setRacingLineVisible(this.racingLineOn),this.hud.syncLineToggle(this.racingLineOn)):t.code==="KeyM"?(this.audio.setMuted(!this.audio.muted),this.hud.syncMuteToggle(this.audio.muted)):t.code==="KeyR"&&this.mode==="racing"?this.resetPlayerOnTrack():t.code==="Digit1"&&this.mode==="racing"?this.triggerAbility("emp"):t.code==="Digit2"&&this.mode==="racing"?this.triggerAbility("surge"):t.code==="Digit3"&&this.mode==="racing"?this.triggerAbility("flare"):t.code==="Escape"&&(this.mode==="racing"||this.mode==="paused")&&this.togglePause())}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1,(t.code==="KeyB"||t.code==="Tab")&&(this.cameraRig.setLookBehind(!1),this.hud.setRearActive(!1))}),window.addEventListener("blur",()=>{this.keys={},this.cameraRig.setLookBehind(!1),this.hud.setRearActive(!1)})}triggerAbility(t){if(!this.player||this.mode!=="racing"||(this.abilityCooldowns[t]||0)>.05)return;this.abilityCooldowns[t]=this.abilityMaxCD[t]||6;const e=this.player;t==="emp"?(e.boostFuel=Math.max(0,e.boostFuel-.35),this.energyFX?.triggerPulse(e.x,e.y,e.z,3718648,28,!1),this.cameraRig.addShake(.18),this.audio.playShiftPop(),this.hud.showToast("EMP PULSE",1.1),this.cars.forEach(i=>{!i.isPlayer&&Math.hypot(i.x-e.x,i.z-e.z)<28&&(i.vx*=.72,i.vz*=.72)})):t==="surge"?(e.boostFuel=Math.max(0,e.boostFuel-.3),e.flameTimer=.65,e.vx+=Math.sin(e.yaw)*14,e.vz+=Math.cos(e.yaw)*14,this.energyFX?.triggerPulse(e.x,e.y,e.z,11032055,18,!1),this.cameraRig.addShake(.22),this.audio.playShiftPop(),this.hud.showToast("HYPER SURGE",1.1)):t==="flare"&&(e.boostFuel=Math.max(0,e.boostFuel-.4),this.energyFX?.triggerPulse(e.x,e.y,e.z,16096779,30,!0),this.playerHealth=Math.min(100,this.playerHealth+20),this.cameraRig.addShake(.28),this.audio.playImpact(.5),this.hud.showToast("SONIC FLARE",1.1))}_syncClockEffects(t){this.env.applyClockSample(t);const e=t.nightFactor;this.city?.setNightFactor(e),this.traffic?.setNightFactor(e);const i=e>.55;i!==this._lastNightBool&&(this._lastNightBool=i,this.track.setNightMode(i),this.metropolis?.setNightMode(i),this.atmosphere?.setNightMode(i),this.cars.forEach(n=>n.model.setNightMode(i)))}applyTimePreset(t){const e=Yo[t]||Yo.golden;this.clock&&(this.clock.setPreset(t),this._syncClockEffects(this.clock.sample)),this.env.applyPreset(e,i=>{this._lastNightBool=i,this.track.setNightMode(i),this.city&&this.city.setNightFactor(i?1:t==="golden"?.16:0),this.metropolis&&this.metropolis.setNightMode(i),this.traffic&&this.traffic.setNightFactor(i?1:t==="golden"?.16:0),this.atmosphere&&this.atmosphere.setNightMode(i),this.cars.forEach(n=>n.model.setNightMode(i))}),this.postFX&&this.postFX.applyTimePreset(e)}resetGrid(){this.vfx.clearSkids(),this.energyFX?.resetAssets(),this.cars.forEach((t,e)=>{const i=this.track.getGridSlotPose(e);t.reset(i)}),this.raceTime=0,this.finishOrbit=!1,this.track.setStartLights(0,!1)}switchCircuit(t){!t||t.id===this.selectedCircuit.id||(this.selectedCircuit=t,this.track.dispose(),this.track=new dh(this.scene,t),this.track.setRacingLineVisible(this.racingLineOn),this.track.setNightMode(this._lastNightBool||!1),this.hud.setupMinimap(this.track.getMinimapPoints(3),this.track.bounds,this.cars),this.city&&(this.city.track=this.track),this.metropolis&&(this.metropolis.track=this.track),this.energyFX&&(this.energyFX.track=this.track),this.resetGrid(),this.cameraRig.snapToCar(this.player))}startRace(){this.audio.unlock(),this.resetGrid(),this.track.setRacingLineVisible(this.racingLineOn),this.mode="countdown",this.countdownTimer=4.2,this.lastBeepStep=-1,this.cameraRig.snapToCar(this.player),this.hud.setMode("countdown"),this.hud.setStartLights(0,!1,!0),this.hud.setCameraLabel(this.cameraRig.getModeName())}returnToGarage(){this.mode="menu",this.resetGrid(),this.hud.setMode("menu")}togglePause(){this.mode==="racing"?(this.mode="paused",this.hud.setMode("paused")):this.mode==="paused"&&(this.mode="racing",this.hud.setMode("racing"),this.lastFrameTime=performance.now())}cycleCamera(){const t=this.cameraRig.cycleMode();this.hud.setCameraLabel(t.label)}resetPlayerOnTrack(){const t=this.track.sampleAtPosition(this.player.x,this.player.z,this.player.trackIndex);this.player.x=t.point.x,this.player.y=t.groundY,this.player.z=t.point.z,this.player.yaw=Math.atan2(t.tangent.x,t.tangent.z),this.player.vx=0,this.player.vz=0,this.player.forwardSpeed=0,this.player.lateralSpeed=0,this.player.speedKmh=0,this.player.yawRate=0,this.player.syncTransform(t.tangent),this.cameraRig.snapToCar(this.player)}_readPlayerInput(){const t=this.keys.KeyW||this.keys.ArrowUp?1:0,e=this.keys.KeyS||this.keys.ArrowDown?1:0,i=this.keys.KeyA||this.keys.ArrowLeft?1:0,n=this.keys.KeyD||this.keys.ArrowRight?1:0;return{throttle:t,brake:e,steer:i-n,handbrake:!!this.keys.Space,boost:!!(this.keys.ShiftLeft||this.keys.ShiftRight)}}_resolveCarCollisions(){const e=this.cars;for(let i=0;i<e.length;i++)for(let n=i+1;n<e.length;n++){const s=e[i],a=e[n],o=a.x-s.x,l=a.z-s.z,c=Math.hypot(o,l);if(c>.001&&c<2.45){const h=o/c,u=l/c,d=(2.45-c)*.52;s.x-=h*d,s.z-=u*d,a.x+=h*d,a.z+=u*d;const p=a.vx-s.vx,m=a.vz-s.vz,v=p*h+m*u;if(v<0){const f=-v,x=f*.72;s.vx-=h*x,s.vz-=u*x,a.vx+=h*x,a.vz+=u*x;const _=Math.sin(s.yaw),y=Math.cos(s.yaw),M=Math.sin(a.yaw),T=Math.cos(a.yaw),b=h*y-u*_,g=-(h*T-u*M);s.yawRate+=$t(b*f*.14,-2.4,2.4),a.yawRate+=$t(g*f*.14,-2.4,2.4);const S=Math.min(1,f/20);if(s.applyImpactJolt(S,-h,-u),a.applyImpactJolt(S,h,u),x>1.8){const C=(s.x+a.x)*.5,E=(s.z+a.z)*.5;this.vfx.emitSparks(C,s.y,E,Math.floor(8+S*18),h,u),this.vfx.emitSmoke(C,s.y+.35,E,13358561,.95+S*.75,.38,1.1),(s.isPlayer||a.isPlayer)&&(this.cameraRig.addShake(Math.min(.36,S*.34)),this.cameraRig.addFovKick(S*5),this.playerHealth=Math.max(12,this.playerHealth-S*8.5),this.audio.playImpact(Math.max(.28,S)),f>11.5&&(this._hitstopTimer=.026))}}}}}_updateSlipstream(){this.cars.forEach(t=>{if(t.slipstreaming=!1,t.speedKmh<120)return;const e=Math.sin(t.yaw),i=Math.cos(t.yaw),n=Math.cos(t.yaw),s=-Math.sin(t.yaw);for(let a=0;a<this.cars.length;a++){const o=this.cars[a];if(o===t)continue;const l=o.x-t.x,c=o.z-t.z,h=l*e+c*i,u=Math.abs(l*n+c*s);if(h>5&&h<26&&u<2.25){t.slipstreaming=!0;break}}})}_getStandings(){return[...this.cars].sort((t,e)=>t.finished&&e.finished?t.finishTime-e.finishTime:t.finished?-1:e.finished?1:e.totalProgress-t.totalProgress)}_updateWorldAtmosphere(t){const e=this.player.model.root.position;if(this.clock&&this.clock.autoAdvance){const n=this.clock.update(t);this._syncClockEffects(n)}this.env.update(t,e),this.track.update(t);const i=this.atmosphere.update(t,e,this.player.vx,this.player.vz);return this.env.applyWeatherState(i),this.track.setWetness(i.wetness),this.city&&this.city.update(t,i.windSpeed,i.wetness),this.metropolis&&this.metropolis.update(t,i.windSpeed),this.traffic&&(this.traffic.setWetness(i.wetness),this.traffic.update(t)),this.energyFX&&this.energyFX.update(t),this.fpsAccum+=t,this.fpsFrames++,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.currentFrameMs=Math.round(this.fpsAccum/this.fpsFrames*1e3),this.fpsAccum=0,this.fpsFrames=0),i}_loop(t){requestAnimationFrame(i=>this._loop(i));const e=Math.min(.05,Math.max(.001,(t-this.lastFrameTime)/1e3));if(this.lastFrameTime=t,this._hitstopTimer&&this._hitstopTimer>0){this._hitstopTimer-=e,this._renderFrame();return}if(this.mode==="menu"){this.cars.forEach(n=>{n.model.updateVisuals(e,{forwardSpeed:0,visualSteer:0,braking:0,brakeHeat:0,boosting:!1,flameTimer:0})}),this.cameraRig.updateOrbit(e,this.player,6.4,2);const i=this._updateWorldAtmosphere(e);this.audio.update(e,{mode:"menu",rainIntensity:i.rainIntensity}),this._renderFrame();return}if(this.mode==="paused"){this.audio.update(e,{paused:!0}),this._renderFrame();return}if(this.mode==="countdown"){this.countdownTimer-=e;const i=4.2-this.countdownTimer,n=Math.min(5,Math.floor(i/.72)+1);n!==this.lastBeepStep&&n<=5&&(this.lastBeepStep=n,this.track.setStartLights(n,!1),this.hud.setStartLights(n,!1,!0),this.audio.playCountdownBeep(!1));const s=this._readPlayerInput();this.cars.forEach(l=>{l.step(e,l.isPlayer?s:{throttle:.3,brake:0,steer:0},this.track,this.vfx,this.audio,!1,0)}),this.countdownTimer<=0&&(this.mode="racing",this.hud.setMode("racing"),this.track.setStartLights(0,!0),this.hud.setStartLights(0,!0,!0),this.hud.showToast("LIGHTS OUT — GO!",1.2),this.audio.playCountdownBeep(!0),setTimeout(()=>{this.mode==="racing"&&(this.hud.setStartLights(0,!1,!1),this.track.setStartLights(0,!1))},1100)),this.cameraRig.updateRace(e,this.player);const a=this._updateWorldAtmosphere(e);this.audio.update(e,{mode:"countdown",rpmNorm:this.player.rpmNorm,speedKmh:0,throttle:s.throttle,cameraMode:this.cameraRig.modeIndex,rainIntensity:a.rainIntensity});const o=this._getStandings();this.hud.updateTelemetry(e,this.player,this.cars,o,this.totalLaps,o.indexOf(this.player)+1),this._renderFrame();return}if(this.mode==="racing"||this.mode==="finished"){this.raceTime+=e;const i=this.mode==="racing"?this._readPlayerInput():vh(e,this.player,this.track,this.cars,this.player.totalProgress);this._updateSlipstream();const n=this._updateWorldAtmosphere(e);if(this.cars.forEach(s=>{const a=s.lap,o=s.isPlayer&&this.mode==="racing"?i:vh(e,s,this.track,this.cars,this.player.totalProgress);s.step(e,o,this.track,this.vfx,this.audio,!0,this.raceTime,n),s.onCrossedLine&&s.lap>a&&s.lap>=2&&(s.lap>this.totalLaps&&!s.finished?(s.finished=!0,s.finishTime=this.raceTime,s.isPlayer&&this.mode==="racing"&&(this.mode="finished",this.finishOrbit=!0,this.audio.playLapChime(!0),this.hud.showResults(this._getStandings(),this.player,this.raceTime))):s.isPlayer&&this.mode==="racing"&&(this.audio.playLapChime(!1),this.hud.showToast(s.lap===this.totalLaps?"FINAL LAP!":`LAP ${s.lap} / ${this.totalLaps}`,1.8)))}),this._resolveCarCollisions(),this.vfx.update(e),this.finishOrbit?this.cameraRig.updateOrbit(e,this.player,6.8,2.25):this.cameraRig.updateRace(e,this.player),this.audio.update(e,{mode:this.mode,paused:!1,rpmNorm:this.player.rpmNorm,speedKmh:this.player.speedKmh,throttle:this.player.throttle,boosting:this.player.boosting,shiftCut:this.player.shiftCutTimer>0,tireSlip:this.player.tireSlip,surface:this.player.surface,cameraMode:this.cameraRig.modeIndex,rainIntensity:n.rainIntensity}),this.mode==="racing"){Object.keys(this.abilityCooldowns).forEach(a=>{this.abilityCooldowns[a]=Math.max(0,this.abilityCooldowns[a]-e)}),this.playerHealth=Math.min(100,this.playerHealth+e*1.4);const s=this._getStandings();this.hud.updateTelemetry(e,this.player,this.cars,s,this.totalLaps,s.indexOf(this.player)+1,{fps:this.currentFps,frameMs:this.currentFrameMs,clockText:this.clock?`${this.clock.getFormattedTime()} • ${this.clock.getPhaseLabel()}`:null,health:this.playerHealth,cooldowns:this.abilityCooldowns,maxCooldowns:this.abilityMaxCD})}this._renderFrame()}}_renderFrame(){this.postFX?(this.postFX.update(this.env.sunDir,this.player?this.player.speedKmh:0,this.player?this.player.boosting:!1,this.mode==="racing"),this.postFX.render()):this.renderer.render(this.scene,this.camera)}}window.addEventListener("DOMContentLoaded",()=>{window.__APEX_GT__=new bv});
