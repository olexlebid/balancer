import{r as Ju,D as Bc,L as Da,a as _l,P as wn,c as La,b as jr,m as es}from"./main-BiLV-8Pi.js";import"./styles-DEUDrOhv.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qu="187",Um=0,Vf=1,Fm=2,el=1,Om=2,ya=3,us=0,Yn=1,nr=2,Hs=0,Vs=1,zc=2,Wf=3,Xf=4,Bm=5,Ns=100,zm=101,km=102,Gm=103,Hm=104,Vm=200,Wm=201,Xm=202,qm=203,wd=204,Rd=205,Ym=206,$m=207,Km=208,Zm=209,Jm=210,Qm=211,jm=212,e_=213,t_=214,kc=0,Gc=1,Hc=2,Wa=3,Vc=4,Wc=5,Xc=6,qc=7,Cd=0,n_=1,i_=2,ar=0,Pd=1,Dd=2,Ld=3,Id=4,Nd=5,Ud=6,Fd=7,Od=300,Qs=301,Xa=302,$l=303,Kl=304,Yc=1e3,rr=1001,$c=1002,vn=1003,r_=1004,ho=1005,qn=1006,Zl=1007,yr=1008,gi=1009,Bd=1010,zd=1011,qa=1012,ju=1013,Wi=1014,Bi=1015,Xi=1016,ef=1017,tf=1018,js=1020,kd=35902,Gd=35899,Hd=1021,Vd=1022,zi=1023,Ir=1026,Er=1027,Wd=1028,nf=1029,fs=1030,rf=1031,sf=1033,tl=33776,nl=33777,il=33778,rl=33779,Kc=35840,Zc=35841,Jc=35842,Qc=35843,jc=36196,eu=37492,tu=37496,nu=37488,iu=37489,gl=37490,ru=37491,su=37808,au=37809,ou=37810,lu=37811,cu=37812,uu=37813,fu=37814,hu=37815,du=37816,pu=37817,mu=37818,_u=37819,gu=37820,vu=37821,xu=36492,Su=36494,Mu=36495,yu=36283,Eu=36284,vl=36285,Tu=36286,s_=3200,qf=0,a_=1,Mr="",pi="srgb",xl="srgb-linear",Sl="linear",Ut="srgb",Jl=7680,o_=519,l_=512,c_=513,u_=514,Xd=515,f_=516,h_=517,qd=518,Yd=519,d_=35044,Yf="300 es",Ri=2e3,Ml=2001;function p_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function yl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function m_(){const r=yl("canvas");return r.style.display="block",r}const $f={};function Kf(...r){const e="THREE."+r.shift();console.log(e,...r)}function $d(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ze(...r){r=$d(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ct(...r){r=$d(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function sl(...r){const e=r.join(" ");e in $f||($f[e]=!0,Ze(...r))}function __(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const g_={[kc]:kc,[Hc]:Xc,[Vc]:Vc,[Wa]:Wc,[Gc]:Gc,[Xc]:Hc,[qc]:qc,[Wc]:Wa};class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=Math.PI/180,bu=180/Math.PI;function so(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function St(r,e,t){return Math.max(e,Math.min(t,r))}function v_(r,e){return(r%e+e)%e}function jl(r,e,t){return(1-t)*r+t*e}function x_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function af(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function S_(r,e){if(e.constructor===Float32Array)return r;const t=af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function M_(r,e){if(e.constructor===Float32Array)return r;const t=af(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const Bf=class Bf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bf.prototype.isVector2=!0;let Tt=Bf;class la{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[a+0],f=s[a+1],v=s[a+2],_=s[a+3];if(d!==_||l!==h||c!==f||u!==v){let p=l*h+c*f+u*v+d*_;p<0&&(h=-h,f=-f,v=-v,_=-_,p=-p);let m=1-o;if(p<.9995){const S=Math.acos(p),A=Math.sin(S);m=Math.sin(m*S)/A,o=Math.sin(o*S)/A,l=l*m+h*o,c=c*m+f*o,u=u*m+v*o,d=d*m+_*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+v*o,d=d*m+_*o;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[a],h=s[a+1],f=s[a+2],v=s[a+3];return e[t]=o*v+u*d+l*f-c*h,e[t+1]=l*v+u*h+c*d-o*f,e[t+2]=c*v+u*f+o*h-l*d,e[t+3]=u*v-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(s/2),h=l(n/2),f=l(i/2),v=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d-h*f*v;break;case"YXZ":this._x=h*u*d+c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d+h*f*v;break;case"ZXY":this._x=h*u*d-c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d-h*f*v;break;case"ZYX":this._x=h*u*d-c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d+h*f*v;break;case"YZX":this._x=h*u*d+c*f*v,this._y=c*f*d+h*u*v,this._z=c*u*v-h*f*d,this._w=c*u*d-h*f*v;break;case"XZY":this._x=h*u*d-c*f*v,this._y=c*f*d-h*u*v,this._z=c*u*v+h*f*d,this._w=c*u*d+h*f*v;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+i*c-s*l,this._y=i*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zf=class zf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),u=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=i+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zf.prototype.isVector3=!0;let se=zf;const ec=new se,Zf=new la,kf=class kf{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],v=n[8],_=i[0],p=i[3],m=i[6],S=i[1],A=i[4],M=i[7],b=i[2],T=i[5],g=i[8];return s[0]=a*_+o*S+l*b,s[3]=a*p+o*A+l*T,s[6]=a*m+o*M+l*g,s[1]=c*_+u*S+d*b,s[4]=c*p+u*A+d*T,s[7]=c*m+u*M+d*g,s[2]=h*_+f*S+v*b,s[5]=h*p+f*A+v*T,s[8]=h*m+f*M+v*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+i*s*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,v=t*d+n*h+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(o*n-i*a)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return sl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(e,t)),this}rotate(e){return sl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return sl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kf.prototype.isMatrix3=!0;let et=kf;const tc=new et,Jf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y_(){const r={enabled:!0,workingColorSpace:xl,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ut&&(i.r=or(i.r),i.g=or(i.g),i.b=or(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mr?Sl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xl]:{primaries:e,whitePoint:n,transfer:Sl,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Jf,fromXYZ:Qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),r}const xt=y_();function or(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ws(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let vs;class E_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=yl("canvas")),vs.width=e.width,vs.height=e.height;const i=vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=or(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(or(t[n]/255)*255):t[n]=or(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let T_=0;class of{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(nc(i[a].image)):s.push(nc(i[a]))}else s=nc(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function nc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?E_.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let b_=0;const ic=new se;class kn extends _s{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,n=rr,i=rr,s=qn,a=yr,o=zi,l=gi,c=kn.DEFAULT_ANISOTROPY,u=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=so(),this.name="",this.source=new of(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yc:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case $c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yc:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case $c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Od;kn.DEFAULT_ANISOTROPY=1;const Gf=class Gf{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],v=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,M=(f+1)/2,b=(m+1)/2,T=(u+h)/4,g=(d+_)/4,E=(v+p)/4;return A>M&&A>b?A<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(A),i=T/n,s=g/n):M>b?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=E/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=g/s,i=E/s),this.set(n,i,s,t),this}let S=Math.sqrt((p-v)*(p-v)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-v)/S,this.y=(d-_)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gf.prototype.isVector4=!0;let qt=Gf;class A_ extends _s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];const i=n.count;for(let s=0;s<i;s++)this.textures[s]=new kn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new of(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends A_{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kd extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class w_ extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=vn,this.minFilter=vn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const kl=class kl{constructor(e,t,n,i,s,a,o,l,c,u,d,h,f,v,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,u,d,h,f,v,_,p)}set(e,t,n,i,s,a,o,l,c,u,d,h,f,v,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=v,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,v=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+v*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=v+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,v=c*u,_=c*d;t[0]=h+_*o,t[4]=v*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-v,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,v=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,v=o*u,_=o*d;t[0]=l*u,t[4]=v*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,v=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=v*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+v,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,v=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-v,t[2]=v*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R_,e,C_)}lookAt(e,t,n){const i=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),hr.crossVectors(n,jn),hr.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),hr.crossVectors(n,jn)),hr.normalize(),po.crossVectors(jn,hr),i[0]=hr.x,i[4]=po.x,i[8]=jn.x,i[1]=hr.y,i[5]=po.y,i[9]=jn.y,i[2]=hr.z,i[6]=po.z,i[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],v=n[2],_=n[6],p=n[10],m=n[14],S=n[3],A=n[7],M=n[11],b=n[15],T=i[0],g=i[4],E=i[8],I=i[12],R=i[1],O=i[5],F=i[9],q=i[13],D=i[2],V=i[6],$=i[10],G=i[14],ne=i[3],K=i[7],P=i[11],ue=i[15];return s[0]=a*T+o*R+l*D+c*ne,s[4]=a*g+o*O+l*V+c*K,s[8]=a*E+o*F+l*$+c*P,s[12]=a*I+o*q+l*G+c*ue,s[1]=u*T+d*R+h*D+f*ne,s[5]=u*g+d*O+h*V+f*K,s[9]=u*E+d*F+h*$+f*P,s[13]=u*I+d*q+h*G+f*ue,s[2]=v*T+_*R+p*D+m*ne,s[6]=v*g+_*O+p*V+m*K,s[10]=v*E+_*F+p*$+m*P,s[14]=v*I+_*q+p*G+m*ue,s[3]=S*T+A*R+M*D+b*ne,s[7]=S*g+A*O+M*V+b*K,s[11]=S*E+A*F+M*$+b*P,s[15]=S*I+A*q+M*G+b*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],v=e[3],_=e[7],p=e[11],m=e[15],S=l*f-c*h,A=o*f-c*d,M=o*h-l*d,b=a*f-c*u,T=a*h-l*u,g=a*d-o*u;return t*(_*S-p*A+m*M)-n*(v*S-p*b+m*T)+i*(v*A-_*b+m*g)-s*(v*M-_*T+p*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+i*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],v=e[12],_=e[13],p=e[14],m=e[15],S=t*o-n*a,A=t*l-i*a,M=t*c-s*a,b=n*l-i*o,T=n*c-s*o,g=i*c-s*l,E=u*_-d*v,I=u*p-h*v,R=u*m-f*v,O=d*p-h*_,F=d*m-f*_,q=h*m-f*p,D=S*q-A*F+M*O+b*R-T*I+g*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/D;return e[0]=(o*q-l*F+c*O)*V,e[1]=(i*F-n*q-s*O)*V,e[2]=(_*g-p*T+m*b)*V,e[3]=(h*T-d*g-f*b)*V,e[4]=(l*R-a*q-c*I)*V,e[5]=(t*q-i*R+s*I)*V,e[6]=(p*M-v*g-m*A)*V,e[7]=(u*g-h*M+f*A)*V,e[8]=(a*F-o*R+c*E)*V,e[9]=(n*R-t*F-s*E)*V,e[10]=(v*T-_*M+m*S)*V,e[11]=(d*M-u*T-f*S)*V,e[12]=(o*I-a*O-l*E)*V,e[13]=(t*O-n*I+i*E)*V,e[14]=(_*A-v*b-p*S)*V,e[15]=(u*b-d*A+h*S)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,v=s*d,_=a*u,p=a*d,m=o*d,S=l*c,A=l*u,M=l*d,b=n.x,T=n.y,g=n.z;return i[0]=(1-(_+m))*b,i[1]=(f+M)*b,i[2]=(v-A)*b,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(h+m))*T,i[6]=(p+S)*T,i[7]=0,i[8]=(v+A)*g,i[9]=(p-S)*g,i[10]=(1-(h+_))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(i[0],i[1],i[2]).length();const o=xs.set(i[4],i[5],i[6]).length(),l=xs.set(i[8],i[9],i[10]).length();s<0&&(a=-a),yi.copy(this);const c=1/a,u=1/o,d=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Ri,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i);let v,_;if(l)v=s/(a-s),_=a*s/(a-s);else if(o===Ri)v=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ml)v=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Ri,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i);let v,_;if(l)v=1/(a-s),_=a/(a-s);else if(o===Ri)v=-2/(a-s),_=-(a+s)/(a-s);else if(o===Ml)v=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};kl.prototype.isMatrix4=!0;let Jt=kl;const xs=new se,yi=new Jt,R_=new se(0,0,0),C_=new se(1,1,1),hr=new se,po=new se,jn=new se,jf=new Jt,eh=new la;class hs{constructor(e=0,t=0,n=0,i=hs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eh.setFromEuler(this),this.setFromQuaternion(eh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hs.DEFAULT_ORDER="XYZ";class Zd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let P_=0;const th=new se,Ss=new la,$i=new Jt,mo=new se,fa=new se,D_=new se,L_=new la,nh=new se(1,0,0),ih=new se(0,1,0),rh=new se(0,0,1),sh={type:"added"},I_={type:"removed"},Ms={type:"childadded",child:null},rc={type:"childremoved",child:null};class Gn extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const e=new se,t=new hs,n=new la,i=new se(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Jt},normalMatrix:{value:new et}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(nh,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return th.copy(e).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nh,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(fa,mo,this.up):$i.lookAt(mo,fa,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Ss.setFromRotationMatrix($i),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(I_),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,D_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,L_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Gn.DEFAULT_UP=new se(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _o extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N_={type:"move"};class sc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _o,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _o,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _o,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&h>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _o;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},go={h:0,s:0,l:0};function ac(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class wt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=v_(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ac(a,s,e+1/3),this.g=ac(a,s,e),this.b=ac(a,s,e-1/3)}return xt.colorSpaceToWorking(this,i),this}setStyle(e,t=pi){function n(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pi){const n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return xt.workingToColorSpace(Tn.copy(this),e),Math.round(St(Tn.r*255,0,255))*65536+Math.round(St(Tn.g*255,0,255))*256+Math.round(St(Tn.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Tn.copy(this),t);const n=Tn.r,i=Tn.g,s=Tn.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=pi){xt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,i=Tn.b;return e!==pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(go);const n=jl(dr.h,go.h,t),i=jl(dr.s,go.s,t),s=jl(dr.l,go.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new wt;wt.NAMES=Jd;class U_ extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new se,Ki=new se,oc=new se,Zi=new se,ys=new se,Es=new se,ah=new se,lc=new se,cc=new se,uc=new se,fc=new qt,hc=new qt,dc=new qt;class wi{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ei.subVectors(i,t),Ki.subVectors(n,t),oc.subVectors(e,t);const a=Ei.dot(Ei),o=Ei.dot(Ki),l=Ei.dot(oc),c=Ki.dot(Ki),u=Ki.dot(oc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,v=(a*u-o*l)*h;return s.set(1-f-v,v,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return fc.setScalar(0),hc.setScalar(0),dc.setScalar(0),fc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fc,s.x),a.addScaledVector(hc,s.y),a.addScaledVector(dc,s.z),a}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),Ki.subVectors(e,t),Ei.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ei.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let a,o;ys.subVectors(i,n),Es.subVectors(s,n),lc.subVectors(e,n);const l=ys.dot(lc),c=Es.dot(lc);if(l<=0&&c<=0)return t.copy(n);cc.subVectors(e,i);const u=ys.dot(cc),d=Es.dot(cc);if(u>=0&&d<=u)return t.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ys,a);uc.subVectors(e,s);const f=ys.dot(uc),v=Es.dot(uc);if(v>=0&&f<=v)return t.copy(s);const _=f*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Es,o);const p=u*v-f*d;if(p<=0&&d-u>=0&&f-v>=0)return ah.subVectors(s,i),o=(d-u)/(d-u+(f-v)),t.copy(i).addScaledVector(ah,o);const m=1/(p+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(ys,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ao{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(s,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}const i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),xo.subVectors(this.max,ha),Ts.subVectors(e.a,ha),bs.subVectors(e.b,ha),As.subVectors(e.c,ha),pr.subVectors(bs,Ts),mr.subVectors(As,bs),Vr.subVectors(Ts,As);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Vr.z,Vr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Vr.z,0,-Vr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Vr.y,Vr.x,0];return!pc(t,Ts,bs,As,xo)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,Ts,bs,As,xo))?!1:(So.crossVectors(pr,mr),t=[So.x,So.y,So.z],pc(t,Ts,bs,As,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new se,new se,new se,new se,new se,new se,new se,new se],Ti=new se,vo=new ao,Ts=new se,bs=new se,As=new se,pr=new se,mr=new se,Vr=new se,ha=new se,xo=new se,So=new se,Wr=new se;function pc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Wr.fromArray(r,s);const o=i.x*Math.abs(Wr.x)+i.y*Math.abs(Wr.y)+i.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const nn=new se,Mo=new Tt;let F_=0;class Vt extends _s{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=d_,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=e!==void 0?af(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):S_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):M_(e,this.array)}}class Qd extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class jd extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ci extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const O_=new ao,da=new se,mc=new se;class oo{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):O_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);const t=da.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(da,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(mc)),this.expandByPoint(da.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let B_=0;const fi=new Jt,_c=new Gn,ws=new se,ei=new ao,pa=new ao,dn=new se;class Vn extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p_(e)?jd:Qd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ci(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(ei.min,pa.min),ei.expandByPoint(dn),dn.addVectors(ei.max,pa.max),ei.expandByPoint(dn)):(ei.expandByPoint(pa.min),ei.expandByPoint(pa.max))}ei.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)dn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(dn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),dn.add(ws)),i=Math.max(i,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new se,l[I]=new se;const u=new se,d=new se,h=new se,f=new Tt,v=new Tt,_=new Tt,p=new se,m=new se;function S(I,R,O){c[I]=c[R]=c[O]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,O),f.fromBufferAttribute(s,I),v.fromBufferAttribute(s,R),_.fromBufferAttribute(s,O),d.sub(u),h.sub(u),v.sub(f),_.sub(f);const F=1/(v.x*_.y-_.x*v.y);isFinite(F)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-v.y).multiplyScalar(F),m.copy(h).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[O].add(p),l[I].add(m),l[R].add(m),l[O].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,R=A.length;I<R;++I){const O=A[I],F=O.start,q=O.count;for(let D=F,V=F+q;D<V;D+=3)S(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new se,b=new se,T=new se,g=new se;function E(I){T.fromBufferAttribute(i,I),g.copy(T);const R=o[I];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),b.crossVectors(g,R);const F=b.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new se,s=new se,a=new se,o=new se,l=new se,c=new se,u=new se,d=new se;if(e)for(let h=0,f=e.count;h<f;h+=3){const v=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,v=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)h[v++]=c[f++]}return new Vt(h,u,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gc=new se,z_=new se,k_=new et;class Sr{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=gc.subVectors(n,t).cross(z_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(gc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||k_.getNormalMatrix(e),i=this.coplanarPoint(gc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let G_=0;class ca extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Vs,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=Rd,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new se,vc=new se,yo=new se,Eo=new se;class lf{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vc.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(vc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=Eo.dot(this.direction),l=-Eo.dot(yo),c=Eo.lengthSq(),u=Math.abs(1-a*a);let d,h,f,v;if(u>0)if(d=a*l-o,h=a*o-l,v=s*u,d>=0)if(h>=-v)if(h<=v){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(vc).addScaledVector(yo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,s=e.radius*e.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,v=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,S=n.y-a.y,A=n.z-a.z,M=Math.abs(l),b=Math.abs(c),T=Math.abs(u);let g,E,I,R,O,F,q,D,V,$,G,ne;if(M>=b&&M>=T?(I=l,F=d,V=v,ne=m,l>=0?(g=c,E=u,R=h,O=f,q=_,D=p,$=S,G=A):(g=u,E=c,R=f,O=h,q=p,D=_,$=A,G=S)):b>=T?(I=c,F=h,V=_,ne=S,c>=0?(g=u,E=l,R=f,O=d,q=p,D=v,$=A,G=m):(g=l,E=u,R=d,O=f,q=v,D=p,$=m,G=A)):(I=u,F=f,V=p,ne=A,u>=0?(g=l,E=c,R=d,O=h,q=v,D=_,$=m,G=S):(g=c,E=l,R=h,O=d,q=_,D=v,$=S,G=m)),I===0)return null;const K=g/I,P=E/I,ue=1/I,be=R-K*F,Fe=O-P*F,J=q-K*V,ge=D-P*V,ye=$-K*ne,de=G-P*ne,pe=ye*ge-de*J,j=be*de-Fe*ye,tt=J*Fe-ge*be;if(i){if(pe<0||j<0||tt<0)return null}else if((pe<0||j<0||tt<0)&&(pe>0||j>0||tt>0))return null;const Ie=pe+j+tt;if(Ie===0)return null;const Ke=ue*(pe*F+j*V+tt*ne);return(Ie>0?Ke<0:Ke>0)?null:this.at(Ke/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class H_ extends ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const oh=new Jt,Xr=new lf,To=new oo,lh=new se,bo=new se,Ao=new se,wo=new se,xc=new se,Ro=new se,ch=new se,Co=new se;class Nr extends Gn{constructor(e=new Vn,t=new H_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(s&&o){Ro.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(xc.fromBufferAttribute(d,e),a?Ro.addScaledVector(xc,u):Ro.addScaledVector(xc.sub(t),u))}t.add(Ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),Xr.copy(e.ray).recast(e.near),!(To.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(To,lh)===null||Xr.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){const p=h[v],m=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,b=A;M<b;M+=3){const T=o.getX(M),g=o.getX(M+1),E=o.getX(M+2);i=Po(this,m,e,n,c,u,d,T,g,E),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=v,m=_;p<m;p+=3){const S=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);i=Po(this,a,e,n,c,u,d,S,A,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){const p=h[v],m=a[p.materialIndex],S=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,b=A;M<b;M+=3){const T=M,g=M+1,E=M+2;i=Po(this,m,e,n,c,u,d,T,g,E),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const v=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=v,m=_;p<m;p+=3){const S=p,A=p+1,M=p+2;i=Po(this,a,e,n,c,u,d,S,A,M),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function V_(r,e,t,n,i,s,a,o){let l;if(e.side===Yn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===us,o),l===null)return null;Co.copy(o),Co.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Co);return c<t.near||c>t.far?null:{distance:c,point:Co.clone(),object:r}}function Po(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,bo),r.getVertexPosition(l,Ao),r.getVertexPosition(c,wo);const u=V_(r,e,t,n,bo,Ao,wo,ch);if(u){const d=new se;wi.getBarycoord(ch,bo,Ao,wo,d),i&&(u.uv=wi.getInterpolatedAttribute(i,o,l,c,d,new Tt)),s&&(u.uv1=wi.getInterpolatedAttribute(s,o,l,c,d,new Tt)),a&&(u.normal=wi.getInterpolatedAttribute(a,o,l,c,d,new se),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new se,materialIndex:0};wi.getNormal(bo,Ao,wo,h.normal),u.face=h,u.barycoord=d}return u}class W_ extends kn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=vn,u=vn,d,h){super(null,a,o,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qr=new oo,X_=new Tt(.5,.5),Do=new se;class El{constructor(e=new Sr,t=new Sr,n=new Sr,i=new Sr,s=new Sr,a=new Sr){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri,n=!1){const i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],v=s[8],_=s[9],p=s[10],m=s[11],S=s[12],A=s[13],M=s[14],b=s[15];if(i[0].setComponents(c-a,f-u,m-v,b-S).normalize(),i[1].setComponents(c+a,f+u,m+v,b+S).normalize(),i[2].setComponents(c+o,f+d,m+_,b+A).normalize(),i[3].setComponents(c-o,f-d,m-_,b-A).normalize(),n)i[4].setComponents(l,h,p,M).normalize(),i[5].setComponents(c-l,f-h,m-p,b-M).normalize();else if(i[4].setComponents(c-l,f-h,m-p,b-M).normalize(),t===Ri)i[5].setComponents(c+l,f+h,m+p,b+M).normalize();else if(t===Ml)i[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);const t=X_.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Do.x=i.normal.x>0?e.max.x:e.min.x,Do.y=i.normal.y>0?e.max.y:e.min.y,Do.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const uh=new Jt;class cf{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const s=t[i];uh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new El),n[i].setFromProjectionMatrix(uh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new El),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new cf().copy(this)}}class q_ extends ca{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tl=new se,bl=new se,fh=new Jt,ma=new lf,Lo=new oo,Sc=new se,hh=new se;class Y_ extends Gn{constructor(e=new Vn,t=new q_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Tl.fromBufferAttribute(t,i-1),bl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tl.distanceTo(bl);e.setAttribute("lineDistance",new Ci(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(i),Lo.radius+=s,e.ray.intersectsSphere(Lo)===!1)return;fh.copy(i).invert(),ma.copy(e.ray).applyMatrix4(fh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let _=f,p=v-1;_<p;_+=c){const m=u.getX(_),S=u.getX(_+1),A=Io(this,e,ma,l,m,S,_);A&&t.push(A)}if(this.isLineLoop){const _=u.getX(v-1),p=u.getX(f),m=Io(this,e,ma,l,_,p,v-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let _=f,p=v-1;_<p;_+=c){const m=Io(this,e,ma,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Io(this,e,ma,l,v-1,f,v-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Io(r,e,t,n,i,s,a){const o=r.geometry.attributes.position;if(Tl.fromBufferAttribute(o,i),bl.fromBufferAttribute(o,s),t.distanceSqToSegment(Tl,bl,Sc,hh)>n)return;Sc.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Sc);if(!(c<e.near||c>e.far))return{distance:c,point:hh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const dh=new se,ph=new se;class $_ extends Y_{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)dh.fromBufferAttribute(t,i),ph.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dh.distanceTo(ph);e.setAttribute("lineDistance",new Ci(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class K_ extends ca{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const mh=new Jt,Au=new lf,No=new oo,Uo=new se;class Mc extends Gn{constructor(e=new Vn,t=new K_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=s,e.ray.intersectsSphere(No)===!1)return;mh.copy(i).invert(),Au.copy(e.ray).applyMatrix4(mh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let v=h,_=f;v<_;v++){const p=c.getX(v);Uo.fromBufferAttribute(d,p),_h(Uo,p,l,i,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=h,_=f;v<_;v++)Uo.fromBufferAttribute(d,v),_h(Uo,v,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _h(r,e,t,n,i,s,a){const o=Au.distanceSqToPoint(r);if(o<t){const l=new se;Au.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ep extends kn{constructor(e=[],t=Qs,n,i,s,a,o,l,c,u){super(e,t,n,i,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ea extends kn{constructor(e,t,n=Wi,i,s,a,o=vn,l=vn,c,u=Ir,d=1){if(u!==Ir&&u!==Er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,i,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new of(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tp extends ea{constructor(e,t=Wi,n=Qs,i,s,a=vn,o=vn,l,c=Ir){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class np extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class lo extends Vn{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ci(c,3)),this.setAttribute("normal",new Ci(u,3)),this.setAttribute("uv",new Ci(d,2));function v(_,p,m,S,A,M,b,T,g,E,I){const R=M/g,O=b/E,F=M/2,q=b/2,D=T/2,V=g+1,$=E+1;let G=0,ne=0;const K=new se;for(let P=0;P<$;P++){const ue=P*O-q;for(let be=0;be<V;be++){const Fe=be*R-F;K[_]=Fe*S,K[p]=ue*A,K[m]=D,c.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[m]=T>0?1:-1,u.push(K.x,K.y,K.z),d.push(be/g),d.push(1-P/E),G+=1}}for(let P=0;P<E;P++)for(let ue=0;ue<g;ue++){const be=h+ue+V*P,Fe=h+ue+V*(P+1),J=h+(ue+1)+V*(P+1),ge=h+(ue+1)+V*P;l.push(be,Fe,ge),l.push(Fe,J,ge),ne+=6}o.addGroup(f,ne,I),f+=ne,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Gl extends Vn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=e/o,h=t/l,f=[],v=[],_=[],p=[];for(let m=0;m<u;m++){const S=m*h-a;for(let A=0;A<c;A++){const M=A*d-s;v.push(M,-S,0),_.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const A=S+c*m,M=S+c*(m+1),b=S+1+c*(m+1),T=S+1+c*m;f.push(A,M,T),f.push(M,b,T)}this.setIndex(f),this.setAttribute("position",new Ci(v,3)),this.setAttribute("normal",new Ci(_,3)),this.setAttribute("uv",new Ci(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.widthSegments,e.heightSegments)}}function ta(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];if(gh(i))i.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(gh(i[0])){const s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Un(r){const e={};for(let t=0;t<r.length;t++){const n=ta(r[t]);for(const i in n)e[i]=n[i]}return e}function gh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Z_(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function ip(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const J_={clone:ta,merge:Un};var Q_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ur extends ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q_,this.fragmentShader=j_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=Z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new se().fromArray(i.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class eg extends Ur{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class tg extends ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ng extends ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fo=new se,Oo=new la,Pi=new se;class uf extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fo,Oo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _r=new se,vh=new Tt,xh=new Tt;class Ui extends uf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bu*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,vh,xh),t.subVectors(xh,vh)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ql*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ig extends uf{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Rs=-90,Cs=1;class wu extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ui(Rs,Cs,e,t);i.layers=this.layers,this.add(i);const s=new Ui(Rs,Cs,e,t);s.layers=this.layers,this.add(s);const a=new Ui(Rs,Cs,e,t);a.layers=this.layers,this.add(a);const o=new Ui(Rs,Cs,e,t);o.layers=this.layers,this.add(o);const l=new Ui(Rs,Cs,e,t);l.layers=this.layers,this.add(l);const c=new Ui(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ml)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class rg extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Sh(r,e,t,n){const i=sg(n);switch(t){case Hd:return r*e;case Wd:return r*e/i.components*i.byteLength;case nf:return r*e/i.components*i.byteLength;case fs:return r*e*2/i.components*i.byteLength;case rf:return r*e*2/i.components*i.byteLength;case Vd:return r*e*3/i.components*i.byteLength;case zi:return r*e*4/i.components*i.byteLength;case sf:return r*e*4/i.components*i.byteLength;case tl:case nl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case il:case rl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Zc:case Qc:return Math.max(r,16)*Math.max(e,8)/4;case Kc:case Jc:return Math.max(r,8)*Math.max(e,8)/2;case jc:case eu:case nu:case iu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case tu:case gl:case ru:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ou:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case fu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case du:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case _u:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case xu:case Su:case Mu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case yu:case Eu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vl:case Tu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(r){switch(r){case gi:case Bd:return{byteLength:1,components:1};case qa:case zd:case Xi:return{byteLength:2,components:1};case ef:case tf:return{byteLength:2,components:4};case Wi:case ju:case Bi:return{byteLength:4,components:1};case kd:case Gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qu}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rp(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ag(r){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,v)=>f.start-v.start);let h=0;for(let f=1;f<d.length;f++){const v=d[h],_=d[f];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,v=d.length;f<v;f++){const _=d[f];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mg=`#ifdef USE_BATCHING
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
#endif`,_g=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,r0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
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
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,pv=`#define DISTANCE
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
}`,mv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`uniform float scale;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,yv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Lv=`#define TOON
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
}`,Iv=`#define TOON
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
}`,Nv=`uniform float size;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Ov=`uniform vec3 color;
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
}`,Bv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:og,alphahash_pars_fragment:lg,alphamap_fragment:cg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:hg,aomap_fragment:dg,aomap_pars_fragment:pg,batching_pars_vertex:mg,batching_vertex:_g,begin_vertex:gg,beginnormal_vertex:vg,bsdfs:xg,iridescence_fragment:Sg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:bg,color_fragment:Ag,color_pars_fragment:wg,color_pars_vertex:Rg,color_vertex:Cg,common:Pg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Lg,displacementmap_vertex:Ig,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Og,envmap_fragment:Bg,envmap_common_pars_fragment:zg,envmap_pars_fragment:kg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:Qg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Wg,fog_fragment:Xg,fog_pars_fragment:qg,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:$g,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:r0,lights_fragment_begin:s0,lights_fragment_maps:a0,lights_fragment_end:o0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:h0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:_0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:S0,morphnormal_vertex:M0,morphtarget_pars_vertex:y0,morphtarget_vertex:E0,normal_fragment_begin:T0,normal_fragment_maps:b0,normal_pars_fragment:A0,normal_pars_vertex:w0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:I0,opaque_fragment:N0,packing:U0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:z0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:Z0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:j0,transmission_fragment:ev,transmission_pars_fragment:tv,uv_pars_fragment:nv,uv_pars_vertex:iv,uv_vertex:rv,worldpos_vertex:sv,background_vert:av,background_frag:ov,backgroundCube_vert:lv,backgroundCube_frag:cv,cube_vert:uv,cube_frag:fv,depth_vert:hv,depth_frag:dv,distance_vert:pv,distance_frag:mv,equirect_vert:_v,equirect_frag:gv,linedashed_vert:vv,linedashed_frag:xv,meshbasic_vert:Sv,meshbasic_frag:Mv,meshlambert_vert:yv,meshlambert_frag:Ev,meshmatcap_vert:Tv,meshmatcap_frag:bv,meshnormal_vert:Av,meshnormal_frag:wv,meshphong_vert:Rv,meshphong_frag:Cv,meshphysical_vert:Pv,meshphysical_frag:Dv,meshtoon_vert:Lv,meshtoon_frag:Iv,points_vert:Nv,points_frag:Uv,shadow_vert:Fv,shadow_frag:Ov,sprite_vert:Bv,sprite_frag:zv},De={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Fi={basic:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Un([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Un([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new wt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Un([De.points,De.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Un([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Un([De.common,De.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Un([De.sprite,De.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Un([De.common,De.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Un([De.lights,De.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Fi.physical={uniforms:Un([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Bo={r:0,b:0,g:0},kv=new Jt,sp=new et;sp.set(-1,0,0,0,1,0,0,0,1);function Gv(r,e,t,n,i,s){const a=new wt(0);let o=i===!0?0:1,l,c,u=null,d=0,h=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){const M=S.backgroundBlurriness>0;A=e.get(A,M)}return A}function v(S){let A=!1;const M=f(S);M===null?p(a,o):M&&M.isColor&&(p(M,1),A=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(S,A){const M=f(A);M&&M.isCubeTexture?(c===void 0&&(c=new Nr(new lo(1,1,1),new Ur({name:"BackgroundCubeMaterial",uniforms:ta(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=xt.getTransfer(M.colorSpace)!==Ut,(u!==M||d!==M.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Nr(new Gl(2,2),new Ur({name:"BackgroundMaterial",uniforms:ta(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=xt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,A){S.getRGB(Bo,ip(r)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,A,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:v,addToRenderList:_,dispose:m}}function Hv(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,a=!1;function o(O,F,q,D,V){let $=!1;const G=d(O,D,q,F);s!==G&&(s=G,c(s.object)),$=f(O,D,q,V),$&&v(O,D,q,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(O,F,q,D),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(O){return r.bindVertexArray(O)}function u(O){return r.deleteVertexArray(O)}function d(O,F,q,D){const V=D.wireframe===!0;let $=n[F.id];$===void 0&&($={},n[F.id]=$);const G=O.isInstancedMesh===!0?O.id:0;let ne=$[G];ne===void 0&&(ne={},$[G]=ne);let K=ne[q.id];K===void 0&&(K={},ne[q.id]=K);let P=K[V];return P===void 0&&(P=h(l()),K[V]=P),P}function h(O){const F=[],q=[],D=[];for(let V=0;V<t;V++)F[V]=0,q[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:D,object:O,attributes:{},index:null}}function f(O,F,q,D){const V=s.attributes,$=F.attributes;let G=0;const ne=q.getAttributes();for(const K in ne)if(ne[K].location>=0){const ue=V[K];let be=$[K];if(be===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(be=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(be=O.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;G++}return s.attributesNum!==G||s.index!==D}function v(O,F,q,D){const V={},$=F.attributes;let G=0;const ne=q.getAttributes();for(const K in ne)if(ne[K].location>=0){let ue=$[K];ue===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor));const be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),V[K]=be,G++}s.attributes=V,s.attributesNum=G,s.index=D}function _(){const O=s.newAttributes;for(let F=0,q=O.length;F<q;F++)O[F]=0}function p(O){m(O,0)}function m(O,F){const q=s.newAttributes,D=s.enabledAttributes,V=s.attributeDivisors;q[O]=1,D[O]===0&&(r.enableVertexAttribArray(O),D[O]=1),V[O]!==F&&(r.vertexAttribDivisor(O,F),V[O]=F)}function S(){const O=s.newAttributes,F=s.enabledAttributes;for(let q=0,D=F.length;q<D;q++)F[q]!==O[q]&&(r.disableVertexAttribArray(q),F[q]=0)}function A(O,F,q,D,V,$,G){G===!0?r.vertexAttribIPointer(O,F,q,V,$):r.vertexAttribPointer(O,F,q,D,V,$)}function M(O,F,q,D){_();const V=D.attributes,$=q.getAttributes(),G=F.defaultAttributeValues;for(const ne in $){const K=$[ne];if(K.location>=0){let P=V[ne];if(P===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(P=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(P=O.instanceColor)),P!==void 0){const ue=P.normalized,be=P.itemSize,Fe=e.get(P);if(Fe===void 0)continue;const J=Fe.buffer,ge=Fe.type,ye=Fe.bytesPerElement,de=ge===r.INT||ge===r.UNSIGNED_INT||P.gpuType===ju;if(P.isInterleavedBufferAttribute){const pe=P.data,j=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,tt=P.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ie=0;Ie<K.locationSize;Ie++)m(K.location+Ie,pe.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ie=0;Ie<K.locationSize;Ie++)p(K.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Ie=0;Ie<K.locationSize;Ie++)A(K.location+Ie,be/K.locationSize,ge,ue,j*ye,(tt+be/K.locationSize*Ie)*ye,de)}else{if(P.isInstancedBufferAttribute){for(let pe=0;pe<K.locationSize;pe++)m(K.location+pe,P.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let pe=0;pe<K.locationSize;pe++)p(K.location+pe);r.bindBuffer(r.ARRAY_BUFFER,J);for(let pe=0;pe<K.locationSize;pe++)A(K.location+pe,be/K.locationSize,ge,ue,be*ye,be/K.locationSize*pe*ye,de)}}else if(G!==void 0){const ue=G[ne];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(K.location,ue);break;case 3:r.vertexAttrib3fv(K.location,ue);break;case 4:r.vertexAttrib4fv(K.location,ue);break;default:r.vertexAttrib1fv(K.location,ue)}}}}S()}function b(){I();for(const O in n){const F=n[O];for(const q in F){const D=F[q];for(const V in D){const $=D[V];for(const G in $)u($[G].object),delete $[G];delete D[V]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;const F=n[O.id];for(const q in F){const D=F[q];for(const V in D){const $=D[V];for(const G in $)u($[G].object),delete $[G];delete D[V]}}delete n[O.id]}function g(O){for(const F in n){const q=n[F];for(const D in q){const V=q[D];if(V[O.id]===void 0)continue;const $=V[O.id];for(const G in $)u($[G].object),delete $[G];delete V[O.id]}}}function E(O){for(const F in n){const q=n[F],D=O.isInstancedMesh===!0?O.id:0,V=q[D];if(V!==void 0){for(const $ in V){const G=V[$];for(const ne in G)u(G[ne].object),delete G[ne];delete V[$]}delete q[D],Object.keys(q).length===0&&delete n[F]}}}function I(){R(),a=!0,s!==i&&(s=i,c(s.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function Vv(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Wv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==zi&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==gi&&g!==Bi&&!E&&n.convert(g)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),A=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:M,maxSamples:b,samples:T}}function Xv(r){const e=this;let t=null,n=0,i=!1,s=!1;const a=new Sr,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const v=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!i||v===null||v.length===0||s&&!p)s?u(null):c();else{const S=s?0:n,A=S*4;let M=m.clippingState||null;l.value=M,M=u(v,h,A,f);for(let b=0;b!==A;++b)M[b]=t[b];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,v){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,v!==!0||p===null){const m=f+_*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==_;++A,M+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class ff extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ep(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new lo(5,5,5),s=new Ur({name:"CubemapFromEquirect",uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Hs});s.uniforms.tEquirect.value=t;const a=new Nr(i,s),o=t.minFilter;return t.minFilter===yr&&(t.minFilter=qn),new wu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}}const Mh=256,qv=3,Yv=20,ap=256,op=16,$v=3,Kv=new se,Zv=new wt;class Al{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wu(1,10,null),this._boxMesh=new Nr(new lo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:a=256,position:o=Kv}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Zv));const p=new wu(n,i,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=v,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mh,x_(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===Xa?this._setSize(e.image.length===0?Mh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-qv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Qs||e.mapping===Xa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=Qv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/op);for(let a=0;a<=n;a++){const o=Al.lodToRoughness(a,n);if(a>n-$v)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ap*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jv());const n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}}function yh(r,e,t){return new ff(r,{minFilter:yr,generateMipmaps:e,type:Xi,colorSpace:xl,depthBuffer:t})}function co(r,e,t){return new Ur({name:r,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Yn,blending:Hs,depthTest:!1,depthWrite:!1})}function Jv(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function Qv(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function jv(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yv}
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
	`)}function Eh(){return co("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(){return co("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ex(r){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===$l||f===Kl)if(e.has(h)){const v=e.get(h).texture;return o(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const _=new ff(v.height);return _.fromEquirectangularTexture(r,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,v=f===$l||f===Kl,_=f===Qs||f===Xa;if(v||_){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Al(r)),p=v?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return v&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new Al(r)),p=v?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===$l?h.mapping=Qs:f===Kl&&(h.mapping=Xa),h}function l(h){let f=0;const v=6;for(let _=0;_<v;_++)h[_]!==void 0&&f++;return f===v}function c(h){const f=h.target;f.removeEventListener("dispose",c);const v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function tx(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&sl("WebGLRenderer: "+n+" extension not supported."),i}}}function nx(r,e,t,n){const i={},s=new WeakMap,a=new FinalizationRegistry(v=>delete i[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete i[v.id],a.unregister(v);const _=s.get(v);_&&(e.remove(_),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(v){const _=v.attributes;for(const p in _)e.update(_[p],r.ARRAY_BUFFER)}function d(v){const _=v.index,p=v.attributes.position;let m=0;if(p===void 0)return;const S=_!==null?_.array.length:p.array.length/3-1,A=p.count>=65535?jd:Qd,M=new A(Math.ceil(S/3)*6,1),b=M.array;if(_!==null){const g=_.array;m=_.version;for(let E=0,I=0;E<S;E+=3){const R=g[E+0],O=g[E+1],F=g[E+2];b[I++]=R,b[I++]=O,b[I++]=O,b[I++]=F,b[I++]=F,b[I++]=R}}else{m=p.version;for(let g=0,E=0;g<S;g+=3){const I=g+0,R=g+1,O=g+2;b[E++]=I,b[E++]=R,b[E++]=R,b[E++]=O,b[E++]=O,b[E++]=I}}M.version=m;const T=s.get(v);T&&e.remove(T),s.set(v,M)}function h(v){const _=s.get(v);if(_){const p=v.index;p!==null&&_.version<p.version&&d(v)}else d(v);return s.get(v)}function f(){for(const v in i){const _=i[v].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ix(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function rx(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function sx(r,e,t){const n=new WeakMap,i=new qt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let A=0;f===!0&&(A=1),v===!0&&(A=2),_===!0&&(A=3);let M=o.attributes.position.count*A,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*b*4*d),g=new Kd(T,M,b,d);g.type=Bi,g.needsUpdate=!0;const E=A*4;for(let R=0;R<d;R++){const O=p[R],F=m[R],q=S[R],D=M*b*4*R;for(let V=0;V<O.count;V++){const $=V*E;f===!0&&(i.fromBufferAttribute(O,V),T[D+$+0]=i.x,T[D+$+1]=i.y,T[D+$+2]=i.z,T[D+$+3]=0),v===!0&&(i.fromBufferAttribute(F,V),T[D+$+4]=i.x,T[D+$+5]=i.y,T[D+$+6]=i.z,T[D+$+7]=0),_===!0&&(i.fromBufferAttribute(q,V),T[D+$+8]=i.x,T[D+$+9]=i.y,T[D+$+10]=i.z,T[D+$+11]=q.itemSize===4?i.w:1)}}h={count:d,texture:g,size:new Tt(M,b)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function ax(r,e,t,n,i){let s=new WeakMap;function a(c){const u=i.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const ox={[Pd]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[Id]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function lx(r,e,t,n,i,s){const a=new Hi(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Vn;u.setAttribute("position",new Ci([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ci([0,2,0,0,2,0],2));const d=new eg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Nr(u,d),f=new ig(-1,1,1,-1,0,1);let v=null,_=null,p=!1,m,S=null,A=[],M=!1;this.setSize=function(b,T){a.setSize(b,T),o!==null&&o.setSize(b,T),l!==null&&l.setSize(b,T);for(let g=0;g<A.length;g++){const E=A[g];E.setSize&&E.setSize(b,T)}},this.setEffects=function(b){A=b,M=A.length>0&&A[0].isRenderPass===!0;const T=a.width,g=a.height;A.length>0&&o===null&&(o=new Hi(T,g,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(T,g,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));const E=i===!0&&A.some(I=>I.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ea(T,g),s===!0&&(c.format=Er,c.type=js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let I=0;I<A.length;I++){const R=A[I];R.setSize&&R.setSize(T,g),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,T){if(p||b.toneMapping===ar&&A.length===0)return!1;if(S=T,T!==null){const g=T.width,E=T.height;(a.width!==g||a.height!==E)&&this.setSize(g,E)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ar,!0},this.hasRenderPass=function(){return M},this.end=function(b,T){b.toneMapping=m,p=!0;let g=a,E=o;for(let I=0;I<A.length;I++){const R=A[I];R.enabled!==!1&&(R.render(b,E,g,T),R.needsSwap!==!1&&(g=E,E=E===o?l:o))}if(v!==b.outputColorSpace||_!==b.toneMapping){v=b.outputColorSpace,_=b.toneMapping,d.defines={},xt.getTransfer(v)===Ut&&(d.defines.SRGB_TRANSFER="");const I=ox[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(S),b.render(h,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const lp=new kn,cp=new ea(1,1),up=new tp(1),fp=new Kd,hp=new w_,dp=new ep,bh=[],Ah=[],wh=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function ua(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=bh[i];if(s===void 0&&(s=new Float32Array(i),bh[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function cn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function un(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Hl(r,e){let t=Ah[e];t===void 0&&(t=new Int32Array(e),Ah[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function cx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ux(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2fv(this.addr,e),un(t,e)}}function fx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;r.uniform3fv(this.addr,e),un(t,e)}}function hx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4fv(this.addr,e),un(t,e)}}function dx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Ch.set(n),r.uniformMatrix2fv(this.addr,!1,Ch),un(t,n)}}function px(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Rh.set(n),r.uniformMatrix3fv(this.addr,!1,Rh),un(t,n)}}function mx(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;wh.set(n),r.uniformMatrix4fv(this.addr,!1,wh),un(t,n)}}function _x(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function gx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2iv(this.addr,e),un(t,e)}}function vx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;r.uniform3iv(this.addr,e),un(t,e)}}function xx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4iv(this.addr,e),un(t,e)}}function Sx(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Mx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2uiv(this.addr,e),un(t,e)}}function yx(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;r.uniform3uiv(this.addr,e),un(t,e)}}function Ex(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4uiv(this.addr,e),un(t,e)}}function Vl(r){return r.version===0&&(r.compareFunction=Yd,r.needsUpdate=!0),r}function Tx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Vl(cp):s=lp,t.setTexture2D(e||s,i)}function bx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||hp,i)}function Ax(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Vl(up):s=dp,t.setTextureCube(e||s,i)}function wx(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||fp,i)}function Rx(r){switch(r){case 5126:return cx;case 35664:return ux;case 35665:return fx;case 35666:return hx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return _x;case 35667:case 35671:return gx;case 35668:case 35672:return vx;case 35669:case 35673:return xx;case 5125:return Sx;case 36294:return Mx;case 36295:return yx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return wx}}function Cx(r,e){r.uniform1fv(this.addr,e)}function Px(r,e){const t=ua(e,this.size,2);r.uniform2fv(this.addr,t)}function Dx(r,e){const t=ua(e,this.size,3);r.uniform3fv(this.addr,t)}function Lx(r,e){const t=ua(e,this.size,4);r.uniform4fv(this.addr,t)}function Ix(r,e){const t=ua(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Nx(r,e){const t=ua(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ux(r,e){const t=ua(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Fx(r,e){r.uniform1iv(this.addr,e)}function Ox(r,e){r.uniform2iv(this.addr,e)}function Bx(r,e){r.uniform3iv(this.addr,e)}function zx(r,e){r.uniform4iv(this.addr,e)}function kx(r,e){r.uniform1uiv(this.addr,e)}function Gx(r,e){r.uniform2uiv(this.addr,e)}function Hx(r,e){r.uniform3uiv(this.addr,e)}function Vx(r,e){r.uniform4uiv(this.addr,e)}function Wx(r,e,t){const n=this.cache,i=e.length,s=Hl(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Vl(cp):a=lp;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function Xx(r,e,t){const n=this.cache,i=e.length,s=Hl(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||hp,s[a])}function qx(r,e,t){const n=this.cache,i=e.length,s=Hl(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Vl(up):a=dp;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function Yx(r,e,t){const n=this.cache,i=e.length,s=Hl(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||fp,s[a])}function $x(r){switch(r){case 5126:return Cx;case 35664:return Px;case 35665:return Dx;case 35666:return Lx;case 35674:return Ix;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return kx;case 36294:return Gx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}class Kx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}}class Zx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$x(t.type)}}class Jx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(e,t[o.id],n)}}}const yc=/(\w+)(\])?(\[|\.)?/g;function Ph(r,e){r.seq.push(e),r.map[e.id]=e}function Qx(r,e,t){const n=r.name,i=n.length;for(yc.lastIndex=0;;){const s=yc.exec(n),a=yc.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ph(t,c===void 0?new Kx(o,r,e):new Zx(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new Jx(o),Ph(t,d)),t=d}}}class al{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qx(o,l,this)}const i=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Dh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const jx=37297;let eS=0;function tS(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Lh=new et;function nS(r){xt._getMatrix(Lh,xt.workingColorSpace,r);const e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(r)){case Sl:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Ih(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+tS(r.getShaderSource(e),o)}else return s}function iS(r,e){const t=nS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rS={[Pd]:"Linear",[Dd]:"Reinhard",[Ld]:"Cineon",[Id]:"ACESFilmic",[Ud]:"AgX",[Fd]:"Neutral",[Nd]:"Custom"};function sS(r,e){const t=rS[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zo=new se;function aS(){xt.getLuminanceCoefficients(zo);const r=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function lS(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cS(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Ea(r){return r!==""}function Nh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(r){return r.replace(uS,fS)}function fS(r,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ru(t)}const hS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(r){return r.replace(hS,dS)}function dS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Oh(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const pS={[el]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function mS(r){return pS[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _S={[Xa]:"ENVMAP_MODE_REFRACTION"};function gS(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":_S[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vS={[Cd]:"ENVMAP_BLENDING_MULTIPLY",[n_]:"ENVMAP_BLENDING_MIX",[i_]:"ENVMAP_BLENDING_ADD"};function xS(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":vS[r.combine]||"ENVMAP_BLENDING_NONE"}function SS(r,e,t,n){const i=r.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=mS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gS(t),d=xS(t),h=oS(t),f=lS(s),v=i.createProgram();let _,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ea).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(_=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?st.tonemapping_pars_fragment:"",t.toneMapping!==ar?sS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),aS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Ru(a),a=Nh(a,t),a=Uh(a,t),o=Ru(o),o=Nh(o,t),o=Uh(o,t),a=Fh(a),o=Fh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=m+_+a,A=m+p+o,M=Dh(i,i.VERTEX_SHADER,S),b=Dh(i,i.FRAGMENT_SHADER,A);i.attachShader(v,M),i.attachShader(v,b),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(R){if(r.debug.checkShaderErrors){const O=i.getProgramInfoLog(v)||"",F=i.getShaderInfoLog(M)||"",q=i.getShaderInfoLog(b)||"",D=O.trim(),V=F.trim(),$=q.trim();let G=!0,ne=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,M,b);else{const K=Ih(i,M,"vertex"),P=Ih(i,b,"fragment");Ct("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+K+`
`+P)}else D!==""?Ze("WebGLProgram: Program Info Log:",D):(V===""||$==="")&&(ne=!1);ne&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:V,prefix:_},fragmentShader:{log:$,prefix:p}})}i.deleteShader(M),i.deleteShader(b),g=new al(i,v),E=cS(i,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(v,jx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}let MS=0;class yS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ES(e),t.set(e,n)),n}}class ES{constructor(e){this.id=MS++,this.code=e,this.usedTimes=0}}function TS(r){return r===fs||r===gl||r===vl}function bS(r,e,t,n,i,s){const a=new Zd,o=new yS,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,E,I,R,O,F){const q=R.fog,D=O.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||V,$),ne=h[g.type];let K=n.precision;g.precision!==null&&(K=n.getMaxPrecision(g.precision),K!==g.precision&&Ze("WebGLProgram.getParameters:",g.precision,"not supported, using",K,"instead."));const P=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ue=P!==void 0?P.length:0;let be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let Fe,J,ge,ye;if(ne){const k=Fi[ne];Fe=k.vertexShader,J=k.fragmentShader}else{Fe=g.vertexShader,J=g.fragmentShader;const k=o.getVertexShaderStage(g),ie=o.getFragmentShaderStage(g);o.update(g,k,ie),ge=k.id,ye=ie.id}const de=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),j=O.isInstancedMesh===!0,tt=O.isBatchedMesh===!0,Ie=!!g.map,Ke=!!g.matcap,Oe=!!G,Be=Oe&&G.isPMREMTexture===!0,it=!!g.aoMap,at=!!g.lightMap,te=!!g.bumpMap&&g.wireframe===!1,Qe=!!g.normalMap,Ft=!!g.displacementMap,yt=!!g.emissiveMap,Je=!!g.metalnessMap,Et=!!g.roughnessMap,Gt=g.anisotropy>0,z=g.clearcoat>0,rt=g.diffuseRoughness>0,ot=g.dispersion>0,Ye=g.retroreflectivity>0,Se=g.iridescence>0,pt=g.sheen>0,Pe=g.transmission>0,qe=Gt&&!!g.anisotropyMap,w=z&&!!g.clearcoatMap,y=z&&!!g.clearcoatNormalMap,X=z&&!!g.clearcoatRoughnessMap,me=rt&&!!g.diffuseRoughnessMap,he=Se&&!!g.iridescenceMap,ve=Se&&!!g.iridescenceThicknessMap,Me=pt&&!!g.sheenColorMap,Y=pt&&!!g.sheenRoughnessMap,ce=!!g.specularMap,_e=!!g.specularColorMap,N=!!g.specularIntensityMap,le=Pe&&!!g.transmissionMap,oe=Pe&&!!g.thicknessMap,B=!!g.gradientMap,Z=!!g.alphaMap,re=g.alphaTest>0,ae=!!g.alphaHash,fe=!!g.extensions;let C=ar;g.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(C=r.toneMapping);const L=Be?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,H={shaderID:ne,shaderType:g.type,shaderName:g.name,vertexShader:Fe,fragmentShader:J,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:K,batching:tt,batchingColor:tt&&O._colorsTexture!==null,instancing:j,instancingColor:j&&O.instanceColor!==null,instancingMorph:j&&O.morphTexture!==null,outputColorSpace:de===null?r.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Ke,envMap:Oe,envMapMode:Oe&&G.mapping,envMapPMREM:Be,envMapMaxLod:Be?L.length-1:null,envMapSize:Be?L[0].width:null,aoMap:it,lightMap:at,bumpMap:te,normalMap:Qe,displacementMap:Ft,emissiveMap:yt,normalMapObjectSpace:Qe&&g.normalMapType===a_,normalMapTangentSpace:Qe&&g.normalMapType===qf,packedNormalMap:Qe&&g.normalMapType===qf&&TS(g.normalMap.format),metalnessMap:Je,roughnessMap:Et,anisotropy:Gt,anisotropyMap:qe,clearcoat:z,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:rt,diffuseRoughnessMap:me,dispersion:ot,retroreflection:Ye,iridescence:Se,iridescenceMap:he,iridescenceThicknessMap:ve,sheen:pt,sheenColorMap:Me,sheenRoughnessMap:Y,specularMap:ce,specularColorMap:_e,specularIntensityMap:N,transmission:Pe,transmissionMap:le,thicknessMap:oe,gradientMap:B,opaque:g.transparent===!1&&g.blending===Vs&&g.alphaToCoverage===!1,alphaMap:Z,alphaTest:re,alphaHash:ae,combine:g.combine,mapUv:Ie&&f(g.map.channel),aoMapUv:it&&f(g.aoMap.channel),lightMapUv:at&&f(g.lightMap.channel),bumpMapUv:te&&f(g.bumpMap.channel),normalMapUv:Qe&&f(g.normalMap.channel),displacementMapUv:Ft&&f(g.displacementMap.channel),emissiveMapUv:yt&&f(g.emissiveMap.channel),metalnessMapUv:Je&&f(g.metalnessMap.channel),roughnessMapUv:Et&&f(g.roughnessMap.channel),anisotropyMapUv:qe&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(g.sheenRoughnessMap.channel),specularMapUv:ce&&f(g.specularMap.channel),specularColorMapUv:_e&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:le&&f(g.transmissionMap.channel),thicknessMapUv:oe&&f(g.thicknessMap.channel),alphaMapUv:Z&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Qe||Gt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Ie||Z),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Qe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:be,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:F.filter(k=>k.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:C,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&xt.getTransfer(g.map.colorSpace)===Ut,decodeVideoTextureEmissive:yt&&g.emissiveMap.isVideoTexture===!0&&xt.getTransfer(g.emissiveMap.colorSpace)===Ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===nr,flipSided:g.side===Yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:fe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&g.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return H.vertexUv1s=l.has(1),H.vertexUv2s=l.has(2),H.vertexUv3s=l.has(3),l.clear(),H}function _(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const I in g.defines)E.push(I),E.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(E,g),m(E,g),E.push(r.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function p(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function m(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function S(g){const E=h[g.type];let I;if(E){const R=Fi[E];I=J_.clone(R.uniforms)}else I=g.uniforms;return I}function A(g,E){let I=u.get(E);return I!==void 0?++I.usedTimes:(I=new SS(r,E,g,i),c.push(I),u.set(E,I)),I}function M(g){if(--g.usedTimes===0){const E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:S,acquireProgram:A,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:T}}function AS(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function wS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Bh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function zh(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,v,_,p,m){let S=r[e];return S===void 0?(S={id:h.id,object:h,geometry:f,material:v,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},r[e]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=v,S.materialVariant=a(h),S.groupOrder=_,S.renderOrder=h.renderOrder,S.z=p,S.group=m),e++,S}function l(h,f,v,_,p,m,S){S.reversedDepth===!0&&(p=-p);const A=o(h,f,v,_,p,m);v.transmission>0?n.push(A):v.transparent===!0?i.push(A):t.push(A)}function c(h,f,v,_,p,m){const S=o(h,f,v,_,p,m);v.transmission>0?n.unshift(S):v.transparent===!0?i.unshift(S):t.unshift(S)}function u(h,f){t.length>1&&t.sort(h||wS),n.length>1&&n.sort(f||Bh),i.length>1&&i.sort(f||Bh)}function d(){for(let h=e,f=r.length;h<f;h++){const v=r[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function RS(){let r=new WeakMap;function e(n,i){const s=r.get(n);let a;return s===void 0?(a=new zh,r.set(n,[a])):i>=s.length?(a=new zh,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function CS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new wt};break;case"SpotLight":t={position:new se,direction:new se,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new se,halfWidth:new se,halfHeight:new se};break}return r[e.id]=t,t}}}function PS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let DS=0;function LS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function IS(r){const e=new CS,t=PS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new se);const i=new se,s=new Jt,a=new Jt;function o(c){let u=0,d=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,v=0,_=0,p=0,m=0,S=0,A=0,M=0,b=0,T=0,g=0,E=0,I=0,R=0;c.sort(LS);for(let F=0,q=c.length;F<q;F++){const D=c[F],V=D.color,$=D.intensity,G=D.distance;let ne=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fs?ne=D.shadow.map.texture:ne=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=V.r*$,d+=V.g*$,h+=V.b*$;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],$);R++}else if(D.isSunLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,ue=t.get(D);ue.shadowIntensity=P.intensity,ue.shadowBias=P.bias,ue.shadowNormalBias=P.normalBias,ue.shadowRadius=P.radius,ue.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[v]=ue,n.sunShadowMap[v]=ne;const be=P.getViewportCount();for(let Fe=0;Fe<be;Fe++)n.sunShadowMatrix[_+Fe]=P.getMatrix(Fe),n.sunShadowCascade[_+Fe]=P._cascadeData[Fe];_+=be,v++}n.sun[f]=K,f++}else if(D.isDirectionalLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,ue=t.get(D);ue.shadowIntensity=P.intensity,ue.shadowBias=P.bias,ue.shadowNormalBias=P.normalBias,ue.shadowRadius=P.radius,ue.shadowMapSize=P.mapSize,n.directionalShadow[p]=ue,n.directionalShadowMap[p]=ne,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=K,p++}else if(D.isSpotLight){const K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(V).multiplyScalar($),K.distance=G,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[S]=K;const P=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,P.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[S]=P.matrix,D.castShadow){const ue=t.get(D);ue.shadowIntensity=P.intensity,ue.shadowBias=P.bias,ue.shadowNormalBias=P.normalBias,ue.shadowRadius=P.radius,ue.shadowMapSize=P.mapSize,n.spotShadow[S]=ue,n.spotShadowMap[S]=ne,g++}S++}else if(D.isRectAreaLight){const K=e.get(D);K.color.copy(V).multiplyScalar($),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=K,A++}else if(D.isPointLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const P=D.shadow,ue=t.get(D);ue.shadowIntensity=P.intensity,ue.shadowBias=P.bias,ue.shadowNormalBias=P.normalBias,ue.shadowRadius=P.radius,ue.shadowMapSize=P.mapSize,ue.shadowCameraNear=P.camera.near,ue.shadowCameraFar=P.camera.far,n.pointShadow[m]=ue,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=K,m++}else if(D.isHemisphereLight){const K=e.get(D);K.skyColor.copy(D.color).multiplyScalar($),K.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[M]=K,M++}}A>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const O=n.hash;(O.sunLength!==f||O.directionalLength!==p||O.pointLength!==m||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==M||O.numSunShadows!==v||O.numDirectionalShadows!==b||O.numPointShadows!==T||O.numSpotShadows!==g||O.numSpotMaps!==E||O.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,O.sunLength=f,O.directionalLength=p,O.pointLength=m,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=M,O.numSunShadows=v,O.numDirectionalShadows=b,O.numPointShadows=T,O.numSpotShadows=g,O.numSpotMaps=E,O.numLightProbes=R,n.version=DS++)}function l(c,u){let d=0,h=0,f=0,v=0,_=0,p=0;const m=u.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){const M=c[S];if(M.isSunLight){const b=n.sun[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(M.isSpotLight){const b=n.spot[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),v++}else if(M.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function kh(r){const e=new IS(r),t=[],n=[],i=[];function s(d){u.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function NS(r){let e=new WeakMap;function t(i,s=0){const a=e.get(i);let o;return a===void 0?(o=new kh(r),e.set(i,[o])):s>=a.length?(o=new kh(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const US=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,OS=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],BS=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],Gh=new Jt,_a=new se,Ec=new se;function zS(r,e,t){let n=new El;const i=new Tt,s=new Tt,a=new qt,o=new tg,l=new ng,c={},u=t.maxTextureSize,d={[us]:Yn,[Yn]:us,[nr]:nr},h=new Ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:US,fragmentShader:FS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const v=new Vn;v.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Nr(v,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let m=this.type;this.render=function(T,g,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Om&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=el);const I=r.getRenderTarget(),R=r.getActiveCubeFace(),O=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Hs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=m!==this.type;q&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=T.length;D<V;D++){const $=T[D],G=$.shadow;if(G===void 0){Ze("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ne=G.getFrameExtents();i.multiply(ne),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ne.x),i.x=s.x*ne.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ne.y),i.y=s.y*ne.y,G.mapSize.y=s.y));const K=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ya){if($.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Hi(i.x,i.y,{format:fs,type:Xi,minFilter:qn,magFilter:qn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new ea(i.x,i.y,Bi),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=Ir,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn}else $.isPointLight?(G.map=new ff(i.x),G.map.depthTexture=new tp(i.x,Wi)):(G.map=new Hi(i.x,i.y),G.map.depthTexture=new ea(i.x,i.y,Wi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=Ir,this.type===el?(G.map.depthTexture.compareFunction=K?qd:Xd,G.map.depthTexture.minFilter=qn,G.map.depthTexture.magFilter=qn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const P=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,E);const ue=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let be=0;be<P;be++){const Fe=G.getCamera(be);if($.isPointLight){const J=G.camera,ge=G.matrix,ye=$.distance||J.far;ye!==J.far&&(J.far=ye,J.updateProjectionMatrix()),_a.setFromMatrixPosition($.matrixWorld),J.position.copy(_a),Ec.copy(J.position),Ec.add(OS[be]),J.up.copy(BS[be]),J.lookAt(Ec),J.updateMatrixWorld(),ge.makeTranslation(-_a.x,-_a.y,-_a.z),Gh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Gh,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,be),r.clear();else{be===0&&(r.setRenderTarget(G.map),r.clear());const J=G.getViewport(be);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),F.viewport(a)}n=G.getFrustum(be),M(g,E,Fe,$,ue,this.type)}G.isPointLightShadow!==!0&&this.type===ya&&S(G,E),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(I,R,O)};function S(T,g){const E=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Hi(i.x,i.y,{format:fs,type:Xi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(g,null,E,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(g,null,E,f,_,null)}function A(T,g,E,I){let R=null;const O=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)R=O;else if(R=E.isPointLight===!0?l:o,r.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=R.uuid,q=g.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let V=D[q];V===void 0&&(V=R.clone(),D[q]=V,g.addEventListener("dispose",b)),R=V}if(R.visible=g.visible,R.wireframe=g.wireframe,I===ya?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=r.properties.get(R);F.light=E}return R}function M(T,g,E,I,R,O){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===ya)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const D=e.update(T),V=T.material;if(Array.isArray(V)){const $=D.groups;for(let G=0,ne=$.length;G<ne;G++){const K=$[G],P=V[K.materialIndex];if(P&&P.visible){const ue=A(T,P,I,O);T.onBeforeShadow(r,T,g,E,D,ue,K),r.renderBufferDirect(E,null,D,ue,T,K),T.onAfterShadow(r,T,g,E,D,ue,K)}}}else if(V.visible){const $=A(T,V,I,O);T.onBeforeShadow(r,T,g,E,D,$,null),r.renderBufferDirect(E,null,D,$,T,null),T.onAfterShadow(r,T,g,E,D,$,null)}}const q=T.children;for(let D=0,V=q.length;D<V;D++)M(q[D],g,E,I,R,O)}function b(T){T.target.removeEventListener("dispose",b);for(const E in c){const I=c[E],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function kS(r,e){function t(){let N=!1;const le=new qt;let oe=null;const B=new qt(0,0,0,0);return{setMask:function(Z){oe!==Z&&!N&&(r.colorMask(Z,Z,Z,Z),oe=Z)},setLocked:function(Z){N=Z},setClear:function(Z,re,ae,fe,C){C===!0&&(Z*=fe,re*=fe,ae*=fe),le.set(Z,re,ae,fe),B.equals(le)===!1&&(r.clearColor(Z,re,ae,fe),B.copy(le))},reset:function(){N=!1,oe=null,B.set(-1,0,0,0)}}}function n(){let N=!1,le=!1,oe=null,B=null,Z=null;return{setReversed:function(re){if(le!==re){const ae=e.get("EXT_clip_control");re?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),le=re;const fe=Z;Z=null,this.setClear(fe)}},getReversed:function(){return le},setTest:function(re){re?pe(r.DEPTH_TEST):j(r.DEPTH_TEST)},setMask:function(re){oe!==re&&!N&&(r.depthMask(re),oe=re)},setFunc:function(re){if(le&&(re=g_[re]),B!==re){switch(re){case kc:r.depthFunc(r.NEVER);break;case Gc:r.depthFunc(r.ALWAYS);break;case Hc:r.depthFunc(r.LESS);break;case Wa:r.depthFunc(r.LEQUAL);break;case Vc:r.depthFunc(r.EQUAL);break;case Wc:r.depthFunc(r.GEQUAL);break;case Xc:r.depthFunc(r.GREATER);break;case qc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}B=re}},setLocked:function(re){N=re},setClear:function(re){Z!==re&&(Z=re,le&&(re=1-re),r.clearDepth(re))},reset:function(){N=!1,oe=null,B=null,Z=null,le=!1}}}function i(){let N=!1,le=null,oe=null,B=null,Z=null,re=null,ae=null,fe=null,C=null;return{setTest:function(L){N||(L?pe(r.STENCIL_TEST):j(r.STENCIL_TEST))},setMask:function(L){le!==L&&!N&&(r.stencilMask(L),le=L)},setFunc:function(L,H,k){(oe!==L||B!==H||Z!==k)&&(r.stencilFunc(L,H,k),oe=L,B=H,Z=k)},setOp:function(L,H,k){(re!==L||ae!==H||fe!==k)&&(r.stencilOp(L,H,k),re=L,ae=H,fe=k)},setLocked:function(L){N=L},setClear:function(L){C!==L&&(r.clearStencil(L),C=L)},reset:function(){N=!1,le=null,oe=null,B=null,Z=null,re=null,ae=null,fe=null,C=null}}}const s=new t,a=new n,o=new i;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,v=[],_=null,p=!1,m=null,S=null,A=null,M=null,b=null,T=null,g=null,E=new wt(0,0,0),I=0,R=!1,O=null,F=null,q=null,D=null,V=null;const $=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ne=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=ne>=1):K.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=ne>=2);let P=null,ue={};const be=r.getParameter(r.SCISSOR_BOX),Fe=r.getParameter(r.VIEWPORT),J=new qt().fromArray(be),ge=new qt().fromArray(Fe);function ye(N,le,oe,B){const Z=new Uint8Array(4),re=r.createTexture();r.bindTexture(N,re),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<oe;ae++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,B,0,r.RGBA,r.UNSIGNED_BYTE,Z):r.texImage2D(le+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Z);return re}const de={};de[r.TEXTURE_2D]=ye(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=ye(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=ye(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(r.DEPTH_TEST),a.setFunc(Wa),te(!1),Qe(Vf),pe(r.CULL_FACE),it(Hs);function pe(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function j(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function tt(N,le){return h[N]!==le?(r.bindFramebuffer(N,le),h[N]=le,N===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=le),N===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(N,le){let oe=v,B=!1;if(N){oe=f.get(le),oe===void 0&&(oe=[],f.set(le,oe));const Z=N.textures;if(oe.length!==Z.length||oe[0]!==r.COLOR_ATTACHMENT0){for(let re=0,ae=Z.length;re<ae;re++)oe[re]=r.COLOR_ATTACHMENT0+re;oe.length=Z.length,B=!0}}else oe[0]!==r.BACK&&(oe[0]=r.BACK,B=!0);B&&r.drawBuffers(oe)}function Ke(N){return _!==N?(r.useProgram(N),_=N,!0):!1}const Oe={[Ns]:r.FUNC_ADD,[zm]:r.FUNC_SUBTRACT,[km]:r.FUNC_REVERSE_SUBTRACT};Oe[Gm]=r.MIN,Oe[Hm]=r.MAX;const Be={[Vm]:r.ZERO,[Wm]:r.ONE,[Xm]:r.SRC_COLOR,[wd]:r.SRC_ALPHA,[Jm]:r.SRC_ALPHA_SATURATE,[Km]:r.DST_COLOR,[Ym]:r.DST_ALPHA,[qm]:r.ONE_MINUS_SRC_COLOR,[Rd]:r.ONE_MINUS_SRC_ALPHA,[Zm]:r.ONE_MINUS_DST_COLOR,[$m]:r.ONE_MINUS_DST_ALPHA,[Qm]:r.CONSTANT_COLOR,[jm]:r.ONE_MINUS_CONSTANT_COLOR,[e_]:r.CONSTANT_ALPHA,[t_]:r.ONE_MINUS_CONSTANT_ALPHA};function it(N,le,oe,B,Z,re,ae,fe,C,L){if(N===Hs){p===!0&&(j(r.BLEND),p=!1);return}if(p===!1&&(pe(r.BLEND),p=!0),N!==Bm){if(N!==m||L!==R){if((S!==Ns||b!==Ns)&&(r.blendEquation(r.FUNC_ADD),S=Ns,b=Ns),L)switch(N){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zc:r.blendFunc(r.ONE,r.ONE);break;case Wf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ct("WebGLState: Invalid blending: ",N);break}else switch(N){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Wf:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",N);break}A=null,M=null,T=null,g=null,E.set(0,0,0),I=0,m=N,R=L}return}Z=Z||le,re=re||oe,ae=ae||B,(le!==S||Z!==b)&&(r.blendEquationSeparate(Oe[le],Oe[Z]),S=le,b=Z),(oe!==A||B!==M||re!==T||ae!==g)&&(r.blendFuncSeparate(Be[oe],Be[B],Be[re],Be[ae]),A=oe,M=B,T=re,g=ae),(fe.equals(E)===!1||C!==I)&&(r.blendColor(fe.r,fe.g,fe.b,C),E.copy(fe),I=C),m=N,R=!1}function at(N,le){N.side===nr?j(r.CULL_FACE):pe(r.CULL_FACE);let oe=N.side===Yn;le&&(oe=!oe),te(oe),N.blending===Vs&&N.transparent===!1?it(Hs):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const B=N.stencilWrite;o.setTest(B),B&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pe(r.SAMPLE_ALPHA_TO_COVERAGE):j(r.SAMPLE_ALPHA_TO_COVERAGE)}function te(N){O!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),O=N)}function Qe(N){N!==Um?(pe(r.CULL_FACE),N!==F&&(N===Vf?r.cullFace(r.BACK):N===Fm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):j(r.CULL_FACE),F=N}function Ft(N){N!==q&&(G&&r.lineWidth(N),q=N)}function yt(N,le,oe){N?(pe(r.POLYGON_OFFSET_FILL),(D!==le||V!==oe)&&(D=le,V=oe,a.getReversed()&&(le=-le,oe=-oe),r.polygonOffset(le,oe))):j(r.POLYGON_OFFSET_FILL)}function Je(N){N?pe(r.SCISSOR_TEST):j(r.SCISSOR_TEST)}function Et(N){N===void 0&&(N=r.TEXTURE0+$-1),P!==N&&(r.activeTexture(N),P=N)}function Gt(N,le,oe){oe===void 0&&(P===null?oe=r.TEXTURE0+$-1:oe=P);let B=ue[oe];B===void 0&&(B={type:void 0,texture:void 0},ue[oe]=B),(B.type!==N||B.texture!==le)&&(P!==oe&&(r.activeTexture(oe),P=oe),r.bindTexture(N,le||de[N]),B.type=N,B.texture=le)}function z(){const N=ue[P];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rt(){try{r.compressedTexImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function ot(){try{r.compressedTexImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Ye(){try{r.texSubImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Se(){try{r.texSubImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function pt(){try{r.compressedTexSubImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Pe(){try{r.compressedTexSubImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function qe(){try{r.texStorage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function w(){try{r.texStorage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function y(){try{r.texImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function X(){try{r.texImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function me(N){return d[N]!==void 0?d[N]:r.getParameter(N)}function he(N,le){d[N]!==le&&(r.pixelStorei(N,le),d[N]=le)}function ve(N){J.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function Me(N){ge.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ge.copy(N))}function Y(N,le){let oe=c.get(le);oe===void 0&&(oe=new WeakMap,c.set(le,oe));let B=oe.get(N);B===void 0&&(B=r.getUniformBlockIndex(le,N.name),r.uniformBlockBinding(le,B,B),oe.set(N,B))}function ce(N,le,oe){const Z=c.get(le).get(N);l[Z]!==oe&&(r.bindBufferBase(r.UNIFORM_BUFFER,Z,oe),l[Z]=oe)}function _e(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ue={},h={},l={},f=new WeakMap,v=[],_=null,p=!1,m=null,S=null,A=null,M=null,b=null,T=null,g=null,E=new wt(0,0,0),I=0,R=!1,O=null,F=null,q=null,D=null,V=null,J.set(0,0,r.canvas.width,r.canvas.height),ge.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:j,bindFramebuffer:tt,drawBuffers:Ie,useProgram:Ke,setBlending:it,setMaterial:at,setFlipSided:te,setCullFace:Qe,setLineWidth:Ft,setPolygonOffset:yt,setScissorTest:Je,activeTexture:Et,bindTexture:Gt,unbindTexture:z,compressedTexImage2D:rt,compressedTexImage3D:ot,texImage2D:y,texImage3D:X,pixelStorei:he,getParameter:me,updateUBOMapping:Y,uniformBlockBinding:ce,texStorage2D:qe,texStorage3D:w,texSubImage2D:Ye,texSubImage3D:Se,compressedTexSubImage2D:pt,compressedTexSubImage3D:Pe,scissor:ve,viewport:Me,reset:_e}}function GS(r,e,t,n,i,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,u=new WeakMap,d=new Set;let h;const f=new WeakMap,v=new Set,_=new FinalizationRegistry(w=>v.delete(w));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return p?new OffscreenCanvas(w,y):yl("canvas")}function S(w,y,X){let me=1;const he=qe(w);if((he.width>X||he.height>X)&&(me=X/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ve=Math.floor(me*he.width),Me=Math.floor(me*he.height);h===void 0&&(h=m(ve,Me));const Y=y?m(ve,Me):h;return Y.width=ve,Y.height=Me,Y.getContext("2d").drawImage(w,0,0,ve,Me),Ze("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ve+"x"+Me+")."),Y}else return"data"in w&&Ze("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),w;return w}function A(w){return w.generateMipmaps}function M(w){r.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(w,y,X,me,he,ve=!1){if(w!==null){if(r[w]!==void 0)return r[w];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Me;me&&(Me=e.get("EXT_texture_norm16"),Me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===r.RED&&(X===r.FLOAT&&(Y=r.R32F),X===r.HALF_FLOAT&&(Y=r.R16F),X===r.UNSIGNED_BYTE&&(Y=r.R8),X===r.UNSIGNED_SHORT&&Me&&(Y=Me.R16_EXT),X===r.SHORT&&Me&&(Y=Me.R16_SNORM_EXT)),y===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(Y=r.R8UI),X===r.UNSIGNED_SHORT&&(Y=r.R16UI),X===r.UNSIGNED_INT&&(Y=r.R32UI),X===r.BYTE&&(Y=r.R8I),X===r.SHORT&&(Y=r.R16I),X===r.INT&&(Y=r.R32I)),y===r.RG&&(X===r.FLOAT&&(Y=r.RG32F),X===r.HALF_FLOAT&&(Y=r.RG16F),X===r.UNSIGNED_BYTE&&(Y=r.RG8),X===r.UNSIGNED_SHORT&&Me&&(Y=Me.RG16_EXT),X===r.SHORT&&Me&&(Y=Me.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(Y=r.RG8UI),X===r.UNSIGNED_SHORT&&(Y=r.RG16UI),X===r.UNSIGNED_INT&&(Y=r.RG32UI),X===r.BYTE&&(Y=r.RG8I),X===r.SHORT&&(Y=r.RG16I),X===r.INT&&(Y=r.RG32I)),y===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),X===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),X===r.UNSIGNED_INT&&(Y=r.RGB32UI),X===r.BYTE&&(Y=r.RGB8I),X===r.SHORT&&(Y=r.RGB16I),X===r.INT&&(Y=r.RGB32I)),y===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),X===r.UNSIGNED_INT&&(Y=r.RGBA32UI),X===r.BYTE&&(Y=r.RGBA8I),X===r.SHORT&&(Y=r.RGBA16I),X===r.INT&&(Y=r.RGBA32I)),y===r.RGB&&(X===r.UNSIGNED_SHORT&&Me&&(Y=Me.RGB16_EXT),X===r.SHORT&&Me&&(Y=Me.RGB16_SNORM_EXT),X===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),X===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),y===r.RGBA){const ce=ve?Sl:xt.getTransfer(he);X===r.FLOAT&&(Y=r.RGBA32F),X===r.HALF_FLOAT&&(Y=r.RGBA16F),X===r.UNSIGNED_BYTE&&(Y=ce===Ut?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT&&Me&&(Y=Me.RGBA16_EXT),X===r.SHORT&&Me&&(Y=Me.RGBA16_SNORM_EXT),X===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(w,y){let X;return w?y===null||y===Wi||y===js?X=r.DEPTH24_STENCIL8:y===Bi?X=r.DEPTH32F_STENCIL8:y===qa&&(X=r.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wi||y===js?X=r.DEPTH_COMPONENT24:y===Bi?X=r.DEPTH_COMPONENT32F:y===qa&&(X=r.DEPTH_COMPONENT16),X}function E(w,y){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==vn&&w.minFilter!==qn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function I(w){const y=new WeakRef(w);n.get(w).__ref=y,v.add(y),_.register(w,y,y)}function R(w){const y=n.get(w).__ref;y!==void 0&&(v.delete(y),_.unregister(y))}function O(w){q(w.target)}function F(w){D(w.target)}function q(w){w.removeEventListener("dispose",O),R(w),$(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function D(w){w.removeEventListener("dispose",F),R(w),ne(w)}function V(){for(const w of v){const y=w.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):q(y))}v.clear(),d.clear()}function $(w){const y=n.get(w);if(y.__webglInit===void 0)return;const X=w.source,me=f.get(X);if(me){const he=me[y.__cacheKey];he.usedTimes--,he.usedTimes===0&&G(w),Object.keys(me).length===0&&f.delete(X)}n.remove(w)}function G(w){const y=n.get(w);r.deleteTexture(y.__webglTexture);const X=w.source,me=f.get(X);delete me[y.__cacheKey],a.memory.textures--}function ne(w){const y=n.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();const X=w.depthTexture;if(X&&X.renderTarget===w&&q(X),w.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(y.__webglFramebuffer[he]))for(let ve=0;ve<y.__webglFramebuffer[he].length;ve++)r.deleteFramebuffer(y.__webglFramebuffer[he][ve]);else r.deleteFramebuffer(y.__webglFramebuffer[he]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[he])}else{if(Array.isArray(y.__webglFramebuffer))for(let he=0;he<y.__webglFramebuffer.length;he++)r.deleteFramebuffer(y.__webglFramebuffer[he]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let he=0;he<y.__webglColorRenderbuffer.length;he++)y.__webglColorRenderbuffer[he]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[he]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const me=w.textures;for(let he=0,ve=me.length;he<ve;he++){const Me=n.get(me[he]);Me.__webglTexture&&(r.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(me[he])}n.remove(w)}let K=0;function P(){K=0}function ue(){return K}function be(w){K=w}function Fe(){const w=K;return w>=i.maxTextures&&Ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,w}function J(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function ge(w,y){const X=n.get(w);if(w.isVideoTexture&&pt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&X.__version!==w.version){const me=w.image;if(me===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{at(X,w,y);return}}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+y)}function ye(w,y){const X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){at(X,w,y);return}else w.isExternalTexture&&(X.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+y)}function de(w,y){const X=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){at(X,w,y);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+y)}function pe(w,y){const X=n.get(w);if(w.version>0&&X.__version!==w.version){te(X,w,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+y)}const j={[Yc]:r.REPEAT,[rr]:r.CLAMP_TO_EDGE,[$c]:r.MIRRORED_REPEAT},tt={[vn]:r.NEAREST,[r_]:r.NEAREST_MIPMAP_NEAREST,[ho]:r.NEAREST_MIPMAP_LINEAR,[qn]:r.LINEAR,[Zl]:r.LINEAR_MIPMAP_NEAREST,[yr]:r.LINEAR_MIPMAP_LINEAR},Ie={[l_]:r.NEVER,[Yd]:r.ALWAYS,[c_]:r.LESS,[Xd]:r.LEQUAL,[u_]:r.EQUAL,[qd]:r.GEQUAL,[f_]:r.GREATER,[h_]:r.NOTEQUAL};function Ke(w,y){if(y.type===Bi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===qn||y.magFilter===Zl||y.magFilter===ho||y.magFilter===yr||y.minFilter===qn||y.minFilter===Zl||y.minFilter===ho||y.minFilter===yr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,j[y.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,j[y.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,j[y.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,tt[y.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,tt[y.minFilter]),y.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==ho&&y.minFilter!==yr||y.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Oe(w,y){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",O),I(y));const me=y.source;let he=f.get(me);he===void 0&&(he={},f.set(me,he));const ve=J(y);if(ve!==w.__cacheKey){he[ve]===void 0&&(he[ve]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,X=!0),he[ve].usedTimes++;const Me=he[w.__cacheKey];Me!==void 0&&(he[w.__cacheKey].usedTimes--,Me.usedTimes===0&&G(y)),w.__cacheKey=ve,w.__webglTexture=he[ve].texture}return X}function Be(w,y,X){return Math.floor(Math.floor(w/X)/y)}function it(w,y,X,me){const ve=w.updateRanges;if(ve.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,X,me,y.data);else{ve.sort((N,le)=>N.start-le.start);let Me=0;for(let N=1;N<ve.length;N++){const le=ve[Me],oe=ve[N],B=le.start+le.count,Z=Be(oe.start,y.width,4),re=Be(le.start,y.width,4);oe.start<=B+1&&Z===re&&Be(oe.start+oe.count-1,y.width,4)===Z?le.count=Math.max(le.count,oe.start+oe.count-le.start):(++Me,ve[Me]=oe)}ve.length=Me+1;const Y=t.getParameter(r.UNPACK_ROW_LENGTH),ce=t.getParameter(r.UNPACK_SKIP_PIXELS),_e=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let N=0,le=ve.length;N<le;N++){const oe=ve[N],B=Math.floor(oe.start/4),Z=Math.ceil(oe.count/4),re=B%y.width,ae=Math.floor(B/y.width),fe=Z,C=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,re),t.pixelStorei(r.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(r.TEXTURE_2D,0,re,ae,fe,C,X,me,y.data)}w.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Y),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,_e)}}function at(w,y,X){let me=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(me=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(me=r.TEXTURE_3D);const he=Oe(w,y),ve=y.source;t.bindTexture(me,w.__webglTexture,r.TEXTURE0+X);const Me=n.get(ve);if(ve.version!==Me.__version||he===!0){if(t.activeTexture(r.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const C=xt.getPrimaries(xt.workingColorSpace),L=y.colorSpace===Mr?null:xt.getPrimaries(y.colorSpace),H=y.colorSpace===Mr||C===L?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,H)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let ce=S(y.image,!1,i.maxTextureSize);ce=Pe(y,ce);const _e=s.convert(y.format,y.colorSpace),N=s.convert(y.type);let le=T(y.internalFormat,_e,N,y.normalized,y.colorSpace,y.isVideoTexture);Ke(me,y);let oe;const B=y.mipmaps,Z=y.isVideoTexture!==!0,re=Me.__version===void 0||he===!0,ae=ve.dataReady,fe=E(y,ce);if(y.isDepthTexture)le=g(y.format===Er,y.type),re&&(Z?t.texStorage2D(r.TEXTURE_2D,1,le,ce.width,ce.height):t.texImage2D(r.TEXTURE_2D,0,le,ce.width,ce.height,0,_e,N,null));else if(y.isDataTexture)if(B.length>0){Z&&re&&t.texStorage2D(r.TEXTURE_2D,fe,le,B[0].width,B[0].height);for(let C=0,L=B.length;C<L;C++)oe=B[C],Z?ae&&t.texSubImage2D(r.TEXTURE_2D,C,0,0,oe.width,oe.height,_e,N,oe.data):t.texImage2D(r.TEXTURE_2D,C,le,oe.width,oe.height,0,_e,N,oe.data);y.generateMipmaps=!1}else Z?(re&&t.texStorage2D(r.TEXTURE_2D,fe,le,ce.width,ce.height),ae&&it(y,ce,_e,N)):t.texImage2D(r.TEXTURE_2D,0,le,ce.width,ce.height,0,_e,N,ce.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Z&&re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,le,B[0].width,B[0].height,ce.depth);for(let C=0,L=B.length;C<L;C++)if(oe=B[C],y.format!==zi)if(_e!==null)if(Z){if(ae)if(y.layerUpdates.size>0){const H=Sh(oe.width,oe.height,y.format,y.type);for(const k of y.layerUpdates){const ie=oe.data.subarray(k*H/oe.data.BYTES_PER_ELEMENT,(k+1)*H/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,C,0,0,k,oe.width,oe.height,1,_e,ie)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,C,0,0,0,oe.width,oe.height,ce.depth,_e,oe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,C,le,oe.width,oe.height,ce.depth,0,oe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?ae&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,C,0,0,0,oe.width,oe.height,ce.depth,_e,N,oe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,C,le,oe.width,oe.height,ce.depth,0,_e,N,oe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Z&&re&&t.texStorage2D(r.TEXTURE_2D,fe,le,B[0].width,B[0].height);for(let C=0,L=B.length;C<L;C++)oe=B[C],y.format!==zi?_e!==null?Z?ae&&t.compressedTexSubImage2D(r.TEXTURE_2D,C,0,0,oe.width,oe.height,_e,oe.data):t.compressedTexImage2D(r.TEXTURE_2D,C,le,oe.width,oe.height,0,oe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?ae&&t.texSubImage2D(r.TEXTURE_2D,C,0,0,oe.width,oe.height,_e,N,oe.data):t.texImage2D(r.TEXTURE_2D,C,le,oe.width,oe.height,0,_e,N,oe.data)}else if(y.isDataArrayTexture)if(Z){if(re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,le,ce.width,ce.height,ce.depth),ae)if(y.layerUpdates.size>0){const C=Sh(ce.width,ce.height,y.format,y.type);for(const L of y.layerUpdates){const H=ce.data.subarray(L*C/ce.data.BYTES_PER_ELEMENT,(L+1)*C/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,L,ce.width,ce.height,1,_e,N,H)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,_e,N,ce.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,le,ce.width,ce.height,ce.depth,0,_e,N,ce.data);else if(y.isData3DTexture)Z?(re&&t.texStorage3D(r.TEXTURE_3D,fe,le,ce.width,ce.height,ce.depth),ae&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,_e,N,ce.data)):t.texImage3D(r.TEXTURE_3D,0,le,ce.width,ce.height,ce.depth,0,_e,N,ce.data);else if(y.isFramebufferTexture){if(re)if(Z)t.texStorage2D(r.TEXTURE_2D,fe,le,ce.width,ce.height);else{let C=ce.width,L=ce.height;for(let H=0;H<fe;H++)t.texImage2D(r.TEXTURE_2D,H,le,C,L,0,_e,N,null),C>>=1,L>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const C=r.canvas;if(C.hasAttribute("layoutsubtree")||C.setAttribute("layoutsubtree","true"),ce.parentNode!==C){C.appendChild(ce),d.add(y),C.onpaint=L=>{const H=L.changedElements;for(const k of d)H.includes(k.image)&&(k.needsUpdate=!0)},C.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ce);else{const H=r.RGBA,k=r.RGBA,ie=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,H,k,ie,ce)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(B.length>0){if(Z&&re){const C=qe(B[0]);t.texStorage2D(r.TEXTURE_2D,fe,le,C.width,C.height)}for(let C=0,L=B.length;C<L;C++)oe=B[C],Z?ae&&t.texSubImage2D(r.TEXTURE_2D,C,0,0,_e,N,oe):t.texImage2D(r.TEXTURE_2D,C,le,_e,N,oe);y.generateMipmaps=!1}else if(Z){if(re){const C=qe(ce);t.texStorage2D(r.TEXTURE_2D,fe,le,C.width,C.height)}ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,_e,N,ce)}else t.texImage2D(r.TEXTURE_2D,0,le,_e,N,ce);A(y)&&y.mipmapsAutoUpdate===!0&&M(me),Me.__version=ve.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function te(w,y,X){if(y.image.length!==6)return;const me=Oe(w,y),he=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+X);const ve=n.get(he);if(he.version!==ve.__version||me===!0){t.activeTexture(r.TEXTURE0+X);const Me=xt.getPrimaries(xt.workingColorSpace),Y=y.colorSpace===Mr?null:xt.getPrimaries(y.colorSpace),ce=y.colorSpace===Mr||Me===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const _e=y.isCompressedTexture||y.image[0].isCompressedTexture,N=y.image[0]&&y.image[0].isDataTexture,le=[];for(let k=0;k<6;k++)!_e&&!N?le[k]=S(y.image[k],!0,i.maxCubemapSize):le[k]=N?y.image[k].image:y.image[k],le[k]=Pe(y,le[k]);const oe=le[0],B=s.convert(y.format,y.colorSpace),Z=s.convert(y.type);let re=T(y.internalFormat,B,Z,y.normalized,y.colorSpace);const ae=y.isVideoTexture!==!0,fe=ve.__version===void 0||me===!0,C=he.dataReady;let L=E(y,oe);Ke(r.TEXTURE_CUBE_MAP,y);let H;if(y.isDepthTexture){if(re=g(y.format===Er,y.type),fe)if(ae)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,re,oe.width,oe.height);else for(let k=0;k<6;k++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,re,oe.width,oe.height,0,B,Z,null)}else if(_e){ae&&fe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,L,re,oe.width,oe.height);for(let k=0;k<6;k++){H=le[k].mipmaps;for(let ie=0;ie<H.length;ie++){const we=H[ie];y.format!==zi?B!==null?ae?C&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie,0,0,we.width,we.height,B,we.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie,re,we.width,we.height,0,we.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?C&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie,0,0,we.width,we.height,B,Z,we.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie,re,we.width,we.height,0,B,Z,we.data)}}}else{if(H=y.mipmaps,ae&&fe){H.length>0&&L++;const k=qe(le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,L,re,k.width,k.height)}for(let k=0;k<6;k++)if(N){ae?C&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,le[k].width,le[k].height,B,Z,le[k].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,re,le[k].width,le[k].height,0,B,Z,le[k].data);for(let ie=0;ie<H.length;ie++){const xe=H[ie].image[k].image;ae?C&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie+1,0,0,xe.width,xe.height,B,Z,xe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie+1,re,xe.width,xe.height,0,B,Z,xe.data)}}else{ae?C&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,B,Z,le[k]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,re,B,Z,le[k]);for(let ie=0;ie<H.length;ie++){const we=H[ie];ae?C&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie+1,0,0,B,Z,we.image[k]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ie+1,re,B,Z,we.image[k])}}}A(y)&&y.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),ve.__version=he.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Qe(w,y,X,me,he,ve){const Me=s.convert(X.format,X.colorSpace),Y=s.convert(X.type),ce=T(X.internalFormat,Me,Y,X.normalized,X.colorSpace),_e=n.get(y),N=n.get(X);if(N.__renderTarget=y,!_e.__hasExternalTextures){const le=Math.max(1,y.width>>ve),oe=Math.max(1,y.height>>ve);he===r.TEXTURE_3D||he===r.TEXTURE_2D_ARRAY?t.texImage3D(he,ve,ce,le,oe,y.depth,0,Me,Y,null):t.texImage2D(he,ve,ce,le,oe,0,Me,Y,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),Se(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,he,N.__webglTexture,0,Ye(y)):(he===r.TEXTURE_2D||he>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,me,he,N.__webglTexture,ve),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(w,y,X){if(r.bindRenderbuffer(r.RENDERBUFFER,w),y.depthBuffer){const me=y.depthTexture,he=me&&me.isDepthTexture?me.type:null,ve=g(y.stencilBuffer,he),Me=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Se(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye(y),ve,y.width,y.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye(y),ve,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,ve,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Me,r.RENDERBUFFER,w)}else{const me=y.textures;for(let he=0;he<me.length;he++){const ve=me[he],Me=s.convert(ve.format,ve.colorSpace),Y=s.convert(ve.type),ce=T(ve.internalFormat,Me,Y,ve.normalized,ve.colorSpace);Se(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye(y),ce,y.width,y.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye(y),ce,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,ce,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function yt(w,y,X){const me=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=n.get(y.depthTexture);he.__renderTarget=y;const ve=me?y.depthTexture.image[0]:y.depthTexture.image;(!he.__webglTexture||ve.width!==y.width||ve.height!==y.height)&&(ve.width=y.width,ve.height=y.height,y.depthTexture.needsUpdate=!0),me?pe(y.depthTexture,0):ge(y.depthTexture,0);const Me=he.__webglTexture,Y=Ye(y),ce=me?r.TEXTURE_CUBE_MAP_POSITIVE_X+X:r.TEXTURE_2D,_e=y.depthTexture.format===Er?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ir)Se(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,ce,Me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,_e,ce,Me,0);else if(y.depthTexture.format===Er)Se(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,_e,ce,Me,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,_e,ce,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(w){const y=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const me=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),me){const he=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),y.__depthDisposeCallback=he}y.__boundDepthTexture=me}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let me=0;me<6;me++)yt(y.__webglFramebuffer[me],w,me);else w.texture.mipmaps.length>0?yt(y.__webglFramebuffer[0],w,0):yt(y.__webglFramebuffer,w,0);else if(X){y.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[me]),y.__webglDepthbuffer[me]===void 0)y.__webglDepthbuffer[me]=r.createRenderbuffer(),Ft(y.__webglDepthbuffer[me],w,!1);else{const he=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=y.__webglDepthbuffer[me];r.bindRenderbuffer(r.RENDERBUFFER,ve),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,ve)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Ft(y.__webglDepthbuffer,w,!1);else{const he=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ve),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,ve)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Et(w,y,X){const me=n.get(w);y!==void 0&&Qe(me.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Je(w)}function Gt(w){const y=w.texture,X=n.get(w),me=n.get(y);w.addEventListener("dispose",F),I(w);const he=w.textures,ve=w.isWebGLCubeRenderTarget===!0,Me=he.length>1;if(Me||(me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture()),me.__version=y.version,a.memory.textures++),ve){X.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){X.__webglFramebuffer[Y]=[];for(let ce=0;ce<y.mipmaps.length;ce++)X.__webglFramebuffer[Y][ce]=r.createFramebuffer()}else X.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)X.__webglFramebuffer[Y]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Me)for(let Y=0,ce=he.length;Y<ce;Y++){const _e=n.get(he[Y]);_e.__webglTexture===void 0&&(_e.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&Se(w)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Y=0;Y<he.length;Y++){const ce=he[Y];X.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[Y]);const _e=s.convert(ce.format,ce.colorSpace),N=s.convert(ce.type),le=T(ce.internalFormat,_e,N,ce.normalized,ce.colorSpace,w.isXRRenderTarget===!0),oe=Ye(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,le,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,X.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),Ft(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ve){t.bindTexture(r.TEXTURE_CUBE_MAP,me.__webglTexture),Ke(r.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)Qe(X.__webglFramebuffer[Y][ce],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce);else Qe(X.__webglFramebuffer[Y],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(y)?M(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let Y=0,ce=he.length;Y<ce;Y++){const _e=he[Y],N=n.get(_e);let le=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(le=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,N.__webglTexture),Ke(le,_e),Qe(X.__webglFramebuffer,w,_e,r.COLOR_ATTACHMENT0+Y,le,0),A(_e)&&M(le)}t.unbindTexture()}else{let Y=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Y,me.__webglTexture),Ke(Y,y),y.mipmaps.length>0)for(let ce=0;ce<y.mipmaps.length;ce++)Qe(X.__webglFramebuffer[ce],w,y,r.COLOR_ATTACHMENT0,Y,ce);else Qe(X.__webglFramebuffer,w,y,r.COLOR_ATTACHMENT0,Y,0);A(y)?M(Y):y.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Je(w)}function z(w){const y=w.textures;for(let X=0,me=y.length;X<me;X++){const he=y[X];if(A(he)&&he.mipmapsAutoUpdate===!0){const ve=b(w),Me=n.get(he).__webglTexture;t.bindTexture(ve,Me),M(ve),t.unbindTexture()}}}const rt=[];function ot(w){if(w.samples>0){if(Se(w)===!1){const y=w.textures,X=w.width,me=w.height;let he=r.COLOR_BUFFER_BIT;const ve=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=n.get(w),Y=y.length>1;if(Y)for(let _e=0;_e<y.length;_e++)t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(he|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(he|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);const N=n.get(y[_e]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,N,0)}r.blitFramebuffer(0,0,X,me,0,0,X,me,he,r.NEAREST),l===!0&&(rt.length=0,rt.push(r.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&rt.push(ve),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let _e=0;_e<y.length;_e++){t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.RENDERBUFFER,Me.__webglColorRenderbuffer[_e]);const N=n.get(y[_e]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_e,r.TEXTURE_2D,N,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function Ye(w){return Math.min(i.maxSamples,w.samples)}function Se(w){const y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(w){const y=a.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function Pe(w,y){const X=w.colorSpace,me=w.format,he=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==xl&&X!==Mr&&(xt.getTransfer(X)===Ut?(me!==zi||he!==gi)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",X)),y}function qe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=P,this.getTextureUnits=ue,this.setTextureUnits=be,this.setTexture2D=ge,this.setTexture2DArray=ye,this.setTexture3D=de,this.setTextureCube=pe,this.rebindTextures=Et,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=Se,this.dispose=V}function HS(r,e){function t(n,i=Mr){let s;const a=xt.getTransfer(i);if(n===gi)return r.UNSIGNED_BYTE;if(n===ef)return r.UNSIGNED_SHORT_4_4_4_4;if(n===tf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===kd)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Gd)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bd)return r.BYTE;if(n===zd)return r.SHORT;if(n===qa)return r.UNSIGNED_SHORT;if(n===ju)return r.INT;if(n===Wi)return r.UNSIGNED_INT;if(n===Bi)return r.FLOAT;if(n===Xi)return r.HALF_FLOAT;if(n===Hd)return r.ALPHA;if(n===Vd)return r.RGB;if(n===zi)return r.RGBA;if(n===Ir)return r.DEPTH_COMPONENT;if(n===Er)return r.DEPTH_STENCIL;if(n===Wd)return r.RED;if(n===nf)return r.RED_INTEGER;if(n===fs)return r.RG;if(n===rf)return r.RG_INTEGER;if(n===sf)return r.RGBA_INTEGER;if(n===tl||n===nl||n===il||n===rl)if(a===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Zc||n===Jc||n===Qc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===eu||n===tu||n===nu||n===iu||n===gl||n===ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jc||n===eu)return a===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===tu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===nu)return s.COMPRESSED_R11_EAC;if(n===iu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===gl)return s.COMPRESSED_RG11_EAC;if(n===ru)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===su||n===au||n===ou||n===lu||n===cu||n===uu||n===fu||n===hu||n===du||n===pu||n===mu||n===_u||n===gu||n===vu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===su)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===au)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ou)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===du)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_u)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vu)return a===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===Su||n===Mu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xu)return a===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Su)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Eu||n===vl||n===Tu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const VS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WS=`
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

}`;class XS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new np(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ur({vertexShader:VS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nr(new Gl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qS extends _s{constructor(e,t){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,v=null;const _=typeof XRWebGLBinding<"u",p=new XS,m={},S=t.getContextAttributes();let A=null,M=null;const b=[],T=[],g=new Tt;let E=null,I=null;const R=new Ui;R.viewport=new qt;const O=new Ui;O.viewport=new qt;const F=[R,O],q=new rg;let D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ge=b[J];return ge===void 0&&(ge=new sc,b[J]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(J){let ge=b[J];return ge===void 0&&(ge=new sc,b[J]=ge),ge.getGripSpace()},this.getHand=function(J){let ge=b[J];return ge===void 0&&(ge=new sc,b[J]=ge),ge.getHandSpace()};function $(J){const ge=T.indexOf(J.inputSource);if(ge===-1)return;const ye=b[ge];ye!==void 0&&(ye.update(J.inputSource,J.frame,c||a),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ne);for(let J=0;J<b.length;J++){const ge=T[J];ge!==null&&(T[J]=null,b[J].disconnect(ge))}D=null,V=null,p.reset();for(const J in m)delete m[J];if(e.setRenderTarget(A),f=null,h=null,d=null,i=null,M=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),I!==null){const J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(A=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,de=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=S.stencil?Er:Ir,de=S.stencil?js:Wi);const j={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(j),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Hi(h.textureWidth,h.textureHeight,{format:zi,type:gi,depthTexture:new ea(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ye={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Hi(f.framebufferWidth,f.framebufferHeight,{format:zi,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Fe.setContext(i),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(J){for(let ge=0;ge<J.removed.length;ge++){const ye=J.removed[ge],de=T.indexOf(ye);de>=0&&(T[de]=null,b[de].disconnect(ye))}for(let ge=0;ge<J.added.length;ge++){const ye=J.added[ge];let de=T.indexOf(ye);if(de===-1){for(let j=0;j<b.length;j++)if(j>=T.length){T.push(ye),de=j;break}else if(T[j]===null){T[j]=ye,de=j;break}if(de===-1)break}const pe=b[de];pe&&pe.connect(ye)}}function K(J,ge){ge===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ge.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ge=J.near,ye=J.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),q.near=O.near=R.near=ge,q.far=O.far=R.far=ye,(D!==q.near||V!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),D=q.near,V=q.far),q.layers.mask=J.layers.mask|6,R.layers.mask=q.layers.mask&-5,O.layers.mask=q.layers.mask&-3;const de=J.parent,pe=q.cameras;K(q,de);for(let j=0;j<pe.length;j++)K(pe[j],de);q.projectionMatrix.copy(R.projectionMatrix),q.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),P(J,q,de)};function P(J,ge,ye){ye===null?J.matrix.copy(ge.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(ge.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ge.projectionMatrix),J.projectionMatrixInverse.copy(ge.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bu*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(J){return m[J]};let ue=null;function be(J,ge){if(u=ge.getViewerPose(c||a),v=ge,u!==null){const ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let de=!1;ye.length!==q.cameras.length&&(q.cameras.length=0,de=!0);for(let Ie=0;Ie<ye.length;Ie++){const Ke=ye[Ie];let Oe=null;if(f!==null)Oe=f.getViewport(Ke);else{const it=d.getViewSubImage(h,Ke);Oe=it.viewport,Ie===0&&(e.setRenderTargetTextures(M,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(M))}let Be=F[Ie];Be===void 0&&(Be=new Ui,Be.layers.enable(Ie),Be.viewport=new qt,F[Ie]=Be),Be.matrix.fromArray(Ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ie===0&&(q.matrix.copy(Be.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),de===!0&&q.cameras.push(Be)}const pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ie=d.getDepthInformation(ye[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,i.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<ye.length;Ie++){const Ke=ye[Ie].camera;if(Ke){let Oe=m[Ke];Oe||(Oe=new np,m[Ke]=Oe);const Be=d.getCameraImage(Ke);Oe.sourceTexture=Be}}}}for(let ye=0;ye<b.length;ye++){const de=T[ye],pe=b[ye];de!==null&&pe!==void 0&&pe.update(de,ge,c||a)}ue&&ue(J,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),v=null}const Fe=new rp;Fe.setAnimationLoop(be),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}}const YS=new Jt,pp=new et;pp.set(-1,0,0,0,1,0,0,0,1);function $S(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ip(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,S,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),v(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),A=S.envMap,M=S.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function KS(r,e,t,n){let i={},s={};function a(S,A){const M=A.program;n.uniformBlockBinding(S,M,i[S.id])}function o(S,A){let M=i[S.id];M===void 0&&(v(S),M=l(S),i[S.id]=M,S.addEventListener("dispose",p));const b=A.program;n.updateUBOMapping(S,b);const T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){const A=r.createBuffer(),M=S.__size,b=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,M,b),r.bindBuffer(r.UNIFORM_BUFFER,null),A}function c(S){const A=i[S.id],M=S.uniforms,b=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,A);for(let T=0,g=M.length;T<g;T++){const E=M[T];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)u(E[I],T,I,b);else u(E,T,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(S,A,M,b){if(h(S,A,M,b)===!0){const T=S.__offset,g=S.value;if(Array.isArray(g)){let E=0;for(let I=0;I<g.length;I++){const R=g[I],O=_(R,!0);d(R,S.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,S.__data)}}function d(S,A,M){typeof S=="number"||typeof S=="boolean"?A[M]=S:S.isMatrix3?(A[M]=S.elements[0],A[M+1]=S.elements[1],A[M+2]=S.elements[2],A[M+3]=0,A[M+4]=S.elements[3],A[M+5]=S.elements[4],A[M+6]=S.elements[5],A[M+7]=0,A[M+8]=S.elements[6],A[M+9]=S.elements[7],A[M+10]=S.elements[8],A[M+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-M),M):S.toArray(A,M)}function h(S,A,M,b){const T=S.value,g=A+"_"+M;if(Array.isArray(T)){b[g]===void 0&&(b[g]=[]);const E=b[g];let I=!1;for(let R=0;R<T.length;R++)f(T[R],E,R)===!0&&(I=!0);return I}return f(T,b,g)}function f(S,A,M){if(A[M]===void 0)return typeof S=="number"||typeof S=="boolean"?A[M]=S:ArrayBuffer.isView(S)?A[M]=S.slice():A[M]=S.clone(),!0;{const b=A[M];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return A[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function v(S){const A=S.uniforms;let M=0;const b=16;for(let g=0,E=A.length;g<E;g++){const I=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,O=I.length;R<O;R++){const F=I[R],q=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(A[g])||Array.isArray(F.value);let V=M;for(let G=0,ne=q.length;G<ne;G++){const K=q[G],P=_(K,D),ue=M%b,be=ue%P.boundary,Fe=ue+be;M+=be,Fe!==0&&b-Fe<P.storage&&(M+=b-Fe),G===0&&(V=M),M+=P.storage}const $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((M-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const T=M%b;return T>0&&(M+=b-T),S.__size=M,S.__cache={},this}function _(S,A){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){const A=S.target;A.removeEventListener("dispose",p),r.deleteBuffer(i[A.id]),delete i[A.id],delete s[A.id]}function m(){for(const S in i)r.deleteBuffer(i[S]);i={},s={}}return{bind:a,update:o,dispose:m}}const ZS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function JS(){return Di===null&&(Di=new W_(ZS,16,16,fs,Xi),Di.name="DFG_LUT",Di.minFilter=qn,Di.magFilter=qn,Di.wrapS=rr,Di.wrapT=rr,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class QS{constructor(e={}){const{canvas:t=m_(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const _=f,p=new Set([sf,rf,nf]),m=new Set([gi,Wi,qa,js,ef,tf]),S=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,T=null;const g=[],E=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let O=!1,F=null,q=null,D=null,V=null;this._outputColorSpace=pi;let $=0,G=0,ne=null,K=-1,P=null;const ue=new qt,be=new qt;let Fe=null;const J=new wt(0);let ge=0,ye=t.width,de=t.height,pe=1,j=null,tt=null;const Ie=new qt(0,0,ye,de),Ke=new qt(0,0,ye,de);let Oe=!1;const Be=new El,it=new cf;let at=!1,te=!1;const Qe=new Jt,Ft=new se,yt=new qt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function Gt(){return ne===null?pe:1}let z=n;function rt(x,U){return t.getContext(x,U)}let ot,Ye,Se,pt,Pe,qe,w,y,X,me,he,ve,Me,Y,ce,_e,N,le,oe,B,Z,re,ae;try{const x={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qu}`),t.addEventListener("webglcontextlost",L,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",k,!1),z===null){const U="webgl2";if(z=rt(U,x),z===null)throw rt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(x){throw t.removeEventListener("webglcontextlost",L,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",k,!1),Ct("WebGLRenderer: "+x.message),x}function fe(){ot=new tx(z),ot.init(),Z=new HS(z,ot),Ye=new Wv(z,ot,e,Z),Se=new kS(z,ot),Ye.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),q=z.createFramebuffer(),D=z.createFramebuffer(),V=z.createFramebuffer(),pt=new rx(z),Pe=new AS,qe=new GS(z,ot,Se,Pe,Ye,Z,pt),w=new ex(R),y=new ag(z),re=new Hv(z,y),X=new nx(z,y,pt,re),me=new ax(z,X,y,re,pt),le=new sx(z,Ye,qe),ce=new Xv(Pe),he=new bS(R,w,ot,Ye,re,ce),ve=new $S(R,Pe),Me=new RS,Y=new NS(ot),N=new Gv(R,w,Se,me,v,l),_e=new zS(R,me,Ye),ae=new KS(z,pt,Ye,Se),oe=new Vv(z,ot,pt),B=new ix(z,ot,pt),pt.programs=he.programs,R.capabilities=Ye,R.extensions=ot,R.properties=Pe,R.renderLists=Me,R.shadowMap=_e,R.state=Se,R.info=pt}_!==gi&&(I=new lx(_,t.width,t.height,o,i,s));const C=new qS(R,z);this.xr=C,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const x=ot.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=ot.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(x){x!==void 0&&(pe=x,this.setSize(ye,de,!1))},this.getSize=function(x){return x.set(ye,de)},this.setSize=function(x,U,ee=!0){if(C.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=x,de=U,t.width=Math.floor(x*pe),t.height=Math.floor(U*pe),ee===!0&&(t.style.width=x+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(ye*pe,de*pe).floor()},this.setDrawingBufferSize=function(x,U,ee){ye=x,de=U,pe=ee,t.width=Math.floor(x*ee),t.height=Math.floor(U*ee),this.setViewport(0,0,x,U)},this.setEffects=function(x){if(_===gi){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let U=0;U<x.length;U++)if(x[U].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ue)},this.getViewport=function(x){return x.copy(Ie)},this.setViewport=function(x,U,ee,W){x.isVector4?Ie.set(x.x,x.y,x.z,x.w):Ie.set(x,U,ee,W),Se.viewport(ue.copy(Ie).multiplyScalar(Gt()).round())},this.getScissor=function(x){return x.copy(Ke)},this.setScissor=function(x,U,ee,W){x.isVector4?Ke.set(x.x,x.y,x.z,x.w):Ke.set(x,U,ee,W),Se.scissor(be.copy(Ke).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(x){Se.setScissorTest(Oe=x)},this.setOpaqueSort=function(x){j=x},this.setTransparentSort=function(x){tt=x},this.getClearColor=function(x){return x.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,ee=!0){let W=0;if(x){let Q=!1;if(ne!==null){const Ee=ne.texture.format;Q=p.has(Ee)}if(Q){const Ee=ne.texture.type,Ue=m.has(Ee),Te=N.getClearColor(),Ce=N.getClearAlpha(),Xe=Te.r,nt=Te.g,mt=Te.b;Ue?(S[0]=Xe,S[1]=nt,S[2]=mt,S[3]=Ce,z.clearBufferuiv(z.COLOR,0,S)):(A[0]=Xe,A[1]=nt,A[2]=mt,A[3]=Ce,z.clearBufferiv(z.COLOR,0,A))}else W|=z.COLOR_BUFFER_BIT}U&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),F=x},this.dispose=function(){t.removeEventListener("webglcontextlost",L,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",k,!1),N.dispose(),Me.dispose(),Y.dispose(),qe.dispose(),Pe.dispose(),w.dispose(),me.dispose(),X.dispose(),re.dispose(),ae.dispose(),he.dispose(),C.dispose(),C.removeEventListener("sessionstart",Le),C.removeEventListener("sessionend",We),ze.stop()};function L(x){x.preventDefault(),Kf("WebGLRenderer: Context Lost."),O=!0}function H(){Kf("WebGLRenderer: Context Restored."),O=!1;const x=pt.autoReset,U=_e.enabled,ee=_e.autoUpdate,W=_e.needsUpdate,Q=_e.type;fe(),pt.autoReset=x,_e.enabled=U,_e.autoUpdate=ee,_e.needsUpdate=W,_e.type=Q}function k(x){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ie(x){const U=x.target;U.removeEventListener("dispose",ie),we(U)}function we(x){xe(x),Pe.remove(x)}function xe(x){const U=Pe.get(x).programs;U!==void 0&&(U.forEach(function(ee){he.releaseProgram(ee)}),x.isShaderMaterial&&he.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,ee,W,Q,Ee){U===null&&(U=Je);const Ue=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=fn(x,U,ee,W,Q);Se.setMaterial(W,Ue);let Ce=ee.index,Xe=1;if(W.wireframe===!0){if(Ce=X.getWireframeAttribute(ee),Ce===void 0)return;Xe=2}const nt=ee.drawRange,mt=ee.attributes.position;let He=nt.start*Xe,_t=(nt.start+nt.count)*Xe;Ee!==null&&(He=Math.max(He,Ee.start*Xe),_t=Math.min(_t,(Ee.start+Ee.count)*Xe)),Ce!==null?(He=Math.max(He,0),_t=Math.min(_t,Ce.count)):mt!=null&&(He=Math.max(He,0),_t=Math.min(_t,mt.count));const tn=_t-He;if(tn<0||tn===1/0)return;re.setup(Q,W,Te,ee,Ce);let Ht,zt=oe;if(Ce!==null&&(Ht=y.get(Ce),zt=B,zt.setIndex(Ht)),Q.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*Gt()),zt.setMode(z.LINES)):zt.setMode(z.TRIANGLES);else if(Q.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),Se.setLineWidth(Mn*Gt()),Q.isLineSegments?zt.setMode(z.LINES):Q.isLineLoop?zt.setMode(z.LINE_LOOP):zt.setMode(z.LINE_STRIP)}else Q.isPoints?zt.setMode(z.POINTS):Q.isSprite&&zt.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))zt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Mn=Q._multiDrawStarts,Ve=Q._multiDrawCounts,Ln=Q._multiDrawCount,Rt=Ce?y.get(Ce).bytesPerElement:1,Gr=Pe.get(W).currentProgram.getUniforms();for(let yn=0;yn<Ln;yn++)Gr.setValue(z,"_gl_DrawID",yn),zt.render(Mn[yn]/Rt,Ve[yn])}else if(Q.isInstancedMesh)zt.renderInstances(He,tn,Q.count);else if(ee.isInstancedBufferGeometry){const Mn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ve=Math.min(ee.instanceCount,Mn);zt.renderInstances(He,tn,Ve)}else zt.render(He,tn)};function Re(x,U,ee,W){F!==null&&x.isNodeMaterial&&F.setObject(W,x),at===!0&&ce.setState(x,ee,!1),x.transparent===!0&&x.side===nr&&x.forceSinglePass===!1?(x.side=Yn,x.needsUpdate=!0,Lt(x,U,W),x.side=us,x.needsUpdate=!0,Lt(x,U,W),x.side=nr):Lt(x,U,W)}this.compile=function(x,U,ee=null){ee===null&&(ee=x),F!==null&&F.renderStart(x,U,ee),T=Y.get(ee),T.init(U),E.push(T),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(U.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),x!==ee&&x.traverseVisible(function(Q){Q.isLight&&Q.layers.test(U.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),te=this.localClippingEnabled,at=ce.init(this.clippingPlanes,te),at===!0&&ce.setGlobalState(this.clippingPlanes,U),F!==null&&_e.render(T.state.shadowsArray,ee,U);const W=new Set;return x.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ee=Q.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){const Te=Ee[Ue];Re(Te,ee,U,Q),W.add(Te)}else Re(Ee,ee,U,Q),W.add(Ee)}),T=E.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(x,U,ee=null){const W=this.compile(x,U,ee);return new Promise(Q=>{function Ee(){if(W.forEach(function(Ue){const Ce=Pe.get(Ue).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Ue)}),W.size===0){Q(x);return}setTimeout(Ee,10)}ot.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ae=null;function Ne(x){Ae&&Ae(x)}function Le(){ze.stop()}function We(){ze.start()}const ze=new rp;ze.setAnimationLoop(Ne),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(x){Ae=x,C.setAnimationLoop(x),x===null?ze.stop():ze.start()},C.addEventListener("sessionstart",Le),C.addEventListener("sessionend",We),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(x,U);const ee=C.enabled===!0&&C.isPresenting===!0,W=I!==null&&(ne===null||ee)&&I.begin(R,ne);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(U),U=C.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,U,ne),T=Y.get(x,E.length),T.init(U),T.state.textureUnits=qe.getTextureUnits(),E.push(T),Qe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?it.setFromArrayCamera(U):Be.setFromProjectionMatrix(Qe,Ri,U.reversedDepth),te=this.localClippingEnabled,at=ce.init(this.clippingPlanes,te),b=Me.get(x,g.length),b.init(),g.push(b),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){const Ue=R.xr.getDepthSensingMesh();Ue!==null&&Ge(Ue,U,-1/0,R.sortObjects)}Ge(x,U,0,R.sortObjects),b.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&b.sort(j,tt),Et=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,Et&&N.addToRenderList(b,x),this.info.autoReset===!0&&this.info.reset(),at===!0&&ce.beginShadows();const Q=T.state.shadowsArray;if(_e.render(Q,x,U),at===!0&&ce.endShadows(),(W&&I.hasRenderPass())===!1){const Ue=b.opaque,Te=b.transmissive;if(T.setupLights(),U.isArrayCamera){const Ce=U.cameras;if(Te.length>0)for(let Xe=0,nt=Ce.length;Xe<nt;Xe++){const mt=Ce[Xe];Dt(Ue,Te,x,mt)}Et&&N.render(x);for(let Xe=0,nt=Ce.length;Xe<nt;Xe++){const mt=Ce[Xe];ht(b,x,mt,mt.viewport)}}else Te.length>0&&Dt(Ue,Te,x,U),Et&&N.render(x),ht(b,x,U)}ne!==null&&G===0&&(qe.updateMultisampleRenderTarget(ne),qe.updateRenderTargetMipmap(ne)),W&&I.end(R),x.isScene===!0&&x.onAfterRender(R,x,U),re.resetDefaultState(),K=-1,P=null,E.pop(),E.length>0?(T=E[E.length-1],qe.setTextureUnits(T.state.textureUnits),at===!0&&ce.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,F!==null&&F.renderEnd()};function Ge(x,U,ee,W){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)ee=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){const Ue=U.isArrayCamera?it:Be;if(!x.frustumCulled||x.intersectsFrustum(Ue)){W&&yt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Qe);const Te=me.update(x),Ce=x.material;Ce.visible&&b.push(x,Te,Ce,ee,yt.z,null,U)}}else if(x.isMesh||x.isLine||x.isPoints){const Ue=U.isArrayCamera?it:Be;if(!x.frustumCulled||x.intersectsFrustum(Ue)){const Te=me.update(x),Ce=x.material;if(W&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),yt.copy(x.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),yt.copy(Te.boundingSphere.center)),yt.applyMatrix4(x.matrixWorld).applyMatrix4(Qe)),Array.isArray(Ce)){const Xe=Te.groups;for(let nt=0,mt=Xe.length;nt<mt;nt++){const He=Xe[nt],_t=Ce[He.materialIndex];_t&&_t.visible&&b.push(x,Te,_t,ee,yt.z,He,U)}}else Ce.visible&&b.push(x,Te,Ce,ee,yt.z,null,U)}}}const Ee=x.children;for(let Ue=0,Te=Ee.length;Ue<Te;Ue++)Ge(Ee[Ue],U,ee,W)}function ht(x,U,ee,W){const{opaque:Q,transmissive:Ee,transparent:Ue}=x;T.setupLightsView(ee),at===!0&&ce.setGlobalState(R.clippingPlanes,ee),W&&Se.viewport(ue.copy(W)),Q.length>0&&bt(Q,U,ee),Ee.length>0&&bt(Ee,U,ee),Ue.length>0&&bt(Ue,U,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Dt(x,U,ee,W){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const He=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Hi(1,1,{generateMipmaps:!0,type:He?Xi:gi,minFilter:yr,samples:Math.max(4,Ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Ee=T.state.transmissionRenderTarget[W.id],Ue=W.viewport||ue;Ee.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);const Te=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(J),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),Et&&N.render(ee);const nt=R.toneMapping;R.toneMapping=ar;const mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),at===!0&&ce.setGlobalState(R.clippingPlanes,W),bt(x,ee,W),qe.updateMultisampleRenderTarget(Ee),qe.updateRenderTargetMipmap(Ee),ot.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let _t=0,tn=U.length;_t<tn;_t++){const Ht=U[_t],{object:zt,geometry:Mn,material:Ve,group:Ln}=Ht;if(Ve.side===nr&&zt.layers.test(W.layers)){const Rt=Ve.side;Ve.side=Yn,Ve.needsUpdate=!0,je(zt,ee,W,Mn,Ve,Ln),Ve.side=Rt,Ve.needsUpdate=!0,He=!0}}He===!0&&(qe.updateMultisampleRenderTarget(Ee),qe.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Te,Ce,Xe),R.setClearColor(J,ge),mt!==void 0&&(W.viewport=mt),R.toneMapping=nt}function bt(x,U,ee){const W=U.isScene===!0?U.overrideMaterial:null;for(let Q=0,Ee=x.length;Q<Ee;Q++){const Ue=x[Q],{object:Te,geometry:Ce,group:Xe}=Ue;let nt=Ue.material;nt.allowOverride===!0&&W!==null&&(nt=W),Te.layers.test(ee.layers)&&je(Te,U,ee,Ce,nt,Xe)}}function je(x,U,ee,W,Q,Ee){F!==null&&Q.isNodeMaterial&&F.setObject(x,Q),x.onBeforeRender(R,U,ee,W,Q,Ee),x.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Q.onBeforeRender(R,U,ee,W,x,Ee),Q.transparent===!0&&Q.side===nr&&Q.forceSinglePass===!1?(Q.side=Yn,Q.needsUpdate=!0,R.renderBufferDirect(ee,U,W,Q,x,Ee),Q.side=us,Q.needsUpdate=!0,R.renderBufferDirect(ee,U,W,Q,x,Ee),Q.side=nr):R.renderBufferDirect(ee,U,W,Q,x,Ee),x.onAfterRender(R,U,ee,W,Q,Ee)}function gt(x){let U=0;for(const ee of x)ee.texture!==null&&U++;return U}function Lt(x,U,ee){U.isScene!==!0&&(U=Je);const W=Pe.get(x),Q=T.state.lights,Ee=T.state.shadowsArray,Ue=Q.state.version,Te=he.getParameters(x,Q.state,Ee,U,ee,T.state.lightProbeGridArray),Ce=he.getProgramCacheKey(Te);let Xe=W.programs;W.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;const nt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;W.envMap=w.get(x.envMap||W.environment,nt),W.envMapRotation=W.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Xe===void 0&&(x.addEventListener("dispose",ie),Xe=new Map,W.programs=Xe,W.programVariants=new Map);let mt=Xe.get(Ce);if(mt!==void 0){if(W.currentProgram===mt&&W.lightsStateVersion===Ue)return It(x,Te),mt}else Te.uniforms=he.getUniforms(x),F!==null&&x.isNodeMaterial&&F.build(x,ee,Te),x.onBeforeCompile(Te,R),mt=he.acquireProgram(Te,Ce),Xe.set(Ce,mt),W.uniforms=Te.uniforms;const He=W.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(He.clippingPlanes=ce.uniform),It(x,Te),W.needsLights=vt(x),W.lightsStateVersion=Ue,W.needsLights&&(He.ambientLightColor.value=Q.state.ambient,He.lightProbe.value=Q.state.probe,He.sunLights.value=Q.state.sun,He.sunLightShadows.value=Q.state.sunShadow,He.directionalLights.value=Q.state.directional,He.directionalLightShadows.value=Q.state.directionalShadow,He.spotLights.value=Q.state.spot,He.spotLightShadows.value=Q.state.spotShadow,He.rectAreaLights.value=Q.state.rectArea,He.ltc_1.value=Q.state.rectAreaLTC1,He.ltc_2.value=Q.state.rectAreaLTC2,He.pointLights.value=Q.state.point,He.pointLightShadows.value=Q.state.pointShadow,He.hemisphereLights.value=Q.state.hemi,He.sunShadowMatrix.value=Q.state.sunShadowMatrix,He.sunShadowCascade.value=Q.state.sunShadowCascade,He.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,He.spotLightMatrix.value=Q.state.spotLightMatrix,He.spotLightMap.value=Q.state.spotLightMap,He.pointShadowMatrix.value=Q.state.pointShadowMatrix),W.numLightProbeGrids=gt(T.state.lightProbeGridArray),W.currentProgram=mt,W.uniformsList=null,mt}function an(x,U,ee,W,Q){const Ee=Pe.get(x),Ue=Ee.currentProgram.id+","+W+","+Q;let Te=Ee.programVariants.get(Ue);return Te===void 0?(Te=Lt(x,U,ee),Ee.programVariants.set(Ue,Te)):(Ee.currentProgram=Te,Ee.uniformsList=null,Ee.outputColorSpace=W,Ee.toneMapping=Q),Te}function Bt(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=al.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function It(x,U){const ee=Pe.get(x);ee.outputColorSpace=U.outputColorSpace,ee.batching=U.batching,ee.batchingColor=U.batchingColor,ee.instancing=U.instancing,ee.instancingColor=U.instancingColor,ee.instancingMorph=U.instancingMorph,ee.skinning=U.skinning,ee.morphTargets=U.morphTargets,ee.morphNormals=U.morphNormals,ee.morphColors=U.morphColors,ee.morphTargetsCount=U.morphTargetsCount,ee.numClippingPlanes=U.numClippingPlanes,ee.numIntersection=U.numClipIntersection,ee.vertexAlphas=U.vertexAlphas,ee.vertexTangents=U.vertexTangents,ee.toneMapping=U.toneMapping}function fn(x,U,ee,W,Q){U.isScene!==!0&&(U=Je),qe.resetTextureUnits();const Ee=U.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,Te=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xt.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Xe=w.get(W.envMap||Ue,Ce),nt=W.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,mt=!!ee.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),He=!!ee.morphAttributes.position,_t=!!ee.morphAttributes.normal,tn=!!ee.morphAttributes.color;let Ht=ar;W.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ht=R.toneMapping);const zt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Mn=zt!==void 0?zt.length:0,Ve=Pe.get(W),Ln=T.state.lights;if(at===!0&&(te===!0||x!==P)){const Yt=x===P&&W.id===K;ce.setState(W,x,Yt)}let Rt=!1,Gr=!1;W.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Ln.state.version||Q.isBatchedMesh&&Ve.batching===!1||!Q.isBatchedMesh&&Ve.batching===!0||Q.isBatchedMesh&&Ve.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ve.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ve.instancing===!1||!Q.isInstancedMesh&&Ve.instancing===!0||Q.isSkinnedMesh&&Ve.skinning===!1||!Q.isSkinnedMesh&&Ve.skinning===!0||Q.isInstancedMesh&&Ve.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ve.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ve.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ve.instancingMorph===!1&&Q.morphTexture!==null||Ve.envMap!==Xe||W.fog===!0&&Ve.fog!==Ee||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ce.numPlanes||Ve.numIntersection!==ce.numIntersection)||Ve.vertexAlphas!==nt||Ve.vertexTangents!==mt||Ve.morphTargets!==He||Ve.morphNormals!==_t||Ve.morphColors!==tn||Ve.morphTargetsCount!==Mn||Ve.numLightProbeGrids!==gt(T.state.lightProbeGridArray)?Rt=!0:(Ve.outputColorSpace!==Te||Ve.toneMapping!==Ht)&&(Gr=!0):(Rt=!0,Ve.__version=W.version);let yn=Ve.currentProgram;(Rt===!0||Gr===!0)&&(yn=Gr===!0?an(W,U,Q,Te,Ht):Lt(W,U,Q),F&&W.isNodeMaterial&&F.onUpdateProgram(W,yn,Ve));let fo=!1,fr=!1,Hr=!1;const At=yn.getUniforms(),gn=Ve.uniforms;if(Se.useProgram(yn.program)&&(fo=!0,fr=!0,Hr=!0),W.id!==K&&(K=W.id,fr=!0),fo||P!==x){Se.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),At.setValue(z,"projectionMatrix",x.projectionMatrix),At.setValue(z,"viewMatrix",x.matrixWorldInverse);const hn=At.map.cameraPosition;hn!==void 0&&hn.setValue(z,Ft.setFromMatrixPosition(x.matrixWorld)),Ye.logarithmicDepthBuffer&&At.setValue(z,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&At.setValue(z,"isOrthographic",x.isOrthographicCamera===!0),P!==x&&(P=x,fr=!0,Hr=!0)}if(Ve.needsLights&&(Ln.state.sunShadowMap.length>0&&At.setValue(z,"sunShadowMap",Ln.state.sunShadowMap,qe),Ln.state.directionalShadowMap.length>0&&At.setValue(z,"directionalShadowMap",Ln.state.directionalShadowMap,qe),Ln.state.spotShadowMap.length>0&&At.setValue(z,"spotShadowMap",Ln.state.spotShadowMap,qe),Ln.state.pointShadowMap.length>0&&At.setValue(z,"pointShadowMap",Ln.state.pointShadowMap,qe)),Q.isSkinnedMesh){At.setOptional(z,Q,"bindMatrix"),At.setOptional(z,Q,"bindMatrixInverse");const Yt=Q.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),At.setValue(z,"boneTexture",Yt.boneTexture,qe))}Q.isBatchedMesh&&(At.setOptional(z,Q,"batchingTexture"),At.setValue(z,"batchingTexture",Q._matricesTexture,qe),At.setOptional(z,Q,"batchingIdTexture"),At.setValue(z,"batchingIdTexture",Q._indirectTexture,qe),At.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(z,"batchingColorTexture",Q._colorsTexture,qe));const Mi=ee.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&le.update(Q,ee,yn),(fr||Ve.receiveShadow!==Q.receiveShadow)&&(Ve.receiveShadow=Q.receiveShadow,At.setValue(z,"receiveShadow",Q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=JS()),fr){if(At.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ve.needsLights&&$e(gn,Hr),Ee&&W.fog===!0&&ve.refreshFogUniforms(gn,Ee),ve.refreshMaterialUniforms(gn,W,pe,de,T.state.transmissionRenderTarget[x.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Yt=M;let hn=0;for(const Yi of T.state.lightProbeGridArray)Yi.texture!==null&&(Yt.textures[hn]=Yi.texture,Yt.min[hn]=Yi.boundingBox.min,Yt.max[hn]=Yi.boundingBox.max,Yt.resolution[hn]=Yi.resolution,hn++);for(const Yi in Yt)Yt[Yi].length=hn;gn.probesSH.value=Yt.textures,gn.probesMin.value=Yt.min,gn.probesMax.value=Yt.max,gn.probesResolution.value=Yt.resolution}al.upload(z,Bt(Ve),gn,qe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(al.upload(z,Bt(Ve),gn,qe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&At.setValue(z,"center",Q.center),At.setValue(z,"modelViewMatrix",Q.modelViewMatrix),At.setValue(z,"normalMatrix",Q.normalMatrix),At.setValue(z,"modelMatrix",Q.matrixWorld),W.uniformsGroups!==void 0){const Yt=W.uniformsGroups;for(let hn=0,Yi=Yt.length;hn<Yi;hn++){const Hf=Yt[hn];ae.update(Hf,yn),ae.bind(Hf,yn)}}return yn}function $e(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.sunLights.needsUpdate=U,x.sunLightShadows.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function vt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(x,U,ee){const W=Pe.get(x);W.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(x.texture).__webglTexture=U,Pe.get(x.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:ee,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){const ee=Pe.get(x);ee.__webglFramebuffer=U,ee.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,ee=0){ne=x,$=U,G=ee;let W=null,Q=!1,Ee=!1;if(x){const Te=Pe.get(x);if(Te.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,Te.__webglFramebuffer),ue.copy(x.viewport),be.copy(x.scissor),Fe=x.scissorTest,Se.viewport(ue),Se.scissor(be),Se.setScissorTest(Fe),K=-1;return}else if(Te.__webglFramebuffer===void 0)qe.setupRenderTarget(x);else if(Te.__hasExternalTextures)qe.rebindTextures(x,Pe.get(x.texture).__webglTexture,Pe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const nt=x.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&Pe.has(nt)&&(x.width!==nt.image.width||x.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(x)}}const Ce=x.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ee=!0);const Xe=Pe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Xe[U])?W=Xe[U][ee]:W=Xe[U],Q=!0):x.samples>0&&qe.useMultisampledRTT(x)===!1?W=Pe.get(x).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[ee]:W=Xe,ue.copy(x.viewport),be.copy(x.scissor),Fe=x.scissorTest}else ue.copy(Ie).multiplyScalar(pe).floor(),be.copy(Ke).multiplyScalar(pe).floor(),Fe=Oe;if(ee!==0&&(W=q),Se.bindFramebuffer(z.FRAMEBUFFER,W)&&Se.drawBuffers(x,W),Se.viewport(ue),Se.scissor(be),Se.setScissorTest(Fe),Q){const Te=Pe.get(x.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,ee)}else if(Ee){const Te=U;for(let Ce=0;Ce<x.textures.length;Ce++){const Xe=Pe.get(x.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,ee,Te)}}else if(x!==null&&ee!==0){const Te=Pe.get(x.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,ee)}K=-1};function lt(x){const U=Pe.get(x);return(U.__readFormat!==x.format||U.__readType!==x.type)&&(U.__readFormat=x.format,U.__readType=x.type,U.__formatReadable=Ye.textureFormatReadable(x.format),U.__typeReadable=Ye.textureTypeReadable(x.type)),U}this.readRenderTargetPixels=function(x,U,ee,W,Q,Ee,Ue,Te=0){if(!(x&&x.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){Se.bindFramebuffer(z.FRAMEBUFFER,Ce);try{const Xe=x.textures[Te],nt=Xe.format,mt=Xe.type;x.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const He=lt(Xe);if(He.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-W&&ee>=0&&ee<=x.height-Q&&z.readPixels(U,ee,W,Q,Z.convert(nt),Z.convert(mt),Ee)}finally{const Xe=ne!==null?Pe.get(ne).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(x,U,ee,W,Q,Ee,Ue,Te=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ce=Ce[Ue],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(U>=0&&U<=x.width-W&&ee>=0&&ee<=x.height-Q){Se.bindFramebuffer(z.FRAMEBUFFER,Ce);const Xe=x.textures[Te],nt=Xe.format,mt=Xe.type;x.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);const He=lt(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,Ee.byteLength,z.STREAM_READ),z.readPixels(U,ee,W,Q,Z.convert(nt),Z.convert(mt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const tn=ne!==null?Pe.get(ne).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,tn);const Ht=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await __(z,Ht,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ee),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_t),z.deleteSync(Ht),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,ee=0){const W=Math.pow(2,-ee),Q=Math.floor(x.image.width*W),Ee=Math.floor(x.image.height*W),Ue=U!==null?U.x:0,Te=U!==null?U.y:0;qe.setTexture2D(x,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,Ue,Te,Q,Ee),Se.unbindTexture()},this.copyTextureToTexture=function(x,U,ee=null,W=null,Q=0,Ee=0){let Ue,Te,Ce,Xe,nt,mt,He,_t,tn;const Ht=x.isCompressedTexture?x.mipmaps[Ee]:x.image;if(ee!==null)Ue=ee.max.x-ee.min.x,Te=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,nt=ee.min.y,mt=ee.isBox3?ee.min.z:0;else{const At=Math.pow(2,-Q);Ue=Math.floor(Ht.width*At),Te=Math.floor(Ht.height*At),x.isDataArrayTexture?Ce=Ht.depth:x.isData3DTexture?Ce=Math.floor(Ht.depth*At):Ce=1,Xe=0,nt=0,mt=0}W!==null?(He=W.x,_t=W.y,tn=W.z):(He=0,_t=0,tn=0);const zt=Z.convert(U.format),Mn=Z.convert(U.type);let Ve;U.isData3DTexture?(qe.setTexture3D(U,0),Ve=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qe.setTexture2DArray(U,0),Ve=z.TEXTURE_2D_ARRAY):(qe.setTexture2D(U,0),Ve=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const Ln=Se.getParameter(z.UNPACK_ROW_LENGTH),Rt=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),Gr=Se.getParameter(z.UNPACK_SKIP_PIXELS),yn=Se.getParameter(z.UNPACK_SKIP_ROWS),fo=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,Ht.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ht.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),Se.pixelStorei(z.UNPACK_SKIP_ROWS,nt),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,mt);const fr=x.isDataArrayTexture||x.isData3DTexture,Hr=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){const At=Pe.get(x),gn=Pe.get(U),Mi=Pe.get(At.__renderTarget),Yt=Pe.get(gn.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let hn=0;hn<Ce;hn++)fr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(x).__webglTexture,Q,mt+hn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,Ee,tn+hn)),z.blitFramebuffer(Xe,nt,Xe+Ue,nt+Te,He,_t,He+Ue,_t+Te,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||x.isRenderTargetTexture||Pe.has(x)){const At=Pe.get(x),gn=Pe.get(U);Se.bindFramebuffer(z.READ_FRAMEBUFFER,D),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let Mi=0;Mi<Ce;Mi++)fr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.__webglTexture,Q,mt+Mi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,Q),Hr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gn.__webglTexture,Ee,tn+Mi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gn.__webglTexture,Ee),Q!==0?z.blitFramebuffer(Xe,nt,Xe+Ue,nt+Te,He,_t,He+Ue,_t+Te,z.COLOR_BUFFER_BIT,z.NEAREST):Hr?z.copyTexSubImage3D(Ve,Ee,He,_t,tn+Mi,Xe,nt,Ue,Te):z.copyTexSubImage2D(Ve,Ee,He,_t,Xe,nt,Ue,Te);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hr?x.isDataTexture||x.isData3DTexture?z.texSubImage3D(Ve,Ee,He,_t,tn,Ue,Te,Ce,zt,Mn,Ht.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Ve,Ee,He,_t,tn,Ue,Te,Ce,zt,Ht.data):z.texSubImage3D(Ve,Ee,He,_t,tn,Ue,Te,Ce,zt,Mn,Ht):x.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ee,He,_t,Ue,Te,zt,Mn,Ht.data):x.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ee,He,_t,Ht.width,Ht.height,zt,Ht.data):z.texSubImage2D(z.TEXTURE_2D,Ee,He,_t,Ue,Te,zt,Mn,Ht);Se.pixelStorei(z.UNPACK_ROW_LENGTH,Ln),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Gr),Se.pixelStorei(z.UNPACK_SKIP_ROWS,yn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,fo),Ee===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Ve),Se.unbindTexture()},this.initRenderTarget=function(x){Pe.get(x).__webglFramebuffer===void 0&&qe.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?qe.setTextureCube(x,0):x.isData3DTexture?qe.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?qe.setTexture2DArray(x,0):qe.setTexture2D(x,0),Se.unbindTexture()},this.resetState=function(){$=0,G=0,ne=null,Se.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const ko=(r,e)=>{const t=r.replace("#",""),n=parseInt(t.length===3?t.split("").map(i=>i+i).join(""):t,16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${e})`},jS=r=>(r%360+540)%360-180,eM=(r,e)=>{const t=e*bn,n=r*bn;return[Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n)]};function tM(r,e,t,n,i){const s=Math.acos(Os(r[0]*e[0]+r[1]*e[1]+r[2]*e[2],-1,1)),a=i+n*(s/Math.PI),o=Math.sin(s)||1,l=[];for(let c=0;c<=t;c++){const u=c/t,d=s>1e-4?Math.sin((1-u)*s)/o:1-u,h=s>1e-4?Math.sin(u*s)/o:u,f=1+a*Math.sin(Math.PI*u);l.push([(d*r[0]+h*e[0])*f,(d*r[1]+h*e[1])*f,(d*r[2]+h*e[2])*f])}return l}const Os=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),gr=(r,e,t)=>{const n=Os((t-r)/(e-r));return n*n*(3-2*n)},Hh=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Li=(r,e,t)=>r+(e-r)*t,bn=Math.PI/180,hi=(r,e)=>getComputedStyle(document.documentElement).getPropertyValue(r).trim()||e,ga=r=>new wt(r),va=`
  uniform vec2 uRes; uniform vec4 uView; uniform vec2 uCenter; uniform float uR; uniform float uMorph;
  uniform vec4 uMap; uniform vec2 uLat; uniform float uAlpha; uniform float uTime; uniform vec3 uSun;
  const float PI = 3.14159265;
  vec3 ll2v(vec2 ll) { return vec3(cos(ll.y) * sin(ll.x), sin(ll.y), cos(ll.y) * cos(ll.x)); }
  vec3 rotv(vec3 v) {
    float x = v.x * uView.x - v.z * uView.y; float z1 = v.x * uView.y + v.z * uView.x;
    return vec3(x, v.y * uView.z - z1 * uView.w, v.y * uView.w + z1 * uView.z);
  }
  vec2 sphereXY(vec3 q) { return uCenter + uR * vec2(q.x, -q.y); }
  vec2 flatXY(vec2 ll) {
    float lon = ll.x / PI * 180.0, lat = ll.y / PI * 180.0;
    return vec2(uMap.x + (lon + 180.0) / 360.0 * uMap.z, uMap.y + (uLat.x - lat) / (uLat.x - uLat.y) * uMap.w);
  }
  vec4 clipOf(vec2 p) { return vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0); }
  vec3 slerpV(vec3 A, vec3 B, float t) {
    float ang = acos(clamp(dot(A, B), -1.0, 1.0)); float sa = sin(ang);
    if (sa < 1e-4) return mix(A, B, t);
    return (sin((1.0 - t) * ang) * A + sin(t * ang) * B) / sa;
  }
  vec2 routeXY(vec2 a, vec2 b, float t, out float vis) {
    vec3 A = ll2v(a), B = ll2v(b);
    float ang = acos(clamp(dot(A, B), -1.0, 1.0));
    float r = 1.0 + (0.06 + 0.32 * ang / PI) * sin(PI * t);
    vec3 q = rotv(slerpV(A, B, t) * r);
    vis = (q.z > 0.0 || dot(q.xy, q.xy) > 1.0) ? 1.0 : 0.1;
    vec2 FA = flatXY(a), FB = flatXY(b);
    vec2 mid = (FA + FB) * 0.5 - vec2(0.0, length(FB - FA) * 0.28);
    float u = 1.0 - t;
    vec2 fp = u * u * FA + 2.0 * u * t * mid + t * t * FB;
    vis = mix(vis, 1.0, uMorph);
    return mix(sphereXY(q), fp, uMorph);
  }
`;function nM(r,e,t={}){const n=t.story;let i;try{i=new QS({canvas:r,alpha:!0,antialias:!0,premultipliedAlpha:!1})}catch{return null}const s=Ju(),a=e.querySelector(".hero__inner"),o=e.querySelector("[data-stage]");s||e.classList.add("is-scene"),i.setClearColor(0,0);const l=ga(hi("--accent-amber","#FFB224")),c=ga(hi("--accent-amber-hot","#FFC757")),u=ga(hi("--color-muted","#9A958C")),d=ga(hi("--color-ash","#4A4F57")),h=ga(hi("--color-bg","#0B0C0E")),f=new U_,v=new uf,_={uRes:{value:new Tt(1,1)},uView:{value:new qt(1,0,1,0)},uCenter:{value:new Tt},uR:{value:200},uMorph:{value:0},uMap:{value:new qt(0,0,1,1)},uLat:{value:new Tt(Da,_l)},uAlpha:{value:0},uTime:{value:0},uSun:{value:new se(0,0,1)},uSunView:{value:new se(0,0,1)},uAtm:{value:1},uDpr:{value:1},uSize0:{value:2},uSize1:{value:1.5},cAmber:{value:l},cHot:{value:c},cMuted:{value:u},cAsh:{value:d},cBg:{value:h}},p=(B,Z,re=!1)=>new Ur({uniforms:_,vertexShader:B,fragmentShader:Z,transparent:!0,depthTest:!1,depthWrite:!1,blending:re?zc:Vs}),m=(B,Z)=>{B.frustumCulled=!1,B.renderOrder=Z,f.add(B)};{const B=new Vn;B.setAttribute("position",new Vt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),m(new Nr(B,p(`
      void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,`
      ${va}
      uniform vec3 uSunView; uniform float uAtm; uniform float uDpr; uniform vec3 cAmber; uniform vec3 cHot; uniform vec3 cBg;
      void main() {
        vec2 px = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;
        vec2 d = (px - uCenter) / uR; d.y = -d.y;
        float r = length(d);
        float a = uAlpha * uAtm;
        if (r < 1.0) {
          vec3 n = vec3(d, sqrt(1.0 - r * r));
          float day = smoothstep(-0.15, 0.35, dot(n, uSunView));
          vec3 base = mix(cBg * 0.9, vec3(0.105, 0.11, 0.125), day);
          float fres = pow(1.0 - n.z, 3.0);
          vec3 c = base + cAmber * fres * (0.15 + 0.85 * day) * 0.75;
          float aa = smoothstep(1.0, 0.985, r);
          gl_FragColor = vec4(c, a * aa + a * (1.0 - aa) * 0.6);
        } else {
          float glow = exp(-(r - 1.0) * 10.0);
          float side = 0.25 + 0.75 * max(dot(normalize(d), normalize(uSunView.xy + 1e-4)), 0.0);
          gl_FragColor = vec4(mix(cAmber, cHot, glow), glow * 0.42 * side * a);
        }
      }
    `)),0)}{const B=Bc.length,Z=new Float32Array(B*2),re=new Float32Array(B),ae=new Float32Array(B);Bc.forEach(([C,L],H)=>{Z[H*2]=C*bn,Z[H*2+1]=L*bn,re[H]=L<=Da&&L>=_l?1:0,ae[H]=Math.random()});const fe=new Vn;fe.setAttribute("position",new Vt(new Float32Array(B*3),3)),fe.setAttribute("aLL",new Vt(Z,2)),fe.setAttribute("aIn",new Vt(re,1)),fe.setAttribute("aSeed",new Vt(ae,1)),m(new Mc(fe,p(`
      ${va}
      uniform float uDpr; uniform float uSize0; uniform float uSize1;
      attribute vec2 aLL; attribute float aIn; attribute float aSeed;
      varying float vA; varying float vNight;
      void main() {
        vec3 w = ll2v(aLL); vec3 q = rotv(w);
        float a = q.z > 0.0 ? 0.18 + 0.62 * q.z : 0.0;
        a = aIn > 0.5 ? mix(a, 0.9, uMorph) : a * (1.0 - uMorph);
        float night = smoothstep(0.05, -0.3, dot(w, uSun)) * step(0.62, aSeed) * (1.0 - uMorph);
        vNight = night * (0.75 + 0.25 * sin(uTime * 2.0 + aSeed * 40.0));
        vA = a * uAlpha;
        gl_Position = clipOf(mix(sphereXY(q), flatXY(aLL), uMorph));
        gl_PointSize = mix(uSize0, uSize1, uMorph) * (1.0 + night * 0.7) * uDpr;
      }
    `,`
      uniform vec3 cMuted; uniform vec3 cAsh; uniform vec3 cHot; uniform float uMorph;
      varying float vA; varying float vNight;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (vA < 0.01) discard;
        vec3 c = mix(mix(cMuted, cAsh, smoothstep(0.6, 1.0, uMorph)), cHot, vNight);
        float edge = mix(1.0, smoothstep(0.5, 0.15, d), vNight);
        gl_FragColor = vec4(c, vA * edge * (1.0 + vNight * 0.4));
      }
    `)),1)}const S=wn.find(B=>B.id==="fra")??wn[0],A=wn.filter(B=>B!==S),M=48;{const B=A.length*M*2,Z=new Float32Array(B*2),re=new Float32Array(B*2),ae=new Float32Array(B),fe=new Float32Array(B),C=new Float32Array(B);let L=0;A.forEach(Ne=>{const Le=Math.random(),We=.18+Math.random()*.14;for(let ze=0;ze<M;ze++)for(const Ge of[ze,ze+1])Z[L*2]=S.lon*bn,Z[L*2+1]=S.lat*bn,re[L*2]=Ne.lon*bn,re[L*2+1]=Ne.lat*bn,ae[L]=Ge/M,fe[L]=Le,C[L]=We,L++});const H=new Vn;H.setAttribute("position",new Vt(new Float32Array(B*3),3)),H.setAttribute("aA",new Vt(Z,2)),H.setAttribute("aB",new Vt(re,2)),H.setAttribute("aT",new Vt(ae,1)),H.setAttribute("aPh",new Vt(fe,1)),H.setAttribute("aSp",new Vt(C,1)),m(new $_(H,p(`
      ${va}
      attribute vec2 aA; attribute vec2 aB; attribute float aT; attribute float aPh; attribute float aSp;
      varying float vVis; varying float vT; varying float vHead;
      void main() {
        float vis; vec2 p = routeXY(aA, aB, aT, vis);
        vVis = vis; vT = aT;
        vHead = fract(uTime * aSp + aPh);
        gl_Position = clipOf(p);
      }
    `,`
      uniform float uAlpha; uniform float uMorph; uniform vec3 cAmber; uniform vec3 cHot;
      varying float vVis; varying float vT; varying float vHead;
      void main() {
        float d = vHead - vT;
        float d2 = fract(vHead + 0.5) - vT;
        float trail = (d > 0.0 && d < 0.12 ? pow(1.0 - d / 0.12, 2.0) : 0.0) + (d2 > 0.0 && d2 < 0.12 ? pow(1.0 - d2 / 0.12, 2.0) * 0.7 : 0.0);
        trail *= (1.0 - uMorph * 0.7);
        vec3 c = mix(cAmber, cHot, trail);
        gl_FragColor = vec4(c, vVis * uAlpha * (0.5 + trail * 0.9));
      }
    `,!0)),2);const k=A.length*2,ie=new Float32Array(k*2),we=new Float32Array(k*2),xe=new Float32Array(k),Re=new Float32Array(k);A.forEach((Ne,Le)=>{for(let We=0;We<2;We++){const ze=Le*2+We,Ge=Le*M*2;ie[ze*2]=Z[Ge*2],ie[ze*2+1]=Z[Ge*2+1],we[ze*2]=re[Ge*2],we[ze*2+1]=re[Ge*2+1],xe[ze]=fe[Ge]+We*.5,Re[ze]=C[Ge]}});const Ae=new Vn;Ae.setAttribute("position",new Vt(new Float32Array(k*3),3)),Ae.setAttribute("aA",new Vt(ie,2)),Ae.setAttribute("aB",new Vt(we,2)),Ae.setAttribute("aPh",new Vt(xe,1)),Ae.setAttribute("aSp",new Vt(Re,1)),m(new Mc(Ae,p(`
      ${va}
      uniform float uDpr;
      attribute vec2 aA; attribute vec2 aB; attribute float aPh; attribute float aSp;
      varying float vVis;
      void main() {
        float t = fract(uTime * aSp + aPh);
        float vis; vec2 p = routeXY(aA, aB, t, vis);
        vVis = vis * smoothstep(0.0, 0.05, t) * smoothstep(1.0, 0.95, t) * (1.0 - uMorph * 0.7);
        gl_Position = clipOf(p);
        gl_PointSize = 14.0 * uDpr;
      }
    `,`
      uniform float uAlpha; uniform vec3 cHot;
      varying float vVis;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float g = exp(-d * d * 60.0) + exp(-d * d * 12.0) * 0.35;
        gl_FragColor = vec4(cHot, g * vVis * uAlpha);
      }
    `,!0)),3)}{const B=wn.length,Z=new Float32Array(B*2),re=new Float32Array(B);wn.forEach((fe,C)=>{Z[C*2]=fe.lon*bn,Z[C*2+1]=fe.lat*bn,re[C]=fe===S?1:0});const ae=new Vn;ae.setAttribute("position",new Vt(new Float32Array(B*3),3)),ae.setAttribute("aLL",new Vt(Z,2)),ae.setAttribute("aHub",new Vt(re,1)),m(new Mc(ae,p(`
      ${va}
      uniform float uDpr;
      attribute vec2 aLL; attribute float aHub;
      varying float vA; varying float vHub;
      void main() {
        vec3 q = rotv(ll2v(aLL));
        float a = q.z > 0.0 ? 0.35 + 0.65 * q.z : 0.0;
        vA = mix(a, 1.0, uMorph) * uAlpha; vHub = aHub;
        gl_Position = clipOf(mix(sphereXY(q), flatXY(aLL), uMorph));
        gl_PointSize = (aHub > 0.5 ? 40.0 : 9.0) * uDpr;
      }
    `,`
      uniform vec3 cAmber; uniform float uTime;
      varying float vA; varying float vHub;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float dia = abs(c.x) + abs(c.y);
        float s = vHub > 0.5 ? 0.13 : 0.42;
        float core = smoothstep(s, s - 0.06, dia);
        float halo = vHub > 0.5 ? exp(-dot(c, c) * 22.0) * (0.35 + 0.1 * sin(uTime * 3.0)) : 0.0;
        float ring = vHub > 0.5 ? smoothstep(0.02, 0.0, abs(length(c) - fract(uTime * 0.7) * 0.5)) * (1.0 - fract(uTime * 0.7)) * 0.6 : 0.0;
        float a = max(core, halo + ring);
        if (a < 0.01 || vA < 0.01) discard;
        gl_FragColor = vec4(cAmber, a * vA);
      }
    `)),4)}const b=()=>{const B=new Date,Z=B.getUTCHours()+B.getUTCMinutes()/60,re=Math.floor((Date.UTC(B.getUTCFullYear(),B.getUTCMonth(),B.getUTCDate())-Date.UTC(B.getUTCFullYear(),0,0))/864e5),ae=(12-Z)*15,C=23.44*Math.sin(2*Math.PI*(re-81)/365)*bn,L=ae*bn;return new se(Math.cos(C)*Math.sin(L),Math.sin(C),Math.cos(C)*Math.cos(L))};_.uSun.value.copy(b());let T=0,g=0,E=0,I=0,R=200,O=!1,F=-20,q=22,D=0,V=1,$=!1,G=1/0,ne=null,K=null,P=null,ue=0,be=0,Fe=0,J=!0;const ge=performance.now();let ye={lon:F,lat:q};const de={cx:0,cy:0,R:1,cL:1,sL:0,cT:1,sT:0,alpha:0,un:0},pe=t.clickAttacks?document.createElement("canvas"):null,j=(pe==null?void 0:pe.getContext("2d"))??null;pe&&(pe.className="hero__flow hero__globe hero__fx",pe.setAttribute("aria-hidden","true"),r.after(pe));const tt=hi("--accent-coral","#FF6B5A"),Ie=hi("--accent-teal","#3DD6C4"),Ke=hi("--accent-amber-hot","#FFC757"),Oe=hi("--color-muted","#9A958C"),Be=hi("--color-bg","#0B0C0E"),it=hi("--color-text","#F2EFE9"),at=hi("--font-mono","ui-monospace, monospace"),te=wn.map(B=>eM(B.lon,B.lat));let Qe=[],Ft=[],yt=[];const Je=[];let Et=null,Gt=1204,z=0;const rt=B=>{const Z=B[0]*de.cL-B[2]*de.sL,re=B[0]*de.sL+B[2]*de.cL;return[Z,B[1]*de.cT-re*de.sT,B[1]*de.sT+re*de.cT]},ot=B=>{const Z=B[1]*de.cT+B[2]*de.sT,re=-B[1]*de.sT+B[2]*de.cT;return[B[0]*de.cL+re*de.sL,Z,-B[0]*de.sL+re*de.cL]},Ye=B=>[de.cx+de.R*B[0],de.cy-de.R*B[1]],Se=B=>B[2]>0||B[0]*B[0]+B[1]*B[1]>1;function pt(B,Z){if(!j||D>.3)return;const re=(B-de.cx)/de.R,ae=-(Z-de.cy)/de.R,fe=re*re+ae*ae;if(z++,yt.push({x:B,y:Z,t0:performance.now()}),fe<.98){const C=ot([re,ae,Math.sqrt(1-fe)]);let L=0,H=-2;te.forEach((k,ie)=>{const we=C[0]*k[0]+C[1]*k[1]+C[2]*k[2];we>H&&(H=we,L=ie)}),Qe.push({pts:tM(C,te[L],30,.22,.05),from:null,pop:L,t:0,speed:.75})}else{let C=-1,L=1/0;if(te.forEach((H,k)=>{const ie=rt(H);if(ie[2]<.15)return;const we=Ye(ie),xe=Math.hypot(we[0]-B,we[1]-Z);xe<L&&(L=xe,C=k)}),C<0)return;Qe.push({pts:null,from:[B,Z],pop:C,t:0,speed:Os(420/Math.max(L,1),.45,1.1)})}ve()}function Pe(B,Z){if(!j||!pe)return;j.clearRect(0,0,T,g);const re=de.alpha*(1-de.un);j.lineCap="round",Qe=Qe.filter(C=>{C.t=Math.min(1,C.t+C.speed*Z);const L=Ye(rt(te[C.pop])),H=xe=>{if(C.pts){const We=xe*(C.pts.length-1),ze=Math.floor(We),Ge=We-ze,ht=C.pts[ze],Dt=C.pts[Math.min(ze+1,C.pts.length-1)],bt=rt([Li(ht[0],Dt[0],Ge),Li(ht[1],Dt[1],Ge),Li(ht[2],Dt[2],Ge)]);return{p:Ye(bt),v:Se(bt)}}const Re=C.from,Ae=(Re[0]+L[0])/2,Ne=Math.min(Re[1],L[1])-Math.hypot(L[0]-Re[0],L[1]-Re[1])*.25,Le=1-xe;return{p:[Le*Le*Re[0]+2*Le*xe*Ae+xe*xe*L[0],Le*Le*Re[1]+2*Le*xe*Ne+xe*xe*L[1]],v:!0}},k=1-Math.pow(1-C.t,1.6),ie=H(k),we=H(Math.max(0,k-.22));if(ie.v&&re>.02){const xe=j.createLinearGradient(we.p[0],we.p[1],ie.p[0],ie.p[1]);xe.addColorStop(0,ko(tt,0)),xe.addColorStop(1,ko(tt,.95*re)),j.strokeStyle=xe,j.lineWidth=2.6,j.beginPath();for(let Ae=0;Ae<=10;Ae++){const Ne=H(Math.max(0,k-.22)+(k-Math.max(0,k-.22))*(Ae/10)).p;Ae?j.lineTo(Ne[0],Ne[1]):j.moveTo(Ne[0],Ne[1])}j.stroke(),j.globalCompositeOperation="lighter";const Re=j.createRadialGradient(ie.p[0],ie.p[1],0,ie.p[0],ie.p[1],16);Re.addColorStop(0,ko(tt,.6*re)),Re.addColorStop(1,ko(tt,0)),j.fillStyle=Re,j.fillRect(ie.p[0]-16,ie.p[1]-16,32,32),j.globalCompositeOperation="source-over",j.globalAlpha=re,j.fillStyle=tt,j.beginPath(),j.arc(ie.p[0],ie.p[1],3,0,Math.PI*2),j.fill(),j.globalAlpha=1}if(C.t>=1){if(rt(te[C.pop])[2]>0){const Re=H(.9).p,Ae=L[0]-Re[0],Ne=L[1]-Re[1],Le=Math.atan2(-Ne,-Ae);for(let We=0;We<12;We++){const ze=Le+jr(-1.2,1.2),Ge=jr(40,120);Ft.push({x:L[0],y:L[1],vx:Math.cos(ze)*Ge,vy:Math.sin(ze)*Ge,t0:B})}}return Je.push({pop:C.pop,t0:B}),Et={pop:C.pop,t0:B},Gt++,!1}return!0}),yt=yt.filter(C=>{const L=(B-C.t0)/500;return L>=1?!1:(j.globalAlpha=(1-L)*.8,j.strokeStyle=tt,j.lineWidth=1.2,j.beginPath(),j.arc(C.x,C.y,4+L*22,0,Math.PI*2),j.stroke(),j.globalAlpha=1,!0)}),j.globalCompositeOperation="lighter",Ft=Ft.filter(C=>{const L=(B-C.t0)/750;if(L>=1)return!1;const H=1-Math.pow(1-L,2);return j.globalAlpha=(1-L)*re,j.fillStyle=L<.25?Ke:tt,j.fillRect(C.x+C.vx*H*.6-1.3,C.y+C.vy*H*.6-1.3,2.6,2.6),!0}),j.globalCompositeOperation="source-over";for(let C=Je.length-1;C>=0;C--){const L=Je[C],H=(B-L.t0)/950;if(H>=1){Je.splice(C,1);continue}const k=rt(te[L.pop]);if(k[2]<=0)continue;const ie=Ye(k),we=6+H*20;j.globalAlpha=(1-H)*.95*re,j.strokeStyle=Ie,j.lineWidth=1.5,j.beginPath();for(let xe=0;xe<=6;xe++){const Re=xe/6*Math.PI*2+Math.PI/6,Ae=ie[0]+Math.cos(Re)*we,Ne=ie[1]+Math.sin(Re)*we;xe?j.lineTo(Ae,Ne):j.moveTo(Ae,Ne)}j.stroke(),j.globalAlpha=1}if(Et&&B-Et.t0<1600){const C=rt(te[Et.pop]);if(C[2]>.05){const L=Ye(C);j.globalAlpha=re*(1-gr(1200,1600,B-Et.t0)),qe(L[0]+14,L[1]-18,`Blocked at ${wn[Et.pop].city}`,Ie),j.globalAlpha=1}}const ae=de.cy+de.R+40,fe=re*(1-gr(0,.12,D));if(!O&&ae<g-12&&fe>.02){const C=z?`${Gt.toLocaleString("en-US")} attacks stopped at the edge`:"Click anywhere to launch an attack";j.font=`500 12px ${at}`,j.textBaseline="middle",j.textAlign="left";const L=j.measureText(C).width,H=de.cx-(L+16)/2;j.globalAlpha=fe*(z?1:.5+.5*Math.abs(Math.sin(B/500))),j.fillStyle=tt,j.beginPath(),j.arc(H+3,ae,3,0,Math.PI*2),j.fill(),j.globalAlpha=fe*.9,j.fillStyle=Oe,j.fillText(C,H+16,ae+.5),j.globalAlpha=1}}function qe(B,Z,re,ae){if(!j)return;const fe=j.globalAlpha;j.font=`500 11px ${at}`,j.textBaseline="middle",j.textAlign="left";const C=j.measureText(re).width+14;B+C>T-8&&(B=T-8-C),j.globalAlpha=.92*fe,j.fillStyle=Be,j.beginPath(),j.roundRect(B,Z-10,C,20,6),j.fill(),j.globalAlpha=.5*fe,j.strokeStyle=ae,j.lineWidth=1,j.stroke(),j.globalAlpha=fe,j.fillStyle=it,j.fillText(re,B+7,Z+.5)}function w(){const B=r.getBoundingClientRect();if(!B.width)return;const Z=Math.min(2,window.devicePixelRatio||1);T=B.width,g=B.height,i.setPixelRatio(Z),i.setSize(T,g,!1),pe&&j&&(pe.width=Math.round(T*Z),pe.height=Math.round(g*Z),j.setTransform(Z,0,0,Z,0,0)),_.uRes.value.set(T,g),_.uDpr.value=Z,O=T<1024;const re=s?a.getBoundingClientRect().top-B.top:parseFloat(getComputedStyle(a).top)||0;if(O)R=Math.min(T*.62,340),E=T-R*.42,I=re+R*.35;else{const ae=a.getBoundingClientRect(),fe=Math.max(ae.left-B.left+ae.width*.52,T/2),C=Math.min(T-24,ae.right-B.left+140);R=Math.min((C-fe)*.46,g*.34,300),E=(fe+C)/2+20,I=re+Math.min(a.offsetHeight*.46,R+40)}X(),ve()}const y=()=>{const B=document.querySelector("[data-map]"),Z=B==null?void 0:B.getBoundingClientRect();return Z&&Z.width>0&&Z.height>0?Z:null};function X(){var L;if(s){D=0,V=1,$=!1;return}const B=((L=t.offset)==null?void 0:L.call(t))??0,Z=window.scrollY,re=window.innerHeight,ae=Math.max(0,Z-B),fe=Os(ae/(re*.42));a.style.setProperty("--cut",`${(a.offsetHeight+160-ae*1.7).toFixed(1)}px`),a.style.setProperty("--k",fe.toFixed(4)),a.style.setProperty("--ks",(1-(1-fe)*(1-fe)).toFixed(4)),a.classList.toggle("is-gone",fe>=1),a.classList.toggle("is-fading",fe>.15),ne=T>=768?y():null;const C=o?o.getBoundingClientRect().top+Z:1/0;if(ne){const H=re*.04+B,k=Math.max(H+re*.55,ne.top+Z+ne.height/2-re*.5);G=k,D=Os((Z-H)/(k-H));const ie=gr(.88,1,D);es.v=ie,V=1-ie,$=D>=1}else T>=768&&Z>=G?(D=1,es.v=1,V=0,$=!0):(D=0,es.v=1,V=1-gr(0,re*.6,ae),$=V<=0,T>=768&&Z>0&&Z<C&&La.toTraffic());D<=0?K=null:K||(K={...ye}),La.on=!$&&Z<C+re,r.classList.toggle("is-off",$),pe==null||pe.classList.toggle("is-off",$),e.classList.toggle("is-armed",!!pe&&D<.3&&!$)}function me(B){const Z=s?1:Math.min(1,(B-ge)/1800),re=1-Math.pow(1-Z,3),ae=Hh(gr(0,.4,D)),fe=gr(.22,.96,D),C=ne?Hh(gr(.2,.6,D)):0;let L=F,H=q,k=1,ie=0;if(n&&n.w>0&&(L=F+jS(n.lon-F)*n.w,H=Li(q,n.lat,n.w),k=Li(1,n.zoom,n.w),ie=n.dx*n.w),K||(ye={lon:L,lat:H}),K){const ht=((10-K.lon)%360+540)%360-180;L=K.lon+ht*ae,H=Li(K.lat,0,ae)}const we=Math.cos(L*bn),xe=Math.sin(L*bn),Re=Math.cos(H*bn),Ae=Math.sin(H*bn);_.uView.value.set(we,xe,Re,Ae);const Ne=_.uSun.value,Le=Ne.x*we-Ne.z*xe,We=Ne.x*xe+Ne.z*we;_.uSunView.value.set(Le,Ne.y*Re-We*Ae,Ne.y*Ae+We*Re);const ze=R*(.86+.14*re)*Li(k,1,C)*(ne?Li(1,ne.height*.62/R,C):1),Ge=E+ie*(1-C);_.uR.value=ze,_.uCenter.value.set(ne?Li(Ge,ne.left+ne.width/2,C):Ge,ne?Li(I,Math.min(ne.top+ne.height/2,g*.58),C):I),Object.assign(de,{cx:_.uCenter.value.x,cy:_.uCenter.value.y,R:ze,cL:we,sL:xe,cT:Re,sT:Ae,un:fe,alpha:V*re*(O?.85:1)}),_.uMorph.value=fe,ne&&_.uMap.value.set(ne.left,ne.top,ne.width,ne.height),_.uAtm.value=1-gr(.24,.5,D),_.uAlpha.value=V*re*(O?.85:1),_.uSize0.value=Math.max(1.6,ze/130),_.uSize1.value=ne?Math.max(1,ne.width/480):_.uSize0.value,_.uTime.value=s?3:(B-ge)/1e3,i.render(f,v)}function he(B){if(be=0,!J)return;if(X(),$){i.clear(),j==null||j.clearRect(0,0,T,g);return}const Z=Math.min(.05,(B-(Fe||B))/1e3);Fe=B,!P&&D<=0&&(ue*=Math.pow(.04,Z),F+=(7+ue)*Z),me(B),Pe(B,Z),be=requestAnimationFrame(he)}function ve(){if(s){me(performance.now());return}!be&&J&&T&&(Fe=0,be=requestAnimationFrame(he))}const Me=B=>{const Z=r.getBoundingClientRect(),re=B.clientX-Z.left,ae=B.clientY-Z.top;if(Y=null,!(B.target.closest('a, button, input, [role="tab"], .stage')||D>.02)){if(O){Y={x:re,y:ae,t:performance.now()};return}Y={x:re,y:ae,t:performance.now()},!(Math.hypot(re-de.cx,ae-de.cy)>de.R*1.05)&&(P={x:re,y:ae,lon:F,lat:q},ue=0)}};let Y=null;const ce=B=>{if(!pe||B.target.closest('a, button, input, select, textarea, [role="tab"], .stage, .nav'))return;const Z=r.getBoundingClientRect(),re=B.clientX-Z.left,ae=B.clientY-Z.top;Y&&(Math.hypot(re-Y.x,ae-Y.y)>6||performance.now()-Y.t>400)||pt(re,ae)},_e=B=>{const Z=r.getBoundingClientRect(),re=B.clientX-Z.left,ae=B.clientY-Z.top;if(e.classList.toggle("is-grab",B.pointerType==="mouse"&&Math.hypot(re-de.cx,ae-de.cy)<de.R*1.05&&D<.02&&!O&&!B.target.closest(".stage")),!P)return;const fe=P.lon-(re-P.x)/de.R*60;ue=(fe-F)/.016*.15,F=fe,q=Os(P.lat+(ae-P.y)/de.R*50,-10,45)},N=()=>{P=null},le=()=>{X(),$||ve()},oe=new ResizeObserver(w);return oe.observe(r),w(),s||(e.addEventListener("pointerdown",Me),e.addEventListener("pointermove",_e),window.addEventListener("pointerup",N),window.addEventListener("scroll",le,{passive:!0}),pe&&e.addEventListener("click",ce)),()=>{J=!1,cancelAnimationFrame(be),oe.disconnect(),e.removeEventListener("pointerdown",Me),e.removeEventListener("pointermove",_e),window.removeEventListener("pointerup",N),window.removeEventListener("scroll",le),e.removeEventListener("click",ce),pe==null||pe.remove(),i.dispose()}}const iM=r=>(r%360+540)%360-180;function rM(r,e,t,n=.32,i=.06){const s=Math.acos(Math.max(-1,Math.min(1,r[0]*e[0]+r[1]*e[1]+r[2]*e[2]))),a=i+n*(s/Math.PI),o=Math.sin(s)||1,l=[];for(let c=0;c<=t;c++){const u=c/t,d=s?Math.sin((1-u)*s)/o:1-u,h=s?Math.sin(u*s)/o:u,f=1+a*Math.sin(Math.PI*u);l.push([(d*r[0]+h*e[0])*f,(d*r[1]+h*e[1])*f,(d*r[2]+h*e[2])*f])}return l}const Bs=Math.PI/180,ji=(r,e)=>getComputedStyle(document.documentElement).getPropertyValue(r).trim()||e,Kr=(r,e=0,t=1)=>Math.max(e,Math.min(t,r)),vr=(r,e,t)=>{const n=Kr((t-r)/(e-r));return n*n*(3-2*n)},Vh=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Wt=(r,e,t)=>r+(e-r)*t,Wh=(r,e)=>{const t=e*Bs,n=r*Bs;return[Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n)]};function sM(r,e,t={}){const n=t.mode??"base",i=t.story,s=r.getContext("2d"),a=ji("--accent-amber","#FFB224"),o=ji("--accent-amber-hot","#FFC757"),l=ji("--accent-teal","#3DD6C4"),c=ji("--color-bg","#0B0C0E"),u=ji("--color-muted","#9A958C"),d=ji("--color-ash","#4A4F57"),h=ji("--color-text","#F2EFE9"),f=ji("--accent-coral","#FF6B5A"),v=ji("--font-mono","ui-monospace, monospace"),_=Ju(),p=e.querySelector(".hero__inner"),m=e.querySelector("[data-stage]");_||e.classList.add("is-scene");const S=Bc.map(([C,L])=>({p:Wh(C,L),lon:C,lat:L,inMap:L<=Da&&L>=_l})),A=wn.find(C=>C.id==="fra")??wn[0],M=wn.map(C=>Wh(C.lon,C.lat)),b=wn.indexOf(A),T=40,g=wn.map((C,L)=>({pop:C,i:L})).filter(C=>C.i!==b).map(({pop:C,i:L})=>{const H=M[b],k=M[L],ie=Math.acos(Kr(H[0]*k[0]+H[1]*k[1]+H[2]*k[2],-1,1)),we=.06+.32*(ie/Math.PI),xe=[];for(let Re=0;Re<=T;Re++){const Ae=Re/T,Ne=Math.sin(ie)||1,Le=Math.sin((1-Ae)*ie)/Ne,We=Math.sin(Ae*ie)/Ne,ze=1+we*Math.sin(Math.PI*Ae);xe.push([(Le*H[0]+We*k[0])*ze,(Le*H[1]+We*k[1])*ze,(Le*H[2]+We*k[2])*ze])}return{pop:C,i:L,pts:xe}});let E=0,I=0,R=1,O=0,F=0,q=200,D=!1,V=-20,$=22,G=7,ne=null,K=0,P=null,ue=[],be=[],Fe=0,J=0,ge=1,ye=!1,de=!1,pe=1/0,j=null,tt=0,Ie=0,Ke=0,Oe=0,Be=!0,it=null,at={lon:V,lat:$},te=[],Qe=[],Ft=2.2,yt=1204,Je=null;const Et=[],Gt=C=>{let L=0,H=-2;return M.forEach((k,ie)=>{const we=C[0]*k[0]+C[1]*k[1]+C[2]*k[2];we>H&&(H=we,L=ie)}),{i:L,ang:Math.acos(Kr(H,-1,1))}};function z(){const C=r.getBoundingClientRect();if(!C.width)return;R=Math.min(2,window.devicePixelRatio||1),E=C.width,I=C.height,r.width=Math.round(E*R),r.height=Math.round(I*R),s.setTransform(R,0,0,R,0,0),D=E<1024;const L=_?p.getBoundingClientRect().top-C.top:parseFloat(getComputedStyle(p).top)||0;if(D)q=Math.min(E*.62,340),O=E-q*.42,F=L+q*.35;else{const H=p.getBoundingClientRect(),k=Math.max(H.left-C.left+H.width*.52,E/2),ie=Math.min(E-24,H.right-C.left+140);q=Math.min((ie-k)*.46,I*.34,300),O=(k+ie)/2+20,F=L+Math.min(p.offsetHeight*.46,q+40)}_?me(performance.now()):(X(),_e())}let rt=1,ot=0,Ye=1,Se=0;const pt=(C,L)=>{rt=Math.cos(C*Bs),ot=Math.sin(C*Bs),Ye=Math.cos(L*Bs),Se=Math.sin(L*Bs)},Pe=C=>{const L=C[0]*rt-C[2]*ot,H=C[0]*ot+C[2]*rt;return[L,C[1]*Ye-H*Se,C[1]*Se+H*Ye]},qe=(C,L)=>j?[j.left+(C+180)/360*j.width,j.top+(Da-L)/(Da-_l)*j.height]:[O,F],w=(C,L,H)=>{const k=qe(C.lon,C.lat),ie=qe(L.lon,L.lat),we=(k[0]+ie[0])/2,xe=(k[1]+ie[1])/2-Math.hypot(ie[0]-k[0],ie[1]-k[1])*.28,Re=1-H;return[Re*Re*k[0]+2*Re*H*we+H*H*ie[0],Re*Re*k[1]+2*Re*H*xe+H*H*ie[1]]},y=()=>{const C=document.querySelector("[data-map]");if(!C)return null;const L=C.getBoundingClientRect();return L.width>0&&L.height>0?L:null};function X(){var xe;if(_)return;const C=((xe=t.offset)==null?void 0:xe.call(t))??0,L=window.scrollY,H=window.innerHeight,k=Math.max(0,L-C);Fe=Kr(k/(H*.42));const ie=p.offsetHeight+160-k*1.7;p.style.setProperty("--cut",`${ie.toFixed(1)}px`),p.style.setProperty("--k",Fe.toFixed(4)),p.style.setProperty("--ks",(1-(1-Fe)*(1-Fe)).toFixed(4)),p.classList.toggle("is-gone",Fe>=1),p.classList.toggle("is-fading",Fe>.15),j=E>=768?y():null;const we=m?m.getBoundingClientRect().top+L:1/0;if(j){const Re=H*.04+C,Ae=Math.max(Re+H*.55,j.top+L+j.height/2-H*.5);pe=Ae,J=Kr((L-Re)/(Ae-Re));const Ne=vr(.88,1,J);es.v=Ne,ge=1-Ne,ye=J>=1}else E>=768&&L>=pe?(J=1,es.v=1,ge=0,ye=!0):(J=0,es.v=1,ge=1-vr(0,H*.6,k),ye=ge<=0,E>=768&&L>0&&L<we&&La.toTraffic());J<=0?it=null:it||(it={...at}),La.on=!ye&&L<we+H,r.classList.toggle("is-off",ye)}function me(C){s.clearRect(0,0,E,I);const L=_?1:Math.min(1,(C-Ke)/1800),H=1-Math.pow(1-L,3),k=Vh(vr(0,.4,J)),ie=vr(.22,.96,J),we=j?Vh(vr(.2,.6,J)):0;let xe=V,Re=$,Ae=1,Ne=0;if(i&&i.w>0&&(xe=V+iM(i.lon-V)*i.w,Re=Wt($,i.lat,i.w),Ae=Wt(1,i.zoom,i.w),Ne=i.dx*i.w),it||(at={lon:xe,lat:Re}),it){let $e=((10-it.lon)%360+540)%360-180;xe=it.lon+$e*k,Re=Wt(it.lat,0,k)}pt(xe,Re);const Le=q*(.86+.14*H)*Wt(Ae,1,we)*(j?Wt(1,j.height*.62/q,we):1),We=O+Ne*(1-we),ze=j?Wt(We,j.left+j.width/2,we):We,Ge=j?Wt(F,Math.min(j.top+j.height/2,I*.58),we):F,ht=ge*(D?.85:1),Dt=$e=>[ze+Le*$e[0],Ge-Le*$e[1]],bt=(1-vr(.24,.5,J))*ht;if(bt>.01){s.save(),s.globalAlpha=bt;const $e=s.createRadialGradient(ze,Ge,Le*.9,ze,Ge,Le*1.35);$e.addColorStop(0,bi(a,.16)),$e.addColorStop(1,bi(a,0)),s.fillStyle=$e,s.beginPath(),s.arc(ze,Ge,Le*1.35,0,Math.PI*2),s.fill();const vt=s.createRadialGradient(ze-Le*.35,Ge-Le*.4,Le*.1,ze,Ge,Le);vt.addColorStop(0,"#15171B"),vt.addColorStop(1,c),s.fillStyle=vt,s.beginPath(),s.arc(ze,Ge,Le,0,Math.PI*2),s.fill();const lt=s.createLinearGradient(ze-Le,Ge+Le,ze+Le*.4,Ge-Le*.6);lt.addColorStop(0,bi(o,.55)),lt.addColorStop(.5,bi(a,.08)),lt.addColorStop(1,bi(a,0)),s.strokeStyle=lt,s.lineWidth=1.2,s.beginPath(),s.arc(ze,Ge,Le,0,Math.PI*2),s.stroke(),s.restore()}const je=Math.max(1.1,Le/170),gt=j?Math.max(.8,j.width/520):je,Lt=Wt(je,gt,ie);s.fillStyle=ie>.6?d:u;for(const $e of S){const vt=Pe($e.p);let lt=vt[2]>0?.18+.62*vt[2]:0;if(ie>0&&($e.inMap?lt=Wt(lt,.9,ie):lt*=1-ie),lt*=ht*H,lt<.02)continue;let[x,U]=Dt(vt);if(ie>0){const ee=qe($e.lon,$e.lat);x=Wt(x,ee[0],ie),U=Wt(U,ee[1],ie)}s.globalAlpha=lt,s.fillRect(x-Lt/2,U-Lt/2,Lt,Lt)}s.globalAlpha=1;const an=_?1:vr(.35,1,L),Bt=($e,vt)=>{const lt=vt*T,x=Math.floor(lt),U=Math.min(T,x+1),ee=lt-x,W=$e.pts[x],Q=$e.pts[U],Ee=Pe([Wt(W[0],Q[0],ee),Wt(W[1],Q[1],ee),Wt(W[2],Q[2],ee)]);let Ue=Ee[2]>0||Ee[0]*Ee[0]+Ee[1]*Ee[1]>1?1:.12,Te=Dt(Ee);if(ie>0){const Ce=w(A,$e.pop,vt);Te=[Wt(Te[0],Ce[0],ie),Wt(Te[1],Ce[1],ie)],Ue=Wt(Ue,1,ie)}return{p:Te,vis:Ue}};s.lineWidth=1.1,g.forEach($e=>{let vt=Bt($e,0);const lt=Math.round(T*an);for(let x=1;x<=lt;x++){const U=Bt($e,x/T),ee=Math.min(vt.vis,U.vis)*.42*ht;ee>.01&&(s.strokeStyle=a,s.globalAlpha=ee,s.beginPath(),s.moveTo(vt.p[0],vt.p[1]),s.lineTo(U.p[0],U.p[1]),s.stroke()),vt=U}}),s.globalAlpha=1,s.lineWidth=1.1,_||(ue=ue.filter($e=>{const vt=$e.back?1-$e.t:$e.t,lt=Bt(g[$e.arc],vt),x=Bt(g[$e.arc],Kr($e.back?vt+.06:vt-.06)),U=lt.vis*ht*(1-ie*.6);return U>.02&&(s.strokeStyle=o,s.globalAlpha=U*.5,s.lineWidth=1.6,s.lineCap="round",s.beginPath(),s.moveTo(x.p[0],x.p[1]),s.lineTo(lt.p[0],lt.p[1]),s.stroke(),s.globalAlpha=U,s.fillStyle=o,s.beginPath(),s.arc(lt.p[0],lt.p[1],1.7,0,Math.PI*2),s.fill()),$e.t>=1?(be.push({pop:$e.back?b:g[$e.arc].i,t0:C}),!1):!0}),s.globalAlpha=1);let It=null;wn.forEach(($e,vt)=>{const lt=Pe(M[vt]);let x=Dt(lt),U=lt[2]>0?.35+.65*lt[2]:0;if(ie>0){const W=qe($e.lon,$e.lat);x=[Wt(x[0],W[0],ie),Wt(x[1],W[1],ie)],U=Wt(U,1,ie)}if(U*=ht*H,U<.02)return;const ee=vt===b?5:3.2;if(vt===b){const W=s.createRadialGradient(x[0],x[1],0,x[0],x[1],26);W.addColorStop(0,bi(a,.35*U)),W.addColorStop(1,bi(a,0)),s.fillStyle=W,s.fillRect(x[0]-26,x[1]-26,52,52)}he(x[0],x[1],ee,a,U),P&&J<.02&&lt[2]>.15&&Math.hypot(P[0]-x[0],P[1]-x[1])<14&&(It={pop:$e,p:x})}),be=be.filter($e=>{const vt=(C-$e.t0)/1100;if(vt>=1)return!1;const lt=Pe(M[$e.pop]);if(lt[2]<=0&&ie<.5)return!0;let x=Dt(lt);if(ie>0){const U=qe(wn[$e.pop].lon,wn[$e.pop].lat);x=[Wt(x[0],U[0],ie),Wt(x[1],U[1],ie)]}return s.beginPath(),s.arc(x[0],x[1],3+vt*12,0,Math.PI*2),s.strokeStyle=$e.pop===b?l:a,s.globalAlpha=.7*(1-vt)*ht,s.lineWidth=1,s.stroke(),s.globalAlpha=1,!0});const fn=ht*H*(1-ie);if(fn>.02&&!_&&ve(C,fn,Dt,Le,ze,Ge),It){const $e=It;Y($e.p[0]+12,$e.p[1]-14,$e.pop===A?`${$e.pop.city} · hub`:`${$e.pop.city} · PoP`),r.style.cursor="pointer"}}function he(C,L,H,k,ie){s.globalAlpha=ie,s.fillStyle=k,s.beginPath(),s.moveTo(C,L-H),s.lineTo(C+H,L),s.lineTo(C,L+H),s.lineTo(C-H,L),s.closePath(),s.fill(),s.globalAlpha=1}function ve(C,L,H,k,ie,we){const xe=we+k+38,Re=Ae=>Ae[2]>0||Ae[0]*Ae[0]+Ae[1]*Ae[1]>1;if(n==="attacks"){te=te.filter(Ae=>{const Ne=Ae.t*(Ae.pts.length-1),Le=Math.floor(Ne),We=Ne-Le,ze=(je,gt)=>{const Lt=Ae.pts[Math.min(je,Ae.pts.length-1)],an=Ae.pts[Math.min(je+1,Ae.pts.length-1)];return[Wt(Lt[0],an[0],gt),Wt(Lt[1],an[1],gt),Wt(Lt[2],an[2],gt)]},Ge=Pe(ze(Le,We)),ht=Math.max(0,Ne-9),Dt=Math.floor(ht),bt=Pe(ze(Dt,ht-Dt));if(Re(Ge)){const je=H(Ge),gt=H(bt),Lt=s.createLinearGradient(gt[0],gt[1],je[0],je[1]);Lt.addColorStop(0,bi(f,0)),Lt.addColorStop(1,bi(f,.9*L)),s.strokeStyle=Lt,s.lineWidth=2.6,s.lineCap="round",s.beginPath(),s.moveTo(gt[0],gt[1]),s.lineTo(je[0],je[1]),s.stroke();const an=s.createRadialGradient(je[0],je[1],0,je[0],je[1],14);an.addColorStop(0,bi(f,.55*L)),an.addColorStop(1,bi(f,0)),s.fillStyle=an,s.fillRect(je[0]-14,je[1]-14,28,28),s.globalAlpha=L,s.fillStyle=f,s.beginPath(),s.arc(je[0],je[1],3,0,Math.PI*2),s.fill(),s.globalAlpha=1}if(Ae.t>=.985){const je=Pe(M[Ae.pop]);if(je[2]>0){const gt=H(je),Lt=H(Pe(ze(Math.floor((Ae.pts.length-1)*.8),0))),an=gt[0]-Lt[0],Bt=gt[1]-Lt[1],It=Math.hypot(an,Bt)||1;for(let fn=0;fn<9;fn++){const $e=Math.atan2(-Bt/It,-an/It)+jr(-1.1,1.1),vt=jr(30,90);Qe.push({x:gt[0],y:gt[1],vx:Math.cos($e)*vt,vy:Math.sin($e)*vt,t0:C})}}return Et.push({pop:Ae.pop,t0:C}),yt+=1,Je={pop:Ae.pop,t0:C},!1}return!0}),Qe=Qe.filter(Ae=>{const Ne=(C-Ae.t0)/700;if(Ne>=1)return!1;const Le=Ae.x+Ae.vx*Ne*.7,We=Ae.y+Ae.vy*Ne*.7;return s.globalAlpha=(1-Ne)*L,s.fillStyle=Ne<.3?o:f,s.fillRect(Le-1.2,We-1.2,2.4,2.4),!0});for(let Ae=Et.length-1;Ae>=0;Ae--){const Ne=Et[Ae],Le=(C-Ne.t0)/900;if(Le>=1){Et.splice(Ae,1);continue}const We=Pe(M[Ne.pop]);if(We[2]<=0)continue;const ze=H(We),Ge=5+Le*16;s.globalAlpha=(1-Le)*.9*L,s.strokeStyle=l,s.lineWidth=1.4,s.beginPath();for(let ht=0;ht<=6;ht++){const Dt=ht/6*Math.PI*2+Math.PI/6,bt=ze[0]+Math.cos(Dt)*Ge,je=ze[1]+Math.sin(Dt)*Ge;ht?s.lineTo(bt,je):s.moveTo(bt,je)}s.stroke()}if(s.globalAlpha=1,Je&&C-Je.t0<1500){const Ae=Pe(M[Je.pop]);if(Ae[2]>.1){const Ne=H(Ae);s.globalAlpha=L*(1-vr(1100,1500,C-Je.t0)),Y(Ne[0]+14,Ne[1]-16,`Blocked at ${wn[Je.pop].city}`,l,!0),s.globalAlpha=1}}Me(ie,xe,`${yt.toLocaleString("en-US")} attacks stopped at the edge today`,f,L)}}function Me(C,L,H,k,ie,we){if(D||L>I-12)return;s.font=`500 12px ${v}`,s.textBaseline="middle",s.textAlign="left";const xe=s.measureText(H).width,Re=C-(xe+16)/2;s.globalAlpha=ie*1,s.fillStyle=k,s.beginPath(),s.arc(Re+3,L,3,0,Math.PI*2),s.fill(),s.globalAlpha=ie*.9,s.fillStyle=u,s.fillText(H,Re+16,L+.5),s.globalAlpha=1}function Y(C,L,H,k=a,ie=!1,we="left"){const xe=ie?s.globalAlpha:1;s.font=`500 11px ${v}`,s.textBaseline="middle",s.textAlign="left";const Re=s.measureText(H).width+14;we==="right"&&(C-=Re),C+Re>E-8&&(C=E-8-Re),C<8&&(C=8),s.globalAlpha=.92*xe,s.fillStyle=c,s.beginPath(),s.roundRect(C,L-10,Re,20,6),s.fill(),s.globalAlpha=.45*xe,s.strokeStyle=k,s.lineWidth=1,s.stroke(),s.globalAlpha=xe,s.fillStyle=h,s.fillText(H,C+7,L+.5),s.globalAlpha=1}function ce(C){if(tt=0,!Be)return;if(X(),ye){de||(s.clearRect(0,0,E,I),de=!0);return}de=!1;const L=Math.min(.05,(C-(Ie||C))/1e3);Ie=C,!ne&&J<=0&&(K*=Math.pow(.04,L),V+=(G+K)*L);const H=n==="attacks"?3.5:6;if(J<.85&&C-Ke>1400)for(Oe+=L*(D?H/2:H);Oe>=1;)ue.push({arc:Math.floor(Math.random()*g.length),t:0,speed:jr(.35,.55),back:Math.random()<.35}),Oe-=1;if(n==="attacks"&&J<.6&&C-Ke>1800){if(Ft-=L,Ft<=0){Ft=jr(1.4,3);for(let k=0;k<30;k++){const ie=S[Math.floor(Math.random()*S.length)];if(Pe(ie.p)[2]<.35)continue;const xe=Gt(ie.p);if(!(xe.ang<.12)){te.push({pts:rM(ie.p,M[xe.i],28,.18,.03),pop:xe.i,t:0,speed:jr(.55,.8)});break}}}te.forEach(k=>{k.t=Math.min(1,k.t+k.speed*L)})}ue.forEach(k=>{k.t=Math.min(1,k.t+k.speed*L)}),r.style.cursor=ne?"grabbing":"",me(C),tt=requestAnimationFrame(ce)}function _e(){!tt&&Be&&!_&&E&&(Ie=0,tt=requestAnimationFrame(ce))}const N=C=>{const L=r.getBoundingClientRect();return[C.clientX-L.left,C.clientY-L.top]},le=C=>Math.hypot(C[0]-O,C[1]-F)<q*1.05,oe=C=>{var H;if(C.target.closest('a, button, input, [role="tab"], .stage')||J>.02||D)return;const L=N(C);le(L)&&(ne={x:L[0],y:L[1],lon:V,lat:$},K=0,(H=e.setPointerCapture)==null||H.call(e,C.pointerId))},B=C=>{const L=N(C);if(P=C.pointerType==="mouse"&&!C.target.closest(".stage")?L:null,e.classList.toggle("is-grab",!!P&&le(L)&&J<.02&&!D),!ne)return;const H=ne.lon-(L[0]-ne.x)/q*60;K=(H-V)/.016*.15,V=H,$=Kr(ne.lat+(L[1]-ne.y)/q*50,-10,45)},Z=()=>{ne=null},re=()=>{P=null,e.classList.remove("is-grab")},ae=()=>{X(),ye||_e()},fe=new ResizeObserver(()=>z());return fe.observe(r),Ke=performance.now(),z(),_?()=>{Be=!1,fe.disconnect()}:(e.addEventListener("pointerdown",oe),e.addEventListener("pointermove",B),window.addEventListener("pointerup",Z),e.addEventListener("pointerleave",re),window.addEventListener("scroll",ae,{passive:!0}),_e(),()=>{Be=!1,cancelAnimationFrame(tt),fe.disconnect(),e.removeEventListener("pointerdown",oe),e.removeEventListener("pointermove",B),window.removeEventListener("pointerup",Z),e.removeEventListener("pointerleave",re),window.removeEventListener("scroll",ae),es.v=1,La.on=!1})}function bi(r,e){const t=r.replace("#",""),n=parseInt(t.length===3?t.split("").map(i=>i+i).join(""):t,16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${e})`}function er(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function mp(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var li={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ya={duration:.5,overwrite:!1,delay:0},hf,Sn,Xt,vi=1e8,Ot=1/vi,Cu=Math.PI*2,aM=Cu/4,oM=0,_p=Math.sqrt,lM=Math.cos,cM=Math.sin,_n=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},cr=function(e){return typeof e=="number"},df=function(e){return typeof e>"u"},qi=function(e){return typeof e=="object"},$n=function(e){return e!==!1},pf=function(){return typeof window<"u"},Go=function(e){return Qt(e)||_n(e)},gp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Dn=Array.isArray,uM=/random\([^)]+\)/g,fM=/,\s*/g,Xh=/(?:-?\.?\d|\.)+/gi,vp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,zs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Tc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,xp=/[+-]=-?[.\d]+/,hM=/[^,'"\[\]\s]+/gi,dM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Kt,Ii,Pu,mf,ci={},wl={},Sp,Mp=function(e){return(wl=na(e,ci))&&Qn},_f=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},$a=function(e,t){return!t&&console.warn(e)},yp=function(e,t){return e&&(ci[e]=t)&&wl&&(wl[e]=t)||ci},Ka=function(){return 0},pM={suppressEvents:!0,isStart:!0,kill:!1},ol={suppressEvents:!0,kill:!1},mM={suppressEvents:!0},gf={},Cr=[],Du={},Ep,ii={},bc={},qh=30,ll=[],vf="",xf=function(e){var t=e[0],n,i;if(qi(t)||Qt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=ll.length;i--&&!ll[i].targetTest(t););n=ll[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Xp(e[i],n)))||e.splice(i,1);return e},is=function(e){return e._gsap||xf(xi(e))[0]._gsap},Tp=function(e,t,n){return(n=e[t])&&Qt(n)?e[t]():df(n)&&e.getAttribute&&e.getAttribute(t)||n},Kn=function(e,t){return(e=e.split(",")).forEach(t)||e},jt=function(e){return Math.round(e*1e5)/1e5||0},$t=function(e){return Math.round(e*1e7)/1e7||0},Xs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},_M=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Rl=function(){var e=Cr.length,t=Cr.slice(0),n,i;for(Du={},Cr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Sf=function(e){return!!(e._initted||e._startAt||e.add)},bp=function(e,t,n,i){Cr.length&&!Sn&&Rl(),e.render(t,n,!!(Sn&&t<0&&Sf(e))),Cr.length&&!Sn&&Rl()},Ap=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(hM).length<2?t:_n(e)?e.trim():e},wp=function(e){return e},ui=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},gM=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},na=function(e,t){for(var n in t)e[n]=t[n];return e},Yh=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=qi(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Cl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ia=function(e){var t=e.parent||Kt,n=e.keyframes?gM(Dn(e.keyframes)):ui;if($n(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},vM=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Rp=function(e,t,n,i,s){var a=e[i],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=a,t.parent=t._dp=e,t},Wl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Fr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},rs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},xM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Lu=function(e,t,n,i){return e._startAt&&(Sn?e._startAt.revert(ol):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},SM=function r(e){return!e||e._ts&&r(e.parent)},$h=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,t){var n=Math.floor(e=$t(e/t));return e&&n===e?n-1:n},Pl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Xl=function(e){return e._end=$t(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ot)||0))},ql=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=$t(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Xl(e),n._dirty||rs(n,e)),e},Cp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Pl(e.rawTime(),t),(!t._dur||uo(0,t.totalDuration(),n)-t._tTime>Ot)&&t.render(n,!0)),rs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ot}},Oi=function(e,t,n,i){return t.parent&&Fr(t),t._start=$t((cr(n)?n:!n&&Dl(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Kt?di(e,n,t):e._time)+t._delay),t._end=$t(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Rp(e,t,"_first","_last",e._sort?"_start":0),Dl(t)||(e._recent=t),i||Cp(e,t),e._ts<0&&ql(e,e._tTime),e},Pp=function(e,t){return(ci.ScrollTrigger||_f("scrollTrigger",t))&&ci.ScrollTrigger.create(t,e)},Dp=function(e,t,n,i,s){if(yf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Sn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ep!==si.frame)return Cr.push(e),e._lazy=[s,i],1},MM=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Dl=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},yM=function(e,t,n,i){var s=e.ratio,a=t<0||!t&&(!e._start&&MM(e)&&!(!e._initted&&Dl(e))||(e._ts<0||e._dp._ts<0)&&!Dl(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=uo(0,e._tDur,t),u=ia(l,o),e._yoyo&&u&1&&(a=1-a),u!==ia(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Sn||i||e._zTime===Ot||!t&&e._zTime){if(!e._initted&&Dp(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Ot:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Lu(e,t,n,!0),e._onUpdate&&!n&&ai(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Fr(e,1),!n&&!Sn&&(ai(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},EM=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ra=function(e,t,n,i){var s=e._repeat,a=$t(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:$t(a*(s+1)+e._rDelay*s):a,o>0&&!i&&ql(e,e._tTime=e._tDur*o),e.parent&&Xl(e),n||rs(e.parent,e),e},Kh=function(e){return e instanceof Wn?rs(e):ra(e,e._dur)},TM={_start:0,endTime:Ka,totalDuration:Ka},di=function r(e,t,n){var i=e.labels,s=e._recent||TM,a=e.duration()>=vi?s.endTime(!1):e._dur,o,l,c;return _n(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=a),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(Dn(n)?n[0]:n).totalDuration()),o>1?r(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},Na=function(e,t,n){var i=cr(t[1]),s=(i?2:1)+(e<2?0:1),a=t[s],o,l;if(i&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=$n(l.vars.inherit)&&l.parent;a.immediateRender=$n(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new sn(t[0],a,t[s+1])},kr=function(e,t){return e||e===0?t(e):t},uo=function(e,t,n){return n<e?e:n>t?t:n},Cn=function(e,t){return!_n(e)||!(t=dM.exec(e))?"":t[1]},bM=function(e,t,n){return kr(n,function(i){return uo(e,t,i)})},Iu=[].slice,Lp=function(e,t){return e&&qi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&qi(e[0]))&&!e.nodeType&&e!==Ii},AM=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return _n(i)&&!t||Lp(i,1)?(s=n).push.apply(s,xi(i)):n.push(i)})||n},xi=function(e,t,n){return Xt&&!t&&Xt.selector?Xt.selector(e):_n(e)&&!n&&(Pu||!sa())?Iu.call((t||mf).querySelectorAll(e),0):Dn(e)?AM(e,n):Lp(e)?Iu.call(e,0):e?[e]:[]},Nu=function(e){return e=xi(e)[0]||$a("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return xi(t,n.querySelectorAll?n:n===e?$a("Invalid scope")||mf.createElement("div"):e)}},Ip=function(e){return e.sort(function(){return .5-Math.random()})},Np=function(e){if(Qt(e))return e;var t=qi(e)?e:{each:e},n=ss(t.ease),i=t.from||0,s=parseFloat(t.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=t.axis,u=i,d=i;return _n(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],d=i[1]),function(h,f,v){var _=(v||t).length,p=a[_],m,S,A,M,b,T,g,E,I;if(!p){if(I=t.grid==="auto"?0:(t.grid||[1,vi])[1],!I){for(g=-vi;g<(g=v[I++].getBoundingClientRect().left)&&I<_;);I<_&&I--}for(p=a[_]=[],m=l?Math.min(I,_)*u-.5:i%I,S=I===vi?0:l?_*d/I-.5:i/I|0,g=0,E=vi,T=0;T<_;T++)A=T%I-m,M=S-(T/I|0),p[T]=b=c?Math.abs(c==="y"?M:A):_p(A*A+M*M),b>g&&(g=b),b<E&&(E=b);i==="random"&&Ip(p),p.max=g-E,p.min=E,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(I>_?_-1:c?c==="y"?_/I:I:Math.max(I,_/I))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Cn(t.amount||t.each)||0,n=n&&_<0?zM(n):n}return _=(p[h]-p.min)/p.max||0,$t(p.b+(n?n(_):_)*p.v)+p.u}},Uu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=$t(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(cr(n)?0:Cn(n))}},Up=function(e,t){var n=Dn(e),i,s;return!n&&qi(e)&&(i=n=e.radius||vi,e.values?(e=xi(e.values),(s=!cr(e[0]))&&(i*=i)):e=Uu(e.increment)),kr(t,n?Qt(e)?function(a){return s=e(a),Math.abs(s-a)<=i?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=vi,u=0,d=e.length,h,f;d--;)s?(h=e[d].x-o,f=e[d].y-l,h=h*h+f*f):h=Math.abs(e[d]-o),h<c&&(c=h,u=d);return u=!i||c<=i?e[u]:a,s||u===a||cr(a)?u:u+Cn(a)}:Uu(e))},Fp=function(e,t,n,i){return kr(Dn(e)?!t:n===!0?!!(n=0):!i,function(){return Dn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},wM=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,a){return a(s)},i)}},RM=function(e,t){return function(n){return e(parseFloat(n))+(t||Cn(n))}},CM=function(e,t,n){return Bp(e,t,0,1,n)},Op=function(e,t,n){return kr(n,function(i){return e[~~t(i)]})},PM=function r(e,t,n){var i=t-e;return Dn(e)?Op(e,r(0,e.length),t):kr(n,function(s){return(i+(s-e)%i)%i+e})},DM=function r(e,t,n){var i=t-e,s=i*2;return Dn(e)?Op(e,r(0,e.length-1),t):kr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>i?s-a:a)})},Za=function(e){return e.replace(uM,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(fM);return Fp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Bp=function(e,t,n,i,s){var a=t-e,o=i-n;return kr(s,function(l){return n+((l-e)/a*o||0)})},LM=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var a=_n(e),o={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),a)e={p:e},t={p:t};else if(Dn(e)&&!Dn(t)){for(u=[],d=e.length,h=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(v){v*=d;var _=Math.min(h,~~v);return u[_](v-_)},n=t}else i||(e=na(Dn(e)?[]:{},e));if(!u){for(l in t)Mf.call(o,e,l,"get",t[l]);s=function(v){return bf(v,o)||(a?e.p:e)}}}return kr(n,s)},Zh=function(e,t,n){var i=e.labels,s=vi,a,o,l;for(a in i)o=i[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},ai=function(e,t,n){var i=e.vars,s=i[t],a=Xt,o=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Cr.length&&Rl(),o&&(Xt=o),u=l?s.apply(c,l):s.call(c),Xt=a,u},Ta=function(e){return Fr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Sn),e.progress()<1&&ai(e,"onInterrupt"),e},ks,zp=[],kp=function(e){if(e)if(e=!e.name&&e.default||e,pf()||e.headless){var t=e.name,n=Qt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Ka,render:bf,add:Mf,kill:KM,modifier:$M,rawVars:0},a={targetTest:0,get:0,getSetter:Tf,aliases:{},register:0};if(sa(),e!==i){if(ii[t])return;ui(i,ui(Cl(e,s),a)),na(i.prototype,na(s,Cl(e,a))),ii[i.prop=t]=i,e.targetTest&&(ll.push(i),gf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}yp(t,i),e.register&&e.register(Qn,i,Zn)}else zp.push(e)},kt=255,ba={aqua:[0,kt,kt],lime:[0,kt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,kt],navy:[0,0,128],white:[kt,kt,kt],olive:[128,128,0],yellow:[kt,kt,0],orange:[kt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[kt,0,0],pink:[kt,192,203],cyan:[0,kt,kt],transparent:[kt,kt,kt,0]},Ac=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*kt+.5|0},Gp=function(e,t,n){var i=e?cr(e)?[e>>16,e>>8&kt,e&kt]:0:ba.black,s,a,o,l,c,u,d,h,f,v;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ba[e])i=ba[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&kt,i&kt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&kt,e&kt]}else if(e.substr(0,3)==="hsl"){if(i=v=e.match(Xh),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,i.length>3&&(i[3]*=1),i[0]=Ac(l+1/3,s,a),i[1]=Ac(l,s,a),i[2]=Ac(l-1/3,s,a);else if(~e.indexOf("="))return i=e.match(vp),n&&i.length<4&&(i[3]=1),i}else i=e.match(Xh)||ba.transparent;i=i.map(Number)}return t&&!v&&(s=i[0]/kt,a=i[1]/kt,o=i[2]/kt,d=Math.max(s,a,o),h=Math.min(s,a,o),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(a-o)/f+(a<o?6:0):d===a?(o-s)/f+2:(s-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Hp=function(e){var t=[],n=[],i=-1;return e.split(Pr).forEach(function(s){var a=s.match(zs)||[];t.push.apply(t,a),n.push(i+=a.length+1)}),t.c=n,t},Jh=function(e,t,n){var i="",s=(e+i).match(Pr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(h){return(h=Gp(h,t,1))&&a+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Hp(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Pr,"1").split(zs),d=c.length-1;o<d;o++)i+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Pr),d=c.length-1;o<d;o++)i+=c[o]+s[o];return i+c[d]},Pr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ba)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),IM=/hsl[a]?\(/,Vp=function(e){var t=e.join(" "),n;if(Pr.lastIndex=0,Pr.test(t))return n=IM.test(t),e[1]=Jh(e[1],n),e[0]=Jh(e[0],n,Hp(e[1])),!0},Ja,si=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,a=s,o=[],l,c,u,d,h,f,v=function _(p){var m=r()-i,S=p===!0,A,M,b,T;if((m>e||m<0)&&(n+=m-t),i+=m,b=i-n,A=b-a,(A>0||S)&&(T=++d.frame,h=b-d.time*1e3,d.time=b=b/1e3,a+=A+(A>=s?0:s-A),M=1),S||(l=c(_)),M)for(f=0;f<o.length;f++)o[f](b,h,T,p)};return d={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Sp&&(!Pu&&pf()&&(Ii=Pu=window,mf=Ii.document||{},ci.gsap=Qn,(Ii.gsapVersions||(Ii.gsapVersions=[])).push(Qn.version),Mp(wl||Ii.GreenSockGlobals||!Ii.gsap&&Ii||{}),zp.forEach(kp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},Ja=1,v(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ja=0,c=Ka},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,m,S){var A=m?function(M,b,T,g){p(M,b,T,g),d.remove(A)}:p;return d.remove(p),o[S?"unshift":"push"](A),sa(),A},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&f>=m&&f--},_listeners:o},d})(),sa=function(){return!Ja&&si.wake()},Mt={},NM=/^[\d.\-M][\d.\-,\s]/,UM=/["']/g,FM=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[i]=isNaN(c)?c.replace(UM,"").trim():+c,i=l.substr(o+1).trim();return t},OM=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},BM=function(e){var t=(e+"").split("("),n=Mt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[FM(t[1])]:OM(e).split(",").map(Ap)):Mt._CE&&NM.test(e)?Mt._CE("",e):n},zM=function(e){return function(t){return 1-e(1-t)}},ss=function(e,t){return e&&(Qt(e)?e:Mt[e]||BM(e))||t},gs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},a;return Kn(e,function(o){Mt[o]=ci[o]=s,Mt[a=o.toLowerCase()]=n;for(var l in s)Mt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Mt[o+"."+l]=s[l]}),s},Wp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},wc=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Cu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*cM((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Wp(o);return s=Cu/s,l.config=function(c,u){return r(e,c,u)},l},Rc=function r(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Wp(n);return i.config=function(s){return r(e,s)},i};Kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;gs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Mt.Linear.easeNone=Mt.none=Mt.Linear.easeIn;gs("Elastic",wc("in"),wc("out"),wc());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(o){return o<t?r*o*o:o<n?r*Math.pow(o-1.5/e,2)+.75:o<i?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};gs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);gs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});gs("Circ",function(r){return-(_p(1-r*r)-1)});gs("Sine",function(r){return r===1?1:-lM(r*aM)+1});gs("Back",Rc("in"),Rc("out"),Rc());Mt.SteppedEase=Mt.steps=ci.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,a=1-Ot;return function(o){return((i*uo(0,a,o)|0)+s)*n}}};Ya.ease=Mt["quad.out"];Kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return vf+=r+","+r+"Params,"});var Xp=function(e,t){this.id=oM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Tp,this.set=t?t.getSetter:Tf},Qa=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ra(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),Ja||si.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ra(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(sa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ql(this,n),!s._dp||s.parent||Cp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Oi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ot||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),bp(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+$h(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+$h(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ia(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ot?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Pl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ot?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(uo(-Math.abs(this._delay),o,s),i!==!1),Xl(this),xM(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{sa(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ot,a;if(s)for(this._tTime-=Ot,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+Ot){s=!1;break}a=a._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=$t(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Oi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+($n(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Pl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=mM);var i=Sn;return Sn=n,Sf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Sn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Kh(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Kh(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(di(this,n),$n(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,$n(i)),this._dur||(this._zTime=-Ot),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ot:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ot,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ot)},e.eventCallback=function(n,i,s){var a=this.vars;return arguments.length>1?(i?(a[n]=i,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(a){var o=Qt(n)?n:wp,l=function(){var u=i.then;i.then=null,s&&s(),Qt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Ta(this)},r})();ui(Qa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ot,_prom:0,_ps:!1,_rts:1});var Wn=(function(r){mp(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=$n(n.sortChildren),Kt&&Oi(n.parent||Kt,er(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Pp(er(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,a){return Na(0,arguments,this),this},t.from=function(i,s,a){return Na(1,arguments,this),this},t.fromTo=function(i,s,a,o){return Na(2,arguments,this),this},t.set=function(i,s,a){return s.duration=0,s.parent=this,Ia(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new sn(i,s,di(this,a),1),this},t.call=function(i,s,a){return Oi(this,sn.delayedCall(0,i,s),a)},t.staggerTo=function(i,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new sn(i,a,di(this,l)),this},t.staggerFrom=function(i,s,a,o,l,c,u){return a.runBackwards=1,Ia(a).immediateRender=$n(a.immediateRender),this.staggerTo(i,s,a,o,l,c,u)},t.staggerFromTo=function(i,s,a,o,l,c,u,d){return o.startAt=a,Ia(o).immediateRender=$n(o.immediateRender),this.staggerTo(i,s,o,l,c,u,d)},t.render=function(i,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:$t(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,v,_,p,m,S,A,M,b,T,g;if(this!==Kt&&u>l&&i>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),h=u,M=this._start,A=this._ts,m=!A,d&&(c||(o=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,a);if(h=$t(u%p),u===l?(_=this._repeat,h=c):(b=$t(u/p),_=~~b,_&&_===b&&(h=c,_--),h>c&&(h=c)),b=ia(this._tTime,p),!o&&this._tTime&&b!==_&&this._tTime-b*p-this._dur<=0&&(b=_),T&&_&1&&(h=c-h,g=1),_!==b&&!this._lock){var E=T&&b&1,I=E===(T&&_&1);if(_<b&&(E=!E),o=E?0:u%c?c:u,this._lock=1,this.render(o||(g?0:$t(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,b=_),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,o=E?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=EM(this,$t(o),$t(h)),S&&(u-=h-(h=S._start))),this._tTime=u,this._time=h,this._act=!!A,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!s&&!b&&(ai(this,"onStart"),this._tTime!==u))return this;if(h>=o&&i>=0)for(f=this._first;f;){if(v=f._next,(f._act||h>=f._start)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,a),h!==this._time||!this._ts&&!m){S=0,v&&(u+=this._zTime=-Ot);break}}f=v}else{f=this._last;for(var R=i<0?i:h;f;){if(v=f._prev,(f._act||R<=f._end)&&f._ts&&S!==f){if(f.parent!==this)return this.render(i,s,a);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,s,a||Sn&&Sf(f)),h!==this._time||!this._ts&&!m){S=0,v&&(u+=this._zTime=R?-Ot:Ot);break}}f=v}}if(S&&!s&&(this.pause(),S.render(h>=o?0:-Ot)._zTime=h>=o?1:-1,this._ts))return this._start=M,Xl(this),this.render(i,s,a);this._onUpdate&&!s&&ai(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(M===this._start||Math.abs(A)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fr(this,1),!s&&!(i<0&&!o)&&(u||o||!l)&&(ai(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var a=this;if(cr(s)||(s=di(this,s,i)),!(i instanceof Qa)){if(Dn(i))return i.forEach(function(o){return a.add(o,s)}),this;if(_n(i))return this.addLabel(i,s);if(Qt(i))i=sn.delayedCall(0,i);else return this}return this!==i?Oi(this,i,s):this},t.getChildren=function(i,s,a,o){i===void 0&&(i=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-vi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof sn?s&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===i)return s[a]},t.remove=function(i){return _n(i)?this.removeLabel(i):Qt(i)?this.killTweensOf(i):(i.parent===this&&Wl(this,i),i===this._recent&&(this._recent=this._last),rs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=$t(si.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=di(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,a){var o=sn.delayedCall(0,s||Ka,a);return o.data="isPause",this._hasPause=1,Oi(this,o,di(this,i))},t.removePause=function(i){var s=this._first;for(i=di(this,i);s;)s._start===i&&s.data==="isPause"&&Fr(s),s=s._next},t.killTweensOf=function(i,s,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)Tr!==o[l]&&o[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var a=[],o=xi(i),l=this._first,c=cr(s),u;l;)l instanceof sn?_M(l._targets,o)&&(c?(!Tr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(i,s){s=s||{};var a=this,o=di(a,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,v=sn.to(a,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Ot,onStart:function(){if(a.pause(),!f){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());v._dur!==p&&ra(v,p,0,1).render(v._time,!0,!0),f=1}u&&u.apply(v,d||[])}},s));return h?v.render(0):v},t.tweenFromTo=function(i,s,a){return this.tweenTo(s,ui({startAt:{time:di(this,i)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Zh(this,di(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Zh(this,di(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ot)},t.shiftChildren=function(i,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=$t(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=i);return rs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),rs(this)},t.totalDuration=function(i){var s=0,a=this,o=a._last,l=vi,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Oi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=$t(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;ra(a,a===Kt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(i){if(Kt._ts&&(bp(Kt,Pl(i,Kt)),Ep=si.frame),si.frame>=qh){qh+=li.autoSleep||120;var s=Kt._first;if((!s||!s._ts)&&li.autoSleep&&si._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||si.sleep()}}},e})(Qa);ui(Wn.prototype,{_lock:0,_hasPause:0,_forcing:0});var kM=function(e,t,n,i,s,a,o){var l=new Zn(this._pt,e,t,0,1,Zp,null,s),c=0,u=0,d,h,f,v,_,p,m,S;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Za(i)),a&&(S=[n,i],a(S,e,t),n=S[0],i=S[1]),h=n.match(Tc)||[];d=Tc.exec(i);)v=d[0],_=i.substring(c,d.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),v!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:v.charAt(1)==="="?Xs(p,v)-p:parseFloat(v)-p,m:f&&f<4?Math.round:0},c=Tc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(xp.test(i)||m)&&(l.e=0),this._pt=l,l},Mf=function(e,t,n,i,s,a,o,l,c,u){Qt(i)&&(i=i(s||0,e,a));var d=e[t],h=n!=="get"?n:Qt(d)?c?e[t.indexOf("set")||!Qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,f=Qt(d)?c?XM:$p:Ef,v;if(_n(i)&&(~i.indexOf("random(")&&(i=Za(i)),i.charAt(1)==="="&&(v=Xs(h,i)+(Cn(h)||0),(v||v===0)&&(i=v))),!u||h!==i||Fu)return!isNaN(h*i)&&i!==""?(v=new Zn(this._pt,e,t,+h||0,i-(h||0),typeof d=="boolean"?YM:Kp,0,f),c&&(v.fp=c),o&&v.modifier(o,this,e),this._pt=v):(!d&&!(t in e)&&_f(t,i),kM.call(this,e,t,h,i,f,l||li.stringFilter,c))},GM=function(e,t,n,i,s){if(Qt(e)&&(e=Ua(e,s,t,n,i)),!qi(e)||e.style&&e.nodeType||Dn(e)||gp(e))return _n(e)?Ua(e,s,t,n,i):e;var a={},o;for(o in e)a[o]=Ua(e[o],s,t,n,i);return a},qp=function(e,t,n,i,s,a){var o,l,c,u;if(ii[e]&&(o=new ii[e]).init(s,o.rawVars?t[e]:GM(t[e],i,s,a,n),n,i,a)!==!1&&(n._pt=l=new Zn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==ks))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Tr,Fu,yf=function r(e,t,n){var i=e.vars,s=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,v=e._dur,_=e._startAt,p=e._targets,m=e.parent,S=m&&m.data==="nested"?m.vars.targets:p,A=e._overwrite==="auto"&&!hf,M=e.timeline,b=i.easeReverse||d,T,g,E,I,R,O,F,q,D,V,$,G,ne;if(M&&(!h||!s)&&(s="none"),e._ease=ss(s,Ya.ease),e._rEase=b&&(ss(b)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||h&&!i.stagger){if(q=p[0]?is(p[0]).harness:0,G=q&&i[q.prop],T=Cl(i,gf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!f?_.render(-1,!0):_.revert(u&&v?ol:pM),_._lazy=0),a){if(Fr(e._startAt=sn.set(p,ui({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&$n(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Sn||!o&&!f)&&e._startAt.revert(ol),o&&v&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&v&&!_){if(t&&(o=!1),E=ui({overwrite:!1,data:"isFromStart",lazy:o&&!_&&$n(l),immediateRender:o,stagger:0,parent:m},T),G&&(E[q.prop]=G),Fr(e._startAt=sn.set(p,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Sn?e._startAt.revert(ol):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Ot,Ot);else if(!t)return}for(e._pt=e._ptCache=0,l=v&&$n(l)||l&&!v,g=0;g<p.length;g++){if(R=p[g],F=R._gsap||xf(p)[g]._gsap,e._ptLookup[g]=V={},Du[F.id]&&Cr.length&&Rl(),$=S===p?g:S.indexOf(R),q&&(D=new q).init(R,G||T,e,$,S)!==!1&&(e._pt=I=new Zn(e._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(K){V[K]=I}),D.priority&&(O=1)),!q||G)for(E in T)ii[E]&&(D=qp(E,T,e,$,R,S))?D.priority&&(O=1):V[E]=I=Mf.call(e,R,E,"get",T[E],$,S,0,i.stringFilter);e._op&&e._op[g]&&e.kill(R,e._op[g]),A&&e._pt&&(Tr=e,Kt.killTweensOf(R,V,e.globalTime(t)),ne=!e.parent,Tr=0),e._pt&&l&&(Du[F.id]=1)}O&&Jp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ne,h&&t<=0&&M.render(vi,!0,!0)},HM=function(e,t,n,i,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,h,f;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,f=e._targets.length;f--;){if(u=h[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Fu=1,e.vars[t]="+=0",yf(e,o),Fu=0,l?$a(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=jt(n)+Cn(d.e)),d.b&&(d.b=u.s+Cn(d.b))},VM=function(e,t){var n=e[0]?is(e[0]).harness:0,i=n&&n.aliases,s,a,o,l;if(!i)return t;s=na({},t);for(a in i)if(a in s)for(l=i[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},WM=function(e,t,n,i){var s=t.ease||i||"power1.inOut",a,o;if(Dn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Ua=function(e,t,n,i,s){return Qt(e)?e.call(t,n,i,s):_n(e)&&~e.indexOf("random(")?Za(e):e},Ll=vf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Yp={};Kn(Ll+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Yp[r]=1});Ll=Ll.split(",");var sn=(function(r){mp(e,r);function e(n,i,s,a){var o;typeof i=="number"&&(s.duration=i,i=s,s=null),o=r.call(this,a?i:Ia(i))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,v=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=i.parent||Kt,S=(Dn(n)||gp(n)?cr(n[0]):"length"in i)?[n]:xi(n),A,M,b,T,g,E,I,R;if(o._targets=S.length?xf(S):$a("GSAP target "+n+" not found. https://gsap.com",!li.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,v||h||Go(c)||Go(u)){i=o.vars;var O=i.easeReverse||i.yoyoEase;if(A=o.timeline=new Wn({data:"nested",defaults:_||{},targets:m&&m.data==="nested"?m.vars.targets:S}),A.kill(),A.parent=A._dp=er(o),A._start=0,h||Go(c)||Go(u)){if(T=S.length,I=h&&Np(h),qi(h))for(g in h)~Ll.indexOf(g)&&(R||(R={}),R[g]=h[g]);for(M=0;M<T;M++)b=Cl(i,Yp),b.stagger=0,O&&(b.easeReverse=O),R&&na(b,R),E=S[M],b.duration=+Ua(c,er(o),M,E,S),b.delay=(+Ua(u,er(o),M,E,S)||0)-o._delay,!h&&T===1&&b.delay&&(o._delay=u=b.delay,o._start+=u,b.delay=0),A.to(E,b,I?I(M,E,S):0),A._ease=Mt.none;A.duration()?c=u=0:o.timeline=0}else if(v){Ia(ui(A.vars.defaults,{ease:"none"})),A._ease=ss(v.ease||i.ease||"none");var F=0,q,D,V;if(Dn(v))v.forEach(function($){return A.to(S,$,">")}),A.duration();else{b={};for(g in v)g==="ease"||g==="easeEach"||WM(g,v[g],b,v.easeEach);for(g in b)for(q=b[g].sort(function($,G){return $.t-G.t}),F=0,M=0;M<q.length;M++)D=q[M],V={ease:D.e,duration:(D.t-(M?q[M-1].t:0))/100*c},V[g]=D.v,A.to(S,V,F),F+=V.duration;A.duration()<c&&A.to({},{duration:c-A.duration()})}}c||o.duration(c=A.duration())}else o.timeline=0;return f===!0&&!hf&&(Tr=er(o),Kt.killTweensOf(S),Tr=0),Oi(m,er(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(d||!c&&!v&&o._start===$t(m._time)&&$n(d)&&SM(er(o))&&m.data!=="nested")&&(o._tTime=-Ot,o.render(Math.max(0,-u)||0)),p&&Pp(er(o),p),o}var t=e.prototype;return t.render=function(i,s,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Ot&&!u?l:i<Ot?0:i,h,f,v,_,p,m,S,A;if(!c)yM(this,i,s,a);else if(d!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,A=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,a);if(h=$t(d%_),d===l?(v=this._repeat,h=c):(p=$t(d/_),v=~~p,v&&v===p?(h=c,v--):h>c&&(h=c)),m=this._yoyo&&v&1,m&&(h=c-h),p=ia(this._tTime,_),h===o&&!a&&this._initted&&v===p)return this._tTime=d,this;v!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&h!==_&&this._initted&&(this._lock=a=1,this.render($t(_*v),!0).invalidate()._lock=0)}if(!this._initted){if(Dp(this,u?i:h,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&v!==p))return this;if(c!==this._dur)return this.render(i,s,a)}if(this._rEase){var M=h<o;if(M!==this._inv){var b=M?o:c-o;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(M?-1:1)/b:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=S=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=S=this._ease(h/c);if(this._from&&(this.ratio=S=1-S),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(ai(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(S,f.d),f=f._next;A&&A.render(i<0?i:A._dur*A._ease(h/this._dur),s,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Lu(this,i,s,a),ai(this,"onUpdate")),this._repeat&&v!==p&&this.vars.onRepeat&&!s&&this.parent&&ai(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Lu(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Fr(this,1),!s&&!(u&&!o)&&(d||o||m)&&(ai(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,a,o,l){Ja||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||yf(this,c),u=this._ease(c/this._dur),HM(this,i,s,a,o,u,c,l)?this.resetTo(i,s,a,o,1):(ql(this,0),this.parent||Rp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ta(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Sn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Tr&&Tr.vars.overwrite!==!0)._first||Ta(this),this.parent&&a!==this.timeline.totalDuration()&&ra(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?xi(i):o,c=this._ptLookup,u=this._pt,d,h,f,v,_,p,m;if((!s||s==="all")&&vM(o,l))return s==="all"&&(this._pt=0),Ta(this);for(d=this._op=this._op||[],s!=="all"&&(_n(s)&&(_={},Kn(s,function(S){return _[S]=1}),s=_),s=VM(o,s)),m=o.length;m--;)if(~l.indexOf(o[m])){h=c[m],s==="all"?(d[m]=s,v=h,f={}):(f=d[m]=d[m]||{},v=s);for(_ in v)p=h&&h[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Wl(this,p,"_pt"),delete h[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&u&&Ta(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Na(1,arguments)},e.delayedCall=function(i,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(i,s,a){return Na(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,a){return Kt.killTweensOf(i,s,a)},e})(Qa);ui(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Kn("staggerTo,staggerFrom,staggerFromTo",function(r){sn[r]=function(){var e=new Wn,t=Iu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Ef=function(e,t,n){return e[t]=n},$p=function(e,t,n){return e[t](n)},XM=function(e,t,n,i){return e[t](i.fp,n)},qM=function(e,t,n){return e.setAttribute(t,n)},Tf=function(e,t){return Qt(e[t])?$p:df(e[t])&&e.setAttribute?qM:Ef},Kp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},YM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Zp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},bf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},$M=function(e,t,n,i){for(var s=this._pt,a;s;)a=s._next,s.p===i&&s.modifier(e,t,n),s=a},KM=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Wl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},ZM=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Jp=function(e){for(var t=e._pt,n,i,s,a;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:a)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:a=t,t=n}e._pt=s},Zn=(function(){function r(t,n,i,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=i,this.r=o||Kp,this.d=l||this,this.set=c||Ef,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=ZM,this.m=n,this.mt=s,this.tween=i},r})();Kn(vf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return gf[r]=1});ci.TweenMax=ci.TweenLite=sn;ci.TimelineLite=ci.TimelineMax=Wn;Kt=new Wn({sortChildren:!1,defaults:Ya,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});li.stringFilter=Vp;var as=[],cl={},JM=[],Qh=0,QM=0,Cc=function(e){return(cl[e]||JM).map(function(t){return t()})},ja=function(){var e=Date.now(),t=[];e-Qh>2&&(Cc("matchMediaInit"),as.forEach(function(n){var i=n.queries,s=n.conditions,a,o,l,c;for(o in i)a=Ii.matchMedia(i[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Cc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Qh=e,Cc("matchMedia"))},Qp=(function(){function r(t,n){this.selector=n&&Nu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=QM++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Qt(n)&&(s=i,i=n,n=Qt);var a=this,o=function(){var c=Xt,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=Nu(s)),Xt=a,d=i.apply(a,arguments),Qt(d)&&a._r.push(d),Xt=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Qt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var i=Xt;Xt=null,n(this),Xt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof sn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Wn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof sn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=as.length;a--;)as[a].id===this.id&&as.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(ja):o.removeEventListener("change",ja)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),jM=(function(){function r(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){qi(n)||(n={matches:n});var a=new Qp(0,s||this.scope),o=a.conditions={},l,c,u;Xt&&!a.selector&&(a.selector=Xt.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=Ii.matchMedia(n[c]),l&&(as.indexOf(a)<0&&as.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(ja):l.addEventListener("change",ja),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Il={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return kp(i)})},timeline:function(e){return new Wn(e)},getTweensOf:function(e,t){return Kt.getTweensOf(e,t)},getProperty:function(e,t,n,i){_n(e)&&(e=xi(e)[0]);var s=is(e||{}).get,a=n?wp:Ap;return n==="native"&&(n=""),e&&(t?a((ii[t]&&ii[t].get||s)(e,t,n,i)):function(o,l,c){return a((ii[o]&&ii[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=xi(e),e.length>1){var i=e.map(function(u){return Qn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var a=ii[t],o=is(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;ks._pt=0,d.init(e,n?u+n:u,ks,0,[e]),d.render(1,d),ks._pt&&bf(1,ks)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var i,s=Qn.to(e,ui((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Kt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ss(e.ease,Ya.ease)),Yh(Ya,e||{})},config:function(e){return Yh(li,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,a=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!ii[o]&&!ci[o]&&$a(t+" effect requires "+o+" plugin.")}),bc[t]=function(o,l,c){return n(xi(o),ui(l||{},s),c)},a&&(Wn.prototype[t]=function(o,l,c){return this.add(bc[t](o,qi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Mt[e]=ss(t)},parseEase:function(e,t){return arguments.length?ss(e,t):Mt},getById:function(e){return Kt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Wn(e),i,s;for(n.smoothChildTiming=$n(e.smoothChildTiming),Kt.remove(n),n._dp=0,n._time=n._tTime=Kt._time,i=Kt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof sn&&i.vars.onComplete===i._targets[0]))&&Oi(n,i,i._start-i._delay),i=s;return Oi(Kt,n,0),n},context:function(e,t){return e?new Qp(e,t):Xt},matchMedia:function(e){return new jM(e)},matchMediaRefresh:function(){return as.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||ja()},addEventListener:function(e,t){var n=cl[e]||(cl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=cl[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:PM,wrapYoyo:DM,distribute:Np,random:Fp,snap:Up,normalize:CM,getUnit:Cn,clamp:bM,splitColor:Gp,toArray:xi,selector:Nu,mapRange:Bp,pipe:wM,unitize:RM,interpolate:LM,shuffle:Ip},install:Mp,effects:bc,ticker:si,updateRoot:Wn.updateRoot,plugins:ii,globalTimeline:Kt,core:{PropTween:Zn,globals:yp,Tween:sn,Timeline:Wn,Animation:Qa,getCache:is,_removeLinkedListItem:Wl,reverting:function(){return Sn},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return hf=e}}};Kn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Il[r]=sn[r]});si.add(Wn.updateRoot);ks=Il.to({},{duration:0});var ey=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ty=function(e,t){var n=e._targets,i,s,a;for(i in t)for(s=n.length;s--;)a=e._ptLookup[s][i],a&&(a=a.d)&&(a._pt&&(a=ey(a,i)),a&&a.modifier&&a.modifier(t[i],e,n[s],i))},Pc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,a){a._onInit=function(o){var l,c;if(_n(s)&&(l={},Kn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}ty(o,s)}}}},Qn=Il.registerPlugin({name:"attr",init:function(e,t,n,i,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],i,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Sn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Pc("roundProps",Uu),Pc("modifiers"),Pc("snap",Up))||Il;sn.version=Wn.version=Qn.version="3.15.1";Sp=1;pf()&&sa();Mt.Power0;Mt.Power1;Mt.Power2;Mt.Power3;Mt.Power4;Mt.Linear;Mt.Quad;Mt.Cubic;Mt.Quart;Mt.Quint;Mt.Strong;Mt.Elastic;Mt.Back;Mt.SteppedEase;Mt.Bounce;Mt.Sine;Mt.Expo;Mt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var jh,br,qs,Af,ts,ed,wf,ny=function(){return typeof window<"u"},ur={},Zr=180/Math.PI,Ys=Math.PI/180,Ps=Math.atan2,td=1e8,Rf=/([A-Z])/g,iy=/(left|right|width|margin|padding|x)/i,ry=/[\s,\(]\S/,ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ou=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},sy=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ay=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},oy=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ly=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},jp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},em=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},cy=function(e,t,n){return e.style[t]=n},uy=function(e,t,n){return e.style.setProperty(t,n)},fy=function(e,t,n){return e._gsap[t]=n},hy=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},dy=function(e,t,n,i,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},py=function(e,t,n,i,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Zt="transform",Jn=Zt+"Origin",my=function r(e,t){var n=this,i=this.target,s=i.style,a=i._gsap;if(e in ur&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ki[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=tr(i,o)}):this.tfm[e]=a.x?a[e]:tr(i,e),e===Jn&&(this.tfm.zOrigin=a.zOrigin);else return ki.transform.split(",").forEach(function(o){return r.call(n,o,t)});if(this.props.indexOf(Zt)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Jn,t,"")),e=Zt}(s||t)&&this.props.push(e,t,s[e])},tm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},_y=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Rf,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=wf(),(!s||!s.isStart)&&!n[Zt]&&(tm(n),i.zOrigin&&n[Jn]&&(n[Jn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},nm=function(e,t){var n={target:e,props:[],revert:_y,save:my};return e._gsap||Qn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},im,Bu=function(e,t){var n=br.createElementNS?br.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):br.createElement(e);return n&&n.style?n:br.createElement(e)},oi=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Rf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,aa(t)||t,1)||""},nd="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,t,n){var i=t||ts,s=i.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(nd[a]+e in s););return a<0?null:(a===3?"ms":a>=0?nd[a]:"")+e},zu=function(){ny()&&window.document&&(jh=window,br=jh.document,qs=br.documentElement,ts=Bu("div")||{style:{}},Bu("div"),Zt=aa(Zt),Jn=Zt+"Origin",ts.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",im=!!aa("perspective"),wf=Qn.core.reverting,Af=1)},id=function(e){var t=e.ownerSVGElement,n=Bu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),qs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),qs.removeChild(n),s},rd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},rm=function(e){var t,n;try{t=e.getBBox()}catch{t=id(e),n=1}return t&&(t.width||t.height)||n||(t=id(e)),t&&!t.width&&!t.x&&!t.y?{x:+rd(e,["x","cx","x1"])||0,y:+rd(e,["y","cy","y1"])||0,width:0,height:0}:t},sm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&rm(e))},Or=function(e,t){if(t){var n=e.style,i;t in ur&&t!==Jn&&(t=Zt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Rf,"-$1").toLowerCase())):n.removeAttribute(t)}},Ar=function(e,t,n,i,s,a){var o=new Zn(e._pt,t,n,0,1,a?em:jp);return e._pt=o,o.b=i,o.e=s,e._props.push(n),o},sd={deg:1,rad:1,turn:1},gy={grid:1,flex:1},Br=function r(e,t,n,i){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=ts.style,l=iy.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",v,_,p,m;if(i===a||!s||sd[i]||sd[a])return s;if(a!=="px"&&!h&&(s=r(e,t,n,"px")),m=e.getCTM&&sm(e),(f||a==="%")&&(ur[t]||~t.indexOf("adius")))return v=m?e.getBBox()[l?"width":"height"]:e[u],jt(f?s/v*d:s/100*v);if(o[l?"width":"height"]=d+(h?a:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===br||!_.appendChild)&&(_=br.body),p=_._gsap,p&&f&&p.width&&l&&p.time===si.time&&!p.uncache)return jt(s/p.width*d);if(f&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=d+i,v=e[u],S?e.style[t]=S:Or(e,t)}else(f||a==="%")&&!gy[oi(_,"display")]&&(o.position=oi(e,"position")),_===e&&(o.position="static"),_.appendChild(ts),v=ts[u],_.removeChild(ts),o.position="absolute";return l&&f&&(p=is(_),p.time=si.time,p.width=_[u]),jt(h?v*s/d:v&&s?d/v*s:0)},tr=function(e,t,n,i){var s;return Af||zu(),t in ki&&t!=="transform"&&(t=ki[t],~t.indexOf(",")&&(t=t.split(",")[0])),ur[t]&&t!=="transform"?(s=to(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Ul(oi(e,Jn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Nl[t]&&Nl[t](e,t,n)||oi(e,t)||Tp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Br(e,t,s,n)+n:s},vy=function(e,t,n,i){if(!n||n==="none"){var s=aa(t,e,1),a=s&&oi(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=oi(e,"borderTopColor"))}var o=new Zn(this._pt,e.style,t,0,1,Zp),l=0,c=0,u,d,h,f,v,_,p,m,S,A,M,b;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=oi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=oi(e,t)||i,_?e.style[t]=_:Or(e,t)),u=[n,i],Vp(u),n=u[0],i=u[1],h=n.match(zs)||[],b=i.match(zs)||[],b.length){for(;d=zs.exec(i);)p=d[0],S=i.substring(l,d.index),v?v=(v+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(v=1),p!==(_=h[c++]||"")&&(f=parseFloat(_)||0,M=_.substr((f+"").length),p.charAt(1)==="="&&(p=Xs(f,p)+M),m=parseFloat(p),A=p.substr((m+"").length),l=zs.lastIndex-A.length,A||(A=A||li.units[t]||M,l===i.length&&(i+=A,o.e+=A)),M!==A&&(f=Br(e,t,_,A)||0),o._pt={_next:o._pt,p:S||c===1?S:",",s:f,c:m-f,m:v&&v<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?em:jp;return xp.test(i)&&(o.e=0),this._pt=o,o},ad={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},xy=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=ad[n]||n,t[1]=ad[i]||i,t.join(" ")},Sy=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],ur[o]&&(l=1,o=o==="transformOrigin"?Jn:Zt),Or(n,o);l&&(Or(n,Zt),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",to(n,1),a.uncache=1,tm(i)))}},Nl={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var a=e._pt=new Zn(e._pt,t,n,0,0,Sy);return a.u=i,a.pr=-10,a.tween=s,e._props.push(n),1}}},eo=[1,0,0,1,0,0],am={},om=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},od=function(e){var t=oi(e,Zt);return om(t)?eo:t.substr(7).match(vp).map(jt)},Cf=function(e,t){var n=e._gsap||is(e),i=e.style,s=od(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?eo:s):(s===eo&&!e.offsetParent&&e!==qs&&!n.svg&&(l=i.display,i.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,qs.appendChild(e)),s=od(e),l?i.display=l:Or(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):qs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ku=function(e,t,n,i,s,a){var o=e._gsap,l=s||Cf(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,f=l[0],v=l[1],_=l[2],p=l[3],m=l[4],S=l[5],A=t.split(" "),M=parseFloat(A[0])||0,b=parseFloat(A[1])||0,T,g,E,I;n?l!==eo&&(g=f*p-v*_)&&(E=M*(p/g)+b*(-_/g)+(_*S-p*m)/g,I=M*(-v/g)+b*(f/g)-(f*S-v*m)/g,M=E,b=I):(T=rm(e),M=T.x+(~A[0].indexOf("%")?M/100*T.width:M),b=T.y+(~(A[1]||A[0]).indexOf("%")?b/100*T.height:b)),i||i!==!1&&o.smooth?(m=M-c,S=b-u,o.xOffset=d+(m*f+S*_)-m,o.yOffset=h+(m*v+S*p)-S):o.xOffset=o.yOffset=0,o.xOrigin=M,o.yOrigin=b,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[Jn]="0px 0px",a&&(Ar(a,o,"xOrigin",c,M),Ar(a,o,"yOrigin",u,b),Ar(a,o,"xOffset",d,o.xOffset),Ar(a,o,"yOffset",h,o.yOffset)),e.setAttribute("data-svg-origin",M+" "+b)},to=function(e,t){var n=e._gsap||new Xp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=oi(e,Jn)||"0",u,d,h,f,v,_,p,m,S,A,M,b,T,g,E,I,R,O,F,q,D,V,$,G,ne,K,P,ue,be,Fe,J,ge;return u=d=h=_=p=m=S=A=M=0,f=v=1,n.svg=!!(e.getCTM&&sm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Zt]!=="none"?l[Zt]:"")),i.scale=i.rotate=i.translate="none"),g=Cf(e,n.svg),n.svg&&(n.uncache?(ne=e.getBBox(),c=n.xOrigin-ne.x+"px "+(n.yOrigin-ne.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),ku(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,g)),b=n.xOrigin||0,T=n.yOrigin||0,g!==eo&&(O=g[0],F=g[1],q=g[2],D=g[3],u=V=g[4],d=$=g[5],g.length===6?(f=Math.sqrt(O*O+F*F),v=Math.sqrt(D*D+q*q),_=O||F?Ps(F,O)*Zr:0,S=q||D?Ps(q,D)*Zr+_:0,S&&(v*=Math.abs(Math.cos(S*Ys))),n.svg&&(u-=b-(b*O+T*q),d-=T-(b*F+T*D))):(ge=g[6],Fe=g[7],P=g[8],ue=g[9],be=g[10],J=g[11],u=g[12],d=g[13],h=g[14],E=Ps(ge,be),p=E*Zr,E&&(I=Math.cos(-E),R=Math.sin(-E),G=V*I+P*R,ne=$*I+ue*R,K=ge*I+be*R,P=V*-R+P*I,ue=$*-R+ue*I,be=ge*-R+be*I,J=Fe*-R+J*I,V=G,$=ne,ge=K),E=Ps(-q,be),m=E*Zr,E&&(I=Math.cos(-E),R=Math.sin(-E),G=O*I-P*R,ne=F*I-ue*R,K=q*I-be*R,J=D*R+J*I,O=G,F=ne,q=K),E=Ps(F,O),_=E*Zr,E&&(I=Math.cos(E),R=Math.sin(E),G=O*I+F*R,ne=V*I+$*R,F=F*I-O*R,$=$*I-V*R,O=G,V=ne),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),f=jt(Math.sqrt(O*O+F*F+q*q)),v=jt(Math.sqrt($*$+ge*ge)),E=Ps(V,$),S=Math.abs(E)>2e-4?E*Zr:0,M=J?1/(J<0?-J:J):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!om(oi(e,Zt)),G&&e.setAttribute("transform",G))),Math.abs(S)>90&&Math.abs(S)<270&&(s?(f*=-1,S+=_<=0?180:-180,_+=_<=0?180:-180):(v*=-1,S+=S<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=h+a,n.scaleX=jt(f),n.scaleY=jt(v),n.rotation=jt(_)+o,n.rotationX=jt(p)+o,n.rotationY=jt(m)+o,n.skewX=S+o,n.skewY=A+o,n.transformPerspective=M+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Jn]=Ul(c)),n.xOffset=n.yOffset=0,n.force3D=li.force3D,n.renderTransform=n.svg?yy:im?lm:My,n.uncache=0,n},Ul=function(e){return(e=e.split(" "))[0]+" "+e[1]},Dc=function(e,t,n){var i=Cn(t);return jt(parseFloat(t)+parseFloat(Br(e,"x",n+"px",i)))+i},My=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,lm(e,t)},Yr="0deg",xa="0px",$r=") ",lm=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,v=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,S=n.target,A=n.zOrigin,M="",b=m==="auto"&&e&&e!==1||m===!0;if(A&&(d!==Yr||u!==Yr)){var T=parseFloat(u)*Ys,g=Math.sin(T),E=Math.cos(T),I;T=parseFloat(d)*Ys,I=Math.cos(T),a=Dc(S,a,g*I*-A),o=Dc(S,o,-Math.sin(T)*-A),l=Dc(S,l,E*I*-A+A)}p!==xa&&(M+="perspective("+p+$r),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(b||a!==xa||o!==xa||l!==xa)&&(M+=l!==xa||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+$r),c!==Yr&&(M+="rotate("+c+$r),u!==Yr&&(M+="rotateY("+u+$r),d!==Yr&&(M+="rotateX("+d+$r),(h!==Yr||f!==Yr)&&(M+="skew("+h+", "+f+$r),(v!==1||_!==1)&&(M+="scale("+v+", "+_+$r),S.style[Zt]=M||"translate(0, 0)"},yy=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,v=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,S=n.forceCSS,A=parseFloat(a),M=parseFloat(o),b,T,g,E,I;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ys,c*=Ys,b=Math.cos(l)*d,T=Math.sin(l)*d,g=Math.sin(l-c)*-h,E=Math.cos(l-c)*h,c&&(u*=Ys,I=Math.tan(c-u),I=Math.sqrt(1+I*I),g*=I,E*=I,u&&(I=Math.tan(u),I=Math.sqrt(1+I*I),b*=I,T*=I)),b=jt(b),T=jt(T),g=jt(g),E=jt(E)):(b=d,E=h,T=g=0),(A&&!~(a+"").indexOf("px")||M&&!~(o+"").indexOf("px"))&&(A=Br(f,"x",a,"px"),M=Br(f,"y",o,"px")),(v||_||p||m)&&(A=jt(A+v-(v*b+_*g)+p),M=jt(M+_-(v*T+_*E)+m)),(i||s)&&(I=f.getBBox(),A=jt(A+i/100*I.width),M=jt(M+s/100*I.height)),I="matrix("+b+","+T+","+g+","+E+","+A+","+M+")",f.setAttribute("transform",I),S&&(f.style[Zt]=I)},Ey=function(e,t,n,i,s){var a=360,o=_n(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?Zr:1),c=l-i,u=i+c+"deg",d,h;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),d==="cw"&&c<0?c=(c+a*td)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*td)%a-~~(c/a)*a)),e._pt=h=new Zn(e._pt,t,n,i,c,sy),h.e=u,h.u="deg",e._props.push(n),h},ld=function(e,t){for(var n in t)e[n]=t[n];return e},Ty=function(e,t,n){var i=ld({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,h,f,v;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Zt]=t,o=to(n,1),Or(n,Zt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Zt],a[Zt]=t,o=to(n,1),a[Zt]=c);for(l in ur)c=i[l],u=o[l],c!==u&&s.indexOf(l)<0&&(f=Cn(c),v=Cn(u),d=f!==v?Br(n,l,c,v):parseFloat(c),h=parseFloat(u),e._pt=new Zn(e._pt,o,l,d,h-d,Ou),e._pt.u=v||0,e._props.push(l));ld(o,i)};Kn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",a=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(o){return e<2?r+o:"border"+o+r});Nl[e>1?"border"+r:r]=function(o,l,c,u,d){var h,f;if(arguments.length<4)return h=a.map(function(v){return tr(o,v,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},a.forEach(function(v,_){return f[v]=h[_]=h[_]||h[(_-1)/2|0]}),o.init(l,f,d)}});var cm={name:"css",register:zu,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,h,f,v,_,p,m,S,A,M,b,T,g,E,I;Af||zu(),this.styles=this.styles||nm(e),E=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ii[_]&&qp(_,t,n,i,e,s)))){if(f=typeof u,v=Nl[_],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=Za(u)),v)v(this,e,_,u,n)&&(g=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Pr.lastIndex=0,Pr.test(c)||(p=Cn(c),m=Cn(u),m?p!==m&&(c=Br(e,_,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,i,s,0,0,_),a.push(_),E.push(_,0,o[_]);else if(f!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],_n(c)&&~c.indexOf("random(")&&(c=Za(c)),Cn(c+"")||c==="auto"||(c+=li.units[_]||Cn(tr(e,_))||""),(c+"").charAt(1)==="="&&(c=tr(e,_))):c=tr(e,_),h=parseFloat(c),S=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),d=parseFloat(u),_ in ki&&(_==="autoAlpha"&&(h===1&&tr(e,"visibility")==="hidden"&&d&&(h=0),E.push("visibility",0,o.visibility),Ar(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=ki[_],~_.indexOf(",")&&(_=_.split(",")[0]))),A=_ in ur,A){if(this.styles.save(_),I=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=oi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=oi(e,"perspective"),R?e.style.perspective=R:Or(e,"perspective")}d=parseFloat(u)}if(M||(b=e._gsap,b.renderTransform&&!t.parseTransform||to(e,t.parseTransform),T=t.smoothOrigin!==!1&&b.smooth,M=this._pt=new Zn(this._pt,o,Zt,0,1,b.renderTransform,b,0,-1),M.dep=1),_==="scale")this._pt=new Zn(this._pt,b,"scaleY",b.scaleY,(S?Xs(b.scaleY,S+d):d)-b.scaleY||0,Ou),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){E.push(Jn,0,o[Jn]),u=xy(u),b.svg?ku(e,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==b.zOrigin&&Ar(this,b,"zOrigin",b.zOrigin,m),Ar(this,o,_,Ul(c),Ul(u)));continue}else if(_==="svgOrigin"){ku(e,u,1,T,0,this);continue}else if(_ in am){Ey(this,b,_,h,S?Xs(h,S+u):u);continue}else if(_==="smoothOrigin"){Ar(this,b,"smooth",b.smooth,u);continue}else if(_==="force3D"){b[_]=u;continue}else if(_==="transform"){Ty(this,u,e);continue}}else _ in o||(_=aa(_)||_);if(A||(d||d===0)&&(h||h===0)&&!ry.test(u)&&_ in o)p=(c+"").substr((h+"").length),d||(d=0),m=Cn(u)||(_ in li.units?li.units[_]:p),p!==m&&(h=Br(e,_,c,m)),this._pt=new Zn(this._pt,A?b:o,_,h,(S?Xs(h,S+d):d)-h,!A&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?ly:Ou),this._pt.u=m||0,A&&I!==u?(this._pt.b=c,this._pt.e=I,this._pt.r=oy):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=ay);else if(_ in o)vy.call(this,e,_,c,S?S+u:u);else if(_ in e)this.add(e,_,c||e[_],S?S+u:u,i,s);else if(_!=="parseTransform"){_f(_,u);continue}A||(_ in o?E.push(_,0,o[_]):typeof e[_]=="function"?E.push(_,2,e[_]()):E.push(_,1,c||e[_])),a.push(_)}}g&&Jp(this)},render:function(e,t){if(t.tween._time||!wf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:tr,aliases:ki,getSetter:function(e,t,n){var i=ki[t];return i&&i.indexOf(",")<0&&(t=i),t in ur&&t!==Jn&&(e._gsap.x||tr(e,"x"))?n&&ed===n?t==="scale"?hy:fy:(ed=n||{})&&(t==="scale"?dy:py):e.style&&!df(e.style[t])?cy:~t.indexOf("-")?uy:Tf(e,t)},core:{_removeProperty:Or,_getMatrix:Cf}};Qn.utils.checkPrefix=aa;Qn.core.getStyleSaver=nm;(function(r,e,t,n){var i=Kn(r+","+e+","+t,function(s){ur[s]=1});Kn(e,function(s){li.units[s]="deg",am[s]=1}),ki[i[13]]=r+","+e,Kn(n,function(s){var a=s.split(":");ki[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){li.units[r]="px"});Qn.registerPlugin(cm);var no=Qn.registerPlugin(cm)||Qn;no.core.Tween;function by(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Ay(r,e,t){return e&&by(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var xn,ul,Xn,wr,Rr,$s,um,Jr,Ks,fm,sr,Ai,hm,dm=function(){return xn||typeof window<"u"&&(xn=window.gsap)&&xn.registerPlugin&&xn},pm=1,Gs=[],ft=[],Vi=[],Fa=Date.now,Gu=function(e,t){return t},wy=function(){var e=Ks.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ft),i.push.apply(i,Vi),ft=n,Vi=i,Gu=function(a,o){return t[a](o)}},Dr=function(e,t){return~Vi.indexOf(e)&&Vi[Vi.indexOf(e)+1][t]},Oa=function(e){return!!~fm.indexOf(e)},Nn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},In=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Ho="scrollLeft",Vo="scrollTop",Hu=function(){return sr&&sr.isPressed||ft.cache++},Fl=function(e,t){var n=function i(s){if(s||s===0){pm&&Xn.history.scrollRestoration!=="manual"&&(Xn.history.scrollRestoration="manual");var a=sr&&sr.isPressed;s=i.v=Math.round(s)||(sr&&sr.iOS?1:0),e(s),i.cacheID=ft.cache,a&&Gu("ss",s)}else(t||ft.cache!==i.cacheID||Gu("ref"))&&(i.cacheID=ft.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},zn={s:Ho,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Fl(function(r){return arguments.length?Xn.scrollTo(r,ln.sc()):Xn.pageXOffset||wr[Ho]||Rr[Ho]||$s[Ho]||0})},ln={s:Vo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:zn,sc:Fl(function(r){return arguments.length?Xn.scrollTo(zn.sc(),r):Xn.pageYOffset||wr[Vo]||Rr[Vo]||$s[Vo]||0})},Hn=function(e,t){return(t&&t._ctx&&t._ctx.selector||xn.utils.toArray)(e)[0]||(typeof e=="string"&&xn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Ry=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},zr=function(e,t){var n=t.s,i=t.sc;Oa(e)&&(e=wr.scrollingElement||Rr);var s=ft.indexOf(e),a=i===ln.sc?1:2;!~s&&(s=ft.push(e)-1),ft[s+a]||Nn(e,"scroll",Hu);var o=ft[s+a],l=o||(ft[s+a]=Fl(Dr(e,n),!0)||(Oa(e)?i:Fl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=xn.getProperty(e,"scrollBehavior")==="smooth"),l},Vu=function(e,t,n){var i=e,s=e,a=Fa(),o=a,l=t||50,c=Math.max(500,l*3),u=function(v,_){var p=Fa();_||p-a>l?(s=i,i=v,o=a,a=p):n?i+=v:i=s+(v-s)/(p-o)*(a-o)},d=function(){s=i=n?0:i,o=a=0},h=function(v){var _=o,p=s,m=Fa();return(v||v===0)&&v!==i&&u(v),a===o||m-o>c?0:(i+(n?p:-p))/((n?m:a)-_)*1e3};return{update:u,reset:d,getVelocity:h}},Sa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},cd=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},mm=function(){Ks=xn.core.globals().ScrollTrigger,Ks&&Ks.core&&wy()},_m=function(e){return xn=e||dm(),!ul&&xn&&typeof document<"u"&&document.body&&(Xn=window,wr=document,Rr=wr.documentElement,$s=wr.body,fm=[Xn,wr,Rr,$s],xn.utils.clamp,hm=xn.core.context||function(){},Jr="onpointerenter"in $s?"pointer":"mouse",um=en.isTouch=Xn.matchMedia&&Xn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Xn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ai=en.eventTypes=("ontouchstart"in Rr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Rr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return pm=0},500),ul=1),Ks||mm(),ul};zn.op=ln;ft.cache=0;var en=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){ul||_m(xn)||console.warn("Please gsap.registerPlugin(Observer)"),Ks||mm();var i=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,v=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,S=n.onDrag,A=n.onPress,M=n.onRelease,b=n.onRight,T=n.onLeft,g=n.onUp,E=n.onDown,I=n.onChangeX,R=n.onChangeY,O=n.onChange,F=n.onToggleX,q=n.onToggleY,D=n.onHover,V=n.onHoverEnd,$=n.onMove,G=n.ignoreCheck,ne=n.isNormalizer,K=n.onGestureStart,P=n.onGestureEnd,ue=n.onWheel,be=n.onEnable,Fe=n.onDisable,J=n.onClick,ge=n.scrollSpeed,ye=n.capture,de=n.allowClicks,pe=n.lockAxis,j=n.onLockAxis;this.target=o=Hn(o)||Rr,this.vars=n,f&&(f=xn.utils.toArray(f)),i=i||1e-9,s=s||0,v=v||1,ge=ge||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Xn.getComputedStyle($s).lineHeight)||22);var tt,Ie,Ke,Oe,Be,it,at,te=this,Qe=0,Ft=0,yt=n.passive||!u&&n.passive!==!1,Je=zr(o,zn),Et=zr(o,ln),Gt=Je(),z=Et(),rt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ai[0]==="pointerdown",ot=Oa(o),Ye=o.ownerDocument||wr,Se=[0,0,0],pt=[0,0,0],Pe=0,qe=function(){return Pe=Fa()},w=function(fe,C){return(te.event=fe)&&f&&Ry(fe.target,f)||C&&rt&&fe.pointerType!=="touch"||G&&G(fe,C)},y=function(){te._vx.reset(),te._vy.reset(),Ie.pause(),d&&d(te)},X=function(){var fe=te.deltaX=cd(Se),C=te.deltaY=cd(pt),L=Math.abs(fe)>=i,H=Math.abs(C)>=i;O&&(L||H)&&O(te,fe,C,Se,pt),L&&(b&&te.deltaX>0&&b(te),T&&te.deltaX<0&&T(te),I&&I(te),F&&te.deltaX<0!=Qe<0&&F(te),Qe=te.deltaX,Se[0]=Se[1]=Se[2]=0),H&&(E&&te.deltaY>0&&E(te),g&&te.deltaY<0&&g(te),R&&R(te),q&&te.deltaY<0!=Ft<0&&q(te),Ft=te.deltaY,pt[0]=pt[1]=pt[2]=0),(Oe||Ke)&&($&&$(te),Ke&&(p&&Ke===1&&p(te),S&&S(te),Ke=0),Oe=!1),it&&!(it=!1)&&j&&j(te),Be&&(ue(te),Be=!1),tt=0},me=function(fe,C,L){Se[L]+=fe,pt[L]+=C,te._vx.update(fe),te._vy.update(C),c?tt||(tt=requestAnimationFrame(X)):X()},he=function(fe,C){pe&&!at&&(te.axis=at=Math.abs(fe)>Math.abs(C)?"x":"y",it=!0),at!=="y"&&(Se[2]+=fe,te._vx.update(fe,!0)),at!=="x"&&(pt[2]+=C,te._vy.update(C,!0)),c?tt||(tt=requestAnimationFrame(X)):X()},ve=function(fe){if(!w(fe,1)){fe=Sa(fe,u);var C=fe.clientX,L=fe.clientY,H=C-te.x,k=L-te.y,ie=te.isDragging;te.x=C,te.y=L,(ie||(H||k)&&(Math.abs(te.startX-C)>=s||Math.abs(te.startY-L)>=s))&&(Ke||(Ke=ie?2:1),ie||(te.isDragging=!0),he(H,k))}},Me=te.onPress=function(ae){w(ae,1)||ae&&ae.button||(te.axis=at=null,Ie.pause(),te.isPressed=!0,ae=Sa(ae),Qe=Ft=0,te.startX=te.x=ae.clientX,te.startY=te.y=ae.clientY,te._vx.reset(),te._vy.reset(),Nn(ne?o:Ye,Ai[1],ve,yt,!0),te.deltaX=te.deltaY=0,A&&A(te))},Y=te.onRelease=function(ae){if(!w(ae,1)){In(ne?o:Ye,Ai[1],ve,!0);var fe=!isNaN(te.y-te.startY),C=te.isDragging,L=C&&(Math.abs(te.x-te.startX)>3||Math.abs(te.y-te.startY)>3),H=Sa(ae);!L&&fe&&(te._vx.reset(),te._vy.reset(),u&&de&&xn.delayedCall(.08,function(){if(Fa()-Pe>300&&!ae.defaultPrevented){if(ae.target.click)ae.target.click();else if(Ye.createEvent){var k=Ye.createEvent("MouseEvents");k.initMouseEvent("click",!0,!0,Xn,1,H.screenX,H.screenY,H.clientX,H.clientY,!1,!1,!1,!1,0,null),ae.target.dispatchEvent(k)}}})),te.isDragging=te.isGesturing=te.isPressed=!1,d&&C&&!ne&&Ie.restart(!0),Ke&&X(),m&&C&&m(te),M&&M(te,L)}},ce=function(fe){return fe.touches&&fe.touches.length>1&&(te.isGesturing=!0)&&K(fe,te.isDragging)},_e=function(){return(te.isGesturing=!1)||P(te)},N=function(fe){if(!w(fe)){var C=Je(),L=Et();me((C-Gt)*ge,(L-z)*ge,1),Gt=C,z=L,d&&Ie.restart(!0)}},le=function(fe){if(!w(fe)){fe=Sa(fe,u),ue&&(Be=!0);var C=(fe.deltaMode===1?l:fe.deltaMode===2?Xn.innerHeight:1)*v;me(fe.deltaX*C,fe.deltaY*C,0),d&&!ne&&Ie.restart(!0)}},oe=function(fe){if(!w(fe)){var C=fe.clientX,L=fe.clientY,H=C-te.x,k=L-te.y;te.x=C,te.y=L,Oe=!0,d&&Ie.restart(!0),(H||k)&&he(H,k)}},B=function(fe){te.event=fe,D(te)},Z=function(fe){te.event=fe,V(te)},re=function(fe){return w(fe)||Sa(fe,u)&&J(te)};Ie=te._dc=xn.delayedCall(h||.25,y).pause(),te.deltaX=te.deltaY=0,te._vx=Vu(0,50,!0),te._vy=Vu(0,50,!0),te.scrollX=Je,te.scrollY=Et,te.isDragging=te.isGesturing=te.isPressed=!1,hm(this),te.enable=function(ae){return te.isEnabled||(Nn(ot?Ye:o,"scroll",Hu),a.indexOf("scroll")>=0&&Nn(ot?Ye:o,"scroll",N,yt,ye),a.indexOf("wheel")>=0&&Nn(o,"wheel",le,yt,ye),(a.indexOf("touch")>=0&&um||a.indexOf("pointer")>=0)&&(Nn(o,Ai[0],Me,yt,ye),Nn(Ye,Ai[2],Y),Nn(Ye,Ai[3],Y),de&&Nn(o,"click",qe,!0,!0),J&&Nn(o,"click",re),K&&Nn(Ye,"gesturestart",ce),P&&Nn(Ye,"gestureend",_e),D&&Nn(o,Jr+"enter",B),V&&Nn(o,Jr+"leave",Z),$&&Nn(o,Jr+"move",oe)),te.isEnabled=!0,te.isDragging=te.isGesturing=te.isPressed=Oe=Ke=!1,te._vx.reset(),te._vy.reset(),Gt=Je(),z=Et(),ae&&ae.type&&Me(ae),be&&be(te)),te},te.disable=function(){te.isEnabled&&(Gs.filter(function(ae){return ae!==te&&Oa(ae.target)}).length||In(ot?Ye:o,"scroll",Hu),te.isPressed&&(te._vx.reset(),te._vy.reset(),In(ne?o:Ye,Ai[1],ve,!0)),In(ot?Ye:o,"scroll",N,ye),In(o,"wheel",le,ye),In(o,Ai[0],Me,ye),In(Ye,Ai[2],Y),In(Ye,Ai[3],Y),In(o,"click",qe,!0),In(o,"click",re),In(Ye,"gesturestart",ce),In(Ye,"gestureend",_e),In(o,Jr+"enter",B),In(o,Jr+"leave",Z),In(o,Jr+"move",oe),te.isEnabled=te.isPressed=te.isDragging=!1,Fe&&Fe(te))},te.kill=te.revert=function(){te.disable();var ae=Gs.indexOf(te);ae>=0&&Gs.splice(ae,1),sr===te&&(sr=0)},Gs.push(te),ne&&Oa(o)&&(sr=te),te.enable(_)},Ay(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();en.version="3.15.1";en.create=function(r){return new en(r)};en.register=_m;en.getAll=function(){return Gs.slice()};en.getById=function(r){return Gs.filter(function(e){return e.vars.id===r})[0]};dm()&&xn.registerPlugin(en);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ke,Us,ut,Nt,ri,Pt,Pf,Ol,io,Ba,Aa,Wo,An,Yl,Wu,On,ud,fd,Fs,gm,Lc,vm,Fn,Xu,xm,Sm,xr,qu,Df,Zs,Lf,Lr,Yu,Ic,Xo=1,Rn=Date.now,Nc=Rn(),Si=0,wa=0,hd=function(e,t,n){var i=ni(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},dd=function(e,t){return t&&(!ni(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Cy=function r(){return wa&&requestAnimationFrame(r)},pd=function(){return Yl=1},md=function(){return Yl=0},Ni=function(e){return e},Ra=function(e){return Math.round(e*1e5)/1e5||0},Mm=function(){return typeof window<"u"},ym=function(){return ke||Mm()&&(ke=window.gsap)&&ke.registerPlugin&&ke},ds=function(e){return!!~Pf.indexOf(e)},Em=function(e){return(e==="Height"?Lf:ut["inner"+e])||ri["client"+e]||Pt["client"+e]},Tm=function(e){return Dr(e,"getBoundingClientRect")||(ds(e)?function(){return ml.width=ut.innerWidth,ml.height=Lf,ml}:function(){return ir(e)})},Py=function(e,t,n){var i=n.d,s=n.d2,a=n.a;return(a=Dr(e,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(t?Em(s):e["client"+s])||0}},Dy=function(e,t){return!t||~Vi.indexOf(e)?Tm(e):function(){return ml}},Gi=function(e,t){var n=t.s,i=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+i)&&(a=Dr(e,n))?a()-Tm(e)()[s]:ds(e)?(ri[n]||Pt[n])-Em(i):e[n]-e["offset"+i])},qo=function(e,t){for(var n=0;n<Fs.length;n+=3)(!t||~t.indexOf(Fs[n+1]))&&e(Fs[n],Fs[n+1],Fs[n+2])},ni=function(e){return typeof e=="string"},Pn=function(e){return typeof e=="function"},Ca=function(e){return typeof e=="number"},Qr=function(e){return typeof e=="object"},Ma=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Ds=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Ls=Math.abs,bm="left",Am="top",If="right",Nf="bottom",os="width",ls="height",za="Right",ka="Left",Ga="Top",Ha="Bottom",rn="padding",mi="margin",oa="Width",Uf="Height",on="px",_i=function(e){return ut.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Ly=function(e){var t=_i(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},_d=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ir=function(e,t){var n=t&&_i(e)[Wu]!=="matrix(1, 0, 0, 1, 0, 0)"&&ke.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Bl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},wm=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Iy=function(e){return function(t){return ke.utils.snap(wm(e),t)}},Ff=function(e){var t=ke.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,a){a===void 0&&(a=.001);var o;if(!s)return t(i);if(s>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,s,a){a===void 0&&(a=.001);var o=t(i);return!s||Math.abs(o-i)<a||o-i<0==s<0?o:t(s<0?i-e:i+e)}},Ny=function(e){return function(t,n){return Ff(wm(e))(t,n.direction)}},Yo=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},mn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},pn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},$o=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},gd={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ko={toggleActions:"play",anticipatePin:0},zl={top:0,left:0,center:.5,bottom:1,right:1},fl=function(e,t){if(ni(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in zl?zl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Zo=function(e,t,n,i,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,v=Nt.createElement("div"),_=ds(n)||Dr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?Pt:n.tagName==="IFRAME"?n.contentDocument.body:n,S=e.indexOf("start")!==-1,A=S?c:u,M="border-color:"+A+";font-size:"+d+";color:"+A+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(M+=(i===ln?If:Nf)+":"+(a+parseFloat(h))+"px;"),o&&(M+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),v._isStart=S,v.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),v.style.cssText=M,v.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(v,m.children[0]):m.appendChild(v),v._offset=v["offset"+i.op.d2],hl(v,0,i,S),v},hl=function(e,t,n,i){var s={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+a+oa]=1,s["border"+o+oa]=0,s[n.p]=t+"px",ke.set(e,s)},ct=[],$u={},ro,vd=function(){return Rn()-Si>34&&(ro||(ro=requestAnimationFrame(lr)))},Is=function(){(!Fn||!Fn.isPressed||Fn.startX>Pt.clientWidth)&&(ft.cache++,Fn?ro||(ro=requestAnimationFrame(lr)):lr(),Si||ms("scrollStart"),Si=Rn())},Uc=function(){Sm=ut.innerWidth,xm=ut.innerHeight},Pa=function(e){ft.cache++,(e===!0||!An&&!vm&&!Nt.fullscreenElement&&!Nt.webkitFullscreenElement&&(!Xu||Sm!==ut.innerWidth||Math.abs(ut.innerHeight-xm)>ut.innerHeight*.25))&&Ol.restart(!0)},ps={},Uy=[],Rm=function r(){return pn(dt,"scrollEnd",r)||ns(!0)},ms=function(e){return ps[e]&&ps[e].map(function(t){return t()})||Uy},ti=[],Cm=function(e){for(var t=0;t<ti.length;t+=5)(!e||ti[t+4]&&ti[t+4].query===e)&&(ti[t].style.cssText=ti[t+1],ti[t].getBBox&&ti[t].setAttribute("transform",ti[t+2]||""),ti[t+3].uncache=1)},Pm=function(){ft.cache++,ft.forEach(function(e){return Pn(e)&&(e.rec=e())})},Of=function(e,t){var n;for(On=0;On<ct.length;On++)n=ct[On],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Lr=!0,t&&Cm(t),t||ms("revert")},Dm=function(e,t){ft.cache++,(t||!Bn)&&ft.forEach(function(n){return Pn(n)&&n.cacheID++&&(n.rec=0)}),ni(e)&&(Df=e,ut.history.scrollRestoration!==e&&(ut.history.scrollRestoration=e))},Bn,cs=0,xd,Fy=function(){if(xd!==cs){var e=xd=cs;requestAnimationFrame(function(){return e===cs&&ns(!0)})}},Lm=function(){Pt.appendChild(Zs),Lf=!Fn&&Zs.offsetHeight||ut.innerHeight,Pt.removeChild(Zs)},Sd=function(e){return io(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},ns=function(e,t){if(ri=Nt.documentElement,Pt=Nt.body,Pf=[ut,Nt,ri,Pt],Si&&!e&&!Lr){mn(dt,"scrollEnd",Rm);return}Lm(),Bn=dt.isRefreshing=!0,Lr||Pm();var n=ms("refreshInit");gm&&dt.sort(),t||Of(),ft.forEach(function(i){Pn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ct.slice(0).forEach(function(i){return i.refresh()}),Lr=!1,ct.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-a),i.refresh()}}),Yu=1,Sd(!0),ct.forEach(function(i){var s=Gi(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>s,o=i._startClamp&&i.start>=s;(a||o)&&i.setPositions(o?s-1:i.start,a?Math.max(o?s:i.start+1,s):i.end,!0)}),Sd(!1),Yu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ft.forEach(function(i){Pn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),Dm(Df,1),Ol.pause(),cs++,Bn=2,lr(2),ct.forEach(function(i){return Pn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Bn=dt.isRefreshing=!1,ms("refresh")},Ku=0,dl=1,Va,lr=function(e){if(e===2||!Bn&&!Lr){dt.isUpdating=!0,Va&&Va.update(0);var t=ct.length,n=Rn(),i=n-Nc>=50,s=t&&ct[0].scroll();if(dl=Ku>s?-1:1,Bn||(Ku=s),i&&(Si&&!Yl&&n-Si>200&&(Si=0,ms("scrollEnd")),Aa=Nc,Nc=n),dl<0){for(On=t;On-- >0;)ct[On]&&ct[On].update(0,i);dl=1}else for(On=0;On<t;On++)ct[On]&&ct[On].update(0,i);dt.isUpdating=!1}ro=0},Zu=[bm,Am,Nf,If,mi+Ha,mi+za,mi+Ga,mi+ka,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],pl=Zu.concat([os,ls,"boxSizing","max"+oa,"max"+Uf,"position",mi,rn,rn+Ga,rn+za,rn+Ha,rn+ka]),Oy=function(e,t,n){Js(n);var i=e._gsap;if(i.spacerIsNative)Js(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Fc=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Zu.length,a=t.style,o=e.style,l;s--;)l=Zu[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Nf]=o[If]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[os]=Bl(e,zn)+on,a[ls]=Bl(e,ln)+on,a[rn]=o[mi]=o[Am]=o[bm]="0",Js(i),o[os]=o["max"+oa]=n[os],o[ls]=o["max"+Uf]=n[ls],o[rn]=n[rn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},By=/([A-Z])/g,Js=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,a;for((e.t._gsap||ke.core.getCache(e.t)).uncache=1;i<n;i+=2)a=e[i+1],s=e[i],a?t[s]=a:t[s]&&t.removeProperty(s.replace(By,"-$1").toLowerCase())}},Jo=function(e){for(var t=pl.length,n=e.style,i=[],s=0;s<t;s++)i.push(pl[s],n[pl[s]]);return i.t=e,i},zy=function(e,t,n){for(var i=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],i.push(o,o in t?t[o]:e[a+1]);return i.t=e.t,i},ml={left:0,top:0},Md=function(e,t,n,i,s,a,o,l,c,u,d,h,f,v){Pn(e)&&(e=e(l)),ni(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?fl("0"+e.substr(3),n):0));var _=f?f.time():0,p,m,S;if(f&&f.seek(0),isNaN(e)||(e=+e),Ca(e))f&&(e=ke.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,e)),o&&hl(o,n,i,!0);else{Pn(t)&&(t=t(l));var A=(e||"0").split(" "),M,b,T,g;S=Hn(t,l)||Pt,M=ir(S)||{},(!M||!M.left&&!M.top)&&_i(S).display==="none"&&(g=S.style.display,S.style.display="block",M=ir(S),g?S.style.display=g:S.style.removeProperty("display")),b=fl(A[0],M[i.d]),T=fl(A[1]||"0",n),e=M[i.p]-c[i.p]-u+b+s-T,o&&hl(o,T,i,n-T<20||o._isStart&&T>20),n-=n-T}if(v&&(l[v]=e||-.001,e<0&&(e=0)),a){var E=e+n,I=a._isStart;p="scroll"+i.d2,hl(a,E,i,I&&E>20||!I&&(d?Math.max(Pt[p],ri[p]):a.parentNode[p])<=E+1),d&&(c=ir(o),d&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+on))}return f&&S&&(p=ir(S),f.seek(h),m=ir(S),f._caScrollDist=p[i.p]-m[i.p],e=e/f._caScrollDist*h),f&&f.seek(_),f?e:Math.round(e)},ky=/(webkit|moz|length|cssText|inset)/i,yd=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,a,o;if(t===Pt){e._stOrig=s.cssText,o=_i(e);for(a in o)!+a&&!ky.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=i}else s.cssText=e._stOrig;ke.core.getCache(e).uncache=1,t.appendChild(e)}},Im=function(e,t,n){var i=t,s=i;return function(a){var o=Math.round(e());return o!==i&&o!==s&&Math.abs(o-i)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=i,i=Math.round(a),i}},Qo=function(e,t,n){var i={};i[t.p]="+="+n,ke.set(e,i)},Ed=function(e,t){var n=zr(e,t),i="_scroll"+t.p2,s=function a(o,l,c,u,d){var h=a.tween,f=l.onComplete,v={};c=c||n();var _=Im(n,c,function(){h.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,h&&h.kill(),l[i]=o,l.inherit=!1,l.modifiers=v,v[i]=function(){return _(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){ft.cache++,a.tween&&lr()},l.onComplete=function(){a.tween=0,f&&f.call(h)},h=a.tween=ke.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},mn(e,"wheel",n.wheelHandler),dt.isTouch&&mn(e,"touchmove",n.wheelHandler),s},dt=(function(){function r(t,n){Us||r.register(ke)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),qu(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!wa){this.update=this.refresh=this.kill=Ni;return}n=_d(ni(n)||Ca(n)||n.nodeType?{trigger:n}:n,Ko);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,v=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,S=s.onSnapComplete,A=s.once,M=s.snap,b=s.pinReparent,T=s.pinSpacer,g=s.containerAnimation,E=s.fastScrollEnd,I=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?zn:ln,O=!d&&d!==0,F=Hn(n.scroller||ut),q=ke.core.getCache(F),D=ds(F),V=("pinType"in n?n.pinType:Dr(F,"pinType")||D&&"fixed")==="fixed",$=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=O&&n.toggleActions.split(" "),ne="markers"in n?n.markers:Ko.markers,K=D?0:parseFloat(_i(F)["border"+R.p2+oa])||0,P=this,ue=n.onRefreshInit&&function(){return n.onRefreshInit(P)},be=Py(F,D,R),Fe=Dy(F,D),J=0,ge=0,ye=0,de=zr(F,R),pe,j,tt,Ie,Ke,Oe,Be,it,at,te,Qe,Ft,yt,Je,Et,Gt,z,rt,ot,Ye,Se,pt,Pe,qe,w,y,X,me,he,ve,Me,Y,ce,_e,N,le,oe,B,Z;if(P._startClamp=P._endClamp=!1,P._dir=R,p*=45,P.scroller=F,P.scroll=g?g.time.bind(g):de,Ie=de(),Lr&&de.rec==null&&(de.rec=Ie),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(gm=1,n.refreshPriority===-9999&&(Va=P)),q.tweenScroll=q.tweenScroll||{top:Ed(F,ln),left:Ed(F,zn)},P.tweenTo=pe=q.tweenScroll[R.p],P.scrubDuration=function(L){ce=Ca(L)&&L,ce?Y?Y.duration(L):Y=ke.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ce,paused:!0,onComplete:function(){return m&&m(P)}}):(Y&&Y.progress(1).kill(),Y=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),ve=0,l||(l=i.vars.id)),M&&((!Qr(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in Pt.style&&ke.set(D?[Pt,ri]:F,{scrollBehavior:"auto"}),ft.forEach(function(L){return Pn(L)&&L.target===(D?Nt.scrollingElement||ri:F)&&(L.smooth=!1)}),tt=Pn(M.snapTo)?M.snapTo:M.snapTo==="labels"?Iy(i):M.snapTo==="labelsDirectional"?Ny(i):M.directional!==!1?function(L,H){return Ff(M.snapTo)(L,Rn()-ge<500?0:H.direction)}:ke.utils.snap(M.snapTo),_e=M.duration||{min:.1,max:2},_e=Qr(_e)?Ba(_e.min,_e.max):Ba(_e,_e),N=ke.delayedCall(M.delay||ce/2||.1,function(){var L=de(),H=Rn()-ge<500,k=pe.tween;if((H||Math.abs(P.getVelocity())<10)&&!k&&!Yl&&J!==L){var ie=(L-Oe)/Je,we=i&&!O?i.totalProgress():ie,xe=H?0:(we-Me)/(Rn()-Aa)*1e3||0,Re=ke.utils.clamp(-ie,1-ie,Ls(xe/2)*xe/.185),Ae=ie+(M.inertia===!1?0:Re),Ne,Le,We=M,ze=We.onStart,Ge=We.onInterrupt,ht=We.onComplete;if(Ne=tt(Ae,P),Ca(Ne)||(Ne=Ae),Le=Math.max(0,Math.round(Oe+Ne*Je)),L<=Be&&L>=Oe&&Le!==L){if(k&&!k._initted&&k.data<=Ls(Le-L))return;M.inertia===!1&&(Re=Ne-ie),pe(Le,{duration:_e(Ls(Math.max(Ls(Ae-we),Ls(Ne-we))*.185/xe/.05||0)),ease:M.ease||"power3",data:Ls(Le-L),onInterrupt:function(){return N.restart(!0)&&Ge&&Ds(P,Ge)},onComplete:function(){P.update(),J=de(),i&&!O&&(Y?Y.resetTo("totalProgress",Ne,i._tTime/i._tDur):i.progress(Ne)),ve=Me=i&&!O?i.totalProgress():P.progress,S&&S(P),ht&&Ds(P,ht)}},L,Re*Je,Le-L-Re*Je),ze&&Ds(P,ze,pe.tween)}}else P.isActive&&J!==L&&N.restart(!0)}).pause()),l&&($u[l]=P),h=P.trigger=Hn(h||f!==!0&&f),Z=h&&h._gsap&&h._gsap.stRevert,Z&&(Z=Z(P)),f=f===!0?h:Hn(f),ni(o)&&(o={targets:h,className:o}),f&&(v===!1||v===mi||(v=!v&&f.parentNode&&f.parentNode.style&&_i(f.parentNode).display==="flex"?!1:rn),P.pin=f,j=ke.core.getCache(f),j.spacer?Et=j.pinState:(T&&(T=Hn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),j.spacerIsNative=!!T,T&&(j.spacerState=Jo(T))),j.spacer=rt=T||Nt.createElement("div"),rt.classList.add("pin-spacer"),l&&rt.classList.add("pin-spacer-"+l),j.pinState=Et=Jo(f)),n.force3D!==!1&&ke.set(f,{force3D:!0}),P.spacer=rt=j.spacer,he=_i(f),qe=he[v+R.os2],Ye=ke.getProperty(f),Se=ke.quickSetter(f,R.a,on),Fc(f,rt,he),z=Jo(f)),ne){Ft=Qr(ne)?_d(ne,gd):gd,te=Zo("scroller-start",l,F,R,Ft,0),Qe=Zo("scroller-end",l,F,R,Ft,0,te),ot=te["offset"+R.op.d2];var re=Hn(Dr(F,"content")||F);it=this.markerStart=Zo("start",l,re,R,Ft,ot,0,g),at=this.markerEnd=Zo("end",l,re,R,Ft,ot,0,g),g&&(B=ke.quickSetter([it,at],R.a,on)),!V&&!(Vi.length&&Dr(F,"fixedMarkers")===!0)&&(Ly(D?Pt:F),ke.set([te,Qe],{force3D:!0}),y=ke.quickSetter(te,R.a,on),me=ke.quickSetter(Qe,R.a,on))}if(g){var ae=g.vars.onUpdate,fe=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){P.update(0,0,1),ae&&ae.apply(g,fe||[])})}if(P.previous=function(){return ct[ct.indexOf(P)-1]},P.next=function(){return ct[ct.indexOf(P)+1]},P.revert=function(L,H){if(!H)return P.kill(!0);var k=L!==!1||!P.enabled,ie=An;k!==P.isReverted&&(k&&(le=Math.max(de(),P.scroll.rec||0),ye=P.progress,oe=i&&i.progress()),it&&[it,at,te,Qe].forEach(function(we){return we.style.display=k?"none":"block"}),k&&(An=P,P.update(k)),f&&(!b||!P.isActive)&&(k?Oy(f,rt,Et):Fc(f,rt,_i(f),w)),k||P.update(k),An=ie,P.isReverted=k)},P.refresh=function(L,H,k,ie){if(!((An||!P.enabled)&&!H)){if(f&&L&&Si){mn(r,"scrollEnd",Rm);return}!Bn&&ue&&ue(P),An=P,pe.tween&&!k&&(pe.tween.kill(),pe.tween=0),Y&&Y.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var we=be(),xe=Fe(),Re=g?g.duration():Gi(F,R),Ae=Je<=.01||!Je,Ne=0,Le=ie||0,We=Qr(k)?k.end:n.end,ze=n.endTrigger||h,Ge=Qr(k)?k.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),ht=P.pinnedContainer=n.pinnedContainer&&Hn(n.pinnedContainer,P),Dt=h&&Math.max(0,ct.indexOf(P))||0,bt=Dt,je,gt,Lt,an,Bt,It,fn,$e,vt,lt,x,U,ee;for(ne&&Qr(k)&&(U=ke.getProperty(te,R.p),ee=ke.getProperty(Qe,R.p));bt-- >0;)It=ct[bt],It.end||It.refresh(0,1)||(An=P),fn=It.pin,fn&&(fn===h||fn===f||fn===ht)&&!It.isReverted&&(lt||(lt=[]),lt.unshift(It),It.revert(!0,!0)),It!==ct[bt]&&(Dt--,bt--);for(Pn(Ge)&&(Ge=Ge(P)),Ge=hd(Ge,"start",P),Oe=Md(Ge,h,we,R,de(),it,te,P,xe,K,V,Re,g,P._startClamp&&"_startClamp")||(f?-.001:0),Pn(We)&&(We=We(P)),ni(We)&&!We.indexOf("+=")&&(~We.indexOf(" ")?We=(ni(Ge)?Ge.split(" ")[0]:"")+We:(Ne=fl(We.substr(2),we),We=ni(Ge)?Ge:(g?ke.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Oe):Oe)+Ne,ze=h)),We=hd(We,"end",P),Be=Math.max(Oe,Md(We||(ze?"100% 0":Re),ze,we,R,de()+Ne,at,Qe,P,xe,K,V,Re,g,P._endClamp&&"_endClamp"))||-.001,Ne=0,bt=Dt;bt--;)It=ct[bt]||{},fn=It.pin,fn&&It.start-It._pinPush<=Oe&&!g&&It.end>0&&(je=It.end-(P._startClamp?Math.max(0,It.start):It.start),(fn===h&&It.start-It._pinPush<Oe||fn===ht)&&isNaN(Ge)&&(Ne+=je*(1-It.progress)),fn===f&&(Le+=je));if(Oe+=Ne,Be+=Ne,P._startClamp&&(P._startClamp+=Ne),P._endClamp&&!Bn&&(P._endClamp=Be||-.001,Be=Math.min(Be,Gi(F,R))),Je=Be-Oe||(Oe-=.01)&&.001,Ae&&(ye=ke.utils.clamp(0,1,ke.utils.normalize(Oe,Be,le))),P._pinPush=Le,it&&Ne&&(je={},je[R.a]="+="+Ne,ht&&(je[R.p]="-="+de()),ke.set([it,at],je)),f&&!(Yu&&P.end>=Gi(F,R)))je=_i(f),an=R===ln,Lt=de(),pt=parseFloat(Ye(R.a))+Le,!Re&&Be>1&&(x=(D?Nt.scrollingElement||ri:F).style,x={style:x,value:x["overflow"+R.a.toUpperCase()]},D&&_i(Pt)["overflow"+R.a.toUpperCase()]!=="scroll"&&(x.style["overflow"+R.a.toUpperCase()]="scroll")),Fc(f,rt,je),z=Jo(f),gt=ir(f,!0),$e=V&&zr(F,an?zn:ln)(),v?(w=[v+R.os2,Je+Le+on],w.t=rt,bt=v===rn?Bl(f,R)+Je+Le:0,bt&&(w.push(R.d,bt+on),rt.style.flexBasis!=="auto"&&(rt.style.flexBasis=bt+on)),Js(w),ht&&ct.forEach(function(W){W.pin===ht&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),V&&de(le)):(bt=Bl(f,R),bt&&rt.style.flexBasis!=="auto"&&(rt.style.flexBasis=bt+on)),V&&(Bt={top:gt.top+(an?Lt-Oe:$e)+on,left:gt.left+(an?$e:Lt-Oe)+on,boxSizing:"border-box",position:"fixed"},Bt[os]=Bt["max"+oa]=Math.ceil(gt.width)+on,Bt[ls]=Bt["max"+Uf]=Math.ceil(gt.height)+on,Bt[mi]=Bt[mi+Ga]=Bt[mi+za]=Bt[mi+Ha]=Bt[mi+ka]="0",Bt[rn]=je[rn],Bt[rn+Ga]=je[rn+Ga],Bt[rn+za]=je[rn+za],Bt[rn+Ha]=je[rn+Ha],Bt[rn+ka]=je[rn+ka],Gt=zy(Et,Bt,b),Bn&&de(0)),i?(vt=i._initted,Lc(1),i.render(i.duration(),!0,!0),Pe=Ye(R.a)-pt+Je+Le,X=Math.abs(Je-Pe)>1,V&&X&&Gt.splice(Gt.length-2,2),i.render(0,!0,!0),vt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Lc(0)):Pe=Je,x&&(x.value?x.style["overflow"+R.a.toUpperCase()]=x.value:x.style.removeProperty("overflow-"+R.a));else if(h&&de()&&!g)for(gt=h.parentNode;gt&&gt!==Pt;)gt._pinOffset&&(Oe-=gt._pinOffset,Be-=gt._pinOffset),gt=gt.parentNode;lt&&lt.forEach(function(W){return W.revert(!1,!0)}),P.start=Oe,P.end=Be,Ie=Ke=Bn?le:de(),!g&&!Bn&&!Lr&&(Ie<le&&de(le),P.scroll.rec=0),P.revert(!1,!0),ge=Rn(),N&&(J=-1,N.restart(!0)),An=0,i&&O&&(i._initted||oe)&&i.progress()!==oe&&i.progress(oe||0,!0).render(i.time(),!0,!0),(Ae||ye!==P.progress||g||_||i&&!i._initted)&&(i&&!O&&(i._initted||ye||i.vars.immediateRender!==!1)&&i.totalProgress(g&&Oe<-.001&&!ye?ke.utils.normalize(Oe,Be,0):ye,!0),P.progress=Ae||(Ie-Oe)/Je===ye?0:ye),f&&v&&(rt._pinOffset=Math.round(P.progress*Pe)),Y&&Y.invalidate(),isNaN(U)||(U-=ke.getProperty(te,R.p),ee-=ke.getProperty(Qe,R.p),Qo(te,R,U),Qo(it,R,U-(ie||0)),Qo(Qe,R,ee),Qo(at,R,ee-(ie||0))),Ae&&!Bn&&P.update(),u&&!Bn&&!yt&&(yt=!0,u(P),yt=!1)}},P.getVelocity=function(){return(de()-Ke)/(Rn()-Aa)*1e3||0},P.endAnimation=function(){Ma(P.callbackAnimation),i&&(Y?Y.progress(1):i.paused()?O||Ma(i,P.direction<0,1):Ma(i,i.reversed()))},P.labelToScroll=function(L){return i&&i.labels&&(Oe||P.refresh()||Oe)+i.labels[L]/i.duration()*Je||0},P.getTrailing=function(L){var H=ct.indexOf(P),k=P.direction>0?ct.slice(0,H).reverse():ct.slice(H+1);return(ni(L)?k.filter(function(ie){return ie.vars.preventOverlaps===L}):k).filter(function(ie){return P.direction>0?ie.end<=Oe:ie.start>=Be})},P.update=function(L,H,k){if(!(g&&!k&&!L)){var ie=Bn===!0?le:P.scroll(),we=L?0:(ie-Oe)/Je,xe=we<0?0:we>1?1:we||0,Re=P.progress,Ae,Ne,Le,We,ze,Ge,ht,Dt;if(H&&(Ke=Ie,Ie=g?de():ie,M&&(Me=ve,ve=i&&!O?i.totalProgress():xe)),p&&f&&!An&&!Xo&&Si&&(!xe&&Oe<ie+(ie-Ke)/(Rn()-Aa)*p?xe=1e-4:xe===1&&Be>ie+(ie-Ke)/(Rn()-Aa)*p&&(xe=.9999)),xe!==Re&&P.enabled){if(Ae=P.isActive=!!xe&&xe<1,Ne=!!Re&&Re<1,Ge=Ae!==Ne,ze=Ge||!!xe!=!!Re,P.direction=xe>Re?1:-1,P.progress=xe,ze&&!An&&(Le=xe&&!Re?0:xe===1?1:Re===1?2:3,O&&(We=!Ge&&G[Le+1]!=="none"&&G[Le+1]||G[Le],Dt=i&&(We==="complete"||We==="reset"||We in i))),I&&(Ge||Dt)&&(Dt||d||!i)&&(Pn(I)?I(P):P.getTrailing(I).forEach(function(Lt){return Lt.endAnimation()})),O||(Y&&!An&&!Xo?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",xe,i._tTime/i._tDur):(Y.vars.totalProgress=xe,Y.invalidate().restart())):i&&i.totalProgress(xe,!!(An&&(ge||L)))),f){if(L&&v&&(rt.style[v+R.os2]=qe),!V)Se(Ra(pt+Pe*xe));else if(ze){if(ht=!L&&xe>Re&&Be+1>ie&&ie+1>=Gi(F,R),b)if(!L&&(Ae||ht)){var bt=ir(f,!0),je=ie-Oe;yd(f,Pt,bt.top+(R===ln?je:0)+on,bt.left+(R===ln?0:je)+on)}else yd(f,rt);Js(Ae||ht?Gt:z),X&&xe<1&&Ae||Se(pt+(xe===1&&!ht?Pe:0))}}M&&!pe.tween&&!An&&!Xo&&N.restart(!0),o&&(Ge||A&&xe&&(xe<1||!Ic))&&io(o.targets).forEach(function(Lt){return Lt.classList[Ae||A?"add":"remove"](o.className)}),a&&!O&&!L&&a(P),ze&&!An?(O&&(Dt&&(We==="complete"?i.pause().totalProgress(1):We==="reset"?i.restart(!0).pause():We==="restart"?i.restart(!0):i[We]()),a&&a(P)),(Ge||!Ic)&&(c&&Ge&&Ds(P,c),$[Le]&&Ds(P,$[Le]),A&&(xe===1?P.kill(!1,1):$[Le]=0),Ge||(Le=xe===1?1:3,$[Le]&&Ds(P,$[Le]))),E&&!Ae&&Math.abs(P.getVelocity())>(Ca(E)?E:2500)&&(Ma(P.callbackAnimation),Y?Y.progress(1):Ma(i,We==="reverse"?1:!xe,1))):O&&a&&!An&&a(P)}if(me){var gt=g?ie/g.duration()*(g._caScrollDist||0):ie;y(gt+(te._isFlipped?1:0)),me(gt)}B&&B(-ie/g.duration()*(g._caScrollDist||0))}},P.enable=function(L,H){P.enabled||(P.enabled=!0,mn(F,"resize",Pa),D||mn(F,"scroll",Is),ue&&mn(r,"refreshInit",ue),L!==!1&&(P.progress=ye=0,Ie=Ke=J=de()),H!==!1&&P.refresh())},P.getTween=function(L){return L&&pe?pe.tween:Y},P.setPositions=function(L,H,k,ie){if(g){var we=g.scrollTrigger,xe=g.duration(),Re=we.end-we.start;L=we.start+Re*L/xe,H=we.start+Re*H/xe}P.refresh(!1,!1,{start:dd(L,k&&!!P._startClamp),end:dd(H,k&&!!P._endClamp)},ie),P.update()},P.adjustPinSpacing=function(L){if(w&&L){var H=w.indexOf(R.d)+1;w[H]=parseFloat(w[H])+L+on,w[1]=parseFloat(w[1])+L+on,Js(w)}},P.disable=function(L,H){if(L!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,H||Y&&Y.pause(),le=0,j&&(j.uncache=1),ue&&pn(r,"refreshInit",ue),N&&(N.pause(),pe.tween&&pe.tween.kill()&&(pe.tween=0)),!D)){for(var k=ct.length;k--;)if(ct[k].scroller===F&&ct[k]!==P)return;pn(F,"resize",Pa),D||pn(F,"scroll",Is)}},P.kill=function(L,H){P.disable(L,H),Y&&!H&&Y.kill(),l&&delete $u[l];var k=ct.indexOf(P);k>=0&&ct.splice(k,1),k===On&&dl>0&&On--,k=0,ct.forEach(function(ie){return ie.scroller===P.scroller&&(k=1)}),k||Bn||Lr||(P.scroll.rec=0),i&&(i.scrollTrigger=null,L&&i.revert({kill:!1}),H||i.kill()),it&&[it,at,te,Qe].forEach(function(ie){return ie.parentNode&&ie.parentNode.removeChild(ie)}),Va===P&&(Va=0),f&&(j&&(j.uncache=1),k=0,ct.forEach(function(ie){return ie.pin===f&&k++}),k||(j.spacer=0)),n.onKill&&n.onKill(P)},ct.push(P),P.enable(!1,!1),Z&&Z(P),i&&i.add&&!Je){var C=P.update;P.update=function(){P.update=C,ft.cache++,Oe||Be||P.refresh()},ke.delayedCall(.01,P.update),Je=.01,Oe=Be=0}else P.refresh();f&&Fy()},r.register=function(n){return Us||(ke=n||ym(),Mm()&&window.document&&r.enable(),Us=wa),Us},r.defaults=function(n){if(n)for(var i in n)Ko[i]=n[i];return Ko},r.disable=function(n,i){wa=0,ct.forEach(function(a){return a[i?"kill":"disable"](n)}),pn(ut,"wheel",Is),pn(Nt,"scroll",Is),clearInterval(Wo),pn(Nt,"touchcancel",Ni),pn(Pt,"touchstart",Ni),Yo(pn,Nt,"pointerdown,touchstart,mousedown",pd),Yo(pn,Nt,"pointerup,touchend,mouseup",md),Ol.kill(),qo(pn);for(var s=0;s<ft.length;s+=3)$o(pn,ft[s],ft[s+1]),$o(pn,ft[s],ft[s+2])},r.enable=function(){if(ut=window,Nt=document,ri=Nt.documentElement,Pt=Nt.body,ke){if(io=ke.utils.toArray,Ba=ke.utils.clamp,qu=ke.core.context||Ni,Lc=ke.core.suppressOverwrites||Ni,Df=ut.history.scrollRestoration||"auto",Ku=ut.pageYOffset||0,ke.core.globals("ScrollTrigger",r),Pt){wa=1,Zs=document.createElement("div"),Zs.style.height="100vh",Zs.style.position="absolute",Lm(),Cy(),en.register(ke),r.isTouch=en.isTouch,xr=en.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Xu=en.isTouch===1,mn(ut,"wheel",Is),Pf=[ut,Nt,ri,Pt],ke.matchMedia?(r.matchMedia=function(u){var d=ke.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},ke.addEventListener("matchMediaInit",function(){Pm(),Of()}),ke.addEventListener("matchMediaRevert",function(){return Cm()}),ke.addEventListener("matchMedia",function(){ns(0,1),ms("matchMedia")}),ke.matchMedia().add("(orientation: portrait)",function(){return Uc(),Uc})):console.warn("Requires GSAP 3.11.0 or later"),Uc(),mn(Nt,"scroll",Is);var n=Pt.hasAttribute("style"),i=Pt.style,s=i.borderTopStyle,a=ke.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=ir(Pt),ln.m=Math.round(o.top+ln.sc())||0,zn.m=Math.round(o.left+zn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Pt.setAttribute("style",""),Pt.removeAttribute("style")),Wo=setInterval(vd,250),ke.delayedCall(.5,function(){return Xo=0}),mn(Nt,"touchcancel",Ni),mn(Pt,"touchstart",Ni),Yo(mn,Nt,"pointerdown,touchstart,mousedown",pd),Yo(mn,Nt,"pointerup,touchend,mouseup",md),Wu=ke.utils.checkPrefix("transform"),pl.push(Wu),Us=Rn(),Ol=ke.delayedCall(.2,ns).pause(),Fs=[Nt,"visibilitychange",function(){var u=ut.innerWidth,d=ut.innerHeight;Nt.hidden?(ud=u,fd=d):(ud!==u||fd!==d)&&Pa()},Nt,"DOMContentLoaded",ns,ut,"load",ns,ut,"resize",Pa],qo(mn),ct.forEach(function(u){return u.enable(0,1)}),l=0;l<ft.length;l+=3)$o(pn,ft[l],ft[l+1]),$o(pn,ft[l],ft[l+2])}else if(Nt){var c=function u(){r.enable(),Nt.removeEventListener("DOMContentLoaded",u)};Nt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Ic=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Wo)||(Wo=i)&&setInterval(vd,i),"ignoreMobileResize"in n&&(Xu=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(qo(pn)||qo(mn,n.autoRefreshEvents||"none"),vm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Hn(n),a=ft.indexOf(s),o=ds(s);~a&&ft.splice(a,o?6:2),i&&(o?Vi.unshift(ut,i,Pt,i,ri,i):Vi.unshift(s,i))},r.clearMatchMedia=function(n){ct.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var a=(ni(n)?Hn(n):n).getBoundingClientRect(),o=a[s?os:ls]*i||0;return s?a.right-o>0&&a.left+o<ut.innerWidth:a.bottom-o>0&&a.top+o<ut.innerHeight},r.positionInViewport=function(n,i,s){ni(n)&&(n=Hn(n));var a=n.getBoundingClientRect(),o=a[s?os:ls],l=i==null?o/2:i in zl?zl[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return s?(a.left+l)/ut.innerWidth:(a.top+l)/ut.innerHeight},r.killAll=function(n){if(ct.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ps.killAll||[];ps={},i.forEach(function(s){return s()})}},r})();dt.version="3.15.1";dt.saveStyles=function(r){return r?io(r).forEach(function(e){if(e&&e.style){var t=ti.indexOf(e);t>=0&&ti.splice(t,5),ti.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),ke.core.getCache(e),qu())}}):ti};dt.revert=function(r,e){return Of(!r,e)};dt.create=function(r,e){return new dt(r,e)};dt.refresh=function(r){return r?Pa(!0):(Us||dt.register())&&ns(!0)};dt.update=function(r){return++ft.cache&&lr(r===!0?2:0)};dt.clearScrollMemory=Dm;dt.maxScroll=function(r,e){return Gi(r,e?zn:ln)};dt.getScrollFunc=function(r,e){return zr(Hn(r),e?zn:ln)};dt.getById=function(r){return $u[r]};dt.getAll=function(){return ct.filter(function(r){return r.vars.id!=="ScrollSmoother"})};dt.isScrolling=function(){return!!Si};dt.snapDirectional=Ff;dt.addEventListener=function(r,e){var t=ps[r]||(ps[r]=[]);~t.indexOf(e)||t.push(e)};dt.removeEventListener=function(r,e){var t=ps[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};dt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],h=[],f=ke.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(v){d.length||f.restart(!0),d.push(v.trigger),h.push(v),s<=d.length&&f.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Pn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Pn(s)&&(s=s(),mn(dt,"refresh",function(){return s=e.batchMax()})),io(r).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(dt.create(c))}),t};var Td=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Oc=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(en.isTouch?" pinch-zoom":""):"none",e===ri&&r(Pt,t)},jo={auto:1,scroll:1},Gy=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||ke.core.getCache(s),o=Rn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==Pt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(jo[(l=_i(s)).overflowY]||jo[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!ds(s)&&(jo[(l=_i(s)).overflowY]||jo[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Nm=function(e,t,n,i){return en.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Gy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&mn(Nt,en.eventTypes[0],Ad,!1,!0)},onDisable:function(){return pn(Nt,en.eventTypes[0],Ad,!0)}})},Hy=/(input|label|select|textarea)/i,bd,Ad=function(e){var t=Hy.test(e.target.tagName);(t||bd)&&(e._gsapAllow=!0,bd=t)},Vy=function(e){Qr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Hn(e.target)||ri,u=ke.core.globals().ScrollSmoother,d=u&&u.get(),h=xr&&(e.content&&Hn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),f=zr(c,ln),v=zr(c,zn),_=1,p=(en.isTouch&&ut.visualViewport?ut.visualViewport.scale*ut.visualViewport.width:ut.outerWidth)/ut.innerWidth,m=0,S=Pn(i)?function(){return i(o)}:function(){return i||2.8},A,M,b=Nm(c,e.type,!0,s),T=function(){return M=!1},g=Ni,E=Ni,I=function(){l=Gi(c,ln),E=Ba(xr?1:0,l),n&&(g=Ba(0,Gi(c,zn))),A=cs},R=function(){h._gsap.y=Ra(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},O=function(){if(M){requestAnimationFrame(T);var ne=Ra(o.deltaY/2),K=E(f.v-ne);if(h&&K!==f.v+f.offset){f.offset=K-f.v;var P=Ra((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",f.cacheID=ft.cache,lr()}return!0}f.offset&&R(),M=!0},F,q,D,V,$=function(){I(),F.isActive()&&F.vars.scrollY>l&&(f()>l?F.progress(1)&&f(l):F.resetTo("scrollY",l))};return h&&ke.set(h,{y:"+=0"}),e.ignoreCheck=function(G){return xr&&G.type==="touchmove"&&O()||_>1.05&&G.type!=="touchstart"||o.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){M=!1;var G=_;_=Ra((ut.visualViewport&&ut.visualViewport.scale||1)/p),F.pause(),G!==_&&Oc(c,_>1.01?!0:n?!1:"x"),q=v(),D=f(),I(),A=cs},e.onRelease=e.onGestureStart=function(G,ne){if(f.offset&&R(),!ne)V.restart(!0);else{ft.cache++;var K=S(),P,ue;n&&(P=v(),ue=P+K*.05*-G.velocityX/.227,K*=Td(v,P,ue,Gi(c,zn)),F.vars.scrollX=g(ue)),P=f(),ue=P+K*.05*-G.velocityY/.227,K*=Td(f,P,ue,Gi(c,ln)),F.vars.scrollY=E(ue),F.invalidate().duration(K).play(.01),(xr&&F.vars.scrollY>=l||P>=l-1)&&ke.to({},{onUpdate:$,duration:K})}a&&a(G)},e.onWheel=function(){F._ts&&F.pause(),Rn()-m>1e3&&(A=0,m=Rn())},e.onChange=function(G,ne,K,P,ue){if(cs!==A&&I(),ne&&n&&v(g(P[2]===ne?q+(G.startX-G.x):v()+ne-P[1])),K){f.offset&&R();var be=ue[2]===K,Fe=be?D+G.startY-G.y:f()+K-ue[1],J=E(Fe);be&&Fe!==J&&(D+=J-Fe),f(J)}(K||ne)&&lr()},e.onEnable=function(){Oc(c,n?!1:"x"),dt.addEventListener("refresh",$),mn(ut,"resize",$),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=v.smooth=!1),b.enable()},e.onDisable=function(){Oc(c,!0),pn(ut,"resize",$),dt.removeEventListener("refresh",$),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new en(e),o.iOS=xr,xr&&!f()&&f(1),xr&&ke.ticker.add(Ni),V=o._dc,F=ke.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Im(f,f(),function(){return F.pause()})},onUpdate:lr,onComplete:V.vars.onComplete}),o};dt.sort=function(r){if(Pn(r))return ct.sort(r);var e=ut.pageYOffset||0;return dt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ut.innerHeight}),ct.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};dt.observe=function(r){return new en(r)};dt.normalizeScroll=function(r){if(typeof r>"u")return Fn;if(r===!0&&Fn)return Fn.enable();if(r===!1){Fn&&Fn.kill(),Fn=r;return}var e=r instanceof en?r:Vy(r);return Fn&&Fn.target===e.target&&Fn.kill(),ds(e.target)&&(Fn=e),e};dt.core={_getVelocityProp:Vu,_inputObserver:Nm,_scrollers:ft,_proxies:Vi,bridge:{ss:function(){Si||ms("scrollStart"),Si=Rn()},ref:function(){return An}}};ym()&&ke.registerPlugin(dt);no.registerPlugin(dt);function Wy(r,e){const t=r.querySelector("[data-story]"),n=Array.from(r.querySelectorAll("[data-story-cap]")),i=Array.from(r.querySelectorAll("[data-story-dot]"));!t||Ju()||no.matchMedia().add("(min-width: 1024px)",()=>Xy(r,e,t,n,i))}function Xy(r,e,t,n,i){return no.set(n,{autoAlpha:0,y:16}),no.timeline({defaults:{ease:"power2.inOut"},scrollTrigger:{trigger:t,start:()=>Math.max(0,t.getBoundingClientRect().top+window.scrollY-window.innerHeight),invalidateOnRefresh:!0,end:"bottom bottom",scrub:.8,onUpdate:a=>{const o=a.progress<.36?0:a.progress<.68?1:2;i.forEach((l,c)=>l.classList.toggle("is-on",a.isActive&&c===o)),r.classList.toggle("is-story",a.progress>.04&&a.progress<.97)},onLeave:()=>r.classList.remove("is-story"),onLeaveBack:()=>r.classList.remove("is-story")}}).to(e,{w:1,lon:9,lat:40,zoom:1.28,dx:-20,duration:1}).to(n[0],{autoAlpha:1,y:0,duration:.5},"<0.4").to({},{duration:1}).to(n[0],{autoAlpha:0,y:-16,duration:.4}).to(e,{lon:-78,lat:22,duration:1.2},"<").to(n[1],{autoAlpha:1,y:0,duration:.5},"<0.7").to({},{duration:1}).to(n[1],{autoAlpha:0,y:-16,duration:.4}).to(e,{lon:112,lat:8,duration:1.4},"<").to(n[2],{autoAlpha:1,y:0,duration:.5},"<0.9").to({},{duration:1}).to(n[2],{autoAlpha:0,y:-16,duration:.4}).to(e,{lon:10,lat:16,zoom:1,dx:0,duration:1},"<"),()=>r.classList.remove("is-story")}function $y(r,e){const t=e.querySelector("[data-story]"),n={w:0,lon:10,lat:42,zoom:1,dx:0},i=()=>(t==null?void 0:t.offsetHeight)??0;nM(r,e,{story:n,offset:i,clickAttacks:!0})||sM(r,e,{mode:"attacks",story:n,offset:i}),Wy(e,n)}export{$y as initGlobeFinal};
